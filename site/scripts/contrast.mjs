// Samples the pixels BEHIND the hero copy (copy hidden) and reports the worst-case contrast of charcoal text on them.
import { chromium } from "playwright-core";
import { execFileSync } from "node:child_process";
const [base, out] = process.argv.slice(2);
const browser = await chromium.launch({ channel: "chrome" });
const Link = 0.0097; // relative luminance of #17191B
for (const [label, vp] of [["d", { width: 1440, height: 900 }], ["m", { width: 390, height: 844 }]]) {
  const page = await (await browser.newContext({ viewport: vp, isMobile: label === "m" })).newPage();
  for (const path of ["/", "/services/", "/our-work/", "/about/", "/contact/"]) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.waitForTimeout(1600);
    const box = await page.evaluate(() => {
      const r = document.querySelector(".hero .wrap > div")?.getBoundingClientRect(); const h = document.querySelector(".hero h1")?.getBoundingClientRect();
      const x0 = Math.min(h.left, r.left), y0 = h.top, x1 = Math.max(h.right, r.right), y1 = r.bottom;
      document.querySelectorAll(".hero h1, .hero .wrap p, .hero .wrap a, .hero .wrap div").forEach((e) => (e.style.visibility = "hidden"));
      return { x: Math.max(0, x0), y: Math.max(0, y0), w: x1 - x0, h: y1 - y0 };
    });
    const f = `${out}/contrast-${label}.png`;
    await page.screenshot({ path: f, clip: { x: box.x, y: box.y, width: Math.min(box.w, vp.width - box.x), height: Math.min(box.h, vp.height - box.y) } });
    const min = parseFloat(execFileSync("magick", [f, "-statistic", "Median", "15x15", "-colorspace", "RGB", "-colorspace", "Gray", "-format", "%[fx:minima]", "info:"]).toString());
    console.log(label, path.padEnd(12), "darkest 15px-median region behind copy -> contrast", ((min + 0.05) / (Link + 0.05)).toFixed(1), ":1");
  }
}
await browser.close();
