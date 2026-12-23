import { CALC_SPECIES, FEEDING, estimateFeed, initialEstimate, I18N, PRODUCTS, languagePath, productCatalog, regionItems, stageButtons } from "./catalog.js";

/* ==========================================================================
   AKSAM (Alf Kessab Al Maghreb) : languages, catalogue, ration calculator and quote form
   ========================================================================== */

(() => {
  document.documentElement.classList.add("js-ready");

  // ------------------------------------------------------------------------
  let currentLang = "fr";
  let activeModalProduct = null;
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

  const trackedSections = ["accueil", "gammes", "calculateur", "manifeste", "usine", "distributeurs", "optibetails", "galerie", "export", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateScrollEffects() {
    const probe = window.scrollY + window.innerHeight * 0.35;
    let activeId = "";
    for (const sec of trackedSections) {
      if (sec.offsetTop <= probe) activeId = sec.id;
    }
    setActiveNav(navLinks.find((link) => link.getAttribute("href") === `#${activeId}`));

    const pastHero = window.scrollY > heroSection.offsetTop + heroSection.offsetHeight * 0.7;
    const nearContact = window.scrollY + window.innerHeight >= contactSection.offsetTop + 120;
    const show = pastHero && !nearContact;
    stickyOrderBar.classList.toggle("is-visible", show);
    stickyOrderBar.setAttribute("aria-hidden", String(!show));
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
  // 9. Product Catalog
  // ------------------------------------------------------------------------
  const regionList = document.getElementById("regionList");
  const productsGrid = document.getElementById("productsGrid");
  productsGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.openSpec) openSpecModal(button.dataset.openSpec);
    else quoteProduct(PRODUCTS.find((p) => p.id === button.dataset.quoteProduct));
  });

  const programQuoteBtn = document.getElementById("programQuoteBtn");
  if (programQuoteBtn) {
    programQuoteBtn.addEventListener("click", () => {
      const program = FEEDING[calcState.species] ? "filter." + calcState.species : "form.reseller";
      prefillQuoteForm(
        "Visite Technique sur Ferme : AKSAM Lab",
        () => t("prog.cta") + " · " + t(program),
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
    specModal.dataset.cat = prod.cat;
    if (modalCode) {
      modalCode.textContent = localized(prod.code);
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
      closeMobileDrawer();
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
  const calcFeed = document.getElementById("calcFeed");
  const calcBasis = document.getElementById("calcBasis");
  const calcTip = document.getElementById("calcTip");
  const calcWa = document.getElementById("calcWa");
  const calcApplyBtn = document.getElementById("calcApplyBtn");

  const calcError = document.getElementById("calcError");
  const speciesButtons = document.querySelectorAll("#calcSpeciesGrid .species-btn");
  const cycleButtons = document.querySelectorAll("#calcCycles .cycle-pill");
  const calcStage = document.getElementById("calcStage");
  const calcStages = document.getElementById("calcStages");

  // Read when a quote is drafted and again if the buyer switches language.
  const orderLine = (state) => t("ui.prefillPrefix") + estimateFeed(state, currentLang).feed;
  const volumeLine = (state) => {
    const { tons, sacks } = estimateFeed(state, currentLang);
    return `${tons} (${sacks}) · ${state.days} ${t("ui.daysUnit")}`;
  };

  function renderStages() {
    calcStages.innerHTML = stageButtons(calcState, currentLang);
    calcStage.hidden = !FEEDING[calcState.species];
  }

  function updateCalculator() {
    const cfg = CALC_SPECIES[calcState.species];
    const valid = calcNumber.validity.valid;
    calcNumber.setAttribute("aria-invalid", String(!valid));
    calcError.hidden = valid;
    calcApplyBtn.disabled = !valid;
    calcCountLabel.textContent = t(cfg.isWeeklySacks ? "calc.step2Reseller" : "calc.step2");
    const unit = t(cfg.isWeeklySacks ? "ui.sacksPerWeek" : "ui.heads");
    calcCountHint.textContent = valid ? `${calcState.count} ${unit}` : "";
    const estimate = estimateFeed(calcState, currentLang);
    calcTip.textContent = estimate.note;
    calcFeed.textContent = estimate.feed;
    calcBasis.textContent = estimate.basis;
    calcTons.textContent = valid ? estimate.tons : "—";
    calcSacks.textContent = valid ? estimate.sacks : "—";
    calcDaily.textContent = valid ? estimate.daily : "—";
    calcWa.hidden = !valid;
    calcWa.href = "https://wa.me/212661966072?text=" + encodeURIComponent(
      [t("contact.waMessage"), estimate.feed, `${calcState.count} ${unit}`, volumeLine(calcState)].join("\n")
    );
  }

  speciesButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (calcState.species === btn.dataset.species) return;
      calcState.species = btn.dataset.species;
      const cfg = CALC_SPECIES[calcState.species];
      calcState.stage = cfg.defaultStage;
      calcState.count = cfg.defaultCount;
      calcRange.max = String(cfg.sliderMax);
      calcRange.value = calcNumber.value = String(cfg.defaultCount);
      markSelection(speciesButtons, btn);
      renderStages();
      updateCalculator();
    });
  });

  calcStages.addEventListener("click", (event) => {
    const button = event.target.closest("[data-stage]");
    if (!button) return;
    calcState.stage = button.dataset.stage;
    markSelection(calcStages.querySelectorAll("[data-stage]"), button);
    updateCalculator();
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
      draft.volume = volumeLine(draft.estimate);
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
    const estimate = { ...calcState };
    prefillQuoteForm(
      cfg.selectVal,
      () => orderLine(estimate),
      cfg.isWeeklySacks ? "Revendeur / Distributeur" : "Éleveur / Exploitation agricole",
      estimate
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

  const findDealerBtn = document.getElementById("findDealerBtn");
  findDealerBtn.addEventListener("click", () => {
    prefillQuoteForm("", () => t("form.findDealer"));
  });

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
    document.querySelectorAll('a[href^="https://wa.me/212661966072?text="]:not(#calcWa)').forEach((el) => {
      el.href = "https://wa.me/212661966072?text=" + encodeURIComponent(t("contact.waMessage"));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.alt = t(el.dataset.i18nAlt);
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

    productsGrid.innerHTML = productCatalog(currentLang);
    regionList.innerHTML = regionItems(currentLang);
    renderStages();
    updateCalculator();
    if (quoteDraft) {
      const editedNote = quoteDraft.note && fMessage.value !== quoteDraft.note
        && !fMessage.value.startsWith(quoteDraft.note + "\n");
      if (editedNote) quoteDraft.detail = () => "";
      renderQuoteDraft({ ...quoteDraft });
    }
    updateScrollEffects();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      applyLanguage(btn.dataset.lang);
      syncLanguageUrl(currentLang);
    });
  });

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
    const stage = entry.searchParams.get("stage");
    Array.from(calcStages.children).find((button) => button.dataset.stage === stage)?.click();
  }
  if (entry.hash === "#contact" && quote) {
    if (product) quoteProduct(product);
    else if (family) prefillQuoteForm(family.selectVal, () => t("filter." + family.cat));
    else if (quote === "holstein") optiQuoteBtn.click();
    else if (quote === "distributor") distributorCtaBtn.click();
    else if (quote === "export") exportCtaBtn.click();
    else if (quote === "lab") labServicesCta.click();
    else if (quote === "find-dealer") findDealerBtn.click();
  }
  requestAnimationFrame(updateScrollEffects);
})();
