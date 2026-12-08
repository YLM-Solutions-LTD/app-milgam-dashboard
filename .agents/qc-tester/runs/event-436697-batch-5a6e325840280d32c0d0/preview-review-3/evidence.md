# QC preview-review evidence — cycle 3, attempt 2

## Binding

- Batch/app/stage: `event-436697-batch-5a6e325840280d32c0d0` / `milgam-dashboard` / `preview-review` cycle 3 attempt 2.
- Exact controller-supplied preview: `https://653a70f2.app-milgam-dashboard.pages.dev/`.
- Exact controller-supplied PR head: `6b804cdc7ec357f59b3cefa666f0e66d6882064c`.
- Live HTML identity: `data-release-version="6b804cdc7ec3"`, environment `preview`, updated `2026-12-08T19:35:48.000Z`, released empty; this is the supplied head prefix and was observed in all 18 cells.
- Live response CSP includes `frame-ancestors https://milgam.ylm.co.il`; the actual preview was framed from that trusted origin. No real tenant token or API response was used.

## Fresh exact-preview browser run

- Command: `playwright test /tmp/qc-preview-review-3-attempt2.spec.mjs --output=/tmp/qc-preview-review-3-attempt2-cli-11 --reporter=list`.
- Runtime: `/usr/local/bin/playwright`, v1.55.0; one worker; fresh context and guaranteed close per cell.
- Matrix: 18/18 cells executed: ready, recoverable 401 error, and no-context × RTL/LTR × 320×844, 390×844, 1440×900.
- Ready: all 6 cells received non-empty `application/json` responses for category and closure routes (`POST /api/Entity/MilgamDashboardByCategory/Search` and `POST /api/Entity/MilgamDashboardClosureByCategory/Search`, 240 bytes each), plus valid event/equipment/period/division/summary/permit fixture responses. The ready cells rendered data, no unexpected failed requests, and zero touch-target violations.
- Ready failure: all 6 cells logged `[milgam-dashboard.machine] Service aborted {successType: PERIODS_LOADED, requestId: 1}` and `[milgam-dashboard.api] Request aborted {dataset: MilgamDashboardByMonth}` during initialization. This violates the plan's ready-cell requirement for zero aborted analytical requests and clean console/network state. Exact evidence is in `browser-artifacts-attempt2/results.json`.
- Error: all 6 cells received expected synthetic HTTP 401 JSON responses; visible authorization-expired recovery text was present. Browser `401 (Unauthorized)` messages and request cancellations were classified as expected stimuli for the injected case; no secret/body leakage or unexpected endpoint was observed.
- No-context: all 6 cells made zero API requests and had zero console errors or failed requests.
- Footer: every cell, including loading/error/no-context render paths reached by the run, had exactly one semantic footer with Version, Last update, and Release date; values were `6b804cdc7ec3 (תצוגה מקדימה)`, `8.12.2026, 19:35`, and `טרם פורסם`.
- Responsive/accessibility/visual: no horizontal overflow, 3 named tabs with one selected, headings present, visible buttons >=44px in all cells, and 18 screenshots under `browser-artifacts-attempt2/`.

## Local regression evidence

- Site: `cd /workspace/src/apps/milgam-dashboard/site && npm test` — 74 passed, 0 failed/skipped.
- QC: `cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs` — 68 passed, 0 failed/skipped.
- UAT: `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs` — 49 passed, 0 failed/skipped.
- Controller harness: `cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — 2 passed, 0 failed/skipped.

## Remediation fingerprint dispositions

| Fingerprint | Tasks | Exact-preview/source/evidence disposition |
|---|---|---|
| `qc-app-rendered-browser-matrix-fails-synthetic-analytics-cycle2` | T-504, T-505 | Prior empty-body defect not reproduced: exact preview returned non-empty category/closure JSON, with `api-client.js:59-132` contract enforcement active. Current ready cells still fail clean-state acceptance because the separate `ByMonth` request aborts; see `browser-artifacts-attempt2/results.json`. |
| `uat-local-app-page-category-closure-response-body-cycle2-v1` | T-504, T-505 | Not reproduced: both exact-preview analytical routes returned HTTP 200, `application/json`, 240-byte non-empty `Items` envelopes in all ready cells. Source contract is `api-client.js:59-132`; evidence is the per-cell status/body-byte records in `browser-artifacts-attempt2/results.json`. |
| `qc-preview-identity-unavailable-cycle2` | T-501, T-505 | Satisfied for this review: exact supplied URL/head were bound, live footer prefix matched, and headers/HTML plus all fresh artifacts are tied to that URL/head. This does not grant release approval. |

## Stable finding

`qc-preview-ready-periods-abort-cycle3-attempt2-v1` — high severity, high confidence; tasks T-504/T-505. In every ready cell, the exact preview emits an aborted `MilgamDashboardByMonth` analytical request during initial dashboard loading, with console warning and cancellation, while the acceptance criterion requires ready cells to have zero aborted analytical requests and clean console/network. Source references: `site/dashboard-data.js:5`, `site/api-client.js:59-88`, `site/dashboard-machine.js:252-279`. Reproduction is the exact Playwright command above; evidence is bound to the exact head in `browser-artifacts-attempt2/results.json`.
