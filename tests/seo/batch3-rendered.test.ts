import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ProductQuoteForm, { ProductQuoteLink } from "../../app/components/ProductQuoteForm";
import ProductsPage from "../../app/(en)/products/page";
import DumbbellsPage from "../../app/(en)/products/dumbbells/page";
import DumbbellsDetailPage from "../../app/(en)/products/dumbbells/[slug]/page";
import WeightPlatesPage from "../../app/(en)/products/weight-plates/page";
import WeightPlatesDetailPage from "../../app/(en)/products/weight-plates/[slug]/page";
import AccessoriesPage from "../../app/(en)/products/gym-accessories/page";
import AccessoriesDetailPage from "../../app/(en)/products/gym-accessories/[slug]/page";
import { productLeadTime } from "../../app/components/ProductLeadTime";
import { INQUIRY_FORM_ACTION } from "../../lib/forms/inquiry-endpoint";
import { siteUrl } from "../../app/site";
import TrustStrip from "../../app/components/TrustStrip";
import { countUpValue, shouldAnimate } from "../../app/components/countUpLogic";
import sitemap from "../../app/sitemap";
import { contentRepository } from "../../lib/content/repository";
import { localizedWhatsAppFieldPrompts, localizedWhatsAppLabels, localizedWhatsAppMessages } from "../../lib/whatsapp";

function readPage(path: string) {
  return readFileSync(join(".next/server/app", path === "/" ? "index.html" : `${path.slice(1)}.html`), "utf8");
}

function floatingLink(html: string, path: string) {
  const links = html.match(/<a\b[^>]*class="whatsapp-button"[^>]*>/g) ?? [];
  assert.equal(links.length, 1, path);
  const href = links[0].match(/href="([^"]+)"/)?.[1];
  assert.ok(href, path);
  const url = new URL(href.replaceAll("&#x27;", "'"));
  assert.equal(url.origin + url.pathname, "https://wa.me/8618963018533", path);
  const message = url.searchParams.get("text");
  assert.ok(message, path);
  return { tag: links[0], message };
}

const englishProductPaths = [
  "/products/dumbbells/textured-rubber-hex-dumbbell",
  "/products/weight-plates/cast-iron-weight-plate",
  "/products/gym-accessories/competition-kettlebell"
];
const localizedProducts = contentRepository.listPublished({ type: "product" });
const localizedCategories = contentRepository.listPublished({ type: "product_category" });
const locales = ["pt-BR", "es", "de", "fr", "vi", "sv", "it", "nl", "ko", "id", "pl"] as const;

async function renderLocalizedPage(path: string) {
  const require = createRequire(import.meta.url);
  const previous = require.extensions[".css"];
  require.extensions[".css"] = (module) => { module.exports = {}; };
  try {
    const { default: LocalizedPage } = await import("../../app/[locale]/[[...segments]]/page");
    const [, locale, ...segments] = path.split("/");
    return renderToStaticMarkup(await LocalizedPage({ params: Promise.resolve({ locale, segments }) }));
  } finally {
    if (previous) require.extensions[".css"] = previous;
    else delete require.extensions[".css"];
  }
}

function installReact(t: TestContext) {
  Object.assign(globalThis, { React });
  t.after(() => Reflect.deleteProperty(globalThis, "React"));
}

