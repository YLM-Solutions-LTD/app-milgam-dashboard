# Evidence and baseline record

## Inputs reviewed

- `.agents/shared/plan.md` revision 8 and `.agents/shared/tasks.json` schema 1, including the exact frozen action set and T-501 through T-505.
- `/workspace/.simplyvibe/input/previous-review-results` — present and empty; no additional unresolved findings were supplied there.
- `/workspace/.simplyvibe/input/controller-host-harness/README.md` — real SDK/GuestBridge, local interception, origin, browser discovery, revocation, and Navigate requirements.
- Accepted role artifacts in `.agents/{planner,qc-tester,uat-tester,performance-reviewer,security-reviewer,ui-designer}` and prior implementer reports.
- Current source inspection under `site/` was read-only. Packaged SDK/footer assets and equipment-name handling exist, but `constants.js`/`current-snapshot.js` still point current permits at `MilgamDashboardCurrentPermits/Search`, conflicting with revision 8 native permit GET.

## Baseline failures and carried requirements

These were not fixed or re-run in this planning stage:

1. `obsolete-legacy-permit-transport-assertions-cycle2` — medium/high, T-501/T-503/T-505: accepted prior evidence recorded authored fixtures/assertions using the wrong permit transport/shape. Reconcile to frozen action 584565 and native `EventStatistics/permitsDashboard`; do not restore CurrentPermits Search.
2. `uat-site-current-permits-obsolete-fixture-cycle2` — medium/high, T-501/T-503/T-505: stale fixture/expectation requiring the same contract reconciliation and synthetic counts only.
3. `uat-403-equipment-breakdown-raw-id-expectation-v1` — high, T-502/T-505: update stale UAT expectation to validated names or localized unknown; never expose raw IDs.
4. `qc-403-equipment-id-detail-assertion-v1` — high, T-502/T-505: align QC with validated-name/unknown behavior while preserving strict identity and population checks.
5. `milgam-implementer-verified-sdk-bootstrap-gap-v1` — high, T-501/T-504/T-505: future execution must prove the real packaged SDK/GuestBridge lifecycle, exact origin, readiness, rotation, revocation, and disposal; no fake adapter.
6. `milgam-implementer-contract-gates-equipment-approval-v1` — high, T-502/T-503/T-505: fail closed on missing, malformed, conflicting, or unreconciled equipment/permit contracts.
7. `performance-plan-equipment-approval-performance-budgets-undefined-v1` — medium, T-501–T-505: collect request/bytes/concurrency/render/DOM/long-task/lifecycle/footer metrics, but do not call them passing without numeric maxima.
8. `qc-preview-identity-unavailable-event436697-v2` (also carried as `qc-preview-identity-unavailable-cycle2`) — high, T-501/T-504/T-505: no exact new preview URL, candidate binding, runtime/asset stamp, or capture timestamp is available. Defer browser review; do not substitute historical PR identity or synthetic identity.
9. Earlier accepted evidence recorded a missing locked XState dependency (`uat-plan-review-site-suite-xstate-module-missing-v1`). The current tree contains packaged XState and `node_modules/xstate`, but this remains a fresh inventory/execution gate, not a claimed pass.

## No execution claims

No test command, browser launch, tenant/API request, preview review, deployment, merge, provider/lifecycle call, or release approval was performed. No application or test source was changed.
