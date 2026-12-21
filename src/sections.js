import { I18N, PRODUCTS } from "../public/catalog.js";

const tr = (fr, ar, en) => ({ fr, ar, en });

export const labels = {
  compare: tr("Comparer les produits", "قارن المنتجات", "Compare products"),
  details: tr("Voir la fiche", "عرض البطاقة", "View details"),
  related: tr("À découvrir aussi", "اكتشف أيضاً", "Related products and services"),
  request: tr("Pour préparer votre devis", "لإعداد عرض الثمن", "What to include in your request"),
  format: tr("Conditionnement", "التعبئة", "Packaging"),
  advice: tr("Conseils d’utilisation", "نصائح الاستعمال", "Using this product"),
  print: tr("Imprimer la fiche", "طباعة البطاقة", "Print datasheet"),
  help: tr("Parler à un conseiller", "تواصل مع مستشار", "Talk to an adviser"),
  sales: tr("Bureau commercial", "المكتب التجاري", "Sales office"),
  pickup: tr("Enlèvement à Bir Jdid", "الاستلام من بئر جديد", "Pickup in Bir Jdid"),
  call: tr("Appeler AKSAM", "اتصل بأكسام", "Call AKSAM"),
  dealer: tr("Trouver un distributeur", "العثور على موزع", "Find a distributor"),
  invitation: tr("Préparer ma demande", "إعداد طلبي", "Start my inquiry"),
  contact: tr("Contact", "اتصل بنا", "Contact"),
  catalog: tr("Toutes les gammes", "كل المنتجات", "All feed lines"),
};

// Real AKSAM photographs only. Never add generated or stock livestock pictures:
// buyers read them as our plant, our lab or the animals on sale.
export const media = {
  bovi: ["plant-mill", 660, 495, tr("Usine d’aliments AKSAM à Bir Jdid", "مصنع أعلاف أكسام ببئر جديد", "AKSAM feed mill in Bir Jdid")],
  dairy: ["gallery-siam-vlc", 1024, 576, tr("Les formules VLC GHANI et V+Intaj au SIAM de Meknès", "تركيبتا VLC GHANI وV+Intaj في معرض مكناس", "VLC GHANI and V+Intaj formulas at SIAM in Meknes")],
  sheep: ["gallery-siam-team", 1024, 1024, tr("L’équipe AKSAM au SIAM, devant le panneau des aliments ovins", "فريق أكسام في معرض مكناس أمام لوحة أعلاف الأغنام", "The AKSAM team at SIAM, in front of the sheep feed panel")],
  cmv: ["gallery-siam-lab", 1024, 576, tr("Les compléments AKSAMIX™ au SIAM", "مكملات AKSAMIX™ في معرض مكناس", "AKSAMIX™ supplements at SIAM")],
  cereals: ["plant-silos", 570, 427, tr("Silos AKSAM à Bir Jdid", "صوامع أكسام ببئر جديد", "AKSAM silos in Bir Jdid")],
  plant: ["plant-bir-jdid", 1024, 640, tr("Usine AKSAM de Bir Jdid", "مصنع أكسام ببئر جديد", "AKSAM plant in Bir Jdid")],
  team: ["gallery-siam-leaders", 1024, 768, tr("L’équipe AKSAM au SIAM", "فريق أكسام في معرض مكناس", "AKSAM staff at SIAM")],
};

