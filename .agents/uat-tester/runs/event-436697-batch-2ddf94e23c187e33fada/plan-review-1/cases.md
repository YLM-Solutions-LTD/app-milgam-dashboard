# Planned acceptance cases

## UAT-401 — Authenticated entry and dashboard selection

- Tasks: `T-401`, `T-405`, `T-407`.
- Goal: enter through `/App/milgam-dashboard`, complete the actual SDK/GuestBridge handshake, and use three semantic dashboards without hidden effects.
- Preconditions: exact preview and digest/head; fully intercepted fixture host; synthetic authorized context; confirmed fixed endpoints for the selected dashboard.
- Steps/expected: before Ready, show host-waiting and issue zero API/host effects; after Ready, Management is selected and only its reports load; pointer plus RTL/LTR arrow keys select Equipment and Approvals with visible focus, correct heading/panel association, 44px targets, cached return, and at most one initial load per selected dashboard. Rapid switching with held, out-of-order responses must never cross-commit or let hidden panels issue unauthorized work.
- Modes: automated browser plus manual keyboard/screen-reader review. Final status blocked until an exact preview exists.

## UAT-402 — Management definitions, reconciliation, and disclosure

- Tasks: `T-402`, `T-405`, `T-407`.
- Goal: understand call volume, open work, SLA, closure time, scope, divisions, monthly trend, and maintenance SLA without invented values.
- Preconditions: approved open/SLA/closure/scope/category/exclusion/range definitions and exact complete report contracts.
- Steps/expected: validate zero, null, boundary SLA, mixed scope, alerts/deliveries exclusions, duplicates, incomplete pages, unsafe values, and reconciliation mismatch; compatible totals atomically display only after reconciliation; null/unavailable never becomes zero; every metric exposes period/unit; all divisions/categories remain reachable in stable order via keyboard paging/disclosure; changing a local page causes zero network calls; charts have equivalent text/table data and do not rely only on color.
- Modes: automated fixtures plus manual accessible-chart review. Blocked if definitions/contracts remain unconfirmed.

## UAT-403 — Equipment mutually exclusive status workflow

- Tasks: `T-403`, `T-405`, `T-407`.
- Goal: understand total equipment and treatment state by overall status, type, parent division, and month.
- Preconditions: approved population/identifier/active/timezone/precedence/boundary/horizon/grain definitions and complete reports.
- Steps/expected: fixtures cover yesterday, today, day 30, day 31, month/year rollover, inactive, missing date, duplicate/conflicting identifiers, unknown type/division, zero denominator, incomplete pages, and mismatch; each approved denominator classifies exactly once and reconciles; unknowns are explicit; no absent field is inferred from the current total-only snapshot; long sets remain complete through bounded keyboard-accessible paging with no remap/refetch on local paging.
- Modes: automated boundary/reconciliation/performance fixtures plus manual chart equivalence review. Blocked if definitions/contracts remain unconfirmed.

## UAT-404 — Approval coverage, validity, and exact Navigate

- Tasks: `T-404`, `T-405`, `T-407`.
- Goal: understand branch approval coverage/gaps and, if retained, open the permit dashboard safely.
- Preconditions: approved branch denominator, required matrix, deduplication/status precedence/permanent/expiry/percentage rules and complete branch/type reports.
- Steps/expected: cover no requirements, no approvals, duplicates, permanent approval, expired, today/day 30/day 31, missing and mixed types; counts and percentages reconcile to explicit denominators and zero denominator is not fabricated. Before Ready, permit activation emits no command. After Ready, each activation emits exactly one `Navigate {Url:"#/Permits/Dashboard"}` through the real bridge. Hold command, revoke, release: zero navigation; fresh verified re-entry rotates session and permits a new activation while old responses stay rejected.
- Modes: automated fixtures and actual controller harness. Blocked if definitions/contracts or exact preview are absent; fixture permissions remain non-tenant proof.

## UAT-405 — Complete state, error, stale, and recovery matrix

