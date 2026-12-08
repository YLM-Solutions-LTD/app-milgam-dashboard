# Traceable UAT cases

| Case | Tasks | Workflow and observable acceptance |
|---|---|---|
| UAT-501-503-505-native-entry | T-501, T-503, T-505 | Bound synthetic host context loads exactly two `{}` POST searches plus native permit `GET /api/EventStatistics/permitsDashboard`; renders reconciled denominator/status buckets and never requests legacy CurrentPermits. |
| UAT-503-contract-errors | T-503 | A keyed value with omitted `Value` maps to zero only when the complete series remains valid; missing/malformed/contradictory date, denominator, or series rejects as unavailable/error rather than fabricating zero. |
| UAT-501-503-504-auth | T-501, T-503, T-504 | Native 401/403 and explicit revocation terminate the bound generation; no subsequent fetch or privileged effect is allowed. |
| UAT-502-504-505-recovery | T-502, T-504, T-505 | A newer refresh aborts superseded work; stale completion cannot replace last-good named equipment/permit data, and recoverable failure retains it. |

All fixtures are synthetic and disposable. Browser/SDK lifecycle and exact Navigate behavior are independently exercised by the controller-owned real-SDK harness command; future exact-preview identity and rendered release review remain deferred.
