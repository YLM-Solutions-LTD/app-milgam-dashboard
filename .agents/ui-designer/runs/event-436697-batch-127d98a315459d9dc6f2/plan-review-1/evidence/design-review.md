# UI design review evidence

## T-501 — candidate and contract boundary

The plan cleanly supersedes the historical PR #11 input and requires a controller-published candidate identity at final preview review. The local/future-preview distinction is explicit. The UI implication is correct: no preview-specific layout or metadata may be invented during planning. The three dashboard contracts are bounded and missing fields are required to surface unavailable/error states rather than fabricated values.

## T-502 — equipment

The plan requires validated human-readable names or a localized unknown label, never raw IDs. It specifies visible metric definitions, population/grain, activity and date/timezone meaning, chart/table/text equivalence, reconciliation, and honest zero/null/unavailable/incomplete states. Keyboard/focus, 44px targets, CSP-safe visuals, RTL/LTR, zoom/wrapping, and no horizontal page overflow are explicit.

## T-503 — permits

The permit design is requirement-population-first, with explicit denominator/evaluation date and status precedence. Missing, expired/overdue, unknown, zero-denominator, duplicate, contradictory, and incomplete cases have truthful state requirements. Native navigation is an exact, readiness- and generation-guarded interaction; no UI behavior is allowed after revoke or stale generation.

## T-504 — shared lifecycle, states, and footer

The plan independently models host-waiting, no-context/unavailable, loading, ready, empty, stale-with-last-good-data, recoverable error, and terminal authorization/revoked states per dashboard. Hidden panels are inert. The footer contract is repeated in requirements and acceptance criteria and is truthful in every listed state, with bidi isolation and no effects. The responsive contract covers RTL and LTR at 320×844, 390×844, and 1440×900, with visible focus, zoom/wrapping, and ordinary vertical flow.

## T-505 — evidence handoff

The final evidence package explicitly includes all states, directions, viewports, accessibility/focus/overflow, footer variants, CSP/disclosure, lifecycle, and exact candidate binding. Preview identity is deferred, not fabricated; absence at final preview review blocks readiness. This is appropriate for plan review.

## Visual reference

`evidence-responsive-rtl-ltr-footer.png` is fresh ImageGen evidence, SHA-256 `1a80787520d08b05315d52fe96fa42952e345625202f057f405b3776a3e4b348`. It is illustrative only; generated text and values are not authoritative. The normative requirements are the shared plan/tasks and this written review.

## UI finding result

No reproducible UI-plan defect was found. The prior accepted UI review for the superseded batch also approved this task set's UI contract. A prior performance-role concern about numeric budgets is preserved in the shared plan and is outside this role's finding scope; it is not restated as a UI finding.
