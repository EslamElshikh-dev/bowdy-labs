import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { addCampaignMeasurement } from "../../src/campaign-contact.mjs";

const page = "<html><head></head><body></body></html>";
const phone = "AW-123/syntheticPhone";
const whatsapp = "AW-123/syntheticWhatsApp";
const source = await readFile(new URL("../../assets/js/ads-contact.js", import.meta.url), "utf8");
const slugs = ["crm-development", "ai-chatbots", "google-business-profile", "web-development", "ai-agents"];

test("only the approved pages and service-specific project brief receive the opt-in", () => {
  for (const slug of slugs) {
    const html = addCampaignMeasurement(page, "services/" + slug + "/index.html", phone, whatsapp);
    assert.ok(html.includes('data-phone="' + phone + '"'));
    assert.ok(html.includes('data-whatsapp="' + whatsapp + '"'));
    assert.ok(!html.includes("data-brief-services"));
  }
  const brief = addCampaignMeasurement(page, "contact/index.html", phone, whatsapp);
  assert.deepEqual(brief.match(/data-brief-services="([^"]+)"/)[1].split(" ").sort(), [...slugs].sort());
  for (const path of ["index.html", "en/contact/index.html", "services/booking-systems/index.html", "alarjancrm/index.html"]) {
    assert.equal(addCampaignMeasurement(page, path, phone, whatsapp), page);
  }
  assert.equal(addCampaignMeasurement(page, "services/ai-agents/index.html", "", ""), page);
});

test("generic and unrelated contact briefs do not initialize ad measurement", () => {
  for (const search of ["", "?service=cybersecurity", "?service=constructor"]) {
    vm.runInNewContext(source, {
      URLSearchParams, window: { location: { search } },
      document: { currentScript: { dataset: { phone, whatsapp, briefServices: slugs.join(" ") } } },
    });
  }
});

test("only an opted-in direct click emits the matching conversion with its event ID", () => {
  const handles = new Map(), buttons = [], scripts = [];
  const makeElement = type => {
    const element = { append() {}, addEventListener(_, callback) { element.press = callback; } };
    if (type === "button") buttons.push(element);
    return element;
  };
  const window = { location: { search: "?service=ai-agents" }, addEventListener(type, fn) { handles.set(type, fn); } };
  const document = {
    currentScript: { dataset: { phone, whatsapp, briefServices: slugs.join(" ") } },
    documentElement: { lang: "ar" }, querySelector: () => null,
    createElement(type) { return Object.assign(makeElement(type), { setAttribute() {} }); },
    head: { append(node) { scripts.push(node); } }, body: { prepend() {} },
  };
  vm.runInNewContext(source, { URLSearchParams, window, document,
    localStorage: { getItem: () => null, setItem() {} } });
  const click = (channel, id) => handles.get("bowdy:contact-click")({ detail: { channel, id } });
  click("phone", "before");
  assert.equal(window.dataLayer, undefined);
  assert.equal(scripts.length, 0);
  buttons.find(b => b.textContent === "أسمح").press();
  click("phone", "p1");
  click("whatsapp", "w2");
  click("demo", "d3");
  buttons.find(b => b.textContent === "أرفض").press();
  click("whatsapp", "after");
  assert.equal(scripts.length, 1);
  assert.deepEqual(window.dataLayer.filter(c => c[0] === "event").map(c => [c[2].send_to, c[2].transaction_id]).join("|"),
    [[phone, "p1"], [whatsapp, "w2"]].join("|"));
});

const sitelinks = ["experience", "agents", "work", "work/tawod", "work/ameen", "work/alargan-crm"];
const analytics = await readFile(new URL("../../assets/js/analytics.js", import.meta.url), "utf8");

test("only the six Arabic sitelink paths get the paid-landing marker", () => {
  for (const path of sitelinks) {
    const html = addCampaignMeasurement(page, path + "/index.html", phone, whatsapp);
    assert.match(html, /data-campaign-sitelink="true"/);
    assert.match(html, /ads-contact\.js\?v=20261227-sitelinks/);
    assert.equal(addCampaignMeasurement(page, "en/" + path + "/index.html", phone, whatsapp), page);
  }
  assert.equal(addCampaignMeasurement(page, "work/unrelated/index.html", phone, whatsapp), page);
  assert.equal(addCampaignMeasurement(page, "agents/index.html", "", ""), page);
});

