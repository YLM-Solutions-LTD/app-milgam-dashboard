# UAT test-authoring approach — cycle 3

Scope: `event-436697-batch-5a6e325840280d32c0d0`, app `milgam-dashboard`, stage `test-authoring`, cycle `3`.

Cases cover T-501 through T-505: trusted host bootstrap with the packaged real SDK/GuestBridge, current events/equipment/native permit contracts, equipment and permit navigation, lifecycle/re-entry/revocation, authorization/isolation/pagination/error/privacy, footer states, accessibility/visual/responsive behavior, network disclosure, and performance observations.

The app-page harness is UAT-owned at `/workspace/src/apps/milgam-dashboard/tests/uat/app-page-browser.uat.test.mjs`. It binds the actual `site/index.html` under the trusted fixture origin, uses synthetic `postMessage` host context and intercepted API fixtures, one Chromium worker, bounded waits, and `finally` teardown. It exercises exactly 18 cells: ready, recoverable error, and no-context × RTL/LTR × 320×844, 390×844, 1440×900. Analytical category and closure routes each receive positive non-empty `application/json` Items envelopes and empty, malformed, schema-invalid, HTTP-error, and abort fixtures.

Preview URL/SHA identity is unavailable before publication and is deferred to preview-review; no synthetic identity is used.
