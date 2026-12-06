// Scrolls each page like a visitor (real viewport screenshots) so scroll-driven effects and lazy media have run.
// Usage: node scripts/walk.mjs <baseUrl> <outDir> <label d|m> <path...>
import { chromium } from "playwright-core";
const [base, out, label, ...paths] = process.argv.slice(2);
const vp = label === "m" ? { width: 390, height: 844 } : { width: 1440, height: 900 };
const browser = await chromium.launch({ channel: "chrome" });
const ctx = await browser.newContext({ viewport: vp, isMobile: label === "m" });
const page = await ctx.newPage();
for (const p of paths) {
  await page.goto(base + p, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  const name = p === "/" ? "home" : p.replace(/\//g, "");
  let i = 0;
  for (let y = 0; y < h; y += vp.height * 0.9, i++) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${out}/${label}-${name}-${String(i).padStart(2, "0")}.png` });
  }
  console.log(label, p, i, "screens");
}
await browser.close();
