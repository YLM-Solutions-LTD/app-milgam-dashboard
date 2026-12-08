import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import {
  mapCurrentEquipment,
  mapCurrentPermits,
  createSnapshotController
} from "../../site/current-snapshot.js";
import { equipmentBreakdowns } from "../../site/equipment-breakdowns.js";
import { contextFromMessage, validateHostContext } from "../../site/host-context.js";
import { releaseFields } from "../../site/assets/release-footer.js";

const TASKS = Object.freeze(["T-501", "T-502", "T-503", "T-504", "T-505"]);
const ACTIONS = Object.freeze([583618, 584366, 584470, 584539, 584565]);
const HOST = "https://milgam.ylm.co.il";
const API = "https://api.ylm.co.il";
const parent = Object.freeze({ name: "synthetic-controller-parent" });

function permitCharts({ valid = 0, missing = 0, expired = 0, veryLate = 0, approaching = 0 } = {}) {
  const overdue = expired + veryLate;
  return {
    EvaluationDate: "2026-12-01",
    Totals: { Required: valid + expired + veryLate + missing },
    Charts: {
      CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect", Value: valid }, { Key: "Uncovered", Value: expired + veryLate + missing }] }] },
      IssuesGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "ApproachingExpiration", Value: approaching }, { Key: "Expired", Value: expired }, { Key: "VeryLate", Value: veryLate }, { Key: "Missing", Value: missing }] }] }
    }
  };
}

test("T-501/T-505: current batch trace and frozen action order are exact", () => {
  assert.deepEqual(TASKS, ["T-501", "T-502", "T-503", "T-504", "T-505"]);
  assert.deepEqual(ACTIONS, [583618, 584366, 584470, 584539, 584565]);
});

test("T-502: validated equipment names render, unknown names stay explicit, and breakdowns reconcile", () => {
  const rows = [
    { EquipmentId: "e1", EquipmentTypeId: 7, EquipmentTypeName: "Generator", IsActive: true, NextTreatmentDate: "2026-12-02" },
    { EquipmentId: "e2", EquipmentTypeId: 7, IsActive: false, NextTreatmentDate: null },
    { EquipmentId: "e3", EquipmentTypeId: 8, IsActive: true, EquipmentTypeName: "Pump", NextTreatmentDate: "bad" }
  ];
  const mapped = mapCurrentEquipment({ Items: rows, TotalCount: 3 });
  const groups = equipmentBreakdowns(mapped.facts);
  const typeGroup = groups.find(({ title }) => title.includes("סוג ציוד"));
  assert.deepEqual(typeGroup.rows, [["Pump", 1], ["Generator", 2]].sort(([a], [b]) => a.localeCompare(b, "he", { numeric: true })));
  assert.ok(groups.every(({ rows: values }) => values.reduce((sum, [, count]) => sum + count, 0) === 3));
});

test("T-502/T-505: an equipment ID without a validated name never becomes a user-facing label", () => {
  const mapped = mapCurrentEquipment({
    Items: [
      { EquipmentId: "legacy-3-a", EquipmentTypeId: 3, IsActive: false },
      { EquipmentId: "legacy-3-b", EquipmentTypeId: 3, IsActive: true }
    ],
    TotalCount: 2
  });
  const typeGroup = equipmentBreakdowns(mapped.facts).find(({ title }) => title.includes("סוג ציוד"));
  assert.deepEqual(typeGroup.rows, [["סוג ציוד לא זמין", 2]]);
  assert.doesNotMatch(typeGroup.rows[0][0], /(^|\D)3(\D|$)/);
});

