# Planner report — remediation-planning cycle 3

Verdict: approve.

Tasks: T-501, T-502, T-503, T-504, T-505.

The board is revision 13 and explicitly covers the current high/high fingerprint `qc-configured-terminal-revocation-expectations-stale-event436697-cycle2-v1` at `site/tests/current-snapshot.test.js:112-126`. Implementation must change the obsolete 401/403 expectation to terminal `revoked` with data and `lastGoodData` cleared, while preserving retry-blocking and recoverable-500 retention. This site-owned failure is not assigned to QC/UAT; their independent browser checks still prove actual revocation and fresh re-entry.

Carry-forward: the four cycle-2 revocation/terminal-state/retry-target fingerprints remain open for implementation and exact-preview review. The visible Version/Last update/Release date footer contract applies in every state.

Handled exactly: `[583618,584366,584470,584539,584565,584658,584665]`.

No fixes, tests, preview verification, deployment, release approval, or controller completion are claimed.
