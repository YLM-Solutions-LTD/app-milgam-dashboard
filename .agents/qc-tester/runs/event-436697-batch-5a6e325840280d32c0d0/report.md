# QC test-authoring report

Verdict: **BLOCKED** for `T-501`–`T-505`.

Batch `event-436697-batch-5a6e325840280d32c0d0`; app `milgam-dashboard`; cycle 1; attempt 2. Handled actions: `[583618, 584366, 584470, 584539, 584565]`.

## Results

- Site: PASS, 74/74.
- QC: PASS, 66/66.
- UAT: FAIL, 37/43 (six failures, zero skips).
- Real-SDK controller host harness: PASS, 2/2.
- Browser structural probe: PASS, 8/8 RTL/LTR viewport captures at 320, 390, 768, and 1440 widths; one footer, no horizontal overflow, named tabs, no console errors, and no failed local requests. Evidence is in `tmp/browser-matrix-attempt2/`.
- Required full app-page browser matrix with real SDK context, synthetic API state transitions, accessibility-tree checks, and performance instrumentation: UNSUPPORTED, 1 required check. Chromium launch passed, but the supplied harness is protocol-level and provides no app-page fixture/command for this matrix.

Aggregate required counts: **179 pass, 6 fail, 0 skip, 1 unsupported**. The six UAT failures and unsupported required browser verification block local readiness. Missing future preview URL/SHA/identity is deferred to preview-review, not counted as a local failure.

## Stable findings

- `uat-native-permit-fixture-legacy-contract-cycle1` — high/high; `T-501`, `T-503`, `T-505`. Required UAT cases still construct `MilgamDashboardCurrentPermits/Search` / `Items` permit fixtures, while the frozen contract requires synthetic `GET /api/EventStatistics/permitsDashboard` with `EvaluationDate`, `Totals.Required`, coverage and issues series. Failures are in `tests/uat/current-snapshot.uat.test.mjs:86-106,110-127,130-137`, `tests/uat/range-footer.uat.test.mjs:59-71`, and `tests/uat/verified-host-bridge.uat.test.mjs:173-238`. UAT files are outside QC ownership and were not edited.
- `qc-app-rendered-browser-matrix-unavailable-local-v2` — high/high; `T-504`, `T-505`. Installed Playwright/Chromium and the local structural probe work, but no controller-provided app-page real-SDK browser fixture exists for the required stateful RTL/LTR functional, accessibility, visual, console/network, and performance matrix.

## Exact commands and outcomes

1. `cd /workspace/src/apps/milgam-dashboard/site && npm test` — exit 0; 74/74 pass.
2. `cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs` — exit 0; 66/66 pass.
3. `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs` — exit 1; 37 pass, 6 fail, 0 skipped. Failing cases: UAT-201, UAT-204, UAT-202, UAT-303, and two UAT-208 cases; errors are `permitsDashboard returned invalid data/response`.
4. `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — exit 0; 2/2 pass.

Fresh inventory: `inventory-at-execution.txt` records 14 site tests, 7 QC tests, 5 UAT tests, and 1 harness test; no `*.test.cjs` or `*.spec.*` files. Runtime probe: Playwright 1.55.0 at `/usr/local/bin/playwright`, global root `/usr/local/lib/node_modules`.

## Limitations

- All API and host data were synthetic; no real tenant, credentials, raw tenant payload, provider, lifecycle, deployment, Git, or preview action was used.
- No preview URL, candidate/SHA, runtime/asset stamp, or capture timestamp was supplied. Exact preview binding is deferred to preview-review.
- Source, shared plan/tasks, frozen inputs, UAT tests, shared fixtures, other role homes, and preview inputs were not modified.
