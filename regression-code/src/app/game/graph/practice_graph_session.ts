/** 관측 시각순 입력을 등급 검출과 연속 표시 경로에 한 번씩 전달한다. */
import { createPracticeGraphInput } from "./data/practice_graph_input";
import { createPracticeGraphAggregator } from "./calculate/practice_graph_aggregate";
import { createPracticeGraphDisplayCollector } from "./calculate/practice_graph_display";
import { createPrecisionStream } from "./calculate/practice_graph_precision_stream";
import { practicePrecision } from "./calculate/practice_graph_precision";
import { getPracticeGraphRestsBetween, isPracticeGraphSounding } from "./data/practice_graph_timeline";
import type { GameScoringSampleResult, PracticeJudgeMode } from "../game_types";
import type { PracticeGraphTimeline } from "./practice_graph_types";
import type { PracticeGraphSeries, PracticeGraphSample } from "./practice_graph_aggregate_types";
import type { PracticeGraphData } from "./practice_graph_display_types";

/** 한 번의 연습에서만 사용하는 그래프 수집기. */
export type PracticeGraphSession = {
  /** 관측을 전달한다. - 인수 : seconds : 보정 시각. - 인수 : sample : 판정/null. - 반환값 : 없음. */
  observe(seconds: number, sample: GameScoringSampleResult | null): void;
  /** 결과를 확정한다. - 인수 : 없음. - 반환값 : 포맷 3 그래프. */
  finish(): PracticeGraphData;
  /** 중단 시 해제한다. - 인수 : 없음. - 반환값 : 없음. */
  dispose(): void;
  /** 정렬 대기가 없음을 확인한다. - 인수 : 없음. - 반환값 : 0. */
  getPendingCount(): number;
  /** 평균 버퍼를 확인한다. - 인수 : 없음. - 반환값 : 보관 표본 참조 수. */
  getBufferedSampleCount(): number;
};

/**
 * 노트 길이와 무관한 관측 시각 기반 수집기를 만든다.
 * - 인수 : timeline : 발음 합집합과 연습 범위
 * - 인수 : mode : 판정 모드
 * - 반환값 : 세션 수집기
 */
export function createPracticeGraphSession(timeline: PracticeGraphTimeline, mode: PracticeJudgeMode): PracticeGraphSession {
  const input = createPracticeGraphInput(timeline, mode);
  const display = createPracticeGraphDisplayCollector(timeline.range.startMs, timeline.range.endMs, mode !== "easy", 3);
  let previousMs: number | null = null;
  let closed = false;
  let muted = false;

  /** 한 계열의 두 계산 경로를 연결한다. - 인수 : series : 계열. - 반환값 : 집계기 쌍. */
  function lane(series: PracticeGraphSeries) {
    const grade = createPracticeGraphAggregator(series, { onPoint: () => {}, onFeature: feature => { if (!muted) display.addFeature(feature); } });
    const precision = createPrecisionStream(series, display);
    /** 유효 표본을 각 경로에 전달한다. - 인수 : sample : 원표본. - 인수 : value : 연속값. - 반환값 : 없음. */
    function push(sample: PracticeGraphSample, value: number): void { grade.push(sample); precision.push(sample.atMs, value); }
    return { grade, precision, push };
  }
  const lanes = { pitch: lane("pitch"), timing: lane("timing") };
  const seriesList: PracticeGraphSeries[] = mode === "easy" ? ["pitch"] : ["pitch", "timing"];
  /** 시간순 관측을 처리한다. - 인수 : seconds : 보정 시각. - 인수 : sample : 판정/null. - 반환값 : 없음. */
  function observe(seconds: number, sample: GameScoringSampleResult | null): void {
    if (closed) return;
    const observation = input.observe(seconds, sample);
    if (!observation) return;
    const { atMs, sequence } = observation;
    const sounding = isPracticeGraphSounding(timeline, atMs);
    const rests = getPracticeGraphRestsBetween(timeline, previousMs ?? timeline.range.startMs, atMs);
    for (const series of seriesList) {
      const current = lanes[series];
      // 쉼 경계는 기존 등급 특이점 검출에만 적용한다. 표시 평균·연결에는 적용하지 않는다.
      if (rests.length || !sounding) current.grade.endSegment();
      if (observation.collectionGapBefore && previousMs !== null) {
        current.grade.endSegment();
      }
      const value = observation[series];
      if (value.kind === "valid") {
        const rawError = "errorCent" in value ? value.errorCent : value.matchedOffsetMs;
        const synthetic = "source" in value && value.source === "trem";
        if (!synthetic && rawError === null) throw new Error("Measured graph sample is missing its error.");
        current.push({ sequence, atMs, accuracy: value.accuracy, targetKey: JSON.stringify([value.trackId, value.targetId]),
          rawError: synthetic ? null : rawError, errorSource: synthetic ? "trem" : "measured" },
          synthetic ? 1 : practicePrecision(series, rawError!));
        if (!sounding) current.grade.endSegment();
      } else if (value.kind === "missing") {
        current.grade.endSegment();
      }
      current.grade.advance(atMs); current.precision.advance(atMs);
    }
    previousMs = atMs;
  }
  /** 남은 창을 확정한다. - 인수 : 없음. - 반환값 : 그래프. */
  function finish(): PracticeGraphData {
    if (closed) throw new Error("Graph session is closed.");
    for (const series of seriesList) { lanes[series].grade.finish(); lanes[series].precision.finish(); }
    closed = true; return display.finish();
  }
  /** 출력 없이 해제한다. - 인수 : 없음. - 반환값 : 없음. */
  function dispose(): void {
    muted = true; closed = true;
    for (const current of Object.values(lanes)) { current.grade.finish(); current.precision.dispose(); }
    display.dispose();
  }
  /** 정렬 대기량을 확인한다. - 인수 : 없음. - 반환값 : 0. */
  function getPendingCount(): number { return 0; }
  /** 평균 창의 참조 수를 확인한다. - 인수 : 없음. - 반환값 : 참조 수. */
  function getBufferedSampleCount(): number {
    return Object.values(lanes).reduce((sum, current) => sum + current.grade.getBufferedSampleCount() + current.precision.getBufferedCount(), 0);
  }
  return { observe, finish, dispose, getPendingCount, getBufferedSampleCount };
}
