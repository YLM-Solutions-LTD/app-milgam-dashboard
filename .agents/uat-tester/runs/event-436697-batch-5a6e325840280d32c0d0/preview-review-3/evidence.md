# Evidence summary

- Exact preview response: HTTP 200; served footer runtime stamp `6b804cdc7ec3 (תצוגה מקדימה)` matches the supplied head prefix `6b804cdc7ec3`. Response headers exposed no full SHA; identity binding is recorded from controller-supplied head plus served runtime stamp, not invented from synthetic fixtures.
- Matrix: 18/18 pass across ready, recoverable-error, and loading × RTL/LTR × 320×844, 390×844, and 1440×900. Ready cells had 0 console/page errors, non-empty `application/json` bodies, and integer `Items`/`TotalCount` analytical envelopes. Each ready cell emitted exactly one `Navigate { Url: "#/Permits/Dashboard" }`.
- No-context: pass; direct preview showed host-waiting UI, one footer, and zero API requests.
- Error cases: expected 500 and 403 responses were observed with visible recovery/authorization states and no privileged command effects. Expected browser Failed-to-load-resource messages are recorded as stimuli.
- Lifecycle: revoke during delayed requests produced no additional requests/effects; controls were disabled; re-entry rotated to generation 2 and returned fresh data. Finding: immediately after revoke the UI remained `טוען תקופות זמינות` / `טוען תמונת מצב נוכחית…` while the header still said `מחובר ל-SimplyLog`, with no explicit revoked/authorization terminal state.
- Abort case: category abort produced the expected recoverable network state. The exact category endpoint and the resulting division/summary cancellation/empty-body logs are recorded in `evidence/observations.json` and classified as the injected abort cascade, not hidden.
- Every tested loading/error/no-context/ready state had exactly one in-flow footer. Footer values were `6b804cdc7ec3 (תצוגה מקדימה)`, `8.12.2026, 19:35`, and `טרם פורסם`.
- Browser artifacts are under the fresh temporary directory recorded in `evidence/observations.json`; durable evidence is only in this current run directory.

Prior accepted local report remains separate: test-authoring cycle 3 recorded site 74/74, QC 67/67, UAT 49/49, controller harness 2/2, app matrix 18/18, and analytical negatives 10/10. Local approval was not used as preview approval.
