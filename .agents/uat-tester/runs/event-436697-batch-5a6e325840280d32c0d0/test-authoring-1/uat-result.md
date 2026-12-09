# Command 3 result

Command: `cd /workspace/src/apps/milgam-dashboard/site && node --test tests/uat/*.test.mjs`

- Exit: 0
- Result: PASS
- Tests: 4 passed, 0 failed, 0 skipped
- Duration: 90.14 ms
- Cases exercised native permit GET entry/counting, omitted keyed zero versus malformed/missing series, 401/403/revocation, and refresh-generation stale-data recovery using synthetic fixtures.
- Scope note: because the exact command is rooted at `site`, it discovers only `site/tests/uat/native-permits-workflows.test.mjs`, not the five app-level role-owned UAT files in the fresh inventory. No alternate command was substituted.
