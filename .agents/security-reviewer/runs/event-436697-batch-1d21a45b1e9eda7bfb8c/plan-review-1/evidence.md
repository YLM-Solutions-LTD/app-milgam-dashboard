# Security coverage evidence

## T-501 — trusted candidate and API boundary

The plan distinguishes historical PR #11 from the new candidate required by 584539, keeps the origin as static configuration, requires the real SimplyVibeClient/GuestBridge, validates source/origin/context/session, confines the API contract, and requires hostile-origin/source/session and no-context zero-effect checks. The harness README independently requires the unmodified SDK, local interception, and prohibits fake ready/executeCommand adapters.

## T-502 — equipment data and rendering

The task requires validated names, no raw EquipmentTypeId, hostile-label fixtures, inert hidden panels, bounded rows/DOM, and equivalent chart text/table output. Current rendering evidence uses escaping for API-derived labels and attributes; the plan also makes high-volume and hostile-label cases explicit acceptance gates.

## T-503 — permits and Navigate

The task preserves the native GET contract and exact `Navigate { Url: "#/Permits/Dashboard" }` contract, validates the native response and reconciliation, and rejects malformed or incomplete values instead of fabricating zero. It requires generation/authorization guards and zero navigation after a silently detached held command.

## T-504 — lifecycle, revocation, and footer

The plan explicitly separates unobservable GuestBridge silent detach from observable revocation: silent detach is tested through denied held commands and re-entry, while terminal revoked UI is asserted only after a real `SimplyVibe.AuthorizationRevoked` event or an actual in-flight 401/403. It requires clearing sensitive data, disabling commands, ignoring late work, fresh-generation re-entry, and zero requests before trusted context/after revocation. Every state has one in-flow footer with Version, Last update, and Release date; preview is Preview/Not released, malformed metadata is Unavailable, and runtime/API/user data cannot supply release facts.

## T-505 — verification and preview handoff

The plan requires rediscovery of all test/spec extensions, an inventory matching four actual-root commands, installed Playwright discovery, one worker, bounded timeouts, local interception, guaranteed teardown, and recording skips/failures/bind errors truthfully. Numeric budgets are explicit: <=8 concurrent requests, zero unauthorized calls, endpoint single-flight, <=10 MiB and 10,000 rows per endpoint, <=2,000 live DOM nodes, <=2,000 ms post-response render, and no task >250 ms. Exact preview identity remains deferred and must include URL, candidate/head, binding, runtime/asset stamp, capture timestamp, and task IDs.

## Current source / harness cross-check

Read-only inspection found the current host bootstrap uses a static allowlist and real `window.SimplyVibeClient`, validates parent source/origin before session observation, registers revocation before `ready()`, and disposes generations. Host context validates HTTPS API origins and bound SDK instances; host services checks bound context before and after commands. API client uses fixed routes and bearer headers, with no token/body logging in the inspected diagnostics. The footer renderer accepts exact preview/production values and renders unavailable for other environments. These observations are implementation evidence only, not a claim that implementation or local gates passed.

No concrete plan-level client-security defect was found. Implementation, test execution, exact preview identity, tenant permissions, deployment, release readiness, and controller completion remain unproven.
