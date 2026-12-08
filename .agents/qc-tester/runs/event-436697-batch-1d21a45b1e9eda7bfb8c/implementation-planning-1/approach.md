# QC implementation-planning approach

Batch `event-436697-batch-1d21a45b1e9eda7bfb8c`; app `milgam-dashboard`; stage `implementation-planning`; cycle 1; attempt 1.

This is a read-only planning review. No application source, shared plan/tasks, repository tests, preview, provider, lifecycle state, Git state, or tenant traffic was changed or exercised. The seven frozen actions are acknowledged exactly in controller order: `[583618, 584366, 584470, 584539, 584565, 584658, 584665]`.

## Local inventory and authorized roots

- Deployable source is `/workspace/src/apps/milgam-dashboard/site/`; it is read-only for QC.
- Authorized QC test root is `/workspace/src/apps/milgam-dashboard/tests/qc/`.
- Authorized UAT root is `/workspace/src/apps/milgam-dashboard/tests/uat/`; QC does not write there.
- Controller harness is `/workspace/.simplyvibe/input/controller-host-harness/`; it is read-only.
- QC evidence for this run belongs only in this run directory. Reusable tests must receive a fresh artifact directory; no historical screenshots/traces are overwritten.
- Existing `site/tests/` is an existing source-owned suite. It is not a permitted QC write root and must not be recreated, expanded by QC, or used to justify a `site/tests` defect.

Discovered test/spec inventory at planning time:

- Site package: `site/tests/{api-client,current-snapshot,dashboard-data,dashboard-machine,data-mappers,date-range,host-bootstrap,host-context,host-services,pagination,release-footer,three-dashboard-shell,ui-contract}.test.js` (13 files).
- QC: `tests/qc/{app-page-analytics-negative,app-page-browser-matrix,current-batch-qc,operator-reentry-race,range-footer-qc,remediation-cycle-2,sdk-bridge-qc,three-dashboard-qc}.test.mjs` plus `snapshot-qc.test.js` (9 files).
- UAT: `tests/uat/{app-page-browser,current-snapshot,native-permits-workflows,range-footer,remediation-cycle-2,three-dashboard,verified-host-bridge}.uat.test.mjs` (7 files).
- Controller harness: `controller-host-harness/host-fixture.test.mjs` (1 file).

Before test-authoring, rediscover with:

```sh
find /workspace/src/apps/milgam-dashboard/site /workspace/src/apps/milgam-dashboard/tests /workspace/.simplyvibe/input/controller-host-harness -type f \( -name '*.test.js' -o -name '*.test.mjs' -o -name '*.test.cjs' -o -name '*.spec.js' -o -name '*.spec.mjs' -o -name '*.spec.cjs' \) -print | sort
```

## Later exact commands (not run in planning)

Run sequentially from the stated roots with one bounded worker and fresh run artifact directories:

```sh
cd /workspace/src/apps/milgam-dashboard/site && npm test
cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.uat.test.mjs
cd /workspace/.simplyvibe/input/controller-host-harness && node --test host-fixture.test.mjs
```

If a historical command says `site/tests`, resolve it to the existing site package command above; QC must not create `site/tests`. If Playwright module discovery is questioned, probe `command -v playwright`, `playwright --version`, `npm root -g`, and the README CommonJS path before classifying browser checks unavailable. Browser runs must use the supplied packaged SDK/GuestBridge, local interception at `https://milgam.ylm.co.il/controller-host-fixture/`, synthetic API fixtures, one browser worker, bounded timeouts, and `finally` teardown. No fake adapter, fake `ready()`, fake executor, real token, or real tenant request is permitted.

## Acceptance-traceable coverage

### T-501 — trusted candidate, SDK, API boundary

Author/execute checks for exact seven-action trace and identity separation; static trusted origin `https://milgam.ylm.co.il`; native route `#/Permits/Dashboard`; event/equipment `POST` Search with byte-exact `{}`; permits `GET /api/EventStatistics/permitsDashboard`; real SDK handshake/Ready, session rotation, disposal, source/origin/context/session rejection, stale generation rejection, and exact one Navigate effect per authorized activation. Verify no request/host command before trusted context or after terminal revocation. Preview URL/SHA, candidate/head, runtime/asset stamp, and capture time remain deferred until controller publication.

