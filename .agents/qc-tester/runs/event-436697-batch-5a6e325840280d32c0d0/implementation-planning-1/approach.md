# QC planning approach

Scope: implementation-planning, cycle 1, controller batch `event-436697-batch-5a6e325840280d32c0d0`, app `milgam-dashboard`.

The plan is accepted for implementation with findings. This is a design/readiness review only: no repository tests, browser checks, source edits, deployment, preview access, lifecycle/provider calls, or release approval were performed.

The later test-authoring gate must use the packaged real SimplyVibeClient/GuestBridge from the controller host harness, locally intercepted synthetic host/API fixtures, and no fake adapter or tenant traffic. It must rediscover `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` immediately before running the four exact sequential commands in the shared plan.

Preview identity is intentionally deferred: absence of a future preview URL/SHA is not a planning-stage blocker, but preview review must reject an absent, mismatched, stale, or unbound identity.
