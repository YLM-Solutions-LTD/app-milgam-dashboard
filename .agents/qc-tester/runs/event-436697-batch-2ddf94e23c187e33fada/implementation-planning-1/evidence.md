# Planning evidence

## Inputs and accepted reports

- `.agents/shared/plan.md` and `tasks.json`, revision 20.
- Frozen input acknowledges exactly `[583499]` in that order; `includeDescription=false`.
- Accepted cycle-3 planner, performance, security, UAT, and UI reports all approve revision 20 at plan scope.
- Controller harness README requires actual SDK initialization, exact Navigate, session rotation/disposal, local interception, and no tenant traffic.
- Builder footer reference requires exactly one in-flow packaged footer in every state, controller-stamped Git/source/publication metadata, and explicit Preview / Not released behavior.

## Complete configured inventory discovered on 2026-12-01

- Site: 12 `site/tests/*.test.js`; no MJS/CJS/spec files. Configured `site/package.json` command is `node --test tests/*.test.js`; `xstate` is declared at exact `4.38.3`.
- QC: 5 files: one `.test.js`, four `.test.mjs`; no CJS/spec files.
- UAT: 4 `.test.mjs`; no JS/CJS/spec files.
- Harness: one `.test.mjs`.
- Historical `.agents/*/runs/` artifacts are excluded because they are not configured test roots.

Exact bounded future commands, run serially to constrain browser/process pressure:

```sh
cd /workspace/src/apps/milgam-dashboard/site && timeout 120s npm test
cd /workspace/src/apps/milgam-dashboard && timeout 180s node --test tests/qc/*.test.js tests/qc/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && timeout 180s node --test tests/uat/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && timeout 120s node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

Before execution, repeat discovery with both test and spec extensions; do not report success if a glob omits an existing file. Browser checks must use one bounded worker/context at a time and close contexts in `finally`.

## Baseline and open implementation requirements

- Accepted fresh evidence says the former XState resolution failure is no longer reproducible: the exact bounded site suite passed 72/72 with real XState 4.38.3. Keep it as a candidate regression gate, not a current fix to perform.
- The referenced new specification attachment is absent. Management, equipment, and approval definitions plus browser-callable report contracts remain unresolved. Implementation must not fabricate data or create backend reports; affected panels must preserve truthful unavailable/error states until owners supply the gates.
- Exact candidate preview, computed layout/accessibility, tenant permission, and publication stamping remain unverified. Synthetic fixture decisions are not tenant proof.
- No suite or preview was executed in this planning role.

