# Inventory and execution evidence

Environment: Node.js v20.20.2. No tenant network or lifecycle/provider API was used. Synthetic host/API fixtures only. The current run-local UAT file uses the app's actual host-context, API client, snapshot, equipment, and release-footer modules; the SDK lifecycle was executed by the controller-owned harness, not a fake adapter.

## Discovered inventory

The complete `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` inventory was rediscovered immediately before execution:

- Site JS: 12 files under `site/tests/`.
- QC: 7 files under `tests/qc/` (1 JS, 6 MJS in the current filesystem; the shared plan's stated 5 QC count is stale relative to this discovered inventory).
- UAT: 5 files under `tests/uat/` (all MJS).
- CJS/spec: none.
- Controller harness: `host-fixture.test.mjs`.

## Exact configured commands

1. `cd /workspace/src/apps/milgam-dashboard/site && npm test` — PASS, 74/74, 0 skipped.
2. `node --test tests/qc/*.test.js tests/qc/*.test.mjs` — FAIL, 64/65, 1 failed, 0 skipped.
3. `node --test tests/uat/*.test.mjs` — FAIL, 41/42, 1 failed, 0 skipped.
4. `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — PASS, 2/2, 0 skipped.

Additional run-local command:

- `node --test /workspace/src/apps/milgam-dashboard/.agents/uat-tester/runs/event-436697-batch-d517e4129efdb890efee/test-authoring-1/tests/uat/d517e412.uat.test.mjs` — PASS, 6/6, 0 skipped.

The first run-local attempt had a test-file syntax error, then a pending-fixture cancellation, then an assertion-message mismatch; all were corrected in the run-local test only. The final run is 6/6.

## Real SDK/GuestBridge evidence

The controller harness passed handshake, exact parent Navigate, revocation, and fresh-session behavior (2/2). The packaged SDK SHA-256 matches the supplied vendor fixture: `EE67F5AE15C70FEE8443701B4391946A2275D922ACDF9D1797C69DAD3C414BF1`. No fake adapter/readiness/command path was injected.

## Scope evidence

The run-local cases cover all `T-501`–`T-505`, frozen action order `[583618, 584366, 584470]`, synthetic postMessage trust isolation, API interception, equipment name/unknown/conflict handling, approval denominator reconciliation and zero behavior, stale/terminal generation behavior, all-state footer metadata, and privacy-safe diagnostics. Footer checks include exactly one semantic in-flow footer, Preview/Not released, Unavailable metadata, and no footer network/host effects.
