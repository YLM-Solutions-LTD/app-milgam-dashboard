# UAT preview-review approach

Scope: exact controller-supplied preview `https://af3639ff.app-milgam-dashboard.pages.dev`, supplied PR head `03c47862e320c73db39d3f714007eea7231ba49f`, cycle 1 attempt 1.

Read-only inputs: frozen event/action inputs, shared plan revision 11, shared task board, prior review results, and controller host-harness README. No source, shared artifacts, Git, provider, lifecycle API, or tenant token was changed or used.

Execution used the packaged real GuestBridge/SimplyVibe protocol fixture in a synthetic trusted host, with Playwright routing for all API responses. The 22 records were: 18 ready/error/loading cells across RTL/LTR and 320x844, 390x844, 1440x900; lifecycle revoke/re-entry; injected 403; injected aborted request; and direct no-context entry. Each record checked visible state, one footer, API method/path/body, host effects, console/page errors, accessibility snapshot, overflow, and DOM count as applicable.

Exact commands:

```text
command -v playwright
playwright --version
npm root -g
node --input-type=module < packaged Playwright probe from controller-host-harness/README.md
timeout 180s node /tmp/milgam-uat-preview-review-current.mjs
curl -sSIL --max-time 20 https://af3639ff.app-milgam-dashboard.pages.dev
```

The temporary runner was derived only for this run from the historical UAT harness script, with the exact current preview/head substituted. It ran outside `/workspace`; browser teardown is in `finally`; output and screenshots were retained only in this current run folder or fresh `/tmp` output.
