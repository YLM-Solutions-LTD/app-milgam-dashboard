import { createRequire } from "node:module";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const require = createRequire(import.meta.url);
const { chromium } = require("/usr/local/lib/node_modules/@playwright/test/node_modules/playwright");

const PREVIEW = "https://653a70f2.app-milgam-dashboard.pages.dev";
const HEAD = "6b804cdc7ec357f59b3cefa666f0e66d6882064c";
const HOST = "https://milgam.ylm.co.il";
const API = "https://api.ylm.co.il";
const HARNESS = "/workspace/.simplyvibe/input/controller-host-harness";
const OUT = process.env.PERF_ARTIFACT_DIR;
const TMP = process.env.PERF_TMP_DIR;
await mkdir(OUT, { recursive: true });

const fixture = {
  periods: { Items: [{ Year: 2026, Month: 11, Label: "11/26", EventCount: 8 }], TotalCount: 1 },
  division: { Items: [{ DivisionName: "Milgam", EventCount: 8 }], TotalCount: 1 },
  summary: { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, EventCount: 3, ClosedCount: 1, EligibleDurationCount: 1, InvalidDurationCount: 0, AverageCloseDays: 2 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, EventCount: 5, ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 3 }], TotalCount: 2 },
  category: { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", EventCount: 3 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", EventCount: 5 }], TotalCount: 2 },
  closure: { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", ClosedCount: 1, EligibleDurationCount: 1, InvalidDurationCount: 0, AverageCloseDays: 2 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 3 }], TotalCount: 2 },
  events: { Items: [{ ScopeKey: "overall", TotalCount: 8, OpenCount: 3, AsOf: "2026-12-01T08:00:00" }, { ScopeKey: "headquarters", TotalCount: 3, OpenCount: 1, AsOf: "2026-12-01T08:00:00" }, { ScopeKey: "branches", TotalCount: 5, OpenCount: 2, AsOf: "2026-12-01T08:00:00" }], TotalCount: 3 },
  equipment: { Items: [{ EquipmentId: "EQ-1", EquipmentTypeId: 7, EquipmentTypeName: "Generator", IsActive: true, NextTreatmentDate: "2026-12-12" }, { EquipmentId: "EQ-2", EquipmentTypeId: 3, IsActive: false, NextTreatmentDate: null }], TotalCount: 2 },
  permits: { EvaluationDate: "2026-12-01", Totals: { Required: 7 }, Charts: { CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect", Value: 4 }, { Key: "Uncovered", Value: 3 }] }] }, IssuesGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "ApproachingExpiration", Value: 1 }, { Key: "Expired", Value: 1 }, { Key: "VeryLate" }, { Key: "Missing", Value: 2 }] }] } } }
};

function mime(path) { return path.endsWith(".html") ? "text/html" : path.endsWith(".css") ? "text/css" : path.endsWith(".js") ? "application/javascript" : "application/octet-stream"; }
async function hostHtml() {
  const bridge = await readFile(`${HARNESS}/vendor/guest-bridge.js`, "utf8");
  const host = await readFile(`${HARNESS}/host-fixture.js`, "utf8");
  return `<!doctype html><meta charset="utf-8"><title>controller host fixture</title><iframe id="guest" title="Dashboard preview" style="width:100%;height:95vh;border:0"></iframe><script>window.SimplyLog={};</script><script>${bridge}</script><script>${host}</script>`;
}

async function run(mode, direction, width) {
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const context = await browser.newContext({ viewport: { width, height: 844 }, locale: "he-IL" });
  const page = await context.newPage();
  const requests = [], responses = [], consoleErrors = [], failed = [];
  let inFlight = 0, peak = 0;
  page.on("request", r => { requests.push({ method: r.method(), url: r.url(), body: r.postData() || null }); if (r.url().startsWith(API + "/api/")) { inFlight++; peak = Math.max(peak, inFlight); } });
  page.on("response", async r => { const req = r.request(); if (r.url().startsWith(API + "/api/")) { inFlight = Math.max(0, inFlight - 1); let bodyBytes = null; try { bodyBytes = (await r.body()).length; } catch {} responses.push({ method: req.method(), url: r.url(), status: r.status(), contentType: r.headers()["content-type"] || "", bodyBytes }); } });
  page.on("requestfailed", r => { failed.push(`${r.method()} ${r.url()} ${r.failure()?.errorText || "failed"}`); });
  page.on("console", m => { if (m.type() === "error") consoleErrors.push(m.text()); });
  page.on("pageerror", e => consoleErrors.push(`pageerror: ${e.message}`));
  await page.route("**/*", async route => {
    const req = route.request(), url = new URL(req.url());
    if (url.origin === HOST && url.pathname === "/controller-host-fixture/index.html") return route.fulfill({ status: 200, contentType: "text/html", body: await hostHtml() });
    if (url.origin === API && url.pathname.startsWith("/api/")) {
      const cors = { "Access-Control-Allow-Origin": PREVIEW, "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Authorization,Content-Type" };
      if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors, body: "" });
      if (mode === "error") return route.fulfill({ status: 401, headers: cors, contentType: "application/json", body: JSON.stringify({ error: "synthetic unauthorized" }) });
      if (mode === "empty-analytics" && (url.pathname.includes("ByCategory") || url.pathname.includes("ClosureByCategory"))) return route.fulfill({ status: 200, headers: cors, contentType: "application/json", body: "" });
      const body = url.pathname.includes("CurrentEvents") ? fixture.events : url.pathname.includes("CurrentEquipment") ? fixture.equipment : url.pathname.includes("ByMonth") ? fixture.periods : url.pathname.includes("ByDivision") ? fixture.division : url.pathname.includes("Summary") ? fixture.summary : url.pathname.includes("Closure") ? fixture.closure : url.pathname.includes("ByCategory") ? fixture.category : fixture.permits;
      return route.fulfill({ status: 200, headers: cors, contentType: "application/json", body: JSON.stringify(body) });
    }
    if (url.origin === PREVIEW) return route.continue();
    return route.abort();
  });
  const started = Date.now();
  try {
    if (mode === "no-context") await page.goto(`${PREVIEW}/?perf=no-context`, { waitUntil: "domcontentloaded", timeout: 15000 });
    else await page.goto(`${HOST}/controller-host-fixture/index.html?preview=${encodeURIComponent(`${PREVIEW}/?perf=${mode}`)}`, { waitUntil: "domcontentloaded", timeout: 15000 });
    await page.waitForTimeout(2500);
    const frame = mode === "no-context" ? page : page.frames().find(f => f.url().startsWith(PREVIEW));
    if (!frame) throw new Error(`preview frame missing; frames=${page.frames().map(f => f.url()).join(",")}`);
    await frame.evaluate(d => { document.documentElement.dir = d; }, direction);
    await frame.waitForSelector('footer[data-simplyvibe-release]', { state: "visible", timeout: 3000 });
    let burst = null;
    if (process.env.PERF_BURST === "1" && mode === "ready") {
      const before = requests.length;
      await frame.locator("#snapshot-refresh").click({ clickCount: 10, delay: 0 }).catch(() => {});
      await page.waitForTimeout(1200);
      const permitButtons = frame.locator("[data-permit]");
      const count = await permitButtons.count();
      await Promise.all(Array.from({ length: 20 }, (_, i) => permitButtons.nth(i % Math.max(1, count)).click({ force: true }).catch(() => {})));
      await page.waitForTimeout(1200);
      burst = { requestDelta: requests.length - before, hostState: await page.evaluate(() => window.controllerHarness?.state?.() || null) };
    }
    const metrics = await frame.evaluate(() => {
      const r = document.documentElement.getBoundingClientRect();
      return { domNodes: document.querySelectorAll("*").length, scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, longTasks: performance.getEntriesByType("longtask").length, footer: [...document.querySelectorAll("footer[data-simplyvibe-release] [data-release-value]")].map(n => n.textContent.trim()), bodyText: document.body.innerText.slice(0, 300) };
    });
    const screenshot = `${TMP}/${mode}-${direction}-${width}.png`;
    await frame.locator("body").screenshot({ path: screenshot });
    return { mode, direction, width, elapsedMs: Date.now() - started, requestCount: requests.filter(r => r.url.startsWith(API + "/api/")).length, apiRequests: requests.filter(r => r.url.startsWith(API + "/api/")).map(r => ({ method: r.method, url: r.url, body: r.body })), responses, peakApiConcurrency: peak, failed, consoleErrors, metrics, burst, screenshot };
  } finally { await context.close(); await browser.close(); }
}

const results = [];
const modes = process.env.PERF_MODES ? process.env.PERF_MODES.split(",") : ["ready", "error", "no-context"];
for (const mode of modes) for (const direction of ["rtl", "ltr"]) for (const width of [320, 390, 1440]) results.push(await run(mode, direction, width));
await writeFile(`${OUT}/matrix.json`, JSON.stringify({ preview: PREVIEW, head: HEAD, fixtureSha256: createHash("sha256").update(JSON.stringify(fixture)).digest("hex"), results }, null, 2));
console.log(JSON.stringify({ preview: PREVIEW, head: HEAD, cells: results.length, summaries: results.map(r => ({ mode: r.mode, direction: r.direction, width: r.width, requests: r.requestCount, peak: r.peakApiConcurrency, dom: r.metrics.domNodes, overflow: r.metrics.scrollWidth - r.metrics.clientWidth, longTasks: r.metrics.longTasks, errors: r.consoleErrors.length })) }, null, 2));
