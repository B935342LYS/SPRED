/** 결과창의 공통 Canvas·선택 화면·Trend 조회·수명을 관리한다. */
import type { PracticeGraphData } from "../practice_graph_display_types";
import type { PracticeGraphSeries } from "../practice_graph_aggregate_types";
import { preparePracticeGraphTrend } from "../calculate/practice_graph_trend";
import { isPracticeGraphData } from "../data/practice_graph_data";
import { PRACTICE_GRAPH_STATE as STATE } from "../practice_graph_display_types";
import { createPracticeGraphLayout, paintPracticeGraph, GRAPH_HEIGHT, SERIES_COLOR,
  type PracticeGraphView, type PracticeGraphMarker, type PracticeGraphColors } from "./practice_graph_canvas";

const active = new WeakMap<HTMLDialogElement, () => void>();

/** 원곡 시각을 분:초로 표시한다. - 인수 : ms : 시각. - 반환값 : 표시 문자열. */
function time(ms: number): string { return `${Math.floor(ms / 60000)}:${((ms % 60000) / 1000).toFixed(2).padStart(5, "0")}`; }

/**
 * 특이점의 표시값과 설명을 결과당 준비한다. 원래 대표 시각을 변경하지 않는다.
 * - 인수 : graph : 검증된 결과
 * - 반환값 : Canvas와 접근성 버튼이 공유할 마커
 */
function prepareMarkers(graph: PracticeGraphData): PracticeGraphMarker[] {
  const rows = graph.rows, f = graph.features;
  return Array.from(f.atMs, (atMs, i) => {
    const series = f.series[i] === 0 ? "pitch" : "timing", kind = f.kind[i] & 3, summary = (f.kind[i] & 16) !== 0;
    const match = rows.atMs.findIndex((at, index) => at === atMs && rows.rowKind[index] === 0 && (rows[`${series}State`][index] & 3) === STATE.valid);
    const value = graph.graphFormatVersion === 1 ? f.minimum[i] : match < 0 ? null : rows[series][match];
    let label = `${time(atMs + graph.rangeStartMs)} · ${summary ? "요약 · " : ""}${["순간 실수", "급락", "지속 실패", "반복 실패"][kind]} · ${f.count[i]}회`;
    if (graph.graphFormatVersion !== 1) {
      const error = graph.features.rawError[i], source = graph.features.errorSource[i];
      const detail = source === 2 ? "타이밍 완화 인정" : source === 0 ? "실측 오차 없음" : series === "pitch"
        ? `음정 오차 ${error.toFixed(1)}cent` : `타이밍 ${Math.abs(error).toFixed(1)}ms ${error < 0 ? "빠름" : error > 0 ? "늦음" : "정시"}`;
      label += ` · 대표 시점 오차: ${detail}`;
    }
    return { atMs, startMs: f.startMs[i], endMs: f.endMs[i], value, series, kind, summary, label };
  });
}

/**
 * 그래프를 교체하며 이전 리스너·observer·예약 프레임·Canvas 버퍼를 해제한다.
 * - 인수 : dialog : 결과 대화상자
 * - 인수 : data : 최종 데이터 또는 없음
 * - 인수 : failed : 수집 오류 여부
 * - 반환값 : 없음
 */
