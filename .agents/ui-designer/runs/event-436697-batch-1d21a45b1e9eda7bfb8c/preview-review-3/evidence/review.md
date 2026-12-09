# UI preview review evidence

## Result

UI verdict: `approve` for `T-501` through `T-505`; no stable UI finding.

The exact preview/head was bound. Six ready cells (RTL/LTR × 320×844, 390×844, 1440×900), loading, recoverable error, no-context, and synthetic in-flight 401/403 expiry were exercised with Playwright and synthetic API fixtures. Ready cells rendered with zero console/page errors, one footer, 255 live DOM nodes, and zero horizontal overflow. Error/loading/revoked/no-context cells also had one footer. No real tenant token was requested.

## Concrete checks

- Ready API route count was 8 per cell: 7 POST Search routes plus native GET `/api/EventStatistics/permitsDashboard`; the supplied permit button produced exactly one `Navigate` effect to `#/Permits/Dashboard` under the real controller fixture.
- RTL metrics: `scrollWidth == clientWidth` at 304/304, 374/374, and 1424/1424; LTR metrics matched at the same viewports. Ready DOM count was 255.
- Visible focus: first focusable anchor had `rgb(239, 141, 34) solid 3px` outline and a 39.78px height, with no clipping. The full target matrix retains normal document vertical flow.
- Loading: footer count `1`, values `לא זמין` for all three fields before trusted release metadata was available.
- Recoverable 500 error: footer count `1`, state copy `התקבלה תשובה לא תקינה`, retry button present.
- No-context direct preview: `0` API requests and footer count `1`.
- In-flight 401 and 403: visible state `ההרשאה בוטלה`; header no longer says connected/loading; body says verified connection ended and displayed data was cleared; footer count `1`; command count `0`; re-entry advanced synthetic generation from 1 to 2 with no old effect accepted.
- Footer metadata is static preview metadata, says `Preview`/`Not released`, and is not populated from runtime clock, API data, or user input.

## Current fingerprints checked

- Prior UI fingerprint `ui-preview-revocation-403-retains-connecting-state-cycle1-v1`: not reproduced. Both real in-flight 401/403 routes now render the distinct revoked state; evidence is `auth401-rtl-390.json` and `auth403-rtl-390.json`.
- Prior preview fingerprint `uat-preview-revocation-leaves-loading-state-cycle3-v1`: not reproduced in the UI role's exact-head 401/403 runs. The UAT/QC role gates and local site-owned assertion remain controller-owned checks; this report does not waive them.
- Current cycle-3 fingerprint `qc-configured-terminal-revocation-expectations-stale-event436697-cycle2-v1`: acknowledged from `/workspace/.simplyvibe/input/remediation-cycle-3.json` and remains implementation-owned at `site/tests/current-snapshot.test.js:112-126`; it is not reassigned to UI/QC/UAT by this report.
- Prior `qc-preview-ready-periods-abort-cycle3-attempt2-v1`: no UI console/page errors or aborted request appeared in the six clean ready cells under the current synthetic fixtures. This is UI evidence only, not closure of the QC role's independent gate.
- Prior `perf-plan-equipment-approval-performance-budgets-undefined-v1`: the current shared tasks contain explicit numeric budgets; no UI finding is raised. Performance approval remains a separate role/controller gate.

## Limitations and skips

- Tenant authorization, production data, controller release approval, and lifecycle completion are not proven by synthetic fixtures.
- The first temporary runner had an invalid query parameter and was discarded as harness setup, not app evidence. The corrected run used an encoded exact preview URL and the real packaged GuestBridge; it completed with exit code 0.
- For LTR layout, a synthetic host page used the same packaged GuestBridge with `LanguageDirection: ltr`; the controller stock fixture is Hebrew/RTL-only. RTL permit navigation was separately verified with the stock controller fixture.
- ImageGen output is illustrative only; `imagegen-reference.png` is stored outside `site/` and does not override written acceptance criteria.
