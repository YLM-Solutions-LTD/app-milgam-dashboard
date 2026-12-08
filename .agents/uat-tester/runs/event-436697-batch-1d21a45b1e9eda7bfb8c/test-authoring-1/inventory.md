# Local test inventory

Resolved repository root: `/workspace/src/apps/milgam-dashboard`.

Discovered 32 test/spec files before execution: 13 under read-only `site/tests`, 10 under authorized `tests/qc`, 8 under authorized `tests/uat`, and 1 controller harness test under `/workspace/.simplyvibe/input/controller-host-harness`. No `site/tests/uat` or `site/tests/qc` was created.

Browser probe: `command -v playwright` -> `/usr/local/bin/playwright`; `playwright --version` -> `Version 1.55.0`; `npm root -g` -> `/usr/local/lib/node_modules`. The packaged Chromium launch smoke passed.

The corrected full-suite commands are recorded in `evidence.md`; the initial composite invocation and two unmatched-glob attempts are retained in their raw logs as command-path limitations, not test results.
