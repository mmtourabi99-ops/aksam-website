import { test, expect } from "@playwright/test";
import { FEEDING, PRODUCTS, estimateFeed } from "../public/catalog.js";
import { media } from "../src/sections.js";

test("every catalogue photo exists and has alt text", async ({ request }) => {
  for (const [slug, , , alt] of Object.values(media)) {
    expect((await request.get(`/images/${slug}.webp`)).headers()["content-type"]).toBe("image/webp");
    for (const lang of ["fr", "ar", "en"]) expect(alt[lang]).toBeTruthy();
  }
});

test("BOVI sheets and the feeding guide give the same V1/V3 switch weight and V3 ration", async ({ page }) => {
  const [v1, v3] = ["/bovi-v1", "/bovi-v3"].map((path) => PRODUCTS.find((product) => product.path === path));
  const upTo = { fr: "120 à 350 kg", ar: "120 إلى 350 كلغ", en: "120 to 350 kg" };
  const above = { fr: "plus de 350 kg", ar: "أكثر من 350 كلغ", en: "above 350 kg" };
  const ration = { fr: "7 à 9 kg par tête et jour", ar: "7 إلى 9 كلغ للرأس يومياً", en: "7 to 9 kg per head daily" };
  for (const lang of ["fr", "ar", "en"]) {
    expect(v3.advice[lang]).toContain(ration[lang]);
    expect(v1.target[lang]).toContain(upTo[lang]);
    expect(JSON.stringify(v3.specs[lang])).toContain(above[lang]);
    await page.goto(`/?lang=${lang}`);
    await expect(page.locator("#calcStages")).toContainText(new RegExp(above[lang], "i"));
    await expect(page.locator("#calcStages")).toContainText(ration[lang]);
  }
});

test("beef estimates follow the feeding guide and the weight reaches the quote", async ({ page }) => {
  await page.goto("/");
  for (const [stage, tons] of [["starter", "9,6 T"], ["grower", "14,4 T"], ["finisher", "19,2 T"]]) {
    await page.locator(`[data-stage="${stage}"]`).click();
    await expect(page.locator("#calcTons")).toHaveText(tons);
  }
  await page.locator("#calcApplyBtn").click();
  await expect(page.locator("#fMessage")).toHaveValue(/\(V3\), plus de 350 kg/i);
  await expect(page.locator("#fTonnage")).toHaveValue(/^19,2 T/);
  await page.locator('[data-species="reseller"]').click();
  await expect(page.locator("#calcStage")).toBeHidden();
  await page.goto("/bovi-v3?lang=en");
  await page.locator(".guide-estimate").click();
  await expect(page.locator('[data-stage="finisher"]')).toHaveAttribute("aria-pressed", "true");
});

test("each estimate uses the middle of the ration it shows", async () => {
  for (const [species, stages] of Object.entries(FEEDING)) {
    for (const { id, range: [low, high], ration } of stages) {
      for (const lang of ["fr", "ar", "en"]) {
        const shown = ration[lang].replaceAll(",", ".").match(/[\d.]+/g).slice(0, 2).map(Number);
        expect(shown, `${species} ${id} ${lang}`).toEqual([low, high]);
      }
      const { tons } = estimateFeed({ species, stage: id, count: 1000, days: 100 }, "en");
      expect(parseFloat(tons)).toBeCloseTo((low + high) * 50, 0);
    }
  }
});

test("the calculator result can go straight to WhatsApp in the buyer's language", async ({ page }) => {
  await page.goto("/?lang=en");
  await page.locator('[data-species="dairy"]').click();
  await page.locator('[data-stage="peak"]').click();
  await page.locator("#calcNumber").fill("40");
  const text = new URL(await page.locator("#calcWa").getAttribute("href")).searchParams.get("text");
  expect(text).toContain("40 heads");
  expect(text).toContain(await page.locator("#calcFeed").textContent());
  expect(text).toContain(await page.locator("#calcTons").textContent());
  await page.locator("#calcNumber").fill("");
  await expect(page.locator("#calcWa")).toBeHidden();
});
