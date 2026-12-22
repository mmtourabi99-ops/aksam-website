import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // The suite never creates an inquiry or calls the live site.
  await page.route("**/api/config", (route) => route.fulfill({ json: {} }));
  await page.route("**/api/inquiry", (route) => route.fulfill({ json: { ok: true, referenceId: "LOCAL-1" } }));
  await page.goto("/");
});

for (const lang of ["fr", "ar", "en"]) {
  test(`${lang} navigation and quote layout`, async ({ page }) => {
    await page.locator(`[data-lang="${lang}"]`).click();
    await expect(page.locator("html")).toHaveAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 390, 768, 1024, 1185, 1249, 1440]) {
      await page.setViewportSize({ width, height: 720 });
      const controls = page.locator(".header-inner > :visible");
      const bounds = await controls.evaluateAll((els) =>
        els.map((el) => el.getBoundingClientRect().toJSON()).sort((a, b) => a.x - b.x)
      );
      expect(bounds[0].left).toBeGreaterThanOrEqual(0);
      expect(bounds.at(-1).right).toBeLessThanOrEqual(width);
      for (let i = 1; i < bounds.length; i++) {
        expect(bounds[i].left, `overlap at ${width}px`).toBeGreaterThan(bounds[i - 1].right);
      }
      await expect(page.locator("#mobileMenuBtn:visible, #desktopNav:visible")).toHaveCount(1);
    }
    await page.setViewportSize({ width: 320, height: 640 });
    await page.locator("#mobileMenuBtn").click();
    await expect(page.locator("#mobileDrawerClose")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.locator("#mobileMenuBtn")).toBeFocused();
    await page.locator('.hero-actions [href="#contact"]').click();
    await expect(page.locator("#fName")).toBeInViewport({ ratio: 1 });
    await expect(page.locator("#fPhone")).toBeInViewport({ ratio: 1 });
    await expect(page.locator(".contact-whatsapp")).toHaveAttribute("href", /^https:\/\/wa\.me\/212661966072\?text=/);
  });
}

test("estimates use unrounded daily intake and keep manual notes", async ({ page }) => {
  await page.locator("#fMessage").fill("Call after 3 pm");
  await page.locator('[data-species="sheep"]').click();
  const count = page.locator("#calcNumber");
  for (const invalid of ["", "4", "12.5", "5001"]) {
    await count.fill(invalid);
    await expect(page.locator("#calcError")).toBeVisible();
    await expect(page.locator("#calcApplyBtn")).toBeDisabled();
  }
  await count.fill("5000");
  await expect(page.locator("#calcRange")).toHaveValue("5000");
  await count.fill("21");
  await page.locator('[data-days="180"]').click();
  await expect(page.locator("#calcRange")).toHaveValue("21");
  await expect(page.locator("#calcSacks")).toHaveText("84 sacs");
  await expect(page.locator("#calcDaily")).toHaveText("23,1 kg / j");
  await page.locator("#calcApplyBtn").click();
  await expect(page.locator("#fTonnage")).toHaveValue("4,158 T (84 sacs) · 180 jours");
  await page.locator('[data-lang="en"]').click();
  await expect(page.locator("#fTonnage")).toHaveValue("4.158 t (84 sacks) · 180 days");
  await page.locator('[data-quote-product="dairy-vlc"]').click();
  await expect(page.locator("#fTonnage")).toHaveValue("");
  await expect(page.locator("#fMessage")).toHaveValue(/VLC GHANI.*\nCall after 3 pm/);
  await page.locator('[data-species="reseller"]').click();
  await page.locator("#calcApplyBtn").click();
  await expect(page.locator("#fProduct")).toHaveValue("Assortiment revendeur");
  await expect(page.locator("#fRole")).toHaveValue("Revendeur / Distributeur");
  await page.locator("#careersFooterLink").click();
  await expect(page.locator("#fProduct")).toHaveValue("Candidature / Recrutement");
});

