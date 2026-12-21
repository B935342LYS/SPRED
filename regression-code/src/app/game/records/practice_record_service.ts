/** 실행·승인·비동기 저장·재시도 수명을 관리한다. DOM과 IDBRequest는 소유하지 않는다. */
import type { PracticeRecordDb, PracticeDbRow, PracticePersistence } from "../../../infra/practice_record_db";
import type { PracticeResult } from "../result/practice_result_types";
import { getPracticeRecordEligibility, planPracticeRecordSave, rankPracticeRecords, collectPracticeRecordGroups,
  getPracticeRecordDeletionKeys, canCleanupPracticeRecord } from "./practice_record_policy";
import { createPracticeRecordCandidate, isPracticeResultRecordable, readPracticeRecordSummary, restorePracticeRecord } from "./practice_record_codec";
import { hashPracticeChart } from "./practice_record_identity";
import type { PracticeCompletion, PracticeCompletionReason, PracticeRun, PracticeSavePlan, PracticeRecordSummary, PracticeDetailRead, PracticeRecordGroup } from "./practice_record_types";

/** 화면에 전달할 작은 상태. 결과/그래프와 DB 연결을 담지 않는다. */
export type PracticeSaveStatus = Readonly<{
  runId: string | null;
  kind: "idle" | "excluded" | "invalid-result" | "checking" | "check-failed" | "awaiting-choice" | "declined" | "saving" | "saved" | "failed" | Exclude<PracticeSavePlan["kind"], "insert">;
  sequence?: number;
  rank?: number;
  error?: unknown;
}>;
/** 3단계 시험에서는 상한을 주입한다. 제품 상한 미결(null)일 때 쓰기를 시작하지 않는다. */
export type PracticeRecordStorage = {
  db: PracticeRecordDb;
  limit: number | null;
  onStatus?: (status: PracticeSaveStatus) => void;
  onRecordsChanged?: () => void;
  hash?: (serialized: string) => Promise<string>;
};
/** 사용자 확인을 위해 읽은 삭제 대상. 확인 후 같은 트랜잭션에서 재검사한다. */
export type PracticeDeletion = Readonly<{
  kind: "single" | "chart" | "corrupted";
  keys: readonly IDBValidKey[];
  chart?: readonly [string, number];
}>;
/** 앱 binding과 다음 단계 기록 UI가 공유하는 서비스 경계. */
export type PracticeRecordService = {
  prepareRun(input: Omit<PracticeRun, "runId">, captureIdentity?: () => string): PracticeRun;
  confirmStart(run: PracticeRun, actualStartSeconds: number): boolean;
  discardRun(): void;
  leavePractice(): void;
  chartChanged(): void;
  completeRun(run: PracticeRun, reason: PracticeCompletionReason, completedAtMs: number, result: PracticeResult): boolean;
  getStatus(): PracticeSaveStatus;
  getSaveChoice(): boolean | null;
  setSaveChoice(allowed: boolean, runId?: string): boolean;
  retry(): Promise<boolean>;
  listAll(): Promise<{ groups: PracticeRecordGroup[]; corruptedKeys: IDBValidKey[]; unsupportedCount: number; count: number }>;
  listChart(serialized: string, judgeVersion: number): Promise<{ chartHash: string; records: PracticeRecordSummary[]; count: number }>;
  listGroup(chartHash: string, judgeVersion: number): Promise<{ records: PracticeRecordSummary[]; count: number }>;
  readRecord(key: IDBValidKey): Promise<PracticeDetailRead | { kind: "summary-unavailable"; reason: "missing" | "corrupted" | "unsupported" }>;
  prepareDeletion(target: { kind: "single"; key: IDBValidKey } | { kind: "chart"; chart: readonly [string, number] } | { kind: "corrupted" }): Promise<PracticeDeletion>;
  deleteRecords(ticket: PracticeDeletion): Promise<"deleted" | "changed">;
  persistence(request?: boolean): Promise<PracticePersistence>;
};

