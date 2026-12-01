# Security review plan — cycle 3

- Reconcile the sole remediation-cycle-3 fingerprint against the current revision-20 tree with a fresh bounded execution of the exact configured site suite.
- Review every shared task `T-401` through `T-407` for explicit host/source/origin/session binding, API-origin and bearer confinement, revocation and generation isolation, inert untrusted rendering, exact Navigate behavior, and fail-closed verification.
- Verify the release-footer plan requires one all-state footer, controller-stamped Git/source/publication facts, preview “Not released,” unavailable invalid metadata, and no runtime/auth dependency.
- Use the controller harness contract as read-only evidence; do not contact a real tenant, inject a fake SDK adapter, or claim preview/tenant/release completion.

