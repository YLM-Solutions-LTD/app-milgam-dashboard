# Implementer plan — implementation-planning cycle 2

Batch: `event-436697-batch-5a6e325840280d32c0d0`  
App: `milgam-dashboard`  
Plan revision: `9`  
Stage: `implementation-planning`, cycle `2`, attempt `1`  
Role: `implementer`

Frozen actions, preserved in exact order: `[583618, 584366, 584470, 584539, 584565]`. Action `584566` is event metadata only and is excluded. This is a plan-only handoff: no application or test source is changed and no test, preview, fix, release, deployment, lifecycle/provider call, or controller completion is claimed.

## Ordered implementation handoff

### T-501 — recovery candidate and contract boundary

Likely source modules: `site/constants.js`, `site/host-context.js`, `site/host-bootstrap.js`, `site/host-services.js`, `site/api-client.js`, `site/current-snapshot.js`, and `site/index.html`.

- Treat the new controller-published candidate as the only future review subject; PR #11 and its old commit are historical evidence, not an implementation identity.
- Keep `POST /api/Entity/MilgamDashboardCurrentEvents/Search` and `POST /api/Entity/MilgamDashboardCurrentEquipment/Search` with `{}`. Keep the native permit route statically bound to `GET /api/EventStatistics/permitsDashboard`; never reintroduce `MilgamDashboardCurrentPermits/Search`.
- Keep `https://milgam.ylm.co.il` and `#/Permits/Dashboard` immutable configuration. Validate parent source, exact origin, approved API origin, access token, and verified SDK instance before any authenticated call or command. Runtime messages must not replace those values.
- Preserve the real packaged `SimplyVibeClient` and GuestBridge load/ready path in `site/index.html` and `site/host-bootstrap.js`; register host event handlers before `ready()`, dispose on `pagehide`, and keep legacy parsing only as a validated compatibility path, never as independent authority.
- Keep `CURRENT_SNAPSHOT_LIVE_CALLS_ENABLED` at its authorized value from the candidate and gate all effects on a current verified context/generation. Do not treat synthetic fixtures or the documented native payload as deployed proof.

### T-502 — equipment names, explanations, and graphs

Likely source modules: `site/current-snapshot.js`, `site/equipment-breakdowns.js`, `site/app.js`, `site/app.css`, plus `site/index.html` only if semantic accessible containers need adjustment.

- Map user-facing type labels only from validated `EquipmentTypeName` or an approved dictionary. Missing/blank names render the localized unavailable label; `EquipmentTypeId` never becomes visible text, aria text, graph labels, or diagnostics.
- Validate population grain, duplicate/conflicting rows, active/inactive fields, nulls, dates, required fields, totals, and series ordering before producing a chart. A conflict, incomplete population, or mismatch must render an honest recoverable contract/unavailable state atomically, without partial chart data.
- Make every equipment graph/table/text equivalent explicit: title, units, population grain, activity scope, dates and timezone, stable ordering, and distinct zero/null/unavailable/incomplete states. Retain bounded/coalesced rendering, generation guards, inert hidden panels, keyboard focus, 44px targets, RTL/LTR mirroring, zoom/wrapping, and no page-level horizontal overflow.

### T-503 — native permit coverage

Likely source modules: `site/constants.js`, `site/api-client.js`, `site/current-snapshot.js`, `site/app.js`, `site/host-services.js`; obsolete fixture/assertion edits belong only to the UAT owner in the three named files.

- Require `EvaluationDate`, `Totals.Required`, coverage series `InEffect`/`Uncovered`, and issue series `ApproachingExpiration`/`Expired`/`VeryLate`/`Missing` under the documented native response envelope.
- Permit omitted `Value` only for a structurally valid keyed zero. Missing/malformed/duplicate series, denominator, date, or reconciliation must fail closed to unavailable/recoverable error; never fabricate zero.
- Apply `all-permits-v2-current-scope-reconstruction`: covered `InEffect` includes approaching, overdue is `Expired + VeryLate`, Missing remains separate, and all buckets reconcile to Required.
- Use synthetic permit counts for local checks only. On an authorized activation after SDK readiness, issue exactly `Navigate` with `{ Url: "#/Permits/Dashboard" }`, once per generation, and suppress it after revoke, stale generation, or failed authorization.
- Handoff the obsolete permit fixture migration to test-authoring: update only `tests/uat/current-snapshot.uat.test.mjs:86-137`, `tests/uat/range-footer.uat.test.mjs:59-71`, and `tests/uat/verified-host-bridge.uat.test.mjs:173-238`; leave shared `tests/permit-fixture.mjs` read-only.

### T-504 — lifecycle, state, accessibility, and footer

Likely source modules: `site/host-bootstrap.js`, `site/host-context.js`, `site/host-services.js`, `site/api-client.js`, `site/current-snapshot.js`, `site/dashboard-machine.js`, `site/app.js`, `site/index.html`, `site/app.css`, `site/assets/release-footer.js`, and `site/assets/release-footer.css`.

- Model independent waiting/no-context, unavailable, loading, ready, empty, stale-with-last-good-data, recoverable error, and revoked/terminal authorization states. Superseded responses and hidden-panel work must be inert; re-entry creates a fresh generation, and 401/403 must not continue old-generation effects.
- Exercise the actual packaged SDK/GuestBridge handshake, rotation, expiry, revocation, disposal, and command settlement. Do not inject a fake adapter, fake `ready()`, fake command executor, or real tenant traffic.
- Preserve bounded, body-free diagnostics and bidi-safe localized UI. Do not expose tokens, API addresses, response bodies, or exception details in DOM, console, or error state.
- Keep exactly one in-flow footer outside state-dependent content. It must use the packaged release-footer assets and show Version, Last update, and Release date in every state. Only stamped metadata may populate it: preview shows `Preview` / `Not released`; missing or invalid metadata shows `Unavailable`; no runtime clock, refresh date, or invented release date is allowed.
- Verify both directions and `320×844`, `390×844`, `1440×900`, with normal vertical flow, no horizontal page overflow, keyboard/focus behavior, accessible equivalents, CSP compliance, and footer visibility while loading, failing, or waiting for host.

### T-505 — inventory-aware test and preview handoff

Test-authoring must rediscover all `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` immediately before execution and reconcile actual roots. The exact later commands are:

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs
cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

The app root owns `tests/qc` and `tests/uat`; `site/tests/qc` and `site/tests/uat` are absent and must not be invented. Later browser execution must use installed global Playwright, one worker, bounded timeouts, `finally` teardown, the real packaged SDK/GuestBridge, trusted locally intercepted `https://milgam.ylm.co.il/controller-host-fixture/**` traffic, and synthetic event/equipment/native-permit responses only. It must capture accessibility, screenshots/invariants, console, network/disclosure, request/bytes/concurrency, render/DOM/long-task, lifecycle-burst, and footer-cost evidence for every state/direction/viewport. UAT edits only `tests/uat`, QC edits only `tests/qc`, and shared `tests/permit-fixture.mjs` remains read-only.

Before any future preview assertion, require the exact new controller-published URL/identity, candidate or PR head binding, asset/runtime stamp, capture timestamp, and task-ID-bound evidence. Missing identity remains `qc-preview-identity-unavailable-cycle2`; it is not replaced by PR #11 or synthetic fixture identity.

## File ownership and change boundary

Implementation changes, if authorized in the next stage, are limited to browser assets under `site/`. Test-authoring changes are role-owned under `tests/qc` or `tests/uat` as specified above. No backend API, database, server, provider credential, deployment workflow, controller input, shared plan/task board, other role home, Git metadata, or release state is part of this plan.
