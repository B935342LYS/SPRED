/** 확정 결과만으로 현재/재열람 결과창을 표시한다. */
import type { AppDom } from "../../app_types";
import type { PracticeResult } from "./practice_result_types";
import { renderPracticeGraph } from "../graph/render/practice_graph_ui";

/**
 * 확정 결과를 표시하며 점수나 Full Combo를 재산출하지 않는다.
 * - 인수 : dom : 결과 DOM
 * - 인수 : result : 확정 결과
 * - 반환값 : 없음
 */
export function openPracticeResultDialog(dom: AppDom, result: PracticeResult): void {
  const title = result.title;
  const artist = result.artist;

  dom.resultTitle.textContent = title;
  renderPracticeGraph(dom.practiceResultDialog, result.graph.kind === "data" ? result.graph.data : null, result.graph.kind === "error");
  for (const element of [dom.resultTimingAccuracy, dom.resultTimingEarlyCount, dom.resultTimingLateCount,
    dom.resultTimingBadCount, dom.resultTimingMissCount]) {
    if (element.parentElement) element.parentElement.hidden = result.mode === "easy";
  }
  dom.resultTitle.title = title;
  dom.resultArtist.textContent = artist;
  dom.resultArtist.title = artist;
  dom.resultMode.textContent = ({ easy: "Easy", standard: "Standard", pro: "Pro" }[result.mode]);
  dom.resultAccuracy.textContent = formatAccuracyPercent(result.pitchAccuracyPercent);
  dom.resultTimingAccuracy.textContent = result.timingAccuracyPercent === null ? "—" : formatAccuracyPercent(result.timingAccuracyPercent);
  dom.resultScore.textContent = String(result.totalScore);
  dom.resultPerfectCount.textContent = String(result.pitchCounts.perfect);
  dom.resultOkCount.textContent = String(result.pitchCounts.ok);
  dom.resultBadCount.textContent = String(result.pitchCounts.bad);
  dom.resultMissCount.textContent = String(result.pitchCounts.miss);
  dom.resultTimingEarlyCount.textContent = String(result.timingCounts.early);
  dom.resultTimingLateCount.textContent = String(result.timingCounts.late);
  dom.resultTimingBadCount.textContent = String(result.timingCounts.bad);
  dom.resultTimingMissCount.textContent = String(result.timingCounts.miss);
  dom.resultGlissBonusCount.textContent = String(result.effectCounts.gliss);
  dom.resultVibBonusCount.textContent = String(result.effectCounts.vib);
  dom.resultTremBonusCount.textContent = String(result.effectCounts.trem);
  dom.resultEffectBonusScore.textContent = `+${Math.round(result.effectBonusScore)}`;
  dom.resultBestCombo.textContent = String(result.bestCombo);
  dom.resultFullCombo.hidden = !result.fullCombo;

  if (!dom.practiceResultDialog.open) dom.practiceResultDialog.showModal();
}
/** 정확도를 표시한다. - 인수 : value : 확정 백분율. - 반환값 : 소수 한 자리 문자열. */
function formatAccuracyPercent(value: number): string { return `${value.toFixed(1)}%`; }