/** 실행별 식별 입력. 성공하면 문자열을 해제하고 실패하면 같은 입력으로만 재시도한다. */
type Identity = { serialized: string | null; hash: string | null; error: unknown; pending: Promise<void> | null };
/** 접수한 요청은 화면 세대와 별도로 소유한다. */
type Work = { completion: PracticeCompletion; identity: Identity; chart: number; epoch: number;
  cancelled: boolean; txStarted: boolean; accepted: boolean; inFlight: Promise<void> | null };

/**
 * 앱 한 인스턴스의 실행·저장 수명을 관리한다.
 * - 인수 : onCompleted : 정상 완료 직후 기존 결과창을 표시하는 콜백
 * - 인수 : storage : DB와 상한/상태 통지. 생략 시 실행 관리만 제공
 * - 반환값 : 기록 서비스. 접수된 쓰기는 모드 종료와 독립적으로 완료
 */
export function createPracticeRecordService(onCompleted: (completion: PracticeCompletion) => void, storage?: PracticeRecordStorage): PracticeRecordService {
  let current: { run: PracticeRun; identity: Identity; started: boolean; chart: number } | null = null;
  let epoch = 0, chart = 0;
  let choice: boolean | null = null;
  let recent: Work | null = null;
  let status: PracticeSaveStatus = Object.freeze({ kind: "idle", runId: null });
  const accepted = new Set<Work>();
  const digest = storage?.hash ?? hashPracticeChart;

  /** DB를 요구하는 작업의 연결을 확인한다. - 인수 : 없음. - 반환값 : 어댑터 또는 예외. */
  function db(): PracticeRecordDb {
    if (!storage) throw new Error("Practice record storage is not configured.");
    return storage.db;
  }
  /** 현재 화면 세대에만 통지한다. - 인수 : work : 소유 작업 또는 전역 갱신(null). - 인수 : next : 새 상태. - 반환값 : 없음. */
  function publish(work: Work | null, next: PracticeSaveStatus): void {
    if (work && (recent !== work || work.epoch !== epoch)) return;
    status = Object.freeze(next);
    storage?.onStatus?.(status);
  }
  /** 이전 확인/재시도 참조만 버린다. - 인수 : 없음. - 반환값 : 없음. 접수한 작업은 유지. */
  function clearRecent(): void {
    epoch += 1;
    recent = null;
    publish(null, { kind: "idle", runId: null });
  }
  /** 고정 입력의 해시를 계산한다. - 인수 : identity : 해당 실행 입력. - 반환값 : 오류를 보관하는 Promise. */
  function beginHash(identity: Identity): Promise<void> {
    if (identity.pending) return identity.pending;
    if (identity.hash || identity.serialized === null) return Promise.resolve();
    const serialized = identity.serialized;
    identity.pending = Promise.resolve().then(() => digest(serialized)).then(hash => {
      identity.hash = hash; identity.serialized = null; identity.error = null;
    }, error => { identity.error = error; }).finally(() => { identity.pending = null; });
    return identity.pending;
  }
  /** 기존 기록을 확인한 뒤 자동 저장 또는 최초 질문으로 전환한다. - 인수 : work : 완료 결과. - 인수 : retryHash : 실패한 식별 재시도 여부. - 반환값 : 확인 완료 Promise. */
  async function checkChart(work: Work, retryHash = false): Promise<void> {
    publish(work, { kind: "checking", runId: work.completion.run.runId });
    try {
      if (retryHash) await beginHash(work.identity);
      else await work.identity.pending;
      if (recent !== work || work.epoch !== epoch || work.chart !== chart || work.accepted || work.cancelled) return;
      if (!work.identity.hash) throw work.identity.error ?? new Error("Practice chart identity is unavailable.");
      const exists = await db().hasChart(work.identity.hash);
      // 승인 전 조회는 모드 종료·새 실행·악보 변경 뒤에 저장을 시작하지 않는다.
      if (recent !== work || work.epoch !== epoch || work.chart !== chart || work.accepted || work.cancelled) return;
      if (exists) { choice = true; void save(work); }
      else {
        if (choice !== false) choice = null;
        publish(work, { kind: choice === false ? "declined" : "awaiting-choice", runId: work.completion.run.runId });
      }
    } catch (error) {
      publish(work, { kind: "check-failed", runId: work.completion.run.runId, error });
    }
  }
  /**
   * 승인한 한 실행의 저장을 수행한다. 재시도도 같은 실행 정보와 입력을 쓴다.
   * - 인수 : work : 접수할 완료 결과
   * - 인수 : retryHash : 실패한 식별 계산을 원래 입력으로 다시 시도할지
   * - 반환값 : 완료 Promise. 실패는 해당 화면 세대에서만 재시도 상태로 남김
   */
  function save(work: Work, retryHash = false): Promise<void> {
    if (work.inFlight) return work.inFlight;
    work.accepted = true;
    accepted.add(work);
    publish(work, { kind: "saving", runId: work.completion.run.runId });
    work.inFlight = (async () => {
      const runId = work.completion.run.runId;
      try {
        if (retryHash && !work.identity.hash) await beginHash(work.identity);
        else await work.identity.pending;
        if (work.cancelled) return;
        if (!work.identity.hash) throw work.identity.error ?? new Error("Practice chart identity is unavailable.");
        const candidate = createPracticeRecordCandidate(work.completion, work.identity.hash);
        if (!candidate) throw new Error("Practice record validation failed.");
        if (storage?.limit === null || storage?.limit === undefined) throw new Error("Practice record capacity has not been configured.");
        const response = await db().save<PracticeSavePlan>({ runId, chartHash: candidate.summary.chartHash,
          judgeVersion: candidate.summary.judgeVersion, summary: candidate.summary, detail: candidate.detail,
          canStart: () => !work.cancelled,
          onStarted: () => { work.txStarted = true; },
          decide: snapshot => {
            const plan = planPracticeRecordSave(candidate, snapshot.duplicate, snapshot.rows, snapshot.count, storage.limit!);
            return plan.kind === "insert" ? { kind: "write", replaceKey: plan.replaceSequence, result: plan } : { kind: "skip", result: plan };
          } });
        if (response.kind === "cancelled") return;
        const plan = response.result;
        if (plan.kind === "insert") storage?.onRecordsChanged?.();
        if (plan.kind === "insert") publish(work, { kind: "saved", runId, sequence: response.sequence!, rank: plan.rank });
        else publish(work, { ...plan, runId });
        if ((plan.kind === "insert" || plan.kind === "already-saved" || plan.kind === "outside-top-ten") && recent === work) recent = null;
      } catch (error) {
        if (!work.cancelled || work.txStarted) publish(work, { kind: "failed", runId, error });
      } finally {
        accepted.delete(work);
        work.inFlight = null;
        work.txStarted = false;
        if (recent === work && choice === false) recent = null;
      }
    })();
    return work.inFlight;
  }

  return {
    /** 실행 입력을 await 전에 고정한다. - 인수 : input : 메타데이터. - 인수 : captureIdentity : 즉시 직렬화 함수. - 반환값 : 불변 실행. */
    prepareRun(input, captureIdentity) {
      const run = Object.freeze({ ...input, runId: crypto.randomUUID() });
      const identity: Identity = { serialized: null, hash: null, error: null, pending: null };
      if (storage && !run.isRangePractice && run.startSeconds === 0) {
        try {
          if (!captureIdentity) throw new Error("Practice chart snapshot is missing.");
          identity.serialized = captureIdentity();
          void beginHash(identity);
        } catch (error) { identity.error = error; }
      }
      current = { run, identity, started: false, chart };
      return run;
    },
    /** 실제 시작을 확정한다. - 인수 : run : 준비 실행. - 인수 : actualStartSeconds : 실제 최초 위치. - 반환값 : 최초 성공인지. */
    confirmStart(run, actualStartSeconds) {
      if (current?.run !== run || current.started || actualStartSeconds !== run.startSeconds) return false;
      current.started = true;
      clearRecent();
      return true;
    },
    /** Stop/준비 실패의 실행만 해제한다. - 인수 : 없음. - 반환값 : 없음. 이전 재시도는 유지. */
    discardRun() { current = null; },
    /** 모드 종료로 확인/재시도 수명을 끝낸다. - 인수 : 없음. - 반환값 : 없음. 접수한 저장과 곡 선택은 유지. */
    leavePractice() { current = null; clearRecent(); },
    /** 악보 교체/내용 변경을 통지한다. - 인수 : 없음. - 반환값 : 없음. 새 곡은 미선택 상태. */
    chartChanged() { current = null; clearRecent(); chart += 1; choice = null; },
    /**
     * 정상 완료를 한 번 전달한다.
     * - 인수 : run : 실제 시작이 확인된 실행
     * - 인수 : reason : 정상 종료 경로
     * - 인수 : completedAtMs : 그래프 계산 전에 고정한 시각
     * - 인수 : result : 기존 builder의 확정 결과
     * - 반환값 : 완료 처리 여부
     */
    completeRun(run, reason, completedAtMs, result) {
      if (current?.run !== run || !current.started) return false;
      const execution = current;
      const completionEpoch = epoch;
      current = null;
      const completion: PracticeCompletion = Object.freeze({ run, reason, completedAtMs, result,
        eligibility: getPracticeRecordEligibility(run, reason, result.pitchCounts) });
      // 결과 표시를 해시나 DB 요청보다 먼저 수행한다.
      onCompleted(completion);
      if (!storage || completionEpoch !== epoch || execution.chart !== chart) return true;
      if (completion.eligibility.kind !== "eligible" || !isPracticeResultRecordable(result)) {
        publish(null, { kind: completion.eligibility.kind === "eligible" ? "invalid-result" : "excluded", runId: run.runId });
        return true;
      }
      const work: Work = { completion, identity: execution.identity, chart: execution.chart, epoch,
        cancelled: false, txStarted: false, accepted: false, inFlight: null };
      recent = work;
      void checkChart(work);
      return true;
    },
    /** 현재 상태를 읽는다. - 인수 : 없음. - 반환값 : 작은 불변 상태. */
    getStatus() { return status; },
    /** 현재 곡의 선택을 읽는다. - 인수 : 없음. - 반환값 : 승인/거절/미선택. */
    getSaveChoice() { return choice; },
    /**
     * 현재 곡의 저장 선택을 바꾼다. 지연된 결과창 이벤트에는 runId를 반드시 전달한다.
     * - 인수 : allowed : 승인 또는 명시적 철회
     * - 인수 : runId : 결과창 실행 ID. 없으면 곡 설정 변경
     * - 반환값 : 현재 대상에 적용했는지
     */
    setSaveChoice(allowed, runId) {
      if (runId !== undefined && recent?.completion.run.runId !== runId && status.runId !== runId) return false;
      choice = allowed;
      if (!allowed) {
        for (const work of accepted) if (work.chart === chart && !work.txStarted) work.cancelled = true;
        if (recent && !recent.txStarted) {
          // 진행 중 접수는 취소하되 현재 결과의 선택 변경은 허용한다. 실패 재시도 항목으로는 남기지 않는다.
          recent.cancelled = true;
          recent = { ...recent, cancelled: false, accepted: false, inFlight: null };
          publish(recent, { kind: "declined", runId: recent.completion.run.runId });
        }
      } else if (recent && !recent.cancelled) void save(recent);
      return true;
    },
    /** 최근 미저장 한 건을 재시도한다. - 인수 : 없음. - 반환값 : 요청을 시작했는지. */
    async retry() {
      const work = recent;
      if (work && status.kind === "check-failed") { await checkChart(work, true); return true; }
      if (!work || !work.accepted || work.inFlight || work.cancelled || choice !== true) return false;
      await save(work, true);
      return true;
    },
    /** 전체 요약만 묶는다. - 인수 : 없음. - 반환값 : 곡 목록/정리 키/미지원 수/실제 전체 건수. */
    async listAll() {
      const read = await db().query();
      const grouped = collectPracticeRecordGroups(read.rows);
      return { ...grouped, corruptedKeys: grouped.corruptedKeys as IDBValidKey[], count: read.count };
    },
    /** 같은 식별 함수로 현재 곡을 조회한다. - 인수 : serialized : 고정 입력. - 인수 : judgeVersion : 버전. - 반환값 : 순위와 건수. */
    async listChart(serialized, judgeVersion) {
      const chartHash = await digest(serialized);
      const read = await db().query([chartHash, judgeVersion]);
      return { chartHash, records: rankPracticeRecords(read.rows, chartHash, judgeVersion), count: read.count };
    },
    /** 선택한 과거 곡/버전을 조회한다. - 인수 : chartHash : 저장된 식별값. - 인수 : judgeVersion : 당시 버전. - 반환값 : 유효 순위와 전체 건수. */
    async listGroup(chartHash, judgeVersion) {
      const read = await db().query([chartHash, judgeVersion]);
      return { records: rankPracticeRecords(read.rows, chartHash, judgeVersion), count: read.count };
    },
    /** 선택한 상세를 복원한다. - 인수 : key : 실제 주키. - 반환값 : 복원 결과 또는 오류 단위. 읽기 오류는 reject. */
    async readRecord(key) {
      const pair = await db().readPair(key);
      if (!pair.summary) return { kind: "summary-unavailable", reason: "missing" };
      const read = readPracticeRecordSummary(pair.summary);
      if (read.kind !== "valid") return { kind: "summary-unavailable", reason: read.kind };
      return restorePracticeRecord(read.summary, pair.detail);
    },
    /** 삭제 확인 대상을 읽는다. - 인수 : target : 개별/곡/손상 정리. - 반환값 : 확인할 키 스냅샷. */
    async prepareDeletion(target) {
      let keys: IDBValidKey[];
      if (target.kind === "single") {
        const pair = await db().readPair(target.key);
        keys = pair.summary && readPracticeRecordSummary(pair.summary).kind === "valid" ? [pair.summary.key] : [];
      } else {
        const read = await db().query(target.kind === "chart" ? target.chart : undefined);
        keys = target.kind === "chart" ? getPracticeRecordDeletionKeys(read.rows, ...target.chart)
          : read.rows.filter(canCleanupPracticeRecord).map(row => row.key);
      }
      return Object.freeze({ kind: target.kind, keys: Object.freeze(keys), ...(target.kind === "chart" ? { chart: Object.freeze([...target.chart] as [string, number]) } : {}) });
    },
    /** 확인한 집합만 삭제한다. - 인수 : ticket : 사용자 확인 대상. - 반환값 : 삭제 완료 또는 재확인 필요. */
    async deleteRecords(ticket) {
      if (!ticket.keys.length) return "changed";
      return db().remove(ticket.keys, rows => {
        const eligible: PracticeDbRow[] = ticket.kind === "corrupted" ? rows.filter(canCleanupPracticeRecord)
          : rows.filter(row => readPracticeRecordSummary(row).kind === "valid");
        if (eligible.length !== ticket.keys.length) return false;
        return ticket.keys.every(key => eligible.some(row => indexedDB.cmp(key, row.key) === 0));
      }, ticket.chart);
    },
    /** 브라우저 보존 상태를 읽거나 요청한다. - 인수 : request : 명시적 요청 여부. - 반환값 : 보존 결과. */
    persistence(request = false) { return db().persistence(request); },
  };
}
