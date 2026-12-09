import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";

const { chromium } = createRequire(import.meta.url)("/usr/local/lib/node_modules/@playwright/test/node_modules/playwright");
const SITE = "/workspace/src/apps/milgam-dashboard/site";
const HARNESS = "/workspace/.simplyvibe/input/controller-host-harness";
const RUN = process.env.UAT_RUN_DIR || "/workspace/src/apps/milgam-dashboard/.agents/uat-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/test-authoring-3";
const EVIDENCE = join(RUN, "evidence", "authorized-uat");
const mime = { ".html": "text/html", ".js": "application/javascript", ".mjs": "application/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
const events = { Items: [{ ScopeKey: "overall", TotalCount: 12, OpenCount: 5, AsOf: "2026-12-01" }, { ScopeKey: "headquarters", TotalCount: 4, OpenCount: 2, AsOf: "2026-12-01" }, { ScopeKey: "branches", TotalCount: 8, OpenCount: 3, AsOf: "2026-12-01" }], TotalCount: 3 };
const equipment = { Items: [{ EquipmentId: 1, EquipmentTypeId: "pump", EquipmentTypeName: "משאבה", IsActive: true }], TotalCount: 1 };
const permits = { EvaluationDate: "2026-12-01", Totals: { Required: 12 }, Charts: { CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect", Value: 7 }, { Key: "Uncovered", Value: 5 }] }] }, IssuesGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "ApproachingExpiration", Value: 0 }, { Key: "Expired", Value: 2 }, { Key: "VeryLate", Value: 0 }, { Key: "Missing", Value: 3 }] }] } } };
const periods = { Items: [{ Year: 2026, Month: 11, Label: "11/26", EventCount: 12 }], TotalCount: 1 };
const division = { Items: [{ DivisionName: "Milgam", EventCount: 12 }], TotalCount: 1 };
const summary = { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, EventCount: 4, ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 2 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, EventCount: 8, ClosedCount: 4, EligibleDurationCount: 4, InvalidDurationCount: 0, AverageCloseDays: 3 }], TotalCount: 2 };
const category = { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", EventCount: 4 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", EventCount: 8 }], TotalCount: 2 };
const closure = { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 2 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", ClosedCount: 4, EligibleDurationCount: 4, InvalidDurationCount: 0, AverageCloseDays: 3 }], TotalCount: 2 };
async function file(path) { const rel = path.replace(/^\//, "") || "index.html"; if (rel.includes("..")) throw Error("path traversal"); return readFile(join(SITE, rel)); }
async function harness(page, mode = "ready") {
  const requests = [], responses = [], errors = [], uncaught = [];
  page.on("request", r => requests.push({ method: r.method(), url: r.url(), body: r.postData() || null }));
  page.on("response", r => responses.push({ method: r.request().method(), url: r.url(), status: r.status() }));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", e => uncaught.push(String(e)));
  await page.route("https://milgam.ylm.co.il/controller-host-fixture/index.html**", async r => r.fulfill({ status: 200, contentType: "text/html", body: await readFile(join(HARNESS, "index.html")) }));
  for (const name of ["guest-bridge.js", "host-fixture.js"]) await page.route(`https://milgam.ylm.co.il/controller-host-fixture/${name === "guest-bridge.js" ? "vendor/" : ""}${name}`, async r => r.fulfill({ status: 200, contentType: "application/javascript", body: await readFile(join(HARNESS, name === "guest-bridge.js" ? "vendor/guest-bridge.js" : name)) }));
  await page.route("https://milgam.ylm.co.il/**", async r => { const u = new URL(r.request().url()); if (u.pathname.startsWith("/controller-host-fixture/")) return r.fallback(); try { return r.fulfill({ status: 200, contentType: mime[extname(u.pathname)] || "application/octet-stream", body: await file(u.pathname) }); } catch { return r.abort(); } });
  for (const rootPath of ["/", "/index.html"]) await page.route(`https://fixture.app-milgam-dashboard.pages.dev${rootPath}`, async r => r.fulfill({ status: 200, contentType: "text/html", body: await file(rootPath) }));
  await page.route("https://fixture.app-milgam-dashboard.pages.dev/**", async r => { const u = new URL(r.request().url()); try { return r.fulfill({ status: 200, contentType: mime[extname(u.pathname)] || "application/octet-stream", body: await file(u.pathname) }); } catch { return r.abort(); } });
  await page.route("https://api.ylm.co.il/**", async r => { const u = new URL(r.request().url()); const cors = { "Access-Control-Allow-Origin": "https://fixture.app-milgam-dashboard.pages.dev", "Access-Control-Allow-Headers": "Authorization,Content-Type" }; if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: cors, body: "" }); if (mode === "401" && u.pathname.endsWith("CurrentEvents/Search")) return r.fulfill({ status: 401, headers: cors, contentType: "application/json", json: { error: "synthetic-expired" } }); if (mode === "500" && u.pathname.endsWith("CurrentEvents/Search")) return r.fulfill({ status: 500, headers: cors, contentType: "application/json", json: { error: "synthetic-recoverable" } }); const body = u.pathname.endsWith("CurrentEvents/Search") ? events : u.pathname.endsWith("CurrentEquipment/Search") ? equipment : u.pathname.endsWith("permitsDashboard") ? permits : u.pathname.endsWith("ByMonth/Search") ? periods : u.pathname.endsWith("ByDivision/Search") ? division : u.pathname.endsWith("Summary/Search") ? summary : u.pathname.endsWith("ClosureByCategory/Search") ? closure : u.pathname.endsWith("ByCategory/Search") ? category : { Items: [], TotalCount: 0 }; return r.fulfill({ status: 200, headers: cors, contentType: "application/json", json: body }); });
  return { requests, responses, errors, uncaught };
}
async function save(name, value) { await mkdir(EVIDENCE, { recursive: true }); await writeFile(join(EVIDENCE, `${name}.json`), JSON.stringify(value, null, 2)); }

test("UAT-C3-002/003/004 real SDK browser revocation, re-entry, error and footer workflow", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const result = { tasks: ["T-501", "T-502", "T-503", "T-504", "T-505"], cases: {} };
  try {
    for (const mode of ["ready", "401", "500"]) {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "he-IL" }); const page = await context.newPage(); const capture = await harness(page, mode);
      await page.goto("https://milgam.ylm.co.il/controller-host-fixture/index.html?preview=https%3A%2F%2Ffixture.app-milgam-dashboard.pages.dev%2Findex.html", { waitUntil: "load", timeout: 15000 }); const app = page.frameLocator("#guest"); await app.locator("#snapshot-heading").waitFor({ timeout: 10000 }); await page.waitForTimeout(500);
      const state = await app.locator("#state-region").innerText(); const snapshotState = await app.locator("#snapshot-status").innerText(); const footer = await app.locator("footer[data-simplyvibe-release]").evaluate(n => ({ count: n.ownerDocument.querySelectorAll("footer[data-simplyvibe-release]").length, labels: [...n.querySelectorAll("dt")].map(x => x.textContent.trim()) }));
      assert.equal(footer.count, 1); assert.deepEqual(footer.labels, ["גרסה", "עדכון אחרון", "תאריך שחרור"]); assert.equal(capture.uncaught.length, 0);
      if (mode === "ready") { assert.match(await app.locator("#connection-status").innerText(), /מחובר/); assert.deepEqual(capture.errors, [], `ready must be console-clean: ${JSON.stringify(capture.errors)}`); const snapshotPosts = capture.requests.filter(r => /CurrentEvents\/Search|CurrentEquipment\/Search/.test(r.url)); assert.equal(snapshotPosts.length, 2); assert.equal(snapshotPosts.every(r => r.method === "POST" && r.body === "{}"), true); await page.evaluate(() => window.controllerHarness.revoke()); await page.evaluate(() => window.controllerHarness.reenter()); await page.waitForTimeout(700); assert.equal((await page.evaluate(() => window.controllerHarness.state())).generation, 2); result.cases.reentry = { state, footer, requests: capture.requests }; }
      if (mode === "401") { assert.match(state, /הרשאה בוטלה|בוטלה/); assert.equal(await app.locator("#snapshot-content").innerText(), ""); assert.ok(capture.responses.some(r => r.status === 401)); assert.ok(capture.errors.some(e => /401|Failed to load resource/.test(e))); result.cases.revoked401 = { state, footer, responses: capture.responses, expectedConsoleErrors: capture.errors }; }
      if (mode === "500") { assert.match(snapshotState, /שגיאה|לא ניתן|נסה|retry/i); assert.ok(capture.responses.some(r => r.status === 500)); assert.ok(capture.errors.some(e => /500|Failed to load resource/.test(e))); result.cases.recoverable500 = { state, snapshotState, footer, responses: capture.responses, expectedConsoleErrors: capture.errors }; }
      await page.screenshot({ path: join(EVIDENCE, `${mode}.png`), fullPage: true }); await context.close();
    }
  } finally { await browser.close(); }
  await save("cycle-3-browser", result);
});
