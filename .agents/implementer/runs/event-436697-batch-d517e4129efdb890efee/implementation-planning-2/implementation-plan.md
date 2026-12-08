# Implementation-ready plan — T-501 through T-505

## Findings and evidence

`uat-403-equipment-breakdown-raw-id-expectation-v1` and
`qc-403-equipment-id-detail-assertion-v1` are both high/high and assigned to
`T-502`/`T-505`. UAT evidence is 41/42 and points to
`tests/uat/three-dashboard.uat.test.mjs:44-52`, where `[["3",2]]` conflicts
with the approved explicit unknown label. QC evidence is 65/65 but confirms
the same UAT gate remains 41/42. These are pending test-authoring and
cross-suite verification work, not completed fixes.

The future change updates/ retires only the stale expectation: a validated
`EquipmentTypeName` is user-facing; without one assert `סוג ציוד לא זמין`.
Retain population counts, zero/null/date behavior, duplicate/conflict checks,
and bounded diagnostics. Preserve the source contracts at
`site/equipment-breakdowns.js:23-35` and `site/current-snapshot.js:83-104`, and
the aligned QC contract at `tests/qc/current-batch-qc.test.mjs:45-63`.

## T-501 — exact preview review boundary

Review only commit `c807806975335af852890390c985f9fd1e8a3f04`, its exact
preview URL, and its assets. Record unavailable URL/digest/permission/footer
metadata honestly; never substitute a later head or invent release data.
Review management, equipment, permits, full-width layout, Israeli dates, active
equipment, native permit navigation, RTL/LTR, 320×844/390×844/1440×900, and
loading/ready/empty/stale/error/no-context/terminal-auth states. Defer
workbook-dependent SLA, treatment classifications, and extra metrics. No
source/test edit, merge, deployment, release, or action completion.

## T-502 — equipment implementation and test authoring

Future source ownership: `site/api-client.js` (approved endpoint and bounded
lifecycle); `site/data-mappers.js` and `site/current-snapshot.js` (envelope,
identity, dates, active flag, names, duplicates, page completeness and
`TotalCount`); `site/equipment-breakdowns.js` (validated names or explicit
localized unknown); `site/dashboard-data.js`/`site/app.js` (generation-bound
orchestration, graph validation, atomic render, explanations and text/table
equivalents); `site/index.html`/`site/app.css` (accessible responsive RTL/LTR
containers, focus, 44px targets, no page overflow).

Validate raw equipment plus approved dictionary before deriving named graph
series. Every graph/table needs title, unit/population/date/timezone/count-grain
explanation, stable order, accessible equivalent, and honest zero/null/
unavailable/incomplete state. Hidden panels and local paging issue no request.
Future test edits are limited to the stale UAT seam and aligned QC coverage;
never regress source validation to satisfy an ID assertion.

## T-503 — approval reconciliation and navigation

Future source ownership: `site/api-client.js`, `site/data-mappers.js`,
`site/dashboard-data.js`, `site/app.js`, and `site/host-services.js`.
Require a confirmed browser-callable requirement denominator, branch/type
scope, submitted approvals, validity fields, and evaluation date. Deduplicate
identities, apply approved status precedence, derive missing/expired from one
population, and atomically reject unknown, contradictory, incomplete, or
non-reconciling data. A missing submission is missing; ended validity is
expired/overdue at the approved boundary. Navigate exactly once per ready
activation as `{Url: "#/Permits/Dashboard"}`; stale/revoked/duplicate/hidden
effects are denied.

## T-504 — lifecycle, trust, state, and footer

Future source ownership: `site/index.html`, `site/app.css`, `site/app.js`,
`site/dashboard-machine.js`, `site/host-bootstrap.js`, `site/host-context.js`,
`site/host-services.js`, `site/api-client.js`, packaged
`site/assets/simplyvibe-client.js`, and packaged release-footer assets. Use the
actual SDK with an exact trusted parent origin, register handlers before
`ready()`, validate API address/token, and dispose on `pagehide`. Wrong
source/origin/session, direct/fallback/rejected readiness, and hostile labels
cause zero authenticated requests/privileged commands; relays preserve context
and new user actions omit inherited context.

Keep host-waiting, no-context, loading, ready, empty, stale, recoverable error,
terminal authorization, and contract-error states independently observable.
Keep exactly one in-flow footer outside state content in every state and
viewport: Version, Last update, Release date. Preview is `Preview` / `Not
released`; absent or malformed metadata is `Unavailable`; no runtime/API/event
date or user value substitutes and footer has no network/auth/host effect.

## T-505 — inventory-aware future gate

Planning-time read-only discovery found 13 site `*.test.js`, 7 QC tests (2 JS,
5 MJS), 5 UAT MJS, and 1 harness MJS; no CJS/spec files. Rediscover all
`*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` immediately before execution,
because accepted reports document filesystem drift. Do not run concurrent full
browser suites. Future test-authoring covers both fingerprints, equipment
names/unknowns/populations/dates/graphs, approval denominator and boundaries,
stale/error/re-entry, hidden panels, keyboard/focus/44px, RTL/LTR overflow,
CSP/disclosure, performance budgets, footer variants, and Navigate lifecycle.

Run later, sequentially and exactly:

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
node --test tests/qc/*.test.js tests/qc/*.test.mjs
node --test tests/uat/*.test.mjs
node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

The harness must use the actual packaged SDK/GuestBridge with all traffic
intercepted at `https://milgam.ylm.co.il/controller-host-fixture/`; no fake
adapter/readiness/command or real tenant/API traffic. Record inventory,
candidate identity, totals, skips, failures, screenshots/logs, and truthful
preview metadata. Any failure, skip, omitted extension, missing API contract,
budget excess, or unavailable exact-preview evidence blocks its gate.

Register controller-approved maxima for requests/concurrency/retries/aborts,
representative volumes, bytes, render/mapping time, DOM, long tasks, footer
size, overflow, and ten activation accounting before implementation evidence.
No task is complete here; preview binding, tenant permission, stamping,
deployment, merge, release, lifecycle calls, and controller transitions remain
controller-owned.
