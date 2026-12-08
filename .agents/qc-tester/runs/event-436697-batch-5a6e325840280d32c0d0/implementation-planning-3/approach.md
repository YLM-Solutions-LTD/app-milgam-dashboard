# QC implementation-planning-3 coverage plan

Batch `event-436697-batch-5a6e325840280d32c0d0`, app `milgam-dashboard`, plan revision 10, controller scope `T-501` through `T-505`. This is planning only. No source, repository test, shared board, preview, external system, provider/lifecycle state, deployment, merge, or release state is changed.

## Verdict and boundaries

Verdict: `approve_with_findings` for planning. The plan is complete and actionable. The two cycle-3 empty-body fingerprints are local implementation/test-authoring blockers to be rechecked in the next stage. The exact future preview URL/SHA/head is absent and is explicitly deferred, not a local planning blocker; it remains a blocking preview-review/release gate.

Frozen action order is `[583618, 584366, 584470, 584539, 584565]`; `584566` is event metadata only and excluded. PR #11 and commit `c807806975335af852890390c985f9fd1e8a3f04` are historical and must not be used as the current candidate identity.

Read-only inputs used: shared plan/tasks, cycle-3 and pending-actions JSON, `/workspace/AGENTS.md`, controller-host README and packaged fixtures, QC skill/checklist, prior review results, prior role reports, current app/test inventory, and the release-footer reference image plus `site/assets/release-footer.js`/CSS. Product documentation and synthetic fixture results are not deployed-behavior or candidate-identity proof.

## T-501 through T-505 coverage

| Task | Planned checks and closure evidence |
|---|---|
| T-501 | Record revision 10, frozen order, excluded 584566, trusted origin `https://milgam.ylm.co.il`, static native route `#/Permits/Dashboard`, and distinction between documented/native contract, intercepted local fixtures, and future exact preview. Verify event/equipment POST Search requests have `{}` bodies; native permit is `GET /api/EventStatistics/permitsDashboard`; reject runtime origin/source/context substitution, malformed host data, missing envelopes, 401/403, and synthetic identity claims. Carry exact inventory, shell cwd, commands, and independent results. |
| T-502 | Use named and unnamed equipment fixtures; show validated `EquipmentTypeName` or localized unknown, never raw `EquipmentTypeId`. Cover duplicate/conflict, invalid/null dates, active/inactive, zero/one/high-volume, hostile labels, missing fields and mismatched totals. Assert stable graph ordering, atomic chart/table/text reconciliation, metric meaning, population grain, units, date/timezone, accessible equivalent, keyboard/focus/44px behavior, RTL/LTR, zoom/wrapping, CSP, and no overflow. |
| T-503 | Use only native permit fixtures with `EvaluationDate`, `Totals.Required`, coverage Requirements `InEffect`/`Uncovered`, and issues Requirements `ApproachingExpiration`/`Expired`/`VeryLate`/`Missing`. Assert all-permits-v2 counting (`InEffect` includes approaching; overdue is Expired+VeryLate; Missing separate), reconciliation, keyed zero omission rules, and honest unavailable/error for missing/malformed/duplicate/contradictory series, zero denominator, 401/403, stale data. Verify exactly one guarded `Navigate { Url: "#/Permits/Dashboard" }` after readiness and none after revoke/stale generation/re-entry races. |
| T-504 | Use packaged real `SimplyVibeClient`/GuestBridge, not adapters or fake readiness. Exercise host-waiting, unavailable/no-context, loading, ready, empty, stale-last-good, recoverable error, terminal authorization/revoked, session rotation, disposal, refresh/re-entry, out-of-order replies, held commands, late commands, hidden-panel inertness, and generation guards. For category and closure analytics, assert positive non-empty JSON and all five negative response classes per route. Every matrix cell records footer, accessibility, visual, console, network/disclosure, and performance evidence. |
| T-505 | Rediscover all supported extensions immediately before execution; reconcile exact repository-root suites and role ownership; run serially with one worker and bounded teardown. No required skip, failure, unavailable required local check, contract defect, budget excess, or ownership violation passes. Bind later preview evidence only to the exact controller-supplied URL, candidate/head, asset/runtime stamp, and capture timestamp. |

