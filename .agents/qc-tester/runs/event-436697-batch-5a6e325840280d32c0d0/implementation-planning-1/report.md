# QC report

Role: `qc-tester`  
Verdict: `approve`  
Stage: implementation-planning / cycle 1  
Batch: `event-436697-batch-5a6e325840280d32c0d0`  
Tasks: T-501, T-502, T-503, T-504, T-505

The implementation plan is QC-approvable with the findings below carried as implementation/test-authoring requirements. No execution or passing claim is made. The future preview URL/SHA is absent and correctly deferred; it must be supplied and verified before preview-review.

Findings:

1. `obsolete-legacy-permit-transport-assertions-cycle2` — high confidence, high severity, T-501/T-503/T-505. Current source and accepted prior reports show legacy `MilgamDashboardCurrentPermits`/`ValidCount`/`OverdueCount` mapping and fixture assertions, while the frozen plan requires native `GET /api/EventStatistics/permitsDashboard` with reconciled series. Reproduce by running the site/QC/UAT inventories after implementation; replace stale assertions and keep `tests/permit-fixture.mjs` read-only.
2. `qc-403-equipment-id-detail-assertion-v1` — high confidence, high severity, T-502/T-505. Keep QC and UAT aligned to validated names or localized unknown; raw `EquipmentTypeId` must never be displayed. Exercise named/unnamed, duplicate/conflict, invalid-date, missing-field, and incomplete-population fixtures.
3. `milgam-implementer-verified-sdk-bootstrap-gap-v1` — high confidence, high severity, T-501/T-504/T-505. Later execution must prove packaged real SDK/GuestBridge readiness, rotation, disposal, revocation, and exact Navigate through the supplied harness; no fake adapter or tenant traffic.
4. `milgam-implementer-contract-gates-equipment-approval-v1` — high confidence, high severity, T-502/T-503/T-505. Missing, malformed, contradictory, or non-reconciling contracts must fail closed to honest unavailable/recoverable states without partial charts or fabricated zeros.
5. `performance-plan-equipment-approval-performance-budgets-undefined-v1` — high confidence, medium severity, T-501–T-505. Register numeric maxima and high-volume cases before classifying request, bytes, concurrency, render, DOM, long-task, footer, and lifecycle-burst measurements.
6. `qc-app-rendered-browser-matrix-unavailable-local-v1` — high confidence, high severity, T-504/T-505. Prior accepted evidence records the required local rendered matrix as unavailable. Test-authoring must use installed Playwright and the real-SDK host harness to collect all required viewports, directions, states, accessibility, visual, console/network, and performance evidence; unavailable required local checks block that gate.
7. `qc-preview-identity-unavailable-cycle2` — high confidence, high severity, T-501/T-505. No future preview identity is available in planning. Defer only; at preview-review require exact controller-supplied URL/identity, candidate/SHA binding, runtime/asset stamp, timestamp, and identity-bound evidence. Local approval cannot substitute.

Action acknowledgement: 583618, 584366, 584470, 584539, 584565. Action 584566 is excluded.
