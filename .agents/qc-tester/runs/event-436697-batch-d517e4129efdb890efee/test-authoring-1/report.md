{
  "schemaVersion": 1,
  "batchKey": "event-436697-batch-d517e4129efdb890efee",
  "appName": "milgam-dashboard",
  "stage": "test-authoring",
  "cycle": 1,
  "processAttempt": 1,
  "outcome": "blocked",
  "handledActionIds": [583618, 584366, 584470],
  "includeDescription": false,
  "roles": [{
    "role": "qc-tester",
    "verdict": "reject",
    "taskIds": ["T-501", "T-502", "T-503", "T-504", "T-505"],
    "evidence": [
      ".agents/qc-tester/runs/event-436697-batch-d517e4129efdb890efee/test-authoring-1/evidence.md",
      ".agents/qc-tester/runs/event-436697-batch-d517e4129efdb890efee/test-authoring-1/site-tests.tap",
      ".agents/qc-tester/runs/event-436697-batch-d517e4129efdb890efee/test-authoring-1/qc-tests.tap",
      ".agents/qc-tester/runs/event-436697-batch-d517e4129efdb890efee/test-authoring-1/uat-tests.tap",
      ".agents/qc-tester/runs/event-436697-batch-d517e4129efdb890efee/test-authoring-1/controller-harness.tap",
      ".agents/qc-tester/runs/event-436697-batch-d517e4129efdb890efee/test-authoring-1/current-batch-qc.tap"
    ]
  }],
  "summary": "Deterministic QC authored and executed with synthetic fixtures. Site 74/74, QC 65/65, authored batch checks 8/8, and actual SDK/GuestBridge harness 2/2 passed. UAT is 41/42 because legacy UAT-403 still expects raw equipment type ID 3 where the current contract requires an explicit unknown label without a validated name. Exact preview identity and browser evidence were unavailable.",
  "findings": [{
    "fingerprint": "uat-403-equipment-breakdown-raw-id-expectation-v1",
    "severity": "medium",
    "confidence": "high",
    "taskIds": ["T-502", "T-505"],
    "status": "open",
    "summary": "The configured UAT suite asserts a raw equipment type ID as the user-facing label when the fixture omits a validated type name; current implementation returns the required explicit unknown label, leaving the complete UAT gate red.",
    "reproduction": "Run `node --test tests/uat/*.test.mjs`; failure is `tests/uat/three-dashboard.uat.test.mjs:44-52` with expected [[\"3\",2]] and actual [[\"סוג ציוד לא זמין\",2]]."
  }],
  "limitations": [
    "No exact controller-supplied preview URL/identity for PR #11 commit c807806975335af852890390c985f9fd1e8a3f04.",
    "No browser screenshot, computed responsive/accessibility/visual, delivered header, stamped publication, or real tenant permission evidence.",
    "Workbook-dependent SLA, treatment classifications, and additional coverage metrics remain deferred.",
    "No source, shared artifact, provider, lifecycle, deployment, merge, or release state was changed."
  ],
  "passCounts": {"site": {"pass": 74, "fail": 0}, "qc": {"pass": 65, "fail": 0}, "authoredBatch": {"pass": 8, "fail": 0}, "uat": {"pass": 41, "fail": 1}, "controllerHarness": {"pass": 2, "fail": 0}}
}
