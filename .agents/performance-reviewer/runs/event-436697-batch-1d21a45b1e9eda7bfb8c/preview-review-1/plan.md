# Performance review approach

- Scope: exact preview `https://af3639ff.app-milgam-dashboard.pages.dev`, supplied head `03c47862e320c73db39d3f714007eea7231ba49f`, tasks `T-501`–`T-505`.
- Read-only inputs: shared plan/tasks, frozen pending actions/event, accepted prior reports, app source, and controller harness README.
- Browser protocol: Playwright 1.55.0 / Chromium packaged runtime, one worker, bounded timeouts, guaranteed browser/context teardown, temporary probe copied outside `/workspace`.
- Host/API protocol: real packaged GuestBridge and deployed Guest SDK; synthetic parent context and locally intercepted API fixtures only; no injected adapter, fake readiness, real tenant token, or tenant traffic.
- Measurements: baseline authenticated load at 390×844 and 1440×900; direct no-context load at 390×844; request topology/body/status/decoded bytes, DOM count, long tasks, overflow, resources, footer cardinality/content, preview identity.
- Budget comparison: ≤8 simultaneous/initial endpoint calls; no pre-context API calls; ≤10 MiB and ≤10,000 rows per endpoint; ≤2,000 live DOM nodes; ≤2,000 ms post-response render; no task >250 ms; one footer and zero overflow.
