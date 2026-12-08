# Implementation evidence

Batch: `event-436697-batch-1d21a45b1e9eda7bfb8c`  
App: `milgam-dashboard`  
Stage: implementation, cycle 1, attempt 1

## Scope and frozen actions

Frozen action IDs acknowledged in exact order: `[583618,584366,584470,584539,584565,584658,584665]`.

The implementation remained browser-only under `site/`. No backend/API/database object, OData route, provider/lifecycle call, deployment, merge, `.git`, controller artifact, shared plan/task file, or other role home was changed.

## Implementation mapping

| Task | Source files | Evidence |
|---|---|---|
| T-501 | `site/app.js`, `site/host-bootstrap.js`, `site/constants.js`, `site/assets/simplyvibe-client.js`, `site/api-client.js` | `harness.tap`; site/QC/UAT TAP; static-origin source check |
| T-502 | `site/current-snapshot.js`, `site/equipment-breakdowns.js`, `site/app.js`, `site/pagination.js`, `site/app.css` | site 74/74; QC 68/68; UAT 49/49 |
| T-503 | `site/api-client.js`, `site/current-snapshot.js`, `site/app.js`, `site/constants.js` | native permit UAT/QC; harness exact Navigate; no CurrentPermits route in source |
| T-504 | `site/dashboard-machine.js`, `site/current-snapshot.js`, `site/host-context.js`, `site/host-services.js`, `site/assets/release-footer.js`, `site/index.html`, `site/app.css` | site/QC/UAT TAP; harness revocation/re-entry |
| T-505 | role plan, this evidence, isolated TAP outputs | `inventory.txt`, `artifact-overrides.txt`, all four fresh suite outputs |

## Commands and results

Required discovery probes, run first:

```text
command -v playwright                 -> /usr/local/bin/playwright
playwright --version                  -> Version 1.55.0
npm root -g                            -> /usr/local/lib/node_modules
README CommonJS browser probe         -> HARNESS_PROBE_TITLE=local browser smoke check
```

Fresh artifact root: `.agents/implementer/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/implementation-1/artifacts/`.
`UAT_EVIDENCE_DIR` and `SIMPLYVIBE_TEST_ARTIFACT_DIR` were explicitly set to the suite-specific subdirectory for every command. The configured browser tests load Playwright from the packaged global path and use local interception; no real tenant was contacted. No suite declares a Playwright CLI `--output` override; no CLI Playwright suite was present in the discovered inventory. The README probe used guaranteed `browser.close()` teardown.

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
  -> 74 passed, 0 failed, 0 skipped

node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
  -> 2 passed, 0 failed, 0 skipped

cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.mjs tests/qc/*.test.js
  -> 68 passed, 0 failed, 0 skipped

cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs
  -> 49 passed, 0 failed, 0 skipped
```

Exact outputs are preserved in `site.tap`, `harness.tap`, `qc.tap`, and `uat.tap`. The complete discovered inventory is preserved in `inventory.txt`; artifact override inspection is in `artifact-overrides.txt`.

## Contract coverage

- The deployable entry point passes static `TRUSTED_HOST_ORIGIN` (`https://milgam.ylm.co.il`) to the real packaged `SimplyVibeClient`; handlers are registered before `ready()`, and context/API/token validation remains fail-closed.
- Events and equipment use POST Search with exact `{}`. Permits use GET `/api/EventStatistics/permitsDashboard`; the mapper validates `EvaluationDate`, `Totals.Required`, coverage, issue buckets, reconciliation, `overdue = Expired + VeryLate`, and separate `Missing`.
- Equipment names remain validated; unknown type IDs never become labels. Rendering is paginated/bounded and graph alternatives remain textual/table-accessible.
- Authorization changes are observable only through the real revocation event or in-flight 401/403; silent detach is covered by denied held commands and fresh re-entry. Old generations are disposed/ignored and fresh sessions reload.
- Footer remains one visible in-flow footer in all states with truthful Preview/Not released or Unavailable metadata. No runtime clock or token/API disclosure is used.

## Failures, skips, and obsolete assertions

No failures or skips occurred in the applicable fresh suites. No obsolete `CurrentPermits` assertion failed; the executed tests assert the replacement native permitsDashboard GET contract. The historical raw equipment-ID expectation was not present as a current failure in this run; current tests assert the localized unknown label behavior.

## Deferred findings

- `preview-identity-unavailable-event436697-implementation-1`: no controller-supplied exact preview URL, candidate/head binding, runtime/asset stamp, or capture timestamp was available in this worker context. Exact-preview responsive/visual/deployed-footer and tenant-permission verification remain deferred to controller-owned stages.
- Production publication, release approval, and live Milgam verification remain deferred and are not claimed here.

Performance budgets were retained and exercised by the local QC/UAT inventory where applicable; exact deployed-candidate budget evidence remains part of the deferred preview gate.
