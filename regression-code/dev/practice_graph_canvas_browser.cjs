/** Canvas의 실제 명령·픽셀·UI를 검사한다. 계측은 테스트 브라우저에만 주입한다. */
const assert = require('node:assert/strict');

/** Canvas 명령 계측을 설치한다. - 인수 : page : 브라우저. - 반환값 : 완료 Promise. */
async function instrumentPracticeCanvas(page) {
  await page.addInitScript(() => {
    window.__canvasFrames = new WeakMap();
    window.__canvasListeners = new WeakMap();
    const proto = CanvasRenderingContext2D.prototype;
    for (const method of ['clearRect', 'beginPath', 'moveTo', 'lineTo', 'arc', 'closePath', 'stroke', 'fill', 'fillText', 'strokeRect', 'fillRect']) {
      const original = proto[method];
      proto[method] = function (...args) {
        if (this.canvas.classList.contains('practice-graph-chart')) {
          let state = window.__canvasFrames.get(this.canvas);
          if (!state) { state = { paints: 0, commands: [], path: [] }; window.__canvasFrames.set(this.canvas, state); }
          if (method === 'clearRect') { state.paints++; state.commands = []; state.path = []; }
          else if (method === 'beginPath') state.path = [];
          else if (['moveTo', 'lineTo', 'arc', 'closePath'].includes(method)) state.path.push([method, ...args]);
          else state.commands.push({ method, args, path: state.path.map(p => [...p]), color: method.startsWith('stroke') ? this.strokeStyle : this.fillStyle, width: this.lineWidth, alpha: this.globalAlpha });
        }
        return original.apply(this, args);
      };
    }
    for (const method of ['addEventListener', 'removeEventListener']) {
      const original = EventTarget.prototype[method];
      EventTarget.prototype[method] = function (name, listener, options) {
        if (this instanceof HTMLCanvasElement) {
          let entries = window.__canvasListeners.get(this);
          if (!entries) { entries = new Set(); window.__canvasListeners.set(this, entries); }
          if (method === 'addEventListener') entries.add(name); else entries.delete(name);
        }
        return original.call(this, name, listener, options);
      };
    }
  });
}

/** 예약된 그리기를 기다린다. - 인수 : page : 브라우저. - 반환값 : 완료 Promise. */
async function settled(page) { await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))); }
/** 현재 Canvas 명령을 읽는다. - 인수 : page : 브라우저. - 반환값 : 명령/크기. */
async function drawing(page) {
  await settled(page);
  return page.locator('.practice-graph-chart').evaluate(c => ({ ...window.__canvasFrames.get(c), width: c.getBoundingClientRect().width,
    height: c.height, dpr: devicePixelRatio, listeners: [...(window.__canvasListeners.get(c) || [])] }));
}
/** 선택 화면을 전환한다. - 인수 : page : 브라우저. - 인수 : view : 화면. - 반환값 : 명령. */
async function choose(page, view) { await page.locator('.practice-graph-select').selectOption(view); return drawing(page); }

