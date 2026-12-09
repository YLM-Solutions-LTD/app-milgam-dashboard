# QC cases and test/inventory obligations

Every case must record task ID, fixture ID, direction, viewport, expected/actual result, console/page errors, intercepted requests and host commands, and evidence path. Planning does not execute these cases.

## Functional/data cases

1. `T-501`: new candidate identity URL/head/runtime stamp/timestamp; reject PR #11 substitution. Verify three POST endpoints send `{}` only, trusted token/API-origin mapping, complete envelopes, absent/malformed/401/403/500/timeout/offline as unavailable/error without fabricated zeros.
2. `T-502`: validated name, unnamed localized unknown, raw-ID non-leak, identical/conflicting duplicate IDs/names, invalid dates, active/inactive population, zero/null/high volume, hostile labels, missing graph fields, mismatched totals. Require atomic recovery/error, stable ordering, chart/table/text equivalence, explanation of grain/unit/date/timezone.
3. `T-503`: no requirements, zero denominator, all missing, all valid, expired, expiry boundary, permanent approvals, duplicate/contradictory approvals, unknown type/mixed scope, incomplete/non-reconciling contract, 401/403. Verify denominator and evaluation date on every coverage view, no silent zero.
4. `T-504`: host-waiting, no-context/unavailable, loading, ready, empty, stale-last-good, recoverable error, terminal authorization/revoked for each dashboard; hidden tab requests stay zero; refresh, slow/out-of-order, re-entry, session rotation, disposal and late command cases.
5. Native navigation: after real readiness only, each certificate/permit indicator yields exactly one `Navigate` with `{ Url: "#/Permits/Dashboard" }`; held command + revoke + release yields zero effect; stale/duplicate activation yields zero extra effect.

## Responsive, visual, accessibility, trust

Run all applicable states and tabs in RTL and LTR at `320×844`, `390×844`, and `1440×900`, plus zoom/text wrapping. Check no page horizontal overflow, clipping, overlap, hidden controls or long-list collapse; logical ordering and bidi-isolated mixed Hebrew/LTR values. Keyboard traversal, visible focus, headings/labels, error association, text alternatives, 44px targets, reduced motion, and focus recovery are required. Inspect CSP, injected/hostile labels, token/API/response/exception disclosure, console errors, failed assets, and unhandled rejections.

Assert exactly one semantic in-flow footer per state with `Version`, `Last update`, `Release date`; trusted preview values are `Preview` and `Not released`, malformed/missing metadata is `Unavailable`, and no current/runtime/API/event/user date is accepted. Footer must cause zero network/auth/host-command effects.

## Performance/inventory obligations

Before judgment, controller must register numeric maxima and volume cases. Measure zero/one/high-volume equipment and permits plus refresh/retry/re-entry/401/403/hidden-panel bursts: request count, payload/decoded bytes, peak concurrency, aborts/retries, mapping/render duration, DOM descendants, footer node/height cost, `≥50ms` long tasks, and ten-activation command count. Record the approved budget source and observed values; undefined budgets are a finding, not a pass.

Immediately before execution rediscover every `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` and reconcile inventory to these exact serial commands:

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
node --test tests/qc/*.test.js tests/qc/*.test.mjs
node --test tests/uat/*.test.mjs
node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

The stale UAT raw-ID expectation at `tests/uat/three-dashboard.uat.test.mjs:44-52` must be updated only by the implementer/test-author, then QC/UAT must agree on named versus localized unknown behavior. No test file is changed in this planning run.
