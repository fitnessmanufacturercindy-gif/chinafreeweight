import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test, { before } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { bumperOverrides, bumperPath, bumperSlug } from "../../content/i18n/rubber-competition-bumper";
import { getLocaleByInternalLocale, type InternalLocale } from "../../i18n/locale-registry";
import { contentRepository } from "../../lib/content/repository";
import { siteUrl } from "../../app/site";

let english: typeof import("../../app/(en)/products/weight-plates/[slug]/page");
let localized: typeof import("../../app/[locale]/[[...segments]]/page");
let oem: typeof import("../../app/(en)/oem/[slug]/page");
let resource: typeof import("../../app/(en)/resources/[slug]/page");
let project: typeof import("../../app/(en)/projects/custom-logo-dumbbells-weight-plates-fitness-chain/page");

before(async () => {
  Object.assign(globalThis, { React });
  const require = createRequire(import.meta.url);
  const css = require.extensions[".css"];
  require.extensions[".css"] = (module) => { module.exports = {}; };
  try {
    [english, localized, oem, resource, project] = await Promise.all([
      import("../../app/(en)/products/weight-plates/[slug]/page"),
      import("../../app/[locale]/[[...segments]]/page"),
      import("../../app/(en)/oem/[slug]/page"),
      import("../../app/(en)/resources/[slug]/page"),
      import("../../app/(en)/projects/custom-logo-dumbbells-weight-plates-fitness-chain/page"),
    ]);
  } finally {
    if (css) require.extensions[".css"] = css;
    else delete require.extensions[".css"];
  }
});

const banned = [
  "AI", "A.I.", "artificial intelligence", "SEO", "GEO", "AEO", "LLM", "ChatGPT", "Gemini", "Perplexity",
  "keyword", "keywords", "search intent", "ranking", "SERP", "schema", "structured data", "internal link",
  "anchor", "brief", "template", "placeholder", "TODO", "TBD", "lorem", "AnswerThePublic", "DataForSEO", "Semrush",
  "Schlüsselwort", "Schlüsselwörter", "mot-clé", "mots-clés", "palabra clave", "palabras clave", "palavra-chave",
  "palavras-chave", "parola chiave", "parole chiave", "trefwoord", "trefwoorden", "nyckelord", "słowo kluczowe",
  "słowa kluczowe", "từ khóa", "kata kunci", "키워드", "كلمة مفتاحية", "الذكاء الاصطناعي", "cheap", "günstig",
  "barato", "barata", "pas cher", "económico", "economico", "econômico", "goedkoop", "billig", "tani", "giá rẻ",
  "murah", "저렴", "رخيص", "certified", "IWF", "Rogue", "Eleiko", "CAP", "REP", "Titan", "ATX", "Gorilla Sports",
  "Decathlon", "Domyos", "Sveltus", "Technogym", "Nike", "ForceXplore", "LIBEX", "Dezhou", "calibrated",
];
const priceWords = [
  "price", "prices", "pricing", "priced", "currency", "cost", "costs", "USD", "EUR", "GBP", "CNY", "BRL", "KRW",
  "Preis", "Preise", "Stückpreis", "prix", "precio", "precios", "preço", "preços", "prezzo", "prezzi", "prijs", "prijzen",
  "pris", "priser", "cena", "ceny", "cenę", "harga", "đơn giá", "giá bán", "가격", "단가", "سعر", "أسعار",
];
const allowedNumbers = new Set(["450", "50", "10", "5", "15", "20", "25", "2008", "7829"]);
const moq: Partial<Record<InternalLocale, RegExp>> = {
  en: /MOQ is confirmed per product and specification\./i,
  de: /(?:Mindestmenge|Mindestbestellmenge|MOQ)[^.?!]*(?:je|pro|nach) (?:Produkt|Artikel)[^.?!]*(?:Spezifikation|Ausführung)[^.?!]*bestätigt/i,
  fr: /(?:quantité minimale|MOQ)[^.?!]*confirmée[^.?!]*(?:produit|référence)[^.?!]*spécification/i,
  es: /(?:pedido mínimo|cantidad mínima|MOQ)[^.?!]*confirma[^.?!]*producto[^.?!]*especificación/i,
  "pt-BR": /(?:pedido mínimo|quantidade mínima|MOQ)[^.?!]*confirmad[oa][^.?!]*produto[^.?!]*especificação/i,
  it: /(?:quantità minim[ao]|ordine minimo|MOQ)[^.?!]*conferm[^.?!]*prodotto[^.?!]*specifica/i,
  nl: /(?:minimale afname|minimale bestelhoeveelheid|MOQ)[^.?!]*per product[^.?!]*specificatie[^.?!]*bevestigd/i,
  sv: /(?:minsta order|minsta beställning|minsta orderkvantitet|MOQ)[^.?!]*bekräftas[^.?!]*produkt[^.?!]*specifikation/i,
  pl: /(?:minimaln[ea]|MOQ)[^.?!]*(?:potwierdz|ustal)[^.?!]*produkt[^.?!]*specyfikacj/i,
  vi: /(?:số lượng|MOQ)[^.?!]*xác nhận[^.?!]*sản phẩm[^.?!]*(?:quy cách|thông số)/i,
  id: /(?:minimum|minimal|MOQ)[^.?!]*dikonfirmasi[^.?!]*produk[^.?!]*spesifikasi/i,
  ko: /(?:최소 주문|MOQ)[^.?!]*제품[^.?!]*(?:사양|규격)[^.?!]*확인/i,
};

