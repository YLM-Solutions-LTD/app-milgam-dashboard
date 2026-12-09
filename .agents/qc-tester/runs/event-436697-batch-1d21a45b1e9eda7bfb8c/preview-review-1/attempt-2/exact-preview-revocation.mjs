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
const payload = p => p.includes("CurrentEvents") ? { Items: [{ ScopeKey: "overall", TotalCount: 1, OpenCount: 0, AsOf: "2026-12-01T08:00:00" }], TotalCount: 1 } : p.includes("CurrentEquipment") ? { Items: [], TotalCount: 0 } : p.includes("permitsDashboard") ? { EvaluationDate: "2026-12-01", Totals: { Required: 0 }, Charts: { CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect", Value: 0 }, { Key: "Uncovered", Value: 0 }] }] }, IssuesGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "ApproachingExpiration", Value: 0 }, { Key: "Expired", Value: 0 }, { Key: "VeryLate" }, { Key: "Missing", Value: 0 }] }] } } } : p.includes("ByMonth") ? { Items: [{ Year: 2026, Month: 12, Label: "12/26", EventCount: 1 }], TotalCount: 1 } : p.includes("ByDivision") ? { Items: [{ DivisionName: "Milgam", EventCount: 1 }], TotalCount: 1 } : p.includes("Summary") ? { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, EventCount: 1, ClosedCount: 0, EligibleDurationCount: 0, InvalidDurationCount: 0, AverageCloseDays: null }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, EventCount: 0, ClosedCount: 0, EligibleDurationCount: 0, InvalidDurationCount: 0, AverageCloseDays: null }], TotalCount: 2 } : p.includes("ClosureByCategory") ? { Items: [], TotalCount: 0 } : { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", EventCount: 1 }], TotalCount: 1 };
async function hostHtml() {
  const bridge = await fs.readFile("/workspace/.simplyvibe/input/controller-host-harness/vendor/guest-bridge.js", "utf8");
  const host = await fs.readFile("/workspace/.simplyvibe/input/controller-host-harness/host-fixture.js", "utf8");
  return `<!doctype html><meta charset="utf-8"><iframe id="guest" title="Milgam dashboard" style="width:100%;height:95vh;border:0"></iframe><script>window.SimplyLog={};</script><script>${bridge}</script><script>${host}</script>`;
}
test("T-501/T-503/T-504/T-505 exact preview in-flight 401 revokes and re-entry recovers", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "he-IL" });
  const page = await context.newPage(); const errors = [], failed = [], requests = [], responses = []; let first = true;
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); }); page.on("pageerror", e => errors.push(`pageerror: ${e.message}`));
  page.on("request", r => { if (r.url().startsWith(API)) requests.push({ url: r.url(), method: r.method() }); }); page.on("response", r => { if (r.url().startsWith(API)) responses.push({ url: r.url(), status: r.status() }); }); page.on("requestfailed", r => failed.push({ url: r.url(), error: r.failure()?.errorText || "failed" }));
  await page.route("**/*", async route => { const r = route.request(), u = new URL(r.url());
    if (u.origin === HOST && u.pathname === "/controller-host-fixture/index.html") return route.fulfill({ status: 200, contentType: "text/html", body: await hostHtml() });
    if (u.origin === API && u.pathname.startsWith("/api/")) { const cors = { "Access-Control-Allow-Origin": PREVIEW, "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Authorization,Content-Type" }; if (r.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors, body: "" }); if (first && u.pathname.includes("CurrentEvents")) { await new Promise(resolve => setTimeout(resolve, 250)); return route.fulfill({ status: 401, headers: cors, contentType: "application/json", body: JSON.stringify({ error: "synthetic unauthorized" }) }); } return route.fulfill({ status: 200, headers: cors, contentType: "application/json", body: JSON.stringify(payload(u.pathname)) }); }
    if (u.origin === PREVIEW) return route.continue(); return route.abort();
  });
  try {
    await page.goto(`${HOST}/controller-host-fixture/index.html?preview=${encodeURIComponent(`${PREVIEW}/index.html?mode=revocation`)}`, { waitUntil: "domcontentloaded", timeout: 15000 }); await page.waitForTimeout(1800);
    const frame = () => page.frames().find(f => f.url().startsWith(PREVIEW)) || page; const guest = frame();
    await guest.getByText("ההרשאה לתמונת המצב פגה", { exact: false }).waitFor({ state: "visible", timeout: 12000 });
    assert.ok(responses.some(r => r.status === 401 && r.url.includes("CurrentEvents"))); assert.equal(await guest.locator("#snapshot-refresh").isDisabled(), true);
    assert.equal(await guest.locator("footer[data-simplyvibe-release]").count(), 1);
    const unexpectedFailed = failed.filter(r => !r.url.includes("/api/Entity/MilgamDashboardCurrentEvents/Search"));
    assert.deepEqual(unexpectedFailed, []); assert.deepEqual(errors.filter(e => !/401 \(Unauthorized\)|Failed to load resource/.test(e)), []);
    const before = requests.length; first = false; await page.evaluate(() => window.controllerHarness.reenter()); await page.waitForTimeout(1800);
    await frame().getByText("תמונת מצב נוכחית", { exact: false }).waitFor({ state: "visible", timeout: 12000 }); assert.ok(requests.length > before); assert.ok(responses.some(r => r.status === 200 && r.url.includes("CurrentEvents")));
    await fs.writeFile(`${RUN}/exact-preview-revocation.json`, JSON.stringify({ preview: PREVIEW, reviewedHead: "03c47862e320c73db39d3f714007eea7231ba49f", requests, responses, errors, failed, reentryGeneration: await page.evaluate(() => window.controllerHarness.state().generation) }, null, 2));
  } finally { await context.close(); await browser.close(); }
});
