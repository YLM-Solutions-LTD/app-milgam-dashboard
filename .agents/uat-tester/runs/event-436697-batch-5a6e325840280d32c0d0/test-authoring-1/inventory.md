# Immediate test inventory (attempt 2)

Captured immediately before execution.

- Site: 13 `tests/*.test.js` files plus `site/tests/uat/native-permits-workflows.test.mjs`.
- QC: 7 files: `current-batch-qc.test.mjs`, `operator-reentry-race.test.mjs`, `range-footer-qc.test.mjs`, `remediation-cycle-2.test.mjs`, `sdk-bridge-qc.test.mjs`, `snapshot-qc.test.js`, `three-dashboard-qc.test.mjs`.
- UAT: 5 files: `current-snapshot.uat.test.mjs`, `range-footer.uat.test.mjs`, `remediation-cycle-2.uat.test.mjs`, `three-dashboard.uat.test.mjs`, `verified-host-bridge.uat.test.mjs`.
- Runtime probe: Node v20.20.2; Playwright 1.55.0; Chromium installed at `/ms-playwright`.
- Exact plan commands are recorded in `commands.txt` and executed sequentially below.
