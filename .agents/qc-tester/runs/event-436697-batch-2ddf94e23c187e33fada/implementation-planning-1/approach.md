# QC implementation-planning approach

- Scope: shared plan revision 20, frozen action `583499`, structure tasks `T-401` through `T-407`; Description excluded because `includeDescription=false`.
- Planning only: no app/test edits and no browser or full-suite execution. Existing defects and missing contracts are implementation/test-authoring requirements.
- Later execution uses the actual packaged SimplyVibe SDK and controller GuestBridge at fully intercepted `https://milgam.ylm.co.il/controller-host-fixture/`; real host/API traffic is aborted and no fake adapter/readiness is permitted.
- Candidate verification must rediscover all test/spec JS/MJS/CJS files, run suites serially with bounds, and preserve failures, totals, skips, environment, exact preview identity, console/network traces, screenshots, and measurements.

