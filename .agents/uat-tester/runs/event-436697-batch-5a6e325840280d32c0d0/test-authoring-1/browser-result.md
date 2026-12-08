# Bounded local browser smoke

Command: `timeout 60s node browser-smoke.mjs`

- Exit: 0; one Playwright worker; browser closed in `finally`.
- Source served/intercepted locally under exact trusted origin `https://milgam.ylm.co.il`; all API/other network traffic was aborted; no tenant traffic.
- 6/6 cases passed at `320×844`, `390×844`, `1440×900` in RTL and LTR.
- Each case observed title, 3 semantic tabs, exactly 1 release footer, no horizontal overflow (`scrollWidth === clientWidth`), host-waiting shell, and zero console errors.
- Screenshots are in `browser-evidence/` for this current run only.
- Limitation: this is host-waiting/static-shell smoke with intercepted local assets, not the full authorized host-context/data-state matrix; the required full app browser matrix remains unavailable and is not marked passed.
