# Planned acceptance cases

These are UAT designs for the implementation and future exact-preview review. A case is not a pass until its stated browser/harness evidence is captured against the controller-authorized candidate.

## UAT-501 — Candidate-bound authenticated entry and dashboard isolation

- Tasks: `T-501`, `T-504`, `T-505`.
- Goal: enter through `/App/milgam-dashboard` with the packaged SimplyVibeClient/GuestBridge and expose only the authorized active dashboard.
- Preconditions: controller-supplied candidate URL/head/digest and timestamp; intercepted `https://milgam.ylm.co.il` host fixture; synthetic authorized context and approved API fixtures; no real tenant token.
- Steps and expected results: load before context and confirm host-waiting, visible truthful footer, zero API/host effects; deliver a valid context and wait for real SDK readiness; confirm only the active dashboard requests the three approved POST endpoints with `{}` and host-token/API-origin mapping; switch tabs by pointer and keyboard; hidden panels issue no requests; held/out-of-order responses cannot cross-commit; record console/network and candidate identity.
- Negative/recovery: wrong origin/source, missing context, malformed token/API address, direct access, 401/403, disposal, and fresh re-entry must show safe no-context/authorization states with no secret or privileged effect; old-generation responses are ignored.
- Modes: automated browser/harness plus manual keyboard/focus review; blocked if exact candidate or approved host harness is unavailable.

## UAT-502 — Management happy path, empty, contract failure, and refresh

- Tasks: `T-501`, `T-504`, `T-505`.
- Goal: verify the accepted management scope without inventing workbook-dependent SLA/treatment/coverage metrics.
- Preconditions: approved complete management contract fixtures and explicit deferred-metric decisions.
- Steps and expected results: load valid data, zero rows, null/incomplete envelopes, duplicate/conflicting rows, invalid dates, unsafe labels, slow response, network/400/404/500, and mismatched totals; render only reconciled values; distinguish zero, null, unavailable, and incomplete; explain unit, population, date meaning, timezone, and exclusions; charts have equivalent accessible table/text; active-dashboard refresh is isolated and preserves last-good data when a refresh fails.
- Expected state behavior: every loading, empty, ready, stale, and recoverable-error state has exactly one in-flow footer with Version, Last update, and Release date; preview is explicitly Preview/Not released; no data or viewer time is used as release metadata.
- Modes: automated fixture/browser workflow and manual chart/reading-order review; not executed in plan review.

## UAT-503 — Equipment names, explanations, and graph reconciliation

- Tasks: `T-502`, `T-504`, `T-505`.
- Goal: make equipment status understandable using validated names only.
- Preconditions: named, unnamed, duplicate/conflicting, inactive, null-date, zero-row, incomplete, high-volume, and reconciliation-mismatch fixtures with approved field set.
- Steps and expected results: open Equipment and verify validated `EquipmentTypeName` is shown; missing validated name shows the localized unknown/unavailable label and never a raw `EquipmentTypeId`; verify population/count grain, activity treatment, date/timezone, and active/inactive inclusion are visible; each required chart has title, unit/context, stable ordering, and equivalent accessible table/text; totals and series reconcile atomically.
- Negative/performance: hostile labels, invalid dates, conflicting IDs/names, missing graph fields, incomplete population, and mismatches yield localized recoverable contract/unavailable state with no partial chart; hidden tab does not fetch; measure requests, payload/decoded bytes, concurrency, DOM/render/long-task budgets for zero/one/high volume.
- Modes: automated fixtures/browser plus manual RTL/LTR and accessibility review; carried raw-ID assertion fingerprints are resolved only by aligned evidence, not by weakening validation.

## UAT-504 — Permit requirement denominator, precedence, and native navigation

- Tasks: `T-503`, `T-504`, `T-505`.
- Goal: reconcile missing/expired coverage and open the native permit view safely.
- Preconditions: browser-callable requirement/approval fixture with denominator, branch/type scope, identity/status, validity/expiry, evaluation date, duplicates, permanent approval, and mixed/unknown scope cases.
- Steps and expected results: exercise no requirements, all missing, valid, expired/overdue, expiry boundary, duplicates, contradictory approvals, unknown/incomplete data, 401/403, and zero denominator; show denominator/evaluation date beside all counts/percentages; apply approved precedence; never turn unknown/omitted data into zero; no partial ready view on non-reconciling input.
- Navigation: before SDK Ready, on revoke, on a held command, and after stale re-entry, activation emits zero effects; after real readiness each authorized activation emits exactly one `Navigate` with `{ Url: "#/Permits/Dashboard" }`, changes the parent hash, and late/old command replies have no effect; failed navigation clears busy state and allows retry.
- Modes: automated controller host harness and exact-preview browser workflow; synthetic permission decisions are not tenant-permission proof.

