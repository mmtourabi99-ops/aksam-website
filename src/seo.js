import homeMeta from "../public/head-meta.json";
import { CALC_SPECIES, estimateFeed, initialEstimate, escapeHTML as esc, I18N, languages, languagePath, productCards, PRODUCTS, SPOTLIGHTS } from "../public/catalog.js";
import { pages, picture, heading } from "./sections.js";
import { renderPage, breadcrumbs } from "./pages.js";

const paths = ["/", ...pages.keys()];
const html = { html: true };

function response(request, body, type, { status = 200, lang } = {}) {
  const headers = new Headers({
    "content-type": type + "; charset=utf-8",
    "x-content-type-options": "nosniff",
    "cache-control": "public, max-age=0, must-revalidate",
  });
  if (lang) headers.set("content-language", lang);
  return new Response(request.method === "HEAD" ? null : body, { status, headers });
}

function sitemap(origin) {
  const urls = paths.flatMap(path => languages.map(lang => origin + languagePath(path, lang)));
  urls.push(origin + "/plaquette");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${esc(url)}</loc></url>`).join("\n")}
</urlset>`;
}

function structuredData(origin, page, lang, canonical, title, description, image) {
  const business = {
    "@type": "LocalBusiness", "@id": origin + "/#aksam",
    name: "AKSAM, Alf Kessab Al Maghreb",
    alternateName: ["Alf Kessab Al Maghreb S.A.R.L.", "علف كساب المغرب"],
    url: origin + "/", logo: origin + "/images/aksam-logo.png", image: origin + "/images/og-image.jpg",
    telephone: ["+212661966072", "+212628398500"],
    address: {
      "@type": "PostalAddress", streetAddress: "Km 5.3, Laghdira",
      addressLocality: "Bir Jdid", postalCode: "24150", addressRegion: "Casablanca-Settat", addressCountry: "MA",
    },
    geo: { "@type": "GeoCoordinates", latitude: 33.2795506, longitude: -7.9816468 },
    sameAs: ["https://www.facebook.com/p/Alf-AKSAM-100057401561280/"],
    subOrganization: { "@type": "Organization", name: "OPTI-BÉTAILS" },
  };
  const site = {
    "@type": "WebSite", "@id": origin + "/#website", name: "AKSAM", url: origin + "/",
    inLanguage: languages, publisher: { "@id": business["@id"] },
  };
  const document = {
    "@type": page?.path === "/contact" ? "ContactPage" : page?.category ? "CollectionPage" : "WebPage",
    "@id": canonical + "#page", url: canonical, name: title, description, image,
    inLanguage: lang, isPartOf: { "@id": site["@id"] },
  };
  const graph = [business, site, document];
  if (page) {
    const id = canonical + "#breadcrumb";
    document.breadcrumb = { "@id": id };
    graph.push({
      "@type": "BreadcrumbList", "@id": id,
      itemListElement: breadcrumbs(page, lang).map(([name, slug], i) => ({
        "@type": "ListItem", position: i + 1, name, item: origin + languagePath(slug, lang),
      })),
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c");
}

function metadata(origin, page, lang) {
  const path = page?.path || "/";
  const canonical = origin + languagePath(path, lang);
  const home = homeMeta[lang];
  const title = page ? heading(page, lang) + " | AKSAM" : home.title;
  const description = page ? page.lead[lang] : home.description;
  const photo = picture(page || { image: "cereals" }, lang);
  const image = origin + (page ? photo.src : "/images/og-image.jpg");
  const shareTitle = esc(page ? title : home.ogTitle);
  const shareText = esc(page ? description : home.ogDescription);
  const alternates = [...languages, "x-default"].map(code => {
    const href = origin + languagePath(path, code === "x-default" ? "fr" : code);
    return `<link rel="alternate" hreflang="${code}" href="${esc(href)}">`;
  });
  return `<title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonical)}">
  ${alternates.join("\n  ")}
  <meta property="og:site_name" content="AKSAM, Alf Kessab Al Maghreb">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${shareTitle}">
  <meta property="og:description" content="${shareText}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:locale" content="${home.locale}">
  <meta property="og:image" content="${esc(image)}">
  <meta property="og:image:alt" content="${esc(photo.alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${shareTitle}">
  <meta name="twitter:description" content="${shareText}">
  <meta name="twitter:image" content="${esc(image)}">
  <script type="application/ld+json">${structuredData(origin, page, lang, canonical, title, description, image)}</script>`;
}

async function homeResponse(request, env, origin, lang) {
  // Read the unmodified template without propagating conditional headers for another language.
  const asset = await env.ASSETS.fetch(new URL("/", request.url));
  if (!asset.ok) return asset;
  const dictionary = I18N[lang];
  const spotlight = SPOTLIGHTS.all[lang];
  const rewrite = new HTMLRewriter()
    .on("html", { element(el) {
      el.setAttribute("lang", lang);
      el.setAttribute("dir", homeMeta[lang].dir);
    }})
    .on('meta[name="aksam-search"]', { element(el) { el.replace(metadata(origin, null, lang), html); } })
    .on("[data-i18n]", { element(el) {
      const text = dictionary[el.getAttribute("data-i18n")];
      if (text) el.setInnerContent(text);
    }})
    .on("[data-lang]", { element(el) {
      const active = el.getAttribute("data-lang") === lang;
      el.setAttribute("class", active ? "lang-btn is-active" : "lang-btn");
      if (active) el.setAttribute("aria-current", "page");
    }})
    .on("[data-page]", { element(el) {
      el.setAttribute("href", languagePath(el.getAttribute("data-page"), lang));
    }})
    .on('a[href^="https://wa.me/212661966072?text="]', { element(el) {
      el.setAttribute("href", "https://wa.me/212661966072?text=" + encodeURIComponent(dictionary["contact.waMessage"]));
    }})
    .on("#productsGrid", { element(el) { el.setInnerContent(productCards(PRODUCTS, lang), html); } })
    .on("#spotlightChips", { element(el) {
      el.setInnerContent(spotlight.chips.map(text => `<span class="chip">${esc(text)}</span>`).join(""), html);
    }});
  const values = estimateFeed(initialEstimate, lang);
  const defaults = {
    calcTons: values.tons, calcDaily: values.daily, calcSacks: values.sacks,
    calcCountHint: initialEstimate.count + " " + dictionary["ui.heads"],
    calcRecommended: dictionary["ui.recPrefix"] + CALC_SPECIES[initialEstimate.species].rec[lang],
  };
  for (const [id, value] of Object.entries(defaults)) {
    rewrite.on("#" + id, { element(el) { el.setInnerContent(value); } });
  }
  for (const key of ["tag","title","desc"]) {
    rewrite.on("#spotlight" + key[0].toUpperCase() + key.slice(1), {
      element(el) { el.setInnerContent(spotlight[key]); },
    });
  }
  for (const [data, attr] of [["data-i18n-label","aria-label"], ["data-i18n-placeholder","placeholder"]]) {
    rewrite.on("[" + data + "]", { element(el) {
      const value = dictionary[el.getAttribute(data)];
      if (value) el.setAttribute(attr, value);
    }});
  }
  return response(request, rewrite.transform(asset).body, "text/html", { lang });
}

export async function brochureResponse(request, env) {
  const origin = new URL(env.SITE_ORIGIN).origin;
  const source = await env.ASSETS.fetch(new URL("/plaquette", request.url));
  if (!source.ok) return source;
  const result = new HTMLRewriter()
    .on('link[rel="canonical"]', { element(el) { el.setAttribute("href", origin + "/plaquette"); } })
    .on('meta[property="og:url"]', { element(el) { el.setAttribute("content", origin + "/plaquette"); } })
    .on('meta[property="og:image"]', { element(el) { el.setAttribute("content", origin + "/images/og-image.jpg"); } })
    .on("#siteHost", { element(el) { el.setInnerContent(new URL(origin).host); } })
    .transform(source);
  return response(request, result.body, "text/html", { lang: "fr" });
}

export async function publicResponse(request, env) {
  const url = new URL(request.url);
  const origin = new URL(env.SITE_ORIGIN).origin;
  const path = url.pathname;
  if (!["GET", "HEAD"].includes(request.method)) {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }
  if (path === "/robots.txt") {
    const rules = "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ";
    return response(request, rules + origin + "/sitemap.xml\n", "text/plain");
  }
  if (path === "/sitemap.xml") return response(request, sitemap(origin), "application/xml");
  const requested = url.searchParams.get("lang");
  const lang = languages.includes(requested) ? requested : "fr";
  if (path === "/") return homeResponse(request, env, origin, lang);
  if (path.endsWith("/") && pages.has(path.slice(0, -1))) {
    url.pathname = path.slice(0, -1);
    return Response.redirect(url.href, 301);
  }
  const page = pages.get(path);
  if (page) return response(request, renderPage(page, lang, metadata(origin, page, lang)), "text/html", { lang });
  // Unmatched navigation must never look like another copy of the homepage.
  return response(request, `<!doctype html><html lang="${lang}" dir="${homeMeta[lang].dir}"><head>
    <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>404 | AKSAM</title><link rel="stylesheet" href="/site.css"></head>
    <body><main class="container section"><h1 class="section-title">404</h1>
    <a class="link-btn" href="${languagePath("/",lang)}">AKSAM · ${esc(I18N[lang]["nav.home"])}</a></main></body></html>`,
    "text/html", { status: 404, lang });
}
