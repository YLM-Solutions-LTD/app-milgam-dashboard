# UI-designer preview review approach

- Review exact preview `https://eef5be9c.app-milgam-dashboard.pages.dev` at supplied head `309dd7955d3aad6b938ff6ba1bcea4283f4ab6c` only.
- Reconcile frozen actions in order: `583618, 584366, 584470, 584539, 584565, 584658, 584665`; review shared tasks `T-501` through `T-505`.
- Use the packaged controller-host harness, real GuestBridge/SimplyVibeClient runtime, synthetic postMessage context, and locally intercepted API fixtures. No real tenant token or live tenant traffic.
- Probe ready/loading/error/no-context/revoked/re-entry behavior, footer metadata, RTL/LTR responsive containment at 320x844, 390x844, and 1440x900, keyboard focus, permit navigation, and visible terminal authorization state.
- Record exact commands, runtime/URL/head binding, screenshots, browser results, and stable fingerprints in this run folder. Do not modify site, tests, shared board, Git, deployment, or lifecycle state.
