# Planned acceptance cases

These are designs only. No local execution or preview validation occurred in plan review.

## UAT-501 — Candidate-bound entry, trust boundary, and SDK readiness

- Tasks: `T-501`, `T-504`, `T-505`.
- Goal/preconditions: enter via `/App/milgam-dashboard` with the packaged real SimplyVibeClient/GuestBridge, trusted fixture origin `https://milgam.ylm.co.il`, synthetic context/token/API fixtures, and no real tenant traffic.
- Steps/expected: before context, observe host-waiting with one truthful footer and zero API/host effects; deliver valid context and wait for real `ready()`; verify active panels request event/equipment POST `{}` and native permit GET only when activated; reject runtime origin/route substitution; hidden panels remain inert; bind effects to source/origin/session/generation.
- Negative/recovery: malformed context, wrong source/origin, missing contract, 401/403, expiry, disposal, and re-entry show safe unavailable/authorization states without token/body/API-address disclosure or privileged effects. Preview identity is deferred until final review.
- Mode: future automated harness/browser plus manual focus review; not executed.

## UAT-502 — Management data, empty/error/retry, and scope boundary

- Tasks: `T-501`, `T-504`, `T-505`.
- Goal/preconditions: synthetic complete, empty, slow, malformed, duplicate/conflict, invalid-date, hostile-label, 400/401/403/404/500, and retry fixtures; do not invent workbook-dependent metrics.
- Steps/expected: load valid data; exercise empty/incomplete envelopes; distinguish zero, null, unavailable, and incomplete; show population/grain, date/timezone, and exclusions; preserve last-good data only in marked stale state; retry/refresh without duplicate hidden requests; no partial reconciled view on failure.
- Footer: host-waiting, no-context, loading, ready, empty, stale, and recoverable-error each have exactly one in-flow footer containing `Version`, `Last update`, and `Release date`; trusted preview metadata reads `Preview` / `Not released`; missing/malformed metadata reads `Unavailable`; runtime clocks, event dates, refresh times, and user values cannot fill release fields.
- Mode: future fixture/browser workflow plus manual reading-order review; not executed.

## UAT-503 — Equipment names, explanations, graph/table reconciliation

- Tasks: `T-502`, `T-504`, `T-505`.
- Goal/preconditions: named/unnamed, duplicate/conflict, active/inactive, null-date, zero-row, missing-field, mismatch, hostile-label, and volume fixtures.
- Steps/expected: show validated `EquipmentTypeName`; unnamed entries show only localized unknown, never raw `EquipmentTypeId`; explain metric meaning, population grain, activity, date, and timezone; each graph has title/units/context, stable order, and equivalent table/text; series and totals reconcile atomically.
- Negative: invalid fields, conflicts, incomplete populations, missing graph series, and mismatches produce localized recoverable contract/unavailable state with no partial chart. Hidden equipment makes no request. Check RTL/LTR, focus, 44px targets, wrapping, and no page overflow at required viewports.
- Mode: future automated fixtures plus manual visual/accessibility review; not executed.

## UAT-504 — Native permit coverage and guarded navigation

- Tasks: `T-503`, `T-504`, `T-505`.
- Goal/preconditions: synthetic native response with `EvaluationDate`, `Totals.Required`, keyed `InEffect`/`Uncovered`, and keyed `ApproachingExpiration`/`Expired`/`VeryLate`/`Missing`, including zero-key omissions and malformed/duplicate variants.
- Steps/expected: render denominator, evaluation date, covered/missing/approaching/expired/very-late/overdue; apply `InEffect` includes approaching, overdue is `Expired + VeryLate`, Missing remains separate; reconcile to Required; malformed/missing series never become fabricated zero; never use obsolete CurrentPermits Search.
- Navigation: after SDK readiness, each authorized activation emits exactly one `Navigate { Url: "#/Permits/Dashboard" }`; before readiness, on revoke, held command, or stale generation emits zero effects; fresh re-entry permits only its new generation; failed navigation is retryable.
- Mode: future real-SDK harness with synthetic API/permission decisions; not executed and not tenant-permission proof.

## UAT-505 — Full lifecycle/state footer and disclosure truthfulness

- Tasks: `T-504`, `T-505`.
- Goal/steps: traverse host-waiting, no-context/unavailable, loading, ready, empty, stale-with-last-good-data, recoverable error, terminal authorization/revoked, and fresh recovery for each dashboard. Assert exactly one semantic footer in every state with `Version`, `Last update`, `Release date`; `Preview`/`Not released` for trusted preview metadata; `Unavailable` for absent/malformed metadata. Verify bidi isolation, Israeli date formatting, wrapping, no clipping, and zero footer network/auth/host-command effects.
- Negative: held/out-of-order responses, stale generations, hostile labels, API bodies, tokens, addresses, and exceptions reveal no secret or privileged effect; hidden panels and inert labels have no effects.
- Mode: future automated metadata/network instrumentation plus manual visual/accessibility review; not executed.

## UAT-506 — RTL/LTR responsive and keyboard completion

- Tasks: `T-502`, `T-503`, `T-504`, `T-505`.
- Goal/preconditions: later exact candidate and representative fixtures for every state.
- Steps/expected: at `320×844`, `390×844`, and `1440×900`, in RTL and LTR, use pointer, Tab/Shift+Tab, and tab-arrow controls; verify logical order, visible focus, headings/labels, 44px targets, long-name wrapping, chart alternatives, bidi-isolated values, footer placement, and no horizontal page overflow. Footer stays in-flow and truthful in every state.
- Mode: future browser geometry/focus checks plus manual visual/screen-reader review; not executed.

## UAT-507 — Slow response, expiry, revocation, retry, refresh, re-entry

- Tasks: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`.
- Goal/steps: hold approved requests, rotate/re-enter context, release responses out of order, fulfill in-flight 401/403, revoke during request/command, and inject network/server errors. Retain last-good data only when allowed and mark stale; otherwise show unavailable/error; assert zero old-generation requests/effects after revoke; fresh re-entry starts only the new generation; retry/refresh recovers without duplicate hidden requests; footer invariant holds throughout.
- Mode: future deterministic browser fixtures and actual controller host harness; not executed.

## UAT-508 — Inventory-aware execution and exact-preview handoff

- Tasks: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`.
- Goal/steps: immediately before test-authoring rediscover every `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}`; reconcile to the four sequential commands; run one browser worker with bounded timeout, guaranteed teardown, synthetic interception, and role-owned `tests/uat` only. Record browser/viewport/direction, fixtures, console/network, screenshots/traces, CSP/disclosure, request/bytes/concurrency/render/DOM/long-task/footer metrics, and all state/footer variants.
- Gate: any missing contract, failed/unsupported required check, skip, ownership violation, budget excess, or absent exact preview identity blocks its later gate and is never marked pass. Require exact preview URL, candidate/head, asset/runtime stamp, timestamp, and task binding before preview assertions; local approval cannot replace release review.
- Mode: future test-authoring/final preview review; not executed.

## Cross-task traceability

| Task | Cases |
|---|---|
| `T-501` | UAT-501, UAT-502, UAT-504, UAT-507, UAT-508 |
| `T-502` | UAT-503, UAT-506, UAT-507, UAT-508 |
| `T-503` | UAT-504, UAT-506, UAT-507, UAT-508 |
| `T-504` | UAT-501, UAT-502, UAT-503, UAT-504, UAT-505, UAT-506, UAT-507, UAT-508 |
| `T-505` | UAT-501 through UAT-508 |
