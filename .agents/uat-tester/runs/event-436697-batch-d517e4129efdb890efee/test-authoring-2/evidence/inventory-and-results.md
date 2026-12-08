# Cycle-2 UAT inventory and execution evidence

Environment: Node.js v20.20.2. Synthetic postMessage/API fixtures and the controller-owned host harness only. No tenant token, raw tenant data, provider/lifecycle API, Git, deployment, production write, or shared/source/site change was used.

## Rediscovered configured inventory

- Site: 12 `site/tests/*.test.js` files.
- QC: 7 files: 1 `*.test.js`, 6 `*.test.mjs`.
- UAT: 5 `tests/uat/*.test.mjs` files.
- Controller harness: 1 `host-fixture.test.mjs`.
- CJS/spec files: none.
- The prior cycle-1 run-local test under `.agents/uat-tester/` is not part of any configured command glob.

## Exact commands and actual TAP result lines

1. `cd /workspace/src/apps/milgam-dashboard/site && npm test` — exit 0; `1..72`, `# tests 74`, `# pass 74`, `# fail 0`, `# skipped 0`, `# cancelled 0`.
2. `node --test tests/qc/*.test.js tests/qc/*.test.mjs` — exit 0; `1..66`, `# tests 66`, `# pass 66`, `# fail 0`, `# skipped 0`, `# cancelled 0`.
3. `node --test tests/uat/*.test.mjs` — exit 0; `1..43`, `# tests 43`, `# pass 43`, `# fail 0`, `# skipped 0`, `# cancelled 0`.
4. `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — exit 0; `1..2`, `# tests 2`, `# pass 2`, `# fail 0`, `# skipped 0`, `# cancelled 0`.

The harness exercised the real packaged SDK/GuestBridge handshake, exact parent Navigate, revocation, and fresh-session rejection of old commands. No fake adapter/readiness/command path was injected.

## Remediation evidence

- `uat-403-equipment-breakdown-raw-id-expectation-v1`: cycle-2 UAT `tests/uat/three-dashboard.uat.test.mjs:44-62` uses a validated `EquipmentTypeName` (`משאבה`), asserts the explicit localized unknown (`סוג ציוד לא זמין`) for the unnamed type, rejects raw `9`, and retains equal population counts plus active/date dimensions.
- `qc-403-equipment-id-detail-assertion-v1`: the aligned QC contract remains at `tests/qc/current-batch-qc.test.mjs:45-69`, including named/unknown behavior and no raw-ID fallback. The UAT bounded-diagnostic protection is at `tests/uat/three-dashboard.uat.test.mjs:64-75`; it rejects conflicting names and does not expose `EquipmentId`, token, URL, or response body in the error.
- Source contract references were not changed: `site/equipment-breakdowns.js:23-35` supplies the named/unknown label rule and `site/current-snapshot.js:83-104` retains complete-population and identity validation.

## Scope and limitations

Covered by deterministic tests: authorization/isolation, synthetic context, pagination, errors, zero/null/date boundaries, equipment names/unknown/conflict/population validation, approval reconciliation, stale/terminal/re-entry behavior, footer metadata and privacy-safe diagnostics, responsive/accessibility source contracts, CSP, performance budgets, and Navigate lifecycle.

Not claimed at test-authoring: controller-supplied exact preview URL/asset digest, deployed tenant permissions, browser viewport screenshots, or live API contract. Those remain final-review/controller gates. No test was skipped.

## Reproduction

Run the four exact commands above from `/workspace/src/apps/milgam-dashboard` (the first command from its `site` directory). The changed UAT file can also be isolated with `node --test tests/uat/three-dashboard.uat.test.mjs`.
