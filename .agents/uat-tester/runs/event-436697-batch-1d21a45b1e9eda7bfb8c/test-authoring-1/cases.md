# UAT cases

| Case | Tasks | Coverage |
|---|---|---|
| UAT-BROWSER-001 | T-501..T-505 | Trusted real-SDK host entry, native event/equipment/permit contracts, analytical ready state, RTL/LTR at 320x844, 390x844, 1440x900, singular footer, accessibility, overflow and performance. |
| UAT-BROWSER-002 | T-501, T-503..T-505 | Expected synthetic 500, empty, malformed, schema-invalid, and aborted analytical responses; assert route/status, recoverable non-ready state, footer, and expected error classification. |
| UAT-BROWSER-003 | T-501, T-504, T-505 | No host context; assert host-waiting UI, zero API calls, footer, accessibility and performance. |
| UAT-NATIVE-001 | T-501, T-503, T-505 | Native GET `/api/EventStatistics/permitsDashboard`, exact `{}` POST bodies, count reconciliation, malformed/contradictory rejection, and no obsolete CurrentPermits route. |
| UAT-LIFECYCLE-001 | T-501, T-504, T-505 | Real-context revocation/401/403 handling, held-command denial after silent detach, stale generation rejection, cancellation, and fresh re-entry. |
| UAT-FOOTER-001 | T-504, T-505 | One truthful Version/Last update/Release date footer in loading/error/no-context/ready and both directions; malformed metadata unavailable and no effects. |
