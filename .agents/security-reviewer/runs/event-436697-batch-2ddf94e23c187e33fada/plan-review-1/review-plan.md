# Security plan-review approach

1. Inventory the frozen actions, shared task IDs, shared plan, harness contract, and accepted prior reports without modifying them.
2. Trace every shared task through host/source/origin, token/API, authorization generation, navigation, CSP/XSS, direct/fallback, diagnostic, and release-metadata boundaries.
3. Require explicit testable safeguards and later exact-preview evidence; distinguish plan defects from implementation-only gates.
4. Emit a controller-schema report with exact action order, all task IDs, conservative severity/confidence, stable non-secret fingerprints, and evidence paths.
