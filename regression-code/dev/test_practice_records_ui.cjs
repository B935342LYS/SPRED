/** 실제 앱 UI·서비스·격리 IndexedDB를 연결한다. 오디오/카운트다운과 제품 상한만 시험 응답에서 제어한다. */
const assert = require('node:assert/strict');
const { readFileSync, mkdirSync } = require('node:fs');
const { join } = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

/** UI 검사를 실행한다. - 인수 : 없음. - 반환값 : 완료 Promise. */
async function main() {
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = [];
    const name = `spred-test-records-ui-${Date.now()}`;
    let configuredLimit = false;
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(name => {
      window.__recordsTestName = name;
      window.__persistCalls = 0;
      navigator.storage.persisted = async () => false;
      navigator.storage.persist = async () => { window.__persistCalls++; return false; };
    }, name);
    await page.route('**/src/app/main.ts*', async route => {
      const response = await route.fetch(); let text = await response.text();
      assert.ok(text.includes('createPracticeRecordDb({'));
      text = text.replace('createPracticeRecordDb({', 'createPracticeRecordDb({ name: window.__recordsTestName,');
      if (!configuredLimit) text = text.replace('limit: PRACTICE_RECORD_LIMIT', 'limit: null');
      assert.ok(text.includes('const appSession = {'));
      text = text.replace('const appSession = {', `window.__recordsApp = {
        service: practiceRecords, db: practiceRecordDb, ui: recordsUi, getState: () => state,
        setState: next => appSession.setState(next), runtime: () => playbackRuntime, loadScoreJsonText,
        edit: applyScoreTextEdits
      }; const appSession = {`);
      await route.fulfill({ response, body: text });
    });
    await page.route('**/src/app/playback/app_playback_binding.ts*', async route => {
      const response = await route.fetch(); let text = await response.text();
      text = text.replace(/await wait\((?:1000|1e3)\)/, 'await wait(0)').replace('playCountdownBeep(count);', '')
        .replace('requestAnimationFrame(updatePlaybackScroll)', '0');
      assert.match(text, /return\s*{\s*stopPlaybackAnimation,?\s*};/);
      text = text.replace(/return\s*{\s*stopPlaybackAnimation,?\s*};/, `window.__recordsPlayback = {
        start: startPracticeCountdown, stop: stopPlaybackAnimation,
        finish: () => finishPracticePlayback(session.getState(), "targets-complete")
      }; return {stopPlaybackAnimation};`);
      await route.fulfill({ response, body: text });
    });
    const fixture = JSON.parse(readFileSync(join(__dirname, 'test_cases/minimal-valid-score.json'), 'utf8'));
    fixture.musicData.musicTitle = 'UI Chart A <b>literal</b>';
    const fixtureText = JSON.stringify(fixture);
    const boot = async () => {
      await page.goto(process.env.TEST_URL || 'http://127.0.0.1:5199/', { waitUntil: 'networkidle' });
      await page.waitForFunction(() => window.__recordsApp && window.__recordsPlayback);
      await page.evaluate(text => {
        document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
        window.__recordsApp.loadScoreJsonText(text, 'record UI fixture');
      }, fixtureText);
    };
    const closeResult = async () => {
      if (await page.locator('#practice-result').evaluate(dialog => dialog.open)) {
        await page.locator('.practice-result-close-button').click();
        await page.waitForFunction(() => !document.querySelector('#practice-result').open);
      }
    };
    const closeBoard = async () => {
      if (await page.locator('#practice-records').evaluate(dialog => dialog.open)) await page.locator('.records-close').click();
    };
    const status = kind => page.waitForFunction(kind => window.__recordsApp.service.getStatus().kind === kind, kind);
    const complete = async (mode = 'standard', miss = 1) => {
      await closeResult(); await closeBoard();
      await page.evaluate(async ({ mode, miss }) => {
        const { createEmptyGameScoreSummary } = await import('/src/app/game/game_types.ts');
        const app = window.__recordsApp, playback = window.__recordsPlayback, runtime = app.runtime();
        playback.stop(); runtime.controller.stop();
        runtime.backend.ensureStarted = async () => {};
        runtime.backend.scheduleEvent = () => {}; runtime.backend.stopAll = () => {}; runtime.backend.getCurrentTime = () => 0;
        const state = app.getState();
        app.setState({ ...state, practiceJudgeMode: mode, loop: { ...state.loop, enabled: false },
          gameMode: { kind: 'ready', summary: createEmptyGameScoreSummary(), pitchFrame: null } });
        document.querySelector('.seek-input').value = '0';
        await playback.start(app.getState().gameMode.summary);
        await new Promise(resolve => setTimeout(resolve, 10));
        const playing = app.getState();
        app.setState({ ...playing, gameMode: { ...playing.gameMode, summary: { ...playing.gameMode.summary, missCount: miss } } });
        if (!playback.finish()) throw new Error('actual binding completion failed');
      }, { mode, miss });
      await page.waitForFunction(() => document.querySelector('#practice-result').open);
    };
    const recordCount = () => page.evaluate(async () => (await window.__recordsApp.db.query()).count);
    const waitRows = count => page.waitForFunction(count => document.querySelectorAll('.practice-record-row').length === count, count);
    const waitLoaded = () => page.waitForFunction(() => !document.querySelector('.records-count').textContent.includes('Loading'));
    const chooseFirst = async () => {
      const value = await page.locator('.records-chart-select option').nth(1).getAttribute('value');
      await page.locator('.records-chart-select').selectOption(value);
    };
    const seed = values => page.evaluate(async values => {
      const app = window.__recordsApp;
      const rows = await app.db.query();
      const source = rows.rows.find(row => row.value.recordSchemaVersion === 1 && Number.isFinite(row.value.totalScore));
      if (!source) throw new Error('missing seed source');
      const pair = await app.db.readPair(source.key);
      const { sequence, ...summary } = pair.summary.value;
      const { sequence: _sequence, ...detail } = pair.detail.value;
      return new Promise((resolve, reject) => {
        const open = indexedDB.open(window.__recordsTestName);
        open.onerror = () => reject(open.error);
        open.onsuccess = () => {
          const db = open.result, tx = db.transaction(['records', 'details'], 'readwrite'); let key;
          tx.onabort = () => { db.close(); reject(tx.error); };
          tx.oncomplete = () => { db.close(); resolve(key); };
          const request = tx.objectStore('records').add({ ...summary, runId: crypto.randomUUID(), ...values });
          request.onsuccess = () => { key = request.result; tx.objectStore('details').add({ ...detail, sequence: key }); };
        };
      });
    }, values);
    // 제품의 상한 미설정 상태는 DB 쓰기 전 실패한다. 이후 기능 검사는 시험 상한을 주입한다.
    await boot(); await complete(); await status('awaiting-choice');
    await page.locator('.practice-save-yes').click(); await status('failed');
    assert.match(await page.evaluate(() => window.__recordsApp.service.getStatus().error.message), /capacity has not been configured/);
    assert.equal(await recordCount(), 0);
    configuredLimit = true;
    await boot();
    await page.locator('.practice-records-button').click(); await waitLoaded();
    assert.match(await page.locator('.records-message').innerText(), /No saved records/);
    // 제품 상한/사전 안내의 경계만 주입하여 실제 UI 표시를 확인한다.
    for (const total of [899, 900, 1000]) {
      await page.evaluate(total => {
        const service = window.__recordsApp.service;
        window.__originalCountQuery ??= service.listChart;
        service.listChart = async (...args) => ({ ...await window.__originalCountQuery(...args), count: total });
      }, total);
      await page.locator('.records-refresh').click(); await waitLoaded();
      const text = await page.locator('.records-count').innerText();
      assert.ok(text.startsWith(`${total} / 1000`));
      assert.equal(text.includes('Near the record limit'), total === 900);
      assert.equal(text.includes('Record limit reached'), total === 1000);
    }
    await page.evaluate(() => { window.__recordsApp.service.listChart = window.__originalCountQuery; });
    await page.waitForFunction(() => window.__persistCalls === 1);
    assert.match(await page.locator('.records-persistence').innerText(), /not granted/);
    await closeBoard(); await page.locator('.practice-records-button').click(); await waitLoaded();
    assert.equal(await page.evaluate(() => window.__persistCalls), 1);

    await complete(); await status('awaiting-choice');
    assert.equal(await page.locator('.practice-record-save').isVisible(), true);
    await page.locator('.result-records-button').click(); await waitLoaded();
    assert.equal(await page.locator('.records-return-result').isVisible(), true);
    assert.equal(await page.locator('.records-retry-button').isVisible(), false);
    await page.locator('.records-return-result').click();
    assert.equal(await page.locator('#practice-result').evaluate(dialog => dialog.open), true);
    assert.equal(await page.locator('.practice-record-save').isVisible(), true);
    assert.equal(await page.locator('.practice-save-status').innerText(), 'Send to the leaderboard?');
    assert.equal(await page.locator('.result-difficulty').innerText(), 'Basic.1');
    assert.equal(await page.locator('.result-record-info').count(), 0);
    // Full Combo가 있는 최대 높이 배치를 검사한다. 점수/저장 데이터는 변경하지 않는다.
    await page.locator('.result-full-combo').evaluate(element => { element.hidden = false; });
    for (const [width, height] of [[1920, 1080], [1366, 768], [1024, 768], [800, 600], [390, 844], [320, 640]]) {
      await page.setViewportSize({ width, height });
      const layout = await page.locator('#practice-result').evaluate(dialog => {
        const left = dialog.querySelector('.practice-result-summary').getBoundingClientRect();
        const right = dialog.querySelector('.practice-result-visual').getBoundingClientRect();
        return { overflowX: dialog.scrollWidth > dialog.clientWidth + 1, overflowY: dialog.scrollHeight > dialog.clientHeight + 1,
          sideBySide: right.left >= left.right, stacked: right.top >= left.bottom };
      });
      assert.equal(layout.overflowX, false, `result horizontal overflow ${width}`);
      if (width >= 740) { assert.equal(layout.sideBySide, true); assert.equal(layout.overflowY, false, `result vertical overflow ${width}x${height}`); }
      else assert.equal(layout.stacked, true);
      const folder = join(__dirname, '../../.agents/tmp'); mkdirSync(folder, { recursive: true });
      await page.screenshot({ path: join(folder, `practice-result-layout-${width}.png`) });
    }
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.locator('.result-full-combo').evaluate(element => { element.hidden = true; });
    assert.equal(await recordCount(), 0);
    assert.equal(await page.locator('.result-title b').count(), 0, 'metadata rendered as text');
    await page.locator('.practice-save-no').click(); await status('declined');
    assert.equal(await recordCount(), 0);
    await page.locator('.practice-save-yes').click(); await status('saved');
    assert.equal(await recordCount(), 1);
    assert.match(await page.locator('.practice-save-status').innerText(), /Saved. Rank 1/);
    await page.locator('.practice-save-no').click();
    assert.equal(await page.evaluate(() => window.__recordsApp.service.getSaveChoice()), false, 'saved result can change future choice');
    await page.locator('.practice-save-yes').click();
    await complete('easy'); await status('saved');
    assert.equal(await recordCount(), 2, 'same chart saves subsequent run without new consent');
    assert.equal(await page.locator('.result-timing-accuracy').isVisible(), false);
    await page.locator('.result-records-button').click(); await waitRows(2);
    assert.equal(await page.locator('.records-chart-picker').isVisible(), false);
    await page.locator('.record-details').first().click();
    await page.waitForFunction(() => document.querySelector('#practice-result').open);
    assert.equal(await page.locator('#practice-result h2').innerText(), 'Saved Result');
    assert.equal(await page.locator('.practice-record-save').isVisible(), false);
    await page.evaluate(() => window.__recordsApp.ui.onStatus({ kind: 'failed', runId: 'old-run' }));
    assert.equal(await page.locator('.practice-record-save').isVisible(), false, 'late status cannot attach controls to saved detail');
    await closeResult();
    const otherHash = 'b'.repeat(64);
    await seed({ title: 'UI Chart B', artist: 'Previous artist', chartHash: otherHash, judgeVersion: 2 });
    await seed({ title: 'Damaged', totalScore: null });
    await seed({ title: 'Unindexed damage', chartHash: null });
    await seed({ title: 'Unsupported', recordSchemaVersion: 2 });
    await page.locator('.records-all').click(); await waitLoaded();
    assert.match(await page.locator('.records-corruption').innerText(), /2 corrupted.*1 unsupported/);
    await page.locator('.records-search').fill('UI Chart B'); await chooseFirst(); await waitRows(1);
    assert.equal(await page.locator('.records-version-note').isVisible(), true);
    await page.locator('.record-details').click();
    await page.waitForFunction(() => document.querySelector('#practice-result').open);
    assert.equal(await page.locator('.result-title').innerText(), 'UI Chart B');
    assert.equal(await page.locator('.result-artist').innerText(), 'Previous artist');
    assert.match(await page.evaluate(() => window.__recordsApp.getState().document.score.musicData.musicTitle), /Chart A/);
    await closeResult();
    for (const width of [320, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(await page.locator('#practice-records').evaluate(dialog => dialog.scrollWidth <= dialog.clientWidth + 1), true, `overflow ${width}`);
      const folder = join(__dirname, '../../.agents/tmp'); mkdirSync(folder, { recursive: true });
      await page.screenshot({ path: join(folder, `practice-records-${width}.png`) });
    }
    await page.locator('.record-delete').click();
    await page.waitForFunction(() => document.querySelector('#practice-record-delete').open);
    assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Cancel');
    await page.locator('#practice-record-delete button[value="cancel"]').click();
    assert.equal(await recordCount(), 6);
    await page.locator('.record-delete').click(); await page.locator('.records-confirm-delete').click();
    await page.waitForFunction(() => document.querySelector('.records-message').textContent === 'Records deleted.');
    assert.equal(await recordCount(), 5);
    await page.locator('.records-search').fill('UI Chart A'); await chooseFirst(); await waitRows(2);
    await page.locator('.records-delete-chart').click();
    await page.waitForFunction(() => document.querySelector('#practice-record-delete').open);
    await seed({ title: 'UI Chart A <b>literal</b>' });
    await page.locator('.records-confirm-delete').click();
    await page.waitForFunction(() => document.querySelector('.records-message').textContent.includes('confirm deletion again'));
    await waitRows(3);
    await page.locator('.records-delete-chart').click(); await page.locator('.records-confirm-delete').click();
    await page.waitForFunction(() => document.querySelector('.records-message').textContent === 'Records deleted.');
    assert.equal(await recordCount(), 3, 'normal group delete preserves damage and unsupported');
    await page.locator('.records-cleanup').click(); await page.locator('.records-confirm-delete').click();
    await page.waitForFunction(() => document.querySelector('.records-message').textContent === 'Records deleted.');
    assert.equal(await recordCount(), 1, 'cleanup preserves unsupported');

    // 새로고침 후 같은 DB를 읽고 저장 선택은 미확정으로 되돌린다.
    await page.reload({ waitUntil: 'networkidle' });
    await page.evaluate(text => {
      document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close()); window.__recordsApp.loadScoreJsonText(text, 'reload');
    }, fixtureText);
    assert.equal(await page.evaluate(() => window.__recordsApp.service.getSaveChoice()), null);
    await complete(); await status('awaiting-choice');
    await page.evaluate(() => {
      const db = window.__recordsApp.db, original = db.save;
      db.save = async (...args) => { db.save = original; throw new DOMException('test quota', 'QuotaExceededError'); };
    });
    await page.locator('.practice-save-yes').click(); await status('failed');
    assert.match(await page.locator('.practice-save-status').innerText(), /storage is full/);
    await page.locator('.result-records-button').click(); await waitLoaded();
    assert.equal(await page.locator('.records-retry').isVisible(), true);
    assert.equal(await page.locator('.records-retry-status').innerText(), 'Save failed.');
    assert.equal(await page.locator('.records-retry-button').innerText(), 'Retry');
    await page.locator('.records-dont-save').click(); await status('declined');
    assert.equal(await page.locator('.records-retry-button').isVisible(), false);
    await page.locator('.records-return-result').click();
    await page.evaluate(() => {
      const db = window.__recordsApp.db, original = db.save;
      db.save = async () => { db.save = original; throw new Error('test failure'); };
    });
    await page.locator('.practice-save-yes').click(); await status('failed');
    await page.locator('.result-records-button').click(); await waitLoaded();
    await page.locator('.records-retry-button').click(); await status('saved'); await waitRows(1);
    assert.equal(await page.locator('.records-retry').isVisible(), false);
    // 늦은 현재 곡 응답이 새 All records 화면을 덮어쓰지 않게 한다.
    await page.evaluate(() => {
      const service = window.__recordsApp.service, original = service.listChart;
      service.listChart = async (...args) => { const value = await original(...args); await new Promise(resolve => window.__releaseList = resolve); return value; };
      window.__restoreList = () => service.listChart = original;
    });
    await page.locator('.records-current').click(); await page.waitForFunction(() => window.__releaseList);
    await page.locator('.records-all').click(); await waitLoaded();
    await page.evaluate(() => { window.__releaseList(); window.__restoreList(); });
    assert.equal(await page.locator('.records-all').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.practice-record-row').count(), 0);
    await page.locator('.records-search').fill(''); await chooseFirst(); await waitRows(1);
    // 닫힌 목록에서 시작한 상세 조회는 늦게 완료되어도 결과창을 열지 않는다.
    await page.evaluate(() => {
      const service = window.__recordsApp.service, original = service.readRecord;
      service.readRecord = async (...args) => {
        const value = await original(...args);
        await new Promise(resolve => window.__releaseDetail = resolve);
        return value;
      };
      window.__restoreDetail = () => service.readRecord = original;
    });
    await page.locator('.record-details').click(); await page.waitForFunction(() => window.__releaseDetail);
    await closeBoard();
    await page.evaluate(async () => {
      window.__releaseDetail(); window.__restoreDetail();
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    assert.equal(await page.locator('#practice-result').evaluate(dialog => dialog.open), false);
    await page.locator('.practice-records-button').click(); await waitRows(1);
    await page.evaluate(() => {
      const service = window.__recordsApp.service, original = service.readRecord;
      service.readRecord = async () => { throw new Error('test read failure'); };
      window.__restoreRead = () => service.readRecord = original;
    });
    await page.locator('.record-details').click();
    await page.waitForFunction(() => document.querySelector('.records-message').textContent.includes('Could not read this result'));
    assert.equal(await page.locator('#practice-result').evaluate(dialog => dialog.open), false);
    assert.equal(await page.locator('.practice-record-row').count(), 1);
    await page.evaluate(() => window.__restoreRead());
    await page.evaluate(() => {
      const service = window.__recordsApp.service, original = service.listChart;
      service.listChart = async () => { throw new Error('test query failure'); };
      window.__restoreQuery = () => service.listChart = original;
    });
    await page.locator('.records-current').click();
    await page.waitForFunction(() => document.querySelector('.records-message').dataset.error === 'true');
    assert.match(await page.locator('.records-message').innerText(), /All records/);
    await page.evaluate(() => window.__restoreQuery());
    await closeBoard();
    await page.locator('.practice-mode-button').click();
    await page.locator('.practice-records-button').click(); await waitLoaded();
    assert.equal(await page.locator('.records-retry').isVisible(), false, 'no retry outside Practice');
    await closeBoard();
    await page.evaluate(() => {
      const app = window.__recordsApp;
      app.service.setSaveChoice(true);
      app.edit([{ selection: { rowId: 's1-note-60', col: 0, trackId: 'basic', rowKind: 'note' }, rawText: 'Changed@p(61)' }]);
    });
    assert.equal(await page.evaluate(() => window.__recordsApp.service.getSaveChoice()), null, 'real edit resets choice');
    await boot();
    await page.locator('.practice-records-button').click(); await waitRows(1);
    await page.locator('.record-details').click();
    await page.waitForFunction(() => document.querySelector('#practice-result').open);
    assert.equal(await page.locator('#practice-result h2').innerText(), 'Saved Result');
    assert.equal(await page.locator('.result-title').innerText(), fixture.musicData.musicTitle);
    assert.equal(await page.locator('.practice-record-save').isVisible(), false, 'saved detail survives reload');
    assert.deepEqual(errors, []);
    await page.evaluate(async name => {
      window.__recordsApp.db.close();
      await new Promise((resolve, reject) => { const request = indexedDB.deleteDatabase(name); request.onsuccess = resolve; request.onerror = () => reject(request.error); });
    }, name);
    console.log('Practice records UI passed: consent, reuse, saved details, query generations, retry, deletion confirmation, corrupt cleanup, persistence, reload, edits, 320/768/1280px.');
  } finally { await browser.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
