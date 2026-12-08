# UI design review — plan revision 11

Verdict: approve at plan level for T-501, T-502, T-503, T-504, and T-505. No stable UI-plan finding.

## Task review

- T-501: The plan separates the superseded PR #11 identity from the required controller-published candidate, binds static trusted origin/configuration, keeps the real SDK/GuestBridge lifecycle, rejects untrusted runtime substitution, and preserves the native permit GET versus event/equipment POST `{}` contracts. Future review requires URL, candidate/head, runtime/asset stamp, capture time, and task IDs.
- T-502: Equipment UI requirements cover validated names, unknown-label handling without raw IDs, deduplication/conflict semantics, active/inactive/null/date states, chart-equivalent text/table output, hidden-panel inertness, hostile labels, RTL/LTR, focus, 44px targets, zoom/wrapping, zero horizontal overflow, 10,000-row limits, and a 2,000-node rendering ceiling.
- T-503: Permit UI requirements use the native response and explicit reconciliation policy, distinguish zero from missing/malformed/unavailable, preserve exact `#/Permits/Dashboard` navigation, and require synthetic tests for stale, 401/403, revoked, re-entry, and held-command behavior.
- T-504: The state model includes waiting, unavailable/no-context, loading, ready, empty, stale-with-last-good-data, recoverable error, and terminal revoked. A terminal state is gated by a real observable `SimplyVibe.AuthorizationRevoked` event or actual in-flight 401/403; silent detach is correctly limited to denied held commands and re-entry. Sensitive data, labels, commands, and late generations are handled explicitly.
- T-505: The plan requires rediscovery of all test/spec extensions, actual-root inventory, site/QC/UAT/harness commands, real packaged SDK/host harness, local synthetic interception, one worker/bounded timeouts/teardown, complete evidence categories, and rejection of skipped/failed checks. No exact preview identity is fabricated or treated as a planning blocker.

## Baseline and state guidance

The written plan follows SimplyLog design baseline v1: primary `#1e6bd6`, Arial/sans-serif, named weights, equivalent RTL/LTR information architecture, visible focus and WCAG AA contrast, full-width responsive layout, ordinary vertical document flow with no page-level horizontal overflow, and explicit loading/empty/unavailable/validation/success/failure semantics. Every state has exactly one semantic in-flow footer with visible `Version`, `Last update`, and `Release date`; preview values are `Preview` and `Not released`, malformed metadata is `Unavailable`, and runtime/API/user dates cannot populate release metadata. Footer has no network, auth, or host-command side effects.

The plan also makes the required measurements explicit rather than waiving them: at most 8 simultaneous requests; zero calls before trusted context or after revocation; endpoint single-flight; at most 10 MiB and 10,000 rows per endpoint with explicit limit errors; synthetic 10,000 equipment and analytical rows; at most 2,000 live DOM nodes; render within 2,000 ms after the final response on documented Chromium; no task over 250 ms; one footer and zero viewport overflow in RTL and LTR at 320×844, 390×844, and 1440×900.

## Evidence and limitations

ImageGen reference is illustrative only: `responsive-dashboard-reference.png` (SHA-256 `5b039f4b791b26aca85bcd7c6090dc0e3c4fb003a7be4c1328c4c8d4297f9cc7`). Written requirements control over generated pixels. Prior implementer/QC reports contain execution findings, but this stage reviews the plan and does not convert them into a claim of passing implementation gates. No preview URL, candidate/head, runtime stamp, or release approval is available in these frozen inputs; exact-preview evidence remains deferred to controller-supplied preview review.
