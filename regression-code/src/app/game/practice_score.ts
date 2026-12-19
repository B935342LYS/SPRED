/** Practice의 최종 점수 산식. 원점수 누적과 분리한다. */

import type { GameScoreSummary, PracticeJudgeMode } from "./game_types";

/** 첫 저장용 채점 기준: 기존 판정/보너스와 Easy 0.8, Standard 1, Pro 1.5 배율. */
export const PRACTICE_JUDGE_VERSION = 1;
export const MODE_MULTIPLIER: Readonly<Record<PracticeJudgeMode, number>> = {
  easy: .8,
  standard: 1,
  pro: 1.5,
};

/**
 * 보너스가 포함된 원점수에 마지막 한 번 배율과 반올림을 적용한다.
 * - 인수 : summary : 원점수 집계
 * - 인수 : mode : 연주 모드
 * - 반환값 : 정수 총점
 */
export function finalizePracticeScore(summary: GameScoreSummary, mode: PracticeJudgeMode): number {
  return Math.round(summary.score * MODE_MULTIPLIER[mode]);
}
