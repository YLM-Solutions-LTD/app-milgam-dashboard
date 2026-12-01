# UAT plan-review approach

- Apply task-traceable acceptance workflows to every shared task `T-401`–`T-407`.
- Revalidate accepted cycle-1 findings against revision 17 rather than relying on earlier fixes.
- Rediscover all JS/MJS/CJS test/spec files and run every configured site, QC, UAT, and controller-harness suite without extension-omitting globs.
- Review footer truth and visibility across normal, loading, error, and no-context states, and preserve actual SDK/GuestBridge requirements for final preview.
- Keep exact-preview and deployed-tenant claims explicitly deferred until controller-authorized evidence exists.
