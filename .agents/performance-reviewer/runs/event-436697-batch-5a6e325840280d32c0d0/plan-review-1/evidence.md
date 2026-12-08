# Evidence

## Scope and provenance

- `/workspace/.simplyvibe/input/pending-actions.json` freezes actions `[583618, 584366, 584470, 584539, 584565]` in that exact order. `584566` appears only in `event.json` and is correctly excluded from handled product actions.
- `/workspace/src/apps/milgam-dashboard/.agents/shared/plan.md` and `tasks.json` identify plan revision `8`, tasks `T-501` through `T-505`, and a plan-only stage with no implementation, deployment, merge, lifecycle/provider call, release approval, or action completion.
- `/workspace/.simplyvibe/input/controller-host-harness/README.md` requires the real SDK/GuestBridge, intercepted synthetic traffic, bounded browser execution, and no real tenant token. No preview identity or runtime measurement was supplied for this review.
- Accepted prior reports carry the same performance-budget gap as `perf:plan:equipment-approval-performance-budgets-undefined:v1`; the current plan still requires numeric registration before judging performance but does not register numeric maxima.

## Task coverage

| Task | Performance/API review | Finding status |
|---|---|---|
| `T-501` | Contracts and context boundary are explicit; valid host context and exact static origin/route are required. Request totals, concurrency, bytes, retry, and lifecycle-burst ceilings are absent. | Affected by finding |
| `T-502` | Equipment mapping, hidden-panel isolation, coalescing/generation intent, bounded rendering intent, and zero/one/high-volume measurement requirement are present. Row/type/graph cardinality, bytes, mapping/render, DOM, and long-task maxima are absent. | Affected by finding |
| `T-503` | Native permit GET contract, synthetic-only fixtures, one navigation per authorized activation, revoke/stale guards, and no fabricated zero are explicit. Permit cardinality, bytes, request/concurrency/retry, and activation-burst maxima are absent. | Affected by finding |
| `T-504` | Independent lifecycle states, stale retention, hidden-panel inertness, responsive matrix, and footer zero-effect intent are explicit. Render/DOM/long-task, overflow, lifecycle-burst, and footer-cost ceilings are absent. | Affected by finding |
| `T-505` | Complete inventory, sequential bounded commands, intercepted fixtures, browser matrix, and measurement recording are required. The plan does not define the numeric thresholds against which those measurements pass or fail. | Affected by finding |

## Controls present

- The plan requires no data call before verified host context, real SDK readiness, generation guards, abort/re-entry handling, hidden-panel request isolation, and exact native API contracts.
- Local paging/progressive bounded rendering is required for analytical views, and high-volume measurements are explicitly required.
- Required browser cases are `320×844`, `390×844`, and `1440×900`, RTL and LTR, across all states/tabs.
- The release footer requirement is explicit: exactly one semantic in-flow footer in every state with `Version`, `Last update`, and `Release date`; preview must display `Preview` / `Not released`; malformed metadata is `Unavailable`; runtime clocks, API/event dates, refresh times, and user values may not populate it; footer work has no network/auth/host-command effects.
- This is a qualitative/trust-boundary contract, not a measured footer-cost budget. The plan also does not state a provenance/stamp acceptance field for trusted release metadata beyond rejecting malformed/runtime-derived values; final implementation/preview evidence must prove that metadata source and identity.

## Finding: missing numeric budgets and data-volume cases

Fingerprint: `perf:plan:equipment-approval-performance-budgets-undefined:v1`

Severity: `medium`; confidence: `high`; task IDs: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`.

The plan requires recording request, bytes, concurrency, render, DOM, long-task, lifecycle-burst, responsive, and footer-cost measurements, but does not define hard maxima or registered fixture sizes. Therefore the gates cannot distinguish a bounded implementation from a materially expensive one. This is a confirmed plan measurability defect, not a measured browser/API regression.

Suggested controller-approved registration before execution (not treated as already approved):

- Current snapshot: exactly 3 POST `{}` requests per authorized generation, zero request on context/hidden-panel/footer-only changes, no automatic retries, peak concurrency 3, and one generation/command chain for a 10-activation refresh/navigation burst.
- Data cases: 0, 1, 1,000, and 10,000 equipment rows; explicit maxima for distinct equipment types, months/series, permit requirements, and response/decoded bytes.
- Warmed mapping under 100 ms; ready render under 50 ms; no app long task `>=50 ms`; finite DOM ceilings (for example, snapshot `<=80` descendants and analytical dashboard `<=600` descendants) at both primary viewports.
- Footer: constant three-field DOM, bounded height/node count, zero network/auth/host-command effects, and no duplicated footer across all listed states.
- Record browser/version, viewport, direction, dataset size, request count/body/bytes, peak concurrency, aborts, render/mapping timing, DOM descendants, long tasks, and footer measurements.

## Runtime boundary

No exact preview URL/identity, browser trace, tenant traffic, or runtime measurement was used. The read-only source inspection is supporting context only; it does not establish deployed behavior or a performance pass.
