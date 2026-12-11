// Renders every screen in src/ to design-v2/screens as JPG (desktop 1440×900,
// mobile 390×844) and an overview sheet. Run: node shots.js  (Playwright of the
// cloud image; serves the repo root so /public/... and the fonts resolve).
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");
const ROOT = "/home/user/Bandita";
const SRC = __dirname;
const OUT = path.join(SRC, "..", "screens");
fs.mkdirSync(OUT, { recursive: true });
const SCREENS = ["01-titel", "02-leistungen", "03-bar", "04-beweisstuecke", "05-haltung", "06-haus", "07-erster-tag", "08-drei-fragen", "09-kontakt"];
const MIME = { html: "text/html", css: "text/css", js: "application/javascript", png: "image/png", jpg: "image/jpeg", webp: "image/webp", woff2: "font/woff2", svg: "image/svg+xml" };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ deviceScaleFactor: 2 });
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    let p = decodeURIComponent(u.pathname);
    const file = p.startsWith("/public/") || p.startsWith("/07-Website/") ? path.join(ROOT, p) : path.join(SRC, p);
    if (!fs.existsSync(file)) return route.fulfill({ status: 404, body: "nf " + file });
    return route.fulfill({ body: fs.readFileSync(file), contentType: MIME[path.extname(file).slice(1)] || "application/octet-stream" });
  });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.log("pageerror:", e.message));
  const shoot = async (name, w, h, out, full = false) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto(`http://comps.local/${name}.html`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    await page.screenshot({ path: out, type: "jpeg", quality: 86, fullPage: full });
    console.log("wrote", path.basename(out));
  };
  for (const s of SCREENS) {
    await shoot(s, 1440, 900, path.join(OUT, `desktop-${s}.jpg`));
    await shoot(s, 390, 844, path.join(OUT, `mobile-${s}.jpg`));
  }
  await shoot("00-system", 1440, 900, path.join(OUT, "system.jpg"), true);
  await browser.close();
})();
