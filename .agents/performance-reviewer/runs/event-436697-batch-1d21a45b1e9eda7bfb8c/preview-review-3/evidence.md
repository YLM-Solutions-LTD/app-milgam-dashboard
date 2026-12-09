# Performance preview review — cycle 3, attempt 1

- Batch: `event-436697-batch-1d21a45b1e9eda7bfb8c`
- App: `milgam-dashboard`
- Preview: `https://eef5be9c.app-milgam-dashboard.pages.dev`
- Supplied PR head: `309dd7955d3aad6b938ff6ba1bcea4283f4ab6c`
- Observed footer asset stamp: `309dd7955d3a (Preview)`
- Browser/runtime: Chromium 140, Playwright 1.55.0, one headless browser, bounded contexts, guaranteed close
- Host/API: controller-owned real GuestBridge and preview SDK; synthetic SimplyLog postMessage context; all API routes intercepted locally; no real tenant token or tenant traffic
- Frozen action order: `583618`, `584366`, `584470`, `584539`, `584565`, `584658`, `584665`
- Shared tasks: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`

## Commands and result

Runtime discovery and probe:

```text
command -v playwright
playwright --version
npm root -g
node /tmp/milgam-perf-review-309dd795/probe.mjs > /tmp/milgam-playwright-output/probe-final2.json
```

Result: exit 0. Playwright reported version 1.55.0 and the global package root was `/usr/local/lib/node_modules`. The harness was run from `/tmp/milgam-perf-review-309dd795`; output was captured under `/tmp/milgam-playwright-output`, outside `/workspace`. The sanitized result is `evidence/playwright-results.json`.

## Measurements

The valid synthetic ready fixture produced exactly 8 initial API calls per viewport: three current snapshot calls, one native permits GET, and four analytical POSTs. Peak API concurrency was 4, below the shared-plan maximum of 8. Current POST request bodies were `{}`. Ready-state measurements were:

| Viewport | API calls | Peak | DOM nodes | Overflow | Long tasks | Footer |
|---|---:|---:|---:|---|---:|---:|
| 320×844 RTL | 8 | 4 | 255 | none (`304 == 304`) | 0 | 1 |
| 390×844 RTL | 8 | 4 | 255 | none (`374 == 374`) | 0 | 1 |
| 1440×900 RTL | 8 | 4 | 255 | none (`1424 == 1424`) | 0 | 1 |

The ready fixture had no page errors. The small synthetic payload stayed well below the 10 MiB / 10,000-row endpoint limits. Source inspection also confirms local pagination/windowing for analytical cards and equipment breakdown rendering (`site/app.js:549-680`, `site/pagination.js`, `site/equipment-breakdowns.js`); no unbounded high-volume DOM path was identified.

Loading at 390×844 held API responses and observed 4 in-flight calls, 69 DOM nodes, zero long tasks, no overflow, and one footer. A recoverable 500 fixture retained the last good snapshot, observed 173 DOM nodes, zero long tasks, no overflow, and one footer. Direct no-context preview load made zero API calls, observed 69 DOM nodes, no overflow, and one footer.

The 401 fixture made four requests (the three current calls plus the initial analytical period request before terminal transition), then rendered `authorization revoked` with 69 DOM nodes, no snapshot data, disabled connected actions, zero subsequent old-generation calls, and one footer. Re-entry rotated the synthetic bridge to generation 2 and issued the fresh current/permit/analytical calls with the fresh generation. No real credential value is stored in this evidence.

Footer text in every tested state contained the three required fields: `Version 309dd7955d3a (Preview)`, static `Last update 9.12.2026, 0:18`, and `Release date Not released` (Hebrew rendering was also present). It did not use a runtime clock for preview metadata.

## Task assessment

- `T-501`: pass — exact URL/head binding, real SDK/GuestBridge, trusted-context gating, zero no-context API calls, and fresh-generation requests were observed.
- `T-502`: pass — bounded ready DOM (255), no overflow or long tasks in all required viewports, and source-level pagination/windowing for larger lists.
- `T-503`: pass — one native permits GET, three current calls with `{}` bodies, four analytical POSTs, and no duplicate initial endpoint calls.
- `T-504`: pass — request peak 4/8, bounded state DOM, zero long tasks, 401 terminal transition, stale retention on recoverable 500, and one truthful footer in loading/error/no-context/revoked/ready states.
- `T-505`: pass — evidence is bound to the controller-supplied URL/head and task/action order; no release or controller-completion claim is made.

## Remediation fingerprint check

`qc-configured-terminal-revocation-expectations-stale-event436697-cycle2-v1` was checked against the supplied remediation manifest and current source. It is a site-owned obsolete assertion at `site/tests/current-snapshot.test.js:112-126`, not a browser/API-efficiency defect and not editable by this role. It does not create a performance finding. No prior performance fingerprint was reproduced.

## Skips and limitations

- No real tenant token, tenant request, lifecycle API, provider call, deploy, Git operation, or source/test/shared-plan edit was performed.
- The controller fixture's `revoke()` is a silent GuestBridge detach; it was not treated as a visible terminal signal. Terminal-state evidence used an intercepted in-flight HTTP 401, per action `584665`.
- A 10,000-row exact-preview response was not injected into the deployed route in this run; high-volume boundedness was checked against current source and the registered numeric budget. No claim is made for an unmeasured production payload.
