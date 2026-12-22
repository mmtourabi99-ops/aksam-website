import { PRODUCTS, I18N, escapeHTML as esc, languagePath, languages } from "../public/catalog.js";
import { directories, labels, sectionName, picture, heading } from "./sections.js";

const phone = '<a href="tel:+212661966072"><bdi dir="ltr">+212 661 96 60 72</bdi></a>';
const mapUrl = "https://www.google.com/maps/search/?api=1&amp;query=33.2795506,-7.9816468";
const guide = {
  fr: [
    ["Regrouper les animaux par lot", "Comptez séparément les animaux qui reçoivent le même aliment. Une vache en lactation et un veau au démarrage ne figurent pas sur la même ligne de commande."],
    ["Passer des kilos aux sacs", "Multipliez l’effectif par la quantité quotidienne par tête prévue dans votre plan d’alimentation, puis par le nombre de jours. Déduisez votre stock disponible avant de diviser par le poids d’un sac."],
    ["Exemple pour 30 jours", "Pour un lot consommant au total 125 kg par jour, comptez 3 750 kg sur 30 jours. Avec 250 kg en stock, la commande est de 3 500 kg, soit 70 sacs de 50 kg. Arrondissez au sac supérieur seulement à la fin."],
    ["Vérifier le conditionnement", "Le calculateur exprime un équivalent en sacs de 50 kg. Pour les compléments AKSAMIX™ en sacs de 40 kg, faites le calcul séparément avec le poids inscrit sur le sac."],
  ],
  ar: [
    ["قسّم القطيع إلى مجموعات", "احسب عدد الحيوانات التي تتناول العلف نفسه في كل مجموعة. سجّل احتياجات الأبقار الحلوب بشكل منفصل عن احتياجات العجول في بداية النمو."],
    ["حوّل الكيلوغرامات إلى أكياس", "اضرب عدد الرؤوس في الكمية اليومية لكل رأس حسب برنامج التغذية، ثم في عدد الأيام. اطرح المخزون المتوفر قبل القسمة على وزن الكيس."],
    ["مثال لطلبية تكفي 30 يوماً", "إذا كانت المجموعة تستهلك 125 كلغ يومياً فهي تحتاج إلى 3750 كلغ خلال 30 يوماً. عند توفر 250 كلغ في المخزون، تصبح الطلبية 3500 كلغ أي 70 كيساً من 50 كلغ. قرّب العدد إلى الكيس الكامل الموالي في آخر خطوة فقط."],
    ["راجع وزن الكيس", "تعطي الحاسبة ما يعادل أكياساً من 50 كلغ. احسب مكملات AKSAMIX™ المعبأة في أكياس من 40 كلغ بشكل منفصل حسب الوزن المكتوب على الكيس."],
  ],
  en: [
    ["Group animals by feed", "Count the animals receiving the same feed together. Keep lactating cows and starter calves on separate lines of the order."],
    ["Convert kilograms to sacks", "Multiply head count by the daily allowance in your feeding plan, then by the number of days. Subtract the stock you have on hand before dividing by the weight of one sack."],
    ["A 30-day example", "A group using 125 kg per day needs 3,750 kg over 30 days. With 250 kg on hand, the order is 3,500 kg, or 70 sacks of 50 kg. Round up to a whole sack only at the end."],
    ["Check the bag size", "The calculator shows the equivalent in 50 kg sacks. Calculate AKSAMIX™ mineral supplements separately using the 40 kg weight printed on the bag."],
  ],
};

function definitionList(rows) {
  return `<dl class="guide-specs">${rows.map(([key, value]) =>
    `<div><dt>${esc(key)}</dt><dd>${esc(value)}</dd></div>`).join("")}</dl>`;
}

function comparison(page, lang, label) {
  const items = PRODUCTS.filter(p => p.cat === page.category);
  return `<section><h2>${label("compare")}</h2>
    ${items.map(p => `<a class="guide-choice" href="${languagePath(p.path, lang)}">
      <h3>${esc(p.name[lang])}</h3><p>${esc(p.target[lang])}</p>
      <span>${esc(p.pack[lang])}</span><strong>${label("details")} <span aria-hidden="true">${lang === "ar" ? "←" : "→"}</span></strong>
    </a>`).join("")}
  </section>`;
}

