# Local inventory and commands

Immediately-before-run inventory found 27 runnable test/spec files: 13 under `site/tests`, 7 under `tests/qc`, and 7 under `tests/uat`. `tests/uat/native-permit-fixture.mjs` is a role-owned helper, not a test file. No `site/tests/qc` or `site/tests/uat` path was created.

Browser probe: `command -v playwright` → `/usr/local/bin/playwright`; `playwright --version` → `Version 1.55.0`; `npm root -g` → `/usr/local/lib/node_modules`.

Exact configured commands and results:

- `cd /workspace/src/apps/milgam-dashboard/site && npm test` — 74/74 pass, exit 0.
- `cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs` — 67/67 pass, exit 0.
- `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs` — 49/49 pass, exit 0.
- `cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — 2/2 pass, exit 0.
- `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/app-page-browser.uat.test.mjs` — 2/2 pass, exit 0; current-run evidence run used `UAT_RUN_DIR=/workspace/src/apps/milgam-dashboard/.agents/uat-tester/runs/event-436697-batch-5a6e325840280d32c0d0/test-authoring-3/evidence-final`.

The requested `/workspace/controller-host-harness/README.md` alias was absent; the controller README used was `/workspace/.simplyvibe/input/controller-host-harness/README.md`.
