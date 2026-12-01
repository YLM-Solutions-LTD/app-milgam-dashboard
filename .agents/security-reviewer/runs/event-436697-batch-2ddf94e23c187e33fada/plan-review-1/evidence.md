# Security plan-review evidence

## Reviewed scope

- Shared revision 15: `.agents/shared/plan.md` and `.agents/shared/tasks.json`.
- Frozen source: action `583499` only, in exact order; `includeDescription=false`.
- Controller harness: `/workspace/.simplyvibe/input/controller-host-harness/README.md`.
- Builder footer contract and packaged renderer: `references/release-footer.md` and `assets/release-footer.js` under the builder skill.
- Accepted top-level role reports and immutable prior security reports were treated as historical evidence only.
- Current source was inspected read-only to distinguish an acceptance-contract gap from a presently demonstrated source vulnerability.

## Task-by-task security disposition

- `T-401`: generation isolation, state separation, revocation, and distinct verified re-entry are specified. The plan does not explicitly make rejected/direct/fallback contexts produce zero authenticated or host effects.
- `T-402`: endpoint/field/authorization-scope confirmation, complete-envelope validation, reconciliation, and bounded errors are appropriate. Hostile label rendering needs an explicit inert-DOM acceptance probe under the shared verification task.
- `T-403`: strict classification/reconciliation gates and no inference from absent fields are appropriate. Hostile type/division labels need the same inert-DOM probe.
- `T-404`: exact fixed `Navigate {Url:"#/Permits/Dashboard"}`, activation, readiness, revocation, and held-release denial are explicit. Same source/origin/session response binding should be an explicit acceptance assertion rather than inherited context.
- `T-405`: fixed reviewed endpoints, host-token client, bounded diagnostics, terminal 401/403/revocation, strict CSP, same-origin runtime assets, and atomic validation are sound. The plan does not explicitly require normalized approved HTTPS API-origin confinement or hostile-label non-execution in acceptance.
- `T-406`: exactly one builder-packaged all-state footer, controller-only version/source/publication stamps, invalid metadata as unavailable, preview as not released, no runtime-time substitution, and zero network/auth dependency match the builder contract.
- `T-407`: actual packaged SDK/GuestBridge, fully local interception, external-traffic abort, lifecycle/Navigate checks, and complete JS/MJS/CJS inventory are explicit. However, its acceptance scenarios omit negative parent/source/origin/API-destination cases, direct/fallback zero-effect assertions, same-channel command reply binding, and executable hostile-label probes.

## Concrete source comparison

Current source already contains important controls: `site/host-context.js:61-71` restricts API destinations to HTTPS origins approved for the accepted host; `site/host-context.js:119-139` requires the parent source and allowlisted origin; `site/host-bootstrap.js:49-53` binds session messages to parent, origin, protocol, version, type, and source; `site/host-bootstrap.js:81-139` uses the real SDK and generation/session verification. These controls show the missing plan assertions are practical and regression-testable. They do not cure the plan defect because this batch replaces the dashboard structure and revision 15 does not require those controls to be proven for the new candidate.

## Footer trust assessment

`T-406` explicitly matches the packaged footer: exact `preview`/`production` environment handling, 12-character Git version, trusted latest-site-source commit time, frozen production publication time, preview `Not released`, invalid/absent metadata unavailable, one footer outside state content, and no API/auth dependency. No footer security defect was identified at plan level.

## Limitations

- Plan review only: no suite pass, candidate implementation, exact preview, tenant authorization, deployment, release, or controller completion is claimed.
- The missing referenced specification/report contracts are product/API decision gates, not security evidence and not a reason to invent endpoints or metrics.
- Synthetic fixture permission decisions cannot prove deployed-tenant permissions.