function unescapeHtml(text: string) {
  const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#x27": "'", nbsp: " " };
  return text.replace(/&(amp|lt|gt|quot|#x27|nbsp);/g, (_, entity: string) => entities[entity]);
}

function plainText(html: string) {
  return unescapeHtml(html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());
}

function scanTerms(text: string, terms: string[]) {
  return terms.filter((term) => {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // Korean particles can be attached directly to prohibited words.
    const pattern = /^[가-힣]/u.test(term) ? escaped : `(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`;
    return new RegExp(pattern, "iu").test(text.normalize("NFC"));
  });
}

type JsonNode = {
  "@type"?: string | string[];
  "@graph"?: JsonNode[];
  dateModified?: string;
  datePublished?: string;
  mainEntity?: Array<{ name: string; acceptedAnswer: { text: string } }>;
};

function* jsonText(value: unknown): Generator<string> {
  if (typeof value === "string") {
    if (!/^(?:https?:\/\/|\/|\d{4}-\d\d-\d\d)/u.test(value)) yield value;
  } else if (Array.isArray(value)) {
    for (const item of value) yield* jsonText(item);
  } else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (!key.startsWith("@") && key !== "identifier") yield* jsonText(item);
    }
  }
}

async function renderBumper(locale: InternalLocale) {
  if (locale === "en") {
    const props = { params: Promise.resolve({ slug: bumperSlug }) };
    return { metadata: await english.generateMetadata(props), html: renderToStaticMarkup(await english.default(props)) };
  }
  const definition = getLocaleByInternalLocale(locale);
  const path = contentRepository.resolvePublishedPath("en", bumperPath)?.entity.versions[locale]?.publicPath;
  assert.ok(definition && path, `Missing published path for ${locale}`);
  const props = { params: Promise.resolve({ locale: definition.routeLocale, segments: path.split("/").slice(2) }) };
  return { metadata: await localized.generateMetadata(props), html: renderToStaticMarkup(await localized.default(props)) };
}

