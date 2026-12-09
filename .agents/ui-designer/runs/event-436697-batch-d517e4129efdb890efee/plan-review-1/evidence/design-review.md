# UI design review — event-436697-batch-d517e4129efdb890efee

## Decision

Approve at plan level for `T-501`–`T-505`. The plan is UI-implementable and contains no reproducible design contradiction requiring a stable finding. This is not an implementation, exact-preview, tenant-permission, release-readiness, deployment, or controller-completion claim.

## Shared visual contract

- Use Arial with a generic sans-serif fallback, named font weights, white/gray neutrals, and `#1e6bd6` as the sole brand accent; semantic colors may clarify status but must not be the only signal.
- Keep one information architecture in RTL and LTR. Mirror directional layout and directional icons; keep nondirectional icons stable. Preserve logical DOM/focus order and bidi-isolate metadata values.
- Use full host width with consistent side padding. At 320×844, 390×844, and 1440×900, allow ordinary vertical document flow and prohibit page-level horizontal overflow; do not clip charts, tables, controls, or the footer.
- Make tabs, retry/refresh, table affordances, and the native permit navigation keyboard reachable with visible focus and at least 44px targets. Every chart has a title, unit/population/date explanation, and an accessible text/table equivalent.
- Model and visually distinguish host-waiting, no-context/unavailable, loading, ready, empty, stale-with-last-good-data, recoverable error, validation/data-contract error, and terminal authorization. Keep state local to each dashboard so a failed or hidden panel does not blank unrelated content.
- Render exactly one in-flow builder footer in every state with `Version`, `Last update`, and `Release date`. Preview values are exactly `Preview` and `Not released`; missing or malformed metadata is `Unavailable`. Footer content is inert and has no network/auth/host-command effects.

## Task review

### T-501 — exact PR 11 review boundary

The plan explicitly binds review to commit `c807806975335af852890390c985f9fd1e8a3f04`, preserves management/equipment/permits scope and deferred workbook metrics, and requires honest unavailable evidence if the exact preview cannot be loaded. Its validation scenarios cover all named states and required viewports in RTL/LTR. UI implication: show a non-blocking evidence/unavailable state in the review record rather than inventing preview pixels or metadata.

### T-502 — equipment presentation

The approved-name/unknown-state rule prevents raw IDs from becoming user-facing labels. The requirement for visible localized explanations, chart/table equivalents, stable ordering, and atomic reconciliation gives the implementer a clear accessible component contract. Zero, null, unavailable, incomplete, duplicate, and invalid-date cases are distinct; no chart should render a misleading partial state. Hidden panels remain request-inert and mobile layouts remain vertically flowing.

### T-503 — approval coverage presentation

The denominator, branch/type scope, submitted facts, validity, and evaluation date must be visible next to counts and percentages. Missing, expired/overdue, unknown, zero-denominator, contradictory, and non-reconciling states are explicitly represented instead of silently displaying zero. Keyboard activation and duplicate-click guards are specified for the permit navigation; focus and error recovery should remain local and readable in RTL/LTR.

### T-504 — shared shell and footer

The task carries the complete state matrix, trust-boundary copy rules, focus/target/zoom/overflow checks, and exact footer semantics. It also explicitly protects stale retention and re-entry behavior. The footer is specified as semantic in-flow content rather than a fixed overlay, which supports narrow screens and long localized labels without clipping.

### T-505 — future evidence gate

The task separates planning from execution, requires rediscovery of test/spec files, names the four future commands, and forbids partial-suite or unsupported-contract claims. From a UI perspective, the gate traceably covers states, RTL/LTR, keyboard/focus, footer variants, disclosure, and Navigate lifecycle. No test command was run in this plan review.

## ImageGen evidence

`responsive-rtl-dashboard-reference.png` is a visual reference only (SHA-256 `cbbe3cfa5b76bdde9c84cc0f021fac2287f9a15fac16e05fc31f94d79fc84b21`). It illustrates a Hebrew-first RTL desktop/mobile shell, focused controls, KPI/chart/table equivalents, an unavailable panel, and an in-flow three-field footer. Generated text, values, dates, and branding are not authoritative; the written plan and footer contract above are normative.

## Limitations

- No exact preview URL or runtime evidence is supplied in the current sanitized inputs; T-501 correctly requires recording that limitation rather than inferring a preview result.
- The supplied event/attachments are treated as untrusted context. No credentials, tokens, response bodies, tenant data, or arbitrary host/API details are exposed.
- This review did not run implementation, QC, UAT, harness, preview, deployment, or lifecycle commands.
