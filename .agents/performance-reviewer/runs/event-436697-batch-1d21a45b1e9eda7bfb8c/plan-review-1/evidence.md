# Performance review evidence

## Scope and identity

- Batch: `event-436697-batch-1d21a45b1e9eda7bfb8c`
- Plan revision: `11`
- Tasks reviewed: `T-501`, `T-502`, `T-503`, `T-504`, `T-505`
- Frozen action order preserved: `583618`, `584366`, `584470`, `584539`, `584565`, `584658`, `584665`
- Stage: plan-review, cycle 1, process attempt 1
- No exact candidate URL/head, runtime/asset stamp, or capture timestamp was supplied; no preview measurement is claimed.

## Task-by-task performance assessment

- `T-501`: approves the static trusted origin/native route, real SDK/GuestBridge boundary, valid-context gating, and deferred exact identity. The plan separates synthetic fixtures from deployed behavior and requires zero calls before trusted context or after revocation.
- `T-502`: approves validated equipment adaptation, deduplication, high-volume 10,000-row cases, explicit limit errors, and the 2,000-live-DOM-node ceiling. No implementation render measurement is claimed.
- `T-503`: approves the native permit GET contract, strict reconciliation, single-flight activation requirement, and generation-guarded navigation. Silent detach is correctly limited to denied held commands/re-entry; terminal UI requires an observable authorization event or in-flight 401/403.
- `T-504`: approves lifecycle isolation, stale-work suppression, re-entry generations, all-state truthful one-footer behavior, 8-request concurrency, 10 MiB/10,000-row endpoint bounds, 2,000 ms post-response render, 250 ms task ceiling, and required responsive viewports/directions.
- `T-505`: approves extension-aware test discovery, four actual-root command categories, installed Playwright/global-runtime probing, one worker/bounded timeouts/local interception/guaranteed teardown, and exact-preview identity binding. No tests were run in this plan-only review.

## Registered budgets and required evidence

The board registers: at most 8 simultaneous API requests; zero calls before trusted Context or after revocation; endpoint single-flight; at most 10 MiB and 10,000 rows per endpoint with explicit limit errors; synthetic 10,000 equipment and 10,000 analytical rows; at most 2,000 live DOM nodes; post-final-response render within 2,000 ms on documented Chromium; no task over 250 ms; one in-flow footer; and zero overflow at 320x844, 390x844, and 1440x900 in RTL/LTR. The required local inventory and real SDK/host harness are specified, but execution and exact-preview binding remain later gates.

## Finding

`perf:plan:retry-and-refresh-burst-policy-unspecified:v1` — `medium`, high confidence, open at plan level. The checklist requires bounded retries and protection against refresh/request loops. The shared plan specifies endpoint single-flight and a simultaneous-request maximum, but it does not state a maximum automatic retry count/backoff or a measurable sequential refresh/debounce burst budget. Reproduction: inspect `plan.md` and `tasks.json` for retry, backoff, debounce, or refresh-burst maxima; none is specified. Add a finite retry policy (or explicitly zero automatic retries) and a deterministic refresh-burst case before implementation gates. This is a planning gap, not an observed runtime regression.

## Deferred/non-defect limitations

- Exact preview identity is intentionally deferred: future evidence must bind URL, candidate/head, runtime/asset stamp, capture timestamp, and task IDs.
- Numeric budgets are registered but not measured in this plan-only stage.
- Silent GuestBridge detach is not observable revocation; only denied held commands/re-entry are valid silent-detach checks, while terminal revoked UI requires a real authorization event or actual in-flight 401/403.
- No source, test, preview, tenant, deployment, release, or controller-completion claim is made.
