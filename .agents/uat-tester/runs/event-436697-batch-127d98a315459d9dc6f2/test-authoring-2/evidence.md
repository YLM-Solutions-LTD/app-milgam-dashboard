# Test-authoring cycle 2, process attempt 2 — UAT evidence

Role: `uat-tester`; app: `milgam-dashboard`; stage: `test-authoring`; cycle: `2`; attempt: `2`.

Frozen actions acknowledged in required order: `583618`, `584366`, `584470`, `584539`. Action `584539` is operative; the superseded PR #11/old preview was not used. No action is marked complete.

## Deterministic workflow coverage

The configured UAT inventory covers only `T-501` through `T-505` and includes complete user workflows: authenticated entry and real SDK readiness; current management/equipment/permit loading; validated equipment names and explicit localized unknown labels (never raw IDs); missing/expired/unknown permit contract boundaries; exact native `Navigate`; stale data and refresh recovery; 401/403 terminal isolation; wrong-origin/context rejection; revocation, session rotation, fresh and overlapping re-entry; retry/error/privacy behavior; RTL/LTR responsive/accessibility/footer contracts; bounded analytical detail and performance fixtures; CSP-safe rendering; and synthetic API error-body redaction.

The stale raw-ID expectation is behavioral: `tests/uat/three-dashboard.uat.test.mjs:44-76` asserts validated names or `סוג ציוד לא זמין`, rejects a raw `EquipmentTypeId` label, and retains conflict/incomplete-population rejection.

## Rediscovered inventory

- Site: 13 `tests/*.test.js` files, configured by `site/package.json` as `node --test tests/*.test.js`.
- QC: 7 files (`2` `.test.js`, `5` `.test.mjs`).
- UAT: 5 `.test.mjs` files.
- Controller harness: 1 `.test.mjs` file.
- No additional supported CJS/spec test files were discovered.

## Exact executions and results

1. `cd /workspace/src/apps/milgam-dashboard/site && timeout 120s npm test` — **73/74 pass, 1 fail, 0 skipped**. Failure: `site/tests/current-snapshot.test.js:19-35` supplies the superseded permit fixture; `mapCurrentPermits` rejects it with `DatasetValidationError: MilgamDashboardCurrentPermits returned invalid data` at `site/current-snapshot.js:136`.
2. `cd /workspace/src/apps/milgam-dashboard && timeout 120s node --test tests/qc/*.test.js tests/qc/*.test.mjs` — **66/66 pass, 0 fail, 0 skipped**.
3. `cd /workspace/src/apps/milgam-dashboard && timeout 120s node --test tests/uat/*.test.mjs` — **43/43 pass, 0 fail, 0 skipped**.
4. `cd /workspace/src/apps/milgam-dashboard && timeout 120s node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — **2/2 pass, 0 fail, 0 skipped**. This exercised the supplied real SDK/GuestBridge handshake, exact parent `Navigate`, revocation, and old-command isolation with synthetic decisions.
5. Browser runtime probe from the harness README — `node -e "const { chromium }=require('/usr/local/lib/node_modules/@playwright/test/node_modules/playwright'); ..."` — **pass**, title `local browser smoke check`; Chromium/Playwright were available. No preview URL was invented or loaded.

Raw command output is preserved in `evidence/site-npm-test.txt`, `evidence/qc-tests.tap`, `evidence/uat-tests.tap`, `evidence/controller-host-harness.tap`, and `evidence/browser-runtime-smoke.txt`.

## Limitations and verdict

All fixtures were intercepted synthetic postMessage/API traffic. No tenant token, tenant traffic, production write, lifecycle/provider call, Git operation, preview URL/SHA, screenshot, or raw tenant data was used. The future exact preview identity remains deferred to `preview-review` and is not a local blocker.

Verdict: **blocked** for this stage because the required complete inventory does not pass: the site command has one reproducible failure. UAT itself and the real SDK host harness approve locally; this role does not claim controller completion, deployment, release approval, or preview readiness.
