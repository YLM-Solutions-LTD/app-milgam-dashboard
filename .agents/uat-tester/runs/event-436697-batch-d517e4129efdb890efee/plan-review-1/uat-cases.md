# Designed UAT cases — plan review only

All cases are manual/browser-level or fixture-backed automation designs. None was executed in this cycle.

## UAT-501 — exact review boundary and shell journey

- Tasks: `T-501`, `T-504`, `T-505`; actions: `583618`, `584366`, `584470`.
- Preconditions: controller supplies the exact preview URL and commit/asset digest for `c807806975335af852890390c985f9fd1e8a3f04`; fixture routes all host/API traffic locally.
- Steps: enter `/App/milgam-dashboard`; verify host-waiting then context/bootstrap; inspect management, equipment, and permits tabs; verify full-width layout, Israeli dates, active equipment, native permit links; compare preview identity and loaded assets to the exact commit; repeat in LTR/RTL at 320×844, 390×844, and 1440×900.
- Expected: only the exact candidate is reviewed; deferred SLA/treatment/additional coverage stays absent; no source/release/action completion is implied; no page-level horizontal overflow; browser errors and unavailable fields are recorded honestly.
- Negative: later PR head, production URL, mismatched digest, direct access, or missing preview identity yields blocked/unavailable evidence, not a substituted pass.

## UAT-502 — lifecycle, context, request trust, and re-entry

- Tasks: `T-501`, `T-503`, `T-504`, `T-505`.
- Preconditions: actual packaged SDK and GuestBridge; trusted parent/source/origin/session fixtures; permission decisions are synthetic diagnostics only.
- Steps: load before readiness; send valid context; exercise ready/loading/no-context; send wrong source/origin/session, HTTP/unapproved API destination, malformed/mismatched/late replies; hold and revoke a Navigate command; rotate via fresh re-entry; repeat a certificate activation ten times.
- Expected: no authenticated request or privileged command before verified readiness or after revocation; old-generation replies/effects are ignored; fresh verified re-entry alone recovers; each activation generation emits at most one exact `Navigate` with `Url: "#/Permits/Dashboard"`; parent hash changes accordingly; no fake adapter/readiness/executeCommand path is accepted.
- Negative/slow/retry: slow handshake, timeout, 401/403, rejected readiness, disposal/reset race, and retry preserve terminal/recoverable semantics without uncaught errors or duplicate effects.

## UAT-503 — equipment contract, identity, explanations, and graphs

- Tasks: `T-502`, `T-504`, `T-505`.
- Preconditions: approved response fixtures with named/unnamed types, active/inactive rows, valid/invalid/null dates, duplicate/conflicting IDs, zero rows, incomplete pages, explicit graph series, mismatched totals, and hostile labels.
- Steps: open equipment; inspect each title, metric explanation, population, date meaning/timezone, active treatment, count grain, chart and accessible table/text equivalent; exercise local paging/hidden panels; repeat all viewports/directions with keyboard focus and zoom.
- Expected: validated human-readable names replace IDs; unknown/unavailable is labeled honestly; stable ordering, explicit units, and every required graph render atomically only when fields and totals reconcile; zero, null, unavailable, incomplete, and mismatch remain distinct; hidden panels/local paging cause no authenticated request; hostile data is inert text; no horizontal overflow.
- Negative/slow/retry: missing name, duplicate/conflicting identity, invalid date, incomplete page, mismatched aggregate, 500, 401, late superseded response, retry, and stale last-good data produce localized recovery/unavailable behavior without partial commit or fabricated zero.

## UAT-504 — approval denominator and status reconciliation

- Tasks: `T-503`, `T-504`, `T-505`.
- Preconditions: explicit requirement population, branch/type scope, submitted approval facts, validity/expiry fields, evaluation date, and duplicates.
- Steps: exercise no requirements, zero denominator, all missing, all valid, expired, expiring boundary, permanent, duplicate approvals/requirements, unknown type, mixed branch scope, contradictory/non-reconciling data; inspect totals, percentages, denominator/date, status/type views; activate permit certificate by keyboard and repeated click.
- Expected: configured requirement with no approval is missing; ended validity is expired/overdue by the approved evaluation boundary; deduplication and approved precedence are deterministic; all buckets and percentages share one reconciled denominator; unknown/incomplete/contradictory data is not forced to zero and does not partially commit; Navigate is exact and single-flight only after readiness.
- Negative/slow/revocation: API 401/403, held command, revocation, stale result, late result, retry, and fresh re-entry have zero old-generation requests/effects; only fresh verified re-entry may recover.

## UAT-505 — every state, footer, disclosure, and responsive accessibility

- Tasks: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`.
- Preconditions: fixtures for host-waiting, no-context, loading, ready, empty, stale-with-last-good-data, recoverable error, terminal authorization, and malformed/missing release metadata.
- Steps: traverse each dashboard through every state at 320×844, 390×844, 1440×900 in RTL and LTR; use keyboard/zoom; inspect focus and 44px targets; inspect network/host-command logs and DOM for each footer variant.
- Expected: exactly one semantic in-flow footer in every state contains `Version`, `Last update`, `Release date`; preview is `Preview`/`Not released`; missing or malformed metadata is `Unavailable`; values are bidi-isolated, visible, wrapped, and unclipped. Runtime/API/event/refresh/user dates never replace release metadata. No footer network/auth/command effect. No response body, token, API address, or arbitrary exception is disclosed.

## UAT-506 — complete future gate inventory and evidence handoff

- Tasks: `T-505` plus all cross-task cases.
- Preconditions: candidate identity and environment recorded; inventory freshly rediscovered immediately before execution.
- Steps: enumerate all `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}`; reconcile inventory to the four exact commands in the plan; run site, QC JS+MJS, UAT MJS, and controller harness commands only in the authorized future gate; capture totals, skips, failures, screenshots/logs, browser, viewport, direction, preview URL, commit/digest, console/network failures.
- Expected: no omitted extension/file, required skip, fake SDK path, tenant traffic, unsupported contract, budget excess, or unavailable exact-preview evidence is waived; exact-commit evidence for 583618 is separate from remediation-candidate evidence for 584470; no action completion, merge, deploy, release approval, authorization, or controller transition is claimed.
