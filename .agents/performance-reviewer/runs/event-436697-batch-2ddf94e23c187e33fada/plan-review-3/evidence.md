# Performance plan-review evidence

## Inputs and identity

- Shared plan revision 20 SHA-256: `0722eca69bb3addd120019e273f9959ca1ca72673f0a6b0c83cffadccd0dc5f9`.
- Shared task board revision 20 SHA-256: `eecf67bdc0f87f3acac3f82021175cf1f19ae81192dda5ecd9ec09c43db6a4dd`.
- Frozen request: `includeDescription=false`; handled action order is exactly `[583499]`.
- Cycle-3 remediation contains exactly `uat-plan-review-site-suite-xstate-module-missing-v1`, mapped to `T-407`.
- Accepted performance cycle-2 report resolved `perf:plan:three-dashboard-maxima-and-request-budgets-undefined:v1`; revision 20 retains that resolution.

## Current plan evidence

- `T-401` (`plan.md:60-74`) loads only the active dashboard, coalesces identical pending work, blocks hidden/no-context/denied effects, and defines zero automatic retries.
- `T-402` (`plan.md:76-84`) caps management at 8 requests/generation, concurrency 4, 8 pages and 10,000 rows/report, 5 MiB decoded aggregate, 500 categories/divisions, and 120 months; exact `N-management` must be registered.
- `T-403` (`plan.md:86-99`) caps equipment at 6 requests/generation, concurrency 4, 10 pages and 20,000 rows/report, 8 MiB decoded aggregate, 500 types/divisions, and 120 months; exact `N-equipment` is required.
- `T-404` (`plan.md:101-107`) caps approvals at 6 requests/generation, concurrency 4, 10 pages and 20,000 rows/report, 8 MiB decoded aggregate, 20,000 branches, 500 types, and 100,000 requirement cells; Navigate is single-flight.
- `T-405` (`plan.md:109-119`) applies <100 ms warmed mapping, <50 ms render, no app task >=50 ms, <=600 descendants, zero third-party executable requests, zero local-paging calls, exact registered-N accounting, and deterministic ten-activation accounting at registered maxima.
- `T-406` (`plan.md:121-128`) requires exactly one in-flow same-origin packaged footer in every state/dashboard, localized unavailable/preview output, controller-only timestamps, wrapping/bidi isolation, and zero network/auth dependency.
- `T-407` (`plan.md:130-145`) inventories all applicable extensions, preserves exact commands/results, requires maxima/burst tests on the eventual candidate, and blocks readiness on any failure or omission.

## Footer source evidence

- Builder reference requires Version, Last update, and Release date outside state-dependent content, preview `Not released`, unavailable fallback, controller stamping, and no authentication/API request.
- `site/index.html:42-53` contains one footer after all state-dependent content and loads same-origin packaged CSS/JS.
- `site/assets/release-footer.js:6-21` exact-allows only preview/production, validates the 12-character version and stamped UTC timestamps, and emits explicit preview/unreleased or unavailable output. Lines 24-40 update only three existing text values/labels and observe only language changes. There is no fetch or host-command path, so footer cost is constant DOM work and zero API calls in loading/error/no-context/content states.

## Complete test inventory

- Correct discovery from app root found 12 site `*.test.js`, 5 QC tests (1 JS, 4 MJS), 4 UAT MJS tests, and 1 controller-harness MJS test; no CJS or spec files.
- A first diagnostic was run from `site/` with relative roots `site/tests tests/qc tests/uat`; it failed with three `find: ... No such file or directory` messages. A related diagnostic incorrectly queried `./site/node_modules/xstate/package.json` from both the site and app roots and failed; corrected resolution found the hoisted package at `/workspace/src/apps/node_modules/xstate/package.json`, version `4.38.3`. These failed diagnostics are preserved and are not treated as passing evidence.
- Exact bounded remediation command: `cd /workspace/src/apps/milgam-dashboard/site && timeout 120s npm test`.
- Environment observed directly: Node.js v20.20.2 and npm 10.8.2. Package and lock declare exact `xstate` 4.38.3; Node resolves the hoisted installed dependency as 4.38.3; and the real `dashboard-machine.test.js` remained in the configured `tests/*.test.js` glob.
- Result: exit 0; 72 tests, 72 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; duration 392.445 ms. The XState lifecycle tests executed, so `uat-plan-review-site-suite-xstate-module-missing-v1` is not reproducible on the current revision.

## Scope limits

- This stage did not rerun QC, UAT, harness, or a browser preview. Revision 20 correctly requires all four complete commands on the eventual candidate and does not present accepted earlier results as fresh cycle-3 runs.
- Missing report contracts remain explicit decision gates, so exact registered N values and maximum-fixture runtime results remain implementation/preview evidence. No tenant, deployment, release, or controller-completion claim is made.
