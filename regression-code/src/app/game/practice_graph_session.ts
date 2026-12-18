/** 실제 판정 관측을 평균·보간·표시 DTO로 연결하는 연습 한 번의 수명. */
import { createPracticeGraphInput } from "./practice_graph_input";
import { createPracticeGraphAggregator } from "./practice_graph_aggregate";
import { createPracticeGraphDisplayCollector } from "./practice_graph_display";
import { createPracticeGraphInterpolation } from "./practice_graph_interpolation";
import { getPracticeGraphRestsBetween } from "./practice_graph_timeline";
import type { GameScoringSampleResult, PracticeJudgeMode } from "./game_types";
import type { PracticeGraphTimeline } from "./practice_graph_types";
import type { PracticeGraphSeries, PracticeGraphAveragePoint } from "./practice_graph_aggregate_types";
import type { PracticeGraphData, PracticeGraphDisplayPoint, PracticeGraphGapEvidence } from "./practice_graph_display_types";

/** 정렬할 최소 관측. noOnset은 표본을 생성하지 않는다. */
type Event = { atMs: number; sequence: number; kind: "valid" | "invalid" | "excluded" | "gap"; accuracy?: number; targetKey?: string };
/** 양 끝 표시값이 확정될 때까지 유지하는 입력 공백 요약. */
type Gap = { -readonly [K in keyof PracticeGraphGapEvidence]: PracticeGraphGapEvidence[K] } & { startMs: number; left: PracticeGraphDisplayPoint | null };

/** 재생 시작부터 종료/폐기까지 소유하는 그래프 수집기. */
export type PracticeGraphSession = {
  /** 판정 시도를 전달한다. - 인수 : seconds : 보정 시각. - 인수 : sample : 판정/null. - 반환값 : 없음. */
  observe(seconds: number, sample: GameScoringSampleResult | null): void;
  /** 끝의 잔여 창을 확정한다. - 인수 : 없음. - 반환값 : 최종 그래프. */
  finish(): PracticeGraphData;
  /** 중단된 연습을 폐기한다. - 인수 : 없음. - 반환값 : 없음. */
  dispose(): void;
  /** 정렬 대기량을 확인한다. - 인수 : 없음. - 반환값 : 관측 개수. */
  getPendingCount(): number;
};

/**
 * 시간순 입력을 두 독립 집계기로 연결한다.
 * - 인수 : timeline : 실제 발음 구간과 연습 범위
 * - 인수 : mode : 연습 시작 당시 모드
 * - 인수 : maximumNoteDurationMs : 활성 원래 NoteEvent의 최대 길이. 쉼에서 시작점으로 귀속될 판정의 정렬 여유
 * - 반환값 : 세션 수집기
 */
