# Planned QC cases — plan revision 20

## QC-401 — Shell navigation, semantics, and isolation

- Tasks: `T-401`, `T-405`, `T-407`.
- Verify Hebrew-first `tablist`/tab/panel semantics, one panel heading, selected state, arrow/Home/End keyboard behavior, predictable focus, visible focus, and >=44px targets. Rapidly alternate all dashboards with held responses; only the newest live generation commits and hidden dashboards issue no speculative calls.

## QC-402 — Complete state and recovery matrix

- Tasks: `T-401`, `T-405`, `T-406`, `T-407`.
- Exercise host-waiting, no-context, loading, empty, recoverable 400/404/500/network/timeout/offline, invalid response, terminal 401/403/revocation, stale, and ready. Confirm localized understandable output, secret-safe diagnostics, safe retry only for recoverable reads, disabled ineffective terminal retry, late valid context recovery without reload, and zero duplicate actions.

## QC-403 — Coalescing, retry, and ten-activation race accounting

- Tasks: `T-401`, `T-405`, `T-407`.
- Hold identical selection/refresh work and activate repeatedly; request delta is zero. A permitted retry starts one generation with exactly registered `N`. Record ten deterministic activations and prove each request ends once, concurrency <=4, generations <=10, only latest live state commits, automatic retries/local paging are zero, and totals equal registered non-coalesced `N` values.

## QC-404 — Management definitions, reconciliation, and bounds

- Tasks: `T-402`, `T-405`, `T-407`.
- After owner confirmation, cover open-status, SLA numerator/denominator/clock and zero denominator, closure unit/population, scope, maintenance exclusions, range/snapshot semantics, null versus zero, stable complete divisions/categories/months, accessible chart table/text, and atomic reconciliation. Verify `N-management<=8`, concurrency 4, 8 pages/report, 10,000 rows/report, 5 MiB, 500 categories/divisions, and 120 months; each +1 limit fails without partial/truncated display.

## QC-405 — Equipment classification boundaries and bounds

- Tasks: `T-403`, `T-405`, `T-407`.
- After contract confirmation, test inactive, missing date, yesterday, today, day 30/day 31, duplicate IDs, timezone, precedence, explicit Unknown labels, and exact denominator reconciliation by status/type/parent division/month. Verify `N-equipment<=6`, 10 pages/report, 20,000 rows/report, 8 MiB, 500 types/divisions, 120 months, and atomic +1 failures.

## QC-406 — Approvals precedence, denominators, and bounds

- Tasks: `T-404`, `T-405`, `T-407`.
- After matrix confirmation, test missing/expired/expiring day 30/day 31/permanent/valid precedence, duplicates, missing requirements, zero denominators, branch/type reconciliation, `N-approvals<=6`, 20,000 branches, 500 types, and 100,000 requirement cells. Each +1 ceiling fails atomically.

## QC-407 — Verified Navigate single-flight and lifecycle

- Tasks: `T-404`, `T-405`, `T-407`.
- Through the actual initialized SDK/GuestBridge, both permit controls issue exactly `Navigate {Url:"#/Permits/Dashboard"}` once per settled user activation. Before Ready, after revoke, on held old-session release, on rapid double-click, and on late/wrong-session reply, command effects are zero. Fresh verified re-entry rotates session and permits one new command.

## QC-408 — Trust-boundary negative matrix

- Tasks: `T-401`, `T-404`, `T-405`, `T-407`.
- Wrong `source`, parent origin, API destination, reply origin/source/session, malformed context/envelope, direct access, fallback, rejected, timeout, and late messages must create zero bearer fetches and privileged commands. Confirm only reviewed HTTPS API endpoints receive auth and terminal authorization disposes the prior generation.

## QC-409 — Inert untrusted labels and safe diagnostics

- Tasks: `T-402`, `T-403`, `T-404`, `T-405`, `T-407`.
- Inject hostile HTML/SVG/script/style/URL/event-handler strings into every label/category/division/type/unit/diagnostic. They remain literal text with no added node, handler, CSS, request, navigation, console secret, token, response body, or arbitrary exception disclosure.

## QC-410 — Performance and bounded disclosure

- Tasks: `T-402`, `T-403`, `T-404`, `T-405`, `T-407`.
- At every registered maximum, collect warmed mapper and render timings, PerformanceObserver long tasks, request concurrency, decoded bytes, rows/pages/cardinality, and dashboard descendant count. Require mapping <100ms, render <50ms, no app task >=50ms, <=600 descendants; paging/window changes neither refetch nor remap the full payload and preserve complete keyboard-accessible stable order.

## QC-411 — Responsive RTL/LTR and zoom

- Tasks: `T-401`–`T-407`.
- At 320x844, 390x844, and 1440x900 in RTL and LTR, plus 200%/400% zoom, verify no page-level horizontal scroll, overlap, clipping, hidden controls, unusable long growth, or incorrect directional order/icons. Long labels/numbers wrap; tab/panel reading and focus order stay logical; chart meaning is not color-only and text/table alternatives are reachable.

## QC-412 — Accessibility and interaction resilience

- Tasks: `T-401`–`T-407`.
- Check names/labels, heading hierarchy, landmark and live/error semantics, error association, contrast, touch targets, visible focus, keyboard-only operation, focus preservation/restoration after panel switch/error/rerender, refresh/back-forward, rapid selection, slow/out-of-order responses, and double activation. Run automated accessibility scan plus manual keyboard/zoom checks.

## QC-413 — Truthful all-state release footer

- Tasks: `T-406`, `T-407` and all state-producing tasks.
- Require exactly one builder-packaged `footer[data-simplyvibe-release]` outside state-dependent content in management/equipment/approvals and waiting, loading, empty, no-context, recoverable error, terminal error, stale, and ready. It always shows Version, Last update, Release date; malformed/missing values say localized Unavailable; preview explicitly says Preview and Not released; production uses only frozen controller stamps. Verify no viewer/page-open/data-refresh time substitution, no network/auth dependency, bidi isolation, wrapping, in-flow placement, viewport containment, and short/long-page behavior.

## QC-414 — Candidate identity, CSP, assets, console, and network

- Tasks: `T-405`, `T-406`, `T-407`.
- Record exact preview URL/head/digest, browser, viewport, direction, steps, expected/actual. Require preview version equals the reviewed head's first 12 characters, packaged footer JS/CSS and SDK assets match, strict CSP/same-origin execution holds, all synthetic host/API traffic is locally fulfilled, real tenant and third-party executable requests are aborted, and page errors/unhandled rejections/broken assets/failed unexpected requests are zero.

## QC-415 — Complete inventory and fail-closed suite gate

- Tasks: `T-407`.
- Rediscover `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` under configured roots immediately before execution, preserve exact bounded commands/output/totals/skips/failures/environment, and run suites serially. Require real declared/locked XState 4.38.3 and the actual SDK harness. Any missing extension, skip, failure, wrong candidate, trust/budget excess, leaked browser, or critical high-confidence issue blocks readiness.

