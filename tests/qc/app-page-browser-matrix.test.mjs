import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { createRequire } from "node:module";
import { createHash } from "node:crypto";

const require = createRequire(import.meta.url);
const { chromium } = require("/usr/local/lib/node_modules/@playwright/test/node_modules/playwright");

const ROOT = new URL("../../site/", import.meta.url);
const HARNESS = new URL("../../../../../.simplyvibe/input/controller-host-harness/", import.meta.url);
const RUN = process.env.SIMPLYVIBE_QC_ARTIFACT_DIR || await fs.mkdtemp(join(tmpdir(), "milgam-qc-"));
const HOST = "https://milgam.ylm.co.il";
const PREVIEW = "https://fixture.app-milgam-dashboard.pages.dev/index.html";
const API = "https://api.ylm.co.il";

const fixture = {
  periods: { Items: [{ Year: 2026, Month: 11, Label: "11/26", EventCount: 8 }], TotalCount: 1 },
  division: { Items: [{ DivisionName: "Milgam", EventCount: 8 }], TotalCount: 1 },
  summary: { Items: [
    { ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, EventCount: 3, ClosedCount: 1, EligibleDurationCount: 1, InvalidDurationCount: 0, AverageCloseDays: 2 },
    { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, EventCount: 5, ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 3 }
  ], TotalCount: 2 },
  category: { Items: [
    { ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", EventCount: 3 },
    { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", EventCount: 5 }
  ], TotalCount: 2 },
  closure: { Items: [
    { ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", ClosedCount: 1, EligibleDurationCount: 1, InvalidDurationCount: 0, AverageCloseDays: 2 },
    { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 3 }
  ], TotalCount: 2 },
  events: { Items: [
    { ScopeKey: "overall", TotalCount: 8, OpenCount: 3, AsOf: "2026-12-01T08:00:00" },
    { ScopeKey: "headquarters", TotalCount: 3, OpenCount: 1, AsOf: "2026-12-01T08:00:00" },
    { ScopeKey: "branches", TotalCount: 5, OpenCount: 2, AsOf: "2026-12-01T08:00:00" }
  ], TotalCount: 3 },
  equipment: { Items: [
    { EquipmentId: "EQ-1", EquipmentTypeId: 7, EquipmentTypeName: "Generator", IsActive: true, NextTreatmentDate: "2026-12-12" },
    { EquipmentId: "EQ-2", EquipmentTypeId: 3, IsActive: false, NextTreatmentDate: null }
  ], TotalCount: 2 },
  permits: { EvaluationDate: "2026-12-01", Totals: { Required: 7 }, Charts: {
    CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect", Value: 4 }, { Key: "Uncovered", Value: 3 }] }] },
    IssuesGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "ApproachingExpiration", Value: 1 }, { Key: "Expired", Value: 1 }, { Key: "VeryLate" }, { Key: "Missing", Value: 2 }] }] }
  } }
};

async function read(url) { return fs.readFile(new URL(url, ROOT)); }
async function text(url) { return (await read(url)).toString(); }
function contentType(path) {
  if (path.endsWith(".html")) return "text/html";
  if (path.endsWith(".css")) return "text/css";
  if (path.endsWith(".js")) return "text/javascript";
  return "application/octet-stream";
}
function safeName(value) { return value.replace(/[^a-z0-9_-]+/gi, "_"); }

async function hostHtml() {
  const bridge = await fs.readFile(new URL("./vendor/guest-bridge.js", HARNESS), "utf8");
  const host = await fs.readFile(new URL("./host-fixture.js", HARNESS), "utf8");
  return `<!doctype html><meta charset="utf-8"><title>controller host fixture</title><iframe id="guest" title="Milgam dashboard"></iframe><script>window.SimplyLog = {};</script><script>${bridge}</script><script>${host}</script>`;
}

