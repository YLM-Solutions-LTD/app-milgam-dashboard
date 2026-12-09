# QC test-authoring cycle 3 plan

Scope: `event-436697-batch-5a6e325840280d32c0d0`, app `milgam-dashboard`, stage `test-authoring`, cycle 3, plan revision 10.

Task trace: T-501 candidate/configuration and inventory boundaries; T-502 equipment names, explanations, graphs and accessible equivalents; T-503 native permit contract/counting; T-504 host lifecycle, state transitions and footer; T-505 complete local matrix, ownership, and future preview gate.

Checks to execute:

- discover and record all current `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` files in the actual authorized roots;
- run the site-root npm suite, all QC JS/MJS tests, all UAT MJS tests, and the controller fixture suite with exact commands and zero skipped tests;
- run the real-SDK app-page harness with one bounded Playwright worker and synthetic intercepted APIs, covering all 18 required state/direction/viewport cells;
- verify category and closure positive non-empty JSON envelopes plus empty, malformed, schema-invalid, HTTP-error, and abort cases;
- inspect footer in loading/error/no-context, authorization/isolation/pagination/error/privacy, keyboard/accessibility, visual geometry, console/network/disclosure, request/DOM/render/long-task budgets, and teardown;
- classify expected HTTP-error resource failures and revocation cancellation only in their exact negative cases; ready/success cases must remain clean;
- defer future preview identity because no controller-supplied URL/SHA is available.

No source, shared, site, UAT, provider, lifecycle, or Git files may be changed.
