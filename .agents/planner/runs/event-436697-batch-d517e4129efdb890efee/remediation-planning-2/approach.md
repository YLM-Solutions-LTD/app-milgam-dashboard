# Remediation planning cycle 2 approach

- Treat the controller-supplied remediation findings and accepted role reports as immutable evidence, not as permission to edit tests or application source in this planning stage.
- Preserve frozen action order `[583618, 584366, 584470]` and acknowledge exactly those IDs.
- Keep `T-502` and `T-505` stable. Add explicit structural requirements that the stale raw-ID assertion is retired/updated to the validated-name-or-localized-unknown contract and that the complete configured gate is rerun with exact file/command evidence.
- Retain product/data-contract protections: no inferred names, no raw IDs as user-facing labels, explicit unavailable/unknown handling, reconciliation, inert labels, and no weakened validation diagnostics.
- Retain the mandatory Version/Last update/Release date footer and truthful Preview/Not released/Unavailable semantics.
- Do not edit `site/` or other role folders; do not execute tests or call Git, provider, lifecycle, deploy, merge, or release operations.
