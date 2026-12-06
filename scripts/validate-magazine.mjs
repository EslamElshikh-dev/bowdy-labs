import assert from "node:assert/strict";
import sharp from "sharp";
import { readFile, access } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { magazine, magazineArticles, articlePath, articlePublishedAt, articleModifiedAt, articleShareImage } from "../src/riyadh-tech-content.mjs";
import { magazineExtraPageModels } from "../src/riyadh-tech-sections.mjs";
import { magazineSections, sectionPath, sourcePath, articleSourceIds } from "../src/riyadh-tech-routing.mjs";
import { newsSources } from "../src/riyadh-tech-news.mjs";
import { esc, magazineArticleModel } from "../src/riyadh-tech-page.mjs";
import { saudiFreelancersArticle } from "../src/riyadh-tech-freelancers.mjs";
import { site } from "../src/content.mjs";

const root = join(dirname(dirname(fileURLToPath(import.meta.url))), "dist");
const extraPages = magazineExtraPageModels();
const featureModels = Object.keys(saudiFreelancersArticle.editions)
  .map(language => magazineArticleModel(saudiFreelancersArticle, language));
const englishFeatureRoute = featureModels.find(model => model.language === "en").path;
const routes = [magazine.path, ...magazineArticles.map(articlePath), englishFeatureRoute, ...extraPages.map(page => page.path)];
assert.equal(routes.length, new Set(routes).size, "unique magazine routes");
const unindexed = new Set(extraPages.filter(page => !page.indexable).map(page => page.path));
const sitemap = await readFile(join(root, "sitemap.xml"), "utf8");
const deployment = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
const documents = new Map();

async function validateSocialImage(path, route, height = 630) {
  assert.ok(path?.startsWith("/assets/og/riyadh-tech"), `${route}: dedicated social image`);
  const image = await readFile(join(root, path.slice(1)));
  const metadata = await sharp(image).metadata();
  assert.equal(metadata.format, path.endsWith(".jpg") ? "jpeg" : "png", `${route}: social image format`);
  assert.equal(metadata.width, 1200, `${route}: social image width`);
  assert.equal(metadata.height, height, `${route}: social image height`);
}

