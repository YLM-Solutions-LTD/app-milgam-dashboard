# QC implementation-planning approach — cycle 3

Batch `event-436697-batch-1d21a45b1e9eda7bfb8c`, app `milgam-dashboard`, stage `implementation-planning`, cycle 3, role `qc-tester`. This is a plan only: no application source, tests, shared board, preview, provider, lifecycle state, or Git state was changed and no suite was executed.

## Frozen scope and ownership

Handled action IDs, in exact frozen order: `[583618,584366,584470,584539,584565,584658,584665]`. Description content is excluded. Historical PR #11/old preview context is superseded by the new-candidate requirement in 584539; workbook-dependent SLA, treatment classifications, and extra coverage metrics remain deferred. Synthetic fixtures prove local behavior only, not tenant permissions or production behavior.

The cycle-3 finding is implementation-owned and remains open:

- `qc-configured-terminal-revocation-expectations-stale-event436697-cycle2-v1` — high/high, T-504/T-505. `site/tests/current-snapshot.test.js:112-126` still expects stale state after synthetic 401/403, contrary to the approved terminal `revoked` contract. The implementer must update that site-owned assertion to verify `revoked`, cleared `data` and `lastGoodData`, while retaining retry blocking and recoverable-500 retention. QC must not edit or adopt this site test failure.

Inherited cycle-2 findings remain execution obligations rather than completed fixes until fresh gates run: `uat-preview-observable-revocation-leaves-connecting-state-event436697-cycle1-attempt2-v1` (high), `simplyvibe-preview-authorization-revocation-generic-waiting-state-v1` (high), `ui-preview-revocation-terminal-state-missing-v1` (high), and `qc-preview-error-retry-touch-target-60x21-v1` (medium). They are locally addressed in prior implementer evidence, but exact preview review remains outstanding. Prior role-generated baseline requirements also remain measurable gates: `qc-baseline-category-closure-empty-response-v1` and `qc-baseline-performance-budgets-unmeasured-v1`. No finding is closed by this planning pass.

## Source traceability

Read-only anchors for later checks:

- T-501 lifecycle/snapshot boundary: `site/current-snapshot.js:113-166`, `site/dashboard-machine.js:151-164`, `site/app.js:241-249`.
- T-502 validated equipment and analytical render: `site/current-snapshot.js:89-110`, `site/app.js:388-415`, plus chart/table render helpers and `site/app.css`.
- T-503 native permits mapping/navigation: `site/current-snapshot.js:48-87`, `site/app.js:367-386,418-442`, and `site/api-client.js`.
- T-504 terminal state, controls, and footer: `site/dashboard-machine.js:149-164`, `site/app.js:277-365,445-500`, `site/index.html:62-73`, `site/assets/release-footer.js:6-40`, `site/assets/release-footer.css:1-21`.
- T-505 configured ownership and handoff: shared `plan.md`/`tasks.json`, controller harness README, and the complete inventory recorded in `evidence.md`.

The silent GuestBridge detach in action 584665 is not a guest-observable terminal signal. Test it only as denied held-command plus re-entry. Assert terminal revoked UI only for a real `SimplyVibe.AuthorizationRevoked` event or an actual current-generation in-flight 401/403.

## Test-authoring design

During the authorized test-authoring stage, implement or update a reusable app-page browser harness only under `/workspace/src/apps/milgam-dashboard/tests/qc` (or the current QC run folder), using the packaged real SDK/GuestBridge and Playwright from `/usr/local/lib/node_modules/@playwright/test/node_modules/playwright`. Serve/intercept the app under trusted `https://milgam.ylm.co.il/controller-host-fixture/`; route all API traffic to synthetic fixtures and abort unexpected traffic. Do not fake readiness, host adapters, command executors, or use real tenant traffic. Use one Chromium worker, bounded timeouts, guaranteed teardown, and `SIMPLYVIBE_QC_ARTIFACT_DIR` pointing at the current run only.

