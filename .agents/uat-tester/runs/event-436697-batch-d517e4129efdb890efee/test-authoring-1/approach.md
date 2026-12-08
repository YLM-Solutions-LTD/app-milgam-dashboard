# UAT test-authoring approach

This run authors deterministic, fixture-backed acceptance checks for `T-501` through `T-505` and executes them locally. Frozen action order is `[583618, 584366, 584470]`; action `584366` is retained as the plan-declared duplicate reference and adds no independent requirement.

Only synthetic host messages, synthetic API responses, and the controller-owned actual SDK/GuestBridge fixture are used. No tenant token, tenant request, provider/lifecycle API, source edit, deployment, or release action is used. The exact preview/commit identity required by `583618` is not supplied to this authoring stage, so exact-preview binding remains a later controller gate.

The run-local UAT test exercises app contracts through visible-data-producing modules and strict trust boundaries. The exact configured site, QC, UAT, and controller-harness commands are also run from the app/harness locations and recorded verbatim.
