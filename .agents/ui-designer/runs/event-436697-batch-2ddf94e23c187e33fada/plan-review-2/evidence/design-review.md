# UI design review evidence — revision 17

## Frozen scope

- Frozen request: `includeDescription=false`; exact action order is `[583499]`.
- Shared revision: plan/tasks revision 17; reviewed task IDs are `T-401` through `T-407`.
- `/workspace/.simplyvibe/input/remediation-cycle-2.json` is absent. The three accepted current-batch fingerprints were taken from the accepted cycle-1 reports and reconciled below. No missing-manifest product finding was invented.
- The sanitized input contains no referenced new workbook or last-three-tab design. Revision 17 correctly refuses to fabricate unseen layouts, formulas, fields, or report contracts (`plan.md:10-20`).

## Task-by-task UI disposition

- `T-401`: sufficient. `plan.md:54-68` requires a Hebrew-first semantic tab/route pattern, arrow keys, visible focus, selected state, one heading per panel, 44px targets, logical RTL/LTR, isolated generations, all required runtime states, and 320×844/390×844/1440×900 coverage. Implementer must use horizontal-overflow-free responsive flow; ordinary vertical document scrolling remains acceptable for complete content.
- `T-402`: sufficient. `plan.md:70-78` covers all requested management metrics, explicit definitions and report gates, period/unit and unavailable semantics, reconciliation before display, accessible chart tables, and deterministic complete disclosure.
- `T-403`: sufficient. `plan.md:80-93` covers equipment KPIs and type/division/month views, explicit boundary/precedence/unknown rules, exact-once classification, reconciliation, bounded complete disclosure, and dataset-level failure rather than silent truncation.
- `T-404`: sufficient. `plan.md:95-101` covers approvals KPIs/status/type composition, denominator and boundary gates, bridge-only activated Navigate behavior, and complete bounded data. Its status categories require text/icon/pattern labels in addition to color under the baseline.
- `T-405`: sufficient. `plan.md:103-113` requires bounded localized error guidance, terminal/stale behavior, atomic validation, strict-CSP-compatible rendering, inert API-controlled labels, hard maximum-fixture UI budgets, and no stale generation commit. These are concrete enough for implementation and exact-preview UI verification.
- `T-406`: sufficient and matches the builder reference/assets. `plan.md:115-122` requires exactly one unchanged same-origin packaged footer after state content; Version, Last update, and Release date remain visible in every dashboard and host-waiting/loading/no-context/empty/error/stale/ready state; preview says Preview and Not released; invalid metadata is unavailable; only trusted workflow stamps Git/source/publication values; viewer/open/refresh/event/data time substitution is prohibited; the footer is in-flow, wrapping, bidi-isolated, and network/auth independent.
- `T-407`: sufficient as a future verification gate. `plan.md:124-139` preserves the complete JS/MJS/CJS/spec inventory and exact commands, all states/directions/viewports, keyboard/focus/zoom/overflow/CSP, footer variants, actual intercepted SDK/GuestBridge, external-traffic abort, and exact-preview version binding through the release gate. It explicitly preserves the current 60/61 site-suite failure and forbids readiness until XState 4.38.3 is restored and every suite passes.

## Current fingerprint reconciliation

1. `perf:plan:three-dashboard-maxima-and-request-budgets-undefined:v1` — fixed in the current revision. `plan.md:68,76,86,101,109,113,126-137` supplies dashboard-specific request/page/row/byte/cardinality ceilings, peak concurrency 4, registered exact N counts, single-flight behavior, zero automatic retries, zero local-paging calls, representative maximum timing/DOM budgets, and ten-activation accounting.
2. `simplyvibe:plan:trust-boundary-negative-acceptance-coverage:v1` — fixed in the current revision. `plan.md:111-112,135-137` explicitly rejects wrong parent/source/origin/API destination/session and late replies, requires zero effects for malformed/direct/fallback/rejected states, and makes hostile labels inert. These requirements preserve current source controls referenced by the accepted security report.
3. `uat-plan-review-site-suite-xstate-module-missing-v1` — still reproducible as a required workflow failure, but specifically and verifiably planned. Current `site/package.json:10` and `site/package-lock.json:11-16` declare XState 4.38.3, `site/tests/dashboard-machine.test.js:3` imports it, and `site/node_modules/xstate` is absent. `plan.md:126-139` requires restoration from the declared contract and complete reruns without omitting the test or extension. This is not a revision-17 UI-plan defect, but the stage cannot claim approval/readiness while the required workflow remains failed.

## ImageGen design evidence and normative specification

- Fresh reference: `evidence/three-dashboard-all-state-responsive-reference.png`; SHA-256 `6d7e7c2aebf9051cdae91fd3adc0ac4a867e16b075f04426928f40a5bdb9cf16`.
- The sheet demonstrates a desktop ready hierarchy and narrow loading/stale and no-context/error layouts with persistent in-flow footer, responsive stacking, selected/focused tabs, large targets, charts plus textual summaries, and non-overlay recovery controls.
- Generated pixels are non-normative. Implement the plan and packaged footer exactly: Arial/sans-serif; primary `#1e6bd6`; named font weights; live localized text; no invented values/timestamps; exact builder footer markup/JS/CSS; Preview/Not released or unavailable metadata; one footer only. The image's illustrative metrics, labels, icons, phone chrome/time, version value, and any imperfect Hebrew typography are placeholders and must not enter runtime source.

## Verdict rationale

No stable UI-plan defect is present in revision 17. Nevertheless, the controller instruction forbids an approval/readiness claim while a required workflow fails. The accepted and currently corroborated missing-XState suite failure therefore makes this role verdict `reject` for the stage, without misclassifying it as a new UI finding. Exact-preview UI behavior, tenant authorization, implementation completeness, deployment, release, and controller completion remain unclaimed.