export function renderPracticeGraph(dialog: HTMLDialogElement, data: PracticeGraphData | null, failed = false): void {
  active.get(dialog)?.();
  const host = document.createElement("section"); host.className = "practice-graph"; host.setAttribute("aria-label", "Analysis");
  const heading = document.createElement("h3"); heading.textContent = "Analysis";
  const select = document.createElement("select"); select.className = "practice-graph-select"; select.setAttribute("aria-label", "Analysis 그래프 종류");
  for (const [value, label] of [["trend", "Trend"], ["pitch", "Pitch Deviation"], ["timing", "Timing Deviation"]]) {
    const option = document.createElement("option"); option.value = value; option.textContent = label; select.append(option);
  }
  const legend = document.createElement("p"); legend.className = "practice-graph-legend";
  const plot = document.createElement("div"); plot.className = "practice-graph-plot";
  const chart = document.createElement("canvas"); chart.className = "practice-graph-chart"; chart.setAttribute("role", "img");
  const markerHost = document.createElement("div"); markerHost.className = "practice-graph-markers";
  const message = document.createElement("p"); message.className = "practice-graph-message";
  const tooltip = document.createElement("div"); tooltip.className = "practice-graph-tooltip"; tooltip.hidden = true;
  plot.append(chart, markerHost, message, tooltip);
  const output = document.createElement("output"); output.className = "practice-graph-readout"; output.setAttribute("aria-live", "polite");
  const stamp = document.createElement("span"); stamp.className = "practice-graph-stamp";
  const pitchReading = document.createElement("span"), timingReading = document.createElement("span");
  output.append(stamp, pitchReading, timingReading);
  host.append(heading, select, legend, plot, output); (dialog.querySelector("form") ?? dialog).append(host);
  const abort = new AbortController();
  const graph = data && isPracticeGraphData(data) ? data : null;
  let frame = 0, disposed = false;
  let observer: ResizeObserver | undefined, dprQuery: MediaQueryList | undefined;
  /** 화면 참조와 예약된 그리기를 해제한다. - 인수 : 없음. - 반환값 : 없음. */
  function dispose(): void {
    if (disposed) return;
    disposed = true; abort.abort(); observer?.disconnect(); dprQuery?.removeEventListener("change", changedDpr);
    cancelAnimationFrame(frame); chart.width = chart.height = 0; host.remove(); active.delete(dialog);
  }
  active.set(dialog, dispose); dialog.addEventListener("close", dispose, { signal: abort.signal });
  if (!graph) {
    message.textContent = failed ? "그래프를 수집하지 못했습니다. 점수 결과는 유지됩니다." : "측정값 없음";
    chart.setAttribute("aria-label", message.textContent); chart.hidden = true; return;
  }
  const rows = graph.rows, trend = preparePracticeGraphTrend(graph), markers = prepareMarkers(graph);
  let lastPointMs = -1;
  for (let i = 0; i < rows.atMs.length; i++) if (rows.rowKind[i] === 0) lastPointMs = Math.max(lastPointMs, rows.atMs[i]);
  if (graph.graphFormatVersion === 4) lastPointMs = graph.displayEndMs ?? -1;
  let layout = createPracticeGraphLayout(300, lastPointMs, graph.rangeEndMs - graph.rangeStartMs);
  let view: PracticeGraphView = "trend", selectedMs = 0;
  let lastWidth = -1, lastDpr = -1, lastView = "";
  const markerButtons = markers.map(marker => {
    const button = document.createElement("button"); button.type = "button"; button.className = "practice-graph-marker";
    button.setAttribute("aria-label", marker.label); button.dataset.summary = String(marker.summary);
    /** 특이점 설명을 고정 영역 안에 표시한다. - 인수 : 없음. - 반환값 : 없음. */
    function show(): void { tooltip.textContent = marker.label; tooltip.hidden = false; }
    /** 설명을 숨긴다. - 인수 : 없음. - 반환값 : 없음. */
    function hide(): void { tooltip.hidden = true; }
    button.addEventListener("focus", show, { signal: abort.signal }); button.addEventListener("blur", hide, { signal: abort.signal });
    button.addEventListener("pointerenter", show, { signal: abort.signal }); button.addEventListener("pointerleave", hide, { signal: abort.signal });
    button.addEventListener("click", show, { signal: abort.signal }); markerHost.append(button); return button;
  });
  heading.title = ["선은 계열당 최대 100개 대표점의 추세입니다. 조회와 특이점은 보관된 실제 관측값을 보여줍니다.",
    graph.displayCompressed ? "표시 요약: 선 위의 중간값은 측정값이 아닙니다." : "",
    graph.featuresCompressed ? "특이점 요약: 여러 실수를 묶었으며 연속 실패 범위가 아닙니다." : ""].filter(Boolean).join(" ");

  /** 상위 판정 목록의 실제 색을 읽는다. - 인수 : name : 판정. - 인수 : fallback : 기본색. - 반환값 : CSS 색. */
  function judgeColor(name: string, fallback: string): string {
    const element = dialog.querySelector(`.result-judge-${name}`); return element ? getComputedStyle(element).color : fallback;
  }
  /** 선택 화면을 필요한 경우에만 새 크기로 그린다. - 인수 : 없음. - 반환값 : 없음. */
  function draw(): void {
    frame = 0; if (disposed || !graph) return;
    const width = chart.getBoundingClientRect().width, dpr = window.devicePixelRatio || 1;
    if (width <= 0 || (width === lastWidth && dpr === lastDpr && view === lastView)) return;
    lastWidth = width; lastDpr = dpr; lastView = view;
    chart.width = Math.round(width * dpr); chart.height = Math.round(GRAPH_HEIGHT * dpr);
    layout = createPracticeGraphLayout(width, lastPointMs, graph.rangeEndMs - graph.rangeStartMs);
    const ctx = chart.getContext("2d");
    if (!ctx) { message.textContent = "그래프를 표시할 수 없습니다."; message.hidden = false; return; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors: PracticeGraphColors = { text: getComputedStyle(host).color, ok: judgeColor("ok", "#1479b8"),
      bad: judgeColor("bad", "#b46913"), miss: judgeColor("miss", "#c83333"), early: judgeColor("early", "#1479b8"), late: judgeColor("late", "#c83333") };
    paintPracticeGraph(ctx, width, graph, trend, markers, view, layout, colors);
    for (let i = 0; i < markers.length; i++) {
      markerButtons[i].style.left = `${layout.x(markers[i].atMs)}px`;
      markerButtons[i].style.top = `${layout.markerY(markers[i])}px`;
    }
  }
  /** 같은 프레임의 그리기 요청을 합친다. - 인수 : 없음. - 반환값 : 없음. */
  function schedule(): void { if (!disposed && !frame) frame = requestAnimationFrame(draw); }
  /** DPR 변경 후 새 해상도 조건으로 감시를 갱신한다. - 인수 : 없음. - 반환값 : 없음. */
  function changedDpr(): void {
    dprQuery?.removeEventListener("change", changedDpr);
    dprQuery = matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
    dprQuery.addEventListener("change", changedDpr); schedule();
  }
  /** 가장 가까운 보관된 실제 값을 읽는다. - 인수 : series : 계열. - 인수 : atMs : 시각. - 반환값 : 값/시각. */
  function read(series: PracticeGraphSeries, atMs: number): string {
    let nearest = -1, distance = Infinity;
    for (let i = 0; i < rows.atMs.length; i++) {
      if (rows.rowKind[i] !== 0 || (rows[`${series}State`][i] & 3) !== STATE.valid) continue;
      const delta = Math.abs(rows.atMs[i] - atMs); if (delta < distance) { distance = delta; nearest = i; }
    }
    if (nearest < 0) return "—";
    const value = `${(rows[series][nearest] / 100).toFixed(1)}${graph!.graphFormatVersion === 1 ? "%" : ""}`;
    return distance < .001 ? value : `${value} (${time(rows.atMs[nearest] + graph!.rangeStartMs)})`;
  }
  /** 조회 텍스트만 갱신하며 Canvas는 다시 그리지 않는다. - 인수 : atMs : 상대 시각. - 반환값 : 없음. */
  function update(atMs: number): void {
    selectedMs = atMs; chart.dataset.selectedMs = String(atMs);
    stamp.textContent = `${time(atMs + graph!.rangeStartMs)} · ${(atMs / layout.duration * 100).toFixed(1)}%`;
    pitchReading.textContent = `음정 ${read("pitch", atMs)}`;
    timingReading.textContent = graph!.timingEnabled ? `타이밍 ${read("timing", atMs)}` : "";
    pitchReading.title = pitchReading.textContent; timingReading.title = timingReading.textContent;
    chart.setAttribute("aria-label", `${output.textContent}. 방향키로 실제 측정점 조회`);
  }
  /** 가까운 실제 점에 맞춘다. - 인수 : value : 상대 시각. - 반환값 : 선택 시각. */
  function snap(value: number): number {
    let nearest = 0, distance = Infinity;
    for (let i = 0; i < rows.atMs.length; i++) if (rows.rowKind[i] === 0 && Math.abs(rows.atMs[i] - value) < distance) {
      nearest = rows.atMs[i]; distance = Math.abs(nearest - value);
    }
    return nearest;
  }
  /** Trend의 인접 실제 점으로 이동한다. - 인수 : event : 키 입력. - 반환값 : 없음. */
  function keyboard(event: KeyboardEvent): void {
    if (event.key === "Home" || event.key === "End") { event.preventDefault(); update(snap(event.key === "Home" ? 0 : layout.duration)); return; }
    const direction = ["ArrowRight", "ArrowUp"].includes(event.key) ? 1 : ["ArrowLeft", "ArrowDown"].includes(event.key) ? -1 : 0;
    if (!direction) return;
    event.preventDefault(); let next = selectedMs;
    for (let i = 0; i < rows.atMs.length; i++) {
      const at = rows.atMs[i];
      if (rows.rowKind[i] === 0 && (direction > 0 ? at > selectedMs + .001 && (next === selectedMs || at < next) : at < selectedMs - .001 && (next === selectedMs || at > next))) next = at;
    }
    update(next);
  }
  /** 포인터를 공통 시간축의 실제 점으로 맞춘다. - 인수 : event : 포인터. - 반환값 : 없음. */
  function pointer(event: PointerEvent): void { update(snap(layout.timeAt(event.clientX - chart.getBoundingClientRect().left))); }
  /** 선택 화면의 정보와 조회 이벤트를 교체한다. - 인수 : 없음. - 반환값 : 없음. */
  function changeView(): void {
    view = select.value as PracticeGraphView; host.dataset.view = view;
    chart.removeEventListener("keydown", keyboard); chart.removeEventListener("pointermove", pointer); chart.removeEventListener("pointerdown", pointer);
    tooltip.hidden = true; markerHost.hidden = view !== "trend"; chart.removeAttribute("data-selected-ms");
    chart.tabIndex = view === "trend" ? 0 : -1;
    legend.replaceChildren(); output.removeAttribute("title");
    if (view === "trend") {
      for (const series of graph!.timingEnabled ? ["pitch", "timing"] as const : ["pitch"] as const) {
        const key = document.createElement("span"); key.style.color = SERIES_COLOR[series];
        key.textContent = series === "pitch" ? "━ 음정 (Pitch)" : "  ─ 타이밍 (Timing)"; legend.append(key);
      }
      if (!graph!.timingEnabled) legend.append(" · Easy");
      message.textContent = trend.pitch.length + trend.timing.length === 0 ? "측정값 없음" : "";
      chart.addEventListener("keydown", keyboard, { signal: abort.signal }); chart.addEventListener("pointermove", pointer, { signal: abort.signal }); chart.addEventListener("pointerdown", pointer, { signal: abort.signal });
      update(selectedMs);
    } else {
      const direction = view === "pitch" ? "높음 (+) / 낮음 (−) · cent" : "늦음 (+) / 빠름 (−) · ms";
      legend.textContent = direction;
      message.textContent = view === "timing" && !graph!.timingEnabled ? "Easy 모드에서는 타이밍을 평가하지 않습니다." :
        graph!.graphFormatVersion !== 4 ? "이 기록에는 산점도 자료가 없습니다." : graph!.scatter[view].atMs.length === 0 ? "측정값 없음" : "";
      const detail = view === "pitch" ? "옥타브는 구분하지 않습니다. 반옥타브 −600cent는 방향이 아닌 표기 규칙입니다." : "Trem 합성 타이밍은 제외합니다.";
      output.title = `${direction}. ${detail} 경계선은 해당 항목의 판정 범위이며 최종 종합 판정이 아닙니다. 삼각형은 표시 범위 초과입니다.`;
      stamp.textContent = view === "pitch" ? "옥타브 구분 없음 · −600cent는 표기 규칙" : detail;
      pitchReading.textContent = "△ 범위 초과"; timingReading.textContent = "점별 조회 없음";
      pitchReading.removeAttribute("title"); timingReading.removeAttribute("title");
      chart.setAttribute("aria-label", `${select.selectedOptions[0].textContent}. ${output.title} ${message.textContent}`);
    }
    message.hidden = !message.textContent; schedule();
  }
  select.addEventListener("change", changeView, { signal: abort.signal });
  observer = new ResizeObserver(schedule); observer.observe(chart);
  window.addEventListener("resize", schedule, { signal: abort.signal }); changedDpr();
  selectedMs = snap(0); changeView(); cancelAnimationFrame(frame); draw();
}
