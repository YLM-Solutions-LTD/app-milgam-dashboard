# Implementation-planning approach

Batch: `event-436697-batch-1d21a45b1e9eda7bfb8c`  
App: `milgam-dashboard`  
Role: `implementer`  
Stage: `implementation-planning`  
Cycle/attempt: `2/1`

## Scope and precedence

This is a plan-only handoff. The frozen handled action IDs are acknowledged exactly in order:

`[583618, 584366, 584470, 584539, 584565, 584658, 584665]`

The only shared task IDs are `T-501`, `T-502`, `T-503`, `T-504`, and `T-505`. No task is assigned to another role. PR #11 and all prior preview heads are historical; no new preview identity is available in this planning stage. Workbook-dependent SLA, treatment classifications, and additional coverage metrics remain deferred.

## Task-by-task future implementation plan

### T-501 — trusted candidate, bootstrap, and observable authorization boundary

- Keep the exact static trusted origin `https://milgam.ylm.co.il`, instantiate the packaged real `SimplyVibeClient`/GuestBridge, register `SimplyVibe.AuthorizationRevoked` before `ready()`, and validate context/API address/token before requests. Preserve the existing native routes: event/equipment POST Search with body `{}` and permit GET `/api/EventStatistics/permitsDashboard`.
- In `site/current-snapshot.js:113-148`, make the invalidation transition idempotent for the current generation: abort pending reads, advance/taint the generation, clear sensitive snapshot/equipment/permit data, emit `status: "revoked"` (or an equivalent terminal state) with `terminalAuthorization: true`, and ignore late responses. Route current-generation 401 and 403 through the same transition. Do not infer revocation from silent GuestBridge detach.
- In `site/app.js:105-149,183-190`, bind the real event and lifecycle disposal/re-entry to the same generation; on true re-entry dispose the old session, rotate generation, render loading only after trusted context, and fetch fresh data. Do not log tokens, API addresses, response bodies, or signed URLs.

### T-502 — preserve validated equipment facts and bounded views

- Preserve `site/current-snapshot.js:89-110` strict envelope/deduplication/name validation and `site/equipment-breakdowns.js` validated-name/unknown-label behavior. Keep high-volume rendering paged and bounded; reject >10,000 rows or malformed totals explicitly instead of truncating or fabricating classifications.
- Later browser coverage must measure request concurrency/bytes, 10,000-row synthetic fixtures, live DOM count, render time, long tasks, chart/table/text equivalence, hostile labels, null/zero/unavailable/incomplete states, RTL/LTR, keyboard/focus, and zero horizontal overflow at 320x844, 390x844, and 1440x900.

### T-503 — preserve native permit reconstruction and navigation

- Preserve strict `mapCurrentPermits` validation and the native GET response mapping: `InEffect` includes approaching, overdue is `Expired + VeryLate`, and Missing remains separate. Omitted `Value` is a structural zero only when the keyed series is otherwise valid; missing/malformed/contradictory series must be unavailable/error.
- Keep `site/app.js:409-433` authorization guard and exactly one `Navigate` command with `{ Url: "#/Permits/Dashboard" }`. Later harness checks must prove no held command effect after silent detach and one fresh-generation navigation after re-entry.

### T-504 — distinct terminal UI, retry geometry, accessibility, and footer

- At `site/app.js:275-281`, render a non-connected authorization-revoked indicator instead of host-waiting/connecting copy whenever the snapshot or dashboard lifecycle is terminal. At `site/app.js:323-355,358-397`, clear sensitive rendered content, disable refresh/navigation/commands, omit retry before re-entry, and prevent stale data from being presented as connected.
- At `site/app.js:436-493`, add an explicit terminal authorization card/status with stable accessible heading/text and no retry button. Keep waiting, no-context, loading, empty, stale, recoverable-error, and revoked states isolated.
- At `site/app.css:208-256,281-297`, retain the visible retry styling but make the actionable button or labeled hit wrapper `min-inline-size: 44px; min-block-size: 44px`; keep focus/hover states on the actionable element and verify all six recoverable-error cells.
- Keep exactly one in-flow footer from `site/index.html:62-73` and packaged assets `site/assets/release-footer.js:6-40` / `site/assets/release-footer.css:1-21`. Every loading, error, no-context, and revoked snapshot must visibly contain Version, Last update, and Release date. Use only controller-stamped metadata; local/unavailable is `Unavailable`, preview is `Preview`/`Not released`, and no browser clock is allowed.

### T-505 — traceable local gates and exact-preview handoff

- Author only role-owned test changes in `tests/qc` and `tests/uat` during the later implementation stage; keep shared fixture files read-only. Add assertions for real in-flight 401 and 403 and explicit `SimplyVibe.AuthorizationRevoked`, visible terminal state before re-entry, no connected/loading text, cleared sensitive data, disabled controls, no old-generation effects, fresh re-entry, six retry bounding boxes >=44x44, footer fields in every state, accessibility, network/disclosure, and performance budgets.
- Keep silent detach coverage limited to denied held commands and re-entry. Bind future exact-preview evidence to URL, candidate/head, runtime/asset stamp, capture timestamp, and task IDs; absence of that identity is deferred to preview-review and does not excuse local state/geometry defects.

## Required future execution order

Rediscover before execution, from `/workspace`:

```bash
find /workspace/src/apps/milgam-dashboard -type f \( -name '*.test.js' -o -name '*.test.mjs' -o -name '*.test.cjs' -o -name '*.spec.js' -o -name '*.spec.mjs' -o -name '*.spec.cjs' \) -print | sort
```

Use a fresh current-run artifact area and explicit overrides; the discovered suites do not read the two generic variables, but they are set to prevent accidental default writes:

```bash
RUN_DIR=/workspace/src/apps/milgam-dashboard/.agents/implementer/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/implementation-planning-2
mkdir -p "$RUN_DIR/artifacts/site" "$RUN_DIR/artifacts/qc" "$RUN_DIR/artifacts/uat" "$RUN_DIR/artifacts/harness" "$RUN_DIR/artifacts/playwright"
export SIMPLYVIBE_TEST_ARTIFACT_DIR="$RUN_DIR/artifacts"
export UAT_EVIDENCE_DIR="$RUN_DIR/artifacts/uat"
export SIMPLYVIBE_QC_ARTIFACT_DIR="$RUN_DIR/artifacts/qc"
export UAT_RUN_DIR="$RUN_DIR/artifacts/uat"
export PLAYWRIGHT_OUTPUT_DIR="$RUN_DIR/artifacts/playwright"
```

Before browser suites, probe the installed runtime without writing to repository defaults:

```bash
command -v playwright
playwright --version
npm root -g
node -e "const { chromium } = require('/usr/local/lib/node_modules/@playwright/test/node_modules/playwright'); (async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']}); try { const p=await b.newPage(); await p.setContent('<title>probe</title>'); console.log(await p.title()); } finally { await b.close(); } })().catch(e=>{console.error(e); process.exitCode=1})"
```

Run exactly these bounded commands sequentially after implementation/test-authoring, with local interception only. Any Playwright CLI invocation must include `--output "$PLAYWRIGHT_OUTPUT_DIR"`; the inherited Node tests launch Playwright directly and use the explicit artifact overrides above.

```bash
(cd /workspace/src/apps/milgam-dashboard/site && npm test)
(cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs)
(cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs)
(cd /workspace && node --test .simplyvibe/input/controller-host-harness/host-fixture.test.mjs)
```

Record cwd, exact command, pass/fail/skip, artifact paths, and teardown errors. No skipped or failed result is a pass. Do not run these commands during this planning stage.