for (const route of routes) {
  const html = await readFile(join(root, route.slice(1), "index.html"), "utf8");
  documents.set(route, html);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, `${route}: exactly one H1`);
  const english = route === englishFeatureRoute;
  assert.ok(html.includes(english ? '<html lang="en" dir="ltr">' : '<html lang="ar" dir="rtl">'), `${route}: correct language and direction`);
  assert.ok(html.includes(`<link rel="canonical" href="${site.url}${route}">`), `${route}: canonical`);
  assert.equal(sitemap.includes(`<loc>${site.url}${route}</loc>`), !unindexed.has(route), `${route}: sitemap matches indexing policy`);
  assert.equal(html.includes('content="noindex'), unindexed.has(route), `${route}: robots matches indexing policy`);
  assert.ok(html.includes('/assets/css/riyadh-tech.css?'), `${route}: magazine stylesheet`);
  assert.ok(html.includes('/assets/js/riyadh-tech.js?'), `${route}: magazine interactions`);
  assert.ok(html.includes('href="/riyadh-tech/feed.xml"'), `${route}: RSS discovery`);
  assert.ok(html.includes('floating-action-label'), `${route}: existing contact controls`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size, `${route}: unique DOM IDs`);
  const imagePath = html.match(/<meta property="og:image" content="https:\/\/bowdylabs.com([^"]+)"/)?.[1];
  const featurePreview = featureModels.find(model => model.path === route)?.socialPreview;
  await validateSocialImage(imagePath, route, featurePreview?.height ?? 630);
  for (const match of html.matchAll(/(?:href|src)="(\/[^"?#]*)(?:[?#][^"]*)?"/g)) {
    const path = match[1];
    if (path.startsWith("/_vercel/")) continue; // Vercel injects these routes at runtime.
    await access(join(root, path.slice(1), ...(path.endsWith("/") ? ["index.html"] : [])));
  }
  for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(match[1]), `${route}: valid anchor #${match[1]}`);
  const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m => JSON.parse(m[1])["@graph"] ?? []);
  assert.ok(graphs.some(n => n["@type"] === "Periodical" && n.name === magazine.name), `${route}: magazine identity`);
  assert.ok(graphs.some(n => n["@type"] === "BreadcrumbList"), `${route}: breadcrumbs`);
  assert.ok(html.includes('data-motion="off"'), `${route}: motion is opt-in after progressive enhancement`);
  assert.ok(html.includes("data-motion-toggle hidden"), `${route}: accessible motion control`);
  assert.ok(html.includes('class="rt-navigation"'), `${route}: magazine navigation`);
  for (const section of magazineSections) assert.ok(html.includes(`href="${sectionPath(section.id)}"`), `${route}: section route ${section.id}`);
  const article = magazineArticles.find(a => articlePath(a) === route);
  if (article) {
    const node = graphs.find(n => n["@type"] === (article.kind === "news" ? "NewsArticle" : "BlogPosting"));
    assert.ok(node, `${route}: correct editorial schema`);
    assert.equal(node.datePublished, articlePublishedAt(article), `${route}: actual magazine publication date`);
    assert.equal(node.dateModified, articleModifiedAt(article), `${route}: actual modification date`);
    assert.equal(imagePath, magazineArticleModel(article).socialPreview?.image ?? articleShareImage(article), `${route}: stable social image`);
    assert.equal(node.mainEntityOfPage["@id"], `${site.url}${route}#webpage`, `${route}: article linked to page`);
    if (article.kind === "news") {
      assert.ok(article.eventDate < articlePublishedAt(article), `${route}: source event precedes publication`);
      assert.ok(html.includes(`datetime="${article.eventDate}"`), `${route}: source event date visible`);
      assert.ok(article.sources.length, `${route}: attributed news`);
    }
    for (const source of article.sources) assert.ok(html.includes(`href="${source.url}"`), `${route}: original source visible`);
    if (article.automated) {
      assert.ok(html.includes('class="rt-auto-disclosure"'), `${route}: automatic publication disclosed`);
      assert.ok(html.includes('دون مراجعة بشرية قبل النشر'), `${route}: review status clear`);
      assert.equal(node.author["@id"], `${site.url}${magazine.path}#automatic-desk`, `${route}: automatic author identified`);
    }
    assert.ok(html.includes(`data-save-article="${route}"`), `${route}: save control`);
    assert.ok(html.includes("data-reader-tools hidden"), `${route}: reader tools progressively enhanced`);
    assert.ok(html.includes("data-reading-progress hidden"), `${route}: reading progress progressively enhanced`);
    for (const sourceId of articleSourceIds(article)) assert.ok(html.includes(`href="${sourcePath({id:sourceId})}"`), `${route}: source profile link`);
    assert.ok(html.includes("https://wa.me/?text="), `${route}: WhatsApp sharing`);
    assert.ok(html.includes("https://www.linkedin.com/sharing/share-offsite/?url="), `${route}: LinkedIn sharing`);
  }
}

