# Implementation-ready plan — T-501 through T-505

## Evidence and current disposition

Current remediation fingerprints, both high severity/high confidence:

1. `uat-403-equipment-breakdown-raw-id-expectation-v1`, assigned to `T-502`,
   `T-505`: accepted UAT evidence reports 41/42 and identifies
   `tests/uat/three-dashboard.uat.test.mjs:44-52`, where `[["3",2]]` conflicts
   with the approved unknown-label behavior.
2. `qc-403-equipment-id-detail-assertion-v1`, assigned to `T-502`, `T-505`:
   accepted QC evidence reports 65/65 while confirming the same UAT gate is
   41/42; the stale expectation is the cross-suite alignment defect.

These are not source regressions and are not fixed in this planning run. The
future test-authoring change must update/retire only the stale UAT assertion:
named fixtures assert the validated human-readable name, unnamed fixtures
assert `סוג ציוד לא זמין`, and population/date/duplicate/conflict/bounded
validation checks remain intact. The aligned QC seam is
`tests/qc/current-batch-qc.test.mjs:45-63`.

Relevant immutable evidence:

- `/workspace/.simplyvibe/input/remediation-cycle-2.json`
- `/workspace/.simplyvibe/input/pending-actions.json`
- `/workspace/src/apps/milgam-dashboard/.agents/shared/plan.md`
- `/workspace/src/apps/milgam-dashboard/.agents/shared/tasks.json`
- `.agents/uat-tester/runs/event-436697-batch-d517e4129efdb890efee/test-authoring-1/report.json`
- `.agents/uat-tester/runs/event-436697-batch-d517e4129efdb890efee/test-authoring-1/evidence/inventory-and-results.md`
- `.agents/qc-tester/runs/event-436697-batch-d517e4129efdb890efee/test-authoring-1/report.md`
- `.agents/qc-tester/runs/event-436697-batch-d517e4129efdb890efee/test-authoring-1/evidence.md`
- `.agents/performance-reviewer/runs/event-436697-batch-d517e4129efdb890efee/plan-review-1/report.md`
- `.agents/security-reviewer/runs/event-436697-batch-d517e4129efdb890efee/plan-review-1/report.json`
- `.agents/ui-designer/runs/event-436697-batch-d517e4129efdb890efee/plan-review-1/report.md`
- `/workspace/.simplyvibe/input/controller-host-harness/README.md`

## T-501 — exact PR 11 review boundary

Future review files/evidence: `site/index.html`, `site/app.css`, `site/app.js`,
`site/assets/release-footer.{css,js}`, packaged SDK/bootstrap files, and a
run-local review record outside `site/`. Bind the review only to commit
`c807806975335af852890390c985f9fd1e8a3f04` and its exact preview URL/assets.
Record unavailable URL, digest, permission, or footer metadata as unavailable;
never substitute a later head, production asset, or invented release value.

Check management, equipment, permits, full-width shell, Israeli dates, active
equipment, native permit navigation, RTL/LTR, 320×844/390×844/1440×900, and
loading/ready/empty/stale/error/no-context/terminal-auth states. Keep
workbook-dependent SLA, treatment classifications, and extra coverage metrics
deferred. This task produces review evidence only—no source/test edit, merge,
deployment, release, or action completion.

## T-502 — equipment names, explanations, and graphs

Planned source ownership (future implementation only):

- `site/api-client.js`: call only the approved browser endpoint, with bounded
  request lifecycle and host-token confinement.
- `site/data-mappers.js` and `site/current-snapshot.js`: validate envelope,
  equipment identity, active flag, dates, approved type-name fields, duplicate
  conflicts, page completeness, and `TotalCount` reconciliation.
- `site/equipment-breakdowns.js`: preserve the validated-name map and explicit
  localized unknown label; no raw `EquipmentTypeId` fallback.
- `site/dashboard-data.js` and `site/app.js`: generation-bound orchestration,
  graph-series validation, atomic commit, localized explanations, and text/table
  equivalents.
- `site/index.html` and `site/app.css`: stable accessible containers, titles,
  units/population/date/timezone/count-grain explanations, keyboard/focus
  targets, RTL/LTR layout, and no page-level horizontal overflow.
- Future test-authoring seam: `tests/uat/three-dashboard.uat.test.mjs:44-52`
  plus `tests/qc/current-batch-qc.test.mjs:45-63`; update the former stale
  expectation only, and retain the latter's name/unknown/reconciliation and
  bounded-diagnostic checks.

Data flow: raw equipment plus approved dictionary → strict validation → named
breakdown/explicit unknown → graph and accessible table derivation → reconcile
all populations/series → atomic ready render. Zero, null, unavailable,
incomplete, invalid-date, duplicate/conflicting, and mismatched-total states
remain distinct and localized. Hidden panels and local paging remain request
inert.

