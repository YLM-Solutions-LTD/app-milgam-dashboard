import { DatasetValidationError } from "./data-mappers.js";

const EQUIPMENT_FIELDS = [
  "EquipmentId", "LocationEntityId", "LocationEntityType", "LocationPath", "EquipmentTypeId", "IsActive",
  "EquipmentTypeName",
  "TreatmentDaysInterval", "NextTreatmentDate", "LastTreatmentEventId", "LastTreatmentDate",
  "LastTreatmentSeverityId", "LastTreatmentStatus", "TreatmentCategoryId", "ValidTreatmentSeverityId", "AsOf"
];

export async function loadCurrentSnapshot(client, { signal } = {}) {
  const [events, permits, equipment] = await Promise.all([
    client.requestCurrent("currentEvents", { signal }),
    client.requestPermitCoverage({ signal }),
    client.requestCurrent("currentEquipment", { signal })
  ]);
  return mapCurrentSnapshot({ events, permits, equipment });
}

export function mapCurrentSnapshot(raw) {
  return {
    events: mapCurrentEvents(raw.events),
    permits: mapCurrentPermits(raw.permits),
    equipment: mapCurrentEquipment(raw.equipment)
  };
}

export function mapCurrentEvents(envelope) {
  requireEnvelope(envelope, "MilgamDashboardCurrentEvents", 3);
  const scopes = new Map();
  for (const [index, row] of envelope.Items.entries()) {
    requireRow(row, "MilgamDashboardCurrentEvents", index);
    const key = row.ScopeKey;
    if (!["overall", "headquarters", "branches"].includes(key) || scopes.has(key)) invalid("MilgamDashboardCurrentEvents", "Invalid or duplicate ScopeKey");
    const total = count(row.TotalCount, "TotalCount", "MilgamDashboardCurrentEvents", index);
    const open = count(row.OpenCount, "OpenCount", "MilgamDashboardCurrentEvents", index);
    if (open > total) invalid("MilgamDashboardCurrentEvents", "OpenCount exceeds TotalCount");
    scopes.set(key, { key, total, open, asOf: requiredValue(row.AsOf, "AsOf", "MilgamDashboardCurrentEvents", index) });
  }
  const overall = scopes.get("overall");
  const hq = scopes.get("headquarters");
  const branches = scopes.get("branches");
  if (!overall || !hq || !branches || hq.total + branches.total !== overall.total || hq.open + branches.open !== overall.open) {
    invalid("MilgamDashboardCurrentEvents", "Scope reconciliation failed");
  }
  return { overall, headquarters: hq, branches, asOf: overall.asOf };
}

export function mapCurrentPermits(envelope) {
  const dataset = "permitsDashboard";
  if (!envelope || typeof envelope !== "object" || Array.isArray(envelope)) invalid(dataset, "Invalid native permit response");
  const evaluationDate = requiredValue(envelope.EvaluationDate, "EvaluationDate", dataset, 0);
  const total = count(envelope.Totals?.Required, "Totals.Required", dataset, 0);
  const coverage = readRequirementSeries(envelope.Charts?.CoverageGauge, ["InEffect", "Uncovered"], dataset);
  const issues = readRequirementSeries(envelope.Charts?.IssuesGauge, ["ApproachingExpiration", "Expired", "VeryLate", "Missing"], dataset);
  const approaching = issues.ApproachingExpiration;
  const expired = issues.Expired;
  const veryLate = issues.VeryLate;
  const missing = issues.Missing;
  if (coverage.InEffect + expired + veryLate + missing !== total
    || coverage.Uncovered !== expired + veryLate + missing) {
    invalid(dataset, "Permit counts do not reconcile to Required");
  }
  return {
    valid: coverage.InEffect,
    total,
    approaching,
    expired,
    veryLate,
    missing,
    overdue: expired + veryLate,
    asOf: evaluationDate,
    valueDate: evaluationDate
  };
}

function readRequirementSeries(chart, keys, dataset) {
  if (!chart || !Array.isArray(chart.Data)) invalid(dataset, "Missing chart data");
  const groups = chart.Data.filter((entry) => entry && entry.Key === "Requirements");
  if (groups.length !== 1 || !Array.isArray(groups[0].Values)) invalid(dataset, "Missing Requirements series");
  const values = new Map();
  for (const entry of groups[0].Values) {
    if (!entry || typeof entry.Key !== "string" || values.has(entry.Key) || !keys.includes(entry.Key)) invalid(dataset, "Invalid or duplicate permit series key");
    values.set(entry.Key, entry.Value === undefined ? 0 : count(entry.Value, `Charts.${entry.Key}`, dataset, 0));
  }
  if (values.size !== keys.length || keys.some((key) => !values.has(key))) invalid(dataset, "Incomplete permit series");
  return Object.fromEntries(keys.map((key) => [key, values.get(key)]));
}

