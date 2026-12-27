import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const script = await readFile(new URL("../../assets/js/service-contact.js", import.meta.url), "utf8");
const services = {
  "crm-development": 2, "web-development": 2, "ai-chatbots": 2, "ai-agents": 2,
  "google-business-profile": 3,
};

for (const [slug, topicCount] of Object.entries(services)) {
  test(slug + " keeps its brief and offers direct contact with curated drafts", async () => {
    const path = "../../dist/services/" + slug + "/index.html";
    const html = await readFile(new URL(path, import.meta.url), "utf8");
    const section = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
    assert.match(section, /class="campaign-contact"/);
    assert.match(section, /href="tel:\+966598447530"/);
    assert.ok(section.indexOf("data-service-whatsapp") < section.indexOf('#project-brief"'));
    assert.ok(section.includes("/contact/?service=" + slug + "#project-brief"));
    const direct = new URL(section.match(/data-service-whatsapp href="([^"]+)"/)[1]);
    const floating = new URL(html.match(/class="floating-whatsapp" href="([^"]+)"/)[1]);
    assert.equal(direct.href, floating.href);
    assert.equal(direct.origin, "https://wa.me");
    assert.equal(direct.pathname, "/966598447530");
    const topics = html.match(/id="service-contact-topics">(.*?)<\/script>/)[1];
    const messages = JSON.parse(topics);
    assert.equal(Object.keys(messages).length, topicCount);
    for (const [topic, expected] of [...Object.entries(messages), ["__proto__", direct.searchParams.get("text")]]) {
      const links = [{ href: direct.href }, { href: floating.href }];
      vm.runInNewContext(script, {
        URL, URLSearchParams, window: { location: { search: "?topic=" + topic } },
        document: {
          getElementById: () => ({ textContent: topics }),
          querySelectorAll: () => links,
        },
      });
      for (const link of links) {
        const url = new URL(link.href);
        assert.equal(url.searchParams.get("text"), expected);
        assert.equal(url.origin + url.pathname, direct.origin + direct.pathname);
        assert.deepEqual([...url.searchParams.keys()], ["text"]);
      }
    }
  });
}
