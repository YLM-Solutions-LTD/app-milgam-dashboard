# UAT cases and traceability

All cases map to T-501 through T-505 unless noted.

- `UAT-PREVIEW-01`–`06`: ready state, valid event/equipment/native permit fixtures, exact `{}` event/equipment POST bodies, permit GET, accessible content, one navigation effect, RTL/LTR and required viewports.
- `UAT-PREVIEW-07`–`12`: injected HTTP 500 category/closure failures. Expected browser resource errors were accepted only with the visible recoverable server-error state, retry action, no host effect, and no page exception.
- `UAT-PREVIEW-13`–`18`: delayed loading state across RTL/LTR and required viewports; no premature host effect, one footer, no overflow.
- `UAT-PREVIEW-LIFECYCLE-01`: real host revoke during in-flight reads, no post-revoke effects, then real bridge re-entry and generation-2 recovery.
- `UAT-PREVIEW-AUTH-403-01`: injected expected 403; verified no navigation and unavailable/non-ready UI.
- `UAT-PREVIEW-ABORT-01`: injected cancellation for `MilgamDashboardByCategory`; verified recoverable error and no host effect.
- `UAT-PREVIEW-NOCONTEXT-01`: direct preview entry without trusted host context; verified zero API traffic and unavailable host-entry UI.

The exact observed records are in `evidence/observations.json`; summarized results are in `evidence/summary.json`.
