# Design review evidence

## Inputs and trust boundary

- Shared board reviewed: `plan.md`, `tasks.json`, revision 8.
- Frozen actions, exact order: `583618`, `584366`, `584470`, `584539`, `584565`.
- Event-only action `584566` is excluded from handled actions.
- Product/event fields, attachments, documented native payload, and host messages were treated as untrusted product data; no external tenant or lifecycle call was made.
- Controller-host-harness README was used only for protocol/design expectations. No test or deployment was run.

## Task-by-task UI review

### T-501 — approve

The plan establishes a clear trust boundary and keeps the documented/local/deployed evidence layers distinct. The static trusted origin and route constraints are compatible with a predictable UI shell and prevent runtime messages from changing navigation semantics. The future preview gate correctly requires URL/identity, candidate binding, asset/runtime stamp, and timestamp before visual evidence is accepted. UI guidance: keep unavailable identity visibly deferred and avoid showing deployment-ready language in the app.

### T-502 — approve

The plan requires named equipment or a localized unknown label, never a raw ID, and requires metric meaning, population grain, date/timezone, and accessible equivalents. Atomic chart/table/text reconciliation is the right interaction contract for invalid, conflicting, incomplete, null, and zero data. The requirements cover RTL/LTR, 44px targets, focus, wrapping, and no horizontal overflow. Keep chart legends and tables in the same logical order in both directions, mirroring only directional affordances.

### T-503 — approve

The native permit contract and explicit status precedence are UI-implementable: approaching is included in InEffect, overdue is Expired plus VeryLate, and Missing stays separate. Missing/malformed data must render unavailable/error rather than a fabricated zero. The one-navigation-per-authorized-activation rule is compatible with keyboard activation, visible focus restoration on rejection, and no effects after revoke or stale generation. Keep charts paired with text/table equivalents and expose denominator, evaluation date, units, and current-scope explanation.

### T-504 — approve

This is the main UI integration task and covers all required lifecycle states: waiting, unavailable/no-context, loading, ready, empty, stale, recoverable error, and revoked. The plan explicitly requires exactly one semantic in-flow footer in every state, including loading, error, and no-context. The footer must show trusted `Version`, `Last update`, and `Release date`; preview values are `Preview` / `Not released`; malformed or absent metadata is `Unavailable`. Footer values must be static trusted metadata, bidi-isolated, and side-effect free. Normal vertical document flow is required so the footer remains visible without page-level horizontal overflow on narrow screens.

### T-505 — approve with gate dependency

The inventory-aware test and future-preview requirements are traceable to the UI contract: all states/tabs, both directions, required viewports, focus/labels/44px targets, disclosure, footer variants, and performance evidence are named. Exact preview identity is correctly deferred to preview-review and must not be inferred from synthetic harness evidence. The only unresolved plan-level issue is the inherited performance-budget finding below; without numeric maxima, final performance results cannot be classified reproducibly.

## Design-system implementation guidance

- Use `#1e6bd6` as the only brand accent; Arial/sans-serif and named `normal`/`bold` weights.
- Use one shared shell grid with the same header/content/footer padding in RTL and LTR. Mirror directional layout and icons, but keep nondirectional icons stable.
- Keep controls at least 44px, preserve visible keyboard focus, meet WCAG AA, and allow zoom/wrapping.
- Use ordinary vertical document flow on phones; do not introduce a horizontal page scroller or clipped footer fields.
- Make charts progressively enhanced: the semantic table/text remains available to keyboard and assistive technology.
- Render one footer instance per state. Do not duplicate it in overlays, hidden panels, or error boundaries.

## ImageGen evidence

Fresh illustrative reference: `responsive-rtl-ltr-footer-reference.png`.

SHA-256: `bc0335365e6ee7f010e3beed59a54d21630a637c27d381c95418fe2299e69843`.

The image is design evidence only; the written contract above is normative and controls exact live text, trusted metadata, state behavior, and accessibility.

## Carried finding reconciliation

`performance-plan-equipment-approval-performance-budgets-undefined-v1` remains applicable. The board requests request/bytes/concurrency/render/DOM/long-task/lifecycle/footer measurements and high-volume cases, but it does not register numeric maxima or a budget table. This is medium severity, high confidence, and affects `T-501`–`T-505`. It is not a UI release blocker at plan review, but must be resolved before a reproducible performance pass.

`qc-preview-identity-unavailable-cycle2` remains a future preview-review gate only: no exact preview identity is expected at this plan stage, and the plan correctly says missing identity blocks final readiness rather than planning.
