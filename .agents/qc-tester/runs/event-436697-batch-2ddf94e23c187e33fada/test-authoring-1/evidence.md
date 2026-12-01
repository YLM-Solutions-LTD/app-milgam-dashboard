# QC test-authoring session log

Batch `event-436697-batch-2ddf94e23c187e33fada`; stage `test-authoring`; cycle 1; process attempt 1. Node.js v20.20.2. No real token, tenant/API request, provider operation, lifecycle mutation, preview access, deployment, Git, or GitHub operation was used.

## Inputs and traceability

- Shared plan/task board revision 20; handled action order exactly `[583499]`; `includeDescription: false`.
- Structure tasks: `T-401` through `T-407`.
- Read-only inputs: frozen action/event, controller-host-harness README/vendor fixture, shared plan/tasks, and all accepted/current reports for this batch through implementation-1.
- New deterministic QC: `tests/qc/three-dashboard-qc.test.mjs`, SHA-256 `57cf4f200c4e484d39a4538e157c5a391e4c6ccc9d97bcafb707543165de29f2`.
- The test uses synthetic postMessage/API context only. Existing harness coverage initializes the actual packaged SimplyVibe SDK and verified GuestBridge. Packaged/controller SDK SHA-256 matches: `ee67f5ae15c70fee8443701b4391946a2275d922acdf9d1797c69dad3c414bf1`.

## Complete discovered inventory

- Site root/configured glob: `site/tests/*.test.js`: 13 JS files. No site MJS/CJS/spec files.
- QC configured roots: `tests/qc/*.test.js tests/qc/*.test.mjs`: 1 JS and 5 MJS files. No QC CJS/spec files.
- UAT configured root: `tests/uat/*.test.mjs`: 5 MJS files. No UAT JS/CJS/spec files.
- Controller harness: 1 MJS file.

## Exact commands and results

1. `timeout 120s node --test tests/qc/*.test.js tests/qc/*.test.mjs`
   - Initial authoring run: exit 1; 56 passed, 1 failed, 0 skipped/cancelled/todo.
   - Failure: new QC expected a non-contractual `releaseFields` object shape and long date formatting. Actual packaged renderer correctly returned localized text plus the frozen short locale date, Preview, and Not released. This was a test-infrastructure assertion defect, not an app defect.
   - Corrective scope: only `tests/qc/three-dashboard-qc.test.mjs`; assertion now checks normative frozen metadata, Preview, Not released, and no runtime/effect source without assuming an internal object shape.
2. `timeout 120s node --test tests/qc/*.test.js tests/qc/*.test.mjs`
   - Final complete QC rerun: exit 0; 57 passed, 0 failed, 0 skipped/cancelled/todo; 668.600 ms.
3. `(cd site && timeout 120s npm test)`
   - Exit 0; configured `node --test tests/*.test.js`; 74 tests passed (72 top-level subtests), 0 failed/skipped/cancelled/todo; 421.029 ms.
   - Includes real declared/locked XState 4.38.3 and `dashboard-machine.test.js`.
4. `timeout 120s node --test tests/uat/*.test.mjs`
   - Exit 0; 42 passed, 0 failed/skipped/cancelled/todo; 532.144 ms.
5. `timeout 120s node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs`
   - Exit 0; 2 passed, 0 failed/skipped/cancelled/todo; 83.900 ms.

Final aggregate: 175 passed, 0 failed, 0 skipped across the four configured inventories. The preserved initial test-authoring assertion failure is not included in the final aggregate and is documented above.

## Current-board QC coverage

- `T-401`: three semantic tabs/panels, one active roving tab, arrow/Home/End focus contract, RTL direction logic, 44px target, repeated-selection isolation, localized runtime-state source contracts, and 320/768/1440-responsive CSS gates.
- `T-402`–`T-404`: supported facts remain available; absent management SLA/trend, equipment classification, and approval coverage contracts remain visibly and truthfully unavailable rather than fabricated.
- `T-404`/`T-405`: exact verified `Navigate {Url:"#/Permits/Dashboard"}`, pending single-flight lock, readiness, failure recovery, and guarded focus restoration.
- `T-405`: wrong source/origin/API mapping/missing token produces zero fetches; hostile labels are escaped as inert text; existing complete suites cover 400/401/403/500, malformed/empty, terminal authorization, stale retention, revocation, out-of-order generations, repeated refreshes, paging, and maximum fixtures.
- `T-406`: exactly one semantic footer outside state content; labels Version, Last update, Release date; visible across waiting/no-context/loading/empty/error/stale/ready because state rendering does not replace it; malformed/absent values unavailable; preview explicitly Preview/Not released; no runtime clock, fetch, postMessage, auth, or command effect.
- `T-407`: complete extension-aware inventories, real XState 4.38.3, byte-identical packaged SDK, actual GuestBridge Ready/Navigate, held-command revocation with zero old effect, and fresh session recovery.

## Limitations

- No controller-supplied exact preview URL/head/digest exists in the current inputs. Therefore no exact-preview browser screenshots, computed 320/768/1440 geometry, actual accessibility tree/contrast/zoom, delivered headers, browser console/network waterfall, long-task/DOM measurement, or stamped head/publication equality is claimed. Those remain preview-review gates.
- Synthetic fixture permission decisions do not prove deployed-tenant permissions, report contracts, or live server data. The missing action-referenced specification means management, equipment, and approvals expansion stays product/API-contract gated and truthfully unavailable.
- Source-level responsive/RTL/LTR/a11y contracts and deterministic local lifecycle behavior pass; production publication and release metadata stamping remain controller-owned.

## Findings

- `qc-test-authoring-exact-preview-unavailable-v1` — info/high — `T-401,T-405,T-406,T-407`: exact-preview browser verification is unavailable because no preview identity was supplied; deterministic tests are authored and passing, but preview behavior is not inferred.
- `qc-test-authoring-report-contracts-unavailable-v1` — info/high — `T-402,T-403,T-404,T-405`: the referenced specification/report contracts are absent. The candidate passes the safe requirement by keeping unsupported metrics visibly unavailable; live formulas and tenant report permissions cannot be verified.