test("a product sheet prints alone and opens a matching quote", async ({ page }) => {
  await page.locator('.shelf [href="#gamme-dairy"]').click();
  const open = page.locator('[data-open-spec="dairy-vlc"]');
  await open.click();
  await expect(page.locator("#modalCloseBtn")).toBeFocused();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("#main")).toBeHidden();
  await expect(page.locator("#modalSpecTable")).toBeVisible();
  await expect(page.locator(".sheet-contact")).toBeVisible();
  await page.emulateMedia({ media: "screen" });
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await page.locator("#modalQuoteBtn").click();
  await expect(page.locator("#fProduct")).toHaveValue(/VLC GHANI/);
  await expect(page.locator("#fName")).toBeFocused();
});

test("required fields get inline errors, then a successful quote resets the form", async ({ page }) => {
  await expect(page.locator("#fProduct")).toHaveValue("");
  await page.locator("#formSubmitBtn").click();
  await expect(page.locator("#fName")).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("#fPhoneError")).toBeVisible();
  await page.locator("#fName").fill("Local test");
  await page.locator("#fPhone").fill("0600000000");
  await expect(page.locator("#fPhoneError")).toBeHidden();
  await page.locator("#formSubmitBtn").click();
  await expect(page.locator("#feedbackTitle")).toContainText("LOCAL-1");
  await expect(page.locator("#fName")).toHaveValue("");
});

test("Arabic buyers see their selected product in the follow-up and the sales team gets a stable category", async ({ page }) => {
  await page.route("**/api/inquiry", (route) =>
    route.fulfill({ json: { ok: true, referenceId: "LOCAL-2", whatsappUrl: "https://wa.me/212661966072" } })
  );
  await page.locator('[data-lang="ar"]').click();
  await page.locator("#optiQuoteBtn").click();
  await page.locator("#fName").fill("اختبار");
  await page.locator("#fPhone").fill("0600000000");
  const sent = page.waitForRequest("**/api/inquiry");
  await page.locator("#formSubmitBtn").click();
  expect((await sent).postDataJSON()).toMatchObject({ lang: "ar", product: expect.stringContaining("OPTI-BÉTAILS") });
  const followup = page.locator("#feedbackWaLink");
  await expect(followup).toBeVisible();
  const text = new URL(await followup.getAttribute("href")).searchParams.get("text");
  expect(text).toContain("أوبتي بيتاي");
  expect(text).toContain("LOCAL-2");
});

test("the phone order bar keeps call, WhatsApp and quote in reach and leaves the form alone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  const bar = page.locator("#stickyOrderBar");
  await expect(bar).toBeHidden();
  await page.locator("#gamme-dairy").scrollIntoViewIfNeeded();
  await expect(bar).toBeVisible();
  await expect(bar.locator('[href="tel:+212661966072"]')).toBeInViewport();
  await expect(bar.locator('[href^="https://wa.me/212661966072?text="]')).not.toHaveAttribute("href", /text=$/);
  await bar.locator('[href="#contact"]').click();
  await expect(page.locator("#fName")).toBeInViewport({ ratio: 1 });
  await expect(bar).toBeHidden();
});

for (const lang of ["fr", "ar", "en"]) {
  test(`${lang} home page has no sideways scroll, missing text or broken photo`, async ({ page }) => {
    await page.goto(lang === "fr" ? "/" : `/?lang=${lang}`);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${width}px`).toBeLessThanOrEqual(0);
    }
    const empty = await page.locator("[data-i18n]").evaluateAll((els) =>
      els.filter((el) => !el.textContent.trim() || el.textContent === el.dataset.i18n).map((el) => el.dataset.i18n));
    expect(empty).toEqual([]);
    for (const img of await page.locator("main img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el) => el.naturalWidth)).toBeGreaterThan(0);
      expect(await img.getAttribute("alt")).toBeTruthy();
    }
  });
}
