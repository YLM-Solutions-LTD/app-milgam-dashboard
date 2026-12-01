# Plan-review evidence

## Inputs and traceability

- Shared plan revision 15 and `tasks.json` contain `T-401`–`T-407` and source `{includeDescription:false, actionIds:[583499]}`.
- Frozen `pending-actions.json` confirms exactly action `583499`; Description is background only.
- Sanitized attachments contain prior log metadata but no referenced new specification file. The plan explicitly prevents invented formulas/contracts and gates `T-402`–`T-405` accordingly.
- Builder release-footer reference requires one in-flow packaged footer on every state, trusted controller stamps only, localized unavailable values, and explicit preview Not released semantics.
- Harness README requires the actual unmodified GuestBridge/SimplyVibeClient, exact intercepted Milgam fixture origin, zero real tenant traffic, exact Navigate, revocation/session rotation, terminal API authorization behavior, and honest synthetic-permission limitations.

## Complete discovered inventory

- Site: 12 `*.test.js` files.
- QC: 1 `*.test.js` and 4 `*.test.mjs` files.
- UAT: 4 `*.test.mjs` files.
- Controller harness: 1 `*.test.mjs` file.
- No `*.test.cjs` or `*.spec.{js,mjs,cjs}` files were found.

## Exact commands and results

1. `cd /workspace/src/apps/milgam-dashboard/site && npm test`
   - Result: failed; exit 1; Node.js v20.20.2.
   - TAP: 61 tests, 60 pass, 1 fail, 0 skipped.
   - Exact failing file: `/workspace/src/apps/milgam-dashboard/site/tests/dashboard-machine.test.js`.
   - Failure: `Error [ERR_MODULE_NOT_FOUND]: Cannot find package 'xstate' imported from /workspace/src/apps/milgam-dashboard/site/tests/dashboard-machine.test.js`.
2. `cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs`
   - Result: exit 0; 49/49 pass; 0 skipped.
3. `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs`
   - Result: exit 0; 33/33 pass; 0 skipped.
4. `cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs`
   - Result: exit 0; 2/2 pass; 0 skipped.

These are current-source baseline diagnostics, not execution of `UAT-401`–`UAT-410` against an exact authorized preview. The site-suite dependency failure is a required workflow failure and therefore blocks approval/readiness under `T-407` even though the structural plan is task-complete.

## Limitations

- No exact candidate preview/digest/head was supplied at plan review, so browser cases are designed, not passed.
- Missing specification and report contracts block data-backed expected values for management, equipment, and approvals; unavailable/error behavior is the only truthful fallback until resolved.
- Harness permission decisions are synthetic and do not prove deployed-tenant permissions or live server contracts.

