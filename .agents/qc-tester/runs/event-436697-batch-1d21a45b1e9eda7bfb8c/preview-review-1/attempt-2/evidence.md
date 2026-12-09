# Evidence index

- `exact-preview-qc.mjs`: current-run exact-preview harness source.
- `exact-preview-matrix.json`: 18 cells, request/response/console/failed-request/footer/overflow/DOM/button measurements, screenshots, and finding details.
- `exact-preview-revocation.json`: exact-preview 401, expected `ERR_ABORTED` on `CurrentEvents/Search`, terminal state, and generation-2 recovery.
- `screenshots/`: fresh current-run screenshots for all 18 matrix cells.
- `controller-harness.tap`: real SDK/GuestBridge handshake, Navigate, revocation/re-entry, 2/2 pass.
- `site-tests.tap`: site package, 74/74 pass.
- `qc-local-tests.tap`: selected app QC, 11/11 pass.