const families = [
  {
    path: "/aliments-bovins", category: "bovi",
    title: tr("Aliments BOVI pour l’engraissement bovin", "أعلاف BOVI لتسمين العجول", "BOVI feeds for beef cattle"),
    lead: tr("Comparez BOVI V1 pour le démarrage et la croissance des veaux et BOVI V3 pour la finition des taurillons. Disponibles en sacs de 50 kg ou en vrac.",
      "قارن بين BOVI V1 لبداية نمو العجول بعد الفطام وBOVI V3 لمرحلة إنهاء التسمين. يتوفر العلف في أكياس من 50 كلغ أو سائبا.",
      "Compare BOVI V1 for calves after weaning with BOVI V3 for finishing young bulls. Both are available in 50 kg sacks or in bulk."),
    order: tr("Séparez les veaux en croissance des taurillons en finition. Pour chaque lot, indiquez l’effectif, le poids moyen et le fourrage disponible.",
      "افصل في طلبك بين العجول في مرحلة النمو والعجول في نهاية التسمين. اذكر عدد الرؤوس ومتوسط الوزن والعلف الخشن المتوفر لكل مجموعة.",
      "List growing calves and finishing cattle separately. Include the head count, average weight and available forage for each group."),
  },
  {
    path: "/vaches-laitieres", category: "dairy",
    title: tr("Aliments pour vaches laitières", "أعلاف الأبقار الحلوب", "Feed for dairy cows"),
    lead: tr("VLC GHANI accompagne les vaches en lactation. V+Intaj s’adresse aux troupeaux à forte production en début de lactation et au pic laitier.",
      "تعرّف على VLC GHANI للأبقار الحلوب وV+Intaj للأبقار عالية الإنتاج في بداية الإدرار وعند بلوغ ذروة إنتاج الحليب.",
      "Explore VLC GHANI for lactating cows and V+Intaj for high-producing cows in early and peak lactation."),
    order: tr("Précisez le nombre de vaches par stade de lactation, la production moyenne en litres par jour et les fourrages de base, comme l’ensilage ou la luzerne.",
      "حدد عدد الأبقار في كل مرحلة من الإدرار ومتوسط إنتاج الحليب اليومي باللتر والأعلاف المتوفرة كالسيلاج أو الفصة.",
      "Include the number of cows at each stage of lactation, average daily milk yield in litres and the main forage, such as silage or alfalfa."),
  },
  {
    path: "/aliments-ovins", category: "sheep",
    title: tr("Aliments pour ovins et caprins", "أعلاف الأغنام والماعز", "Sheep and goat feed"),
    lead: tr("Retrouvez les formules Agneau Aïd M1 à M3 pour les agneaux à l’engraissement et la gamme Brebis & Chèvre pour les mères.",
      "اكتشف تركيبات خروف العيد من M1 إلى M3 لتسمين الحملان وأعلاف النعاج والماعز المخصصة للأمهات.",
      "Explore Agneau Aïd M1 to M3 for growing and finishing lambs, and the Ewe & Goat range for breeding females."),
    order: tr("Distinguez les agneaux des brebis et des chèvres. Indiquez le poids moyen du lot, la durée de la campagne et votre date d’enlèvement souhaitée.",
      "ميّز بين الحملان والنعاج والماعز في طلبك. اذكر متوسط وزن المجموعة ومدة التسمين وتاريخ الاستلام المناسب لك.",
      "Separate lambs from ewes and goats in your request. Give each group’s average weight, the length of the feeding period and your preferred pickup date."),
  },
  {
    path: "/aksamix", category: "cmv",
    title: tr("Compléments minéraux AKSAMIX™", "مكملات AKSAMIX™ المعدنية", "AKSAMIX™ mineral supplements"),
    lead: tr("Comparez les compléments minéraux et vitaminés AKSAMIX™ en sacs de 40 kg et les blocs à lécher pour bovins, ovins et caprins.",
      "قارن بين مكملات AKSAMIX™ المعدنية والفيتامينية المعبأة في أكياس من 40 كلغ وأحجار اللحس للأبقار والأغنام والماعز.",
      "Compare AKSAMIX™ mineral and vitamin supplements in 40 kg bags with mineral lick blocks for cattle, sheep and goats."),
    order: tr("Mentionnez l’espèce et les aliments déjà utilisés. Précisez si vous mélangez la ration à la ferme ou recherchez un bloc en libre-service.",
      "اذكر نوع الماشية والأعلاف المستعملة حالياً، وحدد هل تخلط العليقة في الضيعة أم تبحث عن أحجار اللحس.",
      "Tell us the species and feeds already in use. Indicate whether you mix rations on the farm or need free-choice blocks."),
  },
];

