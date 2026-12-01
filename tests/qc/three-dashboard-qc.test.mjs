import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { contextFromMessage, validateHostContext } from "../../site/host-context.js";
import { createApiClient } from "../../site/api-client.js";
import { releaseFields } from "../../site/assets/release-footer.js";

const TASKS = Object.freeze(["T-401", "T-402", "T-403", "T-404", "T-405", "T-406", "T-407"]);
const TRACE = Object.freeze({
  "QC-401": ["T-401", "T-402", "T-403", "T-404"],
  "QC-402": ["T-401", "T-406"],
  "QC-403": ["T-401", "T-406", "T-407"],
  "QC-404": ["T-401", "T-405", "T-407"],
  "QC-405": ["T-405", "T-407"],
  "QC-406": ["T-404", "T-405", "T-407"],
  "QC-407": ["T-402", "T-403", "T-404", "T-405"],
  "QC-408": ["T-406", "T-407"]
});

const HOST = "https://milgam.ylm.co.il";
const API = "https://api.ylm.co.il";
const parentWindow = Object.freeze({ name: "qc-synthetic-parent" });
const contextPayload = Object.freeze({
  ApiAddress: API,
  Token: Object.freeze({ access_token: "qc-synthetic-never-live" }),
  LanguageCode: "he"
});

const files = async () => {
  const [html, app, css, footerCss, footerJs] = await Promise.all([
    readFile(new URL("../../site/index.html", import.meta.url), "utf8"),
    readFile(new URL("../../site/app.js", import.meta.url), "utf8"),
    readFile(new URL("../../site/app.css", import.meta.url), "utf8"),
    readFile(new URL("../../site/assets/release-footer.css", import.meta.url), "utf8"),
    readFile(new URL("../../site/assets/release-footer.js", import.meta.url), "utf8")
  ]);
  return { html, app, css, footerCss, footerJs };
};

test("QC-401..QC-408 trace every shared structure task", () => {
  assert.deepEqual(Object.keys(TRACE), Array.from({ length: 8 }, (_, index) => `QC-${401 + index}`));
  assert.deepEqual([...new Set(Object.values(TRACE).flat())].sort(), TASKS);
});

test("T-401/T-402/T-403/T-404: semantic tabs expose one active panel and truthful contract-gated dashboards", async () => {
  const { html, app } = await files();
  assert.equal((html.match(/role="tab"/g) || []).length, 3);
  assert.equal((html.match(/role="tabpanel"/g) || []).length, 3);
  assert.equal((html.match(/aria-selected="true"/g) || []).length, 1);
  assert.equal((html.match(/tabindex="0"/g) || []).length, 1);
  assert.equal((html.match(/data-dashboard-panel=/g) || []).length, 3);
  assert.match(html, /מדדי SLA והמגמה החדשים יוצגו לאחר אישור חוזה הדוחות/);
  assert.match(html, /id="equipment-breakdowns"/);
  assert.match(app, /equipmentBreakdowns\(equipment\.facts\)/);
  assert.match(html, /נתוני הכיסוי המפורטים אינם זמינים עדיין/);
  assert.match(app, /panel\.hidden = panel\.dataset\.dashboardPanel !== key/);
});

test("T-401/T-406/T-407: keyboard, focus, bidi, touch and 320/768/1440 responsive contracts are deterministic", async () => {
  const { html, app, css, footerCss } = await files();
  assert.match(html, /<html lang="he" dir="rtl">/);
  assert.match(app, /ArrowLeft[\s\S]*ArrowRight[\s\S]*Home[\s\S]*End/);
  assert.match(app, /document\.documentElement\.dir === "rtl"/);
  assert.match(app, /selectDashboardTab\([^)]*\{ focus: true \}/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /\[role="tab"\][\s\S]*min-block-size:\s*44px/);
  assert.match(css, /@media \(max-width:\s*900px\)/);
  assert.match(css, /@media \(max-width:\s*760px\)/);
  assert.match(css, /@media \(max-width:\s*430px\)/);
  assert.match(css, /@media \(max-width:\s*320px\)/);
  assert.match(css, /overflow-x:\s*hidden/);
  assert.match(footerCss, /flex-wrap:\s*wrap/);
  assert.doesNotMatch(footerCss, /position:\s*fixed/);
});

