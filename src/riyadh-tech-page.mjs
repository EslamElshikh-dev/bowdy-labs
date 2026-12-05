import { site } from "./content.mjs";
import { magazineArtwork as art, magazineMark, magazineCover } from "./riyadh-tech-art.mjs";
import { magazine, magazineArticles, articlePath, articleDate, articlePublishedAt, articleModifiedAt, articleShareImage, magazineUpdatedAt, readingMinutes, formatDate, sectionText, projectExampleText } from "./riyadh-tech-content.mjs";

import { newsSources, lastAutomaticPublication } from "./riyadh-tech-news.mjs";

import { magazineSections, sectionPath, sourcePath, articleSourceIds, recommendedArticles, articleNeighbors } from "./riyadh-tech-routing.mjs";

export const esc = (value = "") => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
export const magazineArrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>';
const arrow = magazineArrow;
const clock = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></svg>';
const search = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>';
const periodicalId = `${site.url}${magazine.path}#magazine`;
const editorId = `${site.url}${magazine.path}#editorial-team`;
export const magazineStyles = ["/assets/css/riyadh-tech.css?v=20261017-5", "/assets/css/riyadh-tech-atelier.css?v=20261103-1"];
export const magazineScripts = ["/assets/js/riyadh-tech.js?v=20261017-5"];
const styles = magazineStyles;
const scripts = magazineScripts;
const autoEditor = { "@type": "Organization", "@id": `${site.url}${magazine.path}#automatic-desk`, name: "الرصد الآلي لمجلة رياض التقنية", url: `${site.url}${magazine.path}#news-sources`, parentOrganization: { "@id": `${site.url}/#organization` } };
export const editor = { "@type": "Organization", "@id": editorId, name: magazine.editor, url: `${site.url}${magazine.path}#editorial`, parentOrganization: { "@id": `${site.url}/#organization` } };
export const periodical = { "@type": "Periodical", "@id": periodicalId, name: magazine.name, url: `${site.url}${magazine.path}`, inLanguage: "ar-SA", description: magazine.description, publisher: { "@id": `${site.url}/#organization` } };

function crumbs(article) {
  return `<nav class="rt-crumbs" aria-label="مسار التنقل"><ol><li><a href="/">باودي لابز</a></li><li>${article ? `<a href="${magazine.path}">${magazine.name}</a>` : `<span aria-current="page">${magazine.name}</span>`}</li>${article ? `<li><a href="${sectionPath(article.category)}">${article.categoryLabel}</a></li><li><span aria-current="page">${esc(article.title)}</span></li>` : ""}</ol></nav>`;
}

function breadcrumbSchema(article) {
  const path = article ? articlePath(article) : magazine.path;
  return { "@type": "BreadcrumbList", "@id": `${site.url}${path}#breadcrumb`, itemListElement: [
    { "@type": "ListItem", position: 1, name: site.nameAr, item: `${site.url}/` },
    { "@type": "ListItem", position: 2, name: magazine.name, item: `${site.url}${magazine.path}` },
    ...(article ? [{ "@type": "ListItem", position: 3, name: article.categoryLabel, item: `${site.url}${sectionPath(article.category)}` }, { "@type": "ListItem", position: 4, name: article.title, item: `${site.url}${path}` }] : []),
  ] };
}

function meta(article) {
  return `<div class="rt-meta"><span>${article.disclosure ? "محتوى ترويجي" : article.automated ? "خبر آلي" : article.kind === "news" ? "خبر" : "مقال"}</span><span>${clock}${readingMinutes(article)} د قراءة</span><time datetime="${articleDate(article)}">${formatDate(articleDate(article))}</time></div>`;
}

export function magazineCard(article, { filterable = false, headingLevel = 3 } = {}) {
  const path = articlePath(article);
  const heading = headingLevel === 2 ? "h2" : "h3";
  return `<article class="rt-card rt-tone-${article.art}" data-rt-reveal data-rt-tilt${filterable ? ` data-magazine-card data-category="${article.category}" data-source-ids="${articleSourceIds(article).join(" ")}" data-published="${articlePublishedAt(article)}" data-search="${esc([article.title, article.excerpt, article.tag, article.visual, article.categoryLabel].join(" "))}"` : ""}>
    <a class="rt-card-art" href="${path}" tabindex="-1" aria-hidden="true">${art(article)}</a><div class="rt-card-content"><div class="rt-card-top"><a class="rt-category" href="${sectionPath(article.category)}">${article.categoryLabel}</a><span>${esc(article.tag)}</span></div><${heading}><a href="${path}">${esc(article.title)}</a></${heading}><p>${esc(article.excerpt)}</p><div class="rt-card-bottom">${meta(article)}<a class="rt-arrow" href="${path}" aria-label="اقرأ: ${esc(article.title)}">${arrow}</a></div></div>
  </article>`;
}

export function magazineEditorial() {
  return `<section class="rt-editorial" data-rt-reveal id="editorial" aria-labelledby="rt-editorial-title"><div class="rt-editorial-intro"><span class="rt-kicker">منهجنا التحريري</span><h2 id="rt-editorial-title">خبر له مصدر.<br>وفكرة تستحق الفهم.</h2><p>مجلة رياض التقنية منصة تحريرية من باودي لابز، تتابع الذكاء الاصطناعي وتشرح ما يعنيه للمطورين وفرق الأعمال والقارئ العربي.</p></div><div class="rt-principles"><article><span>01</span><div><h3>نرجع إلى الأصل</h3><p>نربط الأخبار بالإعلانات والوثائق الرسمية، ونوضح تاريخ الحدث وتاريخ النشر في المجلة.</p></div></article><article><span>02</span><div><h3>نوضح زاوية القراءة</h3><p>نميز بين ما تعلنه الشركات وقراءة المجلة، ولا ننسب لأنفسنا اختبارات لم نجرها.</p></div></article><article><span>03</span><div><h3>المعرفة قابلة للمراجعة</h3><p>الشروحات أصلية، والملخصات الآلية موسومة بوضوح وتُربط بمصادرها. وتصحيح المعلومات مرحب به عبر <a href="mailto:${site.email}?subject=${encodeURIComponent("تصحيح في مجلة رياض التقنية")}">بريد التحرير</a>.</p></div></article></div></section>`;
}


export function magazineAutomaticNotice() {
  return `<div class="rt-auto-notice"><span><i aria-hidden="true"></i>رصد ونشر تلقائي · كل ساعة</span><a href="#news-sources">${newsSources.length} مصادر رسمية ↗</a>${lastAutomaticPublication ? `<small>آخر نشر آلي: <time datetime="${lastAutomaticPublication}">${formatDate(lastAutomaticPublication)}</time></small>` : ""}</div>`;
}

