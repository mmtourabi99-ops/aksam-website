/* ==========================================================================
   AKSAM (Alf Kessab Al Maghreb) — Interactive Logic & Trilingual Engine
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
      "nav.export": "Export",
      "nav.cta": "Devis B2B",
      "hero.eyebrow": "BIR JDID · MAROC · EST. 2009",
      "hero.line1": "NUTRITION",
      "hero.line2": "ANIMALE DE",
      "hero.line3": "PRÉCISION.",
      "hero.sub": "Fabrication industrielle d'aliments composés pour ruminants, volailles et équins, et négoce de céréales au cœur de l'axe Chaouia–Doukkala.",
      "hero.ctaPrimary": "Demander un Devis B2B",
      "hero.ctaSecondary": "Estimer mon Tonnage",
      "hero.stat1": "Années d'expertise industrielle en nutrition animale",
      "hero.stat2": "Silos de stockage grande capacité · Site Bir Jdid",
      "hero.status": "Enlèvement Usine · Lun–Sam 08h00–17h00",
      "hero.plateBadge": "Gamme BOVI",
      "ticker.scroll": "EXPLORER NOS GAMMES",
      "ticker.axis": "CASABLANCA · BIR JDID · JORF LASFAR",
      "manifesto.text": "Nous formulons des aliments composés avec la rigueur d'un industriel et l'exigence de l'éleveur marocain. Chaque tonne produite à Bir Jdid transforme des céréales sélectionnées en croissance mesurable, rendement laitier durable et rentabilité réelle sur le terrain.",
      "manifesto.subStrong": "De la sélection portuaire jusqu'à l'auge.",
      "manifesto.subMuted": " Conçu pour les exploitations modernes, les coopératives et les revendeurs exigeants.",
      "quality.caption": "Contrôle matières premières · Maïs, Orge, Soja & Granulés",
      "quality.p1Title": "Approvisionnement Bi-Portuaire Maîtrisé",
      "quality.p1Desc": "Implantée entre les ports de Casablanca et de Jorf Lasfar, notre unité sécurise l'importation directe de maïs jaune, tourteau de soja, orge et compléments nutritionnels avec un stockage haute capacité en silos ventilés.",
      "quality.p2Title": "Formulation Précision & Granulation Homogène",
      "quality.p2Desc": "Chaque formule — de l'engraissement bovin BOVI à la vache laitière haute production — est calibrée pour maximiser l'indice de consommation, l'appétence et la stabilité digestive du cheptel.",
      "quality.p3Title": "Discipline Sanitaire & Fiabilité Commerciale",
      "quality.p3Desc": "Production alignée sur le cadre sanitaire ONSSA, traçabilité des lots, et solidité financière reconnue dans les échanges B2B (référencement Coface Quality Label).",
      "products.kicker": "GAMMES & FICHES TECHNIQUES",
      "products.title": "Des formulations calibrées pour chaque filière d'élevage.",
      "products.lead": "Consultez nos gammes phares en sacs de 50 kg ou en vrac départ usine Bir Jdid, avec fiches techniques consultables et devis direct selon votre tonnage.",
      "filter.all": "Toutes les gammes",
      "filter.bovi": "Bovins · BOVI",
      "filter.dairy": "Vaches Laitières",
      "filter.sheep": "Ovins",
      "filter.poultry": "Volailles & Équins",
      "filter.cereals": "Négoce Céréales",
      "products.disclaimer": "* Les plages nutritionnelles présentées sont des repères techniques indicatifs. Les fiches analytiques complètes et formulations adaptées à vos fourrages sont fournies par notre équipe commerciale et technique sur demande.",
      "calc.kicker": "SIMULATEUR B2B",
      "calc.title": "Estimez votre besoin en tonnage avant de commander.",
      "calc.lead": "Dimensionnez rapidement vos volumes mensuels ou saisonniers en tonnes et sacs de 50 kg, puis transmettez le récapitulatif directement au bureau commercial AKSAM.",
      "calc.step1": "1. Type d'élevage ou profil acheteur",
      "calc.spBovi": "Bovins Engraissement",
      "calc.spBoviSub": "Gamme BOVI · ~6,5 kg / tête / j",
      "calc.spDairy": "Vaches Laitières",
      "calc.spDairySub": "Gamme Lait · ~7,5 kg / tête / j",
      "calc.spSheep": "Ovins Engraissement",
      "calc.spSheepSub": "Gamme Ovin · ~1,1 kg / tête / j",
      "calc.spReseller": "Revendeur / Dépôt",
      "calc.spResellerSub": "Commande palettes & camions complets",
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
      "calc.applyCta": "Pré-remplir mon Devis avec ce Tonnage",
      "plant.kicker": "INFRASTRUCTURE & CONFIANCE",
      "plant.title": "Ancrée à Bir Jdid, connectée aux ports et aux bassins d'élevage.",
      "plant.desc": "Notre site industriel sur la RP 3475 à Laghdira (Bir Jdid) combine une batterie de silos de grande capacité, une ligne de granulation dédiée et des entrepôts palettisés pour assurer des enlèvements fluides 6 jours sur 7.",
      "plant.p1": "~50 km Port de Casablanca",
      "plant.p2": "~60 km Port de Jorf Lasfar",
      "plant.p3": "Bassin Chaouia–Doukkala",
      "plant.c1Title": "Note Google Clients",
      "plant.c1Sub": "80 % d'avis 4 et 5 étoiles saluant la qualité agro-alimentaire et la fiabilité fournisseur.",
      "plant.c2Title": "Qualité & Solvabilité B2B",
      "plant.c2Sub": "Référencement Coface Quality Label et conformité au cadre réglementaire ONSSA.",
      "plant.c3Title": "Présence Nationale",
      "plant.c3Sub": "Exposant au Salon International de l'Agriculture au Maroc (Meknès).",
      "export.kicker": "EXPORT & GRANDS COMPTES",
      "export.title": "Un partenaire industriel prêt pour les coopératives et l'export africain.",
      "export.lead": "Au-delà du marché national, AKSAM accompagne les coopératives laitières, grands ateliers d'engraissement, appels d'offres institutionnels et importateurs d'Afrique de l'Ouest grâce à une logistique portuaire réactive.",
      "export.cta": "Contacter la Direction Export",
      "export.i1Title": "Corridor Export Casablanca & Jorf Lasfar",
      "export.i1Desc": "Expédition facilitée par conteneurs 20' et 40' ou lots palettisés vers les marchés d'Afrique de l'Ouest et partenaires régionaux.",
      "export.i2Title": "Conditionnement Flexible & Négoce Céréales",
      "export.i2Desc": "Livraison en sacs 50 kg, big-bags ou vrac pour les aliments composés ainsi que pour le négoce de céréales et légumineuses.",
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
      "form.region": "Région / Pays",
      "form.product": "Gamme souhaitée",
      "form.tonnage": "Volume estimé (Tonnes ou Sacs 50 kg)",
      "form.message": "Précisions (livraison, enlèvement usine, fiche technique...)",
      "form.note": "Votre demande génère une référence dédiée et un récapitulatif instantané pour WhatsApp.",
      "form.submit": "Envoyer la Demande",
      "form.waFollowup": "Ouvrir le récapitulatif sur WhatsApp",
      "footer.about": "Alf Kessab Al Maghreb S.A.R.L. — Fabrication d'aliments composés pour animaux et négoce de céréales depuis Bir Jdid, Maroc.",
      "footer.navHead": "Navigation",
      "footer.legalHead": "Coordonnées & Mentions",
      "footer.rights": "Nutrition Animale Industrielle · Bir Jdid, Maroc",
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
      "nav.export": "التصدير",
      "nav.cta": "طلب عرض ثمن",
      "hero.eyebrow": "بئر جديد · المغرب · منذ 2009",
      "hero.line1": "تغذية حيوانية",
      "hero.line2": "بمعايير صناعية",
      "hero.line3": "دقيقة.",
      "hero.sub": "تصنيع صناعي للأعلاف المركبة للأبقار، الأبقار الحلوب، الأغنام، الدواجن والخيول، وتجارة الحبوب بقلب محور الشاوية – دكالة.",
      "hero.ctaPrimary": "اطلب عرض ثمن مهني",
      "hero.ctaSecondary": "احسب حاجتك بالطن",
      "hero.stat1": "سنة من الخبرة الصناعية في التغذية الحيوانية",
      "hero.stat2": "صوامع تخزين كبرى · مصنع بئر جديد",
      "hero.status": "التسليم من المصنع · الإثنين – السبت 08:00 – 17:00",
      "hero.plateBadge": "تشكيلة BOVI",
      "ticker.scroll": "اكتشف تشكيلة الأعلاف",
      "ticker.axis": "الدار البيضاء · بئر جديد · الجرف الأصفر",
      "manifesto.text": "نبتكر أعلافاً مركبة بصرامة صناعية وتجربة ميدانية تخدم الكساب المغربي. كل طن يُنتَج في مصنع بئر جديد يحوّل الحبوب المختارة إلى نمو ملموس، إنتاج حليب مستدام ومردودية حقيقية في الضيعة.",
      "manifesto.subStrong": "من اختيار المواد الأولية بالميناء إلى المعلف.",
      "manifesto.subMuted": " حلول موجهة للضيعات العصرية، التعاونيات والموزعين المهنيين.",
      "quality.caption": "مراقبة المواد الأولية · ذرة، شعير، صوجا وحبيبات مركبة",
      "quality.p1Title": "تموين مباشر عبر مينائي الدار البيضاء والجرف الأصفر",
      "quality.p1Desc": "موقعنا الاستراتيجي بين أكبر مينائين بالمنطقة يضمن استيراد الذرة الصفراء، كسب الصوجا والشعير وتخزينها في صوامع حديثة مهوّاة.",
      "quality.p2Title": "تركيبات متوازنة وتحبيب عالي الجودة",
      "quality.p2Desc": "كل تركيبة — من أعلاف عجول التسمين BOVI إلى الأبقار الحلوب — مصممة لرفع معامل التحويل الغذائي والشهية وصحة الجهاز الهضمي.",
      "quality.p3Title": "معايير صحية وموثوقية تجارية معترف بها",
      "quality.p3Desc": "إنتاج خاضع للإطار الصحي للمكتب الوطني للسلامة الصحية (ONSSA) مع تتبع الدفعات وموثوقية تجارية معترف بها (Coface Quality Label).",
      "products.kicker": "المنتجات والبطاقات التقنية",
      "products.title": "تركيبات مضبوطة لكل سلسلة من سلاسل تربية المواشي.",
      "products.lead": "تصفح تشكيلتنا المتوفرة في أكياس 50 كلغ أو بالجملة (Vrac) انطلاقاً من مصنع بئر جديد، مع بطاقات تقنية مفصلة وعروض أثمان حسب الكمية.",
      "filter.all": "جميع التشكيلات",
      "filter.bovi": "عجول التسمين · BOVI",
      "filter.dairy": "الأبقار الحلوب",
      "filter.sheep": "الأغنام",
      "filter.poultry": "الدواجن والخيول",
      "filter.cereals": "تجارة الحبوب",
      "products.disclaimer": "* القيم الغذائية المعروضة استرشادية. يتم تسليم البطاقات التحليلية الكاملة والتركيبات الملائمة لأعلاف ضيعتكم عبر فريقنا التقني والتجاري.",
      "calc.kicker": "حاسبة الكميات للمهنيين",
      "calc.title": "احسب حاجتك من الأعلاف بالطن قبل الطلب.",
      "calc.lead": "قدّر حجم استهلاكك الشهري أو الموسمي بالطن وبأكياس 50 كلغ في ثوانٍ، ثم أرسل الملخص مباشرة للفريق التجاري لأكسام.",
      "calc.step1": "1. نوع القطيع أو صفة المشتري",
      "calc.spBovi": "عجول التسمين",
      "calc.spBoviSub": "تشكيلة BOVI · حوالي 6.5 كلغ / رأس / يوم",
      "calc.spDairy": "الأبقار الحلوب",
      "calc.spDairySub": "علف الحليب · حوالي 7.5 كلغ / رأس / يوم",
      "calc.spSheep": "تسمين الأغنام",
      "calc.spSheepSub": "تشكيلة الأغنام · حوالي 1.1 كلغ / رأس / يوم",
      "calc.spReseller": "موزع / مستودع أعلاف",
      "calc.spResellerSub": "طلبات الشاحنات والكميات التجارية",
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
      "calc.applyCta": "تعبئة طلب عرض الثمن بهذه الكمية",
      "plant.kicker": "البنية الصناعية والثقة",
      "plant.title": "في قلب بئر جديد، على مقربة من الموانئ وأكبر أحواض تربية الماشية.",
      "plant.desc": "تضم وحدتنا الصناعية على الطريق الإقليمية 3475 بالغديرة (بئر جديد) صوامع تخزين كبرى، خطوط تحبيب متطورة ومستودعات مجهزة لتأمين الشحن 6 أيام في الأسبوع.",
      "plant.p1": "50 كلم عن ميناء الدار البيضاء",
      "plant.p2": "60 كلم عن ميناء الجرف الأصفر",
      "plant.p3": "حوض الشاوية – دكالة",
      "plant.c1Title": "تقييم الزبناء على Google",
      "plant.c1Sub": "80% من التقييمات 4 و5 نجوم تشيد بجودة الأعلاف وموثوقية المزوّد.",
      "plant.c2Title": "الجودة والموثوقية التجارية",
      "plant.c2Sub": "اعتراف Coface Quality Label والامتثال للإطار الصحي ONSSA.",
      "plant.c3Title": "حضور وطني بارز",
      "plant.c3Sub": "مشاركة منتظمة في الملتقى الدولي للفلاحة بالمغرب (SIAM مكناس).",
      "export.kicker": "التصدير والحسابات الكبرى",
      "export.title": "شريك صناعي مؤهل للتعاونيات الكبرى والتصدير نحو إفريقيا.",
      "export.lead": "ترافق أكسام التعاونيات الفلاحية، وحدات التسمين الكبرى، الصفقات المؤسساتية والمستوردين بغرب إفريقيا بفضل لوجستيك مينائي مرن وفعّال.",
      "export.cta": "تواصل مع إدارة التصدير",
      "export.i1Title": "محور التصدير الدار البيضاء والجرف الأصفر",
      "export.i1Desc": "شحن ميسّر عبر حاويات 20 و40 قدماً أو منصات مجهزة نحو أسواق غرب إفريقيا والشركاء الإقليميين.",
      "export.i2Title": "تعبئة مرنة وتجارة الحبوب بالجملة",
      "export.i2Desc": "توفير الأكياس بوزن 50 كلغ، الأكياس الكبرى (Big-Bag) أو السائب للأعلاف المركبة والحبوب والقطاني.",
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
      "form.region": "الجهة / البلد",
      "form.product": "التشكيلة المطلوبة",
      "form.tonnage": "الكمية المقدرة (طن أو أكياس 50 كلغ)",
      "form.message": "تفاصيل إضافية (النقل، الشحن من المصنع، البطاقة التقنية...)",
      "form.note": "يمنحك هذا الطلب رقماً مرجعياً فورياً وملخصاً جاهزاً للإرسال عبر واتساب.",
      "form.submit": "إرسال الطلب",
      "form.waFollowup": "إرسال الملخص عبر واتساب",
      "footer.about": "ألف كساب المغرب (AKSAM) — تصنيع الأعلاف المركبة للمواشي وتجارة الحبوب انطلاقاً من بئر جديد، المغرب.",
      "footer.navHead": "الأقسام",
      "footer.legalHead": "العنوان والبيانات القانونية",
      "footer.rights": "صناعة التغذية الحيوانية · بئر جديد، المغرب",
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
      "nav.export": "Export",
      "nav.cta": "B2B Quote",
      "hero.eyebrow": "BIR JDID · MOROCCO · EST. 2009",
      "hero.line1": "PRECISION",
      "hero.line2": "ANIMAL",
      "hero.line3": "NUTRITION.",
      "hero.sub": "Industrial compound feed manufacturing for ruminants, poultry, and equine, plus bulk grain trading in Morocco's Chaouia–Doukkala agricultural hub.",
      "hero.ctaPrimary": "Request a B2B Quote",
      "hero.ctaSecondary": "Estimate Tonnage",
      "hero.stat1": "Years of industrial animal nutrition expertise",
      "hero.stat2": "High-capacity storage silos · Bir Jdid Plant",
      "hero.status": "Ex-Works Dispatch · Mon–Sat 08:00–17:00",
      "hero.plateBadge": "BOVI Line",
      "ticker.scroll": "EXPLORE FEED LINES",
      "ticker.axis": "CASABLANCA · BIR JDID · JORF LASFAR",
      "manifesto.text": "We engineer compound feeds with industrial discipline and deep field insight. Every ton milled in Bir Jdid converts selected imported grains into measurable daily weight gain, sustained milk yield, and dependable farm economics.",
      "manifesto.subStrong": "From port-side grain sourcing to the feed bunk.",
      "manifesto.subMuted": " Built for commercial farms, dairy cooperatives, regional resellers, and West African buyers.",
      "quality.caption": "Raw Material QC · Yellow Corn, Barley, Soy & Pellets",
      "quality.p1Title": "Dual-Port Grain Sourcing Advantage",
      "quality.p1Desc": "Positioned between Casablanca Port (~50 km) and Jorf Lasfar Port (~60 km), our mill secures direct sourcing of yellow corn, soybean meal, barley, and micronutrients stored in ventilated steel silos.",
      "quality.p2Title": "Precision Formulation & Consistent Pelleting",
      "quality.p2Desc": "Every feed line—from our flagship BOVI cattle fattening range to high-yield dairy formulas—is engineered for feed conversion efficiency, palatability, and rumen stability.",
      "quality.p3Title": "Sanitary Standards & B2B Reliability",
      "quality.p3Desc": "Manufacturing aligned with Morocco's ONSSA food-safety framework, batch traceability, and recognized commercial payment reliability (Coface Quality Label).",
      "products.kicker": "PRODUCT LINES & DATASHEETS",
      "products.title": "Calibrated formulations for every livestock segment.",
      "products.lead": "Browse our flagship feeds available in 50 kg bags or bulk ex-works Bir Jdid, complete with printable technical sheets and volume-based B2B pricing.",
      "filter.all": "All Lines",
      "filter.bovi": "Beef · BOVI",
      "filter.dairy": "Dairy Cows",
      "filter.sheep": "Sheep",
      "filter.poultry": "Poultry & Equine",
      "filter.cereals": "Grain Trading",
      "products.disclaimer": "* Displayed nutritional ranges are indicative reference specs. Full certified analytical sheets and custom forage-balanced formulations are supplied by our technical desk upon request.",
      "calc.kicker": "B2B VOLUME ESTIMATOR",
      "calc.title": "Size your tonnage needs before requesting a quote.",
      "calc.lead": "Quickly estimate monthly or seasonal feed volume in metric tons and 50 kg sacks, then transfer the summary straight to AKSAM's commercial desk.",
      "calc.step1": "1. Livestock Type or Buyer Profile",
      "calc.spBovi": "Beef Cattle Fattening",
      "calc.spBoviSub": "BOVI Line · ~6.5 kg / head / day",
      "calc.spDairy": "Dairy Cows",
      "calc.spDairySub": "Dairy Line · ~7.5 kg / head / day",
      "calc.spSheep": "Sheep Fattening",
      "calc.spSheepSub": "Sheep Line · ~1.1 kg / head / day",
      "calc.spReseller": "Distributor / Agri-Dealer",
      "calc.spResellerSub": "Palletized & full-truckload orders",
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
      "calc.applyCta": "Pre-fill B2B Quote with This Tonnage",
      "plant.kicker": "INFRASTRUCTURE & TRUST",
      "plant.title": "Rooted in Bir Jdid, connected to Atlantic ports and farms.",
      "plant.desc": "Our industrial compound on RP 3475 in Laghdira (Bir Jdid) combines high-capacity grain silos, automated milling & pelleting lines, and palletized warehousing for smooth 6-day truck dispatch.",
      "plant.p1": "~50 km Casablanca Port",
      "plant.p2": "~60 km Jorf Lasfar Port",
      "plant.p3": "Chaouia–Doukkala Basin",
      "plant.c1Title": "Google Client Rating",
      "plant.c1Sub": "80% 4- and 5-star reviews praising product quality and reliable B2B supply.",
      "plant.c2Title": "Quality & B2B Standing",
      "plant.c2Sub": "Coface Quality Label recognition and operations under Morocco's ONSSA regulatory framework.",
      "plant.c3Title": "National Trade Presence",
      "plant.c3Sub": "Regular exhibitor at SIAM (International Agricultural Show in Morocco, Meknes).",
      "export.kicker": "EXPORT & INSTITUTIONAL DESK",
      "export.title": "An industrial partner built for cooperatives and African export.",
      "export.lead": "Beyond Morocco's domestic livestock basins, AKSAM serves dairy cooperatives, commercial feedlots, institutional procurement, and West African importers with responsive port logistics.",
      "export.cta": "Contact Export Management",
      "export.i1Title": "Casablanca & Jorf Lasfar Export Corridor",
      "export.i1Desc": "Streamlined 20' and 40' container loading and palletized shipments serving West and Sub-Saharan African buyers.",
      "export.i2Title": "Flexible Packaging & Bulk Grain Trading",
      "export.i2Desc": "50 kg branded sacks, jumbo big-bags, or bulk dispatch across compound feeds, cereals, and pulses.",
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
      "form.region": "Region / Country",
      "form.product": "Product Line",
      "form.tonnage": "Estimated Volume (Tons or 50 kg sacks)",
      "form.message": "Details (delivery, ex-works pickup, technical specs...)",
      "form.note": "Submitting generates a tracking reference and an instant pre-filled WhatsApp summary.",
      "form.submit": "Submit Inquiry",
      "form.waFollowup": "Send Summary via WhatsApp",
      "footer.about": "Alf Kessab Al Maghreb S.A.R.L. — Industrial compound animal feed manufacturer and cereal trader in Bir Jdid, Morocco.",
      "footer.navHead": "Navigation",
      "footer.legalHead": "Locations & Registry",
      "footer.rights": "Industrial Animal Nutrition · Bir Jdid, Morocco",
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
  // 2. Product Catalog Data (Truthful indicative industrial specs)
  // ------------------------------------------------------------------------
  const SPOTLIGHTS = {
    all: {
      img: "/images/bovi-cattle.jpg",
      fr: {
        tag: "GAMME PHARE · RUMINANTS & NÉGOCE",
        title: "Performance d'engraissement & rendement laitier",
        desc: "Nos aliments composés BOVI, Lait et Ovins accompagnent les ateliers d'engraissement, élevages laitiers et revendeurs sur tout le Royaume avec une régularité constante.",
        chips: ["Sacs 50 kg", "Vrac Camion", "Granulé Haute Tenue"],
      },
      ar: {
        tag: "التشكيلة الرائدة · المجترات والحبوب",
        title: "أداء متميز في التسمين وإنتاج الحليب",
        desc: "تواكب أعلاف BOVI والأبقار الحلوب والأغنام وحدات التسمين والموزعين عبر ربوع المملكة بتركيبات مستقرة وعالية المردودية.",
        chips: ["أكياس 50 كلغ", "شحن سائب (Vrac)", "تحبيب متماسك"],
      },
      en: {
        tag: "FLAGSHIP RANGE · RUMINANTS & GRAINS",
        title: "Fattening performance & sustained dairy yield",
        desc: "Our BOVI, Dairy, and Sheep compound feeds serve commercial feedlots, dairy cooperatives, and regional dealers with consistent industrial quality.",
        chips: ["50 kg Sacks", "Bulk Truckload", "High-Durability Pellets"],
      },
    },
    bovi: {
      img: "/images/bovi-cattle.jpg",
      fr: {
        tag: "GAMME BOVI · ENGRAISSEMENT BOVIN",
        title: "Croissance rapide & rendement carcasse optimal",
        desc: "Formulée pour les veaux et taurillons d'engraissement : énergie hautement assimilable, sécurité ruminale et finition homogène.",
        chips: ["BOVI Démarrage", "BOVI Croissance", "BOVI Finition"],
      },
      ar: {
        tag: "تشكيلة BOVI · أعلاف عجول التسمين الممتازة",
        title: "نمو سريع ومردودية عالية في اللحم",
        desc: "مصممة خصيصاً لعجول التسمين: طاقة عالية سهلة الهضم، توازن بروتيني آمن للكرش وتسمين متجانس.",
        chips: ["BOVI بداية", "BOVI نمو", "BOVI إنهاء التسمين"],
      },
      en: {
        tag: "BOVI LINE · BEEF CATTLE FATTENING",
        title: "Rapid weight gain & superior carcass yield",
        desc: "Engineered for fattening calves and young bulls with high-energy grain density, rumen buffering, and uniform finishing.",
        chips: ["BOVI Starter", "BOVI Grower", "BOVI Finisher"],
      },
    },
    dairy: {
      img: "/images/dairy-farm.jpg",
      fr: {
        tag: "GAMME LAIT · VACHES LAITIÈRES",
        title: "Soutien du pic de lactation & santé mammaire",
        desc: "Complémentaires concentrés équilibrés en protéines digestibles, minéraux et vitamines pour sécuriser la production laitière et la reproduction.",
        chips: ["AKSAM Lait 18%", "Haute Production", "Équilibre Minéral"],
      },
      ar: {
        tag: "تشكيلة الحليب · الأبقار الحلوب",
        title: "دعم ذروة إنتاج الحليب وجودة المادة الدسمة",
        desc: "أعلاف مركزة متوازنة بالبروتينات المهضومة والأملاح المعدنية والفيتامينات لتعزيز إدرار الحليب والخصوبة.",
        chips: ["علف حليب 18%", "إنتاج عالٍ", "توازن معدني"],
      },
      en: {
        tag: "DAIRY LINE · HIGH-YIELD COWS",
        title: "Peak lactation support & milk solids stability",
        desc: "Balanced dairy concentrates rich in digestible protein, trace minerals, and vitamins to sustain yield and herd fertility.",
        chips: ["AKSAM Dairy 18%", "High Yield", "Mineral Balanced"],
      },
    },
    sheep: {
      img: "/images/bovi-cattle.jpg",
      fr: {
        tag: "GAMME OVINS · AGNEAUX & BREBIS",
        title: "Engraissement maîtrisé & sécurité urinaire",
        desc: "Aliments granulés appétents adaptés aux ateliers d'engraissement d'agneaux et aux besoins de gestation/lactation des brebis.",
        chips: ["Agneaux Finition", "Brebis Lactation", "Granulé 4 mm"],
      },
      ar: {
        tag: "تشكيلة الأغنام · التسمين والنعاج",
        title: "تسمين آمن ومردودية عالية للخرفان",
        desc: "أعلاف محببة عالية الاستساغة مخصصة لوحدات تسمين الخرفان واحتياجات النعاج في فترات الحمل والإرضاع.",
        chips: ["تسمين الخرفان", "النعاج المرضعة", "حبيبات 4 ملم"],
      },
      en: {
        tag: "SHEEP LINE · LAMBS & EWES",
        title: "Safe lamb finishing & flock productivity",
        desc: "Palatable pelleted rations calibrated for commercial lamb fattening and seasonal ewe gestation/lactation cycles.",
        chips: ["Lamb Finisher", "Ewe Lactation", "4 mm Pellets"],
      },
    },
    poultry: {
      img: "/images/grain-lab.jpg",
      fr: {
        tag: "VOLAILLES & ÉQUINS",
        title: "Formulations avicoles & nutrition équine",
        desc: "Solutions nutritives équilibrées répondant aux besoins énergétiques et digestifs des filières avicoles et des chevaux d'élevage.",
        chips: ["Démarrage / Finition", "Équin Équilibre", "Sacs 50 kg"],
      },
      ar: {
        tag: "الدواجن والخيول",
        title: "تركيبات متوازنة للدواجن وتغذية الخيول",
        desc: "حلول تغذية متكاملة تستجيب لمتطلبات الطاقة والهضم في قطاع الدواجن وتربية الخيول.",
        chips: ["بداية وإنهاء", "تغذية الخيول", "أكياس 50 كلغ"],
      },
      en: {
        tag: "POULTRY & EQUINE",
        title: "Balanced poultry & equine rations",
        desc: "Clean, uniform compound feeds formulated for poultry production stages and athletic or breeding equine nutrition.",
        chips: ["Starter / Finisher", "Equine Balance", "50 kg Sacks"],
      },
    },
    cereals: {
      img: "/images/hero-plant.jpg",
      fr: {
        tag: "NÉGOCE CÉRÉALES & INTRANTS",
        title: "Approvisionnement gros en céréales et tourteaux",
        desc: "Collecte, importation et distribution B2B de maïs jaune, orge fourragère, tourteau de soja, son de blé et légumineuses.",
        chips: ["Vrac / Big-Bag", "Silos Bir Jdid", "Livraison Nationale"],
      },
      ar: {
        tag: "تجارة الحبوب والمواد الأولية",
        title: "تموين بالجملة للحبوب والكسب والقطاني",
        desc: "استيراد وتوزيع الذرة الصفراء، الشعير العلفي، كسب الصوجا والنخالة بالجملة للمصانع والضيعات الكبرى.",
        chips: ["سائب / Big-Bag", "صوامع بئر جديد", "توزيع وطني"],
      },
      en: {
        tag: "GRAIN & COMMODITY TRADING",
        title: "Bulk cereals, oilseed meals & agri-inputs",
        desc: "Wholesale sourcing and distribution of yellow corn, feed barley, soybean meal, wheat bran, and pulses straight from Bir Jdid silos.",
        chips: ["Bulk / Big-Bag", "Bir Jdid Silos", "Nationwide Supply"],
      },
    },
  };

  const PRODUCTS = [
    {
      id: "bovi-start",
      cat: "bovi",
      code: "BOVI 01",
      isBovi: true,
      pack: { fr: "Sacs 50 kg · Vrac", ar: "أكياس 50 كلغ · سائب", en: "50 kg Sacks · Bulk" },
      name: { fr: "BOVI Démarrage", ar: "BOVI بداية التسمين", en: "BOVI Calf Starter" },
      target: {
        fr: "Veaux en post-sevrage et démarrage d'engraissement (120–250 kg).",
        ar: "العجول بعد الفطام ومرحلة بداية التسمين (120 – 250 كلغ).",
        en: "Post-weaning calves and early fattening stage (120–250 kg).",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: "16 – 17 %",
      m2Label: { fr: "Présentation", ar: "الشكل", en: "Form" },
      m2Val: { fr: "Granulé 4 mm", ar: "حبيبات 4 ملم", en: "4 mm Pellet" },
      specs: {
        fr: [
          ["Filière cible", "Veaux d'engraissement — Phase démarrage"],
          ["Protéines brutes (indicatif)", "16 % à 17 %"],
          ["Énergie nette (UFV)", "Haute densité énergétique céréalière"],
          ["Complémentation", "Vitamines A, D3, E + oligo-éléments + tampons"],
          ["Conditionnement", "Sacs 50 kg AKSAM ou vrac camion"],
        ],
        ar: [
          ["الفئة المستهدفة", "عجول التسمين — مرحلة البداية"],
          ["البروتين الخام (استرشادي)", "16% إلى 17%"],
          ["الطاقة الصافية", "كثافة طاقية عالية من الحبوب المختارة"],
          ["المكملات", "فيتامينات A, D3, E ومعادن ومنظمات الكرش"],
          ["التعبئة", "أكياس 50 كلغ AKSAM أو سائب بالشاحنة"],
        ],
        en: [
          ["Target segment", "Fattening calves — Starter phase"],
          ["Crude protein (indicative)", "16% – 17%"],
          ["Energy profile", "High cereal-based net energy density"],
          ["Supplementation", "Vitamins A, D3, E + trace minerals + buffers"],
          ["Packaging", "50 kg AKSAM sacks or bulk truckload"],
        ],
      },
      advice: {
        fr: "Distribuer progressivement avec un fourrage fibreux propre (paille ou foin) et de l'eau fraîche à volonté. Fiche analytique certifiée disponible sur demande auprès du laboratoire AKSAM.",
        ar: "يُقدَّم تدريجياً مع علف خشن نظيف (تبن أو فصة) وماء نقي بشكل دائم. البطاقة التحليلية الكاملة متوفرة عند الطلب.",
        en: "Introduce gradually alongside clean fibrous forage (straw or hay) and constant fresh water. Full lab analytical sheet provided upon request.",
      },
      selectVal: "Gamme BOVI — Bovins Engraissement",
    },
    {
      id: "bovi-finish",
      cat: "bovi",
      code: "BOVI 02",
      isBovi: true,
      pack: { fr: "Sacs 50 kg · Vrac", ar: "أكياس 50 كلغ · سائب", en: "50 kg Sacks · Bulk" },
      name: { fr: "BOVI Finition Haute Énergie", ar: "BOVI إنهاء التسمين الممتاز", en: "BOVI High-Energy Finisher" },
      target: {
        fr: "Taurillons et bovins en phase croissance avancée et finition carcasse.",
        ar: "العجول في مرحلة النمو المتقدم وإنهاء التسمين لرفع الوزن.",
        en: "Young bulls in advanced growth and carcass finishing phase.",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: "13,5 – 15 %",
      m2Label: { fr: "Objectif", ar: "الهدف", en: "Focus" },
      m2Val: { fr: "GMQ & Rendement", ar: "الوزن والمردودية", en: "ADG & Carcass" },
      specs: {
        fr: [
          ["Filière cible", "Bovins à l'engraissement — Finition (>300 kg)"],
          ["Protéines brutes (indicatif)", "13,5 % à 15 %"],
          ["Profil énergétique", "Enrichi en maïs jaune et amidon maîtrisé"],
          ["Sécurité digestive", "Tampons ruminaux anti-acidose intégrés"],
          ["Conditionnement", "Sacs 50 kg AKSAM ou vrac départ Bir Jdid"],
        ],
        ar: [
          ["الفئة المستهدفة", "عجول التسمين — مرحلة الإنهاء (+300 كلغ)"],
          ["البروتين الخام (استرشادي)", "13.5% إلى 15%"],
          ["الطاقة", "غني بالذرة الصفراء والنشويات المضبوطة"],
          ["السلامة الهضمية", "مضادات الحموضة لتأمين صحة الكرش"],
          ["التعبئة", "أكياس 50 كلغ أو سائب انطلاقاً من بئر جديد"],
        ],
        en: [
          ["Target segment", "Beef cattle — Finishing stage (>300 kg)"],
          ["Crude protein (indicative)", "13.5% – 15%"],
          ["Energy profile", "High yellow-corn energy for optimal finish"],
          ["Digestive safety", "Integrated rumen buffering agents"],
          ["Packaging", "50 kg sacks or bulk ex-works Bir Jdid"],
        ],
      },
      advice: {
        fr: "Ration recommandée de 5 à 8 kg/jour selon le poids vif et le fourrage de base. Contactez nos conseillers pour ajuster la courbe de finition.",
        ar: "الحصة التقديرية بين 5 و8 كلغ يومياً حسب الوزن الحي والأعلاف الخشنة المتوفرة. استشر فريقنا لضبط البرنامج الغذائي.",
        en: "Typical intake of 5–8 kg/day depending on live weight and base forage. Consult our technical desk to calibrate finishing curves.",
      },
      selectVal: "Gamme BOVI — Bovins Engraissement",
    },
    {
      id: "dairy-18",
      cat: "dairy",
      code: "LAIT 18",
      isBovi: false,
      pack: { fr: "Sacs 50 kg · Vrac", ar: "أكياس 50 كلغ · سائب", en: "50 kg Sacks · Bulk" },
      name: { fr: "AKSAM Lait Équilibre", ar: "أكسام حليب متوازن", en: "AKSAM Dairy Balance 18" },
      target: {
        fr: "Vaches laitières en production standard et maintien de la persistance.",
        ar: "الأبقار الحلوب في الإنتاج العادي للحفاظ على استمرارية الإدرار.",
        en: "Dairy cows in standard lactation and sustained milk production.",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: "17 – 18 %",
      m2Label: { fr: "Présentation", ar: "الشكل", en: "Form" },
      m2Val: { fr: "Granulé 4–6 mm", ar: "حبيبات 4–6 ملم", en: "4–6 mm Pellet" },
      specs: {
        fr: [
          ["Filière cible", "Vaches laitières — Complémentaire de production"],
          ["Protéines brutes (indicatif)", "17 % à 18 %"],
          ["Équilibre Ca / P", "Calibré pour la lactation et la fertilité"],
          ["Ingrédients clés", "Céréales, tourteau de soja, son, CMV complet"],
          ["Conditionnement", "Sacs 50 kg ou vrac"],
        ],
        ar: [
          ["الفئة المستهدفة", "الأبقار الحلوب — علف تكميلي لإنتاج الحليب"],
          ["البروتين الخام (استرشادي)", "17% إلى 18%"],
          ["توازن الكالسيوم والفوسفور", "مضبوط لدعم الإدرار والخصوبة"],
          ["المكونات الرئيسية", "حبوب، كسب الصوجا، نخالة، فيتامينات ومعادن"],
          ["التعبئة", "أكياس 50 كلغ أو سائب"],
        ],
        en: [
          ["Target segment", "Lactating dairy cows — Production concentrate"],
          ["Crude protein (indicative)", "17% – 18%"],
          ["Ca / P balance", "Calibrated for lactation & reproductive health"],
          ["Core ingredients", "Cereals, soybean meal, bran, full mineral-vitamin mix"],
          ["Packaging", "50 kg sacks or bulk"],
        ],
      },
      advice: {
        fr: "Complète idéalement les rations à base d'ensilage de maïs, luzerne ou foin d'avoine. Ajuster selon le niveau de production (litres/jour).",
        ar: "يكمّل بشكل مثالي العليقة المعتمدة على سيلاج الذرة أو الفصة أو القرطال. يُعدّل حسب كمية إنتاج الحليب اليومية.",
        en: "Pairs cleanly with corn silage, alfalfa, or oat-hay base rations. Scale daily allowance to milk yield (liters/day).",
      },
      selectVal: "Gamme AKSAM Lait — Vaches Laitières",
    },
    {
      id: "dairy-hp",
      cat: "dairy",
      code: "LAIT HP",
      isBovi: false,
      pack: { fr: "Sacs 50 kg · Vrac", ar: "أكياس 50 كلغ · سائب", en: "50 kg Sacks · Bulk" },
      name: { fr: "AKSAM Lait Haute Production", ar: "أكسام حليب إنتاج عالٍ", en: "AKSAM High-Yield Dairy" },
      target: {
        fr: "Troupeaux laitiers intensifs en début et pic de lactation (>25 L/jour).",
        ar: "الأبقار الحلوب عالية الإدرار في بداية وذروة موسم الحلب.",
        en: "High-producing dairy herds during early and peak lactation (>25 L/day).",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: "19 – 20 %",
      m2Label: { fr: "Focus", ar: "التركيز", en: "Focus" },
      m2Val: { fr: "Pic & Taux Butyreux", ar: "الذروة وجودة الحليب", en: "Peak & Solids" },
      specs: {
        fr: [
          ["Filière cible", "Vaches laitières haute performance (>25 L/j)"],
          ["Protéines brutes (indicatif)", "19 % à 20 % (protéines protégées)"],
          ["Énergie (UFL)", "Haute densité énergétique anti-déficit"],
          ["Additifs", "Levures vivantes / tampons & oligo-éléments chélatés"],
          ["Conditionnement", "Sacs 50 kg ou vrac coopératives"],
        ],
        ar: [
          ["الفئة المستهدفة", "الأبقار الحلوب عالية الإنتاج (+25 لتر/يوم)"],
          ["البروتين الخام (استرشادي)", "19% إلى 20%"],
          ["الطاقة", "كثافة طاقية عالية لتفادي نقص الوزن بعد الولادة"],
          ["الإضافات", "خمائر ومنظمات هضم ومعادن دقيقة"],
          ["التعبئة", "أكياس 50 كلغ أو سائب للتعاونيات"],
        ],
        en: [
          ["Target segment", "High-yield dairy cows (>25 L/day)"],
          ["Crude protein (indicative)", "19% – 20% with rumen-protected fraction"],
          ["Energy profile", "High UFL density preventing negative energy balance"],
          ["Support", "Rumen buffers, yeast & trace minerals"],
          ["Packaging", "50 kg sacks or bulk cooperative supply"],
        ],
      },
      advice: {
        fr: "Recommandé pour les étables modernes et coopératives recherchant un rendement élevé sans acidose subclinique.",
        ar: "موصى به للضيعات العصرية والتعاونيات الباحثة عن أعلى مردودية حليب مع الحفاظ على صحة القطيع.",
        en: "Engineered for modern dairy barns and cooperatives targeting maximum output without subclinical acidosis.",
      },
      selectVal: "Gamme AKSAM Lait — Vaches Laitières",
    },
    {
      id: "ovin-eng",
      cat: "sheep",
      code: "OVIN 01",
      isBovi: false,
      pack: { fr: "Sacs 50 kg · Vrac", ar: "أكياس 50 كلغ · سائب", en: "50 kg Sacks · Bulk" },
      name: { fr: "AKSAM Ovins Engraissement", ar: "أكسام لتسمين الأغنام", en: "AKSAM Sheep Finisher" },
      target: {
        fr: "Agneaux et moutons en ateliers d'engraissement et préparation saisonnière.",
        ar: "الخرفان والأغنام في وحدات التسمين والتحضير للمواسم.",
        en: "Feedlot lambs and sheep in finishing and seasonal preparation.",
      },
      m1Label: { fr: "Protéine Brute*", ar: "البروتين الخام*", en: "Crude Protein*" },
      m1Val: "15 – 16 %",
      m2Label: { fr: "Sécurité", ar: "الأمان", en: "Safety" },
      m2Val: { fr: "Équilibre Minéral", ar: "حماية المسالك البولية", en: "Urinary Safe" },
      specs: {
        fr: [
          ["Filière cible", "Agneaux de boucherie & moutons d'engraissement"],
          ["Protéines brutes (indicatif)", "15 % à 16 %"],
          ["Équilibre minéral", "Formulé pour prévenir les calculs urinaires"],
          ["Présentation", "Granulé appétent 4 mm à faible taux de fines"],
          ["Conditionnement", "Sacs 50 kg"],
        ],
        ar: [
          ["الفئة المستهدفة", "تسمين الخرفان والأغنام"],
          ["البروتين الخام (استرشادي)", "15% إلى 16%"],
          ["التوازن المعدني", "مضبوط للوقاية من الحصى البولية"],
          ["الشكل", "حبيبات 4 ملم عالية الاستساغة وقليلة الغبار"],
          ["التعبئة", "أكياس 50 كلغ"],
        ],
        en: [
          ["Target segment", "Feedlot lambs & finishing sheep"],
          ["Crude protein (indicative)", "15% – 16%"],
          ["Mineral balance", "Formulated to help prevent urinary calculi"],
          ["Physical form", "Low-dust 4 mm palatable pellets"],
          ["Packaging", "50 kg sacks"],
        ],
      },
      advice: {
        fr: "Assurer une transition alimentaire sur 10 jours lors de la mise en lot, avec paille propre et eau tempérée en permanence.",
        ar: "يُراعى التدرج الغذائي لمدة 10 أيام عند بداية التسمين مع توفير التبن النظيف والماء بشكل مستمر.",
        en: "Apply a 10-day ration transition on feedlot entry alongside clean straw and constant fresh water.",
      },
      selectVal: "Gamme AKSAM Ovins",
    },
    {
      id: "poultry-equine",
      cat: "poultry",
      code: "AVIC / EQ",
      isBovi: false,
      pack: { fr: "Sacs 50 kg · Sur commande", ar: "أكياس 50 كلغ · حسب الطلب", en: "50 kg Sacks · On Order" },
      name: { fr: "Gammes Volailles & Équins", ar: "أعلاف الدواجن والخيول", en: "Poultry & Equine Lines" },
      target: {
        fr: "Aliments complets avicoles et formules équilibrées pour chevaux d'élevage.",
        ar: "أعلاف متكاملة للدواجن وتركيبات متوازنة لتغذية الخيول.",
        en: "Complete poultry rations and balanced nutrition for breeding and working horses.",
      },
      m1Label: { fr: "Disponibilité", ar: "التوفر", en: "Availability" },
      m1Val: { fr: "Sacs / Lots Pro", ar: "أكياس / دفعات مهنية", en: "Pro Batches" },
      m2Label: { fr: "Présentation", ar: "الشكل", en: "Form" },
      m2Val: { fr: "Miettes / Granulés", ar: "مفتت / حبيبات", en: "Crumble / Pellet" },
      specs: {
        fr: [
          ["Filières couvertes", "Volailles (démarrage, croissance, finition) & Équins"],
          ["Matières premières", "Maïs jaune, tourteau de soja, orge, avoine, CMV"],
          ["Contrôle qualité", "Calibrage granulométrique strict & homogénéité"],
          ["Conditionnement", "Sacs 50 kg ou lots dédiés sur commande"],
        ],
        ar: [
          ["السلاسل المشمولة", "الدواجن (بداية، نمو، إنهاء) وتغذية الخيول"],
          ["المواد الأولية", "ذرة صفراء، كسب الصوجا، شعير، شوفان ومكملات"],
          ["مراقبة الجودة", "ضبط دقيق للحجم والتجانس"],
          ["التعبئة", "أكياس 50 كلغ أو دفعات خاصة حسب الطلب"],
        ],
        en: [
          ["Covered lines", "Poultry (starter, grower, finisher) & Equine"],
          ["Raw materials", "Yellow corn, soybean meal, barley, oats, premix"],
          ["Quality control", "Strict particle sizing and mix uniformity"],
          ["Packaging", "50 kg sacks or dedicated production runs"],
        ],
      },
      advice: {
        fr: "Disponible selon programmes d'élevage et volumes dédiés. Contactez le bureau commercial pour recevoir les fiches par stade physiologique.",
        ar: "متوفرة حسب برامج التربية والكميات المطلوبة. تواصل مع المكتب التجاري للحصول على البطاقات حسب كل مرحلة.",
        en: "Available for scheduled farm programs and dedicated batches. Reach our commercial desk for stage-specific datasheets.",
      },
      selectVal: "Gamme Volailles & Équins",
    },
    {
      id: "cereals-trade",
      cat: "cereals",
      code: "NÉGOCE",
      isBovi: false,
      pack: { fr: "Vrac · Big-Bag · Sacs", ar: "سائب · Big-Bag · أكياس", en: "Bulk · Big-Bag · Sacks" },
      name: { fr: "Négoce Céréales & Tourteaux", ar: "تجارة الحبوب وكسب الصوجا", en: "Bulk Cereals & Oilseed Meals" },
      target: {
        fr: "Maïs jaune, orge fourragère, tourteau de soja, son de blé et légumineuses.",
        ar: "الذرة الصفراء، الشعير العلفي، كسب الصوجا، النخالة والقطاني بالجملة.",
        en: "Yellow corn, feed barley, soybean meal, wheat bran, and pulses in bulk.",
      },
      m1Label: { fr: "Logistique", ar: "اللوجستيك", en: "Logistics" },
      m1Val: { fr: "Silos Bir Jdid", ar: "صوامع بئر جديد", en: "Bir Jdid Silos" },
      m2Label: { fr: "Clients", ar: "الزبناء", en: "Buyers" },
      m2Val: { fr: "Gros & Export", ar: "الجملة والتصدير", en: "Wholesale / Export" },
      specs: {
        fr: [
          ["Produits distribués", "Maïs jaune importé, orge, tourteau de soja, légumineuses"],
          ["Stockage", "Batterie de silos ventilés — Site Laghdira, Bir Jdid"],
          ["Accès portuaire", "Proximité directe Ports Casablanca & Jorf Lasfar"],
          ["Livraison", "Enlèvement camions bennes / plateaux ou livraison organisée"],
        ],
        ar: [
          ["المنتجات المتوفرة", "الذرة الصفراء المستوردة، الشعير، كسب الصوجا والقطاني"],
          ["التخزين", "صوامع كبرى مهوّاة — موقع الغديرة، بئر جديد"],
          ["الربط المينائي", "قرب مباشر من مينائي الدار البيضاء والجرف الأصفر"],
          ["التسليم", "شحن مباشر للشاحنات من المصنع أو توصيل منظم"],
        ],
        en: [
          ["Traded commodities", "Imported yellow corn, feed barley, soybean meal, pulses"],
          ["Storage", "Ventilated steel silo battery — Laghdira, Bir Jdid"],
          ["Port access", "Direct proximity to Casablanca & Jorf Lasfar ports"],
          ["Dispatch", "Ex-works bulk truck loading or arranged freight"],
        ],
      },
      advice: {
        fr: "Tarification actualisée selon les cours portuaires et volumes commandés. Contactez-nous pour les disponibilités immédiates en silo.",
        ar: "تُحدَّث الأثمان حسب أسعار السوق والكميات المطلوبة. اتصل بنا للاطلاع على المخزون المتوفر حالياً في الصوامع.",
        en: "Pricing reflects live port commodity markets and volume tiers. Contact our trading desk for current silo availability.",
      },
      selectVal: "Négoce Céréales & Matières Premières",
    },
  ];

  // ------------------------------------------------------------------------
  // 3. State
  // ------------------------------------------------------------------------
  let currentLang = "fr";
  let currentFilter = "all";
  let activeModalProduct = null;
  const calcState = {
    species: "bovi",
    count: 80,
    days: 30,
  };

  const CALC_SPECIES = {
    bovi: {
      kgPerDay: 6.5,
      rec: { fr: "BOVI Croissance & Finition", ar: "BOVI للنمو وإنهاء التسمين", en: "BOVI Grower & Finisher" },
      selectVal: "Gamme BOVI — Bovins Engraissement",
      defaultCount: 80,
      min: 10,
      max: 1000,
    },
    dairy: {
      kgPerDay: 7.5,
      rec: { fr: "AKSAM Lait 18% / Haute Production", ar: "أكسام للأبقار الحلوب 18% / إنتاج عالٍ", en: "AKSAM Dairy 18% / High Yield" },
      selectVal: "Gamme AKSAM Lait — Vaches Laitières",
      defaultCount: 60,
      min: 10,
      max: 800,
    },
    sheep: {
      kgPerDay: 1.1,
      rec: { fr: "AKSAM Ovins Engraissement", ar: "أكسام لتسمين الأغنام", en: "AKSAM Sheep Finisher" },
      selectVal: "Gamme AKSAM Ovins",
      defaultCount: 250,
      min: 20,
      max: 2000,
    },
    reseller: {
      isWeeklySacks: true,
      rec: { fr: "Mix Revendeur (BOVI + Lait + Ovins)", ar: "تشكيلة موزعين (BOVI + حليب + أغنام)", en: "Dealer Mix (BOVI + Dairy + Sheep)" },
      selectVal: "Gamme BOVI — Bovins Engraissement",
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
  // 4. Hero Media Smooth Reveal & Subtle Parallax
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
  // 5. Sliding Nav Pill & Header Scroll State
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
    if (window.innerWidth > 1100) closeMobileDrawer();
  });

  // Track active section while scrolling
  const trackedSections = ["accueil", "gammes", "calculateur", "usine", "export"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateScrollEffects() {
    const sy = window.scrollY;
    if (siteHeader) siteHeader.classList.toggle("scrolled", sy > 48);

    // Gentle hero drift on desktop non-reduced motion
    if (
      heroMedia &&
      window.innerWidth > 900 &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      sy < window.innerHeight * 1.2
    ) {
      const drift = sy * 0.1;
      const flip = currentLang === "ar" ? "scaleX(-1) " : "";
      heroMedia.style.transform = `${flip}translate3d(0, ${drift}px, 0)`;
    }

    // Active section highlight
    let activeId = "accueil";
    const probe = sy + window.innerHeight * 0.35;
    for (const sec of trackedSections) {
      if (sec.offsetTop <= probe) activeId = sec.id;
    }
    const matchingLink = navLinks.find((l) => l.getAttribute("href") === `#${activeId}`);
    if (matchingLink && !matchingLink.classList.contains("is-active")) {
      setActiveNav(matchingLink);
    }

    // Scroll-filled manifesto (Orvante signature)
    updateManifestoFill();
  }

  window.addEventListener("scroll", updateScrollEffects, { passive: true });

  // ------------------------------------------------------------------------
  // 6. Word-by-Word Scroll-Filled Manifesto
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
      manifestoWords.forEach((w) => (w.style.color = "#F4F5F0"));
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
        word.style.color = "#F4F5F0";
      } else if (diff <= 0) {
        word.style.color = "#4E5C55";
      } else {
        const ratio = diff / 3;
        const r = Math.round(78 + (244 - 78) * ratio);
        const g = Math.round(92 + (245 - 92) * ratio);
        const b = Math.round(85 + (240 - 85) * ratio);
        word.style.color = `rgb(${r}, ${g}, ${b})`;
      }
    });
  }

  // ------------------------------------------------------------------------
  // 7. Mobile Drawer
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
  // 8. Product Catalog Rendering & Category Filtering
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
            <span class="product-code ${p.isBovi ? "product-code--bovi" : ""}">${p.code}</span>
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
  // 9. Technical Datasheet Modal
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
      modalCode.className = `product-code ${prod.isBovi ? "product-code--bovi" : ""}`;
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
      closeMobileDrawer();
    }
  });

  // ------------------------------------------------------------------------
  // 10. Interactive B2B Ration & Tonnage Calculator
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

  // ------------------------------------------------------------------------
  // 11. B2B Inquiry Form Submission (Cloudflare Worker /api/inquiry)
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
  // 12. Reveal Observer & Count-up Stats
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

  // Count-up numerals once on load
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
  // 13. Language Switcher (FR / AR RTL / EN)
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
      if (key === "manifesto.text") return; // handled by buildManifestoSpans
      const translated = t(key);
      if (translated) el.textContent = translated;
    });

    buildManifestoSpans();
    renderSpotlight();
    renderProducts();
    updateCalculator();

    // Snap nav pill synchronously & after font layout settles (zero RTL drift)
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
    if (active) positionNavSlider(active);
    updateScrollEffects();
  });
})();
