# UI preview review evidence

## Coverage

The exact preview was exercised with Playwright 1.55.0 using a local synthetic API and the controller-owned SDK/GuestBridge fixture assets. The reviewer-only API fixture was corrected to use complete, reconciling category/closure/summary envelopes. No live tenant request or real token was used.

Ready matrix: RTL and LTR at 320×844, 390×844, and 1440×900. Each valid ready cell rendered the current snapshot, permit metrics, equipment fact, dashboard content, one footer, and zero horizontal overflow. Durable results are in `playwright-results.json`; representative screenshots are `ready-rtl-1440.png` and `ready-ltr-390.png`.

Error/no-context: the recoverable server-error fixture rendered an actionable error and retained one footer (`error-rtl-320.png`). Direct preview navigation made zero synthetic API requests and rendered the host-waiting/no-context UI with one footer (`no-context.png`).

Footer: every captured loading/error/no-context/ready/auth state had exactly one semantic footer with Version, Last update, and Release date. Preview values were truthful and no invented release date was observed.

Responsive/accessibility: the valid matrix recorded `scrollWidth === clientWidth` at all tested viewports, visible focus styling on the skip link, RTL/LTR mirrored language/shell behavior, semantic headings/tabs/statuses, and 255 live descendants in valid ready cells. Chart/table/text alternatives were inspected in the ready DOM where present.

## Stable finding

`ui:preview-revocation-terminal-state-missing-v1` — high severity, high confidence, `T-501`, `T-504`, `T-505`.

With a real in-flight synthetic API `403` (an observable authorization signal), the preview displays `ההרשאה לתמונת המצב פגה...` and disables snapshot controls, but the main dashboard state renders `מתחבר ל-SimplyLog / ממתין להקשר מארח מאומת...` and the header says `ממתין לחיבור מאובטח`. This is a waiting/host-bootstrap state, not a distinct terminal revoked state. It does clear/disable stale data appropriately, but it does not provide the required terminal authorization presentation. Silent detach was not used as evidence.

## Evidence limitation

The first reviewer-only host page could not record permit navigation because it was not the unmodified harness. A bounded rerun against the unmodified controller-owned fixture did not complete the permit click before teardown and was stopped; no permit navigation pass is claimed. The harness test asset itself is read-only and was not modified. Missing exact-preview permit workflow evidence is therefore not treated as approval.

Fresh ImageGen reference: `imagegen-reference.png`, SHA-256 `7abb3c444076876de728ac2a6e9ea8020e6966f165022c7311ee72b8ad776c9c`. It is illustrative only; the written design baseline is normative.
