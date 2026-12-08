# UI designer preview-review approach

1. Read the shared plan/task board, frozen remediation inputs, accepted prior reports, and harness README; identify every UI-relevant acceptance criterion and current remediation fingerprint.
2. Inspect the exact preview identity and current rendered states using Playwright with synthetic SimplyLog host context and locally intercepted API fixtures only.
3. Evaluate RTL/LTR, responsive layout, keyboard/focus behavior, loading, empty, validation, success, error, no-context, and exact footer behavior against the SimplyLog design baseline and task criteria.
4. Record concrete preview/source/evidence references and stable findings in the current run, then return the controller schema verdict without modifying app source or tests.
UI designer plan-review approach

1. Read the frozen event/actions, shared plan/task board, harness README, and accepted role reports without editing them.
2. Review T-501 through T-505 against the SimplyLog baseline: RTL/LTR structure, responsive layout, accessibility/focus, all required states, host/SDK affordances, revocation observability, and exact action order.
3. Generate ImageGen-backed screen-design evidence when the available inputs support a meaningful screen; keep it outside site/ and treat it as guidance only.
4. Record task-linked findings with stable fingerprints, severity/confidence, concrete reproduction, and release-footer/deferred-preview requirements.
5. Write only this role's memory, current run evidence/report, and final controller-schema-compatible result.
