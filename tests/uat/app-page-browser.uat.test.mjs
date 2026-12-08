import {tmpdir} from 'node:os';
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir, readFile, writeFile, mkdtemp } from "node:fs/promises";
import { extname, join } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("/usr/local/lib/node_modules/@playwright/test/node_modules/playwright");

const SITE = "/workspace/src/apps/milgam-dashboard/site";
const RUN = process.env.UAT_RUN_DIR || await mkdtemp(join(tmpdir(), "milgam-uat-"));
const CASE_TASKS = {
  "UAT-BROWSER-001": ["T-501", "T-502", "T-503", "T-504", "T-505"],
  "UAT-BROWSER-002": ["T-501", "T-503", "T-504", "T-505"],
  "UAT-BROWSER-003": ["T-501", "T-504", "T-505"]
};

const files = new Map();
const mime = { ".html": "text/html", ".js": "application/javascript", ".mjs": "application/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };
async function siteFile(pathname) {
  const relative = pathname.replace(/^\//, "") || "index.html";
  if (relative.includes("..")) throw new Error(`unexpected local path ${relative}`);
  const full = join(SITE, relative);
  if (!files.has(full)) files.set(full, await readFile(full));
  return files.get(full);
}

const events = { Items: [
  { ScopeKey: "overall", TotalCount: 12, OpenCount: 5, AsOf: "2026-12-01T09:15:00" },
  { ScopeKey: "headquarters", TotalCount: 4, OpenCount: 2, AsOf: "2026-12-01T09:15:00" },
  { ScopeKey: "branches", TotalCount: 8, OpenCount: 3, AsOf: "2026-12-01T09:15:00" }
], TotalCount: 3 };
const equipment = { Items: [{ EquipmentId: 101, EquipmentTypeId: "pump", EquipmentTypeName: "משאבה", IsActive: true, NextTreatmentDate: "2026-12-12" }], TotalCount: 1 };
const permits = { EvaluationDate: "2026-12-01", Totals: { Required: 12 }, Charts: { CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect", Value: 7 }, { Key: "Uncovered", Value: 5 }] }] }, IssuesGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "ApproachingExpiration", Value: 1 }, { Key: "Expired", Value: 2 }, { Key: "VeryLate", Value: 2 }, { Key: "Missing", Value: 3 }] }] } } };
const periods = { Items: [{ Year: 2026, Month: 11, Label: "11/26", EventCount: 12 }], TotalCount: 1 };
const summary = { Items: [
  { ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, EventCount: 4, ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 2 },
  { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, EventCount: 8, ClosedCount: 4, EligibleDurationCount: 4, InvalidDurationCount: 0, AverageCloseDays: 3 }
], TotalCount: 2 };
const division = { Items: [{ DivisionName: "Milgam", EventCount: 12 }], TotalCount: 1 };
const category = { Items: [
  { ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", EventCount: 4 },
  { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", EventCount: 8 }
], TotalCount: 2 };
const closure = { Items: [
  { ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 2 },
  { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", ClosedCount: 4, EligibleDurationCount: 4, InvalidDurationCount: 0, AverageCloseDays: 3 }
], TotalCount: 2 };

function hostHtml(bridgeSource) {
  return `<!doctype html><meta charset="utf-8"><title>synthetic SimplyVibe host</title><iframe id="guest" title="Milgam dashboard" style="width:100%;height:95vh;border:0" src="https://milgam.ylm.co.il/index.html"></iframe><script>window.SimplyLog={};</script><script>${bridgeSource}</script><script>
  (() => { const frame=document.getElementById('guest'); let generation=1, authorized=true, effects=[];
    const context=()=>({ApiAddress:'https://api.ylm.co.il',Token:{token_type:'Bearer',access_token:'uat-synthetic-generation-'+generation},LanguageCode:'he',LanguageDirection:'rtl',ApplicationName:'milgam-dashboard'});
    const manager={async executeChecked(name,parameter,scope,executionContext){if(!authorized||!executionContext.isActive()) throw Object.assign(Error('synthetic authorization revoked'),{code:'COMMAND_DENIED'}); if(name!=='Navigate'||parameter?.Url!=='#/Permits/Dashboard') throw Object.assign(Error('unexpected command'),{code:'INVALID_REQUEST'}); effects.push({name,url:parameter.Url,generation}); parent.location.hash='/Permits/Dashboard'; return null;}};
    const bus={onAll(){return ()=>{}}}; const factory=SimplyLog.GuestBridge[SimplyLog.GuestBridge.length-1]; const bridge=factory(window,Promise.resolve,manager,bus); let disconnect=bridge.attach(frame,frame.src,context);
    window.controllerHarness={effects,revoke(){authorized=false;disconnect()},reenter(){disconnect();authorized=true;generation++;disconnect=bridge.attach(frame,frame.src,context);frame.dispatchEvent(new Event('load'))},state(){return {authorized,generation,effects:[...effects]}}};
  })();
</script>`;
}

async function setup(page, { error = false, failure = null } = {}) {
  const bridge = await readFile("/workspace/.simplyvibe/input/controller-host-harness/vendor/guest-bridge.js", "utf8");
  const requests = [];
  const responses = [];
  const consoleErrors = [];
  page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
  page.on("request", request => requests.push({ method: request.method(), url: request.url(), body: request.postData() || null }));
  page.on("response", async response => {
    let bodyBytes = null;
    let jsonShape = null;
    try {
      const body = await response.body();
      bodyBytes = body.length;
      if ((response.headers()["content-type"] || "").startsWith("application/json") && bodyBytes > 0) {
        const parsed = JSON.parse(body.toString("utf8"));
        jsonShape = { object: Boolean(parsed && typeof parsed === "object"), hasItems: Array.isArray(parsed?.Items), totalCount: parsed?.TotalCount ?? null };
      }
    } catch { /* aborted or non-body response */ }
    responses.push({ method: response.request().method(), url: response.url(), status: response.status(), contentType: response.headers()["content-type"] || "", bodyBytes, jsonShape });
  });
  await page.route("https://milgam.ylm.co.il/controller-host", route => route.fulfill({ status: 200, contentType: "text/html", body: hostHtml(bridge) }));
  await page.route("https://milgam.ylm.co.il/index.html", async route => route.fulfill({ status: 200, contentType: "text/html", body: await siteFile("/index.html") }));
  await page.route("https://milgam.ylm.co.il/**", async route => {
    const url = new URL(route.request().url());
    if (url.pathname === "/controller-host" || url.pathname === "/index.html") return route.fallback();
    try { return route.fulfill({ status: 200, contentType: mime[extname(url.pathname)] || "application/octet-stream", body: await siteFile(url.pathname) }); }
    catch { return route.abort(); }
  });
  await page.route("https://api.ylm.co.il/**", async route => {
    const cors = { "Access-Control-Allow-Origin": "https://milgam.ylm.co.il", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Authorization,Content-Type" };
    if (route.request().method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors, body: "" });
    const path = new URL(route.request().url()).pathname;
    const negativeRoute = failure?.route && path.endsWith(failure.route);
    if (negativeRoute && failure.kind === "empty") return route.fulfill({ status: 200, contentType: "application/json", headers: cors, body: "" });
    if (negativeRoute && failure.kind === "malformed") return route.fulfill({ status: 200, contentType: "application/json", headers: cors, body: "{malformed" });
    if (negativeRoute && failure.kind === "schema-invalid") return route.fulfill({ status: 200, contentType: "application/json", headers: cors, json: { Items: [], TotalCount: "not-an-integer" } });
    if (negativeRoute && failure.kind === "http-error") return route.fulfill({ status: failure.status || 500, contentType: "application/json", headers: cors, json: { error: "synthetic-http-error" } });
    if (negativeRoute && failure.kind === "abort") return route.abort();
    if (error) return route.fulfill({ status: 403, contentType: "application/json", headers: cors, json: { error: "synthetic-forbidden" } });
    const body = path.includes("CurrentEvents") ? events : path.includes("CurrentEquipment") ? equipment : path.includes("permitsDashboard") ? permits : path.includes("ByMonth") ? periods : path.includes("ByDivision") ? division : path.includes("Summary") ? summary : path.includes("ClosureByCategory") ? closure : path.includes("ByCategory") ? category : {};
    return route.fulfill({ status: 200, contentType: "application/json", headers: cors, json: body });
  });
  await page.goto("https://milgam.ylm.co.il/controller-host", { waitUntil: "load", timeout: 15000 });
  return { requests, responses, consoleErrors };
}

function assertFooter(page, root = page) {
  return root.locator("footer[data-simplyvibe-release]").evaluate(footer => ({ count: footer.ownerDocument.querySelectorAll("footer[data-simplyvibe-release]").length, text: footer.innerText, labels: [...footer.querySelectorAll("dt")].map(node => node.textContent.trim()) }));
}

async function renderedEvidence(page, root) {
  const accessibility = await root.locator("body").ariaSnapshot().catch(() => "unavailable");
  const metrics = await page.frames()[1]?.evaluate(() => ({
    domNodes: document.getElementsByTagName("*").length,
    domContentLoadedMs: performance.getEntriesByType("navigation")[0]?.domContentLoadedEventEnd ?? null,
    resourceCount: performance.getEntriesByType("resource").length,
    longTasks: performance.getEntriesByType("longtask").map(entry => entry.duration),
    viewport: { width: innerWidth, height: innerHeight }
  })).catch(() => ({ domNodes: null, domContentLoadedMs: null, resourceCount: null, longTasks: [] }));
  return { accessibility, metrics };
}

test("UAT-BROWSER-001..003 exact 18-cell app-page matrix uses real SDK, synthetic APIs, and current-run evidence", async () => {
  await mkdir(join(RUN, "evidence", "browser-matrix"), { recursive: true });
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const viewports = [{ width: 320, height: 844 }, { width: 390, height: 844 }, { width: 1440, height: 900 }];
  const results = { cases: CASE_TASKS, matrix: { ready: [], recoverableError: [], noContext: [] }, requests: [], consoleErrors: [], responses: [] };
  try {
    for (const dir of ["ltr", "rtl"]) for (const viewport of viewports) {
      const context = await browser.newContext({ viewport, locale: dir === "rtl" ? "he-IL" : "en-US" });
      const page = await context.newPage();
      const capture = await setup(page);
      const app = page.frameLocator("#guest");
      await page.frames()[1].evaluate(direction => { document.documentElement.dir = direction; }, dir);
      await app.locator("#snapshot-heading").waitFor({ timeout: 10000 });
      await page.waitForTimeout(250);
      const footer = await assertFooter(page, app);
      const state = await app.locator("#connection-status").innerText();
      const overflow = await page.frames()[1].evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth && document.body.scrollWidth <= document.body.clientWidth);
      const rendered = await renderedEvidence(page, app);
      assert.equal(footer.count, 1);
      assert.deepEqual(footer.labels, ["גרסה", "עדכון אחרון", "תאריך שחרור"], "footer labels stay semantic and localized in both directions");
      assert.equal(overflow, true, `${dir} ${viewport.width} must not overflow`);
      await page.screenshot({ path: join(RUN, "evidence", "browser-matrix", `${dir}-${viewport.width}x${viewport.height}.png`), fullPage: true });
      results.matrix.ready.push({ dir, viewport, state, footer, overflow, rendered, requestCount: capture.requests.length, responses: capture.responses, consoleErrors: capture.consoleErrors });
      results.requests.push(...capture.requests.map(request => ({ ...request, dir, viewport: viewport.width })));
      results.responses.push(...capture.responses.map(response => ({ ...response, dir, viewport: viewport.width })));
      results.consoleErrors.push(...capture.consoleErrors.map(error => ({ error, dir, viewport: viewport.width })));
      await context.close();
    }

    for (const dir of ["ltr", "rtl"]) for (const viewport of viewports) {
      const context = await browser.newContext({ viewport, locale: dir === "rtl" ? "he-IL" : "en-US" });
      const page = await context.newPage();
      const capture = await setup(page, { failure: { route: "/api/Entity/MilgamDashboardSummary/Search", kind: "http-error", status: 500 } });
      const app = page.frameLocator("#guest");
      await app.locator("#snapshot-heading").waitFor({ timeout: 10000 });
      await page.waitForTimeout(3200);
      const footer = await assertFooter(page, app);
      const state = await app.locator("#state-region").innerText();
      const rendered = await renderedEvidence(page, app);
      assert.equal(footer.count, 1);
      assert.match(state, /error|forbidden|permission|הרשאה|שגיאה|אסור/i, `${dir} ${viewport.width} recoverable-error state requests=${JSON.stringify(capture.requests)} responses=${JSON.stringify(capture.responses)} console=${JSON.stringify(capture.consoleErrors)}`);
      assert.ok(capture.responses.some(response => response.status === 500), `${dir} ${viewport.width} must observe expected 500`);
      results.matrix.recoverableError.push({ dir, viewport, state, footer, rendered, responses: capture.responses, expectedConsoleErrors: capture.consoleErrors });
      await context.close();
    }

    for (const dir of ["ltr", "rtl"]) for (const viewport of viewports) {
      const context = await browser.newContext({ viewport, locale: dir === "rtl" ? "he-IL" : "en-US" });
      const page = await context.newPage();
      const requests = [];
      page.on("request", request => requests.push({ method: request.method(), url: request.url() }));
      await page.route("https://milgam.ylm.co.il/index.html", route => route.fulfill({ status: 200, contentType: "text/html", body: files.get(join(SITE, "index.html")) || "" }));
      await page.route("https://milgam.ylm.co.il/**", async route => {
        const pathname = new URL(route.request().url()).pathname;
        if (pathname === "/index.html") return route.fallback();
        try { return route.fulfill({ status: 200, contentType: mime[extname(pathname)] || "application/octet-stream", body: await siteFile(pathname) }); }
        catch { return route.abort(); }
      });
      await page.goto("https://milgam.ylm.co.il/index.html", { waitUntil: "load", timeout: 15000 });
      await page.waitForTimeout(3200);
      await page.evaluate(direction => { document.documentElement.dir = direction; }, dir);
      const footer = await assertFooter(page);
      const state = await page.locator("#state-region").innerText();
      const rendered = await page.locator("body").ariaSnapshot().catch(() => "unavailable");
      assert.equal(footer.count, 1);
      assert.match(state, /host|מארח|חיבור|זמין/i, `${dir} ${viewport.width} no-context state`);
      assert.equal(requests.filter(request => /api\.ylm\.co\.il/.test(request.url)).length, 0, `${dir} ${viewport.width} no-context must issue zero API requests`);
      results.matrix.noContext.push({ dir, viewport, state, footer, accessibility: rendered, metrics: await page.evaluate(() => ({ domNodes: document.getElementsByTagName("*").length, resourceCount: performance.getEntriesByType("resource").length, longTasks: performance.getEntriesByType("longtask").map(entry => entry.duration), viewport: { width: innerWidth, height: innerHeight } })), apiRequests: requests.filter(request => /api\.ylm\.co\.il/.test(request.url)) });
      await context.close();
    }
  } finally { await browser.close(); }
  await writeFile(join(RUN, "evidence", "browser-matrix", "results.json"), JSON.stringify(results, null, 2));
  assert.equal(results.consoleErrors.length, 0, `unexpected browser console errors: ${JSON.stringify(results.consoleErrors.slice(0, 3))}`);
});

test("UAT-BROWSER-004 category and closure routes reject every required synthetic negative response", async () => {
  await mkdir(join(RUN, "evidence", "browser-negative"), { recursive: true });
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const routes = ["/api/Entity/MilgamDashboardByCategory/Search", "/api/Entity/MilgamDashboardClosureByCategory/Search"];
  const kinds = ["empty", "malformed", "schema-invalid", "http-error", "abort"];
  const results = [];
  try {
    for (const route of routes) for (const kind of kinds) {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "he-IL" });
      const page = await context.newPage();
      const capture = await setup(page, { failure: { route, kind, status: 500 } });
      const app = page.frameLocator("#guest");
      await app.locator("#state-region").waitFor({ timeout: 10000 });
      await page.waitForTimeout(500);
      const state = await app.locator("#state-region").innerText();
      const footer = await assertFooter(page, app);
      const rendered = await renderedEvidence(page, app);
      const observed = capture.responses.filter(response => response.url.endsWith(route));
      assert.doesNotMatch(state, /ready|מוכן/i, `${kind} ${route} must not become ready`);
      assert.equal(footer.count, 1);
      if (kind === "http-error") assert.ok(observed.some(response => response.status === 500), `${kind} must observe HTTP 500`);
      if (kind !== "abort") assert.ok(observed.some(response => response.status === 200 || response.status === 500), `${kind} must observe expected response`);
      results.push({ route, kind, state, footer, rendered, observedResponses: observed, expectedConsoleErrors: capture.consoleErrors });
      await context.close();
    }
  } finally { await browser.close(); }
  await writeFile(join(RUN, "evidence", "browser-negative", "results.json"), JSON.stringify(results, null, 2));
  assert.equal(results.length, 10);
});
