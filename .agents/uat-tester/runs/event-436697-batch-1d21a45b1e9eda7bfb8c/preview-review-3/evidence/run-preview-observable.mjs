import { createRequire } from 'node:module';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';

const require = createRequire(import.meta.url);
const { chromium } = require('/usr/local/lib/node_modules/@playwright/test/node_modules/playwright');

const preview = 'https://eef5be9c.app-milgam-dashboard.pages.dev';
const expectedHead = '309dd7955d3aad6b938ff6ba1bcea4283f4ab6c';
const runDir = new URL('./', import.meta.url).pathname;
const artifactDir = await mkdtemp(join(tmpdir(), 'milgam-uat-preview-review-3-'));
const bridge = await readFile('/workspace/.simplyvibe/input/controller-host-harness/vendor/guest-bridge.js', 'utf8');
const out = { preview, expectedHead, artifactDir, identity: {}, cases: [], unexpected: [] };

const fixtures = {
  events: { Items: [
    { ScopeKey: 'overall', TotalCount: 12, OpenCount: 5, AsOf: '2026-12-01T09:15:00' },
    { ScopeKey: 'headquarters', TotalCount: 4, OpenCount: 2, AsOf: '2026-12-01T09:15:00' },
    { ScopeKey: 'branches', TotalCount: 8, OpenCount: 3, AsOf: '2026-12-01T09:15:00' }
  ], TotalCount: 3 },
  equipment: { Items: [{ EquipmentId: 101, EquipmentTypeId: 'pump', EquipmentTypeName: 'משאבה', IsActive: true, NextTreatmentDate: '2026-12-12' }], TotalCount: 1 },
  permits: { EvaluationDate: '2026-12-01', Totals: { Required: 14 }, Charts: { CoverageGauge: { Data: [{ Key: 'Requirements', Values: [{ Key: 'InEffect', Value: 7 }, { Key: 'Uncovered', Value: 7 }] }] }, IssuesGauge: { Data: [{ Key: 'Requirements', Values: [{ Key: 'ApproachingExpiration', Value: 1 }, { Key: 'Expired', Value: 2 }, { Key: 'VeryLate', Value: 2 }, { Key: 'Missing', Value: 3 }] }] } } },
  category: { Items: [{ ScopeKey: 'headquarters', ScopeLabel: 'מטה', ScopeOrder: 1, CategoryName: 'כללי', EventCount: 4 }, { ScopeKey: 'branches', ScopeLabel: 'סניפים', ScopeOrder: 2, CategoryName: 'כללי', EventCount: 8 }], TotalCount: 2 },
  closure: { Items: [{ ScopeKey: 'headquarters', ScopeLabel: 'מטה', ScopeOrder: 1, CategoryName: 'כללי', ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 2 }, { ScopeKey: 'branches', ScopeLabel: 'סניפים', ScopeOrder: 2, CategoryName: 'כללי', ClosedCount: 4, EligibleDurationCount: 4, InvalidDurationCount: 0, AverageCloseDays: 3 }], TotalCount: 2 },
  periods: { Items: [{ Year: 2026, Month: 11, Label: '11/26', EventCount: 12 }], TotalCount: 1 },
  summary: { Items: [{ ScopeKey: 'headquarters', ScopeLabel: 'מטה', ScopeOrder: 1, EventCount: 4, ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 2 }, { ScopeKey: 'branches', ScopeLabel: 'סניפים', ScopeOrder: 2, EventCount: 8, ClosedCount: 4, EligibleDurationCount: 4, InvalidDurationCount: 0, AverageCloseDays: 3 }], TotalCount: 2 },
  division: { Items: [{ DivisionName: 'Milgam', EventCount: 12 }], TotalCount: 1 }
};

