/** 연속 Precision의 고정 오차 환산. 채점에는 사용하지 않는다. */
import type { PracticeGraphSeries } from "../practice_graph_aggregate_types";

/** 오차를 연속 지표로 환산한다. - 인수 : series : 계열. - 인수 : error : cent/ms. - 반환값 : 0~1 지표. */
export function practicePrecision(series: PracticeGraphSeries, error: number): number {
  if (!Number.isFinite(error) || (series === "pitch" ? error < 0 || error > 600 : Math.abs(error) > 500 + 1e-7)) {
    throw new RangeError("Invalid precision error.");
  }
  return 1 / (1 + (Math.abs(error) / (series === "pitch" ? 50 : 100)) ** 2);
}

