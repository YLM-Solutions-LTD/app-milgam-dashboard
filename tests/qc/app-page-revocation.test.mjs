import assert from "node:assert/strict";
import { createRequire } from "node:module";
import fs from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";

const require = createRequire(import.meta.url);
const { chromium } = require("/usr/local/lib/node_modules/@playwright/test/node_modules/playwright");
const ROOT = new URL("../../site/", import.meta.url);
const HARNESS = new URL("../../../../../.simplyvibe/input/controller-host-harness/", import.meta.url);
const HOST = "https://milgam.ylm.co.il";
const PREVIEW = "https://fixture.app-milgam-dashboard.pages.dev/index.html";
const API = "https://api.ylm.co.il";
const ARTIFACT_DIR = process.env.SIMPLYVIBE_QC_ARTIFACT_DIR || await fs.mkdtemp(join(tmpdir(), "milgam-qc-revocation-"));

const payloads = {
  events: { Items: [{ ScopeKey: "overall", TotalCount: 1, OpenCount: 0, AsOf: "2026-12-01T08:00:00" }, { ScopeKey: "headquarters", TotalCount: 1, OpenCount: 0, AsOf: "2026-12-01T08:00:00" }, { ScopeKey: "branches", TotalCount: 0, OpenCount: 0, AsOf: "2026-12-01T08:00:00" }], TotalCount: 3 },
  equipment: { Items: [{ EquipmentId: "QC-EQ-1", EquipmentTypeId: 7, EquipmentTypeName: "Generator", IsActive: true, NextTreatmentDate: "2026-12-12" }], TotalCount: 1 },
  permits: { EvaluationDate: "2026-12-01", Totals: { Required: 1 }, Charts: { CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect", Value: 1 }, { Key: "Uncovered", Value: 0 }] }] }, IssuesGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "ApproachingExpiration", Value: 0 }, { Key: "Expired", Value: 0 }, { Key: "VeryLate" }, { Key: "Missing", Value: 0 }] }] } } },
  analytics: { Items: [{ ScopeKey: "overall", ScopeLabel: "הכול", ScopeOrder: 1, EventCount: 1, ClosedCount: 0, EligibleDurationCount: 0, InvalidDurationCount: 0, AverageCloseDays: 0, Year: 2026, Month: 12, Label: "12/26", DivisionName: "Milgam", CategoryName: "כללי" }], TotalCount: 1 }
};

async function hostHtml() {
  const bridge = await fs.readFile(new URL("./vendor/guest-bridge.js", HARNESS), "utf8");
  const host = await fs.readFile(new URL("./host-fixture.js", HARNESS), "utf8");
  return `<!doctype html><meta charset="utf-8"><iframe id="guest" title="Milgam dashboard"></iframe><script>window.SimplyLog={};</script><script>${bridge}</script><script>${host}</script>`;
}

function assetType(path) { return path.endsWith(".html") ? "text/html" : path.endsWith(".css") ? "text/css" : "text/javascript"; }

test("T-501/T-503/T-504/T-505: in-flight synthetic 401 revokes UI, blocks retry, and fresh re-entry recovers", async () => {
  await fs.mkdir(ARTIFACT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "he-IL" });
  const page = await context.newPage();
  const requests = [];
  const responses = [];
  const consoleErrors = [];
  let firstUnauthorized = true;
  page.on("request", request => { if (new URL(request.url()).origin === API) requests.push({ path: new URL(request.url()).pathname, generation: firstUnauthorized ? 1 : 2 }); });
  page.on("response", response => { if (new URL(response.url()).origin === API) responses.push({ path: new URL(response.url()).pathname, status: response.status() }); });
  page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
  page.on("pageerror", error => consoleErrors.push(`pageerror: ${error.message}`));
  await page.route("**/*", async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === HOST && url.pathname === "/controller-host-fixture/index.html") return route.fulfill({ status: 200, contentType: "text/html", body: await hostHtml() });
    if (url.origin === new URL(PREVIEW).origin) {
      const relative = url.pathname.replace(/^\//, "") || "index.html";
      try { return route.fulfill({ status: 200, contentType: assetType(relative), body: await fs.readFile(new URL(`./${relative}`, ROOT)) }); }
      catch { return route.abort(); }
    }
    if (url.origin === API && url.pathname.startsWith("/api/")) {
      const cors = { "Access-Control-Allow-Origin": new URL(PREVIEW).origin, "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Authorization,Content-Type" };
      if (request.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors, body: "" });
      if (firstUnauthorized && url.pathname.includes("CurrentEvents")) {
        await new Promise(resolve => setTimeout(resolve, 120));
        return route.fulfill({ status: 401, headers: cors, contentType: "application/json", body: JSON.stringify({ error: "synthetic unauthorized" }) });
      }
      let body = payloads.analytics;
      if (url.pathname.includes("CurrentEvents")) body = payloads.events;
      else if (url.pathname.includes("CurrentEquipment")) body = payloads.equipment;
      else if (url.pathname.endsWith("permitsDashboard")) body = payloads.permits;
      else if (url.pathname.includes("ByMonth")) body = { Items: [{ Year: 2026, Month: 12, Label: "12/26", EventCount: 1 }], TotalCount: 1 };
      else if (url.pathname.includes("ByDivision")) body = { Items: [{ DivisionName: "Milgam", EventCount: 1 }], TotalCount: 1 };
      else if (url.pathname.includes("Summary")) body = { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, EventCount: 1, ClosedCount: 0, EligibleDurationCount: 0, InvalidDurationCount: 0, AverageCloseDays: null }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, EventCount: 0, ClosedCount: 0, EligibleDurationCount: 0, InvalidDurationCount: 0, AverageCloseDays: null }], TotalCount: 2 };
      else if (url.pathname.includes("ClosureByCategory")) body = { Items: [], TotalCount: 0 };
      else if (url.pathname.includes("ByCategory")) body = { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", EventCount: 1 }], TotalCount: 1 };
      return route.fulfill({ status: 200, headers: cors, contentType: "application/json", body: JSON.stringify(body) });
    }
    return route.abort();
  });
  try {
    const encoded = encodeURIComponent(`${PREVIEW}?mode=revocation`);
    await page.goto(`${HOST}/controller-host-fixture/index.html?preview=${encoded}`, { waitUntil: "domcontentloaded", timeout: 10_000 });
    await page.waitForTimeout(1_200);
    const frame = () => page.frames().find(candidate => candidate.url().startsWith(PREVIEW)) || page;
    const guest = frame();
    try {
      await guest.getByText(/ההרשאה לתמונת המצב (בוטלה|פגה)/, { exact: false }).waitFor({ state: "visible", timeout: 5_000 });
    } catch (error) {
      await fs.writeFile(`${ARTIFACT_DIR}/revocation-debug.json`, JSON.stringify({ pageUrl: page.url(), frames: page.frames().map(candidate => candidate.url()), body: await guest.locator("body").innerText().catch(() => ""), requests, responses, consoleErrors }, null, 2));
      throw error;
    }
    assert.ok(responses.some(response => response.status === 401 && response.path.includes("CurrentEvents")));
    assert.equal(await guest.locator("#snapshot-refresh").isDisabled(), true);
    assert.doesNotMatch(await guest.locator("body").innerText(), /synthetic unauthorized|controller-synthetic-generation/);
    assert.ok(await guest.locator("footer[data-simplyvibe-release]").isVisible());
    assert.equal(consoleErrors.filter(error => !/401 \(Unauthorized\)/.test(error)).length, 0, JSON.stringify(consoleErrors));
    firstUnauthorized = false;
    await page.evaluate(() => window.controllerHarness.reenter());
    await frame().waitForFunction(() => document.querySelector("#snapshot-status")?.textContent.includes("עודכן"), null, { timeout: 5_000 });
    await page.screenshot({ path: `${ARTIFACT_DIR}/revocation-reentry-390-ltr.png`, fullPage: true });
    assert.ok(responses.some(response => response.status === 200 && response.path.includes("CurrentEvents")));
    const state = await page.evaluate(() => window.controllerHarness.state());
    assert.equal(state.generation, 2);
    await fs.writeFile(`${ARTIFACT_DIR}/revocation.json`, JSON.stringify({ requests, responses, consoleErrors, state }, null, 2));
  } finally {
    await context.close();
    await browser.close();
  }
});
