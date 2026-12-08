# Preview-review UAT cases

Scope: exact preview `https://653a70f2.app-milgam-dashboard.pages.dev`, supplied PR head `6b804cdc7ec357f59b3cefa666f0e66d6882064c`, cycle 3 attempt 1. The preview was loaded inside an intercepted trusted-origin synthetic controller host. API traffic was intercepted at `https://api.ylm.co.il`; no real tenant token or tenant traffic was used.

| Case family | Coverage | Tasks | Result |
|---|---|---|---|
| UAT-PREVIEW-01..06 | Ready state, native permits, category/closure non-empty JSON, exact Navigate, footer, ARIA, console/network, RTL/LTR × 320×844/390×844/1440×900 | T-501..T-505 | 6/6 pass |
| UAT-PREVIEW-07..12 | Recoverable category/closure HTTP 500, visible error, expected Failed-to-load-resource stimuli, footer, both directions/viewports | T-501,T-504,T-505 | 6/6 pass |
| UAT-PREVIEW-13..18 | Loading state under delayed synthetic APIs, footer, both directions/viewports | T-501,T-504,T-505 | 6/6 pass |
| UAT-PREVIEW-NOCONTEXT-01 | Direct preview without host context, no API requests, host-waiting UI and footer | T-501,T-504,T-505 | pass |
| UAT-PREVIEW-LIFECYCLE-01 | In-flight revocation, zero post-revocation requests/effects, disabled controls, fresh generation-2 re-entry | T-501,T-503,T-504,T-505 | pass with finding |
| UAT-PREVIEW-AUTH-403-01 | Synthetic 403, authorization-expired state, no command effect; expected browser 403 stimulus | T-501,T-503,T-504,T-505 | pass |
| UAT-PREVIEW-ABORT-01 | Synthetic category abort, recoverable network error; downstream cancellations classified by endpoint | T-504,T-505 | pass |

All cells recorded footer text/count, accessibility snapshot, request/response status/content type/body bytes/JSON shape where applicable, console/page errors, DOM/overflow metrics, and teardown. Expected 401/403/500/abort browser errors are not treated as defects; unexpected errors remain findings.
