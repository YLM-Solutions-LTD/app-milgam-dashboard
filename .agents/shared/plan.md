# Milgam dashboard — event-436697-batch-1d21a45b1e9eda7bfb8c

## Planning decision

Plan-only structural specification, revision 11. Preserve the existing management, equipment, and permits dashboard while reconciling the native permit contract, real SDK lifecycle, equipment semantics, revocation behavior, footer, accessibility, browser matrix, and explicit performance budgets. No implementation, test execution, deployment, merge, provider/lifecycle call, release approval, or action completion is claimed.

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

## Performance and verification registers

Measure before judging: <=8 simultaneous API requests; zero calls before trusted Context or after revocation; endpoint single-flight; <=10 MiB and 10,000 rows per endpoint with explicit limit errors; synthetic 10,000 equipment and analytical rows; <=2,000 live DOM nodes; <=2,000 ms render after final response on documented Chromium; no task >250 ms; one footer and zero overflow in every required direction/viewport.

Before execution, rediscover all `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` files. Run site package, app-root QC, app-root UAT, and controller harness commands from actual roots, with installed Playwright discovery, one worker, bounded timeouts, local interception, and guaranteed teardown. Protocol-only or `setContent` smoke is insufficient; a bind failure must record its exact command/error and specific harness limitation.

No exact new preview identity is available now. Preview review requires the controller-supplied URL, candidate/head binding, asset/runtime stamp, capture timestamp, and task IDs; bind all evidence to that identity. Planning readiness is not production release authorization.
