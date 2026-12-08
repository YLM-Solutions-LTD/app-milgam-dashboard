# Implementation cycle 2 evidence

## Scope

- Batch: `event-436697-batch-d517e4129efdb890efee`
- Cycle: 2
- Frozen actions, in order: `583618`, `584366`, `584470`
- Tasks: `T-501`–`T-505`
- Source ownership respected: no application source change was required; `site/` remains browser-only.

## Source evidence

- `site/equipment-breakdowns.js:23-35` groups by validated `EquipmentTypeName` and returns `סוג ציוד לא זמין` when a name is absent; it never uses `EquipmentTypeId` as a display fallback.
- `site/current-snapshot.js:83-104` requires an equipment envelope, validates IDs, detects conflicting duplicate/type identities, and reconciles the unique population.
- `site/app.js:345-383` renders reconciled approval counts and denominator/date, and visibly explains equipment population, activity treatment, Israeli-calendar month handling, and unknown-name behavior.
- `site/app.js:396-420` performs one guarded exact `Navigate` command after SDK verification and restores focus safely.
- `site/host-bootstrap.js:81-153` instantiates the packaged SDK with the exact trusted origin, registers events before `ready()`, validates the context, handles revocation/session replacement, and disposes on page hide.
- `site/index.html:62-73` contains exactly one semantic in-flow release footer and same-origin packaged assets.
- Packaged SDK hash matches the controller vendor: `ee67f5ae15c70fee8443701b4391946a2275d922acdf9d1797c69dad3c414bf1`.

## Current findings and superseded assertions

- `uat-403-equipment-breakdown-raw-id-expectation-v1`: reproduced only in the read-only UAT file `tests/uat/three-dashboard.uat.test.mjs:44-52`. The failure expects `[["3",2]]`; runtime/source behavior is `[["סוג ציוד לא זמין",2]]`. The raw-ID assertion is superseded by the approved validated-name-or-localized-unknown contract. No raw-ID fallback was added.
- `qc-403-equipment-id-detail-assertion-v1`: the configured QC command passed 65/65 in this run; no active QC failure remains. The aligned QC test asserts validated names and explicit unknown behavior. The UAT stale assertion remains outside implementer ownership and requires the owning test-authoring/controller workflow to update.

## Test inventory and exact commands

Rediscovered immediately before execution: 13 site `*.test.js`, 7 QC tests (2 JS/MJS extension groups: 1 JS and 6 MJS), 5 UAT `*.test.mjs`, 1 controller harness `*.test.mjs`, and 0 CJS/spec files.

1. `cd /workspace/src/apps/milgam-dashboard/site && npm test` — PASS, 74/74, 0 skipped.
2. `node --test tests/qc/*.test.js tests/qc/*.test.mjs` — PASS, 65/65, 0 skipped.
3. `node --test tests/uat/*.test.mjs` — FAIL, 41/42, 1 failure, 0 skipped; only the superseded raw-ID assertion above.
4. `node --test /workspace/.simplyvibe/input/controller-host-harness/host-fixture.test.mjs` — PASS, 2/2, 0 skipped; actual packaged SDK/GuestBridge, intercepted synthetic traffic, exact Navigate and revocation/session behavior.

Logs: `npm-test.log`, `qc-test.log`, `uat-test.log`, `harness-test.log`; inventory: `inventory.txt`.

## Deferred / unavailable

- No controller-supplied exact preview URL or asset binding for PR #11 commit `c807806975335af852890390c985f9fd1e8a3f04` was available. Exact-preview screenshots, browser geometry, delivered headers, and stamped-head equality are deferred and unclaimed.
- A local browser executable/Playwright package was unavailable, so no additional bounded browser run was possible beyond the controller host harness. This is not represented as preview approval.
- Deployed tenant permissions and live API contracts remain controller-owned; no tenant traffic, provider, lifecycle, deployment, merge, or release action was performed.
