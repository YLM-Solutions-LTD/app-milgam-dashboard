import test from "node:test";
import assert from "node:assert/strict";
import { createApiClient } from "../../site/api-client.js";
import { createSnapshotController, loadCurrentSnapshot, mapCurrentPermits } from "../../site/current-snapshot.js";
import { contextFromMessage, revokeHostContext } from "../../site/host-context.js";

const HOST_ORIGIN = "https://milgam.ylm.co.il";
const API_ORIGIN = "https://api.ylm.co.il";
const parent = {};
const context = () => contextFromMessage({
  source: parent,
  origin: HOST_ORIGIN,
  data: { ApiAddress: API_ORIGIN, Token: { access_token: "uat-synthetic" } }
}, [HOST_ORIGIN], parent);

const events = {
  Items: [
    { ScopeKey: "overall", TotalCount: 8, OpenCount: 3, AsOf: "2026-12-01" },
    { ScopeKey: "headquarters", TotalCount: 3, OpenCount: 1, AsOf: "2026-12-01" },
    { ScopeKey: "branches", TotalCount: 5, OpenCount: 2, AsOf: "2026-12-01" }
  ],
  TotalCount: 3
};
const equipment = { Items: [{ EquipmentId: 7, EquipmentTypeId: "sprayer", EquipmentTypeName: "Sprayer", IsActive: true }], TotalCount: 1 };
const nativePermits = {
  EvaluationDate: "2026-12-01",
  Totals: { Required: 8 },
  Charts: {
    CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect", Value: 5 }, { Key: "Uncovered", Value: 3 }] }] },
    IssuesGauge: { Data: [{ Key: "Requirements", Values: [
      { Key: "ApproachingExpiration", Value: 2 }, { Key: "Expired", Value: 1 },
      { Key: "VeryLate", Value: 1 }, { Key: "Missing", Value: 1 }
    ] }] }
  }
};

function response(value, status = 200) {
  return new Response(JSON.stringify(value), { status, headers: { "content-type": "application/json" } });
}

test("UAT-501/503/505: current dashboard enters through the native permit contract", async () => {
  const calls = [];
  const client = createApiClient(context(), { fetchImpl: async (url, options) => {
    calls.push({ url, method: options.method, body: options.body });
    if (url.endsWith("CurrentEvents/Search")) return response(events);
    if (url.endsWith("CurrentEquipment/Search")) return response(equipment);
    if (url.endsWith("/api/EventStatistics/permitsDashboard")) return response(nativePermits);
    throw new Error(`unexpected synthetic request: ${url}`);
  }});

  const snapshot = await loadCurrentSnapshot(client);
  assert.equal(calls.length, 3);
  assert.deepEqual(calls.map(({ method }) => method).sort(), ["GET", "POST", "POST"]);
  assert.deepEqual(calls.filter(({ method }) => method === "POST").map(({ body }) => body), ['{}', '{}']);
  assert.equal(calls.filter(({ url }) => url.includes("CurrentPermits")).length, 0);
  assert.deepEqual(snapshot.permits, {
    valid: 5, total: 8, approaching: 2, expired: 1, veryLate: 1, missing: 1,
    overdue: 2, asOf: "2026-12-01", valueDate: "2026-12-01"
  });
  assert.equal(snapshot.equipment.facts[0].EquipmentTypeName, "Sprayer");
});

test("UAT-503: keyed omitted values are zero, while missing or malformed series stays unavailable", () => {
  const zeroFixture = structuredClone(nativePermits);
  zeroFixture.Charts.IssuesGauge.Data[0].Values[2] = { Key: "VeryLate" };
  zeroFixture.Totals.Required = 7;
  zeroFixture.Charts.CoverageGauge.Data[0].Values[0].Value = 5;
  zeroFixture.Charts.CoverageGauge.Data[0].Values[1].Value = 2;
  assert.equal(mapCurrentPermits(zeroFixture).veryLate, 0);

  for (const invalid of [
    { ...nativePermits, EvaluationDate: undefined },
    { ...nativePermits, Charts: { ...nativePermits.Charts, IssuesGauge: {} } },
    { ...nativePermits, Charts: { ...nativePermits.Charts, CoverageGauge: { Data: [{ Key: "Other", Values: [] }] } } },
    { ...nativePermits, Totals: { Required: 99 } }
  ]) assert.throws(() => mapCurrentPermits(invalid), /invalid data/);
});

test("UAT-501/503/504: native 401/403 and revocation stop subsequent data effects", async () => {
  for (const status of [401, 403]) {
    const bound = context();
    let calls = 0;
    const client = createApiClient(bound, { fetchImpl: async () => { calls += 1; return response({}, status); } });
    await assert.rejects(client.requestPermitCoverage(), error => error.status === status && error.dataset === "permitsDashboard");
    assert.equal(calls, 1);
    await assert.rejects(client.requestPermitCoverage(), error => error.kind === "authorization-revoked");
    assert.equal(calls, 1);
  }
  const bound = context();
  const client = createApiClient(bound, { fetchImpl: async () => { throw new Error("must not fetch"); } });
  revokeHostContext(bound, "uat-revocation");
  await assert.rejects(client.requestPermitCoverage(), error => error.kind === "authorization-revoked");
});

test("UAT-502/504/505: refresh generations retain last-good data and reject stale work", async () => {
  const pending = [];
  const controller = createSnapshotController({
    client: {},
    load: (_client, { signal }) => new Promise((resolve, reject) => pending.push({ signal, resolve, reject }))
  });
  const first = controller.refresh();
  const second = controller.refresh();
  assert.equal(pending[0].signal.aborted, true);
  pending[1].resolve({ permits: { total: 8 }, equipment: { facts: [{ EquipmentTypeName: "Sprayer" }] } });
  await second;
  pending[0].resolve({ permits: { total: 999 } });
  await first;
  assert.equal(controller.getState().data.permits.total, 8);
  const third = controller.refresh();
  pending[2].reject({ kind: "network", dataset: "permitsDashboard" });
  await third;
  assert.equal(controller.getState().status, "stale");
  assert.equal(controller.getState().data.permits.total, 8);
});

