import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
const { chromium } = require("/usr/local/lib/node_modules/@playwright/test/node_modules/playwright");

const PREVIEW = "https://af3639ff.app-milgam-dashboard.pages.dev";
const HOST = "https://milgam.ylm.co.il";
const API = "https://api.ylm.co.il";
const RUN = "/workspace/src/apps/milgam-dashboard/.agents/qc-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/preview-review-1/attempt-2";
const SHOTS = `${RUN}/screenshots`;

const bodies = {
  events: { Items: [{ ScopeKey: "overall", TotalCount: 8, OpenCount: 3, AsOf: "2026-12-01T08:00:00" }, { ScopeKey: "headquarters", TotalCount: 3, OpenCount: 1, AsOf: "2026-12-01T08:00:00" }, { ScopeKey: "branches", TotalCount: 5, OpenCount: 2, AsOf: "2026-12-01T08:00:00" }], TotalCount: 3 },
  equipment: { Items: [{ EquipmentId: "QC-EQ-1", EquipmentTypeId: 7, EquipmentTypeName: "Generator", IsActive: true, NextTreatmentDate: "2026-12-12" }, { EquipmentId: "QC-EQ-2", EquipmentTypeId: 3, IsActive: false, NextTreatmentDate: null }], TotalCount: 2 },
  permits: { EvaluationDate: "2026-12-01", Totals: { Required: 7 }, Charts: { CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect", Value: 4 }, { Key: "Uncovered", Value: 3 }] }] }, IssuesGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "ApproachingExpiration", Value: 1 }, { Key: "Expired", Value: 1 }, { Key: "VeryLate" }, { Key: "Missing", Value: 2 }] }] } } },
  periods: { Items: [{ Year: 2026, Month: 11, Label: "11/26", EventCount: 8 }], TotalCount: 1 },
  division: { Items: [{ DivisionName: "Milgam", EventCount: 8 }], TotalCount: 1 },
  summary: { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, EventCount: 3, ClosedCount: 1, EligibleDurationCount: 1, InvalidDurationCount: 0, AverageCloseDays: 2 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, EventCount: 5, ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 3 }], TotalCount: 2 },
  category: { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", EventCount: 3 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", EventCount: 5 }], TotalCount: 2 },
  closure: { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", ClosedCount: 1, EligibleDurationCount: 1, InvalidDurationCount: 0, AverageCloseDays: 2 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 3 }], TotalCount: 2 }
};

async function hostHtml() {
  const bridge = await fs.readFile("/workspace/.simplyvibe/input/controller-host-harness/vendor/guest-bridge.js", "utf8");
  const host = await fs.readFile("/workspace/.simplyvibe/input/controller-host-harness/host-fixture.js", "utf8");
  return `<!doctype html><meta charset="utf-8"><title>controller host fixture</title><iframe id="guest" title="Milgam dashboard" style="width:100%;height:95vh;border:0"></iframe><script>window.SimplyLog={};</script><script>${bridge}</script><script>${host}</script>`;
}

function apiBody(path) {
  if (path.includes("CurrentEvents")) return bodies.events;
  if (path.includes("CurrentEquipment")) return bodies.equipment;
  if (path.includes("ByMonth")) return bodies.periods;
  if (path.includes("ByDivision")) return bodies.division;
  if (path.includes("Summary")) return bodies.summary;
  if (path.includes("ClosureByCategory")) return bodies.closure;
  if (path.includes("ByCategory")) return bodies.category;
  return bodies.permits;
}

