# Implementer memory — event-436697-batch-1d21a45b1e9eda7bfb8c

- Role: implementer; browser-only changes are limited to `site/` and this implementer home.
- Shared plan revision: 13. Current cycle: 3, attempt 1.
- Frozen handled action IDs, exact order: `[583618,584366,584470,584539,584565,584658,584665]`.
- Current owned remediation: update the obsolete terminal 401/403 assertion in `site/tests/current-snapshot.test.js` to terminal `revoked` with `data` and `lastGoodData` cleared; preserve retry-blocking and recoverable-500 retention coverage.
- Preserve exact trusted origin `https://milgam.ylm.co.il`, real packaged SimplyVibeClient/GuestBridge, events/equipment POST Search bodies `{}`, and permits GET `/api/EventStatistics/permitsDashboard`.
- Observable terminal revocation is proven only by a real authorization event or in-flight 401/403. Silent detach has no guest signal and remains a denied-held-command/re-entry scenario.
- Exact preview URL/candidate binding, tenant verification, deployment, release approval, and controller completion are deferred and unclaimed.

## Cycle 3 attempt 1 result

- Changed only `site/tests/current-snapshot.test.js`: the 401/403 assertion now expects `revoked`, `data === null`, and `lastGoodData === null`; retry blocking remains asserted.
- Site suite passed 74/74; QC passed 69/69; controller harness passed 2/2.
- UAT passed 49/50. The single failure is the role-owned stale plan-revision assertion in `tests/uat/batch-traceability.uat.test.mjs:16` (`12` expected vs approved revision `13`); it was not edited.
- Evidence is under `runs/event-436697-batch-1d21a45b1e9eda7bfb8c/implementation-3/`.
