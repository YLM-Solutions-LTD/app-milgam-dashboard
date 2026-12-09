# QC evidence

## Runtime

- `command -v playwright` => `/usr/local/bin/playwright`
- `playwright --version` => `Version 1.55.0`
- `npm root -g` => `/usr/local/lib/node_modules`
- Browser: packaged Playwright Chromium, headless, `--no-sandbox`, one test worker, each browser/context closed in `finally`.
- Host/API traffic: synthetic GuestBridge/postMessage and Playwright interception only; no real tenant token or data.

## Results

- Site package: 73 passed, 1 failed, 0 skipped. Command: `npm test` from `/workspace/src/apps/milgam-dashboard/site`.
- QC app-root: 69 passed, 0 failed, 0 skipped after QC-owned assertion/harness updates. Command: `SIMPLYVIBE_QC_ARTIFACT_DIR=/workspace/src/apps/milgam-dashboard/.agents/qc-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/test-authoring-2/qc-artifacts-final-2 node --test --test-concurrency=1 /workspace/src/apps/milgam-dashboard/tests/qc/*.test.js /workspace/src/apps/milgam-dashboard/tests/qc/*.test.mjs` from `/workspace/src/apps/milgam-dashboard`.
- UAT app-root: 49 passed, 1 failed, 0 skipped. Command: `node --test --test-concurrency=1 /workspace/src/apps/milgam-dashboard/tests/uat/*.test.mjs` from `/workspace/src/apps/milgam-dashboard`.
- Controller harness: 2 passed, 0 failed, 0 skipped. Command: `node --test --test-concurrency=1 /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` from `/workspace/.simplyvibe/input/controller-host-harness`.

## Browser evidence

- QC app-page matrix: 18/18 cells passed: ready, recoverable 500 error, and no-context × RTL/LTR × 320/390/1440.
- Ready cells were console/network clean; expected 500 browser/app error messages were classified by exact status/dataset, with visible recovery and retry.
- No-context cells made zero API calls; page asset requests are separate from API traffic.
- Six recoverable-error retry controls measured `72.453×44` CSS px in the final matrix: `qc-artifacts-final-2/matrix.json`; screenshots are in the same artifact directory.
- Maximum observed live DOM: 274; long tasks: 0 in matrix cells; footer, headings, semantic tabs, overflow, and visible control target checks passed.
- Observable in-flight synthetic 401: terminal revoked card rendered before re-entry, snapshot refresh disabled, sensitive stale data absent, exact 401 observed, no secret/error-body disclosure, footer present, generation 2 fresh re-entry recovered. Evidence: `qc-artifacts/revocation-debug.json` and the final QC test result.
- Silent detach was covered only by the real controller harness held-command/no-navigation and session-reentry tests; no terminal UI claim was made from silent detach.

## Current fingerprint disposition

- `uat-preview-observable-revocation-leaves-connecting-state-event436697-cycle1-attempt2-v1`: locally closed by real in-flight 401 evidence; terminal revoked state is visible before re-entry.
- `simplyvibe-preview-authorization-revocation-generic-waiting-state-v1`: locally closed by the same observable 401 case; no generic waiting/loading state remains.
- `ui-preview-revocation-terminal-state-missing-v1`: locally closed by terminal card, cleared sensitive data, disabled command, and re-entry evidence.
- `qc-preview-error-retry-touch-target-60x21-v1`: locally closed in the six-cell recoverable 500 matrix; all six retry targets are 72.453×44 CSS px.

## Local blockers

The configured site suite still asserts `status === "stale"` after terminal 401/403 at `/workspace/src/apps/milgam-dashboard/site/tests/current-snapshot.test.js:122`, while the current required behavior is `revoked`. The configured UAT suite also fails at `/workspace/src/apps/milgam-dashboard/tests/uat/current-snapshot.uat.test.mjs:249` because its 401 expectation conflicts with required sensitive-data clearing. These files are read-only to QC and were not changed.

Future exact preview URL/SHA/candidate/runtime binding was not supplied and is deferred to preview-review; it is not the cause of the local rejection.
