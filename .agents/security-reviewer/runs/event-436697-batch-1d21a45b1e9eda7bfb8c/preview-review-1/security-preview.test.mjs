import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('/usr/local/lib/node_modules/@playwright/test/node_modules/playwright');
const PREVIEW = 'https://af3639ff.app-milgam-dashboard.pages.dev';
const HOST = 'https://milgam.ylm.co.il';
const API = 'https://api.ylm.co.il';
const HARNESS = '/workspace/.simplyvibe/input/controller-host-harness';

const fixture = {
  events: { Items: [{ ScopeKey: 'overall', TotalCount: 1, OpenCount: 0, AsOf: '2026-12-01T08:00:00' }, { ScopeKey: 'headquarters', TotalCount: 1, OpenCount: 0, AsOf: '2026-12-01T08:00:00' }, { ScopeKey: 'branches', TotalCount: 0, OpenCount: 0, AsOf: '2026-12-01T08:00:00' }], TotalCount: 3 },
  equipment: { Items: [{ EquipmentId: 'EQ-1', EquipmentTypeId: 7, EquipmentTypeName: 'Generator', IsActive: true, NextTreatmentDate: '2026-12-12' }], TotalCount: 1 },
  permits: { EvaluationDate: '2026-12-01', Totals: { Required: 1 }, Charts: { CoverageGauge: { Data: [{ Key: 'Requirements', Values: [{ Key: 'InEffect', Value: 1 }, { Key: 'Uncovered', Value: 0 }] }] }, IssuesGauge: { Data: [{ Key: 'Requirements', Values: [{ Key: 'ApproachingExpiration', Value: 0 }, { Key: 'Expired', Value: 0 }, { Key: 'VeryLate' }, { Key: 'Missing', Value: 0 }] }] } } },
  analytics: { Items: [{ ScopeKey: 'headquarters', ScopeLabel: 'מטה', ScopeOrder: 1, EventCount: 1, ClosedCount: 0, EligibleDurationCount: 0, InvalidDurationCount: 0, AverageCloseDays: null }, { ScopeKey: 'branches', ScopeLabel: 'סניפים', ScopeOrder: 2, EventCount: 0, ClosedCount: 0, EligibleDurationCount: 0, InvalidDurationCount: 0, AverageCloseDays: null }], TotalCount: 2 }
};

async function body(path) {
  if (path.includes('CurrentEvents')) return fixture.events;
  if (path.includes('CurrentEquipment')) return fixture.equipment;
  if (path.includes('permitsDashboard')) return fixture.permits;
  if (path.includes('ByMonth')) return { Items: [{ Year: 2026, Month: 12, Label: '12/26', EventCount: 1 }], TotalCount: 1 };
  if (path.includes('ByDivision')) return { Items: [{ DivisionName: 'Milgam', EventCount: 1 }], TotalCount: 1 };
  if (path.includes('Summary')) return fixture.analytics;
  if (path.includes('ClosureByCategory')) return { Items: [], TotalCount: 0 };
  if (path.includes('ByCategory')) return { Items: [{ ScopeKey: 'headquarters', ScopeLabel: 'מטה', ScopeOrder: 1, CategoryName: 'כללי', EventCount: 1 }], TotalCount: 1 };
  return {};
}

