# Remediation-planning cycle 2 approach

- Preserve the frozen action order and stable structural task IDs.
- Treat the verified native permit contract as the current product contract while keeping its documentation distinct from deployed-behavior proof.
- Resolve the obsolete UAT permit assertions only in the three named UAT files; use role-owned helpers when needed and keep shared `tests/permit-fixture.mjs` read-only.
- Reconcile test roots before execution: the site-root `npm test` command is distinct from app-root QC/UAT commands, and no absent `site/tests/qc` or `site/tests/uat` path may be invented.
- Specify a full app-page browser matrix using the installed global Playwright package, the real SDK/GuestBridge host harness, local synthetic API interception, bounded one-worker execution, guaranteed teardown, and accessibility/visual/console/network/performance evidence.
- Do not implement, execute, deploy, merge, call provider/lifecycle APIs, or claim preview or release verification.