function hostHtml() {
  return `<!doctype html><meta charset="utf-8"><title>synthetic controller host</title><iframe id="guest" title="Milgam dashboard" style="width:100%;height:95vh;border:0"></iframe><script>window.SimplyLog={};</script><script>${bridge}</script><script>
  (() => { const preview=${JSON.stringify(preview)}; const frame=document.getElementById('guest'); let authorized=true, generation=1, gate=Promise.resolve(), release=()=>{}; const effects=[];
    const hostDir=new URLSearchParams(location.search).get('dir')==='ltr'?'ltr':'rtl'; const context=()=>({ApiAddress:'https://api.ylm.co.il',Token:{token_type:'Bearer',access_token:'controller-synthetic-generation-'+generation},LanguageCode:hostDir==='ltr'?'en':'he',LanguageDirection:hostDir,ApplicationName:'milgam-dashboard'});
    const manager={async executeChecked(name,parameter,scope,executionContext){await gate;if(!authorized||!executionContext.isActive())throw Object.assign(Error('Fixture authorization revoked'),{code:'COMMAND_DENIED'});if(name!=='Navigate'||parameter?.Url!=='#/Permits/Dashboard')throw Object.assign(Error('Unexpected navigation'),{code:'INVALID_REQUEST'});effects.push({name,url:parameter.Url,generation});location.hash='/Permits/Dashboard';return null;}};
    const bus={observers:new Set(),onAll(handler){this.observers.add(handler);return ()=>this.observers.delete(handler)}}; window.emitAuthorizationRevoked=()=>{const event={name:'SimplyVibe.AuthorizationRevoked'}; for(const handler of bus.observers) handler(event,{}, {source:'synthetic-controller',eventId:'synthetic-revocation-'+Date.now()})}; const factory=SimplyLog.GuestBridge[SimplyLog.GuestBridge.length-1]; const bridge=factory(window,{when:v=>Promise.resolve(v)},manager,bus); let disconnect=bridge.attach(frame,preview,context); frame.src=preview;
    window.controllerHarness={effects,holdCommand(){gate=new Promise(r=>{release=r})},releaseCommand(){release();gate=Promise.resolve()},revoke(){authorized=false;disconnect()},reenter(){disconnect();authorized=true;generation++;disconnect=bridge.attach(frame,preview,context);frame.src=preview},state(){return {authorized,generation,effects:[...effects]}}};
  })();
</script>`;
}

function endpoint(url) {
  const p = new URL(url).pathname;
  if (p.endsWith('/MilgamDashboardCurrentEvents/Search')) return 'events';
  if (p.endsWith('/MilgamDashboardCurrentEquipment/Search')) return 'equipment';
  if (p.endsWith('/MilgamDashboardByCategory/Search')) return 'category';
  if (p.endsWith('/MilgamDashboardClosureByCategory/Search')) return 'closure';
  if (p.endsWith('/MilgamDashboardByMonth/Search')) return 'periods';
  if (p.endsWith('/MilgamDashboardSummary/Search')) return 'summary';
  if (p.endsWith('/MilgamDashboardByDivision/Search')) return 'division';
  if (p.endsWith('/EventStatistics/permitsDashboard')) return 'permits';
  return null;
}

async function create({ dir = 'rtl', viewport = { width: 390, height: 844 }, mode = 'ready', delay = 0 } = {}) {
  const browser = create.browser;
  const context = await browser.newContext({ viewport, locale: dir === 'rtl' ? 'he-IL' : 'en-US' });
  const page = await context.newPage();
  const requests = [], responses = [], consoleErrors = [], pageErrors = [], hostRequests = [];
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('request', request => { if (request.url().startsWith('https://api.ylm.co.il/')) requests.push({ method: request.method(), url: request.url(), body: request.postData() ?? null }); });
  page.on('response', async response => { if (!response.url().startsWith('https://api.ylm.co.il/')) return; let bodyBytes = null; let json = null; try { const body = await response.body(); bodyBytes = body.length; if (bodyBytes) json = JSON.parse(body.toString()); } catch {} responses.push({ url: response.url(), method: response.request().method(), status: response.status(), contentType: response.headers()['content-type'] || '', bodyBytes, jsonShape: json ? { hasItems: Array.isArray(json.Items), totalCount: json.TotalCount ?? null } : null }); });
  await page.route('https://milgam.ylm.co.il/controller-host-fixture/**', route => route.fulfill({ status: 200, contentType: 'text/html', body: hostHtml() }));
  await page.route('https://api.ylm.co.il/**', async route => {
    const key = endpoint(route.request().url());
    const record = { key, method: route.request().method(), body: route.request().postData() ?? null };
    hostRequests.push(record);
    if (!key) return route.abort();
    if (mode === 'auth' && key === 'events') return route.fulfill({ status: 403, contentType: 'application/json', body: JSON.stringify({ message: 'synthetic permission denied' }) });
    if (mode === 'abort' && key === 'category') return route.abort();
    if (mode === 'error' && (key === 'category' || key === 'closure')) return route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ message: 'synthetic expected error' }) });
    if (delay) await new Promise(resolve => setTimeout(resolve, delay));
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(fixtures[key]) });
  });
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin === preview) return route.fallback();
    if (url.origin === 'https://milgam.ylm.co.il' && url.pathname.startsWith('/controller-host-fixture/')) return route.fallback();
    if (url.origin === 'https://api.ylm.co.il') return route.fallback();
    return route.abort();
  });
  const identityResponse = await page.goto(`https://milgam.ylm.co.il/controller-host-fixture/index.html?dir=${encodeURIComponent(dir)}`, { waitUntil: 'domcontentloaded', timeout: 20000 });
  return { context, page, frame: () => page.frameLocator('#guest'), requests, responses, consoleErrors, pageErrors, hostRequests, identityResponse };
}

