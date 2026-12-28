const journeys = {
  "crm-development": {
    "message": "أبغى عرضًا لنظام إدارة العملاء. عدد مستخدمي الفريق تقريبًا ___، ونحتاج تطوير نظام / ربط نظامنا الحالي.",
    "topics": {
      "new-crm": "السلام عليكم، نحتاج نظام CRM لشركتنا. نتابع طلبات العملاء حاليًا عن طريق ___.",
      "crm-integration": "أبغى أربط طلبات الموقع بنظام العملاء. اسم النظام عندنا ___."
    }
  },
  "ai-chatbots": {
    "message": "أبغى شات بوت لنشاطنا. القناة موقع / واتساب، وأكثر سؤال يتكرر عندنا هو ___.",
    "topics": {
      "whatsapp-bot": "أحتاج شات بوت لواتساب نشاطي. أكثر سؤال يتكرر عندنا هو ___.",
      "website-assistant": "أحتاج مساعد محادثة للموقع. هذا رابط الموقع ___."
    }
  },
  "google-business-profile": {
    "message": "أبغى مساعدة في ملف نشاطي. اسم النشاط ___، المدينة ___، والحالة إنشاء / تحقق / إدارة. رابط الملف إن وجد ___.",
    "topics": {
      "new-profile": "عندي نشاط وأبغى أجهز ملفه على الخرائط. اسم النشاط والحي ___.",
      "profile-verification": "أحتاج مساعدة في تحقق ملف نشاطي. آخر خطوة ظهرت لي هي ___.",
      "profile-management": "أبغى مراجعة ملف نشاطنا. هذا رابط الملف ___."
    }
  },
  "web-development": {
    "message": "أبغى عرض سعر لموقع شركة. نشاطنا ___، ونحتاج موقعًا جديدًا / تطوير موقعنا الحالي، والرابط إن وجد ___.",
    "topics": {
      "new-website": "أبغى عرض سعر لموقع شركة. أهم خدمة نبي نعرضها هي ___.",
      "website-redesign": "نحتاج نطوّر موقع الشركة. رابط الموقع الحالي ___."
    }
  },
  "ai-agents": {
    "message": "نحتاج وكيل ذكاء اصطناعي لمهمة ___. الفريق المسؤول ___، والأدوات المستخدمة حاليًا ___.",
    "topics": {
      "workflow-agent": "عندنا مهمة متكررة نبي نؤتمتها. المهمة هي ___.",
      "knowledge-assistant": "نحتاج مساعدًا يبحث في أدلة الشركة. أحد الأسئلة التي تتكرر بين الموظفين هو ___."
    }
  }
};

const sitelinkPages = new Set([
  "experience/index.html", "agents/index.html", "work/index.html",
  "work/tawod/index.html", "work/ameen/index.html", "work/alargan-crm/index.html",
]);

export function addCampaignReference(html, path) {
  const isBrief = path === "contact/index.html" || path === "en/contact/index.html";
  const isService = Object.hasOwn(journeys, path.match(/^services\/([^/]+)\/index\.html$/)?.[1]);
  if (!isBrief && !isService && !sitelinkPages.has(path)) return html;
  return html.replace("</head>", '<script defer src="/assets/js/campaign-reference.js?v=20261228-1"></script></head>');
}

export function addCampaignMeasurement(html, path, phone, whatsapp) {
  if (!phone || !whatsapp) return html;
  const services = Object.keys(journeys);
  const onBrief = path === "contact/index.html";
  const onSitelink = sitelinkPages.has(path);
  if (!onSitelink && !onBrief && !services.some(slug => path === "services/" + slug + "/index.html")) return html;
  let filter = "";
  if (onSitelink) filter = ' data-campaign-sitelink="true"';
  if (onBrief) filter = ' data-brief-services="' + services.join(" ") + '"';
  const assets = '<link rel="stylesheet" href="/assets/css/ads-consent.css?v=20261124-contact2">' +
    '<script defer src="/assets/js/ads-contact.js?v=20261228-ref" data-phone="' + phone +
    '" data-whatsapp="' + whatsapp + '"' + filter + '></script>';
  return html.replace("</head>", assets + "</head>");
}

export function addCampaignContact(html, service, phone, whatsapp) {
  const journey = journeys[service];
  if (!journey) return html;
  const marker = /<div class="(bs-hero-actions|hero-actions)">/;
  const matched = html.match(marker);
  if (!matched) throw new Error("Missing contact placement on " + service);
  const button = matched[1] === "bs-hero-actions" ? "bs-button" : "button";
  const secondary = button === "button" ? "button button-ghost" : "bs-button bs-button-outline";
  const url = new URL(whatsapp);
  url.searchParams.set("text", journey.message);
  const href = url.href;
  const direct = '<a class="' + button + '" href="tel:' + phone + '">اتصل بفريق باودي</a>' +
    '<a class="' + secondary + '" data-service-whatsapp href="' + href + '">راسلنا على واتساب</a>';
  // Keep the detailed brief and demo as secondary links after direct contact.
  return html.replace(marker, opening => '<div class="campaign-contact">' + opening + direct +
      '</div></div>' + opening)
    .replace(/(class="floating-whatsapp" href=")[^"]+"/, (_, start) => start + href + '"')
    .replace("</body>", '<script type="application/json" id="service-contact-topics">' +
      JSON.stringify(journey.topics).replaceAll("<", "\\u003c") + '</script>' +
      '<script defer src="/assets/js/service-contact.js?v=20261226-1"></script></body>')
    .replace("</head>", '<link rel="stylesheet" href="/assets/css/service-contact.css?v=20261226-1"></head>');
}