test("each published bumper override renders its own facts, sections and FAQ data", async (t) => {
  t.mock.method(globalThis, "fetch", () => { throw new Error("Unexpected fetch"); });
  const entity = contentRepository.resolvePublishedPath("en", bumperPath)?.entity;
  assert.ok(entity);
  const cluster: Record<string, string> = { "x-default": `${siteUrl}${bumperPath}` };
  for (const [locale, version] of Object.entries(entity.versions)) {
    const definition = getLocaleByInternalLocale(locale as InternalLocale);
    if (definition?.public && version) cluster[definition.hreflang] = `${siteUrl}${version.publicPath}`;
  }
  assert.equal(Object.keys(cluster).length, 13);

  const orderedHeadings = new Set<string>();
  assert.ok(bumperOverrides.en);
  for (const [key, override] of Object.entries(bumperOverrides)) {
    const locale = key as InternalLocale;
    const moqPattern = moq[locale];
    assert.ok(moqPattern, `Missing MOQ phrase check for ${locale}`);
    await t.test(locale, async () => {
      const { metadata, html } = await renderBumper(locale);
      assert.equal(metadata.title, override.title);
      assert.equal(metadata.description, override.description);
      assert.deepEqual(metadata.alternates?.languages, cluster);
      const h1 = [...html.matchAll(/<h1>([\s\S]*?)<\/h1>/gu)].map((match) => plainText(match[1]));
      assert.deepEqual(h1, [override.h1]);
      assert.ok(plainText(html).includes(override.intro));
      const h2 = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gu)].map((match) => plainText(match[1]));
      assert.deepEqual(h2, override.customSections.map(({ heading }) => heading));
      const order = JSON.stringify(h2);
      assert.ok(!orderedHeadings.has(order), "Locale section orders must differ");
      orderedHeadings.add(order);

      const json = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gu)]
        .map((match) => JSON.parse(match[1]) as JsonNode);
      const graph = json.flatMap((node) => node["@graph"] ?? [node]);
      assert.equal(graph.find((node) => node["@type"] === "WebPage")?.dateModified, "2026-12-08");
      assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList"));
      assert.ok(graph.filter((node) => node["@type"] === "ImageObject").length >= override.gallery.length + 1);
      for (const document of json) {
        const types: unknown[] = [];
        JSON.stringify(document, (key, value: unknown) => {
          if (key === "@type") types.push(...(Array.isArray(value) ? value : [value]));
          return value;
        });
        assert.deepEqual(types.filter((type) => ["Product", "Offer", "AggregateRating", "Rating", "Review"].includes(String(type))), []);
      }
      const faqNodes = graph.filter((node) => node["@type"] === "FAQPage");
      assert.equal(faqNodes.length, 1);
      const visibleFaq = [...html.matchAll(/<details><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/gu)]
        .map((match) => ({ question: plainText(match[1]), answer: plainText(match[2]) }));
      assert.deepEqual(visibleFaq, override.faqs);
      assert.deepEqual(faqNodes[0].mainEntity?.map(({ name, acceptedAnswer }) => ({ question: name, answer: acceptedAnswer.text })), visibleFaq);

      const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gu, "").replace(/<time\b[^>]*datetime="2026-12-08"[^>]*>[\s\S]*?<\/time>/giu, "");
      const visible = plainText(body);
      const attributes = [...body.matchAll(/\s(?:alt|aria-label)="([^"]*)"/gu)].map((match) => unescapeHtml(match[1]));
      const text = [visible, override.title, override.description, ...attributes, ...json.flatMap((node) => [...jsonText(node)])].join("\n");
      assert.deepEqual(scanTerms(text, banned), []);
      assert.deepEqual(scanTerms(text, priceWords), []);
      assert.doesNotMatch(text, /\p{Sc}/u);
      // The B2B label, French checklist count and Korean sibling product name are outside the specs.
      const numbers = text.replaceAll("+86 18963018533", "").replace(/\bB2B\b|Comparer deux fournisseurs : 6 points à vérifier|7홀 주철 웨이트 플레이트/gu, "")
        .replace(/\b7[.,\u00a0 ]829\b/gu, "7829")
        .match(/[0-9]+(?:[,.][0-9]+)?/gu) ?? [];
      assert.deepEqual([...new Set(numbers.filter((number) => !allowedNumbers.has(number)))], []);
      assert.match(visible, moqPattern);
      assert.match(html, /<form\b[^>]*id="product-inquiry-form"/u);
      assert.match(html, /data-whatsapp-catalog/u);
      assert.match(html, /<div class="localized-table-wrap" data-bumper-specs="true"><table>/u);
      assert.match(readFileSync("app/globals.css", "utf8"), /\.localized-table-wrap\s*\{[^}]*overflow-x:\s*auto/u);

      const gallery = html.match(/<div class="bumper-gallery">([\s\S]*?)<\/div>/u)?.[1];
      assert.ok(gallery);
      const images = [...gallery.matchAll(/<img\b[^>]*>/gu)].map(([tag]) => tag);
      assert.equal(images.length, override.gallery.length);
      for (const [i, image] of override.gallery.entries()) {
        assert.ok(existsSync(`public${image.src}`), image.src);
        assert.ok(image.alt.trim() && image.width > 0 && image.height > 0);
        assert.ok(unescapeHtml(images[i]).includes(`alt="${image.alt}"`));
        assert.ok(images[i].includes(`width="${image.width}"`));
        assert.ok(images[i].includes(`height="${image.height}"`));
      }
    });
  }
});

