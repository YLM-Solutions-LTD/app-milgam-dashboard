import assert from "node:assert/strict";
import { createRequire } from "node:module";
import fs from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";

const require = createRequire(import.meta.url);
const { chromium } = require("/usr/local/lib/node_modules/@playwright/test/node_modules/playwright");
const SITE = new URL("../../site/", import.meta.url);
const HARNESS = new URL("../../../../../.simplyvibe/input/controller-host-harness/", import.meta.url);
const HOST = "https://milgam.ylm.co.il";
const PREVIEW = "https://fixture.app-milgam-dashboard.pages.dev/index.html";
const API = "https://api.ylm.co.il";
const ARTIFACT_DIR = process.env.SIMPLYVIBE_QC_ARTIFACT_DIR || await fs.mkdtemp(join(tmpdir(), "milgam-qc-analytics-"));

const positive = {
  category: { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", EventCount: 3 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", EventCount: 5 }], TotalCount: 2 },
  closure: { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, CategoryName: "כללי", ClosedCount: 1, EligibleDurationCount: 1, InvalidDurationCount: 0, AverageCloseDays: 2 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, CategoryName: "כללי", ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 3 }], TotalCount: 2 }
};
const baseline = {
  CurrentEvents: { Items: [{ ScopeKey: "overall", TotalCount: 8, OpenCount: 3, AsOf: "2026-12-01T08:00:00" }, { ScopeKey: "headquarters", TotalCount: 3, OpenCount: 1, AsOf: "2026-12-01T08:00:00" }, { ScopeKey: "branches", TotalCount: 5, OpenCount: 2, AsOf: "2026-12-01T08:00:00" }], TotalCount: 3 },
  CurrentEquipment: { Items: [{ EquipmentId: "EQ-1", EquipmentTypeId: 7, EquipmentTypeName: "Generator", IsActive: true, NextTreatmentDate: "2026-12-12" }], TotalCount: 1 },
  ByMonth: { Items: [{ Year: 2026, Month: 11, Label: "11/26", EventCount: 8 }], TotalCount: 1 },
  ByDivision: { Items: [{ DivisionName: "Milgam", EventCount: 8 }], TotalCount: 1 },
  Summary: { Items: [{ ScopeKey: "headquarters", ScopeLabel: "מטה", ScopeOrder: 1, EventCount: 3, ClosedCount: 1, EligibleDurationCount: 1, InvalidDurationCount: 0, AverageCloseDays: 2 }, { ScopeKey: "branches", ScopeLabel: "סניפים", ScopeOrder: 2, EventCount: 5, ClosedCount: 2, EligibleDurationCount: 2, InvalidDurationCount: 0, AverageCloseDays: 3 }], TotalCount: 2 },
  permitsDashboard: { EvaluationDate: "2026-12-01", Totals: { Required: 1 }, Charts: { CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect", Value: 1 }, { Key: "Uncovered", Value: 0 }] }] }, IssuesGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "ApproachingExpiration", Value: 0 }, { Key: "Expired", Value: 0 }, { Key: "VeryLate" }, { Key: "Missing", Value: 0 }] }] } } }
};
const modes = ["empty", "malformed", "schema-invalid", "http-error", "abort"];
const targets = ["category", "closure"];

async function appAsset(relative) {
  return fs.readFile(new URL(`./${relative}`, SITE));
}

async function hostHtml() {
  const bridge = await fs.readFile(new URL("./vendor/guest-bridge.js", HARNESS), "utf8");
  const host = await fs.readFile(new URL("./host-fixture.js", HARNESS), "utf8");
  return `<!doctype html><meta charset="utf-8"><title>controller host fixture</title><iframe id="guest" title="Milgam dashboard"></iframe><script>window.SimplyLog = {};</script><script>${bridge}</script><script>${host}</script>`;
}

function responseFor(target, mode) {
  if (mode === "empty") return { status: 200, contentType: "application/json", body: "" };
  if (mode === "malformed") return { status: 200, contentType: "application/json", body: "{not-json" };
  if (mode === "schema-invalid") return { status: 200, contentType: "application/json", body: JSON.stringify({ Items: [{}], TotalCount: 1 }) };
  if (mode === "http-error") return { status: 500, contentType: "application/json", body: JSON.stringify({ error: "synthetic failure" }) };
  return null;
}

test("T-504/T-505: category and closure app-page bodies reject every invalid fixture", async (t) => {
  await fs.mkdir(ARTIFACT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const results = [];
  try {
    for (const target of targets) {
      for (const mode of ["positive", ...modes]) {
        const context = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "he-IL" });
        const page = await context.newPage();
        const responses = [];
        const requestFailures = [];
        const consoleErrors = [];
        const pageErrors = [];
        page.on("response", response => {
          const url = new URL(response.url());
          if (url.origin === API && url.pathname.includes(target === "category" ? "ByCategory" : "ClosureByCategory")) {
            responses.push({ status: response.status(), contentType: response.headers()["content-type"] || "", bytes: null });
            response.body().then(body => { const entry = responses.at(-1); if (entry) entry.bytes = body.byteLength; }).catch(() => {});
          }
        });
        page.on("requestfailed", request => requestFailures.push(`${request.method()} ${request.url()} ${request.failure()?.errorText || "failed"}`));
        page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
        page.on("pageerror", error => pageErrors.push(error.message));
        await page.route("**/*", async route => {
          const request = route.request();
          const url = new URL(request.url());
          if (url.origin === HOST && url.pathname === "/controller-host-fixture/index.html") return route.fulfill({ status: 200, contentType: "text/html", body: await hostHtml() });
          if (url.origin === PREVIEW.slice(0, -"/index.html".length)) {
            const relative = url.pathname.replace(/^\//, "") || "index.html";
            try {
              const contentType = relative.endsWith(".html") ? "text/html" : relative.endsWith(".css") ? "text/css" : "text/javascript";
              return route.fulfill({ status: 200, contentType, body: await appAsset(relative) });
            } catch { return route.abort(); }
          }
          if (url.origin === API && url.pathname.startsWith("/api/")) {
            const cors = { "Access-Control-Allow-Origin": PREVIEW.slice(0, -"/index.html".length), "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Authorization,Content-Type" };
            if (request.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors, body: "" });
            const isTarget = url.pathname.includes(target === "category" ? "MilgamDashboardByCategory" : "MilgamDashboardClosureByCategory");
            if (isTarget && mode !== "positive") {
              if (mode === "abort") return route.abort();
              return route.fulfill({ ...responseFor(target, mode), headers: cors });
            }
            let body = isTarget ? positive[target] : { Items: [], TotalCount: 0 };
            if (!isTarget) {
              if (url.pathname.includes("CurrentEvents")) body = baseline.CurrentEvents;
              else if (url.pathname.includes("CurrentEquipment")) body = baseline.CurrentEquipment;
              else if (url.pathname.includes("ByMonth")) body = baseline.ByMonth;
              else if (url.pathname.includes("ByDivision")) body = baseline.ByDivision;
              else if (url.pathname.includes("Summary")) body = baseline.Summary;
              else if (url.pathname.includes("ClosureByCategory")) body = positive.closure;
              else if (url.pathname.includes("ByCategory")) body = positive.category;
              else if (url.pathname.includes("permitsDashboard")) body = baseline.permitsDashboard;
            }
            return route.fulfill({ status: 200, headers: cors, contentType: "application/json", body: JSON.stringify(body) });
          }
          return route.abort();
        });
        try {
          const preview = encodeURIComponent(`${PREVIEW}?mode=ready`);
          await page.goto(`${HOST}/controller-host-fixture/index.html?preview=${preview}`, { waitUntil: "domcontentloaded", timeout: 10000 });
          await page.waitForTimeout(400);
          const frame = page.frames().find(candidate => candidate.url().startsWith(PREVIEW));
          assert.ok(frame, "real app page must be hosted by the controller fixture");
          await frame.locator("footer[data-simplyvibe-release]").waitFor({ state: "visible", timeout: 5000 });
          await page.waitForTimeout(900);
          const bodyText = await frame.locator("body").innerText();
          if (mode === "positive") {
            assert.match(bodyText, /תמהיל|קטגור/, `${target}/${mode} console=${JSON.stringify(consoleErrors)} responses=${JSON.stringify(responses)}`);
            assert.ok(responses.some(response => response.status === 200 && response.contentType.includes("application/json") && response.bytes > 0), `${target} positive response must be non-empty JSON`);
            assert.deepEqual(pageErrors, []);
          } else {
            assert.match(bodyText, /שגיאה|לא ניתן|בעיית תקשורת|שגיאת שרת|לא תקינה|אינם שלמים/);
            if (mode !== "abort") assert.ok(responses.length >= 1, `${target}/${mode} must make the expected request`);
            if (mode === "http-error") assert.ok(responses.some(response => response.status === 500), `${target}/${mode} must observe HTTP 500`);
            if (mode === "abort") assert.ok(requestFailures.some(failure => failure.includes(`${target === "category" ? "ByCategory" : "ClosureByCategory"}`)), `${target}/${mode} must record exact aborted endpoint`);
            assert.equal(pageErrors.length, 0, `${target}/${mode} must not throw an uncaught exception: ${pageErrors}`);
            assert.equal(bodyText.includes("synthetic failure"), false, "response error body must not leak");
          }
          results.push({ target, mode, responseCount: responses.length, responses, requestFailures, consoleErrors, pageErrors });
        } finally {
          await context.close();
        }
      }
    }
  } finally {
    await browser.close();
  }
  assert.equal(results.length, 12);
  await fs.writeFile(`${ARTIFACT_DIR}/analytics-negative.json`, JSON.stringify(results, null, 2));
});
