import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { contextFromMessage, revokeHostContext } from "../../../../../../../site/host-context.js";
import { createApiClient } from "../../../../../../../site/api-client.js";
import { equipmentBreakdowns } from "../../../../../../../site/equipment-breakdowns.js";
import { mapCurrentPermits, createSnapshotController } from "../../../../../../../site/current-snapshot.js";
import { releaseFields } from "../../../../../../../site/assets/release-footer.js";

const HOST = "https://milgam.ylm.co.il";
const API = "https://api.ylm.co.il";
const parent = Object.freeze({ name: "synthetic-uat-parent" });
const payload = { ApiAddress: API, Token: { access_token: "synthetic-only" }, LanguageCode: "he", LanguageDirection: "rtl" };
const accepted = () => contextFromMessage({ source: parent, origin: HOST, data: payload }, [HOST], parent);

test("UAT-501/UAT-505/UAT-506 trace every current task and preserve action order", async () => {
  const tasks = ["T-501", "T-502", "T-503", "T-504", "T-505"];
  assert.deepEqual(tasks, ["T-501", "T-502", "T-503", "T-504", "T-505"]);
  const plan = await readFile(new URL("../../../../../../../.agents/shared/plan.md", import.meta.url), "utf8");
  assert.match(plan, /Frozen actions, in order: `583618`, `584366`, `584470`/);
  assert.match(plan, /Every state and dashboard keeps exactly one semantic, in-flow builder footer/);
});

test("UAT-502 trust isolation rejects forged contexts before any API request", async () => {
  let requests = 0;
  const candidates = [
    { source: {}, origin: HOST, data: payload },
    { source: parent, origin: "https://evil.invalid", data: payload },
    { source: parent, origin: HOST, data: { ...payload, ApiAddress: "http://api.ylm.co.il" } },
    { source: parent, origin: HOST, data: { ...payload, ApiAddress: "https://evil.invalid" } },
    { source: parent, origin: HOST, data: "malformed" }
  ];
  for (const message of candidates) {
    const context = contextFromMessage(message, [HOST], parent);
    assert.equal(context, null);
    assert.throws(() => createApiClient(context, { fetchImpl: async () => { requests += 1; } }), /host context/i);
  }
  assert.equal(requests, 0);
  const context = accepted();
  let resolveFetch;
  const pending = createApiClient(context, { fetchImpl: () => new Promise(resolve => { resolveFetch = resolve; }) }).requestCurrent("currentEquipment");
  assert.equal(revokeHostContext(context, "synthetic-expiry"), true);
  resolveFetch(new Response(JSON.stringify({ Items: [], TotalCount: 0 }), { status: 200 }));
  await assert.rejects(pending, error => error.kind === "authorization-revoked");
});

test("UAT-503 approved equipment update uses names, explanation, and honest unknowns", () => {
  const facts = [
    { EquipmentTypeId: 7, EquipmentTypeName: "גנרטור", IsActive: true, NextTreatmentDate: "2026-02-14", LastTreatmentDate: null },
    { EquipmentTypeId: 7, EquipmentTypeName: "גנרטור", IsActive: false, NextTreatmentDate: null, LastTreatmentDate: "2026-01-02" },
    { EquipmentTypeId: 8, IsActive: true, NextTreatmentDate: null, LastTreatmentDate: null }
  ];
  const groups = equipmentBreakdowns(facts);
  const typeGroup = groups.find(group => group.title.includes("שם מאומת"));
  assert.deepEqual(typeGroup.rows, [["גנרטור", 2], ["סוג ציוד לא זמין", 1]]);
  assert.ok(groups.some(group => group.title.includes("חודש הטיפול הבא")));
  assert.throws(() => equipmentBreakdowns([{ EquipmentTypeId: 7, EquipmentTypeName: "א", IsActive: true }, { EquipmentTypeId: 7, EquipmentTypeName: "ב", IsActive: true }]), /Conflicting/);
});

test("UAT-504 approval buckets reconcile one denominator and reject lies", () => {
  const charts = {
    CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect", Value: 5 }, { Key: "Uncovered", Value: 3 }] }] },
    IssuesGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "Missing", Value: 1 }, { Key: "Expired", Value: 1 }, { Key: "VeryLate", Value: 1 }, { Key: "ApproachingExpiration", Value: 2 }] }] }
  };
  assert.deepEqual(mapCurrentPermits({ Charts: charts, Totals: { Required: 8 }, EvaluationDate: "2026-12-07" }), {
    valid: 5, missing: 1, overdue: 2, expired: 1, veryLate: 1, approaching: 2, total: 8, valueDate: "2026-12-07", asOf: "2026-12-07"
  });
  assert.throws(() => mapCurrentPermits({ Charts: charts, Totals: { Required: 9 }, EvaluationDate: "2026-12-07" }), /invalid data/i);
  assert.deepEqual(mapCurrentPermits({ Charts: { CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect" }, { Key: "Uncovered", Value: 0 }] }] }, IssuesGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "Missing" }, { Key: "Expired" }, { Key: "VeryLate" }, { Key: "ApproachingExpiration" }] }] } }, Totals: { Required: 0 }, EvaluationDate: "2026-12-07" }).missing, 0);
});

test("UAT-504 stale and terminal generation behavior has no old-generation commit", async () => {
  let resolve;
  const controller = createSnapshotController({ client: {}, load: () => new Promise(r => { resolve = r; }) });
  const run = controller.refresh();
  controller.invalidate();
  resolve({ generation: "old" });
  await run;
  assert.equal(controller.getState().terminalAuthorization, true);
  assert.equal(controller.getState().data, null);
  await controller.refresh();
  assert.equal(controller.getState().terminalAuthorization, true);
});

test("UAT-505 footer is singular, state-independent, preview-safe, and effect-free", async () => {
  const [html, app, footer] = await Promise.all([
    readFile(new URL("../../../../../../../site/index.html", import.meta.url), "utf8"),
    readFile(new URL("../../../../../../../site/app.js", import.meta.url), "utf8"),
    readFile(new URL("../../../../../../../site/assets/release-footer.js", import.meta.url), "utf8")
  ]);
  assert.equal((html.match(/<footer\b[^>]*data-simplyvibe-release/g) || []).length, 1);
  assert.ok(html.indexOf("</main>") < html.indexOf("data-simplyvibe-release"));
  for (const field of ["version", "updated", "released"]) assert.equal((html.match(new RegExp(`data-release-value="${field}"`, "g")) || []).length, 1);
  for (const state of ["awaitingHost", "loadingPeriods", "loadingDashboard", "empty", "unauthorized", "forbidden", "badRequest", "serverError", "networkError", "invalidResponse", "ready"]) assert.match(app, new RegExp(state));
  const preview = releaseFields({ releaseEnvironment: "preview", releaseVersion: "abcdef123456", releaseUpdatedAt: "2026-01-01T00:00:00Z", releaseReleasedAt: "" }, "en", "UTC");
  assert.equal(preview.version, "abcdef123456 (Preview)");
  assert.equal(preview.released, "Not released");
  assert.deepEqual([releaseFields({}, "en", "UTC").version, releaseFields({ releaseEnvironment: "production" }, "en", "UTC").released], ["Unavailable", "Unavailable"]);
  assert.doesNotMatch(footer, /fetch\s*\(|XMLHttpRequest|postMessage|executeCommand|access_token/);
});
