# QC planning evidence index

## Read-only evidence

- `.agents/shared/plan.md`: revision 9, scope, dependency graph, command roots, native permit contract, footer contract, and preview gate.
- `.agents/shared/tasks.json`: task requirements/acceptance/scenarios for `T-501`–`T-505`.
- `/workspace/.simplyvibe/input/pending-actions.json`: frozen action IDs and 584565 native permit/test-ownership direction.
- `/workspace/.simplyvibe/input/event.json`: event metadata; action `584566` is present there but excluded from pending-actions and handled scope.
- `/workspace/.simplyvibe/input/remediation-cycle-2.json`: four authoritative fingerprints below.
- `/workspace/.simplyvibe/input/controller-host-harness/README.md`: packaged-runtime probe, trusted origin, real SDK/GuestBridge, local interception, revocation/re-entry requirements. App-local `controller-host-harness/README.md` was absent.
- `/home/codex/.codex/skills/simplyvibe-qc-tester/references/qc-checklist.md` and `/home/codex/.codex/skills/simplylog-mini-app-builder/references/release-footer.md`: mandatory QC/footer checks.

## Cycle-2 fingerprint register

1. `uat-native-permit-fixture-legacy-contract-cycle1` — high/high — `T-501,T-503,T-505`. Evidence names obsolete assertions in `tests/uat/current-snapshot.uat.test.mjs:86-137`, `range-footer.uat.test.mjs:59-71`, and `verified-host-bridge.uat.test.mjs:173-238`; native contract is `GET /api/EventStatistics/permitsDashboard`. Status: open implementation/test-authoring obligation; UAT owns those files, shared permit fixture remains read-only. Later verify no legacy request/assertion and run the exact UAT command.
2. `uat-qc-command-path-mismatch-event436697-attempt2-v1` — high/high — `T-501,T-505`. Evidence: prior commands resolved from app `site/` cwd to absent `site/tests/qc` and `site/tests/uat`. Status: addressed in this plan by explicit repository-root commands and inventory requirement; not executed here. Later record cwd, exact command, resolved files, and truthful result; never create absent paths.
3. `uat-local-browser-matrix-unavailable-event436697-attempt2-v1` — high/high — `T-504,T-505`. Evidence: prior Playwright smoke did not bind the app page to synthetic host/API states. Status: open later-stage harness obligation. Implement a QC app-page browser harness with the real SDK/GuestBridge, trusted fixture origin, intercepted synthetic APIs, stateful matrix, accessibility/visual/console/network/performance evidence, one worker, bounded teardown.
4. `qc-app-rendered-browser-matrix-unavailable-local-v2` — high/high — `T-504,T-505`. Evidence: protocol-only harness `host-fixture.test.mjs` and structural captures are not app-rendered evidence. Status: open later-stage QC obligation; protocol passes cannot substitute. If the prescribed runtime probe and bind fail, record exact command/error and non-defect harness explanation as unsupported.

Carried obligations: `uat-403-equipment-breakdown-raw-id-expectation-v1`, `qc-403-equipment-id-detail-assertion-v1`, `milgam-implementer-verified-sdk-bootstrap-gap-v1`, `milgam-implementer-contract-gates-equipment-approval-v1`, `obsolete-legacy-permit-transport-assertions-cycle2`, `uat-site-current-permits-obsolete-fixture-cycle2`, `performance-plan-equipment-approval-performance-budgets-undefined-v1`, and `qc-preview-identity-unavailable-cycle2` remain provenance items requiring the aligned checks above. Current source references include `site/current-snapshot.js:48-104`, `site/equipment-breakdowns.js:23-35`, `site/host-bootstrap.js:81-153`, `site/index.html:62-73`, `site/assets/release-footer.js:6-40`, and `site/_headers`.

## Execution status

No suites, browser, accessibility, responsive, visual, console, network, or performance checks were executed in implementation-planning. No source, test, shared artifact, other role home, preview, provider/lifecycle state, Git state, or deployment was changed. The current plan is ready for test-authoring, subject to implementation satisfying the listed obligations.
