# QC evidence

Batch: `event-436697-batch-d517e4129efdb890efee`  
App: `milgam-dashboard`  
Stage/cycle/attempt: `test-authoring-1 / 1 / 1`  
Tasks: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`  
Frozen handled actions: `[583618, 584366, 584470]`  
`includeDescription`: `false`

## Inventory

Discovered immediately before execution with `find` over all supported extensions:

- Site: 13 `*.test.js` files.
- QC: 2 `*.test.js` and 5 `*.test.mjs` files, including `tests/qc/current-batch-qc.test.mjs` authored for this batch.
- UAT: 5 `*.test.mjs` files.
- Controller harness: 1 `*.test.mjs` file.
- CJS/spec files: none.

The shared plan's inventory (12 site, 5 QC, 4 UAT, 1 harness) was stale; the executed globs include the discovered files.

## Exact commands and results

1. `cd /workspace/src/apps/milgam-dashboard/site && npm test` — PASS, 74/74, 0 skipped. Output: `site-tests.tap`.
2. `node --test tests/qc/*.test.js tests/qc/*.test.mjs` — PASS, 65/65, 0 skipped. Output: `qc-tests.tap`.
3. `node --test tests/uat/*.test.mjs` — FAIL, 41/42, 1 failed, 0 skipped. Output: `uat-tests.tap`.
4. `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — PASS, 2/2, 0 skipped. Output: `controller-harness.tap`.

Focused authored check: `node --test tests/qc/current-batch-qc.test.mjs` — PASS, 8/8, 0 skipped. It covers frozen action order, equipment names/unknowns/reconciliation, approval missing/expired/zero/invalid cases, footer/state contracts, synthetic source/origin/API isolation, and revoked stale-state retry blocking.

## Failure

`UAT-403-equipment-breakdown-raw-id-expectation-v1` — severity medium, confidence high, tasks T-502/T-505.

Reproduction: run command 3; `tests/uat/three-dashboard.uat.test.mjs:44-52` supplies two rows with `EquipmentTypeId: 3` and no validated `EquipmentTypeName`, then asserts the type group is `[["3", 2]]`. Actual result is `[["סוג ציוד לא זמין", 2]]`.

Expected under current plan: no raw ID-only user-facing label; explicit unknown/unavailable label when a validated name is absent. The current QC test and source behavior satisfy that contract, but the complete configured UAT suite remains red until the stale expectation is reconciled by the owning test/controller workflow. No source or UAT test was modified by this role.

## Actual SDK/GuestBridge evidence

The controller harness and `tests/qc/sdk-bridge-qc.test.mjs` use the supplied packaged SDK/GuestBridge with locally intercepted synthetic traffic. Handshake, exact `Navigate` to `#/Permits/Dashboard`, revocation of old pending commands, and fresh session recovery passed. No adapter, fake readiness, fake command path, tenant token, or real tenant/API traffic was used.

## Unverified limitations

- No controller-supplied exact preview URL/identity was provided for commit `c807806975335af852890390c985f9fd1e8a3f04`; exact preview screenshots, computed geometry, visual contrast, browser console/network, delivered headers, stamped-head equality, and browser performance remain unverified.
- Synthetic host permissions do not prove deployed tenant permissions.
- Workbook-dependent SLA, treatment classifications, and additional coverage metrics remain deferred.
- No release, deployment, merge, provider, lifecycle, or controller completion action was performed.
