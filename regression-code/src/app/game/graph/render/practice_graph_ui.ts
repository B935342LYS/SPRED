/** 결과창에서 최종 DTO를 SVG로 표시하고 포인터·터치·키보드 조회를 제공한다. */
import type { PracticeGraphData } from "../practice_graph_display_types";
import type { PracticeGraphSeries } from "../practice_graph_aggregate_types";
import { isPracticeGraphData } from "../data/practice_graph_data";
import { PRACTICE_GRAPH_STATE as STATE } from "../practice_graph_display_types";

const NS = "http://www.w3.org/2000/svg";
/** SVG 요소를 만든다. - 인수 : tag : 태그. - 인수 : attributes : 속성. - 반환값 : SVG 요소. */
function svg(tag: string, attributes: Record<string, string | number>): SVGElement {
  const element = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
  return element;
}

/** 원곡 시각을 분:초로 표시한다. - 인수 : ms : 시각. - 반환값 : 표시 문자열. */
function time(ms: number): string { return `${Math.floor(ms / 60000)}:${((ms % 60000) / 1000).toFixed(2).padStart(5, "0")}`; }

/**
 * 화면용 대표점을 최대 100개 선택한다. 저장된 값·시각은 변경하지 않는다.
 * - 인수 : data : 검증된 그래프
 * - 인수 : series : 계열
 * - 반환값 : 시각순 실제 행 번호
 */
function selectTrendPoints(data: PracticeGraphData, series: PracticeGraphSeries): number[] {
  const rows = data.rows;
  const indices = Array.from(rows.atMs.keys()).filter(i => rows.rowKind[i] === 0 && (rows[`${series}State`][i] & 3) === STATE.valid);
  if (indices.length <= 100) return indices;
  const first = indices[0], last = indices[indices.length - 1];
  const start = rows.atMs[first], duration = rows.atMs[last] - start;
  const buckets = new Map<number, number[]>();
  // 첫점·끝점 외의 관측을 98개 시간 구간으로 나눈다. 긴 공백에 새 점은 만들지 않는다.
  for (const i of indices.slice(1, -1)) {
    const bucket = duration > 0 ? Math.min(97, Math.floor((rows.atMs[i] - start) / duration * 98)) : 0;
    const entries = buckets.get(bucket) ?? [];
    entries.push(i); buckets.set(bucket, entries);
  }
  const selected = [first];
  for (const entries of buckets.values()) {
    const mean = entries.reduce((sum, i) => sum + rows[series][i], 0) / entries.length;
    let representative = entries[0];
    for (const i of entries) {
      if (Math.abs(rows[series][i] - mean) < Math.abs(rows[series][representative] - mean)) representative = i;
    }
    selected.push(representative);
  }
  selected.push(last);
  return selected;
}

/**
 * 결과창 그래프를 교체한다. 닫을 때 DOM과 이벤트가 참조하는 DTO를 해제한다.
 * - 인수 : dialog : 결과 대화상자
 * - 인수 : data : 확정 그래프 또는 없음
 * - 인수 : failed : 수집 오류 여부
 * - 반환값 : 없음
 */
