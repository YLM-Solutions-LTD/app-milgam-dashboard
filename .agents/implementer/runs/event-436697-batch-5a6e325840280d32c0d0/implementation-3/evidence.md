# Implementation cycle 3 evidence

## Scope and source contract

No new deployable file was required in this recheck. The current browser-only implementation already contains the approved remediation:

- `site/api-client.js:59-145` sends analytical POST searches and rejects successful responses unless they have `application/json`, parseable JSON, and an `Items` array with a safe non-negative integer `TotalCount`; empty, malformed, content-type, and schema-invalid bodies remain `invalid-response`.
- `site/constants.js:13-15,34-46` keeps the exact trusted host origin and native permit GET contract; no `CurrentPermits/Search` route was restored.
- `site/current-snapshot.js:52-75,116-149` preserves `EvaluationDate`, `Totals.Required`, the Requirements coverage/issues series, `InEffect` including approaching, overdue as `Expired + VeryLate`, separate `Missing`, and fail-closed reconciliation.
- `site/host-bootstrap.js:81-108,112-135` constructs the packaged `SimplyVibeClient`, registers handlers before `ready()`, validates the returned context, and supports fresh verification/revocation.
- `site/app.js:406-428` preserves exact `Navigate` `{Url: "#/Permits/Dashboard"}` behavior; `site/index.html:62-73` has one in-flow release footer outside state-dependent content.

The deterministic non-empty category/closure fixtures are present in the role-owned browser runners (`tests/qc/app-page-browser-matrix.test.mjs:26-33,90-102`; `tests/uat/app-page-browser.uat.test.mjs:42-49,76-82`). They were not edited in this implementer run because QC/UAT-owned tests are read-only for this role. The shared `tests/permit-fixture.mjs` was not edited.

## Inventory and runtime probe

The fresh inventory is `evidence/final/inventory-and-probe.txt`: 13 site tests, 8 QC tests, 7 UAT tests, and 1 controller harness test; no app-owned CJS/spec files. It records `command -v playwright` → `/usr/local/bin/playwright`, `playwright --version` → `Version 1.55.0`, `npm root -g` → `/usr/local/lib/node_modules`, and successful loading through the documented global Playwright require path.

All generated TAP, screenshots, and browser artifacts are under `evidence/final/` in this implementer run. No repository-root `test-results` or other role home was used. The Node Playwright runners use one browser worker where applicable and close contexts/browser in `finally`; the QC 18-cell rerun also passed independently under `/tmp/milgam-cycle3-recheck.3ufgln`.

## Exact sequential results

1. `cd /workspace/src/apps/milgam-dashboard/site && env UAT_EVIDENCE_DIR=<run>/evidence/final/site/uat-evidence SIMPLYVIBE_TEST_ARTIFACT_DIR=<run>/evidence/final/site/artifacts node --test tests/*.test.js` — **PASS 74/74**, 0 failed, 0 skipped. Full output: `evidence/final/site-npm-test.tap`.
2. `cd /workspace/src/apps/milgam-dashboard && env UAT_EVIDENCE_DIR=<run>/evidence/final/qc/uat-evidence SIMPLYVIBE_TEST_ARTIFACT_DIR=<run>/evidence/final/qc/artifacts SIMPLYVIBE_QC_ARTIFACT_DIR=<run>/evidence/final/qc/browser node --test tests/qc/*.test.js tests/qc/*.test.mjs` — **PASS 67/67**, 0 failed, 0 skipped. Full output: `evidence/final/qc-tests.tap`.
3. `cd /workspace/src/apps/milgam-dashboard && env UAT_EVIDENCE_DIR=<run>/evidence/final/uat/evidence SIMPLYVIBE_TEST_ARTIFACT_DIR=<run>/evidence/final/uat/artifacts UAT_RUN_DIR=<run>/evidence/final/uat/run node --test tests/uat/*.test.mjs` — **PASS 48/48**, 0 failed, 0 skipped. Full output: `evidence/final/uat-tests.tap`.
4. `cd /workspace/src/apps/milgam-dashboard && env UAT_EVIDENCE_DIR=<run>/evidence/final/harness/evidence SIMPLYVIBE_TEST_ARTIFACT_DIR=<run>/evidence/final/harness/artifacts node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — **PASS 2/2**, 0 failed, 0 skipped. Full output: `evidence/final/controller-harness.tap`.

The QC artifact `evidence/final/qc/browser/matrix.json` records 18/18 ready, recoverable-error, and no-context cells across RTL/LTR and 320/390/1440 widths. The UAT artifact `evidence/final/uat/run/evidence/browser-matrix/results.json` records 8 viewport cases plus no-context and forbidden-state checks with zero unexpected console errors. Ready cells now complete category and closure POSTs from non-empty JSON envelopes; no empty-body invalid-response occurs.

## Remediation fingerprints

- `qc-app-rendered-browser-matrix-fails-synthetic-analytics-cycle2` — **resolved locally**. Evidence: QC 67/67, `evidence/final/qc/browser/matrix.json`, and positive fixture definitions/route fulfillment at `tests/qc/app-page-browser-matrix.test.mjs:26-33,90-102`.
- `uat-local-app-page-category-closure-response-body-cycle2-v1` — **resolved locally**. Evidence: UAT 48/48, `evidence/final/uat/run/evidence/browser-matrix/results.json`, and positive fixture definitions/route fulfillment at `tests/uat/app-page-browser.uat.test.mjs:42-49,76-82`.
- `qc-preview-identity-unavailable-cycle2` — **deferred / open for preview-review**. No exact controller-supplied preview URL, candidate/head binding, runtime asset stamp, or capture timestamp was supplied. Synthetic local fixtures do not establish preview identity. Final preview review must bind all evidence to the exact new candidate before release claims.

The carried performance finding `performance-plan-equipment-approval-performance-budgets-undefined-v1` remains deferred because no controller-approved numeric maxima were supplied; measurements are recorded by the browser artifacts but are not classified against invented budgets.

## Historical assertions and boundaries

Obsolete external `CurrentPermits/Search` assertions remain historical in `tests/uat/current-snapshot.uat.test.mjs:86-137`, `tests/uat/range-footer.uat.test.mjs:59-71`, and `tests/uat/verified-host-bridge.uat.test.mjs:173-238`; the native GET contract is the replacement behavior. No legacy transport was restored. No deployment, merge, push, Git/.git edit, backend/API/database/OData work, lifecycle/provider call, tenant traffic, or controller completion claim was made.