### T-502 — equipment facts and breakdowns

Use named, unnamed, duplicate, conflicting, invalid, incomplete, active/inactive, null/date, hostile-label, zero, and 10,000-row fixtures. Assert validated names or localized unknown only; no raw `EquipmentTypeId`, invented treatment classification, or truncated total. Reconcile graph/table/text, title/units/population/date/timezone, empty/unavailable/incomplete semantics, bounded pagination/rendering, <=2,000 live DOM nodes, <=10 MiB and <=10,000 rows per endpoint, <=2,000 ms post-final-response render, and no task >250 ms.

### T-503 — native permit contract

Use valid, all-missing, approaching, expired, very-late, mixed, keyed-zero, zero-denominator, duplicate-key, missing-series, malformed, contradictory, 401, 403, stale, revocation, and re-entry fixtures. Require `EvaluationDate`, `Totals.Required`, `CoverageGauge` (`InEffect`, `Uncovered`) and `IssuesGauge` (`ApproachingExpiration`, `Expired`, `VeryLate`, `Missing`); assert `InEffect` includes approaching, overdue is Expired+VeryLate, Missing stays separate, and buckets reconcile. HTTP error stimuli must assert exact request/status, visible recoverable state, disabled unauthorized actions, and must not treat the expected browser Failed-to-load-resource message as an app defect. Held command after silent detach must yield zero navigation; only a real `SimplyVibe.AuthorizationRevoked` event or actual in-flight 401/403 may assert terminal revoked UI.

### T-504 — lifecycle, responsive, accessibility, footer

Cover host-waiting, no-context, loading, ready, empty, stale-with-last-good-data, recoverable error, and terminal revoked states; refresh, retry, double activation, delayed/out-of-order responses, hidden panels, re-entry, old-generation callbacks, cancellation, and disposal rejection. Assert terminal revocation clears sensitive stale data, disables commands, removes connected/loading labels, cancels/ignores pending reads, and re-entry creates a fresh generation. Run the 18-cell matrix: ready/recoverable-error/no-context × RTL/LTR × `320x844`, `390x844`, `1440x900`. Each cell records visual screenshot, accessibility names/headings/focus/contrast/44px targets, zero horizontal overflow, console/pageerror/unhandled rejection, expected network/status, footer, DOM/render/long-task metrics. Every state has exactly one in-flow footer with Version, Last update, Release date; preview is Preview/Not released, malformed/local metadata is Unavailable, and no footer network/auth/host effects.

### T-505 — complete local gates and preview handoff

Record resolved inventory, cwd, exact command, pass/fail/skip/unsupported result, output artifact, and ownership for all four commands. Add/retain browser harness coverage in `tests/qc` only, with configurable `SIMPLYVIBE_QC_ARTIFACT_DIR` defaulting to a fresh temp directory. Cover synthetic `application/json` non-empty `Items` envelopes, integer `TotalCount`, empty/malformed/schema-invalid/HTTP 400/401/403/500/abort/timeout cases, secret redaction, unexpected traffic rejection, and expected error-path browser resource failures. At preview-review, require the exact controller URL and reviewed candidate/head/SHA, asset/runtime stamp, capture time, and task binding; local approval can never substitute for that review.

## Responsive/accessibility/performance matrix

Directions: RTL and LTR. Viewports: 320x844, 390x844, 1440x900. States: ready, recoverable error, no-context; additionally exercise loading, empty, stale, and revoked in targeted state tests. Assertions include no horizontal overflow, readable bidi-isolated footer, ordinary vertical document flow, no clipping/overlap, keyboard traversal and focus restoration, semantic labels/headings, chart alternatives, visible focus, contrast, zoom/wrapping, touch targets >=44px, one footer, <=8 concurrent requests, endpoint single-flight, zero unauthorized calls, <=10 MiB/10,000 rows, <=2,000 DOM nodes, <=2,000 ms render after final response, and no task >250 ms.

## Baseline requirements, not completed fixes

The accepted implementer evidence reports the category/closure zero-byte response failure and undefined performance-budget measurement as open. They remain later implementation/test-authoring blockers under T-504/T-505. Existing historical reports and findings remain provenance only; no prior pass is reused as current evidence. Planning itself executes no suite and claims no local or preview behavior.
