# UAT evidence — test-authoring cycle 2

Verdict: `reject`

Scope: controller-supplied `event-436697-batch-5a6e325840280d32c0d0`, app `milgam-dashboard`, stage `test-authoring`, cycle 2. Preview URL/SHA was not supplied and remains deferred to `preview-review`.

## Traceability and authored coverage

- `UAT-BROWSER-001` → `T-501,T-502,T-503,T-504,T-505`: trusted-origin app entry, real SDK/GuestBridge bootstrap, synthetic current events/equipment/native permit APIs, equipment/permit UI entry, footer, console/network, and responsive matrix.
- `UAT-BROWSER-002` → `T-501,T-503,T-504,T-505`: no-context timeout, 403 authorization failure, footer persistence, and recovery-state observability.
- `UAT-BROWSER-003` → `T-501,T-504,T-505`: LTR/RTL, `320×844`, `390×844`, `768×900`, `1440×900`, overflow and screenshot evidence.

Authored runner: [app-page-browser.uat.test.mjs](/workspace/src/apps/milgam-dashboard/tests/uat/app-page-browser.uat.test.mjs). It uses the packaged SDK/GuestBridge, synthetic postMessage context, locally intercepted synthetic API fixtures, one Playwright browser, bounded waits, and guaranteed teardown. It writes only this run’s screenshots/results under `evidence/browser-matrix/`.

## Exact inventory commands and results

- `cd /workspace/src/apps/milgam-dashboard/site && timeout 120s npm test` — **74/74 pass**, exit 0. Output: `site-test.log`.
- `cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs` — **66/67 pass, 1 fail**, exit 1. Output: `qc-test.log`.
- `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs` — **47/48 pass, 1 fail**, exit 1. Output: `uat-test.log`.
- `cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — **2/2 pass**, exit 0. Output: `controller-harness.log`.
- `command -v playwright` → `/usr/local/bin/playwright`; `playwright --version` → `Version 1.55.0`; `npm root -g` → `/usr/local/lib/node_modules`. Output: `inventory-browser.txt`.
- Inventory: `test-inventory.txt` records 30 applicable test/fixture files. No `site/tests` path was invented or used for QC/UAT.

## Stable finding

`uat-local-app-page-category-closure-response-body-cycle2-v1` — **high / high**, tasks `T-504,T-505` (also affects the configured QC gate). In the real app-page harness, intercepted `POST /api/Entity/MilgamDashboardByCategory/Search` and `POST /api/Entity/MilgamDashboardClosureByCategory/Search` are fulfilled locally with HTTP 200 synthetic JSON, but the app’s `api-client.js` reads both response bodies as empty (`bodyBytes: 0`) and enters recoverable invalid-response state. This produces console errors and prevents the required clean stateful ready matrix. Reproduction: `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/app-page-browser.uat.test.mjs`; full output: `inventory-browser.txt`, screenshots/results: `evidence/browser-matrix/`.

The failure is deterministic in this run and is not treated as a preview-identity issue. Exact preview verification is still required later against the controller-authorized candidate.

## Limitations

- No tenant token, real tenant traffic, provider/lifecycle API, Git, source, shared fixture, deployment, or production write was used.
- Local app-page browser execution is available and launched; it is not marked unsupported. The blocker is the observed synthetic response-body failure.
- The controller harness protocol cases pass, but protocol-only success does not replace the failed app-rendered matrix.