function magazineDispatches() {
  const latest = magazineArticles.slice(0, 3);
  return `<section class="rt-dispatches" aria-labelledby="rt-dispatches-title"><header><span class="rt-dispatch-mark" aria-hidden="true">↙</span><span class="rt-kicker">على خطّ التقنية</span><h2 id="rt-dispatches-title">أفكار تتحرّك.<br>وأخبار تستحق وقتك.</h2><a href="${magazine.path}archive/">كل الموضوعات ${arrow}</a></header><ol>${latest.map((article, index) => `<li><a href="${articlePath(article)}"><span class="rt-dispatch-meta"><span lang="en" dir="ltr">0${index + 1}</span><span>${esc(article.tag)}</span><time datetime="${articlePublishedAt(article)}">${formatDate(articlePublishedAt(article))}</time></span><h3>${esc(article.title)}</h3><span class="rt-dispatch-bottom">${readingMinutes(article)} د قراءة ${arrow}</span></a></li>`).join("")}</ol></section>`;
}

function magazineSourceRail() {
  return `<nav class="rt-source-rail" aria-label="اقرأ بحسب المصدر الرسمي"><div><span class="rt-source-rail-mark" aria-hidden="true">◎</span><span>من المصدر.<small>إلى الصورة الأوضح.</small></span></div><ul>${newsSources.map(source => `<li><a href="${sourcePath(source)}"><bdi>${esc(source.name)}</bdi><span aria-hidden="true">↗</span></a></li>`).join("")}</ul></nav>`;
}

export function magazineSourcePanel() {
  return `<section class="rt-source-panel" id="news-sources"><details><summary>مصادر الأخبار وطريقة النشر التلقائي <span aria-hidden="true">+</span></summary><div><p>نفحص المصادر كل ساعة، وننشر ملخصات عربية للأخبار الجديدة المرتبطة بالذكاء الاصطناعي، مع المصدر وتاريخ الإعلان. نستخدم RSS عندما تتوفر، وصفحة الأخبار الرسمية عند عدم توفر خلاصة مناسبة.</p><ul>${newsSources.map(source => `<li><a href="${source.homepage}" target="_blank" rel="noopener noreferrer">${source.name} ↗</a><span>${source.feed ? "خلاصة RSS رسمية" : "صفحة الأخبار الرسمية"}</span></li>`).join("")}</ul><p>الملخصات الموسومة «نشر تلقائي» لم تخضع لمراجعة بشرية قبل النشر. الأخبار المكررة والمعلومات غير المؤكدة لا تُنشر. قد يتأخر التحديث بحسب وقت فحص المصدر واكتمال النشر.</p><a href="${magazine.path}sources/">تعرّف على المصادر وصفحاتها في المجلة ↗</a></div></details></section>`;
}


export function magazineNavigation({ active = "" } = {}) {
  const links = [["home", magazine.path, "المجلة"], ...magazineSections.map(s => [s.id, sectionPath(s.id), s.short]), ["archive", `${magazine.path}archive/`, "الأرشيف"], ["sources", `${magazine.path}sources/`, "المصادر"], ["search", `${magazine.path}search/`, "البحث"], ["saved", `${magazine.path}saved/`, "للقراءة لاحقًا"]];
  return `<div class="rt-navigation-bar"><nav class="rt-navigation" aria-label="أقسام مجلة رياض التقنية">${links.map(([id,path,label]) => `<a href="${path}"${active===id?' aria-current="page"':""}>${id==="home"?magazineMark("argon"):""}${label}${id==="saved"?'<span class="rt-saved-count" data-saved-count hidden></span>':""}</a>`).join("")}</nav><button class="rt-motion-toggle" type="button" aria-pressed="false" aria-label="الحركة البصرية" data-motion-toggle hidden><span class="rt-motion-dot" aria-hidden="true"></span><span data-motion-label>الحركة متوقفة</span></button></div>`;
}

export function magazineFooter() {
  return `<footer class="rt-publication-footer"><div class="rt-footer-sign"><span lang="en" dir="ltr">RIYADH <em>TECH.</em></span><p>كل قراءة، نافذة على ما هو قادم.</p><a href="${magazine.path}">${magazine.name} · من باودي لابز</a></div><nav class="rt-magazine-footer" aria-label="روابط المجلة"><a href="${magazine.path}about/">عن المجلة ومنهج التحرير</a><a href="${magazine.path}sources/">المصادر</a><a href="${magazine.path}archive/">الأرشيف</a><a href="${magazine.path}feed.xml" lang="en">RSS</a><a href="#main">العودة للأعلى ↑</a></nav></footer>`;
}

function sectionDirectory() {
  return `<section class="rt-section-directory" id="magazine-sections" aria-label="استكشف مسارات المجلة">${magazineSections.map((section,index) => `<a href="${sectionPath(section.id)}" style="--section-accent:${section.accent}" data-rt-reveal><span class="rt-directory-symbol">${magazineMark(["argon","knowledge","evaluation","business"][index])}</span><span class="rt-directory-index">0${index+1}</span><div><h2>${section.label}</h2><p>عدد الموضوعات: ${magazineArticles.filter(a=>a.category===section.id).length}</p></div>${arrow}</a>`).join("")}</section>`;
}

function guidesShelf() {
  const guides = ["explainers", "tools", "business"].map(category => magazineArticles.find(article => article.category === category && article.kind !== "news")).filter(Boolean);
  return `<section class="rt-guides-shelf" aria-labelledby="rt-guides-title" data-rt-reveal><header><div><span class="rt-kicker">توقف قليلًا. افهم أكثر.</span><h2 id="rt-guides-title">خلف كل خبر، فكرة تستحق القراءة<span>.</span></h2></div><a href="${sectionPath("explainers")}">استكشف الشروحات ${arrow}</a></header><div class="rt-guides-grid">${guides.map((article,index) => `<a class="rt-guide-feature" href="${articlePath(article)}"><span class="rt-guide-symbol">${magazineMark(article.art)}</span><span class="rt-guide-number">0${index+1}</span><span class="rt-guide-category">${article.categoryLabel}</span><h3>${esc(article.title)}</h3><p>${esc(article.excerpt)}</p><span class="rt-guide-bottom">${readingMinutes(article)} دقائق للقراءة ${arrow}</span></a>`).join("")}</div></section>`;
}

