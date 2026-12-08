# Evidence and remediation map — implementation-planning cycle 2

No tests, browser matrix, preview, or source fixes were executed in this plan-only run. Existing defects below are open requirements.

## Read-only evidence

- Shared plan revision 9 and dependency graph: `/workspace/src/apps/milgam-dashboard/.agents/shared/plan.md:1`, `/workspace/src/apps/milgam-dashboard/.agents/shared/tasks.json:1`.
- Frozen actions and supersession rules: `/workspace/.simplyvibe/input/pending-actions.json:1`; event-only action `584566` is excluded by `tasks.json` and `plan.md`.
- Authoritative cycle-2 findings: `/workspace/.simplyvibe/input/remediation-cycle-2.json:1`.
- Host/SDK fixture constraints and corrected trusted fixture origin: `/workspace/.simplyvibe/input/controller-host-harness/README.md:1`.
- Footer contract: `/home/codex/.codex/skills/simplylog-mini-app-builder/references/release-footer.md:1`.
- Accepted current-batch role reviews: planner remediation report, QC implementation-planning report, UAT test-authoring report, security plan-review report, performance plan-review report, UI plan-review report under the corresponding `.agents/*/runs/event-436697-batch-5a6e325840280d32c0d0/` folders.
- Prior implementer handoff and baseline evidence: `.agents/implementer/runs/event-436697-batch-5a6e325840280d32c0d0/implementation-1/report.md` and its `evidence.md`. Those results are historical and do not close this plan.

## Source anchors for the concrete plan

- `site/index.html:9-10,62-73` loads same-origin app/footer assets, packaged XState/SDK bytes, and places one footer outside state-dependent panels.
- `site/constants.js:11-25` contains trusted origin, native route/endpoint, approved API origins, and the live-call flag; these are static-contract gates to preserve/reconcile.
- `site/host-bootstrap.js:7-151` contains parent-origin discovery, SDK construction, pre-ready event registration, ready validation, session observation, verification, revoke, and disposal paths requiring real-harness evidence.
- `site/host-context.js:1-220` contains exact source/origin/API validation, immutable context binding, generation/revocation, and legacy message compatibility that must not become independent authority.
- `site/api-client.js:1-220` is the authenticated relative `/api/...` request boundary and native permit transport/error boundary.
- `site/current-snapshot.js:1-220` contains current event/equipment/permit loading and strict permit/equipment mapping; it is the primary contract-gate target.
- `site/equipment-breakdowns.js:1-180` contains equipment grouping/name and graph-series mapping; it is the primary raw-ID/name/atomic-output target.
- `site/dashboard-machine.js:1-260` and `site/app.js:1-420` coordinate XState lifecycle, stale/revoked rendering, refresh/re-entry, native Navigate, and hidden-panel/UI state isolation.
- `site/assets/release-footer.js:1-41`, `site/assets/release-footer.css:1-21`, and `site/index.html:62-73` implement the packaged all-state footer contract; metadata must remain controller-stamped only.
- `site/_headers:1-4` provides the static-host CSP and frame/origin policy to retain during browser checks.

## Every authoritative cycle-2 fingerprint

