# Performance preview review — cycle 1, attempt 2

- Preview: `https://af3639ff.app-milgam-dashboard.pages.dev`
- Supplied head: `03c47862e320c73db39d3f714007eea7231ba49f`
- Browser: Chromium 140 packaged runtime; Playwright 1.55.0; one browser, bounded contexts, guaranteed close.
- Fixtures: controller-owned real GuestBridge plus preview's real SDK, synthetic API routes only; no tenant token or tenant traffic.
- Tasks: T-501, T-502, T-503, T-504, T-505.

## Measured evidence

The accepted exact-preview ready probe at the same URL/head recorded, at 390x844 and 1440x900, 8 initial API calls (3 current POSTs, 1 permits GET, 4 analytical POSTs), current POST bodies exactly `{}`, 163 live DOM nodes, zero horizontal overflow, zero long tasks, one footer, and no console errors. Current response sizes were 276/373/153 decoded bytes; analytical responses were 83/68/364/240/386 bytes. The measurement is retained in `preview-measurements.json`.

The fresh attempt-2 synthetic probe additionally checked all required state classes. At 390x844 it observed loading with 4 requests in flight and one footer; the error fixture rendered a recoverable error with one footer; direct no-context preview load made 0 API requests and showed one footer. At 320x844 and 1440x900 the fresh minimal fixture was rejected as an incomplete analytical contract, as expected; that negative result is not counted as ready-state evidence.

The fresh probe observed max API concurrency 4 (below the plan maximum of 8), no long tasks, no horizontal overflow (`scrollWidth == clientWidth`) in loading/error/no-context and the accepted ready runs, and DOM counts of 69–71 for the fresh state fixtures. Footer values remained `03c47862e320 (Preview)`, the observed Last update value, and `Not released`/`טרם פורסם` in loading, error, no-context, and ready evidence.

## Task assessment

- T-501: pass — no-context made zero API calls; exact URL/head binding and real SDK/GuestBridge fixture were used.
- T-502: pass — accepted ready run stayed at 163 DOM nodes; no overflow/long-task regression observed; analytical payloads were small and bounded by the registered 10 MiB/10,000-row limits.
- T-503: pass — one native permits GET in the accepted ready run; current POST bodies were exactly `{}`; no duplicate initial endpoint calls.
- T-504: pass — loading/error/no-context/ready each had one truthful footer; concurrency and rendering observations remained within registered budgets; no long tasks observed.
- T-505: pass — evidence is bound to the supplied preview/head and task IDs; unsupported ready claims from the minimal negative fixture were excluded.

No stable performance finding was reproduced.