## Exact inventory and ownership

Current read-only discovery from the repository root found 13 `site/tests/*.test.js`, 8 `tests/qc` files (7 MJS, 1 JS), and 7 `tests/uat/*.test.mjs`. There are no `*.test.cjs` or `*.spec.js|mjs|cjs` files. Historical `.agents/**/runs/**` test files are not repository suites and must not be added to commands. `site/tests` is the site package suite; QC owns only `/workspace/src/apps/milgam-dashboard/tests/qc`; UAT owns only `/workspace/src/apps/milgam-dashboard/tests/uat`; shared `tests/permit-fixture.mjs` is read-only. Never create `site/tests/qc`, `site/tests/uat`, or `site/tests` beyond the existing deployable site test root.

During test-authoring, any new QC app-page harness/helper is written only under the controller-authorized QC root, with a configurable fresh artifact directory. It must not overwrite historical screenshots/traces. UAT changes, if authorized by its role, remain UAT-owned; QC does not edit them.

## Required serial commands

Immediately before running, rediscover and record the absolute inventory, resolved paths, shell cwd, Node version, Playwright version, and artifact directory. Execute one command at a time; do not launch duplicate suites concurrently:

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

Before the app-page run, use the README's installed-runtime probe, exactly and bounded:

```text
command -v playwright
playwright --version
npm root -g
node -e "const {chromium}=require('/usr/local/lib/node_modules/@playwright/test/node_modules/playwright'); (async()=>{let b; try { b=await chromium.launch({headless:true,args:['--no-sandbox']}); const p=await b.newPage(); await p.setContent('<title>smoke</title>'); if (await p.title() !== 'smoke') process.exitCode=1; } finally { if (b) await b.close(); } })().catch(e=>{console.error(e); process.exitCode=1})"
```

Then run the single QC browser harness from the app root, with the run-specific artifact directory supplied by the controller:

```text
cd /workspace/src/apps/milgam-dashboard && SIMPLYVIBE_QC_ARTIFACT_DIR=/workspace/src/apps/milgam-dashboard/.agents/qc-tester/runs/event-436697-batch-5a6e325840280d32c0d0/test-authoring-3/browser-artifacts node --test /workspace/src/apps/milgam-dashboard/tests/qc/app-page-browser-matrix.test.mjs
```

The harness must use one Playwright worker, bounded per-cell/per-command timeouts, and `try/finally` closure for page, context, browser, server, routes, listeners, and temporary fixture state. Stop on a local blocker and report the exact error; never label unsupported as pass.

## Required real app-page harness

Serve/bind the actual read-only `site/index.html` app page under `https://milgam.ylm.co.il/controller-host-fixture/**`, load the supplied packaged SDK/GuestBridge, perform the real handshake/readiness/session flow, and intercept every event/equipment/native-permit/analytics API locally. No real tenant traffic, credentials, global adapter, fake readiness, injected command executor, or setContent-only/protocol-only substitute is acceptable. Log request method/path/origin/body, response status/content-type/body byte count, JSON parse/shape result, abort/retry, host messages, and exact Navigate payload without logging secrets.

### Exact 18-cell matrix

Run exactly `3 states × 2 directions × 3 viewports = 18` cells:

| State | RTL | LTR | Viewports |
|---|---|---|---|
| `ready` | 320x844, 390x844, 1440x900 | 320x844, 390x844, 1440x900 | Six cells total; positive category/closure fixtures must be non-empty, parseable, and ready with zero analytical invalid-response errors, console errors, aborts, empty bodies, or false error state. |
| `recoverable-error` | 320x844, 390x844, 1440x900 | 320x844, 390x844, 1440x900 | Six cells total; each negative fixture produces truthful recoverable error/aborted state and never ready. |
| `no-context` | 320x844, 390x844, 1440x900 | 320x844, 390x844, 1440x900 | Six cells total; zero API requests and no privileged host effect. |

