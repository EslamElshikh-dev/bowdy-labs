(() => {
  "use strict";
  const { phone, whatsapp, briefServices, campaignSitelink } = document.currentScript.dataset;
  const query = new URLSearchParams(window.location.search);
  if (briefServices && !briefServices.split(" ").includes(query.get("service"))) return;
  if (campaignSitelink) {
    if (query.get("utm_source") !== "google" || query.get("utm_medium") !== "cpc") return;
    const services = new Map([
      ["bowdy_riyadh_crm", "crm-development"], ["bowdy_riyadh_chatbots", "ai-chatbots"],
      ["bowdy_riyadh_maps", "google-business-profile"], ["bowdy_riyadh_web", "web-development"],
      ["bowdy_riyadh_agents", "ai-agents"],
    ]);
    const service = services.get(query.get("utm_campaign"));
    if (!service) return;
    // Keep the brief relevant without forwarding ad or customer identifiers in its URL.
    for (const link of document.querySelectorAll("a[href]")) {
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== "/contact/" || url.search) continue;
      url.searchParams.set("service", service);
      link.href = url.href;
    }
  }
  const tagId = phone.split("/")[0];
  const en = document.documentElement.lang.startsWith("en");
  const legacyKey = "bowdy.ads-measurement";
  const key = "bowdy.ads-measurement.v2";
  let choice;
  try {
    choice = localStorage.getItem(key);
    if (!choice && localStorage.getItem(legacyKey) === "denied") choice = "denied";
  } catch { /* A choice can still last for this page. */ }

  const banner = document.createElement("section");
  banner.className = "ads-consent";
  banner.setAttribute("aria-label", en ? "Ad measurement preferences" : "تفضيلات قياس الإعلانات");
  const copy = document.createElement("span");
  copy.textContent = en
    ? "May we measure call and WhatsApp clicks with Google Ads cookies and add a removable campaign reference to WhatsApp drafts?"
    : "هل تسمح بقياس ضغطات الاتصال وواتساب بملفات ارتباط Google Ads، وإضافة رمز الحملة إلى مسودة واتساب؟ يمكنك حذف الرمز قبل الإرسال.";
  const footer = document.querySelector(".footer-legal");
  function button(label, action) {
    const control = document.createElement("button");
    control.type = "button";
    control.textContent = label;
    control.addEventListener("click", action);
    return control;
  }

  let loaded = false;
  function tag() { window.dataLayer.push(arguments); }
  function consent(allowed) {
    return {
      ad_storage: allowed ? "granted" : "denied",
      ad_user_data: allowed ? "granted" : "denied",
      analytics_storage: "denied",
      ad_personalization: "denied",
    };
  }
  function start() {
    if (loaded) {
      tag("consent", "update", consent(true));
      return;
    }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    tag("consent", "default", consent(false));
    tag("consent", "update", consent(true));
    tag("js", new Date());
    tag("config", tagId, {
      send_page_view: false, allow_ad_personalization_signals: false, allow_enhanced_conversions: false,
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(tagId);
    document.head.append(script);
  }
  function choose(allowed) {
    choice = allowed ? "granted" : "denied";
    try {
      localStorage.setItem(key, choice);
      localStorage.setItem(legacyKey, choice);
    } catch { /* Retain the in-memory choice. */ }
    if (allowed) start();
    else if (loaded) tag("consent", "update", consent(false));
    window.dispatchEvent?.(new CustomEvent("bowdy:ads-choice", { detail: allowed }));
    banner.hidden = true;
    if (reopened) preferences.focus();
  }
  const accept = button(en ? "Allow" : "أسمح", () => choose(true));
  const decline = button(en ? "Decline" : "أرفض", () => choose(false));
  const policy = document.createElement("a");
  policy.href = en ? "/en/privacy/" : "/privacy/";
  policy.textContent = en ? "Privacy" : "الخصوصية";
  banner.append(copy, accept, decline, policy);
  let reopened = false;
  const preferences = button(en ? "Ad measurement" : "قياس الإعلانات", () => {
    reopened = true;
    banner.hidden = false;
    accept.focus();
  });
  preferences.className = "ads-preferences";
  footer?.append(preferences);
  banner.hidden = choice === "granted" || choice === "denied";
  const header = document.querySelector(".site-header");
  if (header) header.after(banner);
  else document.body.prepend(banner);
  if (choice === "granted") start();

  window.addEventListener("bowdy:contact-click", ({ detail }) => {
    if (choice !== "granted" || !["phone", "whatsapp"].includes(detail?.channel)) return;
    tag("event", "conversion", {
      send_to: detail.channel === "phone" ? phone : whatsapp,
      transaction_id: detail.id,
    });
  });
})();
