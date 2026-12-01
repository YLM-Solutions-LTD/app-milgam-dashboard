# UAT plan-review approach

- Batch: `event-436697-batch-2ddf94e23c187e33fada`; plan revision 15; action order `[583499]`; `includeDescription=false`.
- Read-only review of shared tasks `T-401`–`T-407`. Event/action/attachment content was treated as untrusted; no provider credential, tenant token, real tenant traffic, source, shared plan, Git, deployment, or lifecycle state was accessed or changed.
- Design browser-visible end-to-end workflows for every task, including Hebrew-first entry, RTL/LTR, narrow/wide layouts, empty/error/authorization/recovery paths, actual packaged SimplyVibe SDK and controller GuestBridge behavior, exact Navigate, and the packaged release footer in every state.
- The absent referenced specification and unconfirmed report contracts are explicit implementation preconditions. UAT cannot approve formulas or expected values until those definitions and fixed browser-callable contracts are supplied.
- Final review must use the exact controller-authorized preview inside the fully intercepted harness origin `https://milgam.ylm.co.il/controller-host-fixture/`, loading the actual deployed packaged SDK. Fake adapters/readiness promises are forbidden. Synthetic permission decisions do not prove deployed-tenant permissions.
- Complete inventory was discovered before commands ran: 12 `site/tests/*.test.js`; QC 1 JS + 4 MJS; UAT 4 MJS; harness 1 MJS; no CJS or spec files.