test("both localized renderers switch content only when their locale has an override", async (t) => {
  t.mock.method(globalThis, "fetch", () => { throw new Error("Unexpected fetch"); });
  const example = bumperOverrides.en;
  assert.ok(example);
  for (const locale of ["de", "nl"] as const) {
    const original = bumperOverrides[locale];
    delete bumperOverrides[locale];
    try {
      const before = await renderBumper(locale);
      assert.doesNotMatch(before.html, /data-bumper-section=/u);
      const customSections = [...example.customSections].reverse();
      bumperOverrides[locale] = { ...example, customSections };
      const { html, metadata } = await renderBumper(locale);
      assert.equal(metadata.title, example.title);
      assert.deepEqual(metadata.alternates, before.metadata.alternates);
      const headings = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gu)].map((match) => plainText(match[1]));
      assert.deepEqual(headings, customSections.map(({ heading }) => heading));
      assert.match(html, /<form\b[^>]*id="product-inquiry-form"/u);
      assert.match(html, /"@type":"FAQPage"/u);
      assert.match(html, /class="trust-strip"/u);
      delete bumperOverrides[locale];
      assert.deepEqual(await renderBumper(locale), before);
    } finally {
      if (original) bumperOverrides[locale] = original;
      else delete bumperOverrides[locale];
    }
  }
});

test("English OEM, guides and case each link to the bumper product in context", async (t) => {
  t.mock.method(globalThis, "fetch", () => { throw new Error("Unexpected fetch"); });
  const landing = renderToStaticMarkup(await oem.default({ params: Promise.resolve({ slug: "custom-bumper-plates" }) }));
  const links = (html: string) => [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gu)]
    .filter((match) => match[1] === bumperPath).map((match) => plainText(match[2]));
  assert.deepEqual(links(landing), ["Rubber competition bumper", "rubber competition bumper plates with your logo"]);
  assert.deepEqual(links(renderToStaticMarkup(project.default())), ["colour-coded competition bumper plates"]);
  for (const [slug, anchor] of [
    ["training-vs-competition-bumper-plates", "our 450 mm rubber competition plates"],
    ["custom-logo-options-dumbbells-weight-plates", "logo bumper plates made from an approved proof"],
    ["bumper-plate-thickness-sleeve-capacity-guide", "competition-style bumper plate set (5–25 kg)"],
  ]) {
    const markup = renderToStaticMarkup(await resource.default({ params: Promise.resolve({ slug }) }));
    assert.deepEqual(links(markup), [anchor], slug);
  }
});

