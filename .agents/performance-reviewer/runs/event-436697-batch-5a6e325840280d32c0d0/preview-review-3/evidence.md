# Performance evidence — preview review cycle 3 attempt 2

## Identity and method

- Batch/app: `event-436697-batch-5a6e325840280d32c0d0` / `milgam-dashboard`; tasks `T-501`–`T-505`.
- Exact supplied preview: `https://653a70f2.app-milgam-dashboard.pages.dev`.
- Exact supplied PR head: `6b804cdc7ec357f59b3cefa666f0e66d6882064c`.
- Captured: `2026-12-08T19:55:30.386Z` UTC; frame URL matched the supplied preview origin; footer version was `6b804cdc7ec3 (תצוגה מקדימה)`.
- Browser: `playwright 1.55.0`; global module `/usr/local/lib/node_modules/@playwright/test/node_modules/playwright`; headless Chromium with `--no-sandbox`.
- Harness: real packaged GuestBridge with synthetic `postMessage` context; API origin `https://api.ylm.co.il` intercepted locally; no tenant token or real tenant request.
- Disposable browser results: `/tmp/milgam-performance-review-event-436697-cycle-3/results.json`; copied evidence: `preview-results.json`.
- Reporter validation: `playwright test --config=/tmp/milgam-playwright.config.mjs --reporter=list --output=/tmp/milgam-playwright-output-cycle3-5Qe4jg`, 1 passed.

## Matrix and measurements

- 24 cells: ready, loading, error, no-context × RTL/LTR × 320×844, 390×844, 1440×844. Required 18 cells are the ready/error/no-context subset.
- Ready: 6/6 cells made 8 API requests: three current snapshot calls plus five period/dashboard calls. Category and closure returned HTTP 200 `application/json` with non-zero bodies (representative sizes 240 and 386 bytes). All ready cells had one footer, zero console errors, zero failed requests, 265 DOM nodes, zero horizontal overflow, and no recorded long tasks.
- Loading: 6/6 cells captured the single footer while synthetic responses were delayed; DOM was 182 and no overflow/long tasks occurred. Five remained loading at capture; one completed before capture due timing.
- Error: 6/6 cells received four expected synthetic HTTP 500 responses and rendered recoverable server-error state. Footer remained singular; DOM was 81 and no overflow/long tasks occurred. Console output was limited to expected synthetic 500/HTTP-error messages.
- No-context: 6/6 cells made zero API requests, had one footer, 79 DOM nodes, no console errors, no overflow, and no long tasks.
- All cells exposed exactly one semantic footer with Version, Last update, and Release date; values were stable preview/unreleased metadata with no footer request or host effect.

## Source evidence

- `site/current-snapshot.js:10-15` uses `Promise.all` for the three current calls; `:125-140` increments generation, aborts superseded work, and ignores stale completions.
- `site/dashboard-data.js:12-23` issues the four dashboard range calls together.
- `site/api-client.js:59-145` validates status, content type, JSON, body, and `Items`/`TotalCount`; `:147-199` keeps current and native permit requests bounded and abortable.
- `site/assets/release-footer.js:6-21,24-40` derives only stamped preview metadata and renders the three fields without fetch/network work.

## Remediation fingerprints

- `qc-app-rendered-browser-matrix-fails-synthetic-analytics-cycle2` (`T-504`,`T-505`): addressed for this exact preview by ready-cell category/closure responses with non-zero body bytes, HTTP 200, JSON content type, and clean ready rendering.
- `uat-local-app-page-category-closure-response-body-cycle2-v1` (`T-504`,`T-505`): addressed by the same independent route observations; the synthetic error fixture remained non-ready and recoverable.
- `qc-preview-identity-unavailable-cycle2` (`T-501`,`T-505`): addressed; exact URL/head were supplied, frame URL matched, and footer head prefix matched.

## Stable finding

`perf:plan:equipment-approval-performance-budgets-undefined:v1` remains open (`medium`, `high`, `T-501`–`T-505`). `shared/plan.md:90,96` and `shared/tasks.json` T-504 criterion at line 120 require request/bytes/concurrency/volume/render/DOM/long-task/lifecycle-burst/footer measurements but provide no numeric maxima or approved high-volume cardinalities. Preview measurements are healthy but cannot be judged against an explicit release budget.
