# QC implementation-planning approach

Batch `event-436697-batch-127d98a315459d9dc6f2`; app `milgam-dashboard`; cycle 1; attempt 1.

## Boundary

This is design and test-authoring planning only. Do not edit `site/`, repository tests, shared plan/tasks, previews, or any other role home. Do not deploy, merge, push, call provider/lifecycle APIs, or run a concurrent full browser suite. Local fixtures are evidence of deterministic behavior only, never deployed identity or tenant permission.

Frozen actions, in required order: `583618`, `584366`, `584470`, `584539`. Use only `T-501`–`T-505`. `584539` supersedes the historical PR #11 review request; the future candidate must be the new controller-published head.

## Coverage design

- `T-501`: exact candidate identity gate; three POST `{}` contracts; trusted parent/API mapping; complete-envelope and unavailable/error handling; separation of local fixture evidence from preview evidence.
- `T-502`: validated equipment names or localized unknown; no raw IDs; population/date/timezone/activity explanations; named/unnamed, zero/null, duplicate/conflict, hostile-label, invalid/incomplete and chart/table/text reconciliation cases.
- `T-503`: requirement-level denominator; approval identity/status/validity/evaluation date; missing/expired/overdue/unknown precedence and reconciliation; exact post-readiness `Navigate` to `#/Permits/Dashboard`; revoke, stale-generation and duplicate-activation guards.
- `T-504`: independent all-state model, verified SDK bootstrap, origin/session trust, stale/re-entry/401/403/revocation, hidden-panel inertness, CSP/disclosure, keyboard/focus/44px targets, RTL/LTR and zoom; exactly one in-flow truthful footer in every state including loading/error/no-context.
- `T-505`: inventory reconciliation, four exact commands, evidence completeness, zero required skips, and final-preview identity/readiness gate.

## Browser/runtime rule

Before any future browser test, run the README probe: `command -v playwright`, `playwright --version`, `npm root -g`, then a bounded CommonJS Chromium launch using `/usr/local/lib/node_modules/@playwright/test/node_modules/playwright`, `headless: true`, `--no-sandbox`, a local `page.setContent`, and `finally { await browser.close(); }`. Only after a successful probe, serve/intercept the controller fixture at trusted `https://milgam.ylm.co.il`; abort all unfulfilled host/API traffic. Use the actual packaged SDK/GuestBridge and controller harness; never inject `SimplyVibeHostAdapter`, fake `ready()`, fake `executeCommand()`, tokens, or real tenant traffic.

## Execution/teardown

Run one command at a time with a per-command timeout, one browser worker, no parallel test processes, and `try/finally` teardown for browser/context/server/routes/listeners. Reset fixture state between cases. Stop and record the gate on an identity, trust-boundary, contract, or required-skip failure; do not turn unsupported into pass.
