(() => {
  "use strict";

  // Public campaign references contain no visitor identifier.
  const campaigns = [
    { tag: "bowdy_riyadh_crm", id: "24679546015", service: "crm-development", code: "BW-CRM" },
    { tag: "bowdy_riyadh_chatbots", id: "24668428794", service: "ai-chatbots", code: "BW-BOT" },
    { tag: "bowdy_riyadh_maps", id: "24668427774", service: "google-business-profile", code: "BW-MAPS" },
    { tag: "bowdy_riyadh_web", id: "24668429250", service: "web-development", code: "BW-WEB" },
    { tag: "bowdy_riyadh_agents", id: "24673232861", service: "ai-agents", code: "BW-AI" },
  ];
  const page = new URL(window.location.href);
  const params = page.searchParams;
  const isBrief = path => /^\/(?:en\/)?contact\/$/.test(path);
  const selected = params.get("service");
  const paid = params.get("utm_source") === "google" && params.get("utm_medium") === "cpc";
  const hasCampaignTags = ["utm_source", "utm_medium", "utm_campaign", "utm_id"].some(key => params.has(key));
  const campaign = paid
    ? campaigns.find(item => item.tag === params.get("utm_campaign") && item.id === params.get("utm_id"))
    : !hasCampaignTags && isBrief(page.pathname) && campaigns.find(item => item.code === params.get("bw_ref"));
  if (!campaign) return;
  if (isBrief(page.pathname) && selected !== campaign.service) return;
  if (page.pathname.includes("/services/") && !page.pathname.endsWith("/services/" + campaign.service + "/")) return;

  const en = document.documentElement.lang.startsWith("en");
  const reference = (en ? "Campaign reference " : "مرجع الحملة ") + campaign.code;
  const form = document.querySelector("[data-contact-form], [data-contact-form-en]");
  const codeNote = document.createElement("small");
  codeNote.dir = "auto";
  codeNote.textContent = reference;
  const permitted = () => {
    try { return localStorage.getItem("bowdy.ads-measurement.v2") === "granted"; }
    catch { return false; }
  };
  let allowed = permitted();
  const serviceMatches = () => !form || form.elements.service.value === campaign.service;
  const isOurs = url => url.protocol === "https:" && (
    (url.hostname === "wa.me" && /^\/966598447530\/?$/.test(url.pathname)) ||
    (url.hostname === "api.whatsapp.com" && url.searchParams.get("phone") === "966598447530")
  );
  function updateLink(link) {
    const url = new URL(link.href, page);
    if (isOurs(url)) {
      const before = url.searchParams.get("text") || "";
      const withoutRef = before === reference ? "" : before.endsWith("\n\n" + reference)
        ? before.slice(0, -(reference.length + 2)) : before;
      const after = allowed && serviceMatches() ? [withoutRef, reference].filter(Boolean).join("\n\n") : withoutRef;
      if (after === before) return;
      if (after) url.searchParams.set("text", after);
      else url.searchParams.delete("text");
    } else if (url.origin === page.origin && isBrief(url.pathname) && url.searchParams.get("service") === campaign.service &&
        !url.searchParams.has("intent")) {
      if (allowed && serviceMatches()) url.searchParams.set("bw_ref", campaign.code);
      else if (url.searchParams.get("bw_ref") === campaign.code) url.searchParams.delete("bw_ref");
    } else return;
    if (link.href !== url.href) link.href = url.href;
  }
  function refresh() {
    if (form) form.dataset.bowdyCampaignReference = allowed && serviceMatches() ? reference : "";
    for (const link of document.querySelectorAll("a[href]")) updateLink(link);
    const placement = document.querySelector(".campaign-contact");
    if (allowed && placement && !codeNote.isConnected) placement.append(codeNote);
    if (!allowed && codeNote.isConnected) codeNote.remove();
  }

  window.addEventListener("bowdy:ads-choice", event => { allowed = event.detail === true; refresh(); });
  window.addEventListener("storage", event => {
    if (event.key === "bowdy.ads-measurement.v2" || event.key === null) { allowed = permitted(); refresh(); }
  });
  window.addEventListener("pageshow", () => { allowed = permitted(); refresh(); });
  form?.elements.service.addEventListener("change", refresh);
  window.addEventListener("click", event => {
    const link = event.target.closest?.("a[href]");
    if (link) updateLink(link);
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", refresh, { once: true });
  else refresh();
})();