| Fingerprint | Tasks | Concrete implementation/test-authoring requirement | Evidence and status |
|---|---|---|---|
| `uat-native-permit-fixture-legacy-contract-cycle1` | T-501, T-503, T-505 | Replace only obsolete UAT `CurrentPermits/Search`, `Items`, `ValidCount`, and legacy-shape expectations in `tests/uat/current-snapshot.uat.test.mjs:86-137`, `range-footer.uat.test.mjs:59-71`, and `verified-host-bridge.uat.test.mjs:173-238` with synthetic native GET fixtures and assertions for EvaluationDate, Required, coverage/issues, zero omission, reconciliation, and Navigate. Keep `tests/permit-fixture.mjs` read-only. | `/workspace/.simplyvibe/input/remediation-cycle-2.json` finding 1; open requirement, not fixed. |
| `uat-qc-command-path-mismatch-event436697-attempt2-v1` | T-501, T-505 | Inventory from app root; run site npm test only from `site`; run QC/UAT globs from app root; record actual files, cwd, exact command, and separate truthful result. Never create `site/tests/qc` or `site/tests/uat`. | `/workspace/.simplyvibe/input/remediation-cycle-2.json` finding 2; open execution/test-authoring requirement. |
| `uat-local-browser-matrix-unavailable-event436697-attempt2-v1` | T-504, T-505 | Bind the actual `site/index.html` page under the corrected trusted fixture origin, load packaged SDK/GuestBridge without injected adapters, route all synthetic API states locally, and collect the complete state/direction/viewport matrix with one worker and guaranteed teardown. If bind fails, record exact command/error as unsupported with a non-defect harness explanation. | `/workspace/.simplyvibe/input/remediation-cycle-2.json` finding 3 and UAT report; open high/high gate. |
| `qc-app-rendered-browser-matrix-unavailable-local-v2` | T-504, T-505 | Extend QC execution to host the real app page, route synthetic APIs, and capture accessibility tree, visuals, console, network/disclosure, render/DOM/long-task, request/bytes/concurrency, lifecycle, and footer evidence. Protocol-only 2/2 and structural captures are insufficient. | `/workspace/.simplyvibe/input/remediation-cycle-2.json` finding 4 and QC report; open high/high gate. |

## Carried fingerprints that remain requirements

- `uat-403-equipment-breakdown-raw-id-expectation-v1` and `qc-403-equipment-id-detail-assertion-v1` (T-502/T-505): align UAT/QC to validated `EquipmentTypeName` or localized unknown; never weaken source behavior to expose `EquipmentTypeId`. Source anchors: `site/current-snapshot.js:83-104`, `site/equipment-breakdowns.js:23-41`; accepted QC report and prior implementer evidence.
- `milgam-implementer-verified-sdk-bootstrap-gap-v1` (T-501/T-504/T-505): prove the packaged real SDK/GuestBridge path, readiness, rotation, disposal, revocation, expiry, and exact Navigate using actual locally intercepted harness traffic; no fake adapter/readiness or tenant traffic. Evidence: accepted QC report and harness README.
- `milgam-implementer-contract-gates-equipment-approval-v1` (T-502/T-503/T-505): missing, malformed, contradictory, non-reconciling contracts fail closed, retain stale data only where authorized, and never fabricate zeros or partial charts. Evidence: accepted QC report; `site/current-snapshot.js` and `site/equipment-breakdowns.js` anchors above.
- `obsolete-legacy-permit-transport-assertions-cycle2` and `uat-site-current-permits-obsolete-fixture-cycle2` (T-501/T-503/T-505): reconcile historical transport/fixture expectations to the action-584565 native GET contract; do not restore the obsolete Search route. Evidence: prior implementer cycle-1 report/evidence and shared revision 9.
- `performance-plan-equipment-approval-performance-budgets-undefined-v1` and accepted alias `perf:plan:equipment-approval-performance-budgets-undefined:v1` (T-501–T-505): register approved numeric maxima and fixture cardinalities before classifying request, bytes, concurrency, render, DOM, long-task, lifecycle-burst, high-volume, and footer-cost measurements. Evidence: performance reviewer report; currently unresolved planning gap.
- `qc-preview-identity-unavailable-cycle2` and `qc-preview-identity-unavailable-event436697-v2` (T-501/T-505): defer until the controller publishes exact new preview URL/identity, candidate/head binding, runtime/asset stamp, and capture time; no preview release claim is possible in this run. Evidence: shared plan revision 9, QC/UI reports, and event action 584539.

## Footer and release status

The planned implementation must preserve exactly one in-flow `footer[data-simplyvibe-release]` with the packaged renderer and stylesheet. It must display Version, Last update, and Release date in loading, error, no-context, data, stale, empty, and revoked states. Preview must display `Preview` / `Not released`; malformed or missing metadata must display `Unavailable`; no date or version is invented here. Preview is not released.
