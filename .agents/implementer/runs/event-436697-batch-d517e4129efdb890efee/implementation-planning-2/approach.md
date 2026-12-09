# Implementer approach — remediation planning cycle 2

This is a plan-only remediation pass for `milgam-dashboard`, batch
`event-436697-batch-d517e4129efdb890efee`, cycle 2. I read the controller inputs,
shared plan/tasks, accepted planner/QC/UAT/performance/security/UI reports, the
prior implementer planning report, and the controller harness README as
read-only evidence.

Frozen actions are acknowledged in the required order: `583618`, `584366`,
`584470`. Action `583618` remains exact-commit review-only; `584366` is the
duplicate reference to report `26545`; `584470` is limited to the evidenced
equipment naming/explanation/missing-graph and trustworthy approval
missing/expired requirements.

No `site/`, shared input, controller artifact, other role home, Git/provider,
deployment, merge, release, lifecycle, or test-source file was changed. No
test command or browser suite was run. The current remediation findings are
recorded as pending test-authoring/implementation work, not as completed fixes.

Planning principles:

- Keep raw IDs out of user-facing equipment labels. A validated
  `EquipmentTypeName` is the label; otherwise use the explicit localized
  unknown label (`סוג ציוד לא זמין` in the supplied Hebrew fixture).
- Preserve `site/equipment-breakdowns.js:23-35` and
  `site/current-snapshot.js:83-104` validation/reconciliation behavior; do not
  weaken diagnostics to satisfy a stale assertion.
- Use the actual packaged SimplyVibeClient/GuestBridge with fully intercepted
  controller-harness traffic. No global/fake adapter, fake readiness, fake
  command path, or real tenant/API traffic is acceptable.
- Keep the builder footer in flow and outside state-dependent panels in every
  state. It must show Version, Last update, and Release date; preview is
  `Preview` / `Not released`, while missing or malformed metadata is
  `Unavailable`. No runtime/API/event/user date may substitute.
- The later verification stage must rediscover every supported JS/MJS/CJS and
  spec extension immediately before sequential execution. The planning stage
  does not launch concurrent or full browser suites.
