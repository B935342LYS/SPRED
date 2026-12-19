/** 표시 압축과 저장/재열람에서 공유하는 최종 그래프 계약. 좌표는 원곡 기준 ms다. */
import type { PracticeJudgeMode } from "../game_types";
import type { PracticeGraphSeries } from "./practice_graph_aggregate_types";

/** 확정 평균 또는 최소 표본 미달 시 원표본을 표시할 점. */
export type PracticeGraphDisplayPoint = Readonly<{
  series: PracticeGraphSeries;
  atMs: number;
  value: number;
}>;

/** 최종 표시 상태. bit 3은 다른 선에만 값이 있는 행의 정상적인 값 부재도 나타낸다. */
export const PRACTICE_GRAPH_STATE = {
  valid: 1, absent: 8,
} as const;

/**
 * 현재 그래프의 Trend 배열. 모든 시각 배열은 rangeStartMs 기준 상대 ms다.
 * rowKind는 항상 0(실제 점)이다. 배열 계약은 기존 수치 기준선과 동일하게 유지한다.
 */
export type PracticeGraphTrendData = {
  rangeStartMs: number;
  rangeEndMs: number;
  timingEnabled: boolean;
  displayCompressed: boolean;
  featuresCompressed: boolean;
  rows: {
    startMs: Float64Array;
    endMs: Float64Array;
    atMs: Float64Array;
    rowKind: Uint8Array;
    pitch: Uint16Array;
    pitchEnd: Uint16Array;
    timing: Uint16Array;
    timingEnd: Uint16Array;
    pitchState: Uint8Array;
    timingState: Uint8Array;
  };
  features: {
    startMs: Float64Array;
    endMs: Float64Array;
    atMs: Float64Array;
    minimum: Uint16Array;
    count: Uint32Array;
    // 하위 값 0~3은 instant/drop/sustained/repeated, bit 4는 여러 후보의 요약이다.
    kind: Uint8Array;
    series: Uint8Array;
    rawError: Float32Array;
    // 0은 실측 없음, 1은 실측, 2는 Trem 합성 인정이다.
    errorSource: Uint8Array;
  };
};

/** 실측만 보관하는 독립 버퍼. 시각은 rangeStartMs 기준 상대 ms다. */
export type PracticeGraphScatter = {
  atMs: Float64Array;
  error: Float64Array;
  originalCount: number;
  sampled: false;
};

/** 종료 계산 결과. 전체 관측 청크·보정값·등록 자료는 포함하지 않는다. */
export type PracticeGraphDataV4 = PracticeGraphTrendData & {
  graphFormatVersion: 4;
  judgeMode: PracticeJudgeMode;
  displayEndMs: number | null;
  scatter: { pitch: PracticeGraphScatter; timing: PracticeGraphScatter };
};

/** 현재 지원하는 최종 그래프는 포맷 4 하나다. */
export type PracticeGraphData = PracticeGraphDataV4;
