# UAT evidence

## Inventory

- Site: 12 `site/tests/*.test.js`; no MJS/CJS/spec files. Configured by `site/package.json` as `node --test tests/*.test.js`.
- QC: 6 tests after current QC authoring: 1 JS and 5 MJS; no CJS/spec files.
- UAT: 5 MJS after this role added `tests/uat/three-dashboard.uat.test.mjs`; no JS/CJS/spec files.
- Controller harness: 1 MJS.
- Historical `.agents/*/runs/` files were excluded from current test roots.

## Commands and observed results

1. Discovery probe `timeout 120s node --test tests/uat/*.test.js tests/uat/*.test.mjs` exited 1 because no UAT JS file exists and Node treated the unmatched literal glob as a path. This was not reported as a suite result; the configured/current UAT root contains only MJS.
2. First authored UAT run `timeout 120s node --test tests/uat/*.test.mjs` exited 1 with 41 pass / 1 fail. The new footer test assumed one locale-specific English date string. The test was corrected to verify the frozen stamped value is deterministic and non-unavailable without coupling to ICU formatting.
3. Fresh complete site run: `cd /workspace/src/apps/milgam-dashboard/site && timeout 120s npm test` exited 0 with 74 pass / 0 fail / 0 skipped. It includes all 12 configured JS files and real XState 4.38.3 lifecycle tests.
4. Fresh complete UAT run: `cd /workspace/src/apps/milgam-dashboard && timeout 120s node --test tests/uat/*.test.mjs` exited 0 with 42 pass / 0 fail / 0 skipped.
5. Fresh harness run: `cd /workspace/src/apps/milgam-dashboard && timeout 120s node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` exited 0 with 2 pass / 0 fail / 0 skipped.
6. Initial complete QC run exited 1 with 56 pass / 1 fail because a concurrently authored QC-owned footer assertion expected a non-contract return field and locale-specific long date. UAT did not modify the QC-owned file. After the QC owner corrected that assertion, the fresh complete rerun `cd /workspace/src/apps/milgam-dashboard && timeout 120s node --test tests/qc/*.test.js tests/qc/*.test.mjs` exited 0 with 57 pass / 0 fail / 0 skipped. The initial failure is preserved here rather than hidden.

## Acceptance evidence

- `UAT-401`–`UAT-408` cover every shared task `T-401`–`T-407`.
- Three semantic dashboard tabs/panels, keyboard arrows/Home/End, visible selection, 44px targets, logical responsive CSS, and gated unavailable content are deterministic source-level checks.
- Management preserves verified metrics and does not fabricate missing SLA/trend contracts. Equipment and approval detail remain explicitly unavailable while verified totals/counts remain described as available.
- Exact `Navigate {Url:"#/Permits/Dashboard"}` and its single-flight lock are covered, including actual SDK/GuestBridge execution in the existing UAT and controller harness.
- The packaged SDK is byte-identical to the controller fixture. No fake adapter or readiness promise is used; all fixture traffic is local and synthetic.
- Exactly one packaged release footer sits after state-dependent content and exposes Version, Last update, and Release date across waiting/loading/error/no-context/ready because it is outside the state container. Preview says `Not released`; malformed metadata is unavailable; stamps are frozen inputs rather than viewer/refresh time.

## Limitations

- No exact authorized preview/head/digest was supplied, so real browser geometry, accessibility tree, computed 320px/390px/1440px behavior, console/network capture, and stamped preview identity are not claimed.
- Synthetic permission decisions prove the controller fixture path, not the deployed tenant's actual permission configuration or live report contracts.
- Missing management/equipment/approval product and report contracts remain truthfully gated; the tests verify non-fabrication rather than unavailable business definitions.
