import https from "node:https";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("/usr/local/lib/node_modules/@playwright/test/node_modules/playwright");
const root = "/workspace/src/apps/milgam-dashboard";
const harness = "/workspace/.simplyvibe/input/controller-host-harness";
const certDir = fs.readFileSync("/tmp/milgam-impl2-dir", "utf8").trim();
const key = fs.readFileSync(path.join(certDir, "key.pem"));
const cert = fs.readFileSync(path.join(certDir, "cert.pem"));
const evidence = path.join(root, ".agents/implementer/runs/event-436697-batch-5a6e325840280d32c0d0/implementation-2/evidence/app-page-matrix");
fs.mkdirSync(evidence, { recursive: true });

const mime = { html: "text/html", css: "text/css", js: "text/javascript", json: "application/json", png: "image/png" };
const server = https.createServer({ key, cert }, (request, response) => {
  const host = String(request.headers.host || "").split(":")[0];
  let file;
  if (host === "milgam.ylm.co.il" && request.url.startsWith("/controller-host-fixture/")) {
    file = path.join(harness, request.url.slice("/controller-host-fixture/".length).split("?")[0] || "index.html");
  } else if (host === "fixture.pages.dev" && request.url.startsWith("/site/")) {
    file = path.join(root, "site", request.url.slice("/site/".length).split("?")[0] || "index.html");
  }
  if (!file || !file.startsWith(root) && !file.startsWith(harness) || !fs.existsSync(file)) {
    response.writeHead(404); response.end("not found"); return;
  }
  const ext = path.extname(file).slice(1);
  response.writeHead(200, { "content-type": mime[ext] || "application/octet-stream" });
  fs.createReadStream(file).pipe(response);
});

const pages = [];
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox", "--host-resolver-rules=MAP milgam.ylm.co.il 127.0.0.1,MAP fixture.pages.dev 127.0.0.1"] });
try {
  await new Promise(resolve => server.listen(443, "127.0.0.1", resolve));
  const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 390, height: 844 }, locale: "he-IL" });
  await context.route("https://api.ylm.co.il/**", async route => {
    const url = route.request().url();
    let body = { Items: [], TotalCount: 0 };
    if (url.endsWith("MilgamDashboardCurrentEvents/Search")) body = { Items: [
      { ScopeKey: "overall", TotalCount: 0, OpenCount: 0, AsOf: "2026-12-01T00:00:00" },
      { ScopeKey: "headquarters", TotalCount: 0, OpenCount: 0, AsOf: "2026-12-01T00:00:00" },
      { ScopeKey: "branches", TotalCount: 0, OpenCount: 0, AsOf: "2026-12-01T00:00:00" }
    ], TotalCount: 3 };
    else if (url.endsWith("permitsDashboard")) body = { EvaluationDate: "2026-12-01", Totals: { Required: 0 }, Charts: {
      CoverageGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "InEffect" }, { Key: "Uncovered" }] }] },
      IssuesGauge: { Data: [{ Key: "Requirements", Values: [{ Key: "ApproachingExpiration" }, { Key: "Expired" }, { Key: "VeryLate" }, { Key: "Missing" }] }] }
    }};
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(body) });
  });
  for (const [index, cell] of [
    [320, "rtl"], [320, "ltr"], [390, "rtl"], [390, "ltr"], [1440, "rtl"], [1440, "ltr"]
  ].entries()) {
    const [width, direction] = cell;
    const page = await context.newPage();
    pages.push(page);
    await page.setViewportSize({ width, height: 844 });
    const consoleErrors = [], requests = [];
    page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
    page.on("request", request => { if (request.url().includes("api.ylm.co.il")) requests.push({ method: request.method(), url: request.url() }); });
    await page.goto("https://milgam.ylm.co.il/controller-host-fixture/index.html?preview=" + encodeURIComponent("https://fixture.pages.dev/site/index.html"), { waitUntil: "networkidle", timeout: 15000 });
    await page.frameLocator("iframe#guest").locator("#snapshot-region").waitFor({ state: "visible", timeout: 10000 });
    const frame = page.frames().find(candidate => candidate.url().includes("fixture.pages.dev/site"));
    await frame.evaluate((dir) => { document.documentElement.dir = dir; }, direction);
    const footer = await frame.locator("footer[data-simplyvibe-release]").innerText();
    const overflow = await frame.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
    const title = await frame.locator("h1").innerText();
    const screenshot = path.join(evidence, `matrix-${width}-${direction}.png`);
    await page.screenshot({ path: screenshot, fullPage: true });
    pages.push(page);
    fs.writeFileSync(path.join(evidence, `matrix-${width}-${direction}.json`), JSON.stringify({ width, direction, title, footer, overflow, consoleErrors, requests, performance: await frame.evaluate(() => ({ dom: document.querySelectorAll("*").length, longTasks: performance.getEntriesByType("longtask").length })) }, null, 2));
  }
  const page = pages[0];
  const frame = page.frames().find(candidate => candidate.url().includes("fixture.pages.dev/site"));
  await frame.locator("[data-dashboard-tab=approvals]").click();
  await frame.locator("[data-dashboard-panel=approvals]").waitFor();
  const effectBefore = await page.evaluate(() => window.controllerHarness?.effects?.length || 0);
  const permitButton = frame.locator("[data-permit]").first();
  if (await permitButton.count()) await permitButton.click();
  await page.waitForTimeout(50);
  const effectAfter = await page.evaluate(() => window.controllerHarness?.effects?.length || 0);
  fs.writeFileSync(path.join(evidence, "host-command-check.json"), JSON.stringify({ effectBefore, effectAfter, exactUrl: await page.evaluate(() => window.location.hash) }, null, 2));
  console.log(JSON.stringify({ cells: 6, effectBefore, effectAfter, evidence }, null, 2));
} finally {
  for (const page of pages) await page.close().catch(() => {});
  await browser.close().catch(() => {});
  await new Promise(resolve => server.close(resolve));
}
