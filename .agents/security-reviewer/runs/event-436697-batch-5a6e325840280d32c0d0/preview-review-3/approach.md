# Security preview-review approach

- Scope: `T-501`–`T-505`, exact preview `https://653a70f2.app-milgam-dashboard.pages.dev`, supplied PR head `6b804cdc7ec357f59b3cefa666f0e66d6882064c`.
- Inputs read-only: shared plan/tasks, `remediation-cycle-3.json`, `pending-actions.json`, accepted prior reports, harness README, and current `site/` source.
- Runtime: Playwright 1.55.0 / Chromium, fresh browser contexts, fresh `/tmp` output, list reporter probe. The controller-owned GuestBridge/host fixture was embedded unchanged; API routes were fulfilled locally with synthetic JSON or synthetic 403 responses. No real tenant token or lifecycle API was used.
- Scenarios: exact identity binding; ready; 403/revoked authorization; direct/no-context; hostile analytical labels; API destination and Authorization-header confinement; held Navigate revocation; singular footer in ready/error/no-context.
- No app, test, shared artifact, provider, Git, deployment, or lifecycle state was modified.
