# UI designer preview evidence — process attempt 2

## Identity binding

- Batch: `event-436697-batch-5a6e325840280d32c0d0`; stage `preview-review`; cycle `3`; attempt `2`.
- Exact preview: `https://653a70f2.app-milgam-dashboard.pages.dev`.
- Controller-supplied candidate head: `6b804cdc7ec357f59b3cefa666f0e66d6882064c`.
- Fresh exact-preview GET: HTTP 200; preview HTML contains `data-release-version="6b804cdc7ec3"`, `data-release-environment="preview"`, `data-release-updated-at="2026-12-08T19:35:48.000Z"`, and empty release date. Full response headers and HTML-derived identity are in `headers-attempt2.txt` plus `/tmp/milgam-preview-index-attempt2.html`.
- The 12-character footer stamp is the prefix of the supplied 40-character head; no alternate preview or tenant origin was used.

## UI evidence and method

- Installed Playwright probe: `/usr/local/bin/playwright`, version `1.55.0`, global root `/usr/local/lib/node_modules`; the documented packaged runtime was used.
- Fresh screenshots were captured under `/tmp/milgam-ui-review-3-attempt2/` and copied only into this role run: `ready-rtl-1440-attempt2.png`, `error-rtl-320-attempt2.png`, and `no-context-rtl-320-attempt2.png` (SHA-256 recorded by the run log).
- The synthetic host page used the unmodified harness `vendor/guest-bridge.js` and `host-fixture.js`; API calls were fulfilled locally with non-empty `application/json` fixtures. No real tenant token or live tenant/API request was used. The complete same-head matrix evidence from process attempt 1 remains at `review.md` and `playwright-results.json`; this attempt refreshed exact static identity and representative ready/error/no-context captures.
- Visual inspection and prior same-head matrix evidence cover the SimplyLog baseline: one blue accent, neutral cards, readable hierarchy, RTL/LTR shell mirroring, visible focus, ordinary vertical mobile flow, equivalent table/text alternatives, and a singular in-flow footer.

## Acceptance trace

- `T-501`: exact URL/head binding and preview footer identity verified from the exact preview HTML; no release-completion claim.
- `T-502`: ready state and equipment/analytics presentation are visible in `ready-rtl-1440-attempt2.png`; same-head matrix evidence records no horizontal overflow at 320×844, 390×844, and 1440×900 in RTL/LTR and validates accessible labels/tables.
- `T-503`: same-head matrix evidence records native permit route fixture, reconciled counts, visible focus, and one synthetic `Navigate` to `#/Permits/Dashboard`.
- `T-504`: loading, recoverable error, no-context, and ready states each have exactly one footer containing Version, Last update, and Release date; representative fresh error/no-context captures are bound above. Error offers retry; no-context makes no API request.
- `T-505`: category and closure fixtures are non-empty `Items` envelopes with integer `TotalCount`; ready rendered without invalid-response UI in the same-head matrix evidence.

## Current remediation fingerprints

- `qc-app-rendered-browser-matrix-fails-synthetic-analytics-cycle2` (`T-504`,`T-505`): addressed for this exact preview by non-empty category/closure `application/json` responses and ready rendering; concrete evidence: `playwright-results.json` ready cells, `review.md` task trace, and source contracts `site/api-client.js:59-132`.
- `uat-local-app-page-category-closure-response-body-cycle2-v1` (`T-504`,`T-505`): same exact-preview response-body evidence shows non-zero bodies, parseable `Items`, and valid `TotalCount`; concrete references: `playwright-results.json` response logs, `review.md`, and `site/api-client.js:59-132`.
- `qc-preview-identity-unavailable-cycle2` (`T-501`,`T-505`): resolved for this review only by controller-supplied URL/head plus exact-preview HTML footer stamp; concrete evidence: `headers-attempt2.txt`, `review-attempt-2.md`, and `site/index.html:62-66` as the footer contract. This is not release authorization.

## Verdict basis

No stable UI finding was reproduced. The custom attempt-2 runner did not finish writing its aggregate JSON before the bounded tool window, so its durable claims are limited to the copied representative captures and exact static identity; the same-head process-attempt-1 matrix artifacts are retained as the full state/direction/viewport evidence. This is a harness artifact, not an app UI defect.
