# Evidence

## Frozen scope

- `/workspace/.simplyvibe/input/pending-actions.json` has ordered actions `[583618, 584366, 584470]` and `includeDescription=false`.
- `584366` is explicitly treated by the shared plan as a duplicate reference; no independent performance requirement was invented.
- `/workspace/src/apps/milgam-dashboard/.agents/shared/plan.md` revision 2 and `tasks.json` contain only `T-501`–`T-505` for this review.

## Qualitative controls present

- The shared plan requires host-waiting/no-context gating, hidden-panel request isolation, stale-generation suppression, bounded local paging, and no automatic inference when API contracts are missing.
- The harness README requires real packaged SDK/GuestBridge lifecycle and fully intercepted traffic; no tenant traffic or fake adapter is accepted.
- The footer contract requires exactly one in-flow `Version`, `Last update`, `Release date` footer in every state, `Preview`/`Not released` for previews, `Unavailable` for missing metadata, and no footer network/auth/command effects.

## Measurable gaps

- `T-501` requires recording runtime results but defines no pass/fail ceilings for requests, transferred/decoded bytes, peak concurrency, DOM descendants, render time, long tasks, responsive overflow, or activation bursts.
- `T-502` says to measure request count, concurrency, payload, DOM descendants, and long tasks “at the configured maxima,” but neither the task nor plan defines maxima for equipment rows, distinct types/months, graph series, pages, payload bytes, or rendered nodes.
- `T-503` defines cancellation/staleness and one-command-per-activation intent, but gives no numeric request/retry/abort budget for overlapping refresh, re-entry, 401/403, or repeated Navigate activation cases.
- `T-504` requires lifecycle and responsive preservation but has no hard burst, render, DOM, viewport-overflow, or footer-size budget.
- `T-505` requires performance-budget coverage and deterministic scenarios, but does not state the thresholds or exact accounting assertions that make a candidate pass/fail.

## Supporting source evidence

- `site/current-snapshot.js:9-15` co-issues three current requests with `Promise.all`; `:109-123` aborts the previous controller and suppresses late generations. These are good controls, but the plan gives no numeric burst or payload ceiling.
- `site/current-snapshot.js:81-95` retains the complete equipment population and derives `facts` from every item; `site/equipment-breakdowns.js:20-39` scans all facts once per four grouping dimensions and emits every distinct group. Without row/distinct-group/cardinality maxima, DOM and CPU cost are unbounded by the plan.
- `site/app.js:236-259`, `:340`, and `:380-383` rebuild large HTML strings/trees for ready snapshot/dashboard states; `:649-658` rerenders the whole dashboard on local page changes. No render-time, long-task, or descendant budget is specified.
- `site/app.js:207-223` and `:181-203` coalesce refresh authorization while pending, and `:396-418` guards Navigate with a single pending flag. The plan still needs explicit initiated/aborted/completed totals for rapid activation, error completion, and fresh re-entry.
- `site/index.html:62-68` contains one semantic footer; the plan specifies constant-size/state-independent behavior but no measurable node/height/overflow budget at the required viewports.

## Runtime evidence boundary

No exact preview URL, candidate digest, browser run, request trace, byte measurement, long-task trace, or suite execution was supplied for this batch. Historical reports were not represented as current runtime evidence.
