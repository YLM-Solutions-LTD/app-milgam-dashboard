# Final test-authoring inventory

Repository root: `/workspace` (all paths resolved explicitly).

Discovered immediately before final execution with `find` for every `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}`:

- Site: 13 files under `/workspace/src/apps/milgam-dashboard/site/tests/`.
- QC: 7 files under `/workspace/src/apps/milgam-dashboard/tests/qc/`.
- UAT: 6 files under `/workspace/src/apps/milgam-dashboard/tests/uat/` (5 test files plus the current native-permit suite; helper is not a test extension).

Complete explicit-file inventory results:

- UAT: 47 passed, 0 failed, 0 skipped, 0 todo.
- QC: 66 passed, 0 failed, 0 skipped, 0 todo.
- Site `npm test`: 74 passed, 0 failed, 0 skipped, 0 todo.
- Controller real-SDK harness: 2 passed, 0 failed, 0 skipped, 0 todo.
