# QC test-authoring evidence — cycle 1 attempt 1

Scope: `event-436697-batch-5a6e325840280d32c0d0`, app `milgam-dashboard`, tasks `T-501`–`T-505`, frozen actions `[583618, 584366, 584470, 584539, 584565]`. Action `584566` is excluded. Inputs and application source were read-only.

## Inventory

Fresh absolute inventory immediately before execution: 13 site `*.test.js`, 7 QC files (1 `*.test.js`, 6 `*.test.mjs`), 6 UAT `*.test.mjs`, and 1 controller harness `*.test.mjs`. No `*.test.cjs` or `*.spec.{js,mjs,cjs}` files. Historical files under `.agents/` were not configured test inventory and were not executed.

## Browser runtime and checks

Exact probe from the supplied harness README:

`command -v playwright` → `/usr/local/bin/playwright`; `playwright --version` → `Version 1.55.0`; `npm root -g` → `/usr/local/lib/node_modules`; CommonJS Chromium smoke check → pass (`local browser smoke check`), with `finally` teardown.

The current run’s local structural browser evidence covers 8/8 synthetic RTL/LTR captures at 320×844, 390×844, 768×900, and 1440×900: one footer, no page overflow, named tabs, inactive panels hidden, no console errors, and no failed local requests. Evidence: `tmp/browser-matrix-attempt2/browser-matrix-attempt2.json` and its 8 PNGs.

The required full app-page real-SDK browser matrix remains unsupported: the supplied harness is protocol-level and does not provide an app-page fixture/command for stateful synthetic API routing, accessibility-tree inspection, visual assertions, console/network capture, or performance instrumentation. Chromium availability was verified first; this is a harness capability limitation, not a browser launch failure.

## Exact commands and results

1. `cd /workspace/src/apps/milgam-dashboard/site && npm test` — exit 0; 74/74 pass, 0 fail, 0 skipped.
2. `cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs` — exit 0; 66/66 pass, 0 fail, 0 skipped.
3. `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs` — exit 1; 41 pass, 6 fail, 0 skipped. Failed cases: UAT-201, UAT-204, UAT-202, UAT-303, and two UAT-208 re-entry cases.
4. `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — exit 0; 2/2 pass, 0 fail, 0 skipped.

Aggregate: 183 pass, 6 fail, 0 skipped, 1 unsupported required browser check.

## Reproducible findings

- `uat-native-permit-fixture-legacy-contract-cycle1` — high severity, high confidence; tasks `T-501`, `T-503`, `T-505`. UAT-owned files still construct `MilgamDashboardCurrentPermits/Search` and `Items` permit fixtures at `tests/uat/current-snapshot.uat.test.mjs:86-137`, `tests/uat/range-footer.uat.test.mjs:59-71`, and `tests/uat/verified-host-bridge.uat.test.mjs:173-238`. The frozen contract requires synthetic `GET /api/EventStatistics/permitsDashboard` with `EvaluationDate`, `Totals.Required`, coverage and issues series. The current source rejects the legacy shape as `permitsDashboard returned invalid data`. QC did not edit UAT files.
- `qc-app-rendered-browser-matrix-unavailable-local-v2` — high severity, high confidence; tasks `T-504`, `T-505`. Real browser runtime and real SDK/GuestBridge protocol tests pass, but the controller harness does not host the application page for the required stateful browser matrix.

Preview URL/SHA, runtime/asset stamp, and capture time were not supplied; exact preview binding is deferred to preview-review and is not counted as a local failure. No tenant token/data, provider/lifecycle API, Git, deployment, merge, source, shared, UAT, or other-role mutation was used.

