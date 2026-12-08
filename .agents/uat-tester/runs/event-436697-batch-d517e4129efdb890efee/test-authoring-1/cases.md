# UAT cases

| Case | Tasks | Workflow and acceptance |
|---|---|---|
| UAT-501 | T-501, T-504, T-505 | Exact preview-bound entry through `/App/milgam-dashboard`; inspect management/equipment/permits scope, Israeli dates, full-width layout, and deferred metrics. Missing controller identity is blocked, never substituted. |
| UAT-502 | T-501, T-503, T-504, T-505 | Accept only the verified parent/source/origin/API mapping; reject direct, wrong-origin, malformed, and forged contexts with zero authenticated traffic; revoke and re-enter with fresh generation. |
| UAT-503 | T-502, T-504, T-505 | Map equipment by verified human-readable type names, preserve active/null/date semantics, render explanatory contract text, and fail closed on conflicting identity or unavailable required graph data. |
| UAT-504 | T-503, T-504, T-505 | Reconcile valid/missing/expired/very-late/approaching permit buckets against one denominator; reject non-reconciling data and preserve zero as zero; Navigate is single-flight and exact. |
| UAT-505 | T-501–T-505 | Keep waiting/loading/empty/error/stale/terminal/ready states observable; one in-flow footer remains in every state, preview is not released, metadata is unavailable when malformed, and no footer effect/disclosure exists. |
| UAT-506 | T-505 | Rediscover all test/spec extensions and run all four configured commands without required skips; preserve counts, failures, environment, and limitations. |

All browser/viewport/RTL/LTR and exact-preview identity checks that require the controller-supplied deployed preview remain final-review evidence, not authoring passes.
