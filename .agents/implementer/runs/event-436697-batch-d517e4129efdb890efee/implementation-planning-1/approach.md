# Implementer implementation-planning approach

Batch: `event-436697-batch-d517e4129efdb890efee`  
App: `milgam-dashboard`  
Stage: `implementation-planning`, cycle 1, process attempt 2  
Scope: plan only; no application source or shared/controller artifact edits.

## Inputs and boundaries

- Read the shared plan revision 2, all `T-501`–`T-505` task entries, frozen actions, event, accepted planner/UI-designer/implementer/QC reports, and the controller-host-harness README.
- Frozen action order is `[583618,584366,584470]`. `583618` remains exact-commit review-only; `584366` is a duplicate reference; `584470` is limited to the evidenced equipment naming/explanations/graphs and trustworthy approval missing/expired reconciliation.
- Workbook-dependent SLA, treatment classifications, and additional coverage metrics remain deferred.
- Existing defects and missing contracts are implementation requirements. This planning run does not claim any fix, preview, release, deployment, tenant permission, or suite result.

## Implementation sequence

1. Establish the trusted browser bootstrap and capability generation before any authenticated request or privileged command. Load the packaged `SimplyVibeClient`, construct it with the exact configured parent origin, register event handlers before `ready()`, validate `ApiAddress` and token shape, and dispose on `pagehide`. Keep legacy context compatibility only as data normalization, never as an independent authority.
2. Extend the state model so each dashboard independently exposes host-waiting, no-context/unavailable, loading, ready, empty, stale-with-last-good-data, recoverable error, and terminal authorization states. Gate hidden panels and all API work; abort or ignore superseded generations; keep old data only in explicit stale states.
3. Add strict equipment and approval adapters before rendering. Validate identities, names, scopes, dates, status precedence, duplicate handling, denominators, graph series, and reconciliations. Commit a complete view atomically; otherwise expose localized unavailable/data-contract recovery guidance.
4. Preserve the accepted management/permit behavior and exact `Navigate` command, adding only the verified SDK lifecycle and reconciliation needed by the new contracts.
5. Keep one semantic in-flow builder footer outside state-dependent panels. Render controller metadata only: preview uses `Preview`/`Not released`; missing or malformed metadata uses `Unavailable`; runtime/API/event/user dates never substitute.
6. Author deterministic tests for all five tasks, rediscover the complete test inventory immediately before execution, then run the four exact commands sequentially in the implementation/test-authoring stage. Planning does not run them.

## Deferred gates

The current accepted evidence records a reproducible complete-site failure because the declared/locked `xstate@4.38.3` module is absent from `site/node_modules`; implementation must restore the declared lockfile dependency or otherwise make the packaged tested dependency available, then rerun all exact commands. The controller harness also records a source gap where the runtime still defaults to a global adapter rather than a verified instantiated SDK; this is a release gate and must be closed only through the actual packaged SDK/GuestBridge fixture.
