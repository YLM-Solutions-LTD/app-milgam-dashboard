# QC test-authoring plan

- Scope: event-436697-batch-1d21a45b1e9eda7bfb8c, `milgam-dashboard`, QC, cycle 1, process attempt 2.
- Tasks: `T-501`, `T-502`, `T-503`, `T-504`, `T-505` only.
- Frozen actions, exact order: `583618, 584366, 584470, 584539, 584565, 584658, 584665`.
- Authorized executable root: `/workspace/src/apps/milgam-dashboard/tests/qc`; current evidence root is this run directory.

Checks to execute: discover `.js/.mjs/.cjs/.ts/.tsx` tests/specs in site, QC, UAT and supplied host harness; run site, QC, UAT and host-harness suites serially with one worker; run the QC real-SDK app-page browser harness against synthetic host/API fixtures for ready, recoverable 401/403, no-context, loading/footer, observable revocation and re-entry states in RTL/LTR at 320x844, 390x844 and 1440x900; assert accessibility, visual geometry, console/network/privacy, navigation/lifecycle, and registered performance budgets; always close browser/context/server in `finally`.

The exact future preview URL/SHA/candidate identity is intentionally deferred to preview-review and is not a local blocker.

Fresh execution note: browser artifacts for this controller-scoped execution use `browser-artifacts-fresh/` under this run; one browser process/test worker and bounded teardown are required.
