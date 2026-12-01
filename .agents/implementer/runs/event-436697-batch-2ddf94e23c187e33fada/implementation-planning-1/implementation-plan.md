# Concrete browser implementation plan — shared revision 20

## Cross-cutting constraints

- Implement only browser-loaded HTML, CSS, and JavaScript under `site/`; do not create a backend, report, database object, deployment workflow, or tenant integration.
- Preserve the packaged SimplyVibe SDK and XState 4.38.3 assets. Construct the SDK with the established exact `https://milgam.ylm.co.il` host origin, register handlers before `ready()`, validate the returned Context, bind all effects to the live client/session generation, and dispose on `pagehide`.
- Keep API requests on validated `context.ApiAddress` with the host bearer token, fixed `/api/...` report routes, bounded body-free diagnostics, no token/API-address logging, no automatic retries, and no authenticated effect before verified readiness.
- The referenced new specification attachment is absent and the requested data contracts are not confirmed. Implementation must stop at truthful unavailable states for affected metrics until product/API owners provide the definitions and fixed browser-callable report contracts enumerated in T-402–T-405. Do not infer formulas from the prose or current aggregate snapshot.

## T-401 — shared three-dashboard shell and independent state

1. Refactor `site/index.html` from the single snapshot/range layout to one semantic Hebrew-first dashboard navigation (`role=tablist`, three `role=tab` controls, three labelled panel targets), an active-dashboard toolbar/status region, one state/content mount, and the existing footer outside all state-dependent content. Keep the skip link and one page heading.
2. Add logical, responsive rules in `site/app.css`: 44px controls, visible focus, shrink-safe cards/charts/tables, RTL/LTR logical alignment, bounded disclosure/pagers, and no page-level horizontal overflow at 320×844, 390×844, and 1440×900. Continue Arial, named font weights, and `#1e6bd6` as the only brand accent.
3. Replace the single analytical flow in `site/dashboard-machine.js` with a parent host lifecycle plus independent keyed management/equipment/approvals state records. Each record retains status, data, safe last-good data, error class, request signature, generation, and local disclosure/page state. Load only the active dashboard; join identical pending signatures; abort superseded work and reject late commits.
4. Refactor `site/app.js` to bind pointer and Arrow/Home/End keyboard selection, predictable focus, refresh/retry, localized host-waiting/no-context/loading/empty/recoverable-error/terminal-authorization/stale/ready rendering, and distinct verified re-entry. Hidden or invalid generations must issue zero API or host effects.
5. Preserve the private `site/host-bootstrap.js`, `site/host-context.js`, and `site/host-services.js` capability boundary. Do not revive legacy Context as independent authority or inject a guest adapter/readiness promise.

## T-402 — management dashboard

1. Before data code, obtain and record the approved open-status, SLA clock/numerator/denominator, closure population/unit, headquarters/branch scope, maintenance/exclusion/category, range, and snapshot semantics plus fixed endpoint, request, row grain, fields/types/nullability, paging, completeness, authorization, and reconciliation contracts. Register exact `N-management <= 8`.
2. Extend `site/constants.js` only with confirmed fixed report routes and immutable limits. Add strict transport/adapters (prefer a focused browser module rather than expanding `app.js`) that validate every page/envelope, decoded aggregate bytes (5 MiB), at most 8 pages and 10,000 rows/report, 500 divisions/categories, and 120 months before one atomic commit.
3. Render the four KPIs and requested distributions/trends with explicit period/unit, null distinct from zero, full stable-order accessibility summaries/tables, deterministic local disclosure, and no silent truncation. Reconcile compatible totals before display; otherwise show one bounded dataset error and no partial figures.
4. Keep at most four requests concurrently, no automatic retry, zero calls on local paging, and exact registered request accounting for load/refresh/fresh re-entry.

## T-403 — equipment dashboard

1. Gate implementation on approved population/identifier, active rule, authoritative date/timezone, mutually exclusive precedence, today/day-30/day-31 boundaries, future-planned meaning, type/division/horizon, and equipment-versus-treatment grain plus fixed report contracts. Register exact `N-equipment <= 6`.
2. Add strict pure adapters/classifiers that assign each approved denominator once, preserve explicit unknown type/division labels, reject duplicates/incomplete pages/reconciliation mismatch, and enforce 10 pages, 20,000 rows/report, 8 MiB decoded aggregate, 500 types, 500 divisions, and 120 months.
3. Render total/overdue/due-within-30/future cards, overall status, status by type, quantity/status by parent division, and planned-by-month with accessible text/table equivalents and bounded stable local paging. Do not derive missing data from the current total-only snapshot.
4. Reuse T-401 generation/coalescing and the four-request concurrency pool; any ceiling failure is atomic and visible.

## T-404 — approvals dashboard and verified navigation

