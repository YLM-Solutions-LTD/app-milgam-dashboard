import playwright from "/usr/local/lib/node_modules/@playwright/test/node_modules/playwright/index.js";
import { readFile, mkdir } from "node:fs/promises";
import { extname, join } from "node:path";

const siteRoot = "/workspace/src/apps/milgam-dashboard/site";
const evidenceRoot = "/workspace/src/apps/milgam-dashboard/.agents/uat-tester/runs/event-436697-batch-5a6e325840280d32c0d0/test-authoring-1/browser-evidence";
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
const cases = [
  ["rtl-320x844", 320, 844, "rtl"], ["ltr-320x844", 320, 844, "ltr"],
  ["rtl-390x844", 390, 844, "rtl"], ["ltr-390x844", 390, 844, "ltr"],
  ["rtl-1440x900", 1440, 900, "rtl"], ["ltr-1440x900", 1440, 900, "ltr"]
];
const { chromium } = playwright;
await mkdir(evidenceRoot, { recursive: true });
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const results = [];
try {
  for (const [name, width, height, direction] of cases) {
    const page = await browser.newPage({ viewport: { width, height } });
    const consoleErrors = [];
    page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
    await page.route("https://milgam.ylm.co.il/**", async route => {
      const url = new URL(route.request().url());
      if (url.pathname.startsWith("/api/")) return route.abort();
      const relative = url.pathname === "/" ? "/index.html" : url.pathname;
      const file = join(siteRoot, relative);
      try { await route.fulfill({ status: 200, contentType: mime[extname(file)] || "text/plain", body: await readFile(file) }); }
      catch { await route.abort(); }
    });
    await page.goto("https://milgam.ylm.co.il/index.html", { waitUntil: "networkidle", timeout: 10000 });
    await page.evaluate(dir => { document.documentElement.dir = dir; }, direction);
    const observed = await page.evaluate(() => ({
      title: document.title,
      tabs: document.querySelectorAll('[role="tab"]').length,
      footers: document.querySelectorAll('footer[data-simplyvibe-release]').length,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      hostWaiting: document.body.innerText.includes("ממתין") || document.body.innerText.toLowerCase().includes("host")
    }));
    await page.screenshot({ path: join(evidenceRoot, `${name}.png`), fullPage: true });
    results.push({ name, width, height, direction, observed, consoleErrors });
    await page.close();
  }
} finally { await browser.close(); }
console.log(JSON.stringify({ cases: results.length, results }, null, 2));
