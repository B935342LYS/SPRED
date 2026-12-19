/** 연속 지표·축·보간 경계·대표 오차 저장의 동작 계약을 검증한다. */
import assert from "node:assert/strict";
import { practicePrecision } from "../src/app/game/graph/calculate/practice_graph_precision";
import { createPracticeGraphSession } from "../src/app/game/graph/practice_graph_session";
import { createPracticeGraphDisplayCollector } from "../src/app/game/graph/calculate/practice_graph_display";
import { getPracticeGraphByteLength, isPracticeGraphData, canConnectPracticeGraphPoints } from "../src/app/game/graph/data/practice_graph_data";
import type { GameScoringSampleResult } from "../src/app/game/game_types";
import type { PracticeGraphData } from "../src/app/game/graph/practice_graph_display_types";

/** 오차와 관측을 독립 지정한다. - 인수 : atMs : 시각. - 인수 : error : 음정 오차. - 반환값 : 판정. */
function sample(atMs: number, error = 0): GameScoringSampleResult {
  return { targetEventId: `n${atMs}`, targetStartSeconds: 0, trackId: "basic", scoreSeconds: atMs / 1000,
    targetMidi: 69, targetCentOffset: 0, selectedErrorCent: error, selectedSignedErrorCent: error === 600 ? -600 : error, matchedOffsetMs: -100,
    pitchAccuracy: 1, rawPitchLabel: error >= 200 ? "Miss" : error >= 100 ? "Bad" : error >= 50 ? "Ok" : "Perfect",
    label: "Perfect", status: "hit", scoreEligible: true, scoreBlockedReason: null, scoreContribution: 100,
    timing: { kind: "early", offsetMs: -100 }, timingOnsetId: atMs, timingJudgedEventId: `n${atMs}` };
}
/** 실제 계열 점을 조회한다. - 인수 : data : 그래프. - 인수 : series : 계열. - 반환값 : 시각·저장값. */
function points(data: PracticeGraphData, series: "pitch" | "timing") {
  return Array.from(data.rows.atMs).flatMap((at, i) => data.rows.rowKind[i] === 0 && (data.rows[`${series}State`][i] & 3) === 1 ? [{ at, value: data.rows[series][i], i }] : []);
}
assert.equal(practicePrecision("pitch", 50), 0.5);
assert.equal(practicePrecision("timing", -100), 0.5);
assert.equal(practicePrecision("pitch", 25), 0.8);
assert.equal(practicePrecision("timing", 50), 0.8);
assert.equal(practicePrecision("pitch", 0), 1);
assert.throws(() => practicePrecision("pitch", NaN));
assert.throws(() => practicePrecision("timing", 501));

const timeline = { range: { startMs: 0, endMs: 3000 }, sounding: [{ startMs: 0, endMs: 3000 }], rests: [] };
// 양쪽 실측값을 같은 창에 포함하되 보간값을 평균에 다시 넣지 않는다.
const bridged = createPracticeGraphSession(timeline, "standard");
bridged.observe(0, sample(0, 0));
bridged.observe(0.1, null);
bridged.observe(0.2, sample(200, 50));
bridged.observe(0.3, sample(300, 100));
const data = bridged.finish();
assert.equal(isPracticeGraphData(data), true);
assert.equal(data.graphFormatVersion, 4);
assert.deepEqual(points(data, "pitch").map(p => p.value), [5667, 5667, 5667]);
assert.ok(data.rows.rowKind.every(kind => kind === 0));
assert.equal("axisKind" in data, false);
assert.ok(points(data, "timing").every(p => p.value === 5000));
assert.deepEqual(structuredClone(data), data);

// 누락·시간 초과·득점 제외에서도 실제 점만 남기고 모두 연결한다.
for (const reason of ["four", "timeout", "excluded", "collection"] as const) {
  const run = createPracticeGraphSession(timeline, "standard");
  run.observe(0, sample(0));
  if (reason === "four") for (const ms of [50, 100, 150, 200]) run.observe(ms / 1000, null);
  if (reason === "timeout") {
    run.observe(0.1, null);
    for (const ms of [300, 550]) run.observe(ms / 1000, { ...sample(ms), timingOnsetId: null, timingJudgedEventId: null, matchedOffsetMs: null });
  }
  if (reason === "excluded") run.observe(0.1, { ...sample(100), scoreEligible: false });
  run.observe(reason === "timeout" ? 0.6 : reason === "collection" ? 0.4 : 0.3, sample(600));
  assert.equal(run.finish().rows.timingState.includes(16), false, reason);
}