test("organic, unrelated and malformed sitelink tags never initialize or rewrite links", () => {
  for (const search of ["", "?service=ai-agents", "?gclid=test", "?utm_source=google&utm_medium=organic&utm_campaign=bowdy_riyadh_crm",
    "?utm_source=another&utm_medium=cpc&utm_campaign=bowdy_riyadh_crm",
    "?utm_source=google&utm_medium=cpc&utm_campaign=unrelated", "?utm_source=google&utm_medium=cpc&utm_campaign=constructor"]) {
    vm.runInNewContext(source, {
      URLSearchParams, window: { location: { search } },
      document: { currentScript: { dataset: { phone, whatsapp, campaignSitelink: "true" } } },
    });
  }
});

test("paid sitelinks preserve the service on generic Bowdy briefs and count only opted-in Bowdy contacts", () => {
  const campaignServices = { crm: "crm-development", chatbots: "ai-chatbots", maps: "google-business-profile",
    web: "web-development", agents: "ai-agents" };
  for (const [suffix, service] of Object.entries(campaignServices)) {
    const location = new URL("https://bowdylabs.com/work/tawod/?utm_source=google&utm_medium=cpc&utm_campaign=bowdy_riyadh_" + suffix + "&gclid=synthetic");
    const handlers = new Map(), controls = [], scripts = [], links = [
      "/contact/#project-brief", "/contact/?agent=rudd&service=ai-chatbots", "/contact/?intent=trial",
      "https://client.example/contact/", "tel:+966500000000", "https://wa.me/966500000000",
      "tel:+966598447530", "https://wa.me/966598447530?text=example",
    ].map(href => ({ href: new URL(href, location).href, closest: () => null }));
    const document = {
      currentScript: { dataset: { phone, whatsapp, campaignSitelink: "true" } }, documentElement: { lang: "ar" },
      querySelector: () => null, querySelectorAll: () => links,
      addEventListener: (name, fn) => handlers.set("doc:" + name, fn),
      createElement(type) {
        const e = { append() {}, setAttribute() {}, addEventListener(_, callback) { e.press = callback; } };
        if (type === "button") controls.push(e);
        return e;
      },
      body: { prepend() {} }, head: { append(e) { scripts.push(e); } },
    };
    const window = {
      location, addEventListener: (name, fn) => handlers.set(name, fn),
      dispatchEvent: event => handlers.get(event.type)?.(event),
    };
    let id = 0, time = 0;
    const sandbox = { window, document, URL, URLSearchParams, Date: class extends Date { static now() { return time; } },
      localStorage: { getItem: () => null, setItem() {} }, crypto: { randomUUID: () => "synthetic-" + ++id },
      CustomEvent: class { constructor(type, { detail }) { this.type = type; this.detail = detail; } } };
    vm.runInNewContext(analytics, sandbox);
    vm.runInNewContext(source, sandbox);
    assert.equal(links[0].href, "https://bowdylabs.com/contact/?service=" + service + "#project-brief");
    assert.equal(links[1].href, "https://bowdylabs.com/contact/?agent=rudd&service=ai-chatbots");
    assert.equal(links[2].href, "https://bowdylabs.com/contact/?intent=trial");
    assert.equal(links[3].href, "https://client.example/contact/");
    const click = n => handlers.get("doc:click")({ target: { closest: () => links[n] } });
    click(6);
    assert.equal(scripts.length, 0);
    controls.find(b => b.textContent === "أسمح").press();
    time = 2000;
    for (const n of [3, 4, 5, 6, 6, 7, 7]) click(n);
    controls.find(b => b.textContent === "أرفض").press();
    time = 4000;
    click(6);
    assert.equal(scripts.length, 1);
    const conversions = window.dataLayer.filter(args => args[0] === "event");
    assert.deepEqual(Array.from(conversions, args => args[2].send_to), [phone, whatsapp]);
    assert.equal(new Set(conversions.map(args => args[2].transaction_id)).size, 2);
  }
});
