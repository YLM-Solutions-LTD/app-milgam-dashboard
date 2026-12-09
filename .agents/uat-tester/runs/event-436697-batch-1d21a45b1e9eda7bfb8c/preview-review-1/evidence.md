# UAT evidence

Preview: `https://af3639ff.app-milgam-dashboard.pages.dev`

Supplied head: `03c47862e320c73db39d3f714007eea7231ba49f`

Runtime evidence: the rendered footer reported `03c47862e320 (Preview)`, matching the supplied head prefix. The preview response was HTTP 200 with `content-length: 8966` and `content-type: text/html`; it did not expose the full SHA, so full SHA binding is controller-supplied rather than independently derivable from headers.

Results: 22/22 executable records passed the harness’s positive and negative-case assertions. Ready cells had zero console/page errors, one footer, no horizontal overflow, and 255 live DOM nodes (below 2,000). Loading cells had 69 nodes and no host effect. No-context made zero API requests. Expected injected 403/500/abort browser errors occurred only in those deliberate negative cases and were accompanied by the expected visible recovery/unavailable state.

Finding: `uat-preview-revocation-leaves-loading-state-event436697-cycle1-v1` (high/high). In `UAT-PREVIEW-LIFECYCLE-01`, revocation resulted in zero further host effects and no page exception, but the UI remained `מחובר ל-SimplyLog` with `טוען תקופות זמינות` / disabled controls and did not show a distinct terminal revoked/authorization state or clear the connected status. Re-entry rotated to generation 2 and recovered. This fails T-501/T-504/T-505’s observable terminal revocation requirement.

Files: `evidence/observations.json`, `evidence/summary.json`, `evidence/browser-run.log`, `evidence/preview-headers.txt`, and `evidence/no-context.png`.