test('exact preview: synthetic in-flight 401 does not leave a distinct terminal revoked state', async () => {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'he-IL' });
  const page = await context.newPage();
  let currentEvents401 = true;
  const requests = [];
  const responses = [];
  const consoleErrors = [];
  page.on('request', request => { if (new URL(request.url()).origin === API) requests.push({ method: request.method(), url: request.url() }); });
  page.on('response', response => { if (new URL(response.url()).origin === API) responses.push({ url: response.url(), status: response.status() }); });
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin === HOST && url.pathname === '/controller-host-fixture/index.html') {
      const html = `<!doctype html><meta charset="utf-8"><iframe id="guest" title="Milgam dashboard"></iframe><script>window.SimplyLog={};</script><script>${await fs.readFile(`${HARNESS}/vendor/guest-bridge.js`, 'utf8')}</script><script>${await fs.readFile(`${HARNESS}/host-fixture.js`, 'utf8')}</script>`;
      return route.fulfill({ status: 200, contentType: 'text/html', body: html });
    }
    if (url.origin === API && url.pathname.startsWith('/api/')) {
      const headers = { 'Access-Control-Allow-Origin': PREVIEW, 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Authorization,Content-Type' };
      if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers, body: '' });
      if (currentEvents401 && url.pathname.includes('CurrentEvents')) return route.fulfill({ status: 401, headers, contentType: 'application/json', body: JSON.stringify({ error: 'synthetic unauthorized' }) });
      return route.fulfill({ status: 200, headers, contentType: 'application/json', body: JSON.stringify(await body(url.pathname)) });
    }
    if (url.origin === HOST) return route.fallback();
    if (url.origin === PREVIEW) return route.continue();
    return route.abort();
  });
  try {
    await page.goto(`${HOST}/controller-host-fixture/index.html?preview=${encodeURIComponent(`${PREVIEW}/?security-review=1`)}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.waitForFunction(expected => window.frames.length > 0 && [...document.querySelectorAll('iframe')].some(frame => frame.contentWindow?.location?.href?.startsWith(expected)), PREVIEW, { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(500);
    const frame = page.frames().find(candidate => candidate.url().startsWith(PREVIEW));
    assert.ok(frame, 'exact preview iframe should load');
    await frame.locator('#snapshot-status').waitFor({ timeout: 10000 });
    await page.waitForTimeout(1200);
    const evidence = await frame.evaluate(() => ({
      stateRegion: document.querySelector('#state-region')?.innerText || '',
      connection: document.querySelector('#connection-status')?.innerText || '',
      snapshotStatus: document.querySelector('#snapshot-status')?.innerText || '',
      footer: document.querySelector('footer[data-simplyvibe-release]')?.innerText || '',
      apiCalls: performance.getEntriesByType('resource').filter(entry => entry.name.startsWith('https://api.ylm.co.il/')).length
    }));
    await fs.writeFile('/workspace/src/apps/milgam-dashboard/.agents/security-reviewer/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/preview-review-1/evidence/401-revocation.json', JSON.stringify({ preview: PREVIEW, head: '03c47862e320c73db39d3f714007eea7231ba49f', requests, responses, consoleErrors, evidence }, null, 2));
    assert.match(evidence.snapshotStatus, /הרשאה לתמונת המצב פגה/);
    assert.match(evidence.stateRegion, /ממתין|מתחבר|זמין מתוך/);
    assert.doesNotMatch(evidence.stateRegion, /הרשאה פגה|נשלל|בוטל|revok/i);
    currentEvents401 = false;
  } finally {
    await context.close();
    await browser.close();
  }
});

test('exact preview: no-context and ready states retain the truthful three-field footer', async () => {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'he-IL' });
  const direct = await context.newPage();
  const evidence = { preview: PREVIEW, head: '03c47862e320c73db39d3f714007eea7231ba49f', noContext: null, ready: null };
  try {
    await direct.goto(`${PREVIEW}/?security-review=no-context`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await direct.waitForTimeout(3400);
    evidence.noContext = await direct.locator('footer[data-simplyvibe-release]').evaluate(footer => ({ text: footer.innerText, labels: [...footer.querySelectorAll('dt')].map(node => node.textContent.trim()), count: document.querySelectorAll('footer[data-simplyvibe-release]').length }));

    const page = await context.newPage();
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin === HOST && url.pathname === '/controller-host-fixture/index.html') {
        const html = `<!doctype html><meta charset="utf-8"><iframe id="guest" title="Milgam dashboard"></iframe><script>window.SimplyLog={};</script><script>${await fs.readFile(`${HARNESS}/vendor/guest-bridge.js`, 'utf8')}</script><script>${await fs.readFile(`${HARNESS}/host-fixture.js`, 'utf8')}</script>`;
        return route.fulfill({ status: 200, contentType: 'text/html', body: html });
      }
      if (url.origin === API && url.pathname.startsWith('/api/')) {
        const headers = { 'Access-Control-Allow-Origin': PREVIEW, 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Authorization,Content-Type' };
        if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers, body: '' });
        return route.fulfill({ status: 200, headers, contentType: 'application/json', body: JSON.stringify(await body(url.pathname)) });
      }
      if (url.origin === HOST || url.origin === PREVIEW) return route.continue();
      return route.abort();
    });
    await page.goto(`${HOST}/controller-host-fixture/index.html?preview=${encodeURIComponent(`${PREVIEW}/?security-review=ready`)}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.waitForTimeout(1600);
    const frame = page.frames().find(candidate => candidate.url().startsWith(PREVIEW));
    assert.ok(frame);
    evidence.ready = await frame.locator('footer[data-simplyvibe-release]').evaluate(footer => ({ text: footer.innerText, labels: [...footer.querySelectorAll('dt')].map(node => node.textContent.trim()), count: document.querySelectorAll('footer[data-simplyvibe-release]').length, state: document.querySelector('#state-region')?.innerText || '' }));
    await fs.writeFile('/workspace/src/apps/milgam-dashboard/.agents/security-reviewer/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/preview-review-1/evidence/footer-states.json', JSON.stringify(evidence, null, 2));
    for (const state of [evidence.noContext, evidence.ready]) {
      assert.equal(state.count, 1);
      assert.deepEqual(state.labels, ['גרסה', 'עדכון אחרון', 'תאריך שחרור']);
      assert.match(state.text, /גרסה/);
      assert.match(state.text, /עדכון אחרון/);
      assert.match(state.text, /תאריך שחרור/);
    }
  } finally {
    await context.close();
    await browser.close();
  }
});