export function renderPracticeGraph(dialog: HTMLDialogElement, data: PracticeGraphData | null, failed = false): void {
  const previous = dialog.querySelector(".practice-graph");
  previous?.remove();
  const host = document.createElement("section");
  host.className = "practice-graph";
  host.setAttribute("aria-label", "Analysis");
  (dialog.querySelector("form") ?? dialog).append(host);
  const heading = document.createElement("h3"); heading.textContent = "Analysis"; host.append(heading);
  if (!data || !isPracticeGraphData(data)) {
    const message = document.createElement("p");
    message.textContent = failed ? "그래프를 수집하지 못했습니다. 점수 결과는 유지됩니다." : "측정값 없음";
    host.append(message); return;
  }
  const graph = data;
  const rows = graph.rows;
  const modern = graph.graphFormatVersion !== 1;
  const suffix = modern ? "" : "%";
  const titleText = "Analysis";
  heading.textContent = titleText;
  host.setAttribute("aria-label", titleText);
  let lastPointMs = -1;
  for (let i = 0; i < rows.atMs.length; i += 1) if (rows.rowKind[i] === 0) lastPointMs = Math.max(lastPointMs, rows.atMs[i]);
  // 저장 범위는 유지하고 표시 시간축만 마지막 실제 판정까지 줄인다. 점이 없으면 원래 범위를 쓴다.
  const duration = lastPointMs > 0 ? lastPointMs : graph.rangeEndMs - graph.rangeStartMs;
  let selectedMs = 0;
  const legend = document.createElement("p");
  legend.className = "practice-graph-legend";
  const pitchKey = document.createElement("span"); pitchKey.style.color = "#059669"; pitchKey.textContent = "━ 음정 (Pitch)"; legend.append(pitchKey);
  if (graph.timingEnabled) {
    const timingKey = document.createElement("span"); timingKey.style.color = "#6366f1"; timingKey.textContent = "  ─ 타이밍 (Timing)"; legend.append(timingKey);
  } else legend.append(" · Easy");
  host.append(legend);
  const chart = svg("svg", { viewBox: "0 0 800 240", role: "img", tabindex: 0, "aria-label": "음정·타이밍 분석. 방향키로 실제 측정점 조회" });
  chart.classList.add("practice-graph-chart");
  /** 상대 시각을 x로 변환한다. - 인수 : ms : 경과 시각. - 반환값 : SVG 좌표. */
  function x(ms: number): number { return lastPointMs === 0 ? 790 : 42 + Math.max(0, Math.min(1, ms / duration)) * 748; }
  /** 정확도를 y로 변환한다. - 인수 : value : 정수 정확도. - 반환값 : SVG 좌표. */
  function y(value: number): number { return 216 - value / 10000 * 196; }
  /** 두 실제 표시점을 직선으로 잇는다. - 인수 : start/end : 시각. - 인수 : first/last : 값. - 인수 : attrs : 속성. - 반환값 : 없음. */
  function drawSegment(start: number, first: number, end: number, last: number, attrs: Record<string, string | number>): void {
    chart.append(svg("line", { x1: x(start), y1: y(first), x2: x(end), y2: y(last), ...attrs }));
  }
  // 숫자 눈금과 내부 격자 없이 네 변의 틀만 표시한다.
  chart.append(svg("rect", { x: 42, y: 20, width: 748, height: 196, fill: "none", stroke: "currentColor", opacity: 0.2 }));
  const seriesList: PracticeGraphSeries[] = graph.timingEnabled ? ["pitch", "timing"] : ["pitch"];
  for (const series of seriesList) {
    const color = series === "pitch" ? "#059669" : "#9333ea";
    const selected = selectTrendPoints(graph, series);
    const pointCount = selected.length;
    let previous = -1;
    for (const i of selected) {
      if (previous >= 0) drawSegment(rows.atMs[previous], rows[series][previous], rows.atMs[i], rows[series][i],
        { stroke: color, "stroke-width": series === "pitch" ? 3 : 1.5, "stroke-linecap": "round" });
      chart.append(svg("circle", { cx: x(rows.atMs[i]), cy: y(rows[series][i]), r: pointCount === 1 ? 2 : 0, fill: color }));
      previous = i;
    }
  }
  const f = graph.features;
  for (let i = 0; i < f.atMs.length; i += 1) {
    const summary = (f.kind[i] & 16) !== 0;
    const kind = f.kind[i] & 3;
    const featureColor = "#f59e0b";
    const featureStroke = "#b45309";
    if (!summary && kind >= 2) chart.append(svg("rect", { x: x(f.startMs[i]), y: 20,
      width: Math.max(1, x(f.endMs[i]) - x(f.startMs[i])), height: 196, fill: featureColor, opacity: 0.08 }));
    const series = f.series[i] === 0 ? "pitch" : "timing";
    let markerY = y(f.minimum[i]);
    if (modern) {
      const match = rows.atMs.findIndex((at, index) => at === f.atMs[i] && rows.rowKind[index] === 0 &&
        (rows[`${series}State`][index] & 3) === STATE.valid);
      markerY = match < 0 ? (series === "pitch" ? 222 : 232) : y(rows[series][match]);
    }
    const marker = svg("circle", { cx: x(f.atMs[i]), cy: markerY, r: summary ? 5 : 3.5,
      fill: summary ? "none" : featureColor, stroke: featureStroke, "data-summary": String(summary) });
    const title = svg("title", {}); title.textContent = `${summary ? "요약 · " : ""}${["순간 실수", "급락", "지속 실패", "반복 실패"][kind]} · ${f.count[i]}회`;
    let errorText = "";
    if (graph.graphFormatVersion !== 1) {
      const error = graph.features.rawError[i], source = graph.features.errorSource[i];
      errorText = source === 2 ? "타이밍 완화 인정" : source === 0 ? "실측 오차 없음" : series === "pitch"
        ? `음정 오차 ${error.toFixed(1)}cent` : `타이밍 ${Math.abs(error).toFixed(1)}ms ${error < 0 ? "빠름" : error > 0 ? "늦음" : "정시"}`;
      title.textContent += ` · 대표 시점 오차: ${errorText}`;
    }
    title.textContent = `${time(f.atMs[i] + graph.rangeStartMs)} · ${title.textContent}`;
    marker.setAttribute("tabindex", "0"); marker.setAttribute("role", "img"); marker.setAttribute("aria-label", title.textContent!);
    marker.append(title); chart.append(marker);
  }
  host.append(chart);
  const output = document.createElement("output"); output.className = "practice-graph-readout"; output.setAttribute("aria-live", "polite"); host.append(output);
  const stamp = document.createElement("span"); stamp.className = "practice-graph-stamp";
  const pitchReading = document.createElement("span"), timingReading = document.createElement("span");
  output.append(stamp, pitchReading);
  if (graph.timingEnabled) output.append(timingReading);
  // 압축 상태는 긴 하단 안내 대신 그래프 제목의 설명으로 남긴다.
  heading.title = ["선은 계열당 최대 100개 대표점의 추세입니다. 조회와 특이점은 보관된 실제 관측값을 보여줍니다.", graph.displayCompressed ? "표시 요약: 실제 관측의 대표점을 연결한 추세선입니다. 선 위의 중간값은 측정값이 아닙니다." : "",
    graph.featuresCompressed ? "특이점 요약: 여러 실수를 묶었으며 연속 실패 범위가 아닙니다." : ""].filter(Boolean).join(" ");

  /** 가장 가까운 실제 관측점의 값과 시각을 조회한다. - 인수 : series : 선. - 인수 : atMs : 조회 위치. - 반환값 : 표시 문자열. */
  function read(series: PracticeGraphSeries, atMs: number): string {
    let nearest = -1, distance = Infinity;
    for (let i = 0; i < rows.atMs.length; i += 1) {
      if (rows.rowKind[i] !== 0 || (rows[`${series}State`][i] & 3) !== STATE.valid) continue;
      const delta = Math.abs(rows.atMs[i] - atMs);
      if (delta < distance) { distance = delta; nearest = i; }
    }
    if (nearest < 0) return "—";
    const value = `${(rows[series][nearest] / 100).toFixed(1)}${suffix}`;
    return distance < 0.001 ? value : `${value} (${time(rows.atMs[nearest] + graph.rangeStartMs)})`;
  }
  /** 조회 위치를 화면과 접근성 값에 반영한다. - 인수 : atMs : 상대 ms. - 반환값 : 없음. */
  function update(atMs: number): void {
    selectedMs = atMs; chart.setAttribute("data-selected-ms", String(atMs));
    stamp.textContent = `${time(atMs + graph.rangeStartMs)} · ${(atMs / duration * 100).toFixed(1)}%`;
    pitchReading.textContent = `음정 ${read("pitch", atMs)}`;
    timingReading.textContent = `타이밍 ${read("timing", atMs)}`;
    pitchReading.title = pitchReading.textContent; timingReading.title = timingReading.textContent;
    const text = [stamp.textContent, pitchReading.textContent, ...(graph.timingEnabled ? [timingReading.textContent] : [])].join(" · ");
    chart.setAttribute("aria-label", `${text}. 방향키로 조회`);
  }
  /** 가까운 실제 점으로 조회 위치를 맞춘다. - 인수 : value : 상대 ms. - 반환값 : 선택 시각. */
  function snap(value: number): number {
    let nearest = value, distance = Infinity;
    for (let i = 0; i < rows.atMs.length; i += 1) if (rows.rowKind[i] === 0 && Math.abs(rows.atMs[i] - value) < distance) {
      nearest = rows.atMs[i]; distance = Math.abs(nearest - value);
    }
    return nearest;
  }
  // 방향키는 인접 실제 표시점으로 이동하여 반올림/스냅 때문에 같은 위치에 갇히지 않는다.
  chart.addEventListener("keydown", ((event: KeyboardEvent) => {
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault(); update(event.key === "Home" ? snap(0) : Math.max(0, lastPointMs)); return;
    }
    const direction = ["ArrowRight", "ArrowUp"].includes(event.key) ? 1 : ["ArrowLeft", "ArrowDown"].includes(event.key) ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    const current = selectedMs;
    let next = direction > 0 ? duration : 0;
    for (let i = 0; i < rows.atMs.length; i += 1) {
      const at = rows.atMs[i];
      if (rows.rowKind[i] === 0 && (direction > 0 ? at > current + 0.001 && at < next : at < current - 0.001 && at > next)) next = at;
    }
    update(next);
  }) as EventListener);
  /** 포인터 위치를 악보 시각으로 변환한다. - 인수 : event : 포인터. - 반환값 : 없음. */
  function pointer(event: PointerEvent): void {
    const rect = chart.getBoundingClientRect();
    update(snap(Math.max(0, Math.min(duration, ((event.clientX - rect.left) / rect.width * 800 - 42) / 748 * duration))));
  }
  chart.addEventListener("pointermove", pointer as EventListener);
  chart.addEventListener("pointerdown", pointer as EventListener);
  update(snap(0));
  // close 시 listener를 가진 DOM을 제거하여 최종 DTO 참조도 함께 해제한다.
  dialog.addEventListener("close", () => host.remove(), { once: true });
}
