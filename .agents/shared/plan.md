# Milgam dashboard — three-dashboard redesign plan

## Scope and authority

- Batch `event-436697-batch-2ddf94e23c187e33fada`; plan revision 20 (planning remediation cycle 3, process attempt 1).
- Frozen actions, in order: `583499`. `includeDescription=false`, so the event Description is background only.
- Replace the current single analytics view with three dashboards: management, equipment, and approvals. Preserve the browser-only verified host boundary and controller-owned release workflow.
- Plan only. No source, backend, database, Git, provider, lifecycle, deployment, or tenant operation is authorized.

## Input limitations and implementation decision gates

The action says a specification file is attached and refers to its final three tabs. The sanitized attachment manifest contains only four prior SimplyVibe logs; it contains no new workbook, image, document, or tabular specification. This plan therefore uses only the textual action and does not infer unseen layouts or formulas.

Current reports do not supply all requested fields:

- management: no confirmed SLA-compliance or maintenance-only SLA-by-category contract;
- equipment: no confirmed next-treatment date, equipment type, parent division, or overdue/due/future definition;
- approvals: no branch population, required approval matrix, permanent/expiring-soon state, approval type, or coverage denominator.

The structural plan is ready for implementation only after the explicit gates in `T-402`–`T-405` are resolved. Data-backed implementation of affected metrics must stop until the referenced specification is supplied and product/API owners confirm the definitions, browser-callable entity-report contracts, and numeric budgets below. If a required contract remains unavailable, the implementation report must identify the affected task and preserve the existing truthful unavailable/error state; the mini-app must not create backend reports, fabricate values, or claim the affected dashboard is complete.

## Cycle 3 remediation traceability

- `/workspace/.simplyvibe/input/remediation-cycle-3.json` contains exactly `uat-plan-review-site-suite-xstate-module-missing-v1`, mapped to `T-407`.
- `uat-plan-review-site-suite-xstate-module-missing-v1`: verified no longer reproducible on the current tree. `site/package.json:7,10` still configures the complete site glob and declares `xstate` 4.38.3; `site/package-lock.json:11,14-17` locks it; `site/tests/dashboard-machine.test.js:3` imports it; and the same-origin packaged runtime remains at `site/assets/xstate-4.38.3.js`. On 2026-12-01 the exact bounded command `cd /workspace/src/apps/milgam-dashboard/site && timeout 120s npm test` exited 0 and the configured `node --test tests/*.test.js` run reported 72/72 tests passing, including the XState lifecycle cases. This directly supersedes the remediation file's earlier 60/61 reproduction evidence. No source or dependency mutation was performed by the planner. `T-407` retains dependency-version and complete-inventory gates so a regression still blocks candidate readiness.
- Earlier accepted reports resolved `perf:plan:three-dashboard-maxima-and-request-budgets-undefined:v1` through the numeric ceilings and accounting in `T-401`–`T-405` and `T-407`, and `simplyvibe:plan:trust-boundary-negative-acceptance-coverage:v1` through `T-405` and `T-407`. They are prior-cycle context, not additional cycle-3 findings.

## Preserved cycle 2 remediation decisions

- `perf:plan:three-dashboard-maxima-and-request-budgets-undefined:v1`: fixed in `T-401`–`T-405` and `T-407` by explicit hard safety ceilings, contract-time request-count registration, concurrency/retry/single-flight rules, and ten-activation accounting. Current evidence is the accepted performance report and its `plan-review-1/evidence.md`.
- `simplyvibe:plan:trust-boundary-negative-acceptance-coverage:v1`: fixed in `T-405` and `T-407` with source/origin/session/API-destination rejection and inert-label acceptance tests. Current source evidence shows the controls to preserve in `site/host-context.js` (`contextFromMessage`, HTTPS API-origin validation) and `site/host-bootstrap.js` (`observeSession`, SDK construction).
- `uat-plan-review-site-suite-xstate-module-missing-v1`: the earlier module-resolution failure is resolved in current local evidence, but `T-407` continues to require the exact complete suite on the eventual candidate and rejects omission, substitution, or dependency drift.
- Accepted current-batch reports provided the prior-cycle performance and trust-boundary fingerprints above; revision 20 preserves their structural treatment.

## Target structure

```text
shared authenticated shell
├─ Management | Equipment | Approvals navigation
├─ filters/refresh where confirmed by each report contract
├─ independent loading / empty / error / stale / ready state per dashboard
├─ summary cards → charts → accessible paged detail
└─ shared release footer in every state
```

```text
┌──────────────────────────────┐
│ Milgam dashboards            │
│ [Management] [Equipment] [Approvals]
├──────────────────────────────┤
│ filters + refresh/status     │
│ KPI  KPI                     │
│ chart + accessible summary   │
│ paged detail                 │
├──────────────────────────────┤
│ Version · Last update · Release date │
└──────────────────────────────┘
```

