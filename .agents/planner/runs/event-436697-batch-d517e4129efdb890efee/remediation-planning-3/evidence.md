# Remediation planning cycle 3 evidence

Process attempt: 1. Shared plan revision 5 and task board `T-501`–`T-505` were revised in place; task IDs and frozen action order were preserved.

## Current finding

- Fingerprint: `qc-preview-identity-unavailable-cycle2`.
- Severity/confidence: high/high.
- Assigned tasks: `T-501`, `T-504`, `T-505`.
- Input evidence: `/workspace/.simplyvibe/input/remediation-cycle-3.json` says synthetic fixture suites pass, but no controller-supplied exact preview identity was available for deployed-preview verification.
- Verified interpretation: this is an evidence-availability/readiness blocker, not proof of a source defect. Exact-preview checks are therefore deferred until publication; no URL or browser result is fabricated in planning.

## Accepted prior evidence

- `/workspace/.simplyvibe/input/pending-actions.json` freezes action order and identifies `584366` as the duplicate reference.
- `.agents/implementer/report.md` and `.agents/implementer/runs/event-436697-batch-d517e4129efdb890efee/implementation-1/report.md` document source-contract evidence and synthetic results without exact-preview proof.
- `.agents/qc-tester/report.md` preserves the distinction between synthetic test evidence and deployed-browser verification.
- Harness README requires actual packaged SimplyVibeClient/GuestBridge, trusted `https://milgam.ylm.co.il` interception, no fake adapter/readiness/executeCommand, exact Navigate semantics, and truthful unsupported results.
- The stale raw-ID expectation is not a product defect: accepted reports document that the approved contract is validated human-readable equipment names, or the explicit localized unknown label when a name is absent; the test must align to that contract rather than regress the UI.

## Required resolution

1. Controller publishes an exact preview URL/identity and stamped candidate binding to commit `c807806975335af852890390c985f9fd1e8a3f04`.
2. Reviewer records URL, commit binding, asset digest or equivalent public identity proof, runtime identity, timestamp, and browser capture/log references before executing or claiming exact-preview checks.
3. Browser checks run against that exact preview at 320×844, 390×844, and 1440×900 in RTL and LTR, covering management/equipment/permits, states, footer, navigation, accessibility, console/network/disclosure, and responsive overflow.
4. Until publication, exact-preview checks are `unavailable` and release readiness is blocked; after publication, if any identity element is missing, mismatched, inaccessible, or substituted, preserve that result. Synthetic suites remain separately reported and do not override the gate.

## Planned command inventory gate

Rediscover all `*.test.{js,mjs,cjs}` and `*.spec.{js,mjs,cjs}` immediately before execution. Run and report separately:

```text
cd /workspace/src/apps/milgam-dashboard/site && npm test
node --test tests/qc/*.test.js tests/qc/*.test.mjs
node --test tests/uat/*.test.mjs
node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs
```

No command was run in planning.

## Release-footer reference

- Normative plan references: `.agents/shared/plan.md` mandatory release footer section and `site/assets/release-footer.css`, `site/assets/release-footer.js`, and `site/index.html:62-73` as existing implementation evidence.
- Required metadata remains visible in every state: `Version`, `Last update`, and `Release date`; preview values must be `Preview` / `Not released`, and absent or malformed metadata must be `Unavailable`.
- This run does not verify delivered preview metadata or browser geometry; those remain exact-preview evidence gates.