function magazineSpotlight() {
  const picks = magazineSections.map(section => magazineArticles.find(article => article.category === section.id && (section.id === "news" || article.kind !== "news"))).filter(Boolean);
  return `<section class="rt-spotlight" aria-labelledby="rt-spotlight-title" data-spotlight>
    <header class="rt-spotlight-heading"><div><span class="rt-kicker">أربع زوايا. مساحة أوسع للفكرة.</span><h2 id="rt-spotlight-title">افتح نافذة على القادم<span>.</span></h2></div><span class="rt-spotlight-caption" lang="en" dir="ltr">THE READING ROOM <span aria-hidden="true">↙</span></span></header>
    <div class="rt-spotlight-controls" role="group" aria-label="اختيار موضوع من مختارات المجلة" data-spotlight-controls hidden>${picks.map((article,index) => `<button type="button" data-spotlight-select="${index}" aria-pressed="${index===0}" aria-controls="rt-spotlight-${index}"><span class="rt-spotlight-number" aria-hidden="true">0${index+1}</span>${magazineMark(article.art)}<span>${article.categoryLabel}</span><span class="rt-spotlight-indicator" aria-hidden="true">↙</span></button>`).join("")}</div>
    <div class="rt-spotlight-stage">${picks.map((article,index) => `<article class="rt-spotlight-panel rt-tone-${article.art}" id="rt-spotlight-${index}" data-spotlight-panel="${index}"><a class="rt-spotlight-art" href="${articlePath(article)}" tabindex="-1" aria-hidden="true">${art(article,{featured:true})}<span class="rt-spotlight-art-note" lang="en" dir="ltr">A DIFFERENT POINT OF VIEW / 0${index+1}</span></a><div class="rt-spotlight-copy"><div class="rt-spotlight-eyebrow"><a class="rt-category" href="${sectionPath(article.category)}">${article.categoryLabel}</a><span>${article.automated?"ملخص من مصدر رسمي":"من أدلة المجلة"}</span></div><h3><a href="${articlePath(article)}">${esc(article.title)}</a></h3><p>${esc(article.excerpt)}</p><div class="rt-spotlight-bottom">${meta(article)}<a class="rt-spotlight-read" href="${articlePath(article)}">افتح الموضوع ${arrow}</a></div></div></article>`).join("")}</div><p class="rt-visually-hidden" role="status" aria-live="polite" data-spotlight-status></p></section>`;
}

function readerTools(article) {
  return `<div class="rt-reader-tools" data-reader-tools hidden><div class="rt-font-tools" role="group" aria-label="حجم نص المقال"><button type="button" data-reader-smaller aria-label="تصغير نص المقال">أ−</button><span data-reader-size aria-live="polite">100٪</span><button type="button" data-reader-larger aria-label="تكبير نص المقال">أ+</button></div><button class="rt-save-button" type="button" data-save-article="${articlePath(article)}" aria-pressed="false">احفظ للقراءة لاحقًا</button><button type="button" data-reader-theme aria-pressed="true" aria-label="خلفية القراءة الورقية"><span aria-hidden="true">◐</span> <span data-reader-theme-label>قراءة ورقية</span></button><button type="button" data-reader-print>طباعة المقال</button><span class="rt-tool-status" role="status" aria-live="polite" data-reader-status></span></div>`;
}

function sourceChips(article) {
  const sources = articleSourceIds(article).map(id => newsSources.find(source=>source.id===id)).filter(Boolean);
  return sources.length ? `<div class="rt-source-chips" aria-label="تصفح بحسب المصدر">${sources.map(source=>`<a href="${sourcePath(source)}">من ${source.name} ↗</a>`).join("")}</div>` : "";
}

function neighborNavigation({ newer, older }) {
  return `<nav class="rt-neighbor-navigation" aria-label="الانتقال بين موضوعات المجلة">${[[newer,"موضوع أحدث"],[older,"موضوع أقدم"]].filter(([article])=>article).map(([article,label])=>`<a href="${articlePath(article)}"><small>${label}</small><strong>${esc(article.title)}</strong>${arrow}</a>`).join("")}</nav>`;
}