function assertTrustStrip(html: string, path: string) {
  const strip = html.match(/<ul class="trust-strip">([\s\S]*?)<\/ul>/)?.[1];
  assert.ok(strip, path);
  const visibleText = strip.replaceAll("</li>", " ").replace(/<[^>]*>/g, "").replace(/&#\d+;/g, "'");
  assert.deepEqual(visibleText.match(/\p{Nd}+/gu), ["2008", "7829"], path);
  assert.match(visibleText, /PowerBaseFit/, path);
  assert.match(visibleText, /7829\+/, path);
  assert.doesNotMatch(visibleText, /Dezhou|德州|ديتشو|더저우|Đức Châu|15,000|\b(?:Europe|USA)\b/i, path);
  assert.doesNotMatch(visibleText, /\b(?:ISO|CE|REACH|price|USD)\b|Prop 65|m²|\$/i, path);
}

test("product short forms and catalog links render with the current canonical and localized product name", async (t) => {
  installReact(t);
  const detailPages = [DumbbellsDetailPage, WeightPlatesDetailPage, AccessoriesDetailPage];
  const pages: { path: string; locale: keyof typeof productLeadTime; html: string }[] = await Promise.all(englishProductPaths.map(async (path, index) => ({
    path,
    locale: "en" as const,
    html: renderToStaticMarkup(await detailPages[index]({ params: Promise.resolve({ slug: path.split("/").at(-1)! }) }))
  })));
  for (const locale of locales) {
    const content = localizedProducts.find(({ version }) => version.locale === locale);
    assert.ok(content, locale);
    pages.push({ path: content.version.publicPath, locale, html: await renderLocalizedPage(content.version.publicPath) });
  }
  for (const { path, locale, html } of pages) {
    const name = html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1];
    const canonical = new URL(path, siteUrl).href;
    const form = html.match(/<form\b[^>]*id="product-inquiry-form"[^>]*>[\s\S]*?<\/form>/)?.[0];
    assert.ok(name && canonical && form, path);
    const input = (field: string) => {
      const tag = form.match(new RegExp(`<input\\b[^>]*name="${field}"[^>]*>`))?.[0];
      assert.ok(tag, `${path} ${field}`);
      return tag;
    };
    assert.ok(form.includes(`action="${INQUIRY_FORM_ACTION}"`));
    assert.match(input("product_name"), /type="hidden"/);
    assert.match(input("product_url"), /type="hidden"/);
    assert.ok(input("product_name").includes(`value="${name}"`), path);
    assert.ok(input("product_url").includes(`value="${canonical}"`), path);
    assert.ok(input("_next").includes(`value="${canonical}?inquiry=sent#product-inquiry"`), path);
    assert.match(input("name"), /\brequired\b/);
    assert.match(input("email"), /\brequired\b/);
    assert.doesNotMatch(input("phone"), /\brequired\b/);
    assert.doesNotMatch(form, /<select\b/);
    assert.ok((html.match(/<a\b[^>]*href="#product-inquiry"[^>]*>/g) ?? []).length >= 2, path);

    const note = renderToStaticMarkup(React.createElement("small", { className: "product-lead-time" }, productLeadTime[locale]));
    assert.ok(html.includes(`</a>${note}`), path);
    assert.ok(form.includes(`</button>${note}`), path);

    const floating = floatingLink(html, path);
    assert.ok(floating.tag.includes(`data-product-name="${name}"`), path);
    assert.ok(floating.message.includes(canonical), path);
    assertTrustStrip(html, path);
  }
});

test("category pages retain their catalog prefill and ordinary pages use one generic floating link", async (t) => {
  installReact(t);
  const categories = [ProductsPage, DumbbellsPage, WeightPlatesPage, AccessoriesPage].map((Page, index) => ({
    path: ["/products", "/products/dumbbells", "/products/weight-plates", "/products/gym-accessories"][index],
    html: renderToStaticMarkup(React.createElement(Page))
  }));
  for (const locale of locales) {
    const content = localizedCategories.find(({ version }) => version.locale === locale);
    assert.ok(content, locale);
    categories.push({ path: content.version.publicPath, html: await renderLocalizedPage(content.version.publicPath) });
  }
  for (const { path, html } of categories) {
    const canonical = new URL(path, siteUrl).href;
    assert.doesNotMatch(html, /class="product-lead-time"/, path);
    for (const sentence of Object.values(productLeadTime)) assert.ok(!html.includes(sentence), path);
    const floating = floatingLink(html, path);
    assert.ok(canonical && floating.message.includes(canonical), path);
    assert.doesNotMatch(floating.tag, /data-product-name=/, path);
    assertTrustStrip(html, path);
  }
  for (const path of ["/", "/contact", "/factory", "/resources/how-are-dumbbells-weighed"]) {
    assert.equal(floatingLink(readPage(path), path).message,
      "Hello, I am interested in your products. Please send me more details.", path);
  }
});

