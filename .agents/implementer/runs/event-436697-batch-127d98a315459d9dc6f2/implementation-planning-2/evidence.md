# Evidence — implementation planning cycle 2

## Frozen and approved inputs

- `/workspace/.simplyvibe/input/pending-actions.json`: `includeDescription=false`; operative actions and supersession rule.
- `/workspace/.simplyvibe/input/remediation-cycle-2.json`: high/high `qc-preview-identity-unavailable-cycle2`, tasks `T-501,T-505`, no exact URL/head/runtime identity/capture timestamp.
- `/workspace/.simplyvibe/input/event.json`: event `436697`, app property `milgam-dashboard`, latest operator recovery direction.
- `/workspace/.simplyvibe/input/controller-host-harness/README.md`: real SDK/GuestBridge only, exact `https://milgam.ylm.co.il`, intercepted synthetic traffic, exact Navigate and re-entry/revocation checks.
- `/workspace/src/apps/milgam-dashboard/.agents/shared/plan.md` and `tasks.json`: plan revision 7, tasks `T-501`–`T-505`, frozen action order, contract/state/footer/test requirements.

## Accepted role evidence

- Planner remediation report: `.agents/planner/runs/event-436697-batch-127d98a315459d9dc6f2/remediation-planning-2/report.json` — approve; carries five future findings and cycle-2 preview identity deferral.
- Security plan review: `.agents/security-reviewer/runs/event-436697-batch-127d98a315459d9dc6f2/plan-review-1/report.json` — approved at plan level only.
- UAT plan/test-authoring: `.agents/uat-tester/runs/event-436697-batch-127d98a315459d9dc6f2/{plan-review-1/report.json,test-authoring-1/report.json}` — approved historical local evidence; not re-run here.
- QC implementation-planning/test-authoring: `.agents/qc-tester/runs/event-436697-batch-127d98a315459d9dc6f2/implementation-planning-1/report.json` and `test-authoring-1/report.json` — local synthetic gates historically passed, exact preview identity unavailable.
- UI review: `.agents/ui-designer/runs/event-436697-batch-127d98a315459d9dc6f2/plan-review-1/report.json` — approved plan-level responsive/RTL/LTR/footer direction.
- Performance review: `.agents/performance-reviewer/runs/event-436697-batch-127d98a315459d9dc6f2/plan-review-1/{report.md,evidence.md}` — numeric budget/volume registration remains open.

## Current source references

- `site/index.html:9-10,62-73`: same-origin app/footer assets, one semantic footer outside panels, SDK/XState module loading.
- `site/assets/release-footer.js:6-20,24-40` and `site/assets/release-footer.css:1-21`: stamped metadata-only rendering, Preview/Not released/Unavailable semantics, no network/time generation, responsive in-flow footer.
- `site/host-bootstrap.js:81-108,112-152`: real SDK constructor, handler-before-ready, context binding, verification, disposal; implementation must still exercise it with the controller harness.
- `site/host-context.js:51-90,93-107,119-150`: approved origin/API validation, immutable bound capability, generation and revocation.
- `site/constants.js:5-21,34-45`: trusted-origin/API mapping and current endpoint definitions; `CURRENT_SNAPSHOT_LIVE_CALLS_ENABLED` is `true`, conflicting with shared false-by-default delivery contract, and permits still points to `/api/EventStatistics/permitsDashboard`.
- `site/api-client.js:135-168`: current requests use POST `{}` for events/equipment but GET/no body for permits and accept a Charts/Totals contract; implementation must align to frozen three POST search contracts or fail closed if a contract is absent.
- `site/current-snapshot.js:83-105`: equipment identity/name collection, duplicate conflict rejection, population reconciliation, but no approved lookup and no required graph series beyond facts.
- `site/equipment-breakdowns.js:23-55`: validated-name-or-localized-unknown grouping and four breakdowns; needs atomic contract/reconciliation coverage and bounded rendering evidence.
- `site/app.js:236-260,310-383,396-419,423-480`: state/snapshot rendering, equipment/permit copy, exact Navigate payload, busy/focus cleanup; implementation must ensure all error/loading/no-context states retain the footer and permit data is contract-gated.
- `site/tests/ui-contract.test.js:30-47,91-114` and `site/tests/release-footer.test.js:1-30`: existing static checks for real SDK/footer/CSP/focus; these are source evidence, not execution evidence in this planning run.

## Complete current test inventory

Discovered under the current app root, excluding prior non-current role-run folders:

- Site JS (13): `site/tests/api-client.test.js`, `current-snapshot.test.js`, `dashboard-data.test.js`, `dashboard-machine.test.js`, `data-mappers.test.js`, `date-range.test.js`, `host-bootstrap.test.js`, `host-context.test.js`, `host-services.test.js`, `pagination.test.js`, `release-footer.test.js`, `three-dashboard-shell.test.js`, `ui-contract.test.js`.
- QC (7): `tests/qc/current-batch-qc.test.mjs`, `operator-reentry-race.test.mjs`, `range-footer-qc.test.mjs`, `remediation-cycle-2.test.mjs`, `sdk-bridge-qc.test.mjs`, `snapshot-qc.test.js`, `three-dashboard-qc.test.mjs`.
- UAT (5): `tests/uat/current-snapshot.uat.test.mjs`, `range-footer.uat.test.mjs`, `remediation-cycle-2.uat.test.mjs`, `three-dashboard.uat.test.mjs`, `verified-host-bridge.uat.test.mjs`.
- No current `.test.cjs` or `.spec.{js,mjs,cjs}` files were found. A prior d517 role-run `.test.mjs` was not treated as a current test root.

No commands or browser suites were run in planning; prior role counts are historical and must be rediscovered immediately before execution.

## Fingerprints and required disposition

1. `uat-403-equipment-breakdown-raw-id-expectation-v1` — high; T-502/T-505; update stale raw-ID expectation to validated name/unknown case.
2. `qc-403-equipment-id-detail-assertion-v1` — high; T-502/T-505; align QC with the same validated-name contract.
3. `milgam-implementer-verified-sdk-bootstrap-gap-v1` — high; T-501/T-504/T-505; verify the packaged real SDK lifecycle in browser harness.
4. `milgam-implementer-contract-gates-equipment-approval-v1` — high; T-502/T-503/T-505; verify fields/endpoints and fail closed on missing contracts.
5. `performance-plan-equipment-approval-performance-budgets-undefined-v1` / accepted alias `perf:plan:equipment-approval-performance-budgets-undefined:v1` — medium; T-501/T-502/T-503/T-504/T-505; register numeric maxima and volume cases before judgment.
6. `qc-preview-identity-unavailable-cycle2` — high/high, qc-tester; T-501/T-505; deferred/unavailable until controller supplies exact preview identity and binding; final-readiness blocker, not planning blocker.
