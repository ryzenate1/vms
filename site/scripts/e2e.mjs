// Interaction tests against a static build served locally. Usage: node scripts/e2e.mjs <baseUrl> <withKey:true|false>
import { chromium } from "playwright-core";
const [base, withKey] = process.argv.slice(2);
const seen = (loc) => loc.waitFor({ state: "visible", timeout: 3000 }).then(() => true, () => false);
const ok = (c, m) => { console.log(c ? "PASS" : "FAIL", m); if (!c) process.exitCode = 1; };
const browser = await chromium.launch({ channel: "chrome" });

// ---- desktop: quote dialog
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  let posted = null;
  await page.route("https://api.web3forms.com/submit", (r) => { posted = JSON.parse(r.request().postData()); return mode(r); });
  let mode = (r) => r.fulfill({ json: { success: true } });
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "Request a Quote" }).first().click();
  const dlg = page.getByRole("dialog", { name: "Request a quote" });
  ok(await dlg.isVisible(), "header Request a Quote opens the quote dialog");
  await page.keyboard.press("Escape");
  ok(!(await dlg.isVisible()), "Escape closes the dialog");
  await page.getByRole("link", { name: "Get a quote" }).first().click();
  ok(await dlg.isVisible(), "floating Get a quote opens the dialog");

  await dlg.getByRole("button", { name: /Send request|Continue in WhatsApp/ }).click().catch(() => {});
  if (withKey === "true") {
    await dlg.getByRole("button", { name: "Send request" }).click();
    ok(await dlg.getByText("Please add your name").isVisible(), "validation: name/location required");
    await dlg.getByLabel("Your name").fill("Test User");
    await dlg.getByLabel("Work location").fill("Test Site");
    await dlg.getByLabel("Phone number").fill("123");
    await dlg.getByRole("button", { name: "Send request" }).click();
    ok(await dlg.getByText("at least 8 digits").isVisible(), "validation: phone digits");
    await dlg.getByLabel("Phone number").fill("98765 43210");
    await dlg.getByRole("button", { name: "Send request" }).click();
    ok(await seen(dlg.getByText("Request sent.")), "success shown only after success:true");
    ok(posted && posted.access_key === "test-key" && posted.name === "Test User" && posted.location === "Test Site", "payload has key + fields");
    // failure from service
    mode = (r) => r.fulfill({ json: { success: false, message: "Invalid key" } });
    await page.reload({ waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Get a quote" }).first().click();
    const d2 = page.getByRole("dialog", { name: "Request a quote" });
    await d2.getByLabel("Your name").fill("A"); await d2.getByLabel("Work location").fill("B"); await d2.getByLabel("Phone number").fill("9876543210");
    await d2.getByRole("button", { name: "Send request" }).click();
    ok((await seen(d2.getByText("couldn't send your request"))) && !(await d2.getByText("Request sent.").isVisible()), "service failure shows error, never success");
    // network error
    mode = (r) => r.abort();
    await d2.getByRole("button", { name: "Send request" }).click();
    ok(await seen(d2.getByText("couldn't reach the server")), "network error shows error");
  } else {
    ok(await dlg.getByText("not connected yet").isVisible() || await dlg.getByText("will open once").isVisible(), "no destination: honest not-connected note");
    ok(await dlg.getByRole("button", { name: /Continue in WhatsApp/ }).isDisabled(), "no destination: submit disabled (no fake success)");
  }
  // contact page inline form
  await page.goto(base + "/contact/", { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "Get a quote" }).first().click();
  ok((await page.getByRole("dialog").count()) === 0 || !(await page.getByRole("dialog").first().isVisible()), "on /contact the link scrolls to the page form, no dialog");
  ok(await page.locator("#quote form").isVisible(), "contact page shows inline form");
}

// ---- mobile: menu + nav
{
  const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.getByLabel("Menu").click();
  await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Documentary" }).click();
  await page.waitForURL("**/documentary/");
  ok(page.url().endsWith("/documentary/"), "mobile menu navigates to /documentary/");
  ok(!(await page.locator("details.menu").evaluate((d) => d.open)), "mobile menu closes after navigation");
  ok(await page.getByRole("link", { name: "Get a quote" }).last().isVisible(), "mobile bar has Get a quote");
}

// ---- video pause control (WCAG 2.2.2)
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto(base + "/documentary/", { waitUntil: "networkidle" });
  await page.locator("#digging").scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 300);
  const v = page.locator("#digging video");
  await page.waitForFunction(() => { const x = document.querySelector("#digging video"); return x && !x.paused; }, null, { timeout: 8000 }).catch(() => {});
  ok(await v.evaluate((x) => !x.paused), "documentary video autoplays when in view");
  await page.locator("#digging").getByRole("button", { name: "Pause video" }).click();
  ok(await v.evaluate((x) => x.paused), "pause button pauses the video");
  ok(await page.locator("#digging").getByRole("button", { name: "Play video" }).isVisible(), "button label changes to Play video");
  await page.locator("#digging").getByRole("button", { name: "Play video" }).click();
  ok(await v.evaluate((x) => !x.paused), "play button resumes the video");
}

// ---- gallery lightbox
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto(base + "/our-work/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /View larger/ }).first().click();
  const d = page.getByRole("dialog", { name: "Photo viewer" });
  ok(await d.isVisible(), "lightbox opens");
  await page.keyboard.press("ArrowRight");
  ok(await d.getByText("2 of").isVisible(), "arrow key advances");
  await page.keyboard.press("Escape");
  ok(!(await d.isVisible()), "Escape closes lightbox");
  // the hero photo reused as a tile must keep the full 16:9 photo (no cropped mobile variant, no stretching)
  const tile = page.locator("img[src*='jcb-loader-bucket-tilting-soil-blue-sky']").first();
  ok((await tile.evaluate((i) => i.closest("picture") === null)), "reused hero photo in the gallery is a plain <img>, not the cropped mobile variant");
  const fit = await tile.evaluate((i) => getComputedStyle(i).objectFit);
  ok(fit === "cover", "gallery tile uses object-fit: cover (no distortion)");
}
await browser.close();
