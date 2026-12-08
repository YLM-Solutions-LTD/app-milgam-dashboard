# QC implementation-planning cycle 2

## Scope and constraints

This is remediation planning only for structure tasks `T-501` through `T-505`. The frozen action order is acknowledged exactly as `[583618, 584366, 584470]`:

- `583618`: review-only exact PR #11 commit `c807806975335af852890390c985f9fd1e8a3f04`; no source edit, merge, deployment, or release action.
- `584366`: duplicate reference to report `26545`; no independently evidenced requirement.
- `584470`: comment-driven equipment names/explanations/graphs and trustworthy approval missing/expired reconciliation.

The site, shared plan/task board, controller inputs, preview, and other role homes are read-only. This planning pass authors no executable tests and runs no full browser suite. It writes only this run folder and the QC tester memory. Workbook-dependent SLA, treatment classifications, and additional coverage metrics remain deferred.

## Baseline and current findings

The two cycle-2 fingerprints are one stale test-contract defect observed at two gates, not evidence that the product should regress to raw IDs:

- `uat-403-equipment-breakdown-raw-id-expectation-v1` — high/high, `T-502`, `T-505`. `tests/uat/three-dashboard.uat.test.mjs:44-52` expects `[["3",2]]` when no validated `EquipmentTypeName` exists; approved behavior is the explicit localized unknown label `סוג ציוד לא זמין` with the same population count.
- `qc-403-equipment-id-detail-assertion-v1` — high/high, `T-502`, `T-505`. QC is 65/65 in historical evidence, but the complete UAT gate remains 41/42 because of the same legacy raw-ID expectation.

These remain implementation/test-authoring work. They are not closed by source behavior or historical QC passes. The future owner may update only the stale UAT assertion and add/retain named-type and unknown-type coverage; it must not weaken `site/current-snapshot.js:83-104` validation or make `EquipmentTypeId` a user-facing fallback.

## Evidence boundary

No exact controller-supplied preview URL or runtime identity for commit `c807806975335af852890390c985f9fd1e8a3f04` is present in the supplied inputs. Therefore exact preview screenshots, delivered headers/asset digests, browser console/network, computed geometry, contrast, zoom, long-task/DOM budgets, stamped head equality, and deployed permissions are evidence gaps. They must be recorded as unavailable, never inferred from source or synthetic fixtures.

Later browser checks must be serial and bounded, use the actual packaged SimplyVibeClient/GuestBridge, and fulfill all host/API traffic through the intercepted trusted fixture origin `https://milgam.ylm.co.il/controller-host-fixture/`. No fake adapter, fake readiness, fake command path, tenant token, or real tenant/API traffic is permitted.

## Inventory and exact later commands

Immediately before execution, rediscover every `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` file with `rg --files` (or equivalent) over `site`, root `tests`, and the controller harness. Current read-only discovery is 13 site JS, 7 QC files (2 JS/5 MJS), 5 UAT MJS, and 1 harness MJS; no CJS/spec files. This count is not completion evidence.

Run these commands serially, with output captured under the later run’s evidence folder:

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs
node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

The test-authoring stage must separately report site, QC, UAT, and harness totals, skips, failures, and the discovered inventory. No wildcard is allowed to stand in for omitted extensions.

## Footer contract

Plan and later test `Version`, `Last update`, and `Release date` in every state and viewport: host-waiting, no-context, loading, ready, empty, stale, recoverable error, and terminal authorization. Preview must say `Preview` and `Not released`; absent or malformed metadata must say `Unavailable`. Values are controller-stamped and bidi-isolated; runtime clocks, API dates, event dates, refresh timestamps, and user values cannot substitute. Assert one semantic, in-flow, readable footer with no clipping in 320×844, 390×844, 768×1024, and 1440×900, LTR and RTL, including 200% zoom.