## UAT-505 — All-state footer and disclosure truthfulness

- Tasks: `T-504`, `T-505`.
- Goal: prove release metadata and sensitive-content behavior remain truthful in every state.
- Steps and expected results: traverse host-waiting, no-context/unavailable, loading, ready, empty, stale-with-last-good-data, recoverable error, terminal authorization/revoked, and fresh recovery for each dashboard; assert exactly one semantic in-flow footer per state with `Version`, `Last update`, and `Release date`; preview values are `Preview` and `Not released` (localized equivalent allowed), malformed/missing metadata is `Unavailable`; runtime clock, viewer/data-refresh time, event date, and user data never populate it. Inspect bidi isolation, wrapping, no clipping, and zero footer network/auth/host effects.
- Security/negative: hostile labels, API bodies, tokens, API addresses, and arbitrary exceptions are redacted from visible UI/footer; disclosure controls reveal only authorized content and remain inert when hidden.
- Modes: automated metadata truth table/network instrumentation plus manual visual/accessibility review.

## UAT-506 — RTL/LTR responsive and accessible completion

- Tasks: `T-502`, `T-503`, `T-504`, `T-505`.
- Goal: complete the workflows in Hebrew RTL and LTR without horizontal page overflow.
- Preconditions: exact candidate and representative data for every tab/state.
- Steps and expected results: at `320×844`, `390×844`, and `1440×900`, in RTL and LTR, use pointer, Tab/Shift+Tab, and tab-arrow navigation; verify logical order, visible focus, semantic labels/headings, 44px targets, wrapped long names, chart alternatives, bidi-isolated values, correct footer placement, and no page-level horizontal overflow. Ordinary vertical document flow is permitted for complete content.
- Modes: automated geometry/focus checks plus manual visual/screen-reader review; no pass is claimed from a standalone or absent preview.

## UAT-507 — Slow, failure, stale, retry, refresh, and re-entry recovery

- Tasks: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`.
- Goal: ensure users can recover without stale-generation effects or false data.
- Steps and expected results: hold each approved request, rotate/re-enter context, complete responses out of order, expire authorization with 401, revoke during a pending request/command, and fail with 403/network/server error; keep safe last-good data only when allowed and mark it stale; otherwise show localized error/unavailable; zero old-generation requests/commands/effects after revoke; fresh authorized re-entry starts only the new generation; retry and refresh recover without duplicate hidden requests; exact footer remains truthful in each transition.
- Modes: deterministic browser fixtures and actual controller host harness; no real tenant/provider calls.

## UAT-508 — Inventory-aware complete gate and evidence handoff

- Tasks: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`.
- Goal: bind all results to the candidate and prevent silent test omission.
- Steps and expected results: immediately before execution rediscover every `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` file; reconcile inventory; run exactly the four sequential commands in the shared plan with bounded timeout, one browser worker, guaranteed teardown, and zero required skips; record candidate URL/head/digest, browser/viewport/direction, fixtures, console/network errors, screenshots, CSP/executable origins, request/bytes/concurrency/render/DOM/long-task metrics, and footer variants. Any missing contract, failed/unsupported required workflow, skip, omitted file, budget excess, trust violation, or missing/mismatched exact-preview identity blocks the relevant gate and is reported, never converted to pass.
- Modes: execution/final-review gate only; not run in plan review.

## Cross-task traceability

| Task | Cases |
|---|---|
| T-501 | UAT-501, UAT-502, UAT-504, UAT-507, UAT-508 |
| T-502 | UAT-503, UAT-506, UAT-507, UAT-508 |
| T-503 | UAT-504, UAT-506, UAT-507, UAT-508 |
| T-504 | UAT-501, UAT-502, UAT-503, UAT-504, UAT-505, UAT-506, UAT-507, UAT-508 |
| T-505 | UAT-501 through UAT-508 |

