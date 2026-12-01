# Security review evidence — cycle 3

## Scope and frozen source

- Shared plan revision 20; SHA-256 `0722eca69bb3addd120019e273f9959ca1ca72673f0a6b0c83cffadccd0dc5f9`.
- Shared task board revision 20; SHA-256 `eecf67bdc0f87f3acac3f82021175cf1f19ae81192dda5ecd9ec09c43db6a4dd`.
- Frozen action order is exactly `583499`; `includeDescription=false`.
- `/workspace/.simplyvibe/input/remediation-cycle-3.json` contains exactly `uat-plan-review-site-suite-xstate-module-missing-v1`, affecting `T-407`.

## Current fingerprint reproduction

- Complete inventory discovery found 12 site `*.test.js`, 5 QC tests (1 JS/4 MJS), 4 UAT MJS tests, and 1 harness MJS test; no test/spec CJS or spec files.
- `site/package.json:7,10` runs `node --test tests/*.test.js` and declares exact `xstate` 4.38.3. `site/package-lock.json:11,14-17` locks the same version; `site/tests/dashboard-machine.test.js:3` imports the real package.
- Fresh command executed from `/workspace/src/apps/milgam-dashboard/site`: `timeout 120s npm test` (equivalent bounded execution of the manifest's `cd site && npm test`). It exited 0 on 2026-12-01 and reported 72 tests, 72 passed, 0 failed, 0 skipped, including XState lifecycle cases.
- Disposition: `uat-plan-review-site-suite-xstate-module-missing-v1` is not reproducible on the current revision. Revision 20 does not convert this into a blanket future pass: `plan.md:130-145` and `tasks.json:166-190` require dependency/version verification, complete inventory, exact commands, and fail-closed rerun against the eventual candidate.

## Security task coverage

- `T-401`: `plan.md:60-74` isolates generations and requires zero authenticated requests or commands from hidden, no-context, rejected, timed-out, fallback, and denied states.
- `T-402`–`T-404`: `plan.md:76-107` gate missing report contracts, require fixed bounded contracts and reconciliation, and constrain permit navigation to exact `Navigate {Url:"#/Permits/Dashboard"}` after readiness and before revocation.
- `T-405`: `plan.md:109-119` requires fixed endpoints, bounded diagnostics without tokens/API addresses/bodies, terminal 401/403/revocation handling, strict CSP/same-origin assets, `window.parent` plus approved HTTPS origin and live-session binding, approved HTTPS API-origin normalization, and inert hostile labels.
- `T-406`: `plan.md:121-128` requires exactly one all-state footer; invalid metadata is unavailable, previews state Not released, and only controller-stamped Git version/source commit time/frozen publication time may appear. Viewer, page-open, refresh, and event times are forbidden.
- `T-407`: `plan.md:130-145` requires actual packaged SDK use through the fully intercepted controller GuestBridge, rejects fake adapters/readiness promises and real traffic, and makes trust-boundary, hostile-label, suite, inventory, and budget failures release-blocking.
- Current source corroborates that these safeguards are concrete to preserve: `site/host-bootstrap.js:49-53,92-100,112-138` binds the real SDK lifecycle to parent/origin/session and disposes revoked verification clients; `site/host-context.js:51-75,78-90,119-139` validates approved HTTPS API origin and parent/origin before producing revocable capabilities.
- The controller harness README requires the unmodified GuestBridge/SimplyVibeClient, fully local interception, exact Navigate, held-effect revocation, session rotation, and no real token/tenant traffic. Synthetic permissions are explicitly not tenant authorization evidence.

## Result and limits

- No concrete security defect remains in revision 20 across `T-401` through `T-407`.
- This is plan-level approval only. Candidate implementation, all four fresh candidate suites, exact-preview behavior, tenant permissions, deployment, release, and controller completion remain unproven and controller-gated.
