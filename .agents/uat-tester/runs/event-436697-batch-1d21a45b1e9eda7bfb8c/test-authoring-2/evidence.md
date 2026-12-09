# UAT evidence

## Scope and workflows

The final UAT run covered T-501 through T-505 and frozen action order `[583618, 584366, 584470, 584539, 584565, 584658, 584665]`. It exercised authenticated entry, current events/equipment/native permit coverage, exact `Navigate {Url:"#/Permits/Dashboard"}`, RTL/LTR at 320/390/1440, no-context zero API traffic, recoverable HTTP errors, malformed/empty/schema-invalid/aborted analytical responses, pagination/high-volume mapping, footer invariants, accessibility, console/network/privacy checks, silent GuestBridge detach, held-command denial, session rotation, and fresh re-entry.

## Passed local evidence

- UAT: 50/50 passed. The real SDK/GuestBridge browser matrix passed 18/18 cells and the analytical negative cases passed 10/10.
- Controller harness: 2/2 passed. Old held commands produced zero navigation effects after silent detach; fresh re-entry rotated the generation and restored authorized behavior.
- The UAT-owned terminal model now asserts 500 as recoverable `stale`, but an authenticated 401 as terminal `revoked`, with sensitive `data` and `lastGoodData` cleared and retry effects blocked.
- Fresh browser evidence is in `evidence-final-rerun/evidence/browser-matrix/results.json`, `evidence-final-rerun/evidence/browser-negative/results.json`, and the six direction/viewport screenshots.

## Blocking evidence

The app-page QC browser case `tests/qc/app-page-revocation.test.mjs:32-96` delayed `CurrentEvents`, returned synthetic HTTP 401, and timed out waiting for the visible terminal authorization message `ההרשאה לתמונת המצב פגה`. This is the required observable trigger, not silent detach. The same QC run also had stale unit assertions in `tests/qc/current-batch-qc.test.mjs:109-118` and `tests/qc/remediation-cycle-2.test.mjs:43-54` expecting `stale` where the current state is `revoked`. The site suite has the equivalent stale expectation at `site/tests/current-snapshot.test.js:112`.

## Current-finding checks

- `uat-preview-observable-revocation-leaves-connecting-state-event436697-cycle1-attempt2-v1`: **reproduced locally / open**. The real intercepted in-flight 401 QC case does not expose the required terminal authorization text before re-entry.
- `simplyvibe-preview-authorization-revocation-generic-waiting-state-v1`: **reproduced locally / open**. The failed browser assertion is the concrete evidence that the UI remains without the required observable terminal state.
- `ui-preview-revocation-terminal-state-missing-v1`: **reproduced locally / open**. The same 390x844 real page case fails before the terminal revoked card/status assertion.
- `qc-preview-error-retry-touch-target-60x21-v1`: **not reproduced in local matrix**. The current QC/UAT responsive browser matrix passed its 44px control assertions; exact-preview verification remains deferred until the controller supplies a candidate.

No finding is closed on the basis of the silent detach: that case only asserted denied held-command effects and fresh re-entry, as required by action 584665.
