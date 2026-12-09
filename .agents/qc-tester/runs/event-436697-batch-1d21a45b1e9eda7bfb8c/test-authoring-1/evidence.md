# QC test-authoring evidence

Scope: `event-436697-batch-1d21a45b1e9eda7bfb8c`, app `milgam-dashboard`, stage `test-authoring`, cycle 1, process attempt 2. Structure tasks: `T-501`–`T-505`. Frozen actions, exact order: `[583618,584366,584470,584539,584565,584658,584665]`.

## Authorized paths and inventory

- Executable QC root: `/workspace/src/apps/milgam-dashboard/tests/qc` (resolved with `realpath`).
- Current evidence root: `/workspace/src/apps/milgam-dashboard/.agents/qc-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/test-authoring-1` (resolved with `realpath`).
- Fresh supported test/spec inventory: `inventory-fresh.txt`; 32 discovered files in the repository/harness roots, comprising 13 site tests, 10 QC tests, 7 UAT tests, and 1 supplied controller harness test. The broad scan also found one historical other-role test under `.agents`; it was not part of the configured app suites and was not executed.
- No `site/tests/qc`, `site/tests/uat`, or other unauthorized test root was created.
- Browser runtime: `/usr/local/bin/playwright`, version 1.55.0; packaged Playwright/Chromium loaded through the controller README CommonJS path.

## Exact commands and final results

- CWD `/workspace/src/apps/milgam-dashboard/site`: `node --test --test-concurrency=1 tests/*.test.js` — PASS, 74 passed, 0 failed, 0 skipped, 0 cancelled.
- CWD `/workspace/src/apps/milgam-dashboard`: `node --test --test-concurrency=1 tests/qc/*.test.js tests/qc/*.test.mjs` — PASS, 69 passed, 0 failed, 0 skipped, 0 cancelled.
- CWD `/workspace/src/apps/milgam-dashboard`: `node --test --test-concurrency=1 tests/uat/*.test.mjs` — PASS, 50 passed, 0 failed, 0 skipped, 0 cancelled.
- CWD `/workspace/.simplyvibe/input/controller-host-harness`: `node --test --test-concurrency=1 host-fixture.test.mjs` — PASS, 2 passed, 0 failed, 0 skipped, 0 cancelled.

## Browser evidence

- `app-page-browser-matrix.test.mjs` — PASS, 18/18 cells: ready/error/no-context × RTL/LTR × 320×844, 390×844, 1440×844. Used real packaged SDK/GuestBridge, synthetic trusted postMessage context, locally intercepted synthetic APIs, one browser worker per cell, and `finally` teardown. Fresh matrix: `browser-artifacts-fresh/matrix/matrix.json`; screenshots are in the same folder. Maximum observed DOM was 274, long tasks 0. Expected error stimuli were the only captured 401 console/resource failures.
- `app-page-analytics-negative.test.mjs` — PASS, 12/12 category/closure cases: positive, empty, malformed, schema-invalid, HTTP 500, and abort. Positive responses were non-empty `application/json`; invalid cases stayed non-ready and exposed no fixture response body. Fresh results: `browser-artifacts-fresh/analytics/analytics-negative.json`.
- `app-page-revocation.test.mjs` — PASS, 1/1. A delayed synthetic `401` on an in-flight current-events request produced the terminal authorization UI before re-entry, disabled refresh, retained one footer, made no secret visible, and real GuestBridge re-entry reached ready state at generation 2. Fresh results/screenshot: `browser-artifacts-fresh/revocation/revocation.json` and `browser-artifacts-fresh/revocation/revocation-reentry-390-ltr.png`.
- Expected HTTP-error browser messages and cancellation of in-flight requests were classified only in their exact injected cases. Ready/no-context cells remained clean; no unexpected page errors, secret leakage, or unexpected network traffic were observed.

## Verdict boundary

Final local counts are 195 suite assertions (74 site + 69 QC + 50 UAT + 2 controller harness), with 0 failed, 0 skipped, and 0 cancelled. Dedicated fresh browser evidence adds 18 matrix cells, 12 analytical scenarios, and 1 revocation scenario, all passed. Preview URL/SHA/candidate binding, runtime/asset stamp, and capture timestamp were unavailable and are deferred to controller-owned `preview-review`; this is not a local blocker and is not preview/release approval.
