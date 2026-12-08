# Command 2 result

Command: `cd /workspace/src/apps/milgam-dashboard/site && node --test tests/qc/*.test.js tests/qc/*.test.mjs`

- Exit: 1
- Result: UNAVAILABLE / BLOCKING
- Actual outcome: `Could not find '/workspace/src/apps/milgam-dashboard/site/tests/qc/*.test.js'`
- The fresh inventory found QC files under the role-shared app root `../tests/qc`, but the exact plan command resolves `tests/qc` beneath `site/`; no QC cases executed and no pass is claimed.
