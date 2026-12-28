import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { addCampaignReference } from "../../src/campaign-contact.mjs";

const script = await readFile(new URL("../../assets/js/campaign-reference.js", import.meta.url), "utf8");
const cases = [
  ["crm", "24679546015", "crm-development", "BW-CRM"],
  ["chatbots", "24668428794", "ai-chatbots", "BW-BOT"],
  ["maps", "24668427774", "google-business-profile", "BW-MAPS"],
  ["web", "24668429250", "web-development", "BW-WEB"],
  ["agents", "24673232861", "ai-agents", "BW-AI"],
];
function page(path, granted = true, service = "") {
  const location = new URL(path, "https://bowdylabs.com");
  const window = Object.assign(new EventTarget(), { location });
  const form = { dataset: {}, elements: { service: Object.assign(new EventTarget(), { value: service }) } };
  const note = { isConnected: false, remove() { this.isConnected = false; } };
  const placement = { append(element) { element.isConnected = true; } };
  const target = "https://wa.me/966598447530?text=Hello";
  const links = [target, "/contact/?service=" + service + "#project-brief", "https://wa.me/966500000000?text=other", "tel:+966598447530", "https://other.example/contact/?service=" + service]
    .map(href => ({ href: new URL(href, location).href }));
  const document = Object.assign(new EventTarget(), {
    readyState: "complete", documentElement: { lang: location.pathname.startsWith("/en/") ? "en" : "ar" },
    createElement: () => note, querySelectorAll: () => links,
    querySelector: selector => selector === ".campaign-contact" ? placement : (location.pathname.endsWith("/contact/") ? form : null),
  });
  vm.runInNewContext(script, { window, document, URL, URLSearchParams,
    localStorage: { getItem: () => granted ? "granted" : "denied" } });
  return { links, form, note, choice(value) {
    const event = new Event("bowdy:ads-choice"); Object.defineProperty(event, "detail", { value }); window.dispatchEvent(event);
  } };
}
const search = (name, id) => "?utm_source=google&utm_medium=cpc&utm_campaign=bowdy_riyadh_" + name + "&utm_id=" + id + "&gclid=should-never-leave";
for (const [suffix, id, slug, code] of cases) {
  test("paid " + slug + " adds the removable reference and preserves the original destinations", () => {
    const h = page("/services/" + slug + "/" + search(suffix, id), false, slug);
    assert.equal(new URL(h.links[0].href).searchParams.get("text"), "Hello");
    assert.equal(h.note.isConnected, false);
    h.choice(true); h.choice(true);
    assert.equal(new URL(h.links[0].href).searchParams.get("text"), "Hello\n\nمرجع الحملة " + code);
    assert.equal(new URL(h.links[1].href).searchParams.get("bw_ref"), code);
    assert.equal(new URL(h.links[1].href).hash, "#project-brief");
    assert.equal(h.note.textContent, "مرجع الحملة " + code);
    assert.equal(h.note.isConnected, true);
    assert.ok(h.links.every(link => !link.href.includes("should-never-leave")));
    assert.equal(h.links[2].href, "https://wa.me/966500000000?text=other");
    assert.equal(h.links[3].href, "tel:+966598447530");
    assert.equal(new URL(h.links[4].href).searchParams.has("bw_ref"), false);
    h.choice(false);
    assert.equal(h.note.isConnected, false);
    assert.equal(new URL(h.links[0].href).searchParams.get("text"), "Hello");
    assert.equal(new URL(h.links[1].href).searchParams.has("bw_ref"), false);
  });
}
test("mismatched, organic and unrecognized visits do not acquire a campaign reference", () => {
  const [name, id, slug] = cases[0];
  for (const path of ["/services/" + slug + "/", "/services/" + slug + "/?bw_ref=BW-CRM", "/services/ai-agents/" + search(name, id),
    "/services/" + slug + "/" + search(name, "123"), "/services/" + slug + "/" + search(name, id).replace("medium=cpc","medium=organic"),
    "/contact/?service=ai-agents&bw_ref=BW-CRM", "/contact/?service=crm-development&bw_ref=BW-CRM&utm_source=another"]) {
    assert.equal(new URL(page(path,true,slug).links[0].href).searchParams.get("text"), "Hello");
  }
});
test("both briefs retain a public code only for the corresponding service and consent", () => {
  for (const lang of ["", "/en"]) {
    const h = page(lang + "/contact/?service=crm-development&bw_ref=BW-CRM", true, "crm-development");
    assert.match(h.form.dataset.bowdyCampaignReference, /BW-CRM$/);
    h.form.elements.service.value = "ai-agents";
    h.form.elements.service.dispatchEvent(new Event("change"));
    assert.equal(h.form.dataset.bowdyCampaignReference, "");
    assert.equal(new URL(h.links[0].href).searchParams.get("text"), "Hello");
  }
});
test("reference script is scoped to the campaign journeys", () => {
  const html = "<head></head><body></body>";
  for (const path of ["contact/index.html","en/contact/index.html","work/tawod/index.html","services/ai-chatbots/index.html"])
    assert.match(addCampaignReference(html,path), /campaign-reference\.js/);
  for (const path of ["index.html","alarjancrm/index.html","services/booking-systems/index.html"])
    assert.equal(addCampaignReference(html,path), html);
});
