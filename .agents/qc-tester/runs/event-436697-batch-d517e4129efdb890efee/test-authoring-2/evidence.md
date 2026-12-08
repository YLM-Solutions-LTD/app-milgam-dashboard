# QC evidence

Batch: `event-436697-batch-d517e4129efdb890efee`  
App: `milgam-dashboard`  
Stage/cycle/attempt: `test-authoring-2 / 2 / 1`  
Tasks: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`  
Frozen handled actions: `[583618, 584366, 584470]`  
`includeDescription`: `false`

## Inventory

Rediscovered immediately before execution across all supported test/spec extensions:

- Site: 13 `*.test.js` files.
- QC: 7 files: 6 `*.test.mjs` and 1 `*.test.js`.
- UAT: 5 `*.test.mjs` files.
- Controller harness: 1 `*.test.mjs` file.
- No `*.test.cjs` or `*.spec.{js,mjs,cjs}` files.

Inventory files and count output: `inventory.txt`, `inventory-summary.txt`.

## Exact required commands

Final exact rerun artifacts are `site-tests-final.tap`, `qc-tests-final.tap`, `uat-tests-final.tap`, and `controller-harness-final.tap`.

1. `cd site && npm test` — PASS, 74/74, 0 failed, 0 skipped.
2. `node --test tests/qc/*.test.js tests/qc/*.test.mjs` — PASS, 66/66, 0 failed, 0 skipped.
3. `node --test tests/uat/*.test.mjs` — PASS, 43/43, 0 failed, 0 skipped.
4. `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — PASS, 2/2, 0 failed, 0 skipped.

Focused command: `node --test tests/qc/current-batch-qc.test.mjs` — PASS, 9/9, 0 failed, 0 skipped (`current-batch-qc.tap`).

All commands were run serially with synthetic fixtures and bounded process concurrency. No real tenant token, tenant data, provider/lifecycle API, deployment, merge, or Git operation was used.

## Remediation fingerprints

### `uat-403-equipment-breakdown-raw-id-expectation-v1`

Fresh QC coverage now supplies two rows with `EquipmentTypeId: 3` and no validated name at `tests/qc/current-batch-qc.test.mjs:58-68`, and requires exactly `[["סוג ציוד לא זמין", 2]]` while rejecting a raw-ID label. The implementation evidence is `site/equipment-breakdowns.js:23-35`, where only a supplied validated name enters the type dictionary and the fallback is the explicit unavailable label. The mapper keeps type-name validation and population integrity at `site/current-snapshot.js:83-104`.

The previously reported stale UAT expectation was observed once during the first full-glob invocation in `uat-tests.tap` at `tests/uat/three-dashboard.uat.test.mjs:44-52`, but the isolated file rerun passed 10/10 and the final exact full UAT rerun passed 43/43. It is not a reproducible current defect. The UAT source currently asserts no raw `9` label at line 58.

### `qc-403-equipment-id-detail-assertion-v1`

The QC-owned contract is independently protected by `tests/qc/current-batch-qc.test.mjs:58-68`; the full QC inventory passed 66/66. No QC test accepts a raw ID-only user-facing type label. This closes the deterministic local QC gate; it does not provide exact-preview browser evidence.

## Required checks and limitations

Synthetic source-level checks cover equipment naming/reconciliation, approval missing/expired/zero handling, footer truthfulness across states, host-origin authorization, revoked snapshot effects, lifecycle/SDK bridge behavior, responsive CSS contracts, and test inventory. The controller harness uses the supplied unmodified GuestBridge/SimplyVibeClient with locally intercepted synthetic traffic; it passed 2/2.

No exact controller-supplied preview URL, preview identity, browser target, or stamped delivered-head metadata was present in the supplied inputs. Therefore browser-only checks remain unavailable: 320/768/1440 computed layout, RTL/LTR visual rendering, keyboard/focus behavior, contrast/zoom, console/network capture, asset/header/CSP verification, and delivered release-footer values. These cannot be inferred from local tests.

Exact reproduction commands:

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```
