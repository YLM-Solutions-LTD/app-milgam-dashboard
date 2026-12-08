# QC test-authoring evidence

## Scope and identity

- Batch: `event-436697-batch-127d98a315459d9dc6f2`
- App: `milgam-dashboard`
- Stage/cycle/attempt: `test-authoring / 1 / 1`
- Handled action IDs, exact frozen order: `[583618, 584366, 584470, 584539]`
- Structure task IDs used for this run: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`
- Exact controller-published preview URL/head/runtime identity: not supplied. No preview, production tenant, or real tenant API was contacted.

## Rediscovered inventory

Executed inventory immediately before test execution:

```text
find tests site/tests /workspace/.simplyvibe/input/controller-host-harness -type f \\
  \( -name '*.test.js' -o -name '*.test.mjs' -o -name '*.test.cjs' \\
  -o -name '*.spec.js' -o -name '*.spec.mjs' -o -name '*.spec.cjs' \) -print | sort
```

Inventory: 13 site `tests/*.test.js`, 7 QC files (`6 .mjs`, `1 .js`), 5 UAT `.test.mjs`, and 1 supplied controller host-fixture `.test.mjs`. No supported `.cjs` or `.spec.*` files were discovered.

## Exact sequential commands and outputs

1. `cd /workspace/src/apps/milgam-dashboard/site && npm test` — `74` passed, `0` failed, `0` skipped.
2. `cd /workspace/src/apps/milgam-dashboard && node --test tests/qc/*.test.js tests/qc/*.test.mjs` — `66` passed, `0` failed, `0` skipped.
3. `cd /workspace/src/apps/milgam-dashboard && node --test tests/uat/*.test.mjs` — `43` passed, `0` failed, `0` skipped.
4. `cd /workspace/src/apps/milgam-dashboard && node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — `2` passed, `0` failed, `0` skipped.

The local suites used synthetic postMessage/API fixtures only. The harness tests used the supplied packaged SimplyVibeClient/GuestBridge and completed teardown. No credentials, signed URLs, or tenant data were used.

## Browser smoke evidence

README runtime discovery passed: `command -v playwright` → `/usr/local/bin/playwright`; `playwright --version` → `Version 1.55.0`; packaged Chromium launched successfully through the README CommonJS path. A bounded local static-server check ran one browser worker with all external traffic aborted, at `320×844`, `390×844`, and `1440×900`, in RTL and LTR. It found, for every matrix cell: one semantic release footer, `body.scrollWidth == innerWidth`, three tabs, 11 focusable controls, no console errors, no page errors, and no failed requests. The footer showed only truthful unavailable values in this unstamped local shell.

Screenshots: `browser-320-rtl.png`, `browser-320-ltr.png`, `browser-390-rtl.png`, `browser-390-ltr.png`, `browser-1440-rtl.png`, `browser-1440-ltr.png` in this run directory. These are local waiting-state evidence, not exact-preview identity evidence.

## Coverage exercised

- Equipment: validated names, localized unknown fallback without raw IDs, duplicate/conflict and incomplete-population rejection, population reconciliation, nullable dates, and volume measurements.
- Permits: denominator reconciliation, missing/expired/overdue buckets, valid zero versus unsupported data, exact `Navigate` contract, and single-flight lifecycle checks.
- Lifecycle/trust: malformed and wrong-origin/source context rejection, stale last-good retention, out-of-order generations, 401/403 terminal behavior, re-entry/session rotation, command revocation, no unhandled rejection, and real SDK/GuestBridge handshake.
- UI/accessibility/footer/CSP: semantic tabs, focus/44px/source contracts, RTL/LTR responsive rules, CSP-safe chart rendering, one in-flow footer, preview/unavailable metadata, and no footer side effects.
- Performance/API efficiency: synthetic 0/1/1,000/10,000-row mapper measurements, bounded analytical paging, concurrent snapshot transport, exact request/body assertions, and no hidden-panel effects in deterministic coverage. Controller-approved numeric performance maxima were not supplied, so no release performance judgment is claimed.

## Limitations

- Exact-preview browser verification remains unavailable because the controller supplied no new preview URL, candidate/commit binding, asset/runtime stamp, or capture timestamp. Therefore delivered-preview geometry, contrast/zoom, keyboard focus behavior, visual parity, delivered CSP/headers, console/network behavior, and stamped footer identity remain deferred to `preview-review`.
- Synthetic harness permission decisions do not prove deployed tenant permission configuration.
- The app's contract-gated permit coverage remains unavailable when a requirement-level browser-callable contract is not present; local evidence does not invent missing denominator data.
