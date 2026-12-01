# Planned UAT cases — revision 17

## UAT-401 — Entry, selection, and isolated generations

- Tasks: `T-401`, `T-405`, `T-407`.
- Enter `/App/milgam-dashboard` through the actual packaged SDK and intercepted GuestBridge. Before verified Ready, host-waiting/no-context/rejected/timeout/fallback states issue zero authenticated requests and commands. After Ready, keyboard and pointer selection loads only the active dashboard. Held out-of-order results, repeated pending selection/refresh, rapid switching, expiry, and fresh re-entry must prove isolation, identical-work coalescing, zero automatic retries, and exact initiated/aborted/completed/committed accounting.

## UAT-402 — Management dashboard contract and maxima

- Tasks: `T-402`, `T-405`, `T-407`.
- With approved definitions and report contracts, exercise null/zero/boundary SLA, exclusions, duplicates, incomplete pages, mismatch, hostile labels, and all maxima: 8 requests/generation, concurrency 4, 8 pages and 10,000 rows/report, 5 MiB aggregate, 500 divisions/categories, 120 months, and registered exact `N-management`. Values reconcile atomically, expose period/unit, remain keyboard reachable, and local disclosure issues zero calls.

## UAT-403 — Equipment classification and maxima

- Tasks: `T-403`, `T-405`, `T-407`.
- With approved population/precedence/timezone contracts, test yesterday/today/day 30/day 31, rollover, missing date, inactive, duplicates, unknown labels, zero denominator, incomplete pages, and mismatch. Exercise 6 requests/generation, concurrency 4, 10 pages and 20,000 rows/report, 8 MiB, 500 types/divisions, 120 months, and exact `N-equipment`; each denominator classifies once and ceiling excess fails atomically.

## UAT-404 — Approval coverage and exact Navigate

- Tasks: `T-404`, `T-405`, `T-407`.
- With approved branch/type contracts, test missing, expired, expiring, permanent, valid, duplicates, no requirements, zero denominator, and all maxima: 6 requests/generation, concurrency 4, 10 pages and 20,000 rows/report, 8 MiB, 20,000 branches, 500 types, 100,000 requirement cells, and exact `N-approvals`. Navigate is exactly `{Url:"#/Permits/Dashboard"}`, single-flight, absent before Ready, rejected after revoke, and restored only by fresh session rotation.

## UAT-405 — State, trust, disclosure, and recovery matrix

- Tasks: `T-401`–`T-407`.
- Exercise host-waiting, no-context, loading, empty, recoverable error, terminal authorization, stale, and ready in RTL/LTR. Wrong parent/source/origin, non-HTTPS or cross-environment API destination, wrong/late SDK reply session, direct/fallback/rejected contexts, malformed envelopes, and hostile HTML/SVG/script/style/URL/handler labels must cause zero unauthorized effects and render inertly. 401/403/revocation retains safe stale facts, disables retry, and permits recovery only after distinct verified re-entry.

## UAT-406 — Performance and ten-activation accounting

- Tasks: `T-401`–`T-405`, `T-407`.
- At every registered maximum, measure warmed mapping under 100 ms, render under 50 ms, no app task at or above 50 ms, at most 600 dashboard descendants, peak concurrency 4, exact registered request totals, zero local-paging calls, and zero automatic retries. A deterministic ten-activation sequence must account for each request exactly once and allow only the latest live generation to commit.

## UAT-407 — Responsive accessibility and all-state footer

- Tasks: `T-401`–`T-407`.
- At 320x844, 390x844, and 1440x900 in RTL/LTR and zoom, verify semantic dashboard selection, arrow keys, focus, 44px targets, accessible chart/table equivalents, wrapping, and no page overflow. Exactly one in-flow packaged footer remains visible in normal/loading/error/no-context and every dashboard state, with Version, Last update, Release date, localized unavailable values, Preview plus Not released, controller-only source/publication stamps, and zero network/auth/command effects.

## UAT-408 — Exact-candidate and complete-suite gate

- Tasks: `T-407` and cross-task release acceptance.
- Record preview URL and digest/head, browser, viewport, direction, console/network failures, CSP, asset hashes, and case results. Rediscover every `.test`/`.spec` JS/MJS/CJS file and run the complete site, QC, UAT, and harness commands. Any omitted extension, skip, failure, trust/budget failure, or critical high-confidence issue blocks readiness. Synthetic permissions are never tenant proof.
