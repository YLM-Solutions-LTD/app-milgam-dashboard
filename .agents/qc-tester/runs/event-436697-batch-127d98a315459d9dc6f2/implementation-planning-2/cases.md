# QC implementation-planning cases — event-436697-batch-127d98a315459d9dc6f2

Planning only; no executable tests or browser suites were run. All cases are controller-scoped to `T-501..T-505` and must use synthetic intercepted API/host fixtures with the real packaged SimplyVibeClient/GuestBridge during test-authoring.

| Task | Required checks and evidence |
|---|---|
| T-501 | Bind only the future controller-supplied candidate: URL, candidate/PR head, asset/runtime identity, capture timestamp. Confirm three POST `{}` contracts, host token/API-origin mapping, complete envelopes, absent/malformed/401/403 responses, no fabricated zeros, and no PR #11 substitution. Missing preview identity is deferred here and blocking only at final preview review. |
| T-502 | Named and unnamed equipment fixtures; localized unknown instead of raw `EquipmentTypeId`; duplicate/conflicting IDs/names; invalid dates; zero/null/incomplete population; explicit graph fields; totals/series reconciliation; metric meaning, grain, active treatment, date/timezone, accessible chart equivalent; repeated selection, stale/out-of-order responses, keyboard focus, 44px targets, RTL/LTR and no horizontal overflow at 320×844, 390×844, 1440×900. |
| T-503 | Requirement denominator, branch/type scope, approval identity/status/validity/evaluation date; missing, valid, expired/overdue, approaching, unknown, duplicate/contradictory, zero denominator, 401/403, revocation and fresh re-entry. Verify exact single `Navigate` `{Url:"#/Permits/Dashboard"}` only after readiness, no effect after revoke/stale generation, and reconciled cards/chart/table/detail. |
| T-504 | Host waiting, no-context, loading, ready, empty, stale-with-last-good, recoverable error, terminal auth/revoked; actual SDK handshake/session rotation/disposal; wrong origin/source/direct access; hidden-panel request isolation; refresh/double-click/rapid selection/late replies; CSP, console/page errors, network disclosure, focus/labels/contrast/error association, bidi/RTL/LTR, zoom/wrapping, and footer in every state. |
| T-505 | Rediscover all test extensions and reconcile to exactly four sequential commands. Record command, inventory, browser/runtime, fixture config, viewport/direction, pass/fail/unsupported/skips, screenshots/traces in the current run only, request/bytes/concurrency/render/DOM/long-task measurements against controller-approved numeric budgets, and release-footer evidence. Do not claim preview readiness without exact identity binding. |

## Exact future commands

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
node --test tests/qc/*.test.js tests/qc/*.test.mjs
node --test tests/uat/*.test.mjs
node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

Run serially with one browser worker, bounded timeouts, guaranteed teardown, zero required skips, and all host/API traffic intercepted locally. The packaged Playwright runtime must be probed per the harness README before declaring browser checks unavailable. Screenshots/traces must use a fresh configurable artifact directory, never a historical `.agents/*/runs/` path.
