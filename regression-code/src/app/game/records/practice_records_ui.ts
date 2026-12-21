/** 기록 화면과 저장 선택을 연결한다. 조회/상세/확인은 세대가 맞을 때만 화면에 반영한다. */
import type { AppDom, AppState } from "../../app_types";
import { PRACTICE_RECORD_LIMIT, PRACTICE_RECORD_WARNING_COUNT } from "./practice_record_limits";
import type { PracticeDbNotice, PracticePersistence } from "../../../infra/practice_record_db";
import { openPracticeResultDialog } from "../result/practice_result_ui";
import { PRACTICE_JUDGE_VERSION } from "../practice_score";
import { serializePracticeChart } from "./practice_record_identity";
import type { PracticeRecordService, PracticeSaveStatus, PracticeDeletion } from "./practice_record_service";
import type { PracticeCompletion, PracticeRecordGroup, PracticeRecordSummary } from "./practice_record_types";

/** main이 전달하는 완료/상태/악보 변경 경계. */
export type PracticeRecordsUi = {
  showCompletion(completion: PracticeCompletion): void;
  onStatus(status: PracticeSaveStatus): void;
  onRecordsChanged(): void;
  onDbNotice(notice: PracticeDbNotice): void;
  chartChanged(): void;
};
const retryKinds = new Set<PracticeSaveStatus["kind"]>(["failed", "capacity-reached", "cleanup-required", "duplicate-unavailable"]);
const labels = { basic: "Basic", optional: "Optional", extra: "Extra" };

/** 트랙 난이도를 표시한다. - 인수 : value : 당시 조건. - 반환값 : 고정 트랙명과 저장 난이도. */
function tracks(value: Pick<PracticeRecordSummary, "activeTrackIds" | "effectiveTrackDifficulty">): string {
  return value.activeTrackIds.map(id => `${labels[id]} (×${value.effectiveTrackDifficulty[id]})`).join(" + ");
}
/** 저장 상태를 사용자 문장으로 바꾼다. - 인수 : status : 작은 상태. - 반환값 : 안내 문장. */
function saveMessage(status: PracticeSaveStatus): string {
  switch (status.kind) {
    case "idle": return "";
    case "awaiting-choice": return "Send to the leaderboard?";
    case "declined": return "Not saved.";
    case "saving": return "Saving…";
    case "saved": return `Saved. Rank ${status.rank}.`;
    case "already-saved": return "Already saved.";
    case "outside-top-ten": return "Not in the top 10.";
    case "excluded": return "Not saved: finish a full run with judgments.";
    case "invalid-result": return "Cannot save this result.";
    case "capacity-reached": return "Record limit reached. Delete records and retry.";
    case "cleanup-required": return "Remove damaged records and retry.";
    case "duplicate-unavailable": return "Unsupported record. Not saved.";
    case "failed": {
      const name = status.error instanceof DOMException ? status.error.name : "";
      if (name === "QuotaExceededError") return "Browser storage is full. Delete records and retry.";
      return "Save failed. Retry before leaving Practice.";
    }
  }
}

/**
 * 기존 결과창과 별도 기록 관리창을 연결한다.
 * - 인수 : dom : 앱 DOM
 * - 인수 : service : 기록 서비스
 * - 인수 : getState : 현재 악보/Practice 상태 조회
 * - 반환값 : main의 상태 통지용 컨트롤러
 */
