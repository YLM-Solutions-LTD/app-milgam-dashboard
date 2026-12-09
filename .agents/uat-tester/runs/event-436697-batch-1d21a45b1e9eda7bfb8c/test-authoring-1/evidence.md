# UAT test-authoring evidence

Run root: `/workspace/src/apps/milgam-dashboard/.agents/uat-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/test-authoring-1/`.

- Site package: 74 passed, 0 failed, 0 skipped. Cwd `/workspace/src/apps/milgam-dashboard/site`; command `npm test`.
- App QC: 69 passed, 0 failed, 0 skipped. Cwd `/workspace/src/apps/milgam-dashboard`; command `node --test --test-concurrency=1 tests/qc`.
- App UAT: 50 passed, 0 failed, 0 skipped. Cwd `/workspace/src/apps/milgam-dashboard`; command `UAT_RUN_DIR=/workspace/src/apps/milgam-dashboard/.agents/uat-tester/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/test-authoring-1 timeout 300s node --test --test-concurrency=1 tests/uat`.
- Controller real-SDK harness: 2 passed, 0 failed, 0 skipped. Cwd `/workspace/.simplyvibe/input/controller-host-harness`; command `node --test --test-concurrency=1 host-fixture.test.mjs`.

Total corrected local gates: 195 passed, 0 failed, 0 unsupported, 0 skipped. The app-page UAT browser runner covered 18/18 ready/recoverable-error/no-context cells across RTL/LTR and 320x844, 390x844, 1440x900, plus 10/10 analytical negative cases. It used the packaged real SDK/GuestBridge, synthetic postMessage context, intercepted synthetic APIs, accessibility snapshots, console/network capture, screenshots, DOM/long-task measurements, one browser worker, bounded timeouts, and teardown.

Coverage includes trusted lifecycle and exact Navigate, hostile context fail-closed, native permit GET mapping and event/equipment POST `{}` contracts, API negative states, silent-detach held-command denial, re-entry/generation isolation, footer and accessibility/responsive checks, privacy/disclosure, and performance evidence. Expected browser resource failures for deliberately injected HTTP errors were classified as stimuli only when the exact request/status and visible recovery state were asserted. Ready cases remained console/network clean.

Exact preview URL/SHA, candidate binding, runtime/asset stamp, and capture timestamp are deferred to controller-owned preview-review. This is local test-authoring readiness, not preview or release approval.
