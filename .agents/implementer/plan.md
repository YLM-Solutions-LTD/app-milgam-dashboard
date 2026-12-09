# Implementation plan — event-436697-batch-1d21a45b1e9eda7bfb8c

Role: implementer. Plan revision: 13. Cycle 3, attempt 1.

1. Read the controller inputs, shared revision-13 plan/tasks, accepted role evidence, harness guidance, and implementation references. Treat all controller/shared/other-role files as read-only.
2. Inspect the current `site/` implementation and the implementation-owned snapshot test. Preserve the existing real packaged SimplyVibeClient bootstrap, exact `https://milgam.ylm.co.il` origin, native API routes, revocation lifecycle, footer assets, and retry geometry.
3. Apply the narrowly scoped correction to `site/tests/current-snapshot.test.js`: the current-generation 401/403 terminal assertion must expect `revoked`, `data === null`, and `lastGoodData === null`; retain retry blocking and recoverable-500 last-good retention assertions.
4. Run static/source checks and the complete discovered test inventory from its actual roots. Probe Playwright availability first; set supported artifact overrides and explicit Playwright output to this attempt's evidence directory or a fresh `/tmp` directory. Record exact commands, inventory, results, skips, failures, and limitations without claiming deferred preview/tenant verification.
5. Produce a secret-free structured implementation report with task/action traceability, concrete files/evidence, the obsolete assertion replacement, deferred exact-preview findings, and the exact handled action IDs.

Ownership: only this plan/memory/run evidence and deployable files under `site/` may be changed. No deployment, merge, lifecycle/provider call, or controller completion claim.