for (const article of magazineArticles.filter(item => item.slug === "saudi-freelance-developers-2026")) {
  const arabic = articlePath(article);
  assert.notEqual(articleShareImage(article, "ar"), articleShareImage(article, "en"), "localized feature covers");
  for (const [language, edition] of Object.entries(article.editions)) {
    const route = language === "en" ? `${arabic}en/` : arabic;
    const canonical = `${site.url}${route}`;
    const html = documents.get(route) ?? await readFile(join(root, route.slice(1), "index.html"), "utf8");
    const imagePath = articleShareImage(article, language);
    const image = `${site.url}${imagePath}`;
    assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`), `${route}: self canonical`);
    assert.ok(sitemap.includes(`<loc>${canonical}</loc><lastmod>${articleModifiedAt(article).slice(0, 10)}</lastmod>`), `${route}: updated sitemap entry`);
    for (const [locale, path] of [["ar-SA", arabic], ["en-SA", `${arabic}en/`], ["x-default", arabic]]) {
      assert.ok(html.includes(`<link rel="alternate" hreflang="${locale}" href="${site.url}${path}">`), `${route}: reciprocal ${locale} link`);
    }
    assert.ok(html.includes(`<h1>${esc(edition.title)}</h1>`), `${route}: editorial title`);
    assert.ok(html.includes(`<meta name="description" content="${esc(edition.excerpt)}">`), `${route}: description`);
    const { socialPreview, voteShare } = magazineArticleModel(article, language);
    const socialImage = site.url + socialPreview.image;
    assert.ok(html.includes(`<meta property="og:image" content="${socialImage}">`), `${route}: localized mobile OG cover`);
    assert.ok(html.includes('<meta property="og:image:width" content="1200">'), `${route}: square OG width`);
    assert.ok(html.includes('<meta property="og:image:height" content="1200">'), `${route}: square OG height`);
    assert.ok(html.includes('<meta property="og:image:type" content="image/jpeg">'), `${route}: square JPEG declaration`);
    await validateSocialImage(socialPreview.image, route, 1200);
    assert.ok(html.includes(`<meta name="twitter:image" content="${image}">`), `${route}: localized social cover`);
    assert.ok(html.includes(`<img src="${imagePath}" alt="${esc(edition.shareImageAlt)}" width="1200" height="630"`), `${route}: accessible heading cover`);
    await validateSocialImage(imagePath, route);
    assert.doesNotMatch(html, /(?:search-performance|class="search-table"|≈7,520|≈4,160|≈6,300)/u, `${route}: removed search reports`);
    const shareUrl = new URL(voteShare.url);
    assert.equal(shareUrl.pathname, route, `${route}: share link opens the same article`);
    assert.equal(shareUrl.searchParams.get("share"), "vote", `${route}: share link selects the ballot preview`);
    assert.ok(shareUrl.searchParams.get("preview"), `${route}: a revision refreshes the social object`);
    const pollUrl = voteShare.url + "#reader-poll";
    const previewHtml = await readFile(join(root, voteShare.file), "utf8");
    const previewPath = `/${voteShare.file.replace(/index\.html$/, "")}`;
    const oldPollPath = `${route}vote/`;
    assert.ok(html.indexOf('id="reader-poll"') > html.indexOf('class="rt-sharing"'), `${route}: poll follows the article and its share controls`);
    const section = html.match(/<section id="reader-poll"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section?.includes(`data-vote-share-url="${esc(pollUrl)}"`), `${route}: copy opens the ballot within this article`);
    assert.ok(section.includes(encodeURIComponent(pollUrl)), `${route}: WhatsApp opens the same ballot link`);
    const portraits = [...section.matchAll(/freelancers-vote\/([a-z0-9-]+)\.webp"/g)].map(match => match[1]);
    assert.deepEqual(portraits, edition.profiles.map(profile => profile.id.slice(language.length + 1)), `${route}: ten portraits match the ballot choices`);
    assert.ok(section.includes(language === "ar" ? "صوت واحد لكل زائر" : "One vote per visitor"), `${route}: reader vote rule`);

    assert.equal(previewHtml.match(/<body[\s\S]*$/)?.[0], html.match(/<body[\s\S]*$/)?.[0], `${route}: shared link displays the same full article`);
    assert.ok(previewHtml.includes(`<link rel="canonical" href="${canonical}">`), `${route}: share preview canonical`);
    assert.ok(previewHtml.includes('<meta name="robots" content="noindex, follow">'), `${route}: share preview is excluded from indexing`);
    assert.ok(previewHtml.includes(`<meta property="og:url" content="${esc(voteShare.url)}">`), `${route}: social preview URL`);
    assert.notEqual(voteShare.image, imagePath, `${route}: artwork for sharing the vote`);
    assert.notEqual(voteShare.image, socialPreview.image, `${route}: article and vote artwork have separate URLs`);
    await validateSocialImage(voteShare.image, route);
    assert.ok(previewHtml.includes('<meta property="og:image:height" content="630">'), `${route}: ballot image declares its wide dimensions`);
    assert.ok(previewHtml.includes(`<meta property="og:image" content="${site.url}${voteShare.image}">`), `${route}: vote social image`);
    assert.ok(previewHtml.includes(`<meta name="twitter:image" content="${site.url}${voteShare.image}">`), `${route}: vote X image`);
    assert.ok(previewHtml.includes(`<meta property="og:image:secure_url" content="${site.url}${voteShare.image}">`), `${route}: HTTPS preview image`);
    assert.ok(previewHtml.includes('<meta property="og:image:type" content="image/jpeg">'), `${route}: declared preview MIME type`);
    const voteImage = await readFile(join(root, voteShare.image.slice(1)));
    // Meta's documented crawler probe requests bytes 0-524288.
    assert.ok(voteImage.length <= 524289, `${route}: complete image fits the initial crawler range`);
    await sharp(voteImage.subarray(0, 524289)).raw().toBuffer();
    assert.ok(deployment.routes.some(rule => rule.src === route && rule.dest === previewPath &&
      rule.has?.some(condition => condition.type === "query" && condition.key === "share" && condition.value === "vote")), `${route}: share query serves the vote preview`);
    assert.ok(deployment.redirects.some(rule => rule.source === oldPollPath && site.url + rule.destination === pollUrl), `${route}: old vote link opens this ballot`);
    await assert.rejects(access(join(root, oldPollPath.slice(1), "index.html")), { code: "ENOENT" });
    for (const path of [previewPath, oldPollPath]) assert.ok(!sitemap.includes(`<loc>${site.url}${path}</loc>`), `${path}: omitted from sitemap`);

    const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m => JSON.parse(m[1])["@graph"] ?? []);
    const feature = graphs.find(node => node["@id"] === `${canonical}#article`);
    assert.equal(feature.headline, edition.title, `${route}: structured headline`);
    assert.equal(feature.dateModified, articleModifiedAt(article), `${route}: structured modification date`);
    assert.equal(feature.image.url, image, `${route}: structured cover`);
    const ranking = graphs.find(node => node["@id"] === feature.mainEntity["@id"]);
    assert.equal(ranking.numberOfItems, 10, `${route}: ten ranked profiles`);
    assert.equal(ranking.itemListElement.length, 10, `${route}: ten list entries`);
    for (const [index, entry] of ranking.itemListElement.entries()) {
      assert.equal(entry.position, index + 1, `${route}: rank order`);
      const id = entry.item.url.slice(canonical.length + 1);
      assert.ok(html.includes(`href="#${id}"><span>${String(index + 1).padStart(2, "0")}</span>${esc(entry.item.name)}</a>`), `${route}: structured rank matches the visible directory`);
    }
  }
}

