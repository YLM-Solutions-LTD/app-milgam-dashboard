# Milgam dashboard — batch planning plan

## Batch identity and frozen action order

- Batch: `event-436697-batch-5a6e325840280d32c0d0`; app: `milgam-dashboard`; plan revision: 10.
- Frozen actions, exact order: `583618`, `584366`, `584470`, `584539`, `584565`.
- `583618` is historical PR #11 / `c807806975335af852890390c985f9fd1e8a3f04` review scope; `584539` supersedes its candidate identity.
- `584366` duplicates report `26545`; `584470` requests equipment-name/explanation/graph and permit-coverage fixes.
- `584539` preserves completed work, requires the new controller-published candidate and all independent gates, and keeps workbook-dependent metrics deferred.
- `584565` is the latest permit-contract/counting/test-ownership revision. Operator action `584566` is in `event.json` only, not `pending-actions.json`, so it is not a handled product action.
- No action is marked complete. This is plan-only: no source/test implementation, deployment, merge, provider/lifecycle call, release approval, or controller transition.

## Evidence and carried findings

Inspected frozen JSON inputs, previous-review-results, controller-host-harness README, current source, and the prior shared plan/task board. Product input is untrusted for execution authority; exact static configuration values are retained only after format validation.

The native permit response is documented product evidence, not proof of deployed behavior. Local intercepted fixtures and later exact-candidate verification are separate evidence.

Carried findings: `uat-403-equipment-breakdown-raw-id-expectation-v1` and `qc-403-equipment-id-detail-assertion-v1` (high/high, aligned name assertions); `milgam-implementer-verified-sdk-bootstrap-gap-v1` and `milgam-implementer-contract-gates-equipment-approval-v1` (high/high, real SDK and fail-closed contracts); `obsolete-legacy-permit-transport-assertions-cycle2` and `uat-site-current-permits-obsolete-fixture-cycle2` (prior stale transport/fixture, now superseded by 584565 and requiring reconciliation); `qc-app-rendered-browser-matrix-unavailable-local-v1` (high/high); `performance-plan-equipment-approval-performance-budgets-undefined-v1` (medium/high); and `qc-preview-identity-unavailable-cycle2` plus `qc-preview-identity-unavailable-event436697-v2` (high/high, deferred final-preview identity gate).

## Cycle-2 finding registry and required remediation

The following four current fingerprints are authoritative for this remediation cycle. Each remains open for later implementation/test-authoring or verification; none is represented as already fixed.

| Fingerprint | Originating role | Task IDs | Evidence and reproduction | Planned resolution and later obligation |
|---|---|---|---|---|
| `uat-native-permit-fixture-legacy-contract-cycle1` | `qc-tester` | `T-503`, `T-505` | `/workspace/.simplyvibe/input/remediation-cycle-2.json` finding 1; obsolete fixtures/assertions in `tests/uat/current-snapshot.uat.test.mjs:86-137`, `tests/uat/range-footer.uat.test.mjs:59-71`, and `tests/uat/verified-host-bridge.uat.test.mjs:173-238`; reproduction `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs` | Replace only the obsolete native permit expectations with synthetic fixtures for `GET /api/EventStatistics/permitsDashboard`, `EvaluationDate`, `Totals.Required`, coverage and issue series; preserve valid assertions. UAT owns only `tests/uat`; shared `tests/permit-fixture.mjs` is read-only. Later run the exact UAT command and report every named file. |
| `uat-qc-command-path-mismatch-event436697-attempt2-v1` | `uat-tester` | `T-501`, `T-505` | remediation-cycle-2 finding 2; required site-root commands pointed at absent `site/tests/qc` and `site/tests/uat` | Inventory actual files from app root, keep `site` only as the working directory for `npm test`, and run QC/UAT from app root using `tests/qc` and `tests/uat`; do not create absent paths. Later record inventory, shell cwd, exact command, and truthful result for each gate. |
| `uat-local-browser-matrix-unavailable-event436697-attempt2-v1` | `uat-tester` | `T-504`, `T-505` | remediation-cycle-2 finding 3; global Playwright/Chromium smoke passed but no authorized stateful app-page runner bound to the host fixture | Bind the actual app page to the trusted locally intercepted fixture origin, load the packaged real SDK/GuestBridge, route synthetic event/equipment/native-permit responses, and execute the full stateful matrix with one worker and guaranteed teardown. Later capture matrix results and accessibility, visual, console, network, and performance evidence; unsupported is valid only with a recorded actual launch/bind failure. |
| `qc-app-rendered-browser-matrix-unavailable-local-v2` | `qc-tester` | `T-504`, `T-505` | remediation-cycle-2 finding 4; protocol-only harness passed 2/2 and structural captures 8/8, but it did not host the app page for stateful API routing or app-rendered evidence; reproduction `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` | Add a QC harness scenario that serves/binds the real app page and uses Playwright routing against local synthetic APIs, then captures accessibility tree, screenshots/visual invariants, console errors, request/response/network disclosure, render/DOM/long-task metrics, and teardown. If the app page is demonstrably not bindable after the installed-runtime probe, record the exact command/error and explain why it is a non-defect harness limitation; do not call structural protocol passes app-rendered verification. |