async function runCell(mode, direction, width) {
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const context = await browser.newContext({ viewport: { width, height: 844 }, locale: "he-IL" });
  const page = await context.newPage();
  const errors = [], failed = [], requests = [], responses = [], longTasks = [];
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", e => errors.push(`pageerror: ${e.message}`));
  page.on("request", r => requests.push({ method: r.method(), url: r.url(), body: r.postData() || null }));
  page.on("response", r => { if (r.url().startsWith(API)) responses.push({ method: r.request().method(), url: r.url(), status: r.status() }); });
  page.on("requestfailed", r => failed.push({ method: r.method(), url: r.url(), error: r.failure()?.errorText || "failed" }));
  await page.route("**/*", async route => {
    const r = route.request();
    const u = new URL(r.url());
    if (u.origin === HOST && u.pathname === "/controller-host-fixture/index.html") return route.fulfill({ status: 200, contentType: "text/html", body: await hostHtml() });
    if (u.origin === API && u.pathname.startsWith("/api/")) {
      const cors = { "Access-Control-Allow-Origin": PREVIEW, "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Authorization,Content-Type" };
      if (r.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors, body: "" });
      if (mode === "error") return route.fulfill({ status: 500, headers: cors, contentType: "application/json", body: JSON.stringify({ error: "synthetic-http-error" }) });
      return route.fulfill({ status: 200, headers: cors, contentType: "application/json", body: JSON.stringify(apiBody(u.pathname)) });
    }
    if (u.origin === PREVIEW) return route.continue();
    return route.abort();
  });
  try {
    const url = mode === "no-context" ? `${PREVIEW}/index.html?mode=no-context` : `${HOST}/controller-host-fixture/index.html?preview=${encodeURIComponent(`${PREVIEW}/index.html?mode=${mode}`)}`;
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 15000 });
    await page.waitForTimeout(1800);
    const frame = () => mode === "no-context" ? page : page.frames().find(f => f.url().startsWith(PREVIEW)) || page;
    const guest = frame();
    try { await guest.locator("footer[data-simplyvibe-release]").waitFor({ state: "visible", timeout: 12000 }); }
    catch (error) {
      await fs.writeFile(`${RUN}/debug-${mode}-${direction}-${width}.json`, JSON.stringify({ pageUrl: page.url(), frames: page.frames().map(f => f.url()), errors, failed, requests, body: await guest.locator("body").innerText().catch(() => "") }, null, 2));
      throw error;
    }
    await guest.evaluate(dir => { document.documentElement.dir = dir; }, direction);
    await guest.evaluate(() => { new PerformanceObserver(list => { window.__qcLongTasks = (window.__qcLongTasks || 0) + list.getEntries().length; }).observe({ type: "longtask", buffered: true }); }).catch(() => {});
    if (mode === "ready") await guest.getByText("תמונת מצב נוכחית", { exact: false }).waitFor({ state: "visible", timeout: 12000 });
    if (mode === "error") await guest.getByText(/שגיאה|לא ניתן|הרשאה|אישור/, { exact: false }).first().waitFor({ state: "visible", timeout: 12000 });
    const footer = guest.locator("footer[data-simplyvibe-release]");
    assert.equal(await footer.count(), 1);
    for (const label of ["version", "updated", "released"]) assert.equal(await footer.locator(`[data-release-label="${label}"]`).count(), 1);
    const footerText = await footer.innerText();
    assert.match(footerText, /03c47862e320/);
    assert.match(footerText, /טרם פורסם|Not released/);
    const metrics = await guest.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      dom: document.querySelectorAll("*").length,
      longTasks: window.__qcLongTasks || 0,
      bodyText: document.body.innerText
    }));
    assert.ok(metrics.scrollWidth <= metrics.clientWidth + 1, `${mode}/${direction}/${width} overflow ${JSON.stringify(metrics)}`);
    assert.ok(metrics.dom <= 2000, `${mode}/${direction}/${width} DOM budget ${metrics.dom}`);
    assert.equal(await guest.locator('[role="tab"]').count(), 3);
    assert.equal(await guest.locator('[role="tab"][aria-selected="true"]').count(), 1);
    const buttons = await guest.locator("button:visible").evaluateAll(ns => ns.map(n => ({ text: n.textContent?.trim(), aria: n.getAttribute("aria-label"), w: n.getBoundingClientRect().width, h: n.getBoundingClientRect().height, html: n.outerHTML.slice(0, 300) })));
    const targetViolations = buttons.filter(b => b.w < 44 || b.h < 44);
    assert.ok((await guest.locator("h1,h2,h3").count()) >= 2);
    await guest.locator("body").screenshot({ path: `${SHOTS}/${mode}-${direction}-${width}.png`, fullPage: true });
    return { mode, direction, width, footer: footerText, metrics, buttons, targetViolations, requests: requests.filter(r => r.url.startsWith(API)).map(r => ({ method: r.method, url: r.url, body: r.body })), responses, errors, failed };
  } finally { await context.close(); await browser.close(); }
}

test("T-501/T-502/T-503/T-504/T-505 exact preview matrix", async () => {
  await fs.mkdir(SHOTS, { recursive: true });
  const cells = [];
  for (const mode of ["ready", "error", "no-context"]) for (const direction of ["rtl", "ltr"]) for (const width of [320, 390, 1440]) cells.push(await runCell(mode, direction, width));
  for (const cell of cells) {
    const expected401or500 = cell.mode === "error";
    assert.deepEqual(cell.errors.filter(e => !((expected401or500 && /Failed to load resource|500/.test(e)))), [], `${cell.mode}/${cell.direction}/${cell.width} console ${JSON.stringify(cell.errors)}`);
    assert.deepEqual(cell.failed.filter(f => !(expected401or500 && /api\.ylm\.co\.il\/api\//.test(f.url))), [], `${cell.mode}/${cell.direction}/${cell.width} failed ${JSON.stringify(cell.failed)}`);
    if (cell.mode === "no-context") assert.equal(cell.requests.length, 0, "no-context API request");
    if (cell.mode === "ready") assert.ok(cell.responses.length >= 8 && cell.responses.every(r => r.status === 200));
  }
  const targetViolations = cells.filter(c => c.targetViolations.length > 0).map(c => ({ mode: c.mode, direction: c.direction, width: c.width, violations: c.targetViolations }));
  await fs.writeFile(`${RUN}/exact-preview-matrix.json`, JSON.stringify({ preview: PREVIEW, reviewedHead: "03c47862e320c73db39d3f714007eea7231ba49f", previewStamp: "03c47862e320", cells, targetViolations }, null, 2));
  assert.deepEqual(targetViolations, [], `touch target violations ${JSON.stringify(targetViolations)}`);
});
