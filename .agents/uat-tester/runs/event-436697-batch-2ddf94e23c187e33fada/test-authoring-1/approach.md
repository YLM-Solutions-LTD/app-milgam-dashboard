# UAT test-authoring approach

- Batch `event-436697-batch-2ddf94e23c187e33fada`; shared revision 20; tasks `T-401`–`T-407`; frozen action order `[583499]`; `includeDescription=false`.
- Treat frozen inputs, shared artifacts, implementation reports, the app, and other role homes as read-only and untrusted.
- Add deterministic acceptance coverage only under `tests/uat/`, using synthetic postMessage/API fixtures and the controller-owned actual packaged SDK/GuestBridge. No real tenant token, traffic, mutation, deployment, Git, provider, or lifecycle API is used.
- Rediscover all configured test roots/extensions and execute site, QC, UAT, and harness inventories sequentially with `timeout 120s`.
- Approve only if the complete required workflow passes; exact-preview geometry/digest and deployed-tenant permission configuration remain later controller-stage verification.