- Tasks: `T-401`, `T-402`, `T-403`, `T-404`, `T-405`, `T-406`.
- Goal: preserve truthful user-visible behavior across host-waiting, no-context, loading, empty, ready, stale, recoverable error, terminal authorization, and fresh recovery.
- Steps/expected: malformed/partial envelopes, unsafe labels/dates, duplicates, 400/404/500/network/abort/slow response yield bounded localized guidance without API address, response body, token, or arbitrary exception. A recoverable error allows a bounded retry. A 401/403/revocation retains safe last-good facts marked stale, disables ineffective retry, and causes zero old-generation API or host effects. Fresh distinct re-entry starts only the active dashboard's new generation. Superseded/aborted work cannot commit.
- Modes: automated browser/network interception. Exact-preview execution required later.

## UAT-406 — Refresh, concurrency, and bounded rendering

- Tasks: `T-401`, `T-405`, `T-407`.
- Goal: refresh only the active dashboard while keeping interaction responsive.
- Steps/expected: burst refresh and dashboard switching while requests are held; record initiated/aborted/completed/committed totals, decoded bytes, concurrent start spread, warmed mapper duration, render duration, long tasks, and descendants. Expected at representative approved maxima: mapping <100 ms, render <50 ms, no app-attributable task >=50 ms, <=600 dashboard descendants; local page/window changes neither refetch nor remap full payload.
- Modes: automated exact-preview browser measurement. Unsupported until maxima/contracts and preview are supplied.

## UAT-407 — RTL/LTR responsive and accessible operation

- Tasks: `T-401`, `T-402`, `T-403`, `T-404`, `T-406`, `T-407`.
- Goal: complete every dashboard workflow in Hebrew RTL and LTR without clipping or page scrolling.
- Steps/expected: at 320x844, 390x844, and 1440x900, plus zoom, exercise pointer, Tab/Shift+Tab and tab-arrow navigation; expect logical ordering, visible focus, correct language/direction, wrapped long labels, stable tables/disclosure, no horizontal page overflow, page errors, or inaccessible color-only meaning.
- Modes: automated geometry/focus checks plus manual visual/a11y review on exact preview.

## UAT-408 — Truthful release footer in every state

- Tasks: `T-406`, `T-407` and cross-task all-state coverage.
- Goal: always identify Version, Last update, and Release date without confusing release metadata with data freshness.
- Steps/expected: exactly one in-flow `footer[data-simplyvibe-release]` follows state-dependent content and uses unchanged same-origin packaged JS/CSS. Repeat every dashboard and every state from UAT-405 in RTL/LTR at all viewports. Missing/malformed values show localized Unavailable; preview shows explicit Preview and Not released/טרם פורסם; production synthetic data formats only trusted stamped version/source/release values. Footer causes zero auth, network, or host command effects, wraps without clipping/bidi confusion, and never substitutes page-open, viewer-current, event, refresh, or data-update time. Exact preview version must equal reviewed head's first 12 SHA characters; production publication time is controller-frozen only.
- Modes: automated metadata truth table/network instrumentation plus browser geometry/manual review.

## UAT-409 — Direct access, expiry, re-entry, and refresh/navigation persistence

- Tasks: `T-401`, `T-404`, `T-405`, `T-406`, `T-407`.
- Goal: recover safely across direct access, refresh, session expiry, and host navigation.
- Steps/expected: direct preview access shows branded no-context state plus footer and issues zero authenticated requests/commands. Host refresh/re-entry restores active behavior only after a distinct verified Ready. Refresh during pending requests rejects old completions. Navigate success changes parent hash exactly; failure preserves data, clears busy state, and allows a new activation. `pagehide` disposal leaves no unhandled rejection.
- Modes: automated exact-preview harness; real tenant permission configuration remains an explicit limitation.

## UAT-410 — Candidate identity, CSP, traffic, and full-suite gate

- Tasks: `T-405`, `T-406`, `T-407`.
- Goal: ensure evidence belongs to the exact candidate and no test inventory is omitted.
- Steps/expected: record preview URL, reviewed digest/head, browser, viewport, direction, case results, console/network failures, CSP, executable request origins, asset hashes, and footer version. Route fixture/preview assets locally as authorized, abort all other host/API traffic, and observe zero third-party executable requests. Rediscover all JS/MJS/CJS test/spec files, reconcile counts to commands, run all configured commands, and reject readiness for any failure, skip, omitted extension, critical high-confidence issue, or required workflow failure.
- Modes: automated inventory/suites and exact-preview browser evidence.

