# UAT test-authoring attempt 2 start

- Batch: `event-436697-batch-5a6e325840280d32c0d0`
- App: `milgam-dashboard`
- Stage: `test-authoring`, cycle 1
- Role: `uat-tester`
- Local preview URL/SHA: intentionally absent; deferred to `preview-review`
- Writable scope: this run folder and `/workspace/src/apps/milgam-dashboard/tests/uat`
- Inputs to be read-only: shared plan/tasks, frozen event/action inputs, prior reports, app source, and harness fixtures
- Execution policy: synthetic postMessage/API fixtures, controller real-SDK host harness, bounded browser checks, guaranteed teardown
