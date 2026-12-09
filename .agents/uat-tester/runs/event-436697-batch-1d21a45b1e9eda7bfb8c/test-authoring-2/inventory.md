# UAT test-authoring inventory

Batch: `event-436697-batch-1d21a45b1e9eda7bfb8c`  
App: `milgam-dashboard`  
Stage: `test-authoring`, cycle 2, attempt 1  
Repository root: `/workspace`  
Authorized UAT test root: `/workspace/src/apps/milgam-dashboard/tests/uat`  
Current evidence root: `/workspace/src/apps/milgam-dashboard/.agents/uat-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/test-authoring-2`

Playwright discovery: `/usr/local/bin/playwright`, version `1.55.0`; global npm root `/usr/local/lib/node_modules`.

Discovered suites:

- Site: 14 `site/tests/*.test.js` files, executed by the site package script.
- App UAT: 8 `tests/uat/*.{test.mjs,uat.test.mjs}` files plus role-owned native fixture helper.
- App QC: 8 `tests/qc/*.test.mjs` and 2 `tests/qc/*.test.js` files.
- Controller harness: `/workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs`.

All browser runs used one worker, synthetic intercepted host/API responses, the packaged SDK/GuestBridge, bounded timeouts, and `finally` teardown. No real tenant token/data, deployment, Git, lifecycle API, or provider write was used.

The UAT browser harness produced fresh current-run screenshots and JSON under `evidence-final-rerun/evidence/browser-matrix/` and `evidence-final-rerun/evidence/browser-negative/`.

Commands and results:

1. cwd `/workspace/src/apps/milgam-dashboard/site`; `npm test` — **FAIL**, 73 passed / 1 failed / 74 total. Failure: `site/tests/current-snapshot.test.js:112`, expected `stale`, observed `revoked` for terminal 401/403.
2. cwd `/workspace/src/apps/milgam-dashboard`; `UAT_RUN_DIR=/workspace/src/apps/milgam-dashboard/.agents/uat-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/test-authoring-2/evidence-final-rerun node --test --test-concurrency=1 tests/uat/*.test.mjs` — **PASS**, 50 passed / 0 failed.
3. cwd `/workspace/src/apps/milgam-dashboard`; `node --test --test-concurrency=1 tests/qc/*.test.mjs tests/qc/*.test.js` — **FAIL**, 66 passed / 3 failed / 69 total. Failures include the in-flight 401 terminal UI case and two stale QC assertions expecting `stale` instead of `revoked`.
4. cwd `/workspace/.simplyvibe/input/controller-host-harness`; `node --test --test-concurrency=1 host-fixture.test.mjs` — **PASS**, 2 passed / 0 failed.

The historical site-relative commands were corrected to the actual repository-root suite locations above; no forbidden `site/tests` directory was created.
