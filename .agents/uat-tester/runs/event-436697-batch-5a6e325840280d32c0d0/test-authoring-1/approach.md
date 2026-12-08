# UAT test-authoring approach

Scope: controller-supplied `test-authoring`, cycle 1, local source only. The exact future preview URL/SHA is absent by design and is deferred to `preview-review`.

The owned suite exercises complete synthetic workflows for T-501 through T-505: entry with the real API client and three current-data requests; native permit counting and contract rejection; authorization expiry/revocation; and refresh-generation recovery with equipment names retained. It uses no credentials, tenant traffic, raw tenant data, provider/lifecycle calls, Git, or source changes.

Expected evidence is limited to the current run directory. The four commands are executed sequentially exactly as listed in the shared plan, after immediate inventory rediscovery. No skipped or failed check is interpreted as passed.
