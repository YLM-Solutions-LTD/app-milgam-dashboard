# Attempt 2 inventory and command contract

Resolved repository root: `/workspace/src/apps/milgam-dashboard`
Resolved authorized UAT root: `/workspace/src/apps/milgam-dashboard/tests/uat`
Resolved QC root: `/workspace/src/apps/milgam-dashboard/tests/qc`
Resolved deployable source root (read-only): `/workspace/src/apps/milgam-dashboard/site`
Resolved controller harness root (read-only): `/workspace/.simplyvibe/input/controller-host-harness`

Discovery command:

```sh
find /workspace/src/apps/milgam-dashboard/site /workspace/src/apps/milgam-dashboard/tests /workspace/.simplyvibe/input/controller-host-harness -path '*/node_modules' -prune -o -type f \( -name '*.js' -o -name '*.mjs' -o -name '*.cjs' -o -name '*.ts' -o -name '*.tsx' \) -print | sort
```

The complete resolved inventory contained 52 files under the searched roots, excluding `site/node_modules`; no `.ts`, `.tsx`, or `.cjs` files were present. It included 13 site tests, 9 QC tests, 7 UAT tests, and 1 controller-harness test, plus runtime/vendor JavaScript. Playwright discovery passed: `/usr/local/bin/playwright`, version `1.55.0`, global root `/usr/local/lib/node_modules`.

Corrected exact local commands, all run with one Node test worker and from the actual repository roots:

1. `npm --prefix /workspace/src/apps/milgam-dashboard/site test` — site package: 74 passed, 0 failed, 0 skipped, 0 unsupported.
2. `node --test --test-concurrency=1 /workspace/src/apps/milgam-dashboard/tests/qc/*.test.js /workspace/src/apps/milgam-dashboard/tests/qc/*.test.mjs` — app-root QC: 68 passed, 1 failed, 0 skipped, 0 unsupported.
3. `UAT_RUN_DIR=/workspace/src/apps/milgam-dashboard/.agents/uat-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/test-authoring-1/evidence-attempt-2/full-uat node --test --test-concurrency=1 /workspace/src/apps/milgam-dashboard/tests/uat/*.test.mjs` — app-root UAT: 49 passed, 0 failed, 0 skipped, 0 unsupported.
4. `node --test --test-concurrency=1 /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — controller real-SDK harness: 2 passed, 0 failed, 0 skipped, 0 unsupported.

No `site/tests` directory was created or used for app-root QC/UAT. The browser rerun command was:

```sh
UAT_RUN_DIR=/workspace/src/apps/milgam-dashboard/.agents/uat-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/test-authoring-1/evidence-attempt-2/app-page timeout 180s node --test --test-concurrency=1 /workspace/src/apps/milgam-dashboard/tests/uat/app-page-browser.uat.test.mjs
```

It passed 2 harness tests, covering the 18-cell ready/recoverable-error/no-context matrix and 10 analytical negative cases, with guaranteed browser teardown. The browser run used synthetic postMessage context, the packaged real SDK/GuestBridge, intercepted synthetic API responses, and fresh screenshots/results under `evidence-attempt-2/app-page/evidence/`.