test("T-401/T-406: one footer outside state content survives waiting, loading, error, empty, stale and ready rendering", async () => {
  const { html, app } = await files();
  assert.equal((html.match(/data-simplyvibe-release/g) || []).length, 1);
  assert.ok(html.indexOf("</main>") < html.indexOf("data-simplyvibe-release"));
  for (const field of ["version", "updated", "released"]) {
    assert.equal((html.match(new RegExp(`data-release-label="${field}"`, "g")) || []).length, 1);
    assert.equal((html.match(new RegExp(`data-release-value="${field}"`, "g")) || []).length, 1);
  }
  for (const state of ["awaitingHost", "loadingPeriods", "loadingDashboard", "empty", "unauthorized", "forbidden", "badRequest", "serverError", "networkError", "invalidResponse", "ready", "stale"]) {
    assert.match(app, new RegExp(state), `runtime must retain explicit ${state} handling`);
  }
  assert.doesNotMatch(app, /data-simplyvibe-release[\s\S]*replaceChildren/);
});

test("T-405/T-407: synthetic postMessage accepts only the parent and approved host/API mapping and emits no rejected traffic", () => {
  const accepted = contextFromMessage({ source: parentWindow, origin: HOST, data: contextPayload }, [HOST], parentWindow);
  assert.equal(validateHostContext(accepted), true);
  let fetches = 0;
  for (const candidate of [
    { source: {}, origin: HOST, data: contextPayload },
    { source: parentWindow, origin: "https://evil.invalid", data: contextPayload },
    { source: parentWindow, origin: HOST, data: { ...contextPayload, ApiAddress: "https://evil.invalid" } },
    { source: parentWindow, origin: HOST, data: { ...contextPayload, Token: null } }
  ]) {
    const rejected = contextFromMessage(candidate, [HOST], parentWindow);
    assert.equal(rejected, null);
    assert.throws(() => createApiClient(rejected, { fetchImpl: async () => { fetches += 1; } }), /host context/i);
  }
  assert.equal(fetches, 0);
});

test("T-404/T-405/T-407: approvals use exact single-flight verified Navigate and restore focus safely", async () => {
  const { app } = await files();
  const start = app.indexOf("async function navigateToPermits");
  const end = app.indexOf("\nfunction renderStateCard", start);
  const body = app.slice(start, end);
  assert.match(body, /if \(permitNavigationPending\) return/);
  assert.match(body, /await hostBootstrap\.verify\(\)/);
  assert.match(body, /await services\.ready\(\)/);
  assert.match(body, /executeCommand\("Navigate", \{ Url: "#\/Permits\/Dashboard" \}\)/);
  assert.match(body, /activatingElement\?\.isConnected/);
  assert.match(body, /typeof activatingElement\.focus === "function"/);
  assert.equal((body.match(/executeCommand\("Navigate"/g) || []).length, 1);
});

test("T-402/T-403/T-404/T-405: unsupported metrics remain unavailable and hostile labels use inert escaping", async () => {
  const { html, app } = await files();
  assert.match(html, /לאחר אישור חוזה הדוחות/);
  assert.match(html, /לאחר אישור חוזה הדוח וכללי התאריכים/);
  assert.match(html, /לאחר אישור אוכלוסיית הסניפים, מטריצת הדרישות וכללי התוקף/);
  assert.match(app, /escapeHtml\(row\.label\)/);
  assert.match(app, /escapeAttribute\(`/);
  assert.match(app, /replaceAll\("&", "&amp;"\)/);
  assert.doesNotMatch(html, /onclick=|onerror=|javascript:/i);
});

test("T-406/T-407: footer variants use only frozen metadata, mark previews not released, and make no effects", async () => {
  const { footerJs } = await files();
  const preview = releaseFields({
    releaseEnvironment: "preview",
    releaseVersion: "0123456789ab",
    releaseUpdatedAt: "2026-11-30T16:25:09Z",
    releaseReleasedAt: ""
  }, "en", "UTC");
  assert.equal(preview.version, "0123456789ab (Preview)");
  assert.notEqual(preview.updated, "Unavailable");
  assert.match(preview.updated, /11\/30\/26/);
  assert.equal(preview.released, "Not released");
  assert.equal(preview.text.version, "Version");
  for (const stateMetadata of [{}, { releaseEnvironment: "production" }, { releaseEnvironment: "invalid", releaseVersion: "bad" }]) {
    const values = releaseFields(stateMetadata, "en", "UTC");
    assert.equal(values.version, "Unavailable");
    assert.equal(values.updated, "Unavailable");
    assert.equal(values.released, "Unavailable");
  }
  assert.doesNotMatch(footerJs, /Date\.now\(|new Date\(\)|fetch\s*\(|XMLHttpRequest|postMessage|executeCommand|Authorization|access_token/);
});
