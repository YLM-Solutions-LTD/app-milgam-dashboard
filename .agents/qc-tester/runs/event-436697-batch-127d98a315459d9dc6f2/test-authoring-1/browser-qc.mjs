import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("/usr/local/lib/node_modules/@playwright/test/node_modules/playwright");
const root = "/workspace/src/apps/milgam-dashboard/site";
const evidenceDir = "/workspace/src/apps/milgam-dashboard/.agents/qc-tester/runs/event-436697-batch-127d98a315459d9dc6f2/test-authoring-1";
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png" };

const server = createServer(async (req, res) => {
  const relative = decodeURIComponent((req.url || "/").split("?")[0]);
  const file = normalize(join(root, relative === "/" ? "/index.html" : relative));
  if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
  try { const body = await readFile(file); res.writeHead(200, { "Content-Type": mime[extname(file)] || "application/octet-stream" }); res.end(body); }
  catch { res.writeHead(404); res.end(); }
});

const results = [];
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
try {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  for (const viewport of [{ width: 320, height: 844 }, { width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    for (const direction of ["rtl", "ltr"]) {
      const page = await browser.newPage({ viewport });
      const consoleErrors = [];
      const pageErrors = [];
      const requestFailures = [];
      page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
      page.on("pageerror", error => pageErrors.push(String(error.message || error)));
      page.on("requestfailed", request => requestFailures.push(request.url()));
      await page.goto(`http://127.0.0.1:${port}/index.html`, { waitUntil: "networkidle", timeout: 10000 });
      await page.evaluate(dir => { document.documentElement.dir = dir; }, direction);
      const metrics = await page.evaluate(() => ({
        dir: document.documentElement.dir,
        footerCount: document.querySelectorAll("footer[data-simplyvibe-release]").length,
        footerText: document.querySelector("footer[data-simplyvibe-release]")?.innerText || "",
        bodyScrollWidth: document.body.scrollWidth,
        innerWidth: window.innerWidth,
        tabCount: document.querySelectorAll('[role="tab"]').length,
        focusableCount: document.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])').length,
        waitingText: document.body.innerText.includes("SimplyLog") || document.body.innerText.includes("מתחבר")
      }));
      await page.screenshot({ path: `${evidenceDir}/browser-${viewport.width}-${direction}.png`, fullPage: true });
      results.push({ viewport, direction, metrics, consoleErrors, pageErrors, requestFailures });
      await page.close();
    }
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
console.log(JSON.stringify(results, null, 2));