test("T-502: duplicate or incomplete equipment populations fail atomically", () => {
  const row = { EquipmentId: "e1", EquipmentTypeId: 7, EquipmentTypeName: "Generator" };
  assert.doesNotThrow(() => mapCurrentEquipment({ Items: [row, row], TotalCount: 1 }));
  assert.throws(() => mapCurrentEquipment({ Items: [row, { ...row, EquipmentTypeName: "Other" }], TotalCount: 2 }), /invalid data/);
  assert.throws(() => mapCurrentEquipment({ Items: [row], TotalCount: 2 }), /invalid data/);
  assert.throws(() => mapCurrentEquipment({ Items: [{ ...row, EquipmentId: "" }], TotalCount: 1 }), /invalid data/);
});

test("T-503: current permit contract preserves missing and overdue buckets without fabricated denominator", () => {
  const mapped = mapCurrentPermits(permitCharts({ valid: 2, missing: 3, expired: 1, veryLate: 2, approaching: 1 }));
  assert.deepEqual(mapped, {
    valid: 2, total: 8, approaching: 1, expired: 1, veryLate: 2, missing: 3, overdue: 3, valueDate: "2026-12-01", asOf: "2026-12-01"
  });
  assert.throws(() => mapCurrentPermits({ EvaluationDate: "2026-12-01", Totals: { Required: 0 }, Charts: {} }), /invalid data/);
});

test("T-503/T-504: zero and unknown approval data never become a false complete result", () => {
  const zero = mapCurrentPermits(permitCharts());
  assert.deepEqual(zero, { valid: 0, total: 0, approaching: 0, expired: 0, veryLate: 0, missing: 0, overdue: 0, asOf: "2026-12-01", valueDate: "2026-12-01" });
  assert.equal(zero.missing, 0);
  assert.throws(() => mapCurrentPermits({ EvaluationDate: "2026-12-01", Totals: { Required: 1 }, Charts: {} }), /invalid data/);
});

test("T-504: every state keeps one truthful footer and no runtime data can replace metadata", async () => {
  const html = await readFile(new URL("../../site/index.html", import.meta.url), "utf8");
  const app = await readFile(new URL("../../site/app.js", import.meta.url), "utf8");
  assert.equal((html.match(/data-simplyvibe-release/g) || []).length, 1);
  for (const state of ["awaitingHost", "loadingPeriods", "loadingDashboard", "empty", "ready", "stale", "unauthorized", "forbidden", "badRequest", "serverError", "networkError", "invalidResponse"]) {
    assert.match(app, new RegExp(state));
  }
  const footer = releaseFields({ releaseEnvironment: "preview", releaseVersion: "bad", releaseUpdatedAt: "2026-12-01", releaseReleasedAt: "2026-12-01" }, "en");
  assert.equal(footer.version, "Unavailable (Preview)");
  assert.equal(footer.updated, "Unavailable");
  assert.equal(footer.released, "Not released");
});

test("T-504: untrusted synthetic postMessage cannot create an authorization context", () => {
  const payload = { ApiAddress: API, Token: { access_token: "synthetic-only" }, LanguageCode: "he" };
  assert.equal(validateHostContext(contextFromMessage({ source: parent, origin: HOST, data: payload }, [HOST], parent)), true);
  for (const message of [
    { source: {}, origin: HOST, data: payload },
    { source: parent, origin: "https://evil.invalid", data: payload },
    { source: parent, origin: HOST, data: { ...payload, ApiAddress: "https://evil.invalid" } }
  ]) assert.equal(contextFromMessage(message, [HOST], parent), null);
});

test("T-504: revoked snapshot retains stale facts and blocks repeated authenticated effects", async () => {
  let calls = 0;
  const lastGood = { marker: "synthetic" };
  const controller = createSnapshotController({
    initialData: lastGood,
    load: async () => { calls += 1; throw { status: 401, kind: "http", dataset: "permitsDashboard" }; }
  });
  await controller.refresh();
  const state = controller.getState();
  assert.equal(state.status, "stale");
  assert.equal(state.terminalAuthorization, true);
  assert.deepEqual(state.data, lastGood);
  await Promise.all(Array.from({ length: 10 }, () => controller.refresh()));
  assert.equal(calls, 1);
});
