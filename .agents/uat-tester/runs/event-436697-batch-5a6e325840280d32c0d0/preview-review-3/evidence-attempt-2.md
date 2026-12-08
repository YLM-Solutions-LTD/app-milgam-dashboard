# UAT evidence — preview-review cycle 3 attempt 2

## Exact preview identity

- Controller-supplied URL: `https://653a70f2.app-milgam-dashboard.pages.dev`.
- Controller-supplied PR head: `6b804cdc7ec357f59b3cefa666f0e66d6882064c`.
- Preview response: HTTP 200, `content-type: text/html`, `content-length: 8966`.
- Served footer runtime stamp in ready, loading, error, and no-context observations: `6b804cdc7ec3 (Preview)` / Hebrew equivalent. This matches the first 12 characters of the supplied head. Public response headers do not expose the full SHA; evidence binds to the controller-supplied URL/head and records the runtime-prefix match without inventing a full-SHA claim.
- Fresh browser artifact directory: `/tmp/milgam-uat-preview-review-3-OLJrKN`.
- Durable raw observations: `evidence/observations.json` (fresh attempt-2 run output).

## Results

- 22/22 cases passed executable harness assertions; the role verdict is still `reject` because one required lifecycle acceptance assertion failed.
- Ready matrix 18/18 passed across RTL/LTR and 320×844, 390×844, 1440×900. Category response was HTTP 200, `application/json`, 240 bytes, `Items` array, `TotalCount: 2`; closure response was HTTP 200, `application/json`, 386 bytes, `Items` array, `TotalCount: 2`. Ready cells had zero console/page errors and exact permitted API routes.
- Footer was exactly one semantic in-flow footer in ready/loading/error/no-context states. Values were `Version 6b804cdc7ec3 (Preview)`, `Last update 12/8/26, 7:35 PM`, and `Release date Not released` (Hebrew equivalents in RTL).
- No-context showed host-waiting copy, one footer, and zero API requests.
- Synthetic HTTP 500 and 403 cases showed visible recovery/authorization-safe UI with no privileged command effect. Expected browser `Failed to load resource` messages for injected statuses were not classified as defects.
- Abort case recorded the exact category endpoint and downstream cancellation/empty-body cascade as the expected injected abort case.
- Lifecycle case: after revocation during delayed requests, `beforeRevoke=0`, `afterRevoke=0`, no command effects, and no console/page errors. However the visible state was `מתחבר ל-SimplyLog / ממתין להקשר מארח מאומת לפני טעינת נתונים` (connecting/waiting for verified host context), with no distinct terminal authorization-revoked/expired message. Generation-2 re-entry recovered and loaded fresh data.

## Remediation fingerprint reconciliation

- `qc-app-rendered-browser-matrix-fails-synthetic-analytics-cycle2` — addressed on the exact preview. Evidence: this file and `evidence/observations.json`, ready cases UAT-PREVIEW-01..06; source contract/parse path `/workspace/src/apps/milgam-dashboard/site/api-client.js:150-176`; no empty analytical bodies observed.
- `uat-local-app-page-category-closure-response-body-cycle2-v1` — addressed on the exact preview. Evidence: this file and `evidence/observations.json`, the same ready cases; source validation path `/workspace/src/apps/milgam-dashboard/site/api-client.js:150-176`; category/closure were non-empty parseable envelopes.
- `qc-preview-identity-unavailable-cycle2` — exact URL and supplied head were available for this review, with HTTP 200 and footer prefix match recorded above. Full SHA is not independently exposed by the preview response, so the binding is limited to the controller-supplied identity plus runtime-prefix evidence.
- `uat-preview-revocation-leaves-loading-state-cycle3-v1` — remains open and reproduced. Exact evidence: `evidence/observations.json`, case `UAT-PREVIEW-LIFECYCLE-01`; exact preview URL above. Relevant source references: `/workspace/src/apps/milgam-dashboard/site/current-snapshot.js:143-148` emits terminal authorization state on invalidation, while `/workspace/src/apps/milgam-dashboard/site/app.js:272-277` derives connection copy only from `awaitingHost` and `/workspace/src/apps/milgam-dashboard/site/app.js:433-450` renders the host-waiting/loading cards. Deployed behavior did not present the required distinct terminal revoked state before re-entry.

## Constraints

No source, tests, site, shared artifacts, provider/lifecycle APIs, Git, deployment, merge, or tenant state were modified or accessed. This report does not claim release approval or controller completion.
