# Implementation-planning approach — cycle 2, attempt 1

## Scope and guardrails

- Batch: `event-436697-batch-127d98a315459d9dc6f2`; app: `milgam-dashboard`; stage: `implementation-planning`; cycle: `2`; attempt: `1`.
- Followed the full `$simplyvibe-implementer` contract and the builder release-footer/host-service references.
- Read frozen `/workspace/.simplyvibe/input/{remediation-cycle-2.json,pending-actions.json,event.json}`, controller harness README, shared `plan.md` revision 7 and `tasks.json`, accepted current-batch planner/security/UAT/QC/UI/performance reports, and retained application source.
- No source or test edits, suite execution, browser preview, lifecycle/provider call, deployment, merge, release approval, or action completion occurred.

## Frozen action order

All actions are acknowledged in this exact order and none is marked complete: `583618`, `584366`, `584470`, `584539`. `584539` is operative and supersedes PR #11/`c807806975335af852890390c985f9fd1e8a3f04`; no old preview is substituted. Workbook-dependent SLA, treatment classifications, and additional coverage metrics remain deferred.

## Task-by-task implementation handoff

### T-501 — recovery candidate and contracts

At implementation start, bind all evidence to the new controller-published candidate only. Preserve management/equipment/permits, full-width layout, Israeli dates, native permit navigation, active-equipment coverage, and current completed source work. Verify the three approved POST search routes with `{}` bodies, complete envelopes, approved `https://milgam.ylm.co.il` → `https://api.ylm.co.il` mapping, and required equipment/permit fields. Do not fabricate a preview identity; absent URL/head/runtime stamp/capture time remains the final-preview finding `qc-preview-identity-unavailable-cycle2`.

### T-502 — equipment

Keep `EquipmentTypeName`/approved lookup as the only human label and use localized unknown text when absent; never expose `EquipmentTypeId`. Refactor the stale UAT raw-ID expectation and align QC detail assertions. Validate identity, names, activity, dates, population, duplicates/conflicts, graph fields, stable ordering, and atomic totals/series before rendering. Provide visible population/grain/activity/date/timezone explanations and accessible table/text equivalents.

### T-503 — permits

Implement only the browser-callable requirement/approval contract: denominator, branch/type scope, identity/status, validity/expiry, and evaluation date. Deduplicate and apply approved precedence; reconcile every bucket and denominator; distinguish unknown/incomplete from zero. Use exactly `executeCommand("Navigate", { Url: "#/Permits/Dashboard" })` after real readiness, once per authorized activation, with generation/revocation/late-reply guards.

### T-504 — lifecycle, states, footer

Retain real packaged `SimplyVibeClient`/XState and exact trusted-origin bootstrap, with handlers before readiness and disposal on `pagehide`. Keep independent host-waiting, no-context, loading, ready, empty, stale, recoverable-error, and terminal-revoked states; hidden tabs stay inert and stale generations cannot commit. Keep exactly one in-flow packaged release footer outside state mounts in every state, with visible Version, Last update, and Release date. Preview must say Preview/Not released; malformed/missing metadata must say Unavailable; no runtime/current/data-refresh timestamps.

### T-505 — inventory-aware verification and handoff

Immediately before execution rediscover all supported test/spec extensions and reconcile inventory to the four exact sequential commands from `shared/plan.md`; use one browser worker, bounded timeouts, guaranteed teardown, and intercepted synthetic traffic only. Register controller-approved numeric budgets before performance judgment. Bind every final browser artifact to the future preview URL/identity, candidate/head, asset/runtime stamp, and capture timestamp; missing or mismatched identity blocks final readiness but does not block this planning verdict.

## Verdict basis

`approve_with_findings`: the plan is implementable in browser-only HTML/CSS/JS, but five source/test/performance fingerprints remain future obligations and the cycle-2 exact-preview identity is unavailable and deferred to final preview review. This stage did not claim implementation readiness, preview readiness, release, or controller completion.