Each cell captures state/direction/viewport, accessibility tree, screenshot and visual invariants, overflow/focus geometry, footer text/count, console/pageerror/unhandled rejection, intercepted network and disclosure log, host command log, request/decoded bytes and peak concurrency, render/DOM/long-task metrics, and teardown result. Use fresh artifact names keyed by current run and cell.

### Analytical route fixtures

For both `POST /api/Entity/MilgamDashboardByCategory/Search` and `POST /api/Entity/MilgamDashboardClosureByCategory/Search`, assert exact method/path/request JSON `{}`, status 200, `Content-Type: application/json`, non-zero body bytes, parseable JSON, `Items` array, and integer `TotalCount` consistent with `Items` before ready rendering. Positive category rows contain `ScopeKey`, `ScopeLabel`, `ScopeOrder`, `CategoryName`, `EventCount`; positive closure rows contain those scope fields plus `ClosedCount`, `EligibleDurationCount`, `InvalidDurationCount`, `AverageCloseDays`. Use deterministic non-empty two-row scoped fixtures.

For each route independently, execute and assert the five negatives: (1) HTTP 200 empty body, (2) HTTP 200 malformed JSON, (3) HTTP 200 schema-invalid JSON or invalid `Items`/`TotalCount`, (4) HTTP error with JSON body, and (5) aborted request. All must produce the specified invalid-response/http/aborted recovery, no fabricated zero, no partial ready chart, and no false ready state. Cross-check category and closure logs independently so one fulfilled route cannot hide the other.

### Footer, accessibility, visual, network, performance

Every lifecycle/data state, including loading, no-context, unavailable, empty, stale, error, ready, and revoked, has exactly one semantic in-flow footer with `Version`, `Last update`, and `Release date`. Values come only from trusted stamped metadata; preview is `Preview` / `Not released`, malformed/missing metadata is `Unavailable`, and runtime clocks/API/event dates/user values never populate it. Assert footer causes zero API/auth/host-command effects. Compare against the release-footer reference: mirrored RTL/LTR order, mobile containment at 320px/390px, readable wrapping, high contrast, visible focus, and 44px targets.

Accessibility checks cover document title/headings, labels and error association, keyboard traversal/focus recovery, semantic chart/table/text equivalents, bidi isolation for mixed Hebrew/LTR data, contrast, reduced motion, zoom/text wrapping, inert hidden panels, and no page-level horizontal overflow. Visual checks compare required state invariants rather than unstable pixels: header/nav order, active tab, chart/table presence, error/no-context copy, footer placement, clipping/overlap, and RTL mirroring.

Network/disclosure checks reject wrong origin/source/context, token/body/API URL/exception leakage, failed assets, unhandled rejections, footer/hidden-panel requests, duplicate activations, stale-generation effects, and post-revocation commands. Performance evidence records numeric approved maxima before judgment, with zero/one/high-volume equipment and permit fixtures plus refresh/retry/re-entry/401/403 bursts: request count, payload/decoded bytes, peak concurrency, abort/retry count, mapping/render duration, DOM descendants, footer node/height cost, `>=50ms` long tasks, and ten-activation Navigate count. Undefined budgets remain an open finding, never a pass.

## Remediation fingerprint register

