/** 실제 앱 binding과 결과창을 합성 판정 입력으로 검사한다. 마이크 실연은 별도다. */
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

/** 브라우저 검사 실행. - 인수 : 없음. - 반환값 : 완료 Promise. */
async function main() {
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, hasTouch: true });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('dialog', dialog => dialog.accept());
    // 테스트 응답에만 probe를 삽입한다. 카운트다운 대기/실제 오디오 재생만 생략한다.
    await page.route('**/src/app/main.ts*', async route => {
      const response = await route.fetch();
      const text = await response.text();
      assert.ok(text.includes('const appSession = {'));
      await route.fulfill({ response, body: text.replace('const appSession = {',
        'window.__graphApp = {getState: () => state, setState: next => state = next, getRuntime: () => playbackRuntime, loadScoreJsonText}; const appSession = {') });
    });
    await page.route('**/src/app/playback/app_playback_binding.ts*', async route => {
      const response = await route.fetch();
      let text = await response.text();
      assert.match(text, /togglePlayback\(\);\s*};\s*const updateMasterVolumeFromInput/);
      text = text.replace(/togglePlayback\(\);\s*};\s*const updateMasterVolumeFromInput/, '}; const updateMasterVolumeFromInput');
      text = text.replace('await wait(1000)', 'await wait(0)');
      assert.match(text, /return\s*{\s*stopPlaybackAnimation,?\s*};/);
      text = text.replace(/return\s*{\s*stopPlaybackAnimation,?\s*};/, `window.__graphPlayback = {
        start: startPracticeCountdown, score: updatePracticeScoring, timing: updatePracticeTimingInput,
        finish: () => finishPracticePlayback(session.getState()), stop: stopPlaybackAnimation,
        hasSession: () => practiceGraph !== null
      }; return {stopPlaybackAnimation};`);
      await route.fulfill({ response, body: text });
    });
    await page.goto(process.env.TEST_URL || 'http://127.0.0.1:5199/', { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__graphPlayback && window.__graphApp);
    const fixture = readFileSync(join(__dirname, 'test_cases/minimal-valid-score.json'), 'utf8');
    await page.evaluate(text => {
      document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
      window.__graphApp.loadScoreJsonText(text, 'graph test');
    }, fixture);
    // 실제 시작 초기화 → 입력 이력 → 판정 → 결과창 경로. 2회 입력 무효와 pause를 포함한다.
    const summary = await page.evaluate(async () => {
      const { createEmptyGameScoreSummary } = await import('/src/app/game/game_types.ts');
      const app = window.__graphApp, playback = window.__graphPlayback;
      const state = app.getState(), mapper = app.getRuntime().timeMapper;
      const source = state.analysis.trackResults.flatMap(track => track.events).find(event => event.eventKind === 'note');
      if (!source) throw new Error('fixture has no note');
      const note = { ...source, eventId: 'graph-note', trackId: 'basic', effects: [], glissAnchors: [], sound: { midi: 69, centOffset: 0 },
        time: { startTick: mapper.secondsToTick(0), endTick: mapper.secondsToTick(3) } };
      const end = mapper.secondsToTick(3);
      app.setState({ ...state, activeTrackIds: ['basic'], gameSyncOffsetMs: 0, practiceJudgeMode: 'standard',
        loop: { ...state.loop, enabled: true, startTick: 0, endTick: end.numerator / end.denominator },
        analysis: { ...state.analysis, trackResults: state.analysis.trackResults.map(track => ({ ...track, events: track.trackId === 'basic' ? [note] : [] })) },
        gameMode: { kind: 'ready', summary: createEmptyGameScoreSummary(), pitchFrame: null } });
      await playback.start(app.getState().gameMode.summary);
      if (!playback.hasSession()) throw new Error('no graph session');
      for (let i = 0; i < 26; i += 1) {
        const at = i * 0.11;
        const frame = i === 5 || i === 6 ? null : { capturedAtMs: i * 110, rawFrequencyHz: 440, frequencyHz: 440,
          midi: 69, centOffset: 0, clarity: 1, rms: 0.1, isVoiced: true, rejectReason: null };
        const current = app.getState();
        app.setState({ ...current, gameMode: { ...current.gameMode, kind: 'playing', pitchFrame: frame } });
        playback.timing(at); playback.score(at);
        if (i === 10) {
          playback.stop(false);
          if (!playback.hasSession()) throw new Error('pause discarded graph');
        }
      }
      const result = { ...app.getState().gameMode.summary };
      playback.finish();
      if (playback.hasSession()) throw new Error('finished session retained');
      return result;
    });
    assert.ok(summary.perfectCount > 0);
    assert.equal(await page.locator('#practice-result').evaluate(dialog => dialog.open), true);
    assert.equal(await page.locator('.practice-graph-chart').count(), 1);
    assert.match(await page.locator('.practice-graph h3').textContent(), /Analysis/);
    assert.equal(await page.locator('.practice-graph-chart line[stroke-dasharray="2 5"]').count(), 0);
    assert.ok(await page.locator('.practice-graph-chart line[stroke="#059669"]').count() > 0);
    assert.equal(await page.locator('.practice-graph input[type=range]').count(), 0);
    const chart = page.locator('.practice-graph-chart');
    await chart.focus();
    await page.keyboard.press('Home');
    await page.keyboard.press('ArrowRight');
    const first = Number(await chart.getAttribute('data-selected-ms'));
    await page.keyboard.press('ArrowRight');
    assert.ok(Number(await chart.getAttribute('data-selected-ms')) > first, 'keyboard selection stuck');
    await page.keyboard.press('End');
    assert.ok(Math.abs(Number(await chart.getAttribute('data-selected-ms')) - 2750) < 0.001);
    assert.equal(await chart.locator('circle[fill="#059669"]').last().getAttribute('cx'), '790');
    assert.ok(await chart.locator('circle[fill="#9333ea"]').count() > 0);
    for (const selector of ['.result-timing-accuracy', '.result-timing-early-count', '.result-timing-late-count', '.result-timing-bad-count', '.result-timing-miss-count']) {
      assert.notEqual(await page.locator(selector).evaluate(element => getComputedStyle(element).color), 'rgb(147, 51, 234)');
    }
    const bounds = await chart.boundingBox();
    await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
    assert.match(await page.locator('.practice-graph-readout').textContent(), /타이밍/);
    await page.touchscreen.tap(bounds.x + bounds.width / 3, bounds.y + bounds.height / 2);
    assert.ok(Number(await chart.getAttribute('data-selected-ms')) > 0);
    for (const width of [320, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(await page.locator('#practice-result').evaluate(dialog => dialog.scrollWidth <= dialog.clientWidth + 1), true, `overflow ${width}`);
    }
    if (process.env.SCREENSHOT_PATH) await page.locator('#practice-result').screenshot({ path: process.env.SCREENSHOT_PATH });
    await page.locator('.practice-result-close-button').click();
    await page.locator('.practice-graph').waitFor({ state: 'detached' });
    assert.equal(await page.locator('.practice-graph').count(), 0);
    // 새 세션 초기화와 중단 폐기는 실제 binding 경로로 확인한다.
    await page.evaluate(async () => {
      const { createEmptyGameScoreSummary } = await import('/src/app/game/game_types.ts');
      const app = window.__graphApp;
      app.setState({ ...app.getState(), practiceJudgeMode: 'easy', gameMode: { kind: 'ready', summary: createEmptyGameScoreSummary(), pitchFrame: null } });
      await window.__graphPlayback.start(app.getState().gameMode.summary);
      window.__graphPlayback.score(0.1);
      window.__graphPlayback.finish();
    });
    assert.doesNotMatch(await page.locator('.practice-graph-legend').textContent(), /Timing/);
    assert.doesNotMatch(await page.locator('.practice-graph-readout').textContent(), /타이밍/);
    // 짧고 가파른 보간만 숨기고 실제 점·특이점과 평평한 보간은 보존한다.
    await page.evaluate(async () => {
      const { createPracticeGraphDisplayCollector } = await import('/src/app/game/graph/calculate/practice_graph_display.ts');
      const { renderPracticeGraph } = await import('/src/app/game/graph/render/practice_graph_ui.ts');
      const collector = createPracticeGraphDisplayCollector(0, 100000, true);
      for (const atMs of [0, 300, 20000, 20500, 100000]) collector.addPoint({ series: 'pitch', atMs,
        shortMean: atMs === 300 ? 0 : 1, rawAccuracy: 1, breakBefore: true });
      collector.addSpan({ series: 'pitch', startMs: 0, endMs: 300, kind: 'interpolated', startValue: 1, endValue: 0 });
      collector.addSpan({ series: 'pitch', startMs: 20000, endMs: 20500, kind: 'interpolated', startValue: 1, endValue: 1 });
      collector.addFeature({ series: 'pitch', kind: 'instant', startMs: 300, endMs: 400, atMs: 300, minimum: 0, count: 3, segmentId: 0 });
      renderPracticeGraph(document.querySelector('#practice-result'), collector.finish());
    });
    assert.equal(await page.locator('.practice-graph-note').count(), 0);
    assert.equal(await chart.locator('line[stroke-dasharray="2 5"]').count(), 0);
    assert.equal(await chart.locator('line[stroke="#059669"]').count(), 4);
    assert.equal(await chart.locator('circle[data-summary]').count(), 1);
    await page.setViewportSize({ width: 320, height: 900 });
    const initialHeight = await page.locator('#practice-result').evaluate(element => element.getBoundingClientRect().height);
    await chart.focus();
    for (const key of ['Home', 'ArrowRight', 'ArrowRight', 'End']) {
      await page.keyboard.press(key);
      assert.doesNotMatch(await page.locator('.practice-graph-readout').textContent(), /순간 실수|급락|실패|회/);
      assert.equal(await page.locator('#practice-result').evaluate(element => element.getBoundingClientRect().height), initialHeight);
      assert.equal(await page.locator('.practice-graph-readout').evaluate(element => element.getBoundingClientRect().height), 36);
    }
    // 포맷 2의 자동 축, 대표 오차, 대응점 없는 마커와 직렬화 복원을 확인한다.
    await page.evaluate(async () => {
      const { createPracticeGraphDisplayCollector } = await import('/src/app/game/graph/calculate/practice_graph_display.ts');
      const { renderPracticeGraph } = await import('/src/app/game/graph/render/practice_graph_ui.ts');
      const collector = createPracticeGraphDisplayCollector(0, 3000, true, 3);
      for (let i = 0; i < 20; i++) collector.addPoint({ series: 'pitch', atMs: i * 100,
        shortMean: .9 + i / 1000, rawAccuracy: .9, breakBefore: false });
      collector.addFeature({ series: 'pitch', kind: 'instant', startMs: 100, endMs: 200, atMs: 100,
        minimum: 0, count: 2, segmentId: 0, rawError: 240, errorSource: 'measured' });
      collector.addFeature({ series: 'timing', kind: 'instant', startMs: 150, endMs: 150, atMs: 150,
        minimum: 0, count: 1, segmentId: 0, rawError: -350, errorSource: 'measured' });
      const data = structuredClone(collector.finish());
      window.__precisionData = data;
      renderPracticeGraph(document.querySelector('#practice-result'), data);
    });
    assert.equal(await page.locator('.practice-graph h3').textContent(), 'Analysis');
    assert.equal(await chart.locator('text').allTextContents().then(texts => texts.some(text => text.includes('%'))), false);
    const markers = chart.locator('circle[data-summary]');
    assert.match(await markers.nth(0).getAttribute('aria-label'), /240.0cent/);
    assert.match(await markers.nth(1).getAttribute('aria-label'), /350.0ms 빠름/);
    assert.equal(await markers.nth(0).getAttribute('cy'), await chart.locator('circle[fill="#059669"]').nth(1).getAttribute('cy'));
    assert.equal(await markers.nth(1).getAttribute('cy'), '232');
    await chart.focus(); await page.keyboard.press('ArrowRight');
    assert.doesNotMatch(await page.locator('.practice-graph-readout').textContent(), /음정 [0-9.]+%/);
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(await page.locator('.practice-graph h3').textContent(), 'Analysis');
    }
    // 압축되는 3분 연주와 반복 누락에서도 점만 남지 않고 실제 선이 이어지는지 확인한다.
    await page.evaluate(async () => {
      const { createPracticeGraphSession } = await import('/src/app/game/graph/practice_graph_session.ts');
      const { renderPracticeGraph } = await import('/src/app/game/graph/render/practice_graph_ui.ts');
      const session = createPracticeGraphSession({ range: { startMs: 0, endMs: 180000 },
        sounding: [{ startMs: 0, endMs: 70000 }, { startMs: 80000, endMs: 180000 }],
        rests: [{ startMs: 70000, endMs: 80000 }] }, 'standard');
      for (let i = 0; i < 1800; i++) {
        const error = 15 + i % 30;
        session.observe(i / 10, i % 5 === 2 ? null : { targetEventId: `n${i}`, timingJudgedEventId: `n${i}`,
          targetStartSeconds: i / 10, trackId: 'basic', scoreSeconds: i / 10, targetMidi: 69, targetCentOffset: 0,
          selectedErrorCent: error, matchedOffsetMs: -error, pitchAccuracy: 1, rawPitchLabel: 'Perfect', label: 'Perfect',
          status: 'hit', scoreEligible: true, scoreBlockedReason: null, scoreContribution: 100,
          timing: { kind: 'none', offsetMs: null }, timingOnsetId: i });
      }
      renderPracticeGraph(document.querySelector('#practice-result'), structuredClone(session.finish()));
    });
    for (const color of ['#059669', '#9333ea']) {
      const pointCount = await chart.locator(`circle[fill="${color}"]`).count();
      const lineCount = await chart.locator(`line[stroke="${color}"]`).count();
      assert.equal(lineCount, pointCount - 1, `${color}: every selected point must connect`);
      assert.ok(pointCount <= 100 && pointCount > 10, `${color}: trend density must be limited`);
      assert.equal(await chart.locator(`line[stroke="${color}"]`).first().getAttribute('stroke-width'), color === '#059669' ? '3' : '1.5');
      assert.equal(await chart.locator('[stroke-dasharray]').count(), 0);
    }
    // 선형 축의 중간 높이와 긴 공백 호버가 실제 관측값을 가리키는지 확인한다.
    await page.evaluate(async () => {
      const { createPracticeGraphDisplayCollector } = await import('/src/app/game/graph/calculate/practice_graph_display.ts');
      const { renderPracticeGraph } = await import('/src/app/game/graph/render/practice_graph_ui.ts');
      const collector = createPracticeGraphDisplayCollector(0, 20000, true, 3);
      collector.addPoint({ series: 'pitch', atMs: 0, rawAccuracy: 1, shortMean: null, breakBefore: true });
      collector.addPoint({ series: 'pitch', atMs: 10000, rawAccuracy: .5, shortMean: null, breakBefore: true });
      collector.addPoint({ series: 'timing', atMs: 2000, rawAccuracy: .8, shortMean: null, breakBefore: true });
      renderPracticeGraph(document.querySelector('#practice-result'), structuredClone(collector.finish()));
    });
    assert.equal(await chart.locator('circle[fill="#059669"]').nth(1).getAttribute('cy'), '118');
    assert.equal(await chart.locator('line[stroke="#059669"]').count(), 1);
    assert.equal(await chart.locator('text').count(), 0);
    assert.equal(await chart.locator('[stroke-dasharray]').count(), 0);
    assert.equal(await chart.locator('line[stroke="#059669"]').first().getAttribute('stroke-width'), '3');
    assert.equal(await chart.locator('circle[fill="#059669"][r="0"]').count(), 2);
    assert.equal(await chart.locator('circle[fill="#9333ea"][r="2"]').count(), 1);
    const sparseBounds = await chart.boundingBox();
    await page.mouse.move(sparseBounds.x + sparseBounds.width * .7, sparseBounds.y + sparseBounds.height / 2);
    assert.equal(Number(await chart.getAttribute('data-selected-ms')), 10000);
    assert.match(await page.locator('.practice-graph-readout').textContent(), /음정 50.0/);
    assert.match(await page.locator('.practice-graph-readout').textContent(), /타이밍 80.0 \(0:02.00\)/);
    assert.doesNotMatch(await page.locator('.practice-graph-readout').textContent(), /보간|혼합|쉼/);
    if (process.env.DENSE_SCREENSHOT_PATH) await chart.screenshot({ path: process.env.DENSE_SCREENSHOT_PATH });
    await page.evaluate(() => window.__graphPlayback.stop());
    assert.equal(await page.evaluate(() => window.__graphPlayback.hasSession()), false);
    assert.deepEqual(errors, []);
    console.log('Practice graph browser: binding, interpolation, pause/reset, close, Easy, pointer/touch/keyboard, 320/768/1280px passed.');
  } finally { await browser.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