function content(page, lang, t, label, quoteLink) {
  if (page.category) return comparison(page, lang, label);
  if (page.product) {
    const p = page.product;
    return `<section><h2>${t("ui.sheetBtn")}</h2>
      ${definitionList(p.specs[lang])}
      <p class="catalog-disclaimer">${t("products.disclaimer")}</p>
      <h3>${page.path === "/negoce-cereales" ? t("nav.export") : label("advice")}</h3>
      <p>${esc(p.advice[lang])}</p>
    </section>`;
  }
  switch (page.path) {
    case "/genisses-holstein":
      return `<section><h2>OPTI-BÉTAILS</h2>
        ${definitionList([1,2,3].map(n => ["Label","Val"].map(suffix => I18N[lang][`opti.s${n}${suffix}`])))}
        <a class="link-btn" href="${languagePath("/vaches-laitieres", lang)}">${t("opti.dairyCta")}</a>
      </section>`;
    case "/distributeurs":
      return `<section><h2>${label("dealer")}</h2>
        <p>${t("network.sub")}</p>
        <p><a href="${quoteLink("find-dealer")}">${label("invitation")}</a></p>
        <h3>${t("network.distBtn")}</h3><p>${esc(page.order[lang])}</p>
        <a class="btn btn--primary" href="${quoteLink("distributor")}">${t("network.distBtn")}</a>
      </section>`;
    case "/conseils-elevage":
      return `<article>${guide[lang].map(([title,text]) => `<h2>${title}</h2><p>${text}</p>`).join("")}</article>`;
    case "/contact":
      return `<section><h2>${label("sales")}</h2>
        <div class="office-phones">${phone}<a href="tel:+212628398500"><bdi dir="ltr">+212 628 39 85 00</bdi></a></div>
        <p>${t("contact.hqValue")}</p><p>${t("contact.hqSub")}</p>
        <h3>${label("pickup")}</h3>
        <p>${t("footer.signoff")}</p>
        <a class="btn btn--quiet" href="${mapUrl}">${t("contact.mapsBtn")}</a>
        <a class="btn btn--quiet" href="https://wa.me/212661966072?text=${encodeURIComponent(I18N[lang]["contact.waMessage"])}">${t("contact.waBtn")}</a>
      </section>`;
  }
}

export function breadcrumbs(page, lang) {
  return [
    [I18N[lang]["nav.home"], "/"],
    ...(page.parent ? [[sectionName(page.parent, lang), page.parent.path]] : []),
    [heading(page, lang), page.path],
  ];
}