## T-401 — Shared navigation and state

Use a Hebrew-first semantic tab/route pattern with arrow keys, visible focus, selected state, one heading per panel, logical RTL/LTR CSS, and 44px targets.

```text
HOST_READY → active := management → load management only
DASHBOARD_SELECTED(key) → render cached key or load it once
REFRESH → reload active key only
HOST_REVOKED / 401 / 403 → retain safe stale facts; block old generation
FRESH_VERIFIED_REENTRY → new generation → reload active key
```

Keep request generations and state independent. Late results cannot overwrite another dashboard. Expose host-waiting, loading, no-context, empty, recoverable error, terminal authorization, stale, and ready states. Fit 320×844, 390×844, and 1440×900 in RTL/LTR without page-level horizontal scrolling. Allow normal vertical scrolling when content exceeds the viewport.

Repeated selection or refresh for the same dashboard, range, authorization generation, and report set while work is pending joins the identical in-flight promise and creates no new request. Selecting a different dashboard may abort the superseded generation. Hidden, no-context, rejected, timed-out, fallback, and denied generations issue zero authenticated requests and zero privileged commands. No request retries automatically; a user-initiated retry starts one new generation only for a recoverable safe-read failure.

## T-402 — Management dashboard

Show total calls, open calls, SLA compliance, average closure time, headquarters versus branches, complete division volume, monthly headquarters-versus-branches trend, and maintenance-call SLA by category excluding alerts/deliveries.

Confirm before implementation: open statuses; SLA numerator/denominator/clock and zero denominator; closure population/unit; scope rule; maintenance/alert/delivery/category definitions; default range; snapshot versus range semantics. Confirm exact endpoint names, request fields, authorization scope, row grain, fields/types/nullability, paging completeness, and reconciliation for missing reports.

Hard client safety ceiling for a confirmed management contract: at most 8 fixed report requests per generation, peak concurrency 4, 8 pages and 10,000 rows per report, 5 MiB decoded aggregate payload, 500 divisions/categories, and 120 monthly points. The contract must register exact `N-management ≤ 8`; initial load, explicit refresh, and fresh re-entry each initiate exactly `N-management` requests, subject to identical in-flight coalescing. Exceeding any ceiling is a bounded dataset error, never truncation.

Every value states period/unit; null/unavailable is not zero. Compatible totals reconcile before commit. Charts have accessible text/table equivalents. Long series use deterministic pagination/disclosure without truncation.

## T-403 — Equipment dashboard

Show total equipment, overdue/unperformed treatments, due within 30 days, future-planned treatments, overall status, status by equipment type, quantity/status by parent division, and planned treatments by month.

Confirm population/identifier, active rule, authoritative treatment dates/timezone, mutually exclusive classification precedence, today/30-day boundaries, whether treated-today remains future-planned, equipment type, parent division, monthly horizon, and equipment-versus-treatment grain. Confirm browser-callable report contracts; the current total-only snapshot cannot supply these views.

Hard client safety ceiling for a confirmed equipment contract: at most 6 fixed report requests per generation, peak concurrency 4, 10 pages and 20,000 rows per report, 8 MiB decoded aggregate payload, 500 equipment types, 500 parent divisions, and 120 monthly points. The contract must register exact `N-equipment ≤ 6`; each initial load, explicit refresh, or fresh re-entry initiates exactly that count, subject to single-flight coalescing. Exceeding a ceiling fails the dataset atomically.

```text
for each validated item/report aggregate:
  classify by approved precedence exactly once
  accumulate total, equipmentType, parentDivision, month
reconcile every partition to its approved denominator
```

## T-404 — Approvals dashboard

Show total branches, branches with at least one approval, overall completion, missing/expired gaps, status distribution, coverage by approval type, and status composition by type.

Confirm branch identity/denominator, required approval matrix, deduplication, status precedence, permanent validity, valid/expiry timezone and 30-day boundary, and percentage denominators. Confirm browser-callable branch/type report contracts; current global counts are insufficient. If permit navigation remains, issue exactly `Navigate {Url:"#/Permits/Dashboard"}` after user activation via the verified bridge, never before readiness or after revocation.

Hard client safety ceiling for a confirmed approvals contract: at most 6 fixed report requests per generation, peak concurrency 4, 10 pages and 20,000 rows per report, 8 MiB decoded aggregate payload, 20,000 branches, 500 approval types, and 100,000 branch/type requirement cells. The contract must register exact `N-approvals ≤ 6`; each initial load, explicit refresh, or fresh re-entry initiates exactly that count, subject to single-flight coalescing. Each permit activation is also single-flight and emits at most one command.

## T-405 — Lifecycle, validation, security, and performance

