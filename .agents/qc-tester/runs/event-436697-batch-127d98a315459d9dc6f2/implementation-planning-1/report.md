# QC implementation-planning report

Verdict: `approve_with_findings`

Batch: `event-436697-batch-127d98a315459d9dc6f2`  
App: `milgam-dashboard`  
Stage/cycle/attempt: `implementation-planning / 1 / 1`

Task IDs: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`  
Handled action IDs, exact order: `583618`, `584366`, `584470`, `584539`

The QC plan covers functional, failure/recovery, lifecycle/trust, responsive RTL/LTR, accessibility, visual/footer, performance, inventory, and exact-preview identity gates. It records the required future commands, packaged-browser runtime probe, actual SDK/GuestBridge interception, bounded sequential execution, teardown, and evidence contract. No source/shared artifact was modified and no suite/browser/preview/lifecycle/provider action was run.

Stable findings carried forward as future implementation/test work:

- `uat-403-equipment-breakdown-raw-id-expectation-v1` — high; `T-502`, `T-505`; revise stale UAT raw-ID expectation to validated name/localized unknown.
- `qc-403-equipment-id-detail-assertion-v1` — high; `T-502`, `T-505`; align QC/UAT and prove no raw ID leakage.
- `milgam-implementer-verified-sdk-bootstrap-gap-v1` — high; `T-501`, `T-504`, `T-505`; package/instantiate verified SDK/GuestBridge, no global adapter/fake lifecycle.
- `milgam-implementer-contract-gates-equipment-approval-v1` — high; `T-502`, `T-503`, `T-505`; missing/unconfirmed fields or endpoints remain unavailable/error blockers.
- `performance-plan-equipment-approval-performance-budgets-undefined-v1` — medium; `T-502`, `T-503`, `T-504`, `T-505`; controller-approved numeric maxima and volume cases are required before performance judgment.
- `qc-preview-identity-unavailable-cycle2` — high, deferred to final preview review; `T-501`, `T-504`, `T-505`; no readiness claim without exact new candidate identity and binding.

The release footer requirement applies to loading/error/no-context/unavailable too: use trusted stamped metadata, `Preview`/`Not released` or `Unavailable`, never current time. Missing evidence or required role approval blocks readiness; controller owns release/deployment/action completion.
