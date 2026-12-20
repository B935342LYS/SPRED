/** 실제 binding/controller의 비동기 시작·취소·재개를 검사한다. 소리와 RAF 판정만 생략한다. */
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

/** 브라우저 검사를 실행한다. - 인수 : 없음. - 반환값 : 완료 Promise. */
async function main() {
  const browser = await chromium.launch({ headless: true,
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('dialog', dialog => dialog.accept());
    await page.route('**/src/app/main.ts*', async route => {
      const response = await route.fetch();
      const text = await response.text();
      assert.ok(text.includes('const appSession = {'));
      await route.fulfill({ response, body: text.replace('const appSession = {',
        'window.__startApp = {getState: () => state, setState: next => state = next, getRuntime: () => playbackRuntime, loadScoreJsonText}; const appSession = {') });
    });
    await page.route('**/src/app/playback/app_playback_binding.ts*', async route => {
      const response = await route.fetch();
      let text = await response.text();
      assert.match(text, /await wait\((?:1000|1e3)\)/);
      text = text.replace(/await wait\((?:1000|1e3)\)/, 'await wait(0)')
        .replace('playCountdownBeep(count);', '')
        .replace('requestAnimationFrame(updatePlaybackScroll)', '0');
      assert.match(text, /const startMs = practiceStartSeconds[^;]+;/);
      text = text.replace(/const startMs = practiceStartSeconds[^;]+;/,
        '$& window.__preparedGraphStartMs = startMs;');
      assert.match(text, /return\s*{\s*stopPlaybackAnimation,?\s*};/);
      text = text.replace(/return\s*{\s*stopPlaybackAnimation,?\s*};/, `window.__startBinding = {
        start: startPracticeCountdown, toggle: togglePlayback, stop: stopPlaybackAnimation,
        started: () => practicePlaybackStarted, origin: () => practiceStartSeconds,
        conditions: () => practiceStart, finish: () => finishPracticePlayback(session.getState())
      }; return {stopPlaybackAnimation};`);
      await route.fulfill({ response, body: text });
    });
    await page.goto(process.env.TEST_URL || 'http://127.0.0.1:5199/', { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__startApp && window.__startBinding);
    await page.evaluate(text => {
      document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
      window.__startApp.loadScoreJsonText(text, 'practice start test');
    }, readFileSync(join(__dirname, 'test_cases/minimal-valid-score.json'), 'utf8'));
    const result = await page.evaluate(async () => {
      const { createEmptyGameScoreSummary } = await import('/src/app/game/game_types.ts');
      const { collectAppDom } = await import('/src/app/app_dom.ts');
      const app = window.__startApp, binding = window.__startBinding, dom = collectAppDom();
      const runtime = app.getRuntime(), pending = [];
      runtime.backend.ensureStarted = () => new Promise((resolve, reject) => pending.push({ resolve, reject }));
      runtime.backend.scheduleEvent = () => {};
      runtime.backend.stopAll = () => {};
      runtime.backend.getCurrentTime = () => 0;
      const flush = () => new Promise(resolve => setTimeout(resolve, 10));
      const check = (value, message) => { if (!value) throw new Error(message); };
      const ready = () => {
        binding.stop(); runtime.controller.stop();
        const state = app.getState();
        app.setState({ ...state, loop: { ...state.loop, enabled: false },
          gameMode: { kind: 'ready', summary: createEmptyGameScoreSummary(), pitchFrame: null } });
      };
      // 이전 일반 재생의 paused 위치와 새 Practice 입력을 일부러 다르게 만든다.
      ready(); runtime.controller.pauseAtSeconds(0.75); dom.seekInput.value = '0.25';
      app.setState({ ...app.getState(), loop: { ...app.getState().loop, enabled: true, startTick: 2, endTick: 16 } });
      await binding.start(app.getState().gameMode.summary);
      check(!binding.started() && !binding.finish(), 'pending request must not finish practice');
      check(binding.origin() === 0.25 && window.__preparedGraphStartMs === 250,
        `shared graph origin: ${binding.origin()}, graph=${window.__preparedGraphStartMs}, input=${dom.seekInput.value}, max=${dom.seekInput.max}`);
      pending.shift().resolve(); await flush();
      check(binding.started() && runtime.controller.getState().scoreStartedAt === 0.25, 'actual start must use prepared origin');
      const conditions = binding.conditions();
      binding.toggle();
      check(app.getState().gameMode.kind === 'paused', 'pause');
      binding.toggle(); pending.shift().resolve(); await flush();
      check(binding.started() && binding.conditions() === conditions && binding.origin() === 0.25, 'resume keeps first start');
      check(!runtime.controller.getState().loop.enabled, 'range practice must not become an audio loop on resume');

      // 취소된 요청이 resolve되어도 새 요청이 시작되기 전에는 시작 확정이 없어야 한다.
      ready(); dom.seekInput.value = '0';
      await binding.start(app.getState().gameMode.summary);
      const old = pending.shift();
      ready(); dom.seekInput.value = '0.5';
      app.setState({ ...app.getState(), loop: { ...app.getState().loop, enabled: true, startTick: 4, endTick: 16 } });
      await binding.start(app.getState().gameMode.summary);
      old.resolve(); await flush();
      check(!binding.started() && !binding.finish(), 'obsolete resolve must not confirm newer run');
      pending.shift().resolve(); await flush();
      check(binding.started() && runtime.controller.getState().scoreStartedAt === 0.5, 'new run starts');

      ready(); dom.seekInput.value = '0';
      await binding.start(app.getState().gameMode.summary);
      pending.shift().reject(new Error('injected start failure')); await flush();
      check(app.getState().gameMode.kind === 'ready' && !binding.started() && binding.conditions() === null,
        'failed start restores ready and releases graph/start conditions');
      check(app.getState().statusMessage.text === 'injected start failure', 'failure remains visible');

      // controller가 취소를 정상 resolve하는 경우에도 시작하지 않은 playing UI를 남기지 않는다.
      ready(); await binding.start(app.getState().gameMode.summary);
      runtime.controller.stop(); pending.shift().resolve(); await flush();
      check(app.getState().gameMode.kind === 'ready' && !binding.started(), 'cancelled resolve restores ready');

      // 실제 시작 위치가 준비값과 다르면 결과 수집을 확정하지 않고 오류로 복귀한다.
      ready();
      const originalPlay = runtime.controller.playFromSeconds;
      runtime.controller.playFromSeconds = (_seconds, loop) => originalPlay.call(runtime.controller, 0.125, loop);
      await binding.start(app.getState().gameMode.summary);
      pending.shift().resolve(); await flush();
      runtime.controller.playFromSeconds = originalPlay;
      check(app.getState().gameMode.kind === 'ready' && !binding.started() && !runtime.controller.isPlaying(),
        'mismatched actual start must not confirm');
      check(app.getState().statusMessage.text.includes('did not match'), 'mismatch remains visible');

      // controller 정규화와 실제 시작이 경계 입력에서도 같은 값을 사용한다.
      for (const input of [-1, NaN, Infinity, 1e9]) {
        const expected = runtime.controller.normalizeStartSeconds(input);
        check(Number.isFinite(expected) && expected >= 0, 'finite normalized origin');
        const request = runtime.controller.playFromSeconds(expected);
        pending.shift().resolve(); await request;
        const state = runtime.controller.getState();
        check(state.kind === 'playing' ? state.scoreStartedAt === expected : runtime.controller.getCurrentScoreSeconds() === expected,
          'controller normalization matches actual origin including end');
        runtime.controller.stop();
      }
      ready();
      return 'shared origin, paused origin, cancellation, stale resolve, failure, mismatch, pause/resume, boundary normalization';
    });
    assert.deepEqual(errors, []);
    console.log(`Practice start browser passed: ${result}`);
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