// 앞뒤 유예 관측의 실제 시각을 유지하며 모든 점을 잇는다.
const rests = createPracticeGraphSession({ range: { startMs: 0, endMs: 2000 }, sounding: [{ startMs: 100, endMs: 1000 }],
  rests: [{ startMs: 0, endMs: 100 }, { startMs: 1000, endMs: 2000 }] }, "standard");
for (const at of [50, 100, 200, 300, 1050]) rests.observe(at / 1000, sample(at));
const restData = rests.finish(), timingPoints = points(restData, "timing");
assert.deepEqual(timingPoints.map(p => p.at), [50, 100, 200, 300, 1050]);
assert.equal(canConnectPracticeGraphPoints(restData, "timing", timingPoints[0].i, timingPoints[1].i), true);
assert.equal(canConnectPracticeGraphPoints(restData, "timing", timingPoints[3].i, timingPoints[4].i), true);

// 대표 오차는 등급 최저점의 첫 관측이며 최대 cent로 대체하지 않는다.
const failures = createPracticeGraphSession(timeline, "standard");
for (const [at, error] of [[0, 200], [100, 600], [200, 500]]) failures.observe(at / 1000, sample(at, error));
const featureData = failures.finish();
assert.ok(featureData.graphFormatVersion === 4);
const featureIndex = Array.from(featureData.features.series).findIndex((v, i) => v === 0 && featureData.features.kind[i] === 0);
assert.ok(featureIndex >= 0);
assert.equal(featureData.features.atMs[featureIndex], 0);
assert.equal(featureData.features.rawError[featureIndex], 200);
assert.equal(featureData.features.errorSource[featureIndex], 1);
const invalidFeature = structuredClone(featureData); invalidFeature.features.rawError[featureIndex] = NaN;
assert.equal(isPracticeGraphData(invalidFeature), false);
assert.equal(isPracticeGraphData({ ...featureData, axisKind: "custom" }), false);

// 압축으로 대표 시각을 바꾸면 오차와 출처도 같은 후보에서 가져온다.
const collector = createPracticeGraphDisplayCollector(0, 1000000, true, 3);
for (let i = 0; i < 300; i++) collector.addFeature({ series: "timing", kind: "instant", segmentId: 0,
  startMs: i, atMs: i, endMs: i, minimum: i === 5 ? 0 : 1 / 3, count: 1, rawError: i === 5 ? -400 : 170, errorSource: "measured" });
const compressed = collector.finish();
assert.ok(compressed.graphFormatVersion === 3);
assert.equal(compressed.features.atMs[0], 5);
assert.equal(compressed.features.rawError[0], -400);
assert.equal(compressed.features.count[0], 300);
assert.equal(getPracticeGraphByteLength(compressed), 37);
assert.equal(isPracticeGraphData(compressed), true);

// 1시간 긴 노트의 다른 대상·무효 구간에서도 정렬 대기는 없고 평균 창은 유한하다.
const long = createPracticeGraphSession({ range: { startMs: 0, endMs: 3600000 }, sounding: [{ startMs: 0, endMs: 3600000 }], rests: [] }, "standard");
let peak = 0;
for (let i = 0; i < 36000; i++) {
  long.observe(i / 10, i >= 10000 && i < 20000 ? null : { ...sample(i * 100), trackId: i % 2 ? "basic" : "optional" });
  peak = Math.max(peak, long.getBufferedSampleCount());
  assert.equal(long.getPendingCount(), 0);
}
const longData = long.finish();
assert.ok(peak < 400, `peak ${peak}`);
assert.ok(longData.rows.atMs.length <= 1000);
assert.equal(isPracticeGraphData(longData), true);
console.log(`Practice precision: passed; long-note average peak ${peak}, reorder 0.`);

