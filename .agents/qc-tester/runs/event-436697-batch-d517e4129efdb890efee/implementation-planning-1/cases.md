# Planned QC cases

Each case is deterministic and later executable; fixture labels are stable names, not tenant data.

## T-501 — exact review boundary

- `T501-exact-c8078069`: load only the controller-supplied preview bound to `c807806975335af852890390c985f9fd1e8a3f04`; capture URL, head prefix, asset hashes, headers, and report unavailable rather than substituting a head if binding cannot be proved.
- `T501-tabs-date-scope`: management, equipment, permits tabs; Israeli dates and active equipment; native certificate/permit links; full-width shell; preserve deferred SLA/treatment/additional metrics.
- `T501-state-matrix`: host-waiting, no-context, loading, ready, empty, stale-last-good, recoverable error, terminal authorization, and fresh re-entry at 320x844, 390x844, 768x1024, 1440x900, each LTR/RTL. Assert no hidden-panel request, no page-level horizontal scroll, and footer visibility.

## T-502 — equipment

- `T502-name-map`: named approved type dictionary renders human name, never raw ID; missing/unknown name renders localized unknown/unavailable, not fabricated text. Hostile names are inert text.
- `T502-explanation`: each KPI/chart/table exposes title, unit, population, count grain, active/inactive treatment, date meaning/timezone, localized copy, accessible name, and text/table equivalent.
- `T502-graphs`: explicit required graph field fixtures render stable ordering and all required series; zero, null, invalid date, incomplete page, missing field, and unavailable contract are visually distinct and localized.
- `T502-reconcile`: duplicate/conflicting equipment IDs, mismatched totals/series, and invalid active flags fail atomically with recovery guidance; valid named data commits atomically. Hidden panel and local paging cause zero authenticated requests.
- `T502-responsive-a11y`: every graph/equivalent at all four widths in RTL/LTR; keyboard tab/activate, visible focus, semantic labels, contrast, 44px targets, zoom 200%, wrapping, bidi isolation, and no clipping/overlap.
- `T502-budget`: configured maxima with 1,000 synthetic rows: request count/concurrency/payload, bounded DOM descendants, render/long-task budget, and one request per permitted generation.

## T-503 — approvals

- `T503-requirement-fixtures`: no requirements; all missing; all valid; expired; exact expiry boundary; expiring; permanent; mixed branch/type scopes; unknown type; missing/incomplete fields. A requirement without approval increments missing; ended validity increments expired per evaluation date.
- `T503-dedupe-precedence`: duplicate requirement/approval identities, conflicting duplicates, approved precedence, unsupported/unknown retention. Reject contradictory/non-reconciling data atomically; never coerce to zero.
- `T503-reconcile`: denominator, valid/missing/expired/unknown buckets, type/status views, counts and percentages reconcile, including zero denominator. Show evaluation date and denominator beside summaries.
- `T503-navigate`: after readiness only, keyboard/click certificate activation emits exactly one `Navigate` with `Url` `#/Permits/Dashboard`; repeated activation is guarded. Hold command, revoke, release, settle late reply, and assert zero old-generation navigation/effects; verified fresh re-entry rotates session and alone recovers.

## T-504 — shared shell, trust, footer

- `T504-sdk-lifecycle`: instantiate packaged SimplyVibeClient/GuestBridge with verified parent/source/origin/session; assert no global adapter, fake ready, or fake executeCommand seam. Test rejected readiness, direct access, wrong source/origin/session, API destination mismatch, revocation, late replies, and fresh re-entry.
- `T504-state-recovery`: 400/401/403/500, timeout/offline, empty, stale, refresh/back-forward, double click, rapid selection, out-of-order responses, and re-entry. Preserve last-good data only for stale; terminal auth disables retry/effects until fresh authorized generation.
- `T504-disclosure`: response bodies, tokens, API addresses, arbitrary exceptions, hostile labels, and internal diagnostics never enter DOM/console-visible user copy; API-controlled labels remain inert.
- `T504-footer`: preview, production, absent, malformed, wrong environment, missing timestamps, and language changes; one semantic footer in loading/error/no-context/terminal/ready, network-independent, readable in RTL/LTR/mobile/desktop, no clipping or overlap.

## T-505 — inventory/release execution gate

Reconcile discovery with all four exact commands, record totals/skips/failures and evidence paths, and separately bind exact commit review (583618) from remediation candidate review (584470). Run no concurrent browser workers; use bounded serial execution and reject missing extension coverage. Preserve exact action order in the final structured report.
