# QC implementation-planning approach

Batch `event-436697-batch-1d21a45b1e9eda7bfb8c`, app `milgam-dashboard`, cycle 2, attempt 1, stage `implementation-planning`, role `qc-tester`.

## Scope and frozen inputs

This plan is scoped only to controller-supplied tasks `T-501` through `T-505`. The frozen handled action IDs are, in exact order: `583618`, `584366`, `584470`, `584539`, `584565`, `584658`, `584665`. The cycle-2 remediation manifest is authoritative and contains four open implementation/test requirements:

- `uat-preview-observable-revocation-leaves-connecting-state-event436697-cycle1-attempt2-v1` — high/high, UAT provenance, T-501–T-505.
- `simplyvibe-preview-authorization-revocation-generic-waiting-state-v1` — high/high, security provenance, T-501/T-504/T-505.
- `ui-preview-revocation-terminal-state-missing-v1` — high/high, UI provenance, T-501/T-504/T-505.
- `qc-preview-error-retry-touch-target-60x21-v1` — medium/high, QC provenance, T-504/T-505.

Earlier fixes and preview evidence are historical only. None of these four fingerprints is closed by this planning pass. The old PR #11/commit identity is superseded; no future preview URL, SHA, candidate, or runtime stamp is invented. Exact preview identity is deferred to `preview-review`.

## Required later checks

During `test-authoring`, use the packaged `SimplyVibeClient`/GuestBridge through the supplied controller host fixture, locally intercepted synthetic API responses, one Chromium worker at a time, bounded timeouts, and guaranteed teardown. Do not use a fake ready path, adapter, command executor, real tenant token, or real tenant traffic.

1. **T-501 — trusted boundary and observable revocation:** verify handshake/readiness/rotation/disposal, trusted origin/source/context/session validation, no calls before trusted context or after revocation, exact POST `{}` event/equipment bodies, native permits GET contract, stale generation suppression, and no disclosure. Drive each real observable trigger separately: `SimplyVibe.AuthorizationRevoked`, in-flight 401, and in-flight 403. A silent GuestBridge detach is only a denied-held-command and re-entry case. Record generation, pre/post state, visible terminal state before re-entry, zero late effects, and fresh-generation recovery.
2. **T-502 — equipment and bounded analytical UI:** use named, unnamed, duplicate/conflict, invalid/incomplete, active/inactive, null/date, hostile-label, zero, and 10,000-row fixtures. Assert validated names or localized unknown labels, no raw IDs/classification invention, accessible chart equivalents, bounded DOM, render and long-task budgets, keyboard/focus, zoom/wrapping, RTL/LTR, and zero overflow.
3. **T-503 — native permit reconstruction:** use valid, zero-key, missing, malformed, duplicate, contradictory, 401/403, stale, revoked, and re-entry fixtures. Assert `permitsDashboard` field validation, required/covered/uncovered/approaching/expired/very-late/missing reconciliation, no fabricated zeros, one authorized `Navigate { Url: "#/Permits/Dashboard" }`, and zero old-generation navigation.
4. **T-504 — lifecycle, accessibility, responsive states, footer:** traverse waiting, no-context, loading, ready, empty, stale, recoverable error, and distinct terminal revoked states. The revoked UI must be synchronously visible after an explicit event or in-flight 401/403, must remove connected/loading copy, clear sensitive data, disable commands, offer no retry until re-entry, and preserve one truthful footer. Measure every recoverable-error retry in all six cells at least `44×44` CSS px; verify accessible names/focus and recognizable visual hierarchy.
5. **T-505 — complete gate and handoff:** rediscover all supported test/spec extensions; run the four serial commands below after implementation; run the full 18-cell matrix (`ready|recoverable-error|no-context × RTL|LTR × 320×844|390×844|1440×900`) plus the revocation, silent-detach, permit, negative-response, high-volume, footer, accessibility, disclosure, and performance cases. Record every result, skip, failure, cwd, artifact path, and ownership. Exact preview binding remains a later gate requiring URL, candidate/head, runtime/asset stamp, capture timestamp, and task IDs.

## Source/evidence anchors

- Shared acceptance trace: `/workspace/src/apps/milgam-dashboard/.agents/shared/plan.md` and `tasks.json`, revision 12.
- Observable revocation plan anchors: `site/current-snapshot.js:125-148`, `site/app.js:249-281,436-467`, and `site/dashboard-machine.js:150-159`.
- Current source evidence requiring remediation: `dashboard-machine.js:156-159` sends `HOST_CONTEXT_REVOKED` to `awaitingHost`; `app.js:275-280` labels every non-awaiting state connected; `app.js:436-467` has no distinct revoked branch; `current-snapshot.js:143-147` marks terminal authorization but retains `lastGoodData` and uses stale/error status. These are read-only observations, not a source verdict or fix.
- Footer contract/reference: `site/index.html:62-73`, `site/assets/release-footer.js:6-40`, `site/assets/release-footer.css:1-21`. Every loading, no-context, error, revoked, and ready state must retain one semantic in-flow footer with Version, Last update, and Release date; preview values are `Preview`/`Not released` or `Unavailable`.
- Harness contract: `/workspace/.simplyvibe/input/controller-host-harness/README.md`; it explicitly requires real SDK/GuestBridge use and locally intercepted traffic.

## Exact bounded future commands

Run from the stated absolute roots, serially, after implementation only:

```text
find /workspace/src/apps/milgam-dashboard/site /workspace/src/apps/milgam-dashboard/tests/qc /workspace/src/apps/milgam-dashboard/tests/uat /workspace/.simplyvibe/input/controller-host-harness -type f \( -name '*.test.js' -o -name '*.test.mjs' -o -name '*.test.cjs' -o -name '*.spec.js' -o -name '*.spec.mjs' -o -name '*.spec.cjs' \) -print | sort
(cd /workspace/src/apps/milgam-dashboard/site && npm test)
(cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs)
(cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs)
(cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs)
(cd /workspace/src/apps/milgam-dashboard && SIMPLYVIBE_QC_ARTIFACT_DIR=/workspace/src/apps/milgam-dashboard/.agents/qc-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/test-authoring-2/browser-artifacts node --test tests/qc/app-page-browser-matrix.test.mjs tests/qc/app-page-revocation.test.mjs)
command -v playwright && playwright --version && npm root -g
```

The final browser command is the app-page harness path; it must be implemented or updated only during the authorized `test-authoring` stage under `/workspace/src/apps/milgam-dashboard/tests/qc` or the current QC run folder. Its artifact directory must be fresh/current-run-owned and never historical. If a historical command assumes `site/tests`, resolve it to the actual app-root `tests/qc` or `tests/uat` folders above; do not create forbidden `site/tests` additions for tester work.
