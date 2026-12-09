# Milgam dashboard — event-436697-batch-1d21a45b1e9eda7bfb8c

## Planning decision

Plan-only structural specification, revision 13. Preserve the existing management, equipment, and permits dashboard while remediating the cycle-3 configured-site assertion finding and carrying forward the four cycle-2 preview fingerprints: observable revocation must leave connecting/loading and enter a distinct terminal authorization state, recoverable retry controls must retain a visual design while exposing a hit area of at least 44×44 CSS px, and all states must retain the truthful footer. The implementation-owned obsolete assertion at `site/tests/current-snapshot.test.js:112-126` must be updated to expect terminal `revoked` with the approved data/`lastGoodData`-cleared behavior; retry-blocking and recoverable-500 retention checks must remain. No implementation, test execution, deployment, merge, provider/lifecycle call, release approval, or action completion is claimed.

## Frozen action order and precedence

Handled exactly in order: `583618`, `584366`, `584470`, `584539`, `584565`, `584658`, `584665`.

- `583618` is historical scope only; PR #11/old commit identity is superseded by `584539`.
- `584366` is duplicate context; `584470` requests the comment-driven fixes.
- `584539` requires a new candidate and independent gates; workbook-dependent SLA, treatment classifications, and extra coverage metrics remain deferred.
- `584565` supersedes the stale `MilgamDashboardCurrentPermits/Search` requirement with the documented native permit GET contract and preserves event/equipment POST `{}` contracts.
- `584658` adds terminal in-flight revocation behavior and numeric budgets.
- `584665` qualifies revocation evidence: silent detach alone has no guest-observable signal. Test denied held commands and re-entry for silent detach; assert terminal revoked UI only after a real `SimplyVibe.AuthorizationRevoked` event or actual in-flight 401/403.

## Product/configuration boundary

Browser-only HTML/CSS/JS under `site/`; no backend, database, SQL, new endpoint, or stored state. Validated static configuration, separate from untrusted runtime messages:

- trusted origin: `https://milgam.ylm.co.il`;
- native navigation: `#/Permits/Dashboard`;
- events/equipment: `POST /api/Entity/MilgamDashboardCurrentEvents/Search` and `POST /api/Entity/MilgamDashboardCurrentEquipment/Search`, body exactly `{}`;
- permits: `GET /api/EventStatistics/permitsDashboard`, with `EvaluationDate`, `Totals.Required`, coverage `InEffect`/`Uncovered`, and issues `ApproachingExpiration`/`Expired`/`VeryLate`/`Missing`.

Documentation is not deployed-behavior proof. Tests use synthetic local fixtures; exact-candidate preview evidence is separate. Never use real tenant traffic or expose tokens, bodies, API addresses, or signed URLs.

## State, UI, and footer contract

Model host-waiting, no-context/unavailable, loading, ready, empty, stale-with-last-good-data, recoverable error, and terminal authorization/revoked states. Hidden panels are inert; refresh/re-entry increments a generation and late work is ignored. A terminal revoked state requires the observable signal described above, clears sensitive stale data, disables commands, cancels/ignores pending work, and re-entry creates a fresh generation.

Every state has exactly one semantic in-flow footer containing visible `Version`, `Last update`, and `Release date`. Preview values are truthful (`Preview`, `Not released`); malformed metadata is `Unavailable`. Runtime clocks, API dates, refresh times, or user data cannot populate release metadata. Footer is bidi-isolated and has no network, auth, or host-command effects.

## Cycle-2 remediation register

The following fingerprints remain implementation and exact-preview obligations, not closed findings:

- `uat-preview-observable-revocation-leaves-connecting-state-event436697-cycle1-attempt2-v1` (uat-tester, high/high): evidence is the supplied 23/23 exact-preview run; delayed authenticated request fulfilled with 403 left the visible connecting/loading state. Implement against `site/current-snapshot.js:143-148` and `site/app.js:272-277,433-450`; revalidate in the real SDK browser harness before re-entry.
- `simplyvibe-preview-authorization-revocation-generic-waiting-state-v1` (security-reviewer, high/high): delayed authenticated 401 displayed expiry copy while the main dashboard stayed generic host-waiting/loading. The same state reducer/render boundary must distinguish authorization revocation from `awaitingHost`.
- `ui-preview-revocation-terminal-state-missing-v1` (ui-designer, high/high): observable 403 cleared data and disabled controls but had no distinct terminal revoked state. Preserve the existing visual hierarchy and footer while adding an explicit terminal card/status and non-connected header state.
- `qc-preview-error-retry-touch-target-60x21-v1` (qc-tester, medium/high): exact-preview measurement was 60.45×21 CSS px in all six recoverable-error cells. Keep the visible button styling, but give the button or its labeled hit wrapper `min-width:44px; min-height:44px`, with focus/hover styling still attached to the actionable target; verify computed geometry in all six cells.