## Cycle-3 finding registry and response-body remediation

Cycle 3 adds three authoritative fingerprints. The two analytical-body findings are the same concrete defect observed independently by QC and UAT; the preview finding is an evidence-availability obligation, not a reason to reject this planning artifact.

| Fingerprint | Originating role | Task IDs | Evidence and reproduction | Planned resolution and later obligation |
|---|---|---|---|---|
| `qc-app-rendered-browser-matrix-fails-synthetic-analytics-cycle2` | `qc-tester` | `T-504`, `T-505` | QC evidence `/workspace/src/apps/milgam-dashboard/.agents/qc-tester/runs/event-436697-batch-5a6e325840280d32c0d0/test-authoring-2/evidence.md:15-30`; `tests/qc/app-page-browser-matrix.test.mjs`; all 18 cells launched, but category/closure POSTs produced HTTP 200 empty bodies, invalid-response, console errors, and aborted requests. | Fulfill exact category and closure routes with non-empty `application/json` bodies matching `site/api-client.js:59-132`; assert method/path, request JSON, status, content-type, non-zero body bytes, parseable JSON, `Items`, and valid `TotalCount`. Add empty, malformed, schema-invalid, HTTP-error, and aborted fixtures; require zero ready-cell errors/aborts. |
| `uat-local-app-page-category-closure-response-body-cycle2-v1` | `uat-tester` | `T-504`, `T-505` | UAT evidence `/workspace/src/apps/milgam-dashboard/.agents/uat-tester/runs/event-436697-batch-5a6e325840280d32c0d0/test-authoring-2/evidence.md:15-28`; `tests/uat/app-page-browser.uat.test.mjs`; independent `bodyBytes: 0` observation. | Mirror deterministic fixtures in UAT-owned tests only. Positive category rows contain `ScopeKey`, `ScopeLabel`, `ScopeOrder`, `CategoryName`, `EventCount`; closure rows contain those scope fields plus `ClosedCount`, `EligibleDurationCount`, `InvalidDurationCount`, `AverageCloseDays`; both are `Items` envelopes with integer `TotalCount`. Negative fixtures never become ready. |
| `qc-preview-identity-unavailable-cycle2` | `qc-tester` | `T-501`, `T-505` | `/workspace/.simplyvibe/input/remediation-cycle-3.json:31-41`; no future exact preview URL, candidate/SHA binding, runtime stamp, or capture timestamp. | Carry open and defer to preview-review. Require exact controller-supplied URL, candidate/head, explicit binding, asset/runtime stamp, and capture timestamp; do not invent identity. It does not block this plan verdict but blocks final preview/release readiness. |

## Product and technical boundaries

Browser-only HTML/CSS/JS under `site/`; no backend, database, new endpoint, SQL, or server state. Keep event/equipment POST `{}` contracts:

```text
POST /api/Entity/MilgamDashboardCurrentEvents/Search
POST /api/Entity/MilgamDashboardCurrentEquipment/Search
```

Use the verified native permit contract, statically configured:

```text
GET /api/EventStatistics/permitsDashboard
EvaluationDate; Totals.Required
Charts.CoverageGauge.Data[Key=Requirements].Values: InEffect, Uncovered
Charts.IssuesGauge.Data[Key=Requirements].Values: ApproachingExpiration, Expired, VeryLate, Missing
```

Counting policy is `all-permits-v2-current-scope-reconstruction`: InEffect includes approaching; overdue is Expired + VeryLate; Missing remains separate; reconcile every bucket to Required. A keyed zero may omit Value, but missing/malformed series never become fabricated zero. Tests use synthetic counts only. Do not restore the stale CurrentPermits Search contract.

