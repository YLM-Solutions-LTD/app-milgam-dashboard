# UI designer preview-review approach

1. Read the shared plan/task board, frozen remediation inputs, accepted prior reports, and harness README; identify every UI-relevant acceptance criterion and current remediation fingerprint.
2. Inspect the exact preview identity and current rendered states using Playwright with synthetic SimplyLog host context and locally intercepted API fixtures only.
3. Evaluate RTL/LTR, responsive layout, keyboard/focus behavior, loading, empty, validation, success, error, no-context, and exact footer behavior against the SimplyLog design baseline and task criteria.
4. Record concrete preview/source/evidence references and stable findings in the current run, then return the controller schema verdict without modifying app source or tests.
