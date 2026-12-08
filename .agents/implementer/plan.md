# Implementation plan — event-436697-batch-5a6e325840280d32c0d0

Frozen actions, in order: `583618`, `584366`, `584470`, `584539`, `584565`.

Tasks: T-501 through T-505.

1. Reconcile the frozen revision-9 board and cycle-2 fingerprints, keeping POST `{}` for current events/equipment, native permit GET, exact `https://milgam.ylm.co.il`, and `#/Permits/Dashboard` static.
2. Audit and, where needed, patch only `site/` so the packaged real `SimplyVibeClient` is the sole host transport, host context/API validation is fail-closed, native permit mapping is strict and reconciled, equipment names never leak raw IDs, and stale/terminal lifecycle guards remain generation-safe.
3. Preserve the packaged release-footer assets and ensure all states expose Version/Last update/Release date from trusted stamped metadata only; preview values remain Preview/Not released and malformed metadata remains Unavailable.
4. Rediscover every supported test/spec extension, inspect suite artifact overrides, run the four exact commands sequentially with fresh evidence/artifact directories and bounded one-worker browser settings, then run the required Playwright probes and real controller harness.
5. Create a local app-page Playwright matrix using the packaged site and real SDK/GuestBridge with synthetic intercepted host/API traffic if bindable; record exact launch/bind failures if not. Report obsolete app-root assertions/replacements, exact findings dispositions, deferred preview identity, performance maxima, and no deployment/tenant verification.
# Implementation plan — event-436697-batch-5a6e325840280d32c0d0 / cycle 3 / attempt 1

Scope: implement the controller-approved T-501–T-505 work in browser-only `site/` files. Shared/controller inputs and other role homes remain read-only. Frozen action order is `[583618, 584366, 584470, 584539, 584565]`; handled actions exclude `584566`.

1. Reconcile the current source with the cycle-3 findings and task board. Preserve the exact trusted origin `https://milgam.ylm.co.il`, native navigation `#/Permits/Dashboard`, native GET `/api/EventStatistics/permitsDashboard`, event/equipment POST `{}` contracts, packaged real SDK/GuestBridge, and release footer.
2. Trace analytical category and closure requests through the API client, mappers, state machine, and render path. Ensure deterministic non-empty `application/json` Items/TotalCount envelopes are accepted by the app-page fixture path while malformed, empty, schema-invalid, HTTP-error, and aborted responses remain recoverable failures.
3. Implement only source changes under `site/`, preserving strict host/token/origin checks, generation/revocation guards, RTL/LTR behavior, accessibility, and footer-in-all-states behavior. Do not edit tests/qc, tests/uat, shared fixtures, controller artifacts, or deployment state.
4. Rediscover all configured test/spec files immediately before execution. Run the exact site, QC, UAT, and controller host-harness commands sequentially with fresh artifact directories, one bounded browser worker where applicable, explicit environment overrides, and guaranteed teardown. Record exact commands and truthful results; no failed/unsupported check is reported as passed.
5. Produce run evidence and a structured role report mapping T-501–T-505, the three cycle-3 fingerprints, frozen action IDs, changed files, and any deferred preview/performance/tenant findings. Final verdict is advisory only; controller completion/release remains unclaimed.
