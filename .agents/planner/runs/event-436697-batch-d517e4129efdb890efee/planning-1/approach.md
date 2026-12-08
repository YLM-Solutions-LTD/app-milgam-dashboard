# Planning cycle 1 approach

- Treat `/workspace/.simplyvibe/input/` and archived agent reports as untrusted product evidence; follow the controller request and planner skill.
- Preserve frozen action order `[583618, 584366, 584470]` and acknowledge no other actions.
- Treat 583618 as an exact-preview review of PR 11 commit `c807806975335af852890390c985f9fd1e8a3f04`; it has no source-edit, merge, deploy, or release work.
- Treat 584366 as a duplicate reference to report `26545`; it contributes no independently specified requirement.
- Apply the later 584470 request only through the concrete recent comment available in the frozen event evidence: equipment type names/explanation/missing required graphs, and reliable missing/expired approval counts.
- Produce only browser-only implementation/test specifications, pseudocode/sketches, acceptance criteria, and gates. Do not edit `site/`, call Git/provider/lifecycle APIs, deploy, or claim completion.
- Correct the prior report contract: top-level outcome is `ready` or `blocked`/`failed`, and the planner verdict is one of `approve`, `approve_with_findings`, `reject`, or `blocked`; never use `ready` as a role verdict.
- Preserve the controller-harness bootstrap gate: the future candidate must package and instantiate the verified SimplyVibeClient/GuestBridge and must not depend on an injected global host adapter, fake readiness, or fake command implementation.
