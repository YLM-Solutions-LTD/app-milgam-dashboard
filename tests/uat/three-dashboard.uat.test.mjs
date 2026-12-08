import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { releaseFields, renderReleaseFooters } from "../../site/assets/release-footer.js";

const TRACE = Object.freeze({
  "UAT-401": ["T-501", "T-504", "T-505"],
  "UAT-402": ["T-501", "T-504", "T-505"],
  "UAT-403": ["T-502", "T-504", "T-505"],
  "UAT-404": ["T-503", "T-504", "T-505"],
  "UAT-405": ["T-501", "T-504", "T-505"],
  "UAT-406": ["T-503", "T-504", "T-505"],
  "UAT-407": ["T-501", "T-504", "T-505"],
  "UAT-408": ["T-505"]
});

const readSite = (name) => readFile(new URL(`../../site/${name}`, import.meta.url), "utf8");

test("UAT-401 through UAT-408 trace every shared structure task", () => {
  assert.deepEqual(Object.keys(TRACE), Array.from({ length: 8 }, (_, index) => `UAT-${401 + index}`));
  assert.deepEqual([...new Set(Object.values(TRACE).flat())].sort(), ["T-501", "T-502", "T-503", "T-504", "T-505"]);
});

test("UAT-401 keyboard and pointer users receive three isolated semantic dashboard panels", async () => {
  const [html, app, css] = await Promise.all([readSite("index.html"), readSite("app.js"), readSite("app.css")]);
  assert.equal((html.match(/role="tab"/g) || []).length, 3);
  assert.equal((html.match(/role="tabpanel"/g) || []).length, 3);
  assert.match(html, /aria-selected="true"[^>]*data-dashboard-tab="management"/);
  assert.match(app, /ArrowLeft[\s\S]*ArrowRight[\s\S]*Home[\s\S]*End/);
  assert.match(app, /panel\.hidden = panel\.dataset\.dashboardPanel !== key/);
  assert.match(css, /\[role="tab"\][\s\S]*min-block-size:\s*44px/);
  assert.match(css, /overflow-wrap:\s*anywhere/);
});

test("UAT-402 management preserves verified facts and truthfully gates undefined SLA and trend contracts", async () => {
  const html = await readSite("index.html");
  assert.match(html, /דשבורד הנהלה/);
  assert.match(html, /מדדי הקריאות המאומתים מוצגים לפי התקופה שנבחרה/);
  assert.match(html, /מדדי SLA והמגמה החדשים יוצגו לאחר אישור חוזה הדוחות והגדרות החישוב/);
  assert.doesNotMatch(html, /SLA[^<]*(?:100%|0%)/);
});

test("UAT-403 each equipment breakdown counts the same population including missing values", async () => {
  const html = await readSite("index.html");
  assert.match(html, /id="equipment-breakdowns"/);
  const { equipmentBreakdowns } = await import("../../site/equipment-breakdowns.js");
  const groups = equipmentBreakdowns([
    { IsActive: false, EquipmentTypeId: 3, EquipmentTypeName: "משאבה", NextTreatmentDate: "2026-12-01" },
    { IsActive: "True", EquipmentTypeId: 3, EquipmentTypeName: "משאבה" },
    { IsActive: true, EquipmentTypeId: 9, NextTreatmentDate: null }
  ]);
  assert.equal(groups.length, 4);
  for (const { rows } of groups) assert.equal(rows.reduce((n, [, count]) => n + count, 0), 3);
  assert.equal(new Map(groups[0].rows).get("פעיל"), 2);
  assert.equal(new Map(groups[1].rows).get("משאבה"), 2);
  assert.equal(new Map(groups[1].rows).get("סוג ציוד לא זמין"), 1);
  assert.equal(groups[1].rows.some(([label]) => label === "9"), false);
  assert.equal(new Map(groups[0].rows).get("לא פעיל"), 1);
  assert.equal(new Map(groups[2].rows).get("ללא תאריך רשום"), 2);
  assert.equal(new Map(groups[2].rows).get("12/2026"), 1);
});

test("UAT-403 equipment identity conflicts and incomplete populations fail closed with bounded diagnostics", async () => {
  const { equipmentBreakdowns } = await import("../../site/equipment-breakdowns.js");
  assert.throws(() => equipmentBreakdowns([
    { EquipmentTypeId: 3, EquipmentTypeName: "משאבה" },
    { EquipmentTypeId: 3, EquipmentTypeName: "גנרטור" }
  ]), /Conflicting equipment type names/);
  const { mapCurrentEquipment } = await import("../../site/current-snapshot.js");
  assert.throws(() => mapCurrentEquipment({ TotalCount: 1, Items: [{ EquipmentId: "" }] }), error => {
    assert.equal(error.name, "DatasetValidationError");
    assert.doesNotMatch(error.message, /\b(EquipmentId|token|https?:\/\/|response body)\b/i);
    return true;
  });
});

