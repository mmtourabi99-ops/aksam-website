import { test, expect } from "@playwright/test";
import { checkSearch } from "../scripts/check-search.mjs";

test("every public URL is discoverable and has matching metadata before JavaScript", async ({ baseURL }) => {
  const result = await checkSearch(baseURL);
  expect(result.pages).toBe(18 * 3 + 1);
});

test("redirects preserve language, unknown URLs stay missing and private pages stay out of search", async ({ request }) => {
  const moved = await request.get("/aliments-bovins/?lang=ar", { maxRedirects: 0 });
  expect(moved.status()).toBe(301);
  expect(moved.headers().location).toMatch(/\/aliments-bovins\?lang=ar$/);
  expect((await request.get("/page-inconnue")).status()).toBe(404);
  expect((await request.get("/admin")).headers()["x-robots-tag"]).toContain("noindex");
  const res = await request.get("/?lang=en&quote=dairy-vlc&utm_source=preview");
  expect(await res.text()).toMatch(/<link rel="canonical" href="https:\/\/[^/]+\/\?lang=en"/);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("Arabic catalog links lead to readable, localized sheets", async ({ page }) => {
    await page.goto("/?lang=ar");
    await expect(page.locator("h1")).toContainText(/[\u0600-\u06ff]/);
    await expect(page.locator(".product-name a")).toHaveCount(9);
    await expect(page.locator("#inquiryForm")).toBeHidden();
    await expect(page.locator(".contact-whatsapp")).toBeVisible();
    await expect(page.locator("#calcSacks")).toContainText(/[\u0600-\u06ff]/);
    await page.locator('.product-name a[href="/vlc-ghani?lang=ar"]').click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("h1")).toContainText("VLC GHANI");
    await expect(page.locator(".guide-specs dt").first()).toContainText(/[\u0600-\u06ff]/);
    await page.locator('.lang-btn[lang="en"]').click();
    await expect(page).toHaveURL(/\/vlc-ghani\?lang=en$/);
    await expect(page.locator("h1")).toContainText("dairy cows");
  });
});

test("product quote and calculator links retain language and buyer selection", async ({ page }) => {
  await page.route("**/api/inquiry", route => route.abort());
  await page.goto("/vlc-ghani?lang=ar");
  await page.locator(".guide-actions .btn--primary").click();
  await expect(page.locator("#fProduct")).toHaveValue(/VLC GHANI/);
  await expect(page.locator("#fMessage")).toHaveValue(/VLC GHANI/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("#fName")).toBeInViewport();
  await page.goto("/aliments-ovins?lang=en");
  await page.locator(".guide-actions .btn--quiet").click();
  await expect(page.locator('[data-species="sheep"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#calcNumber")).toHaveValue("250");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.goto("/distributeurs");
  await page.locator(".guide-actions .btn--primary").click();
  await expect(page.locator("#fMessage")).toHaveValue(/distributeur AKSAM/);
  await page.goto("/contact?lang=en");
  await page.locator('aside a[href*="quote=export"]').click();
  await expect(page.locator("#fProduct")).toHaveValue(/Partenariat Export/);
});

test("phone navigation, printable sheets and language switches", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ["/contact", "/v-plus-intaj?lang=ar", "/negoce-cereales?lang=en"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const selector of ["html", ".guide-header nav", ".guide-hero", ".guide-columns"]) {
      expect(await page.locator(selector).evaluate(el => el.scrollWidth - el.clientWidth), path + selector).toBeLessThanOrEqual(1);
    }
  }
  await expect(page.locator("#printSheet")).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".guide-actions")).toBeHidden();
  await expect(page.locator(".guide-specs")).toBeVisible();
  await page.emulateMedia({ media: "screen" });
  await page.goto("/?lang=ar");
  await page.locator('[data-lang="en"]').click();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/\?lang=en$/);
  const languageInSchema = () => page.locator('script[type="application/ld+json"]').evaluate(el =>
    JSON.parse(el.textContent)["@graph"].find(node => node["@type"] === "WebPage").inLanguage
  );
  await expect.poll(languageInSchema).toBe("en");
  await page.locator('[data-lang="fr"]').click();
  await expect(page).toHaveTitle(/nutrition animale/);
  await expect.poll(languageInSchema).toBe("fr");
  await page.locator('[data-lang="en"]').click();
  await expect(page.locator(".product-name a").first()).toHaveAttribute("href", "/bovi-v1?lang=en");
  await expect(page.locator('.catalog-nav a[href="/contact?lang=en"]')).toHaveCount(1);
});