const index = documents.get(magazine.path);
assert.equal((index.match(/ data-magazine-card /g) ?? []).length, Math.min(12, magazineArticles.length), "latest stories rendered without JavaScript");
assert.ok(index.includes("data-magazine-search-form hidden"), "search progressively enhanced");
assert.ok(index.includes("data-magazine-filters hidden"), "filters progressively enhanced");
assert.ok(index.includes('role="status" aria-live="polite"'), "accessible result announcements");
assert.ok(index.includes('id="news-sources"'), "official sources are visible");
assert.ok(index.includes('رصد ونشر تلقائي · كل ساعة'), "hourly publication explained");
for (const [route, html] of documents) {
  for (const match of html.matchAll(/href="(\/riyadh-tech\/[^"#?]*)#([^"?]+)"/g)) {
    assert.ok(documents.get(match[1])?.includes(`id="${match[2]}"`), `${route}: linked anchor ${match[1]}#${match[2]}`);
  }
}
const search = documents.get(`${magazine.path}search/`);
assert.equal((search.match(/ data-magazine-card /g) ?? []).length, magazineArticles.length, "search contains all published stories");
for (const control of ["data-magazine-source", "data-magazine-sort", "data-search-more"]) assert.ok(search.includes(control), `full search: ${control}`);
const saved = documents.get(`${magazine.path}saved/`);
assert.equal((saved.match(/ data-saved-card=/g) ?? []).length, magazineArticles.length, "every article can appear in reading list");
for (const source of newsSources) {
  const route = sourcePath(source);
  const html = documents.get(route);
  const matches = magazineArticles.filter(article => articleSourceIds(article).includes(source.id));
  assert.equal(unindexed.has(route), matches.length === 0, `${route}: empty source profile excluded from search indexes`);
  if (matches.length === 0) assert.ok(html.includes("المصدر جاهز للمتابعة"), `${route}: useful empty state`);
  assert.ok(html.includes(`href="${source.homepage}"`), `${route}: official source link`);
}
const feed = await readFile(join(root, "riyadh-tech/feed.xml"), "utf8");
assert.equal((feed.match(/<item>/g) ?? []).length, magazineArticles.length, "RSS includes every story");
for (const article of magazineArticles) assert.ok(feed.includes(`${site.url}${articlePath(article)}`), "RSS canonical URLs");
for (const route of ["", "en/"]) {
  const home = await readFile(join(root, route, "index.html"), "utf8");
  assert.ok(home.includes('href="/riyadh-tech/"'), `${route || "/"}: magazine navigation`);
}
assert.ok((await readFile(join(root, "llms.txt"), "utf8")).includes(`${site.url}${magazine.path}`), "AI discovery document");
console.log(`Magazine validated: ${routes.length} pages, ${magazineArticles.length} stories, source dates, JSON-LD, internal links, anchors, RSS, social images and progressive enhancement.`);
