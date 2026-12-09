# Implementation-planning approach — cycle 3

Batch: `event-436697-batch-1d21a45b1e9eda7bfb8c`  
App: `milgam-dashboard`  
Role: `implementer`  
Stage: `implementation-planning`  
Process attempt: `3`

This is a plan-only handoff. The frozen handled action IDs are acknowledged exactly in order: `[583618, 584366, 584470, 584539, 584565, 584658, 584665]`. The five shared tasks are `T-501` through `T-505`. Existing defects are later requirements, not completed fixes.

## Finding register

Current cycle-3 finding:

- `qc-configured-terminal-revocation-expectations-stale-event436697-cycle2-v1` — high/high, QC provenance, T-504/T-505. Evidence: `/workspace/.simplyvibe/input/remediation-cycle-3.json`; `site/tests/current-snapshot.test.js:112-126`; reproduction `cd /workspace/src/apps/milgam-dashboard/site && npm test` (reported 73 passed/1 failed). The implementation-owned repair is limited to the stale terminal assertion and must verify revoked plus cleared `data`/`lastGoodData`; retry blocking and 500 retention stay.

Four current plan-carried cycle-2 preview fingerprints remain implementation/exact-preview obligations:

- `uat-preview-observable-revocation-leaves-connecting-state-event436697-cycle1-attempt2-v1` — high/high, UAT.
- `simplyvibe-preview-authorization-revocation-generic-waiting-state-v1` — high/high, security reviewer.
- `ui-preview-revocation-terminal-state-missing-v1` — high/high, UI designer.
- `qc-preview-error-retry-touch-target-60x21-v1` — medium/high, QC.

Previously reviewed/deferred fingerprints also remain visible in the evidence record and are not reclassified here: `qc-preview-identity-unavailable-cycle2` (and the same obligation under `qc-preview-identity-deferred-v1` / `qc-preview-identity-deferred-event-436697-batch-1d21a45b1e9eda7bfb8c`), `qc-preview-identity-unavailable-cycle2`'s exact URL/head/runtime/capture binding, and `perf-plan-equipment-approval-performance-budgets-undefined-v1` / `performance-plan-equipment-approval-performance-budgets-undefined-v1` for fresh measured budgets. Prior rejected preview fingerprints `uat-preview-revocation-leaves-loading-state-cycle3-v1` and `qc-preview-ready-periods-abort-cycle3-attempt2-v1` are historical review evidence to recheck at the exact candidate, not closure claims. The earlier category/closure empty-body fingerprints (`qc-app-rendered-browser-matrix-fails-synthetic-analytics-cycle2`, `uat-local-app-page-category-closure-response-body-cycle2-v1`) are carried as local negative-response obligations in T-504/T-505; no test execution is claimed here.

## Task-traceable implementation plan

### T-501 — trusted candidate and observable authorization boundary

Preserve static trusted origin `https://milgam.ylm.co.il`, the packaged real SDK/GuestBridge lifecycle and pre-ready event registration. Validate trusted context, API origin, access token, generation, and schema before calls. Keep current events/equipment POST Search body exactly `{}` and native permits GET `/api/EventStatistics/permitsDashboard`. In `current-snapshot.js:113-154`, make current-generation 401/403 and explicit authorization events converge on one idempotent invalidation; abort/ignore late work and clear sensitive state. A silent detach cannot itself produce revoked UI; it only receives denied-held-command and re-entry coverage.

### T-502 — equipment facts and bounded rendering

Preserve `current-snapshot.js:89-110` strict envelope/deduplication and validated-name/unknown-label behavior in `equipment-breakdowns.js`. Later checks must cover hostile labels, duplicate/conflicting rows, active/inactive and null dates, zero/null/unavailable/incomplete values, chart/table/text equivalence, 10,000-row limits, <=2,000 live DOM nodes, RTL/LTR, keyboard/focus, and zero overflow at 320×844, 390×844, and 1440×900. No raw `EquipmentTypeId` or invented treatment classification may surface.

### T-503 — native permits and navigation

Preserve `current-snapshot.js:48-87` native response validation and reconciliation: InEffect includes approaching, overdue is Expired + VeryLate, Missing remains separate, and only structurally valid keyed omitted values become zero. Preserve `app.js:418-442` authorization guard and exactly one `Navigate` with `{ Url: "#/Permits/Dashboard" }`. Later harness checks must prove silent-detach held commands do nothing and fresh re-entry restores one authorized navigation.

### T-504 — lifecycle, terminal UI, retry, footer, and owned assertion

At `app.js:151-159,251-365,445-520` and `dashboard-machine.js:149-185`, ensure current-generation event/401/403 produces a visible terminal revoked card and disconnected header, clears dashboard/snapshot/permit/equipment facts, disables controls and commands, omits retry, and suppresses stale callbacks. Re-entry must dispose/rotate the old session and fetch fresh data. At `app.css:208,281-294`, retain visible retry styling while making the actionable target >=44×44 with focus on that target. Keep exactly one footer from `index.html:62-73` with packaged JS/CSS; `Version`, `Last update`, and `Release date` must remain visible in loading, no-context, recoverable error, revoked, stale, empty, and ready states, using only truthful Preview/Not released or Unavailable metadata. During implementation change only `site/tests/current-snapshot.test.js:112-126` as described above; do not edit QC/UAT for this finding.

### T-505 — verification and exact-preview handoff

After implementation, rediscover all applicable test/spec files and inspect each suite for `UAT_EVIDENCE_DIR`, `SIMPLYVIBE_TEST_ARTIFACT_DIR`, `SIMPLYVIBE_QC_ARTIFACT_DIR`, `UAT_RUN_DIR`, and direct Playwright output behavior. Set supported variables explicitly and route every Playwright `--output` to a fresh current-run or `/tmp` directory. Run site, app-root QC, app-root UAT, and controller harness sequentially with one worker/bounded timeouts, synthetic interception, and teardown. Evidence must record trigger (event/401/403), pre/post state, generation, visible terminal text, footer count/fields, disabled controls, late-callback effect, and re-entry result. Exact-preview evidence additionally needs controller URL, candidate/head, runtime/asset stamp, capture time, and task IDs; planning readiness is not release authorization.

## Ownership boundary

Implementation may edit `site/` and the implementation-owned `site/tests/` only in the later implementation stage. QC may edit/run `tests/qc` and UAT may edit/run `tests/uat`; shared fixtures and all role homes are read-only to them. This planning pass modified none of those paths.
