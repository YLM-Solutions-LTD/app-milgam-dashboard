# Focused QC/test-authoring plan

## T-501 — exact review boundary

- `T501-exact-c8078069`: verify URL/preview binding, requested commit, delivered asset digests and headers; reject substitution of another head or production asset. If unavailable, record the exact gap.
- `T501-scope`: exercise management, equipment, permits, full-width layout, Israeli dates, active equipment, native permit navigation, and deferred metrics exclusion.
- `T501-states`: host-waiting, no-context, loading, ready, empty, stale-last-good, recoverable error, terminal authorization, and fresh re-entry at 320×844, 390×844, 768×1024, and 1440×900 in LTR/RTL. Assert no hidden-panel request, no horizontal page scroll, and footer presence.

## T-502 — equipment names, explanations, graphs

- `T502-name-contract` in `tests/qc/current-batch-qc.test.mjs` and `tests/uat/three-dashboard.uat.test.mjs`: named fixtures render only validated human names; unnamed/unknown fixtures render `סוג ציוד לא זמין`; no assertion accepts raw ID `3` as a label. Preserve population counts.
- `T502-data-integrity`: duplicate/conflicting IDs, invalid dates/active flags, null dates, zero rows, incomplete pages, missing names, mismatched totals and series fail atomically with localized recovery/unavailable state. Cross-check `site/equipment-breakdowns.js:23-35` and `site/current-snapshot.js:83-104`.
- `T502-explanations`: every chart/table has title, unit, population, count grain, active/inactive treatment, date meaning/timezone, stable order, accessible text/table equivalent, and inert API-controlled labels.
- `T502-graphs`: explicit required graph fields only; named and unnamed type cases; zero/null/unavailable distinction; narrow and desktop RTL/LTR, keyboard focus, visible focus, semantic names, contrast, 44px targets, bidi-safe text, and no clipping/overlap.
- `T502-budget`: measure request count/concurrency/payload, bounded descendants, render/long-task limits, and one current generation per allowed request with a 1,000-row fixture.

## T-503 — approval missing/expired reconciliation

- `T503-requirements`: no requirements, all missing, all valid, expired, exact expiry boundary, expiring, permanent, mixed branch/type, unknown type, and incomplete fields.
- `T503-reconcile`: requirement denominator, deduplicated approvals, valid/missing/expired/unknown buckets, status/type views, counts and percentages share one denominator and evaluation date. Contradictory or non-reconciling data commits nothing and shows localized recovery guidance; missing contract is visibly unavailable, never zero.
- `T503-navigate`: after readiness, click/keyboard activation emits exactly one `Navigate` with `Url` `#/Permits/Dashboard`; repeated activation is guarded. Hold/revoke/settle late responses and assert zero old-generation effects; only fresh verified re-entry recovers.

## T-504 — shell, lifecycle, trust, accessibility, footer

- `T504-sdk-lifecycle` in `tests/qc/sdk-bridge-qc.test.mjs` and the supplied harness: instantiate the actual packaged SDK/GuestBridge; verify Ready, session rotation, revocation, Navigate, wrong source/origin/session, direct access, and rejected readiness. Assert no global adapter, fake readiness, or fake command seam.
- `T504-recovery`: 400/401/403/500, timeout/offline, empty, stale, refresh, back/forward, double-click, rapid selection, and out-of-order replies. Preserve last-good data only for stale; terminal auth disables retries and effects.
- `T504-a11y-visual`: keyboard traversal/activation, focus indicators and restoration, semantic labels/error association, contrast, 44px targets, 200% zoom, directionality, wrapping, no overlap/clipping, and LTR/RTL at all four widths.
- `T504-footer`: one semantic footer in every state, `Preview`/`Not released` for preview, `Unavailable` for malformed/missing metadata, no network/auth/host-command effect, and readable bidi-isolated values.

## T-505 — release gate and inventory reconciliation

- `T505-inventory`: reconcile discovery against all four exact commands and record no omitted JS/MJS/CJS/spec extension, no required skip, and separate suite totals.
- `T505-fingerprints`: rerun both fingerprints independently; UAT must stop expecting `[["3",2]]` and assert validated name or localized unknown, while QC retains the same protection and bounded diagnostics.
- `T505-evidence`: record exact candidate identity, browser/version, viewport/direction/locale/timezone, fixture ID, screenshots, console/page errors, network and host-command logs, request/DOM/performance measurements, and truthfully unavailable preview metadata.
- `T505-boundary`: keep exact-commit review evidence for 583618 separate from remediation candidate evidence for 584470; no action completion, merge, deployment, release approval, lifecycle transition, or controller claim.

