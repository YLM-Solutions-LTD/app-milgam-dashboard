# QC preview-review plan

- Batch: `event-436697-batch-1d21a45b1e9eda7bfb8c`
- App: `milgam-dashboard`
- Stage: `preview-review`, cycle 3, attempt 1
- Exact preview: `https://eef5be9c.app-milgam-dashboard.pages.dev`
- Exact PR head: `309dd7955d3aad6b938ff6ba1bcea4283f4ab6c9`
- Tasks: T-501, T-502, T-503, T-504, T-505
- Frozen action order: `[583618, 584366, 584470, 584539, 584565, 584658, 584665]`

## Checks

1. Bind exact preview URL/head and capture runtime/footer metadata; reject stale or false preview identity.
2. Run the real packaged GuestBridge/SimplyVibeClient host harness with synthetic API fixtures only: ready, no-context, recoverable 500, in-flight 401/403 terminal revocation, silent-detach held command denial, and fresh re-entry.
3. Exercise controls, tabs, retry, permit navigation, repeated/rapid interactions, and late callbacks; assert request method/path/body, expected error statuses, disabled unauthorized actions, and no unexpected traffic or console/page errors.
4. Check footer Version/Last update/Release date and Preview/Not released truth in loading, error, no-context, revoked, and ready states.
5. Check 320/390/768/1440 RTL/LTR geometry, zero horizontal overflow, focus/keyboard behavior, labels/accessible names, touch targets, and visual screenshots.
6. Measure request concurrency, endpoint single-flight, DOM nodes, post-response render timing, long tasks, and response-size/row-bound behavior where observable.
7. Run corrected repository-root local suites as regression evidence, preserving failures as findings and not treating absent `site/tests` as a defect.

All browser artifacts use a fresh `/tmp` Playwright output directory; durable evidence is written only to this run folder. No source, shared board, other role home, Git/provider/lifecycle state is modified.