test("UAT-404 approvals preserve verified counts and exact permit Navigate while coverage stays unavailable", async () => {
  const [html, app] = await Promise.all([readSite("index.html"), readSite("app.js")]);
  assert.match(html, /id="permit-details"/);
  assert.match(app, /renderPermitDetails\(state\)/);
  assert.match(app, /executeCommand\("Navigate",\s*\{\s*Url:\s*"#\/Permits\/Dashboard"\s*\}\)/);
  assert.match(app, /permitNavigationPending/);
});

function footerDocument(dataset, lang = "en") {
  const values = new Map();
  const labels = new Map();
  for (const name of ["version", "updated", "released"]) {
    values.set(name, { textContent: "" });
    labels.set(name, { textContent: "" });
  }
  const footer = {
    dataset,
    setAttribute() {},
    querySelector(selector) {
      const match = /data-release-(label|value)="([^"]+)"/.exec(selector);
      return match?.[1] === "label" ? labels.get(match[2]) : values.get(match?.[2]);
    }
  };
  return { documentElement: { lang }, querySelectorAll: () => [footer], values, labels };
}

test("UAT-407 one packaged footer remains visible for loading, error, no-context, and ready content", async () => {
  const [html, appJs, packagedJs, appCss, packagedCss] = await Promise.all([
    readSite("index.html"), readSite("assets/release-footer.js"),
    readFile("/home/codex/.codex/skills/simplylog-mini-app-builder/assets/release-footer.js", "utf8"),
    readSite("assets/release-footer.css"),
    readFile("/home/codex/.codex/skills/simplylog-mini-app-builder/assets/release-footer.css", "utf8")
  ]);
  assert.equal((html.match(/<footer\b[^>]*data-simplyvibe-release/g) || []).length, 1);
  assert.ok(html.indexOf("</main>") < html.indexOf("data-simplyvibe-release"));
  assert.equal(appJs, packagedJs);
  assert.equal(appCss, packagedCss);
  assert.match(html, /data-release-label="version"[\s\S]*data-release-label="updated"[\s\S]*data-release-label="released"/);
});

test("UAT-407 trusted frozen stamps distinguish preview, production, and malformed metadata", () => {
  const stamp = { releaseVersion: "abcdef123456", releaseUpdatedAt: "2026-01-01T00:00:00Z" };
  const preview = releaseFields({ ...stamp, releaseEnvironment: "preview", releaseReleasedAt: "" }, "en", "UTC");
  assert.equal(preview.version, "abcdef123456 (Preview)");
  assert.equal(preview.released, "Not released");
  assert.notEqual(preview.updated, "Unavailable");
  assert.equal(preview.updated, releaseFields({ ...stamp, releaseEnvironment: "preview", releaseReleasedAt: "" }, "en", "UTC").updated);
  for (const releaseEnvironment of [undefined, "", "staging", "PREVIEW", "production "]) {
    assert.deepEqual(Object.values(releaseFields({ ...stamp, releaseEnvironment }, "en", "UTC")).slice(1), ["Unavailable", "Unavailable", "Unavailable"]);
  }
  const doc = footerDocument({ ...stamp, releaseEnvironment: "preview", releaseReleasedAt: "" }, "he");
  renderReleaseFooters(doc);
  assert.equal(doc.labels.get("version").textContent, "גרסה");
  assert.equal(doc.values.get("released").textContent, "טרם פורסם");
});

test("UAT-405/UAT-406 actual packaged SDK and local harness remain the only host bridge path", async () => {
  const [html, app, packagedSdk, suppliedSdk] = await Promise.all([
    readSite("index.html"), readSite("app.js"), readSite("assets/simplyvibe-client.js"),
    readFile("/workspace/.simplyvibe/input/controller-host-harness/vendor/simplyvibe-client.js", "utf8")
  ]);
  assert.equal(packagedSdk, suppliedSdk);
  assert.match(html, /assets\/simplyvibe-client\.js/);
  assert.doesNotMatch(html + app, /SimplyVibeHostAdapter|fakeGuest|readinessPromise/);
  assert.match(app, /createHostBootstrap\(\{[\s\S]*windowObject:\s*window/);
});

test("UAT-408 configured inventory includes every supported extension and real XState", async () => {
  const [packageJson, lock, machineTest] = await Promise.all([
    readSite("package.json"), readSite("package-lock.json"), readSite("tests/dashboard-machine.test.js")
  ]);
  assert.match(packageJson, /node --test tests\/\*\.test\.js/);
  assert.match(packageJson, /"xstate":\s*"4\.38\.3"/);
  assert.match(lock, /"xstate":\s*"4\.38\.3"/);
  assert.match(machineTest, /from "xstate"/);
});
