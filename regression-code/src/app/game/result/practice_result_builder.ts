/** 시작 조건과 종료 결과만 받아 UI·저장과 독립적으로 확정한다. */
import { isFullComboSummary, type GameScoreSummary } from "../game_types";
import { isPracticeGraphData } from "../graph/data/practice_graph_data";
import { finalizePracticeScore, PRACTICE_JUDGE_VERSION } from "../practice_score";
import type { PracticeStartConditions, PracticeResult, PracticeResultGraph } from "./practice_result_types";

/** 새 연주의 작은 조건을 복사한다. - 인수 : conditions : 실제 시작 조건. - 반환값 : 편집과 분리된 스냅샷. */
export function createPracticeStartConditions(conditions: PracticeStartConditions): PracticeStartConditions {
  return Object.freeze({ title: conditions.title, artist: conditions.artist, mode: conditions.mode, activeTrackIds: Object.freeze([...conditions.activeTrackIds]),
    effectiveTrackDifficulty: Object.freeze({ ...conditions.effectiveTrackDifficulty }) });
}
/**
 * 원점수와 당시 조건으로 결과를 한 번 확정한다.
 * - 인수 : start : 시작 스냅샷
 * - 인수 : summary : 종료 집계
 * - 인수 : graph : 검증할 그래프 상태
 * - 반환값 : 독립 결과, 그래프 버퍼는 복제하지 않음
 */
export function buildPracticeResult(start: PracticeStartConditions, summary: GameScoreSummary,
  graph: { kind: "data"; data: unknown } | { kind: "missing" } | { kind: "error" }): PracticeResult {
  const checked: PracticeResultGraph = graph.kind === "data"
    ? isPracticeGraphData(graph.data) && graph.data.judgeMode === start.mode ? { kind: "data", data: graph.data } : { kind: "error" }
    : { kind: graph.kind };
  const timingCount = summary.timingOnTimeCount + summary.timingEarlyCount + summary.timingLateCount + summary.timingBadCount + summary.timingMissCount;
  // 집계값을 복사해 원본 summary와 분리하고 그래프는 소유권만 넘긴다.
  return { mode: start.mode, activeTrackIds: start.activeTrackIds, effectiveTrackDifficulty: start.effectiveTrackDifficulty, title: start.title.trim() || "unknown", artist: start.artist.trim() || "unknown",
    judgeVersion: PRACTICE_JUDGE_VERSION, totalScore: finalizePracticeScore(summary, start.mode),
    bestCombo: summary.bestCombo, fullCombo: isFullComboSummary(summary), pitchAccuracyPercent: summary.accuracyPercent,
    timingAccuracyPercent: start.mode === "easy" || timingCount === 0 ? null : summary.timingAccuracyPercent,
    pitchCounts: { perfect: summary.perfectCount, ok: summary.okCount, bad: summary.badCount, miss: summary.missCount },
    timingCounts: { onTime: summary.timingOnTimeCount, early: summary.timingEarlyCount, late: summary.timingLateCount, bad: summary.timingBadCount, miss: summary.timingMissCount },
    effectCounts: { gliss: summary.glissBonusCount, vib: summary.vibBonusCount, trem: summary.tremBonusCount },
    effectBonusScore: summary.effectBonusScore, graph: checked };
}
