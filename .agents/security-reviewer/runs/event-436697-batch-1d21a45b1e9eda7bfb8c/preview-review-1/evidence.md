# Security preview-review evidence

- Exact preview: `https://af3639ff.app-milgam-dashboard.pages.dev`
- Exact supplied head: `03c47862e320c73db39d3f714007eea7231ba49f`
- Frozen handled action IDs: `583618`, `584366`, `584470`, `584539`, `584565`
- Reviewed task IDs: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`
- Playwright discovery: `/usr/local/bin/playwright`, version `1.55.0`; global root `/usr/local/lib/node_modules`; packaged Playwright loaded from `/usr/local/lib/node_modules/@playwright/test/node_modules/playwright`.

## Current exact-preview probes

- `security-preview.test.mjs` was run with the Playwright `spec` reporter, one browser/context per case, bounded 30s test timeout, synthetic API interception, real preview assets, real packaged `SimplyVibeClient`, and controller-owned GuestBridge fixture. All two retained probes passed.
- `evidence/401-revocation.json`: synthetic in-flight `401` from `POST /api/Entity/MilgamDashboardCurrentEvents/Search` caused the snapshot terminal message and no privileged command, but the main app showed `מתחבר ל-SimplyLog` / `ממתין להקשר מארח מאומת לפני טעינת נתונים.` instead of a distinct terminal revoked state.
- `evidence/footer-states.json`: exact preview no-context and valid synthetic ready states each showed exactly one footer with `גרסה`, `עדכון אחרון`, and `תאריך שחרור`; preview values were the supplied 12-character head prefix, `תצוגה מקדימה`, timestamp `8.12.2026, 21:41`, and `טרם פורסם`.
- Preview response headers delivered strict self-only script/style CSP, approved `frame-ancestors`, `base-uri 'none'`, `object-src 'none'`, `form-action 'none'`, `Referrer-Policy: no-referrer`, and `X-Content-Type-Options: nosniff`.
- Preview JavaScript asset SHA-256 values matched the checked-out source for `app.js`, `host-bootstrap.js`, `host-context.js`, `host-services.js`, `api-client.js`, `simplyvibe-client.js`, and `release-footer.js`.

## Source-supported checks

- `site/app.js:145-148` pins production bootstrap to `TRUSTED_HOST_ORIGIN`; `site/host-bootstrap.js:98-103` registers the real SDK revocation listener before `ready()` and validates the SDK context; `site/host-context.js` requires parent source, approved origin, HTTPS approved API origin, and non-empty access token.
- `site/api-client.js` confines bearer requests to the validated API origin, uses exact configured paths, does not log response bodies, and redacts token-like values in diagnostics.
- Rendered untrusted labels use `escapeHtml`/`escapeAttribute`; navigation uses the fixed `#/Permits/Dashboard` command parameter. No open redirect or dynamic code execution path was found.

