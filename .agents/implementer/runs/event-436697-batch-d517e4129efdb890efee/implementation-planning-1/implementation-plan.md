# Concrete implementation plan: T-501–T-505

## T-501 — exact PR 11 review boundary

Files/ownership: `site/index.html`, `site/app.css`, `site/app.js`, `site/assets/release-footer.{css,js}`, and host bootstrap wiring are review inputs only; no edits for this task. The implementation handoff must preserve an evidence record outside deployable source identifying commit `c807806975335af852890390c985f9fd1e8a3f04`, exact preview URL/binding, asset identity, and unavailable metadata without substituting a later head or production asset.

Acceptance mapping: independently inspect management, equipment, permits, full-width shell, Israeli dates, active equipment, native permit navigation, RTL/LTR at 320×844, 390×844, 1440×900, loading/ready/empty/error/stale/no-context/terminal-auth states, and the footer. Do not represent review evidence as a source change, merge, deployment, release approval, or action completion. Keep deferred workbook metrics out of the candidate.

## T-502 — equipment names, explanations, graphs

Files: `site/api-client.js` (approved endpoint transport and bounded request lifecycle); `site/data-mappers.js` and `site/equipment-breakdowns.js` (identity/name/type/date validation, dedupe, approved type dictionary, graph-series reconciliation); `site/dashboard-data.js`/`site/current-snapshot.js` (generation-bound orchestration and atomic data handoff); `site/app.js` (localized explanations, chart/table equivalents, empty/unavailable rendering); `site/app.css` (responsive cards, tables, focus, RTL/LTR, no horizontal page overflow); `site/index.html` (stable semantic containers and accessible labels).

Data flow: raw equipment plus approved type dictionary → validate required fields, active flag, names, dates, uniqueness, and scope → classify only approved dimensions → derive named graph series and text/table equivalents → reconcile totals/series → atomically render. A missing name remains clearly `Unknown/Unavailable` in localized inert text; an ID never becomes a user-facing substitute when a validated name exists.

Acceptance mapping: every graph/table gets a title, unit/population/date/timezone/count-grain explanation, stable ordering, accessible equivalent, and honest zero/null/unavailable/incomplete state. Duplicate/conflicting IDs, unknown types, invalid dates, incomplete pages, or mismatches fail atomically. Hidden panels and local pagination perform no authenticated request; vertical document flow is permitted, page-level horizontal scrolling is not; 44px keyboard targets and bidi-safe values remain intact.

## T-503 — approval missing/expired reconciliation

Files: `site/api-client.js` and `site/constants.js` (only confirmed browser-callable requirements/submissions endpoints); `site/data-mappers.js`/`site/dashboard-data.js` (requirement denominator, branch/type scope, approval identity/status/validity adapters); `site/app.js` (coverage/status/type summaries and localized contract/error states); `site/host-services.js` and `site/app.js` (exact Navigate semantics).

Data flow: configured requirements × branch/type scope + submitted approvals → validate complete denominator and evaluation date → deduplicate requirement/approval identities → apply approved precedence for valid, expiring, expired/overdue, missing, and unknown → derive all buckets from the same requirement population → reconcile totals and percentages → atomic render. If the required contract is absent, show unavailable and record the blocker; never infer denominator, zero, or expiry from aggregate IDs.

Acceptance mapping: no submission means missing; ended validity means expired/overdue at the approved boundary; contradictions, duplicates, incomplete pages, unknown scope, or non-reconciliation do not partially commit. Display denominator and evaluation date beside counts/percentages. Permit controls call exactly `Navigate` with `{Url: "#/Permits/Dashboard"}` only after readiness, with one command per activation generation, no command on hidden/direct/revoked states, and no late old-generation effect.

## T-504 — shared states, trust boundaries, footer

Files: `site/index.html`/`site/app.css` (shared shell, semantic footer, responsive and RTL/LTR layout); `site/app.js`/`site/dashboard-machine.js` (state isolation, render transitions, loading/error/stale/terminal behavior); `site/host-bootstrap.js`, `site/host-context.js`, `site/host-services.js`, and `site/assets/simplyvibe-client.js` (actual SDK construction, exact origin/source/session validation, handler-before-ready, disposal/re-entry, command provenance); `site/api-client.js` (approved HTTPS API origin normalization, token boundary, body-free diagnostics); `site/assets/release-footer.{js,css}` (controller-stamped metadata renderer); `site/_headers` (CSP/frame policy only if the approved origin is already configured).

Acceptance mapping: no authenticated request or privileged command before verified readiness/context, on wrong source/origin/session, direct access, fallback, rejected readiness, or hostile labels. No token, API address, response body, or raw exception in DOM/logs. New user commands omit inherited event context; relayed events preserve the supplied context. Footer is exactly once, in flow, visible in all states and sizes, and contains Version/Last update/Release date. Preview is `Preview`/`Not released`; malformed/missing metadata is `Unavailable`; there is no runtime clock or network effect from footer rendering.

## T-505 — test authoring and handoff

Files to extend or add: existing `site/tests/*.test.js` for unit/contracts; `tests/qc/*.test.js` and `tests/qc/*.test.mjs` for responsive/accessibility/security/performance/footer checks; `tests/uat/*.test.mjs` for exact user journeys and Navigate lifecycle; controller harness test remains read-only. Re-discover all `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` before execution. The shared inventory is 12 site JS, 5 QC (1 JS/4 MJS), 4 UAT MJS, and 1 harness MJS, with no CJS/spec files.

Required coverage: exact-commit evidence; named/explanation/missing equipment graphs; requirements-level approval reconciliation and boundaries; zero/null/unknown; stale/error/re-entry; hidden panel effects; keyboard/focus/44px targets; RTL/LTR overflow; CSP/disclosure; request/payload/concurrency/DOM/long-task budgets; footer preview/production/malformed variants; and two certificate-link Navigate flows including hold/revoke/late response/session rotation.

Run later, exactly and sequentially:

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
node --test tests/qc/*.test.js tests/qc/*.test.mjs
node --test tests/uat/*.test.mjs
node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

Use the actual packaged SDK/GuestBridge and fully intercepted `https://milgam.ylm.co.il/controller-host-fixture/` traffic. Never inject `SimplyVibeHostAdapter`, fake `ready()`, fake `executeCommand()`, or contact the real tenant. Record inventory, candidate identity, totals, skips, failures, screenshots/logs, and unsupported exact-preview metadata. Any missing contract, failure, skip, omitted extension, budget excess, or unavailable exact-preview evidence blocks the relevant gate; planning itself does not run these commands.