/** 전체 Canvas 회귀 검사. - 인수 : page : 실제 결과창이 열린 브라우저. - 반환값 : 완료 Promise. */
async function testPracticeCanvas(page) {
  const chart = page.locator('.practice-graph-chart'), select = page.locator('.practice-graph-select');
  const output = page.locator('.practice-graph-readout'), dialog = page.locator('#practice-result');
  assert.equal(await select.inputValue(), 'trend');
  assert.equal(await chart.evaluate(c => c.tagName), 'CANVAS');
  assert.equal(await dialog.locator('svg').count(), 0);
  let drawn = await drawing(page);
  assert.ok(drawn.commands.some(c => c.method === 'stroke' && c.color === '#059669'));
  assert.ok(drawn.commands.some(c => c.color === '#9333ea'));
  assert.equal(drawn.commands.filter(c => c.method === 'fillText').length, 0);
  await chart.focus(); await page.keyboard.press('Home'); await page.keyboard.press('ArrowRight');
  const first = Number(await chart.getAttribute('data-selected-ms'));
  await page.keyboard.press('ArrowRight'); assert.ok(Number(await chart.getAttribute('data-selected-ms')) > first);
  await page.keyboard.press('End'); assert.ok(Math.abs(Number(await chart.getAttribute('data-selected-ms')) - 2750) < .001);
  const line = drawn.commands.find(c => c.method === 'stroke' && c.color === '#059669');
  assert.equal(line.path.at(-1)[1], drawn.width - 12);
  const bounds = await chart.boundingBox();
  await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
  assert.match(await output.textContent(), /타이밍/);
  await page.touchscreen.tap(bounds.x + bounds.width / 3, bounds.y + bounds.height / 2);
  assert.ok(Number(await chart.getAttribute('data-selected-ms')) > 0);
  assert.equal((await drawing(page)).paints, drawn.paints, 'lookup must not repaint static graph');

  const selections = await page.evaluate(() => window.__trendSelections);
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 }); await settled(page);
    const height = await dialog.evaluate(d => d.getBoundingClientRect().height);
    const scrollHeight = await dialog.evaluate(d => d.scrollHeight);
    for (const view of ['pitch', 'timing', 'trend']) {
      drawn = await choose(page, view);
      assert.equal(await dialog.evaluate(d => d.getBoundingClientRect().height), height);
      assert.equal(await dialog.evaluate(d => d.scrollHeight), scrollHeight);
      assert.equal(await chart.evaluate(c => c.getBoundingClientRect().height), 260);
      assert.equal(await output.evaluate(o => o.getBoundingClientRect().height), 36);
      assert.equal(await dialog.evaluate(d => d.scrollWidth <= d.clientWidth + 1), true);
      if (view !== 'trend') {
        assert.deepEqual(drawn.listeners, []);
        const before = await output.textContent(), paints = drawn.paints;
        await chart.dispatchEvent('pointermove', { clientX: 100 }); await chart.dispatchEvent('keydown', { key: 'ArrowRight' });
        await chart.dispatchEvent('pointerdown', { clientX: 200 });
        assert.equal(await output.textContent(), before); assert.equal((await drawing(page)).paints, paints);
        assert.equal(await chart.getAttribute('data-selected-ms'), null);
        assert.equal(await page.locator('.practice-graph-marker:visible').count(), 0);
      }
    }
  }
  assert.equal(await page.evaluate(() => window.__trendSelections), selections, 'switch/resize reselected trend');
  // 실제 DPR 변경에서 backing store만 갱신하며 대표점을 재선정하지 않는다.
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1279, height: 900, deviceScaleFactor: 2, mobile: false });
  await page.waitForFunction(() => document.querySelector('.practice-graph-chart').height === 520);
  drawn = await drawing(page); assert.equal(drawn.dpr, 2); assert.equal(drawn.height, 520);
  assert.equal(await page.evaluate(() => window.__trendSelections), selections);
  await cdp.send('Emulation.clearDeviceMetricsOverride'); await cdp.detach();
  await page.evaluate(() => { window.__oldCanvas = document.querySelector('.practice-graph-chart'); });
  await page.locator('.practice-result-close-button').click();
  await page.locator('.practice-graph').waitFor({ state: 'detached' });
  assert.equal(await page.evaluate(() => window.__oldCanvas.width), 0);

  // 실제 새 Easy 세션에서도 선택은 허용하고 고정 영역에 사유를 보여준다.
  await page.evaluate(async () => {
    const { createEmptyGameScoreSummary } = await import('/src/app/game/game_types.ts');
    const app = window.__graphApp;
    app.setState({ ...app.getState(), practiceJudgeMode: 'easy', gameMode: { kind: 'ready', summary: createEmptyGameScoreSummary(), pitchFrame: null } });
    await window.__graphPlayback.start(app.getState().gameMode.summary); window.__graphPlayback.score(.1); window.__graphPlayback.finish();
  });
  assert.doesNotMatch(await output.textContent(), /타이밍/);
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 }); await choose(page, 'trend');
    const easyHeight = await dialog.evaluate(d => d.scrollHeight);
    await choose(page, 'timing'); assert.match(await page.locator('.practice-graph-message').textContent(), /Easy 모드에서는 타이밍을 평가하지 않습니다/);
    assert.equal(await dialog.evaluate(d => d.scrollHeight), easyHeight);
  }
  await select.focus(); await page.keyboard.press('Home'); await page.keyboard.press('Enter'); await settled(page);
  assert.equal(await select.inputValue(), 'trend');

  // 구포맷 1/2/3의 대표점/특이점 의미 및 없는 산점도 안내를 보존한다.
  for (const format of [1, 2, 3]) {
    await page.evaluate(async format => {
      const { createPracticeGraphDisplayCollector } = await import('/src/app/game/graph/calculate/practice_graph_display.ts');
      const { renderPracticeGraph } = await import('/src/app/game/graph/render/practice_graph_ui.ts');
      const c = createPracticeGraphDisplayCollector(0, 20000, true, format);
      c.addPoint({ series: 'pitch', atMs: 0, rawAccuracy: 1, shortMean: null, breakBefore: true });
      c.addPoint({ series: 'pitch', atMs: 10000, rawAccuracy: .5, shortMean: null, breakBefore: true });
      c.addPoint({ series: 'timing', atMs: 2000, rawAccuracy: .8, shortMean: null, breakBefore: true });
      c.addFeature({ series: 'pitch', kind: 'instant', startMs: 10000, atMs: 10000, endMs: 10000, minimum: 0, count: 2, segmentId: 0, rawError: 240, errorSource: 'measured' });
      c.addFeature({ series: 'timing', kind: 'instant', startMs: 150, atMs: 150, endMs: 150, minimum: 0, count: 1, segmentId: 0, rawError: -350, errorSource: 'measured' });
      if (format < 3) c.addSpan({ series: 'pitch', startMs: 100, endMs: 300, kind: 'interpolated', startValue: 1, endValue: 0 });
      renderPracticeGraph(document.querySelector('#practice-result'), structuredClone(c.finish()));
    }, format);
    drawn = await drawing(page);
    const pitch = drawn.commands.find(c => c.method === 'stroke' && c.color === '#059669');
    assert.equal(pitch.path.length, 2); assert.equal(pitch.path[1][2], 126); assert.equal(pitch.width, 3);
    assert.ok(drawn.commands.some(c => c.method === 'fill' && c.color === '#9333ea' && c.path[0][0] === 'arc' && c.path[0][3] === 2));
    assert.equal(drawn.commands.filter(c => c.method === 'fillText').length, 0);
    const markers = page.locator('.practice-graph-marker'); assert.equal(await markers.count(), 2);
    if (format !== 1) {
      assert.match(await markers.nth(0).getAttribute('aria-label'), /350.0ms 빠름/);
      assert.match(await markers.nth(1).getAttribute('aria-label'), /240.0cent/);
      assert.equal(await markers.nth(0).evaluate(b => b.style.top), '251px');
      assert.equal(await markers.nth(1).evaluate(b => b.style.top), '126px');
    }
    const height = await dialog.evaluate(d => d.scrollHeight);
    await markers.nth(0).focus(); assert.equal(await page.locator('.practice-graph-tooltip').isVisible(), true);
    assert.equal(await dialog.evaluate(d => d.scrollHeight), height);
    await chart.focus(); await page.keyboard.press('End');
    assert.match(await output.textContent(), /음정 50.0/); assert.match(await output.textContent(), /타이밍 80.0.*0:02.00/);
    assert.equal((await output.textContent()).includes('50.0%'), format === 1);
    assert.doesNotMatch(await output.textContent(), /보간|혼합|쉼|실패/);
    await choose(page, 'pitch'); assert.match(await page.locator('.practice-graph-message').textContent(), /산점도 자료가 없습니다/);
    assert.equal(await dialog.evaluate(d => d.scrollHeight), height);
  }

  // 실제 세션으로 부호·0·여백 안의 점·범위 초과·Trem 제외를 생성한다.
  for (const mode of ['standard', 'pro']) {
    await page.evaluate(async mode => {
      const { createPracticeGraphSession } = await import('/src/app/game/graph/practice_graph_session.ts');
      const { renderPracticeGraph } = await import('/src/app/game/graph/render/practice_graph_ui.ts');
      const run = createPracticeGraphSession({ range: { startMs: 0, endMs: 2000 }, sounding: [{ startMs: 0, endMs: 2000 }], rests: [] }, mode);
      const values = [-600, -240, -220, -200, -50, 0, 50, 200, 220, 240, 599];
      const offsets = [-500, -300, -275, -250, -80, 0, 80, 250, 275, 300, 500];
      values.forEach((error, i) => run.observe(i / 10, { targetEventId: `n${i}`, timingJudgedEventId: `n${i}`, targetStartSeconds: i / 10,
        trackId: 'basic', scoreSeconds: i / 10, targetMidi: 69, targetCentOffset: 0, selectedErrorCent: Math.abs(error), selectedSignedErrorCent: error,
        matchedOffsetMs: offsets[i], pitchAccuracy: 1, rawPitchLabel: 'Perfect', label: 'Perfect', status: 'hit', scoreEligible: true,
        scoreBlockedReason: null, scoreContribution: 100, timing: { kind: 'none', offsetMs: null }, timingOnsetId: i }));
      window.__scatterFixture = run.finish(); renderPracticeGraph(document.querySelector('#practice-result'), window.__scatterFixture);
    }, mode);
    for (const view of ['pitch', 'timing']) {
      drawn = await choose(page, view);
      const texts = drawn.commands.filter(c => c.method === 'fillText').map(c => c.args[0]);
      const boundaries = view === 'pitch' ? (mode === 'pro' ? [30, 60, 100] : [50, 100, 200]) : (mode === 'pro' ? [50, 100, 150] : [80, 150, 250]);
      assert.deepEqual(texts, ['0', ...boundaries.flatMap(v => [String(-v), `+${v}`]), view === 'pitch' ? 'cent' : 'ms']);
      const path = drawn.commands.find(c => c.method === 'fill' && c.color === (view === 'pitch' ? '#059669' : '#9333ea')).path;
      const arcs = path.filter(c => c[0] === 'arc'), triangles = path.filter(c => c[0] === 'closePath');
      assert.equal(arcs.length, 9); assert.equal(triangles.length, 2);
      assert.equal(arcs[0][2], 228); assert.equal(arcs.at(-1)[2], 24);
      assert.equal(arcs[4][2], 126); assert.ok(arcs[1][2] < 228 && arcs[1][2] > 211);
      // 두 계열 모두 같은 1초 끝 시각을 사용하며 0.5초는 공통 수평 중앙이다.
      assert.equal(arcs[4][1], 44 + (drawn.width - 12 - 44) / 2);
      const labels = drawn.commands.filter(c => c.method === 'fillText');
      const expectedColors = await page.evaluate(() => Object.fromEntries(['ok', 'bad', 'miss', 'early', 'late'].map(k => [k, getComputedStyle(document.querySelector(`.result-judge-${k}`)).color])));
      // Canvas는 색을 hex로 정규화하므로 브라우저에서 같은 문맥으로 비교한다.
      const normalized = await page.evaluate(colors => {
        const ctx = document.createElement('canvas').getContext('2d');
        return Object.fromEntries(Object.entries(colors).map(([k,v]) => { ctx.fillStyle = v; return [k, ctx.fillStyle]; }));
      }, expectedColors);
      assert.equal(labels[1].color, view === 'pitch' ? normalized.ok : normalized.early);
      assert.equal(labels[2].color, view === 'pitch' ? normalized.ok : normalized.late);
      assert.equal(labels[3].color, normalized.bad); assert.equal(labels[5].color, normalized.miss);
      assert.ok(labels.slice(1, 7).every(c => c.args[2] > 24 && c.args[2] < 228));
      assert.ok(await chart.evaluate(c => {
        const pixels = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
        return pixels.some((v,i) => i % 4 === 3 && v > 0);
      }));
      if (process.env.SCREENSHOT_PATH && mode === 'standard' && view === 'pitch') {
        await page.locator('.practice-graph').screenshot({ path: process.env.SCREENSHOT_PATH });
        await page.setViewportSize({ width: 320, height: 900 }); await settled(page);
        await page.locator('.practice-graph').screenshot({ path: process.env.SCREENSHOT_PATH.replace(/\.png$/, '-320.png') });
        await page.setViewportSize({ width: 1280, height: 900 }); await settled(page);
      }
    }
  }
  // 압축된 3분 자료의 실제 보관점과 특이점은 조회에 남고 선만 최대 100점으로 그린다.
  await page.evaluate(async () => {
    const { createBaselineFixture } = await import('/dev/practice-graph-baseline/fixtures.ts');
    const { createPracticeGraphSession } = await import('/src/app/game/graph/practice_graph_session.ts');
    const { preparePracticeGraphTrend } = await import('/src/app/game/graph/calculate/practice_graph_trend.ts');
    const { renderPracticeGraph } = await import('/src/app/game/graph/render/practice_graph_ui.ts');
    const f = createBaselineFixture('canvas-dense', 1800, 'standard'), s = createPracticeGraphSession(f.timeline, f.mode);
    for (const o of f.observations) s.observe(o.seconds, o.sample);
    const data = s.finish(), selected = preparePracticeGraphTrend(data);
    window.__denseCheck = { rows: data.rows.atMs.length, features: data.features.atMs.length,
      pitch: selected.pitch.length, timing: selected.timing.length, scatter: data.scatter.pitch.originalCount };
    renderPracticeGraph(document.querySelector('#practice-result'), data);
  });
  drawn = await drawing(page);
  const dense = await page.evaluate(() => window.__denseCheck);
  assert.ok(dense.rows > 200);
  for (const [series, color] of [['pitch', '#059669'], ['timing', '#9333ea']]) {
    const path = drawn.commands.find(c => c.method === 'stroke' && c.color === color).path;
    assert.equal(path.length, dense[series]); assert.ok(path.length <= 100 && path.length > 10);
    assert.equal(path.filter(c => c[0] === 'lineTo').length, path.length - 1);
  }
  assert.equal(await page.locator('.practice-graph-marker').count(), dense.features);
  await choose(page, 'pitch'); drawn = await drawing(page);
  const batches = drawn.commands.filter(c => c.method === 'fill' && c.color === '#059669');
  assert.ok(batches.length > 1);
  assert.ok(batches.every(c => c.path.filter(p => ['arc', 'closePath'].includes(p[0])).length <= 256));
  const points = batches.flatMap(c => c.path);
  assert.equal(points.filter(c => ['arc', 'closePath'].includes(c[0])).length, dense.scatter);
  if (process.env.DENSE_SCREENSHOT_PATH) await chart.screenshot({ path: process.env.DENSE_SCREENSHOT_PATH });
  // 빈 자료/단일 시작점도 같은 크기이며 시작점은 공통 축의 오른쪽에 둔다.
  for (const single of [false, true]) {
    await page.evaluate(async single => {
      const { renderPracticeGraph } = await import('/src/app/game/graph/render/practice_graph_ui.ts');
      const d = structuredClone(window.__scatterFixture);
      for (const key of Object.keys(d.rows)) d.rows[key] = new d.rows[key].constructor(single ? d.rows[key].slice(0, 1) : 0);
      for (const key of Object.keys(d.features)) d.features[key] = new d.features[key].constructor(0);
      for (const series of ['pitch', 'timing']) d.scatter[series] = { atMs: new Float64Array(single ? [0] : []), error: new Float64Array(single ? [0] : []), originalCount: single ? 1 : 0, sampled: false };
      d.displayEndMs = single ? 0 : null;
      renderPracticeGraph(document.querySelector('#practice-result'), d);
    }, single);
    for (const view of ['trend', 'pitch', 'timing']) {
      drawn = await choose(page, view);
      assert.equal(await page.locator('.practice-graph-message').isVisible(), !single);
      if (single) assert.ok(drawn.commands.some(c => c.method === 'fill' && c.path.some(p => p[0] === 'arc' && p[1] === drawn.width - 12)));
    }
  }
  // 교체 직후 닫기·Escape 후 예약된 그리기가 해제한 Canvas를 다시 할당하지 않는다.
  await page.evaluate(() => { window.__oldCanvas = document.querySelector('.practice-graph-chart'); document.querySelector('.practice-graph-select').dispatchEvent(new Event('change')); });
  await page.keyboard.press('Escape'); await page.locator('.practice-graph').waitFor({ state: 'detached' }); await settled(page);
  assert.equal(await page.evaluate(() => window.__oldCanvas.width), 0);
  await page.evaluate(() => document.querySelector('#practice-result').showModal());
}

module.exports = { instrumentPracticeCanvas, testPracticeCanvas };
