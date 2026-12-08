# UI designer preview evidence

## Identity and method

- Batch: `event-436697-batch-5a6e325840280d32c0d0`
- Stage/cycle/attempt: `preview-review` / 3 / 1
- Exact preview: `https://653a70f2.app-milgam-dashboard.pages.dev`
- Supplied exact head: `6b804cdc7ec357f59b3cefa666f0e66d6882064c`
- Preview HTML exposed release metadata `6b804cdc7ec3`, environment `preview`, updated `2026-12-08T19:35:48.000Z`, and no release date.
- Installed-runtime probe passed: `/usr/local/bin/playwright`, version `1.55.0`, global root `/usr/local/lib/node_modules`, documented Playwright require path loaded Chromium.
- Browser artifacts were created under fresh `/tmp/milgam-ui-review-3/`. Durable JSON/header/ImageGen evidence is in this run folder.
- The preview was embedded under the trusted synthetic host origin using the unmodified controller GuestBridge and synthetic postMessage context. API traffic was fulfilled locally with `application/json` fixtures only; no tenant token or real tenant request was used.

## Task-traceable observations

- `T-501`: exact preview/head binding and release footer matched; no deployment or release-completion claim made.
- `T-502`: ready state rendered named equipment summary and analytics; no horizontal overflow at 320×844, 390×844, or 1440×900 RTL; LTR 1440×900 also rendered with no overflow.
- `T-503`: native permit fixture used `GET /api/EventStatistics/permitsDashboard` with reconciled `Required`, coverage, and issue series. The focused missing-permit control had visible focus and one synthetic `Navigate` effect to `#/Permits/Dashboard`.
- `T-504`: loading, recoverable server-error, no-context, and ready states were observed. Each had exactly one semantic release footer. Error state showed a retry affordance; no-context showed host-waiting text and made no API request.
- `T-505`: cycle-3 category/closure responses were non-empty JSON `Items` envelopes; ready state reached analytics without invalid-response messaging or console errors. The prior cycle-3 analytical-body fingerprints were not reproduced.

## Responsive and accessibility evidence

The inspected dimensions had `scrollWidth === clientWidth` inside the guest frame: 320 RTL (`304/304`), 390 RTL (`374/374`), 1440 RTL (`1424/1424`), and 1440 LTR (`1424/1424`). Ready mobile content flowed vertically without clipping; the footer remained singular and in document flow. RTL used `lang=he`, `dir=rtl`; LTR used `lang=en`, `dir=ltr`. The focused permit target matched `:focus-visible`. The accessibility snapshot and viewport captures are in `playwright-results.json` and `/tmp/milgam-ui-review-3/*.png`.

## State/footer evidence

- Loading: `טוען תמונת מצב נוכחית…` / `טוען תקופות זמינות`; one footer with `6b804cdc7ec3 (תצוגה מקדימה)`, last update, and `טרם פורסם`.
- Recoverable error: `שגיאת שרת` with `נסה שוב`; one identical footer.
- No context: `ממתין לחיבור מאובטח` and `ממתין להקשר מארח מאומת לפני טעינת נתונים.`; one identical footer and no API calls.
- Ready: current events, permits, equipment, category/closure analytics, and the same truthful footer rendered.

## Design comparison

The fresh ImageGen reference is illustrative only (`imagegen-reference.png`, SHA-256 `33bcf50356d1cfb755db8055a2955cc81c3156e43d12dd5b5f1b979f3014f3fa`). The preview follows the baseline materially: single blue accent, neutral cards, readable Arial-like hierarchy, visible focus, mirrored RTL/LTR shell, and ordinary vertical mobile flow. Written task acceptance and live observations are normative over generated pixels.

## Reconciled cycle-3 findings

- `qc-app-rendered-browser-matrix-fails-synthetic-analytics-cycle2`: not reproduced in this exact-preview UI run; category and closure returned non-empty JSON and ready rendered.
- `uat-local-app-page-category-closure-response-body-cycle2-v1`: not reproduced in this exact-preview UI run.
- `qc-preview-identity-unavailable-cycle2`: closed for this review because the controller supplied the exact URL/head and the preview footer exposed the matching short head. This is evidence for this preview only, not controller release authorization.
