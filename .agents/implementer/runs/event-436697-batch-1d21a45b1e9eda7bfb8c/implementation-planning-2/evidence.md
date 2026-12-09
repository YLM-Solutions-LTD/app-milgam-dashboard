# Planning evidence and open requirements

## Read-only inputs

- `/workspace/.simplyvibe/input/remediation-cycle-2.json`: four current open fingerprints, all mapped to T-501/T-502/T-503/T-504/T-505.
- `/workspace/.simplyvibe/input/pending-actions.json`: frozen action order `[583618,584366,584470,584539,584565,584658,584665]`.
- `/workspace/.simplyvibe/input/event.json`: event 436697 metadata and action history; description content excluded from scope.
- `/workspace/.simplyvibe/input/controller-host-harness/README.md`: real SDK/GuestBridge, exact origin, synthetic interception, silent-detach and re-entry constraints.
- `src/apps/milgam-dashboard/.agents/shared/plan.md` revision 12 and `tasks.json`: authoritative T-501–T-505 requirements, state contract, budgets, footer, and exact-preview handoff.
- Accepted role evidence: current-batch implementer `implementation-1/report.md`, QC `preview-review-1/attempt-2/report.md`, UAT `preview-review-1/report.md`, plus accepted prior QC/UI/security/performance reports under `.agents/*/report.md`. `/workspace/.simplyvibe/input/previous-review-results` is present and contains no files.
- Builder references read: `implementation-checklist.md`, `simplylog-mini-app-builder/SKILL.md`, `host-services.md`, `release-footer.md`, and `simplylog-api-client/SKILL.md`.

## Current fingerprints — provenance and required implementation evidence

| Fingerprint | Source/evidence | Required future proof | Status |
|---|---|---|---|
| `uat-preview-observable-revocation-leaves-connecting-state-event436697-cycle1-attempt2-v1` | `remediation-cycle-2.json`; shared `plan.md` cycle-2 register; UAT `.../preview-review-1/report.md` observation `UAT-PREVIEW-AUTH-INFLIGHT-403-01`; source boundaries `current-snapshot.js:143-148`, `app.js:272-277,433-450` | Delay authenticated request, fulfill real 403, assert terminal revoked before re-entry, no connecting/loading copy, cleared data, disabled actions, no late effects, fresh re-entry | Open requirement |
| `simplyvibe-preview-authorization-revocation-generic-waiting-state-v1` | `remediation-cycle-2.json`; security-reviewer evidence summarized in shared `plan.md`; same app reducer/render boundaries | Repeat with real 401 and explicit AuthorizationRevoked event; distinguish revoked from awaitingHost and record generation/late-callback behavior | Open requirement |
| `ui-preview-revocation-terminal-state-missing-v1` | `remediation-cycle-2.json`; UI role evidence and shared cycle-2 register; `app.js:323-355,436-493` | Render a distinct accessible authorization/revoked card synchronously, retain one truthful footer, disable controls, omit retry until re-entry | Open requirement |
| `qc-preview-error-retry-touch-target-60x21-v1` | `remediation-cycle-2.json`; QC `.../preview-review-1/attempt-2/report.md` and `exact-preview-matrix.json` reference; `app.css:208-256` and `app.js:480-493` | Measure retry bounding box in all six recoverable-error matrix cells; width and height each >=44 CSS px with visible focus and operable touch target | Open requirement |

## Source/evidence boundaries

- `site/current-snapshot.js:113-148` currently aborts and marks terminal authorization while retaining `lastGoodData`/stale or error state; future implementation must make the visible terminal state distinct and clear sensitive rendered values as required by the shared plan.
- `site/app.js:275-281` derives connection copy solely from `awaitingHost`; `site/app.js:436-467` currently renders awaiting/loading/error cards without a dedicated revoked branch. These are the primary UI remediation boundaries.
- `site/app.js:323-355` conditionally hides retry only in snapshot status text while `site/app.js:480-493` produces the generic retry button; `site/app.css:208` defines `.link-button` without the 44px hit-area minimum. These explain the rejected QC geometry and require concrete CSS/JS changes later.
- `site/index.html:62-73`, `site/assets/release-footer.js:6-40`, and `site/assets/release-footer.css:1-21` are the packaged footer contract. Do not replace or timestamp these assets; keep exactly one footer visible in all states.

## Inventory

- Site unit inventory: `site/tests/api-client.test.js`, `current-snapshot.test.js`, `dashboard-data.test.js`, `dashboard-machine.test.js`, `data-mappers.test.js`, `date-range.test.js`, `host-bootstrap.test.js`, `host-context.test.js`, `host-services.test.js`, `pagination.test.js`, `release-footer.test.js`, `three-dashboard-shell.test.js`, `ui-contract.test.js` (13).
- QC inventory: `tests/qc/app-page-analytics-negative.test.mjs`, `app-page-browser-matrix.test.mjs`, `app-page-revocation.test.mjs`, `current-batch-qc.test.mjs`, `operator-reentry-race.test.mjs`, `range-footer-qc.test.mjs`, `remediation-cycle-2.test.mjs`, `sdk-bridge-qc.test.mjs`, `snapshot-qc.test.js`, `three-dashboard-qc.test.mjs` (10).
- UAT inventory: `tests/uat/app-page-browser.uat.test.mjs`, `batch-traceability.uat.test.mjs`, `current-snapshot.uat.test.mjs`, `native-permits-workflows.test.mjs`, `range-footer.uat.test.mjs`, `remediation-cycle-2.uat.test.mjs`, `three-dashboard.uat.test.mjs`, `verified-host-bridge.uat.test.mjs`, and `three-dashboard.uat.test.mjs` is listed once in the filesystem inventory (8 files). The current tree also includes `tests/uat/three-dashboard.uat.test.mjs` only once; the command glob is authoritative.
- Controller harness inventory: `.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` (1). Total current app/harness files: 32.

No browser, Node, Playwright, harness, preview, deployment, provider, lifecycle, merge, or release command was executed in this planning pass.
