# QC implementation-planning approach

## Scope and constraints

Review the exact frozen action order `[583618, 584366, 584470]` and only structure tasks T-501–T-505. The review-only input for 583618 is PR #11 commit `c807806975335af852890390c985f9fd1e8a3f04`; no substitute head, production asset, merge, deployment, lifecycle call, or release approval is valid. 584366 acknowledges report `26545` without adding scope. 584470 is limited to the comment-driven equipment names/explanations/graphs and trustworthy approval missing/expired counts.

No executable tests or application changes are made in this planning stage. Later checks must use deterministic synthetic fixtures with all host/API traffic intercepted at `https://milgam.ylm.co.il/controller-host-fixture/`, the actual packaged SimplyVibeClient and GuestBridge, and no real tenant request or token. Browser work is serial and bounded: one browser/context at a time, one viewport/direction case at a time, with per-case timeout and teardown.

## Evidence and release gate

Record exact preview URL, requested commit, delivered asset digest/headers, browser/version, viewport, direction, locale/timezone, fixture ID, console/page errors, network/host-command log, screenshots, and actual expected-versus-observed result. Exact preview evidence is currently unavailable and is an open test-authoring/review requirement.

Use the packaged builder footer reference/assets at `/home/codex/.codex/skills/simplylog-mini-app-builder/references/release-footer.md` and `assets/release-footer.{html,css,js}` as normative. Assert one in-flow semantic footer in every state and viewport with Version, Last update, Release date; preview is `12-char head (Preview)` and `Not released`, invalid/missing metadata is `Unavailable`, production release date is frozen metadata, and no runtime/API/host-command effect occurs.

## Inventory and exact later commands

Immediately before execution discover all `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` with `rg --files`, including site, root QC/UAT, and harness. The current read-only discovery is 12 site JS, 6 QC (2 JS/4 MJS), 5 UAT MJS, 1 harness MJS, zero CJS/spec. Run exactly, serially:

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
node --test tests/qc/*.test.js tests/qc/*.test.mjs
node --test tests/uat/*.test.mjs
node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

Planning ran none of these suites. Any omitted file/extension, skip, baseline failure, unresolved API contract, unavailable exact preview, or failed lifecycle/visual gate blocks readiness. Historical XState module-resolution failure and the known global adapter/absent SDK bootstrap seam remain open requirements.
