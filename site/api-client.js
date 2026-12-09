import { CURRENT_DATASET_KEYS, DATASETS, ENDPOINTS, NATIVE_PERMITS_ENDPOINT } from "./constants.js";
import { buildSearchBody } from "./date-range.js";
import { isBoundHostContext, revokeHostContext } from "./host-context.js";

const LOG_PREFIX = "[milgam-dashboard.api]";

export class DashboardRequestError extends Error {
  constructor({ kind, dataset, status = null, bodyBytes = null, itemCount = null, detail = null }) {
    super(buildSafeMessage(kind, dataset, status));
    this.name = "DashboardRequestError";
    this.kind = kind;
    this.dataset = dataset;
    this.status = status;
    this.bodyBytes = bodyBytes;
    this.itemCount = itemCount;
    this.detail = detail;
  }

  toJSON() {
    return {
      name: this.name,
      kind: this.kind,
      dataset: this.dataset,
      status: this.status,
      bodyBytes: this.bodyBytes,
      itemCount: this.itemCount,
      detail: this.detail,
      message: this.message
    };
  }
}

export function createApiClient(context, { fetchImpl = globalThis.fetch } = {}) {
  if (!isBoundHostContext(context)) {
    throw new TypeError("Valid SimplyLog host context is required");
  }
  if (typeof fetchImpl !== "function") throw new TypeError("A fetch implementation is required");

  const baseUrl = String(context.ApiAddress).replace(/\/+$/, "");
  const accessToken = context.Token.access_token;
  const suppliedTokenType = String(context.Token.token_type || "").trim();
  const tokenType = /^[A-Za-z][A-Za-z0-9+.-]*$/.test(suppliedTokenType)
    ? suppliedTokenType
    : "Bearer";
  const secrets = [accessToken, `${tokenType} ${accessToken}`];

  function requireActiveContext() {
    if (!isBoundHostContext(context)) throw new DashboardRequestError({ kind: "authorization-revoked", dataset: "hostContext" });
  }

  function observeAuthorization(response) {
    if (response.status === 401 || response.status === 403) {
      revokeHostContext(context, `http-${response.status}`);
      return;
    }
    requireActiveContext();
  }

  async function requestItems(datasetKey, range, { signal } = {}) {
    requireActiveContext();
    if (CURRENT_DATASET_KEYS.includes(datasetKey)) throw new TypeError("Use requestCurrent for current snapshot datasets");
    const endpoint = ENDPOINTS[datasetKey];
    const dataset = DATASETS[datasetKey] || String(datasetKey || "unknown");
    if (!endpoint) throw new TypeError(`Unknown dashboard dataset: ${datasetKey}`);
    const requestBody = buildSearchBody(range);
    console.info(LOG_PREFIX, "Starting request", {
      dataset,
      endpoint,
      range: { fromDate: requestBody.FromDate, toDate: requestBody.ToDate }
    });

    let response;
    try {
      response = await fetchImpl(`${baseUrl}${endpoint}`, {
        method: "POST",
        headers: {
          Authorization: `${tokenType} ${accessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(buildSearchBody(range)),
        signal
      });
    } catch (error) {
      if (signal?.aborted || error?.name === "AbortError") {
        console.warn(LOG_PREFIX, "Request aborted", { dataset });
        throw new DashboardRequestError({ kind: "aborted", dataset });
      }
      console.error(LOG_PREFIX, "Network error", { dataset, kind: "network" });
      throw new DashboardRequestError({ kind: "network", dataset });
    }

    observeAuthorization(response);
    let rawBody = "";
    try {
      rawBody = await response.text();
    } catch {
      rawBody = "";
    }

    const sanitizedRawBody = sanitizeValue(rawBody, secrets);
    const parsed = tryParseJson(rawBody);
    console.info(LOG_PREFIX, "Response received", {
      dataset,
      status: response.status,
      ok: response.ok,
      bodyBytes: sanitizedRawBody.length
    });

    if (!response.ok) {
      console.error(LOG_PREFIX, "HTTP error", { dataset, status: response.status, bodyBytes: rawBody.length });
      throw new DashboardRequestError({
        kind: "http",
        dataset,
        status: response.status,
        bodyBytes: rawBody.length
      });
    }

    const contentType = response.headers?.get?.("content-type") || "";
    if (!/^application\/json(?:\s*;|\s*$)/i.test(contentType)) {
      console.error(LOG_PREFIX, "Invalid response content type", { dataset, status: response.status, bodyBytes: rawBody.length });
      throw new DashboardRequestError({
        kind: "invalid-response",
        dataset,
        status: response.status,
        bodyBytes: rawBody.length,
        detail: "Successful response must be application/json"
      });
    }

    if (!parsed.ok) {
      console.error(LOG_PREFIX, "Invalid JSON response", { dataset, status: response.status, bodyBytes: rawBody.length });
      throw new DashboardRequestError({
        kind: "invalid-response",
        dataset,
        status: response.status,
        bodyBytes: rawBody.length,
        detail: "Response was not valid JSON"
      });
    }

    const items = validateItemsEnvelope(parsed.value, { dataset, status: response.status, secrets });
    console.info(LOG_PREFIX, "Request successful", { dataset, itemCount: items.length });
    return items;
  }

  async function requestCurrent(datasetKey, { signal } = {}) {
    requireActiveContext();
    if (!CURRENT_DATASET_KEYS.includes(datasetKey)) throw new TypeError(`Unknown current dataset: ${datasetKey}`);
    const endpoint = ENDPOINTS[datasetKey];
    const dataset = DATASETS[datasetKey];
    let response;
    try {
      response = await fetchImpl(`${baseUrl}${endpoint}`, {
        method: "POST",
        headers: { Authorization: `${tokenType} ${accessToken}`, "Content-Type": "application/json" },
        body: "{}",
        signal
      });
    } catch (error) {
      if (signal?.aborted || error?.name === "AbortError") throw new DashboardRequestError({ kind: "aborted", dataset });
      throw new DashboardRequestError({ kind: "network", dataset });
    }
    observeAuthorization(response);
    const rawBody = await response.text().catch(() => "");
    const parsed = tryParseJson(rawBody);
    if (!response.ok) throw new DashboardRequestError({ kind: "http", dataset, status: response.status, bodyBytes: rawBody.length });
    if (!parsed.ok) throw new DashboardRequestError({ kind: "invalid-response", dataset, status: response.status, bodyBytes: rawBody.length });
    requireActiveContext();
    const envelope = validateCompleteEnvelope(parsed.value, { dataset, status: response.status, secrets });
    const expectedRows = datasetKey === "currentEvents" ? 3 : null;
    if (expectedRows !== null && (envelope.Items.length !== expectedRows || envelope.TotalCount !== expectedRows)) {
      throw new DashboardRequestError({ kind: "invalid-response", dataset, status: response.status,
        detail: `Expected ${expectedRows} complete report row${expectedRows === 1 ? "" : "s"}` });
    }
    return envelope;
  }

  async function requestPermitCoverage({ signal } = {}) {
    requireActiveContext();
    let response;
    try {
      response = await fetchImpl(`${baseUrl}${NATIVE_PERMITS_ENDPOINT}`, {
        method: "GET",
        headers: { Authorization: `${tokenType} ${accessToken}` },
        signal
      });
    } catch (error) {
      if (signal?.aborted || error?.name === "AbortError") throw new DashboardRequestError({ kind: "aborted", dataset: "permitsDashboard" });
      throw new DashboardRequestError({ kind: "network", dataset: "permitsDashboard" });
    }
    observeAuthorization(response);
    const rawBody = await response.text().catch(() => "");
    const parsed = tryParseJson(rawBody);
    if (!response.ok) throw new DashboardRequestError({ kind: "http", dataset: "permitsDashboard", status: response.status, bodyBytes: rawBody.length });
    if (!parsed.ok) throw new DashboardRequestError({ kind: "invalid-response", dataset: "permitsDashboard", status: response.status, bodyBytes: rawBody.length });
    requireActiveContext();
    return parsed.value;
  }

  return { requestItems, requestCurrent, requestPermitCoverage };
}

export function validateCompleteEnvelope(response, options = {}) {
  const { dataset = "unknown", status = 200, secrets = [] } = options;
  if (!response || typeof response !== "object" || !Array.isArray(response.Items)
    || !Number.isSafeInteger(response.TotalCount) || response.TotalCount < 0) {
    throw new DashboardRequestError({ kind: "invalid-response", dataset, status,
      detail: "Complete Items/TotalCount envelope is invalid" });
  }
  return { Items: response.Items, TotalCount: response.TotalCount };
}

export function validateItemsEnvelope(response, { dataset = "unknown", status = 200, secrets = [] } = {}) {
  if (!response || typeof response !== "object" || !Array.isArray(response.Items)
    || !Number.isSafeInteger(response.TotalCount) || response.TotalCount < 0) {
    throw new DashboardRequestError({
      kind: "invalid-response",
      dataset,
      status,
      detail: "Items must be an array with an integer TotalCount"
    });
  }

  if (response.TotalCount > response.Items.length) {
    throw new DashboardRequestError({
      kind: "invalid-response",
      dataset,
      status,
      detail: "Paged response is incomplete"
    });
  }

  return response.Items;
}

export function sanitizeValue(value, secrets = []) {
  const replacements = secrets.filter((secret) => typeof secret === "string" && secret.length > 0);

  if (typeof value === "string") {
    let safe = value;
    for (const secret of replacements) safe = safe.split(secret).join("[REDACTED]");
    safe = safe.replace(/Authorization\s*[:=]\s*[^,;\r\n}]+/gi, "Authorization: [REDACTED]");
    return safe;
  }
  if (Array.isArray(value)) return value.map((item) => sanitizeValue(item, replacements));
  if (value && typeof value === "object") {
    const safe = {};
    for (const [key, item] of Object.entries(value)) {
      if (/authorization|access[_-]?token|token/i.test(key)) safe[key] = "[REDACTED]";
      else safe[key] = sanitizeValue(item, replacements);
    }
    return safe;
  }
  return value;
}

function tryParseJson(text) {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch {
    return { ok: false, value: null };
  }
}

function buildSafeMessage(kind, dataset, status) {
  if (kind === "http") return `${dataset} request failed with HTTP ${status}`;
  if (kind === "invalid-response") return `${dataset} returned an invalid response`;
  if (kind === "aborted") return `${dataset} request was cancelled`;
  return `${dataset} request failed`;
}
