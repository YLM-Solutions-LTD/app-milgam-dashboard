# Planning cycle 1 evidence

## Frozen actions and recent comment reconciliation

- `/workspace/.simplyvibe/input/pending-actions.json` contains exactly the ordered actions `583618`, `584366`, and `584470`, with `includeDescription=false`.
- The frozen event evidence contains a recent comment identifying three equipment issues: display equipment type names rather than IDs, explain what the remaining values mean, and restore graphs requested by the original requirement.
- The same comment identifies two approval-data issues: missing approvals can be shown as zero despite configured requirements without entered approvals, and expired approvals can be shown as zero despite visible expired approvals.
- Action 584366 points to duplicate report `26545`; no additional requirement is available from that reference in the frozen inputs, so no new scope is invented.
- Earlier accepted review notes state that workbook-dependent SLA, treatment classifications, and additional coverage metrics remain deferred. They are not reintroduced by this batch.

## Current source seams

- `site/equipment-breakdowns.js` groups equipment by `EquipmentTypeId`, activity, and treatment-date month; it has no type-name lookup or metric-specific explanatory contract.
- `site/app.js` renders equipment as four tables and renders approvals from aggregate `valid`, `missing`, `expired`, `veryLate`, and `approaching` values. It does not establish a requirement-level denominator or reconcile configured approvals before display.
- `site/current-snapshot.js` accepts the aggregate permits response and enforces arithmetic consistency against the response's own totals, but that does not prove the configured requirement population is complete or that missing/expired rows were included.
- `site/constants.js` and `site/api-client.js` already define browser-callable current equipment and permit requests; no new backend is proposed. If the existing API cannot provide names, required graph dimensions, or requirement-level approval facts, implementation must stop at an explicit unavailable/data-contract state and record the missing API as a blocker.
- `site/index.html` and `site/assets/release-footer.{js,css}` provide the packaged semantic footer. Every state must retain one in-flow footer with controller-stamped metadata only.

## Harness and test gate

- `/workspace/.simplyvibe/input/controller-host-harness/README.md` requires the actual packaged SDK/GuestBridge, full interception at `https://milgam.ylm.co.il/controller-host-fixture/`, no fake adapter/readiness/command implementation, no tenant/API traffic, and synthetic permissions are not tenant proof.
- The same README records a current source seam: `createHostServices` defaults to `globalThis.SimplyVibeHostAdapter`, while the guest must package and instantiate the verified SDK. The plan treats verified SDK bootstrap as an implementation/release gate, not as a planner claim or a permission result.
- Current discovery: 12 `site/tests/*.test.js`, 5 QC tests (1 JS and 4 MJS), 4 UAT MJS tests, and 1 harness MJS test; no applicable CJS or spec files.
- Exact future commands: `cd /workspace/src/apps/milgam-dashboard/site && npm test`; `node --test tests/qc/*.test.js tests/qc/*.test.mjs`; `node --test tests/uat/*.test.mjs`; `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs`.
- This planning run does not execute or claim these suites. The eventual candidate gate must rediscover the inventory, preserve command output and skips, and cover the new equipment and approval contracts plus all existing lifecycle, accessibility, RTL/LTR, footer, disclosure, performance, and Navigate behavior.

## Footer contract

- Every state retains exactly one in-flow builder footer with the labels `Version`, `Last update`, and `Release date`.
- Preview semantics are `Preview` and `Not released`; missing or malformed metadata is `Unavailable`.
- Runtime clocks, API dates, event dates, refresh timestamps, and user-entered values cannot substitute for controller-stamped release metadata; the footer performs no network, auth, or host-command work.

## Truthful preview/release boundary

- No exact preview metadata is supplied to this planner for the requested commit, so preview URL, asset hashes, and runtime results remain unavailable rather than inferred.
- The review task must use only the exact commit named by 583618 and must report unavailable where evidence is absent. It must not substitute a later PR head, deployed production, or a synthetic permission result.
