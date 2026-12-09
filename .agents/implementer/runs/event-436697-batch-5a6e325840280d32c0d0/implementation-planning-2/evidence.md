# Evidence — implementation-planning cycle 2

No tests, browser matrix, preview, or source fixes were executed in this plan-only run. Existing defects remain open requirements.

## Read-only inputs and source anchors

- Shared revision 9/task board: `/workspace/src/apps/milgam-dashboard/.agents/shared/plan.md:1`, `/workspace/src/apps/milgam-dashboard/.agents/shared/tasks.json:1`.
- Frozen actions: `/workspace/.simplyvibe/input/pending-actions.json:1`; event-only `584566` is excluded.
- Current fingerprints: `/workspace/.simplyvibe/input/remediation-cycle-2.json:1`.
- SDK/GuestBridge constraints: `/workspace/.simplyvibe/input/controller-host-harness/README.md:1`.
- Footer contract: `/home/codex/.codex/skills/simplylog-mini-app-builder/references/release-footer.md:1`.
- Accepted reviews: `.agents/{planner,qc-tester,uat-tester,security-reviewer,performance-reviewer,ui-designer}/runs/event-436697-batch-5a6e325840280d32c0d0/`; prior implementation evidence is `.agents/implementer/runs/event-436697-batch-5a6e325840280d32c0d0/implementation-1/`.
- Runtime anchors: `site/index.html:9-10,62-73`; `site/constants.js:11-25`; `site/host-bootstrap.js:7-151`; `site/host-context.js:1-220`; `site/api-client.js:1-220`; `site/current-snapshot.js:1-220`; `site/equipment-breakdowns.js:1-180`; `site/dashboard-machine.js:1-260`; `site/app.js:1-420`; `site/assets/release-footer.js:1-41`; `site/assets/release-footer.css:1-21`; `site/_headers:1-4`.

## Authoritative cycle-2 fingerprints

1. `uat-native-permit-fixture-legacy-contract-cycle1` — T-501/T-503/T-505. Test-authoring must replace only obsolete native-permit expectations in `tests/uat/current-snapshot.uat.test.mjs:86-137`, `tests/uat/range-footer.uat.test.mjs:59-71`, and `tests/uat/verified-host-bridge.uat.test.mjs:173-238` with synthetic GET `/api/EventStatistics/permitsDashboard` fixtures and reconciled assertions. `tests/permit-fixture.mjs` stays read-only. Open requirement.
2. `uat-qc-command-path-mismatch-event436697-attempt2-v1` — T-501/T-505. Inventory from app root; use `site` only for `npm test`; run QC/UAT globs from app root; record cwd, inventory, exact commands, and separate truthful results. Never create absent `site/tests/qc` or `site/tests/uat`. Open requirement.
3. `uat-local-browser-matrix-unavailable-event436697-attempt2-v1` — T-504/T-505. Bind the real `site/index.html` under `https://milgam.ylm.co.il/controller-host-fixture/**`, load packaged SDK/GuestBridge without injected adapters, route synthetic APIs, and capture the full state/direction/viewport matrix with one worker and guaranteed teardown. If binding fails, record the exact command/error as unsupported with a non-defect explanation. Open high/high gate.
4. `qc-app-rendered-browser-matrix-unavailable-local-v2` — T-504/T-505. Host the real app page, route synthetic APIs, and capture accessibility, visual, console, network/disclosure, render/DOM/long-task, request/bytes/concurrency, lifecycle, and footer evidence. Protocol-only 2/2 is insufficient. Open high/high gate.

## Carried fingerprints and requirements

- `uat-403-equipment-breakdown-raw-id-expectation-v1`, `qc-403-equipment-id-detail-assertion-v1` — T-502/T-505: align tests to validated `EquipmentTypeName` or localized unknown; never expose `EquipmentTypeId` (`site/current-snapshot.js:83-104`, `site/equipment-breakdowns.js:23-41`).
- `milgam-implementer-verified-sdk-bootstrap-gap-v1` — T-501/T-504/T-505: prove actual packaged SDK/GuestBridge readiness, rotation, disposal, revocation, expiry, and Navigate; no fake adapter/readiness or tenant traffic.
- `milgam-implementer-contract-gates-equipment-approval-v1` — T-502/T-503/T-505: missing, malformed, contradictory, or non-reconciling contracts fail closed without fabricated zeros or partial charts.
- `obsolete-legacy-permit-transport-assertions-cycle2`, `uat-site-current-permits-obsolete-fixture-cycle2` — T-501/T-503/T-505: reconcile historical Search/ValidCount expectations to action-584565's native GET contract; do not restore Search.
- `performance-plan-equipment-approval-performance-budgets-undefined-v1`, alias `perf:plan:equipment-approval-performance-budgets-undefined:v1` — T-501..T-505: register numeric maxima and fixture cardinalities before judging requests, bytes, concurrency, render, DOM, long tasks, lifecycle bursts, high-volume mapping, and footer cost.
- `qc-preview-identity-unavailable-cycle2`, `qc-preview-identity-unavailable-event436697-v2` — T-501/T-505: defer until exact new preview URL/identity, candidate/head, runtime/asset stamp, and timestamp are supplied; synthetic identity and PR #11 cannot substitute.

## Footer and release status

The implementation must preserve exactly one in-flow `footer[data-simplyvibe-release]` with the packaged renderer/CSS, visible in every state. It shows Version, Last update, and Release date; preview is `Preview` / `Not released`; missing or invalid metadata is `Unavailable`; no timestamp or version is invented. Preview says not released.
