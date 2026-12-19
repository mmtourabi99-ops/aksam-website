/* ==========================================================================
   AKSAM (Alf Kessab Al Maghreb) : Trilingual Engine, Catalog, Gallery & B2B Tools
   ========================================================================== */

(() => {
  document.documentElement.classList.add("js-ready");

  // ------------------------------------------------------------------------
  // 1. Trilingual Dictionary (FR / AR RTL / EN)
  // ------------------------------------------------------------------------
  const I18N = {
    fr: {
      "nav.home": "Accueil",
      "nav.products": "Gammes",
      "nav.calc": "Calculateur",
      "nav.opti": "OPTI-BÉTAILS",
      "nav.plant": "L’Usine",
      "nav.gallery": "Galerie",
      "nav.export": "Export",
      "nav.cta": "Demander un devis",
      "hero.eyebrow": "Bir Jdid, Maroc · Depuis 2009",
      "hero.estimate": "Estimer mon tonnage",
      "hero.title": "Aliments composés, analysés lot par lot.",
      "hero.sub": "Aliments pour bovins, ovins et volailles, minéraux AKSAMIX™ et céréales, en sacs ou en vrac au départ de Bir Jdid.",
      "hero.ctaPrimary": "Demander un devis",
      "hero.ctaSecondary": "Voir les gammes",
      "hero.factSiteLabel": "Usine de Bir Jdid",
      "hero.factOnssaLabel": "Agrément ONSSA",
      "hero.factPortsLabel": "Corridor portuaire",
      "hero.factPortsVal": "50 / 60 km",
      "hero.factHoursLabel": "Enlèvement usine",
      "hero.factHoursVal": "8h à 17h, 6 j / 7",
      "hero.caption": "Site Alf Kessab Al Maghreb à Bir Jdid : huit silos ventilés et unité de formulation active depuis 2009.",
      "manifesto.eyebrow": "AKSAM Lab · Contrôle analytique",
      "manifesto.text": "Protéine, humidité, cellulose, énergie\u00a0: mesurées sur chaque lot avant ensachage.",
      "manifesto.sub": "AKSAM Lab suit chaque lot, de la sélection portuaire des grains jusqu’à l’auge, pour les exploitations, coopératives et revendeurs.",
      "quality.caption": "AKSAM Lab : analyses physico-chimiques et spectroscopie proche infrarouge (NIR) sur chaque lot.",
      "quality.p1Title": "Approvisionnement bi-portuaire maîtrisé",
      "quality.p1Desc": "Implantée entre Casablanca et Jorf Lasfar, l’unité sécurise le maïs jaune, le tourteau de soja et l’orge stockés en silos ventilés.",
      "quality.p2Title": "Contrôle NIR et formulation précise",
      "quality.p2Desc": "Analyses rapides de la protéine, de l’humidité, de la cellulose et de l’énergie sur les matières entrantes et les aliments finis.",
      "quality.p3Title": "Traçabilité ONSSA et fiabilité Coface",
      "quality.p3Desc": "Suivi complet par numéro de lot agréé et solidité commerciale reconnue par le Coface Quality Label.",
      "lab.eyebrow": "Conseil zootechnique",
      "lab.title": "Accompagnement scientifique en ferme",
      "lab.cta": "Demander une analyse",
      "lab.s1Title": "Spectroscopie proche infrarouge",
      "lab.s1Desc": "Contrôle rapide protéine, humidité, cellulose et énergie sur chaque lot entrant et sortant.",
      "lab.s2Title": "Analyses fourrages et ensilages",
      "lab.s2Desc": "Évaluation de vos ensilages, foins et coproduits locaux pour éviter tout déséquilibre.",
      "lab.s3Title": "Rationnement sur mesure",
      "lab.s3Desc": "Calibrage des courbes BOVI, VLC GHANI, V+Intaj et AKSAMIX™ selon vos objectifs.",
      "lab.s4Title": "Suivi zootechnique en ferme",
      "lab.s4Desc": "Visites terrain de nos conseillers pour optimiser GMQ, pic laitier et sécurité digestive.",
      "prog.eyebrow": "Conduite alimentaire",
      "prog.title": "Quelle ration, à quel stade",
      "prog.tabBovi": "Bovins V1 à V3",
      "prog.tabDairy": "Vaches laitières",
      "prog.tabSheep": "Ovins et caprins",
      "prog.note": "Dosages indicatifs à ajuster selon vos fourrages et l’eau disponible. Les fiches analytiques AKSAM Lab sont remises sur demande.",
      "prog.cta": "Adapter avec AKSAM Lab",
      "products.eyebrow": "Nutrition animale formulée",
      "products.title": "Les gammes BOVI, VLC GHANI et AKSAMIX™",
      "products.lead": "Formules complètes en sacs de 50 kg ou en vrac départ usine, compléments minéraux en sacs de 40 kg et céréales.",
      "products.disclaimer": "* Plages nutritionnelles indicatives. Les fiches analytiques complètes AKSAM Lab sont remises sur demande.",
      "filter.all": "Toutes les gammes",
      "filter.bovi": "Bovins BOVI",
      "filter.dairy": "Vaches laitières",
      "filter.sheep": "Ovins et caprins",
      "filter.cmv": "Minéraux AKSAMIX™",
      "filter.cereals": "Volailles et céréales",
      "calc.eyebrow": "Simulateur B2B départ usine",
      "calc.error": "Indiquez un nombre entier entre 5 et 5 000.",
      "calc.title": "Estimez votre tonnage départ Bir\u00A0Jdid",
      "calc.lead": "Dimensionnez vos besoins mensuels ou saisonniers, puis transférez le récapitulatif au bureau commercial.",
      "calc.step1": "Type d’élevage ou profil acheteur",
      "calc.spBovi": "Bovins engraissement",
      "calc.spBoviSub": "BOVI, 6,5 kg/j",
      "calc.spDairy": "Vaches laitières",
      "calc.spDairySub": "VLC GHANI, 7,5 kg/j",
      "calc.spSheep": "Ovins et Agneau Aïd",
      "calc.spSheepSub": "Gamme ovin, 1,1 kg/j",
      "calc.spReseller": "Revendeur ou dépôt",
      "calc.spResellerSub": "Sacs de 50 kg par semaine",
      "calc.step2": "Effectif du cheptel (têtes)",
      "calc.step2Reseller": "Nombre de sacs par semaine",
      "calc.step3": "Horizon d’approvisionnement",
      "calc.d30": "30 jours",
      "calc.d60": "60 jours",
      "calc.d90": "90 jours",
      "calc.d180": "180 jours",
      "calc.outKicker": "Volume estimé départ usine",
      "calc.sacksLabel": "Équivalent en sacs de 50 kg",
      "calc.dailyLabel": "Repère journalier",
      "calc.disclaimer": "Simulation indicative. Tarif usine et transport établis sur devis selon volume et région.",
      "calc.applyCta": "Demander un devis pour ce volume",
      "opti.eyebrow": "Groupe AKSAM · OPTI-BÉTAILS",
      "opti.title": "Génisses Holstein danoises de race pure",
      "opti.lead": "Filiale du Groupe AKSAM, OPTI-BÉTAILS sélectionne et importe du Danemark des génisses Holstein gestantes avec Pedigree individuel, accompagnées par nos programmes laitiers VLC GHANI et V+Intaj.",
      "opti.tag": "Danemark · Holstein · Pedigree",
      "opti.s1Label": "Origine & race",
      "opti.s1Val": "Holstein · Danemark",
      "opti.s2Label": "Stade de gestation",
      "opti.s2Val": "5 à 7 mois",
      "opti.s3Label": "Traçabilité génétique",
      "opti.s3Val": "Pedigree individuel",
      "opti.s4Label": "Potentiel 1re lactation*",
      "opti.s4Val": "Jusqu’à 40 L / j",
      "opti.note": "* Potentiel laitier atteignable dès la première lactation avec une ration équilibrée (VLC GHANI / V+Intaj) et des conditions d’élevage adaptées.",
      "opti.cta": "Consulter les lots disponibles",
      "opti.dairyCta": "Voir VLC GHANI & V+Intaj",
      "plant.eyebrow": "Infrastructure & fiabilité",
      "plant.title": "Ancrée entre Casablanca et Jorf Lasfar",
      "plant.desc": "Sur la RP 3475 à Laghdira, nos silos ventilés, notre laboratoire et nos quais palettisés assurent des enlèvements fluides six jours sur sept.",
      "plant.f1Label": "Port de Casablanca",
      "plant.f1Val": "50 km",
      "plant.f2Label": "Port de Jorf Lasfar",
      "plant.f2Val": "60 km",
      "plant.c1Title": "Avis clients Google",
      "plant.c1Sub": "80 % de notes 4 et 5 étoiles saluant la qualité agro-alimentaire et la régularité des livraisons.",
      "plant.c2Title": "Qualité et agrément ONSSA",
      "plant.c2Sub": "Coface Quality Label, agrément sanitaire ALP.53.25.17 et reportage TV national RTM.",
      "plant.c3Val": "Stand E23",
      "plant.c3Title": "Pôle Aliments, Meknès",
      "plant.c3Sub": "Exposant régulier au Salon International de l’Agriculture au Maroc à la rencontre des éleveurs.",
      "network.title": "Réseau national, distributeurs agréés et visites AKSAM Lab",
      "network.sub": "Besoin d’un dépositaire officiel (Fès, Meknès, Taounate, Moyen Atlas, Tadla, Souss, Tinghir), d’un compte revendeur ou d’une visite nutritionniste sur ferme ?",
      "network.distBtn": "Devenir distributeur",
      "network.visitBtn": "Visite AKSAM Lab",
      "faq.q1": "Où trouver un distributeur agréé AKSAM (Fès, Meknès, Tadla…) ?",
      "faq.a1": "Indiquez votre ville dans le formulaire ci-contre : notre bureau commercial vous oriente vers le dépositaire agréé le plus proche ou organise votre enlèvement direct.",
      "faq.q2": "Proposez-vous des aliments dans les programmes subventionnés ?",
      "faq.a2": "Les dispositifs ONICL et DPA varient selon les campagnes et régions. Contactez-nous avec votre région et votre effectif pour connaître les disponibilités en vigueur.",
      "faq.q3": "Réalisez-vous des visites techniques AKSAM Lab sur ferme ?",
      "faq.a3": "Oui. Nos conseillers accompagnent les élevages bovins, laitiers et ovins pour calibrer vos rations BOVI, VLC GHANI, V+Intaj et AKSAMIX™.",
      "gallery.eyebrow": "Vie industrielle & terrain",
      "gallery.title": "Nos silos, le laboratoire et le SIAM Meknès",
      "gallery.lead": "Installations de Bir Jdid, gammes AKSAMIX™ et VLC GHANI, analyses qualité et équipes sur le terrain.",
      "gfilter.all": "Tout voir",
      "gfilter.plant": "Usine et silos",
      "gfilter.siam": "SIAM Meknès",
      "gfilter.lab": "AKSAM Lab",
      "gfilter.farms": "Élevages",
      "export.eyebrow": "Grands comptes & international",
      "export.title": "Coopératives et export africain",
      "export.lead": "Logistique portuaire réactive pour coopératives laitières, appels d’offres institutionnels et importateurs d’Afrique de l’Ouest.",
      "export.cta": "Contacter l’export",
      "export.brochure": "Plaquette PDF",
      "export.i1Title": "Corridor Casablanca et Jorf Lasfar",
      "export.i1Desc": "Expédition en conteneurs 20 et 40 pieds ou lots palettisés vers l’Afrique de l’Ouest et les partenaires régionaux.",
      "export.i2Title": "Conditionnement flexible et négoce",
      "export.i2Desc": "Livraison en sacs, minéraux AKSAMIX™, big-bags ou vrac pour aliments composés, céréales et légumineuses.",
      "export.i3Title": "Dossiers techniques et contrats cadres",
      "export.i3Desc": "Interlocuteurs dédiés pour fournisseurs de matières premières, coopératives et approvisionnements annuels.",
      "contact.eyebrow": "Bureau commercial B2B",
      "contact.waMessage": "Bonjour AKSAM, je souhaite recevoir un devis.",
      "contact.title": "Demandez votre devis",
      "contact.lead": "Précisez vos besoins. Notre équipe vous répond par téléphone ou sur WhatsApp.",
      "contact.plantLabel": "Unité industrielle",
      "contact.plantVal": "Km 5,3 RP 3475, Laghdira, 24150 Bir Jdid, Maroc",
      "contact.hqLabel": "Siège administratif et horaires",
      "contact.hqValue": "Lissasfa, Casablanca, lundi à samedi de 8h00 à 17h00",
      "contact.hqSub": "Fermé le dimanche, enlèvement camions sur site",
      "contact.phoneLabel": "Lignes directes et mentions légales",
      "contact.mapsBtn": "Google Maps",
      "contact.waBtn": "WhatsApp",
      "form.name": "Nom complet (requis)",
      "form.errorPhone": "Indiquez un numéro de téléphone ou WhatsApp.",
      "form.errorName": "Indiquez votre nom.",
      "form.reseller": "Assortiment revendeur",
      "form.company": "Ferme, société ou coopérative",
      "form.phone": "Téléphone ou WhatsApp (requis)",
      "form.role": "Votre profil",
      "form.role1": "Éleveur / Exploitation agricole",
      "form.role2": "Revendeur / Distributeur",
      "form.role3": "Coopérative agricole",
      "form.role4": "Partenaire Export / International",
      "form.role5": "Fournisseur Matières Premières",
      "form.role6": "Candidature / Recrutement",
      "form.region": "Région ou pays",
      "form.product": "Gamme souhaitée",
      "form.tonnage": "Volume estimé (tonnes ou sacs)",
      "form.message": "Précisions (livraison, enlèvement, fiche technique…)",
      "form.note": "Votre demande génère une référence dédiée et un récapitulatif WhatsApp.",
      "form.submit": "Envoyer ma demande de devis",
      "form.waFollowup": "Ouvrir sur WhatsApp",
      "form.phName": "Youssef El Mansouri",
      "form.phCompany": "Coopérative Doukkala Lait",
      "form.phPhone": "+212 6XX XX XX XX",
      "form.phRegion": "El Jadida, Settat, Tadla…",
      "form.phTonnage": "20 tonnes par mois, sacs ou vrac",
      "form.phMessage": "Précisez vos besoins, votre périodicité ou vos questions techniques…",
      "form.prod1": "BOVI · Engraissement",
      "form.prod2": "VLC GHANI et V+Intaj",
      "form.optiDetail": "OPTI-BÉTAILS (Groupe AKSAM) : Génisses Holstein danoises (5 à 7 mois)",
      "form.choose": "Choisir une gamme",
      "form.prod9": "OPTI-BÉTAILS · Holstein",
      "form.prod3": "Agneau Aïd, brebis et chèvres",
      "form.prod4": "AKSAMIX™ et blocs à lécher",
      "form.prod5": "AKSAM Lab · Visite en ferme",
      "form.prod6": "Agrément distributeur",
      "form.prod7": "Volailles, équins et céréales",
      "form.prod8": "Export et grands comptes",
      "sticky.text": "Tarifs départ usine, sacs ou vrac",
      "sticky.cta": "Mon devis",
      "footer.submark": "Alf Kessab Al Maghreb",
      "footer.about": "Depuis 2009, l’équipe d’Alf Kessab Al Maghreb formule et livre des aliments composés et minéraux AKSAMIX™ au départ de Bir Jdid.",
      "footer.signoff": "Alf Kessab Al Maghreb S.A.R.L., Laghdira, Bir Jdid.",
      "footer.navHead": "Navigation",
      "footer.brochure": "Plaquette PDF",
      "footer.careers": "Recrutement",
      "footer.legalHead": "Coordonnées et mentions",
      "footer.addrPlant": "Km 5,3 RP 3475, Laghdira, Bir Jdid",
      "footer.addrHq": "Siège : Lissasfa, Casablanca",
      "footer.rights": "Votre réussite, notre objectif.",
      "modal.quote": "Demander un devis",
      "modal.print": "Imprimer / PDF",
      "ui.skipLink": "Aller au contenu",
      "ui.next": "Photo suivante",
      "ui.prev": "Photo précédente",
      "ui.close": "Fermer",
      "ui.faq": "Questions fréquentes B2B",
      "ui.gallery": "Filtrer la galerie",
      "ui.program": "Choisir une filière",
      "ui.products": "Filtrer par filière",
      "ui.closeMenu": "Fermer le menu",
      "ui.openMenu": "Ouvrir le menu",
      "ui.languages": "Choisir la langue",
      "ui.navigation": "Navigation principale",
      "ui.sheetBtn": "Fiche technique",
      "ui.quoteBtn": "Demander un devis",
      "ui.sacks": "sacs",
      "ui.heads": "têtes",
      "ui.sacksPerWeek": "sacs/sem.",
      "ui.tonUnit": "T",
      "ui.dailyUnit": "kg / j",
      "ui.daysUnit": "jours",
      "ui.prefillPrefix": "Demande d’informations / tarif usine pour : ",
      "ui.recPrefix": "Gamme conseillée : ",
      "ui.formErrInfo": "Information",
      "ui.formSuccessTitle": "Demande enregistrée",
      "ui.formSuccessText": "Votre demande de devis a été enregistrée. Cliquez ci-dessous pour transmettre le récapitulatif sur WhatsApp.",
      "ui.formErrServer": "La demande n’a pas pu être envoyée. Joignez directement le bureau commercial au +212 661 96 60 72.",
      "ui.formErrRate": "Trop de demandes en peu de temps. Patientez une minute ou appelez le +212 661 96 60 72.",
      "ui.formErrCaptcha": "La vérification anti-spam n’a pas abouti. Rechargez la page, ou appelez le +212 661 96 60 72.",
    },
    ar: {
      "nav.home": "الرئيسية",
      "nav.products": "المنتجات",
      "nav.calc": "الحاسبة",
      "nav.opti": "أوبتي بيتاي",
      "nav.plant": "المصنع",
      "nav.gallery": "المعرض",
      "nav.export": "التصدير",
      "nav.cta": "اطلب عرض ثمن",
      "hero.eyebrow": "بئر جديد، المغرب · منذ 2009",
      "hero.estimate": "احسب الكمية المطلوبة",
      "hero.title": "أعلاف مركبة، تُحلَّل دفعةً بدفعة.",
      "hero.sub": "أعلاف للأبقار والأغنام والدواجن، ومكملات AKSAMIX™ المعدنية وحبوب، في أكياس أو سائبة من مصنع بئر جديد.",
      "hero.ctaPrimary": "اطلب عرض ثمن",
      "hero.ctaSecondary": "تصفح المنتجات",
      "hero.factSiteLabel": "مصنع بئر جديد",
      "hero.factOnssaLabel": "الاعتماد الصحي ONSSA",
      "hero.factPortsLabel": "المحور المينائي",
      "hero.factPortsVal": "50 / 60 كلم",
      "hero.factHoursLabel": "الشحن من المصنع",
      "hero.factHoursVal": "8:00 إلى 17:00، 6 أيام",
      "hero.caption": "وحدة علف كساب المغرب ببئر جديد: ثمانية صوامع مهوّاة وخطوط تصنيع تعمل منذ 2009.",
      "manifesto.eyebrow": "مختبر AKSAM Lab · المراقبة التحليلية",
      "manifesto.text": "البروتين والرطوبة والألياف والطاقة: تُقاس في كل دفعة قبل التعبئة.",
      "manifesto.sub": "يتابع مختبر AKSAM Lab كل دفعة، من اختيار الحبوب بالميناء إلى المعلف، لفائدة الضيعات والتعاونيات والموزعين.",
      "quality.caption": "مختبر AKSAM Lab: التحليل الفيزيائي والكيميائي والأشعة تحت الحمراء (NIR) لكل دفعة.",
      "quality.p1Title": "تموين مباشر عبر مينائي الدار البيضاء والجرف الأصفر",
      "quality.p1Desc": "موقعنا بين المينائين يضمن الذرة الصفراء وكسب الصوجا والشعير في صوامع مهوّاة.",
      "quality.p2Title": "التحليل بالأشعة تحت الحمراء وضبط التركيبات",
      "quality.p2Desc": "فحوصات سريعة للبروتين والرطوبة والألياف والطاقة على المواد الأولية والأعلاف الجاهزة.",
      "quality.p3Title": "تتبع ONSSA والموثوقية التجارية Coface",
      "quality.p3Desc": "تتبع كامل لكل دفعة معتمدة واعتراف Coface Quality Label في المعاملات المهنية.",
      "lab.eyebrow": "الإرشاد التقني الميداني",
      "lab.title": "مواكبة علمية وميدانية في ضيعتك",
      "lab.cta": "طلب تحليل أو زيارة",
      "lab.s1Title": "التحليل بالأشعة تحت الحمراء (NIR)",
      "lab.s1Desc": "مراقبة سريعة ودقيقة للبروتين والرطوبة والألياف والطاقة في كل دفعة.",
      "lab.s2Title": "تحليل الأعلاف الخشنة والسيلاج",
      "lab.s2Desc": "تقييم جودة السيلاج والفصة والتبن بضيعتكم لضبط التوازن الغذائي.",
      "lab.s3Title": "برامج تغذية مضبوطة حسب القطيع",
      "lab.s3Desc": "إعداد برامج BOVI وVLC GHANI وV+Intaj ومكملات AKSAMIX™ حسب أهداف الإنتاج.",
      "lab.s4Title": "زيارات ميدانية ومواكبة تقنية",
      "lab.s4Desc": "زيارات مستشارينا للضيعة لرفع معدل زيادة الوزن وذروة الحليب وسلامة الهضم.",
      "prog.eyebrow": "برامج التغذية حسب المرحلة",
      "prog.title": "أي علف، في أي مرحلة",
      "prog.tabBovi": "عجول التسمين V1 إلى V3",
      "prog.tabDairy": "الأبقار الحلوب",
      "prog.tabSheep": "الأغنام والماعز",
      "prog.note": "كميات استرشادية تُكيّف حسب الأعلاف الخشنة المتوفرة. تُسلّم البطاقات التحليلية عند الطلب.",
      "prog.cta": "تكييف البرنامج مع AKSAM Lab",
      "products.eyebrow": "تغذية حيوانية متوازنة",
      "products.title": "تشكيلات BOVI و VLC GHANI و AKSAMIX™",
      "products.lead": "تركيبات كاملة في أكياس 50 كلغ أو بالجملة، ومكملات معدنية في أكياس 40 كلغ وحبوب.",
      "products.disclaimer": "* القيم الغذائية المعروضة استرشادية. تُسلّم البطاقات التحليلية الكاملة لمختبر AKSAM Lab عند الطلب.",
      "filter.all": "جميع التشكيلات",
      "filter.bovi": "عجول التسمين BOVI",
      "filter.dairy": "الأبقار الحلوب",
      "filter.sheep": "الأغنام والماعز",
      "filter.cmv": "مكملات AKSAMIX™",
      "filter.cereals": "الدواجن والحبوب",
      "calc.eyebrow": "حاسبة التموين من المصنع",
      "calc.error": "أدخل عدداً صحيحاً بين 5 و5000.",
      "calc.title": "احسب حاجتك بالطن انطلاقاً من بئر جديد",
      "calc.lead": "قدّر حجم استهلاكك الشهري أو الموسمي ثم أرسل الملخص مباشرة للفريق التجاري.",
      "calc.step1": "نوع القطيع أو صفة المشتري",
      "calc.spBovi": "عجول التسمين",
      "calc.spBoviSub": "BOVI، 6.5 كلغ/يوم",
      "calc.spDairy": "الأبقار الحلوب",
      "calc.spDairySub": "VLC GHANI، 7.5 كلغ/يوم",
      "calc.spSheep": "الأغنام وخروف العيد",
      "calc.spSheepSub": "الأغنام، 1.1 كلغ/يوم",
      "calc.spReseller": "موزع أو مستودع أعلاف",
      "calc.spResellerSub": "أكياس من فئة 50 كلغ في الأسبوع",
      "calc.step2": "عدد الرؤوس في القطيع",
      "calc.step2Reseller": "عدد الأكياس في الأسبوع",
      "calc.step3": "مدة التموين",
      "calc.d30": "30 يوماً",
      "calc.d60": "60 يوماً",
      "calc.d90": "90 يوماً",
      "calc.d180": "180 يوماً",
      "calc.outKicker": "الكمية المقدرة من المصنع",
      "calc.sacksLabel": "ما يعادلها بأكياس من فئة 50 كلغ",
      "calc.dailyLabel": "معدل الاستهلاك اليومي",
      "calc.disclaimer": "حساب تقديري. يتم تحديد السعر النهائي والنقل حسب الكمية ومنطقة التسليم.",
      "calc.applyCta": "اطلب عرض ثمن لهذه الكمية",
      "opti.eyebrow": "مجموعة أكسام · أوبتي بيتاي (OPTI-BÉTAILS)",
      "opti.title": "عجلات هولشتاين دنماركية من سلالة نقية",
      "opti.lead": "توفر شركة أوبتي بيتاي التابعة لمجموعة أكسام عجلات هولشتاين حوامل مستوردة من الدنمارك بوثيقة نسب (Pedigree) لكل رأس، جاهزة لتطوير الضيعات الحليبية بالمغرب بمواكبة أعلاف VLC GHANI وV+Intaj.",
      "opti.tag": "الدنمارك · هولشتاين · Pedigree",
      "opti.s1Label": "الأصل والسلالة",
      "opti.s1Val": "هولشتاين · الدنمارك",
      "opti.s2Label": "مرحلة الحمل",
      "opti.s2Val": "5 إلى 7 أشهر",
      "opti.s3Label": "التتبع الوراثي",
      "opti.s3Val": "وثيقة Pedigree لكل رأس",
      "opti.s4Label": "القدرة في أول موسم حلب*",
      "opti.s4Val": "حتى 40 لتر / يوم",
      "opti.note": "* قدرة إنتاجية يمكن بلوغها في أول موسم حلب مع التغذية المتوازنة (VLC GHANI / V+Intaj) والعناية والظروف الملائمة بالضيعة.",
      "opti.cta": "الاستفسار عن الدفعة المتوفرة",
      "opti.dairyCta": "تصفح VLC GHANI وV+Intaj",
      "plant.eyebrow": "البنية الصناعية والموثوقية",
      "plant.title": "في قلب المحور بين الدار البيضاء والجرف الأصفر",
      "plant.desc": "تضم وحدتنا على الطريق الإقليمية 3475 بالغديرة صوامع مهوّاة ومختبر AKSAM Lab وأرصفة شحن ستة أيام في الأسبوع.",
      "plant.f1Label": "ميناء الدار البيضاء",
      "plant.f1Val": "50 كلم",
      "plant.f2Label": "ميناء الجرف الأصفر",
      "plant.f2Val": "60 كلم",
      "plant.c1Title": "تقييم الزبناء على Google",
      "plant.c1Sub": "80% من التقييمات 4 و5 نجوم تشيد بجودة الأعلاف وموثوقية التوريد.",
      "plant.c2Title": "الجودة والاعتماد الصحي ONSSA",
      "plant.c2Sub": "اعتراف Coface Quality Label، الاعتماد الصحي ALP.53.25.17 وربورتاج القناة الأولى RTM.",
      "plant.c3Val": "جناح E23",
      "plant.c3Title": "قطب الأعلاف، مكناس",
      "plant.c3Sub": "حضور منتظم في الملتقى الدولي للفلاحة بالمغرب (SIAM) للتواصل المباشر مع الكسابين.",
      "network.title": "شبكة التوزيع المعتمدة والزيارات الميدانية لمختبر AKSAM Lab",
      "network.sub": "تبحث عن موزع رسمي في جهتك (فاس، مكناس، تاونات، الأطلس المتوسط، تادلة، سوس، تنغير)، ترغب في اعتمادك كموزع أو طلب زيارة تقنية؟",
      "network.distBtn": "طلب اعتماد موزع",
      "network.visitBtn": "زيارة AKSAM Lab",
      "faq.q1": "أين أجد موزعاً معتمداً لأكسام (فاس، مكناس، تادلة…)؟",
      "faq.a1": "اكتب مدينتك في الاستمارة وسيربطك فريقنا التجاري بأقرب نقطة بيع معتمدة أو ينظم لك الشحن المباشر.",
      "faq.q2": "هل تتوفر أعلاف أكسام ضمن برامج الدعم الفلاحي؟",
      "faq.a2": "تختلف برامج الدعم حسب المواسم والجهات. تواصل معنا بجهتك وعدد رؤوس قطيعك لمعرفة العروض المتوفرة حالياً.",
      "faq.q3": "هل توفرون زيارات تقنية ومواكبة ميدانية من \u2066AKSAM Lab\u2069؟",
      "faq.a3": "نعم، يواكب مستشارونا الكسابين لضبط العليقة في تشكيلات BOVI وVLC GHANI وV+Intaj ومكملات AKSAMIX™.",
      "gallery.eyebrow": "الحضور الصناعي والميداني",
      "gallery.title": "صوامعنا، المختبر ومعرض SIAM مكناس",
      "gallery.lead": "منشآتنا ببئر جديد، تشكيلة AKSAMIX™ وVLC GHANI، تحاليل الجودة وفرقنا الميدانية.",
      "gfilter.all": "الكل",
      "gfilter.plant": "المصنع والصوامع",
      "gfilter.siam": "معرض SIAM مكناس",
      "gfilter.lab": "مختبر AKSAM Lab",
      "gfilter.farms": "الضيعات",
      "export.eyebrow": "التعاونيات والأسواق الإفريقية",
      "export.title": "التعاونيات الكبرى والتصدير نحو إفريقيا",
      "export.lead": "لوجستيك مينائي مرن للتعاونيات الفلاحية والصفقات المؤسساتية والمستوردين بغرب إفريقيا.",
      "export.cta": "تواصل مع التصدير",
      "export.brochure": "الملف المؤسساتي PDF",
      "export.i1Title": "محور الدار البيضاء والجرف الأصفر",
      "export.i1Desc": "شحن ميسّر عبر حاويات 20 و40 قدماً أو منصات مجهزة نحو أسواق غرب إفريقيا.",
      "export.i2Title": "تعبئة مرنة وتجارة الحبوب",
      "export.i2Desc": "توفير الأكياس ومكملات AKSAMIX™ والأكياس الكبرى أو السائب للأعلاف والحبوب.",
      "export.i3Title": "ملفات تقنية وعقود تموين سنوية",
      "export.i3Desc": "فريق مخصص للمزودين الدوليين والتعاونيات الفلاحية وعقود التوريد المستمر.",
      "contact.eyebrow": "المكتب التجاري المباشر",
      "contact.waMessage": "السلام عليكم، أود الحصول على عرض ثمن من أكسام.",
      "contact.title": "اطلبوا عرض الثمن",
      "contact.lead": "أخبرنا بما تحتاجه وسيتواصل معك فريقنا عبر الهاتف أو واتساب.",
      "contact.plantLabel": "الوحدة الصناعية",
      "contact.plantVal": "كلم 5.3 الطريق الإقليمية 3475، الغديرة، 24150 بئر جديد، المغرب",
      "contact.hqLabel": "المقر الإداري وأوقات العمل",
      "contact.hqValue": "ليساسفة، الدار البيضاء، الإثنين إلى السبت من 8:00 إلى 17:00",
      "contact.hqSub": "مغلق يوم الأحد، الشحن المباشر للشاحنات بالمصنع",
      "contact.phoneLabel": "الهواتف المباشرة والبيانات القانونية",
      "contact.mapsBtn": "خرائط Google",
      "contact.waBtn": "واتساب",
      "form.name": "الاسم الكامل (إلزامي)",
      "form.errorPhone": "أدخل رقم الهاتف أو واتساب.",
      "form.errorName": "أدخل اسمك الكامل.",
      "form.reseller": "تشكيلة خاصة بالموزعين",
      "form.company": "الضيعة، الشركة أو التعاونية",
      "form.phone": "الهاتف أو واتساب (إلزامي)",
      "form.role": "صفتكم المهنية",
      "form.role1": "كساب / ضيعة فلاحية",
      "form.role2": "موزع / بائع أعلاف",
      "form.role3": "تعاونية فلاحية",
      "form.role4": "شريك تصدير / دولي",
      "form.role5": "مزود مواد أولية",
      "form.role6": "طلب توظيف / مسار مهني",
      "form.region": "الجهة أو البلد",
      "form.product": "التشكيلة المطلوبة",
      "form.tonnage": "الكمية المقدرة (طن أو أكياس)",
      "form.message": "تفاصيل إضافية (النقل، الشحن، البطاقة التقنية…)",
      "form.note": "يمنحك الطلب رقماً مرجعياً فورياً وملخصاً جاهزاً لواتساب.",
      "form.submit": "إرسال طلب عرض الثمن",
      "form.waFollowup": "إرسال عبر واتساب",
      "form.phName": "يوسف المنصوري",
      "form.phCompany": "تعاونية دكالة للحليب",
      "form.phPhone": "+212 6XX XX XX XX",
      "form.phRegion": "الجديدة، سطات، تادلة…",
      "form.phTonnage": "20 طناً في الشهر، أكياس أو سائب",
      "form.phMessage": "اذكر احتياجاتك، وتيرة التموين أو أسئلتك التقنية…",
      "form.prod1": "BOVI لتسمين العجول",
      "form.prod2": "VLC GHANI وV+Intaj",
      "form.optiDetail": "أوبتي بيتاي (مجموعة أكسام) : عجلات هولشتاين دنماركية (حمل 5 إلى 7 أشهر)",
      "form.choose": "اختر التشكيلة",
      "form.prod9": "أوبتي بيتاي · هولشتاين",
      "form.prod3": "خروف العيد والنعاج والماعز",
      "form.prod4": "AKSAMIX™ وأحجار اللحس",
      "form.prod5": "زيارة للضيعة من AKSAM Lab",
      "form.prod6": "اعتماد موزع جهوي",
      "form.prod7": "الدواجن والخيول والحبوب",
      "form.prod8": "التصدير والصفقات الكبرى",
      "sticky.text": "أثمان المصنع مباشرة، أكياس أو سائب",
      "sticky.cta": "اطلب عرض ثمن",
      "footer.submark": "علف كساب المغرب",
      "footer.about": "منذ 2009 يقوم فريق علف كساب المغرب بتصنيع وتوزيع الأعلاف المركبة ومكملات AKSAMIX™ انطلاقاً من بئر جديد.",
      "footer.signoff": "شركة علف كساب المغرب ش.ذ.م.م.، الغديرة، بئر جديد.",
      "footer.navHead": "الأقسام",
      "footer.brochure": "الملف المؤسساتي PDF",
      "footer.careers": "التوظيف",
      "footer.legalHead": "العنوان والبيانات القانونية",
      "footer.addrPlant": "كلم 5.3 الطريق الإقليمية 3475، الغديرة، بئر جديد",
      "footer.addrHq": "المقر الإداري: ليساسفة، الدار البيضاء",
      "footer.rights": "نجاحكم، هدفنا.",
      "modal.quote": "اطلب عرض ثمن",
      "modal.print": "طباعة / PDF",
      "ui.skipLink": "الانتقال إلى المحتوى",
      "ui.next": "الصورة التالية",
      "ui.prev": "الصورة السابقة",
      "ui.close": "إغلاق",
      "ui.faq": "الأسئلة الشائعة",
      "ui.gallery": "تصفية الصور",
      "ui.program": "اختر نوع الماشية",
      "ui.products": "تصفية المنتجات حسب القطاع",
      "ui.closeMenu": "إغلاق القائمة",
      "ui.openMenu": "فتح القائمة",
      "ui.languages": "اختر اللغة",
      "ui.navigation": "القائمة الرئيسية",
      "ui.sheetBtn": "البطاقة التقنية",
      "ui.quoteBtn": "اطلب عرض ثمن",
      "ui.sacks": "كيس",
      "ui.heads": "رأس",
      "ui.sacksPerWeek": "كيس/أسبوع",
      "ui.tonUnit": "طن",
      "ui.dailyUnit": "كلغ / يوم",
      "ui.daysUnit": "يوماً",
      "ui.prefillPrefix": "طلب معلومات وعرض ثمن من المصنع حول: ",
      "ui.recPrefix": "التشكيلة المقترحة: ",
      "ui.formErrInfo": "تنبيه",
      "ui.formSuccessTitle": "تم تسجيل طلبكم بنجاح",
      "ui.formSuccessText": "تم حفظ طلب عرض الثمن برقم مرجعي خاص. اضغط أدناه لإرسال الملخص عبر واتساب.",
      "ui.formErrServer": "تعذر إرسال الطلب. يمكنكم الاتصال مباشرة بالرقم \u2066+212 661 96 60 72\u2069.",
      "ui.formErrRate": "طلبات كثيرة في وقت قصير. انتظروا دقيقة أو اتصلوا بالرقم \u2066+212 661 96 60 72\u2069.",
      "ui.formErrCaptcha": "تعذر التحقق من الحماية من الرسائل المزعجة. أعيدوا تحميل الصفحة أو اتصلوا بالرقم \u2066+212 661 96 60 72\u2069.",
    },
    en: {
      "nav.home": "Home",
      "nav.products": "Products",
      "nav.calc": "Estimator",
      "nav.opti": "OPTI-BÉTAILS",
      "nav.plant": "The Mill",
      "nav.gallery": "Gallery",
      "nav.export": "Export",
      "nav.cta": "Request a quote",
      "hero.eyebrow": "Bir Jdid, Morocco · Since 2009",
      "hero.estimate": "Estimate my feed needs",
      "hero.title": "Compound feed, tested batch by batch.",
      "hero.sub": "Feed for cattle, sheep and poultry, AKSAMIX™ minerals and cereals, available in bags or bulk from Bir Jdid.",
      "hero.ctaPrimary": "Request a quote",
      "hero.ctaSecondary": "View products",
      "hero.factSiteLabel": "Bir Jdid plant",
      "hero.factOnssaLabel": "ONSSA approval",
      "hero.factPortsLabel": "Port corridor",
      "hero.factPortsVal": "50 / 60 km",
      "hero.factHoursLabel": "Ex-works dispatch",
      "hero.factHoursVal": "08:00 to 17:00, 6 days",
      "hero.caption": "Alf Kessab Al Maghreb site in Bir Jdid: eight ventilated silos and compound mill operating since 2009.",
      "manifesto.eyebrow": "AKSAM Lab · Analytical Control",
      "manifesto.text": "Protein, moisture, fibre, energy: measured on every batch before bagging.",
      "manifesto.sub": "AKSAM Lab follows every batch, from port grain intake to the feed bunk, for farms, cooperatives and dealers.",
      "quality.caption": "AKSAM Lab: physico-chemical and near-infrared (NIR) testing on every batch.",
      "quality.p1Title": "Dual-port grain sourcing",
      "quality.p1Desc": "Positioned between Casablanca and Jorf Lasfar ports, the mill secures yellow corn, soybean meal, and barley in ventilated silos.",
      "quality.p2Title": "NIR testing and precision formulation",
      "quality.p2Desc": "Rapid checks for protein, moisture, fiber, and energy on incoming grains and finished compound feeds.",
      "quality.p3Title": "ONSSA traceability and Coface reliability",
      "quality.p3Desc": "Full batch tracking under sanitary approval and commercial reliability backed by the Coface Quality Label.",
      "lab.eyebrow": "Zootechnical Advisory",
      "lab.title": "On-farm technical advisory",
      "lab.cta": "Request an analysis",
      "lab.s1Title": "Near-infrared (NIR) spectroscopy",
      "lab.s1Desc": "Rapid protein, moisture, fiber, and energy verification on incoming grains and finished lots.",
      "lab.s2Title": "Forage and silage testing",
      "lab.s2Desc": "Evaluation of on-farm silage, hay, and local by-products to prevent ration imbalances.",
      "lab.s3Title": "Custom ration calibration",
      "lab.s3Desc": "Tailored BOVI, VLC GHANI, V+Intaj, and AKSAMIX™ programs calibrated to herd targets.",
      "lab.s4Title": "On-farm zootechnical visits",
      "lab.s4Desc": "Field visits to optimize daily weight gain, peak milk yield, and digestive safety.",
      "prog.eyebrow": "Stage Feeding Protocols",
      "prog.title": "Which feed, at which stage",
      "prog.tabBovi": "Beef V1 to V3",
      "prog.tabDairy": "Dairy cows",
      "prog.tabSheep": "Sheep and goats",
      "prog.note": "Indicative allowances to adjust against your base forage and fresh water. Full AKSAM Lab sheets are supplied on request.",
      "prog.cta": "Tailor with AKSAM Lab",
      "products.eyebrow": "Formulated Animal Nutrition",
      "products.title": "The BOVI, VLC GHANI, and AKSAMIX™ ranges",
      "products.lead": "Complete compound feeds in 50 kg sacks or bulk ex-works, 40 kg mineral supplements, and bulk grains.",
      "products.disclaimer": "* Nutritional ranges shown are indicative reference specs. Full AKSAM Lab analytical sheets are supplied on request.",
      "filter.all": "All lines",
      "filter.bovi": "Beef BOVI",
      "filter.dairy": "Dairy cows",
      "filter.sheep": "Sheep and goats",
      "filter.cmv": "AKSAMIX™ minerals",
      "filter.cereals": "Poultry and grains",
      "calc.eyebrow": "Ex-Works B2B Estimator",
      "calc.error": "Enter a whole number from 5 to 5,000.",
      "calc.title": "Estimate your tonnage ex-works Bir\u00A0Jdid",
      "calc.lead": "Size monthly or seasonal feed volume, then send the summary straight to the commercial desk.",
      "calc.step1": "Livestock type or buyer profile",
      "calc.spBovi": "Beef cattle fattening",
      "calc.spBoviSub": "BOVI, 6.5 kg/day",
      "calc.spDairy": "Dairy cows",
      "calc.spDairySub": "VLC GHANI, 7.5 kg/day",
      "calc.spSheep": "Sheep and Agneau Aïd",
      "calc.spSheepSub": "Sheep line, 1.1 kg/day",
      "calc.spReseller": "Distributor or dealer",
      "calc.spResellerSub": "50 kg sacks per week",
      "calc.step2": "Herd size (heads)",
      "calc.step2Reseller": "Weekly sacks volume",
      "calc.step3": "Supply horizon",
      "calc.d30": "30 days",
      "calc.d60": "60 days",
      "calc.d90": "90 days",
      "calc.d180": "180 days",
      "calc.outKicker": "Estimated volume ex-works",
      "calc.sacksLabel": "Equivalent in 50 kg sacks",
      "calc.dailyLabel": "Daily benchmark",
      "calc.disclaimer": "Indicative estimate. Ex-works pricing and freight are quoted by volume and destination.",
      "calc.applyCta": "Request a quote for this volume",
      "opti.eyebrow": "AKSAM Group · OPTI-BÉTAILS",
      "opti.title": "Purebred Danish Holstein dairy heifers",
      "opti.lead": "An AKSAM Group subsidiary, OPTI-BÉTAILS imports purebred pregnant Holstein heifers from Denmark with individual Pedigree certificates, backed by our VLC GHANI and V+Intaj dairy nutrition programs.",
      "opti.tag": "Denmark · Holstein · Pedigree",
      "opti.s1Label": "Origin & breed",
      "opti.s1Val": "Holstein · Denmark",
      "opti.s2Label": "Gestation stage",
      "opti.s2Val": "5 to 7 months",
      "opti.s3Label": "Genetic traceability",
      "opti.s3Val": "Individual Pedigree",
      "opti.s4Label": "First-lactation potential*",
      "opti.s4Val": "Up to 40 L / day",
      "opti.note": "* Achievable first-lactation milk yield with balanced nutrition (VLC GHANI / V+Intaj), good herd care, and suitable barn conditions.",
      "opti.cta": "Inquire on available heifers",
      "opti.dairyCta": "Explore VLC GHANI & V+Intaj",
      "plant.eyebrow": "Industrial Anchor & Trust",
      "plant.title": "Rooted between Casablanca and Jorf Lasfar",
      "plant.desc": "On RP 3475 in Laghdira, our ventilated silos, laboratory, and palletized bays support smooth dispatch six days a week.",
      "plant.f1Label": "Casablanca Port",
      "plant.f1Val": "50 km",
      "plant.f2Label": "Jorf Lasfar Port",
      "plant.f2Val": "60 km",
      "plant.c1Title": "Google client rating",
      "plant.c1Sub": "80% 4- and 5-star reviews praising feed consistency and reliable B2B delivery.",
      "plant.c2Title": "Quality and ONSSA approval",
      "plant.c2Sub": "Coface Quality Label recognition, sanitary approval ALP.53.25.17, and RTM TV feature.",
      "plant.c3Val": "Booth E23",
      "plant.c3Title": "Feed Pavilion, Meknes",
      "plant.c3Sub": "Regular exhibitor at SIAM (International Agricultural Show in Morocco) meeting farmers.",
      "network.title": "National dealers and on-farm AKSAM Lab visits",
      "network.sub": "Looking for an official dealer in Fes, Meknes, Taounate, Middle Atlas, Tadla, Souss, or Tinghir, a reseller account, or an on-farm visit?",
      "network.distBtn": "Become a distributor",
      "network.visitBtn": "Book AKSAM Lab visit",
      "faq.q1": "Where can I find an authorized AKSAM dealer (Fes, Meknes, Tadla…)?",
      "faq.a1": "Enter your city in the quote form: our commercial desk connects you with the nearest authorized depot or arranges direct pickup.",
      "faq.q2": "Are AKSAM feeds available under livestock subsidy programs?",
      "faq.a2": "ONICL and regional DPA allocations vary by campaign and province. Share your region and herd size for current availability.",
      "faq.q3": "Does AKSAM Lab provide on-farm technical advisory visits?",
      "faq.a3": "Yes. Our advisors visit cattle, dairy, and sheep farms to calibrate BOVI, VLC GHANI, V+Intaj, and AKSAMIX™ rations.",
      "gallery.eyebrow": "Mill, Lab & Field Presence",
      "gallery.title": "Our silos, laboratory, and SIAM Meknes",
      "gallery.lead": "Bir Jdid installations, AKSAMIX™ and VLC GHANI lines, quality testing, and field advisory teams.",
      "gfilter.all": "All photos",
      "gfilter.plant": "Plant and silos",
      "gfilter.siam": "SIAM Meknes",
      "gfilter.lab": "AKSAM Lab",
      "gfilter.farms": "Livestock farms",
      "export.eyebrow": "Institutional & Export Desk",
      "export.title": "Cooperatives and African export",
      "export.lead": "Responsive Atlantic port logistics for dairy cooperatives, institutional tenders, and West African importers.",
      "export.cta": "Contact export desk",
      "export.brochure": "Corporate PDF",
      "export.i1Title": "Casablanca and Jorf Lasfar corridor",
      "export.i1Desc": "20- and 40-foot container loading or palletized shipments serving West African and regional buyers.",
      "export.i2Title": "Flexible packaging and grain trading",
      "export.i2Desc": "Branded sacks, AKSAMIX™ mineral bags, jumbo big-bags, or bulk dispatch for compound feeds and cereals.",
      "export.i3Title": "Technical dossiers and supply contracts",
      "export.i3Desc": "Dedicated management desk for grain suppliers, cooperatives, and annual framework agreements.",
      "contact.eyebrow": "B2B Commercial Desk",
      "contact.waMessage": "Hello AKSAM, I would like to request a quote.",
      "contact.title": "Request your quote",
      "contact.lead": "Tell us what you need. Our team will reply by phone or WhatsApp.",
      "contact.plantLabel": "Industrial feed mill",
      "contact.plantVal": "Km 5.3 RP 3475, Laghdira, 24150 Bir Jdid, Morocco",
      "contact.hqLabel": "Head office and dispatch hours",
      "contact.hqValue": "Lissasfa, Casablanca, Monday to Saturday 08:00 to 17:00",
      "contact.hqSub": "Closed Sunday, direct truck loading on site",
      "contact.phoneLabel": "Direct lines and corporate registry",
      "contact.mapsBtn": "Google Maps",
      "contact.waBtn": "WhatsApp",
      "form.name": "Full name (required)",
      "form.errorPhone": "Enter a phone or WhatsApp number.",
      "form.errorName": "Enter your full name.",
      "form.reseller": "Reseller assortment",
      "form.company": "Farm, company, or cooperative",
      "form.phone": "Phone or WhatsApp (required)",
      "form.role": "Buyer profile",
      "form.role1": "Livestock farm / breeder",
      "form.role2": "Regional distributor / reseller",
      "form.role3": "Agricultural cooperative",
      "form.role4": "Export / international partner",
      "form.role5": "Raw material supplier",
      "form.role6": "Careers / application",
      "form.region": "Region or country",
      "form.product": "Product line",
      "form.tonnage": "Estimated volume (tons or sacks)",
      "form.message": "Details (delivery, pickup, technical datasheet…)",
      "form.note": "Submitting logs a tracking reference and prepares a WhatsApp summary.",
      "form.submit": "Send my quote request",
      "form.waFollowup": "Open on WhatsApp",
      "form.phName": "Youssef El Mansouri",
      "form.phCompany": "Doukkala Dairy Cooperative",
      "form.phPhone": "+212 6XX XX XX XX",
      "form.phRegion": "El Jadida, Settat, Tadla…",
      "form.phTonnage": "20 tons per month, sacks or bulk",
      "form.phMessage": "Share your feed needs, delivery schedule, or technical questions…",
      "form.prod1": "BOVI · Beef cattle",
      "form.prod2": "VLC GHANI & V+Intaj",
      "form.optiDetail": "OPTI-BÉTAILS (AKSAM Group): Danish Holstein pregnant heifers (5 to 7 months)",
      "form.choose": "Choose a product line",
      "form.prod9": "OPTI-BÉTAILS · Holstein",
      "form.prod3": "Agneau Aïd, ewes & goats",
      "form.prod4": "AKSAMIX™ & lick blocks",
      "form.prod5": "AKSAM Lab · Farm visit",
      "form.prod6": "Distributor application",
      "form.prod7": "Poultry, horses & grains",
      "form.prod8": "Export & key accounts",
      "sticky.text": "Ex-works pricing, sacks or bulk",
      "sticky.cta": "Get a quote",
      "footer.submark": "Alf Kessab Al Maghreb",
      "footer.about": "Since 2009, Alf Kessab Al Maghreb has formulated compound feeds and AKSAMIX™ mineral supplements from Bir Jdid.",
      "footer.signoff": "Alf Kessab Al Maghreb S.A.R.L., Laghdira, Bir Jdid.",
      "footer.navHead": "Navigation",
      "footer.brochure": "Corporate PDF",
      "footer.careers": "Careers",
      "footer.legalHead": "Locations and registry",
      "footer.addrPlant": "Km 5.3 RP 3475, Laghdira, Bir Jdid",
      "footer.addrHq": "Head office: Lissasfa, Casablanca",
      "footer.rights": "Your success, our objective.",
      "modal.quote": "Request a quote",
      "modal.print": "Print / PDF",
      "ui.skipLink": "Skip to content",
      "ui.next": "Next photo",
      "ui.prev": "Previous photo",
      "ui.close": "Close",
      "ui.faq": "Frequently asked questions",
      "ui.gallery": "Filter gallery",
      "ui.program": "Choose a livestock group",
      "ui.products": "Filter product lines",
      "ui.closeMenu": "Close menu",
      "ui.openMenu": "Open menu",
      "ui.languages": "Choose a language",
      "ui.navigation": "Main navigation",
      "ui.sheetBtn": "Datasheet",
      "ui.quoteBtn": "Request a quote",
      "ui.sacks": "sacks",
      "ui.heads": "heads",
      "ui.sacksPerWeek": "sacks/wk",
      "ui.tonUnit": "t",
      "ui.dailyUnit": "kg / day",
      "ui.daysUnit": "days",
      "ui.prefillPrefix": "Ex-works pricing / product information request for: ",
      "ui.recPrefix": "Recommended line: ",
      "ui.formErrInfo": "Notice",
      "ui.formSuccessTitle": "Inquiry recorded",
      "ui.formSuccessText": "Your quote request has been logged. Open the pre-filled summary on WhatsApp below if you wish.",
      "ui.formErrServer": "The request did not go through. Call our commercial line directly at +212 661 96 60 72.",
      "ui.formErrRate": "Too many requests in a short time. Wait a minute or call +212 661 96 60 72.",
      "ui.formErrCaptcha": "The anti-spam check did not complete. Reload the page, or call +212 661 96 60 72.",
    },
  };

  // ------------------------------------------------------------------------
  // 2. Product Catalog Data (Featuring Authentic AKSAM Product Lines)
  // ------------------------------------------------------------------------
  const SPOTLIGHTS = {
    all: {
      img: "/images/bovi-cattle.webp",
      fr: {
        tag: "Ruminants et compléments minéraux",
        title: "Performance d’engraissement, lait et compléments AKSAMIX™",
        desc: "Nos formules BOVI, VLC GHANI, V+Intaj, Agneau Aïd et les minéraux AKSAMIX™ accompagnent les éleveurs et dépôts sur tout le Royaume.",
        chips: ["Sacs et vrac", "Minéraux AKSAMIX™", "Contrôle NIR"],
      },
      ar: {
        tag: "المجترات والمكملات المعدنية",
        title: "التركيبة الكاملة للتسمين، الحليب ومكملات AKSAMIX™",
        desc: "تواكب أعلاف BOVI، VLC GHANI، V+Intaj، خروف العيد ومكملات AKSAMIX™ الفيتامينية الكساب والموزع المغربي بأداء مستقر.",
        chips: ["أكياس وسائب", "مكملات AKSAMIX™", "مراقبة NIR"],
      },
      en: {
        tag: "Ruminants and mineral supplements",
        title: "Complete nutrition across beef, dairy, sheep, and AKSAMIX™",
        desc: "Our flagship BOVI, VLC GHANI, V+Intaj, Agneau Aïd compound feeds and AKSAMIX™ mineral supplements serve farms and cooperatives nationwide.",
        chips: ["Sacks and bulk", "AKSAMIX™ minerals", "NIR lab tested"],
      },
    },
    bovi: {
      img: "/images/bovi-cattle.webp",
      fr: {
        tag: "Gamme BOVI, engraissement bovin",
        title: "Croissance rapide et rendement carcasse régulier",
        desc: "Formulée pour les veaux et taurillons d’engraissement : énergie assimilable, sécurité ruminale et finition homogène.",
        chips: ["BOVI Démarrage", "BOVI Finition", "AKSAMIX™ Bovins"],
      },
      ar: {
        tag: "تشكيلة BOVI لتسمين العجول",
        title: "نمو سريع ومردودية عالية في اللحم",
        desc: "مصممة خصيصاً لعجول التسمين: طاقة عالية سهلة الهضم، توازن بروتيني آمن للكرش وتسمين متجانس.",
        chips: ["BOVI بداية", "BOVI إنهاء", "AKSAMIX™ تسمين"],
      },
      en: {
        tag: "BOVI line, beef cattle fattening",
        title: "Rapid weight gain and uniform carcass yield",
        desc: "Engineered for fattening calves and young bulls with high-energy grain density, rumen buffering, and consistent finishing.",
        chips: ["BOVI Starter", "BOVI Finisher", "AKSAMIX™ Beef"],
      },
    },
    dairy: {
      img: "/images/dairy-farm.webp",
      fr: {
        tag: "VLC GHANI et V+Intaj, vaches laitières",
        title: "Rendement laitier soutenu, « \u2067خدم وأنت مرتاح\u2069 »",
        desc: "Nos formules VLC GHANI et V+Intaj soutiennent le pic de lactation, les taux protéiques et la régularité quotidienne de l’élevage.",
        chips: ["VLC GHANI", "V+Intaj", "AKSAMIX™ Lait", "Blocs à lécher"],
      },
      ar: {
        tag: "VLC GHANI وV+Intaj للأبقار الحلوب",
        title: "إدرار حليب مستدام، خدم وأنت مرتاح",
        desc: "تركيباتنا المتميزة VLC GHANI وV+Intaj للأبقار الحلوب تعزز ذروة الإنتاج، جودة الحليب وخصوبة القطيع.",
        chips: ["VLC GHANI", "V+Intaj", "AKSAMIX™ حلوب"],
      },
      en: {
        tag: "VLC GHANI and V+Intaj, dairy cows",
        title: "Sustained milk yield and herd consistency",
        desc: "Our flagship VLC GHANI and V+Intaj dairy formulas support peak lactation, milk solids, and herd fertility.",
        chips: ["VLC GHANI", "V+Intaj", "AKSAMIX™ Dairy"],
      },
    },
    sheep: {
      img: "/images/gallery-siam-vlc.webp",
      fr: {
        tag: "Ovins et caprins, Agneau Aïd et M1 à M3",
        title: "Engraissement maîtrisé, brebis et caprins",
        desc: "Nos références Agneau Aïd, M1 à M3, Brebis et Chèvre allient appétence élevée, sécurité urinaire et qualité suivie en laboratoire.",
        chips: ["Agneau Aïd", "Formules M1 à M3", "Brebis et chèvre"],
      },
      ar: {
        tag: "الأغنام والماعز، خروف العيد وM1 إلى M3",
        title: "تسمين آمن وجودة مميزة للأغنام والماعز",
        desc: "تشكيلتنا الكاملة خروف العيد وتركيبات M1 إلى M3 والنعاج والماعز تجمع بين الاستساغة العالية والتوازن المعدني.",
        chips: ["خروف العيد", "تركيبات M1 إلى M3", "النعاج والماعز"],
      },
      en: {
        tag: "Sheep and goats, Agneau Aïd and M1 to M3",
        title: "Safe lamb finishing, ewe lactation, and goat rations",
        desc: "Our Agneau Aïd, M1 to M3, ewe, and goat formulas combine high palatability, urinary mineral safety, and lab-verified consistency.",
        chips: ["Agneau Aïd", "Formulas M1 to M3", "Ewes and goats"],
      },
    },
    cmv: {
      img: "/images/gallery-siam-lab.webp",
      fr: {
        tag: "AKSAMIX™, compléments minéraux vitaminés",
        title: "Quatre formules CMV ciblées pour sécuriser vos rations",
        desc: "Développée avec AKSAM Lab, la gamme AKSAMIX™ se décline en quatre spécialités par couleur : bovins, laitières, ovins et spécialités.",
        chips: ["Bovins engraissement", "Vaches laitières", "Ovins", "Spécialités"],
      },
      ar: {
        tag: "AKSAMIX™، مكملات معدنية وفيتامينية",
        title: "أربع تركيبات متخصصة لرفع مردودية العليقة",
        desc: "تشكيلة AKSAMIX™ المطورة بمختبر AKSAM Lab تغطي عجول التسمين، الأبقار الحلوب، الأغنام والتخصصات المتعددة.",
        chips: ["عجول التسمين", "الأبقار الحلوب", "الأغنام", "تخصصات"],
      },
      en: {
        tag: "AKSAMIX™, vitamin and mineral supplements",
        title: "Four targeted CMV formulas engineered with AKSAM Lab",
        desc: "Color-coded mineral and vitamin premixes tailored for beef fattening, dairy cows, sheep, and multi-species specialties.",
        chips: ["Beef fattening", "Dairy cows", "Sheep", "Specialties"],
      },
    },
    cereals: {
      img: "/images/hero-plant.webp",
      fr: {
        tag: "Volailles, équins et négoce céréales",
        title: "Aliments avicoles, équins et négoce gros en céréales",
        desc: "Approvisionnement direct depuis nos silos de Bir Jdid en maïs jaune, orge fourragère, tourteau de soja, légumineuses et formules volailles.",
        chips: ["Vrac et big-bag", "Silos Bir Jdid", "Livraison nationale"],
      },
      ar: {
        tag: "الدواجن، الخيول وتجارة الحبوب",
        title: "أعلاف الدواجن والخيول وتموين الحبوب بالجملة",
        desc: "تزويد مباشر من صوامع بئر جديد بالذرة الصفراء، الشعير العلفي، كسب الصوجا والقطاني بالإضافة لأعلاف الدواجن والخيول.",
        chips: ["سائب وBig-Bag", "صوامع بئر جديد", "توزيع وطني"],
      },
      en: {
        tag: "Poultry, equine, and grain trading",
        title: "Poultry, equine feeds, and wholesale bulk cereals",
        desc: "Direct ex-silo supply from Bir Jdid covering yellow corn, feed barley, soybean meal, pulses, and poultry or equine rations.",
        chips: ["Bulk and big-bag", "Bir Jdid silos", "Nationwide supply"],
      },
    },
  };

  const PRODUCTS = [
    {
      id: "bovi-start",
      cat: "bovi",
      code: "BOVI V1",
      badgeStyle: "product-code--brown",
      pack: { fr: "Sacs 50 kg, vrac", ar: "أكياس 50 كلغ، سائب", en: "50 kg sacks, bulk" },
      name: { fr: "BOVI Démarrage & Croissance (V1)", ar: "BOVI بداية ونمو العجول (V1)", en: "BOVI Starter & Grower (V1)" },
      target: {
        fr: "Veaux d’engraissement en post-sevrage et démarrage intensif (120 à 300 kg).",
        ar: "عجول التسمين بعد الفطام ومرحلة البداية والنمو السريع (120 إلى 300 كلغ).",
        en: "Post-weaning calves and early intensive fattening stage (120 to 300 kg).",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: { fr: "16 à 17 %", ar: "16 إلى 17 %", en: "16 to 17%" },
      m2Label: { fr: "Présentation", ar: "الشكل", en: "Form" },
      m2Val: { fr: "Granulé 4 mm", ar: "حبيبات 4 ملم", en: "4 mm Pellet" },
      specs: {
        fr: [
          ["Filière cible", "Veaux d’engraissement : Démarrage & Croissance"],
          ["Agrément sanitaire", "ONSSA n° ALP.53.25.17 (Bir Jdid)"],
          ["Protéines brutes (indicatif)", "16 % à 17 %"],
          ["Complémentation", "Vitamines A, D3, E + oligo-éléments + tampons ruminaux"],
          ["Conditionnement", "Sacs 50 kg AKSAM ou vrac camion"],
        ],
        ar: [
          ["الفئة المستهدفة", "عجول التسمين : مرحلة البداية والنمو"],
          ["الاعتماد الصحي", "ONSSA رقم ALP.53.25.17 (بئر جديد)"],
          ["البروتين الخام (استرشادي)", "16% إلى 17%"],
          ["المكملات", "فيتامينات A, D3, E ومعادن ومنظمات الكرش"],
          ["التعبئة", "أكياس 50 كلغ AKSAM أو سائب بالشاحنة"],
        ],
        en: [
          ["Target segment", "Fattening calves : Starter & Grower phase"],
          ["Sanitary approval", "ONSSA ALP.53.25.17 (Bir Jdid)"],
          ["Crude protein (indicative)", "16% to 17%"],
          ["Supplementation", "Vitamins A, D3, E + trace minerals + rumen buffers"],
          ["Packaging", "50 kg AKSAM sacks or bulk truckload"],
        ],
      },
      advice: {
        fr: "Distribuer progressivement avec un fourrage fibreux propre (paille ou foin) et de l’eau fraîche à volonté. Fiche analytique AKSAM Lab disponible sur demande.",
        ar: "يُقدَّم تدريجياً مع علف خشن نظيف وماء نقي بشكل دائم. البطاقة التحليلية لمختبر AKSAM Lab متوفرة عند الطلب.",
        en: "Introduce gradually alongside clean fibrous forage and constant fresh water. Full AKSAM Lab analytical sheet available on request.",
      },
      selectVal: "Gamme BOVI (V1 / V3) : Bovins Engraissement",
    },
    {
      id: "bovi-finish",
      cat: "bovi",
      code: "BOVI V3",
      badgeStyle: "product-code--brown",
      pack: { fr: "Sacs 50 kg, vrac", ar: "أكياس 50 كلغ، سائب", en: "50 kg sacks, bulk" },
      name: { fr: "BOVI Finition Haute Énergie (V3)", ar: "BOVI إنهاء التسمين الممتاز (V3)", en: "BOVI High-Energy Finisher (V3)" },
      target: {
        fr: "Taurillons et bovins en finition pour un GMQ élevé et un rendement carcasse supérieur.",
        ar: "العجول في مرحلة إنهاء التسمين لرفع الوزن اليومي ومردودية اللحم.",
        en: "Young bulls in finishing stage targeting rapid daily gain and carcass yield.",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: { fr: "13,5 à 15 %", ar: "13.5 إلى 15 %", en: "13.5 to 15%" },
      m2Label: { fr: "Objectif", ar: "الهدف", en: "Focus" },
      m2Val: { fr: "GMQ & Rendement", ar: "الوزن والمردودية", en: "ADG & Carcass" },
      specs: {
        fr: [
          ["Filière cible", "Bovins à l’engraissement : Finition (>300 kg)"],
          ["Agrément sanitaire", "ONSSA n° ALP.53.25.17"],
          ["Protéines brutes (indicatif)", "13,5 % à 15 %"],
          ["Sécurité digestive", "Tampons ruminaux anti-acidose intégrés"],
          ["Conditionnement", "Sacs 50 kg AKSAM ou vrac départ Bir Jdid"],
        ],
        ar: [
          ["الفئة المستهدفة", "عجول التسمين : مرحلة الإنهاء (+300 كلغ)"],
          ["الاعتماد الصحي", "ONSSA رقم ALP.53.25.17"],
          ["البروتين الخام (استرشادي)", "13.5% إلى 15%"],
          ["السلامة الهضمية", "مضادات الحموضة لتأمين صحة الكرش"],
          ["التعبئة", "أكياس 50 كلغ أو سائب انطلاقاً من بئر جديد"],
        ],
        en: [
          ["Target segment", "Beef cattle : Finishing stage (>300 kg)"],
          ["Sanitary approval", "ONSSA ALP.53.25.17"],
          ["Crude protein (indicative)", "13.5% to 15%"],
          ["Digestive safety", "Integrated rumen buffering agents"],
          ["Packaging", "50 kg sacks or bulk ex-works Bir Jdid"],
        ],
      },
      advice: {
        fr: "Ration recommandée de 5 à 8 kg/jour selon le poids vif et le fourrage de base. Compatible avec le complément minéral AKSAMIX™ Bovins.",
        ar: "الحصة التقديرية بين 5 و8 كلغ يومياً حسب الوزن الحي والأعلاف الخشنة. متكامل مع مكمل AKSAMIX™ لعجول التسمين.",
        en: "Typical intake of 5 to 8 kg/day depending on live weight and forage base. Pairs seamlessly with AKSAMIX™ Beef CMV.",
      },
      selectVal: "Gamme BOVI (V1 / V3) : Bovins Engraissement",
    },
    {
      id: "dairy-vlc",
      cat: "dairy",
      code: "VLC GHANI",
      badgeStyle: "product-code--forest",
      pack: { fr: "Sacs 50 kg, vrac", ar: "أكياس 50 كلغ، سائب", en: "50 kg sacks, bulk" },
      name: { fr: "VLC GHANI : La Formule Complète", ar: "VLC GHANI : التركيبة الكاملة", en: "VLC GHANI : Complete Dairy" },
      target: {
        fr: "Vaches laitières en lactation : équilibre énergie-protéines pour un rendement régulier.",
        ar: "الأبقار الحلوب في فترة الإدرار: توازن طاقي وبروتيني لإنتاج حليب مستقر.",
        en: "Lactating dairy cows requiring balanced energy and protein for steady milk production.",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: { fr: "17 à 18 %", ar: "17 إلى 18 %", en: "17 to 18%" },
      m2Label: { fr: "Gamme", ar: "التشكيلة", en: "Line" },
      m2Val: { fr: "Formule Complète", ar: "التركيبة الكاملة", en: "Complete Formula" },
      specs: {
        fr: [
          ["Produit officiel", "AKSAM VLC GHANI : Vaches Laitières"],
          ["Agrément sanitaire", "ONSSA n° ALP.53.25.17"],
          ["Protéines brutes (indicatif)", "17 % à 18 %"],
          ["Équilibre Ca / P", "Calibré pour la persistance laitière et la reproduction"],
          ["Conditionnement", "Sacs 50 kg ou vrac coopératives"],
        ],
        ar: [
          ["المنتج الرسمي", "AKSAM VLC GHANI : الأبقار الحلوب"],
          ["الاعتماد الصحي", "ONSSA رقم ALP.53.25.17"],
          ["البروتين الخام (استرشادي)", "17% إلى 18%"],
          ["التوازن المعدني", "مضبوط لاستمرارية إدرار الحليب والخصوبة"],
          ["التعبئة", "أكياس 50 كلغ أو سائب للتعاونيات"],
        ],
        en: [
          ["Official line", "AKSAM VLC GHANI : Dairy Cows"],
          ["Sanitary approval", "ONSSA ALP.53.25.17"],
          ["Crude protein (indicative)", "17% to 18%"],
          ["Ca / P balance", "Calibrated for lactation persistence & fertility"],
          ["Packaging", "50 kg sacks or bulk cooperative supply"],
        ],
      },
      advice: {
        fr: "Complète idéalement les rations d’ensilage de maïs, luzerne ou foin. Ajuster le dosage selon le niveau de production (litres/jour).",
        ar: "يكمّل بشكل مثالي عليقة سيلاج الذرة أو الفصة. يُعدّل حسب كمية إنتاج الحليب اليومية.",
        en: "Pairs cleanly with corn silage, alfalfa, or hay rations. Scale daily allowance to milk yield.",
      },
      selectVal: "Gamme VLC GHANI & V+Intaj : Vaches Laitières",
    },
    {
      id: "dairy-vintaj",
      cat: "dairy",
      code: "V+INTAJ",
      badgeStyle: "product-code--forest",
      pack: { fr: "Sacs 50 kg, vrac", ar: "أكياس 50 كلغ، سائب", en: "50 kg sacks, bulk" },
      name: { fr: "V+Intaj (V Plus Intaj)", ar: "V+Intaj للأبقار عالية الإنتاج", en: "V+Intaj (V Plus Intaj)" },
      target: {
        fr: "Vaches laitières haute production en début et pic de lactation (>25 L/jour).",
        ar: "الأبقار الحلوب عالية الإدرار في بداية وذروة موسم الحلب (+25 لتر/يوم).",
        en: "High-producing dairy herds in early and peak lactation (>25 L/day).",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: { fr: "19 à 20 %", ar: "19 إلى 20 %", en: "19 to 20%" },
      m2Label: { fr: "Focus", ar: "التركيز", en: "Focus" },
      m2Val: { fr: "Pic & Taux Lait", ar: "الذروة وجودة الحليب", en: "Peak & Solids" },
      specs: {
        fr: [
          ["Produit officiel", "AKSAM V Plus Intaj : Haute Production Laitière"],
          ["Agrément sanitaire", "ONSSA n° ALP.53.25.17"],
          ["Protéines brutes (indicatif)", "19 % à 20 % (protéines protégées)"],
          ["Soutien ruminal", "Levures, tampons & oligo-éléments hautement assimilables"],
          ["Conditionnement", "Sacs 50 kg ou vrac départ Bir Jdid"],
        ],
        ar: [
          ["المنتج الرسمي", "AKSAM V Plus Intaj : إنتاج حليب عالٍ"],
          ["الاعتماد الصحي", "ONSSA رقم ALP.53.25.17"],
          ["البروتين الخام (استرشادي)", "19% إلى 20%"],
          ["دعم الهضم", "خمائر ومنظمات الكرش ومعادن عالية الامتصاص"],
          ["التعبئة", "أكياس 50 كلغ أو سائب من بئر جديد"],
        ],
        en: [
          ["Official line", "AKSAM V Plus Intaj : High-Yield Dairy"],
          ["Sanitary approval", "ONSSA ALP.53.25.17"],
          ["Crude protein (indicative)", "19% to 20% with protected fraction"],
          ["Rumen support", "Yeast, buffers & high-bioavailability trace minerals"],
          ["Packaging", "50 kg sacks or bulk ex-works Bir Jdid"],
        ],
      },
      advice: {
        fr: "Conçu pour les étables modernes et coopératives recherchant un rendement élevé sans acidose subclinique.",
        ar: "مصمم للضيعات العصرية والتعاونيات الباحثة عن أعلى إنتاجية مع الحفاظ على سلامة القطيع.",
        en: "Engineered for modern dairy barns and cooperatives targeting peak output without subclinical acidosis.",
      },
      selectVal: "Gamme VLC GHANI & V+Intaj : Vaches Laitières",
    },
    {
      id: "ovin-aid",
      cat: "sheep",
      code: { fr: "Agneau Aïd M1 à M3", ar: "خروف العيد M1–M3", en: "Agneau Aïd M1–M3" },
      badgeStyle: "product-code--sage",
      pack: { fr: "Sacs 50 kg", ar: "أكياس 50 كلغ", en: "50 kg Sacks" },
      name: { fr: "Agneau Aïd & Engraissement (M1 à M3)", ar: "خروف العيد وتسمين الأغنام (M1 إلى M3)", en: "Agneau Aïd & Lamb Finisher (M1 to M3)" },
      target: {
        fr: "Agneaux d’engraissement et préparation saisonnière pour une conformation remarquable.",
        ar: "تسمين الخرفان والتحضير للمواسم بجودة مميزة واستساغة عالية.",
        en: "Feedlot lambs and seasonal sheep preparation for prime conformation.",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: { fr: "15 à 16 %", ar: "15 إلى 16 %", en: "15 to 16%" },
      m2Label: { fr: "Agrément", ar: "الاعتماد", en: "Approval" },
      m2Val: "ALP.53.25.17",
      specs: {
        fr: [
          ["Produit officiel", "AKSAM Agneau Aïd (خروف العيد) : Sac 50 kg"],
          ["Agrément sanitaire", "ONSSA n° ALP.53.25.17 (Cercle Bir Jdid, El Jadida)"],
          ["Protéines brutes (indicatif)", "15 % à 16 %"],
          ["Sécurité urinaire", "Équilibre minéral calibré anti-calculs urinaires"],
          ["Conditionnement", "Sacs 50 kg AKSAM"],
        ],
        ar: [
          ["المنتج الرسمي", "أكسام خروف العيد : كيس 50 كلغ"],
          ["الاعتماد الصحي", "ONSSA رقم ALP.53.25.17 (دائرة بئر جديد, الجديدة)"],
          ["البروتين الخام (استرشادي)", "15% إلى 16%"],
          ["السلامة المعدنية", "توازن مضبوط للوقاية من الحصى البولية"],
          ["التعبئة", "أكياس 50 كلغ أكسام"],
        ],
        en: [
          ["Official line", "AKSAM Agneau Aïd : 50 kg Sack"],
          ["Sanitary approval", "ONSSA ALP.53.25.17 (Bir Jdid, El Jadida)"],
          ["Crude protein (indicative)", "15% to 16%"],
          ["Urinary safety", "Balanced mineral profile against urinary calculi"],
          ["Packaging", "50 kg AKSAM sacks"],
        ],
      },
      advice: {
        fr: "Assurer une transition alimentaire progressive sur 10 jours lors de la mise en lot, avec paille propre et eau fraîche en permanence.",
        ar: "يُراعى التدرج الغذائي لمدة 10 أيام عند بداية التسمين مع توفير التبن النظيف والماء بشكل مستمر.",
        en: "Apply a 10-day ration transition on feedlot entry alongside clean straw and constant fresh water.",
      },
      selectVal: "Gamme Agneau Aïd, Brebis & Chèvre (M1 à M3)",
    },
    {
      id: "brebis-chevre",
      cat: "sheep",
      code: "BREBIS & CHÈVRE",
      badgeStyle: "product-code--sage",
      pack: { fr: "Sacs 50 kg", ar: "أكياس 50 كلغ", en: "50 kg Sacks" },
      name: { fr: "Gamme Brebis & Chèvre", ar: "أعلاف النعاج والماعز", en: "Ewe & Goat Nutrition Line" },
      target: {
        fr: "Formules équilibrées pour brebis gestantes/allaitantes et élevages caprins laitiers ou viande.",
        ar: "تركيبات متوازنة للنعاج الحوامل والمرضعات وتربية الماعز الحلوبي واللحم.",
        en: "Balanced compound feeds for gestating/lactating ewes and dairy or meat goat herds.",
      },
      m1Label: { fr: "Filières", ar: "القطيع", en: "Species" },
      m1Val: { fr: "Ovins & Caprins", ar: "نعاج وماعز", en: "Ewes & Goats" },
      m2Label: { fr: "Agrément", ar: "الاعتماد", en: "Approval" },
      m2Val: "ALP.53.25.17",
      specs: {
        fr: [
          ["Filières cibles", "Brebis (gestation & lactation) et Chèvres"],
          ["Agrément sanitaire", "ONSSA n° ALP.53.25.17"],
          ["Apports clés", "Énergie digestible, protéines équilibrées, calcium & vitamines"],
          ["Conditionnement", "Sacs 50 kg AKSAM"],
        ],
        ar: [
          ["الفئة المستهدفة", "النعاج (الحمل والإرضاع) والماعز"],
          ["الاعتماد الصحي", "ONSSA رقم ALP.53.25.17"],
          ["المكونات", "طاقة مهضومة، بروتين متوازن، كالسيوم وفيتامينات"],
          ["التعبئة", "أكياس 50 كلغ أكسام"],
        ],
        en: [
          ["Target segment", "Gestating/lactating ewes & dairy/meat goats"],
          ["Sanitary approval", "ONSSA ALP.53.25.17"],
          ["Key balance", "Digestible energy, balanced protein, calcium & vitamins"],
          ["Packaging", "50 kg AKSAM sacks"],
        ],
      },
      advice: {
        fr: "Soutient la vitalité des agneaux et chevreaux dès la mise bas ainsi que la production laitière des mères.",
        ar: "يدعم حيوية الخرفان والجديان عند الولادة ويعزز إدرار الحليب لدى الأمهات.",
        en: "Supports lamb and kid vitality at birth while sustaining maternal milk yield.",
      },
      selectVal: "Gamme Agneau Aïd, Brebis & Chèvre (M1 à M3)",
    },
    {
      id: "aksamix-cmv",
      cat: "cmv",
      code: "AKSAMIX™ CMV",
      badgeStyle: "product-code--forest",
      pack: { fr: "Sacs 40 kg, 4 formules", ar: "أكياس 40 كلغ، 4 تركيبات", en: "40 kg bags, 4 formulas" },
      name: { fr: "AKSAMIX™ Compléments Minéraux (40 kg)", ar: "مكملات AKSAMIX™ المعدنية (40 كلغ)", en: "AKSAMIX™ Mineral-Vitamin CMV (40 kg)" },
      target: {
        fr: "Gamme complète de CMV pour Bovins Engraissement, Vaches Laitières, Ovins et Spécialités.",
        ar: "تشكيلة متكاملة من المكملات المعدنية والفيتامينات لعجول التسمين، الأبقار الحلوب، الأغنام والتخصصات.",
        en: "Complete range of CMV supplements for Beef Fattening, Dairy Cows, Sheep, and Specialties.",
      },
      m1Label: { fr: "Déclinaisons", ar: "الأصناف", en: "Variants" },
      m1Val: { fr: "4 Codes Couleur", ar: "4 أصناف متخصصة", en: "4 Species Lines" },
      m2Label: { fr: "Contrôle", ar: "المراقبة", en: "QC" },
      m2Val: "AKSAM Lab",
      specs: {
        fr: [
          ["AKSAMIX™ Bovins Engraissement", "Sac rouge : Croissance osseuse, immunité & GMQ"],
          ["AKSAMIX™ Vaches Laitières", "Sac bleu : Fertilité, mamelle & pic de lactation"],
          ["AKSAMIX™ Ovins", "Sac ambre : Vitalité agneaux & sécurité métabolique"],
          ["AKSAMIX™ Spécialités", "Sac vert : Enrichi en vitamines & oligo-éléments multi-espèces"],
          ["Contrôle qualité", "Analysé et formulé par AKSAM Lab"],
        ],
        ar: [
          ["AKSAMIX™ عجول التسمين", "كيس أحمر : دعم النمو الهيكلي، المناعة وزيادة الوزن"],
          ["AKSAMIX™ الأبقار الحلوب", "كيس أزرق : الخصوبة، صحة الضرع وذروة الحليب"],
          ["AKSAMIX™ الأغنام", "كيس برتقالي : حيوية الخرفان والتوازن المعدني"],
          ["AKSAMIX™ التخصصات", "كيس أخضر : غني بالفيتامينات والمعادن لمختلف المواشي"],
          ["مراقبة الجودة", "تحليل وتطوير مختبر AKSAM Lab"],
        ],
        en: [
          ["AKSAMIX™ Beef Fattening", "Red bag : Skeletal growth, immunity & daily gain"],
          ["AKSAMIX™ Dairy Cows", "Blue bag : Fertility, udder health & peak lactation"],
          ["AKSAMIX™ Sheep", "Amber bag : Lamb vitality & metabolic balance"],
          ["AKSAMIX™ Specialties", "Green bag : Vitamin-rich multi-species mineral premix"],
          ["Quality control", "Tested and formulated by AKSAM Lab"],
        ],
      },
      advice: {
        fr: "Idéal pour les exploitations fabriquant leurs rations sur ferme ou souhaitant renforcer l’apport vitaminique et minéral du troupeau.",
        ar: "مثالي للضيعات التي تحضّر عليقتها محلياً أو ترغب في تعزيز الفيتامينات والأملاح المعدنية للقطيع.",
        en: "Ideal for farms mixing on-site rations or boosting vitamin and mineral density across herds.",
      },
      selectVal: "Gamme AKSAMIX™ CMV (40 kg) & Blocs à Lécher",
    },
    {
      id: "blocs-lecher",
      cat: "cmv",
      code: "BLOC MINÉRAL",
      badgeStyle: "product-code--forest",
      pack: { fr: "Blocs à lécher", ar: "أحجار اللحس", en: "Mineral lick blocks" },
      name: { fr: "Blocs à Lécher Minéraux & Vitaminés", ar: "أحجار اللحس المعدنية والفيتامينية", en: "Mineral & Vitamin Lick Blocks" },
      target: {
        fr: "Complémentation en libre-service pour vaches laitières, bovins, ovins et caprins.",
        ar: "مكملات معدنية بالخدمة الذاتية للأبقار الحلوب، عجول التسمين، الأغنام والماعز.",
        en: "Free-choice mineral and trace-element supplementation for dairy cows, beef cattle, sheep, and goats.",
      },
      m1Label: { fr: "Usage", ar: "الاستعمال", en: "Usage" },
      m1Val: { fr: "Libre-service étable", ar: "خدمة ذاتية بالإسطبل", en: "Free-choice Barn" },
      m2Label: { fr: "Bénéfice", ar: "الفائدة", en: "Benefit" },
      m2Val: { fr: "Appétit & Immunité", ar: "الشهية والمناعة", en: "Intake & Immunity" },
      specs: {
        fr: [
          ["Filières cibles", "Vaches laitières, bovins à l’engraissement, ovins & caprins"],
          ["Apports clés", "Sel purifié, macro-éléments, oligo-éléments & vitamines"],
          ["Mode d’emploi", "Mettre à disposition en permanence près des abreuvoirs"],
        ],
        ar: [
          ["الفئة المستهدفة", "الأبقار الحلوب، عجول التسمين، الأغنام والماعز"],
          ["المكونات", "ملح نقي، معادن كبرى، عناصر دقيقة وفيتامينات"],
          ["طريقة الاستعمال", "يوضع رهن إشارة المواشي بشكل دائم قرب أحواض الشرب"],
        ],
        en: [
          ["Target species", "Dairy cows, beef cattle, sheep & goats"],
          ["Key elements", "Purified salt, macro-minerals, trace elements & vitamins"],
          ["Usage", "Place continuously accessible near clean drinking troughs"],
        ],
      },
      advice: {
        fr: "Complète idéalement les rations d’aliments composés AKSAM et stimule l’abreuvement et l’appétit du troupeau.",
        ar: "يكمّل بشكل مثالي الأعلاف المركبة لأكسام ويحفز شهية القطيع وشرب الماء.",
        en: "Pairs with AKSAM compound feeds to stimulate water intake, digestion, and herd resilience.",
      },
      selectVal: "Gamme AKSAMIX™ CMV (40 kg) & Blocs à Lécher",
    },
    {
      id: "cereals-poultry",
      cat: "cereals",
      code: "NÉGOCE & PRO",
      badgeStyle: "product-code--brown",
      pack: { fr: "Vrac, big-bag, sacs", ar: "سائب، Big-Bag، أكياس", en: "Bulk, big-bag, sacks" },
      name: { fr: "Négoce Céréales, Volailles & Équins", ar: "تجارة الحبوب، الدواجن والخيول", en: "Grain Trading, Poultry & Equine" },
      target: {
        fr: "Maïs jaune, orge fourragère, tourteau de soja, légumineuses et formules volailles/équins.",
        ar: "الذرة الصفراء، الشعير العلفي، كسب الصوجا، القطاني وأعلاف الدواجن والخيول.",
        en: "Yellow corn, feed barley, soybean meal, pulses, plus dedicated poultry and equine rations.",
      },
      m1Label: { fr: "Stockage", ar: "التخزين", en: "Storage" },
      m1Val: { fr: "Silos Bir Jdid", ar: "صوامع بئر جديد", en: "Bir Jdid Silos" },
      m2Label: { fr: "Clients", ar: "الزبناء", en: "Buyers" },
      m2Val: { fr: "Gros & Export", ar: "الجملة والتصدير", en: "Wholesale / Export" },
      specs: {
        fr: [
          ["Céréales & matières premières", "Maïs jaune importé, orge, tourteau de soja, légumineuses"],
          ["Gammes complémentaires", "Aliments volailles & nutrition équine sur programme"],
          ["Accès portuaire", "Proximité directe Ports Casablanca & Jorf Lasfar"],
          ["Livraison", "Enlèvement camions bennes/plateaux ou livraison organisée"],
        ],
        ar: [
          ["الحبوب والمواد الأولية", "الذرة الصفراء المستوردة، الشعير، كسب الصوجا والقطاني"],
          ["تشكيلات إضافية", "أعلاف الدواجن وتغذية الخيول حسب البرنامج"],
          ["الربط المينائي", "قرب مباشر من مينائي الدار البيضاء والجرف الأصفر"],
          ["التسليم", "شحن مباشر للشاحنات من المصنع أو توصيل منظم"],
        ],
        en: [
          ["Traded commodities", "Imported yellow corn, feed barley, soybean meal, pulses"],
          ["Additional feeds", "Scheduled poultry rations & balanced equine feeds"],
          ["Port access", "Direct proximity to Casablanca & Jorf Lasfar ports"],
          ["Dispatch", "Ex-works bulk truck loading or arranged freight"],
        ],
      },
      advice: {
        fr: "Tarification actualisée selon les cours portuaires et volumes commandés. Contactez-nous pour les disponibilités immédiates en silo.",
        ar: "تُحدَّث الأثمان حسب أسعار السوق والكميات المطلوبة. اتصل بنا للاطلاع على المخزون المتوفر في الصوامع.",
        en: "Pricing reflects live port markets and volume tiers. Contact our trading desk for current silo availability.",
      },
      selectVal: "Volailles, Équins & Négoce Céréales",
    },
  ];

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

  const calcState = {
    species: "bovi",
    count: 80,
    days: 30,
  };

  const CALC_SPECIES = {
    bovi: {
      kgPerDay: 6.5,
      rec: { fr: "BOVI Croissance & Finition + AKSAMIX™", ar: "BOVI للتسمين + مكمل AKSAMIX™", en: "BOVI Grower & Finisher + AKSAMIX™" },
      selectVal: "Gamme BOVI (V1 / V3) : Bovins Engraissement",
      defaultCount: 80,
      sliderMax: 1000,
    },
    dairy: {
      kgPerDay: 7.5,
      rec: { fr: "VLC GHANI / V+Intaj + AKSAMIX™ Lait", ar: "VLC GHANI / V+Intaj + مكمل الحليب", en: "VLC GHANI / V+Intaj + Dairy CMV" },
      selectVal: "Gamme VLC GHANI & V+Intaj : Vaches Laitières",
      defaultCount: 60,
      sliderMax: 800,
    },
    sheep: {
      kgPerDay: 1.1,
      rec: { fr: "Agneau Aïd (M1 à M3) + AKSAMIX™ 40 kg", ar: "خروف العيد (M1 إلى M3) + مكمل AKSAMIX™ 40 كلغ", en: "Agneau Aïd (M1 to M3) + 40 kg AKSAMIX™" },
      selectVal: "Gamme Agneau Aïd, Brebis & Chèvre (M1 à M3)",
      defaultCount: 250,
      sliderMax: 2000,
    },
    reseller: {
      isWeeklySacks: true,
      rec: { fr: "Mix Revendeur (BOVI, VLC GHANI, Agneau Aïd & AKSAMIX™)", ar: "تشكيلة موزعين (BOVI، VLC GHANI، خروف العيد وAKSAMIX™)", en: "Dealer Mix (BOVI, VLC GHANI, Agneau Aïd & AKSAMIX™)" },
      selectVal: "Assortiment revendeur",
      defaultCount: 120,
      sliderMax: 1500,
    },
  };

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

    productsGrid.innerHTML = list
      .map(
        (p) => `
      <article class="product-card" data-cat="${p.cat}">
        <div>
          <div class="product-top">
            <span class="product-badge">${localized(p.code)}</span>
            <span class="product-meta">${localized(p.pack)}</span>
          </div>
          <h3 class="product-name">${localized(p.name)}</h3>
          <p class="product-target">${localized(p.target)}</p>
        </div>

        <dl class="product-metrics">
          <div class="metric-item">
            <dt>${localized(p.m1Label)}</dt>
            <dd class="num">${localized(p.m1Val)}</dd>
          </div>
          <div class="metric-item">
            <dt>${localized(p.m2Label)}</dt>
            <dd class="num">${localized(p.m2Val)}</dd>
          </div>
        </dl>

        <div class="product-actions">
          <button type="button" class="link-btn" data-open-spec="${p.id}">${t("ui.sheetBtn")}</button>
          <button type="button" class="link-btn link-btn--accent" data-quote-product="${p.id}">${t("ui.quoteBtn")}</button>
        </div>
      </article>`
      )
      .join("");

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

  // Calculate the entire order before rounding. A 50 kg sack is an equivalent,
  // not a packaging recommendation for the separate mineral supplements.
  function estimateFeed({ species, count, days }) {
    const cfg = CALC_SPECIES[species];
    const totalKg = cfg.isWeeklySacks
      ? (count * 50 * days) / 7
      : (count * Math.round(cfg.kgPerDay * 1000) * days) / 1000;
    const locale = currentLang === "fr" ? "fr-FR" : "en-US";
    const tons = (totalKg / 1000).toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 3 });
    const sacks = Math.ceil(totalKg / 50).toLocaleString(locale);
    const daily = (totalKg / days).toLocaleString(locale, { maximumFractionDigits: 1 });
    return {
      tons: `${tons} ${t("ui.tonUnit")}`,
      sacks: `${sacks} ${t("ui.sacks")}`,
      daily: `${daily} ${t("ui.dailyUnit")}`,
    };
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
    const estimate = valid ? estimateFeed(calcState) : null;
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
      const { tons, sacks } = estimateFeed(draft.estimate);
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
    currentLang = Object.prototype.hasOwnProperty.call(I18N, lang) ? lang : "fr";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (currentLang !== "fr" || headMetaPromise) applyHeadMeta(currentLang);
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
    btn.addEventListener("click", () => {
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
  requestAnimationFrame(updateScrollEffects);
})();