export function mapCurrentEquipment(envelope) {
  requireEnvelope(envelope, "MilgamDashboardCurrentEquipment");
  const facts = new Map();
  const typeNames = new Map();
  for (const [index, row] of envelope.Items.entries()) {
    requireRow(row, "MilgamDashboardCurrentEquipment", index);
    const id = requiredValue(row.EquipmentId, "EquipmentId", "MilgamDashboardCurrentEquipment", index);
    const fact = Object.fromEntries(EQUIPMENT_FIELDS.map((field) => [field, row[field] ?? null]));
    fact.EquipmentId = id;
    const typeId = row.EquipmentTypeId == null || row.EquipmentTypeId === "" ? null : String(row.EquipmentTypeId);
    const typeName = typeof row.EquipmentTypeName === "string" ? row.EquipmentTypeName.trim() : "";
    if (typeId && typeName) {
      const priorName = typeNames.get(typeId);
      if (priorName && priorName !== typeName) invalid("MilgamDashboardCurrentEquipment", "Conflicting EquipmentTypeName");
      typeNames.set(typeId, typeName);
    }
    const prior = facts.get(String(id));
    if (prior && JSON.stringify(prior) !== JSON.stringify(fact)) invalid("MilgamDashboardCurrentEquipment", "Conflicting duplicate EquipmentId");
    facts.set(String(id), fact);
  }
  if (facts.size !== envelope.TotalCount) invalid("MilgamDashboardCurrentEquipment", "Equipment population mismatch");
  return { total: facts.size, facts: [...facts.values()], classification: "unavailable" };
}

export function createSnapshotController({ client, load = loadCurrentSnapshot, now = () => new Date(), onChange = () => {}, initialData = null, initialRefreshedAt = null }) {
  let generation = 0;
  let controller = null;
  let state = {
    status: initialData ? "stale" : "idle",
    data: initialData,
    lastGoodData: initialData,
    error: null,
    refreshedAt: initialRefreshedAt,
    terminalAuthorization: false
  };
  const emit = (patch) => { state = { ...state, ...patch }; onChange(state); };
  async function refresh() {
    if (state.terminalAuthorization) return state;
    const id = ++generation;
    controller?.abort();
    controller = new AbortController();
    emit({ status: "loading", error: null });
    try {
      const data = await load(client, { signal: controller.signal });
      if (id !== generation) return state;
      const refreshedAt = now();
      emit({ status: "ready", data, lastGoodData: data, error: null, refreshedAt, terminalAuthorization: false });
    } catch (error) {
      if (id !== generation || controller.signal.aborted) return state;
      const safe = safeError(error);
      if (isTerminalAuthorization(safe)) {
        generation += 1;
        controller?.abort();
        emit({ status: "revoked", data: null, lastGoodData: null, error: safe, terminalAuthorization: true });
      } else {
        emit({ status: state.lastGoodData ? "stale" : "error", data: state.lastGoodData, error: safe, terminalAuthorization: false });
      }
    }
    return state;
  }
  function invalidate() {
    generation += 1;
    controller?.abort();
    emit({ status: "revoked", data: null, lastGoodData: null, error: { kind: "authorization-revoked", status: null, dataset: "hostContext" }, terminalAuthorization: true, lastGoodData: null });
  }
  return { refresh, invalidate, getState: () => state, dispose: () => { generation += 1; controller?.abort(); } };
}

function requireEnvelope(value, dataset, length = null) {
  if (!value || !Array.isArray(value.Items) || !Number.isSafeInteger(value.TotalCount) || value.TotalCount < 0
    || (length !== null && (value.Items.length !== length || value.TotalCount !== length))) invalid(dataset, "Invalid complete envelope");
}
function requireRow(row, dataset, index) { if (!row || typeof row !== "object" || Array.isArray(row)) invalid(dataset, `Invalid row ${index}`); }
function count(value, field, dataset, index) {
  const normalized = typeof value === "number"
    ? value
    : (typeof value === "string" && /^\s*\d+\s*$/.test(value) && value.trim().length <= 16 ? Number(value.trim()) : NaN);
  if (!Number.isSafeInteger(normalized) || normalized < 0) invalid(dataset, `Invalid ${field} at row ${index}`);
  return normalized;
}
function requiredValue(value, field, dataset, index) { if (value === null || value === undefined || String(value).trim() === "") invalid(dataset, `Missing ${field} at row ${index}`); return value; }
function invalid(dataset, detail) { throw new DatasetValidationError(dataset, detail); }
function safeError(error) { return { kind: error?.kind || "unknown", status: Number.isInteger(error?.status) ? error.status : null, dataset: error?.dataset || "currentSnapshot" }; }
function isTerminalAuthorization(error) { return error.kind === "authorization-revoked" || error.status === 401 || error.status === 403; }