export function bindPracticeRecords(dom: AppDom, service: PracticeRecordService, getState: () => AppState): PracticeRecordsUi {
  const board = dom.practiceRecordsDialog, confirm = dom.practiceRecordDeleteDialog, resultDialog = dom.practiceResultDialog;
  /** 정적 요소를 조회한다. - 인수 : root : 영역. - 인수 : selector : 선택자. - 반환값 : 요구한 요소. */
  function element<T extends HTMLElement>(root: ParentNode, selector: string): T {
    const found = root.querySelector<T>(selector);
    if (!found) throw new Error(`Missing records element: ${selector}`);
    return found;
  }
  const currentButton = element<HTMLButtonElement>(board, ".records-current");
  const allButton = element<HTMLButtonElement>(board, ".records-all");
  const picker = element<HTMLElement>(board, ".records-chart-picker");
  const search = element<HTMLInputElement>(board, ".records-search");
  const select = element<HTMLSelectElement>(board, ".records-chart-select");
  const list = element<HTMLElement>(board, ".records-list");
  const title = element<HTMLElement>(board, ".records-chart-title");
  const message = element<HTMLElement>(board, ".records-message");
  const count = element<HTMLElement>(board, ".records-count");
  const corruption = element<HTMLElement>(board, ".records-corruption");
  const versionNote = element<HTMLElement>(board, ".records-version-note");
  const deleteChart = element<HTMLButtonElement>(board, ".records-delete-chart");
  const cleanup = element<HTMLButtonElement>(board, ".records-cleanup");
  const retryPanel = element<HTMLElement>(board, ".records-retry");
  const retryButton = element<HTMLButtonElement>(board, ".records-retry-button");
  const returnResult = element<HTMLButtonElement>(board, ".records-return-result");
  const boardDecline = element<HTMLButtonElement>(board, ".records-dont-save");
  const savePanel = element<HTMLElement>(resultDialog, ".practice-record-save");
  const yes = element<HTMLButtonElement>(resultDialog, ".practice-save-yes");
  const no = element<HTMLButtonElement>(resultDialog, ".practice-save-no");
  const retry = element<HTMLButtonElement>(resultDialog, ".practice-save-retry");
  const resultLink = element<HTMLButtonElement>(resultDialog, ".result-records-button");
  let scope: "current" | "all" = "current";
  let generation = 0, detailGeneration = 0;
  let resultRunId: string | null = null;
  let pendingCompletion: PracticeCompletion | null = null;
  let savedResult = false;
  let groups: PracticeRecordGroup[] = [];
  let selected: readonly [string, number] | null = null;
  let mutation = false;
  let persistenceRequested = false;
  let persistence: PracticePersistence | "checking" = "checking";

  /** 문장을 안전하게 표시한다. - 인수 : text : 문장. - 인수 : error : 오류 표시. - 반환값 : 없음. */
  function tell(text: string, error = false): void { message.textContent = text; message.dataset.error = String(error); }
  /** 전체 건수와 사전 안내를 갱신한다. - 인수 : total : 실제 저장 행 수. - 반환값 : 없음. */
  function renderCount(total: number): void {
    count.textContent = `${total} / ${PRACTICE_RECORD_LIMIT} records stored in this browser.`;
    if (total >= PRACTICE_RECORD_LIMIT) count.textContent += " Record limit reached. Delete records to save new charts.";
    else if (total >= PRACTICE_RECORD_WARNING_COUNT) count.textContent += " Near the record limit. Consider deleting old records.";
  }
  /** 쿼리 세대와 모달 수명을 확인한다. - 인수 : token : 요청 당시 세대. - 반환값 : 표시 가능한지. */
  function active(token: number): boolean { return board.open && token === generation; }
  /** 곡 목록 선택키를 만든다. - 인수 : value : 곡/버전. - 반환값 : 내부 옵션값. */
  function groupKey(value: readonly [string, number]): string { return `${value[0]}:${value[1]}`; }
  /** 검색 결과의 곡 옵션만 갱신한다. - 인수 : invalidate : 선택 해제 시 이전 요청을 무효화할지. - 반환값 : 없음. */
  function renderOptions(invalidate = true): void {
    const term = search.value.trim().toLocaleLowerCase();
    select.replaceChildren(new Option("Select a chart", ""));
    for (const group of groups) {
      if (!group.latest.title.toLocaleLowerCase().includes(term)) continue;
      select.add(new Option(`${group.latest.title} — ${group.latest.artist} · v${group.judgeVersion} · ${group.count} records`, groupKey([group.chartHash, group.judgeVersion])));
    }
    select.value = selected ? groupKey(selected) : "";
    if (selected && !select.value) {
      if (invalidate) { generation += 1; detailGeneration += 1; }
      selected = null; list.replaceChildren(); deleteChart.disabled = true;
      title.textContent = "Select a chart"; versionNote.hidden = true;
      tell(select.options.length === 1 ? "No matching chart titles." : "Select a chart to view its records.");
    }
  }
  /** 보존 상태를 표시한다. - 인수 : 없음. - 반환값 : 없음. */
  function renderPersistence(): void {
    element<HTMLElement>(board, ".records-persistence").textContent = ({
      checking: "Requesting browser protection from automatic storage cleanup…",
      persistent: "Browser protection from automatic storage cleanup is enabled.",
      "not-persistent": "Browser protection was not granted. Records can still be saved, but the browser may remove them.",
      unsupported: "Browser protection is unavailable. Records can still be saved, but the browser may remove them.",
      error: "Could not request browser protection. Record saving and viewing remain available.",
    })[persistence];
  }
  /** 현재 실행 UI에만 저장 상태를 반영한다. - 인수 : status : 서비스 상태. - 반환값 : 없음. */
  function onStatus(status: PracticeSaveStatus): void {
    // 새 실행/종료와 저장 확정 후에는 복귀용 그래프 참조를 해제한다.
    if (status.kind === "idle" || (["saved", "already-saved", "outside-top-ten"].includes(status.kind)
      && pendingCompletion?.run.runId === status.runId)) pendingCompletion = null;
    const applicable = resultDialog.open && !savedResult && resultRunId !== null && resultRunId === status.runId;
    savePanel.hidden = !applicable;
    if (applicable) {
      const line = element<HTMLElement>(resultDialog, ".practice-save-status");
      line.textContent = saveMessage(status); line.dataset.error = String(retryKinds.has(status.kind) || status.kind === "invalid-result");
      const eligible = status.kind !== "excluded" && status.kind !== "invalid-result";
      yes.hidden = no.hidden = !eligible;
      yes.setAttribute("aria-pressed", String(service.getSaveChoice() === true));
      no.setAttribute("aria-pressed", String(service.getSaveChoice() === false));
      retry.hidden = !retryKinds.has(status.kind);
    }
    const hasPending = getState().gameMode.kind !== "off" && pendingCompletion !== null
      && pendingCompletion.run.runId === status.runId;
    const canRetry = hasPending && retryKinds.has(status.kind);
    retryPanel.hidden = !hasPending;
    retryButton.hidden = !canRetry;
    boardDecline.hidden = status.kind === "excluded" || status.kind === "invalid-result";
    boardDecline.disabled = service.getSaveChoice() === false;
    element<HTMLElement>(board, ".records-retry-status").textContent = hasPending
      ? status.kind === "failed" ? "Save failed." : saveMessage(status) : "";
  }
  /** 저장 요약으로 목록 DOM을 만든다. - 인수 : records : 유효 순위. - 반환값 : 없음. */
  function renderRecords(records: PracticeRecordSummary[]): void {
    list.replaceChildren();
    deleteChart.disabled = records.length === 0 || selected === null;
    tell(records.length ? "" : "No saved records for this chart and scoring version.");
    for (const [index, record] of records.entries()) {
      const row = document.createElement("article"); row.className = "practice-record-row";
      const rank = document.createElement("div"); rank.className = "record-rank"; rank.textContent = `#${index + 1}`;
      const score = document.createElement("div");
      const total = document.createElement("strong"); total.className = "record-score"; total.textContent = record.totalScore.toLocaleString();
      const accuracy = document.createElement("span"); accuracy.className = "record-accuracy";
      accuracy.textContent = `Pitch ${record.pitchAccuracyPercent.toFixed(1)}% · Timing ${record.timingAccuracyPercent === null ? "—" : `${record.timingAccuracyPercent.toFixed(1)}%`}`;
      score.append(total, accuracy);
      const context = document.createElement("div"); context.className = "record-context";
      const mode = document.createElement("strong"); mode.textContent = `${record.mode[0].toUpperCase()}${record.mode.slice(1)} · v${record.judgeVersion}`;
      const track = document.createElement("span"); track.className = "record-tracks"; track.textContent = tracks(record);
      const date = document.createElement("time"); date.className = "record-date";
      date.dateTime = new Date(record.completedAtMs).toISOString(); date.textContent = new Date(record.completedAtMs).toLocaleString();
      context.append(mode, track, date);
      const actions = document.createElement("div"); actions.className = "practice-record-actions record-actions";
      const details = document.createElement("button"); details.type = "button"; details.className = "record-details"; details.textContent = "Details";
      details.setAttribute("aria-label", `Details for rank ${index + 1}`);
      details.addEventListener("click", () => { void openDetails(record); });
      const remove = document.createElement("button"); remove.type = "button"; remove.className = "record-delete"; remove.textContent = "Delete";
      remove.setAttribute("aria-label", `Delete rank ${index + 1}`);
      remove.addEventListener("click", () => { void requestDeletion({ kind: "single", key: record.sequence }, record.title); });
      actions.append(details, remove); row.append(rank, score, context, actions); list.append(row);
    }
  }
  /** 선택 곡을 읽는다. - 인수 : pair : 곡/버전. - 반환값 : 완료 Promise. */
  async function loadGroup(pair: readonly [string, number]): Promise<number> {
    const token = ++generation; detailGeneration += 1;
    selected = pair; list.replaceChildren(); deleteChart.disabled = true; tell("Loading records…");
    const group = groups.find(value => value.chartHash === pair[0] && value.judgeVersion === pair[1]);
    title.textContent = group ? `${group.latest.title} — ${group.latest.artist}` : "Selected chart";
    versionNote.hidden = pair[1] === PRACTICE_JUDGE_VERSION;
    try {
      const read = await service.listGroup(...pair);
      if (!active(token)) return token;
      renderCount(read.count); renderRecords(read.records);
    } catch { if (active(token)) { count.textContent = "Record count unavailable."; tell("Could not read records. Use Refresh to try again.", true); } }
    return token;
  }
  /** 현재 화면의 요약을 다시 읽는다. - 인수 : 없음. - 반환값 : 완료 Promise. */
  async function refresh(): Promise<number> {
    if (!board.open) return generation;
    const token = ++generation; detailGeneration += 1;
    list.replaceChildren(); deleteChart.disabled = true; cleanup.hidden = true;
    count.textContent = "Loading record count…"; corruption.textContent = ""; tell("Loading records…");
    picker.hidden = scope !== "all";
    currentButton.setAttribute("aria-pressed", String(scope === "current")); allButton.setAttribute("aria-pressed", String(scope === "all"));
    versionNote.hidden = true;
    onStatus(service.getStatus());
    try {
      if (scope === "current") {
        selected = null;
        const state = getState();
        title.textContent = state.document.score.musicData.musicTitle || "unknown";
        const serialized = serializePracticeChart(state.document, state.parsed);
        const read = await service.listChart(serialized, PRACTICE_JUDGE_VERSION);
        if (!active(token)) return token;
        selected = [read.chartHash, PRACTICE_JUDGE_VERSION];
        renderCount(read.count); renderRecords(read.records);
      } else {
        const read = await service.listAll();
        if (!active(token)) return token;
        groups = read.groups.slice().sort((a, b) => b.latest.completedAtMs - a.latest.completedAtMs || b.latest.sequence - a.latest.sequence);
        renderCount(read.count);
        corruption.textContent = `${read.corruptedKeys.length} corrupted records excluded. ${read.unsupportedCount} unsupported records preserved.`;
        cleanup.hidden = read.corruptedKeys.length === 0;
        renderOptions(false);
        if (selected && select.value) return await loadGroup(selected);
        else { title.textContent = "Select a chart"; tell(groups.length ? "Select a chart to view its records." : "No supported records have been saved."); }
      }
    } catch {
      if (active(token)) { selected = null; count.textContent = "Record count unavailable.";
        tell(scope === "current" ? "Could not identify or read this chart. Refresh, or use All records to view other charts." : "Could not read records. Use Refresh to try again.", true); }
    }
    return token;
  }
  /** 저장 당시 결과를 기존 결과창으로 표시한다. - 인수 : record : 선택 요약. - 반환값 : 완료 Promise. */
  async function openDetails(record: PracticeRecordSummary): Promise<void> {
    if (mutation) return;
    const token = generation, detailToken = ++detailGeneration;
    tell("Loading saved result…");
    try {
      const read = await service.readRecord(record.sequence);
      if (!active(token) || detailToken !== detailGeneration) return;
      if (read.kind !== "valid") {
        tell(read.reason === "unsupported" ? "This saved result uses an unsupported format. The record has been preserved."
          : "This saved result is missing or damaged and cannot be opened. Valid summary records remain ranked.", true);
        return;
      }
      resultRunId = null; savedResult = true;
      openPracticeResultDialog(dom, read.result);
      element<HTMLElement>(resultDialog, "h2").textContent = "Saved Result";
      savePanel.hidden = true; resultLink.textContent = "Back to leaderboard";
      tell("");
    } catch { if (active(token) && detailToken === detailGeneration) tell("Could not read this result. Try Details again; no record has been changed.", true); }
  }
  /** 삭제 확인 응답을 기다린다. - 인수 : ticket : 확인 주키. - 인수 : label : 표시 제목. - 반환값 : 사용자 승인 여부. */
  function confirmDeletion(ticket: PracticeDeletion, label: string): Promise<boolean> {
    element<HTMLElement>(confirm, ".records-delete-description").textContent = ticket.kind === "corrupted"
      ? `Delete ${ticket.keys.length} corrupted records and their details? Unsupported records will be kept.`
      : `Delete ${ticket.keys.length} record${ticket.keys.length === 1 ? "" : "s"} for “${label}”${ticket.kind === "chart" ? ` (scoring v${ticket.chart![1]})` : ""}?`;
    confirm.returnValue = "cancel";
    return new Promise(resolve => { confirm.addEventListener("close", () => resolve(confirm.returnValue === "delete"), { once: true }); confirm.showModal(); });
  }
  /** 확인한 대상만 삭제한다. - 인수 : target : 삭제 종류. - 인수 : label : 표시 제목. - 반환값 : 완료 Promise. */
  async function requestDeletion(target: Parameters<PracticeRecordService["prepareDeletion"]>[0], label: string): Promise<void> {
    if (mutation) return;
    mutation = true;
    tell("");
    const token = generation;
    try {
      const ticket = await service.prepareDeletion(target);
      if (!active(token)) return;
      if (!ticket.keys.length) { const refreshed = await refresh(); if (active(refreshed)) tell("The records changed. Review the updated list before deleting."); return; }
      if (!await confirmDeletion(ticket, label) || !active(token)) return;
      const outcome = await service.deleteRecords(ticket);
      if (!active(token)) return;
      const refreshed = await refresh();
      if (active(refreshed)) tell(outcome === "deleted" ? "Records deleted." : "The records changed. Review the updated list and confirm deletion again.");
    } catch { if (active(token)) tell("Could not delete records. No partial deletion was committed. Refresh and try again.", true); }
    finally { mutation = false; }
  }
  /** 리더보드를 연다. - 인수 : 없음. - 반환값 : 없음. 최초 열기에 보존을 한 번 요청. */
  function openBoard(): void {
    if (dom.practiceRecordsButton.disabled) return;
    if (resultDialog.open) resultDialog.close();
    if (!board.open) board.showModal();
    renderPersistence();
    if (!persistenceRequested) {
      persistenceRequested = true;
      void service.persistence(true).then(value => { persistence = value; renderPersistence(); }, () => { persistence = "error"; renderPersistence(); });
    }
    void refresh();
  }
  dom.practiceRecordsButton.addEventListener("click", openBoard);
  resultLink.addEventListener("click", openBoard);
  element<HTMLButtonElement>(board, ".records-close").addEventListener("click", () => board.close());
  element<HTMLButtonElement>(board, ".records-refresh").addEventListener("click", () => { void refresh(); });
  currentButton.addEventListener("click", () => { scope = "current"; selected = null; void refresh(); });
  allButton.addEventListener("click", () => { scope = "all"; selected = null; void refresh(); });
  search.addEventListener("input", () => renderOptions());
  select.addEventListener("change", () => {
    const group = groups.find(value => groupKey([value.chartHash, value.judgeVersion]) === select.value);
    if (group) void loadGroup([group.chartHash, group.judgeVersion]);
    else { generation += 1; detailGeneration += 1; selected = null; list.replaceChildren(); deleteChart.disabled = true; tell("Select a chart to view its records."); }
  });
  deleteChart.addEventListener("click", () => { if (selected) void requestDeletion({ kind: "chart", chart: selected }, title.textContent ?? "Selected chart"); });
  cleanup.addEventListener("click", () => { void requestDeletion({ kind: "corrupted" }, ""); });
  yes.addEventListener("click", () => { if (resultRunId && service.setSaveChoice(true, resultRunId)) onStatus(service.getStatus()); });
  no.addEventListener("click", () => { if (resultRunId && service.setSaveChoice(false, resultRunId)) onStatus(service.getStatus()); });
  returnResult.addEventListener("click", () => {
    const completion = pendingCompletion;
    if (!completion || completion.run.runId !== service.getStatus().runId || getState().gameMode.kind === "off") return;
    // 보유한 확정 결과를 다시 표시하며 DB나 현재 악보에서 재계산하지 않는다.
    savedResult = false; resultRunId = completion.run.runId;
    board.close();
    openPracticeResultDialog(dom, completion.result);
    resultLink.textContent = "Leaderboard";
    onStatus(service.getStatus());
  });
  boardDecline.addEventListener("click", () => {
    if (pendingCompletion && service.setSaveChoice(false, pendingCompletion.run.runId)) onStatus(service.getStatus());
  });
  /** 저장을 재시도한다. - 인수 : 없음. - 반환값 : 완료 Promise. */
  async function retrySaving(): Promise<void> {
    retry.disabled = retryButton.disabled = true;
    try { await service.retry(); } finally { retry.disabled = retryButton.disabled = false; onStatus(service.getStatus()); }
  }
  retry.addEventListener("click", () => { void retrySaving(); }); retryButton.addEventListener("click", () => { void retrySaving(); });
  board.addEventListener("close", () => {
    if (board.open) return;
    generation += 1; detailGeneration += 1; groups = []; list.replaceChildren();
    if (confirm.open) confirm.close("cancel");
    if (savedResult && resultDialog.open) resultDialog.close();
  });
  resultDialog.addEventListener("close", () => { if (!resultDialog.open) { resultRunId = null; savedResult = false; savePanel.hidden = true; } });
  return {
    /** 새 실행 결과의 표시 문맥을 설정한다. - 인수 : completion : 완료 결과. - 반환값 : 없음. */
    showCompletion(completion) {
      pendingCompletion = completion;
      resultRunId = completion.run.runId; savedResult = false; resultLink.textContent = "Leaderboard";
    },
    onStatus,
    /** 같은 창에서 저장하면 열린 목록을 갱신한다. - 인수 : 없음. - 반환값 : 없음. */
    onRecordsChanged() { if (board.open) void refresh(); },
    /** 연결 안내를 별도로 표시한다. - 인수 : notice : 연결 상태. - 반환값 : 없음. */
    onDbNotice(notice) {
      element<HTMLElement>(board, ".records-db-notice").textContent = ({
        blocked: "Record access is waiting for another tab. Close other tabs using this site.",
        versionchange: "Record storage changed in another tab. Refresh this page if record access fails.",
        closed: "The browser closed record storage. Use Refresh to try again.",
      })[notice];
    },
    /** 악보 변경으로 이전 응답과 확인을 무효화한다. - 인수 : 없음. - 반환값 : 없음. */
    chartChanged() {
      pendingCompletion = null;
      generation += 1; detailGeneration += 1; resultRunId = null; savePanel.hidden = true;
      if (confirm.open) confirm.close("cancel");
      if (resultDialog.open) resultDialog.close();
      if (board.open) void refresh();
    },
  };
}
