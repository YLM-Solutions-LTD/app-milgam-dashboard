# QC test-authoring evidence

- Batch: `event-436697-batch-5a6e325840280d32c0d0`
- App: `milgam-dashboard`
- Stage/cycle: `test-authoring` / 2
- Scope: T-501, T-502, T-503, T-504, T-505
- Frozen handled actions: 583618, 584366, 584470, 584539, 584565. Event-only 584566 excluded.
- Preview identity: no future controller-supplied URL/SHA/runtime stamp/timestamp; deferred to preview-review.
- Browser runtime: `/usr/local/bin/playwright`, Playwright 1.55.0, global root `/usr/local/lib/node_modules`; CommonJS package loaded from `/usr/local/lib/node_modules/@playwright/test/node_modules/playwright`.

## Inventory

The corrected configured inventory is in `inventory.txt`. Historical `.agents` test copies were excluded; no `site/tests/qc` or `site/tests/uat` paths were created.

## Exact commands and results

1. `cd /workspace/src/apps/milgam-dashboard/site && npm test` — PASS, 74/74, 0 failed, 0 skipped.
2. `cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs` — FAIL, 66/67, 1 failed, 0 skipped. Failure is `app-page-browser-matrix.test.mjs`.
3. `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs` — FAIL, 47/48, 1 failed, 0 skipped. Failure is the existing app-page browser matrix with the same synthetic analytical response problem.
4. `cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — PASS, 2/2, 0 failed, 0 skipped.
5. `SIMPLYVIBE_QC_ARTIFACT_DIR=/workspace/src/apps/milgam-dashboard/.agents/qc-tester/runs/event-436697-batch-5a6e325840280d32c0d0/test-authoring-2/browser-artifacts-pass node --test /workspace/src/apps/milgam-dashboard/tests/qc/app-page-browser-matrix.test.mjs` — FAIL, one test; all 18 cells launched with screenshots, but ready cells recorded empty analytical category/closure response bodies after local interception, console errors, and aborted requests. Error/no-context cells reached footer/accessibility/responsive checks.

## Coverage

The QC-owned runner uses the real packaged SDK/GuestBridge host fixture, synthetic postMessage context, synthetic current/permit/analytical API responses, one browser worker per cell, bounded timeouts, guaranteed context/browser teardown, footer checks in ready/error/no-context, visible 44px controls, tabs/heading accessibility, horizontal-overflow checks, RTL/LTR, 320/390/1440 widths, console/network capture, screenshots, DOM and long-task measurements. It created 54 screenshots across reruns under the current run only; reusable output is configurable via `SIMPLYVIBE_QC_ARTIFACT_DIR`.

## Stable findings

- `qc-app-rendered-browser-matrix-fails-synthetic-analytics-cycle2`: high severity, high confidence, T-504/T-505. Repro: run command 5. The actual app page loads through the real SDK/GuestBridge, but ready cells receive empty bodies for `POST /api/Entity/MilgamDashboardByCategory/Search` and/or `POST /api/Entity/MilgamDashboardClosureByCategory/Search`, producing `DashboardRequestError invalid-response`, console errors, and aborted requests. The required local rendered matrix is therefore not green.
- `uat-app-rendered-browser-matrix-fails-synthetic-analytics-cycle2`: high severity, high confidence, T-504/T-505. Repro: command 3. The existing UAT app-page matrix independently records the same 200/empty-body analytical failures.
- `qc-preview-identity-unavailable-cycle2`: high severity, high confidence, T-501/T-505, deferred to preview-review. No exact future preview URL/SHA/runtime identity/capture timestamp was supplied; this is not the local rejection cause.

Prior obsolete permit fixture finding is resolved by the fresh site result 74/74; no obsolete permit site test failure reproduced.
