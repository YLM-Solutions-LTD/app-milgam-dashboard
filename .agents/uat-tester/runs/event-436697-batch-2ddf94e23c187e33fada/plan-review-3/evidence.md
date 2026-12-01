# Plan-review cycle-3 evidence

## Inputs and fingerprint reconciliation

- Frozen action order is exactly `[583499]`; `includeDescription=false`. Shared plan/task board revision is 20 with `T-401`–`T-407`.
- `remediation-cycle-3.json` contains exactly `uat-plan-review-site-suite-xstate-module-missing-v1` mapped to `T-407`.
- That fingerprint is verified resolved on the current revision: `site/package.json` declares `xstate` 4.38.3, `site/package-lock.json` locks it, `site/tests/dashboard-machine.test.js` imports it, and the fresh complete site command passes 72/72. This is current evidence, not reliance on the earlier cycle.
- Revision 20 preserves the required actual SDK/GuestBridge, source/origin/session/API-destination negatives, numeric ceilings, exact request accounting, and truthful all-state footer requirements. The missing specification and report contracts remain explicit preconditions rather than invented data.

## Complete configured inventory

- Site: 12 `.test.js`.
- QC: 1 `.test.js` and 4 `.test.mjs`.
- UAT: 4 `.test.mjs`.
- Harness: 1 `.test.mjs`.
- No `.test.cjs` or `.spec.{js,mjs,cjs}` files exist. Historical `.agents/*/runs/` files were not treated as test roots.

## Fresh bounded commands and results (Node.js v20.20.2)

1. `cd /workspace/src/apps/milgam-dashboard/site && timeout 120s npm test` — exit 0; 72/72 pass, 0 skipped.
2. `cd /workspace/src/apps/milgam-dashboard && timeout 120s node --test tests/qc/*.test.js tests/qc/*.test.mjs` — exit 0; 49/49 pass, 0 skipped.
3. `cd /workspace/src/apps/milgam-dashboard && timeout 120s node --test tests/uat/*.test.mjs` — exit 0; 33/33 pass, 0 skipped.
4. `cd /workspace/src/apps/milgam-dashboard && timeout 120s node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — exit 0; 2/2 pass, 0 skipped.

Current footer verification is exact: `sha256sum site/assets/release-footer.css /home/codex/.codex/skills/simplylog-mini-app-builder/assets/release-footer.css` reports `a04263fd3ad1da0a36ea4ca010dd4700b6d3a32ec550dfcb9dea5c7fe3a0cab1` for both files. UAT-305 and UAT-309 therefore pass the builder-packaged asset and recoverable 320px wrapping contracts.

These are local current-source diagnostics, not exact-preview execution. No browser suite was configured in these four commands, no real tenant traffic occurred, and no deployed permission/release claim is made.
