# QC evidence — test-authoring cycle 3

## Scope and identity

- Batch: `event-436697-batch-5a6e325840280d32c0d0`
- App: `milgam-dashboard`
- Stage/cycle: `test-authoring-3`, cycle 3
- Plan revision: 10
- Tasks: T-501, T-502, T-503, T-504, T-505
- Frozen handled actions: `[583618, 584366, 584470, 584539, 584565]`; 584566 excluded.
- Runtime: Node.js v20.20.2; Playwright 1.55.0; global package root `/usr/local/lib/node_modules`; Chromium launched headless with one browser worker and `--no-sandbox`.
- Fixtures: synthetic postMessage through the packaged `SimplyVibeClient`/GuestBridge, local app assets, and intercepted synthetic API responses only. No tenant credentials, tokens, provider, lifecycle, or Git calls.

## Commands and results

1. `cd /workspace/src/apps/milgam-dashboard/site && npm test` — PASS, 74/74, 0 failed, 0 skipped.
2. `cd /workspace/src/apps/milgam-dashboard && SIMPLYVIBE_QC_ARTIFACT_DIR=/workspace/src/apps/milgam-dashboard/.agents/qc-tester/runs/event-436697-batch-5a6e325840280d32c0d0/test-authoring-3/browser-artifacts node --test tests/qc/*.test.js tests/qc/*.test.mjs` — PASS, 68/68, 0 failed, 0 skipped.
3. `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs` — PASS, 49/49, 0 failed, 0 skipped.
4. `cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — PASS, 2/2, 0 failed, 0 skipped.

Runtime probes: `command -v playwright` → `/usr/local/bin/playwright`; `playwright --version` → `Version 1.55.0`; `npm root -g` → `/usr/local/lib/node_modules`; `site/tests` was already present and was not created.

## App-page evidence

- `browser-artifacts/matrix.json` records all 18 required cells: ready/recoverable-error/no-context × RTL/LTR × 320×844/390×844/1440×900.
- All 6 ready cells: 29 requests, 0 console errors, 0 failed requests, 274 DOM elements, 0 long tasks.
- All 6 no-context cells: 20 local document requests, 0 API requests, 0 console errors, 0 failed requests, 79 DOM elements. The 1440 LTR cell observed one buffered long-task entry; the check passed its recorded budget.
- All 6 recoverable-error cells: visible error/recovery state and footer; 401 responses produced only the expected browser resource failures/handled app error stimuli. No unexpected traffic or uncaught exception was reported.
- Every matrix cell asserted footer Version, Last update, Release date, one active tab, headings/named tabs, 44px visible buttons, no horizontal overflow, and screenshot capture. Screenshots are under `browser-artifacts/` and are unique to this run.

The added `tests/qc/app-page-analytics-negative.test.mjs` ran 12 app-page scenarios with one browser and fresh contexts: category and closure each covered positive non-empty `application/json` `Items` envelopes, empty 200, malformed JSON 200, schema-invalid JSON 200, HTTP 500 JSON, and exact endpoint abort. Positive bodies were observed with non-zero bytes; invalid cases produced visible recoverable error state, expected status/cancellation evidence, zero page errors, and no synthetic error-body leakage.

Existing QC/UAT suites additionally covered authorization/isolation, stale/late responses, pagination/detail bounds, native permit response/counting, equipment identity and deduplication, footer states, keyboard/accessibility contracts, RTL/LTR responsive contracts, CSP/privacy/network restrictions, request/render/DOM/performance budgets, and real GuestBridge handshake/revocation/re-entry.

## Finding disposition

- `qc-app-rendered-browser-matrix-fails-synthetic-analytics-cycle2`: not reproduced; the fresh app-page positive and negative analytical body tests pass.
- `uat-local-app-page-category-closure-response-body-cycle2-v1`: not reproduced in the fresh required UAT suite and QC browser fixtures.
- `qc-preview-identity-unavailable-cycle2`: deferred by controller contract. No future preview URL/SHA, candidate binding, runtime/asset stamp, or capture timestamp was supplied. This is not a local-stage blocker and no preview identity was fabricated.

No new stable local finding. Historical screenshots/traces were not overwritten.
