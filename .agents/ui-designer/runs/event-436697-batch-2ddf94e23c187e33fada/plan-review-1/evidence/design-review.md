# UI design review evidence

## Scope and sources

- Shared revision 15, frozen action `583499`, `includeDescription=false`, tasks `T-401`–`T-407`.
- SimplyLog baseline v1 and builder release-footer reference/assets.
- Controller harness README: actual packaged `SimplyVibeClient`/GuestBridge, locally intercepted synthetic traffic, no fake readiness and no tenant proof.
- Accepted prior role reports are contextual evidence only. No preview, real tenant, provider, lifecycle API, Git, or application source was changed.

## Task-by-task review

- `T-401`: The semantic Hebrew-first three-tab model, arrow-key behavior, visible focus, 44px targets, state isolation, and RTL/LTR acceptance are well specified. One conflict remains: `plan.md` requires 320×844/390×844/1440×900 “without page scrolling,” while `tasks.json` correctly narrows the condition to no page-level **horizontal** scrolling. On a 320×844 screen, the required tabs, states, KPI cards, charts, paged detail, and in-flow footer cannot all remain usable without vertical document scrolling. This conflict can drive clipped content, undersized controls, or nested scroll regions.
- `T-402`: Management hierarchy is implementable after the explicit metric/report gates are resolved. The plan correctly requires period/unit labels, null distinct from zero, reconciliation before commit, accessible text/table equivalents, stable order, and bounded disclosure.
- `T-403`: Equipment hierarchy correctly separates KPIs, overall/type/division/month views and prevents invented classification. Missing dates, inactive items, unknown labels, boundary cases, reconciliation, and long-series access are covered.
- `T-404`: Approval KPIs and status/type views have explicit denominator/precedence gates. Permanent/expired/expiring/missing cases and verified `Navigate {Url:"#/Permits/Dashboard"}` lifecycle are testable without implying tenant permission.
- `T-405`: Atomic validation, independent generations, bounded localized errors, terminal authorization/stale facts, disclosure, and measurable DOM/timing budgets give the UI testable failure and high-volume behavior. Errors must remain concise and must not expose arbitrary exception/API/token text.
- `T-406`: The plan matches the packaged footer contract: exactly one `footer[data-simplyvibe-release]` after state-dependent content; Version, Last update, and Release date remain visible in every state; preview says Preview/Not released; absent or malformed values are Unavailable; only controller stamps are valid. The footer is in normal flow, bidi-isolated, wrapping, same-origin, and independent of auth/network. It must be allowed to move below content through ordinary vertical document flow—the reason the T-401 wording must be corrected.
- `T-407`: The complete JS/MJS/CJS inventory, exact configured commands, actual SDK/bridge, intercepted host/API traffic, and RTL/LTR/viewports/focus/overflow/CSP/footer checks are explicitly required. This is a plan review; no suite-pass claim is made.

## Normative responsive design guidance

- Use one shared shell and one active `tabpanel`. On desktop, render KPI cards in a four-column logical grid, charts in two columns where width allows, and paged detail full width. On narrow screens, stack cards and figures in source order and permit ordinary vertical document scrolling; never create page-level horizontal overflow.
- Keep tab DOM/focus order logical and identical across directions; mirror layout, not semantics. Scroll the tab row horizontally only if necessary at extreme zoom, with visible focus and selected state retained.
- Charts require adjacent text legends or compact tables with the same values. Use patterns/labels in addition to semantic colors. Long lists page or disclose by keyboard without API refetch.
- Keep state messaging inside the active panel: waiting/loading skeleton with announced status, explicit empty explanation, bounded recoverable error with retry, terminal authorization without retry, stale banner with last-good facts, validation/dataset error, and ready content. The shell navigation and footer remain stable.
- Use `#1e6bd6` only as the brand accent, Arial/sans-serif, named weights, WCAG AA text contrast, and at least 44px action targets. Do not use generated mockup text as product copy.
- Footer markup/assets remain exactly packaged. For unstamped preview design evidence, use `Version: Unavailable`, `Last update: Unavailable`, `Release date: Not released`, plus `Preview`; never copy generated/invented values.

## ImageGen evidence

- Selected: `evidence/three-dashboard-responsive-reference-v2.png`, SHA-256 `1a5bb173f0273ee0e3143f4746cb11b24bd4f1e12ec63c62efb9afb275f49568`.
- Draft retained for audit only: `evidence/three-dashboard-responsive-reference.png`, SHA-256 `fb327530dc2cda79e16bc169cc4f07127d10b5693a6bbc19bbe40b841f8b485b`; it invented `v0.9` and is not an approved footer reference.
- ImageGen is illustrative. This written review and the packaged footer assets are normative where generated pixels or text diverge.

## Stable finding

`ui:plan:vertical-scroll-contradiction-mobile-footer:v1` — medium severity, high confidence — `T-401`, `T-402`, `T-403`, `T-404`, `T-406`.

Reproduction: compare shared `plan.md` T-401 (“without page scrolling”) with `tasks.json` T-401 (“without page-level horizontal scrolling”), then lay out the required 44px tabs, state/status region, KPI cards, at least one chart with accessible equivalent, paged detail, and in-flow footer at 320×844. Vertical document flow is required for usable complete content.

Required plan correction: change the shared-plan phrase to “without page-level horizontal scrolling” and explicitly permit normal vertical document scrolling so the footer follows content rather than forcing clipping or nested scroll traps.
