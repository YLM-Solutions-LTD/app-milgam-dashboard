# Exact-preview UAT evidence — cycle 1, attempt 2

- Preview: `https://af3639ff.app-milgam-dashboard.pages.dev`
- Controller-supplied head: `03c47862e320c73db39d3f714007eea7231ba49f`
- Preview HTTP status: `200`
- Runtime footer stamp: `03c47862e320 (תצוגה מקדימה)`, matching the supplied head prefix; the preview did not expose the full SHA in headers.
- Harness: Playwright 1.55.0, Chromium, one bounded browser run, real packaged GuestBridge/SimplyVibeClient, synthetic intercepted host/API responses only.
- Executable records: `23/23` completed (18 RTL/LTR × viewport/state matrix cells, silent-detach/re-entry, in-flight 403, immediate 403, abort, and no-context).
- Ready matrix: 6/6 cells were console/page-error clean; all used expected API responses and one truthful footer. Measured live DOM count was 255; no page-level horizontal overflow was observed at 320×844, 390×844, or 1440×900.
- Deliberate error stimuli: expected browser 500/403/aborted-resource messages were observed only in their injected cases and are classified as stimuli. The in-flight 403 targeted `POST /api/Entity/MilgamDashboardCurrentEvents/Search` with body `{}`.
- Silent detach: held command released after authorization removal produced zero navigation effects; re-entry rotated to generation 2 and recovered fresh data.
- Footer: ready, recoverable-error, loading, no-context, and the observed revocation/error snapshots exposed exactly one semantic footer containing Version, Last update, and Release date; values were preview/not released and did not use runtime/API dates for release metadata.

## Required acceptance result

The observable revocation case remains a failure. After the delayed in-flight `CurrentEvents` response returned 403, the page showed the expiry message and disabled controls, but the primary state remained `מתחבר ל-SimplyLog` / `ממתין להקשר מארח מאומת לפני טעינת נתונים.` This is a connecting/loading state, not a distinct terminal revoked state, and violates T-504’s requirement to remove connected/loading labels after observable revocation. The expected 403 browser resource error is not itself a defect.

Raw observations: `observations.json` in this run directory.
