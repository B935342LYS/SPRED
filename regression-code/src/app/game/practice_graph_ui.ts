/** 결과창에서 최종 DTO를 SVG로 표시하고 포인터·터치·키보드 조회를 제공한다. */
import type { PracticeGraphData } from "./practice_graph_display_types";
import type { PracticeGraphSeries } from "./practice_graph_aggregate_types";
import { canConnectPracticeGraphPoints, isPracticeGraphData } from "./practice_graph_data";
import { PRACTICE_GRAPH_STATE as STATE } from "./practice_graph_display_types";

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
 * 결과창 그래프를 교체한다. 닫을 때 DOM과 이벤트가 참조하는 DTO를 해제한다.
 * - 인수 : dialog : 결과 대화상자
 * - 인수 : data : 확정 그래프 또는 없음
 * - 인수 : failed : 수집 오류 여부
 * - 반환값 : 없음
 */
export function renderPracticeGraph(dialog: HTMLDialogElement, data: PracticeGraphData | null, failed = false): void {
  dialog.querySelector(".practice-graph")?.remove();
  const host = document.createElement("section");
  host.className = "practice-graph";
  host.setAttribute("aria-label", "Accuracy over time");
  (dialog.querySelector("form") ?? dialog).append(host);
  const heading = document.createElement("h3"); heading.textContent = "Accuracy over time"; host.append(heading);
  if (!data || !isPracticeGraphData(data)) {
    const message = document.createElement("p");
    message.textContent = failed ? "그래프를 수집하지 못했습니다. 점수 결과는 유지됩니다." : "측정값 없음";
    host.append(message); return;
  }
  const graph = data;
  const rows = graph.rows;
  let lastPointMs = -1;
  for (let i = 0; i < rows.atMs.length; i += 1) if (rows.rowKind[i] === 0) lastPointMs = Math.max(lastPointMs, rows.atMs[i]);
  // 저장 범위는 유지하고 표시 시간축만 마지막 실제 판정까지 줄인다. 점이 없으면 원래 범위를 쓴다.
  const duration = lastPointMs > 0 ? lastPointMs : graph.rangeEndMs - graph.rangeStartMs;
  let selectedMs = 0;
  const legend = document.createElement("p");
  legend.className = "practice-graph-legend";
  const pitchKey = document.createElement("span"); pitchKey.style.color = "#059669"; pitchKey.textContent = "● 음정 (Pitch)"; legend.append(pitchKey);
  if (graph.timingEnabled) {
    const timingKey = document.createElement("span"); timingKey.style.color = "#6366f1"; timingKey.textContent = "  ┄ 타이밍 (Timing)"; legend.append(timingKey);
  } else legend.append(" · Easy");
  host.append(legend);
  const chart = svg("svg", { viewBox: "0 0 800 240", role: "img", tabindex: 0, "aria-label": "음정·타이밍 정확도, 세로축 0~100%. 방향키로 조회" });
  chart.classList.add("practice-graph-chart");
  /** 상대 시각을 x로 변환한다. - 인수 : ms : 경과 시각. - 반환값 : SVG 좌표. */
  function x(ms: number): number { return lastPointMs === 0 ? 790 : 42 + Math.max(0, Math.min(1, ms / duration)) * 748; }
  /** 정확도를 y로 변환한다. - 인수 : value : 정수 정확도. - 반환값 : SVG 좌표. */
  function y(value: number): number { return 216 - value / 10000 * 196; }
  for (const value of [0, 5000, 10000]) {
    chart.append(svg("line", { x1: 42, x2: 790, y1: y(value), y2: y(value), stroke: "currentColor", opacity: 0.15 }));
    const label = svg("text", { x: 36, y: y(value) + 4, "text-anchor": "end", fill: "currentColor", "font-size": 16 });
    label.textContent = `${value / 100}%`; chart.append(label);
  }
  for (const progress of [0, 0.25, 0.5, 0.75, 1]) chart.append(svg("line", {
    x1: 42 + progress * 748, x2: 42 + progress * 748, y1: 20, y2: 216, stroke: "currentColor", opacity: 0.08,
  }));
  const seriesList: PracticeGraphSeries[] = graph.timingEnabled ? ["pitch", "timing"] : ["pitch"];
  for (const series of seriesList) {
    const color = series === "pitch" ? "#059669" : "#9333ea";
    let previous = -1;
    for (let i = 0; i < rows.atMs.length; i += 1) {
      const state = rows[`${series}State`][i];
      if (state === STATE.absent) continue;
      if (rows.rowKind[i] === 1) {
        if (lastPointMs >= 0 && rows.startMs[i] >= lastPointMs) continue;
        if (state === STATE.interpolated) {
          const width = x(rows.endMs[i]) - x(rows.startMs[i]);
          const rise = Math.abs(y(rows[series][i]) - y(rows[`${series}End`][i]));
          // 전체 폭의 0.5% 이하에서 가파르게 뛰는 보간은 세로 점선처럼 보여 선만 숨긴다.
          // 실제 값·보간 범위·조회 상태는 그대로 유지한다.
          if (width > 3.74 || rise <= width * 4) chart.append(svg("line", { x1: x(rows.startMs[i]), x2: x(rows.endMs[i]),
            y1: y(rows[series][i]), y2: y(rows[`${series}End`][i]), stroke: color, "stroke-width": 2, "stroke-dasharray": "2 5", opacity: 0.65 }));
        }
        else if (state !== STATE.rest) chart.append(svg("rect", { x: x(rows.startMs[i]), y: series === "pitch" ? 220 : 228,
          width: Math.max(1, x(rows.endMs[i]) - x(rows.startMs[i])), height: 5, fill: series === "timing" ? "#6366f1" : color, opacity: state === STATE.mixed ? 0.35 : 0.18 }));
        continue;
      }
      if (previous >= 0 && canConnectPracticeGraphPoints(graph, series, previous, i)) chart.append(svg("line", {
        x1: x(rows.atMs[previous]), x2: x(rows.atMs[i]), y1: y(rows[series][previous]), y2: y(rows[series][i]), stroke: color,
        "stroke-width": 2, ...(series === "timing" ? { "stroke-dasharray": "6 3" } : {}),
      }));
      chart.append(svg("circle", { cx: x(rows.atMs[i]), cy: y(rows[series][i]), r: 2, fill: color }));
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
    const marker = svg("circle", { cx: x(f.atMs[i]), cy: y(f.minimum[i]), r: summary ? 5 : 3.5,
      fill: summary ? "none" : featureColor, stroke: featureStroke, "data-summary": String(summary) });
    const title = svg("title", {}); title.textContent = `${summary ? "요약 · " : ""}${["순간 실수", "급락", "지속 실패", "반복 실패"][kind]} · ${f.count[i]}회`;
    marker.append(title); chart.append(marker);
  }
  host.append(chart);
  const output = document.createElement("output"); output.className = "practice-graph-readout"; output.setAttribute("aria-live", "polite"); host.append(output);
  const stamp = document.createElement("span"); stamp.className = "practice-graph-stamp";
  const pitchReading = document.createElement("span"), timingReading = document.createElement("span");
  output.append(stamp, pitchReading);
  if (graph.timingEnabled) output.append(timingReading);
  // 압축 상태는 긴 하단 안내 대신 그래프 제목의 설명으로 남긴다.
  heading.title = [graph.displayCompressed ? "표시 요약: 짧은 공백의 정확한 위치가 일부 생략될 수 있습니다." : "",
    graph.featuresCompressed ? "특이점 요약: 여러 실수를 묶었으며 연속 실패 범위가 아닙니다." : ""].filter(Boolean).join(" ");

  /** 해당 시각의 실제 점 또는 승인 보간을 조회한다. - 인수 : series : 선. - 인수 : atMs : 상대 ms. - 반환값 : 조회 문자열. */
  function read(series: PracticeGraphSeries, atMs: number): string {
    let nearest = -1, distance = Infinity;
    let status = "—";
    for (let i = 0; i < rows.atMs.length; i += 1) {
      const state = rows[`${series}State`][i];
      if (state === STATE.absent) continue;
      if (rows.rowKind[i] === 0) {
        const delta = Math.abs(rows.atMs[i] - atMs);
        if (delta < distance) { distance = delta; nearest = i; }
      } else if (rows.startMs[i] <= atMs && atMs <= rows.endMs[i]) {
        if (state === STATE.interpolated && status !== "혼합 구간") {
          const ratio = (atMs - rows.startMs[i]) / (rows.endMs[i] - rows.startMs[i]);
          status = `${((rows[series][i] + (rows[`${series}End`][i] - rows[series][i]) * ratio) / 100).toFixed(1)}% (보간)`;
        } else if (state === STATE.mixed) status = "혼합 구간";
        else if (state === STATE.rest) status = "쉼";
        else if (state === STATE.missing) status = "미측정";
      }
    }
    if (nearest >= 0 && distance < 0.001) return `${(rows[series][nearest] / 100).toFixed(1)}%`;
    return status;
  }
  /** 조회 위치를 화면과 접근성 값에 반영한다. - 인수 : atMs : 상대 ms. - 반환값 : 없음. */
  function update(atMs: number): void {
    selectedMs = atMs; chart.setAttribute("data-selected-ms", String(atMs));
    stamp.textContent = `${time(atMs + graph.rangeStartMs)} · ${(atMs / duration * 100).toFixed(1)}%`;
    pitchReading.textContent = `음정 ${read("pitch", atMs)}`;
    timingReading.textContent = `타이밍 ${read("timing", atMs)}`;
    const text = [stamp.textContent, pitchReading.textContent, ...(graph.timingEnabled ? [timingReading.textContent] : [])].join(" · ");
    chart.setAttribute("aria-label", `${text}. 방향키로 조회`);
  }
  /** 가까운 실제 점으로 조회 위치를 맞춘다. - 인수 : value : 상대 ms. - 반환값 : 선택 시각. */
  function snap(value: number): number {
    if (lastPointMs === 0) return 0;
    if (value <= 0 || value >= duration) return value;
    // 음정 공백·보간 안에서는 그 위치를 조회하고, 정상 구간에서는 실제 표시점 시각을 선택한다.
    for (let i = 0; i < rows.atMs.length; i += 1) if (rows.rowKind[i] === 1 && rows.pitchState[i] !== STATE.absent &&
      rows.startMs[i] < value && value < rows.endMs[i]) return value;
    let nearest = value, distance = Infinity;
    for (let i = 0; i < rows.atMs.length; i += 1) if (rows.rowKind[i] === 0 && Math.abs(rows.atMs[i] - value) < distance) {
      nearest = rows.atMs[i]; distance = Math.abs(nearest - value);
    }
    return nearest;
  }
  // 방향키는 인접 실제 표시점으로 이동하여 반올림/스냅 때문에 같은 위치에 갇히지 않는다.
  chart.addEventListener("keydown", ((event: KeyboardEvent) => {
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault(); update(event.key === "Home" ? 0 : Math.max(0, lastPointMs)); return;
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
  update(0);
  // close 시 listener를 가진 DOM을 제거하여 최종 DTO 참조도 함께 해제한다.
  dialog.addEventListener("close", () => host.remove(), { once: true });
}
