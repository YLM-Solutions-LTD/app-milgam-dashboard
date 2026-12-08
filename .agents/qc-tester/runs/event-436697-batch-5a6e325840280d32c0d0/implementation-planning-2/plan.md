# QC implementation-planning plan

Batch `event-436697-batch-5a6e325840280d32c0d0`; app `milgam-dashboard`; plan revision 9; cycle 2, attempt 1. Scope is QC only for `T-501`–`T-505`. Frozen action order is `583618, 584366, 584470, 584539, 584565`; `584566` is excluded. This file is a plan, not test execution or release approval.

## Ownership and inventory

The controller-authorized QC write root for later authoring is `/workspace/src/apps/milgam-dashboard/tests/qc`; this planning run writes only the role home and current run folder. UAT owns `/workspace/src/apps/milgam-dashboard/tests/uat`; `tests/permit-fixture.mjs` is shared and read-only. `site/` is deployable source and read-only to QC. No `site/tests` path is to be created or used for QC/UAT.

Inventory observed read-only (rediscover immediately before execution):

- site suite: 13 `/workspace/src/apps/milgam-dashboard/site/tests/*.test.js` files;
- QC: 6 files (`tests/qc/*.test.js`/`*.test.mjs`);
- UAT: 5 `tests/uat/*.test.mjs` files;
- controller harness: `/workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs`;
- no `*.test.cjs` or `*.spec.{js,mjs,cjs}` observed.

Later exact sequential commands, from explicit roots:

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

Before those commands, rediscover all `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` files, record the resolved inventory and cwd, and do not treat absent `site/tests/qc` or `site/tests/uat` as an application defect.

## Traceable coverage to author later

- `T-501`: assert plan/action identity and excluded `584566`; reject runtime origin/source/context substitution; preserve POST `{}` event/equipment contracts and native permit GET; record local-versus-preview identity provenance. Verify command-path reconciliation and no invented paths.
- `T-502`: use named, unnamed, conflicting, duplicate, invalid-date/null, active/inactive, hostile-label, incomplete-population, and mismatched-total fixtures. Assert validated `EquipmentTypeName` or localized unknown only, atomic graph/table/text reconciliation, population/date/timezone explanation, zero/null/unavailable/incomplete semantics, 44px/focus/keyboard behavior, CSP, and no horizontal overflow at all required viewports.
- `T-503`: intercept only `GET /api/EventStatistics/permitsDashboard` with `EvaluationDate`, `Totals.Required`, coverage `InEffect`/`Uncovered`, and issues `ApproachingExpiration`/`Expired`/`VeryLate`/`Missing`. Cover valid, all-missing, mixed, zero-key omission, zero denominator, duplicate/malformed/missing series, contradiction, 401/403, stale, revoke, and re-entry. Assert InEffect includes approaching, overdue is Expired + VeryLate, Missing remains separate, reconciliation is honest, legacy CurrentPermits is never requested, and exactly one Navigate `{Url: "#/Permits/Dashboard"}` per authorized activation with none after revoke/stale generation.
- `T-504`: bind the real page under `https://milgam.ylm.co.il/controller-host-fixture/**`, instantiate packaged real SimplyVibeClient/GuestBridge, and never inject an adapter/fake readiness or contact a tenant. Cover host-waiting, no-context, loading, ready, empty, stale, recoverable error, terminal 401/403/revoked, rotation, disposal, late response, hidden-panel inertness, exact one in-flow footer in every state, bidi/Israeli dates, CSP, focus/labels/accessible chart equivalents, screenshots/invariants, console/pageerror, failed-request/body/token/address disclosure, request/bytes/concurrency/render/DOM/long-task metrics, and RTL/LTR at `320x844`, `390x844`, `1440x900`.
- `T-505`: retain only role-owned test changes; run all four commands serially with one browser worker, bounded timeouts, synthetic intercepted traffic, and `finally` teardown. Register numeric performance maxima before judging. Evidence must bind each result to task IDs, fixture, browser, viewport, direction, source identity, and command. Missing exact preview URL/SHA is deferred to preview-review and never passed locally.

### Harness implementation requirements

During test-authoring, first run `command -v playwright`, `playwright --version`, `npm root -g`, and the documented CommonJS require path `/usr/local/lib/node_modules/@playwright/test/node_modules/playwright`. Serve/intercept the actual `site/index.html` under the trusted fixture origin; fulfill all host/API traffic locally from synthetic fixtures and abort other traffic. Use a fresh configurable evidence directory under the current run (never historical run paths), one browser worker, bounded timeouts, and guaranteed page/context/browser closure. Capture accessibility tree, screenshots, console/network logs, disclosure checks, request counts/bytes/concurrency, render/DOM/long-task metrics, and footer assertions. If binding fails after the prescribed probe, record the exact command/error and classify it as an unavailable harness obligation, not a passed check.

## Footer and preview gate

For loading, error, no-context, ready, empty, stale, and revoked states, assert exactly one semantic in-flow footer with Version, Last update, and Release date. Preview must say `Preview` and `Not released`; missing/malformed metadata must say `Unavailable`; no current time, API date, refresh time, tenant/user/token data, or network effect may populate it. Check wrapping and readability in RTL/LTR. No preview URL, candidate/SHA, runtime/asset stamp, or capture timestamp was supplied; `qc-preview-identity-unavailable-cycle2` remains deferred until preview-review and is not a local planning blocker.
