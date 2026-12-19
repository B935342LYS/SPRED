/** 표시 압축과 저장/재열람에서 공유하는 최종 그래프 계약. 좌표는 원곡 기준 ms다. */
import type { PracticeJudgeMode } from "../game_types";
import type { PracticeGraphSeries } from "./practice_graph_aggregate_types";

/** 확정 평균 또는 최소 표본 미달 시 원표본을 표시할 점. */
export type PracticeGraphDisplayPoint = Readonly<{
  series: PracticeGraphSeries;
  atMs: number;
  value: number;
  breakBefore: boolean;
}>;

/** 실제 쉼·미측정 또는 압축으로 세부 경계를 잃은 범위. */
export type PracticeGraphDisplaySpan = Readonly<{
  series: PracticeGraphSeries;
  startMs: number;
  endMs: number;
  kind: "rest" | "missing" | "mixed" | "interpolated";
  // 보간은 원래 양 끝 표시값을 보존한다. 다른 범위에서는 둘 다 0이다.
  startValue: number;
  endValue: number;
}>;

/** 표시용 보간을 승인하기 위한 실제 수집 이력 요약. 저장 후 다시 승인하지 않는다. */
export type PracticeGraphGapEvidence = Readonly<{
  invalidInputCount: number;
  hasRest: boolean;
  hasAttackExcluded: boolean;
  hasCollectionGap: boolean;
}>;

/** 최종 표시 상태. bit 3은 다른 선에만 값이 있는 행의 정상적인 값 부재도 나타낸다. */
export const PRACTICE_GRAPH_STATE = {
  missing: 0, valid: 1, rest: 2, mixed: 3, breakBefore: 4, absent: 8, interpolated: 16,
} as const;

/**
 * 두 그래프 포맷의 공통 배열. 모든 시각 배열은 rangeStartMs 기준 상대 ms다.
 * rowKind 0은 점, 1은 범위다. 같은 atMs의 점과 범위가 공존할 수 있다.
 */
type PracticeGraphDataBody = {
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
  };
};

/** 실측 대표 오차 배열은 포맷 2 이후 공통이다. */
type PrecisionFeatures = PracticeGraphDataBody["features"] & {
  rawError: Float32Array;
  // 0은 실측 없음, 1은 실측, 2는 Trem 합성 인정이다.
  errorSource: Uint8Array;
};

/** 포맷 3은 실제 점만 연결하며 축·공백 메타데이터를 생성하지 않는다. */
export type PracticeGraphData = (PracticeGraphDataBody & { graphFormatVersion: 1 }) |
  (PracticeGraphDataBody & { graphFormatVersion: 2; axisKind: "linear" | "upper" | "lower"; features: PrecisionFeatures }) |
  (PracticeGraphDataBody & { graphFormatVersion: 3; features: PrecisionFeatures }) | PracticeGraphDataV4;

/** 실측만 보관하는 독립 버퍼. 시각은 rangeStartMs 기준 상대 ms다. */
export type PracticeGraphScatter = {
  atMs: Float64Array;
  error: Float64Array;
  originalCount: number;
  sampled: false;
};

/** 종료 계산 결과. 전체 관측 청크·보정값·등록 자료는 포함하지 않는다. */
export type PracticeGraphDataV4 = PracticeGraphDataBody & {
  graphFormatVersion: 4;
  features: PrecisionFeatures;
  judgeMode: PracticeJudgeMode;
  displayEndMs: number | null;
  scatter: { pitch: PracticeGraphScatter; timing: PracticeGraphScatter };
};