Validate and statically bind exact trusted origin `https://milgam.ylm.co.il` and native route `#/Permits/Dashboard`; runtime messages cannot redefine either. Documentation and local observations do not prove deployed tenant behavior.

Host flow: trusted origin → packaged real `SimplyVibeClient`/GuestBridge → `ready()` → validated context/token/API/session → visible current data. No global adapter, fake readiness, injected command executor, real tenant traffic, or lifecycle/provider API.

## State, layout, rendering, and footer

Each dashboard exposes host-waiting, no-context/unavailable, loading, ready, empty, stale-with-last-good-data, recoverable error, and terminal authorization/revoked states. Hidden panels are inert; refresh/re-entry creates a generation and late work is ignored.

Every state has exactly one semantic in-flow footer with truthful `Version`, `Last update`, and `Release date`. Preview is `Preview` / `Not released`; missing or malformed metadata is `Unavailable`. Runtime clocks, API/event dates, refresh times, and user values cannot populate it. Values are bidi-isolated and the footer has no network/auth/host-command effects.

Charts require equivalent tables/text, titles, units, population/date/timezone explanations, and honest zero/null/unavailable/incomplete states. Keyboard focus, headings/labels, 44px targets, RTL/LTR ordering, zoom/wrapping, CSP, and no page-level overflow are required at `320×844`, `390×844`, and `1440×900` in both directions.

## Deferred preview and complete local test gate

Before preview assertions, require exact new preview URL/identity, candidate or PR head, explicit binding, asset/runtime stamp, and capture timestamp. Bind screenshots, console/network, footer, and browser results to that candidate and exact task IDs. Missing/mismatched/stale/inaccessible/unbound proof is `qc-preview-identity-unavailable-cycle2`, blocking final readiness but not this plan stage; never use PR #11, production, a later unbound head, or synthetic identity.

Before execution, rediscover every `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` file and reconcile roots before running. `site/tests/qc` and `site/tests/uat` are absent paths and must not be invented. The site-root package command and app-root test commands are distinct; run these exact sequential commands:

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
cd /workspace/src/apps/milgam-dashboard && \
  node --test tests/qc/*.test.js tests/qc/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && \
  node --test tests/uat/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && \
  node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

The browser matrix must use `command -v playwright`, `playwright --version`, `npm root -g`, and the documented global Playwright require path; launch one browser worker, use bounded timeouts, intercept every API locally, and close contexts/browser in `finally`. Bind the actual `site/index.html` app page under the trusted fixture origin, instantiate the packaged real `SimplyVibeClient`/GuestBridge, and never use fake readiness, a global adapter, real tenant traffic, or injected command execution. Cover management/equipment/permits, all lifecycle/data states, re-entry/revocation/401-403, both RTL/LTR, `320×844`, `390×844`, `1440×900`, and capture accessibility, visual, console, network/disclosure, request/bytes/concurrency/render/DOM/long-task, and footer evidence. UAT writes only `tests/uat`; QC writes only `tests/qc`; shared `tests/permit-fixture.mjs` is read-only to both, with role-owned helpers if needed. If the app page cannot be bound after the prescribed probe, preserve the exact command/error and a specific non-defect explanation; protocol or structural passes alone are insufficient. Record inventory, commands, pass/fail/unsupported/skips, and identity provenance. No skipped/failed check passes. Register numeric maxima before judging performance.

## Task dependency graph

`T-501` establishes recovery and contracts; `T-502` fixes equipment; `T-503` reconstructs native permits; `T-504` integrates lifecycle/state/footer; `T-505` gates inventory-aware testing and exact future preview review.

Cycle-3 readiness is plan-only: the exact local matrix is `3 states (ready, recoverable-error, no-context) × 2 directions × 3 viewports` = 18 cells at `320×844`, `390×844`, and `1440×900`. Ready cells use positive category/closure fixtures and have zero invalid-response errors, console errors, aborted analytical requests, empty bodies, or false error states; no-context has zero API requests. Every cell records route/method/body/status/content-type/body-byte/JSON-shape evidence, accessibility tree, screenshots/visual invariants, console, network/disclosure, footer, request/bytes/concurrency/render/DOM/long-task metrics, and teardown. Every state preserves exactly one semantic in-flow footer with Version, Last update, and Release date; Preview/Not released or Unavailable values remain truthful with no footer effects. Positive and negative fixtures are synthetic only; real tenant traffic is forbidden.
