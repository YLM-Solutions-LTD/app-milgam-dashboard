# QC case register — implementation-planning cycle 3

No cases were executed. This is the traceable authoring register for T-501–T-505.

| ID | Planned coverage | Tasks |
|---|---|---|
| QC-501 | Real SDK handshake, trusted origin/source/context/session, readiness/rotation/disposal, exact endpoint/body contracts, no pre-context/post-revocation traffic, fail-closed malformed and stale generations | T-501, T-505 |
| QC-502 | Explicit AuthorizationRevoked, delayed in-flight 401, delayed in-flight 403; one invalidation, terminal revoked before re-entry, no connected/loading/waiting copy, sensitive data cleared, controls disabled, no retry, late callbacks inert | T-501, T-504, T-505 |
| QC-503 | Silent detach only: hold Navigate, detach/revoke, release and assert no navigation; re-entry rotates generation and fetches fresh data; do not infer visible revocation from silent detach | T-501, T-503, T-504 |
| QC-504 | Equipment names/unknown/conflict/incomplete/null/date/duplicate/high-volume fixtures, no identifier/classification leakage, chart titles/units/population/date/timezone and accessible equivalents | T-502, T-505 |
| QC-505 | Native permitsDashboard valid, zero-key/zero-denominator, missing/malformed/contradictory, 401/403/500, stale/revoked/re-entry; reconciliation and one exact Navigate `{Url:'#/Permits/Dashboard'}` | T-503, T-505 |
| QC-506 | Full 18-cell ready/error/no-context × RTL/LTR × 320/390/1440 matrix: overflow, bidi/order, focus, labels, contrast, zoom/wrap, footer, screenshots, console/network | T-504, T-505 |
| QC-507 | All six recoverable-error cells: retry is recognizable, focusable, touch/keyboard-operable, computed width/height >=44px; exact expected HTTP stimuli classified by endpoint/status | T-504, T-505 |
| QC-508 | Exactly one truthful in-flow footer in every lifecycle/data state, correct static metadata, no auth/network/command side effects | T-504, T-505 |
| QC-509 | Empty/malformed/schema-invalid/400/401/403/500/timeout/offline/abort category and closure responses; visible recovery, no false ready, no secret leakage, unexpected errors fail | T-504, T-505 |
| QC-510 | <=8 concurrency, endpoint single-flight, <=10MiB/10,000 rows, explicit limits, 10,000-row equipment/analytics, <=2,000 DOM nodes, <=2,000ms post-final render, no task >250ms | T-502, T-504, T-505 |
| QC-511 | Complete inventory and serial command results with cwd, result, skips/failures, ownership; exact preview identity fields required later and missing identity deferred only from local planning | T-505 |

Site-owned stale assertion: `site/tests/current-snapshot.test.js:112-126` belongs to implementation. QC/UAT retain independent browser proof only; neither role edits that assertion.