const services = [
  {
    path: "/genisses-holstein", key: "nav.holstein", image: "dairy", quote: "holstein",
    title: tr("Génisses Holstein du Danemark", "عجلات هولشتاين من الدنمارك", "Danish Holstein heifers"),
    lead: tr("OPTI-BÉTAILS, filiale du Groupe AKSAM, importe au Maroc des génisses Holstein gestantes de race pure, avec pedigree individuel.",
      "تستورد أوبتي بيتاي، التابعة لمجموعة أكسام، عجلات هولشتاين دنماركية حوامل من سلالة نقية مع شهادة نسب فردية لكل عجلة.",
      "OPTI-BÉTAILS, part of the AKSAM Group, imports pregnant purebred Holstein heifers from Denmark to Morocco with individual pedigrees."),
    order: tr("Indiquez le nombre de génisses recherché, la localisation de votre ferme et la période d’arrivée souhaitée. Demandez à l’équipe le stade de gestation et les documents du lot disponible.",
      "اذكر عدد العجلات المطلوبة وموقع الضيعة وموعد الوصول المناسب. اطلب من الفريق تأكيد مرحلة الحمل والوثائق الخاصة بالدفعة المتوفرة.",
      "Share the number of heifers, farm location and preferred arrival window. Ask the team to confirm pregnancy stage and documentation for the available group."),
  },
  {
    path: "/distributeurs", key: "nav.dealers", image: "team", quote: "find-dealer",
    title: tr("Distributeurs AKSAM au Maroc", "موزعو أعلاف أكسام بالمغرب", "AKSAM distributors in Morocco"),
    lead: tr("Indiquez votre commune et la gamme recherchée. Le bureau commercial vous oriente vers un dépositaire agréé ou prépare un enlèvement à Bir Jdid.",
      "حدد مدينتك أو جماعتك والمنتج المطلوب. يوجهك المكتب التجاري إلى موزع معتمد أو يساعدك على ترتيب الاستلام من بئر جديد.",
      "Tell us your town and the feed you need. The sales team can direct you to an authorised distributor or arrange pickup in Bir Jdid."),
    order: tr("Pour ouvrir un compte revendeur, décrivez votre point de vente, les communes desservies, les gammes souhaitées et le nombre de sacs écoulés par semaine.",
      "لفتح حساب موزع، عرّف بنقطة البيع والجماعات التي تخدمها والمنتجات المطلوبة وعدد الأكياس التي تبيعها أسبوعياً.",
      "To open a reseller account, describe your outlet, the towns you serve, your preferred product range and typical weekly sales in sacks."),
  },
  {
    path: "/conseils-elevage", key: "nav.guides", image: "cmv", quote: "lab",
    title: tr("Préparer sa commande d’aliments", "كيف تحضّر طلبية الأعلاف؟", "Planning a feed order"),
    lead: tr("Du comptage des animaux à la conversion des tonnes en sacs, préparez les informations utiles pour chiffrer votre commande avec AKSAM Lab.",
      "من إحصاء رؤوس الماشية إلى تحويل الأطنان إلى أكياس، تعرّف على المعلومات اللازمة لتقدير طلبية الأعلاف مع مختبر أكسام.",
      "From counting animals to converting tonnes into sacks, learn what to gather before requesting a feed estimate from AKSAM Lab."),
  },
  {
    path: "/contact", key: "nav.contact", image: "plant",
    title: tr("Contacter AKSAM à Bir Jdid", "تواصل مع أكسام ببئر جديد", "Contact AKSAM in Bir Jdid"),
    lead: tr("Joignez le bureau commercial d’Alf Kessab Al Maghreb pour un tarif départ usine, une commande en vrac ou un rendez-vous d’enlèvement à Bir Jdid.",
      "تواصل مع المكتب التجاري لشركة علف كساب المغرب لمعرفة الأثمنة من المصنع أو لطلب الأعلاف السائبة أو تحديد موعد للاستلام ببئر جديد.",
      "Contact Alf Kessab Al Maghreb for ex-works pricing, bulk orders or a pickup appointment at the Bir Jdid feed mill."),
  },
];

// Each product gets one URL. The single grain-trading sheet also covers its whole category.
export const directories = [...families, ...services];
export const pages = new Map(directories.map(page => [page.path, page]));
for (const product of PRODUCTS) {
  const parent = families.find(page => page.category === product.cat);
  pages.set(product.path, {
    path: product.path, parent, product, image: product.cat, quote: product.id,
    title: product.name, lead: product.target,
    order: parent?.order || tr(
      "Précisez la matière première, le tonnage, la période et le conditionnement souhaité. Le service négoce confirme les stocks et le prix du jour.",
      "حدد المادة الأولية والكمية بالطن والفترة المطلوبة وطريقة التعبئة. يؤكد قسم التجارة المخزون المتوفر وسعر اليوم.",
      "Specify the commodity, tonnage, delivery window and pack format. The trading team can confirm available stock and current pricing."),
  });
}

export function sectionName(page, lang) {
  if (page.key) return I18N[lang][page.key];
  if (page.category) return I18N[lang]["filter." + page.category];
  return page.title[lang];
}

export function picture(page, lang) {
  const [slug, width, height, alt] = media[page.image || page.category];
  return { src: "/images/" + slug + ".webp", width, height, alt: alt[lang] };
}

export function heading(page, lang) {
  if (page.path === "/vlc-ghani") return tr(
    "VLC GHANI pour vaches laitières", "علف VLC GHANI للأبقار الحلوب", "VLC GHANI feed for dairy cows")[lang];
  if (page.path === "/v-plus-intaj") return tr(
    "V+Intaj pour vaches laitières à haute production", "V+Intaj للأبقار الحلوب عالية الإنتاج",
    "V+Intaj feed for high-producing dairy cows")[lang];
  if (page.path === "/negoce-cereales") return tr(
    "Négoce de céréales et aliments pour volailles et chevaux",
    "تجارة الحبوب وأعلاف الدواجن والخيول", "Grain trading, poultry and horse feed")[lang];
  return page.title[lang];
}