| Fingerprint and provenance | Tasks / status and planned proof |
|---|---|
| `uat-native-permit-fixture-legacy-contract-cycle1`; cycle-2 input finding 1; obsolete assertions at `tests/uat/current-snapshot.uat.test.mjs:86-137`, `tests/uat/range-footer.uat.test.mjs:59-71`, `tests/uat/verified-host-bridge.uat.test.mjs:173-238` | T-501/T-503/T-505. Reconcile only obsolete UAT expectations to native GET contract; shared permit fixture remains read-only; inventory and separate UAT result required. |
| `uat-qc-command-path-mismatch-event436697-attempt2-v1`; cycle-2 input finding 2; reproduction uses absent `site/tests/qc` and `site/tests/uat` | T-501/T-505. Record actual absolute inventory and app-root commands above; missing paths are inventory facts, not app defects; never create them. |
| `uat-local-browser-matrix-unavailable-event436697-attempt2-v1`; cycle-2 input finding 3; Playwright smoke passed but no stateful app binding | T-504/T-505. Close only with the actual app page, real SDK/GuestBridge, intercepted APIs, accessibility/visual/console/network/performance evidence; exact bind error is unsupported/blocking, not pass. |
| `qc-app-rendered-browser-matrix-unavailable-local-v2`; cycle-2 input finding 4; protocol harness `host-fixture.test.mjs` passed 2/2 but was not app-rendered | T-504/T-505. Same app-page closure gate; protocol/structural passes alone do not close it. |
| `qc-app-rendered-browser-matrix-fails-synthetic-analytics-cycle2`; cycle-3 input finding, QC role, high/high; evidence `/workspace/src/apps/milgam-dashboard/.agents/qc-tester/runs/event-436697-batch-5a6e325840280d32c0d0/test-authoring-2/evidence.md` and `tests/qc/app-page-browser-matrix.test.mjs`; reproduction is the artifact-dir app-page command | T-504/T-505. Positive category/closure non-empty JSON and all five negatives per route; ready requires zero invalid responses, console errors, aborts, and empty bodies. Open local blocker pending test-authoring. |
| `uat-local-app-page-category-closure-response-body-cycle2-v1`; cycle-3 input finding, UAT role, high/high; evidence `/workspace/src/apps/milgam-dashboard/.agents/uat-tester/runs/event-436697-batch-5a6e325840280d32c0d0/test-authoring-2/evidence.md` and `tests/uat/app-page-browser.uat.test.mjs`; independent `bodyBytes: 0` observation | T-504/T-505. UAT must mirror route-level body/status/content-type/shape assertions in its own root and report separately. Open local blocker pending test-authoring. |
| `qc-preview-identity-unavailable-cycle2`; cycle-3 input finding, QC role, high/high; `/workspace/.simplyvibe/input/remediation-cycle-3.json` finding 3 | T-501/T-505. Deferred to preview-review. Require exact controller URL, candidate/SHA/head, explicit binding, asset/runtime stamp, and capture timestamp; local synthetic identity never substitutes. |
| `uat-403-equipment-breakdown-raw-id-expectation-v1` and `qc-403-equipment-id-detail-assertion-v1`; prior QC/UAT reports, raw-ID mismatch at `tests/uat/three-dashboard.uat.test.mjs:44-52`, aligned unknown-label evidence in prior test-authoring-2 | T-502/T-505. Preserve aligned validated-name/localized-unknown assertions and rerun both role suites; do not treat historical pass as fresh closure. |
| `milgam-implementer-verified-sdk-bootstrap-gap-v1` and `milgam-implementer-contract-gates-equipment-approval-v1`; prior implementation/QC reports | T-501/T-502/T-503/T-504/T-505. Verify real packaged SDK/GuestBridge, strict field/endpoint gates, and truthful unavailable/error handling. |
| `performance-plan-equipment-approval-performance-budgets-undefined-v1`; prior performance/QC reports | T-502/T-503/T-504/T-505. Register numeric maxima and volume cases before judgment; unresolved maxima block performance approval. |

## Evidence and approval boundary

Current planning evidence is the read-only input inventory and this plan. Test-authoring must write only current-run evidence and fresh artifacts under the QC role home (and authorized QC tests if that stage permits). It must report every command, file, result, skip/unsupported/failure, browser/runtime version, fixture ID, teardown status, and fingerprint provenance. No preview approval, release approval, controller completion, deployment, or action completion is claimed here. At preview-review, local approval never substitutes for the exact controller-supplied preview review.

