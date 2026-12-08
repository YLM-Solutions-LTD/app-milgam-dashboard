# Planning evidence

- Frozen inputs: `/workspace/.simplyvibe/input/pending-actions.json`, `/workspace/.simplyvibe/input/event.json`.
- Read-only shared board: `/workspace/src/apps/milgam-dashboard/.agents/shared/plan.md`, `tasks.json`.
- Harness contract: `/workspace/.simplyvibe/input/controller-host-harness/README.md`.
- Footer contract/assets: `/home/codex/.codex/skills/simplylog-mini-app-builder/references/release-footer.md` and `assets/release-footer.{html,css,js}`.
- Current inventory discovery: 12 site `*.test.js`; 6 root QC (`2 *.test.js`, `4 *.test.mjs`); 5 root UAT `*.test.mjs`; 1 harness `*.test.mjs`; no `*.test.cjs` or `*.spec.{js,mjs,cjs}`.
- Exact preview identity, browser screenshots, delivered headers/digests, tenant permissions, and stamped release metadata were not supplied. They are unavailable and remain open later-stage evidence requirements.
- No test suites, browser checks, or harness checks were run in planning. No executable test was authored. Historical prior reports, including XState resolution failures and SDK bootstrap observations, are retained as open requirements rather than closure evidence.

## Process-attempt-2 reconciliation

- Source inspection confirms the app currently loads the packaged `xstate-4.38.3.js` and `simplyvibe-client.js` assets and routes host connection through `createHostBootstrap`; this is source evidence only, not proof of exact-preview runtime behavior. The harness contract still requires real SDK/GuestBridge readiness, session rotation, revocation, and Navigate checks with no injected adapter or fake lifecycle.
- The exact future execution protocol is serial and bounded: one browser/context, one viewport/direction case, deterministic fixture ID, explicit timeout/teardown, all host/API traffic fulfilled locally through the corrected trusted fixture origin, non-fixture traffic aborted, exact preview static assets permitted only when supplied, and console/pageerror/network/host-command logs captured.
- Required viewport matrix is 320×844, 390×844, 768×1024, and 1440×900 in both LTR and RTL; accessibility includes keyboard/focus/semantic names/contrast/44px targets/200% zoom; performance includes request count/concurrency/payload, DOM descendants, render/long-task thresholds, and repeated activation accounting. Every state must assert one truthful in-flow footer with Version, Last update, and Release date; malformed metadata is Unavailable and preview is Preview/Not released.
