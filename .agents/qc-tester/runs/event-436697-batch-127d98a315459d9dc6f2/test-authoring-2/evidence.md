# QC evidence — event-436697-batch-127d98a315459d9dc6f2 / test-authoring / cycle 2 / attempt 2

## Scope

- Role: qc-tester; tasks: T-501, T-502, T-503, T-504, T-505.
- Frozen actions acknowledged in order: 583618, 584366, 584470, 584539.
- 584539 is operative and supersedes the historical PR #11 review input. Workbook-dependent metrics remain deferred.
- No source/site/shared/other-role edits, Git/provider/lifecycle calls, tenant credentials, tenant traffic, deployment, or preview access.

## Inventory

`inventory.txt` records the exact discovery. Counts: 13 site `.test.js`, 7 QC tests (1 `.test.js`, 6 `.test.mjs`), 5 UAT `.test.mjs`, 1 controller harness `.test.mjs`; no `.test.cjs` or `.spec.*` files.

## Exact commands and results

1. `cd /workspace/src/apps/milgam-dashboard/site && npm test` — **FAIL**, 73/74 pass, 1 fail, 0 skipped. Failure: `site/tests/current-snapshot.test.js:19-35`, obsolete fixture expects the removed GET `/api/EventStatistics/permitsDashboard` chart contract; current source correctly rejects it as invalid current-permits data.
2. `cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs` — **PASS**, 66/66, 0 failed, 0 skipped.
3. `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs` — **PASS**, 43/43, 0 failed, 0 skipped.
4. `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — **PASS**, 2/2, 0 failed, 0 skipped.

Logs: `site-tests.tap`, `qc-tests.tap`, `uat-tests.tap`, `controller-harness.tap`.

## Rendered synthetic browser check

Command is captured in `browser-synthetic.log` via the run-local Playwright probe. It used `/usr/local/lib/node_modules/@playwright/test/node_modules/playwright`, Chromium headless, one worker, 390×844, controller-host fixture routes, actual vendor SimplyVibeClient/GuestBridge, synthetic postMessage only, and `finally` browser teardown. Result: pass, one exact Navigate effect, zero page errors, zero API traffic. This verifies the SDK/host lifecycle seam only; it does not verify the app’s rendered browser matrix.

## Stable findings and limitations

- `qc-site-current-snapshot-obsolete-permit-fixture-v1` — high / high-confidence / T-501,T-503,T-505. Required configured site suite fails at the exact reproduction above because an immutable site test still asserts the superseded GET/chart permit fixture. This is a local gate failure; no source or site test was changed by QC.
- `qc-app-rendered-browser-matrix-unavailable-local-v1` — high / high-confidence / T-504,T-505. No complete local browser execution of the app at 320×844, 390×844, 768px, and 1440×900 in RTL/LTR with all states, footer, accessibility, console/network, and visual evidence was completed. The real-SDK synthetic browser probe is not a substitute.
- `qc-preview-identity-unavailable-cycle2` — high / high-confidence / T-501,T-505. Exact controller-supplied future preview URL/SHA/runtime identity is absent. This is deferred to preview-review, not a local-stage blocker.

## Evidence files

- [plan.md](./plan.md)
- [inventory.txt](./inventory.txt)
- [site-tests.tap](./site-tests.tap)
- [qc-tests.tap](./qc-tests.tap)
- [uat-tests.tap](./uat-tests.tap)
- [controller-harness.tap](./controller-harness.tap)
- [browser-synthetic.log](./browser-synthetic.log)

## Verdict

`reject` for local test-authoring readiness. QC/UAT/harness and the real-SDK synthetic browser seam pass, but the required site suite fails and the required complete app-rendered browser verification is unavailable. Preview identity is deferred to preview-review and is not counted as the local rejection reason.
