import { CALC_SPECIES, estimateFeed, initialEstimate, I18N, SPOTLIGHTS, PRODUCTS, languagePath, productCards } from "./catalog.js";

/* ==========================================================================
   AKSAM (Alf Kessab Al Maghreb) : Trilingual Engine, Catalog, Gallery & B2B Tools
   ========================================================================== */

(() => {
  document.documentElement.classList.add("js-ready");

  // ------------------------------------------------------------------------
  // 3. Editorial Photo Gallery Data (Real AKSAM Photos + Bespoke Visuals)
  // ------------------------------------------------------------------------
  const GALLERY = [
    {
      id: "g-siam-lab",
      cat: "lab",
      layout: "gallery-card--lead gallery-card--people",
      ratioClass: "gallery-card--wide169 gallery-card--people",
      width: 1024,
      height: 576,
      src: "/images/gallery-siam-lab.webp",
      badge: { fr: "AKSAM Lab & CMV", ar: "مختبر AKSAM Lab", en: "AKSAM Lab & CMV" },
      title: {
        fr: "Espace AKSAMIX™ CMV & Analyses Laboratoire",
        ar: "تشكيلة AKSAMIX™ ومختبر التحاليل",
        en: "AKSAMIX™ CMV Showcase & Live Lab Bench",
      },
      caption: {
        fr: "Présentation des 4 formules AKSAMIX™ CMV aux côtés de notre banc d’analyses physico-chimiques et proche infrarouge (NIR).",
        ar: "عرض تركيبات AKSAMIX™ الأربع بجانب معدات التحليل الفيزيائي والكيميائي والأشعة تحت الحمراء (NIR).",
        en: "Showcasing all four AKSAMIX™ CMV lines alongside live physical-chemical and NIR infrared testing equipment.",
      },
    },
    {
      id: "g-plant-siam",
      cat: "plant",
      layout: "gallery-card--side gallery-card--square",
      ratioClass: "gallery-card--square",
      width: 1024,
      height: 1024,
      src: "/images/gallery-plant-siam.webp",
      badge: { fr: "Usine & SIAM", ar: "المصنع وSIAM", en: "Plant & SIAM" },
      title: {
        fr: "Unité Industrielle Bir Jdid & Gamme AKSAMIX™",
        ar: "مصنع بئر جديد وتشكيلة مكملات AKSAMIX™",
        en: "Bir Jdid Feed Mill & AKSAMIX™ CMV Range",
      },
      caption: {
        fr: "Notre complexe de silos à Bir Jdid et les 4 compléments minéraux vitaminés AKSAMIX™ présentés au SIAM (Pôle Aliments, Stand E23).",
        ar: "مركّب صوامع بئر جديد ومكملات AKSAMIX™ الفيتامينية المعروضة في الملتقى الدولي للفلاحة SIAM (قطب الأعلاف، جناح E23).",
        en: "Our Bir Jdid silo facility alongside the 4 AKSAMIX™ vitamin-mineral supplements showcased at SIAM (Feed Pavilion, Booth E23).",
      },
    },
    {
      id: "g-siam-leaders",
      cat: "siam",
      layout: "gallery-card--people",
      ratioClass: "gallery-card--people",
      width: 1024,
      height: 768,
      src: "/images/gallery-siam-leaders.webp",
      badge: { fr: "Direction & Équipe", ar: "الإدارة والفريق", en: "Leadership" },
      title: {
        fr: "Proximité Éleveurs : Votre réussite, Notre objectif",
        ar: "روح الفريق : نجاحكم، هدفنا",
        en: "Leadership & Field Team : Your Success, Our Objective",
      },
      caption: {
        fr: "Notre force commerciale mobilisée sur le terrain et lors des rendez-vous agricoles majeurs du Royaume.",
        ar: "تعبئة شاملة لإدارة وفريق أكسام لمواكبة الفلاحين والتعاونيات في كبرى المواعيد الفلاحية.",
        en: "AKSAM leadership and regional sales specialists serving farms and agricultural cooperatives across Morocco.",
      },
    },
    {
      id: "g-bovi-farm",
      cat: "farms",
      layout: "",
      ratioClass: "",
      width: 1152,
      height: 864,
      src: "/images/bovi-cattle.webp",
      badge: { fr: "Filière Bovins", ar: "عجول التسمين", en: "Beef Cattle" },
      title: {
        fr: "Ateliers d’Engraissement : Gamme BOVI",
        ar: "وحدات تسمين العجول : تشكيلة BOVI",
        en: "Commercial Cattle Feedlots : BOVI Line",
      },
      caption: {
        fr: "Granulés haute tenue conçus pour maximiser le gain moyen quotidien et l’homogénéité des lots d’engraissement.",
        ar: "حبيبات متماسكة مصممة لرفع معدل زيادة الوزن اليومي وتجانس قطيع التسمين.",
        en: "High-durability pellets engineered for rapid daily gain and feedlot uniformity.",
      },
    },
    {
      id: "g-dairy-farm",
      cat: "farms",
      layout: "",
      ratioClass: "",
      width: 1152,
      height: 864,
      src: "/images/dairy-farm.webp",
      badge: { fr: "Filière Laitière", ar: "الأبقار الحلوب", en: "Dairy Herds" },
      title: {
        fr: "Élevages Laitiers Modernes : VLC GHANI & V+Intaj",
        ar: "ضيعات الأبقار الحلوب : VLC GHANI و V+Intaj",
        en: "Modern Dairy Farms : VLC GHANI & V+Intaj",
      },
      caption: {
        fr: "Accompagnement nutritionnel des troupeaux Holstein et coopératives laitières de la Chaouia-Doukkala.",
        ar: "مواكبة غذائية لضيعات الأبقار الحلوب والتعاونيات الفلاحية بحوض الشاوية, دكالة.",
        en: "Nutritional support for modern Holstein barns and dairy cooperatives across Chaouia-Doukkala.",
      },
    },
    {
      id: "g-siam-vlc",
      cat: "siam",
      layout: "gallery-card--wide5 gallery-card--people",
      ratioClass: "gallery-card--wide169 gallery-card--people",
      width: 1024,
      height: 576,
      src: "/images/gallery-siam-vlc.webp",
      badge: { fr: "Conseil Terrain", ar: "مواكبة الكساب", en: "Field Advisory" },
      title: {
        fr: "VLC GHANI, V+Intaj & Agneau Aïd au SIAM",
        ar: "لقاءات مع الكسابين حول VLC GHANI وخروف العيد",
        en: "Breeder Consultations : VLC GHANI & Agneau Aïd",
      },
      caption: {
        fr: "Échanges techniques directs avec les éleveurs autour des formules complètes VLC GHANI, V+Intaj et Agneau Aïd (ONSSA ALP.53.25.17).",
        ar: "حوارات تقنية مباشرة مع الكسابين حول التركيبة الكاملة VLC GHANI، V+Intaj وخروف العيد.",
        en: "Direct technical consultations with breeders featuring VLC GHANI, V+Intaj, and Agneau Aïd complete formulas.",
      },
    },
    {
      id: "g-silos-arch",
      cat: "plant",
      layout: "gallery-card--silos4",
      ratioClass: "gallery-card--wide169",
      width: 1344,
      height: 756,
      src: "/images/hero-plant.webp",
      badge: { fr: "Silos Bir Jdid", ar: "صوامع بئر جديد", en: "Bir Jdid Silos" },
      title: {
        fr: "Batterie de Silos & Tour de Granulation",
        ar: "بطارية الصوامع وبرج التصنيع ببئر جديد",
        en: "Ventilated Grain Silo Battery & Mill Tower",
      },
      caption: {
        fr: "Stockage ventilé grande capacité et lignes automatisées sur l’axe stratégique Casablanca et Jorf Lasfar (RP 3475).",
        ar: "تخزين مهوّى بسعة كبيرة وخطوط إنتاج أوتوماتيكية على المحور الاستراتيجي الدار البيضاء والجرف الأصفر.",
        en: "High-capacity ventilated grain storage and automated milling on the Casablanca and Jorf Lasfar axis (RP 3475).",
      },
    },
    {
      id: "g-siam-team",
      cat: "siam",
      layout: "gallery-card--team3 gallery-card--square",
      ratioClass: "gallery-card--square",
      width: 1024,
      height: 1024,
      src: "/images/gallery-siam-team.webp",
      badge: { fr: "SIAM Meknès", ar: "معرض SIAM مكناس", en: "SIAM Meknes" },
      title: {
        fr: "L’Équipe AKSAM au Salon International de l’Agriculture",
        ar: "فريق أكسام بالملتقى الدولي للفلاحة بمكناس",
        en: "The AKSAM Team at SIAM Meknes",
      },
      caption: {
        fr: "Direction, ingénieurs et commerciaux réunis sur le stand AKSAM autour des gammes ovines, bovines et d’AKSAM Lab.",
        ar: "الإدارة والمهندسون والفريق التجاري مجتمعون برواق أكسام حول تشكيلات الأغنام والأبقار ومختبر AKSAM Lab.",
        en: "Management, nutritionists, and field sales representatives welcoming breeders at the AKSAM pavilion.",
      },
    },
  ];

  // ------------------------------------------------------------------------
  // 3.5 Phase-by-Phase Feeding Programs Data
  // ------------------------------------------------------------------------
  const FEEDING_PROGRAMS = {
    bovi: {
      fr: [
        { threshold: "120 à 250 kg", stage: "Démarrage et post-sevrage", feed: "BOVI Démarrage (V1)", ration: "3 à 5 kg par tête et jour", notes: "Granulé 4 mm, paille ou foin propre à volonté et AKSAMIX™ Bovins 40 kg." },
        { threshold: "250 à 350 kg", stage: "Croissance squelettique", feed: "BOVI Croissance (V1)", ration: "5 à 7 kg par tête et jour", notes: "Transition douce pour la charpente musculaire, eau fraîche et bloc à lécher." },
        { threshold: "Plus de 350 kg", stage: "Finition haute énergie", feed: "BOVI Finition (V3)", ration: "7 à 9 kg par tête et jour", notes: "Haute densité énergétique maïs et tampons anti-acidose pour le rendement carcasse." },
      ],
      ar: [
        { threshold: "120 إلى 250 كلغ", stage: "البداية وما بعد الفطام", feed: "BOVI بداية (V1)", ration: "3 إلى 5 كلغ للرأس يومياً", notes: "حبيبات 4 ملم مع تبن أو فصة نظيفة ومكمل AKSAMIX™ لعجول التسمين 40 كلغ." },
        { threshold: "250 إلى 350 كلغ", stage: "النمو وبناء الهيكل", feed: "BOVI نمو (V1)", ration: "5 إلى 7 كلغ للرأس يومياً", notes: "تدرج متوازن لتطوير الكتلة العضلية مع ماء نقي وحجر اللحس المعدني." },
        { threshold: "أكثر من 350 كلغ", stage: "إنهاء التسمين الممتاز", feed: "BOVI إنهاء (V3)", ration: "7 إلى 9 كلغ للرأس يومياً", notes: "طاقة عالية بالذرة الصفراء ومنظمات الكرش لتحقيق أفضل مردودية في اللحم." },
      ],
      en: [
        { threshold: "120 to 250 kg", stage: "Starter and post-weaning", feed: "BOVI Starter (V1)", ration: "3 to 5 kg per head daily", notes: "4 mm pellets, clean dry forage, and 40 kg AKSAMIX™ Beef CMV." },
        { threshold: "250 to 350 kg", stage: "Frame and lean growth", feed: "BOVI Grower (V1)", ration: "5 to 7 kg per head daily", notes: "Smooth intake ramp for skeletal growth with constant fresh water and lick block." },
        { threshold: "Above 350 kg", stage: "High-energy finishing", feed: "BOVI Finisher (V3)", ration: "7 to 9 kg per head daily", notes: "High corn-energy density and rumen buffers for top carcass yield and grade." },
      ],
    },
    dairy: {
      fr: [
        { threshold: "Tarissement", stage: "Préparation vêlage", feed: "Ration tarie et AKSAMIX™ Lait", ration: "2 à 3 kg par vache et jour", notes: "Sécurise la mise bas, prépare la papille ruminale et prévient la fièvre de lait." },
        { threshold: "Pic supérieur à 25 L/j", stage: "Début et pic de lactation", feed: "V+Intaj (V Plus Intaj)", ration: "7 à 10 kg par vache et jour", notes: "Protéines protégées, énergie concentrée et levures pour soutenir le pic sans amaigrissement." },
        { threshold: "Persistance", stage: "Milieu et fin de lactation", feed: "VLC GHANI, formule complète", ration: "5 à 7 kg par vache et jour", notes: "Maintien durable des taux protéique et butyreux (« \u2067خدم وأنت مرتاح\u2069 ») et bloc minéral." },
      ],
      ar: [
        { threshold: "فترة الجفاف", stage: "التحضير للولادة", feed: "عليقة متوازنة وAKSAMIX™ حلوب", ration: "2 إلى 3 كلغ للبقرة يومياً", notes: "تهيئة الكرش للولادة والوقاية من نقص الكالسيوم بعد الوضع." },
        { threshold: "الذروة، أكثر من 25 لتر/يوم", stage: "بداية وذروة الإدرار", feed: "V+Intaj (V Plus Intaj)", ration: "7 إلى 10 كلغ للبقرة يومياً", notes: "بروتينات محمية وطاقة عالية وخمائر لدعم أعلى إنتاج حليب مع الحفاظ على وزن البقرة." },
        { threshold: "الاستمرارية", stage: "منتصف ونهاية الإدرار", feed: "VLC GHANI، التركيبة الكاملة", ration: "5 إلى 7 كلغ للبقرة يومياً", notes: "استقرار كمية وجودة الحليب (« خدم وأنت مرتاح ») مع حجر اللحس المعدني." },
      ],
      en: [
        { threshold: "Dry period", stage: "Close-up and calving prep", feed: "Transition ration and AKSAMIX™ Dairy", ration: "2 to 3 kg per cow daily", notes: "Primes rumen papillae for calving and supports mineral balance against milk fever." },
        { threshold: "Peak above 25 L/day", stage: "Early and peak lactation", feed: "V+Intaj (V Plus Intaj)", ration: "7 to 10 kg per cow daily", notes: "Rumen-protected protein, dense energy, and yeast supporting peak yield and fertility." },
        { threshold: "Persistence", stage: "Mid and late lactation", feed: "VLC GHANI, complete formula", ration: "5 to 7 kg per cow daily", notes: "Sustains milk solids and steady herd output alongside free-choice mineral lick blocks." },
      ],
    },
    sheep: {
      fr: [
        { threshold: "15 à 25 kg", stage: "Transition et démarrage", feed: "Formule M1", ration: "0,4 à 0,7 kg par tête et jour", notes: "Introduction progressive sur 10 jours avec foin ou paille propre et eau tempérée." },
        { threshold: "Plus de 25 kg", stage: "Engraissement et finition", feed: "Agneau Aïd (M2 / M3)", ration: "0,8 à 1,4 kg par tête et jour", notes: "Granulé appétent à équilibre minéral anti-calculs urinaires et AKSAMIX™ Ovins 40 kg." },
        { threshold: "Reproduction", stage: "Brebis et chèvres", feed: "Gamme Brebis et Chèvre", ration: "0,6 à 1,2 kg par tête et jour", notes: "Soutient la gestation gémellaire, le colostrum et la production laitière." },
      ],
      ar: [
        { threshold: "15 إلى 25 كلغ", stage: "التدرج وبداية التسمين", feed: "تركيبة M1", ration: "0.4 إلى 0.7 كلغ للرأس يومياً", notes: "تدرج غذائي على مدى 10 أيام مع التبن النظيف والماء الدائم." },
        { threshold: "أكثر من 25 كلغ", stage: "التسمين والإنهاء", feed: "خروف العيد (M2 / M3)", ration: "0.8 إلى 1.4 كلغ للرأس يومياً", notes: "حبيبات عالية الاستساغة ومضبوطة للوقاية من الحصى البولية وAKSAMIX™ أغنام 40 كلغ." },
        { threshold: "التوالد والحليب", stage: "النعاج والماعز", feed: "أعلاف النعاج والماعز", ration: "0.6 إلى 1.2 كلغ للرأس يومياً", notes: "دعم الحمل التوأمي، جودة اللّبأ وإدرار الحليب للنعاج والماعز." },
      ],
      en: [
        { threshold: "15 to 25 kg", stage: "Transition and starter", feed: "Formula M1", ration: "0.4 to 0.7 kg per head daily", notes: "10-day gradual step-up paired with clean straw or hay and constant fresh water." },
        { threshold: "Above 25 kg", stage: "Fattening and finishing", feed: "Agneau Aïd (M2 / M3)", ration: "0.8 to 1.4 kg per head daily", notes: "Palatable pellets with urinary mineral safety and 40 kg AKSAMIX™ Sheep CMV." },
        { threshold: "Breeding", stage: "Ewes and goats", feed: "Ewe and goat line", ration: "0.6 to 1.2 kg per head daily", notes: "Supports late-gestation energy, strong lambs and kids, and steady dairy output." },
      ],
    },
  };

  // ------------------------------------------------------------------------
  // 4. State
  // ------------------------------------------------------------------------
  let currentLang = "fr";
  let currentFilter = "all";
  let currentProgram = "bovi";
  let currentGalleryFilter = "all";
  let activeModalProduct = null;
  let visibleGalleryItems = [...GALLERY];
  let lightboxIndex = 0;

  const calcState = { ...initialEstimate };

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.fr[key] || key;
  }

  function localized(val) {
    if (typeof val === "string") return val;
    return (val && (val[currentLang] || val.fr)) || "";
  }

  // ------------------------------------------------------------------------
  // 5. Scroll Spy & Sticky B2B Order Bar
  // ------------------------------------------------------------------------
  const siteHeader = document.getElementById("siteHeader");
  const desktopNav = document.getElementById("desktopNav");
  const navLinks = desktopNav ? Array.from(desktopNav.querySelectorAll(".nav-link")) : [];
  const stickyOrderBar = document.getElementById("stickyOrderBar");
  const heroSection = document.getElementById("accueil");
  const contactSection = document.getElementById("contact");

  function markSelection(buttons, selected) {
    buttons.forEach((button) => {
      const active = button === selected;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function setActiveNav(el) {
    navLinks.forEach((l) => l.classList.toggle("is-active", l === el));
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setActiveNav(link));
  });

  window.addEventListener("resize", () => {
    if (mobileMenuBtn && !mobileMenuBtn.getClientRects().length) closeMobileDrawer();
    updateScrollEffects();
  });

  const trackedSections = ["accueil", "gammes", "calculateur", "optibetails", "usine", "galerie", "export"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateScrollEffects() {
    const sy = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", sy > 48);
    }

    let activeId = "accueil";
    const probe = sy + window.innerHeight * 0.35;
    for (const sec of trackedSections) {
      if (sec.offsetTop <= probe) activeId = sec.id;
    }
    if (contactSection && contactSection.offsetTop <= probe) activeId = "contact";
    const matchingLink = navLinks.find((l) => l.getAttribute("href") === `#${activeId}`);
    if (matchingLink !== navLinks.find((link) => link.classList.contains("is-active"))) {
      setActiveNav(matchingLink);
    }

    if (stickyOrderBar && heroSection && contactSection) {
      const pastHero = sy > heroSection.offsetTop + heroSection.offsetHeight * 0.7;
      const nearContact = sy + window.innerHeight >= contactSection.offsetTop + 120;
      const show = pastHero && !nearContact;
      stickyOrderBar.classList.toggle("is-visible", show);
      stickyOrderBar.setAttribute("aria-hidden", String(!show));
    }
  }

  window.addEventListener("scroll", updateScrollEffects, { passive: true });

  // ------------------------------------------------------------------------
  // 8. Mobile Drawer
  // ------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileDrawerClose = document.getElementById("mobileDrawerClose");

  // Keep the page behind a drawer, photo, or datasheet out of the tab order.
  let returnFocus = null;
  function showOverlay(overlay, initialFocus) {
    returnFocus = document.activeElement;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    for (const sibling of document.body.children) {
      if (sibling !== overlay && !sibling.inert) {
        sibling.inert = true;
        sibling.dataset.overlayInert = "";
      }
    }
    initialFocus.focus({ preventScroll: true });
  }

  function hideOverlay(overlay) {
    if (!overlay?.classList.contains("is-open")) return;
    document.querySelectorAll("[data-overlay-inert]").forEach((el) => {
      el.inert = false;
      delete el.dataset.overlayInert;
    });
    returnFocus?.focus({ preventScroll: true });
    returnFocus = null;
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
  }

  function openMobileDrawer() {
    if (!mobileDrawer) return;
    showOverlay(mobileDrawer, mobileDrawerClose);
    document.body.classList.add("nav-open");
    if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "true");
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    hideOverlay(mobileDrawer);
    document.body.classList.remove("nav-open");
    if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", openMobileDrawer);
  if (mobileDrawerClose) mobileDrawerClose.addEventListener("click", closeMobileDrawer);
  document.querySelectorAll("[data-drawer-link]").forEach((a) => {
    a.addEventListener("click", closeMobileDrawer);
  });

  // ------------------------------------------------------------------------
  // 9. Product Catalog Rendering & Category Filtering
  // ------------------------------------------------------------------------
  const productsGrid = document.getElementById("productsGrid");
  const spotlightImg = document.getElementById("spotlightImg");
  const spotlightTag = document.getElementById("spotlightTag");
  const spotlightTitle = document.getElementById("spotlightTitle");
  const spotlightDesc = document.getElementById("spotlightDesc");
  const spotlightChips = document.getElementById("spotlightChips");

  function renderSpotlight() {
    const data = SPOTLIGHTS[currentFilter] || SPOTLIGHTS.all;
    const copy = data[currentLang] || data.fr;
    const spotlightEl = document.getElementById("categorySpotlight");
    if (spotlightEl) spotlightEl.dataset.cat = currentFilter;
    if (spotlightImg) {
      spotlightImg.src = data.img;
      spotlightImg.alt = copy.title;
    }
    if (spotlightTag) spotlightTag.textContent = copy.tag;
    if (spotlightTitle) spotlightTitle.textContent = copy.title;
    if (spotlightDesc) spotlightDesc.textContent = copy.desc;
    if (spotlightChips) {
      spotlightChips.innerHTML = copy.chips.map((c) => `<span class="chip">${c}</span>`).join("");
    }
  }

  function renderProducts() {
    if (!productsGrid) return;
    const list =
      currentFilter === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.cat === currentFilter);

    productsGrid.innerHTML = productCards(list, currentLang);

    productsGrid.querySelectorAll("[data-open-spec]").forEach((btn) => {
      btn.addEventListener("click", () => openSpecModal(btn.dataset.openSpec));
    });

    productsGrid.querySelectorAll("[data-quote-product]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = PRODUCTS.find((p) => p.id === btn.dataset.quoteProduct);
        if (prod) quoteProduct(prod);
      });
    });
  }

  document.querySelectorAll("#productFilters .filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentFilter = tab.dataset.filter;
      markSelection(document.querySelectorAll("#productFilters .filter-tab"), tab);
      renderSpotlight();
      renderProducts();
    });
  });

  // ------------------------------------------------------------------------
  // 9.5 Phase-by-Phase Feeding Programs Renderer
  // ------------------------------------------------------------------------
  const phasesGrid = document.getElementById("phasesGrid");

  function renderPrograms() {
    if (!phasesGrid) return;
    const prog = FEEDING_PROGRAMS[currentProgram] || FEEDING_PROGRAMS.bovi;
    const list = prog[currentLang] || prog.fr;
    phasesGrid.innerHTML = list
      .map(
        (ph, idx) => `
      <li class="phase-item">
        <div>
          <span class="phase-step num" aria-hidden="true">0${idx + 1}</span>
          <p class="phase-threshold num">${ph.threshold}</p>
          <h4 class="phase-stage">${ph.stage}</h4>
          <span class="phase-feed">${ph.feed}</span>
          <div class="phase-ration num">${ph.ration}</div>
        </div>
        <p class="phase-notes">${ph.notes}</p>
      </li>`
      )
      .join("");
  }

  document.querySelectorAll("#programTabs .prog-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentProgram = tab.dataset.prog;
      markSelection(document.querySelectorAll("#programTabs .prog-tab"), tab);
      renderPrograms();
    });
  });

  const programQuoteBtn = document.getElementById("programQuoteBtn");
  if (programQuoteBtn) {
    programQuoteBtn.addEventListener("click", () => {
      const program = currentProgram;
      prefillQuoteForm(
        "Visite Technique sur Ferme : AKSAM Lab",
        () => t("prog.cta") + " · " + t("filter." + program),
        "Éleveur / Exploitation agricole"
      );
    });
  }

  const labServicesCta = document.getElementById("labServicesCta");
  if (labServicesCta) {
    labServicesCta.addEventListener("click", () => {
      prefillQuoteForm(
        "Visite Technique sur Ferme : AKSAM Lab",
        () => t("lab.cta") + " · AKSAM Lab",
        "Éleveur / Exploitation agricole"
      );
    });
  }

  const careersFooterLink = document.getElementById("careersFooterLink");
  if (careersFooterLink) {
    careersFooterLink.addEventListener("click", (e) => {
      e.preventDefault();
      prefillQuoteForm(
        "Candidature / Recrutement",
        () => t("form.role6"),
        "Candidature / Recrutement"
      );
    });
  }

  // ------------------------------------------------------------------------
  // 10. Editorial Photo Gallery & Lightbox
  // ------------------------------------------------------------------------
  const galleryGrid = document.getElementById("galleryGrid");
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  function renderGallery() {
    if (!galleryGrid) return;
    visibleGalleryItems =
      currentGalleryFilter === "all"
        ? [...GALLERY]
        : GALLERY.filter((item) => item.cat === currentGalleryFilter);

    galleryGrid.innerHTML = visibleGalleryItems
      .map((item, idx) => {
        const spanClass = currentGalleryFilter === "all"
          ? item.layout
          : `gallery-card--filtered ${item.ratioClass || ""}`.trim();
        return `
      <button type="button" class="gallery-card ${spanClass}" data-gallery-idx="${idx}" aria-label="${localized(item.title)}">
        <span class="gallery-card-frame">
          <img src="${item.src}" alt="${localized(item.title)}" width="${item.width || 1200}" height="${item.height || 900}" loading="lazy" />
        </span>
        <span class="gallery-card-meta">
          <span class="gallery-card-title">${localized(item.title)}</span>
          <span class="gallery-card-sub">${localized(item.caption)}</span>
        </span>
      </button>`;
      })
      .join("");

    galleryGrid.querySelectorAll("[data-gallery-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        openLightbox(Number(card.dataset.galleryIdx) || 0);
      });
    });
  }

  function updateLightboxView() {
    const item = visibleGalleryItems[lightboxIndex];
    if (!item) return;
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = localized(item.title);
    }
    if (lightboxTitle) lightboxTitle.textContent = localized(item.title);
    if (lightboxCaption) lightboxCaption.textContent = localized(item.caption);
    if (lightboxCounter) {
      const cur = String(lightboxIndex + 1).padStart(2, "0");
      const tot = String(visibleGalleryItems.length).padStart(2, "0");
      lightboxCounter.textContent = `${cur} / ${tot}`;
    }
  }

  function openLightbox(index) {
    if (!lightboxModal || !visibleGalleryItems.length) return;
    lightboxIndex = (index + visibleGalleryItems.length) % visibleGalleryItems.length;
    updateLightboxView();
    lightboxModal.querySelector(".lightbox-frame").scrollTop = 0;
    showOverlay(lightboxModal, lightboxClose);
    document.body.classList.add("modal-open");
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    hideOverlay(lightboxModal);
    document.body.classList.remove("modal-open");
  }

  function stepLightbox(delta) {
    if (!visibleGalleryItems.length) return;
    lightboxIndex = (lightboxIndex + delta + visibleGalleryItems.length) % visibleGalleryItems.length;
    updateLightboxView();
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => stepLightbox(1));
  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.querySelectorAll("#galleryFilters .filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentGalleryFilter = tab.dataset.gfilter;
      markSelection(document.querySelectorAll("#galleryFilters .filter-tab"), tab);
      renderGallery();
    });
  });

  // ------------------------------------------------------------------------
  // 11. Technical Datasheet Modal
  // ------------------------------------------------------------------------
  const specModal = document.getElementById("specModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalCode = document.getElementById("modalCode");
  const modalTitle = document.getElementById("modalTitle");
  const modalTarget = document.getElementById("modalTarget");
  const modalSpecTable = document.getElementById("modalSpecTable");
  const modalAdvice = document.getElementById("modalAdvice");
  const modalQuoteBtn = document.getElementById("modalQuoteBtn");
  const modalPrintBtn = document.getElementById("modalPrintBtn");

  function openSpecModal(productId) {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (!prod || !specModal) return;
    activeModalProduct = prod;
    if (modalCode) {
      modalCode.textContent = localized(prod.code);
      modalCode.className = `product-code ${prod.badgeStyle || ""}`;
    }
    if (modalTitle) modalTitle.textContent = localized(prod.name);
    if (modalTarget) modalTarget.textContent = localized(prod.target);
    specModal.querySelector(".modal-card").scrollTop = 0;
    const rows = prod.specs[currentLang] || prod.specs.fr;
    if (modalSpecTable) {
      modalSpecTable.innerHTML = rows
        .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
        .join("");
    }
    if (modalAdvice) modalAdvice.textContent = localized(prod.advice);
    showOverlay(specModal, modalCloseBtn);
    document.body.classList.add("modal-open");
  }

  function closeSpecModal() {
    if (!specModal) return;
    hideOverlay(specModal);
    document.body.classList.remove("modal-open");
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeSpecModal);
  if (specModal) {
    specModal.addEventListener("click", (e) => {
      if (e.target === specModal) closeSpecModal();
    });
  }
  if (modalPrintBtn) modalPrintBtn.addEventListener("click", () => window.print());
  if (modalQuoteBtn) {
    modalQuoteBtn.addEventListener("click", () => {
      if (activeModalProduct) {
        const p = activeModalProduct;
        closeSpecModal();
        quoteProduct(p);
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSpecModal();
      closeLightbox();
      closeMobileDrawer();
    } else if (lightboxModal && lightboxModal.classList.contains("is-open")) {
      const forward = currentLang === "ar" ? -1 : 1;
      if (e.key === "ArrowLeft") stepLightbox(-forward);
      if (e.key === "ArrowRight") stepLightbox(forward);
    }
  });

  // ------------------------------------------------------------------------
  // 12. Interactive B2B Ration & Tonnage Calculator
  // ------------------------------------------------------------------------
  const calcRange = document.getElementById("calcRange");
  const calcNumber = document.getElementById("calcNumber");
  const calcCountLabel = document.getElementById("calcCountLabel");
  const calcCountHint = document.getElementById("calcCountHint");
  const calcTons = document.getElementById("calcTons");
  const calcSacks = document.getElementById("calcSacks");
  const calcDaily = document.getElementById("calcDaily");
  const calcRecommended = document.getElementById("calcRecommended");
  const calcApplyBtn = document.getElementById("calcApplyBtn");

  const calcError = document.getElementById("calcError");
  const speciesButtons = document.querySelectorAll("#calcSpeciesGrid .species-btn");
  const cycleButtons = document.querySelectorAll("#calcCycles .cycle-pill");

  function updateCalculator() {
    const cfg = CALC_SPECIES[calcState.species];
    const valid = calcNumber.validity.valid;
    calcNumber.setAttribute("aria-invalid", String(!valid));
    calcError.hidden = valid;
    calcApplyBtn.disabled = !valid;
    calcCountLabel.textContent = t(cfg.isWeeklySacks ? "calc.step2Reseller" : "calc.step2");
    const unit = t(cfg.isWeeklySacks ? "ui.sacksPerWeek" : "ui.heads");
    calcCountHint.textContent = valid ? `${calcState.count} ${unit}` : "";
    const estimate = valid ? estimateFeed(calcState, currentLang) : null;
    calcTons.textContent = estimate?.tons || "—";
    calcSacks.textContent = estimate?.sacks || "—";
    calcDaily.textContent = estimate?.daily || "—";
    calcRecommended.textContent = valid ? t("ui.recPrefix") + localized(cfg.rec) : "";
  }

  speciesButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.species === calcState.species));
    btn.addEventListener("click", () => {
      if (calcState.species === btn.dataset.species) return;
      calcState.species = btn.dataset.species;
      const cfg = CALC_SPECIES[calcState.species];
      calcState.count = cfg.defaultCount;
      calcRange.max = String(cfg.sliderMax);
      calcRange.value = calcNumber.value = String(cfg.defaultCount);
      markSelection(speciesButtons, btn);
      updateCalculator();
    });
  });

  calcRange.addEventListener("input", () => {
    calcState.count = calcRange.valueAsNumber;
    calcNumber.value = calcRange.value;
    updateCalculator();
  });

  calcNumber.addEventListener("input", () => {
    if (calcNumber.validity.valid) {
      calcState.count = calcNumber.valueAsNumber;
      // Keep fine slider control for typical herds, but allow larger typed counts.
      calcRange.max = String(Math.max(CALC_SPECIES[calcState.species].sliderMax, calcState.count));
      calcRange.value = String(calcState.count);
    }
    updateCalculator();
  });

  cycleButtons.forEach((pill) => {
    pill.setAttribute("aria-pressed", String(Number(pill.dataset.days) === calcState.days));
    pill.addEventListener("click", () => {
      calcState.days = Number(pill.dataset.days);
      markSelection(cycleButtons, pill);
      updateCalculator();
    });
  });

  const fProduct = document.getElementById("fProduct");
  const fTonnage = document.getElementById("fTonnage");
  const fMessage = document.getElementById("fMessage");
  const fRole = document.getElementById("fRole");
  let quoteDraft = null;

  // Only replace fields that still contain our last suggestion. A buyer may
  // have edited the quantity or added their own delivery instructions.
  function renderQuoteDraft(draft) {
    const previous = quoteDraft;
    if (previous?.note && (fMessage.value === previous.note || fMessage.value.startsWith(previous.note + "\n"))) {
      fMessage.value = fMessage.value.slice(previous.note.length).replace(/^\n/, "");
    }
    if (previous && fTonnage.value === previous.volume) fTonnage.value = "";
    if (previous?.role && fRole.value === previous.role) fRole.selectedIndex = 0;
    quoteDraft = draft;
    if (!draft) return;

    const detail = draft.detail();
    draft.note = "";
    if (detail && detail.length + fMessage.value.length + 1 <= fMessage.maxLength) {
      draft.note = detail;
      fMessage.value = [detail, fMessage.value].filter(Boolean).join("\n");
    }
    draft.volume = "";
    if (draft.estimate && !fTonnage.value) {
      const { tons, sacks } = estimateFeed(draft.estimate, currentLang);
      draft.volume = `${tons} (${sacks}) · ${draft.estimate.days} ${t("ui.daysUnit")}`;
      fTonnage.value = draft.volume;
    }
    if (draft.role) fRole.value = draft.role;
  }

  fProduct.addEventListener("change", () => renderQuoteDraft(null));
  fRole.addEventListener("change", () => {
    if (quoteDraft) quoteDraft.role = "";
  });

  function prefillQuoteForm(product, detail, role = "", estimate = null) {
    fProduct.value = product;
    renderQuoteDraft({ detail, role, estimate });
    formFeedback.classList.remove("is-visible");
    contactSection.scrollIntoView();
    document.getElementById("fName").focus({ preventScroll: true });
  }

  function quoteProduct(product) {
    prefillQuoteForm(product.selectVal, () => t("ui.prefillPrefix") + localized(product.name));
  }

  calcApplyBtn.addEventListener("click", () => {
    const cfg = CALC_SPECIES[calcState.species];
    prefillQuoteForm(
      cfg.selectVal,
      () => t("ui.prefillPrefix") + localized(cfg.rec),
      cfg.isWeeklySacks ? "Revendeur / Distributeur" : "Éleveur / Exploitation agricole",
      { ...calcState }
    );
  });

  const optiQuoteBtn = document.getElementById("optiQuoteBtn");
  if (optiQuoteBtn) {
    optiQuoteBtn.addEventListener("click", () => {
      prefillQuoteForm(
        "OPTI-BÉTAILS (Groupe AKSAM) : Génisses Holstein Danoises",
        () => t("form.optiDetail"),
        "Éleveur / Exploitation agricole"
      );
    });
  }

  const optiDairyBtn = document.getElementById("optiDairyBtn");
  if (optiDairyBtn) {
    optiDairyBtn.addEventListener("click", () => {
      const dairyTab = document.querySelector('#productFilters .filter-tab[data-filter="dairy"]');
      if (dairyTab) dairyTab.click();
      const gammesSec = document.getElementById("gammes");
      if (gammesSec) gammesSec.scrollIntoView();
    });
  }

  const exportCtaBtn = document.getElementById("exportCtaBtn");
  if (exportCtaBtn) {
    exportCtaBtn.addEventListener("click", () => {
      prefillQuoteForm(
        "Partenariat Export / Grands Comptes",
        () => t("form.prod8"),
        "Partenaire Export / International"
      );
    });
  }

  const distributorCtaBtn = document.getElementById("distributorCtaBtn");
  if (distributorCtaBtn) {
    distributorCtaBtn.addEventListener("click", () => {
      prefillQuoteForm(
        "Demande d'Agrément Distributeur Régional",
        () => t("form.prod6"),
        "Revendeur / Distributeur"
      );
    });
  }

  const labVisitCtaBtn = document.getElementById("labVisitCtaBtn");
  if (labVisitCtaBtn) {
    labVisitCtaBtn.addEventListener("click", () => {
      prefillQuoteForm(
        "Visite Technique sur Ferme : AKSAM Lab",
        () => t("form.prod5"),
        "Éleveur / Exploitation agricole"
      );
    });
  }

  // ------------------------------------------------------------------------
  // 13. B2B Inquiry Form Submission (Cloudflare Worker /api/inquiry)
  // ------------------------------------------------------------------------
  const inquiryForm = document.getElementById("inquiryForm");
  const formFeedback = document.getElementById("formFeedback");
  const feedbackTitle = document.getElementById("feedbackTitle");
  const feedbackText = document.getElementById("feedbackText");
  const feedbackWaLink = document.getElementById("feedbackWaLink");
  const formSubmitBtn = document.getElementById("formSubmitBtn");
  const pageLoadedAt = Date.now();

  // Cloudflare Turnstile is opt-in: the widget only loads when the Worker reports a site key.
  let turnstileToken = "";
  let turnstileWidgetId = null;

  function resetTurnstile() {
    turnstileToken = "";
    if (turnstileWidgetId !== null && window.turnstile) {
      try {
        window.turnstile.reset(turnstileWidgetId);
      } catch {
        /* widget already gone */
      }
    }
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.async = true;
      el.onload = resolve;
      el.onerror = reject;
      document.head.appendChild(el);
    });
  }

  async function initTurnstile() {
    try {
      const box = document.getElementById("turnstileBox");
      if (!box) return;
      const cfgRes = await fetch("/api/config");
      const cfg = await cfgRes.json();
      if (!cfg.turnstileSiteKey) return;
      await loadScript("https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit");
      box.hidden = false;
      turnstileWidgetId = window.turnstile.render(box, {
        sitekey: cfg.turnstileSiteKey,
        language: currentLang,
        callback: (token) => {
          turnstileToken = token;
        },
        "expired-callback": () => {
          turnstileToken = "";
        },
        "error-callback": () => {
          turnstileToken = "";
        },
      });
    } catch {
      // Network or script failure: the Worker still enforces the honeypot and rate limit.
      turnstileWidgetId = null;
    }
  }

  if (inquiryForm && "IntersectionObserver" in window) {
    const turnstileWatcher = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          turnstileWatcher.disconnect();
          initTurnstile();
        }
      },
      { rootMargin: "400px 0px" }
    );
    turnstileWatcher.observe(inquiryForm);
  }

  if (inquiryForm) {
    const requiredFields = Array.from(inquiryForm.querySelectorAll("[required]"));
    function validateRequired(field) {
      const missing = !field.value.trim();
      field.setAttribute("aria-invalid", String(missing));
      document.getElementById(field.id + "Error").hidden = !missing;
      return !missing;
    }

    requiredFields.forEach((field) => {
      field.addEventListener("input", () => {
        if (field.hasAttribute("aria-invalid")) validateRequired(field);
      });
    });
    inquiryForm.addEventListener("input", () => formFeedback.classList.remove("is-visible"));

    inquiryForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (formSubmitBtn.disabled) return;
      const invalid = requiredFields.filter((field) => !validateRequired(field));
      if (invalid.length) {
        formFeedback.classList.remove("is-visible");
        invalid[0].focus();
        return;
      }

      const data = Object.fromEntries(new FormData(inquiryForm).entries());
      // Keep the canonical French values in D1 and use the buyer’s own labels
      // in the optional follow-up message.
      const summary = [
        [data.name, data.company].filter(Boolean).join(" · "),
        data.phone,
        fRole.selectedOptions[0]?.textContent,
        data.region,
        data.product && fProduct.selectedOptions[0]?.textContent,
        data.tonnage,
        data.message,
      ].filter(Boolean).join("\n");
      data.lang = currentLang;
      data.elapsed = Date.now() - pageLoadedAt;
      if (turnstileToken) data.turnstileToken = turnstileToken;

      if (turnstileWidgetId !== null && !turnstileToken) {
        formFeedback.className = "form-feedback is-visible is-error";
        feedbackTitle.textContent = t("ui.formErrInfo");
        feedbackText.textContent = t("ui.formErrCaptcha");
        feedbackWaLink.classList.remove("is-visible");
        formFeedback.focus();
        return;
      }

      if (formSubmitBtn) {
        formSubmitBtn.disabled = true;
        formSubmitBtn.setAttribute("aria-busy", "true");
      }

      try {
        const res = await fetch("/api/inquiry", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(data),
        });
        const payload = await res.json().catch(() => ({}));

        if (res.status === 429) throw Object.assign(new Error("rate"), { kind: "rate" });
        if (payload.code === "captcha") throw Object.assign(new Error("captcha"), { kind: "captcha" });
        if (!res.ok || !payload.ok) {
          throw new Error(payload.error || "Request failed");
        }

        formFeedback.className = "form-feedback is-visible";
        feedbackTitle.textContent = `${t("ui.formSuccessTitle")} (${payload.referenceId})`;
        feedbackText.textContent = t("ui.formSuccessText");
        if (payload.whatsappUrl) {
          const followup = new URL(payload.whatsappUrl);
          if (data.lang !== "fr") {
            followup.searchParams.set("text", ["AKSAM (" + payload.referenceId + ")", summary].join("\n"));
          }
          feedbackWaLink.href = followup.href;
          feedbackWaLink.classList.add("is-visible");
        }
        quoteDraft = null;
        inquiryForm.reset();
      } catch (err) {
        formFeedback.className = "form-feedback is-visible is-error";
        feedbackTitle.textContent = t("ui.formErrInfo");
        const errKey =
          err && err.kind === "rate" ? "ui.formErrRate" : err && err.kind === "captcha" ? "ui.formErrCaptcha" : "ui.formErrServer";
        feedbackText.textContent = t(errKey);
        feedbackWaLink.classList.remove("is-visible");
      } finally {
        formFeedback.focus();
        resetTurnstile();
        if (formSubmitBtn) {
          formSubmitBtn.disabled = false;
          formSubmitBtn.removeAttribute("aria-busy");
        }
      }
    });
  }

  // ------------------------------------------------------------------------
  // 14. Language Switcher (FR / AR RTL / EN)
  // ------------------------------------------------------------------------
  let headMetaPromise = null;

  function loadHeadMeta() {
    if (!headMetaPromise) {
      headMetaPromise = fetch("/head-meta.json")
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null);
    }
    return headMetaPromise;
  }

  function setHeadContent(selector, value) {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute("content", value);
  }

  async function applyHeadMeta(lang) {
    const meta = await loadHeadMeta();
    const m = meta && meta[lang];
    if (!m || lang !== currentLang) return;
    document.title = m.title;
    const schema = document.querySelector('script[type="application/ld+json"]');
    const url = document.querySelector('link[rel="canonical"]')?.href;
    if (schema && url) {
      const data = JSON.parse(schema.textContent);
      const page = data["@graph"].find(item => item["@type"] === "WebPage");
      if (page) {
        Object.assign(page, { "@id": url + "#page", url, inLanguage: lang, name: m.title, description: m.description });
        schema.textContent = JSON.stringify(data);
      }
    }
    setHeadContent('meta[name="description"]', m.description);
    setHeadContent('meta[property="og:title"]', m.ogTitle);
    setHeadContent('meta[property="og:description"]', m.ogDescription);
    setHeadContent('meta[property="og:locale"]', m.locale);
    setHeadContent('meta[name="twitter:title"]', m.ogTitle);
    setHeadContent('meta[name="twitter:description"]', m.ogDescription);
  }

  function syncLanguageUrl(lang) {
    try {
      const u = new URL(window.location.href);
      if (lang === "fr") u.searchParams.delete("lang");
      else u.searchParams.set("lang", lang);
      window.history.replaceState(null, "", u.pathname + u.search + u.hash);
    } catch {
      /* non-critical */
    }
  }

  function applyLanguage(lang) {
    const renderedLang = document.documentElement.lang;
    currentLang = Object.prototype.hasOwnProperty.call(I18N, lang) ? lang : "fr";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      if (active) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    document.querySelectorAll("[data-page]").forEach((link) => {
      link.href = languagePath(link.dataset.page, currentLang);
    });

    if (renderedLang !== currentLang) applyHeadMeta(currentLang);
    const canonical = document.querySelector('link[rel="canonical"]');
    const alternate = document.querySelector('link[hreflang="' + currentLang + '"]');
    if (canonical && alternate) {
      canonical.href = alternate.href;
      setHeadContent('meta[property="og:url"]', alternate.href);
    }

    document.querySelectorAll("[data-i18n-label]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nLabel));
    });
    document.querySelectorAll(".drawer-phone[href^='https://wa.me/'], .contact-whatsapp").forEach((el) => {
      const url = new URL(el.href);
      url.searchParams.set("text", t("contact.waMessage"));
      el.href = url.href;
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const translated = t(key);
      if (translated) el.textContent = translated;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      const translated = t(key);
      if (translated) el.setAttribute("placeholder", translated);
    });

    renderSpotlight();
    renderProducts();
    renderPrograms();
    renderGallery();
    updateCalculator();
    if (quoteDraft) {
      const editedNote = quoteDraft.note && fMessage.value !== quoteDraft.note
        && !fMessage.value.startsWith(quoteDraft.note + "\n");
      if (editedNote) quoteDraft.detail = () => "";
      renderQuoteDraft({ ...quoteDraft });
    }
    updateScrollEffects();
    if (lightboxModal && lightboxModal.classList.contains("is-open")) {
      updateLightboxView();
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      applyLanguage(btn.dataset.lang);
      syncLanguageUrl(currentLang);
    });
  });

  // Scroll-triggered editorial reveals (graceful fallback if unsupported)
  const revealNodes = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealNodes.length) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -48px 0px", threshold: 0.05 }
    );
    revealNodes.forEach((el) => revealObs.observe(el));
  } else {
    revealNodes.forEach((el) => el.classList.add("is-revealed"));
  }

  // Initial mount: honour ?lang=ar|en so a shared link opens in the sender's language.
  const requestedLang = new URLSearchParams(window.location.search).get("lang");
  applyLanguage(requestedLang || "fr");
  // Public landing pages use only known catalog IDs. Never reflect URL text into the form.
  const entry = new URL(location.href);
  const quote = entry.searchParams.get("quote");
  const product = PRODUCTS.find((item) => item.id === quote);
  const family = PRODUCTS.find((item) => item.cat === quote);
  const species = entry.searchParams.get("species");
  if (entry.hash === "#calculateur" && Object.hasOwn(CALC_SPECIES, species)) {
    Array.from(speciesButtons).find((button) => button.dataset.species === species)?.click();
  }
  if (entry.hash === "#contact" && quote) {
    if (product) quoteProduct(product);
    else if (family) prefillQuoteForm(family.selectVal, () => t("filter." + family.cat));
    else if (quote === "holstein") optiQuoteBtn.click();
    else if (quote === "distributor") distributorCtaBtn.click();
    else if (quote === "export") exportCtaBtn.click();
    else if (quote === "lab") labVisitCtaBtn.click();
    else if (quote === "find-dealer") prefillQuoteForm("", () => t("form.findDealer"));
  }
  requestAnimationFrame(updateScrollEffects);
})();
