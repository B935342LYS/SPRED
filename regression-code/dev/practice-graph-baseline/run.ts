/** 기존 결과를 고정하고 observe/finish/dispose 비용을 별도로 측정하는 단계 0 도구. */
import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { cpus, platform } from "node:os";
import { baselineFixtures } from "./fixtures";
import { createPracticeGraphSession } from "../../src/app/game/graph/practice_graph_session";
import { getPracticeGraphByteLength, isPracticeGraphData } from "../../src/app/game/graph/data/practice_graph_data";

/** JSON 변환 시 TypedArray만 숫자 배열로 바꾼다. - 인수 : key : 필드명. - 인수 : value : 값. - 반환값 : JSON 값. */
function replacer(key: string, value: unknown): unknown {
  void key;
  return ArrayBuffer.isView(value) ? Array.from(value as unknown as ArrayLike<number>) : value;
}
/** 측정값 분포. - 인수 : values : ms 목록. - 반환값 : 중앙값·p95·최대. */
function distribution(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  return { median: sorted[Math.floor(sorted.length / 2)] ?? 0, p95: sorted[Math.min(sorted.length - 1, Math.ceil(sorted.length * .95) - 1)] ?? 0, max: sorted.at(-1) ?? 0 };
}
/**
 * 고정 결과 검증 또는 명시적 최초 캡처를 실행한다.
 * - 인수 : 없음 (CLI --capture 또는 --measure)
 * - 반환값 : 없음
 */
function main(): void {
  const capture = process.argv.includes("--capture"), measure = capture || process.argv.includes("--measure");
  const path = fileURLToPath(new URL("./expected.json", import.meta.url));
  if (capture && existsSync(path)) throw new Error("기준선은 이미 존재합니다. 자동 덮어쓰기를 허용하지 않습니다.");
  const results: Record<string, unknown> = {}, metrics: unknown[] = [];
  for (const fixture of baselineFixtures()) {
    const session = createPracticeGraphSession(fixture.timeline, fixture.mode);
    let peak = 0, peakRecordBytes = 0, peakRecordCapacity = 0;
    for (const item of fixture.observations) {
      session.observe(item.seconds, item.sample);
      peak = Math.max(peak, session.getBufferedSampleCount());
      peakRecordBytes = Math.max(peakRecordBytes, session.getRecordStats().usedBytes);
      peakRecordCapacity = Math.max(peakRecordCapacity, session.getRecordStats().allocatedBytes);
    }
    const data = session.finish();
    assert.ok(isPracticeGraphData(data), fixture.name);
    assert.deepEqual(structuredClone(data), data);
    // 포맷 4의 새 필드는 별도 계산 검사에서 검증한다. 기존 모든 필드는 고정 포맷 3과 대조한다.
    const { scatter, judgeMode, displayEndMs, ...legacy } = data;
    results[fixture.name] = { summary: fixture.summary, data: { ...legacy, graphFormatVersion: 3 } };
    if (measure) {
      const observeTotals: number[] = [], calls: number[] = [], finishes: number[] = [], disposals: number[] = [];
      // 한 번 예열하고 5회 측정한다. 생성·검증·JSON 변환은 측정 구간 밖이다.
      for (let repeat = -1; repeat < 5; repeat++) {
        const run = createPracticeGraphSession(fixture.timeline, fixture.mode);
        let total = 0;
        for (const item of fixture.observations) {
          const start = performance.now(); run.observe(item.seconds, item.sample); const elapsed = performance.now() - start;
          total += elapsed;
          if (repeat >= 0) calls.push(elapsed);
        }
        const start = performance.now(); run.finish(); const elapsed = performance.now() - start;
        const cancelled = createPracticeGraphSession(fixture.timeline, fixture.mode);
        for (const item of fixture.observations) cancelled.observe(item.seconds, item.sample);
        const disposeStart = performance.now(); cancelled.dispose(); const disposeMs = performance.now() - disposeStart;
        if (repeat >= 0) { observeTotals.push(total); finishes.push(elapsed); disposals.push(disposeMs); }
      }
      metrics.push({ name: fixture.name, attempts: fixture.observations.length, rows: data.rows.atMs.length,
        features: data.features.atMs.length, dtoBytes: getPracticeGraphByteLength(data), peakBufferedReferences: peak,
        peakRecordUsedBytes: peakRecordBytes, peakRecordAllocatedBytes: peakRecordCapacity,
        observeTotalMs: distribution(observeTotals), observeCallMs: distribution(calls), finishMs: distribution(finishes), disposeMs: distribution(disposals) });
    }
  }
  const normalized = JSON.parse(JSON.stringify(results, replacer));
  if (capture) writeFileSync(path, JSON.stringify(normalized) + "\n");
  else assert.deepEqual(normalized, JSON.parse(readFileSync(path, "utf8")), "고정 기준선과 결과가 달라졌습니다.");
  if (measure) {
    const report = { node: process.version, platform: platform(), cpu: cpus()[0]?.model,
      sourceCommit: execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim(),
      recordedAt: new Date().toISOString(), repeats: 5, warmups: 1,
      scope: "Node synthetic prebuilt judge results; excludes microphone, target search, rendering, realtime frame/GC profiling. Timers add overhead. Current dispose releases records without calculation; legacy baseline includes flush.", metrics };
    const output = capture ? "node-baseline.json" : "node-latest.json";
    writeFileSync(fileURLToPath(new URL(`./${output}`, import.meta.url)), JSON.stringify(report, null, 2) + "\n");
    console.log(JSON.stringify(report, null, 2));
  }
  console.log(`Practice graph baseline: ${Object.keys(results).length} complete DTO/score fixtures ${capture ? "captured" : "matched"}.`);
}
main();