- Call fixed reviewed entity endpoints only through the host-token client. Never expose tokens, response bodies, API addresses, or arbitrary exceptions.
- Validate complete envelopes, safe values, dates, labels, uniqueness, category membership, and cross-report reconciliation before atomic commit.
- Load active-dashboard reports concurrently with an AbortController generation; abort/ignore superseded work.
- Give bounded localized 400/401/403/404/500/network/invalid-response guidance. On 401/403/revocation retain safe stale facts, disable ineffective retry, and wait for distinct verified re-entry.
- At representative maximum fixtures target mapping under 100 ms warmed, rendering under 50 ms, no app-attributable task ≥50 ms, and ≤600 dashboard descendants. Paging/window changes do not refetch or remap the full payload.
- Preserve strict CSP, same-origin runtime assets, zero third-party executable requests, and fully intercepted fixture traffic.
- Preserve the explicit trust boundary: accept context and SDK protocol traffic only from `window.parent` at the independently established approved HTTPS host origin; accept command replies only on the same live SDK client/session/source/origin; normalize `ApiAddress` and allow only the approved HTTPS SimplyLog API origin mapped to that host. A mismatch, late reply, malformed context, direct access, or fallback state produces zero authenticated fetches and zero privileged commands.
- Render every API-controlled label, category, division, type, unit, and diagnostic as inert text. Hostile HTML/SVG/script/style/URL/event-handler strings create no injected nodes, handlers, CSS, executable request, or navigation.
- At registered maxima, initial load/refresh/re-entry request totals equal the registered `N` for that dashboard, peak concurrency is at most 4, automatic retries are zero, and local paging initiates zero calls. For a deterministic ten-activation sequence, record every initiated/aborted/completed/committed generation and request: generations are at most 10; each initiated request ends exactly once as aborted or completed; only the latest live generation per dashboard may commit; identical pending activations add zero requests; total initiated requests equals the sum of registered `N` values for non-coalesced generations in the recorded sequence.

## T-406 — Truthful all-state release footer

Keep exactly one builder-packaged `footer[data-simplyvibe-release]` after state-dependent content with Version, Last update, and Release date. Keep packaged JS/CSS unchanged and same-origin.

- Footer remains visible in every state and dashboard.
- Missing/malformed metadata is `Unavailable` / `לא זמין`; preview explicitly says Preview and `Not released` / `טרם פורסם`.
- Only the trusted controller stamps the 12-character Git version, latest `site/` source commit time, and frozen publication time. Never use viewer, page-open, refresh, or event time.
- Keep it in flow, bidi-isolated and wrapping within all required RTL/LTR viewports with no network/auth dependency.

## T-407 — Verification and release gate

Before implementation/test-authoring execution, rediscover every `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}`. Current inventory: 12 site JS, 5 QC (1 JS/4 MJS, including cycle-2 remediation coverage), 4 UAT MJS (including cycle-2 remediation coverage), and 1 harness MJS; no CJS/spec files.

```text
cd site && npm test
node --test tests/qc/*.test.js tests/qc/*.test.mjs
node --test tests/uat/*.test.mjs
node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

Preserve commands, totals, skips, environment, and failures. Cover formulas/boundaries/reconciliation, switching/stale generations, every state, RTL/LTR keyboard/focus/zoom/overflow, footer variants, disclosure, performance, and Navigate. Use the actual packaged SDK through fully intercepted `https://milgam.ylm.co.il/controller-host-fixture/`; abort real tenant/API traffic and never inject a fake adapter/readiness promise. Synthetic permissions are not tenant proof.

Current inventory remains 12 site JS, 5 QC (1 JS/4 MJS), 4 UAT MJS, and 1 harness MJS; no CJS or spec files exist. The cycle-3 planner reran only the remediation's exact site command, bounded to 120 seconds: it exited 0 with 72/72 tests passing. Accepted earlier current-batch evidence records QC 49/49, UAT 33/33, and harness 2/2, but those are not represented as fresh cycle-3 executions. Implementation/test-authoring must verify declared and locked XState 4.38.3 and rerun all four commands against the eventual candidate. Do not rewrite the test to use a fake state-machine adapter or omit it from the glob. Add negative tests for wrong source/origin/API destination, wrong/late SDK reply session, direct/fallback/rejected zero-effect states, and hostile inert labels. Run budget tests at every registered maximum and the deterministic ten-activation sequence. Any failure, skipped required case, missing extension, trust-boundary failure, or budget excess blocks readiness.

Release remains controller-owned and requires the exact candidate, complete passing suites, fresh reviews, no critical high-confidence issue/required workflow failure, and new authorization.

## Assumptions and non-goals

- Existing accepted host, range, lifecycle, pagination, snapshot, CSP, navigation, and footer behavior remains mandatory unless the missing specification explicitly revises it.
- New metrics likely require backend-owned entity reports; defining or creating them is outside this browser-only batch.
- Prior logs, approvals, releases, fixture permissions, and previews do not authorize or prove this redesign.
