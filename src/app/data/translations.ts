// Translation dictionary — UI chrome + mock data, in English (default) and Arabic.
// Keys are stable identifiers; values use {var} placeholders for the translator.
// Numbers stay in Western Arabic numerals (1, 2, 3) — standard in modern Arabic UIs.

export const TRANSLATIONS = {
  /* ── Brand / sidebar ────────────────────────────────────────────────── */
  "brand.tagline": { en: "UNITED ARAB EMIRATES", ar: "الإمارات العربية المتحدة" },
  "brand.platform": { en: "MOFT PLATFORM", ar: "منصة MOFT" },
  "nav.section.analyze": { en: "ANALYZE", ar: "تحليل" },
  "nav.section.utility": { en: "UTILITY", ar: "أدوات" },
  "nav.supplyChain": { en: "Supply Chain", ar: "سلسلة الإمداد" },
  "nav.globalMonitor": { en: "Global Monitor", ar: "المراقب العالمي" },
  "nav.riskIntelligence": { en: "Risk Intelligence", ar: "ذكاء المخاطر" },
  "nav.dependencies": { en: "Dependencies", ar: "الاعتماديات" },
  "nav.criticalGoods": { en: "Critical Goods", ar: "السلع الحيوية" },

  /* ── Page titles + subtitles ────────────────────────────────────────── */
  "page.dependencies.title": { en: "Dependencies", ar: "الاعتماديات" },
  "page.dependencies.subtitle": {
    en: "136 monitored commodities with supplier concentration and import dependency analysis",
    ar: "136 سلعة مراقبة مع تحليل تركيز الموردين واعتمادية الاستيراد",
  },
  "page.criticalGoods.title": { en: "Critical Goods", ar: "السلع الحيوية" },
  "page.criticalGoods.subtitle": {
    en: "136 monitored commodities across the Harmonized System",
    ar: "136 سلعة مراقبة عبر النظام المنسّق",
  },
  "page.riskIntelligence.title": { en: "Risk Intelligence", ar: "ذكاء المخاطر" },
  "page.riskIntelligence.eventsShown": { en: "{n} risk events shown", ar: "عرض {n} حدث خطر" },
  "page.riskIntelligence.archived": { en: "{n} archived risks", ar: "{n} مخاطر مؤرشفة" },

  /* ── Common controls ────────────────────────────────────────────────── */
  "common.search": { en: "Search", ar: "بحث" },
  "common.viewList": { en: "List view", ar: "عرض القائمة" },
  "common.viewGrid": { en: "Grid view", ar: "عرض الشبكة" },
  "common.noResults.title": { en: "No results found", ar: "لم يتم العثور على نتائج" },
  "common.noResults.body": {
    en: "Try adjusting your search to find what you're looking for",
    ar: "حاول تعديل بحثك للعثور على ما تريد",
  },
  "common.dismissRisk": { en: "Dismiss Risk", ar: "تجاهل الخطر" },
  "common.recommended": { en: "Recommended", ar: "موصى به" },
  "common.perishable": { en: "Perishable", ar: "قابل للتلف" },
  "common.nonPerishable": { en: "Non-Perishable", ar: "غير قابل للتلف" },

  /* ── Pagination ─────────────────────────────────────────────────────── */
  "pagination.showing": { en: "Showing {a}-{b} of {n}", ar: "عرض {a}–{b} من {n}" },

  /* ── Dependencies page ──────────────────────────────────────────────── */
  "dependencies.cardTitle": { en: "Import Dependencies", ar: "اعتماديات الاستيراد" },
  "dependencies.tab.byGoods": { en: "By Critical Goods", ar: "حسب السلع الحيوية" },
  "dependencies.tab.byCountry": { en: "By Country", ar: "حسب الدولة" },
  "dependencies.search": { en: "Search Commodities...", ar: "بحث في السلع..." },
  "dependencies.selectCountry": { en: "Select another country", ar: "اختر دولة أخرى" },
  "dependencies.col.product": { en: "Product", ar: "المنتج" },
  "dependencies.col.hsCode": { en: "HS Code", ar: "رمز HS" },
  "dependencies.col.primarySupplier": { en: "Primary Supplier", ar: "المورد الرئيسي" },
  "dependencies.col.dependency": { en: "Dependency", ar: "الاعتمادية" },
  "dependencies.col.alternateSuppliers": { en: "Alternate Suppliers", ar: "الموردون البدلاء" },
  "dependencies.col.uaeConsum": { en: "UAE Consum.", ar: "استهلاك الإمارات" },
  "dependencies.col.inventory": { en: "Inventory", ar: "المخزون" },
  "dependencies.col.topImporters": { en: "Top UAE Importers", ar: "أبرز المستوردين" },
  "dependencies.col.intlPrice": { en: "Intl. Price", ar: "السعر الدولي" },
  "dependencies.col.mfgCapacity": { en: "Mfg. Capacity", ar: "الطاقة الإنتاجية" },
  "dependencies.col.risk": { en: "Risk", ar: "الخطر" },
  "dependencies.unit.days": { en: "days", ar: "يومًا" },

  /* ── Critical Goods page ────────────────────────────────────────────── */
  "criticalGoods.cardTitle": { en: "Critical Goods", ar: "السلع الحيوية" },
  "criticalGoods.search": {
    en: "Search by commodity, HS code, country, risk ID.",
    ar: "بحث حسب السلعة أو رمز HS أو الدولة أو معرّف الخطر.",
  },
  "criticalGoods.col.chapter": { en: "Chapter", ar: "الفصل" },
  "criticalGoods.col.category": { en: "Category", ar: "الفئة" },
  "criticalGoods.col.mentored": { en: "Mentored Commodities", ar: "السلع المتابعة" },
  "criticalGoods.mentoredLabel": { en: "Mentored Commodities", ar: "السلع المتابعة" },

  /* ── Critical Goods detail page ─────────────────────────────────────── */
  "cgDetail.breadcrumb": { en: "Critical Goods", ar: "السلع الحيوية" },
  "cgDetail.subtitle": {
    en: "Monitoring supply concentration, stock coverage, and compliance risk across {n} critical commodities.",
    ar: "رصد تركيز التوريد، تغطية المخزون، ومخاطر الامتثال عبر {n} سلعة حيوية.",
  },
  "cgDetail.subtitle.zero": {
    en: "No commodities are currently monitored under this chapter.",
    ar: "لا توجد سلع مراقبة حاليًا ضمن هذا الفصل.",
  },
  "cgDetail.monitored": { en: "Monitored Commodities", ar: "السلع المراقبة" },
  "cgDetail.search": {
    en: "Search by commodity, HS code, country, risk ID.",
    ar: "بحث حسب السلعة أو رمز HS أو الدولة أو معرّف الخطر.",
  },
  "cgDetail.col.commodity": { en: "Commodity", ar: "السلعة" },
  "cgDetail.col.topSupplier": { en: "Top Supplier", ar: "المورد الرئيسي" },
  "cgDetail.col.stock": { en: "Stock", ar: "المخزون" },
  "cgDetail.col.flags": { en: "Flags", ar: "السمات" },
  "cgDetail.empty.title": {
    en: "No commodities tracked in this chapter yet",
    ar: "لا توجد سلع مرصودة في هذا الفصل بعد",
  },
  "cgDetail.empty.body": {
    en: "Once the backend reports commodities for this HS chapter, they will appear here.",
    ar: "ستظهر السلع هنا فور أن يبلّغ النظام الخلفي عن سلع لفصل HS هذا.",
  },

  /* ── Dependency Detail (per-product page) ───────────────────────────── */
  "detail.altSuppliersFor": { en: "Alternative Suppliers For {product}", ar: "الموردون البديلون لـ{product}" },
  "detail.hsPrefix": { en: "HS {code}", ar: "HS {code}" },
  "detail.currentlySourced": {
    en: "Currently sourced from {country} {percent}%",
    ar: "يتم التوريد حاليًا من {country} {percent}%",
  },
  "detail.altSupplierCountries": { en: "Alternative Supplier Countries", ar: "الدول الموردة البديلة" },
  "detail.exportVolume": { en: "Export Volume", ar: "حجم التصدير" },
  "detail.transitToUAE": { en: "Transit to UAE", ar: "الشحن إلى الإمارات" },
  "detail.currentSupply": { en: "Current Supply", ar: "التوريد الحالي" },
  "detail.supplierMix": { en: "Current Supplier Mix", ar: "مزيج الموردين الحالي" },
  "detail.cepa": { en: "CEPA:", ar: "CEPA:" },
  "cepa.active": { en: "Active", ar: "نشطة" },
  "cepa.inProgress": { en: "In Progress", ar: "قيد التنفيذ" },
  "cepa.none": { en: "None", ar: "لا يوجد" },

  /* ── Risk severities + sources ──────────────────────────────────────── */
  "risk.severity.critical": { en: "Critical", ar: "حرج" },
  "risk.severity.high": { en: "High", ar: "عالٍ" },
  "risk.severity.moderate": { en: "Moderate", ar: "متوسط" },
  "risk.severity.low": { en: "Low", ar: "منخفض" },
  "risk.tab.all": { en: "All", ar: "الكل" },
  "risk.tab.archive": { en: "Archive", ar: "الأرشيف" },
  /* Global / UAE scope toggle on the Risk Intelligence list view —
     sits to the start of the severity tabs, defaults to "Global". */
  "risk.scope.label":  { en: "Scope",  ar: "النطاق" },
  "risk.scope.global": { en: "Global", ar: "عالمي" },
  "risk.scope.uae":    { en: "UAE",    ar: "الإمارات" },
  "risk.events": { en: "Risk events", ar: "أحداث المخاطر" },
  "risk.col.goods": { en: "Goods", ar: "السلع" },
  "risk.col.category": { en: "Category", ar: "الفئة" },
  "risk.col.severity": { en: "Severity", ar: "الخطورة" },
  "risk.search": { en: "Search risks...", ar: "بحث في المخاطر..." },
  "risk.category.supplyChain": { en: "Supply Chain", ar: "سلسلة الإمداد" },
  "risk.category.tradePolicy": { en: "Trade Policy", ar: "السياسة التجارية" },

  /* Global monitor overlay */
  "globalMonitor.atRisk": { en: "At Risk", ar: "معرّض للخطر" },
  "globalMonitor.earlyWarnings": { en: "{n} Early Warnings", ar: "{n} إنذارات مبكرة" },
  "globalMonitor.straitOfHormuz": { en: "Strait of Hormuz Closure", ar: "إغلاق مضيق هرمز" },
  "globalMonitor.redSea": { en: "Red Sea Shipping Threat", ar: "تهديد الشحن في البحر الأحمر" },

  /* Risk list titles + subtitles */
  "riskList.straitOfHormuzBlockade": { en: "Strait of Hormuz Blockade", ar: "حصار مضيق هرمز" },
  "riskList.straitOfHormuzBlockade.sub": { en: "IRGC Naval Exercises", ar: "تدريبات بحرية للحرس الثوري الإيراني" },
  "riskList.shanghai": { en: "Port of Shanghai Congestion", ar: "ازدحام ميناء شنغهاي" },
  "riskList.shanghai.sub": { en: "Typhoon Aftermath Delays", ar: "تأخيرات ما بعد الإعصار" },
  "riskList.suez": { en: "Suez Canal Traffic Disruption", ar: "اضطراب حركة قناة السويس" },
  "riskList.suez.sub": { en: "Container Ship Grounding", ar: "جنوح سفينة حاويات" },
  "riskList.ukraineGrain": { en: "Ukraine Grain Export Restrictions", ar: "قيود تصدير الحبوب الأوكرانية" },
  "riskList.ukraineGrain.sub": { en: "Policy Changes Impact", ar: "تأثير تغييرات السياسات" },
  "riskList.indonesiaPalm": { en: "Indonesia Palm Oil Export Ban", ar: "حظر تصدير زيت النخيل الإندونيسي" },
  "riskList.indonesiaPalm.sub": { en: "Temporary Domestic Supply Protection", ar: "حماية مؤقتة للإمداد المحلي" },
  "riskList.redSeaDelays": { en: "Red Sea Shipping Route Delays", ar: "تأخيرات طرق الشحن في البحر الأحمر" },
  "riskList.redSeaDelays.sub": { en: "Security Concerns", ar: "مخاوف أمنية" },

  /* ── Notifications panel ────────────────────────────────────────────── */
  "notif.title": { en: "Notifications", ar: "الإشعارات" },
  "notif.aria.label": { en: "Notifications", ar: "الإشعارات" },
  "notif.aria.unread": { en: "Notifications, {n} unread", ar: "الإشعارات، {n} غير مقروءة" },
  "notif.newCount": { en: "{n} new", ar: "{n} جديدة" },
  "notif.markAllRead": { en: "Mark all as read", ar: "تعليم الكل كمقروء" },
  "notif.languageMenu": { en: "Language", ar: "اللغة" },

  /* Notification example titles + descriptions */
  "notif.ex.hormuz.title": { en: "Strait of Hormuz closure escalated to High", ar: "تصاعد إغلاق مضيق هرمز إلى مستوى عالٍ" },
  "notif.ex.hormuz.desc": {
    en: "21M barrels/day of crude transit now affected. Review impacted dependencies.",
    ar: "تأثر الآن نقل 21 مليون برميل يوميًا من النفط الخام. راجع الاعتماديات المتأثرة.",
  },
  "notif.ex.rice.title": { en: "Rice dependency crossed 50%", ar: "تجاوزت اعتمادية الأرز 50%" },
  "notif.ex.rice.desc": {
    en: "India now supplies 53% of rice imports — above the concentration threshold.",
    ar: "تورّد الهند الآن 53% من واردات الأرز — فوق حد التركيز.",
  },
  "notif.ex.wheat.title": { en: "New alternative supplier for Wheat", ar: "مورد بديل جديد للقمح" },
  "notif.ex.wheat.desc": {
    en: "Canada was added as a recommended alternative supplier.",
    ar: "تمت إضافة كندا كمورد بديل موصى به.",
  },
  "notif.ex.redsea.title": { en: "Red Sea shipping delays", ar: "تأخيرات الشحن في البحر الأحمر" },
  "notif.ex.redsea.desc": {
    en: "3 inbound shipments delayed by an estimated 6–9 days.",
    ar: "تأخر 3 شحنات قادمة بمقدار 6–9 أيام تقديريًا.",
  },
  "notif.ex.report.title": { en: "Monthly dependency report ready", ar: "تقرير الاعتمادية الشهري جاهز" },
  "notif.ex.report.desc": {
    en: "Your April import-dependency summary is available to download.",
    ar: "ملخص اعتمادية الاستيراد لشهر أبريل متاح للتنزيل.",
  },
  "notif.ex.time.12m": { en: "12m ago", ar: "منذ 12 د" },
  "notif.ex.time.1h": { en: "1h ago", ar: "منذ ساعة" },
  "notif.ex.time.3h": { en: "3h ago", ar: "منذ 3 ساعات" },
  "notif.ex.time.yesterday": { en: "Yesterday", ar: "أمس" },
  "notif.ex.time.2d": { en: "2 days ago", ar: "منذ يومين" },

  /* ── Countries ──────────────────────────────────────────────────────── */
  "country.australia": { en: "Australia", ar: "أستراليا" },
  "country.brazil": { en: "Brazil", ar: "البرازيل" },
  "country.colombia": { en: "Colombia", ar: "كولومبيا" },
  "country.georgia": { en: "Georgia", ar: "جورجيا" },
  "country.canada": { en: "Canada", ar: "كندا" },
  "country.india": { en: "India", ar: "الهند" },
  "country.indonesia": { en: "Indonesia", ar: "إندونيسيا" },
  "country.kenya": { en: "Kenya", ar: "كينيا" },
  "country.malaysia": { en: "Malaysia", ar: "ماليزيا" },
  "country.netherlands": { en: "Netherlands", ar: "هولندا" },
  "country.newZealand": { en: "New Zealand", ar: "نيوزيلندا" },
  "country.pakistan": { en: "Pakistan", ar: "باكستان" },
  "country.russia": { en: "Russia", ar: "روسيا" },
  "country.sriLanka": { en: "Sri Lanka", ar: "سريلانكا" },
  "country.thailand": { en: "Thailand", ar: "تايلاند" },
  "country.usa": { en: "USA", ar: "الولايات المتحدة" },
  "country.vietnam": { en: "Vietnam", ar: "فيتنام" },

  /* ── Products ───────────────────────────────────────────────────────── */
  "product.rice": { en: "Rice", ar: "الأرز" },
  "product.wheat": { en: "Wheat", ar: "القمح" },
  "product.sugar": { en: "Sugar", ar: "السكر" },
  "product.palmOil": { en: "Palm Oil", ar: "زيت النخيل" },
  "product.poultry": { en: "Poultry", ar: "الدواجن" },
  "product.beef": { en: "Beef", ar: "لحم البقر" },
  "product.dairy": { en: "Dairy / Milk Powder", ar: "الألبان / الحليب المجفف" },
  "product.tea": { en: "Tea", ar: "الشاي" },

  /* ── Critical Goods categories + commodities ────────────────────────── */
  "cg.cat.liveAnimals": { en: "Live Animals & Animal Products", ar: "الحيوانات الحية والمنتجات الحيوانية" },
  "cg.cat.vegetable": { en: "Vegetable Products", ar: "المنتجات النباتية" },
  "cg.cat.cereals": { en: "Cereals", ar: "الحبوب" },
  "cg.cat.fats": { en: "Animal or Vegetable Fats", ar: "الدهون الحيوانية والنباتية" },
  "cg.cat.sugars": { en: "Sugars & Sugar Confectionery", ar: "السكريات والحلويات السكرية" },
  "cg.cat.mineralFuel": { en: "Mineral Fuel & Oils", ar: "الوقود المعدني والزيوت" },
  "cg.cat.chemical": { en: "Chemical Products", ar: "المنتجات الكيميائية" },
  "cg.cat.baseMetals": { en: "Base Metals & Articles", ar: "المعادن الأساسية ومنتجاتها" },
  "cg.cat.machinery": { en: "Machinery & Electrical Equipment", ar: "الآلات والمعدات الكهربائية" },
  "cg.cat.transport": { en: "Transport Equipment", ar: "معدات النقل" },

  "cg.com.liveAnimals": { en: "0207 Poultry, 0201 Beef, 0402 Dairy", ar: "0207 الدواجن، 0201 لحم البقر، 0402 منتجات الألبان" },
  "cg.com.vegetable": { en: "0803 Bananas, 0902 Tea, 0904 Spices", ar: "0803 الموز، 0902 الشاي، 0904 التوابل" },
  "cg.com.cereals": { en: "1001 Wheat, 1006 Rice", ar: "1001 القمح، 1006 الأرز" },
  "cg.com.fats": { en: "1507 Soybean oil, 1511 Palm oil", ar: "1507 زيت الصويا، 1511 زيت النخيل" },
  "cg.com.sugars": { en: "1701 Cane or beet sugar", ar: "1701 سكر القصب أو البنجر" },
  "cg.com.mineralFuel": { en: "2709 Crude petroleum, 2710 Petroleum products", ar: "2709 النفط الخام، 2710 المنتجات النفطية" },
  "cg.com.chemical": { en: "3004 Pharmaceuticals, 3105 Fertilizers", ar: "3004 المستحضرات الصيدلانية، 3105 الأسمدة" },
  "cg.com.baseMetals": { en: "7207 Iron/steel semi-finished, 7108 Gold", ar: "7207 الحديد/الصلب نصف المصنّع، 7108 الذهب" },
  "cg.com.machinery": { en: "8517 Telecom equipment", ar: "8517 معدات الاتصالات" },
  "cg.com.transport": { en: "8703 Motor vehicles (passenger)", ar: "8703 المركبات الآلية (الركاب)" },

  /* ── Risk popup + detail page ───────────────────────────────────────── */
  "riskPopup.readMore": { en: "Read more", ar: "اقرأ المزيد" },
  "riskPopup.readLess": { en: "Read less", ar: "عرض أقل" },
  "riskPopup.affectedCommodities": { en: "Affected Commodities", ar: "السلع المتأثرة" },
  "riskPopup.goodsAffected": { en: "{n} goods affected", ar: "{n} سلعة متأثرة" },
  "riskPopup.latestNews": { en: "Latest News", ar: "آخر الأخبار" },
  "riskPopup.viewAll": { en: "View All", ar: "عرض الكل" },
  "riskPopup.investigate": { en: "Investigate Risk", ar: "تحقّق من الخطر" },
  "riskPopup.viewGoods": { en: "View Goods", ar: "عرض السلع" },

  /* Risk descriptions (extended) — full text shown in the popup. */
  "risk.hormuz.title": { en: "Strait of Hormuz Closure", ar: "إغلاق مضيق هرمز" },
  "risk.hormuz.subtitle": { en: "IRGC Naval Exercises", ar: "تدريبات بحرية للحرس الثوري الإيراني" },
  "risk.hormuz.desc": {
    en: "IRGC naval exercises have effectively closed the Strait of Hormuz to commercial traffic. This directly impacts 23 commodities transiting through the strait, with petroleum and fertilizers being the most affected. The closure creates significant supply chain disruptions across multiple industries.",
    ar: "أدت التدريبات البحرية للحرس الثوري الإيراني إلى إغلاق مضيق هرمز فعليًا أمام الحركة التجارية. يؤثر ذلك مباشرة على 23 سلعة تعبر المضيق، وأكثرها تأثرًا النفط والأسمدة. ويُحدث الإغلاق اضطرابات كبيرة في سلاسل الإمداد عبر قطاعات متعددة.",
  },
  "risk.redSea.title": { en: "Red Sea Shipping Threat", ar: "تهديد الشحن في البحر الأحمر" },
  "risk.redSea.subtitle": { en: "Houthi Attacks", ar: "هجمات الحوثيين" },
  "risk.redSea.desc": {
    en: "Houthi missile attacks on commercial shipping in the Red Sea are forcing major carriers to reroute around Africa. This adds 10-14 days to shipping times and significantly increases costs for European-bound goods.",
    ar: "تجبر هجمات الحوثيين بالصواريخ على الشحن التجاري في البحر الأحمر شركات النقل الكبرى على تغيير مسارها حول أفريقيا. يضيف ذلك من 10 إلى 14 يومًا إلى أوقات الشحن ويرفع التكاليف بشكل ملحوظ على البضائع المتجهة إلى أوروبا.",
  },
  "risk.suez.title": { en: "Suez Canal Disruption", ar: "اضطراب قناة السويس" },
  "risk.suez.subtitle": { en: "Vessel Congestion", ar: "ازدحام السفن" },
  "risk.suez.desc": {
    en: "Heavy vessel congestion at the Suez Canal is causing delays of up to 48 hours for southbound traffic. The backlog includes over 80 vessels waiting for transit. This affects both containerized goods and bulk commodities traveling between Europe and Asia.",
    ar: "يتسبب الازدحام الشديد للسفن في قناة السويس بتأخيرات تصل إلى 48 ساعة للحركة المتجهة جنوبًا. يشمل التراكم أكثر من 80 سفينة في انتظار العبور، ويؤثر ذلك على البضائع المعبأة في حاويات والسلع السائبة بين أوروبا وآسيا.",
  },

  /* ── Risk detail page (Risk Intelligence detail view) ───────────────── */
  "riskDetail.dismissRisk": { en: "Dismiss Risk", ar: "تجاهل الخطر" },
  "riskDetail.generateReport": { en: "Generate Report", ar: "إنشاء تقرير" },
  "riskDetail.backToList": { en: "Back to Risk Intelligence", ar: "العودة إلى ذكاء المخاطر" },
  "riskDetail.riskDetailsFallback": { en: "Risk Details", ar: "تفاصيل الخطر" },

  /* ── Risk list / archive view chrome ────────────────────────────────── */
  "riskList.col.dismissedBy": { en: "Dismissed By", ar: "تم التجاهل بواسطة" },
  "riskList.col.dismissedOn": { en: "Dismissed On", ar: "تاريخ التجاهل" },
  "riskList.dismissalReason": { en: "Dismissal Reason", ar: "سبب التجاهل" },
  "riskList.restore": { en: "Restore", ar: "استعادة" },
  "riskList.modal.title": { en: "Restore Risk", ar: "استعادة الخطر" },
  "riskList.modal.info": { en: "This risk will be restored to the active list and require monitoring.", ar: "ستتم استعادة هذا الخطر إلى القائمة النشطة وسيتطلب المراقبة." },
  "riskList.modal.reasonLabel": { en: "Reason for Restoration", ar: "سبب الاستعادة" },
  "riskList.modal.reasonPlaceholder": { en: "Enter reason for restoration...", ar: "أدخل سبب الاستعادة..." },
  "riskList.modal.required": { en: "* Required field.", ar: "* حقل إلزامي." },
  "riskList.modal.requiredHint": { en: " Please provide a detailed reason for record-keeping and audit purposes.", ar: " يرجى تقديم سبب مفصّل لأغراض حفظ السجلات والتدقيق." },
  "common.cancel": { en: "Cancel", ar: "إلغاء" },
  "common.noResults.bodyFilter": { en: "Try adjusting your search or filter to find what you're looking for", ar: "حاول تعديل البحث أو الفلتر للعثور على ما تريد" },
  "risk.category.agriculture": { en: "Agriculture", ar: "الزراعة" },

  /* Archived risk titles */
  "riskList.balticStrikes": { en: "Baltic Sea Port Strikes", ar: "إضرابات موانئ بحر البلطيق" },
  "riskList.australiaWheat": { en: "Australia Wheat Harvest Delay", ar: "تأخير حصاد القمح الأسترالي" },
  "riskList.panamaCanalWater": { en: "Panama Canal Water Level Alert", ar: "تحذير منسوب مياه قناة بنما" },

  /* ── Risk detail page body ─────────────────────────────────────────── */
  "riskDetail.firstDetected": { en: "First Detected:", ar: "أول رصد:" },
  "riskDetail.lastUpdated": { en: "Last Updated:", ar: "آخر تحديث:" },
  "riskDetail.aiBriefing": { en: "AI BRIEFING", ar: "موجز الذكاء الاصطناعي" },
  "riskDetail.topActions": { en: "Top 3 Recommended Actions", ar: "أفضل 3 إجراءات موصى بها" },
  "riskDetail.impactChain": { en: "Impact Chain", ar: "سلسلة التأثير" },
  "riskDetail.impactChain.subtitle": { en: "Goods directly affected by this risk event", ar: "السلع المتأثرة مباشرة بحدث الخطر" },
  "riskDetail.col.product": { en: "Product", ar: "المنتج" },
  "riskDetail.col.hsCode": { en: "HS Code", ar: "رمز HS" },
  "riskDetail.col.impactType": { en: "Impact Type", ar: "نوع التأثير" },
  "riskDetail.col.dependency": { en: "Dependency", ar: "الاعتمادية" },
  "riskDetail.col.stock": { en: "Stock (days)", ar: "المخزون (أيام)" },
  "riskDetail.col.inTransit": { en: "In-Transit", ar: "في الترانزيت" },
  "riskDetail.impactType.direct": { en: "Direct", ar: "مباشر" },
  "riskDetail.impactType.indirect": { en: "Indirect", ar: "غير مباشر" },
  "riskDetail.newsTicker": { en: "Live News Feed", ar: "آخر الأخبار المباشرة" },
  "riskDetail.newsSubtitle": { en: "Latest updates from trusted sources", ar: "آخر التحديثات من مصادر موثوقة" },

  /* BriefingCard — Situation Overview */
  "briefing.overview.title": { en: "Situation Overview", ar: "نظرة عامة على الوضع" },
  "briefing.overview.intro": { en: "IRGC naval exercises have effectively closed the Strait of Hormuz to commercial traffic:", ar: "أدت التدريبات البحرية للحرس الثوري الإيراني إلى إغلاق مضيق هرمز فعليًا أمام الحركة التجارية:" },
  "briefing.overview.b1a": { en: "21 million barrels per day", ar: "21 مليون برميل يوميًا" },
  "briefing.overview.b1b": { en: "of crude oil transit affected", ar: "من نقل النفط الخام متأثرة" },
  "briefing.overview.b2a": { en: "Represents", ar: "يمثل" },
  "briefing.overview.b2b": { en: "30% of global seaborne oil trade", ar: "30% من تجارة النفط البحرية العالمية" },
  "briefing.overview.b3": { en: "Naval activity intensified following regional tensions", ar: "تكثفت النشاطات البحرية إثر التوترات الإقليمية" },
  "briefing.overview.b4a": { en: "No clear timeline", ar: "لا يوجد جدول زمني واضح" },
  "briefing.overview.b4b": { en: "for resumption of normal operations", ar: "لاستئناف العمليات الطبيعية" },

  /* BriefingCard — UAE Exposure */
  "briefing.exposure.title": { en: "UAE Exposure", ar: "تأثر الإمارات" },
  "briefing.exposure.b1a": { en: "23 critical commodities", ar: "23 سلعة حيوية" },
  "briefing.exposure.b1b": { en: "directly impacted", ar: "متأثرة مباشرة" },
  "briefing.exposure.b2a": { en: "Petroleum products:", ar: "المنتجات النفطية:" },
  "briefing.exposure.b2b": { en: "32% dependency", ar: "32% اعتمادية" },
  "briefing.exposure.b2c": { en: "with only", ar: "مع" },
  "briefing.exposure.b2d": { en: "45 days", ar: "45 يومًا" },
  "briefing.exposure.b2e": { en: "strategic reserves", ar: "فقط من الاحتياطي الاستراتيجي" },
  "briefing.exposure.b3a": { en: "Fertilizer imports:", ar: "واردات الأسمدة:" },
  "briefing.exposure.b3b": { en: "28% dependency", ar: "28% اعتمادية" },
  "briefing.exposure.b3c": { en: "60 days", ar: "60 يومًا" },
  "briefing.exposure.b3d": { en: "stock", ar: "من المخزون" },
  "briefing.exposure.b4a": { en: "Total in-transit goods value:", ar: "إجمالي قيمة البضائع العابرة:" },
  "briefing.exposure.b4b": { en: "$2.8B USD", ar: "2.8 مليار دولار أمريكي" },

  /* BriefingCard — Operational Picture */
  "briefing.operational.title": { en: "Operational Picture", ar: "الصورة التشغيلية" },
  "briefing.operational.intro": { en: "Alternative Routes Impact:", ar: "تأثير المسارات البديلة:" },
  "briefing.operational.b1a": { en: "Cape of Good Hope route adds", ar: "يضيف مسار رأس الرجاء الصالح" },
  "briefing.operational.b1b": { en: "15-20 days", ar: "15-20 يومًا" },
  "briefing.operational.b1c": { en: "transit time", ar: "إلى زمن العبور" },
  "briefing.operational.b2a": { en: "Cost increase:", ar: "زيادة في التكلفة:" },
  "briefing.operational.b2b": { en: "30-40%", ar: "30-40%" },
  "briefing.operational.b3a": { en: "Fujairah pipeline capacity at", ar: "خط أنابيب الفجيرة بنسبة استخدام" },
  "briefing.operational.b3b": { en: "85% utilization", ar: "85%" },
  "briefing.operational.b4a": { en: "Khor Fakkan port:", ar: "ميناء خور فكان:" },
  "briefing.operational.b4b": { en: "maximum capacity", ar: "طاقة قصوى" },
  "briefing.operational.b4c": { en: "with", ar: "مع تأخر رسو لمدة" },
  "briefing.operational.b4d": { en: "4-day", ar: "4 أيام" },
  "briefing.operational.b4e": { en: "berthing delays", ar: "" },

  /* BriefingCard — Impact Summary */
  "briefing.impact.title": { en: "Impact Summary", ar: "ملخص التأثير" },
  "briefing.impact.shortTerm": { en: "Short-term (0-30 days):", ar: "قصير المدى (0-30 يومًا):" },
  "briefing.impact.shortDesc": { en: "Price volatility in petroleum and fertilizer markets", ar: "تقلب الأسعار في أسواق النفط والأسمدة" },
  "briefing.impact.mediumTerm": { en: "Medium-term (30-90 days):", ar: "متوسط المدى (30-90 يومًا):" },
  "briefing.impact.mediumDesc": { en: "Stock depletion requiring strategic reserve activation", ar: "نضوب المخزون يستلزم تفعيل الاحتياطي الاستراتيجي" },
  "briefing.impact.longTerm": { en: "Long-term (90+ days):", ar: "بعيد المدى (أكثر من 90 يومًا):" },
  "briefing.impact.longDesc": { en: "Supply chain restructuring and permanent route diversification", ar: "إعادة هيكلة سلسلة الإمداد وتنويع المسارات بشكل دائم" },

  /* Recommended actions */
  "briefing.actions.a1": { en: "Activate Fujairah pipeline bypass for petroleum distribution to maximize alternative transit capacity", ar: "تفعيل تحويل خط أنابيب الفجيرة لتوزيع النفط لتعظيم سعة العبور البديلة" },
  "briefing.actions.a2": { en: "Reroute India-origin food shipments via Khor Fakkan port to maintain critical food security supplies", ar: "إعادة توجيه شحنات الغذاء من الهند عبر ميناء خور فكان للحفاظ على إمدادات الأمن الغذائي" },
  "briefing.actions.a3": { en: "Release 15-day strategic rice reserve buffer to stabilize domestic market pricing", ar: "الإفراج عن احتياطي الأرز الاستراتيجي لمدة 15 يومًا لتثبيت أسعار السوق المحلي" },

  /* Action priority badges */
  "briefing.actions.priorityHigh": { en: "HIGH PRIORITY", ar: "أولوية عالية" },
  "briefing.actions.priorityMed": { en: "MEDIUM PRIORITY", ar: "أولوية متوسطة" },
  "briefing.actions.priorityLow": { en: "STANDARD", ar: "قياسي" },

  /* ── Dependency card (grid view) ────────────────────────────────────── */
  "depCard.dependency": { en: "Dependency", ar: "الاعتمادية" },
  "depCard.alternateSuppliers": { en: "Alternate Suppliers", ar: "الموردون البدلاء" },
  "depCard.uaeConsum": { en: "UAE Consumption", ar: "استهلاك الإمارات" },
  "depCard.inventory": { en: "Inventory", ar: "المخزون" },
  "depCard.topImporters": { en: "Top UAE Importers", ar: "أبرز المستوردين" },
  "depCard.intlPrice": { en: "Intl. Price", ar: "السعر الدولي" },
  "depCard.risk": { en: "Risk", ar: "الخطر" },
  "depCard.days": { en: "days", ar: "يومًا" },
  "depCard.viewDetails": { en: "View Details", ar: "عرض التفاصيل" },

  /* Dismiss Risk modal */
  "dismissModal.info": { en: "This risk will be removed from the active list and archived.", ar: "ستتم إزالة هذا الخطر من القائمة النشطة وأرشفته." },
  "dismissModal.reasonLabel": { en: "Reason for Dismissal", ar: "سبب التجاهل" },
  "dismissModal.reasonPlaceholder": { en: "Enter reason for dismissal...", ar: "أدخل سبب التجاهل..." },

  /* Impact chain table extras */
  "riskDetail.affectedGoods": { en: "{n} affected goods", ar: "{n} سلعة متأثرة" },
  "impact.product.petroleum": { en: "Petroleum Products", ar: "المنتجات النفطية" },
  "impact.product.fertilizers": { en: "Fertilizers", ar: "الأسمدة" },
  "impact.product.machineryParts": { en: "Machinery Parts", ar: "قطع غيار الآلات" },
  "impact.product.pharmaceuticals": { en: "Pharmaceuticals", ar: "المستحضرات الصيدلانية" },
  "impact.product.plastics": { en: "Plastics", ar: "البلاستيك" },
  "impact.product.containerGoods": { en: "Container Goods", ar: "بضائع الحاويات" },
  "impact.product.crudeOil": { en: "Crude Oil", ar: "النفط الخام" },
  "impact.product.electronics": { en: "Electronics", ar: "الإلكترونيات" },
  "impact.product.textiles": { en: "Textiles", ar: "المنسوجات" },
  "impact.product.automotiveParts": { en: "Automotive Parts", ar: "قطع غيار السيارات" },
  "impact.product.coffee": { en: "Coffee", ar: "البن" },
  "impact.product.furniture": { en: "Furniture", ar: "الأثاث" },
  "impact.product.containerFreight": { en: "Container Freight", ar: "شحن الحاويات" },
  "impact.product.grain": { en: "Grain", ar: "الحبوب" },
  "impact.product.machinery": { en: "Machinery", ar: "الآلات" },
  "impact.product.chemicals": { en: "Chemicals", ar: "المواد الكيميائية" },
  "impact.product.steel": { en: "Steel", ar: "الصلب" },
  "impact.product.dayShort": { en: "d", ar: "ي" },

  /* Source Evidence section */
  "sourceEv.title": { en: "Source Evidence", ar: "مصادر الأدلة" },
  "sourceEv.summary": { en: "{n} sources across {k} categories", ar: "{n} مصادر عبر {k} فئات" },
  "sourceEv.tab.news": { en: "News", ar: "أخبار" },
  "sourceEv.tab.weather": { en: "Weather", ar: "الطقس" },
  "sourceEv.tab.shipping": { en: "Shipping", ar: "الشحن" },
  "sourceEv.tab.market": { en: "Market Intelligence", ar: "معلومات السوق" },

  /* Critical Goods chapter chip labels */
  "chapter.01-05": { en: "CH 01 - 05", ar: "ف 01 - 05" },
  "chapter.06-14": { en: "CH 06 - 14", ar: "ف 06 - 14" },
  "chapter.10":    { en: "CH 10",      ar: "ف 10" },
  "chapter.15":    { en: "CH 15",      ar: "ف 15" },
  "chapter.17":    { en: "CH 17",      ar: "ف 17" },
  "chapter.27":    { en: "CH 27",      ar: "ف 27" },
  "chapter.28-38": { en: "CH 28-38",   ar: "ف 28-38" },
  "chapter.72-83": { en: "CH 72- 83",  ar: "ف 72-83" },
  "chapter.84-85": { en: "CH 84- 85",  ar: "ف 84-85" },
  "chapter.86-89": { en: "CH 86 - 89", ar: "ف 86-89" },

  /* Extra commodities (risk-popup chips) */
  "impact.product.semiconductors": { en: "Semiconductors", ar: "أشباه الموصلات" },
  "impact.product.lng": { en: "LNG", ar: "الغاز الطبيعي المسال" },
  "impact.product.autoParts": { en: "Auto Parts", ar: "قطع السيارات" },
  "impact.product.ironSteel": { en: "Iron & Steel", ar: "الحديد والصلب" },
  "impact.product.palmOil": { en: "Palm Oil", ar: "زيت النخيل" },

  /* Relative-time labels for risk-popup news items */
  "time.1h": { en: "1 hour ago",   ar: "منذ ساعة" },
  "time.2h": { en: "2 hours ago",  ar: "منذ ساعتين" },
  "time.3h": { en: "3 hours ago",  ar: "منذ 3 ساعات" },
  "time.4h": { en: "4 hours ago",  ar: "منذ 4 ساعات" },
  "time.5h": { en: "5 hours ago",  ar: "منذ 5 ساعات" },
  "time.6h": { en: "6 hours ago",  ar: "منذ 6 ساعات" },
  "time.8h": { en: "8 hours ago",  ar: "منذ 8 ساعات" },
  "time.10h": { en: "10 hours ago", ar: "منذ 10 ساعات" },
  "time.12h": { en: "12 hours ago", ar: "منذ 12 ساعة" },
  "time.1d": { en: "1 day ago",   ar: "منذ يوم" },
  "time.2d": { en: "2 days ago",  ar: "منذ يومين" },

  /* Risk popup news headlines (per risk × index) */
  "news.r1.n1": { en: "IRGC extends naval exercises — commercial traffic remains halted through Hormuz", ar: "الحرس الثوري الإيراني يمدد التدريبات البحرية — الحركة التجارية ما زالت متوقفة عبر هرمز" },
  "news.r1.n2": { en: "Oil prices surge 4.2% on Hormuz closure; Brent crude hits $94/barrel", ar: "أسعار النفط ترتفع 4.2% بسبب إغلاق هرمز؛ خام برنت يصل إلى 94 دولارًا للبرميل" },
  "news.r1.n3": { en: "DP World announces emergency capacity expansion at Fujairah container terminal", ar: "موانئ دبي العالمية تعلن توسعًا طارئًا في طاقة محطة حاويات الفجيرة" },

  "news.r2.n1": { en: "Maersk suspends all Red Sea transits, diverts vessels via Cape route", ar: "ميرسك توقف جميع عبور البحر الأحمر وتحوّل السفن عبر مسار رأس الرجاء" },
  "news.r2.n2": { en: "Red Sea diversions add $2.1M per voyage, shipping rates spike 40%", ar: "تحويلات البحر الأحمر تضيف 2.1 مليون دولار لكل رحلة وأسعار الشحن ترتفع 40%" },
  "news.r2.n3": { en: "Insurance premiums triple for Red Sea passages amid ongoing security concerns", ar: "أقساط التأمين تتضاعف ثلاث مرات لعبور البحر الأحمر وسط استمرار المخاوف الأمنية" },

  "news.r3.n1": { en: "Suez Canal queues reach 80 vessels as authority struggles with traffic volume", ar: "طوابير قناة السويس تصل إلى 80 سفينة في ظل تعامل الهيئة مع حجم الحركة" },
  "news.r3.n2": { en: "Container lines face 2-day delays through Suez, adjust schedules", ar: "خطوط الحاويات تواجه تأخيرات يومين عبر السويس وتعدّل جداولها" },
  "news.r3.n3": { en: "Egypt considers emergency measures to clear Suez Canal backlog", ar: "مصر تدرس إجراءات طارئة لتخفيف الازدحام في قناة السويس" },

  "news.r4.n1": { en: "Naval exercises in South China Sea prompt shipping route adjustments", ar: "التدريبات البحرية في بحر الصين الجنوبي تدفع لتعديل مسارات الشحن" },
  "news.r4.n2": { en: "Container vessels add buffer time for South China Sea transits", ar: "سفن الحاويات تضيف وقتًا احتياطيًا لعبور بحر الصين الجنوبي" },
  "news.r4.n3": { en: "Electronics shipments face delays as tensions affect South China Sea lanes", ar: "شحنات الإلكترونيات تواجه تأخيرات إثر تأثير التوترات على ممرات بحر الصين الجنوبي" },

  "news.r5.n1": { en: "Panama Canal reduces daily transits to 28 as drought conditions persist", ar: "قناة بنما تقلّص العبور اليومي إلى 28 مع استمرار ظروف الجفاف" },
  "news.r5.n2": { en: "LNG carriers face 10-day delays at Panama Canal, seek alternative routes", ar: "ناقلات الغاز المسال تواجه تأخيرات 10 أيام في قناة بنما وتبحث عن مسارات بديلة" },
  "news.r5.n3": { en: "Container lines divert cargo to Suez route to avoid Panama Canal backlog", ar: "خطوط الحاويات تحوّل الشحنات إلى مسار السويس لتفادي ازدحام قناة بنما" },

  "news.r6.n1": { en: "Gibraltar maintains standard inspection protocols, minimal shipping impact", ar: "جبل طارق يحافظ على بروتوكولات التفتيش القياسية مع تأثير محدود على الشحن" },
  "news.r6.n2": { en: "Strait of Gibraltar traffic flows normally despite heightened monitoring", ar: "حركة مضيق جبل طارق تسير بشكل طبيعي رغم تشديد المراقبة" },

  "news.r7.n1": { en: "Malacca Strait patrols report zero piracy incidents this quarter", ar: "دوريات مضيق ملقا تبلّغ عن صفر حوادث قرصنة هذا الربع" },
  "news.r7.n2": { en: "Oil tanker traffic through Malacca remains robust amid enhanced security", ar: "حركة ناقلات النفط عبر ملقا تبقى قوية في ظل تعزيز الأمن" },
  "news.r7.n3": { en: "Southeast Asian nations strengthen Malacca Strait cooperation", ar: "دول جنوب شرق آسيا تعزز التعاون في مضيق ملقا" },

  "news.r8.n1": { en: "Singapore port handles record container volume with minimal delays", ar: "ميناء سنغافورة يتعامل مع حجم قياسي من الحاويات بأقل تأخير" },
  "news.r8.n2": { en: "Singapore Strait traffic management systems performing at optimal levels", ar: "أنظمة إدارة حركة مضيق سنغافورة تعمل بمستويات مثلى" },
  "news.r8.n3": { en: "Heavy vessel traffic through Singapore proceeds smoothly", ar: "حركة السفن الكثيفة عبر سنغافورة تسير بسلاسة" },

  "news.r9.n1": { en: "Turkish Straits handle steady flow of Black Sea grain exports", ar: "المضائق التركية تتعامل مع تدفق ثابت لصادرات حبوب البحر الأسود" },
  "news.r9.n2": { en: "Bosphorus transit times remain within normal range for tanker traffic", ar: "أوقات عبور البوسفور تبقى ضمن المعدل الطبيعي لحركة الناقلات" },
  "news.r9.n3": { en: "Black Sea shipping maintains regular schedule through Turkish Straits", ar: "الشحن في البحر الأسود يحافظ على جدوله المنتظم عبر المضائق التركية" },

  /* "Dependencies → By Country" view */
  "depCountry.currentImportsTitle": {
    en: "Products UAE Currently Imports from {country}",
    ar: "المنتجات التي تستوردها الإمارات حاليًا من {country}",
  },
  "depCountry.importOpportunity": { en: "Import Opportunity", ar: "فرصة الاستيراد" },
  "depCountry.col.importShare": { en: "Import Share", ar: "حصة الاستيراد" },
  "depCountry.col.uaeDemand": { en: "UAE Demand", ar: "الطلب الإماراتي" },
  "depCountry.col.currentTopSupplier": { en: "Current Top Supplier", ar: "المورد الرئيسي الحالي" },

  /* UAE importer companies (Top UAE Importers column) */
  "importer.alDahra": { en: "Al Dahra", ar: "الظاهرة" },
  "importer.krblUae": { en: "KRBL UAE", ar: "KRBL الإمارات" },
  "importer.luluGroup": { en: "LuLu Group", ar: "مجموعة لولو" },
  "importer.alGhurair": { en: "Al Ghurair", ar: "الغرير" },
  "importer.iffco": { en: "Iffco", ar: "إفكو" },
  "importer.emiratesGrain": { en: "Emirates Grain", ar: "الإمارات للحبوب" },
  "importer.alKhaleejSugar": { en: "Al Khaleej Sugar", ar: "الخليج للسكر" },
  "importer.emiratesRefining": { en: "Emirates Refining", ar: "الإمارات للتكرير" },
  "importer.savolaUae": { en: "Savola UAE", ar: "صوولة الإمارات" },
  "importer.cargillMe": { en: "Cargill ME", ar: "كارجيل الشرق الأوسط" },
  "importer.alRawdah": { en: "Al Rawdah", ar: "الروضة" },
  "importer.alAinFarms": { en: "Al Ain Farms", ar: "مزارع العين" },
  "importer.alyasraFoods": { en: "Alyasra Foods", ar: "اليسرة للأغذية" },
  "importer.mhpFood": { en: "MHP Food", ar: "MHP للأغذية" },
  "importer.alKabeer": { en: "Al Kabeer", ar: "الكبير" },
  "importer.americana": { en: "Americana", ar: "أمريكانا" },
  "importer.alAinDairy": { en: "Al Ain Dairy", ar: "ألبان العين" },
  "importer.nfpc": { en: "NFPC", ar: "NFPC" },
  "importer.almaraiUae": { en: "Almarai UAE", ar: "المراعي الإمارات" },
  "importer.liptonUae": { en: "Lipton UAE", ar: "ليبتون الإمارات" },
  "importer.ahmadTeaMe": { en: "Ahmad Tea ME", ar: "أحمد للشاي" },
  "importer.brookeBond": { en: "Brooke Bond", ar: "بروك بوند" },

  /* Misc Dependencies labels */
  "depCard.mom": { en: "MoM", ar: "شهريًا" },

  /* Country-selector dropdown (Dependencies "By Country" tab) */
  "country.china": { en: "China", ar: "الصين" },
  "country.saudiArabia": { en: "Saudi Arabia", ar: "المملكة العربية السعودية" },
  "country.unitedStates": { en: "United States", ar: "الولايات المتحدة" },
  "country.germany": { en: "Germany", ar: "ألمانيا" },

  /* Save Report modal */
  "saveModal.title": { en: "Save Report", ar: "حفظ التقرير" },
  "saveModal.info": { en: "Enter the filename for your report. The file will be saved to your default downloads folder.", ar: "أدخل اسم الملف لتقريرك. سيتم حفظ الملف في مجلد التنزيلات الافتراضي." },
  "saveModal.fileName": { en: "File Name", ar: "اسم الملف" },
  "saveModal.save": { en: "Save Report", ar: "حفظ التقرير" },

  /* ── Use-case switcher (sidebar top dropdown) ───────────────────────── */
  "useCase.supplyChain": { en: "Supply Chain", ar: "سلسلة الإمداد" },
  "useCase.tradeKpi": { en: "TradeKPI", ar: "مؤشرات التجارة" },
  "useCase.menu.label": { en: "Use case", ar: "حالة الاستخدام" },

  /* ── TradeKPI: sidebar nav ──────────────────────────────────────────── */
  "tradeKpi.nav.overview": { en: "Trade Overview", ar: "نظرة عامة على التجارة" },
  /* The second sidebar item — labelled "Trade Intelligence" in the design.
     Key name is `…nav.highlights` for historical reasons; renaming the key
     would touch unrelated files. */
  "tradeKpi.nav.highlights": { en: "Trade Intelligence", ar: "ذكاء التجارة" },

  /* ── TradeKPI: Trade Overview page (top-level) ──────────────────────── */
  "tradeOverview.title": { en: "Trade Overview Dashboard", ar: "لوحة نظرة عامة على التجارة" },
  "tradeOverview.subtitle": {
    en: "Comprehensive UAE trade performance, partner analysis, and commodity flows",
    ar: "أداء التجارة الشامل للإمارات وتحليل الشركاء وتدفقات السلع",
  },
  "tradeOverview.tab.stats": { en: "Trade Overview", ar: "نظرة عامة على التجارة" },
  "tradeOverview.tab.partners": { en: "Trading Partners", ar: "الشركاء التجاريون" },
  "tradeOverview.tab.commodities": { en: "Trade by Commodity", ar: "التجارة حسب السلعة" },
  "tradeOverview.filter": { en: "filter", ar: "الفلتر" },
  "tradeOverview.yearLabel": { en: "Year", ar: "السنة" },

  /* ── TradeKPI: AI Summary banner ────────────────────────────────────── */
  "tradeOverview.ai.label": { en: "Trade Highlights - 2024", ar: "أبرز معاملات التجارة - 2024" },
  "tradeOverview.ai.body": {
    en: "UAE's total trade reached AED 1.54T in 2024, growing +3.7% year-over-year. Trade with 150+ countries worldwide demonstrates strong global economic integration and diversification.",
    ar: "بلغت إجمالي تجارة الإمارات 1.54 تريليون درهم عام 2024 بنمو 3.7% سنويًا. تُظهر التجارة مع أكثر من 150 دولة حول العالم اندماجًا اقتصاديًا عالميًا قويًا وتنوعًا.",
  },

  /* ── TradeKPI: KPI cards ────────────────────────────────────────────── */
  "tradeKpi.card.totalTrade": { en: "Total Trade", ar: "إجمالي التجارة" },
  "tradeKpi.card.totalExports": { en: "Total UAE Exports", ar: "إجمالي صادرات الإمارات" },
  "tradeKpi.card.reExports": { en: "Re-Exports", ar: "إعادة التصدير" },
  "tradeKpi.card.imports": { en: "Imports", ar: "الواردات" },
  "tradeKpi.card.nonOilExports": { en: "Non-Oil Exports", ar: "الصادرات غير النفطية" },
  /* Two-line YoY format used on the headline KPI cards. */
  "tradeKpi.kpi.yoyLine": {
    en: "YoY Growth ({prev} vs {curr})",
    ar: "النمو السنوي ({prev} مقارنةً بـ {curr})",
  },
  /* One-line YoY label kept for older callers (e.g. partner cards on the
     CEPA strip). */
  "tradeKpi.yoy.up": { en: "+{n}% vs prior year", ar: "+{n}% عن العام السابق" },
  "tradeKpi.yoy.down": { en: "{n}% vs prior year", ar: "{n}% عن العام السابق" },
  "tradeKpi.unit.aedBillion": { en: "B AED", ar: "مليار درهم" },

  /* ── TradeKPI: chart section headings ───────────────────────────────── */
  "tradeKpi.section.annual": { en: "Annual Trade Evolution by Type (2019-2024)", ar: "تطور التجارة السنوي حسب النوع (2019-2024)" },
  "tradeKpi.section.annual.sub": {
    en: "Individual trend charts for each trade component showing annual values with year-over-year growth rates",
    ar: "مخططات اتجاه فردية لكل مكوّن تجاري تُظهر القيم السنوية ومعدلات النمو السنوية",
  },
  /* Chart title — distinct from the KPI-card label "Total UAE Exports". */
  "tradeKpi.chart.totalExports": { en: "Total Exports", ar: "إجمالي الصادرات" },
  /* Axis + legend labels for the annual trend charts. */
  "tradeKpi.unit.billionsAed": { en: "Billions AED", ar: "مليار درهم" },
  "tradeKpi.axis.growthPct": { en: "Growth %", ar: "النمو %" },
  "tradeKpi.legend.yoyGrowth": { en: "YoY Growth %", ar: "النمو السنوي %" },
  "tradeKpi.action.downloadChart": { en: "Download chart", ar: "تنزيل المخطط" },
  /* Chart download flow — confirmation modal + branded PDF/CSV/PNG export. */
  "tradeKpi.download.modal.title":     { en: "Download chart",                            ar: "تنزيل المخطط" },
  "tradeKpi.download.modal.body":      { en: "Export “{name}” to your device. Choose a format and confirm the file name.", ar: "تصدير \"{name}\" إلى جهازك. اختر التنسيق وأكد اسم الملف." },
  "tradeKpi.download.modal.format":    { en: "Format",                                    ar: "التنسيق" },
  "tradeKpi.download.modal.filename":  { en: "File name",                                 ar: "اسم الملف" },
  "tradeKpi.download.modal.location":  { en: "Your browser will ask where to save the file.", ar: "سيطلب منك المتصفح اختيار مكان حفظ الملف." },
  "tradeKpi.download.modal.cancel":    { en: "Cancel",                                    ar: "إلغاء" },
  "tradeKpi.download.modal.download":  { en: "Download",                                  ar: "تنزيل" },
  "tradeKpi.download.modal.preparing": { en: "Preparing…",                                ar: "جارٍ التحضير…" },
  "tradeKpi.download.modal.close":     { en: "Close",                                     ar: "إغلاق" },
  "tradeKpi.download.format.pdf":      { en: "PDF",         ar: "PDF" },
  "tradeKpi.download.format.pdf.sub":  { en: "Branded report", ar: "تقرير بالعلامة التجارية" },
  "tradeKpi.download.format.csv":      { en: "CSV",         ar: "CSV" },
  "tradeKpi.download.format.csv.sub":  { en: "Raw data",    ar: "بيانات خام" },
  "tradeKpi.download.format.png":      { en: "PNG",         ar: "PNG" },
  "tradeKpi.download.format.png.sub":  { en: "Chart image", ar: "صورة المخطط" },
  "tradeKpi.download.toast.success":   { en: "Downloaded {name}", ar: "تم تنزيل {name}" },
  "tradeKpi.download.toast.error":     { en: "Download failed. Please try again.", ar: "فشل التنزيل. حاول مرة أخرى." },
  "tradeKpi.download.brand.platform":  { en: "MOFT PLATFORM", ar: "منصة وزارة الخارجية والتجارة" },
  "tradeKpi.download.brand.section":   { en: "Trade KPI · Trade Overview", ar: "مؤشر التجارة · نظرة عامة على التجارة" },
  "tradeKpi.download.brand.footer":    { en: "Generated by MOFT Platform · {date}", ar: "تم إنشاؤه بواسطة منصة MOFT · {date}" },
  "tradeKpi.section.monthly": { en: "Monthly Trade Trends (2024)", ar: "اتجاهات التجارة الشهرية (2024)" },
  "tradeKpi.section.monthly.sub": {
    en: "Monthly breakdown of UAE trade components with year-over-year growth rates (2024 vs 2023)",
    ar: "تفصيل شهري لمكوّنات تجارة الإمارات مع معدلات النمو السنوية (2024 مقارنةً بـ 2023)",
  },
  "tradeKpi.section.cepa": { en: "CEPA Partner Countries", ar: "دول الشراكة الاقتصادية الشاملة" },
  "tradeKpi.section.cepa.sub": {
    en: "Comprehensive Economic Partnership Agreements, sorted by growth rate of trade",
    ar: "اتفاقيات الشراكة الاقتصادية الشاملة، مرتبة حسب معدل نمو التجارة",
  },
  /* CEPA partner card chrome — pill label (FTA/CEPA) is kept as a raw
     English acronym since it's universally recognised, but the
     "Effective: {date}" line is translatable. */
  "tradeKpi.cepa.effective": { en: "{type} Effective: {date}", ar: "{type} ساري المفعول: {date}" },

  /* ── TradeKPI: month abbreviations (chart axis labels) ──────────────── */
  "month.short.1":  { en: "Jan", ar: "ينا" },
  "month.short.2":  { en: "Feb", ar: "فبر" },
  "month.short.3":  { en: "Mar", ar: "مار" },
  "month.short.4":  { en: "Apr", ar: "أبر" },
  "month.short.5":  { en: "May", ar: "ماي" },
  "month.short.6":  { en: "Jun", ar: "يون" },
  "month.short.7":  { en: "Jul", ar: "يول" },
  "month.short.8":  { en: "Aug", ar: "أغس" },
  "month.short.9":  { en: "Sep", ar: "سبت" },
  "month.short.10": { en: "Oct", ar: "أكت" },
  "month.short.11": { en: "Nov", ar: "نوف" },
  "month.short.12": { en: "Dec", ar: "ديس" },

  /* ── TradeKPI: Trading Partners sub-tab ─────────────────────────────── */
  /* 3 KPI cards across the top of the sub-tab. */
  "tradingPartners.kpi.count.title": { en: "Trading Partners", ar: "الشركاء التجاريون" },
  "tradingPartners.kpi.count.sub":   { en: "Countries worldwide", ar: "دولة حول العالم" },
  "tradingPartners.kpi.top.title":   { en: "Top Partner", ar: "الشريك الأول" },
  "tradingPartners.kpi.top.sub":     { en: "{value} AED in 2024", ar: "{value} درهم في 2024" },
  "tradingPartners.kpi.avg.title":   { en: "Average Growth (YoY)", ar: "متوسط النمو السنوي" },
  "tradingPartners.kpi.avg.sub":     { en: "Top {n} partners", ar: "أفضل {n} شريكًا" },
  /* Top Growth Leaders panel (right column). */
  "tradingPartners.leaders.title":   { en: "Top Growth Leaders", ar: "أعلى الشركاء نموًا" },
  "tradingPartners.leaders.sub":     { en: "Partners with highest YoY growth rates", ar: "الشركاء بأعلى معدلات نمو سنوية" },
  /* Horizontal bar chart card. */
  "tradeKpi.partners.chartTitle":    { en: "Top 10 Trading Partners by Volume (2024)", ar: "أفضل 10 شركاء تجاريين حسب الحجم (2024)" },
  "tradeKpi.partners.chartSub":      { en: "Countries ranked by total bilateral trade value", ar: "الدول مرتبة حسب إجمالي القيمة التجارية الثنائية" },
  "tradeKpi.partners.chartLabel":    { en: "Top Partners", ar: "أهم الشركاء" },
  "tradeKpi.partners.chartLegend":   { en: "Trade Value (B AED)", ar: "قيمة التجارة (مليار درهم)" },
  /* Legacy keys retained for the table at the bottom (kept for now —
     the table is still rendered below the new top section). */
  "tradeKpi.partners.kpiTitle":      { en: "Top 16 Partners — combined trade", ar: "أهم 16 شريكًا — إجمالي التجارة" },
  "tradeKpi.partners.leadership":    { en: "Market Leadership", ar: "ريادة السوق" },
  "tradeKpi.partners.leadership.sub": {
    en: "Top partner this year by combined trade value.",
    ar: "أكبر شريك هذا العام بإجمالي القيمة التجارية.",
  },
  "tradeKpi.partners.tableTitle":    { en: "Complete Top 16 Trading Partners", ar: "قائمة كاملة لأهم 16 شريكًا تجاريًا" },
  "tradeKpi.partners.tableSub": {
    en: "Detailed breakdown of bilateral trade values, exports, imports, and growth rates.",
    ar: "تفصيل شامل للقيم التجارية الثنائية والصادرات والواردات ومعدلات النمو.",
  },
  "tradeKpi.partners.search": { en: "Search partners...", ar: "ابحث عن الشركاء..." },
  "tradeKpi.col.rank": { en: "#", ar: "#" },
  "tradeKpi.col.year": { en: "Year", ar: "السنة" },
  "tradeKpi.col.month": { en: "Month", ar: "الشهر" },
  "tradeKpi.col.country": { en: "Country", ar: "الدولة" },
  "tradeKpi.col.totalTrade": { en: "Total Trade", ar: "إجمالي التجارة" },
  "tradeKpi.col.exports": { en: "Exports", ar: "الصادرات" },
  "tradeKpi.col.imports": { en: "Imports", ar: "الواردات" },
  "tradeKpi.col.growth": { en: "YoY Growth", ar: "النمو السنوي" },
  "tradeKpi.col.share": { en: "Share", ar: "الحصة" },

  /* ── TradeKPI: Stats by Commodity sub-tab ───────────────────────────── */
  /* Top-section header + LEFT column copy. */
  "tradeKpi.commodities.header.title":   { en: "Trade by Commodity (2024 Annual)", ar: "التجارة حسب السلعة (السنوي 2024)" },
  "tradeKpi.commodities.header.sub":     {
    en: "Analysis of UAE trade flows organized by Harmonized System (HS) commodity categories. HS Sections represent the 21 major product groups defined by the World Customs Organization.",
    ar: "تحليل تدفقات التجارة الإماراتية مصنّفة حسب فئات السلع في النظام المنسّق (HS). تمثّل أقسام HS الـ21 مجموعة منتجات رئيسية وفق منظمة الجمارك العالمية.",
  },
  "tradeKpi.commodities.kpi.topExport":  { en: "Top Export Commodity", ar: "أعلى سلعة تصدير" },
  "tradeKpi.commodities.kpi.topImport":  { en: "Top Import Commodity", ar: "أعلى سلعة استيراد" },
  "tradeKpi.commodities.kpi.fastest":    { en: "Fastest Growing Category", ar: "الفئة الأسرع نموًا" },
  "tradeKpi.commodities.kpi.cagrLabel":  { en: "3-Year CAGR", ar: "نمو سنوي مركّب لـ3 سنوات" },
  /* Opportunity Spotlight panel. */
  "tradeKpi.commodities.opportunity.title": { en: "Opportunity Spotlight", ar: "بقعة الفرص" },
  "tradeKpi.commodities.opportunity.sub":   {
    en: "Strategic opportunities: high-value growth leaders and emerging high-growth categories",
    ar: "فرص استراتيجية: قادة نمو ذوو قيمة عالية وفئات ناشئة بنمو مرتفع",
  },
  "tradeKpi.commodities.bucket.sweet":      { en: "Sweet Spot (High Value + High Growth)", ar: "النقطة الذهبية (قيمة عالية + نمو مرتفع)" },
  "tradeKpi.commodities.bucket.emerging":   { en: "Emerging (High Growth Potential)", ar: "ناشئة (إمكانية نمو عالية)" },
  "tradeKpi.commodities.bucket.cagr":       { en: "3yr CAGR", ar: "نمو مركّب 3 سنوات" },
  "tradeKpi.commodities.bucket.exports":    { en: "{value} AED exports", ar: "{value} درهم صادرات" },
  /* RIGHT column — Growth Analysis chart. */
  "tradeKpi.commodities.growth.title":   { en: "Growth Analysis (3-Year CAGR)", ar: "تحليل النمو (نمو مركّب 3 سنوات)" },
  "tradeKpi.commodities.growth.sub":     {
    en: "Fastest growing commodity categories from 2021 to 2024",
    ar: "أسرع فئات السلع نموًا من 2021 إلى 2024",
  },
  "tradeKpi.commodities.growth.cardTitle": { en: "Fastest Growing Categories – Exports & Re-Exports", ar: "أسرع الفئات نموًا – الصادرات وإعادة التصدير" },
  "tradeKpi.commodities.growth.cardSub":   {
    en: "Top 10 categories by export growth showing both exports and re-exports 3-year CAGR (2021-2024)",
    ar: "أفضل 10 فئات حسب نمو الصادرات، تُظهر كلًّا من الصادرات وإعادة التصدير بنمو مركّب لـ3 سنوات (2021-2024)",
  },
  "tradeKpi.commodities.growth.comparison": { en: "Growth Comparison", ar: "مقارنة النمو" },
  "tradeKpi.commodities.growth.legend.exports":   { en: "Exports Growth (% CAGR)", ar: "نمو الصادرات (% CAGR)" },
  "tradeKpi.commodities.growth.legend.reExports": { en: "Re-Exports Growth (% CAGR)", ar: "نمو إعادة التصدير (% CAGR)" },
  /* Trade Flow Breakdown by Activity — 4 charts in 2x2 (Figma redesign).
     Title + subtitle copy aligned with the design, plus a per-chart
     subtitle, inner gold label, and bottom legend. */
  "tradeKpi.commodities.perf.title":   { en: "Trade Flow Breakdown by Activity", ar: "تحليل تدفق التجارة حسب النشاط" },
  "tradeKpi.commodities.perf.sub":     {
    en: "Top 10 commodities by total trade value, separated by trade activity",
    ar: "أفضل 10 سلع حسب إجمالي قيمة التجارة، مفصولة حسب نشاط التجارة",
  },
  /* Per-chart title + subtitle + inner gold label + legend. */
  "tradeKpi.commodities.chartExports":           { en: "Top 10 Export Categories",          ar: "أفضل 10 فئات تصدير" },
  "tradeKpi.commodities.chartExports.sub":       { en: "Highest value exports by product type", ar: "أعلى الصادرات قيمةً حسب نوع المنتج" },
  "tradeKpi.commodities.chartExports.inner":     { en: "Exports", ar: "الصادرات" },
  "tradeKpi.commodities.chartExports.legend":    { en: "Export Value (B AED)", ar: "قيمة الصادرات (مليار درهم)" },
  "tradeKpi.commodities.chartReExports":         { en: "Top 10 Re-Export Categories",        ar: "أفضل 10 فئات إعادة تصدير" },
  "tradeKpi.commodities.chartReExports.sub":     { en: "Goods imported then exported to other countries", ar: "سلع مستوردة ثم مُعاد تصديرها إلى دول أخرى" },
  "tradeKpi.commodities.chartReExports.inner":   { en: "Re-Exports", ar: "إعادة التصدير" },
  "tradeKpi.commodities.chartReExports.legend":  { en: "Re-Export Value (B AED)", ar: "قيمة إعادة التصدير (مليار درهم)" },
  "tradeKpi.commodities.chartImports":           { en: "Top 10 Import Categories",           ar: "أفضل 10 فئات استيراد" },
  "tradeKpi.commodities.chartImports.sub":       { en: "Highest value imports by product type", ar: "أعلى الواردات قيمةً حسب نوع المنتج" },
  "tradeKpi.commodities.chartImports.inner":     { en: "Imports", ar: "الواردات" },
  "tradeKpi.commodities.chartImports.legend":    { en: "Import Value (B AED)", ar: "قيمة الواردات (مليار درهم)" },
  "tradeKpi.commodities.chartBalance":           { en: "Trade Balance by Category",          ar: "الميزان التجاري حسب الفئة" },
  "tradeKpi.commodities.chartBalance.sub":       {
    en: "Net trade position for top 15 categories. Positive = Export Surplus (UAE sells more than buys) | Negative = Import Deficit (UAE buys more than sells)",
    ar: "صافي الموقف التجاري لأفضل 15 فئة. موجب = فائض في الصادرات (الإمارات تبيع أكثر مما تشتري) | سالب = عجز في الواردات (الإمارات تشتري أكثر مما تبيع)",
  },
  "tradeKpi.commodities.chartBalance.inner":     { en: "Commodity Trade Balance", ar: "الميزان التجاري للسلع" },
  "tradeKpi.commodities.chartBalance.legend":    { en: "Trade Balance (B AED)", ar: "الميزان التجاري (مليار درهم)" },
  /* Complete Commodity Analysis table. */
  "tradeKpi.commodities.tableTitle": { en: "Complete Commodity Analysis", ar: "تحليل شامل للسلع" },
  "tradeKpi.commodities.tableSub": {
    en: "All HS chapter categories ranked by total trade value with exports, imports, and growth metrics.",
    ar: "جميع فئات فصول HS مرتبة حسب إجمالي قيمة التجارة مع الصادرات والواردات ومقاييس النمو.",
  },
  "tradeKpi.col.hsChapter": { en: "HS Chapter", ar: "فصل HS" },
  "tradeKpi.col.category": { en: "Category", ar: "الفئة" },

  /* ── TradeKPI: Trade Intelligence placeholder ───────────────────────── */
  "tradeHighlights.title": { en: "Trade Intelligence", ar: "ذكاء التجارة" },
  "tradeHighlights.subtitle": {
    en: "AI-curated narrative summaries of the most important trade events and trends.",
    ar: "ملخصات سردية معدّة بالذكاء الاصطناعي لأهم أحداث واتجاهات التجارة.",
  },
  "tradeHighlights.comingSoon.title": { en: "Trade Intelligence is coming soon", ar: "ذكاء التجارة قريبًا" },
  "tradeHighlights.comingSoon.body": {
    en: "We are wrapping up the design for this view. It will feature AI-generated narrative briefings, anomaly callouts, and curated partner stories.",
    ar: "نحن في طور إنهاء تصميم هذا العرض. سيتضمن موجزات سردية مُولّدة بالذكاء الاصطناعي وتنبيهات للحالات الشاذة وقصص الشركاء المختارة.",
  },

  /* ── Language switcher menu ─────────────────────────────────────────── */
  "lang.menu.english": { en: "English", ar: "English" },
  "lang.menu.arabic": { en: "العربية", ar: "العربية" },

  /* ── Map controls (right-edge stack on Global Monitor) ──────────────── */
  "map.maximize": { en: "Maximize map", ar: "تكبير الخريطة" },
  "map.minimize": { en: "Restore map", ar: "استعادة الخريطة" },
  "map.resetView": { en: "Reset to world view", ar: "العودة إلى عرض العالم" },
  "map.zoomIn": { en: "Zoom in", ar: "تكبير" },
  "map.zoomOut": { en: "Zoom out", ar: "تصغير" },

  /* ── AI Assistant (floating chat widget, global) ────────────────────── */
  "ai.title": { en: "AI Assistant", ar: "المساعد الذكي" },
  "ai.welcome": {
    en: "Supply chain intelligence is ready. Ask me about active risks, import dependencies, or sourcing alternatives",
    ar: "ذكاء سلسلة الإمداد جاهز. اسألني عن المخاطر النشطة أو اعتماديات الاستيراد أو بدائل التوريد",
  },
  "ai.placeholder": { en: "Ask about supply chain...", ar: "اسأل عن سلسلة الإمداد..." },
  "ai.open": { en: "Open AI Assistant", ar: "افتح المساعد الذكي" },
  "ai.close": { en: "Close AI Assistant", ar: "أغلق المساعد الذكي" },
  "ai.reset": { en: "Reset conversation", ar: "إعادة تعيين المحادثة" },
  "ai.send": { en: "Send", ar: "إرسال" },
  "ai.placeholderResponse": {
    en: "This is a preview — connect to an AI backend to enable real answers.",
    ar: "هذه نسخة تجريبية — يلزم ربطها بخدمة ذكاء اصطناعي لتفعيل الإجابات الحقيقية.",
  },

  /* ── Global search (Global Monitor header) ──────────────────────────── */
  "search.results.heading": { en: "Search results for", ar: "نتائج البحث عن" },
  "search.matches": { en: "{n} matches", ar: "{n} نتيجة" },
  "search.section.risks": { en: "Risks", ar: "المخاطر" },
  "search.section.dependencies": { en: "Dependencies", ar: "الاعتماديات" },
  "search.section.criticalGoods": { en: "Critical Goods", ar: "السلع الحيوية" },
  "search.section.countries": { en: "Countries", ar: "الدول" },
  "search.clear": { en: "Clear search", ar: "مسح البحث" },
  "search.placeholder.global": {
    en: "Search risks, products, countries...",
    ar: "ابحث في المخاطر والمنتجات والدول...",
  },
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS;
