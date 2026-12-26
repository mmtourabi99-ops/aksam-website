import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

// Read only from the requested deployment, including when testing production URLs locally.
export async function checkSearch(base) {
  const target = new URL(base).origin;
  async function read(path, type) {
    const result = await fetch(target + path, { redirect: "manual", signal: AbortSignal.timeout(15000) });
    assert.equal(result.status, 200, path + " returned " + result.status);
    assert.ok(result.headers.get("content-type")?.startsWith(type), path + " content type");
    assert.doesNotMatch(result.headers.get("x-robots-tag") || "", /noindex/i, path);
    return result.text();
  }

  const robots = await read("/robots.txt", "text/plain");
  const sitemap = robots.match(/^Sitemap:\s*(https:\/\/\S+)/m)?.[1];
  assert.ok(sitemap, "Missing sitemap in robots.txt");
  const origin = new URL(sitemap).origin;
  assert.equal(sitemap, origin + "/sitemap.xml");
  if (target.startsWith("https:")) assert.equal(origin, target, "Check SITE_ORIGIN");
  const xml = await read("/sitemap.xml", "application/xml");
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
  const all = new Set(urls);
  assert.equal(urls.length, all.size, "Duplicate URL in sitemap");
  assert.ok(all.has(origin + "/plaquette"), "Brochure missing from sitemap");
  const titles = new Set(), descriptions = new Set(), images = new Set();
  const links = new Map();

  async function checkPage(url) {
    const { origin: host, pathname, search, searchParams } = new URL(url);
    assert.equal(host, origin);
    const path = pathname + search;
    const lang = searchParams.get("lang") || "fr";
    const markup = await read(path, "text/html");
    assert.doesNotMatch(markup, /<meta [^>]*content="[^"]*noindex/i, path);
    assert.equal(markup.match(/<h1\b/g)?.length, 1, path + " heading");
    assert.equal(markup.match(/<link rel="canonical"/g)?.length, 1, path + " canonical count");
    assert.ok(markup.includes(`<link rel="canonical" href="${url}"`), path + " canonical");
    assert.ok(markup.includes(`<meta property="og:url" content="${url}"`), path + " share URL");
    const title = markup.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = markup.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && !titles.has(title), path + " missing or duplicate title");
    assert.ok(description && !descriptions.has(description), path + " missing or duplicate description");
    titles.add(title);
    descriptions.add(description);
    const image = markup.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    assert.ok(image?.startsWith(origin + "/images/"), path + " share image");
    images.add(image.slice(origin.length));
    if (["/", "/contact", "/plaquette"].includes(pathname)) {
      const body = markup.split(/<body\b[^>]*>/)[1].replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
      assert.match(body, lang === "ar" ? /الطريق الإقليمية 3475/ : /RP 3475\b/, path + " factory address");
    }
    if (pathname === "/plaquette") return;
    assert.ok(markup.includes(`<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}"`), path + " language");
    for (const code of ["fr", "ar", "en", "x-default"]) {
      const href = origin + pathname + (["ar", "en"].includes(code) ? "?lang=" + code : "");
      assert.ok(all.has(href), href + " absent from sitemap");
      assert.ok(markup.includes(`<link rel="alternate" hreflang="${code}" href="${href}"`), path + " alternate " + code);
    }
    const raw = markup.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
    assert.ok(raw, path + " missing schema");
    const graph = JSON.parse(raw)["@graph"];
    assert.ok(graph.some(node => node.url === url && node.inLanguage === lang), path + " schema language");
    const business = graph.find(node => node["@type"] === "LocalBusiness");
    assert.equal(business?.address?.streetAddress, "Km 5,3 RP 3475, Laghdira", path + " business address");
    if (pathname !== "/") {
      const crumbs = graph.find(node => node["@type"] === "BreadcrumbList");
      assert.equal(crumbs?.itemListElement.at(-1).item, url, path + " breadcrumbs");
    }
    const targets = new Set();
    for (const [, href] of markup.matchAll(/<a\b[^>]*\shref="(\/[^"]*)"/g)) {
      const next = new URL(href.replaceAll("&amp;", "&"), origin);
      next.hash = "";
      next.searchParams.delete("quote");
      next.searchParams.delete("species");
      next.searchParams.delete("stage");
      assert.ok(all.has(next.href), path + " links to unknown page " + next.href);
      targets.add(next.href);
    }
    links.set(url, targets);
  }
  for (let i = 0; i < urls.length; i += 4) await Promise.all(urls.slice(i, i + 4).map(checkPage));
  const reachable = new Set([origin + "/"]);
  for (const page of reachable) for (const link of links.get(page) || []) reachable.add(link);
  for (const url of urls) assert.ok(reachable.has(url), "No internal link to " + url);
  await Promise.all([...images].map(async path => {
    const res = await fetch(target + path, { method: "HEAD", redirect: "manual", signal: AbortSignal.timeout(15000) });
    assert.ok(res.ok && res.headers.get("content-type")?.startsWith("image/"), path);
  }));
  return { origin, pages: all.size, images: images.size };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!process.argv[2]) throw new Error("Usage: node scripts/check-search.mjs <site URL>");
  console.log(await checkSearch(process.argv[2]));
}
