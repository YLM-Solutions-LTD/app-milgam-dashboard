import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";

const { chromium } = createRequire(import.meta.url)("/usr/local/lib/node_modules/@playwright/test/node_modules/playwright");
const SITE = "/workspace/src/apps/milgam-dashboard/site";
const HARNESS = "/workspace/.simplyvibe/input/controller-host-harness";
const HOST = "https://milgam.ylm.co.il";
const PREVIEW = "https://fixture.app-milgam-dashboard.pages.dev";
const API = "https://api.ylm.co.il";
const ARTIFACTS = process.env.SIMPLYVIBE_QC_ARTIFACT_DIR || join(tmpdir(), "milgam-qc-cycle-3-");
const data = {
  events: { Items: [{ ScopeKey: "overall", TotalCount: 2, OpenCount: 1, AsOf: "2026-12-01" }, { ScopeKey: "headquarters", TotalCount: 2, OpenCount: 1, AsOf: "2026-12-01" }, { ScopeKey: "branches", TotalCount: 0, OpenCount: 0, AsOf: "2026-12-01" }], TotalCount: 3 },
  equipment: { Items: [{ EquipmentId: "QC-1", EquipmentTypeId: 7, EquipmentTypeName: "Generator", IsActive: true }], TotalCount: 1 },
  periods: { Items: [{ Year: 2026, Month: 12, Label: "12/26", EventCount: 2 }], TotalCount: 1 },
  division: { Items: [{ DivisionName: "Milgam", EventCount: 2 }], TotalCount: 1 },
  summary: { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, EventCount: 2, ClosedCount: 1, EligibleDurationCount: 1, InvalidDurationCount: 0, AverageCloseDays: 2 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, EventCount: 0, ClosedCount: 0, EligibleDurationCount: 0, InvalidDurationCount: 0, AverageCloseDays: null }], TotalCount: 2 },
  category: { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", EventCount: 2 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", EventCount: 0 }], TotalCount: 2 },
  closure: { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", ClosedCount: 1, EligibleDurationCount: 1, InvalidDurationCount: 0, AverageCloseDays: 2 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", ClosedCount: 0, EligibleDurationCount: 0, InvalidDurationCount: 0, AverageCloseDays: null }], TotalCount: 2 },
  permits: { EvaluationDate: "2026-12-01", Totals: { Required: 1 }, Charts: { CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect", Value: 1 }, { Key: "Uncovered", Value: 0 }] }] }, IssuesGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "ApproachingExpiration", Value: 0 }, { Key: "Expired", Value: 0 }, { Key: "VeryLate", Value: 0 }, { Key: "Missing", Value: 0 }] }] } } },
  empty: { Items: [], TotalCount: 0 }
};

const textAsset = async path => readFile(join(SITE, path));
const mime = path => path.endsWith(".html") ? "text/html" : path.endsWith(".css") ? "text/css" : "text/javascript";
const hostHtml = async () => `<!doctype html><iframe id="guest" title="Milgam dashboard"></iframe><script>window.SimplyLog={};</script><script>${await readFile(join(HARNESS, "vendor/guest-bridge.js"))}</script><script>${await readFile(join(HARNESS, "host-fixture.js"))}</script>`;
const expectedConsole = message => /401|403|500|Failed to load resource|HTTP error/.test(message);

async function runCase({ mode, direction, width, artifactDir }) {
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const context = await browser.newContext({ viewport: { width, height: 844 }, locale: "he-IL" });
  const page = await context.newPage();
  const requests = [], responses = [], errors = [], pageErrors = [];
  let firstUnauthorized = mode === "revoked";
  page.on("request", request => requests.push({ method: request.method(), url: request.url(), body: request.postData() || null }));
  page.on("response", response => responses.push({ method: response.request().method(), url: response.url(), status: response.status() }));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.route("**/*", async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === HOST && url.pathname === "/controller-host-fixture/index.html") return route.fulfill({ status: 200, contentType: "text/html", body: await hostHtml() });
    if (url.origin === PREVIEW) return route.fulfill({ status: 200, contentType: mime(url.pathname), body: await textAsset(url.pathname.replace(/^\//, "") || "index.html") }).catch(() => route.abort());
    if (url.origin === API && url.pathname.startsWith("/api/")) {
      const cors = { "Access-Control-Allow-Origin": PREVIEW, "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Authorization,Content-Type" };
      if (request.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors, body: "" });
      if (mode === "error") return route.fulfill({ status: 500, headers: cors, contentType: "application/json", body: JSON.stringify({ error: "synthetic recoverable" }) });
      if (mode === "revoked" && firstUnauthorized && url.pathname.includes("CurrentEvents")) {
        await new Promise(resolve => setTimeout(resolve, 100));
        firstUnauthorized = false;
        return route.fulfill({ status: 401, headers: cors, contentType: "application/json", body: JSON.stringify({ error: "synthetic unauthorized" }) });
      }
      const body = url.pathname.includes("CurrentEvents") ? data.events : url.pathname.includes("CurrentEquipment") ? data.equipment : url.pathname.endsWith("permitsDashboard") ? data.permits : url.pathname.includes("ByMonth") ? data.periods : url.pathname.includes("ByDivision") ? data.division : url.pathname.includes("Summary") ? data.summary : url.pathname.includes("Closure") ? data.closure : url.pathname.includes("ByCategory") ? data.category : data.empty;
      return route.fulfill({ status: 200, headers: cors, contentType: "application/json", body: JSON.stringify(body) });
    }
    return route.abort();
  });
  try {
    const url = mode === "no-context" ? `${PREVIEW}/index.html` : `${HOST}/controller-host-fixture/index.html?preview=${encodeURIComponent(`${PREVIEW}/index.html`)}`;
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 10000 });
    await page.waitForTimeout(1200);
    const frame = () => mode === "no-context" ? page : page.frames().find(candidate => candidate.url().startsWith(PREVIEW)) || page;
    const app = frame();
    try {
      await app.locator("footer[data-simplyvibe-release]").waitFor({ state: "visible", timeout: 5000 });
    } catch (error) {
      throw new Error(`${error.message}; frames=${JSON.stringify(page.frames().map(candidate => candidate.url()))}; console=${JSON.stringify(errors)}; pageErrors=${JSON.stringify(pageErrors)}`);
    }
    await app.evaluate(value => { document.documentElement.dir = value; }, direction);
    if (mode === "no-context") await page.waitForTimeout(700);
    if (mode === "error") await app.locator("[data-snapshot-retry]").waitFor({ state: "visible", timeout: 5000 });
    if (mode === "revoked") {
      await app.getByText(/ההרשאה לתמונת המצב (בוטלה|פגה)/, { exact: false }).waitFor({ state: "visible", timeout: 5000 });
      assert.equal(await app.locator("#snapshot-refresh").isDisabled(), true);
      assert.equal(await app.locator("#snapshot-content").innerText(), "");
      await page.evaluate(() => window.controllerHarness.reenter());
      await app.locator("#snapshot-status").waitFor({ state: "visible", timeout: 5000 });
    }
    assert.equal(await app.locator("footer[data-simplyvibe-release]").count(), 1);
    assert.equal(await app.locator('[data-release-label="version"]').count(), 1);
    assert.equal(await app.locator('[data-release-label="updated"]').count(), 1);
    assert.equal(await app.locator('[data-release-label="released"]').count(), 1);
    assert.equal(await app.locator('[role="tab"]').count(), 3);
    const buttons = await app.locator("button:visible").evaluateAll(nodes => nodes.map(node => ({ width: node.getBoundingClientRect().width, height: node.getBoundingClientRect().height })));
    assert.ok(buttons.every(button => button.width >= 44 && button.height >= 44), JSON.stringify(buttons));
    const box = await app.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
    assert.ok(box.scrollWidth <= box.clientWidth + 1, JSON.stringify(box));
    assert.deepEqual(pageErrors, [], JSON.stringify(pageErrors));
    assert.deepEqual(errors.filter(error => !expectedConsole(error)), [], JSON.stringify(errors));
    if (mode === "ready" || mode === "no-context") assert.equal(errors.length, 0, JSON.stringify(errors));
    await app.locator("body").screenshot({ path: join(artifactDir, `${mode}-${direction}-${width}.png`) });
    return { mode, direction, width, requests, responses, errors, pageErrors, box, buttons };
  } finally {
    await context.close();
    await browser.close();
  }
}

test("T-501..T-505: real SDK app-page states, revocation/re-entry, footer, responsive and console/network checks", async () => {
  await mkdir(ARTIFACTS, { recursive: true });
  const results = [];
  for (const mode of ["ready", "error", "no-context", "revoked"]) {
    for (const direction of ["rtl", "ltr"]) results.push(await runCase({ mode, direction, width: 390, artifactDir: ARTIFACTS }));
  }
  assert.equal(results.length, 8);
  assert.ok(results.filter(result => result.mode === "no-context").every(result => result.requests.every(request => !request.url.includes("/api/"))));
  assert.ok(results.filter(result => result.mode === "ready").every(result => result.requests.some(request => request.url.includes("/api/"))));
  assert.ok(results.filter(result => result.mode === "error").every(result => result.responses.some(response => response.status === 500)));
  assert.ok(results.filter(result => result.mode === "revoked").every(result => result.responses.some(response => response.status === 401)));
});