async function runCell({ mode, direction, width, artifactDir }) {
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const context = await browser.newContext({ viewport: { width, height: 844 }, locale: "he-IL" });
  const page = await context.newPage();
  const consoleErrors = [];
  const failedRequests = [];
  const requests = [];
  const longTasks = [];
  page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
  page.on("pageerror", error => consoleErrors.push(`pageerror: ${error.message}`));
  page.on("request", request => requests.push({ url: request.url(), method: request.method() }));
  page.on("requestfailed", request => failedRequests.push(`${request.method()} ${request.url()} ${request.failure()?.errorText || "failed"}`));

  await page.route("**/*", async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === HOST && url.pathname === "/controller-host-fixture/index.html") {
      return route.fulfill({ status: 200, contentType: "text/html", body: await hostHtml() });
    }
    if (url.origin === "https://fixture.app-milgam-dashboard.pages.dev") {
      const relative = url.pathname.replace(/^\//, "") || "index.html";
      try {
        return route.fulfill({ status: 200, contentType: contentType(relative), body: await read(`./${relative}`) });
      } catch { return route.abort(); }
    }
    if (url.origin === API && url.pathname.startsWith("/api/")) {
      const cors = { "Access-Control-Allow-Origin": "https://fixture.app-milgam-dashboard.pages.dev", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Authorization,Content-Type" };
      if (request.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors, body: "" });
      if (mode === "error") return route.fulfill({ status: 500, headers: cors, contentType: "application/json", body: JSON.stringify({ error: "synthetic recoverable failure" }) });
      const body = url.pathname.includes("CurrentEvents") ? fixture.events
        : url.pathname.includes("CurrentEquipment") ? fixture.equipment
        : url.pathname.includes("ByMonth") ? fixture.periods
        : url.pathname.includes("ByDivision") ? fixture.division
        : url.pathname.includes("Summary") ? fixture.summary
        : url.pathname.includes("Closure") ? fixture.closure
        : url.pathname.includes("ByCategory") ? fixture.category
        : fixture.permits;
      return route.fulfill({ status: 200, headers: cors, contentType: "application/json", body: JSON.stringify(body) });
    }
    return route.abort();
  });

  const started = Date.now();
  try {
    if (mode === "no-context") {
      await page.goto(`${PREVIEW}?mode=no-context`, { waitUntil: "domcontentloaded", timeout: 10_000 });
      await page.waitForTimeout(3_400);
    } else {
      const encoded = encodeURIComponent(`${PREVIEW}?mode=${mode}`);
      await page.goto(`${HOST}/controller-host-fixture/index.html?preview=${encoded}`, { waitUntil: "domcontentloaded", timeout: 10_000 });
      await page.waitForTimeout(1_200);
    }
    const directionFrame = mode === "no-context" ? page : page.frames().find(candidate => candidate.url().startsWith(PREVIEW)) || page;
    await directionFrame.evaluate(value => { document.documentElement.dir = value; }, direction);
    await page.evaluate(() => {
      new PerformanceObserver(list => { window.__qcLongTasks = (window.__qcLongTasks || 0) + list.getEntries().length; }).observe({ type: "longtask", buffered: true });
    }).catch(() => {});
    const frame = mode === "no-context" ? page : page.frames().find(candidate => candidate.url().startsWith(PREVIEW)) || page;
    const footer = frame.locator("footer[data-simplyvibe-release]");
    try { await footer.waitFor({ state: "visible", timeout: 2_000 }); }
    catch (error) {
      throw new Error(`${error.message}\nframes=${JSON.stringify(page.frames().map(candidate => candidate.url()))}\nconsole=${JSON.stringify(consoleErrors)}\nfailed=${JSON.stringify(failedRequests)}`);
    }
    assert.equal(await footer.locator('[data-release-label="version"]').count(), 1);
    assert.equal(await footer.locator('[data-release-label="updated"]').count(), 1);
    assert.equal(await footer.locator('[data-release-label="released"]').count(), 1);
    const overflow = await frame.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
    assert.ok(overflow.scrollWidth <= overflow.clientWidth + 1, `${direction} ${width}: horizontal overflow ${JSON.stringify(overflow)}`);
    assert.equal(await frame.locator('[role="tab"]').count(), 3);
    assert.equal(await frame.locator('[role="tab"][aria-selected="true"]').count(), 1);
    const buttons = await frame.locator("button:visible").evaluateAll(nodes => nodes.map(node => ({ text: node.textContent?.trim(), width: node.getBoundingClientRect().width, height: node.getBoundingClientRect().height })));
    assert.ok(buttons.every(button => button.width >= 44 && button.height >= 44), `${direction} ${width}: touch target below 44px ${JSON.stringify(buttons)}`);
    if (mode === "error") {
      const retry = frame.locator("[data-snapshot-retry]");
      assert.equal(await retry.count(), 1, `${direction} ${width}: recoverable snapshot error must expose one retry control`);
      const retryBox = await retry.boundingBox();
      assert.ok(retryBox && retryBox.width >= 44 && retryBox.height >= 44, `${direction} ${width}: retry target below 44px ${JSON.stringify(retryBox)}`);
    }
    const a11y = await frame.locator("body").evaluate(node => ({ headings: node.querySelectorAll("h1,h2,h3").length, namedTabs: [...node.querySelectorAll('[role="tab"]')].every(tab => tab.textContent.trim()) }));
    assert.ok(a11y.headings >= 2 && a11y.namedTabs);
    if (mode === "ready") {
      assert.match(await frame.locator("body").innerText(), /סיווג טיפול בתוקף \/ באיחור: לא זמין/);
      assert.match(await frame.locator("body").innerText(), /תמונת מצב נוכחית/);
    }
    if (mode === "error") assert.match(await frame.locator("body").innerText(), /שגיאה|לא ניתן|אישור|הרשאה/);
    const screenshot = `${artifactDir}/${safeName(`${mode}-${direction}-${width}`)}.png`;
    await frame.locator("body").screenshot({ path: screenshot });
    const perf = await frame.evaluate(() => ({ dom: document.querySelectorAll("*").length, longTasks: window.__qcLongTasks || 0 }));
    longTasks.push(perf.longTasks);
    return { mode, direction, width, screenshot, requests: requests.length, consoleErrors, failedRequests, buttons, retryTarget: mode === "error" ? await frame.locator("[data-snapshot-retry]").boundingBox() : null, perf, elapsedMs: Date.now() - started };
  } finally {
    await context.close();
    await browser.close();
  }
}

