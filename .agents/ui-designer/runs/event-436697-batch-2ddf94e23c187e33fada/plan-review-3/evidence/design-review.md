# UI design review evidence — revision 20

## Current-cycle verdict

No reproducible UI-plan defect remains across `T-401`–`T-407`. Plan line 72 and task-board `T-401` require 320×844, 390×844, and 1440×900 in RTL/LTR without page-level horizontal scrolling and explicitly allow normal vertical scrolling. This is consistent with the packaged release footer's in-flow behavior.

## Task review

- `T-401`: semantic Hebrew-first three-view navigation, arrow-key behavior, visible focus, 44px targets, isolated generations, and all host/data states are explicit. Responsive directionality and natural vertical flow are testable.
- `T-402`: management values require period/unit, distinguish unavailable from zero, reconcile before commit, and pair charts with accessible text/table equivalents and complete bounded disclosure.
- `T-403`: equipment classifications and date boundaries are decision-gated rather than visually fabricated; type/division/month views have atomic failure, reconciliation, and complete responsive disclosure.
- `T-404`: approvals denominators/status precedence are gated; coverage and composition remain accessible, and permit navigation is user-activated through the verified bridge only.
- `T-405`: localized recoverable/terminal/stale states, inert untrusted labels, strict-CSP-safe same-origin assets, atomic rendering, maximum-fixture DOM/timing budgets, and lifecycle effects are measurable.
- `T-406`: exactly one packaged footer follows state-dependent content, remains present in loading/error/no-context/empty/stale/ready views, wraps with bidi isolation, and uses only controller-stamped Git/source/publication metadata. Preview says Preview / Not released; invalid or missing values say Unavailable. No viewer, refresh, event, or fabricated time is allowed.
- `T-407`: the full extension-aware inventory, required viewports/directions, keyboard/focus/zoom/overflow, all states, footer variants, actual SDK fixture, CSP, performance, disclosure, and Navigate behavior are explicit release gates.

## Remediation fingerprint

`uat-plan-review-site-suite-xstate-module-missing-v1` is not reproducible on the current tree. Fresh command `cd site && timeout 120s npm test` exited 0 with 72/72 passing, 0 failed, 0 skipped. `site/package.json:10` declares `xstate` 4.38.3, `site/package-lock.json:11,14-17` locks it, and `site/tests/dashboard-machine.test.js:3` imports the real package. `T-407` retains a complete-candidate dependency and suite gate.

## ImageGen evidence

`three-dashboard-responsive-flow-reference-v2.png` (SHA-256 `d127f9f6e33c6627eee4b0e3dfee356faf7da47d7326c1a2ac7f2f48145e6db4`) illustrates desktop RTL ready, 390px RTL loading/stale, and 320px LTR no-context/error compositions with visible focus and an in-flow footer. Generated labels, values, and timestamps are illustrative only and must not be treated as runtime metadata. The written plan and packaged footer assets are normative.
