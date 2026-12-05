import { readFileSync } from "node:fs";
import feature from "./data/riyadh-tech-freelancers.json" with { type: "json" };

const editions = Object.fromEntries(Object.entries(feature.editions).map(([language, edition]) => {
  const body = readFileSync(new URL(`./data/riyadh-tech-freelancers.${language}.html`, import.meta.url), "utf8");
  const profiles = [...body.matchAll(/<h2 id="([a-z0-9-]+)-name">([^<]+)<\/h2>/g)]
    .map(([, id, name]) => ({ id, name }));
  return [language, { ...edition, body, profiles }];
}));
const arabic = editions.ar;

export const saudiFreelancersArticle = {
  slug: "saudi-freelance-developers-2026",
  title: arabic.title,
  excerpt: arabic.excerpt,
  kind: "guide",
  category: "business",
  categoryLabel: "الذكاء في الأعمال",
  tag: "المستقلون في السعودية",
  art: "business",
  visual: "SAUDI FREELANCERS",
  label: "DEVELOPMENT AND DIGITAL SPECIALISTS / 2026",
  publishedAt: feature.publishedAt,
  modifiedAt: feature.modifiedAt,
  sources: arabic.sources,
  sections: [],
  wordCount: arabic.wordCount,
  editions,
};
