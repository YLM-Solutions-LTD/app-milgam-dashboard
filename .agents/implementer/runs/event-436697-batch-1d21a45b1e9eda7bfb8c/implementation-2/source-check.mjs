import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = "/workspace/src/apps/milgam-dashboard/site";
const [app, snapshot, machine, css, html] = await Promise.all([
  readFile(`${root}/app.js`, "utf8"),
  readFile(`${root}/current-snapshot.js`, "utf8"),
  readFile(`${root}/dashboard-machine.js`, "utf8"),
  readFile(`${root}/app.css`, "utf8"),
  readFile(`${root}/index.html`, "utf8")
]);
assert.match(snapshot, /status: "revoked"/);
assert.match(snapshot, /data: null, lastGoodData: null/);
assert.match(app, /AUTHORIZATION_REVOKED/);
assert.match(app, /ההרשאה בוטלה/);
assert.match(app, /snapshotRefreshElement\.disabled[\s\S]*terminal/);
assert.match(machine, /authorizationRevoked: \{ type: "final" \}/);
assert.match(css, /\.link-button \{[^}]*min-inline-size: 44px;[^}]*min-block-size: 44px;/);
assert.equal((html.match(/data-simplyvibe-release/g) || []).length, 1);
console.log(JSON.stringify({ revokedState: true, dataCleared: true, retryHitArea: "44x44", oneFooter: true }));
