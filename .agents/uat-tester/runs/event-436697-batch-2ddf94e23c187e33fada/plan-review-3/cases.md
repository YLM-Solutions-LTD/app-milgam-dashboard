# Planned UAT cases — revision 20

## UAT-401 — Entry, tabs, and isolated generations

- Tasks: `T-401`, `T-405`, `T-407`.
- Enter through `/App/milgam-dashboard` using the packaged SDK and intercepted GuestBridge. Before verified Ready, waiting/no-context/rejected/timeout/fallback states produce zero authenticated effects. Verify Hebrew-first semantic tabs, arrow keys, focus, active-only load, pending-work coalescing, stale-result rejection, revocation, and fresh generation re-entry.

## UAT-402 — Management contract and maxima

- Tasks: `T-402`, `T-405`, `T-407`.
- After product/API confirmation, test SLA/open/closure/scope/exclusion definitions, null and zero denominators, hostile labels, pagination/reconciliation, and exact `N-management <= 8`; enforce 8 pages, 10,000 rows/report, 5 MiB, 500 categories/divisions, 120 months, concurrency 4, and atomic ceiling failure.

## UAT-403 — Equipment classification and maxima

- Tasks: `T-403`, `T-405`, `T-407`.
- After contract confirmation, cover yesterday/today/day 30/day 31, missing treatment, inactive and duplicate items, type/division/month reconciliation, exact `N-equipment <= 6`, 10 pages, 20,000 rows/report, 8 MiB, 500 types/divisions, 120 months, concurrency 4, and atomic ceiling failure.

## UAT-404 — Approval coverage and Navigate

- Tasks: `T-404`, `T-405`, `T-407`.
- After branch/type matrix confirmation, cover missing/expired/expiring/permanent/valid precedence, duplicates and zero denominators, exact `N-approvals <= 6`, 20,000 branches, 500 types, 100,000 cells, and exact single-flight `Navigate {Url:"#/Permits/Dashboard"}` only while the live verified session is ready.

## UAT-405 — State, trust, disclosure, and recovery

- Tasks: `T-401`–`T-407`.
- Exercise waiting, no-context, loading, empty, recoverable error, terminal authorization, stale, and ready in RTL/LTR. Wrong parent/source/origin/API destination/session, late replies, malformed envelopes, direct/fallback/rejected contexts, and hostile labels must remain inert and cause zero unauthorized effects. A 401/403/revoke retains safe stale facts and recovers only after distinct verified re-entry.

## UAT-406 — Performance and ten-activation accounting

- Tasks: `T-401`–`T-405`, `T-407`.
- At every registered maximum, verify mapping under 100 ms warmed, rendering under 50 ms, no app task at or above 50 ms, at most 600 descendants, concurrency at most 4, zero automatic retries/local-paging calls, exact registered request totals, and exhaustive initiated/aborted/completed/committed accounting for ten deterministic activations.

## UAT-407 — Responsive accessibility and truthful footer

- Tasks: `T-401`–`T-407`.
- At 320x844, 390x844, and 1440x900 in RTL/LTR and zoom, verify keyboard/focus/44px targets, accessible chart equivalents, wrapping, and no page overflow. Exactly one builder-packaged in-flow footer remains visible in every dashboard plus loading/error/no-context, showing Version, Last update, and Release date; preview says Preview/Not released, malformed metadata says unavailable, controller stamps Git/source/publication times, and no viewer/data-refresh time or footer effect is used.

## UAT-408 — Exact candidate and complete-suite gate

- Tasks: `T-407` and cross-task release acceptance.
- Rediscover every `.test`/`.spec` JS/MJS/CJS file, run all four configured suites, and preserve exact commands, totals, skips, failures, environment, preview digest/head, browser/viewports/direction, console/network evidence, CSP, and packaged asset hashes. Any failure, omitted extension, trust/budget failure, or critical issue blocks readiness; synthetic permissions do not prove tenant authorization.