## T-503 — approval missing/expired reconciliation

Planned source ownership: `site/api-client.js` for confirmed requirements and
submissions endpoints; `site/data-mappers.js` and `site/dashboard-data.js` for
requirement denominator, branch/type scope, approval identity, validity,
evaluation date, deduplication, status precedence, and reconciliation;
`site/app.js` for denominator/date-adjacent counts and honest unavailable/error
states; `site/host-services.js` plus `site/app.js` for exact navigation.

Only a confirmed browser-callable contract is usable. A configured requirement
without a submission is missing; ended validity is expired/overdue at the
approved evaluation boundary. Unknown, contradictory, duplicate, incomplete,
or non-reconciling data commits no partial view. Coverage and percentages use
one denominator, including zero-denominator behavior.

Preserve exactly one ready-only command per activation generation:
`Navigate` with `{ Url: "#/Permits/Dashboard" }`. Revoke/late replies,
duplicate activation, stale generations, and hidden/direct states produce no
privileged effect.

## T-504 — shared states, trust boundaries, and release footer

Planned source ownership: `site/index.html`, `site/app.css`, `site/app.js`,
`site/dashboard-machine.js`, `site/host-bootstrap.js`, `site/host-context.js`,
`site/host-services.js`, `site/api-client.js`, packaged
`site/assets/simplyvibe-client.js`, and packaged
`site/assets/release-footer.{js,css}`. Add/retain `site/_headers` only if the
approved static-host CSP/frame policy requires it; do not widen trusted origins.

Bootstrap the actual packaged SDK with the exact configured parent origin;
register event handlers before `ready()`, validate `ApiAddress` and token
shape, normalize only the approved HTTPS API origin, and dispose on `pagehide`.
Wrong source/origin/session, direct/fallback/rejected readiness, hostile labels,
or missing context must cause zero authenticated requests and privileged
commands. New user commands omit inherited event context; relays preserve the
original context.

Keep independent host-waiting, no-context, loading, ready, empty, stale,
recoverable-error, terminal-authorization, and contract-error states. The
single semantic footer is outside state content, in normal document flow, and
visible in all states/viewports/directions. Use controller metadata only:
`Preview` / `Not released` for preview, `Unavailable` for absent/malformed
metadata, and no network/auth/host-command effects.

## T-505 — inventory-aware test-authoring and handoff

Read-only inventory observed during this planning pass:

- Site: 13 `*.test.js` files under `site/tests/`.
- QC: 7 files (2 `*.test.js`, 5 `*.test.mjs`).
- UAT: 5 `*.test.mjs` files.
- Harness: 1 `host-fixture.test.mjs`.
- No `*.test.cjs` or `*.spec.{js,mjs,cjs}` files observed.

This count is not a future execution claim. Re-run discovery immediately before
the gate over `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` and reconcile it
with every command glob. Do not run concurrent full browser suites.

Future test-authoring files: existing `site/tests/*.test.js`; QC files under
`tests/qc/`; UAT files under `tests/uat/`; controller harness remains read-only.
Coverage must include the two current fingerprints, named/unknown equipment
labels, population/date/null/zero/duplicate/conflict validation, required graph
presence and accessible equivalents, approval denominator/missing/expired
boundaries, stale/error/re-entry, hidden-panel request isolation,
keyboard/focus/44px targets, RTL/LTR overflow, CSP/disclosure, performance
budgets, footer metadata variants, and exact Navigate lifecycle.

Run later, sequentially and exactly:

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
node --test tests/qc/*.test.js tests/qc/*.test.mjs
node --test tests/uat/*.test.mjs
node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

The harness must use the actual packaged SDK/GuestBridge with all traffic
intercepted under `https://milgam.ylm.co.il/controller-host-fixture/`; no fake
adapter/readiness/command and no real tenant/API request. Record candidate
identity, inventory, totals, skips, failures, screenshots/logs, and truthful
preview metadata. Any failure, skip, omitted extension, missing contract,
budget excess, or unavailable exact-preview evidence blocks the corresponding
gate.

## Performance and release gates

Before implementation readiness, register measurable controller-approved
maxima for request totals/peak concurrency/retries/aborts, representative
equipment and approval volumes, payload/decoded bytes, mapping/render time,
DOM descendants, ≥50 ms long tasks, footer nodes/height, page overflow, and
ten refresh/retry/re-entry/Navigate activation accounting. The accepted
performance finding is a plan measurability gap, not a measured source defect.

No task is complete in this plan. Exact preview binding, tenant permission,
release stamping/approval, deployment, merge, lifecycle calls, and controller
state transitions remain outside the implementer role.
