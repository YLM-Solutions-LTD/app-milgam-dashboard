# Planner memory

- Batch: `event-436697-batch-1d21a45b1e9eda7bfb8c`; app: `milgam-dashboard`; stage: planning; cycle 1; attempt 1.
- Shared plan revision target: 11. Frozen action order is 583618, 584366, 584470, 584539, 584565, 584658, 584665.
- Latest revisions supersede historical PR #11 review identity and stale permit-search requirements. Keep static trusted origin `https://milgam.ylm.co.il` and native route `#/Permits/Dashboard`; runtime messages cannot redefine them.
- Native permit documentation is product evidence, not proof of deployed behavior. Local synthetic fixtures and exact-candidate preview evidence remain distinct.
- 584665 qualifies revocation evidence: silent detach alone is unobservable; require an actual authorization-revoked event or in-flight 401/403 for terminal-state assertions, while retaining denied held-command and re-entry checks.
- Required budgets: <=8 simultaneous API requests; no calls before trusted context or after revocation; endpoint single-flight; <=10 MiB and 10,000 rows per endpoint with explicit limit errors; 10,000-row synthetic equipment/analytics cases; <=2,000 live DOM nodes; <=2,000 ms post-final-response render; no main-thread task >250 ms.
- No credentials, tokens, signed URLs, raw event/action text, deployment, Git, lifecycle/provider calls, application edits, or test execution performed.
- Current run: remediation-planning cycle 3 for batch `event-436697-batch-1d21a45b1e9eda7bfb8c`; plan revision 13 adds current fingerprint `qc-configured-terminal-revocation-expectations-stale-event436697-cycle2-v1` from `site/tests/current-snapshot.test.js:112-126`. The site-owned assertion must expect terminal revoked with data/lastGoodData cleared while retaining retry-blocking and recoverable-500 retention; QC/UAT do not own it.
- No credentials, tokens, signed URLs, raw event/action text, deployment, Git, lifecycle/provider calls, application edits, test execution, preview verification, or controller transition performed.
