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
