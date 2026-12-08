# UAT tester preview-review report

Verdict: reject

Scope: exact controller-supplied preview `https://af3639ff.app-milgam-dashboard.pages.dev`, supplied PR head `03c47862e320c73db39d3f714007eea7231ba49f`, cycle 1, attempt 2. This is a role verdict only; controller completion and release authorization are not claimed.

Task traceability: T-501, T-502, T-503, T-504, T-505.

The fresh real-SDK/GuestBridge run completed 23/23 executable records. The 18-cell RTL/LTR and viewport/state matrix, no-context isolation, native permit GET/indicator path, ready-state request/response checks, truthful footer, accessibility snapshots, responsive overflow checks, silent-detach held-command denial, and generation-2 re-entry were exercised against synthetic intercepted fixtures. The exact preview runtime stamp `03c47862e320` matches the supplied head prefix; the full SHA was not exposed by preview headers.

The preview is rejected because observable in-flight authorization revocation still leaves the app in a connecting/loading state. In `UAT-PREVIEW-AUTH-INFLIGHT-403-01`, delayed `POST /api/Entity/MilgamDashboardCurrentEvents/Search` returned the expected 403. The UI displayed the expiry message and disabled controls, but also displayed `מתחבר ל-SimplyLog` and `ממתין להקשר מארח מאומת לפני טעינת נתונים.` The plan requires a distinct terminal revoked state with connected/loading labels removed, sensitive data cleared, commands disabled, and old-generation work stopped. The expected browser `Failed to load resource` 403 message is classified as the deliberate stimulus, not as an additional finding.

## Finding

- Fingerprint: `uat-preview-observable-revocation-leaves-connecting-state-event436697-cycle1-attempt2-v1`
- Severity: high
- Confidence: high
- Task IDs: T-501, T-504, T-505
- Evidence: `evidence/observations.json` → `UAT-PREVIEW-AUTH-INFLIGHT-403-01.observation`
- Reproduction: run the fresh attempt-2 harness with the delayed in-flight 403 fixture; after the response, inspect the visible connection/state region before re-entry.

Limitations: synthetic fixtures prove browser behavior and host lifecycle handling, not real tenant permissions or production data. Preview identity is bound to the supplied URL and head prefix/runtime stamp, but the full SHA is not emitted by the preview response. No source, tests, provider, deployment, Git, or lifecycle state was modified.
