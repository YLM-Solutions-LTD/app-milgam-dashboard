# Security evidence

## Exact preview identity

- Preview URL: `https://653a70f2.app-milgam-dashboard.pages.dev/`.
- Supplied head: `6b804cdc7ec357f59b3cefa666f0e66d6882064c`.
- Browser frame URL matched the supplied preview origin exactly.
- Deployed footer stamp: version `6b804cdc7ec3`, environment `preview`, updated `2026-12-08T19:35:48.000Z`, released-at empty. Rendered as `6b804cdc7ec3 (Preview)` / `Not released`.
- Preview response CSP was strict same-origin script/style/object/form policy with only approved API connect origins and configured frame ancestors.
- Local/deployed SHA-256 matched for `app.js`, `host-context.js`, `host-bootstrap.js`, `host-services.js`, `api-client.js`, `assets/release-footer.js`, and `assets/simplyvibe-client.js`. `index.html` differs only by host-injected CSS query stamps and release metadata attributes.

## Exact-preview browser observations

- Ready with local synthetic API fixtures: host parent `https://milgam.ylm.co.il`; guest `https://653a70f2.app-milgam-dashboard.pages.dev`; all authenticated requests went only to `https://api.ylm.co.il`; no Authorization header was observed on preview assets or host traffic.
- Synthetic analytical responses were non-empty `application/json` `Items` envelopes: category 260 bytes and closure 406 bytes. Hostile category labels rendered as text (`<img src=x onerror=alert(1)>`), with zero dialogs; no executable element/event handler was created.
- Direct/no-context: zero API requests; host-waiting state; exactly one semantic footer with the same Preview/Not released stamp.
- Synthetic 403: authorization entered host-waiting/expired-permission behavior; no old-generation continuation was observed. Footer remained singular and truthful. A private marker in the synthetic error body was not exposed in captured app text.
- Held Navigate followed by controller revoke/release: `effects: []`; no post-revocation navigation.
- Source controls supporting the observations: `site/host-bootstrap.js` session/origin binding and disposal; `site/host-context.js` parent/source/origin and approved API-origin validation; `site/api-client.js` fixed API base, metadata-only diagnostics, and 401/403 revocation; `site/app.js` escaped untrusted labels and exact Navigate; `site/assets/release-footer.js` exact environment validation and `textContent` rendering.

## Remediation fingerprints

- `qc-app-rendered-browser-matrix-fails-synthetic-analytics-cycle2` (`T-504`,`T-505`): not reproduced. Exact preview accepted locally fulfilled non-empty category/closure bodies and rendered ready content without invalid-response or aborted analytical requests.
- `uat-local-app-page-category-closure-response-body-cycle2-v1` (`T-504`,`T-505`): not reproduced under the same exact-preview route/body assertions; both route responses were non-zero JSON `Items` envelopes.
- `qc-preview-identity-unavailable-cycle2` (`T-501`,`T-505`): closed for this preview-review gate. Exact URL, head binding, footer runtime stamp, and capture date were supplied and observed. This does not establish tenant authorization or controller release approval.

## Limitations

- Synthetic permission and API fixtures prove client boundary behavior only; they do not prove tenant permissions, server authorization, deployment ownership, or release approval.
- The general repository Playwright command encountered unrelated/stale non-security test-runner failures; the verdict relies on the dedicated exact-preview Playwright probe and source evidence, not those failures.