const localizedBumperPaths = {
  de: "/de/produkte/gewichtsscheiben/gummi-competition-bumper-plate",
  fr: "/fr/produits/disques-musculation/disque-bumper-competition-caoutchouc",
  es: "/es/productos/discos-de-peso/disco-bumper-competicion",
  "pt-BR": "/pt/produtos/anilhas/anilha-bumper-competicao",
  it: "/it/prodotti/dischi-pesi/disco-bumper-competition-in-gomma",
  nl: "/nl/producten/halterschijven/rubberen-competition-bumper-schijf",
  sv: "/sv/produkter/viktskivor/gummi-competition-bumperviktskiva",
  pl: "/pl/produkty/obciazenia/gumowy-talerz-bumper-competition",
  vi: "/vi/san-pham/banh-ta/banh-ta-bumper-cao-su-thi-dau",
  id: "/id/produk/piring-beban/bumper-plate-competition-karet",
  ko: "/ko/products/weight-plates/competition-bumper-plate",
} as const;

test("localized bumper product links resolve and each localized source links to its product once", async (t) => {
  t.mock.method(globalThis, "fetch", () => { throw new Error("Unexpected fetch"); });
  const anchors = new Set<string>();
  for (const locale of Object.keys(localizedBumperPaths) as (keyof typeof localizedBumperPaths)[]) {
    await t.test(locale, async () => {
      const productPath = localizedBumperPaths[locale];
      const override = bumperOverrides[locale];
      const definition = getLocaleByInternalLocale(locale);
      assert.ok(override?.categorySummary && definition);
      assert.ok(contentRepository.resolvePublishedPath(locale, productPath));
      const outbound = override.customSections.flatMap(({ links }) => links ?? []);
      assert.ok(outbound.length >= 3 && outbound.length <= 5);
      assert.ok(outbound.some(({ href }) => contentRepository.resolvePublishedPath(locale, href)?.entity.type === "contact"));
      for (const { href } of outbound) assert.ok(contentRepository.resolvePublishedPath(locale, href), href);

      const categoryId = "weight-plates-category";
      for (const id of [
        "training-vs-competition-bumper-plates",
        "custom-logo-free-weights",
        "bumper-plate-thickness-sleeve-capacity-guide",
        "case-custom-logo-fitness-chain-strength-equipment",
        categoryId,
      ]) {
        const source = contentRepository.getPublishedVersion(id, locale)?.version;
        assert.ok(source, id);
        const params = Promise.resolve({ locale: definition.routeLocale, segments: source.publicPath.split("/").slice(2) });
        const html = renderToStaticMarkup(await localized.default({ params }));
        const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gu)]
          .filter((match) => match[1] === productPath);
        assert.equal(links.length, 1, source.publicPath);
        if (id === categoryId) {
          assert.ok(plainText(html).includes(override.categorySummary), source.publicPath);
        } else {
          const anchor = plainText(links[0][2]);
          assert.ok(!anchors.has(anchor), anchor);
          anchors.add(anchor);
        }
      }
    });
  }
});

