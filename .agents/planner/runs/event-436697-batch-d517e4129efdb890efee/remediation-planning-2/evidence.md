# Remediation planning cycle 2 evidence

## Frozen inputs

- `/workspace/.simplyvibe/input/pending-actions.json` contains exactly the ordered actions `583618`, `584366`, `584470`.
- `/workspace/.simplyvibe/input/remediation-cycle-2.json` supplies exactly two high/high findings, both assigned to `T-502` and `T-505`.
- `/workspace/AGENTS.md` confirms prior action history is read-only and that only pending actions define this batch.

## Accepted role evidence

- UAT report: `.agents/uat-tester/runs/event-436697-batch-d517e4129efdb890efee/test-authoring-1/report.json` records UAT 41/42 and identifies `tests/uat/three-dashboard.uat.test.mjs:44-52` as the stale expectation of `[["3",2]]`.
- QC report: `.agents/qc-tester/runs/event-436697-batch-d517e4129efdb890efee/test-authoring-1/report.md` records QC 65/65 while independently confirming UAT 41/42 and actual `[["סוג ציוד לא זמין",2]]`.
- UAT inventory evidence records the exact gate command and the current discovered test inventory; the board must require rediscovery before execution rather than preserving an old count.

## Product contract evidence

- `site/equipment-breakdowns.js:23-35` maps only validated `EquipmentTypeName` values and otherwise returns the localized explicit unknown label `סוג ציוד לא זמין`; it does not expose raw IDs.
- `site/current-snapshot.js:83-104` validates equipment rows, rejects conflicting duplicate identities/type names, and reconciles unique facts to `TotalCount`; these protections must remain.
- `tests/qc/current-batch-qc.test.mjs:45-63` already covers validated names, explicit unknown behavior, reconciliation, and bounded invalid-data diagnostics. The stale UAT assertion must align to that contract; it must not weaken source validation or require raw IDs in error text.

## Exact future verification commands

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
node --test tests/qc/*.test.js tests/qc/*.test.mjs
node --test tests/uat/*.test.mjs
node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

This planning run does not execute these commands. A future gate must rediscover all `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` files, record the exact inventory, and separately report each command's result.

## Harness and release constraints

- `/workspace/.simplyvibe/input/controller-host-harness/README.md` requires the packaged verified SimplyVibeClient/GuestBridge path, full interception, no fake adapter/readiness/command path, and exact Navigate lifecycle evidence.
- The shared plan's footer contract remains mandatory in every state: `Version`, `Last update`, `Release date`; preview values `Preview`/`Not released`; malformed or absent metadata `Unavailable`; no runtime/API/user value substitution.
