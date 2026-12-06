// Visual + interaction smoke test with the installed Chrome (playwright-core). Usage: node scripts/shots.mjs <baseUrl> <outDir>
import { chromium } from "playwright-core";
const [base, out] = process.argv.slice(2);
const browser = await chromium.launch({ channel: "chrome" });
const pages = ["/", "/services/", "/our-work/", "/documentary/", "/about/", "/contact/"];
for (const [label, vp] of [["d", { width: 1440, height: 900 }], ["m", { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: label === "m" });
  const page = await ctx.newPage();
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: "networkidle" });
    await page.waitForTimeout(1800);
    const name = (p === "/" ? "home" : p.replace(/\//g, ""));
    await page.screenshot({ path: `${out}/${label}-${name}-top.png` });
    // scroll through to trigger scroll-driven effects, then full-page
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 500) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(60); }
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(300);
    await page.screenshot({ path: `${out}/${label}-${name}-full.png`, fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(label, p, "height", h, "overflowX", overflow);
  }
  await ctx.close();
}
await browser.close();