test("the Arabic bumper guide is published independently and links to the project and product", async (t) => {
  t.mock.method(globalThis, "fetch", () => { throw new Error("Unexpected fetch"); });
  const guidePath = "/ar/blog/aqras-awzan-olimbia-mattat-shiar-khas";
  const projectPath = "/ar/projects/custom-dumbbells-weight-plates-fitness-chain";
  const guide = contentRepository.resolvePublishedPath("ar", guidePath);
  assert.equal(guide?.entity.type, "blog");
  assert.deepEqual(Object.keys(guide.entity.versions), ["ar"]);
  const props = (path: string) => ({ params: Promise.resolve({ locale: "ar", segments: path.split("/").slice(2) }) });
  const render = async (path: string) => renderToStaticMarkup(await localized.default(props(path)));
  const metadata = await localized.generateMetadata(props(guidePath));
  assert.deepEqual(metadata.alternates?.languages, {
    ar: `${siteUrl}${guidePath}`,
    "x-default": `${siteUrl}${guidePath}`
  });
  assert.ok(localized.generateStaticParams().some(({ locale, segments }) => `/${locale}/${segments.join("/")}` === guidePath));
  const { default: sitemap } = await import("../../app/sitemap");
  assert.ok(sitemap().some(({ url }) => url === `${siteUrl}${guidePath}`));

  const html = await render(guidePath);
  const headings = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gu)].map((match) => plainText(match[1]));
  assert.deepEqual(headings, [
    "ما هي أقراص البمبر المطاطية؟",
    "الألوان والأوزان من 5 إلى 25 كغ",
    "المواصفات",
    "شعار علامتك: نموذج، موافقة، قالب، إنتاج",
    "دقة الوزن ومقاومة السطح للتآكل والخدوش",
    "الشحن والعينات وزيارة المصنع",
    "الأسئلة الشائعة",
    "توريد أوزان الصالات بالجملة",
  ]);
  const json = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gu)]
    .map((match) => JSON.parse(match[1]) as JsonNode);
  const graph = json.flatMap((node) => node["@graph"] ?? [node]);
  const article = graph.find((node) => node["@type"] === "BlogPosting");
  assert.equal(article?.datePublished, "2026-12-08");
  assert.equal(article.dateModified, "2026-12-08");
  assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList"));

  const faq = graph.filter((node) => node["@type"] === "FAQPage");
  assert.equal(faq.length, 1);
  const visibleFaq = [...html.matchAll(/<details><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/gu)]
    .map((match) => ({ question: plainText(match[1]), answer: plainText(match[2]) }));
  assert.equal(visibleFaq.length, 6);
  assert.deepEqual(faq[0].mainEntity?.map(({ name, acceptedAnswer }) => ({ question: name, answer: acceptedAnswer.text })), visibleFaq);

  const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<time\b[^>]*>[\s\S]*?<\/time>/gu, "");
  const attributes = [...body.matchAll(/\s(?:alt|aria-label)="([^"]*)"/gu)].map((match) => unescapeHtml(match[1]));
  const text = [plainText(body), String(metadata.title), metadata.description, ...attributes, ...json.flatMap((node) => [...jsonText(node)])].join("\n");
  assert.deepEqual(scanTerms(text, banned), []);
  assert.deepEqual(scanTerms(text, priceWords), []);
  assert.doesNotMatch(text, /\p{Sc}|[٠-٩]/u);
  assert.deepEqual([...new Set((text.replaceAll("+86 18963018533", "").match(/[0-9]+(?:[,.][0-9]+)?/gu) ?? []).filter((number) => !allowedNumbers.has(number)))], []);
  assert.match(plainText(body), /يُؤكَّد الحد الأدنى للطلب لكل منتج ومواصفة\./u);

  const linksTo = (markup: string, path: string) => [...markup.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gu)]
    .filter((match) => match[1] === path).map((match) => plainText(match[2]));
  assert.deepEqual(linksTo(html, bumperPath), ["صفحة المنتج بالإنجليزية"]);
  for (const path of [
    projectPath,
    "/ar/blog/custom-color-dumbbells-weight-plates-guide",
    "/ar/blog/bumper-plate-thickness-barbell-capacity-guide",
  ]) {
    assert.ok(contentRepository.resolvePublishedPath("ar", path), path);
    assert.equal(linksTo(html, path).length, 1, path);
  }
  assert.equal(linksTo(await render(projectPath), guidePath).length, 1);
  assert.deepEqual(linksTo(await render("/ar/blog"), guidePath), [guide.version.h1]);
  assert.match(html, /class="primary-cta" href="\/ar"/u);
  assert.match(html, /واتساب/u);
});
