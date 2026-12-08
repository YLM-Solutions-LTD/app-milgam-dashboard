# Implementation evidence

## Scope

The current candidate source already contained the approved browser-only implementation. I made no deployable source edits in this attempt after reproducing the required contracts and gates. The only writes are this run's plan/report/evidence and the implementer memory entry. No controller, shared, test, other-role, Git, provider, deployment, lifecycle, or release files were changed.

## Inventory

The rediscovered inventory is recorded in `evidence-test-inventory.txt`: 26 files total, with 13 `*.test.js` under `site/tests`, 1 `*.test.js` under QC, 5 `*.test.mjs` under QC, 5 `*.test.mjs` under UAT, 1 harness `*.test.mjs`, and 1 `*.spec.md` documentation file. There are no applicable `*.test.cjs`, `*.spec.js`, `*.spec.mjs`, or `*.spec.cjs` files. The documentation spec is not executable and is not silently omitted from the inventory.

## Exact configured commands and results

Commands were run sequentially with `timeout 120s`/`timeout 180s`, `tee`, and guaranteed shell pipeline status capture:

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
```

Pass: 74 tests, 74 pass, 0 fail, 0 skipped.

```text
cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs
```

Pass: 66 tests, 66 pass, 0 fail, 0 skipped.

```text
cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs
```

Pass: 43 tests, 43 pass, 0 fail, 0 skipped.

```text
cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

Pass: 2 tests, 2 pass, 0 fail, 0 skipped. This used the real packaged SDK and GuestBridge with intercepted synthetic traffic; it did not contact a tenant.

Raw TAP is retained in `evidence/baseline-site.tap`, `evidence/qc.tap`, `evidence/uat.tap`, and `evidence/harness.tap`.

## Contract checks

- Equipment facts use validated `EquipmentTypeName` and the localized `סוג ציוד לא זמין` fallback; raw `EquipmentTypeId` is not rendered.
- Equipment breakdowns preserve one reconciled population and fail closed on conflicting duplicates/incomplete envelopes.
- Permit coverage is contract-gated, keeps denominator/status reconciliation, and uses exactly `Navigate` with `{ Url: "#/Permits/Dashboard" }` after real SDK readiness.
- Packaged `simplyvibe-client.js` SHA-256 is `ee67f5ae15c70fee8443701b4391946a2275d922acdf9d1797c69dad3c414bf1`, matching the controller manifest.
- Packaged release-footer JS/CSS hashes match the skill assets; the footer is one semantic in-flow footer outside `main` and uses only stamped metadata. Preview renders `Preview` / `Not released`; missing or malformed metadata renders `Unavailable`.
- Static audit found no adapter global, jsDelivr dependency, OData route, or bearer forwarding path in deployable runtime source.
- Synthetic performance observations were emitted by QC/UAT for 0/1/1000/10000 equipment rows (up to about 2.08 MB decoded and about 44.228 ms mapping in QC; UAT about 30.409 ms). No controller-approved numeric performance maxima were supplied, so these are measurements only, not budget passes.
