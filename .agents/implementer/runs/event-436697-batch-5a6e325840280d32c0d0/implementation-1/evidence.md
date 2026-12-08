# Evidence — implementation cycle 1 attempt 1

## Scope

- App: `milgam-dashboard`
- Batch: `event-436697-batch-5a6e325840280d32c0d0`
- Tasks: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`
- Frozen actions acknowledged exactly: `[583618,584366,584470,584539,584565]`
- No deployment, merge, provider/lifecycle call, real tenant request, database/server work, or shared/other-role edit.

## Inventory

Inventory is recorded in `inventory.txt`: 13 site `.test.js`, 7 QC files (6 `.mjs`, 1 `.js`), and 5 UAT `.test.mjs` files. No configured `.test.cjs` or `.spec.*` files were discovered.

## Commands and results

1. `cd /workspace/src/apps/milgam-dashboard/site && npm test` — PASS, 74/74, 0 skipped.
2. `cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs` — 59/66 pass, 7 fail, 0 skipped. Failures are stale CurrentPermits/ValidCount fixture and request assertions plus one test-owned stale async fixture path.
3. `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs` — 37/43 pass, 6 fail, 0 skipped. Failures are stale CurrentPermits/ValidCount fixtures and bridge fixtures returning the superseded permit shape.
4. `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — PASS, 2/2, 0 skipped; real packaged SDK/GuestBridge handshake, Navigate, revocation, and new-session behavior.
5. Global probe: `command -v playwright` → `/usr/local/bin/playwright`; `playwright --version` → `1.55.0`; Chromium smoke with one worker, `320x844`, synthetic page, and `finally` teardown — PASS.

Focused native permit contract probe: valid response maps to `valid=4,total=7,approaching=1,expired=1,veryLate=0,missing=2,overdue=1`; missing date, missing series, and non-reconciling denominator all fail with `invalid-response`.

Syntax: `node --check site/*.js` — PASS.

## Changed files

- `site/constants.js`
- `site/api-client.js`
- `site/current-snapshot.js`
- `site/app.js`
- `site/tests/current-snapshot.test.js`
- `site/tests/ui-contract.test.js`

## Findings

- `obsolete-legacy-permit-transport-assertions-cycle2`: current QC/UAT role-owned tests still expect `POST /api/Entity/MilgamDashboardCurrentPermits/Search`, `ValidCount`, and legacy rows. The approved replacement is `GET /api/EventStatistics/permitsDashboard` with the documented charts/series and reconciliation. These assertions were not edited because those role homes/tests are read-only to this implementer.
- `qc-preview-identity-unavailable-event436697-v2`: no controller-published exact preview URL/candidate/head, runtime stamp, or capture timestamp was supplied; no preview or tenant claim is made.
- `performance-plan-equipment-approval-performance-budgets-undefined-v1`: no controller-approved numeric maxima were supplied, so performance is measured only as evidence, not approved.

## Handoff

Runtime implementation is ready for the controller’s fresh QC/UAT test-authoring reconciliation and later exact-preview review. Controller owns deployment, tenant verification, lifecycle, release, and completion state.