test("T-504/T-505: real app page matrix uses GuestBridge, synthetic APIs, footer, accessibility and responsive checks", async () => {
  await fs.mkdir(RUN, { recursive: true });
  const cells = [];
  for (const mode of ["ready", "error", "no-context"]) {
    for (const direction of ["rtl", "ltr"]) {
      for (const width of [320, 390, 1440]) {
        const result = await runCell({ mode, direction, width, artifactDir: RUN });
        cells.push(result);
      }
    }
  }
  assert.equal(cells.length, 18);
  assert.ok(cells.every(cell => cell.requests === 0 || cell.requests >= 1));
  const expectedErrorConsole = error => /500 \(Internal Server Error\)/.test(error)
    || /\[milgam-dashboard\.api\] HTTP error \{dataset: [^,]+, status: 500/.test(error)
    || /\[milgam-dashboard\.machine\] Service failed \{successType: [^,]+, requestId: \d+, errorName: DashboardRequestError, errorKind: http, errorStatus: 500\}/.test(error);
  const unexpectedConsole = cells.filter(cell => cell.consoleErrors.some(error => !expectedErrorConsole(error)));
  assert.deepEqual(unexpectedConsole, [], JSON.stringify(unexpectedConsole));
  const unexpectedNetwork = cells.filter(cell => cell.failedRequests.some(error => !/status 500|500/.test(error) && !(cell.mode === "error" && /net::ERR_ABORTED$/.test(error) && error.includes("https://api.ylm.co.il/api/"))));
  assert.deepEqual(unexpectedNetwork, [], JSON.stringify(unexpectedNetwork));
  await fs.writeFile(`${RUN}/matrix.json`, JSON.stringify({ cells, fixtureSha256: createHash("sha256").update(JSON.stringify(fixture)).digest("hex") }, null, 2));
});