### Observable revocation transition (required pseudocode)

```text
state = hostWaiting | loading | ready | empty | stale | recoverableError | revoked
on SimplyVibe.AuthorizationRevoked(reason) when sessionGeneration == current:
  abort/ignore all current reads
  sessionGeneration = invalidated
  clear sensitive snapshot/equipment/permit data
  state = revoked
  header = authorization revoked (never connected or host-waiting)
  controls = disabled; retry = absent/disabled until host re-entry
  render terminal revoked card + release footer synchronously
on authenticated request response status 401 or 403 for current generation:
  perform the same transition(reason = authorization-expired)
on late response/event from invalidated generation: ignore with zero render/API/command effects
on trusted host re-entry:
  dispose old session; create fresh generation; render loading only after trusted context
  fetch fresh data; restore ready/error states only from fresh generation
```

The silent GuestBridge detach described by action `584665` is not itself a terminal-state trigger: it remains covered by denied held-command and fresh re-entry checks. Terminal UI is asserted only for the real `SimplyVibe.AuthorizationRevoked` event or an actual in-flight authenticated 401/403. Documentation and synthetic fixture permission decisions are not deployed-behavior proof.

### Source/evidence and acceptance traceability

Implementation must cite the source boundaries above plus the packaged footer reference/assets at `site/index.html:62-73`, `site/assets/release-footer.js:6-40`, and `site/assets/release-footer.css:1-21`. The terminal, loading, no-context, error, and revoked render snapshots must each visibly include `Version`, `Last update`, and `Release date`; preview metadata must remain `Preview`/`Not released` or `Unavailable`, never an invented timestamp. Local evidence is synthetic/intercepted; exact-preview evidence must additionally bind URL, candidate/head, runtime/asset stamp, capture timestamp, and task IDs. Deferred exact-preview checks do not excuse a locally reproducible state or geometry defect.

Charts require equivalent tables/text, title, units, population/date/timezone explanation, and honest zero/null/unavailable/incomplete states. Support Hebrew RTL and LTR, keyboard/focus order, headings/labels, 44px targets, zoom/wrapping, CSP, and zero page-level overflow at `320×844`, `390×844`, and `1440×900`.

## Pseudocode/sketch

```text
bootstrap = real SimplyVibeClient(allowedOrigin, allowedNativeRoute)
await bootstrap.ready(); context = validateTrustedContext(source, origin, session)
if absent: render(noContext); return
generation = nextGeneration(); fetch visible endpoints once per generation
accept response only when generation == current and schemaValid
on AuthorizationRevoked or inFlight401/403: cancel; clear sensitive data; render(revoked); disable commands
on reentry: dispose old session; rotate generation; ready; fetch fresh data
renderFooter(staticMetadata, truthfulPreviewValues)
```

## Cycle-3 remediation finding and ownership boundary

Current fingerprint `qc-configured-terminal-revocation-expectations-stale-event436697-cycle2-v1` (QC tester, high/high) is evidenced by `/workspace/.simplyvibe/input/remediation-cycle-3.json`: `site/tests/current-snapshot.test.js:112-126` expects `stale` after synthetic HTTP 401/403 while the approved contract is terminal `revoked`; the site suite was 73 passed/1 failed. The focused UAT assertion at `tests/uat/current-snapshot.uat.test.mjs:246-249` is current and passes. Reproduction: `cd /workspace/src/apps/milgam-dashboard/site && npm test`.

This is a site-owned implementation/test assertion correction. T-504/T-505 require changing only the obsolete terminal assertion to `revoked`, asserting data and `lastGoodData` are cleared as approved, and preserving retry-blocking and recoverable-500 retention checks. Do not assign or hand this site-owned failure to QC/UAT; their independent browser checks still prove actual revocation and fresh re-entry. Planning does not close the finding or claim implementation or preview verification.

## Performance and verification registers

Measure before judging: <=8 simultaneous API requests; zero calls before trusted Context or after revocation; endpoint single-flight; <=10 MiB and 10,000 rows per endpoint with explicit limit errors; synthetic 10,000 equipment and analytical rows; <=2,000 live DOM nodes; <=2,000 ms render after final response on documented Chromium; no task >250 ms; one footer and zero overflow in every required direction/viewport.

Before execution, rediscover all `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` files. Run site package, app-root QC, app-root UAT, and controller harness commands from actual roots, with installed Playwright discovery, one worker, bounded timeouts, local interception, and guaranteed teardown. Protocol-only or `setContent` smoke is insufficient; a bind failure must record its exact command/error and specific harness limitation.

No exact new preview identity is available now. Preview review requires the controller-supplied URL, candidate/head binding, asset/runtime stamp, capture timestamp, and task IDs; bind all evidence to that identity. Planning readiness is not production release authorization.
