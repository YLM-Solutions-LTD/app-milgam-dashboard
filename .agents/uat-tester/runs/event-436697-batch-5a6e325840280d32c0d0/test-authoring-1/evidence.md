# Test-authoring evidence

## Scope and inventory

- Batch: `event-436697-batch-5a6e325840280d32c0d0`; app: `milgam-dashboard`; stage: `test-authoring`; cycle: 1.
- Source was tested locally only. No preview URL/SHA was supplied; exact preview identity is deferred to `preview-review`.
- Immediate pre-execution inventory: 14 files: 13 `tests/*.test.js` files and `tests/uat/native-permits-workflows.test.mjs`. `tests/qc/` was absent.
- Runtime: Node.js test runner; synthetic API fixtures; controller real-SDK host fixture. No credentials, tenant traffic, raw tenant data, provider/lifecycle calls, Git, or deployment.

## Exact commands and results

1. `npm test` — PASS, 74/74, 0 failed, 0 skipped.
2. `node --test tests/qc/*.test.js tests/qc/*.test.mjs` — UNAVAILABLE/FAIL, exit 1: no matching `tests/qc/*.test.js` path. No QC cases executed.
3. `node --test tests/uat/*.test.mjs` — PASS, 4/4, 0 failed, 0 skipped, after correcting the owned revocation setup and rerunning.
4. `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — PASS, 2/2, 0 failed, 0 skipped.

Executed total: 80 passed, 0 failed, 0 skipped. Required unavailable checks: 1 command (QC); browser matrix/render/performance evidence was not claimed because no role-authorized app browser-matrix command or fixture was supplied.

## Traceable observations

- `UAT-501-503-505-native-entry`: exactly two POST `{}` current searches and one native permit GET; no legacy CurrentPermits request; counts reconcile to Required and equipment name remains `Sprayer`.
- `UAT-503-contract-errors`: omitted `Value` is zero only for a present keyed series entry; missing/malformed/contradictory date, denominator, or series throws validation instead of fabricating zero.
- `UAT-501-503-504-auth`: synthetic 401/403 and explicit revocation prevent subsequent requests/effects.
- `UAT-502-504-505-recovery`: superseded refresh is aborted; late work cannot replace last-good permit/equipment data; network failure retains stale last-good data.
- Real SDK harness confirms handshake, exact `Navigate` to `#/Permits/Dashboard`, held command revocation with zero effect, and fresh-session navigation.

## Findings and limitations

- `uat-qc-inventory-unavailable-cycle1` — high: required QC command cannot execute because no `tests/qc/*.test.{js,mjs}` files exist. This blocks the complete local gate.
- `uat-local-browser-matrix-unavailable-cycle1` — high: required viewport/direction/state/accessibility/performance app rendering matrix was not available in the supplied local harness; no pass is claimed.
- `qc-preview-identity-unavailable-cycle2` remains deferred to final preview review and is not a local test-authoring blocker.
