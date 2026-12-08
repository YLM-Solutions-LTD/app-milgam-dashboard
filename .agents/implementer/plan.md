# Implementer plan — event-436697-batch-1d21a45b1e9eda7bfb8c

Planning only; no `site/` source, test source, shared board, controller input, deployment, merge, lifecycle call, or preview was changed. Frozen actions are acknowledged in exact order: `583618`, `584366`, `584470`, `584539`, `584565`, `584658`, `584665`.

## T-501 — trusted candidate and API boundary

- Likely files: `site/index.html`, `site/assets/simplyvibe-client.js`, `site/host-bootstrap.js`, `site/host-context.js`, `site/host-services.js`, `site/constants.js`, `site/api-client.js`.
- Preserve static `https://milgam.ylm.co.il`, native `#/Permits/Dashboard`, packaged real `SimplyVibeClient`, and event/equipment `POST` bodies exactly `{}`. Keep permits as `GET /api/EventStatistics/permitsDashboard`; do not restore `CurrentPermits/Search`.
- Register SDK events before `ready()`, validate trusted source/origin/session and `ApiAddress`/token, dispose on `pagehide`, and gate requests/commands by the current generation. Reject malformed context, payload, identity, and stale responses without disclosure or host effects.
- Later verification uses the controller harness with locally intercepted synthetic traffic only, compares controller-supplied candidate/head and runtime stamp before preview evidence, and proves exact native navigation. PR #11 and prior preview identities are historical only.

## T-502 — validated equipment facts and bounded breakdowns

- Likely files: `site/current-snapshot.js`, `site/equipment-breakdowns.js`, `site/data-mappers.js`, `site/dashboard-data.js`, `site/app.js`, `site/app.css`, `site/pagination.js`.
- Validate envelopes, deduplicate by `EquipmentId`, preserve active/inactive/null/date/duplicate/conflict/population semantics, use `EquipmentTypeName` or approved dictionary, and render a localized unknown label without exposing `EquipmentTypeId`.
- Keep chart/table/text representations equivalent and accessible, with title, units, population grain, activity/date/timezone context, and distinct zero/null/unavailable/incomplete states. Hidden panels remain inert; hostile labels are escaped; pagination/bounded DOM stays below 2,000 nodes and rejects >10,000 rows explicitly.
- Later verification covers named/unnamed, duplicate/conflict, invalid/incomplete, hostile-label, high-volume, RTL/LTR, keyboard/focus, zoom/wrapping, 44px targets, and 320×844/390×844/1440×900 with no horizontal overflow.

## T-503 — native permit coverage

- Likely files: `site/current-snapshot.js`, `site/data-mappers.js`, `site/api-client.js`, `site/app.js`, `site/host-services.js`; later test-authoring owns permit tests. `tests/permit-fixture.mjs` remains read-only.
- Strictly require `EvaluationDate`, integer `Totals.Required`, keyed `CoverageGauge` values `InEffect`/`Uncovered`, and keyed `IssuesGauge` values `ApproachingExpiration`/`Expired`/`VeryLate`/`Missing`. Apply all-permits-v2-current-scope-reconstruction: `valid = InEffect` (including approaching), `overdue = Expired + VeryLate`, missing separate, and reconcile to Required.
- Allow omitted `Value` only for a structurally valid keyed zero; reject missing/malformed/duplicate/contradictory series, bad denominators, and 401/403 as honest unavailable/error states. Each authorized indicator emits one generation-guarded `Navigate { Url: "#/Permits/Dashboard" }`; silent detach is only denied-command/re-entry evidence.
- Later verification exercises all-valid, zero, missing, malformed, duplicate, contradictory, stale, 401/403, revoke, and re-entry fixtures, inspecting method/path/body and command logs.

## T-504 — lifecycle, accessibility, responsive UI, footer

- Likely files: `site/dashboard-machine.js`, `site/current-snapshot.js`, `site/host-bootstrap.js`, `site/host-context.js`, `site/app.js`, `site/app.css`, `site/index.html`, `site/assets/release-footer.js`, `site/assets/release-footer.css`.
- Model host-waiting, no-context, loading, ready, empty, stale-with-last-good-data, recoverable error, and terminal revoked states. On a real `SimplyVibe.AuthorizationRevoked` event or in-flight 401/403, clear sensitive stale data, cancel/ignore work, disable commands, remove connected/loading labels, and render terminal revoked UI; do not infer revocation from silent GuestBridge detach. Re-entry disposes/rotates the old session and fetches fresh data.
- Preserve exactly one in-flow footer in every state. Render truthful static/package metadata: `Version`, `Last update`, and `Release date`; preview values are `Preview` and `Not released`, malformed metadata is `Unavailable`; no runtime clock/API/user data or network/auth/host command populates it.
- Later verification runs the real SDK/GuestBridge, 18-cell ready/recoverable/no-context × RTL/LTR × three-viewport matrix, footer/accessibility/console/network evidence, exact revocation signal and silent-detach held-command cases, and budgets: ≤8 concurrent requests, no pre-context/post-revocation calls, per-endpoint single-flight, ≤10 MiB/10,000 rows, ≤2,000 DOM nodes, ≤2,000 ms post-final-response render, no task >250 ms, zero horizontal overflow.

## T-505 — complete gates and preview handoff

- Before execution, rediscover all `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` from actual roots. Run site package tests, app-root QC, app-root UAT, and controller harness sequentially from their real roots, with one worker/bounded timeouts/local interception/finally teardown.
- Inspect each suite for `UAT_EVIDENCE_DIR`, `SIMPLYVIBE_TEST_ARTIFACT_DIR`, and other artifact overrides; set supported overrides to a fresh current run or `/tmp` directory and pass Playwright `--output` to that same allowed area. Preserve historical evidence and never write repository-root `test-results` or another role home.
- Test-authoring owns QC/UAT changes in `tests/qc` and `tests/uat`; shared fixtures and the shared board remain read-only. Implementation must trace each completed task to source and later evidence, but this planning run claims no execution or fix.
- Preview review remains blocked until a new controller-supplied exact URL, candidate/head binding, runtime/asset stamp, capture timestamp, and task IDs are available. No production, tenant, release, or controller-completion claim is made.

## Baseline requirements carried forward

Existing prior findings are later implementation/test-authoring requirements, not completed fixes: stale native-permit assertions/fixture ownership, validated equipment-name assertions, real SDK bootstrap gap, fail-closed trust/generation gates, cycle-3 analytical response-body/zero-byte regressions, terminal observable revocation behavior, fresh-session re-entry, and exact-preview identity. Previously reported local passes are historical evidence only and are not rerun or re-claimed here.
# Implementation approach — event-436697-batch-1d21a45b1e9eda7bfb8c

1. Read the approved plan/tasks, frozen inputs, accepted role reports, and controller harness guidance; preserve controller and other role homes.
2. Audit the existing browser-only dashboard and tests for the current SDK/bootstrap, API contracts, native permit mapping, revocation generations, bounded rendering, accessibility, and release footer.
3. Implement only the approved corrections under `site/`, using the packaged SimplyVibeClient with exact `https://milgam.ylm.co.il`, early handlers, validated context, and no fake adapter/readiness.
4. Run static/site tests and the complete discovered QC/UAT/harness inventory with explicit isolated artifact directories, one worker, bounded timeouts, and guaranteed browser teardown.
5. Record exact commands, outputs, skips/failures, obsolete assertions, task-to-file/evidence mapping, frozen action acknowledgement, and deferred preview/production findings in the run report.
