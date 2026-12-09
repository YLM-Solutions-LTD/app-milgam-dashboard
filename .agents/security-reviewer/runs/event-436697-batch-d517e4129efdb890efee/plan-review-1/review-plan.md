# Security review plan

Review the revision-2 shared plan and all five structure tasks against the frozen action order and the controller host-harness security contract. Check every task for:

- iframe parent/source/origin binding and typed context validation;
- HTTPS approved API-origin confinement and bearer non-disclosure;
- direct/fallback/rejected-context zero effects;
- session, revocation, generation, and late-reply isolation;
- exact fixed `Navigate` semantics;
- inert rendering of hostile API-controlled data and bounded diagnostics;
- CSP and executable/dependency provenance;
- truthful `Version`, `Last update`, and `Release date` footer metadata in every state.

This is a plan-only review. No implementation, test execution, deployment, release approval, or lifecycle action is in scope.
