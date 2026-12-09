# QC test-authoring plan — event-436697-batch-127d98a315459d9dc6f2

Scope: T-501..T-505, cycle 2, process attempt 2. Frozen actions: 583618, 584366, 584470, 584539 in order.

- T-501/T-505: rediscover all test/spec extensions; preserve source identity, commands, results, and the preview identity deferral.
- T-502: equipment validated/unknown names, reconciliation, hostile/incomplete/duplicate data, bounded rendering and performance.
- T-503: permit missing/expired/unknown reconciliation, pagination/error/401/403/privacy, exact Navigate, stale and superseded response isolation.
- T-504: all states and truthful footer, trust boundaries, real SDK/GuestBridge lifecycle, keyboard/accessibility, RTL/LTR, responsive 320/768/1440, visual overflow and console/network checks.
- T-505: complete inventory, zero skips, one browser worker, bounded timeouts, guaranteed teardown, synthetic intercepted traffic only.

Exact commands:

1. `cd /workspace/src/apps/milgam-dashboard/site && npm test`
2. `cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs`
3. `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs`
4. `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs`

Browser harness: `/usr/local/bin/playwright`, actual controller vendor SDK/GuestBridge, fully intercepted synthetic host/API routes, one Chromium worker, and `finally` teardown.
