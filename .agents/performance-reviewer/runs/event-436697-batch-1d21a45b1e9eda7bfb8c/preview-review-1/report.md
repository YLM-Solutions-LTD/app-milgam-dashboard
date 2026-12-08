{
  "role": "performance-reviewer",
  "reviewer_role": "performance-reviewer",
  "batch": "event-436697-batch-1d21a45b1e9eda7bfb8c",
  "app": "milgam-dashboard",
  "stage": "preview-review",
  "cycle": 1,
  "attempt": 2,
  "preview": "https://af3639ff.app-milgam-dashboard.pages.dev",
  "head": "03c47862e320c73db39d3f714007eea7231ba49f",
  "verdict": "approve",
  "taskIds": ["T-501", "T-502", "T-503", "T-504", "T-505"],
  "findings": [],
  "summary": "No measurable browser or API-efficiency defect found in the exact preview under synthetic real-SDK/GuestBridge fixtures.",
  "evidence": [
    "Chromium 140 packaged runtime: 390x844 and 1440x900 authenticated runs each made exactly 8 initial API calls: 3 current snapshot calls, 1 permits GET, and 4 analytical POST calls.",
    "Current snapshot POST bodies were exactly {}. Initial API response sizes were 276, 373, and 153 decoded bytes for current events, permits, and current equipment; analytical responses were 83, 68, 364, 240, and 386 bytes.",
    "Both authenticated viewports measured 163 live DOM elements, zero horizontal overflow, zero PerformanceObserver long tasks, one release footer, and no browser console errors.",
    "Direct no-context exact-preview load at 390x844 made zero API requests; it measured 79 DOM elements and one footer.",
    "Preview footer exposed version 03c47862e320 (Preview), updated 8.12.2026 21:41, and Not released, binding the observed asset to the supplied head.",
    "Full measurements are in evidence/preview-measurements.json."
  ],
  "reproduction": [
    "Discover runtime with command -v playwright; playwright --version; npm root -g.",
    "Run the disposable Playwright probe from a temporary directory outside /workspace; serve the controller fixture through https://milgam.ylm.co.il, load the exact preview in the iframe, use the real packaged GuestBridge/SDK, intercept https://api.ylm.co.il routes locally, and never send tenant traffic.",
    "For each viewport, wait for #snapshot-heading, wait 1000 ms, capture API requests/responses, DOM count, longtask entries, scrollWidth/clientWidth, footer count/text, and console errors.",
    "For no-context coverage, navigate directly to the exact preview without a host fixture, wait 3500 ms, and assert zero api.ylm.co.il requests."
  ],
  "fingerprints": []
}