export function createPracticeGraphSession(timeline: PracticeGraphTimeline, mode: PracticeJudgeMode, maximumNoteDurationMs: number): PracticeGraphSession {
  const input = createPracticeGraphInput(timeline, mode);
  const display = createPracticeGraphDisplayCollector(timeline.range.startMs, timeline.range.endMs, mode !== "easy");
  // 원래 노트 끝의 120ms grace까지 시작점 귀속이 가능하다. 임의 고정 지연으로 늦은 판정을 버리지 않는다.
  const reorderMs = Math.max(1250, maximumNoteDurationMs + 121);
  if (!Number.isFinite(reorderMs) || maximumNoteDurationMs < 0) throw new RangeError("Invalid graph reorder horizon.");
  let pending: Event[] = [];
  let previousMs: number | null = null;
  let closed = false;

  /** 발음 범위 안의 미측정만 표시한다. - 인수 : startMs : 시작. - 인수 : endMs : 끝. - 인수 : series : 선. - 반환값 : 없음. */
  function missing(startMs: number, endMs: number, series: PracticeGraphSeries): void {
    for (const range of timeline.sounding) {
      if (range.endMs <= startMs) continue;
      if (range.startMs >= endMs) break;
      const start = Math.max(startMs, range.startMs), end = Math.min(endMs, range.endMs);
      if (start < end) display.addSpan({ series, startMs: start, endMs: end, kind: "missing", startValue: 0, endValue: 0 });
    }
  }

  /** 한 선의 집계 경계와 표시 공백을 관리한다. - 인수 : series : 선. - 반환값 : 관측·확정 처리기. */
  function lane(series: PracticeGraphSeries) {
    let muted = false;
    let lastPoint: PracticeGraphDisplayPoint | null = null;
    let lastEventMs = timeline.range.startMs;
    let gap: Gap | null = null;
    let bridge: Gap | null = null;
    /** 확정 표시점에서 보간 양 끝을 해소한다. - 인수 : point : 평균. - 반환값 : 없음. */
    function onPoint(point: PracticeGraphAveragePoint): void {
      if (muted) return;
      const current = { series, atMs: point.atMs, value: point.shortMean ?? point.rawAccuracy, breakBefore: point.breakBefore };
      if (bridge) {
        const span = createPracticeGraphInterpolation(bridge.left, current, bridge);
        if (span) display.addSpan(span);
        else missing(bridge.startMs, current.atMs, series);
        bridge = null;
      }
      display.addPoint(point);
      lastPoint = current;
    }
    const aggregate = createPracticeGraphAggregator(series, { onPoint, onFeature: (feature) => { if (!muted) display.addFeature(feature); } });
    /** 집계를 끊고 실제 공백 이력을 누적한다. - 인수 : atMs : 경계 시각. - 인수 : reason : 원인. - 반환값 : 없음. */
    function cut(atMs: number, reason: "rest" | Event["kind"]): void {
      if (!gap) {
        aggregate.endSegment();
        // 정상 noOnset 기간까지 미측정으로 칠하지 않고 실제 무효 관측 시각부터 표시한다.
        gap = { startMs: atMs, left: lastPoint,
          invalidInputCount: 0, hasRest: false, hasAttackExcluded: false, hasCollectionGap: false };
      }
      if (reason === "invalid") gap.invalidInputCount += 1;
      if (reason === "excluded") gap.hasAttackExcluded = true;
      if (reason === "gap") gap.hasCollectionGap = true;
      if (reason === "rest") gap.hasRest = true;
      lastEventMs = Math.max(lastEventMs, atMs);
    }
    /** 귀속 시각순 관측을 처리한다. - 인수 : event : 실제 관측. - 반환값 : 없음. */
    function accept(event: Event): void {
      if (getPracticeGraphRestsBetween(timeline, lastEventMs, event.atMs).length) cut(event.atMs, "rest");
      if (event.kind === "valid") {
        if (gap) { bridge = gap; gap = null; }
        aggregate.push({ sequence: event.sequence, atMs: event.atMs, accuracy: event.accuracy!, targetKey: event.targetKey! });
      } else cut(event.atMs, event.kind);
      lastEventMs = event.atMs;
    }
    /** 잔여 표시값과 끝 공백을 확정한다. - 인수 : 없음. - 반환값 : 없음. */
    function finish(): void {
      aggregate.finish();
      if (gap) missing(gap.startMs, timeline.range.endMs, series);
      if (series === "pitch" && !lastPoint && !gap) missing(timeline.range.startMs, timeline.range.endMs, series);
      gap = null; bridge = null; lastPoint = null;
    }
    /** 출력을 폐기하고 집계 버퍼를 해제한다. - 인수 : 없음. - 반환값 : 없음. */
    function dispose(): void { muted = true; aggregate.finish(); gap = null; bridge = null; lastPoint = null; }
    return { accept, finish, dispose };
  }
  const pitch = lane("pitch"), timing = lane("timing");
  for (const rest of timeline.rests) for (const series of (mode === "easy" ? ["pitch"] : ["pitch", "timing"]) as PracticeGraphSeries[]) {
    display.addSpan({ series, ...rest, kind: "rest", startValue: 0, endValue: 0 });
  }

  /** 확정 가능한 타이밍만 시각순으로 전달한다. - 인수 : through : 확정 경계. - 반환값 : 없음. */
  function drain(through: number): void {
    pending.sort((a, b) => a.atMs - b.atMs || a.sequence - b.sequence);
    let count = 0;
    while (count < pending.length && pending[count].atMs < through) timing.accept(pending[count++]);
    if (count) pending.splice(0, count);
  }
  /** 실제 채점 시도를 변환한다. - 인수 : seconds : 보정 시각. - 인수 : sample : 판정. - 반환값 : 없음. */
  function observe(seconds: number, sample: GameScoringSampleResult | null): void {
    if (closed) return;
    const observation = input.observe(seconds, sample);
    if (!observation) return;
    const { atMs, sequence } = observation;
    if (observation.collectionGapBefore && previousMs !== null) {
      const event: Event = { atMs: previousMs + 0.00001, sequence, kind: "gap" };
      pitch.accept(event);
      if (mode !== "easy") pending.push(event);
    }
    for (const series of ["pitch", "timing"] as const) {
      const value = observation[series];
      let event: Event | null = null;
      if (value.kind === "valid") event = { atMs: series === "timing" && "atMs" in value ? value.atMs : atMs,
        sequence, kind: "valid", accuracy: value.accuracy, targetKey: JSON.stringify([value.trackId, value.targetId]) };
      else if (value.kind === "missing") event = { atMs, sequence, kind: value.reason === "invalidInput" ? "invalid" : "excluded" };
      if (event) { if (series === "pitch") pitch.accept(event); else pending.push(event); }
    }
    drain(atMs - reorderMs);
    previousMs = atMs;
  }
  /** 결과를 확정한다. - 인수 : 없음. - 반환값 : 최종 DTO. */
  function finish(): PracticeGraphData {
    if (closed) throw new Error("Graph session is closed.");
    drain(Infinity); pitch.finish(); if (mode !== "easy") timing.finish();
    closed = true;
    return display.finish();
  }
  /** 결과 없이 해제한다. - 인수 : 없음. - 반환값 : 없음. */
  function dispose(): void { closed = true; pending = []; pitch.dispose(); timing.dispose(); display.dispose(); }
  /** 정렬 대기량을 반환한다. - 인수 : 없음. - 반환값 : 개수. */
  function getPendingCount(): number { return pending.length; }
  return { observe, finish, dispose, getPendingCount };
}
