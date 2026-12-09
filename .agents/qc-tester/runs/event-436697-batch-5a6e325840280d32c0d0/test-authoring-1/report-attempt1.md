# QC test-authoring report

```json
{
  "verdict": "blocked",
  "role": "qc-tester",
  "taskIds": ["T-501", "T-502", "T-503", "T-504", "T-505"],
  "evidence": [
    ".agents/qc-tester/runs/event-436697-batch-5a6e325840280d32c0d0/test-authoring-1/evidence-attempt1.md",
    ".agents/qc-tester/runs/event-436697-batch-5a6e325840280d32c0d0/test-authoring-1/tmp/browser-matrix-attempt2/browser-matrix-attempt2.json",
    "tests/qc/current-batch-qc.test.mjs",
    "tests/qc/sdk-bridge-qc.test.mjs"
  ],
  "findings": [
    {
      "fingerprint": "uat-native-permit-fixture-legacy-contract-cycle1",
      "severity": "high",
      "confidence": "high",
      "taskIds": ["T-501", "T-503", "T-505"],
      "status": "blocking",
      "evidence": "evidence-attempt1.md"
    },
    {
      "fingerprint": "qc-app-rendered-browser-matrix-unavailable-local-v2",
      "severity": "high",
      "confidence": "high",
      "taskIds": ["T-504", "T-505"],
      "status": "blocking",
      "evidence": "evidence-attempt1.md"
    }
  ],
  "summary": "Local site 74/74, QC 66/66, and real-SDK harness 2/2 pass. UAT is 41/47 with six legacy native-permit fixture failures. The required stateful app-page browser matrix is unavailable in the supplied protocol-only harness. Preview identity is deferred to preview-review."
}
```
