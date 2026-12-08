# QC evidence

Local source was read-only at execution. Frozen scope is `T-501`–`T-505`, actions `[583618, 584366, 584470, 584539, 584565]`. No preview identity was supplied; preview binding is deferred.

## Inventory and commands

`inventory-at-execution.txt` was generated immediately before execution. It contains 14 site tests, 7 QC tests, 5 controller-run UAT tests under `tests/uat`, 1 site UAT test under `site/tests/uat`, and 1 controller harness test. No `*.test.cjs` or `*.spec.*` files were found.

- `cd /workspace/src/apps/milgam-dashboard/site && npm test` → exit 0, 74/74.
- `cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs` → exit 0, 66/66.
- `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs` → exit 1, 37/43; failures UAT-201, UAT-204, UAT-202, UAT-303, and both UAT-208 re-entry cases.
- `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` → exit 0, 2/2.

TAP outputs are `site-tests-attempt2.tap`, `qc-tests-attempt2.tap`, `uat-tests-attempt2.tap`, and `controller-harness-attempt2.tap`.

## Browser evidence

Installed runtime probe: `/usr/local/bin/playwright`, version 1.55.0; Chromium launched successfully. A local synthetic server probe rendered the app at RTL and LTR for 320×844, 390×844, 768×900, and 1440×900. All 8 captures had body scroll width equal to viewport width, exactly one release footer, two hidden inactive panels, named tabs, no console errors, and no failed local requests. JSON and screenshots are under `tmp/browser-matrix-attempt2/`; one screenshot was visually inspected at 320×844 RTL.

The full required stateful app-page matrix remains unsupported: the supplied controller harness exercises the real SDK/GuestBridge protocol and exact Navigate/revocation lifecycle, but does not host the actual app page with synthetic API routing. Therefore no local approval is claimed for full browser functional/accessibility/visual/performance coverage.

## Findings

- `uat-native-permit-fixture-legacy-contract-cycle1` (high/high): UAT-owned tests at `current-snapshot.uat.test.mjs:86-137`, `range-footer.uat.test.mjs:59-71`, and `verified-host-bridge.uat.test.mjs:173-238` still use the obsolete CurrentPermits/Items shape; native `permitsDashboard` validation rejects it. Reproducible in the UAT command; QC did not edit UAT files.
- `qc-app-rendered-browser-matrix-unavailable-local-v2` (high/high): required app-page browser verification is unavailable even though Playwright/Chromium and the protocol harness are available.

No real tenant, credentials, raw tenant data, provider/lifecycle API, Git, deployment, merge, source edit, shared edit, UAT edit, or preview action was used.
