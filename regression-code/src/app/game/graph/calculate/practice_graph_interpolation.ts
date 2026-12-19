/** 짧은 입력 무효만 표시용으로 연결한다. 집계기나 채점 상태에는 접근하지 않는다. */
import type {
  PracticeGraphDisplayPoint, PracticeGraphDisplaySpan, PracticeGraphGapEvidence,
} from "../practice_graph_display_types";

/**
 * 누락 1~3회·양 끝 500ms 이내이고 다른 단절 원인이 없을 때만 보간 범위를 만든다.
 * - 인수 : left : 왼쪽 실제 표시점. 없으면 외삽하지 않음
 * - 인수 : right : 오른쪽 실제 표시점. 없으면 외삽하지 않음
 * - 인수 : evidence : 해당 구간 전체의 실제 입력 누락·단절 요약
 * - 반환값 : 승인된 표시 범위 또는 null
 */
export function createPracticeGraphInterpolation(
  left: PracticeGraphDisplayPoint | null,
  right: PracticeGraphDisplayPoint | null,
  evidence: PracticeGraphGapEvidence,
): PracticeGraphDisplaySpan | null {
  if (!left || !right || left.series !== right.series ||
      !Number.isFinite(left.atMs) || !Number.isFinite(right.atMs) ||
      !Number.isFinite(left.value) || !Number.isFinite(right.value) ||
      left.value < 0 || left.value > 1 || right.value < 0 || right.value > 1 ||
      right.atMs <= left.atMs || right.atMs - left.atMs > 500 + 1e-7 ||
      !Number.isInteger(evidence.invalidInputCount) || evidence.invalidInputCount < 1 || evidence.invalidInputCount > 3 ||
      evidence.hasRest || evidence.hasAttackExcluded || evidence.hasCollectionGap) return null;
  return {
    series: left.series, startMs: left.atMs, endMs: right.atMs, kind: "interpolated",
    startValue: left.value, endValue: right.value,
  };
}

/**
 * 승인된 범위 안의 표시값만 구한다.
 * - 인수 : span : 승인된 보간 범위
 * - 인수 : atMs : 조회할 원곡 시각
 * - 반환값 : 표시 정확도 또는 범위 밖/비보간이면 null
 */
export function getPracticeGraphInterpolatedValue(span: PracticeGraphDisplaySpan, atMs: number): number | null {
  if (span.kind !== "interpolated" || !Number.isFinite(atMs) ||
      atMs < span.startMs || atMs > span.endMs || span.endMs <= span.startMs) return null;
  const ratio = (atMs - span.startMs) / (span.endMs - span.startMs);
  return span.startValue + (span.endValue - span.startValue) * ratio;
}