// 짧은 승인 누락이 반복되는 곡을 압축해도 정상 구간은 꺾은선으로 남아야 한다.
const dense = createPracticeGraphSession({ range: { startMs: 0, endMs: 180000 },
  sounding: [{ startMs: 0, endMs: 70000 }, { startMs: 80000, endMs: 180000 }], rests: [{ startMs: 70000, endMs: 80000 }] }, "standard");
for (let i = 0; i < 1800; i++) dense.observe(i / 10, i % 5 === 2 ? null : sample(i * 100, 15 + i % 30));
const denseData = dense.finish();
assert.equal(denseData.displayCompressed, true);
for (const series of ["pitch", "timing"] as const) {
  const selected = points(denseData, series);
  let connected = 0;
  for (let i = 1; i < selected.length; i++) {
    if (canConnectPracticeGraphPoints(denseData, series, selected[i - 1].i, selected[i].i)) connected++;
    if (selected[i - 1].at < 70000 && selected[i].at >= 80000) {
      assert.equal(canConnectPracticeGraphPoints(denseData, series, selected[i - 1].i, selected[i].i), true);
    }
  }
  assert.equal(connected, selected.length - 1, `${series}: compressed curve fragmented`);
  console.log(`Dense gaps ${series}: ${connected}/${selected.length - 1} edges connected`);
}

// 혼합 요약의 바깥 경계가 정상 부분까지 덮어도, 원래 구간의 연결·실제 단절은 구분한다.
const mixedCollector = createPracticeGraphDisplayCollector(0, 200000, false, 2);
for (let at = 0; at <= 20000; at += 10) {
  if (at === 10 || at === 1500) continue;
  mixedCollector.addPoint({ series: "pitch", atMs: at, shortMean: at === 20 ? 0.1 : at === 1400 ? 0.99 : 0.8,
    rawAccuracy: 0.8, breakBefore: at === 0 || at === 20 || at === 1510 });
}
for (const [start, end] of [[10, 20], [1500, 1510]]) mixedCollector.addSpan({ series: "pitch", startMs: start, endMs: end,
  kind: "missing", startValue: 0, endValue: 0 });
const mixedData = mixedCollector.finish(), mixedPoints = points(mixedData, "pitch");
const indexAt = (at: number) => mixedPoints.find(p => p.at === at)!.i;
assert.equal(mixedData.rows.pitchState.includes(3), true);
assert.equal(canConnectPracticeGraphPoints(mixedData, "pitch", indexAt(20), indexAt(1400)), true);
assert.equal(canConnectPracticeGraphPoints(mixedData, "pitch", indexAt(0), indexAt(20)), false);
assert.equal(canConnectPracticeGraphPoints(mixedData, "pitch", indexAt(1400), indexAt(1990)), false);
assert.equal(canConnectPracticeGraphPoints(mixedData, "pitch", indexAt(0), indexAt(1990)), false);

// 긴 공백의 양쪽 값을 섞지 않는다. 최소 표본 수 미달이어도 실제 점은 연결한다.
const sparse = createPracticeGraphSession({ range: { startMs: 0, endMs: 20000 },
  sounding: [{ startMs: 0, endMs: 1000 }, { startMs: 10000, endMs: 20000 }], rests: [{ startMs: 1000, endMs: 10000 }] }, "standard");
sparse.observe(0, sample(0, 0));
sparse.observe(5, null);
sparse.observe(10, sample(10000, 50));
const sparseData = sparse.finish();
assert.deepEqual(points(sparseData, "pitch").map(p => p.value), [10000, 5000]);
assert.deepEqual(points(sparseData, "pitch").map(p => p.at), [0, 10000]);
assert.ok(sparseData.rows.rowKind.every(kind => kind === 0));
const sparsePoints = points(sparseData, "pitch");
assert.equal(canConnectPracticeGraphPoints(sparseData, "pitch", sparsePoints[0].i, sparsePoints[1].i), true);
const badSpan = structuredClone(sparseData); badSpan.rows.rowKind[0] = 1;
assert.equal(isPracticeGraphData(badSpan), false);
const badBreak = structuredClone(sparseData); badBreak.rows.pitchState[sparsePoints[0].i] = 5;
assert.equal(isPracticeGraphData(badBreak), false);
const empty = createPracticeGraphSession(timeline, "standard");
empty.observe(0, null); empty.observe(1, null);
assert.equal(empty.finish().rows.atMs.length, 0);