1. Gate metric work on approved branch denominator/identity, required type matrix, deduplication, precedence, permanent validity, expiry timezone/day-30 boundary, percentages, and fixed branch/type report contracts. Register exact `N-approvals <= 6`.
2. Validate/reconcile at most 10 pages and 20,000 rows/report, 8 MiB decoded aggregate, 20,000 branches, 500 types, and 100,000 requirement cells before atomic display. Treat zero denominator and missing requirements explicitly.
3. Render total branches, branches with approval, completion, gaps, status distribution, coverage by type, and status composition by type with accessible bounded details.
4. Preserve one user-activated `executeCommand("Navigate", { Url: "#/Permits/Dashboard" })` through the live verified SDK client. Keep it single-flight through settlement; reject pre-ready, revoked, late, wrong-session, and denied effects without retrying the potentially mutating command.

## T-405 — API lifecycle, safety, and budgets

1. Extend `site/api-client.js` around fixed confirmed entity routes only. Validate full response envelopes and pagination; count initiated/aborted/completed/committed requests and decoded bytes without retaining bodies. Cap global dashboard concurrency at four.
2. Use a per-dashboard AbortController and authorization generation. A 401/403 or revocation terminally taints that generation, retains safe stale data, blocks refresh/retry/effects, and recovers only after a distinct verified SDK re-entry; ordinary bounded safe-read failures remain explicitly retryable by the user.
3. Render all API labels and diagnostics with `textContent`/node creation, never HTML interpolation. Preserve strict CSP and same-origin executable assets; hostile HTML/SVG/style/URL/handler strings must remain inert.
4. Add deterministic local disclosure helpers so warmed mapping is under 100ms at every registered maximum, render is under 50ms, no app task reaches 50ms, and the active dashboard stays at or below 600 descendants. Ten-activation evidence must reconcile every request and generation exactly.

## T-406 — truthful all-state release footer

1. Keep exactly one `footer[data-simplyvibe-release]` directly outside the state mounts in every root HTML entry. Preserve same-origin `site/assets/release-footer.js` and `.css` from the builder package and align header/main/footer with `--app-gutter` in an in-flow viewport-height column shell.
2. Keep Version, Last update, and Release date visible in content, host-waiting, no-context, loading, empty, recoverable error, terminal authorization, stale, and ready states. The footer must wrap and remain unclipped in RTL/LTR and all target viewports without fixed positioning or network/authentication work.
3. Source remains unstamped. Missing/malformed metadata renders localized unavailable values; preview metadata explicitly renders Preview and Not released. Only the controller may stamp the first 12 Git SHA characters, latest `site/` commit time, and frozen production publication time. Never use browser time, event time, data refresh time, or an invented version/date.

## T-407 — implementation and test-authoring verification

1. Immediately before each later execution, rediscover every configured `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` under the configured site/QC/UAT/harness roots and reconcile file counts. Current inventory is 12 site JS, 5 QC (1 JS/4 MJS), 4 UAT MJS, and 1 harness MJS; no CJS/spec files.
2. Run sequentially and bounded: `cd site && timeout 120s npm test`; `timeout 120s node --test tests/qc/*.test.js tests/qc/*.test.mjs`; `timeout 120s node --test tests/uat/*.test.mjs`; `timeout 120s node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs`. Preserve exact commands, inventory, environment, totals, skips, failures, and candidate identity. Do not select a narrower passing glob.
3. Expand site/QC/UAT coverage for all T-401–T-406 formulas, boundaries, reconciliation, maxima, request accounting, isolation, stale/terminal/re-entry states, keyboard/focus/RTL/LTR/zoom/overflow, inert labels, CSP, footer variants, and performance budgets.
4. Exercise readiness, held effects, revocation, 401, stale retention, fresh re-entry, session/source/origin/API-destination rejection, and exact Navigate through the unmodified packaged SDK and controller GuestBridge at fully intercepted `https://milgam.ylm.co.il/controller-host-fixture/`. Abort all other tenant/API traffic; synthetic permissions are not tenant authorization.
5. Verify declared/locked XState 4.38.3 and the actual candidate. The accepted planner rerun is historical baseline evidence (72/72 site), not a substitute for the future complete candidate run. Any failure, skip of a required case, missing extension, wrong candidate, or budget excess blocks implementation readiness.

## Existing gaps that implementation must close

- `impl:three-dashboard-shell-and-state-absent:v1` (T-401): current HTML/JS still expose the earlier snapshot plus one analytics dashboard rather than three isolated dashboards.
- `impl:requested-report-contracts-unconfirmed:v1` (T-402–T-405): the sanitized inputs omit the referenced specification attachment, and current reports cannot supply several requested metrics. These contracts are required inputs, not values the browser may invent.
- `impl:three-dashboard-verification-coverage-absent:v1` (T-407): the existing inventory covers the prior experience; later test-authoring must add task-traceable three-dashboard coverage and run the full inventory.

