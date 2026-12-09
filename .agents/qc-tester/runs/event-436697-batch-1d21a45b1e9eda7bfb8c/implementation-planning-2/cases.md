# QC case register

No cases were executed in implementation planning. This is the bounded test-authoring register.

| Case group | Required assertions | Tasks |
|---|---|---|
| Bootstrap/boundary | real handshake, readiness, rotation, disposal; wrong origin/source/context/session fail closed; no pre-context/post-revocation requests; no token/secret/raw-ID disclosure | T-501, T-505 |
| Observable revocation | explicit `AuthorizationRevoked`, delayed 401, delayed 403 each cause one current-generation invalidation; terminal authorization card/status is visible before re-entry; no connected/loading/waiting copy; sensitive data cleared; controls disabled; no retry; late responses/events have zero effects | T-501, T-504, T-505 |
| Silent detach | hold a command, silently detach/revoke, release and assert zero navigation; re-entry rotates session and restores fresh data. Do not assert guest-visible terminal UI from silent detach alone | T-501, T-503, T-504 |
| Re-entry/stale | old generation cannot render, call APIs, or navigate; fresh generation calls fresh endpoints and recovers ready/error states | T-501, T-504, T-505 |
| Equipment/analytics | named/unknown/conflict/incomplete/null/date/high-volume fixtures; accessible equivalent; no fabricated treatment classification; <=2,000 live DOM nodes, <=2,000ms final-response render, no task >250ms | T-502, T-505 |
| Permits | strict native response mapping and reconciliation; omitted keyed zero allowed only structurally; malformed/missing/contradictory/HTTP errors are honest; one exact Navigate effect when authorized | T-503, T-505 |
| 18-cell matrix | ready/error/no-context × RTL/LTR × 320/390/1440; footer, labels, focus, contrast/visual geometry, 44px controls, zero overflow, console/network, performance; no-context zero API calls | T-504, T-505 |
| Retry geometry | six recoverable-error cells have a visible recognizable keyboard/touch-operable retry target with computed width and height >=44px; expected 401/403/500 failed-resource console messages are classified only for exact injected case | T-504, T-505 |
| Footer | exactly one in-flow footer in loading, no-context, error, revoked, ready; Version/Last update/Release date; preview/not-released or unavailable; no network/auth/host-command side effects; RTL/LTR readable | T-504, T-505 |
| Negative/telemetry | expected exact HTTP error/cancellation is recorded by endpoint/status; unexpected console errors, uncaught exceptions, secret leakage, and unexpected traffic fail; ready/success stays clean | T-501, T-504, T-505 |

Expected HTTP-error `Failed to load resource` messages and expected cancellation of the exact in-flight endpoint are test stimuli, not defects. Any other console/network failure remains a failure.