async function snapshot(x) {
  const app = x.frame();
  const footer = await app.locator('footer[data-simplyvibe-release]').evaluateAll(nodes => nodes.map(n => ({ text: n.innerText, count: nodes.length })));
  const state = await app.locator('#state-region').innerText().catch(() => '');
  const snapshotStatus = await app.locator('#snapshot-status').innerText().catch(() => '');
  const bodyText = await app.locator('body').innerText().catch(() => '');
  const metrics = await app.locator('body').evaluate(body => ({ dir: document.documentElement.dir, scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, domNodes: body.querySelectorAll('*').length })).catch(() => null);
  const accessibility = await app.locator('body').ariaSnapshot().catch(() => 'unavailable');
  return { footer, state, snapshotStatus, bodyText: bodyText.slice(0, 1200), metrics, accessibility };
}

async function runCase(spec) {
  const x = await create(spec);
  const caseResult = { id: spec.id, taskIds: ['T-501', 'T-502', 'T-503', 'T-504', 'T-505'], dir: spec.dir, viewport: spec.viewport, mode: spec.mode, pass: false };
  try {
    await x.frame().locator('#state-region').waitFor({ state: 'attached', timeout: 12000 });
    await x.page.waitForTimeout(spec.mode === 'ready' ? 2500 : 600);
    caseResult.debug = await x.frame().locator('body').evaluate(body => ({ html: body.innerHTML.slice(0, 5000), visiblePanels: [...body.querySelectorAll('[data-dashboard-panel]')].map(p => ({ id: p.id, hidden: p.hidden })), connection: document.querySelector('#connection-status')?.innerText })).catch(error => ({ error: error.message }));
    if (spec.mode === 'ready') await x.frame().locator('#snapshot-content').waitFor({ state: 'attached', timeout: 12000 });
    if (spec.mode === 'loading') await x.page.waitForTimeout(250);
    if (spec.mode === 'error' || spec.mode === 'auth' || spec.mode === 'abort') await x.page.waitForTimeout(1800);
    const obs = await snapshot(x);
    const navBefore = (await x.page.evaluate(() => window.controllerHarness?.effects || [])).length;
    if (spec.mode === 'ready') { const permit = x.frame().locator('[data-permit]').first(); const permitCount = await permit.count(); if (permitCount) { await permit.click({ timeout: 1500 }).catch(() => {}); await x.page.waitForTimeout(100); } caseResult.permitActionCount = permitCount; }
    const effects = await x.page.evaluate(() => window.controllerHarness?.effects || []);
    const apiRequests = x.requests;
    caseResult.observation = { ...obs, requests: apiRequests, responses: x.responses, hostRequests: x.hostRequests, effects, consoleErrors: x.consoleErrors, pageErrors: x.pageErrors, navBefore };
    const footerOk = obs.footer.length === 1 && /Version|גרסה/.test(obs.footer[0].text) && /Last update|עדכון/.test(obs.footer[0].text) && /Release date|שחרור/.test(obs.footer[0].text);
    const clean = x.consoleErrors.length === 0 && x.pageErrors.length === 0;
    const readyBodies = x.responses.filter(r => ['category','closure'].some(k => r.url.includes(k))).every(r => r.status === 200 && r.bodyBytes > 0 && r.jsonShape?.hasItems && Number.isInteger(r.jsonShape?.totalCount));
    const noUnexpected = x.hostRequests.every(r => ['events','equipment','permits','category','closure','periods','summary','division'].includes(r.key));
    caseResult.pass = footerOk && (spec.mode === 'ready' ? clean && readyBodies && noUnexpected && effects.length === 1 : spec.mode === 'error' ? x.responses.some(r => r.status === 500) && !/מוכן|ready/i.test(obs.state) : spec.mode === 'auth' ? x.responses.some(r => r.status === 403) && effects.length === 0 && obs.footer.length === 1 : spec.mode === 'abort' ? x.hostRequests.some(r => r.key === 'category') && effects.length === 0 && !/מוכן|ready/i.test(obs.state) : true);
  } finally { await x.context.close(); }
  return caseResult;
}

