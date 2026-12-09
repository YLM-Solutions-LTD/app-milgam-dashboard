# QC test-authoring cycle 3 evidence

- Batch: `event-436697-batch-1d21a45b1e9eda7bfb8c`
- App/stage: `milgam-dashboard` / `test-authoring` / cycle 3
- Tasks: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`
- Frozen action order: `[583618,584366,584470,584539,584565,584658,584665]`
- Authorized test root verified with `realpath`: `/workspace/src/apps/milgam-dashboard/tests/qc`
- Role evidence root: `/workspace/src/apps/milgam-dashboard/.agents/qc-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/test-authoring-3`

## Inventory

Final inventory after UAT editing completed: 13 site `*.test.js`, 11 QC (`1 *.test.js` + `10 *.test.mjs`), 9 UAT `*.test.mjs`, and 1 controller harness `*.test.mjs`; no configured `*.test.cjs` or `*.spec.{js,mjs,cjs}` files were present. The QC harness is authorized at `/workspace/src/apps/milgam-dashboard/tests/qc/cycle-3-browser.test.mjs`.

## Exact commands/results

1. `command -v playwright` → `/usr/local/bin/playwright`.
2. `playwright --version` → `Version 1.55.0`.
3. `npm root -g` → `/usr/local/lib/node_modules`.
4. `node --version` → `v20.20.2`.
5. `node --test --test-concurrency=1 --test-timeout=30000 /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` → 2 passed, 0 failed.
6. `(cd /workspace/src/apps/milgam-dashboard/site && npm test)` → 74 passed, 0 failed.
7. `(cd /workspace/src/apps/milgam-dashboard && node --test --test-concurrency=1 --test-timeout=120000 tests/qc/*.test.js tests/qc/*.test.mjs)` → 69 passed, 0 failed, 0 cancelled.
8. Initial corrected-but-too-short QC command with `--test-timeout=30000` → 68 passed, 0 failed, 1 cancelled (`app-page-browser-matrix.test.mjs` test timeout at 30s); rerun with 120s is the authoritative bounded result.
9. `SIMPLYVIBE_QC_ARTIFACT_DIR=/workspace/src/apps/milgam-dashboard/.agents/qc-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/test-authoring-3/final-browser-artifacts-corrected node --test --test-concurrency=1 --test-timeout=30000 /workspace/src/apps/milgam-dashboard/tests/qc/cycle-3-browser.test.mjs` → 1 passed, 0 failed.
10. After UAT editing was complete and no UAT process was active: `cd /workspace/src/apps/milgam-dashboard && node --test --test-concurrency=1 --test-timeout=120000 tests/uat/*.test.mjs` → 51 passed, 0 failed, 0 cancelled.
11. `cd /workspace/src/apps/milgam-dashboard && node --test --test-concurrency=1 --test-timeout=120000 tests/qc/*.test.js tests/qc/*.test.mjs` → authoritative corrected rerun 70 passed, 0 failed, 0 cancelled.

## Browser coverage

The QC-owned harness uses the packaged real GuestBridge/host fixture, synthetic intercepted API responses only, one browser worker, bounded timeouts, and `finally` teardown. It covered ready, recoverable 500, no-context, and in-flight 401 terminal revoked/re-entry; RTL and LTR at 390×844; semantic footer labels in every case; 44px button geometry; zero horizontal overflow; expected HTTP-error console stimuli only; unexpected console/page errors; API request gating; revoked data clearing and disabled refresh; and fresh generation re-entry. Screenshots and artifacts are under `browser-artifacts-final2/`.

## Findings/limitations

- Stable fingerprint `qc-preview-identity-deferred-event436697-cycle3-v1` — permitted preview-review limitation: no exact controller-supplied future preview URL/SHA was required for this local stage. This is deferred, not a local defect.

## Authoritative final artifacts

- `final-qc-corrected-rerun.tap`: configured QC 70/70 passed, 0 failed, 0 cancelled.
- `final-uat-corrected.tap`: UAT 51/51 passed, 0 failed, 0 cancelled.
- `final-qc-owned-corrected.tap`: authorized QC browser harness 1/1 passed.
- These are the authoritative final artifacts; the current role verdict is `approve_with_findings`.
- The implementation-owned stale site assertion was not edited or assigned to QC.
