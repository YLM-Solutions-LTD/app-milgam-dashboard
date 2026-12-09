# Commands and runtime

- `command -v playwright` → `/usr/local/bin/playwright`.
- `playwright --version` → `Version 1.55.0`.
- `npm root -g` → `/usr/local/lib/node_modules`.
- `node /tmp/milgam-ui-preview-3.mjs` → exit `0`.
- Temporary browser output: `/tmp/milgam-ui-preview-3-GwwHqd`.
- Durable aggregate: `evidence/aggregate.json`; it contains 11 cases: 6 ready, 1 loading, 1 recoverable error, 1 in-flight 401, 1 in-flight 403, and 1 direct no-context.
- No Playwright Test suite was run because this role's preview harness is a standalone bounded Playwright script; no checks were silently marked passed. No source/test command was run because the user prohibited modifying or delegating implementation/test work.
- First discarded setup attempt: `node /tmp/milgam-ui-preview-3.mjs` with an invalid unencoded harness query produced a blank frame and `Failed to construct 'URL': Invalid URL`; it was not used as product evidence. The corrected encoded-preview run above completed successfully.