The 18-cell matrix is `ready | recoverable-error | no-context` × `RTL | LTR` × `320×844 | 390×844 | 1440×900`. Every cell records fixture, browser, viewport, direction, source identity, steps, expected/actual state, console/network, accessibility, visual geometry, footer, and performance evidence. Ready cells must be clean; expected exact 400/401/403/500 failed-resource messages and exact in-flight cancellation are classified by endpoint/status and are not defects. Unexpected console errors, uncaught exceptions, secret leakage, broken assets, unexpected requests, or unrelated aborts fail the case.

Functional cases cover trusted handshake/readiness/rotation/disposal; no pre-context and no post-revocation calls; exact `{}` event/equipment POST bodies; native permits GET; malformed/wrong-origin/source/context/session fail-closed; validated named/unknown/conflicting equipment; chart text/table equivalents; permit reconciliation and honest missing/zero/error states; keyboard controls, links, retry, duplicate activation, rapid selection, slow/out-of-order responses, and stale-generation suppression.

Revocation cases separately record trigger, endpoint/status, generation, pre/post state, visible terminal text, cleared sensitive data, disabled commands, absent retry, footer, late callback effects, and fresh re-entry. Exercise explicit `SimplyVibe.AuthorizationRevoked`, delayed 401, and delayed 403. For silent detach, hold `Navigate`, revoke/detach, release, assert zero navigation/hash change, then re-enter and assert a fresh generation and fresh API reads.

Responsive/accessibility/visual checks measure no horizontal overflow, normal vertical flow, RTL/LTR order and bidi isolation, headings/labels, focus visibility/order, error association, keyboard operation, contrast, zoom/wrapping, and touch targets. Measure every six recoverable-error cells: retry computed width and height must each be at least 44 CSS px. Verify exactly one in-flow truthful footer in waiting, no-context, loading, ready, empty, stale, error, and revoked states with Version, Last update, Release date and `Preview`/`Not released` or explicit `Unavailable`.

Performance checks measure <=8 simultaneous API requests, per-endpoint single-flight, zero calls before trusted Context or after revocation, <=10 MiB and <=10,000 rows per endpoint with explicit limit errors, synthetic 10,000 equipment and analytical rows, <=2,000 live DOM nodes, <=2,000ms after the final response, and no main-thread task >250ms. Category/closure empty body, malformed JSON, schema-invalid, 400/401/403/500, timeout, offline, and abort fixtures must remain honest recoverable/error states without secrets or false ready data.

## Exact later command inventory

Resolve all paths from `/workspace/src/apps/milgam-dashboard`, not the shell cwd. The corrected commands are:

```text
find /workspace/src/apps/milgam-dashboard/site /workspace/src/apps/milgam-dashboard/tests/qc /workspace/src/apps/milgam-dashboard/tests/uat /workspace/.simplyvibe/input/controller-host-harness -type f \( -name '*.test.js' -o -name '*.test.mjs' -o -name '*.test.cjs' -o -name '*.spec.js' -o -name '*.spec.mjs' -o -name '*.spec.cjs' \) -print | sort
(cd /workspace/src/apps/milgam-dashboard/site && npm test)
(cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs)
(cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs)
(cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs)
(cd /workspace/src/apps/milgam-dashboard && SIMPLYVIBE_QC_ARTIFACT_DIR=/workspace/src/apps/milgam-dashboard/.agents/qc-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/test-authoring-3/browser-artifacts node --test tests/qc/app-page-browser-matrix.test.mjs tests/qc/app-page-revocation.test.mjs)
command -v playwright && playwright --version && npm root -g
```

The site suite’s stale assertion is recorded as implementation-owned; do not create or move `site/tests`. Exact future preview URL/SHA/head/runtime identity is unavailable and deferred to preview-review, not a local planning blocker. Release remains controller-owned.