test("Arabic blog index renders the published articles and uses Arabic WhatsApp copy", () => {
  const path = "/ar/blog";
  const html = readPage(path);
  assert.match(html, /<html lang="ar" dir="rtl">/);
  assert.match(html, /<h1>أدلة شراء الأوزان الحرة للمشترين التجاريين<\/h1>/);
  const articles = contentRepository.listPublished({ locale: "ar", type: "blog" });
  assert.ok(articles.length >= 70);
  for (const { version } of articles) {
    assert.ok(html.includes(`href="${version.publicPath}"`), version.publicPath);
    const breadcrumbs = readPage(version.publicPath).match(/<nav class="localized-breadcrumbs"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(breadcrumbs, version.publicPath);
    assert.ok(!breadcrumbs.includes('href="/resources"'), version.publicPath);
    if (version.schemaData.breadcrumbs?.some(({ path }) => path === "/ar/blog")) {
      assert.ok(breadcrumbs.includes('href="/ar/blog"'), version.publicPath);
    }
  }
  assert.ok(articles.some(({ version }) => version.schemaData.breadcrumbs?.some(({ path }) => path === "/ar/blog")));
  const floating = floatingLink(html, path);
  assert.equal(floating.message, localizedWhatsAppMessages.ar);
  assert.match(floating.message, /\p{Script=Arabic}/u);
  assert.ok(floating.tag.includes(`aria-label="${localizedWhatsAppLabels.ar}"`));
  assert.match(localizedWhatsAppFieldPrompts.ar?.branding ?? "", /\p{Script=Arabic}/u);
  const index = sitemap().find(({ url }) => new URL(url).pathname === path);
  assert.ok(index);
  assert.equal(index.alternates.languages.ar, index.url);
  assert.ok(index.alternates.languages.en);
  assert.equal(new URL(index.alternates.languages.en).pathname, "/resources");
  assert.equal(index.alternates.languages["x-default"], index.alternates.languages.en);
});

test("every English product sitemap entry has a verifiable lastmod", () => {
  const products = sitemap().filter(({ url }) => /^\/products\/[^/]+\/[^/]+$/.test(new URL(url).pathname));
  assert.ok(products.length);
  for (const { url, lastModified } of products) {
    assert.ok(lastModified && Number.isFinite(new Date(lastModified).getTime()), url);
    const path = new URL(url).pathname;
    const expected = path.endsWith("/textured-rubber-hex-dumbbell")
      ? "2026-10-25"
      : contentRepository.resolvePublishedPath("en", path)?.version.updatedAt;
    assert.ok(expected, path);
    assert.equal(new Date(lastModified).toISOString(), new Date(expected).toISOString(), path);
  }
});

test("Arabic product quote components have localized copy", () => {
  const previousReact = Object.getOwnPropertyDescriptor(globalThis, "React");
  Object.assign(globalThis, { React });
  try {
    const quote = renderToStaticMarkup(React.createElement(ProductQuoteLink, { name: "دمبل", locale: "ar", showLeadTime: true }));
    assert.match(quote, /href="#product-inquiry"[^>]*>طلب عرض سعر<\/a>/);
    const form = renderToStaticMarkup(React.createElement(ProductQuoteForm, { name: "دمبل", canonical: "https://example.test", locale: "ar" }));
    assert.ok(quote.includes(`</a><small class="product-lead-time">${productLeadTime.ar}</small>`));
    assert.match(form, /واتساب \/ الهاتف \(اختياري\)/);
    assert.match(form, /الكمية التقريبية \/ المتطلبات/);
  } finally {
    if (previousReact) Object.defineProperty(globalThis, "React", previousReact);
    else Reflect.deleteProperty(globalThis, "React");
  }
});

test("trust strip renders the final client count and current copy in every public locale", () => {
  for (const locale of ["en", "ar", ...locales] as const) {
    const markup = renderToStaticMarkup(React.createElement(TrustStrip, { locale }));
    assertTrustStrip(markup, locale);
    assert.equal((markup.match(/<li>/g) ?? []).length, 6, locale);
  }
  const markup = renderToStaticMarkup(React.createElement(TrustStrip));
  assert.deepEqual(Array.from(markup.matchAll(/<li>(.*?)<\/li>/g), ([, item]) => item.replace(/<[^>]*>/g, "")), [
    "PowerBaseFit · free-weight factory for commercial buyers in Shandong, China, manufacturing since 2008",
    "7829+ cooperative clients",
    "OEM and private label",
    "Branding, agreed specifications and export packaging",
    "Free samples",
    "MOQ confirmed per product and specification"
  ]);
  for (const locale of ["ru", "ja"] as const) {
    assert.equal(renderToStaticMarkup(React.createElement(TrustStrip, { locale })), markup);
  }
});

test("trust strip count-up respects reduced motion and starts and ends at the requested values", () => {
  assert.equal(shouldAnimate(true, true), false);
  assert.equal(shouldAnimate(false, false), false);
  assert.equal(shouldAnimate(false, true), true);
  assert.equal(countUpValue(0, 7829), 0);
  assert.equal(countUpValue(1, 7829), 7829);
});


test("product lead times use delivery terminology across public locales", () => {
  assert.deepEqual(Object.keys(productLeadTime).sort(), ["en", "ar", ...locales].sort());
  for (const [locale, sentence] of Object.entries(productLeadTime)) {
    assert.doesNotMatch(sentence, /produção|producción|produktion|production|produzione|productie|produkcji|sản xuất|생산|produksi|الإنتاج|fertigungszeit/iu, locale);
  }
});

test("every prerendered HTML page has exactly one floating WhatsApp button", async () => {
  const { readdirSync, readFileSync: read, statSync } = await import("node:fs");
  const { join } = await import("node:path");
  const walk = (dir: string): string[] => readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : name.endsWith(".html") ? [path] : [];
  });
  const offenders = walk(".next/server/app")
    .map((file) => [file, (read(file, "utf8").match(/class="whatsapp-button/g) ?? []).length] as const)
    .filter(([, count]) => count !== 1);
  assert.deepEqual(offenders, []);
});
