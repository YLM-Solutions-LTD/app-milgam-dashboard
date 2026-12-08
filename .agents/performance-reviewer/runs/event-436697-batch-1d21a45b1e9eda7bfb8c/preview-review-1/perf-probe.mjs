import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
const require = createRequire(import.meta.url);
const { chromium } = require('/usr/local/lib/node_modules/@playwright/test/node_modules/playwright');

const preview = 'https://af3639ff.app-milgam-dashboard.pages.dev';
const head = '03c47862e320c73db39d3f714007eea7231ba49f';
const fixtureRoot = '/workspace/.simplyvibe/input/controller-host-harness';
const indexHtml = await readFile(`${fixtureRoot}/index.html`, 'utf8');
const hostJs = await readFile(`${fixtureRoot}/host-fixture.js`, 'utf8');
const bridgeJs = await readFile(`${fixtureRoot}/vendor/guest-bridge.js`, 'utf8');
const data = {
  events: { Items: [{ ScopeKey:'overall',TotalCount:12,OpenCount:5 },{ ScopeKey:'headquarters',TotalCount:4,OpenCount:2 },{ ScopeKey:'branches',TotalCount:8,OpenCount:3 }], TotalCount:3 },
  equipment: { Items:[{ EquipmentId:101,EquipmentTypeName:'משאבה',IsActive:true }], TotalCount:1 },
  permits: { EvaluationDate:'2026-12-01', Totals:{Required:7}, Charts:{ CoverageGauge:{Data:[{Key:'Requirements',Values:[{Key:'InEffect',Value:4},{Key:'Uncovered',Value:3}]}]}, IssuesGauge:{Data:[{Key:'Requirements',Values:[{Key:'ApproachingExpiration',Value:1},{Key:'Expired',Value:1},{Key:'VeryLate',Value:0},{Key:'Missing',Value:2}]}]} } },
  category: { Items:[{ScopeKey:'headquarters',ScopeLabel:'מטה',CategoryName:'כללי',EventCount:3}], TotalCount:1 },
  closure: { Items:[{ScopeKey:'headquarters',ScopeLabel:'מטה',CategoryName:'כללי',ClosedCount:1,EligibleDurationCount:1,InvalidDurationCount:0,AverageCloseDays:2}], TotalCount:1 },
  periods: { Items:[{Year:2026,Month:11,Label:'11/26',EventCount:12}], TotalCount:1 },
  summary: { Items:[{ScopeKey:'headquarters',ScopeLabel:'מטה',EventCount:3,ClosedCount:1,EligibleDurationCount:1,InvalidDurationCount:0,AverageCloseDays:2}], TotalCount:1 },
  division: { Items:[{DivisionName:'Milgam',EventCount:3}], TotalCount:1 }
};
const endpoint = (url) => {
  const p = new URL(url).pathname;
  for (const [key, marker] of Object.entries({events:'CurrentEvents',equipment:'CurrentEquipment',category:'ByCategory',closure:'ClosureByCategory',periods:'ByMonth',summary:'Summary',division:'ByDivision'})) if (p.includes(marker)) return key;
  if (p.endsWith('/EventStatistics/permitsDashboard')) return 'permits';
  return null;
};
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function run({mode, viewport, dir = 'rtl'}) {
  const browser = run.browser;
  const context = await browser.newContext({ viewport, locale: dir === 'rtl' ? 'he-IL' : 'en-US' });
  const page = await context.newPage();
  const requests = [], responses = [], errors = [], longTasks = [];
  let inFlight = 0, maxInFlight = 0, firstResponse = 0, lastResponse = 0, start = 0;
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => { if (r.url().startsWith('https://api.ylm.co.il/')) { inFlight++; maxInFlight = Math.max(maxInFlight, inFlight); requests.push({ method:r.method(), path:new URL(r.url()).pathname, body:r.postData() ?? null, at:performance.now() }); } });
  page.on('requestfinished', r => { if (r.url().startsWith('https://api.ylm.co.il/')) inFlight--; });
  page.on('requestfailed', r => { if (r.url().startsWith('https://api.ylm.co.il/')) inFlight--; });
  page.on('response', async r => { if (!r.url().startsWith('https://api.ylm.co.il/')) return; const t = Date.now(); if (!firstResponse) firstResponse = t; lastResponse = t; responses.push({ path:new URL(r.url()).pathname, status:r.status(), bytes:(await r.body().catch(()=>Buffer.alloc(0))).length }); });
  await page.route('**/*', r => { const o = new URL(r.request().url()).origin; if (o === preview || o === 'https://milgam.ylm.co.il' || o === 'https://api.ylm.co.il') return r.fallback(); return r.abort(); });
  await page.route('https://api.ylm.co.il/**', async r => { const key = endpoint(r.request().url()); if (!key) return r.abort(); if (mode === 'error' && ['category','closure'].includes(key)) return r.fulfill({ status:500, contentType:'application/json', body:'{"error":"synthetic"}' }); if (mode === 'loading') await wait(900); return r.fulfill({ status:200, contentType:'application/json', body:JSON.stringify(data[key]) }); });
  await page.route('https://milgam.ylm.co.il/controller-host-fixture/index.html**', r => r.fulfill({ status:200, contentType:'text/html', body:indexHtml }));
  await page.route('https://milgam.ylm.co.il/controller-host-fixture/host-fixture.js', r => r.fulfill({ status:200, contentType:'text/javascript', body:hostJs }));
  await page.route('https://milgam.ylm.co.il/controller-host-fixture/vendor/guest-bridge.js', r => r.fulfill({ status:200, contentType:'text/javascript', body:bridgeJs }));
  await page.addInitScript(() => { new PerformanceObserver(list => { window.__longTasks = (window.__longTasks || []).concat(list.getEntries().map(e => ({ duration:e.duration, startTime:e.startTime }))); }).observe({ type:'longtask', buffered:true }); });
  const url = `https://milgam.ylm.co.il/controller-host-fixture/index.html?preview=${encodeURIComponent(preview)}`;
  start = Date.now();
  await page.goto(mode === 'no-context' ? preview : url, { waitUntil:'domcontentloaded', timeout:20000 });
  if (mode === 'loading') await page.waitForTimeout(180); else await page.waitForTimeout(2600);
  const frame = page.frameLocator('#guest');
  const app = mode === 'no-context' ? page : frame;
  const bodyText = await app.locator('body').innerText().catch(() => '');
  const metrics = await app.locator('body').evaluate(b => ({ domNodes:b.querySelectorAll('*').length, scrollWidth:document.documentElement.scrollWidth, clientWidth:document.documentElement.clientWidth, scrollHeight:document.documentElement.scrollHeight, clientHeight:document.documentElement.clientHeight })).catch(() => null);
  const footer = await app.locator('footer[data-simplyvibe-release]').allTextContents().catch(() => []);
  const result = { mode, dir, viewport, preview, head, requestCount:requests.length, requests, responses, maxInFlight, renderAfterFinalResponseMs: lastResponse ? Date.now() - lastResponse : null, metrics, longTasks:await page.evaluate(() => window.__longTasks || []).catch(() => []), footerCount:footer.length, footerText:footer[0] || '', errors, bodyText:bodyText.slice(0,1800), elapsedMs:Date.now()-start };
  await context.close();
  return result;
}

const browser = await chromium.launch({ headless:true, args:['--no-sandbox'] });
run.browser = browser;
const results = [];
try {
  for (const viewport of [{width:320,height:844},{width:390,height:844},{width:1440,height:900}]) results.push(await run({mode:'ready', viewport}));
  results.push(await run({mode:'loading', viewport:{width:390,height:844}}));
  results.push(await run({mode:'error', viewport:{width:390,height:844}}));
  results.push(await run({mode:'no-context', viewport:{width:390,height:844}}));
} finally { await browser.close(); }
console.log(JSON.stringify({ preview, head, results }, null, 2));
