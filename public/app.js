/* ==========================================================================
   AKSAM (Alf Kessab Al Maghreb) — Trilingual Engine, Catalog, Gallery & B2B Tools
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
      "nav.plant": "L'Usine",
      "nav.gallery": "Galerie",
      "nav.export": "Export",
      "nav.cta": "Devis B2B",
      "hero.eyebrow": "BIR JDID · MAROC · EST. 2009",
      "hero.line1": "Nutrition",
      "hero.line2": "Animale de",
      "hero.line3": "Précision.",
      "hero.slogan": "Votre réussite, Notre objectif",
      "hero.sub": "Fabrication industrielle d'aliments composés (BOVI, VLC GHANI, V+Intaj, Agneau Aïd), compléments minéraux AKSAMIX™ et négoce de céréales au cœur de l'axe Chaouia–Doukkala.",
      "hero.ctaPrimary": "Demander un Devis",
      "hero.ctaSecondary": "Voir la Galerie",
      "hero.stat1": "Années d'expertise industrielle en nutrition animale",
      "hero.stat2": "Silos ventilés grande capacité · Site Bir Jdid",
      "hero.status": "Enlèvement Usine · Lun–Sam 08h00–17h00",
      "ticker.scroll": "EXPLORER NOS GAMMES",
      "ticker.axis": "CASABLANCA · BIR JDID · JORF LASFAR",
      "manifesto.text": "Nous formulons des aliments composés et des compléments minéraux avec la rigueur d'un industriel et l'exigence de l'éleveur marocain. Chaque tonne produite à Bir Jdid transforme des céréales sélectionnées en croissance mesurable, rendement laitier durable et rentabilité réelle sur le terrain.",
      "manifesto.subStrong": "AKSAM Lab — Une recherche constante du meilleur.",
      "manifesto.subMuted": " De la sélection portuaire jusqu'à l'auge, au service des exploitations, coopératives et revendeurs.",
      "quality.caption": "AKSAM Lab · Analyses physico-chimiques & proche infrarouge (NIR)",
      "quality.p1Title": "Approvisionnement Bi-Portuaire Maîtrisé",
      "quality.p1Desc": "Implantée entre les ports de Casablanca et de Jorf Lasfar, notre unité sécurise l'importation directe de maïs jaune, tourteau de soja, orge et compléments stockés en silos ventilés grande capacité.",
      "quality.p2Title": "AKSAM Lab : Contrôle NIR & Formulation Précision",
      "quality.p2Desc": "Nos laboratoires assurent l'analyse physico-chimique, la spectroscopie proche infrarouge (NIR) et les tests rapides sur chaque lot — des aliments complets VLC GHANI et BOVI jusqu'aux CMV AKSAMIX™.",
      "quality.p3Title": "Agrément Sanitaire ONSSA & Fiabilité Coface",
      "quality.p3Desc": "Production agréée ONSSA (n° ALP.53.25.17 — Cercle Bir Jdid, El Jadida), traçabilité complète des lots et solidité commerciale reconnue dans les échanges B2B (Coface Quality Label).",
      "lab.kicker": "SERVICES TECHNIQUES · AKSAM LAB",
      "lab.title": "Bien plus qu'un fabricant : un accompagnement scientifique sur ferme.",
      "lab.cta": "Demander une Analyse / Visite",
      "lab.s1Title": "Spectroscopie Proche Infrarouge",
      "lab.s1Desc": "Contrôle rapide de la protéine, humidité, cellulose et énergie sur chaque lot entrant et sortant.",
      "lab.s2Title": "Analyses Fourrages & Ensilages",
      "lab.s2Desc": "Évaluation de vos ensilages, foins et matières premières locales pour éviter les déséquilibres.",
      "lab.s3Title": "Rationnement Sur Mesure",
      "lab.s3Desc": "Calibrage précis de vos courbes BOVI, VLC GHANI, V+Intaj et AKSAMIX™ 40 kg selon vos objectifs.",
      "lab.s4Title": "Suivi Zootechnique en Ferme",
      "lab.s4Desc": "Visites terrain de nos conseillers pour optimiser le GMQ, le pic laitier et la sécurité digestive.",
      "prog.kicker": "PROGRAMMES ALIMENTAIRES PAR PHASE",
      "prog.title": "Protocoles de distribution indicatifs par stade physiologique.",
      "prog.tabBovi": "Bovins (V1 → V3)",
      "prog.tabDairy": "Vaches Laitières",
      "prog.tabSheep": "Ovins & Caprins",
      "prog.note": "* Dosages indicatifs à adapter à la qualité de votre fourrage de base et à l'eau disponible. Demandez votre plan de rationnement personnalisé auprès d'AKSAM Lab.",
      "prog.cta": "Adapter ce Programme avec AKSAM Lab",
      "products.kicker": "GAMMES & FICHES TECHNIQUES",
      "products.title": "Des formules complètes pour chaque filière d'élevage.",
      "products.lead": "Découvrez nos gammes phares — BOVI, VLC GHANI, V+Intaj, Agneau Aïd et les compléments minéraux AKSAMIX™ CMV — en sacs de 50 kg ou en vrac départ usine Bir Jdid.",
      "filter.all": "Toutes les gammes",
      "filter.bovi": "Bovins · BOVI (V1/V3)",
      "filter.dairy": "Vaches Laitières",
      "filter.sheep": "Ovins & Caprins (M1–M3)",
      "filter.cmv": "AKSAMIX™ CMV (40 kg)",
      "filter.cereals": "Volailles & Céréales",
      "products.disclaimer": "* Les plages nutritionnelles présentées sont des repères techniques indicatifs. Les fiches analytiques complètes AKSAM Lab et les formulations adaptées à vos fourrages sont fournies sur demande.",
      "calc.kicker": "SIMULATEUR B2B",
      "calc.title": "Estimez votre besoin en tonnage avant de commander.",
      "calc.lead": "Dimensionnez rapidement vos volumes mensuels ou saisonniers en tonnes et sacs de 50 kg, puis transmettez le récapitulatif directement au bureau commercial AKSAM.",
      "calc.step1": "1. Type d'élevage ou profil acheteur",
      "calc.spBovi": "Bovins Engraissement",
      "calc.spBoviSub": "Gamme BOVI · ~6,5 kg / tête / j",
      "calc.spDairy": "Vaches Laitières",
      "calc.spDairySub": "VLC GHANI / V+Intaj · ~7,5 kg / j",
      "calc.spSheep": "Ovins · Agneau Aïd",
      "calc.spSheepSub": "Gamme Ovin · ~1,1 kg / tête / j",
      "calc.spReseller": "Revendeur / Dépôt",
      "calc.spResellerSub": "Palettes, camions & AKSAMIX™",
      "calc.step2": "2. Effectif du cheptel (têtes)",
      "calc.step2Reseller": "2. Nombre de sacs 50 kg / semaine",
      "calc.step3": "3. Horizon d'approvisionnement",
      "calc.d30": "30 jours",
      "calc.d60": "60 jours",
      "calc.d90": "90 jours",
      "calc.d180": "180 jours",
      "calc.outKicker": "VOLUME ESTIMÉ · DÉPART USINE BIR JDID",
      "calc.sacksLabel": "Équivalent sacs 50 kg",
      "calc.dailyLabel": "Repère journalier",
      "calc.disclaimer": "Simulation indicative basée sur des moyennes de consommation d'aliments composés. Tarif usine et logistique établis sur devis selon volume et zone de livraison.",
      "calc.applyCta": "Pré-remplir mon Devis",
      "plant.kicker": "INFRASTRUCTURE & CONFIANCE",
      "plant.title": "Ancrée à Bir Jdid, connectée aux ports et aux bassins d'élevage.",
      "plant.desc": "Notre site industriel sur la RP 3475 à Laghdira (Bir Jdid) combine une batterie de silos grande capacité, AKSAM Lab et des entrepôts palettisés pour assurer des enlèvements fluides 6 jours sur 7.",
      "plant.p1": "~50 km Port de Casablanca",
      "plant.p2": "~60 km Port de Jorf Lasfar",
      "plant.p3": "Agrément ONSSA ALP.53.25.17",
      "plant.p4": "Reportage TV National · RTM",
      "network.title": "Réseau National, Distributeurs Agréés & Visites AKSAM Lab",
      "network.sub": "Vous cherchez un point de vente officiel (Fès, Meknès, Taounate, Moyen Atlas, Tadla, Souss, Tinghir), souhaitez devenir revendeur agréé ou planifier une visite nutritionniste sur votre ferme ?",
      "network.distBtn": "Devenir Distributeur",
      "network.visitBtn": "Visite AKSAM Lab",
      "faq.q1": "Où trouver un distributeur agréé AKSAM (Fès, Meknès, Moyen Atlas, Tadla...) ?",
      "faq.a1": "Pour acheter au tarif officiel et éviter les intermédiaires, indiquez votre ville dans le formulaire ci-contre : notre bureau commercial vous oriente vers le dépositaire agréé le plus proche ou organise votre enlèvement direct à Bir Jdid.",
      "faq.q2": "Qu'en est-il des programmes de soutien / aliments subventionnés ?",
      "faq.a2": "Les dispositifs d'aliments subventionnés (ONICL / DPA) varient selon les campagnes et régions. Contactez notre équipe commerciale avec votre région et votre effectif pour connaître les disponibilités et offres en vigueur.",
      "faq.q3": "Proposez-vous des visites techniques AKSAM Lab sur exploitation ?",
      "faq.a3": "Oui. Nos conseillers techniques accompagnent les élevages bovins, laitiers et ovins pour calibrer vos rations (BOVI, VLC GHANI, V+Intaj, AKSAMIX™ CMV 40 kg). Sélectionnez « Visite Technique AKSAM Lab » dans le formulaire.",
      "plant.c1Title": "Note Google Clients",
      "plant.c1Sub": "80 % d'avis 4 et 5 étoiles saluant la qualité agro-alimentaire et la fiabilité fournisseur.",
      "plant.c2Title": "Qualité & Agrément ONSSA",
      "plant.c2Sub": "Coface Quality Label et agrément sanitaire ONSSA n° ALP.53.25.17.",
      "plant.c3Title": "Pôle Aliments · Stand E23",
      "plant.c3Sub": "Présence active au Salon International de l'Agriculture au Maroc (Meknès).",
      "gallery.kicker": "GALERIE · TERRAIN, USINE & SIAM",
      "gallery.title": "Au cœur de nos silos, d'AKSAM Lab et du SIAM Meknès.",
      "gallery.lead": "Plongez dans la réalité industrielle d'AKSAM : nos installations à Bir Jdid, nos gammes AKSAMIX™ et VLC GHANI, nos analyses laboratoire et nos équipes sur le terrain.",
      "gfilter.all": "Tout voir",
      "gfilter.plant": "Usine & Silos",
      "gfilter.siam": "SIAM Meknès",
      "gfilter.lab": "AKSAM Lab & Gammes",
      "gfilter.farms": "Élevages",
      "export.kicker": "EXPORT & GRANDS COMPTES",
      "export.title": "Un partenaire industriel prêt pour les coopératives et l'export africain.",
      "export.lead": "Au-delà du marché national, AKSAM accompagne les coopératives laitières, grands ateliers d'engraissement, appels d'offres institutionnels et importateurs d'Afrique de l'Ouest grâce à une logistique portuaire réactive.",
      "export.cta": "Contacter la Direction Export",
      "export.brochure": "Plaquette Corporate (PDF)",
      "export.i1Title": "Corridor Export Casablanca & Jorf Lasfar",
      "export.i1Desc": "Expédition facilitée par conteneurs 20' et 40' ou lots palettisés vers les marchés d'Afrique de l'Ouest et partenaires régionaux.",
      "export.i2Title": "Conditionnement Flexible & Négoce Céréales",
      "export.i2Desc": "Livraison en sacs 50 kg, sacs CMV AKSAMIX™, big-bags ou vrac pour les aliments composés, céréales et légumineuses.",
      "export.i3Title": "Dossiers Techniques & Contrats Cadres",
      "export.i3Desc": "Interlocuteurs dédiés pour les fournisseurs internationaux de matières premières, coopératives agricoles et contrats d'approvisionnement annuels.",
      "contact.kicker": "CONTACT & DEVIS B2B",
      "contact.title": "Parlez directement à notre équipe commerciale.",
      "contact.lead": "Demandez un tarif départ usine Bir Jdid, une ouverture de compte revendeur ou un dossier export. Réponse rapide par téléphone et WhatsApp professionnel.",
      "contact.plantLabel": "Unité Industrielle (Bir Jdid)",
      "contact.hqLabel": "Siège Administratif & Horaires",
      "contact.hqValue": "Lissasfa, Casablanca · Lun – Sam : 08h00 – 17h00",
      "contact.hqSub": "Fermé le dimanche · Enlèvement camions sur site Bir Jdid",
      "contact.phoneLabel": "Ligne Commerciale & Identité Légale",
      "contact.mapsBtn": "Itinéraire Google Maps",
      "contact.waBtn": "WhatsApp Commercial",
      "form.name": "Nom complet *",
      "form.company": "Ferme / Société / Coopérative",
      "form.phone": "Téléphone / WhatsApp *",
      "form.role": "Votre profil",
      "form.role1": "Éleveur / Exploitation agricole",
      "form.role2": "Revendeur / Distributeur",
      "form.role3": "Coopérative agricole",
      "form.role4": "Partenaire Export / International",
      "form.role5": "Fournisseur Matières Premières",
      "form.role6": "Candidature / Recrutement",
      "form.region": "Région / Pays",
      "form.product": "Gamme souhaitée",
      "form.tonnage": "Volume estimé (Tonnes ou Sacs 50 kg)",
      "form.message": "Précisions (livraison, enlèvement usine, fiche technique...)",
      "form.note": "Votre demande génère une référence dédiée et un récapitulatif instantané pour WhatsApp.",
      "form.submit": "Envoyer la Demande",
      "form.waFollowup": "Ouvrir le récapitulatif sur WhatsApp",
      "footer.about": "Alf Kessab Al Maghreb S.A.R.L. — Votre réussite, Notre objectif. Fabrication d'aliments composés, compléments AKSAMIX™ et négoce de céréales depuis Bir Jdid, Maroc.",
      "footer.navHead": "Navigation",
      "footer.brochure": "Plaquette Corporate (PDF) ↗",
      "footer.careers": "Recrutement / Carrières",
      "footer.legalHead": "Coordonnées & Mentions",
      "footer.rights": "Votre réussite, Notre objectif · Bir Jdid, Maroc",
      "modal.quote": "Demander un Tarif Usine",
      "modal.print": "Imprimer / PDF",
      "ui.sheetBtn": "Fiche technique",
      "ui.quoteBtn": "Tarif B2B",
      "ui.sacks": "sacs",
      "ui.heads": "têtes",
      "ui.sacksPerWeek": "sacs/sem.",
      "ui.recPrefix": "Gamme conseillée : ",
      "ui.formSuccessTitle": "Demande enregistrée",
      "ui.formSuccessText": "Votre demande de devis a été enregistrée avec succès. Cliquez ci-dessous pour transmettre immédiatement le récapitulatif au service commercial sur WhatsApp.",
      "ui.formErrRequired": "Merci de renseigner au minimum votre nom et votre numéro de téléphone / WhatsApp.",
      "ui.formErrServer": "Une erreur est survenue. Vous pouvez nous joindre directement au +212 661 96 60 72.",
    },
    ar: {
      "nav.home": "الرئيسية",
      "nav.products": "المنتجات",
      "nav.calc": "الحاسبة",
      "nav.plant": "المصنع",
      "nav.gallery": "المعرض",
      "nav.export": "التصدير",
      "nav.cta": "طلب عرض ثمن",
      "hero.eyebrow": "بئر جديد · المغرب · منذ 2009",
      "hero.line1": "تغذية حيوانية",
      "hero.line2": "بمعايير صناعية",
      "hero.line3": "دقيقة.",
      "hero.slogan": "نجاحكم، هدفنا",
      "hero.sub": "تصنيع صناعي للأعلاف المركبة (BOVI، VLC GHANI، V+Intaj، خروف العيد)، المكملات المعدنية الفيتامينية AKSAMIX™ وتجارة الحبوب بقلب محور الشاوية – دكالة.",
      "hero.ctaPrimary": "اطلب عرض ثمن",
      "hero.ctaSecondary": "تصفح المعرض",
      "hero.stat1": "سنة من الخبرة الصناعية في التغذية الحيوانية",
      "hero.stat2": "صوامع تخزين مهوّاة · مصنع بئر جديد",
      "hero.status": "التسليم من المصنع · الإثنين – السبت 08:00 – 17:00",
      "ticker.scroll": "اكتشف تشكيلة الأعلاف",
      "ticker.axis": "الدار البيضاء · بئر جديد · الجرف الأصفر",
      "manifesto.text": "نبتكر أعلافاً مركبة ومكملات معدنية بصرامة صناعية وتجربة ميدانية تخدم الكساب المغربي. كل طن يُنتَج في مصنع بئر جديد يحوّل الحبوب المختارة إلى نمو ملموس، إنتاج حليب مستدام ومردودية حقيقية في الضيعة.",
      "manifesto.subStrong": "AKSAM Lab — بحث مستمر عن الأفضل.",
      "manifesto.subMuted": " من اختيار المواد الأولية بالميناء إلى المعلف، لخدمة الضيعات، التعاونيات والموزعين.",
      "quality.caption": "مختبر AKSAM Lab · التحليل الفيزيائي والكيميائي والأشعة تحت الحمراء (NIR)",
      "quality.p1Title": "تموين مباشر عبر مينائي الدار البيضاء والجرف الأصفر",
      "quality.p1Desc": "موقعنا الاستراتيجي بين أكبر مينائين بالمنطقة يضمن استيراد الذرة الصفراء، كسب الصوجا والشعير وتخزينها في صوامع حديثة مهوّاة.",
      "quality.p2Title": "AKSAM Lab: التحليل بالأشعة تحت الحمراء وضبط التركيبات",
      "quality.p2Desc": "تضمن مختبراتنا التحليل الفيزيائي والكيميائي، التحليل بالأشعة تحت الحمراء (NIR) والاختبار السريع لكل دفعة — من أعلاف VLC GHANI وBOVI إلى مكملات AKSAMIX™.",
      "quality.p3Title": "الاعتماد الصحي ONSSA والموثوقية التجارية Coface",
      "quality.p3Desc": "إنتاج معتمد صحياً من طرف ONSSA (رقم ALP.53.25.17 — دائرة بئر جديد، الجديدة) مع تتبع شامل واعتراف Coface Quality Label.",
      "lab.kicker": "الخدمات التقنية · مختبر AKSAM Lab",
      "lab.title": "أكثر من مصنع أعلاف: مواكبة علمية وميدانية في ضيعتك.",
      "lab.cta": "طلب تحليل أو زيارة ميدانية",
      "lab.s1Title": "التحليل بالأشعة تحت الحمراء (NIR)",
      "lab.s1Desc": "مراقبة سريعة ودقيقة للبروتين، الرطوبة، الألياف والطاقة في كل دفعة قبل التسليم.",
      "lab.s2Title": "تحليل الأعلاف الخشنة والسيلاج",
      "lab.s2Desc": "تقييم جودة السيلاج والفصة والتبن بضيعتكم لضبط التوازن الغذائي بدقة.",
      "lab.s3Title": "برامج تغذية مضبوطة حسب القطيع",
      "lab.s3Desc": "إعداد برامج BOVI وVLC GHANI وV+Intaj ومكملات AKSAMIX™ 40 كلغ حسب أهداف الإنتاج.",
      "lab.s4Title": "زيارات ميدانية ومواكبة تقنية",
      "lab.s4Desc": "زيارات مستشارينا للضيعة لرفع معدل زيادة الوزن، ذروة الحليب وحماية الجهاز الهضمي.",
      "prog.kicker": "برامج التغذية حسب المراحل",
      "prog.title": "بروتوكولات استرشادية لتوزيع الأعلاف حسب كل مرحلة.",
      "prog.tabBovi": "عجول التسمين (V1 ← V3)",
      "prog.tabDairy": "الأبقار الحلوب",
      "prog.tabSheep": "الأغنام والماعز",
      "prog.note": "* كميات استرشادية تُكيّف حسب نوع الأعلاف الخشنة المتوفرة. اطلب برنامجك الغذائي المخصص من فريق AKSAM Lab.",
      "prog.cta": "تكييف هذا البرنامج مع AKSAM Lab",
      "products.kicker": "المنتجات والبطاقات التقنية",
      "products.title": "التركيبة الكاملة لكل سلسلة من سلاسل تربية المواشي.",
      "products.lead": "تصفح تشكيلتنا — BOVI، VLC GHANI، V+Intaj، خروف العيد ومكملات AKSAMIX™ CMV — في أكياس 50 كلغ أو بالجملة انطلاقاً من مصنع بئر جديد.",
      "filter.all": "جميع التشكيلات",
      "filter.bovi": "عجول التسمين · BOVI (V1/V3)",
      "filter.dairy": "الأبقار الحلوب",
      "filter.sheep": "الأغنام والماعز (M1–M3)",
      "filter.cmv": "مكملات AKSAMIX™ (40 كلغ)",
      "filter.cereals": "الدواجن والحبوب",
      "products.disclaimer": "* القيم الغذائية المعروضة استرشادية. يتم تسليم البطاقات التحليلية الكاملة لمختبر AKSAM Lab والتركيبات الملائمة لأعلاف ضيعتكم عند الطلب.",
      "calc.kicker": "حاسبة الكميات للمهنيين",
      "calc.title": "احسب حاجتك من الأعلاف بالطن قبل الطلب.",
      "calc.lead": "قدّر حجم استهلاكك الشهري أو الموسمي بالطن وبأكياس 50 كلغ في ثوانٍ، ثم أرسل الملخص مباشرة للفريق التجاري لأكسام.",
      "calc.step1": "1. نوع القطيع أو صفة المشتري",
      "calc.spBovi": "عجول التسمين",
      "calc.spBoviSub": "تشكيلة BOVI · حوالي 6.5 كلغ / رأس / يوم",
      "calc.spDairy": "الأبقار الحلوب",
      "calc.spDairySub": "VLC GHANI / V+Intaj · حوالي 7.5 كلغ / يوم",
      "calc.spSheep": "الأغنام · خروف العيد",
      "calc.spSheepSub": "تشكيلة الأغنام · حوالي 1.1 كلغ / رأس / يوم",
      "calc.spReseller": "موزع / مستودع أعلاف",
      "calc.spResellerSub": "طلبات الشاحنات ومكملات AKSAMIX™",
      "calc.step2": "2. عدد الرؤوس في القطيع",
      "calc.step2Reseller": "2. عدد أكياس 50 كلغ في الأسبوع",
      "calc.step3": "3. مدة التموين",
      "calc.d30": "30 يوماً",
      "calc.d60": "60 يوماً",
      "calc.d90": "90 يوماً",
      "calc.d180": "180 يوماً",
      "calc.outKicker": "الكمية المقدرة · انطلاقاً من مصنع بئر جديد",
      "calc.sacksLabel": "ما يعادل أكياس 50 كلغ",
      "calc.dailyLabel": "معدل الاستهلاك اليومي",
      "calc.disclaimer": "حساب تقديري مبني على متوسطات الاستهلاك. يتم تحديد السعر النهائي وتكلفة النقل حسب الكمية ومنطقة التسليم.",
      "calc.applyCta": "تعبئة طلب عرض الثمن",
      "plant.kicker": "البنية الصناعية والثقة",
      "plant.title": "في قلب بئر جديد، على مقربة من الموانئ وأكبر أحواض تربية الماشية.",
      "plant.desc": "تضم وحدتنا الصناعية على الطريق الإقليمية 3475 بالغديرة (بئر جديد) صوامع تخزين كبرى، مختبر AKSAM Lab ومستودعات مجهزة لتأمين الشحن 6 أيام في الأسبوع.",
      "plant.p1": "50 كلم عن ميناء الدار البيضاء",
      "plant.p2": "60 كلم عن ميناء الجرف الأصفر",
      "plant.p3": "الاعتماد الصحي ALP.53.25.17",
      "plant.p4": "ربورتاج تلفزيوني وطني · RTM",
      "network.title": "شبكة التوزيع المعتمدة والزيارات الميدانية لمختبر AKSAM Lab",
      "network.sub": "تبحث عن موزع رسمي في جهتك (فاس، مكناس، تاونات، الأطلس المتوسط، تادلة، سوس، تنغير)، ترغب في اعتمادك كموزع معتمد أو طلب زيارة تقنية في ضيعتك؟",
      "network.distBtn": "طلب اعتماد موزع",
      "network.visitBtn": "زيارة ميدانية AKSAM Lab",
      "faq.q1": "أين أجد موزعاً معتمداً لأكسام (فاس، مكناس، تاونات، الأطلس المتوسط...)؟",
      "faq.a1": "للحصول على الثمن الرسمي وتفادي الوسطاء، اكتب مدينتك في استمارة الطلب وسيربطك فريقنا التجاري بأقرب نقطة بيع معتمدة أو ينظم لك الشحن المباشر من مصنع بئر جديد.",
      "faq.q2": "هل تتوفر أعلاف أكسام ضمن برامج الدعم الفلاحي؟",
      "faq.a2": "تختلف برامج الأعلاف المدعمة حسب المواسم والجهات. تواصل معنا بتحديد جهتك وعدد رؤوس قطيعك لمعرفة العروض والتركيبات المتوفرة حالياً.",
      "faq.q3": "هل توفرون زيارات تقنية ومواكبة ميدانية من AKSAM Lab؟",
      "faq.a3": "نعم، يواكب مستشارونا التقنيون الكسابين لضبط العليقة (BOVI، VLC GHANI، V+Intaj، ومكملات AKSAMIX™ 40 كلغ). اختر « زيارة تقنية AKSAM Lab » في الاستمارة.",
      "plant.c1Title": "تقييم الزبناء على Google",
      "plant.c1Sub": "80% من التقييمات 4 و5 نجوم تشيد بجودة الأعلاف وموثوقية المزوّد.",
      "plant.c2Title": "الجودة والاعتماد الصحي ONSSA",
      "plant.c2Sub": "اعتراف Coface Quality Label والاعتماد الصحي ONSSA رقم ALP.53.25.17.",
      "plant.c3Title": "قطب الأعلاف · جناح E23",
      "plant.c3Sub": "مشاركة منتظمة في الملتقى الدولي للفلاحة بالمغرب (SIAM مكناس).",
      "gallery.kicker": "معرض الصور · المصنع، المختبر وSIAM",
      "gallery.title": "في قلب صوامعنا، مختبر AKSAM Lab ومعرض SIAM مكناس.",
      "gallery.lead": "اكتشف الواقع الصناعي لأكسام: منشآتنا ببئر جديد، تشكيلة AKSAMIX™ وVLC GHANI، تحاليل المختبر وفرقنا الميدانية.",
      "gfilter.all": "الكل",
      "gfilter.plant": "المصنع والصوامع",
      "gfilter.siam": "معرض SIAM مكناس",
      "gfilter.lab": "مختبر AKSAM Lab والتشكيلات",
      "gfilter.farms": "الضيعات",
      "export.kicker": "التصدير والحسابات الكبرى",
      "export.title": "شريك صناعي مؤهل للتعاونيات الكبرى والتصدير نحو إفريقيا.",
      "export.lead": "ترافق أكسام التعاونيات الفلاحية، وحدات التسمين الكبرى، الصفقات المؤسساتية والمستوردين بغرب إفريقيا بفضل لوجستيك مينائي مرن وفعّال.",
      "export.cta": "تواصل مع إدارة التصدير",
      "export.brochure": "الملف المؤسساتي (PDF)",
      "export.i1Title": "محور التصدير الدار البيضاء والجرف الأصفر",
      "export.i1Desc": "شحن ميسّر عبر حاويات 20 و40 قدماً أو منصات مجهزة نحو أسواق غرب إفريقيا والشركاء الإقليميين.",
      "export.i2Title": "تعبئة مرنة وتجارة الحبوب بالجملة",
      "export.i2Desc": "توفير الأكياس بوزن 50 كلغ، مكملات AKSAMIX™، الأكياس الكبرى أو السائب للأعلاف والحبوب.",
      "export.i3Title": "ملفات تقنية وعقود تموين سنوية",
      "export.i3Desc": "فريق مخصص للمزودين الدوليين، التعاونيات الفلاحية وعقود التوريد المستمر.",
      "contact.kicker": "التواصل وطلبات الأسعار",
      "contact.title": "تواصل مباشرة مع فريقنا التجاري.",
      "contact.lead": "اطلب لائحة الأثمان انطلاقاً من مصنع بئر جديد، فتح حساب موزع أو ملف التصدير. استجابة سريعة عبر الهاتف وواتساب المهني.",
      "contact.plantLabel": "المصنع (بئر جديد)",
      "contact.hqLabel": "المقر الإداري وأوقات العمل",
      "contact.hqValue": "ليساسفة، الدار البيضاء · الإثنين – السبت: 08:00 – 17:00",
      "contact.hqSub": "مغلق يوم الأحد · الشحن المباشر للشاحنات بمصنع بئر جديد",
      "contact.phoneLabel": "الخط التجاري والبيانات القانونية",
      "contact.mapsBtn": "الموقع على خرائط Google",
      "contact.waBtn": "واتساب تجاري مباشر",
      "form.name": "الاسم الكامل *",
      "form.company": "الضيعة / الشركة / التعاونية",
      "form.phone": "الهاتف / واتساب *",
      "form.role": "صفتكم المهنية",
      "form.role1": "كساب / ضيعة فلاحية",
      "form.role2": "موزع / بائع أعلاف",
      "form.role3": "تعاونية فلاحية",
      "form.role4": "شريك تصدير / دولي",
      "form.role5": "مزود مواد أولية",
      "form.role6": "طلب توظيف / مسار مهني",
      "form.region": "الجهة / البلد",
      "form.product": "التشكيلة المطلوبة",
      "form.tonnage": "الكمية المقدرة (طن أو أكياس 50 كلغ)",
      "form.message": "تفاصيل إضافية (النقل، الشحن من المصنع، البطاقة التقنية...)",
      "form.note": "يمنحك هذا الطلب رقماً مرجعياً فورياً وملخصاً جاهزاً للإرسال عبر واتساب.",
      "form.submit": "إرسال الطلب",
      "form.waFollowup": "إرسال الملخص عبر واتساب",
      "footer.about": "ألف كساب المغرب (AKSAM) — نجاحكم، هدفنا. تصنيع الأعلاف المركبة، مكملات AKSAMIX™ وتجارة الحبوب انطلاقاً من بئر جديد، المغرب.",
      "footer.navHead": "الأقسام",
      "footer.brochure": "الملف المؤسساتي (PDF) ↗",
      "footer.careers": "التوظيف والمسار المهني",
      "footer.legalHead": "العنوان والبيانات القانونية",
      "footer.rights": "نجاحكم، هدفنا · بئر جديد، المغرب",
      "modal.quote": "طلب سعر المصنع",
      "modal.print": "طباعة / PDF",
      "ui.sheetBtn": "البطاقة التقنية",
      "ui.quoteBtn": "طلب الثمن",
      "ui.sacks": "كيس",
      "ui.heads": "رأس",
      "ui.sacksPerWeek": "كيس/أسبوع",
      "ui.recPrefix": "التشكيلة المقترحة: ",
      "ui.formSuccessTitle": "تم تسجيل طلبكم بنجاح",
      "ui.formSuccessText": "تم حفظ طلب عرض الثمن برقم مرجعي خاص. اضغط أدناه لإرسال الملخص مباشرة عبر واتساب لتسريع المعالجة.",
      "ui.formErrRequired": "يرجى إدخال الاسم الكامل ورقم الهاتف أو واتساب.",
      "ui.formErrServer": "حدث خطأ مؤقت. يمكنكم الاتصال بنا مباشرة على الرقم 6072 96 661 212+.",
    },
    en: {
      "nav.home": "Home",
      "nav.products": "Products",
      "nav.calc": "Estimator",
      "nav.plant": "The Mill",
      "nav.gallery": "Gallery",
      "nav.export": "Export",
      "nav.cta": "B2B Quote",
      "hero.eyebrow": "BIR JDID · MOROCCO · EST. 2009",
      "hero.line1": "Precision",
      "hero.line2": "Animal",
      "hero.line3": "Nutrition.",
      "hero.slogan": "Your Success, Our Objective",
      "hero.sub": "Industrial compound feeds (BOVI, VLC GHANI, V+Intaj, Agneau Aïd), AKSAMIX™ vitamin-mineral supplements, and bulk cereal trading in Morocco's Chaouia–Doukkala hub.",
      "hero.ctaPrimary": "Request a Quote",
      "hero.ctaSecondary": "View Gallery",
      "hero.stat1": "Years of industrial animal nutrition expertise",
      "hero.stat2": "Ventilated storage silos · Bir Jdid Plant",
      "hero.status": "Ex-Works Dispatch · Mon–Sat 08:00–17:00",
      "ticker.scroll": "EXPLORE FEED LINES",
      "ticker.axis": "CASABLANCA · BIR JDID · JORF LASFAR",
      "manifesto.text": "We engineer compound feeds and mineral supplements with industrial discipline and deep field insight. Every ton milled in Bir Jdid converts selected grains into measurable weight gain, sustained milk yield, and dependable farm economics.",
      "manifesto.subStrong": "AKSAM Lab — Constant pursuit of the best.",
      "manifesto.subMuted": " From port-side grain sourcing to the feed bunk, serving commercial farms, cooperatives, and regional dealers.",
      "quality.caption": "AKSAM Lab · Physico-Chemical & NIR Infrared Quality Analysis",
      "quality.p1Title": "Dual-Port Grain Sourcing Advantage",
      "quality.p1Desc": "Positioned between Casablanca Port (~50 km) and Jorf Lasfar Port (~60 km), our mill secures direct sourcing of yellow corn, soybean meal, barley, and micronutrients stored in ventilated steel silos.",
      "quality.p2Title": "AKSAM Lab: NIR Spectroscopy & Precision Formulation",
      "quality.p2Desc": "Our in-house laboratories perform physical-chemical testing, near-infrared (NIR) analysis, and rapid QA across every production run—from VLC GHANI and BOVI to AKSAMIX™ CMV.",
      "quality.p3Title": "ONSSA Sanitary Approval & Coface Reliability",
      "quality.p3Desc": "ONSSA-approved production (ALP.53.25.17 — Bir Jdid, El Jadida), full batch traceability, and recognized commercial payment reliability (Coface Quality Label).",
      "lab.kicker": "TECHNICAL SERVICES · AKSAM LAB",
      "lab.title": "More than a feed mill: science-backed advisory on your farm.",
      "lab.cta": "Request Lab Analysis / Visit",
      "lab.s1Title": "Near-Infrared (NIR) Spectroscopy",
      "lab.s1Desc": "Rapid precision testing of protein, moisture, fiber, and energy on incoming grains and finished lots.",
      "lab.s2Title": "Forage & Silage Analysis",
      "lab.s2Desc": "Evaluation of on-farm corn silage, hay, and local by-products to eliminate nutritional gaps.",
      "lab.s3Title": "Custom Ration Formulation",
      "lab.s3Desc": "Tailored BOVI, VLC GHANI, V+Intaj, and 40 kg AKSAMIX™ programs calibrated to herd targets.",
      "lab.s4Title": "On-Farm Zootechnical Visits",
      "lab.s4Desc": "Field specialist visits to optimize daily gain, peak lactation, and digestive safety.",
      "prog.kicker": "PHASE-BY-PHASE FEEDING PROGRAMS",
      "prog.title": "Indicative feeding protocols across physiological stages.",
      "prog.tabBovi": "Beef Cattle (V1 → V3)",
      "prog.tabDairy": "Dairy Cows",
      "prog.tabSheep": "Sheep & Goats",
      "prog.note": "* Indicative allowances to calibrate against your base forage and fresh water supply. Request a custom ration sheet from AKSAM Lab.",
      "prog.cta": "Tailor This Program with AKSAM Lab",
      "products.kicker": "PRODUCT LINES & DATASHEETS",
      "products.title": "Complete formulations for every livestock segment.",
      "products.lead": "Explore our flagship lines—BOVI, VLC GHANI, V+Intaj, Agneau Aïd, and AKSAMIX™ CMV mineral supplements—in 50 kg sacks or bulk ex-works Bir Jdid.",
      "filter.all": "All Lines",
      "filter.bovi": "Beef · BOVI (V1/V3)",
      "filter.dairy": "Dairy Cows",
      "filter.sheep": "Sheep & Goats (M1–M3)",
      "filter.cmv": "AKSAMIX™ CMV (40 kg)",
      "filter.cereals": "Poultry & Grains",
      "products.disclaimer": "* Displayed nutritional ranges are indicative reference specs. Certified AKSAM Lab analytical sheets and forage-tailored formulations are supplied upon request.",
      "calc.kicker": "B2B VOLUME ESTIMATOR",
      "calc.title": "Size your tonnage needs before requesting a quote.",
      "calc.lead": "Quickly estimate monthly or seasonal feed volume in metric tons and 50 kg sacks, then transfer the summary straight to AKSAM's commercial desk.",
      "calc.step1": "1. Livestock Type or Buyer Profile",
      "calc.spBovi": "Beef Cattle Fattening",
      "calc.spBoviSub": "BOVI Line · ~6.5 kg / head / day",
      "calc.spDairy": "Dairy Cows",
      "calc.spDairySub": "VLC GHANI / V+Intaj · ~7.5 kg / day",
      "calc.spSheep": "Sheep · Agneau Aïd",
      "calc.spSheepSub": "Sheep Line · ~1.1 kg / head / day",
      "calc.spReseller": "Distributor / Agri-Dealer",
      "calc.spResellerSub": "Truckloads & AKSAMIX™ CMV",
      "calc.step2": "2. Herd Size (heads)",
      "calc.step2Reseller": "2. Weekly Volume (50 kg sacks / week)",
      "calc.step3": "3. Supply Horizon",
      "calc.d30": "30 days",
      "calc.d60": "60 days",
      "calc.d90": "90 days",
      "calc.d180": "180 days",
      "calc.outKicker": "ESTIMATED VOLUME · EX-WORKS BIR JDID",
      "calc.sacksLabel": "50 kg sacks equivalent",
      "calc.dailyLabel": "Daily benchmark",
      "calc.disclaimer": "Indicative estimate based on typical compound feed intake. Ex-works factory pricing and freight options are quoted per volume and destination.",
      "calc.applyCta": "Pre-fill B2B Quote",
      "plant.kicker": "INFRASTRUCTURE & TRUST",
      "plant.title": "Rooted in Bir Jdid, connected to Atlantic ports and farms.",
      "plant.desc": "Our industrial compound on RP 3475 in Laghdira (Bir Jdid) combines high-capacity grain silos, AKSAM Lab, and palletized warehousing for smooth 6-day truck dispatch.",
      "plant.p1": "~50 km Casablanca Port",
      "plant.p2": "~60 km Jorf Lasfar Port",
      "plant.p3": "ONSSA Approved ALP.53.25.17",
      "plant.p4": "Featured on RTM National TV",
      "network.title": "Authorized Regional Network & On-Farm AKSAM Lab Visits",
      "network.sub": "Looking for an official dealer in Fes, Meknes, Taounate, Middle Atlas, Tadla, Souss, or Tinghir—or want to become an authorized distributor or book an AKSAM Lab nutritionist visit?",
      "network.distBtn": "Become a Distributor",
      "network.visitBtn": "Book AKSAM Lab Visit",
      "faq.q1": "Where can I find an authorized AKSAM dealer in my region (Fes, Meknes, Middle Atlas...)?",
      "faq.a1": "To purchase at official factory pricing and avoid middleman markups, enter your city in the quote form—our commercial team connects you to the nearest authorized depot or arranges direct ex-works pickup in Bir Jdid.",
      "faq.q2": "Are AKSAM feeds covered under Moroccan livestock subsidy programs?",
      "faq.a2": "Subsidized feed allocations (ONICL / regional DPA programs) vary by season and province. Share your region and herd size with our desk for current availability and commercial offers.",
      "faq.q3": "Does AKSAM Lab provide on-farm technical advisory visits?",
      "faq.a3": "Yes—our field specialists visit cattle, dairy, and sheep farms to calibrate rations across BOVI, VLC GHANI, V+Intaj, and 40 kg AKSAMIX™ CMV. Select 'AKSAM Lab On-Farm Visit' in the form.",
      "plant.c1Title": "Google Client Rating",
      "plant.c1Sub": "80% 4- and 5-star reviews praising product quality and reliable B2B supply.",
      "plant.c2Title": "Quality & ONSSA Approval",
      "plant.c2Sub": "Coface Quality Label recognition and ONSSA sanitary approval ALP.53.25.17.",
      "plant.c3Title": "Feed Pavilion · Booth E23",
      "plant.c3Sub": "Active exhibitor at SIAM (International Agricultural Show in Morocco, Meknes).",
      "gallery.kicker": "GALLERY · PLANT, LAB & SIAM",
      "gallery.title": "Inside our Bir Jdid silos, AKSAM Lab, and SIAM Meknes.",
      "gallery.lead": "Step inside AKSAM's operations: our industrial feed mill in Bir Jdid, AKSAMIX™ and VLC GHANI product lines, laboratory testing, and field advisory teams.",
      "gfilter.all": "All Photos",
      "gfilter.plant": "Plant & Silos",
      "gfilter.siam": "SIAM Meknes",
      "gfilter.lab": "AKSAM Lab & Lines",
      "gfilter.farms": "Livestock Farms",
      "export.kicker": "EXPORT & INSTITUTIONAL DESK",
      "export.title": "An industrial partner built for cooperatives and African export.",
      "export.lead": "Beyond Morocco's domestic livestock basins, AKSAM serves dairy cooperatives, commercial feedlots, institutional procurement, and West African importers with responsive port logistics.",
      "export.cta": "Contact Export Management",
      "export.brochure": "Corporate Brochure (PDF)",
      "export.i1Title": "Casablanca & Jorf Lasfar Export Corridor",
      "export.i1Desc": "Streamlined 20' and 40' container loading and palletized shipments serving West and Sub-Saharan African buyers.",
      "export.i2Title": "Flexible Packaging & Bulk Grain Trading",
      "export.i2Desc": "50 kg branded sacks, AKSAMIX™ CMV bags, jumbo big-bags, or bulk dispatch across compound feeds and grains.",
      "export.i3Title": "Technical Dossiers & Supply Contracts",
      "export.i3Desc": "Direct management desk for international grain suppliers, agricultural cooperatives, and annual framework agreements.",
      "contact.kicker": "CONTACT & B2B DESK",
      "contact.title": "Speak directly with our commercial & export team.",
      "contact.lead": "Request ex-works Bir Jdid pricing, regional distributor onboarding, or an export dossier. Fast response by phone and business WhatsApp.",
      "contact.plantLabel": "Industrial Feed Mill (Bir Jdid)",
      "contact.hqLabel": "Head Office & Dispatch Hours",
      "contact.hqValue": "Lissasfa, Casablanca · Mon – Sat: 08:00 – 17:00",
      "contact.hqSub": "Closed Sunday · Direct truck loading at Bir Jdid plant",
      "contact.phoneLabel": "Commercial Line & Corporate Registry",
      "contact.mapsBtn": "Google Maps Directions",
      "contact.waBtn": "Business WhatsApp",
      "form.name": "Full Name *",
      "form.company": "Farm / Company / Cooperative",
      "form.phone": "Phone / WhatsApp *",
      "form.role": "Buyer Profile",
      "form.role1": "Livestock Farm / Breeder",
      "form.role2": "Regional Distributor / Reseller",
      "form.role3": "Agricultural Cooperative",
      "form.role4": "Export / International Partner",
      "form.role5": "Raw Material Supplier",
      "form.role6": "Careers / Job Application",
      "form.region": "Region / Country",
      "form.product": "Product Line",
      "form.tonnage": "Estimated Volume (Tons or 50 kg sacks)",
      "form.message": "Details (delivery, ex-works pickup, technical specs...)",
      "form.note": "Submitting generates a tracking reference and an instant pre-filled WhatsApp summary.",
      "form.submit": "Submit Inquiry",
      "form.waFollowup": "Send Summary via WhatsApp",
      "footer.about": "Alf Kessab Al Maghreb S.A.R.L. — Your Success, Our Objective. Compound animal feeds, AKSAMIX™ mineral supplements, and grain trading in Bir Jdid, Morocco.",
      "footer.navHead": "Navigation",
      "footer.brochure": "Corporate Brochure (PDF) ↗",
      "footer.careers": "Careers / Recruitment",
      "footer.legalHead": "Locations & Registry",
      "footer.rights": "Your Success, Our Objective · Bir Jdid, Morocco",
      "modal.quote": "Request Factory Pricing",
      "modal.print": "Print / PDF",
      "ui.sheetBtn": "Datasheet",
      "ui.quoteBtn": "Get Price",
      "ui.sacks": "sacks",
      "ui.heads": "heads",
      "ui.sacksPerWeek": "sacks/wk",
      "ui.recPrefix": "Recommended line: ",
      "ui.formSuccessTitle": "Inquiry Recorded",
      "ui.formSuccessText": "Your B2B inquiry has been logged under a dedicated reference ID. Click below to also forward the summary directly on WhatsApp.",
      "ui.formErrRequired": "Please enter at least your name and phone / WhatsApp number.",
      "ui.formErrServer": "Something went wrong. You can reach our commercial line directly at +212 661 96 60 72.",
    },
  };

  // ------------------------------------------------------------------------
  // 2. Product Catalog Data (Featuring Authentic AKSAM Product Lines)
  // ------------------------------------------------------------------------
  const SPOTLIGHTS = {
    all: {
      img: "/images/gallery-plant-siam.jpg",
      fr: {
        tag: "GAMMES PHARES · RUMINANTS & CMV",
        title: "Performance d'engraissement, lait & compléments AKSAMIX™",
        desc: "Nos formules complètes BOVI, VLC GHANI, V+Intaj, Agneau Aïd et les compléments minéraux vitaminés AKSAMIX™ accompagnent les éleveurs et revendeurs sur tout le Royaume.",
        chips: ["Sacs 50 kg", "AKSAMIX™ CMV", "ONSSA ALP.53.25.17"],
      },
      ar: {
        tag: "التشكيلة الرائدة · المجترات والمكملات",
        title: "التركيبة الكاملة للتسمين، الحليب ومكملات AKSAMIX™",
        desc: "تواكب أعلاف BOVI، VLC GHANI، V+Intaj، خروف العيد ومكملات AKSAMIX™ الفيتامينية الكساب والموزع المغربي بأداء مستقر.",
        chips: ["أكياس 50 كلغ", "مكملات AKSAMIX™", "اعتماد ALP.53.25.17"],
      },
      en: {
        tag: "FLAGSHIP RANGE · RUMINANTS & CMV",
        title: "Complete nutrition across beef, dairy, sheep & AKSAMIX™",
        desc: "Our flagship BOVI, VLC GHANI, V+Intaj, Agneau Aïd compound feeds and AKSAMIX™ vitamin-mineral supplements serve farms and cooperatives nationwide.",
        chips: ["50 kg Sacks", "AKSAMIX™ CMV", "ONSSA ALP.53.25.17"],
      },
    },
    bovi: {
      img: "/images/bovi-cattle.jpg",
      fr: {
        tag: "GAMME BOVI · ENGRAISSEMENT BOVIN",
        title: "Croissance rapide & rendement carcasse optimal",
        desc: "Formulée pour les veaux et taurillons d'engraissement : énergie hautement assimilable, sécurité ruminale et finition homogène.",
        chips: ["BOVI Démarrage", "BOVI Finition", "AKSAMIX™ Bovins"],
      },
      ar: {
        tag: "تشكيلة BOVI · أعلاف عجول التسمين الممتازة",
        title: "نمو سريع ومردودية عالية في اللحم",
        desc: "مصممة خصيصاً لعجول التسمين: طاقة عالية سهلة الهضم، توازن بروتيني آمن للكرش وتسمين متجانس.",
        chips: ["BOVI بداية", "BOVI إنهاء", "AKSAMIX™ تسمين"],
      },
      en: {
        tag: "BOVI LINE · BEEF CATTLE FATTENING",
        title: "Rapid weight gain & superior carcass yield",
        desc: "Engineered for fattening calves and young bulls with high-energy grain density, rumen buffering, and uniform finishing.",
        chips: ["BOVI Starter", "BOVI Finisher", "AKSAMIX™ Beef"],
      },
    },
    dairy: {
      img: "/images/dairy-farm.jpg",
      fr: {
        tag: "VLC GHANI & V+INTAJ · LA FORMULE COMPLÈTE",
        title: "Rendement laitier soutenu — « خدم وأنت مرتاح »",
        desc: "Nos formules phares VLC GHANI et V+Intaj (V Plus Intaj) optimisent le pic de lactation, les taux protéiques et la sérénité quotidienne de l'éleveur.",
        chips: ["VLC GHANI", "V+Intaj", "AKSAMIX™ Lait 40 kg", "Blocs à Lécher"],
      },
      ar: {
        tag: "VLC GHANI و V+Intaj · التركيبة الكاملة",
        title: "إدرار حليب مستدام وخدم وأنت مرتاح",
        desc: "تركيباتنا المتميزة VLC GHANI وV+Intaj للأبقار الحلوب تعزز ذروة الإنتاج، جودة الحليب وخصوبة القطيع.",
        chips: ["VLC GHANI", "V+Intaj", "AKSAMIX™ حلوب"],
      },
      en: {
        tag: "VLC GHANI & V+INTAJ · COMPLETE DAIRY FORMULA",
        title: "Sustained milk yield & herd peace of mind",
        desc: "Our flagship VLC GHANI and V+Intaj (V Plus Intaj) complete dairy formulas support peak lactation, milk solids, and herd fertility.",
        chips: ["VLC GHANI", "V+Intaj", "AKSAMIX™ Dairy"],
      },
    },
    sheep: {
      img: "/images/gallery-siam-vlc.jpg",
      fr: {
        tag: "OVINS & CAPRINS · AGNEAU AÏD · M1 / M2 / M3 · BREBIS & CHÈVRE",
        title: "Engraissement maîtrisé, brebis & caprins",
        desc: "Nos références Agneau Aïd (خروف العيد 50 kg), formules M1–M3, Brebis et Chèvre allient appétence élevée, sécurité urinaire et qualité constante agréée ONSSA (ALP.53.25.17).",
        chips: ["Agneau Aïd 50 kg", "Codes M1 · M2 · M3", "Brebis & Chèvre"],
      },
      ar: {
        tag: "الأغنام والماعز · خروف العيد · M1 / M2 / M3 · النعاج والماعز",
        title: "تسمين آمن وجودة مميزة للأغنام والماعز",
        desc: "تشكيلتنا الكاملة خروف العيد (50 كلغ)، تركيبات M1–M3، النعاج والماعز تجمع بين الاستساغة العالية والتوازن المعدني والاعتماد الصحي ONSSA ALP.53.25.17.",
        chips: ["خروف العيد 50 كلغ", "تركيبات M1–M3", "النعاج والماعز"],
      },
      en: {
        tag: "SHEEP & GOATS · AGNEAU AÏD · M1–M3 · EWES & GOATS",
        title: "Safe lamb finishing, ewe lactation & goat rations",
        desc: "Our flagship Agneau Aïd 50 kg, M1–M3, Ewe, and Goat formulas combine high palatability, urinary mineral safety, and ONSSA-approved consistency (ALP.53.25.17).",
        chips: ["Agneau Aïd 50 kg", "M1 · M2 · M3", "Ewes & Goats"],
      },
    },
    cmv: {
      img: "/images/gallery-siam-lab.jpg",
      fr: {
        tag: "AKSAMIX™ · COMPLÉMENT MINÉRAL VITAMINÉ (CMV)",
        title: "Quatre formules CMV ciblées pour sécuriser vos rations",
        desc: "Développée avec AKSAM Lab, la gamme AKSAMIX™ se décline en 4 spécialités identifiées par couleur : Bovins Engraissement, Vaches Laitières, Ovins et Spécialités.",
        chips: ["Bovins Engraissement", "Vaches Laitières", "Ovins", "Spécialités"],
      },
      ar: {
        tag: "AKSAMIX™ · مكمل معدني فيتاميني (CMV)",
        title: "أربع تركيبات متخصصة لرفع مردودية العليقة",
        desc: "تشكيلة AKSAMIX™ المطورة بمختبر AKSAM Lab تغطي: عجول التسمين، الأبقار الحلوب، الأغنام والتخصصات المتعددة.",
        chips: ["عجول التسمين", "الأبقار الحلوب", "الأغنام", "تخصصات"],
      },
      en: {
        tag: "AKSAMIX™ · VITAMIN & MINERAL SUPPLEMENTS (CMV)",
        title: "Four targeted CMV formulas engineered with AKSAM Lab",
        desc: "Color-coded mineral and vitamin premixes tailored for Beef Fattening, Dairy Cows, Sheep, and Multi-Species Specialties.",
        chips: ["Beef Fattening", "Dairy Cows", "Sheep", "Specialties"],
      },
    },
    cereals: {
      img: "/images/hero-plant.jpg",
      fr: {
        tag: "VOLAILLES, ÉQUINS & NÉGOCE CÉRÉALES",
        title: "Aliments avicoles, équins & négoce gros en céréales",
        desc: "Approvisionnement direct depuis nos silos de Bir Jdid en maïs jaune, orge fourragère, tourteau de soja, légumineuses et formules volailles/équins.",
        chips: ["Vrac / Big-Bag", "Silos Bir Jdid", "Livraison Nationale"],
      },
      ar: {
        tag: "الدواجن، الخيول وتجارة الحبوب",
        title: "أعلاف الدواجن والخيول وتموين الحبوب بالجملة",
        desc: "تزويد مباشر من صوامع بئر جديد بالذرة الصفراء، الشعير العلفي، كسب الصوجا والقطاني بالإضافة لأعلاف الدواجن والخيول.",
        chips: ["سائب / Big-Bag", "صوامع بئر جديد", "توزيع وطني"],
      },
      en: {
        tag: "POULTRY, EQUINE & GRAIN TRADING",
        title: "Poultry, equine feeds & wholesale bulk cereals",
        desc: "Direct ex-silo supply from Bir Jdid covering yellow corn, feed barley, soybean meal, pulses, and dedicated poultry/equine rations.",
        chips: ["Bulk / Big-Bag", "Bir Jdid Silos", "Nationwide Supply"],
      },
    },
  };

  const PRODUCTS = [
    {
      id: "bovi-start",
      cat: "bovi",
      code: "BOVI · V1",
      badgeStyle: "product-code--brown",
      pack: { fr: "Sacs 50 kg · Vrac", ar: "أكياس 50 كلغ · سائب", en: "50 kg Sacks · Bulk" },
      name: { fr: "BOVI Démarrage & Croissance (V1)", ar: "BOVI بداية ونمو العجول (V1)", en: "BOVI Starter & Grower (V1)" },
      target: {
        fr: "Veaux d'engraissement en post-sevrage et démarrage intensif (120–300 kg).",
        ar: "عجول التسمين بعد الفطام ومرحلة البداية والنمو السريع (120 – 300 كلغ).",
        en: "Post-weaning calves and early intensive fattening stage (120–300 kg).",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: "16 – 17 %",
      m2Label: { fr: "Présentation", ar: "الشكل", en: "Form" },
      m2Val: { fr: "Granulé 4 mm", ar: "حبيبات 4 ملم", en: "4 mm Pellet" },
      specs: {
        fr: [
          ["Filière cible", "Veaux d'engraissement — Démarrage & Croissance"],
          ["Agrément sanitaire", "ONSSA n° ALP.53.25.17 (Bir Jdid)"],
          ["Protéines brutes (indicatif)", "16 % à 17 %"],
          ["Complémentation", "Vitamines A, D3, E + oligo-éléments + tampons ruminaux"],
          ["Conditionnement", "Sacs 50 kg AKSAM ou vrac camion"],
        ],
        ar: [
          ["الفئة المستهدفة", "عجول التسمين — مرحلة البداية والنمو"],
          ["الاعتماد الصحي", "ONSSA رقم ALP.53.25.17 (بئر جديد)"],
          ["البروتين الخام (استرشادي)", "16% إلى 17%"],
          ["المكملات", "فيتامينات A, D3, E ومعادن ومنظمات الكرش"],
          ["التعبئة", "أكياس 50 كلغ AKSAM أو سائب بالشاحنة"],
        ],
        en: [
          ["Target segment", "Fattening calves — Starter & Grower phase"],
          ["Sanitary approval", "ONSSA ALP.53.25.17 (Bir Jdid)"],
          ["Crude protein (indicative)", "16% – 17%"],
          ["Supplementation", "Vitamins A, D3, E + trace minerals + rumen buffers"],
          ["Packaging", "50 kg AKSAM sacks or bulk truckload"],
        ],
      },
      advice: {
        fr: "Distribuer progressivement avec un fourrage fibreux propre (paille ou foin) et de l'eau fraîche à volonté. Fiche analytique AKSAM Lab disponible sur demande.",
        ar: "يُقدَّم تدريجياً مع علف خشن نظيف وماء نقي بشكل دائم. البطاقة التحليلية لمختبر AKSAM Lab متوفرة عند الطلب.",
        en: "Introduce gradually alongside clean fibrous forage and constant fresh water. Full AKSAM Lab analytical sheet available on request.",
      },
      selectVal: "Gamme BOVI (V1 / V3) — Bovins Engraissement",
    },
    {
      id: "bovi-finish",
      cat: "bovi",
      code: "BOVI · V3",
      badgeStyle: "product-code--brown",
      pack: { fr: "Sacs 50 kg · Vrac", ar: "أكياس 50 كلغ · سائب", en: "50 kg Sacks · Bulk" },
      name: { fr: "BOVI Finition Haute Énergie (V3)", ar: "BOVI إنهاء التسمين الممتاز (V3)", en: "BOVI High-Energy Finisher (V3)" },
      target: {
        fr: "Taurillons et bovins en finition pour un GMQ élevé et un rendement carcasse supérieur.",
        ar: "العجول في مرحلة إنهاء التسمين لرفع الوزن اليومي ومردودية اللحم.",
        en: "Young bulls in finishing stage targeting rapid daily gain and carcass yield.",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: "13,5 – 15 %",
      m2Label: { fr: "Objectif", ar: "الهدف", en: "Focus" },
      m2Val: { fr: "GMQ & Rendement", ar: "الوزن والمردودية", en: "ADG & Carcass" },
      specs: {
        fr: [
          ["Filière cible", "Bovins à l'engraissement — Finition (>300 kg)"],
          ["Agrément sanitaire", "ONSSA n° ALP.53.25.17"],
          ["Protéines brutes (indicatif)", "13,5 % à 15 %"],
          ["Sécurité digestive", "Tampons ruminaux anti-acidose intégrés"],
          ["Conditionnement", "Sacs 50 kg AKSAM ou vrac départ Bir Jdid"],
        ],
        ar: [
          ["الفئة المستهدفة", "عجول التسمين — مرحلة الإنهاء (+300 كلغ)"],
          ["الاعتماد الصحي", "ONSSA رقم ALP.53.25.17"],
          ["البروتين الخام (استرشادي)", "13.5% إلى 15%"],
          ["السلامة الهضمية", "مضادات الحموضة لتأمين صحة الكرش"],
          ["التعبئة", "أكياس 50 كلغ أو سائب انطلاقاً من بئر جديد"],
        ],
        en: [
          ["Target segment", "Beef cattle — Finishing stage (>300 kg)"],
          ["Sanitary approval", "ONSSA ALP.53.25.17"],
          ["Crude protein (indicative)", "13.5% – 15%"],
          ["Digestive safety", "Integrated rumen buffering agents"],
          ["Packaging", "50 kg sacks or bulk ex-works Bir Jdid"],
        ],
      },
      advice: {
        fr: "Ration recommandée de 5 à 8 kg/jour selon le poids vif et le fourrage de base. Compatible avec le complément minéral AKSAMIX™ Bovins.",
        ar: "الحصة التقديرية بين 5 و8 كلغ يومياً حسب الوزن الحي والأعلاف الخشنة. متكامل مع مكمل AKSAMIX™ لعجول التسمين.",
        en: "Typical intake of 5–8 kg/day depending on live weight and forage base. Pairs seamlessly with AKSAMIX™ Beef CMV.",
      },
      selectVal: "Gamme BOVI (V1 / V3) — Bovins Engraissement",
    },
    {
      id: "dairy-vlc",
      cat: "dairy",
      code: "VLC GHANI",
      badgeStyle: "product-code--forest",
      pack: { fr: "Sacs 50 kg · Vrac", ar: "أكياس 50 كلغ · سائب", en: "50 kg Sacks · Bulk" },
      name: { fr: "VLC GHANI — La Formule Complète", ar: "VLC GHANI — التركيبة الكاملة", en: "VLC GHANI — Complete Dairy" },
      target: {
        fr: "Vaches laitières en lactation : équilibre énergie-protéines pour un rendement régulier.",
        ar: "الأبقار الحلوب في فترة الإدرار: توازن طاقي وبروتيني لإنتاج حليب مستقر.",
        en: "Lactating dairy cows requiring balanced energy and protein for steady milk production.",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: "17 – 18 %",
      m2Label: { fr: "Gamme", ar: "التشكيلة", en: "Line" },
      m2Val: { fr: "Formule Complète", ar: "التركيبة الكاملة", en: "Complete Formula" },
      specs: {
        fr: [
          ["Produit officiel", "AKSAM VLC GHANI — Vaches Laitières"],
          ["Agrément sanitaire", "ONSSA n° ALP.53.25.17"],
          ["Protéines brutes (indicatif)", "17 % à 18 %"],
          ["Équilibre Ca / P", "Calibré pour la persistance laitière et la reproduction"],
          ["Conditionnement", "Sacs 50 kg ou vrac coopératives"],
        ],
        ar: [
          ["المنتج الرسمي", "AKSAM VLC GHANI — الأبقار الحلوب"],
          ["الاعتماد الصحي", "ONSSA رقم ALP.53.25.17"],
          ["البروتين الخام (استرشادي)", "17% إلى 18%"],
          ["التوازن المعدني", "مضبوط لاستمرارية إدرار الحليب والخصوبة"],
          ["التعبئة", "أكياس 50 كلغ أو سائب للتعاونيات"],
        ],
        en: [
          ["Official line", "AKSAM VLC GHANI — Dairy Cows"],
          ["Sanitary approval", "ONSSA ALP.53.25.17"],
          ["Crude protein (indicative)", "17% – 18%"],
          ["Ca / P balance", "Calibrated for lactation persistence & fertility"],
          ["Packaging", "50 kg sacks or bulk cooperative supply"],
        ],
      },
      advice: {
        fr: "Complète idéalement les rations d'ensilage de maïs, luzerne ou foin. Ajuster le dosage selon le niveau de production (litres/jour).",
        ar: "يكمّل بشكل مثالي عليقة سيلاج الذرة أو الفصة. يُعدّل حسب كمية إنتاج الحليب اليومية.",
        en: "Pairs cleanly with corn silage, alfalfa, or hay rations. Scale daily allowance to milk yield.",
      },
      selectVal: "Gamme VLC GHANI & V+Intaj — Vaches Laitières",
    },
    {
      id: "dairy-vintaj",
      cat: "dairy",
      code: "V+INTAJ",
      badgeStyle: "product-code--forest",
      pack: { fr: "Sacs 50 kg · Vrac", ar: "أكياس 50 كلغ · سائب", en: "50 kg Sacks · Bulk" },
      name: { fr: "V+Intaj (V Plus Intaj)", ar: "V+Intaj للأبقار عالية الإنتاج", en: "V+Intaj (V Plus Intaj)" },
      target: {
        fr: "Vaches laitières haute production en début et pic de lactation (>25 L/jour).",
        ar: "الأبقار الحلوب عالية الإدرار في بداية وذروة موسم الحلب (+25 لتر/يوم).",
        en: "High-producing dairy herds in early and peak lactation (>25 L/day).",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: "19 – 20 %",
      m2Label: { fr: "Focus", ar: "التركيز", en: "Focus" },
      m2Val: { fr: "Pic & Taux Lait", ar: "الذروة وجودة الحليب", en: "Peak & Solids" },
      specs: {
        fr: [
          ["Produit officiel", "AKSAM V Plus Intaj — Haute Production Laitière"],
          ["Agrément sanitaire", "ONSSA n° ALP.53.25.17"],
          ["Protéines brutes (indicatif)", "19 % à 20 % (protéines protégées)"],
          ["Soutien ruminal", "Levures, tampons & oligo-éléments hautement assimilables"],
          ["Conditionnement", "Sacs 50 kg ou vrac départ Bir Jdid"],
        ],
        ar: [
          ["المنتج الرسمي", "AKSAM V Plus Intaj — إنتاج حليب عالٍ"],
          ["الاعتماد الصحي", "ONSSA رقم ALP.53.25.17"],
          ["البروتين الخام (استرشادي)", "19% إلى 20%"],
          ["دعم الهضم", "خمائر ومنظمات الكرش ومعادن عالية الامتصاص"],
          ["التعبئة", "أكياس 50 كلغ أو سائب من بئر جديد"],
        ],
        en: [
          ["Official line", "AKSAM V Plus Intaj — High-Yield Dairy"],
          ["Sanitary approval", "ONSSA ALP.53.25.17"],
          ["Crude protein (indicative)", "19% – 20% with protected fraction"],
          ["Rumen support", "Yeast, buffers & high-bioavailability trace minerals"],
          ["Packaging", "50 kg sacks or bulk ex-works Bir Jdid"],
        ],
      },
      advice: {
        fr: "Conçu pour les étables modernes et coopératives recherchant un rendement élevé sans acidose subclinique.",
        ar: "مصمم للضيعات العصرية والتعاونيات الباحثة عن أعلى إنتاجية مع الحفاظ على سلامة القطيع.",
        en: "Engineered for modern dairy barns and cooperatives targeting peak output without subclinical acidosis.",
      },
      selectVal: "Gamme VLC GHANI & V+Intaj — Vaches Laitières",
    },
    {
      id: "ovin-aid",
      cat: "sheep",
      code: "AGNEAU AÏD · M1–M3",
      badgeStyle: "product-code--sage",
      pack: { fr: "Sacs 50 kg", ar: "أكياس 50 كلغ", en: "50 kg Sacks" },
      name: { fr: "Agneau Aïd & Engraissement (M1–M3)", ar: "خروف العيد وتسمين الأغنام (M1–M3)", en: "Agneau Aïd & Lamb Finisher (M1–M3)" },
      target: {
        fr: "Agneaux d'engraissement et préparation saisonnière pour une conformation remarquable.",
        ar: "تسمين الخرفان والتحضير للمواسم بجودة مميزة واستساغة عالية.",
        en: "Feedlot lambs and seasonal sheep preparation for prime conformation.",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: "15 – 16 %",
      m2Label: { fr: "Agrément", ar: "الاعتماد", en: "Approval" },
      m2Val: "ALP.53.25.17",
      specs: {
        fr: [
          ["Produit officiel", "AKSAM Agneau Aïd (خروف العيد) — Sac 50 kg"],
          ["Agrément sanitaire", "ONSSA n° ALP.53.25.17 (Cercle Bir Jdid – El Jadida)"],
          ["Protéines brutes (indicatif)", "15 % à 16 %"],
          ["Sécurité urinaire", "Équilibre minéral calibré anti-calculs urinaires"],
          ["Conditionnement", "Sacs 50 kg AKSAM"],
        ],
        ar: [
          ["المنتج الرسمي", "أكسام خروف العيد — كيس 50 كلغ"],
          ["الاعتماد الصحي", "ONSSA رقم ALP.53.25.17 (دائرة بئر جديد – الجديدة)"],
          ["البروتين الخام (استرشادي)", "15% إلى 16%"],
          ["السلامة المعدنية", "توازن مضبوط للوقاية من الحصى البولية"],
          ["التعبئة", "أكياس 50 كلغ أكسام"],
        ],
        en: [
          ["Official line", "AKSAM Agneau Aïd — 50 kg Sack"],
          ["Sanitary approval", "ONSSA ALP.53.25.17 (Bir Jdid – El Jadida)"],
          ["Crude protein (indicative)", "15% – 16%"],
          ["Urinary safety", "Balanced mineral profile against urinary calculi"],
          ["Packaging", "50 kg AKSAM sacks"],
        ],
      },
      advice: {
        fr: "Assurer une transition alimentaire progressive sur 10 jours lors de la mise en lot, avec paille propre et eau fraîche en permanence.",
        ar: "يُراعى التدرج الغذائي لمدة 10 أيام عند بداية التسمين مع توفير التبن النظيف والماء بشكل مستمر.",
        en: "Apply a 10-day ration transition on feedlot entry alongside clean straw and constant fresh water.",
      },
      selectVal: "Gamme Agneau Aïd, Brebis & Chèvre (M1–M3)",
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
      selectVal: "Gamme Agneau Aïd, Brebis & Chèvre (M1–M3)",
    },
    {
      id: "aksamix-cmv",
      cat: "cmv",
      code: "AKSAMIX™ CMV",
      badgeStyle: "product-code--forest",
      pack: { fr: "Sacs 40 kg · 4 Formules", ar: "أكياس 40 كلغ · 4 تركيبات", en: "40 kg Bags · 4 Formulas" },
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
          ["AKSAMIX™ Bovins Engraissement", "Sac rouge — Croissance osseuse, immunité & GMQ"],
          ["AKSAMIX™ Vaches Laitières", "Sac bleu — Fertilité, mamelle & pic de lactation"],
          ["AKSAMIX™ Ovins", "Sac ambre — Vitalité agneaux & sécurité métabolique"],
          ["AKSAMIX™ Spécialités", "Sac vert — Enrichi en vitamines & oligo-éléments multi-espèces"],
          ["Contrôle qualité", "Analysé et formulé par AKSAM Lab"],
        ],
        ar: [
          ["AKSAMIX™ عجول التسمين", "كيس أحمر — دعم النمو الهيكلي، المناعة وزيادة الوزن"],
          ["AKSAMIX™ الأبقار الحلوب", "كيس أزرق — الخصوبة، صحة الضرع وذروة الحليب"],
          ["AKSAMIX™ الأغنام", "كيس برتقالي — حيوية الخرفان والتوازن المعدني"],
          ["AKSAMIX™ التخصصات", "كيس أخضر — غني بالفيتامينات والمعادن لمختلف المواشي"],
          ["مراقبة الجودة", "تحليل وتطوير مختبر AKSAM Lab"],
        ],
        en: [
          ["AKSAMIX™ Beef Fattening", "Red bag — Skeletal growth, immunity & daily gain"],
          ["AKSAMIX™ Dairy Cows", "Blue bag — Fertility, udder health & peak lactation"],
          ["AKSAMIX™ Sheep", "Amber bag — Lamb vitality & metabolic balance"],
          ["AKSAMIX™ Specialties", "Green bag — Vitamin-rich multi-species mineral premix"],
          ["Quality control", "Tested and formulated by AKSAM Lab"],
        ],
      },
      advice: {
        fr: "Idéal pour les exploitations fabriquant leurs rations sur ferme ou souhaitant renforcer l'apport vitaminique et minéral du troupeau.",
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
      pack: { fr: "Blocs à lécher · Pro", ar: "أحجار اللحس · مهني", en: "Mineral Lick Blocks" },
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
          ["Filières cibles", "Vaches laitières, bovins à l'engraissement, ovins & caprins"],
          ["Apports clés", "Sel purifié, macro-éléments, oligo-éléments & vitamines"],
          ["Mode d'emploi", "Mettre à disposition en permanence près des abreuvoirs"],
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
        fr: "Complète idéalement les rations d'aliments composés AKSAM et stimule l'abreuvement et l'appétit du troupeau.",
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
      pack: { fr: "Vrac · Big-Bag · Sacs", ar: "سائب · Big-Bag · أكياس", en: "Bulk · Big-Bag · Sacks" },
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
      id: "g-plant-siam",
      cat: "plant",
      layout: "gallery-card--featured",
      src: "/images/gallery-plant-siam.jpg",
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
      id: "g-siam-team",
      cat: "siam",
      layout: "gallery-card--wide",
      src: "/images/gallery-siam-team.jpg",
      badge: { fr: "SIAM Meknès", ar: "معرض SIAM مكناس", en: "SIAM Meknes" },
      title: {
        fr: "L'Équipe AKSAM au Salon International de l'Agriculture",
        ar: "فريق أكسام بالملتقى الدولي للفلاحة بمكناس",
        en: "The AKSAM Team at SIAM Meknes",
      },
      caption: {
        fr: "Direction, ingénieurs et commerciaux réunis sur le stand AKSAM autour des gammes ovines, bovines et d'AKSAM Lab.",
        ar: "الإدارة والمهندسون والفريق التجاري مجتمعون برواق أكسام حول تشكيلات الأغنام والأبقار ومختبر AKSAM Lab.",
        en: "Management, nutritionists, and field sales representatives welcoming breeders at the AKSAM pavilion.",
      },
    },
    {
      id: "g-siam-lab",
      cat: "lab",
      layout: "",
      src: "/images/gallery-siam-lab.jpg",
      badge: { fr: "AKSAM Lab & CMV", ar: "مختبر AKSAM Lab", en: "AKSAM Lab & CMV" },
      title: {
        fr: "Espace AKSAMIX™ CMV & Analyses Laboratoire",
        ar: "تشكيلة AKSAMIX™ ومختبر التحاليل",
        en: "AKSAMIX™ CMV Showcase & Live Lab Bench",
      },
      caption: {
        fr: "Présentation des 4 formules AKSAMIX™ CMV aux côtés de notre banc d'analyses physico-chimiques et proche infrarouge (NIR).",
        ar: "عرض تركيبات AKSAMIX™ الأربع بجانب معدات التحليل الفيزيائي والكيميائي والأشعة تحت الحمراء (NIR).",
        en: "Showcasing all four AKSAMIX™ CMV lines alongside live physical-chemical and NIR infrared testing equipment.",
      },
    },
    {
      id: "g-siam-vlc",
      cat: "siam",
      layout: "",
      src: "/images/gallery-siam-vlc.jpg",
      badge: { fr: "Conseil Terrain", ar: "مواكبة الكساب", en: "Field Advisory" },
      title: {
        fr: "VLC GHANI, V+Intaj & Agneau Aïd au SIAM",
        ar: "لقاءات مع الكسابين حول VLC GHANI وخروف العيد",
        en: "Breeder Consultations — VLC GHANI & Agneau Aïd",
      },
      caption: {
        fr: "Échanges techniques directs avec les éleveurs autour des formules complètes VLC GHANI, V+Intaj et Agneau Aïd (ONSSA ALP.53.25.17).",
        ar: "حوارات تقنية مباشرة مع الكسابين حول التركيبة الكاملة VLC GHANI، V+Intaj وخروف العيد.",
        en: "Direct technical consultations with breeders featuring VLC GHANI, V+Intaj, and Agneau Aïd complete formulas.",
      },
    },
    {
      id: "g-siam-leaders",
      cat: "siam",
      layout: "",
      src: "/images/gallery-siam-leaders.jpg",
      badge: { fr: "Direction & Équipe", ar: "الإدارة والفريق", en: "Leadership" },
      title: {
        fr: "Proximité Éleveurs — Votre réussite, Notre objectif",
        ar: "روح الفريق — نجاحكم، هدفنا",
        en: "Leadership & Field Team — Your Success, Our Objective",
      },
      caption: {
        fr: "Notre force commerciale mobilisée sur le terrain et lors des rendez-vous agricoles majeurs du Royaume.",
        ar: "تعبئة شاملة لإدارة وفريق أكسام لمواكبة الفلاحين والتعاونيات في كبرى المواعيد الفلاحية.",
        en: "AKSAM leadership and regional sales specialists serving farms and agricultural cooperatives across Morocco.",
      },
    },
    {
      id: "g-silos-arch",
      cat: "plant",
      layout: "",
      src: "/images/hero-plant.jpg",
      badge: { fr: "Silos Bir Jdid", ar: "صوامع بئر جديد", en: "Bir Jdid Silos" },
      title: {
        fr: "Batterie de Silos & Tour de Granulation",
        ar: "بطارية الصوامع وبرج التصنيع ببئر جديد",
        en: "Ventilated Grain Silo Battery & Mill Tower",
      },
      caption: {
        fr: "Stockage ventilé grande capacité et lignes automatisées sur l'axe stratégique Casablanca – Jorf Lasfar (RP 3475).",
        ar: "تخزين مهوّى بسعة كبيرة وخطوط إنتاج أوتوماتيكية على المحور الاستراتيجي الدار البيضاء – الجرف الأصفر.",
        en: "High-capacity ventilated grain storage and automated milling on the Casablanca – Jorf Lasfar axis (RP 3475).",
      },
    },
    {
      id: "g-bovi-farm",
      cat: "farms",
      layout: "",
      src: "/images/bovi-cattle.jpg",
      badge: { fr: "Filière Bovins", ar: "عجول التسمين", en: "Beef Cattle" },
      title: {
        fr: "Ateliers d'Engraissement — Gamme BOVI",
        ar: "وحدات تسمين العجول — تشكيلة BOVI",
        en: "Commercial Cattle Feedlots — BOVI Line",
      },
      caption: {
        fr: "Granulés haute tenue conçus pour maximiser le gain moyen quotidien et l'homogénéité des lots d'engraissement.",
        ar: "حبيبات متماسكة مصممة لرفع معدل زيادة الوزن اليومي وتجانس قطيع التسمين.",
        en: "High-durability pellets engineered for rapid daily gain and feedlot uniformity.",
      },
    },
    {
      id: "g-dairy-farm",
      cat: "farms",
      layout: "",
      src: "/images/dairy-farm.jpg",
      badge: { fr: "Filière Laitière", ar: "الأبقار الحلوب", en: "Dairy Herds" },
      title: {
        fr: "Élevages Laitiers Modernes — VLC GHANI & V+Intaj",
        ar: "ضيعات الأبقار الحلوب — VLC GHANI و V+Intaj",
        en: "Modern Dairy Farms — VLC GHANI & V+Intaj",
      },
      caption: {
        fr: "Accompagnement nutritionnel des troupeaux Holstein et coopératives laitières de la Chaouia–Doukkala.",
        ar: "مواكبة غذائية لضيعات الأبقار الحلوب والتعاونيات الفلاحية بحوض الشاوية – دكالة.",
        en: "Nutritional support for modern Holstein barns and dairy cooperatives across Chaouia–Doukkala.",
      },
    },
  ];

  // ------------------------------------------------------------------------
  // 3.5 Phase-by-Phase Feeding Programs Data
  // ------------------------------------------------------------------------
  const FEEDING_PROGRAMS = {
    bovi: {
      fr: [
        { step: "PHASE 01 · 120 – 250 KG", stage: "Démarrage & Post-Sevrage", feed: "BOVI Démarrage (V1)", ration: "~3 à 5 kg / tête / jour", notes: "Granulé 4 mm + paille ou foin propre à volonté + AKSAMIX™ Bovins 40 kg." },
        { step: "PHASE 02 · 250 – 350 KG", stage: "Croissance Squelettique", feed: "BOVI Croissance (V1)", ration: "~5 à 7 kg / tête / jour", notes: "Transition douce pour développer la charpente musculaire, eau fraîche et bloc à lécher." },
        { step: "PHASE 03 · > 350 KG", stage: "Finition Haute Énergie", feed: "BOVI Finition (V3)", ration: "~7 à 9 kg / tête / jour", notes: "Haute densité énergétique maïs + tampons anti-acidose pour maximiser le rendement carcasse." },
      ],
      ar: [
        { step: "المرحلة 01 · 120 – 250 كلغ", stage: "البداية وما بعد الفطام", feed: "BOVI بداية (V1)", ration: "حوالي 3 إلى 5 كلغ / رأس / يوم", notes: "حبيبات 4 ملم مع تبن أو فصة نظيفة + مكمل AKSAMIX™ لعجول التسمين 40 كلغ." },
        { step: "المرحلة 02 · 250 – 350 كلغ", stage: "النمو وبناء الهيكل", feed: "BOVI نمو (V1)", ration: "حوالي 5 إلى 7 كلغ / رأس / يوم", notes: "تدرج متوازن لتطوير الكتلة العضلية مع ماء نقي وحجر اللحس المعدني." },
        { step: "المرحلة 03 · +350 كلغ", stage: "إنهاء التسمين الممتاز", feed: "BOVI إنهاء (V3)", ration: "حوالي 7 إلى 9 كلغ / رأس / يوم", notes: "طاقة عالية بالذرة الصفراء ومنظمات الكرش لتحقيق أفضل مردودية في اللحم." },
      ],
      en: [
        { step: "PHASE 01 · 120 – 250 KG", stage: "Starter & Post-Weaning", feed: "BOVI Starter (V1)", ration: "~3 to 5 kg / head / day", notes: "4 mm pellets + clean dry forage + 40 kg AKSAMIX™ Beef CMV." },
        { step: "PHASE 02 · 250 – 350 KG", stage: "Frame & Lean Growth", feed: "BOVI Grower (V1)", ration: "~5 to 7 kg / head / day", notes: "Smooth intake ramp for skeletal growth with constant fresh water & lick block." },
        { step: "PHASE 03 · > 350 KG", stage: "High-Energy Finishing", feed: "BOVI Finisher (V3)", ration: "~7 to 9 kg / head / day", notes: "High corn-energy density + rumen buffers for top carcass yield and grade." },
      ],
    },
    dairy: {
      fr: [
        { step: "PHASE 01 · TARISSEMENT", stage: "Préparation Vêlage", feed: "Ration Tarie + AKSAMIX™ Lait", ration: "~2 à 3 kg / vache / jour", notes: "Sécurise la mise bas, prépare la papille ruminale et prévient la fièvre de lait." },
        { step: "PHASE 02 · PIC (> 25 L/J)", stage: "Début & Pic de Lactation", feed: "V+Intaj (V Plus Intaj)", ration: "~7 à 10 kg / vache / jour", notes: "Protéines protégées, énergie concentrée et levures pour soutenir le pic sans amaigrissement." },
        { step: "PHASE 03 · PERSISTANCE", stage: "Milieu & Fin de Lactation", feed: "VLC GHANI — Formule Complète", ration: "~5 à 7 kg / vache / jour", notes: "Maintien durable des taux protéique et butyreux (« خدم وأنت مرتاح ») + bloc minéral." },
      ],
      ar: [
        { step: "المرحلة 01 · فترة الجفاف", stage: "التحضير للولادة", feed: "عليقة متوازنة + AKSAMIX™ حلوب", ration: "حوالي 2 إلى 3 كلغ / بقرة / يوم", notes: "تهيئة الكرش للولادة والوقاية من نقص الكالسيوم بعد الوضع." },
        { step: "المرحلة 02 · الذروة (+25 لتر/يوم)", stage: "بداية وذروة الإدرار", feed: "V+Intaj (V Plus Intaj)", ration: "حوالي 7 إلى 10 كلغ / بقرة / يوم", notes: "بروتينات محمية وطاقة عالية وخمائر لدعم أعلى إنتاج حليب مع الحفاظ على وزن البقرة." },
        { step: "المرحلة 03 · الاستمرارية", stage: "منتصف ونهاية الإدرار", feed: "VLC GHANI — التركيبة الكاملة", ration: "حوالي 5 إلى 7 كلغ / بقرة / يوم", notes: "استقرار كمية وجودة الحليب (« خدم وأنت مرتاح ») مع حجر اللحس المعدني." },
      ],
      en: [
        { step: "PHASE 01 · DRY PERIOD", stage: "Close-Up & Calving Prep", feed: "Transition Ration + AKSAMIX™ Dairy", ration: "~2 to 3 kg / cow / day", notes: "Primes rumen papillae for calving and supports mineral balance against milk fever." },
        { step: "PHASE 02 · PEAK (> 25 L/DAY)", stage: "Early & Peak Lactation", feed: "V+Intaj (V Plus Intaj)", ration: "~7 to 10 kg / cow / day", notes: "Rumen-protected protein, dense energy, and yeast supporting peak yield and fertility." },
        { step: "PHASE 03 · PERSISTENCE", stage: "Mid & Late Lactation", feed: "VLC GHANI — Complete Formula", ration: "~5 to 7 kg / cow / day", notes: "Sustains milk solids and steady herd output alongside free-choice mineral lick blocks." },
      ],
    },
    sheep: {
      fr: [
        { step: "PHASE 01 · 15 – 25 KG", stage: "Transition & Démarrage", feed: "Formule M1", ration: "~0,4 à 0,7 kg / tête / jour", notes: "Introduction progressive sur 10 jours + foin/paille propre et eau tempérée." },
        { step: "PHASE 02 · > 25 KG", stage: "Engraissement & Finition", feed: "Agneau Aïd (M2 / M3)", ration: "~0,8 à 1,4 kg / tête / jour", notes: "Granulé appétent à équilibre minéral anti-calculs urinaires + AKSAMIX™ Ovins 40 kg." },
        { step: "PHASE 03 · REPRODUCTION", stage: "Brebis & Chèvres", feed: "Gamme Brebis & Chèvre", ration: "~0,6 à 1,2 kg / tête / jour", notes: "Soutient la gestation gémellaire, le colostrum et la production laitière caprine/ovine." },
      ],
      ar: [
        { step: "المرحلة 01 · 15 – 25 كلغ", stage: "التدرج وبداية التسمين", feed: "تركيبة M1", ration: "حوالي 0.4 إلى 0.7 كلغ / رأس / يوم", notes: "تدرج غذائي على مدى 10 أيام مع التبن النظيف والماء الدائم." },
        { step: "المرحلة 02 · +25 كلغ", stage: "التسمين والإنهاء", feed: "خروف العيد (M2 / M3)", ration: "حوالي 0.8 إلى 1.4 كلغ / رأس / يوم", notes: "حبيبات عالية الاستساغة ومضبوطة للوقاية من الحصى البولية + AKSAMIX™ أغنام 40 كلغ." },
        { step: "المرحلة 03 · التوالد والحليب", stage: "النعاج والماعز", feed: "أعلاف النعاج والماعز", ration: "حوالي 0.6 إلى 1.2 كلغ / رأس / يوم", notes: "دعم الحمل التوأمي، جودة اللّبأ وإدرار الحليب للنعاج والماعز." },
      ],
      en: [
        { step: "PHASE 01 · 15 – 25 KG", stage: "Transition & Starter", feed: "Formula M1", ration: "~0.4 to 0.7 kg / head / day", notes: "10-day gradual step-up paired with clean straw/hay and constant fresh water." },
        { step: "PHASE 02 · > 25 KG", stage: "Fattening & Finishing", feed: "Agneau Aïd (M2 / M3)", ration: "~0.8 to 1.4 kg / head / day", notes: "Palatable pellets with urinary mineral safety + 40 kg AKSAMIX™ Sheep CMV." },
        { step: "PHASE 03 · BREEDING", stage: "Ewes & Goats", feed: "Ewe & Goat Line", ration: "~0.6 to 1.2 kg / head / day", notes: "Supports late-gestation energy, strong lambs/kids, and steady dairy output." },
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
      selectVal: "Gamme BOVI (V1 / V3) — Bovins Engraissement",
      defaultCount: 80,
      min: 10,
      max: 1000,
    },
    dairy: {
      kgPerDay: 7.5,
      rec: { fr: "VLC GHANI / V+Intaj + AKSAMIX™ Lait", ar: "VLC GHANI / V+Intaj + مكمل الحليب", en: "VLC GHANI / V+Intaj + Dairy CMV" },
      selectVal: "Gamme VLC GHANI & V+Intaj — Vaches Laitières",
      defaultCount: 60,
      min: 10,
      max: 800,
    },
    sheep: {
      kgPerDay: 1.1,
      rec: { fr: "Agneau Aïd (M1–M3) + AKSAMIX™ 40 kg", ar: "خروف العيد (M1–M3) + مكمل AKSAMIX™ 40 كلغ", en: "Agneau Aïd (M1–M3) + 40 kg AKSAMIX™" },
      selectVal: "Gamme Agneau Aïd, Brebis & Chèvre (M1–M3)",
      defaultCount: 250,
      min: 20,
      max: 2000,
    },
    reseller: {
      isWeeklySacks: true,
      rec: { fr: "Mix Revendeur (BOVI, VLC GHANI, Agneau Aïd & AKSAMIX™)", ar: "تشكيلة موزعين (BOVI، VLC GHANI، خروف العيد وAKSAMIX™)", en: "Dealer Mix (BOVI, VLC GHANI, Agneau Aïd & AKSAMIX™)" },
      selectVal: "Gamme BOVI (V1 / V3) — Bovins Engraissement",
      defaultCount: 120,
      min: 20,
      max: 1500,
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
  // 5. Hero Media Reveal
  // ------------------------------------------------------------------------
  const heroMedia = document.getElementById("heroMedia");
  if (heroMedia) {
    const showHero = () => heroMedia.classList.add("is-loaded");
    if (heroMedia.complete) {
      showHero();
    } else {
      heroMedia.addEventListener("load", showHero, { once: true });
      setTimeout(showHero, 400);
    }
  }

  // ------------------------------------------------------------------------
  // 6. Sliding Nav Pill & Scroll Spy (RTL-safe)
  // ------------------------------------------------------------------------
  const siteHeader = document.getElementById("siteHeader");
  const desktopNav = document.getElementById("desktopNav");
  const navSlider = document.getElementById("navSlider");
  const navLinks = desktopNav ? Array.from(desktopNav.querySelectorAll(".nav-link")) : [];

  function positionNavSlider(targetEl, instant = false) {
    if (!desktopNav || !navSlider || !targetEl) return;
    if (window.getComputedStyle(desktopNav).display === "none") return;
    const navRect = desktopNav.getBoundingClientRect();
    const linkRect = targetEl.getBoundingClientRect();
    const leftPx = linkRect.left - navRect.left - desktopNav.clientLeft;
    if (instant) {
      navSlider.style.transition = "none";
    }
    navSlider.style.left = `${leftPx}px`;
    navSlider.style.width = `${linkRect.width}px`;
    if (instant) {
      void navSlider.offsetWidth;
      navSlider.style.transition = "";
    }
  }

  function setActiveNav(el, instant = false) {
    navLinks.forEach((l) => l.classList.toggle("is-active", l === el));
    positionNavSlider(el, instant);
  }

  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      if (desktopNav) desktopNav.classList.add("is-sliding");
      navLinks.forEach((l) => l.classList.toggle("is-hovered", l === link));
      positionNavSlider(link, false);
    });
    link.addEventListener("click", () => {
      if (desktopNav) desktopNav.classList.remove("is-sliding");
      navLinks.forEach((l) => l.classList.remove("is-hovered"));
      setActiveNav(link, false);
    });
  });

  if (desktopNav) {
    desktopNav.addEventListener("mouseleave", () => {
      desktopNav.classList.remove("is-sliding");
      navLinks.forEach((l) => l.classList.remove("is-hovered"));
      const active = desktopNav.querySelector(".nav-link.is-active") || navLinks[0];
      positionNavSlider(active, false);
    });

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => {
        const active = desktopNav.querySelector(".nav-link.is-active") || navLinks[0];
        if (active) positionNavSlider(active, true);
      });
      ro.observe(desktopNav);
    }
  }

  window.addEventListener("resize", () => {
    const active = desktopNav && desktopNav.querySelector(".nav-link.is-active");
    if (active) positionNavSlider(active, true);
    if (window.innerWidth > 1180) closeMobileDrawer();
  });

  const trackedSections = ["accueil", "gammes", "calculateur", "usine", "galerie", "export"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateScrollEffects() {
    const sy = window.scrollY;
    if (siteHeader) siteHeader.classList.toggle("scrolled", sy > 48);

    if (
      heroMedia &&
      window.innerWidth > 900 &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      sy < window.innerHeight * 1.2
    ) {
      const drift = sy * 0.09;
      const flip = currentLang === "ar" ? "scaleX(-1) " : "";
      heroMedia.style.transform = `${flip}translate3d(0, ${drift}px, 0)`;
    }

    let activeId = "accueil";
    const probe = sy + window.innerHeight * 0.35;
    for (const sec of trackedSections) {
      if (sec.offsetTop <= probe) activeId = sec.id;
    }
    const matchingLink = navLinks.find((l) => l.getAttribute("href") === `#${activeId}`);
    if (matchingLink && !matchingLink.classList.contains("is-active")) {
      setActiveNav(matchingLink, false);
    }

    updateManifestoFill();
  }

  window.addEventListener("scroll", updateScrollEffects, { passive: true });

  // ------------------------------------------------------------------------
  // 7. Word-by-Word Scroll-Filled Manifesto
  // ------------------------------------------------------------------------
  const manifestoEl = document.getElementById("manifestoText");
  let manifestoWords = [];

  function buildManifestoSpans() {
    if (!manifestoEl) return;
    const text = t("manifesto.text");
    const tokens = text.split(/\s+/).filter(Boolean);
    manifestoEl.innerHTML = tokens
      .map((w) => `<span class="manifesto-word">${w}</span>`)
      .join(" ");
    manifestoWords = Array.from(manifestoEl.querySelectorAll(".manifesto-word"));
    updateManifestoFill();
  }

  function updateManifestoFill() {
    if (!manifestoEl || !manifestoWords.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      manifestoWords.forEach((w) => (w.style.color = "#FAF9F6"));
      return;
    }
    const rect = manifestoEl.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const start = vh * 0.88;
    const end = vh * 0.22;
    const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
    const total = manifestoWords.length;
    const litCursor = progress * (total + 3);

    manifestoWords.forEach((word, idx) => {
      const diff = litCursor - idx;
      if (diff >= 3) {
        word.style.color = "#FAF9F6";
      } else if (diff <= 0) {
        word.style.color = "#4E6655";
      } else {
        const ratio = diff / 3;
        const r = Math.round(78 + (250 - 78) * ratio);
        const g = Math.round(102 + (249 - 102) * ratio);
        const b = Math.round(85 + (246 - 85) * ratio);
        word.style.color = `rgb(${r}, ${g}, ${b})`;
      }
    });
  }

  // ------------------------------------------------------------------------
  // 8. Mobile Drawer
  // ------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileDrawerClose = document.getElementById("mobileDrawerClose");

  function openMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("nav-open");
    if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "true");
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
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
      <article class="product-card">
        <div>
          <div class="product-top">
            <span class="product-code ${p.badgeStyle || ""}">${p.code}</span>
            <span class="product-pack">${localized(p.pack)}</span>
          </div>
          <h3 class="product-name">${localized(p.name)}</h3>
          <p class="product-target">${localized(p.target)}</p>
        </div>

        <div class="product-metrics">
          <div class="metric-item">
            <span>${localized(p.m1Label)}</span>
            <strong>${localized(p.m1Val)}</strong>
          </div>
          <div class="metric-item">
            <span>${localized(p.m2Label)}</span>
            <strong>${localized(p.m2Val)}</strong>
          </div>
        </div>

        <div class="product-actions">
          <button type="button" class="link-btn" data-open-spec="${p.id}">
            <span>${t("ui.sheetBtn")}</span>
            <span aria-hidden="true">↗</span>
          </button>
          <button type="button" class="link-btn link-btn--accent" data-quote-product="${p.id}">
            <span>${t("ui.quoteBtn")}</span>
            <span aria-hidden="true">→</span>
          </button>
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
        if (prod) prefillQuoteForm(prod.selectVal, "", localized(prod.name));
      });
    });
  }

  document.querySelectorAll("#productFilters .filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentFilter = tab.dataset.filter;
      document.querySelectorAll("#productFilters .filter-tab").forEach((b) => {
        const active = b === tab;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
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
        (ph) => `
      <div class="phase-card">
        <div>
          <div class="phase-step">${ph.step}</div>
          <h4 class="phase-stage">${ph.stage}</h4>
          <span class="phase-feed">${ph.feed}</span>
          <div class="phase-ration">${ph.ration}</div>
        </div>
        <p class="phase-notes">${ph.notes}</p>
      </div>`
      )
      .join("");
  }

  document.querySelectorAll("#programTabs .prog-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentProgram = tab.dataset.prog;
      document.querySelectorAll("#programTabs .prog-tab").forEach((b) => {
        const active = b === tab;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderPrograms();
    });
  });

  const programQuoteBtn = document.getElementById("programQuoteBtn");
  if (programQuoteBtn) {
    programQuoteBtn.addEventListener("click", () => {
      prefillQuoteForm(
        "Visite Technique sur Ferme — AKSAM Lab",
        "",
        `Demande d'adaptation du programme alimentaire (${currentProgram.toUpperCase()}) avec AKSAM Lab`,
        "Éleveur / Exploitation agricole"
      );
    });
  }

  const labServicesCta = document.getElementById("labServicesCta");
  if (labServicesCta) {
    labServicesCta.addEventListener("click", () => {
      prefillQuoteForm(
        "Visite Technique sur Ferme — AKSAM Lab",
        "",
        "Demande d'analyse fourrage NIR ou visite technique AKSAM Lab",
        "Éleveur / Exploitation agricole"
      );
    });
  }

  const careersFooterLink = document.getElementById("careersFooterLink");
  if (careersFooterLink) {
    careersFooterLink.addEventListener("click", (e) => {
      e.preventDefault();
      prefillQuoteForm(
        "Visite Technique sur Ferme — AKSAM Lab",
        "",
        "Candidature spontanée — Poste souhaité et parcours :",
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
        const spanClass = currentGalleryFilter === "all" ? item.layout : "gallery-card--wide";
        return `
      <button type="button" class="gallery-card ${spanClass}" data-gallery-idx="${idx}" aria-label="${localized(item.title)}">
        <img src="${item.src}" alt="${localized(item.title)}" loading="lazy" />
        <span class="gallery-card-scrim">
          <span class="gallery-card-top">
            <span class="gallery-badge">${localized(item.badge)}</span>
            <span class="gallery-expand-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M6 2H2V6M10 2H14V6M6 14H2V10M10 14H14V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </span>
          <span>
            <span class="gallery-card-title" style="display:block;">${localized(item.title)}</span>
            <span class="gallery-card-sub" style="display:block;">${localized(item.caption)}</span>
          </span>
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
    lightboxModal.classList.add("is-open");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("is-open");
    lightboxModal.setAttribute("aria-hidden", "true");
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
      document.querySelectorAll("#galleryFilters .filter-tab").forEach((b) => {
        const active = b === tab;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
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
      modalCode.textContent = prod.code;
      modalCode.className = `product-code ${prod.badgeStyle || ""}`;
    }
    if (modalTitle) modalTitle.textContent = localized(prod.name);
    if (modalTarget) modalTarget.textContent = localized(prod.target);
    const rows = prod.specs[currentLang] || prod.specs.fr;
    if (modalSpecTable) {
      modalSpecTable.innerHTML = rows
        .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
        .join("");
    }
    if (modalAdvice) modalAdvice.textContent = localized(prod.advice);
    specModal.classList.add("is-open");
    specModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeSpecModal() {
    if (!specModal) return;
    specModal.classList.remove("is-open");
    specModal.setAttribute("aria-hidden", "true");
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
        prefillQuoteForm(p.selectVal, "", localized(p.name));
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSpecModal();
      closeLightbox();
      closeMobileDrawer();
    } else if (lightboxModal && lightboxModal.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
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

  function updateCalculator() {
    const cfg = CALC_SPECIES[calcState.species];
    let totalKg = 0;
    let dailyKg = 0;

    if (cfg.isWeeklySacks) {
      const weeks = calcState.days / 7;
      totalKg = calcState.count * 50 * weeks;
      dailyKg = Math.round(totalKg / calcState.days);
      if (calcCountLabel) calcCountLabel.textContent = t("calc.step2Reseller");
      if (calcCountHint) calcCountHint.textContent = `${calcState.count} ${t("ui.sacksPerWeek")}`;
    } else {
      dailyKg = Math.round(calcState.count * cfg.kgPerDay);
      totalKg = dailyKg * calcState.days;
      if (calcCountLabel) calcCountLabel.textContent = t("calc.step2");
      if (calcCountHint) calcCountHint.textContent = `${calcState.count} ${t("ui.heads")}`;
    }

    const tons = totalKg / 1000;
    const sacks = Math.ceil(totalKg / 50);
    const locale = currentLang === "en" ? "en-US" : "fr-FR";

    if (calcTons) {
      calcTons.textContent = `${tons.toLocaleString(locale, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })} T`;
    }
    if (calcSacks) calcSacks.textContent = `${sacks.toLocaleString(locale)} ${t("ui.sacks")}`;
    if (calcDaily) calcDaily.textContent = `${dailyKg.toLocaleString(locale)} kg / j`;
    if (calcRecommended) calcRecommended.textContent = `${t("ui.recPrefix")}${localized(cfg.rec)}`;
  }

  document.querySelectorAll("#calcSpeciesGrid .species-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      calcState.species = btn.dataset.species;
      const cfg = CALC_SPECIES[calcState.species];
      calcState.count = cfg.defaultCount;
      if (calcRange) {
        calcRange.min = String(cfg.min);
        calcRange.max = String(cfg.max);
        calcRange.value = String(cfg.defaultCount);
      }
      if (calcNumber) calcNumber.value = String(cfg.defaultCount);
      document
        .querySelectorAll("#calcSpeciesGrid .species-btn")
        .forEach((b) => b.classList.toggle("is-active", b === btn));
      updateCalculator();
    });
  });

  if (calcRange) {
    calcRange.addEventListener("input", () => {
      calcState.count = Number(calcRange.value) || 10;
      if (calcNumber) calcNumber.value = String(calcState.count);
      updateCalculator();
    });
  }

  if (calcNumber) {
    calcNumber.addEventListener("input", () => {
      const val = Math.max(5, Math.min(5000, Number(calcNumber.value) || 10));
      calcState.count = val;
      if (calcRange) calcRange.value = String(Math.min(Number(calcRange.max), val));
      updateCalculator();
    });
  }

  document.querySelectorAll("#calcCycles .cycle-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      calcState.days = Number(pill.dataset.days) || 30;
      document
        .querySelectorAll("#calcCycles .cycle-pill")
        .forEach((p) => p.classList.toggle("is-active", p === pill));
      updateCalculator();
    });
  });

  function prefillQuoteForm(selectVal, tonnageText, noteProduct, forceRole) {
    const fProduct = document.getElementById("fProduct");
    const fTonnage = document.getElementById("fTonnage");
    const fMessage = document.getElementById("fMessage");
    const fRole = document.getElementById("fRole");

    if (fProduct && selectVal) fProduct.value = selectVal;
    if (fTonnage && tonnageText) fTonnage.value = tonnageText;
    if (fRole && forceRole) fRole.value = forceRole;
    if (fMessage && noteProduct) {
      fMessage.value = `Demande d'informations / tarif usine pour : ${noteProduct}`;
    }

    const contactSec = document.getElementById("contact");
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const fName = document.getElementById("fName");
        if (fName) fName.focus({ preventScroll: true });
      }, 500);
    }
  }

  if (calcApplyBtn) {
    calcApplyBtn.addEventListener("click", () => {
      const cfg = CALC_SPECIES[calcState.species];
      const tonsStr = calcTons ? calcTons.textContent : "";
      const sacksStr = calcSacks ? calcSacks.textContent : "";
      const roleVal =
        calcState.species === "reseller"
          ? "Revendeur / Distributeur"
          : "Éleveur / Exploitation agricole";
      prefillQuoteForm(
        cfg.selectVal,
        `${tonsStr} (${sacksStr}) — ${calcState.days} jours`,
        localized(cfg.rec),
        roleVal
      );
    });
  }

  const exportCtaBtn = document.getElementById("exportCtaBtn");
  if (exportCtaBtn) {
    exportCtaBtn.addEventListener("click", () => {
      prefillQuoteForm(
        "Partenariat Export / Grands Comptes",
        "",
        "Demande Export / Grands Comptes",
        "Partenaire Export / International"
      );
    });
  }

  const distributorCtaBtn = document.getElementById("distributorCtaBtn");
  if (distributorCtaBtn) {
    distributorCtaBtn.addEventListener("click", () => {
      prefillQuoteForm(
        "Demande d'Agrément Distributeur Régional",
        "",
        "Demande de distribution agréée / point de vente officiel dans ma région",
        "Revendeur / Distributeur"
      );
    });
  }

  const labVisitCtaBtn = document.getElementById("labVisitCtaBtn");
  if (labVisitCtaBtn) {
    labVisitCtaBtn.addEventListener("click", () => {
      prefillQuoteForm(
        "Visite Technique sur Ferme — AKSAM Lab",
        "",
        "Demande de visite technique nutritionniste AKSAM Lab sur mon exploitation",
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

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(inquiryForm).entries());
      data.lang = currentLang;

      if (!String(data.name || "").trim() || !String(data.phone || "").trim()) {
        if (formFeedback) {
          formFeedback.className = "form-feedback is-visible is-error";
          feedbackTitle.textContent = "!";
          feedbackText.textContent = t("ui.formErrRequired");
          feedbackWaLink.style.display = "none";
        }
        return;
      }

      if (formSubmitBtn) formSubmitBtn.disabled = true;

      try {
        const res = await fetch("/api/inquiry", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(data),
        });
        const payload = await res.json();

        if (!res.ok || !payload.ok) {
          throw new Error(payload.error || "Request failed");
        }

        formFeedback.className = "form-feedback is-visible";
        feedbackTitle.textContent = `${t("ui.formSuccessTitle")} — ${payload.referenceId}`;
        feedbackText.textContent = t("ui.formSuccessText");
        if (payload.whatsappUrl) {
          feedbackWaLink.href = payload.whatsappUrl;
          feedbackWaLink.style.display = "inline-flex";
        }
        inquiryForm.reset();
      } catch {
        formFeedback.className = "form-feedback is-visible is-error";
        feedbackTitle.textContent = "Info";
        feedbackText.textContent = t("ui.formErrServer");
        feedbackWaLink.style.display = "none";
      } finally {
        if (formSubmitBtn) formSubmitBtn.disabled = false;
      }
    });
  }

  // ------------------------------------------------------------------------
  // 14. Reveal Observer & Count-up Stats
  // ------------------------------------------------------------------------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count) || 0;
      const suffix = el.dataset.suffix || "";
      const duration = 1100;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // ------------------------------------------------------------------------
  // 15. Language Switcher (FR / AR RTL / EN)
  // ------------------------------------------------------------------------
  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : "fr";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (key === "manifesto.text") return;
      const translated = t(key);
      if (translated) el.textContent = translated;
    });

    buildManifestoSpans();
    renderSpotlight();
    renderProducts();
    renderPrograms();
    renderGallery();
    updateCalculator();
    if (lightboxModal && lightboxModal.classList.contains("is-open")) {
      updateLightboxView();
    }

    const syncSlider = () => {
      const active = desktopNav && desktopNav.querySelector(".nav-link.is-active");
      if (active) positionNavSlider(active, true);
    };
    syncSlider();
    requestAnimationFrame(syncSlider);
    setTimeout(syncSlider, 120);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncSlider);
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Initial mount
  applyLanguage("fr");
  requestAnimationFrame(() => {
    const active = desktopNav && desktopNav.querySelector(".nav-link.is-active");
    if (active) positionNavSlider(active, true);
    updateScrollEffects();
  });
})();
