# UI designer plan-review approach

- Verify the frozen batch identity, exact action order, and the five shared task IDs from the read-only board.
- Review each task for UI information architecture, RTL/LTR parity, responsive flow at 320×844, 390×844, and 1440×900, keyboard/focus behavior, WCAG AA, state completeness, and chart/table/text equivalence.
- Trace the release footer through loading, error, and no-context as well as ready, empty, stale, and revoked states. Require one in-flow footer with trusted Version, Last update, and Release date; preview metadata remains Preview / Not released.
- Reconcile accepted prior findings without treating prior approval as current evidence. Record exact-preview identity as a future preview-review gate, not a plan-stage blocker.
- Produce fresh ImageGen-backed reference evidence outside `site/` and separate its illustrative pixels from normative implementation guidance.
- Return an `approve_with_findings` verdict because the plan does not register numeric performance maxima, leaving the carried performance fingerprint unresolved; this is non-blocking for UI plan readiness but blocks a reproducible final performance classification.