async function runLifecycleCase() {
  const x = await create({ dir: 'rtl', viewport: { width: 390, height: 844 }, mode: 'ready', delay: 2500 });
  const result = { id: 'UAT-PREVIEW-LIFECYCLE-01', taskIds: ['T-501', 'T-503', 'T-504', 'T-505'] };
  try {
    await x.page.waitForTimeout(300);
    const beforeRevoke = x.hostRequests.length;
    await x.page.evaluate(() => window.controllerHarness.revoke());
    await x.page.waitForTimeout(300);
    const afterRevoke = x.hostRequests.length;
    const revoked = await snapshot(x);
    const revokedEffects = await x.page.evaluate(() => window.controllerHarness.state());
    await x.page.evaluate(() => window.controllerHarness.reenter());
    await x.page.waitForTimeout(3500);
    const reentered = await snapshot(x);
    const reenteredState = await x.page.evaluate(() => window.controllerHarness.state());
    result.observation = { beforeRevoke, afterRevoke, revoked, revokedEffects, reentered, reenteredState, consoleErrors: x.consoleErrors, pageErrors: x.pageErrors, requests: x.requests, responses: x.responses };
    result.pass = revokedEffects.effects.length === 0 && reenteredState.generation === 2 && x.pageErrors.length === 0 && x.consoleErrors.length === 0;
  } finally { await x.context.close(); }
  return result;
}

async function runObservableRevocationCase() {
  const x = await create({ dir: 'rtl', viewport: { width: 390, height: 844 }, mode: 'ready', delay: 2500 });
  const result = { id: 'UAT-PREVIEW-OBSERVABLE-REVOCATION-01', taskIds: ['T-501', 'T-503', 'T-504', 'T-505'] };
  try {
    await x.page.waitForTimeout(300);
    const before = await snapshot(x);
    await x.page.evaluate(() => window.emitAuthorizationRevoked());
    await x.page.waitForTimeout(400);
    const after = await snapshot(x);
    const controls = await x.frame().locator('button').evaluateAll(buttons => buttons.map(button => ({ text: button.innerText, disabled: button.disabled, retry: button.dataset.action === 'retry' })));
    const stateText = `${after.state} ${after.snapshotStatus} ${after.bodyText}`;
    result.observation = { before, after, controls, stateText, requests: x.requests, responses: x.responses, hostRequests: x.hostRequests, effects: await x.page.evaluate(() => window.controllerHarness.state()), consoleErrors: x.consoleErrors, pageErrors: x.pageErrors };
    result.pass = /הרשאה בוטלה|authorization revoked|authorization expired|revoked/i.test(stateText) && !/ממתין לחיבור|מתחבר|waiting for verified host/i.test(stateText) && controls.every(control => !control.retry || control.disabled) && after.footer.length === 1 && x.pageErrors.length === 0 && x.consoleErrors.length === 0;
  } finally { await x.context.close(); }
  return result;
}

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
create.browser = browser;
try {
  const probe = await create({ id: 'identity-probe', mode: 'loading' });
  out.identity.previewResponse = { status: probe.identityResponse?.status() ?? null, headers: probe.identityResponse ? await probe.identityResponse.allHeaders() : {} };
  out.identity.previewUrl = preview; out.identity.suppliedHead = expectedHead; out.identity.bindingVerifiedByPreview = false;
  await probe.context.close();
  const viewports = [{ width: 320, height: 844 }, { width: 390, height: 844 }, { width: 1440, height: 900 }];
  let n = 0;
  for (const mode of ['ready', 'error', 'loading']) for (const dir of ['ltr', 'rtl']) for (const viewport of viewports) out.cases.push(await runCase({ id: `UAT-PREVIEW-${String(++n).padStart(2, '0')}`, mode, dir, viewport, delay: mode === 'loading' ? 1500 : 0 }));
  out.cases.push(await runLifecycleCase());
  out.cases.push(await runObservableRevocationCase());
  out.cases.push(await runCase({ id: 'UAT-PREVIEW-AUTH-403-01', mode: 'auth', dir: 'rtl', viewport: { width: 390, height: 844 } }));
  out.cases.push(await runCase({ id: 'UAT-PREVIEW-ABORT-01', mode: 'abort', dir: 'rtl', viewport: { width: 390, height: 844 } }));
  const direct = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'he-IL' });
  const directPage = await direct.newPage();
  const directRequests = []; directPage.on('request', r => { if (r.url().startsWith('https://api.ylm.co.il/')) directRequests.push(r.url()); });
  await directPage.goto(preview, { waitUntil: 'domcontentloaded', timeout: 20000 }); await directPage.waitForTimeout(3200);
  out.cases.push({ id: 'UAT-PREVIEW-NOCONTEXT-01', taskIds: ['T-501','T-504','T-505'], pass: directRequests.length === 0, observation: { text: (await directPage.locator('body').innerText()).slice(0, 1200), apiRequests: directRequests, footerCount: await directPage.locator('footer[data-simplyvibe-release]').count(), screenshot: join(artifactDir, 'no-context.png') } });
  await directPage.screenshot({ path: join(artifactDir, 'no-context.png'), fullPage: true }); await direct.close();
} finally { await browser.close(); }
await mkdir(join(runDir, 'evidence'), { recursive: true });
await writeFile(join(runDir, 'evidence', 'observations.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
