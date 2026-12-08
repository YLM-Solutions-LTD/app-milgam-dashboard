# Implementation plan — event-436697-batch-5a6e325840280d32c0d0, cycle 3

Planning only. Frozen actions, in order: `583618`, `584366`, `584470`, `584539`, `584565`. Event-only `584566` is excluded. Plan revision: `10`. No source, test, shared-board, deployment, merge, lifecycle/provider, or release state is changed by this run.

## T-501 — recovery candidate and contract boundary

- Preserve the controller-published candidate boundary; do not use historical PR #11 identity. Keep `site/constants.js:5-25` authoritative for allowed host/API origins, `https://milgam.ylm.co.il`, `#/Permits/Dashboard`, and `/api/EventStatistics/permitsDashboard`.
- Keep event/equipment current snapshot POST `{}` behavior at `site/constants.js:27-45` and the client boundary at `site/api-client.js:33-189`; native permit transport remains the GET path at `site/constants.js:15` and `site/api-client.js:167-189`.
- Verify the real SDK path in `site/index.html:70-73` and `site/host-bootstrap.js:18-153`; no injected `SimplyVibeHostAdapter`, fake readiness, or runtime origin substitution. Context validation remains `site/host-context.js:43-90` and its bound-generation/revocation logic.
- Record actual app-root inventory and exact command/cwd evidence. Do not invent `site/tests/qc` or `site/tests/uat`.

## T-502 — equipment semantics and graphs

- Reconcile equipment validation at `site/current-snapshot.js:89-110` and naming/grouping at `site/equipment-breakdowns.js:20-55`. Use validated `EquipmentTypeName` or the localized unknown label; never render `EquipmentTypeId`.
- Preserve fail-closed population/duplicate/conflict/date/null/activity handling and atomic chart/table/text output in the render path at `site/app.js:366-384`. Add visible and accessible metric meaning, grain, activity, date, and timezone context.
- Preserve hidden-panel isolation, generation guards, bounded rendering, RTL/LTR, focus, zoom/wrapping, and no-overflow requirements; register numeric performance maxima before later pass/fail classification.

## T-503 — native permit reconstruction

- Keep the strict parser in `site/current-snapshot.js:48-87`: require `EvaluationDate`, `Totals.Required`, one keyed `Requirements` series in each chart, and the required coverage/issues keys. Omitted `Value` is valid only for structurally valid keyed zero entries.
- Reconcile `InEffect` (including approaching), `Expired + VeryLate` as overdue, and separate `Missing` against `Required`; missing/malformed/duplicate/non-reconciling data is unavailable/recoverable error, never fabricated zero or partial output.
- Preserve exact navigation in `site/app.js:396-421`; one authorized activation only, with zero effects after revocation or stale generation.
- Role-owned UAT replacement scope is exactly `tests/uat/current-snapshot.uat.test.mjs:86-137`, `tests/uat/range-footer.uat.test.mjs:59-71`, and `tests/uat/verified-host-bridge.uat.test.mjs:173-238`; shared `tests/permit-fixture.mjs` is read-only.

## T-504 — lifecycle, analytical fixtures, and footer

- Preserve lifecycle/state boundaries in `site/host-bootstrap.js:43-153`, `site/dashboard-machine.js:16-234`, and `site/app.js:133-177,236-384`. Cover waiting, unavailable, loading, ready, empty, stale, recoverable error, and revoked states independently; hidden panels stay inert.
- For both POST routes at `site/constants.js:37-45`, with parsing at `site/api-client.js:59-134,192-234`, provide deterministic non-empty `application/json` `Items` envelopes with integer `TotalCount` consistent with Items. Assert method/path/body/status/content-type/non-zero bytes/JSON shape before ready rendering.
- Add separate synthetic empty-body, malformed-JSON, schema-invalid, HTTP-error, and aborted fixtures for each route. They must produce invalid-response/http/aborted recoverable states, never ready, and never log response bodies or secrets.
- Preserve exactly one footer in `site/index.html:62-68`, packaged renderer/style at `site/assets/release-footer.js:1-41` and `site/assets/release-footer.css:1-21`, and module load at `site/index.html:10,70-73`. It remains visible in every state, RTL/LTR, responsive, accessible, and network/auth/command independent.

## T-505 — inventory-aware gates and handoff

- Rediscover every `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` from the app root immediately before execution. Run site npm tests from `site`; QC/UAT globs from the app root; route `UAT_EVIDENCE_DIR`, `SIMPLYVIBE_TEST_ARTIFACT_DIR`, and Playwright `--output` to a fresh current-run directory only.
- Use installed global Playwright, one worker, bounded timeouts, real packaged SDK/GuestBridge, locally intercepted `https://milgam.ylm.co.il/controller-host-fixture/**`, synthetic APIs only, and guaranteed teardown. The exact cycle-3 matrix is 18 cells: ready/recoverable-error/no-context × RTL/LTR × `320×844`, `390×844`, `1440×900`.
- Per cell capture accessibility, screenshots/visual invariants, console, network/disclosure, route/method/body/status/content-type/body-byte/JSON shape, request/bytes/concurrency/render/DOM/long-task/lifecycle/footer metrics, and teardown. Ready cells have zero invalid-response/console/aborted/empty-body/false-error signals; no-context has zero API requests.
- Do not claim performance pass without approved numeric maxima or preview/release without exact URL, candidate/head, binding, runtime/asset stamp, and capture timestamp.

Implementation remains browser-only HTML/CSS/JS under `site/`; QC writes only `tests/qc`, UAT only `tests/uat`, and neither edits shared `tests/permit-fixture.mjs`. Controller-owned preview/deployment/tenant/release/action state is outside this plan.