export function renderPage(page, lang, head) {
  const t = key => esc(I18N[lang][key]);
  const label = key => esc(labels[key][lang]);
  const path = slug => languagePath(slug, lang);
  const home = path("/");
  const params = lang === "fr" ? "?" : "&amp;";
  const quoteLink = key => home + (key ? params + "quote=" + key : "") + "#contact";
  const category = page.category || page.product?.cat;
  const species = page.path === "/distributeurs" ? "reseller" : page.path === "/genisses-holstein" ? "dairy"
    : ["bovi","dairy","sheep"].includes(category) ? category : "";
  const estimate = home + (species ? params + "species=" + species : "") + (page.path === "/bovi-v3" ? "&amp;stage=finisher" : "") + "#calculateur";
  const photo = picture(page, lang);
  const crumbs = breadcrumbs(page, lang);
  const mainAction = page.quote === "find-dealer" ? label("dealer") : page.quote === "holstein" ? t("opti.cta")
    : page.quote === "lab" ? t("network.visitBtn") : t("nav.cta");
  const cta = `<a class="btn btn--primary" href="${quoteLink(page.quote || page.category)}">${mainAction}</a>`;
  const secondary = page.product
    ? `<button class="btn btn--quiet" id="printSheet" hidden>${label("print")}</button>`
    : page.path === "/contact" ? `<a class="btn btn--quiet" href="tel:+212661966072">${label("call")}</a>`
    : page.category === "cmv" ? `<a class="btn btn--quiet" href="${path("/distributeurs")}">${label("dealer")}</a>`
    : `<a class="btn btn--quiet" href="${estimate}">${t("hero.estimate")}</a>`;
  const related = page.parent
    ? PRODUCTS.filter(p => p.cat === category && p !== page.product).map(p => [p.path, p.name[lang]])
    : [];
  if (page.parent) related.push([page.parent.path, sectionName(page.parent, lang)]);
  if (page.path !== "/conseils-elevage") related.push(["/conseils-elevage", I18N[lang]["nav.guides"]]);
  if (page.path !== "/distributeurs") related.push(["/distributeurs", I18N[lang]["nav.dealers"]]);
  if (page.path !== "/contact") related.push(["/contact", labels.contact[lang]]);
  const brand = `<a href="${home}" class="brand-mark"><img class="brand-emblem" width="34" height="36" src="/images/aksam-emblem.png" alt=""><span class="brand-wordmark">AKSAM</span></a>`;
  return `<!doctype html>
<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  ${head}
  <meta name="theme-color" content="#0e2c1b">
  <link rel="icon" href="/favicon.ico">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&amp;family=Cairo:wght@400;600;700&amp;family=Cormorant+Garamond:wght@600;700&amp;family=Montserrat:wght@400;500;600;700&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/guide.css">
</head>
<body class="guide">
  <a href="#main" class="skip-link">${t("ui.skipLink")}</a>
  <header class="guide-header">
    <div class="container header-inner">
      ${brand}
      <nav aria-label="${t("ui.navigation")}">
        <a href="${home}#gammes">${t("nav.products")}</a>
        <a href="${estimate}">${t("nav.calc")}</a>
        <a class="extra-link" href="${path("/conseils-elevage")}">${t("nav.guides")}</a>
        <a class="extra-link" href="${path("/distributeurs")}">${t("nav.dealers")}</a>
        <a href="${path("/contact")}">${label("contact")}</a>
      </nav>
      <div class="lang-switch" role="group" aria-label="${t("ui.languages")}">
        ${languages.map(code => `<a href="${languagePath(page.path,code)}" hreflang="${code}" lang="${code}" class="lang-btn${lang === code ? ' is-active' : ''}"${lang === code ? ' aria-current="page"' : ''}>${code === "ar" ? "عربي" : code.toUpperCase()}</a>`).join("")}
      </div>
    </div>
  </header>
  <main id="main">
    <div class="container">
      <nav class="crumbs" aria-label="${t("nav.home")}">
        ${crumbs.slice(0,-1).map(([name,slug])=>`<a href="${path(slug)}">${esc(name)}</a><span aria-hidden="true">/</span>`).join("")}
        <span aria-current="page">${esc(sectionName(page, lang))}</span>
      </nav>
      <div class="guide-hero">
        <div>
          <h1>${esc(heading(page, lang))}</h1>
          <p class="lead">${esc(page.lead[lang])}</p>
          ${page.product ? `<p class="guide-pack">${label("format")} · ${esc(page.product.pack[lang])}</p>` : ""}
          <div class="guide-actions">${cta}${secondary}</div>
        </div>
        <figure><img src="${photo.src}" alt="${esc(photo.alt)}" width="${photo.width}" height="${photo.height}" fetchpriority="high"></figure>
      </div>
    </div>
    <div class="guide-body">
      <div class="container guide-columns">
        ${content(page,lang,t,label,quoteLink)}
        <aside>
          ${page.path === "/contact" ?
            `<h2>${t("export.title")}</h2><p>${t("export.lead")}</p><a href="${quoteLink("export")}">${t("export.cta")}</a>` :
            page.order && page.path !== "/distributeurs" ?
            `<h2>${label("request")}</h2><p>${esc(page.order[lang])}</p>` :
            `<h2>${t("lab.eyebrow")}</h2><p>${t("lab.s2Desc")}</p><a href="${quoteLink("lab")}">${t("network.visitBtn")}</a>`}
          <h3>${label("help")}</h3>${phone}
          ${page.product && species ? `<a class="guide-estimate" href="${estimate}">${t("hero.estimate")}</a>` : ""}
        </aside>
      </div>
    </div>
    <div class="container guide-related">
      <h2>${label("related")}</h2>
      <nav>${related.map(([slug,name])=>`<a href="${path(slug)}">${esc(name)}</a>`).join("")}</nav>
    </div>
  </main>
  <footer class="site-footer"><div class="container">
    <div class="guide-closing">${brand}<span>${t("footer.signoff")}</span>${phone}</div>
    <nav class="catalog-nav" aria-label="${label("catalog")}">
      ${directories.map(entry=>`<a href="${path(entry.path)}">${esc(sectionName(entry,lang))}</a>`).join("")}
      <a href="${path("/negoce-cereales")}">${t("filter.cereals")}</a>
    </nav>
  </div></footer>
  ${page.product ? '<script>const printButton=document.getElementById("printSheet");printButton.hidden=false;printButton.addEventListener("click",()=>window.print());</script>' : ""}
</body></html>`;
}
