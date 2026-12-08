# UAT preview-review cases — cycle 3 attempt 2

Scope: exact controller-supplied preview `https://653a70f2.app-milgam-dashboard.pages.dev`, supplied PR head `6b804cdc7ec357f59b3cefa666f0e66d6882064c`. The preview was loaded through a synthetic trusted-origin host using the packaged real SDK/GuestBridge. API calls were intercepted at `https://api.ylm.co.il`; no real tenant token or tenant traffic was used.

| Cases | Coverage | Result |
|---|---|---|
| UAT-PREVIEW-01..06 | Ready state, native permits, category/closure non-empty JSON, Navigate, footer, ARIA, console/network, RTL/LTR × 320×844/390×844/1440×900 | 6/6 pass |
| UAT-PREVIEW-07..12 | Recoverable category/closure HTTP 500, visible error, expected browser 500 stimulus, footer | 6/6 pass |
| UAT-PREVIEW-13..18 | Loading state under delayed synthetic APIs, footer | 6/6 pass |
| UAT-PREVIEW-NOCONTEXT-01 | Direct preview host-waiting state, zero API requests, footer | pass |
| UAT-PREVIEW-AUTH-403-01 | Synthetic 403, authorization-safe state, no command effect | pass |
| UAT-PREVIEW-ABORT-01 | Synthetic category abort and classified cancellation cascade | pass |
| UAT-PREVIEW-LIFECYCLE-01 | In-flight revocation, no post-revocation requests/effects, terminal revoked state, generation-2 re-entry | pass with stable finding: terminal revoked state absent |

All records captured footer count/text, accessibility snapshot, request/response status/content type/body bytes/JSON shape, console/page errors, and teardown. Expected 403/500/abort browser resource errors were treated as injected stimuli only.
