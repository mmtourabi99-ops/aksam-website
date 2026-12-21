import { test, expect } from "@playwright/test";
import { PRODUCTS, SPOTLIGHTS } from "../public/catalog.js";
import { media } from "../src/sections.js";

test("every catalogue photo exists and has alt text", async ({ request }) => {
  for (const [slug, , , alt] of Object.values(media)) {
    expect((await request.get(`/images/${slug}.webp`)).headers()["content-type"]).toBe("image/webp");
    for (const lang of ["fr", "ar", "en"]) expect(alt[lang]).toBeTruthy();
  }
  for (const { img, alt } of Object.values(SPOTLIGHTS)) {
    expect((await request.get(img)).headers()["content-type"]).toBe("image/webp");
    for (const lang of ["fr", "ar", "en"]) expect(alt[lang]).toBeTruthy();
  }
});

test("BOVI sheets leave the V1/V3 switch weight to the feeding guide", () => {
  const bovi = JSON.stringify(PRODUCTS.filter((product) => product.cat === "bovi"));
  expect(bovi).not.toMatch(/300 ?(kg|كلغ)/);
});
