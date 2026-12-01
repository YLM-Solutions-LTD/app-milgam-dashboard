import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("T-401/T-402/T-403/T-404: exposes three semantic dashboards and truthful gated states", async () => {
  const [html, app, css] = await Promise.all([
    readFile(new URL("../index.html", import.meta.url), "utf8"),
    readFile(new URL("../app.js", import.meta.url), "utf8"),
    readFile(new URL("../app.css", import.meta.url), "utf8")
  ]);
  assert.equal((html.match(/role="tab"/g) || []).length, 3);
  assert.equal((html.match(/role="tabpanel"/g) || []).length, 3);
  assert.match(html, /data-dashboard-tab="management"[\s\S]*data-dashboard-tab="equipment"[\s\S]*data-dashboard-tab="approvals"/);
  assert.match(html, /מדדי SLA והמגמה החדשים יוצגו לאחר אישור חוזה הדוחות/);
  assert.match(html, /סיווג טיפולים[\s\S]*רק לאחר אישור חוזה הדוח/);
  assert.match(html, /כיסוי לפי סניף וסוג יוצג רק לאחר אישור/);
  assert.match(app, /ArrowLeft[\s\S]*ArrowRight[\s\S]*Home[\s\S]*End/);
  assert.match(app, /panel\.hidden = panel\.dataset\.dashboardPanel !== key/);
  assert.match(css, /\[role="tab"\][\s\S]*min-block-size:\s*44px/);
});

test("T-406: the single release footer remains outside every dashboard panel", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  assert.equal((html.match(/data-simplyvibe-release/g) || []).length, 1);
  assert.ok(html.indexOf("data-dashboard-panel=\"approvals\"") < html.indexOf("data-simplyvibe-release"));
});