export function magazineIndexModel() {
  const indexArticles = magazineArticles.slice(0, 12);
  return {
    title: `${magazine.name} | أخبار الذكاء الاصطناعي`, description: magazine.description,
    path: magazine.path, active: "magazine", styles, scripts,
    shareImage: "/assets/og/riyadh-tech.png", dateModified: magazineUpdatedAt,
    pageType: ["WebPage", "CollectionPage"],
    head: `<link rel="alternate" type="application/rss+xml" title="${magazine.name}" href="${magazine.path}feed.xml">`,
    schema: [periodical, editor, breadcrumbSchema(), { "@type": "ItemList", "@id": `${site.url}${magazine.path}#articles`, name: `محتوى ${magazine.name}`, numberOfItems: indexArticles.length, itemListElement: indexArticles.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}${articlePath(a)}`, name: a.title })) }],
    mainEntity: { "@id": `${site.url}${magazine.path}#articles` },
    body: `<div class="rt-magazine rt-index-page" data-motion="off"><div class="container">${crumbs()}${magazineNavigation({active:"home"})}
      <section class="rt-masthead" aria-labelledby="rt-title"><div class="rt-masthead-copy"><div class="rt-masthead-top"><span lang="en" dir="ltr">RIYADH TECH <i>BY BOWDY LABS</i></span><span class="rt-edition-pill"><i aria-hidden="true"></i>قراءة متجددة</span></div><h1 id="rt-title"><small>مجلة</small><span>رياض</span> <em>التقنية<span aria-hidden="true">.</span></em></h1><p class="rt-masthead-deck">نقرأ تحوّلات الذكاء الاصطناعي.<br>ونقرّب لك ما يصنع الفرق.</p><div class="rt-masthead-actions"><a class="rt-primary-link" href="#library">ابدأ رحلتك في المجلة ${arrow}</a><a class="rt-secondary-link" href="#magazine-sections">اختر مسارك <span aria-hidden="true">↓</span></a></div><div class="rt-masthead-stats"><div><strong>${magazineArticles.length}</strong><span>أخبار ومقالات</span></div><div><strong>${newsSources.length}</strong><span>مصادر رسمية</span></div><div><strong>04</strong><span>مسارات للمعرفة</span></div></div></div>${magazineCover()}</section>
      <div class="rt-topic-strip" aria-label="اهتمامات المجلة"><span><i aria-hidden="true"></i>في عالم يتغير كل يوم</span><a href="${sectionPath("news")}">نماذج الذكاء الاصطناعي <span aria-hidden="true">↗</span></a><a href="${sectionPath("explainers")}">وكلاء وأتمتة <span aria-hidden="true">↗</span></a><a href="${sectionPath("tools")}">أدوات للمطورين <span aria-hidden="true">↗</span></a><a href="${sectionPath("business")}">أبحاث وتطبيقات <span aria-hidden="true">↗</span></a></div>
      ${magazineDispatches()}${magazineAutomaticNotice()}${magazineSpotlight()}
      ${sectionDirectory()}<section class="rt-library" id="library" aria-labelledby="rt-library-title"><div class="rt-section-head"><div><span class="rt-kicker">أخبار · شروحات · أفكار قابلة للتطبيق</span><h2 id="rt-library-title">الأحدث في المجلة<span>.</span></h2></div><span class="rt-library-count">${magazineArticles.length} أخبار ومقالات</span></div>
      <form class="rt-search" role="search" data-magazine-search-form hidden><label for="rt-search">تصفية أحدث موضوعات المجلة</label><div>${search}<input id="rt-search" type="search" name="q" placeholder="جرّب: Gemini، وكلاء، RAG…" autocomplete="off" maxlength="120" data-magazine-search><button type="button" data-magazine-clear>مسح البحث</button></div></form>
      <a class="rt-full-search" href="${magazine.path}search/">ابحث في كل الموضوعات والمصادر ${arrow}</a><div class="rt-filters" role="group" aria-label="تصفية محتوى المجلة" data-magazine-filters hidden>${magazine.categories.map((c) => `<button type="button" data-magazine-filter="${c.id}" aria-pressed="${c.id === "all"}">${c.label}<span>${c.id === "all" ? indexArticles.length : indexArticles.filter(a => a.category === c.id).length}</span></button>`).join("")}</div><p class="rt-result-status" role="status" aria-live="polite" data-magazine-status></p>
      <div class="rt-grid" data-magazine-grid>${indexArticles.map(a => magazineCard(a, { filterable: true })).join("")}</div><div class="rt-empty" data-magazine-empty hidden><strong>لم نجد موضوعًا بهذه الكلمات</strong><p>جرّب اسم النموذج أو مصطلحًا أقصر، أو ارجع إلى كل المحتوى.</p><button class="button" type="button" data-magazine-reset>عرض كل الموضوعات</button></div><noscript><p class="rt-noscript">أحدث الموضوعات متاحة هنا، وكل الموضوعات في الأرشيف. فعّل JavaScript لاستخدام التصفية.</p></noscript><div class="rt-section-action"><a class="rt-link" href="${magazine.path}archive/">تصفح الأرشيف كاملًا ${arrow}</a></div></section>
      ${guidesShelf()}${magazineSourceRail()}${magazineSourcePanel()}${magazineEditorial()}<section class="rt-bridge"><div><span class="rt-kicker">من المعرفة إلى التجربة</span><h2>استكشف ما تبنيه باودي لابز بالذكاء الاصطناعي.</h2></div><a class="rt-link" href="/agents/">قابل وكلاء باودي ${arrow}</a></section>
    ${magazineFooter()}</div></div>`,
  };
}

function articleLink(link) {
  return `<a href="${esc(link.url)}" target="_blank" rel="${link.sponsored ? "sponsored " : ""}noopener noreferrer">${esc(link.name)} <span aria-hidden="true">↗</span></a>`;
}

function comparisonTable(article) {
  if (!article.companyList?.items.length) return "";
  return `<div class="rt-comparison-scroll" role="region" aria-label="${esc(article.companyList.title)}" tabindex="0"><table class="rt-comparison"><caption>${esc(article.companyList.title)}</caption><thead><tr><th scope="col">الشركة والترتيب التحريري</th><th scope="col">محور الخدمات المنشورة</th><th scope="col">سؤال قبل طلب العرض</th></tr></thead><tbody>${article.companyList.items.map((company, index) => `<tr><th scope="row"><span class="rt-company-rank">${index + 1}</span>${articleLink({ ...company, name: company.name })}</th><td>${esc(company.focus)}</td><td>${esc(company.question)}</td></tr>`).join("")}</tbody></table></div>`;
}

function projectExamplesMarkup(article) {
  return `<div class="rt-project-examples">${(article.projectExamples ?? []).map((project, index) => `<article class="rt-project-example" id="${esc(project.id)}" aria-labelledby="${esc(project.id)}-title"><figure class="rt-project-figure"><img src="${esc(project.image.src)}" srcset="${esc(project.image.small)} 480w, ${esc(project.image.src)} 960w" sizes="(max-width: 640px) calc(100vw - 64px), (max-width: 1100px) 44vw, 340px" width="${project.image.width}" height="${project.image.height}" loading="lazy" decoding="async" alt="${esc(project.image.alt)}"><figcaption>${esc(project.image.caption)}</figcaption></figure><div class="rt-project-copy"><div class="rt-project-eyebrow"><span>${esc(project.category)}</span><bdi>0${index + 1}</bdi></div><h3 id="${esc(project.id)}-title">${esc(project.name)}</h3><p class="rt-project-location">${esc(project.location)}</p><dl class="rt-project-facts">${project.facts.map(fact => `<div><dt>${esc(fact.label)}</dt><dd><bdi>${esc(fact.value)}</bdi></dd></div>`).join("")}</dl><p>${esc(project.description)}</p><ul>${project.scope.map(item => `<li>${esc(item)}</li>`).join("")}</ul><aside class="rt-project-reading"><strong>قراءة المجلة: سؤال لمشروع مشابه</strong><p>${esc(project.takeaway)}</p></aside><div class="rt-project-source">${articleLink(project.source)}</div></div></article>`).join("")}</div>`;
}

function workflowMarkup(steps) {
  return `<ol class="rt-project-workflow" aria-label="مراحل بدء المشروع والتنفيذ مع تعاود">${steps.map((step, index) => `<li><span aria-hidden="true">${String(index + 1).padStart(2, "0")}</span><div><h3>${esc(step.title)}</h3><p>${esc(step.description)}</p></div></li>`).join("")}</ol>`;
}

function articleSection(article, section, index) {
  return `<section id="section-${index + 1}"><h2>${esc(section.title)}</h2>${(section.paragraphs ?? []).map(p => `<p>${esc(p)}</p>`).join("")}${section.comparison ? comparisonTable(article) : ""}${section.projects ? projectExamplesMarkup(article) : ""}${section.steps?.length ? workflowMarkup(section.steps) : ""}${section.list ? `<ul>${section.list.map(item => `<li>${esc(item)}</li>`).join("")}</ul>` : ""}${section.links?.length ? `<div class="rt-section-links">${section.links.map(articleLink).join("")}</div>` : ""}</section>`;
}

function articleEditorialCredit(article, url) {
  const credit = article.editorialCredit;
  if (credit?.confirmed !== true) return null;
  const labels = { author: "كتابة", contributor: "مساهمة في المقال", "publication": "نشر المقال" };
  if (article.automated || !Object.hasOwn(labels, credit.role) || typeof credit.name !== "string" || !credit.name.trim()) {
    throw new Error(`Invalid confirmed editorial credit: ${article.slug}`);
  }
  if (credit.details !== undefined && (typeof credit.details !== "string" || !credit.details.trim())) {
    throw new Error(`Invalid editorial credit details: ${article.slug}`);
  }
  const name = credit.name.trim();
  const text = `${labels[credit.role]}: ${name}${credit.details ? ` — ${credit.details.trim()}` : ""}`;
  const person = credit.role === "publication" ? null : {
    "@type": "Person", "@id": `${url}#editorial-credit`, name,
  };
  return { role: credit.role, person, text };
}

function readingProgress(label = "تقدم قراءة المقال") {
  return `<div class="rt-reading-progress" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-reading-progress hidden><span></span></div>`;
}

function articleSharing(title, url, english = false) {
  return `<div class="rt-sharing">
    <strong>${english ? "Share this article" : "شارك الفكرة"}</strong>
    <a href="https://wa.me/?text=${encodeURIComponent(title + "\n" + url)}" target="_blank" rel="noopener noreferrer">${english ? "WhatsApp" : "واتساب"}</a>
    <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}" target="_blank" rel="noopener noreferrer" lang="en">LinkedIn</a>
    <button type="button" data-magazine-copy hidden>${english ? "Copy link" : "نسخ الرابط"}</button>
    <span role="status" aria-live="polite" lang="ar" data-magazine-copy-status></span>
  </div>`;
}

const featureLocales = { ar: "ar-SA", en: "en-SA" };
const freelancerStyles = [...styles, "/assets/css/riyadh-tech-freelancers.css?v=20261205-3"];
const freelancerScripts = [...scripts, "/assets/js/riyadh-tech-freelancers-vote.js?v=20261205-2"];
const pollCopy = {
  ar: {
    title: "تصويت الزوار",
    intro: "هذا تصويت خاص بالزوار لمجلة رياض التقنية.",
    about: "تتابع أخبار الذكاء الاصطناعي وتشرح النماذج والأدوات وتطبيقاتها العملية بالعربية.",
    prompt: "اختر مطوّرًا واحدًا من القائمة",
    rule: "صوت واحد لكل زائر",
    resultsNote: "تظهر النتائج بعد التصويت.",
    magazine: magazine.name,
    shareAlt: "بطاقة تصويت الزوار لمجلة رياض التقنية مع صور وشعارات الأسماء العشرة.",
  },
  en: {
    title: "Readers’ vote",
    intro: "This is a readers’ vote from Riyadh Tech Magazine.",
    about: "covers AI news and publishes Arabic explainers on models, tools, and practical applications.",
    prompt: "Choose one of the ten developers",
    rule: "One vote per visitor",
    resultsNote: "Results appear after you vote.",
    magazine: "Riyadh Tech Magazine",
    shareAlt: "The Riyadh Tech readers’ vote card, with portraits and logos for all ten candidates.",
  },
};

function freelancerPaths(article, suffix = "") {
  const path = articlePath(article);
  return { ar: path + suffix, en: path + "en/" + suffix };
}

function freelancerReaderPoll(article, language, standalone = false) {
  const english = language === "en";
  const edition = article.editions[language];
  const copy = pollCopy[language];
  const heading = standalone ? "h1" : "h2";
  const votePath = freelancerPaths(article, "vote/")[language];
  const shareUrl = site.url + votePath;
  const shareTitle = `${copy.title} · ${edition.title}`;
  const options = edition.profiles.map(({ id, name }, index) => {
    const value = id.slice(language.length + 1);
    return `<label class="rt-poll-choice">
      <input type="radio" name="candidate" value="${esc(value)}" required>
      <span class="rt-poll-avatar" aria-hidden="true">
        <img src="/assets/img/riyadh-tech/freelancers-vote/${esc(value)}.webp" alt="" width="144" height="144" loading="lazy" decoding="async">
        <span class="rt-poll-option-number">${String(index + 1).padStart(2, "0")}</span>
      </span>
      <span class="rt-poll-option-content">
        <span class="rt-poll-option-name">${esc(name)}</span>
        <span class="rt-poll-option-result" data-vote-result hidden>
          <progress max="1" value="0" aria-label="${english ? "Share of votes for" : "نسبة الأصوات لـ"} ${esc(name)}"></progress>
          <span data-vote-count></span>
        </span>
      </span>
    </label>`;
  }).join("");

  return `<section id="reader-poll" class="rt-reader-poll" aria-labelledby="reader-poll-title" data-reader-poll>
    <header class="rt-poll-header">
      <svg class="rt-poll-mark" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4"></rect><path d="m8 12 2.5 2.5 5.5-5.5"></path>
      </svg>
      <div class="rt-poll-heading">
        <${heading} id="reader-poll-title">${copy.title}</${heading}>
        ${standalone ? `<p class="rt-poll-topic">${esc(edition.title)}</p>` : ""}
        <p class="rt-poll-intro">${copy.intro}</p>
        <p class="rt-poll-about"><a href="${magazine.path}">${copy.magazine}</a> ${copy.about}</p>
      </div>
    </header>
    <form class="rt-poll-form" method="post">
      <fieldset class="rt-poll-options" disabled>
        <legend>${copy.prompt}</legend>
        <p class="rt-poll-notice"><strong>${copy.rule}</strong> <span data-vote-results-note>${copy.resultsNote}</span></p>
        <div class="rt-poll-grid">${options}</div>
      </fieldset>
      <div class="rt-poll-actions">
        <button type="submit" data-vote-submit disabled>${english ? "Confirm vote" : "تأكيد التصويت"}</button>
        <button type="button" data-vote-retry hidden>${english ? "Try again" : "إعادة المحاولة"}</button>
        <p class="rt-poll-status" role="status" data-vote-status></p>
      </div>
      <noscript><p>${english ? "Enable JavaScript to vote." : "فعّل JavaScript للمشاركة في التصويت."}</p></noscript>
    </form>
    <div class="rt-poll-sharing" data-vote-share-url="${esc(shareUrl)}">
      <p>${english ? "Share the vote" : "شارك التصويت"}</p>
      <div class="rt-poll-sharing-actions">
        <button type="button" data-vote-copy hidden>${english ? "Copy vote link" : "نسخ رابط التصويت"}</button>
        <a href="https://wa.me/?text=${encodeURIComponent(shareTitle + "\n" + shareUrl)}" target="_blank" rel="noopener noreferrer">${english ? "WhatsApp" : "واتساب"}</a>
        ${standalone
          ? `<a href="${freelancerPaths(article)[language]}">${english ? "Read the feature" : "اقرأ المقال"}</a>`
          : `<a href="${votePath}">${english ? "Open the vote page" : "افتح صفحة التصويت"}</a>`}
        <span role="status" data-vote-copy-status></span>
      </div>
    </div>
  </section>`;
}

export function magazineFeaturePollModel(article, language) {
  const english = language === "en";
  const copy = pollCopy[language];
  const edition = article.editions[language];
  const articleRoute = freelancerPaths(article)[language];
  const alternatePath = freelancerPaths(article, "vote/");
  const path = alternatePath[language];
  const breadcrumbs = [
    { name: copy.magazine, path: magazine.path },
    { name: edition.title, path: articleRoute },
    { name: copy.title, path },
  ];
  const schema = {
    "@type": "BreadcrumbList", "@id": site.url + path + "#breadcrumb",
    itemListElement: breadcrumbs.map((item, index) => ({
      "@type": "ListItem", position: index + 1, name: item.name, item: site.url + item.path,
    })),
  };
  return {
    title: `${copy.title} · ${edition.title}`,
    description: `${copy.intro} ${copy.prompt}.`,
    path, language, alternatePath, locales: featureLocales,
    active: "magazine", type: "website", dateModified: articleModifiedAt(article),
    styles: freelancerStyles, scripts: freelancerScripts,
    shareImage: `/assets/og/riyadh-tech-freelancers-vote-${language}.png`, shareImageAlt: copy.shareAlt,
    metaAuthor: magazine.name, schema: [periodical, schema],
    head: `<link rel="alternate" type="application/rss+xml" title="${magazine.name}" href="${magazine.path}feed.xml">`,
    body: `<div class="rt-magazine rt-article-page rt-freelancers rt-poll-page" data-motion="off"><div class="container">
      <nav class="rt-crumbs" aria-label="${english ? "Breadcrumbs" : "مسار التنقل"}"><ol>
        ${breadcrumbs.slice(0, -1).map(item => `<li><a href="${item.path}">${esc(item.name)}</a></li>`).join("")}
        <li><span aria-current="page">${copy.title}</span></li>
      </ol></nav>
      <div lang="ar" dir="rtl">${magazineNavigation({ active: article.category })}</div>
      ${freelancerReaderPoll(article, language, true)}
      <div lang="ar" dir="rtl">${magazineFooter()}</div>
    </div></div>`,
  };
}

function magazineFeatureModel(article, language) {
  const english = language === "en";
  const edition = article.editions[language];
  const published = articlePublishedAt(article);
  const modified = articleModifiedAt(article);
  const alternatePath = freelancerPaths(article);
  const locales = featureLocales;
  const path = alternatePath[language];
  const url = `${site.url}${path}`;
  const image = articleShareImage(article, language);
  const imageAlt = edition.shareImageAlt ?? edition.title;
  const category = english ? "Business" : article.categoryLabel;
  const publication = english ? "Riyadh Tech Magazine" : magazine.name;
  const date = english
    ? new Intl.DateTimeFormat("en-SA", { dateStyle: "long", calendar: "gregory", timeZone: "Asia/Riyadh" }).format(new Date(published))
    : formatDate(published);
  const minutes = readingMinutes(edition);
  const articleId = `${url}#article`;
  const crumbsList = [
    [english ? "Bowdy Labs" : site.nameAr, "/"],
    [publication, magazine.path],
    [category, sectionPath(article.category)],
    [edition.title, path],
  ];
  const breadcrumbs = {
    "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
    itemListElement: crumbsList.map(([name, link], index) => ({
      "@type": "ListItem", position: index + 1, name, item: `${site.url}${link}`,
    })),
  };
  const rankingId = `${url}#${language}-profiles`;
  const ranking = {
    "@type": "ItemList", "@id": rankingId,
    name: english ? "Ranked freelance profiles" : "ترتيب المستقلين في القائمة",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: edition.profiles.length,
    itemListElement: edition.profiles.map(({ id, name }, index) => ({
      "@type": "ListItem", position: index + 1,
      item: { "@type": "Person", name, url: `${url}#${id}` },
    })),
  };
  const schema = {
    "@type": "BlogPosting", "@id": articleId, headline: edition.title, description: edition.excerpt,
    inLanguage: locales[language], articleSection: category, datePublished: published, dateModified: modified,
    mainEntityOfPage: { "@id": `${url}#webpage` }, mainEntity: { "@id": rankingId }, isPartOf: { "@id": periodicalId },
    spatialCoverage: { "@type": "Country", name: english ? "Saudi Arabia" : "السعودية" },
    author: { "@id": editorId }, publisher: { "@id": `${site.url}/#organization` },
    image: { "@type": "ImageObject", url: `${site.url}${image}`, width: 1200, height: 630, caption: imageAlt },
    wordCount: edition.wordCount,
    citation: edition.sources.map(source => ({ "@type": "CreativeWork", ...source })),
  };
  const masthead = `<nav class="rt-crumbs" aria-label="${english ? "Breadcrumbs" : "مسار التنقل"}"><ol>
    ${crumbsList.map(([name, link]) => `<li>${link === path
      ? `<span aria-current="page">${esc(name)}</span>`
      : `<a href="${link}">${esc(name)}</a>`}</li>`).join("")}
  </ol></nav>
  <div lang="ar" dir="rtl">${magazineNavigation({ active: article.category })}</div>`;
  return {
    title: edition.title, description: edition.excerpt, path, language, alternatePath, locales,
    active: "magazine", type: "article", shareImage: image, shareImageAlt: imageAlt, dateModified: modified,
    scripts: freelancerScripts,
    styles: freelancerStyles,
    metaAuthor: magazine.name, mainEntity: { "@id": articleId }, schema: [periodical, editor, breadcrumbs, schema, ranking],
    head: `<meta property="article:published_time" content="${published}"><meta property="article:modified_time" content="${modified}"><meta property="article:section" content="${esc(category)}"><link rel="alternate" type="application/rss+xml" title="${magazine.name}" href="${magazine.path}feed.xml">`,
    body: `<div class="rt-magazine rt-article-page rt-freelancers rt-tone-${article.art}" data-motion="off" data-reader-theme="paper">
      <div class="container">${masthead}
      ${readingProgress(english ? "Reading progress" : undefined)}
      <article data-reading-article>
        <div class="rt-feature-cover">
          <header class="rt-feature-copy">
            <div class="rt-feature-edition">
              <a href="${magazine.path}">${publication}</a>
              <nav aria-label="${english ? "Article language" : "لغة المقال"}">
                <a href="${alternatePath.ar}" lang="ar" hreflang="${locales.ar}"${english ? "" : ' aria-current="page"'}>العربية</a>
                <a href="${alternatePath.en}" lang="en" hreflang="${locales.en}"${english ? ' aria-current="page"' : ""}>English</a>
              </nav>
            </div>
            <div class="rt-feature-meta">
              <a class="rt-category" href="${sectionPath(article.category)}">${category}</a>
              <p class="rt-feature-date"><time datetime="${published}">${date}</time><span>${english ? `${minutes} min read` : `${minutes} د قراءة`}</span></p>
            </div>
            <h1>${esc(edition.title)}</h1>
            <p class="rt-feature-deck">${esc(edition.excerpt)}</p>
            <nav class="rt-feature-jumps" aria-label="${english ? "In this article" : "في هذا المقال"}">
              <a href="#${language}-profiles">${english ? "The ten profiles" : "الأسماء العشرة"}</a>
              <a href="#reader-poll">${english ? "Cast your vote" : "صوّت الآن"}</a>
              <a href="#${language}-sources">${english ? "The sources" : "مصادر الأرقام والأعمال"}</a>
            </nav>
          </header>
          <figure class="rt-feature-art">
            <img src="${esc(image)}" alt="${esc(imageAlt)}" width="1200" height="630" fetchpriority="high" decoding="async">
            <figcaption><a href="${esc(image)}">${english ? "View the full-size card" : "عرض البطاقة بالحجم الكامل"} <span aria-hidden="true">↗</span></a></figcaption>
          </figure>
        </div>
        <div class="rt-feature-controls" lang="ar" dir="rtl">${readerTools(article)}</div>
        ${sourceChips(article)}
        <div class="rt-prose rt-feature-paper">${edition.body}
          ${articleSharing(edition.title, url, english)}
        </div>
        ${freelancerReaderPoll(article, language)}
      </article>
      <div lang="ar" dir="rtl">${magazineFooter()}</div>
    </div></div>`,
  };
}

export function magazineArticleModel(article, language = "ar") {
  if (article.editions) return magazineFeatureModel(article, language);
  const path = articlePath(article);
  const url = `${site.url}${path}`;
  const image = articleShareImage(article);
  const published = articlePublishedAt(article);
  const modified = articleModifiedAt(article);
  const projects = article.sections.some(section => section.projects) ? (article.projectExamples ?? []) : [];
  const projectImages = projects.map(project => ({
    "@type": "ImageObject", "@id": `${url}#${project.id}-photo`,
    url: `${site.url}${project.image.src}`, contentUrl: `${site.url}${project.image.src}`,
    width: project.image.width, height: project.image.height,
    caption: project.image.caption, creditText: "المصدر: شركة تعاود للمقاولات العامة",
    isBasedOn: project.image.originalUrl,
  }));
  const projectParts = projects.map((project, index) => ({
    "@type": "CreativeWork", "@id": `${url}#${project.id}`, url: `${url}#${project.id}`,
    name: project.name, description: project.description, inLanguage: "ar-SA",
    isPartOf: { "@id": `${url}#article` }, image: { "@id": projectImages[index]["@id"] },
    text: projectExampleText(project),
    citation: { "@type": "WebPage", name: project.source.name, url: project.source.url },
  }));
  const hasProjectVisuals = projects.length > 0 || article.sections.some(section => section.steps?.length);
  const articleBody = [article.disclosure, ...article.sections.map(section => sectionText(article, section))].filter(Boolean).join("\n\n");
  const credit = articleEditorialCredit(article, url);
  const author = credit?.role === "author" ? credit.person : article.automated ? autoEditor : editor;
  const authorHref = credit?.role === "author" ? "#editorial-credit" : `${magazine.path}${article.automated ? "#news-sources" : "#editorial"}`;
  const creditMarkup = credit ? `<span id="editorial-credit">${esc(credit.text)}</span><span>المجلة: <a href="${magazine.path}">${magazine.name}</a> · الناشر المؤسسي: <a href="/">باودي لابز</a></span>${modified !== published ? `<span>آخر تحديث: <time datetime="${modified}">${formatDate(modified)}</time></span>` : ""}` : "";
  const related = recommendedArticles(article);
  const neighbors = articleNeighbors(article);
  const companies = article.companyList ? {
    "@type": "ItemList", "@id": `${url}#contractors`, name: article.companyList.title,
    description: article.disclosure, numberOfItems: article.companyList.items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: article.companyList.items.map((company, index) => ({
      "@type": "ListItem", position: index + 1,
      item: { "@type": "Organization", name: company.name, url: company.url },
    })),
  } : null;
  const schema = {
    "@type": article.kind === "news" ? "NewsArticle" : "BlogPosting", "@id": `${url}#article`,
    headline: article.title, description: article.excerpt, inLanguage: "ar-SA", articleSection: article.categoryLabel,
    datePublished: published, dateModified: modified,
    ...(article.eventDate ? { temporalCoverage: article.eventDate } : {}),
    author: { "@id": author["@id"] }, publisher: { "@id": `${site.url}/#organization` },
    ...(credit ? { creditText: credit.text } : {}),
    ...(credit?.role === "contributor" ? { contributor: { "@id": credit.person["@id"] } } : {}),
    mainEntityOfPage: { "@id": `${url}#webpage` }, isPartOf: { "@id": periodicalId },
    image: projects.length ? [{ "@type": "ImageObject", url: `${site.url}${image}`, width: 1200, height: 630 }, ...projectImages.map(photo => ({ "@id": photo["@id"] }))] : { "@type": "ImageObject", url: `${site.url}${image}`, width: 1200, height: 630 },
    ...(projectParts.length ? { hasPart: projectParts.map(part => ({ "@id": part["@id"] })), wordCount: articleBody.trim().split(/\s+/u).length } : {}),
    citation: article.sources.map(s => ({ "@type": "CreativeWork", name: s.name, url: s.url, ...(s.date ? { datePublished: s.date } : {}) })),
    ...(companies ? { about: { "@id": companies["@id"] }, mentions: companies.itemListElement.map(entry => entry.item) } : {}),
    ...(article.disclosure ? { genre: "محتوى ترويجي" } : {}),
    articleBody,
  };
  return {
    title: article.title, description: article.excerpt, path, active: "magazine", type: "article", styles: hasProjectVisuals ? [...styles, "/assets/css/riyadh-tech-projects.css?v=20261104-1"] : styles, scripts, shareImage: image, dateModified: modified,
    ...(credit ? { metaAuthor: author.name } : {}),
    mainEntity: { "@id": `${url}#article` }, schema: [periodical, editor, article.automated ? autoEditor : null, breadcrumbSchema(article), schema, companies, ...(credit?.person ? [credit.person] : []), ...projectParts, ...projectImages],
    head: `<meta property="article:published_time" content="${published}"><meta property="article:modified_time" content="${modified}"><meta property="article:section" content="${article.categoryLabel}"><link rel="alternate" type="application/rss+xml" title="${magazine.name}" href="${magazine.path}feed.xml">`,
    body: `<div class="rt-magazine rt-article-page rt-tone-${article.art}" data-motion="off" data-reader-theme="paper"><div class="container">${crumbs(article)}${magazineNavigation({active:article.category})}<a class="rt-mini-masthead" href="${magazine.path}"><span>${magazine.name}</span><small>من باودي لابز</small></a>
      ${readingProgress()}<article data-reading-article><div class="rt-article-hero"><header class="rt-article-head"><a class="rt-category" href="${sectionPath(article.category)}">${article.categoryLabel}</a><h1>${esc(article.title)}</h1><p class="rt-deck">${esc(article.excerpt)}</p>${article.disclosure ? `<p class="rt-promotional-disclosure" role="note"><strong>عن هذا الدليل</strong>${esc(article.disclosure)}</p>` : ""}<div class="rt-byline"><span class="rt-author-mark" aria-hidden="true">ر</span><div><a href="${authorHref}">${esc(author.name)}</a>${creditMarkup}<span>نُشر في المجلة <time datetime="${published}">${formatDate(published)}</time> · ${readingMinutes(article)} د قراءة</span></div></div>${readerTools(article)}${sourceChips(article)}${article.eventDate ? `<p class="rt-event-date">تاريخ الإعلان الأصلي: <time datetime="${article.eventDate}">${formatDate(article.eventDate)}</time></p>` : ""}</header>
      <figure class="rt-article-visual"><div class="rt-poster-heading"><span lang="en" dir="ltr">RIYADH TECH / JOURNAL</span>${magazineMark(article.art)}</div>${art(article, { featured: true })}<div class="rt-poster-foot"><span>${article.categoryLabel}</span><span lang="en">READ. THINK. CREATE.</span></div><figcaption>رسم توضيحي من مجلة رياض التقنية.</figcaption></figure></div>${article.automated ? `<p class="rt-auto-disclosure" role="note"><strong>نشر تلقائي</strong> ملخص أُعد ونُشر آليًا من مصدر رسمي، دون مراجعة بشرية قبل النشر. راجع الإعلان الأصلي للتفاصيل.</p>` : ""}
      <div class="rt-reading-layout"><aside class="rt-toc"><span class="rt-toc-kicker" lang="en">YOUR READING PATH</span><strong>في هذا الموضوع</strong><nav aria-label="محتويات المقال">${article.sections.map((s, i) => `<a href="#section-${i + 1}"><span>${String(i + 1).padStart(2, "0")}</span>${esc(s.title)}</a>`).join("")}<a href="#sources"><span>↗</span>${article.sources.length ? "المصادر والمراجع" : "عن هذا المقال"}</a></nav><a class="rt-toc-back" href="${magazine.path}">${arrow} كل موضوعات المجلة</a></aside>
      <div class="rt-prose"><div class="rt-takeaway"><span>الفكرة الأساسية</span><p>${esc(article.takeaway)}</p></div>${article.sections.map((section, index) => articleSection(article, section, index)).join("")}
      <section class="rt-sources" id="sources"><h2>${article.sources.length ? "المصادر والمراجع" : "عن هذا المقال"}</h2>${article.sources.length ? `<ol>${article.sources.map(s => `<li>${articleLink(s)}${s.date ? `<small>تاريخ المصدر: ${formatDate(s.date)}</small>` : ""}</li>`).join("")}</ol><p>${article.automated ? "تم جلب المصدر وإعداد الملخص آليًا في" : "تمت مراجعة الروابط والمعلومات في"} ${formatDate(article.sourcesReviewedAt ?? published)}. ${article.sourceNote ? esc(article.sourceNote) : article.kind === "news" ? (article.automated ? "ملخص آلي للإعلان الرسمي؛ وليس اختبار أداء مستقلًا أو مراجعة بشرية." : "هذا تلخيص تحريري للإعلان الرسمي مع قراءة المجلة؛ وليس اختبار أداء مستقلًا.") : "المقال شرح أصلي يستند إلى المرجع المذكور ويتضمن اقتراحات تطبيقية من المجلة."}</p>` : "<p>مقال أصلي من هيئة تحرير مجلة رياض التقنية. يقدم إطار عمل مقترحًا وأمثلة توضيحية، ولا يعرض نتائج دراسة أو تجربة عميل.</p>"}<a class="rt-correction" href="mailto:${site.email}?subject=${encodeURIComponent(`تصحيح مقال: ${article.title}`)}">اقترح تصحيحًا أو تحديثًا</a></section>
      ${articleSharing(article.title, url)}</div></div></article>
      <section class="rt-related" aria-labelledby="rt-related-title"><div class="rt-section-head"><div><span class="rt-kicker">واصل القراءة</span><h2 id="rt-related-title">موضوعات تكمل الصورة<span>.</span></h2></div><a class="rt-link" href="${magazine.path}">كل المجلة ${arrow}</a></div><div class="rt-grid">${related.map(a => magazineCard(a)).join("")}</div></section>${neighborNavigation(neighbors)}${magazineFooter()}
    </div></div>`,
  };
}

export function magazineFeed() {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${magazine.name}</title><link>${site.url}${magazine.path}</link><description>${esc(magazine.description)}</description><language>ar-SA</language><atom:link href="${site.url}${magazine.path}feed.xml" rel="self" type="application/rss+xml"/><lastBuildDate>${new Date(magazineUpdatedAt).toUTCString()}</lastBuildDate>${magazineArticles.map(a => `<item><title>${esc(a.title)}</title><link>${site.url}${articlePath(a)}</link><guid isPermaLink="true">${site.url}${articlePath(a)}</guid><pubDate>${new Date(articlePublishedAt(a)).toUTCString()}</pubDate><description>${esc(a.excerpt)}</description><category>${a.categoryLabel}</category></item>`).join("")}</channel></rss>`;
}
