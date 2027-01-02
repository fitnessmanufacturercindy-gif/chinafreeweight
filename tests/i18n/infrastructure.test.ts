import "./internal-links.test";
import "./english-product-extras.test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import "./lb-dumbbell-redirects.test";
import sitemap from "../../app/sitemap";
import { siteUrl as configuredSiteUrl } from "../../app/site";
import { getLanguageSwitchOptions, resolveLanguageSwitchTarget } from "../../app/components/i18n/LanguageSwitcher";
import { contentRepository, createContentRepository } from "../../lib/content/repository";
import type { ContentEntity, ContentManifest, LocalizedContentVersion, PublicationStatus } from "../../lib/content/types";
import { buildPublicPath } from "../../lib/i18n/paths";
import { decideLocaleRequest } from "../../lib/i18n/request-policy";
import { getLocaleByInternalLocale, type InternalLocale } from "../../i18n/locale-registry";
import { createTranslationPipeline, type TranslationRecord } from "../../lib/publishing/translation-pipeline";
import { isRetiredRacksBenchesEntity } from "../../lib/content/retired-racks-benches";
import { legacyAssetRedirects, legacyRedirects } from "../../lib/seo/legacy-redirects.mjs";
import { buildLocalizedMetadata } from "../../lib/seo/metadata";
import { buildLocalizedSchemaGraph } from "../../lib/seo/schema";
import { buildPublishedSitemap } from "../../lib/seo/sitemap";
import { sitemapPageUrl } from "../../lib/seo/sitemap-eligibility";
import { validateContentManifest } from "../../lib/validation/locale";
import { commercialCompletionBCSelections } from "../../content/i18n/commercial-completion-bc";
import { commercialCompletionCSelections } from "../../content/i18n/commercial-completion-c";
import { indonesianExcludedContentIds } from "../../content/i18n/indonesian-manifest";

const siteUrl = "https://www.chinafreeweight.com";

type SchemaNode = Record<string, unknown>;
// Product pages describe their subject as a plain Thing (no offers/reviews/ratings exist for a
// B2B OEM catalog, and a bare Product is an invalid Google Product snippet). It is identified by @id.
function isProductEntity(node: SchemaNode): boolean {
  return typeof node["@id"] === "string" && node["@id"].endsWith("#product") && node["@type"] !== "Product";
}
function hasPrimaryNode(graph: SchemaNode[], primary: string, language: string): boolean {
  const pageInLanguage = graph.some((node) => node["@type"] === "WebPage" && node.inLanguage === language);
  if (primary === "Thing") return pageInLanguage && graph.some(isProductEntity);
  return graph.some((node) => node["@type"] === primary && node.inLanguage === language);
}
const timestamp = "2026-07-14T00:00:00.000Z";
const seaFreightGuideId = "weight-plate-dumbbell-palletizing-sea-freight-loading-guide";
const privateLabelGuideId = "private-label-free-weights-oem-brand-launch-guide";
const originalMediaGuideIds = new Set([
  "fixed-vs-adjustable-dumbbells-commercial-guide",
  "kg-lb-free-weight-ordering-guide",
  "bulk-oem-steel-dumbbells-guide",
  "cable-attachment-compatibility-oem-guide",
  "weight-plate-tolerance-bulk-order-guide",
  "commercial-olympic-barbell-buying-guide",
  "olympic-barbell-finish-coating-guide",
  "dumbbell-head-handle-construction-guide",
  "olympic-plate-hole-barbell-sleeve-fit-guide",
  "commercial-barbell-knurling-specification-guide",
  "bumper-plate-thickness-sleeve-capacity-guide",
  "olympic-barbell-straightness-sleeve-runout-guide",
  "bumper-plate-bounce-shore-hardness-test-guide",
  "cable-attachment-load-rating-inspection-guide",
  "fixed-dumbbell-handle-specification-guide",
  "weight-plate-outside-diameter-profile-guide",
  "rubber-coating-adhesion-dumbbell-plate-guide",
  "olympic-barbell-tensile-yield-strength-guide",
  "cable-attachment-handle-grip-specification-guide",
  "bumper-plate-hub-insert-retention-guide",
  "olympic-barbell-sleeve-retention-end-cap-guide",
  "olympic-barbell-collar-buying-inspection-guide",
  "olympic-barbell-bearing-bushing-sleeve-rotation-guide",
  "weight-plate-grip-openings-handling-guide",
  "triceps-rope-attachment-buying-inspection-guide",
  "lat-pulldown-bar-buying-inspection-guide",
  "olympic-barbell-whip-stiffness-guide",
  "cast-iron-weight-plate-finish-coating-guide",
  "olympic-barbell-smooth-grooved-sleeve-guide",
  "custom-color-free-weights-approval-guide",
  "olympic-barbell-mass-weight-tolerance-guide",
  "olympic-weight-plate-flatness-warp-inspection-guide",
  "change-plates-fractional-plates-buying-guide",
  "commercial-dumbbell-rack-compatibility-guide",
  "olympic-barbell-shaft-diameter-guide",
  "low-odor-rubber-free-weights-guide",
  "weight-plate-markings-readability-durability-guide",
  "hex-dumbbell-head-alignment-anti-roll-inspection-guide",
  "cable-attachment-swivel-rotation-inspection-guide",
  "cast-iron-weight-plate-manufacturing-guide",
  "weight-plate-edge-rim-handling-guide",
  "rubber-dumbbell-shore-hardness-guide",
  "rubber-dumbbell-surface-bloom-guide",
  "cable-attachment-chrome-plating-corrosion-guide",
  "custom-dumbbell-end-cap-logo-retention-guide",
  "olympic-barbell-export-packaging-guide",
  "olympic-barbell-maintenance-cleaning-guide",
  "urethane-dumbbell-surface-defects-guide",
  "neoprene-vinyl-dumbbell-wholesale-guide",
  "commercial-weight-plate-storage-planning-guide",
  "private-label-free-weight-gtin-packaging-guide",
  "free-weight-aql-defect-classification-guide",
  "free-weight-moq-mixed-sku-order-guide",
  "custom-free-weight-production-lead-time-guide",
  "fixed-vs-rotating-dumbbell-handle-guide",
  "cable-attachment-weld-quality-inspection-guide",
  "fixed-dumbbell-impact-validation-guide",
  "oem-free-weight-test-report-verification-guide",
  "custom-free-weight-tooling-ownership-guide",
  "free-weight-failed-inspection-corrective-action-guide",
  "wholesale-free-weight-warranty-claims-guide",
  "wholesale-free-weight-container-loading-guide",
  "oem-free-weight-supplier-quality-agreement-guide",
  "bumper-plate-cracks-edge-splits-inspection-guide",
  "private-label-cable-attachment-logo-branding-guide",
  "rubber-dumbbell-mold-line-flash-inspection-guide",
  "bumper-plate-hub-rust-corrosion-inspection-guide",
  "wholesale-free-weight-incoterms-import-guide",
  "wholesale-free-weight-payment-terms-guide",
  "oem-free-weight-lot-batch-traceability-guide",
  privateLabelGuideId,
  seaFreightGuideId,
  "case-custom-logo-fitness-chain-strength-equipment"
]);
const usesOriginalMediaSet = (entityId: string) => originalMediaGuideIds.has(entityId);
const expectedOriginalImageCount = (entityId: string) =>
  [privateLabelGuideId, seaFreightGuideId].includes(entityId) ? 4 :
  ["cable-attachment-swivel-rotation-inspection-guide", "cast-iron-weight-plate-manufacturing-guide", "weight-plate-edge-rim-handling-guide"].includes(entityId) ? 1 : ["dumbbell-head-handle-construction-guide", "kg-lb-free-weight-ordering-guide", "fixed-vs-adjustable-dumbbells-commercial-guide", "olympic-barbell-finish-coating-guide", "olympic-plate-hole-barbell-sleeve-fit-guide", "commercial-barbell-knurling-specification-guide", "bumper-plate-thickness-sleeve-capacity-guide", "olympic-barbell-straightness-sleeve-runout-guide", "bumper-plate-bounce-shore-hardness-test-guide", "cable-attachment-load-rating-inspection-guide", "fixed-dumbbell-handle-specification-guide", "weight-plate-outside-diameter-profile-guide", "rubber-coating-adhesion-dumbbell-plate-guide", "olympic-barbell-tensile-yield-strength-guide", "cable-attachment-handle-grip-specification-guide", "bumper-plate-hub-insert-retention-guide", "olympic-barbell-sleeve-retention-end-cap-guide", "olympic-barbell-collar-buying-inspection-guide", "olympic-barbell-bearing-bushing-sleeve-rotation-guide", "weight-plate-grip-openings-handling-guide", "triceps-rope-attachment-buying-inspection-guide", "lat-pulldown-bar-buying-inspection-guide", "olympic-barbell-whip-stiffness-guide", "cast-iron-weight-plate-finish-coating-guide", "olympic-barbell-smooth-grooved-sleeve-guide", "custom-color-free-weights-approval-guide", "olympic-barbell-mass-weight-tolerance-guide", "olympic-weight-plate-flatness-warp-inspection-guide", "change-plates-fractional-plates-buying-guide", "commercial-dumbbell-rack-compatibility-guide", "olympic-barbell-shaft-diameter-guide", "low-odor-rubber-free-weights-guide", "weight-plate-markings-readability-durability-guide", "hex-dumbbell-head-alignment-anti-roll-inspection-guide"].includes(entityId) ? 3 : 5;
const expandedGuideIds = new Set([
  "olympic-vs-standard-guide",
  "hex-vs-round-guide",
  "training-vs-competition-bumper-plates",
  "factory-guide",
  "pre-shipment-inspection-free-weights",
  "wholesale-free-weight-incoterms-import-guide",
  "landed-cost-free-weights",
  "dumbbell-weighing-guide",
  "oem-free-weight-test-report-verification-guide",
  "export-packaging-free-weights",
  "oem-free-weight-supplier-quality-agreement-guide"
]);
const expectedGuideFaqCount = (entityId: string) => expandedGuideIds.has(entityId) ? 6 : ["bumper-plate-thickness-sleeve-capacity-guide", "olympic-barbell-straightness-sleeve-runout-guide", "bumper-plate-bounce-shore-hardness-test-guide", "cable-attachment-load-rating-inspection-guide", "fixed-dumbbell-handle-specification-guide", "rubber-coating-adhesion-dumbbell-plate-guide", "olympic-barbell-tensile-yield-strength-guide", "cable-attachment-handle-grip-specification-guide", "bumper-plate-hub-insert-retention-guide", "olympic-barbell-sleeve-retention-end-cap-guide", "olympic-barbell-whip-stiffness-guide", "cast-iron-weight-plate-finish-coating-guide", "olympic-barbell-smooth-grooved-sleeve-guide", "custom-color-free-weights-approval-guide", "olympic-barbell-mass-weight-tolerance-guide", "olympic-weight-plate-flatness-warp-inspection-guide", "change-plates-fractional-plates-buying-guide", "commercial-dumbbell-rack-compatibility-guide", "olympic-barbell-shaft-diameter-guide", "low-odor-rubber-free-weights-guide", "weight-plate-markings-readability-durability-guide", "hex-dumbbell-head-alignment-anti-roll-inspection-guide"].includes(entityId) ? 7 : ["dumbbell-head-handle-construction-guide", "kg-lb-free-weight-ordering-guide", "weight-plate-outside-diameter-profile-guide", privateLabelGuideId, seaFreightGuideId].includes(entityId) ? 6 : entityId === "bulk-oem-steel-dumbbells-guide" ? 10 : ["cable-attachment-compatibility-oem-guide", "weight-plate-tolerance-bulk-order-guide", "commercial-olympic-barbell-buying-guide", "fixed-vs-adjustable-dumbbells-commercial-guide", "olympic-barbell-finish-coating-guide", "olympic-plate-hole-barbell-sleeve-fit-guide", "commercial-barbell-knurling-specification-guide"].includes(entityId) ? 8 : 5;

const expectedEditorialImageCount = (entityId: string) =>
  ["rubber-dumbbell-shore-hardness-guide", "rubber-dumbbell-surface-bloom-guide", "cable-attachment-chrome-plating-corrosion-guide", "custom-dumbbell-end-cap-logo-retention-guide", "olympic-barbell-export-packaging-guide", "olympic-barbell-maintenance-cleaning-guide", "urethane-dumbbell-surface-defects-guide", "neoprene-vinyl-dumbbell-wholesale-guide", "commercial-weight-plate-storage-planning-guide", "private-label-free-weight-gtin-packaging-guide", "free-weight-aql-defect-classification-guide", "free-weight-moq-mixed-sku-order-guide", "custom-free-weight-production-lead-time-guide", "fixed-vs-rotating-dumbbell-handle-guide", "cable-attachment-weld-quality-inspection-guide", "fixed-dumbbell-impact-validation-guide", "oem-free-weight-test-report-verification-guide", "custom-free-weight-tooling-ownership-guide", "free-weight-failed-inspection-corrective-action-guide", "wholesale-free-weight-warranty-claims-guide", "wholesale-free-weight-container-loading-guide", "oem-free-weight-supplier-quality-agreement-guide", "bumper-plate-cracks-edge-splits-inspection-guide", "private-label-cable-attachment-logo-branding-guide", "rubber-dumbbell-mold-line-flash-inspection-guide", "bumper-plate-hub-rust-corrosion-inspection-guide", "wholesale-free-weight-incoterms-import-guide", "wholesale-free-weight-payment-terms-guide", "oem-free-weight-lot-batch-traceability-guide"].includes(entityId) ? 1 : expectedOriginalImageCount(entityId);

function localizedVersion(
  locale: "en" | "pt-BR",
  publicPath: string,
  status: PublicationStatus = "published"
): LocalizedContentVersion {
  return {
    locale,
    translationStatus: status,
    reviewStatus: status,
    publishStatus: status,
    slug: "rubber-hex-dumbbells",
    publicPath,
    title: `${locale} fixture title`,
    description: `${locale} fixture description`,
    h1: `${locale} fixture heading`,
    body: [{ id: "intro", type: "rich_text", content: `${locale} fixture body` }],
    faq: [{ id: "faq-1", question: `${locale} fixture question`, answer: `${locale} fixture answer` }],
    schemaData: {
      sku: "PBF-TEST",
      brand: "PowerBaseFit",
      breadcrumbs: [{ name: `${locale} fixture breadcrumb`, path: publicPath }]
    },
    images: [{ id: "hero", src: "/assets/hero-poster.avif", alt: `${locale} fixture alt` }],
    internalLinks: [],
    canonicalData: { mode: "self" },
    hreflangData: { include: true },
    updatedAt: timestamp,
    publishedAt: status === "published" ? timestamp : undefined,
    version: 1
  };
}

function fixtureManifest(ptStatus: PublicationStatus = "published"): ContentManifest {
  const entity: ContentEntity = {
    id: "product:rubber-hex-dumbbells",
    type: "product",
    defaultLocale: "en",
    versions: {
      en: localizedVersion("en", "/products/dumbbells/rubber-hex-dumbbells"),
      "pt-BR": localizedVersion("pt-BR", "/pt/products/dumbbells/rubber-hex-dumbbells", ptStatus)
    }
  };
  return { schemaVersion: 1, entities: [entity] };
}

test("locale routing: English stays unprefixed and /en redirects", () => {
  assert.deepEqual(decideLocaleRequest("/products/dumbbells"), { action: "pass", internalLocale: "en" });
  assert.deepEqual(decideLocaleRequest("/en/products/dumbbells"), {
    action: "redirect",
    destination: "/products/dumbbells"
  });
  assert.equal(buildPublicPath("en", "/products/dumbbells"), "/products/dumbbells");
  assert.equal(buildPublicPath("pt-BR", "/products/dumbbells"), "/pt/products/dumbbells");
});

test("published locale routing: all twelve launch languages are public", () => {
  assert.deepEqual(decideLocaleRequest("/pt/products/dumbbells"), {
    action: "pass",
    internalLocale: "pt-BR"
  });
  assert.deepEqual(decideLocaleRequest("/es/productos/mancuernas"), { action: "pass", internalLocale: "es" });
  assert.deepEqual(decideLocaleRequest("/de/produkte/kurzhanteln"), { action: "pass", internalLocale: "de" });
  assert.deepEqual(decideLocaleRequest("/fr/produits/halteres"), { action: "pass", internalLocale: "fr" });
  assert.deepEqual(decideLocaleRequest("/vi/san-pham/ta-tay"), { action: "pass", internalLocale: "vi" });
  assert.deepEqual(decideLocaleRequest("/sv/produkter/hantlar"), { action: "pass", internalLocale: "sv" });
  assert.deepEqual(decideLocaleRequest("/it/prodotti"), { action: "pass", internalLocale: "it" });
  assert.deepEqual(decideLocaleRequest("/ko/products"), { action: "pass", internalLocale: "ko" });
  assert.deepEqual(decideLocaleRequest("/id/produk"), { action: "pass", internalLocale: "id" });
  assert.deepEqual(decideLocaleRequest("/pl/produkty"), { action: "pass", internalLocale: "pl" });
  assert.deepEqual(decideLocaleRequest("/nl/producten"), { action: "pass", internalLocale: "nl" });
});

test("production manifest: only reviewed content in the public languages is published", () => {
  assert.equal(contentRepository.listPublished({ locale: "pt-BR" }).length, 165);
  assert.equal(contentRepository.listPublished({ locale: "es" }).length, 165);
  assert.equal(contentRepository.listPublished({ locale: "de" }).length, 169);
  assert.equal(contentRepository.listPublished({ locale: "fr" }).length, 164);
  assert.equal(contentRepository.listPublished({ locale: "en" }).length, 172);
  assert.equal(contentRepository.listPublished({ locale: "vi" }).length, 164);
  assert.equal(contentRepository.listPublished({ locale: "sv" }).length, 164);
  assert.equal(contentRepository.listPublished({ locale: "it" }).length, 164);
  assert.equal(contentRepository.listPublished({ locale: "ar" }).length, 77);
  assert.equal(contentRepository.listPublished({ locale: "ko" }).length, 157);
  assert.equal(contentRepository.listPublished({ locale: "id" }).length, 162);
  assert.equal(contentRepository.listPublished({ locale: "pl" }).length, 163);
  assert.equal(contentRepository.listPublished({ locale: "nl" }).length, 162);
  assert.equal(contentRepository.listPublished().length, 2048);
  assert.equal(contentRepository.listPublished().some(({ version }) => !["en", "pt-BR", "es", "de", "fr", "vi", "sv", "it", "ar", "ko", "id", "pl", "nl"].includes(version.locale)), false);
});

test("compact chrome dumbbell case: eleven localized editions pass depth, media and structured-data gates", () => {
  const locales = ["en", "es", "pt-BR", "fr", "de", "it", "sv", "vi", "ko", "pl", "ar"] as const;
  const pages = locales.map((locale) => contentRepository.getPublishedVersion("case-compact-chrome-dumbbell-set", locale));
  assert.equal(pages.filter(Boolean).length, locales.length);

  const values = (value: unknown): string[] => {
    if (typeof value === "string") return [value];
    if (Array.isArray(value)) return value.flatMap(values);
    if (value && typeof value === "object") return Object.values(value).flatMap(values);
    return [];
  };

  for (const [index, content] of pages.entries()) {
    assert.ok(content);
    const { version } = content;
    const visibleText = values([version.h1, version.description, version.body, version.faq]).join(" ");
    const words = visibleText.split(/\s+/u).filter(Boolean).length;
    assert.equal(version.locale, locales[index]);
    assert.ok(words >= 1500 && words <= 2500, `${version.publicPath}: ${words} words`);
    assert.ok(version.body.length >= 8, `${version.publicPath}: substantive sections`);
    assert.ok(version.faq.length >= 6 && version.faq.length <= 8, `${version.publicPath}: localized FAQ`);
    assert.ok(version.internalLinks.length >= 3, `${version.publicPath}: internal links`);
    assert.equal(version.images.length, 2, `${version.publicPath}: real case images`);
    for (const image of version.images) {
      assert.match(image.src, /^\/assets\/projects\/compact-chrome-dumbbell-set(?:-detail)?\.webp$/);
      assert.ok(existsSync(join(process.cwd(), "public", image.src)), `${version.publicPath}: ${image.src}`);
      assert.ok(image.width && image.height, `${version.publicPath}: intrinsic image dimensions`);
      assert.ok(image.alt.trim().length >= 20, `${version.publicPath}: localized alt`);
      assert.ok(image.caption && image.caption.trim().length >= 20, `${version.publicPath}: localized caption`);
      assert.ok(existsSync(join(process.cwd(), "public", image.src.replace(/\.webp$/u, ".avif"))), `${version.publicPath}: AVIF source`);
    }
    assert.doesNotMatch(visibleText, /\b(?:SEO|GEO|AIO|AI Search|ChatGPT|Gemini|Perplexity)\b/i);
    assert.equal(version.canonicalData.mode, "self");
    assert.equal(getLocaleByInternalLocale(version.locale)?.direction, version.locale === "ar" ? "rtl" : "ltr");

    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`);
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    for (const type of ["Article", "BreadcrumbList", "FAQPage", "ImageObject"]) {
      assert.ok(graph.some((node) => node["@type"] === type), `${version.publicPath}: ${type}`);
    }
  }
});

test("fitness chain customization case: every public locale has complete content, media and SEO", () => {
  const contentId = "case-custom-logo-fitness-chain-strength-equipment";
  const locales = ["en", "pt-BR", "es", "de", "fr", "vi", "sv", "it", "nl", "ar", "ko", "id", "pl"] as const;
  const pages = locales.map((locale) => contentRepository.getPublishedVersion(contentId, locale));
  assert.equal(pages.filter(Boolean).length, locales.length);

  for (const [index, content] of pages.entries()) {
    assert.ok(content);
    const { version } = content;
    assert.equal(version.locale, locales[index]);
    assert.equal(version.body.length, 12, `${version.publicPath}: complete case sections`);
    assert.equal(version.images.length, 5, `${version.publicPath}: complete real-photo set`);
    assert.equal(version.faq.length, 5, `${version.publicPath}: procurement FAQ`);
    assert.ok(version.body.some((block) => String(block.data?.markdown ?? "").includes(version.schemaData.extra?.contactPath as string)), `${version.publicPath}: mid-page CTA`);
    assert.ok(String(version.schemaData.extra?.ctaText).length >= 50, `${version.publicPath}: localized RFQ preparation CTA`);
    for (const image of version.images) {
      assert.ok(image.alt.trim().length >= 20, `${version.publicPath}: localized alt`);
      assert.ok(image.caption && image.caption.trim().length >= 20, `${version.publicPath}: localized caption`);
      assert.ok(image.width && image.height, `${version.publicPath}: intrinsic image dimensions`);
      assert.ok(existsSync(join(process.cwd(), "public", image.src)), `${version.publicPath}: WebP exists`);
      assert.ok(existsSync(join(process.cwd(), "public", image.src.replace(/\.webp$/u, ".avif"))), `${version.publicPath}: AVIF exists`);
    }
    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`);
    assert.equal(Object.keys(metadata.alternates?.languages ?? {}).length, 14, `${version.publicPath}: 13 languages plus x-default`);
    assert.equal(metadata.alternates?.languages?.["x-default"], `${siteUrl}/projects/custom-logo-dumbbells-weight-plates-fitness-chain`);
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    for (const type of ["Article", "BreadcrumbList", "FAQPage", "ImageObject"]) {
      assert.ok(graph.some((node) => node["@type"] === type), `${version.publicPath}: ${type}`);
    }
    assert.equal(graph.some((node) => ["Review", "AggregateRating", "Rating", "CaseStudy"].includes(String(node["@type"]))), false);
    if (version.locale === "ar") assert.equal(version.schemaData.breadcrumbs?.[0]?.path, "/ar", "Arabic breadcrumb uses the published Arabic home");
  }

  const options = getLanguageSwitchOptions(contentId, "en");
  assert.equal(options.length, locales.length);
  assert.equal(new Set(options.map((option) => option.href)).size, locales.length);
});

test("canonical and metadata: localized content is self-canonical", () => {
  const repository = createContentRepository(fixtureManifest());
  const content = repository.getPublishedVersion("product:rubber-hex-dumbbells", "pt-BR");
  assert.ok(content);
  const metadata = buildLocalizedMetadata(content, repository, siteUrl, "PowerBaseFit");
  assert.equal(metadata.alternates?.canonical, `${siteUrl}/pt/products/dumbbells/rubber-hex-dumbbells`);
  assert.equal(metadata.openGraph && "locale" in metadata.openGraph ? metadata.openGraph.locale : undefined, "pt_BR");
});

test("hreflang: only public, published and existing locale routes are emitted", () => {
  const repository = createContentRepository(fixtureManifest());
  const content = repository.getPublishedVersion("product:rubber-hex-dumbbells", "en");
  assert.ok(content);
  const metadata = buildLocalizedMetadata(content, repository, siteUrl, "PowerBaseFit");
  assert.deepEqual(metadata.alternates?.languages, {
    en: `${siteUrl}/products/dumbbells/rubber-hex-dumbbells`,
    "pt-BR": `${siteUrl}/pt/products/dumbbells/rubber-hex-dumbbells`,
    "x-default": `${siteUrl}/products/dumbbells/rubber-hex-dumbbells`
  });
});

test("schema language: localized schema uses the current locale text and URL", () => {
  const repository = createContentRepository(fixtureManifest());
  const content = repository.getPublishedVersion("product:rubber-hex-dumbbells", "pt-BR");
  assert.ok(content);
  const graph = buildLocalizedSchemaGraph(content, siteUrl);
  const product = graph.find(isProductEntity);
  const breadcrumb = graph.find((node) => node["@type"] === "BreadcrumbList");
  assert.equal(graph.find((node) => node["@type"] === "WebPage")?.inLanguage, "pt-BR");
  assert.equal(breadcrumb?.inLanguage, "pt-BR");
  assert.equal(product?.url, `${siteUrl}/pt/products/dumbbells/rubber-hex-dumbbells`);
  assert.equal(product?.name, "pt-BR fixture heading");
});

test("growth content: products and blogs meet useful Portuguese depth targets", () => {
  function words(content: ReturnType<typeof contentRepository.listPublished>[number]) {
    const { version } = content;
    const dataText = version.body.flatMap((block) => {
      const values = [block.data?.term, block.data?.columns, block.data?.rows, block.data?.items, block.data?.markdown].flat(3);
      return values.filter((value): value is string => typeof value === "string");
    });
    return [version.h1, version.description, ...version.body.flatMap((block) => [block.heading ?? "", block.content ?? ""]), ...dataText, ...version.faq.flatMap((item) => [item.question, item.answer])]
      .join(" ")
      .split(/\s+/)
      .filter(Boolean).length;
  }

  const portuguese = contentRepository.listPublished({ locale: "pt-BR" });
  const productWords = portuguese.filter(({ entity }) => entity.type === "product").map(words);
  const blogWords = portuguese.filter(({ entity }) => entity.type === "blog").map(words);
  assert.equal(productWords.length, 53);
  assert.ok(productWords.every((count) => count >= 700 && count <= 1500), JSON.stringify(productWords));
  assert.equal(blogWords.length, 99);
  assert.ok(blogWords.every((count) => count >= 1200 && count <= 3600), JSON.stringify(blogWords));
});

test("Spanish expansion: products and blogs meet localized depth targets", () => {
  function words(content: ReturnType<typeof contentRepository.listPublished>[number]) {
    const dataText = content.version.body.flatMap((block) =>
      [block.data?.term, block.data?.columns, block.data?.rows, block.data?.items, block.data?.markdown].flat(3)
        .filter((value): value is string => typeof value === "string")
    );
    return [
      content.version.h1,
      content.version.description,
      ...content.version.body.flatMap((block) => [block.heading ?? "", block.content ?? ""]),
      ...dataText,
      ...content.version.faq.flatMap((item) => [item.question, item.answer])
    ].join(" ").split(/\s+/).filter(Boolean).length;
  }
  const spanish = contentRepository.listPublished({ locale: "es" });
  const products = spanish.filter(({ entity }) => entity.type === "product").map(words);
  const blogs = spanish.filter(({ entity }) => entity.type === "blog").map(words);
  assert.equal(products.length, 53);
  assert.ok(products.every((count) => count >= 700 && count <= 1500), JSON.stringify(products));
  assert.equal(blogs.length, 99);
  assert.ok(blogs.every((count) => count >= 1200 && count <= 3600), JSON.stringify(blogs));
});

test("multilingual commercial expansion: six active A-grade pages are deep, unique and internally linked", () => {
  const routes = [
    "/pt/produtos/acessorios-de-academia",
    "/pt/fabricante/halteres-sextavados-de-borracha",
    "/es/productos/accesorios-de-gimnasio",
    "/es/fabricante/mancuernas-hexagonales-de-goma",
    "/es/blog/como-elegir-mancuernas-para-gimnasio-profesional",
    "/es/blog/discos-de-peso-vs-discos-bumper"
  ];
  const localized = contentRepository.listPublished().filter(({ version }) => routes.includes(version.publicPath));
  assert.equal(localized.length, routes.length);

  function words(content: (typeof localized)[number]) {
    const data = content.version.body.flatMap((block) =>
      [block.data?.term, block.data?.columns, block.data?.rows, block.data?.items].flat(3)
        .filter((value): value is string => typeof value === "string")
    );
    return [content.version.h1, content.version.description, ...content.version.body.flatMap((block) => [block.heading ?? "", block.content ?? ""]), ...data, ...content.version.faq.flatMap((item) => [item.question, item.answer])]
      .join(" ").split(/\s+/).filter(Boolean).length;
  }

  for (const content of localized) {
    const count = words(content);
    const minimum = content.entity.type === "blog" ? 1200 : 700;
    const maximum = content.entity.type === "blog" ? 2000 : 1200;
    assert.ok(count >= minimum && count <= maximum, `${content.version.publicPath}: ${count}`);
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    assert.ok(graph.some((node) => node["@type"] === "FAQPage"), `${content.version.publicPath}: FAQ schema`);
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList"), `${content.version.publicPath}: breadcrumb schema`);
    const alternates = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit").alternates?.languages;
    const hasEnglishEquivalent = Boolean(contentRepository.getPublishedVersion(content.entity.id, "en"));
    assert.ok(alternates && alternates["pt-BR"] && alternates.es, `${content.version.publicPath}: hreflang cluster`);
    const fallback = Object.entries(alternates).filter(([key]) => key !== "x-default").sort()[0][1];
    assert.equal(alternates["x-default"], alternates.en ?? fallback, content.version.publicPath);
    assert.equal(Boolean(alternates?.en), hasEnglishEquivalent, `${content.version.publicPath}: English hreflang only when an English equivalent exists`);
    const inbound = contentRepository.listPublished({ locale: content.version.locale })
      .some(({ entity, version }) => entity.id !== content.entity.id && version.internalLinks.some((link) => link.targetContentId === content.entity.id));
    assert.ok(inbound, `${content.version.publicPath}: inbound internal link`);
  }

  for (const locale of ["pt-BR", "es"] as const) {
    const pages = contentRepository.listPublished({ locale });
    assert.equal(new Set(pages.map(({ version }) => version.title)).size, pages.length, `${locale}: unique titles`);
    assert.equal(new Set(pages.map(({ version }) => version.description)).size, pages.length, `${locale}: unique descriptions`);
    assert.equal(new Set(pages.map(({ version }) => version.h1)).size, pages.length, `${locale}: unique H1s`);
  }
});

test("product localization batch 1: eighteen pages meet content, image, schema and publishing gates", () => {
  const routes = [
    "/pt/produtos/halteres/halter-ferro-fundido",
    "/pt/produtos/halteres/halter-cpu",
    "/pt/produtos/halteres/halter-tpu",
    "/pt/produtos/anilhas/anilha-bumper-cpu",
    "/pt/produtos/anilhas/anilha-ferro-fundido",
    "/pt/produtos/anilhas/anilha-cpu-com-pegada",
    "/pt/blog/como-sao-fabricadas-anilhas-bumper",
    "/pt/blog/como-verificar-peso-de-halteres-na-fabrica",
    "/es/productos/mancuernas/mancuerna-redonda-de-goma",
    "/es/productos/mancuernas/mancuerna-pu",
    "/es/productos/mancuernas/mancuerna-hierro-fundido",
    "/es/productos/mancuernas/mancuerna-cpu",
    "/es/productos/mancuernas/mancuerna-tpu",
    "/es/productos/discos/disco-bumper-cpu",
    "/es/productos/discos/disco-hierro-fundido",
    "/es/productos/discos/disco-cpu-con-agarres",
    "/es/blog/como-se-fabrican-discos-bumper",
    "/es/blog/como-verificar-peso-mancuernas-fabrica"
  ];
  const localized = contentRepository.listPublished().filter(({ version }) => routes.includes(version.publicPath));
  assert.equal(localized.length, routes.length);

  const words = (content: (typeof localized)[number]) => {
    const data = content.version.body.flatMap((block) =>
      [block.data?.term, block.data?.columns, block.data?.rows, block.data?.items].flat(3)
        .filter((value): value is string => typeof value === "string")
    );
    return [content.version.h1, content.version.description, ...content.version.body.flatMap((block) => [block.heading ?? "", block.content ?? ""]), ...data, ...content.version.faq.flatMap((item) => [item.question, item.answer])]
      .join(" ").split(/\s+/).filter(Boolean).length;
  };

  for (const content of localized) {
    const { entity, version } = content;
    const count = words(content);
    assert.ok(count >= (entity.type === "blog" ? 1200 : 700), `${version.publicPath}: minimum ${count}`);
    assert.ok(count <= (entity.type === "blog" ? 2000 : 1200), `${version.publicPath}: maximum ${count}`);
    assert.ok(version.images.length >= 1, `${version.publicPath}: image`);
    assert.ok(version.images.every((image) => image.alt.length > 20), `${version.publicPath}: localized alt`);
    assert.ok(version.author && version.reviewedBy && version.updatedAt === (expandedGuideIds.has(entity.id) ? "2027-01-02T08:00:00.000Z" : "2026-07-17T12:00:00.000Z"), `${version.publicPath}: editorial data`);
    const components = new Set(version.body.map((block) => block.data?.component));
    assert.ok(components.has("quick-answer") && components.has("definition"), `${version.publicPath}: answer structure`);
    assert.ok(version.body.some((block) => block.type === "specifications"), `${version.publicPath}: specification table`);
    assert.ok(version.body.some((block) => block.type === "features"), `${version.publicPath}: checklist`);
    const visible = [version.title, version.description, version.h1, ...version.body.flatMap((block) => [block.heading ?? "", block.content ?? ""]), ...version.faq.flatMap((item) => [item.question, item.answer])].join(" ");
    assert.doesNotMatch(visible, /\b(?:SEO|GEO|AI Search|Google ranking|keyword optimization)\b/i, `${version.publicPath}: internal terminology`);

    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`, `${version.publicPath}: canonical`);
    const expectedLanguages = ["de", "en", "es", "fr", "it", "pt-BR", "sv", "vi", "x-default"];
    if (contentRepository.getPublishedVersion(entity.id, "ko")) expectedLanguages.push("ko");
    if (contentRepository.getPublishedVersion(entity.id, "id")) expectedLanguages.push("id");
    if (contentRepository.getPublishedVersion(entity.id, "pl")) expectedLanguages.push("pl");
    if (contentRepository.getPublishedVersion(entity.id, "nl")) expectedLanguages.push("nl");
    assert.deepEqual(Object.keys(metadata.alternates?.languages ?? {}).sort(), expectedLanguages.sort(), `${version.publicPath}: hreflang`);
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    const primaryType = entity.type === "blog" ? "BlogPosting" : "Thing";
    const schemaLanguage = version.locale;
    assert.ok(hasPrimaryNode(graph, primaryType, schemaLanguage), `${version.publicPath}: primary schema`);
    assert.ok(graph.some((node) => node["@type"] === "FAQPage" && node.inLanguage === schemaLanguage), `${version.publicPath}: FAQ schema`);
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList" && node.inLanguage === schemaLanguage), `${version.publicPath}: breadcrumb schema`);
    const inbound = contentRepository.listPublished({ locale: version.locale })
      .some(({ entity: source, version: sourceVersion }) => source.id !== entity.id && sourceVersion.internalLinks.some((link) => link.targetContentId === entity.id));
    assert.ok(inbound, `${version.publicPath}: inbound localized link`);
  }

  const fiveGrams = (text: string) => {
    const tokens = text.toLowerCase().replace(/[^a-záéíóúüñãõç0-9 ]/g, " ").split(/\s+/).filter(Boolean);
    return new Set(tokens.slice(0, -4).map((_, index) => tokens.slice(index, index + 5).join(" ")));
  };
  for (const locale of ["pt-BR", "es"] as const) {
    const products = localized.filter(({ entity, version }) => entity.type === "product" && version.locale === locale);
    for (let first = 0; first < products.length; first += 1) {
      for (let second = first + 1; second < products.length; second += 1) {
        const left = fiveGrams(products[first].version.body.map((block) => block.content ?? "").join(" "));
        const right = fiveGrams(products[second].version.body.map((block) => block.content ?? "").join(" "));
        const intersection = [...left].filter((gram) => right.has(gram)).length;
        const overlap = intersection / new Set([...left, ...right]).size;
        assert.ok(overlap < 0.45, `${locale}: ${products[first].entity.id}/${products[second].entity.id} overlap ${overlap}`);
      }
    }
  }
});

test("growth content: AI answer blocks, tables, authors, links and images are complete", () => {
  const localized = [
    ...contentRepository.listPublished({ locale: "pt-BR" }),
    ...contentRepository.listPublished({ locale: "es" })
  ];
  const deepPages = localized.filter(({ entity }) => entity.type === "product" || entity.type === "blog");

  for (const content of deepPages) {
    const types = new Set(content.version.body.map((block) => block.type));
    const components = new Set(content.version.body.map((block) => block.data?.component));
    assert.ok(components.has("quick-answer"), `${content.version.publicPath}: quick answer`);
    if (content.entity.id === privateLabelGuideId) {
      // The launch guide defines OEM and private label in its first FAQ.
      const definition = content.version.faq[0];
      const terms = content.version.locale === "pt-BR" ? /OEM.*marca própria/i : /OEM.*marca propia/i;
      assert.match(definition.question, terms);
      assert.match(definition.answer, terms);
    } else {
      assert.ok(components.has("definition"), `${content.version.publicPath}: definition`);
    }
    const hasMarkdownTable = content.version.body.some((block) => typeof block.data?.markdown === "string" && block.data.markdown.includes("|---"));
    assert.ok(types.has("specifications") || hasMarkdownTable, `${content.version.publicPath}: table`);
    assert.ok(content.version.author, `${content.version.publicPath}: author`);
    assert.ok(content.version.reviewedBy, `${content.version.publicPath}: reviewer`);
    assert.ok(content.version.faq.length >= 4, `${content.version.publicPath}: FAQ`);
  }

  for (const { version } of localized) {
    for (const link of version.internalLinks) {
      assert.ok(contentRepository.getPublishedVersion(link.targetContentId, version.locale), `${version.publicPath}: ${link.targetContentId}`);
    }
    for (const item of version.images) {
      assert.ok(existsSync(join(process.cwd(), "public", item.src.replace(/^\//, ""))), `${version.publicPath}: ${item.src}`);
      assert.ok(item.alt.trim().length > 20, `${version.publicPath}: image alt`);
    }
  }
});

test("growth schema: product facts and editorial review are machine readable", () => {
  const productContent = contentRepository.getPublishedVersion("rubber-round-dumbbell", "pt-BR");
  assert.ok(productContent);
  const productGraph = buildLocalizedSchemaGraph(productContent, siteUrl);
  const product = productGraph.find(isProductEntity);
  assert.equal(product?.["@type"], "Thing", "B2B OEM product pages must not emit a Product without offers/review/aggregateRating");
  assert.ok(product?.name && product?.url);
  assert.equal(product?.offers, undefined);

  const blogContent = contentRepository.getPublishedVersion("import-guide", "pt-BR");
  assert.ok(blogContent);
  const blogGraph = buildLocalizedSchemaGraph(blogContent, siteUrl);
  const article = blogGraph.find((node) => node["@type"] === "BlogPosting");
  assert.equal(article?.author && typeof article.author === "object" && "@type" in article.author ? article.author["@type"] : undefined, "Organization");
  assert.ok(article?.reviewedBy);
  assert.ok(article?.publisher);
  assert.ok(article?.image);
});

test("Spanish metadata and schema use Spanish text and language", () => {
  const content = contentRepository.getPublishedVersion("rubber-hex-dumbbell", "es");
  assert.ok(content);
  const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
  assert.equal(metadata.alternates?.canonical, `${siteUrl}/es/productos/mancuernas/mancuerna-hexagonal-goma`);
  assert.deepEqual(metadata.alternates?.languages, {
    en: `${siteUrl}/products/dumbbells/hex-dumbbell-kg`,
    "pt-BR": `${siteUrl}/pt/produtos/halteres/halter-sextavado-borracha`,
    es: `${siteUrl}/es/productos/mancuernas/mancuerna-hexagonal-goma`,
    de: `${siteUrl}/de/produkte/kurzhanteln/gummi-hex-kurzhantel`,
    fr: `${siteUrl}/fr/produits/halteres/haltere-hexagonal-caoutchouc`,
    vi: `${siteUrl}/vi/san-pham/ta-tay/ta-tay-luc-giac-boc-cao-su`,
    sv: `${siteUrl}/sv/produkter/hantlar/hexagonal-hantel`,
    it: `${siteUrl}/it/prodotti/manubri/manubrio-esagonale-in-gomma`,
    nl: `${siteUrl}/nl/producten/halters/rubberen-hex-halter`,
    ko: `${siteUrl}/ko/products/dumbbells/rubber-hex-dumbbell`,
    id: `${siteUrl}/id/produk/dumbbell/dumbbell-hex-karet`,
    pl: `${siteUrl}/pl/produkty/hantle/hantla-szesciokatna-gumowana`,
    "x-default": `${siteUrl}/products/dumbbells/hex-dumbbell-kg`
  });
  const graph = buildLocalizedSchemaGraph(content, siteUrl);
  const product = graph.find(isProductEntity);
  const faq = graph.find((node) => node["@type"] === "FAQPage");
  const breadcrumb = graph.find((node) => node["@type"] === "BreadcrumbList");
  assert.equal(graph.find((node) => node["@type"] === "WebPage")?.inLanguage, "es");
  assert.match(String(product?.name), /Mancuerna hexagonal/);
  assert.equal(faq?.inLanguage, "es");
  assert.equal(breadcrumb?.inLanguage, "es");
});

test("products hub has a complete twelve-language hreflang cluster", () => {
  const content = contentRepository.getPublishedVersion("products-hub", "pt-BR");
  assert.ok(content);
  const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
  assert.deepEqual(metadata.alternates?.languages, {
    en: `${siteUrl}/products`,
    "pt-BR": `${siteUrl}/pt/produtos`,
    es: `${siteUrl}/es/productos`,
    de: `${siteUrl}/de/produkte`,
    fr: `${siteUrl}/fr/produits`,
    vi: `${siteUrl}/vi/san-pham`,
    sv: `${siteUrl}/sv/produkter`,
    it: `${siteUrl}/it/prodotti`,
    nl: `${siteUrl}/nl/producten`,
    ko: `${siteUrl}/ko/products`,
    id: `${siteUrl}/id/produk`,
    pl: `${siteUrl}/pl/produkty`,
    "x-default": `${siteUrl}/products`
  });
  assert.deepEqual(getLanguageSwitchOptions("products-hub", "pt-BR", contentRepository).map((option) => option.locale), ["en", "pt-BR", "es", "de", "fr", "vi", "sv", "it", "ko", "id", "pl", "nl"]);
});

test("sitemap: non-public and review-required localizations never enter output", () => {
  for (const ptStatus of ["published", "review_required"] as const) {
    const repository = createContentRepository(fixtureManifest(ptStatus));
    const entries = buildPublishedSitemap(repository, siteUrl);
    assert.deepEqual(entries.map((entry) => entry.url), ptStatus === "published" ? [
      `${siteUrl}/products/dumbbells/rubber-hex-dumbbells`,
      `${siteUrl}/pt/products/dumbbells/rubber-hex-dumbbells`
    ] : [`${siteUrl}/products/dumbbells/rubber-hex-dumbbells`]);
  }
});

test("language switch mapping: stable content ID resolves the matching localized slug", () => {
  const repository = createContentRepository(fixtureManifest());
  assert.equal(
    resolveLanguageSwitchTarget(
      "product:rubber-hex-dumbbells",
      "pt-BR",
      repository,
      () => true
    ),
    "/pt/products/dumbbells/rubber-hex-dumbbells"
  );
  assert.deepEqual(getLanguageSwitchOptions("product:rubber-hex-dumbbells", "en", repository).map((option) => option.locale), ["en", "pt-BR"]);
  assert.deepEqual(getLanguageSwitchOptions("dumbbells-category", "en", contentRepository).map((option) => option.locale), ["en", "pt-BR", "es", "de", "fr", "vi", "sv", "it", "ko", "id", "pl", "nl"]);
  assert.equal(resolveLanguageSwitchTarget("dumbbells-category", "es", contentRepository), "/es/productos/mancuernas");
});

test("locale validation: catches /en URLs, missing slugs and duplicate localized URLs", () => {
  const manifest = fixtureManifest();
  const duplicate = structuredClone(manifest.entities[0]);
  duplicate.id = "product:duplicate";
  duplicate.versions.en!.slug = "";
  duplicate.versions.en!.publicPath = "/en/products/dumbbells/rubber-hex-dumbbells";
  manifest.entities.push(duplicate);
  const codes = validateContentManifest(manifest).map((issue) => issue.code);
  assert.ok(codes.includes("english_prefixed"));
  assert.ok(codes.includes("missing_slug"));
  assert.ok(codes.includes("duplicate_locale_url"));
});

test("translation pipeline: review and publish gates preserve immutable history", () => {
  const draft = localizedVersion("pt-BR", "/pt/products/dumbbells/rubber-hex-dumbbells", "draft");
  const pipeline = createTranslationPipeline(() => timestamp);
  let record: TranslationRecord = { contentId: "product:rubber-hex-dumbbells", locale: "pt-BR", current: draft, history: [] };
  for (const status of ["generated", "localized", "review_required", "approved", "published"] as const) {
    record = pipeline.transition(record, status, "test");
  }
  assert.equal(record.current.publishStatus, "published");
  assert.equal(record.history.length, 5);
  assert.equal(record.current.publishedAt, timestamp);
  const withdrawn = pipeline.withdraw(record, "test");
  assert.equal(withdrawn.current.publishStatus, "approved");
  assert.equal(withdrawn.current.publishedAt, undefined);
});

test("multilingual sitemap retains all English routes and adds every published localized route", () => {
  const urls = sitemap().map((entry) => entry.url);
  const portugueseUrls = urls.filter((url) => new URL(url).pathname === "/pt" || new URL(url).pathname.startsWith("/pt/"));
  const spanishUrls = urls.filter((url) => new URL(url).pathname === "/es" || new URL(url).pathname.startsWith("/es/"));
  const germanUrls = urls.filter((url) => new URL(url).pathname === "/de" || new URL(url).pathname.startsWith("/de/"));
  const frenchUrls = urls.filter((url) => new URL(url).pathname === "/fr" || new URL(url).pathname.startsWith("/fr/"));
  const vietnameseUrls = urls.filter((url) => new URL(url).pathname === "/vi" || new URL(url).pathname.startsWith("/vi/"));
  const swedishUrls = urls.filter((url) => new URL(url).pathname === "/sv" || new URL(url).pathname.startsWith("/sv/"));
  const italianUrls = urls.filter((url) => new URL(url).pathname === "/it" || new URL(url).pathname.startsWith("/it/"));
  const koreanUrls = urls.filter((url) => new URL(url).pathname === "/ko" || new URL(url).pathname.startsWith("/ko/"));
  const indonesianUrls = urls.filter((url) => new URL(url).pathname === "/id" || new URL(url).pathname.startsWith("/id/"));
  const polishUrls = urls.filter((url) => new URL(url).pathname === "/pl" || new URL(url).pathname.startsWith("/pl/"));
  const dutchUrls = urls.filter((url) => new URL(url).pathname === "/nl" || new URL(url).pathname.startsWith("/nl/"));
  const arabicUrls = urls.filter((url) => new URL(url).pathname === "/ar" || new URL(url).pathname.startsWith("/ar/"));
  const englishUrls = urls.filter((url) => !portugueseUrls.includes(url) && !spanishUrls.includes(url) && !germanUrls.includes(url) && !frenchUrls.includes(url) && !vietnameseUrls.includes(url) && !swedishUrls.includes(url) && !italianUrls.includes(url) && !arabicUrls.includes(url) && !koreanUrls.includes(url) && !indonesianUrls.includes(url) && !polishUrls.includes(url) && !dutchUrls.includes(url));
  assert.equal(englishUrls.length, 182);
  assert.equal(portugueseUrls.length, 165);
  assert.equal(spanishUrls.length, 165);
  assert.equal(germanUrls.length, 169);
  assert.equal(frenchUrls.length, 164);
  assert.equal(vietnameseUrls.length, 164);
  assert.equal(swedishUrls.length, 164);
  assert.equal(italianUrls.length, 164);
  assert.equal(arabicUrls.length, 77);
  assert.equal(koreanUrls.length, 157);
  assert.equal(indonesianUrls.length, 162);
  assert.equal(polishUrls.length, 163);
  assert.equal(dutchUrls.length, 162);
  assert.equal(new Set(urls).size, 2058);
  assert.ok(urls.includes(configuredSiteUrl));
  assert.ok(urls.includes(`${configuredSiteUrl}/products/dumbbells`));
  assert.ok(urls.includes(`${configuredSiteUrl}/resources/how-to-choose-commercial-dumbbells`));
  assert.ok(urls.includes(`${configuredSiteUrl}/resources/do-dumbbells-help-with-bone-density`));
  assert.ok(urls.includes(`${configuredSiteUrl}/resources/why-is-it-called-a-dumbbell`));
  assert.ok(urls.includes(`${configuredSiteUrl}/resources/can-i-build-muscle-with-only-dumbbells`));
  assert.ok(urls.includes(`${configuredSiteUrl}/resources/how-are-bumper-plates-made`));
  assert.ok(urls.includes(`${configuredSiteUrl}/resources/how-are-dumbbells-weighed`));
  assert.ok(urls.includes(`${configuredSiteUrl}/resources/where-to-source-oem-free-weights-china-vietnam-india-taiwan-europe`));
  assert.ok(urls.includes(`${configuredSiteUrl}/factory`));
  assert.ok(urls.includes(`${configuredSiteUrl}/contact`));
  assert.equal(urls.some((url) => new URL(url).pathname.startsWith("/en/")), false);
  assert.ok(urls.includes(`${configuredSiteUrl}/es`));
  assert.ok(urls.includes(`${configuredSiteUrl}/es/productos/mancuernas`));
  assert.ok(urls.includes(`${configuredSiteUrl}/es/blog/importar-equipos-gimnasio-desde-china`));
  assert.ok(urls.includes(`${configuredSiteUrl}/de`));
  assert.ok(urls.includes(`${configuredSiteUrl}/de/produkte`));
  assert.ok(urls.includes(`${configuredSiteUrl}/de/blog/wie-werden-bumper-plates-hergestellt`));
  assert.ok(urls.includes(`${configuredSiteUrl}/fr`));
  assert.ok(urls.includes(`${configuredSiteUrl}/fr/produits`));
  assert.ok(urls.includes(`${configuredSiteUrl}/fr/blog/fabrication-bumper-plates`));
  assert.ok(urls.includes(`${configuredSiteUrl}/vi`));
  assert.ok(urls.includes(`${configuredSiteUrl}/vi/san-pham`));
  assert.ok(urls.includes(`${configuredSiteUrl}/vi/blog/quy-trinh-san-xuat-banh-ta-bumper`));
  assert.ok(urls.includes(`${configuredSiteUrl}/sv`));
  assert.ok(urls.includes(`${configuredSiteUrl}/sv/produkter`));
  assert.ok(urls.includes(`${configuredSiteUrl}/sv/blogg/sa-tillverkas-bumperviktskivor`));
  assert.ok(urls.includes(`${configuredSiteUrl}/it`));
  assert.ok(urls.includes(`${configuredSiteUrl}/it/prodotti`));
  assert.ok(urls.includes(`${configuredSiteUrl}/it/blog/come-si-producono-dischi-bumper`));
  assert.ok(urls.includes(`${configuredSiteUrl}/ko`));
  assert.ok(urls.includes(`${configuredSiteUrl}/ko/products`));
  assert.ok(urls.includes(`${configuredSiteUrl}/ko/blog/choose-chinese-fitness-equipment-manufacturer`));
  assert.ok(urls.includes(`${configuredSiteUrl}/id`));
  assert.ok(urls.includes(`${configuredSiteUrl}/id/produk`));
  assert.ok(urls.includes(`${configuredSiteUrl}/pl`));
  assert.ok(urls.includes(`${configuredSiteUrl}/pl/produkty`));
  assert.ok(urls.includes(`${configuredSiteUrl}/pl/blog/jak-importowac-sprzet-fitness-z-chin-do-polski`));
  assert.ok(urls.includes(`${configuredSiteUrl}/nl`));
  assert.ok(urls.includes(`${configuredSiteUrl}/nl/producten`));
  assert.ok(urls.includes(`${configuredSiteUrl}/nl/blog/fitnessapparatuur-uit-china-importeren-naar-nederland`));
  assert.ok(urls.includes(`${configuredSiteUrl}/ar`));
  assert.ok(urls.includes(`${configuredSiteUrl}/ar/projects/compact-chrome-dumbbell-set`));
  assert.equal(urls.some((url) => /^\/(ru|ja)(\/|$)/.test(new URL(url).pathname)), false);
});

test("main sitemap contains all public URLs with the complete products hub cluster", () => {
  const entries = sitemap();
  const english = entries.filter((entry) => !/^\/(?:pt|es|de|fr|vi|sv|it|ar|ko|id|pl|nl)(?:\/|$)/.test(new URL(entry.url).pathname));
  const portuguese = entries.filter((entry) => /^\/pt(?:\/|$)/.test(new URL(entry.url).pathname));
  const spanish = entries.filter((entry) => /^\/es(?:\/|$)/.test(new URL(entry.url).pathname));
  const german = entries.filter((entry) => /^\/de(?:\/|$)/.test(new URL(entry.url).pathname));
  const french = entries.filter((entry) => /^\/fr(?:\/|$)/.test(new URL(entry.url).pathname));
  const vietnamese = entries.filter((entry) => /^\/vi(?:\/|$)/.test(new URL(entry.url).pathname));
  const swedish = entries.filter((entry) => /^\/sv(?:\/|$)/.test(new URL(entry.url).pathname));
  const italian = entries.filter((entry) => /^\/it(?:\/|$)/.test(new URL(entry.url).pathname));
  const arabic = entries.filter((entry) => /^\/ar(?:\/|$)/.test(new URL(entry.url).pathname));
  const korean = entries.filter((entry) => /^\/ko(?:\/|$)/.test(new URL(entry.url).pathname));
  const indonesian = entries.filter((entry) => /^\/id(?:\/|$)/.test(new URL(entry.url).pathname));
  const polish = entries.filter((entry) => /^\/pl(?:\/|$)/.test(new URL(entry.url).pathname));
  const dutch = entries.filter((entry) => /^\/nl(?:\/|$)/.test(new URL(entry.url).pathname));
  assert.equal(english.length, 182);
  assert.equal(portuguese.length, 165);
  assert.equal(spanish.length, 165);
  assert.equal(german.length, 169);
  assert.equal(french.length, 164);
  assert.equal(vietnamese.length, 164);
  assert.equal(swedish.length, 164);
  assert.equal(italian.length, 164);
  assert.equal(arabic.length, 77);
  assert.equal(korean.length, 157);
  assert.equal(indonesian.length, 162);
  assert.equal(polish.length, 163);
  assert.equal(dutch.length, 162);
  assert.equal(new Set(entries.map((entry) => entry.url)).size, 2058);
  for (const path of ["/products", "/pt/produtos", "/es/productos", "/de/produkte", "/fr/produits", "/vi/san-pham", "/sv/produkter", "/it/prodotti", "/ko/products", "/id/produk", "/pl/produkty", "/nl/producten"]) {
    const entry = entries.find((item) => new URL(item.url).pathname === path);
    assert.deepEqual(entry?.alternates?.languages, {
      en: `${siteUrl}/products`,
      "pt-BR": `${siteUrl}/pt/produtos`,
      es: `${siteUrl}/es/productos`,
      de: `${siteUrl}/de/produkte`,
      fr: `${siteUrl}/fr/produits`,
      vi: `${siteUrl}/vi/san-pham`,
      sv: `${siteUrl}/sv/produkter`,
      it: `${siteUrl}/it/prodotti`,
      ko: `${siteUrl}/ko/products`,
      id: `${siteUrl}/id/produk`,
      pl: `${siteUrl}/pl/produkty`,
      nl: `${siteUrl}/nl/producten`,
      "x-default": `${siteUrl}/products`
    });
  }
});

test("OEM translations share the English canonical and reciprocal alternates", () => {
  const entries = new Map(sitemap().map((entry) => [new URL(entry.url).pathname, entry]));
  const english = entries.get("/oem");
  const dutch = entries.get("/nl/oem-private-label");
  assert.ok(english && dutch);
  const languages = english.alternates.languages;
  assert.equal(languages["x-default"], english.url);
  assert.equal(languages.en, english.url);
  assert.equal(languages.nl, dutch.url);
  assert.deepEqual(dutch.alternates.languages, languages);
  const switcherLanguages = Object.fromEntries(getLanguageSwitchOptions("oem-private-label", "nl")
    .map(({ hreflang, href }) => [hreflang, sitemapPageUrl(href, configuredSiteUrl)]));
  assert.deepEqual(switcherLanguages, Object.fromEntries(
    Object.entries(languages).filter(([code]) => code !== "x-default")
  ));
});

test("Indonesian launch meets coverage, editorial, media, SEO and similarity gates", () => {
  const pages = contentRepository.listPublished({ locale: "id" });
  const counts = new Map<string, number>();
  for (const { entity } of pages) counts.set(entity.type, (counts.get(entity.type) ?? 0) + 1);
  assert.deepEqual(Object.fromEntries([...counts].sort()), {
    blog: 97,
    blog_index: 1,
    case: 1,
    contact: 1,
    factory: 1,
    home: 1,
    landing: 1,
    oem: 1,
    product: 53,
    product_category: 4,
    projects: 1
  });
  assert.equal(new Set(pages.map(({ version }) => version.publicPath)).size, 162);
  assert.equal(new Set(pages.map(({ version }) => version.title)).size, 162);
  assert.equal(new Set(pages.map(({ version }) => version.h1)).size, 162);
  const editorialSignatures = pages.map(({ version }) => version.body.slice(0, 6).map((block) => `${block.heading ?? ""}|${(block.content ?? "").slice(0, 180)}`).join("||"));
  assert.equal(new Set(editorialSignatures).size, 162, "every Indonesian page must have a distinct below-hero editorial lead");
  const headingSignatures = pages.map(({ version }) => version.body.slice(0, 8).map((block) => block.heading ?? "").join("||"));
  assert.equal(new Set(headingSignatures).size, 162, "every Indonesian page must have a distinct visible section sequence");

  const visibleText = (version: LocalizedContentVersion) => [
    version.title,
    version.description,
    version.h1,
    ...version.body.flatMap((block) => [block.heading ?? "", block.content ?? "", JSON.stringify(block.data ?? {})]),
    ...version.faq.flatMap((item) => [item.question, item.answer])
  ].join(" ");
  const wordCount = (version: LocalizedContentVersion) => visibleText(version).split(/\s+/).filter(Boolean).length;

  for (const content of pages) {
    const { entity, version } = content;
    const isOriginalMediaGuide = usesOriginalMediaSet(entity.id);
    assert.equal(version.locale, "id");
    assert.equal(version.translationStatus, "localized");
    assert.equal(version.reviewStatus, "approved");
    assert.equal(version.publishStatus, "published");
    assert.match(version.publicPath, /^\/id(?:\/|$)/);
    assert.ok(version.author && version.reviewedBy && version.updatedAt, `${version.publicPath}: editorial provenance`);
    assert.ok(isOriginalMediaGuide ? version.images.length === expectedEditorialImageCount(entity.id) : version.images.length >= 2 && version.images.length <= 3, `${version.publicPath}: approved image set`);
    for (const image of version.images) {
      assert.match(image.src, isOriginalMediaGuide ? /^\/assets\// : /^\/gambar-id\//, `${version.publicPath}: image filename`);
      assert.ok(image.alt.length >= 20, `${version.publicPath}: localized image alt`);
      const encoded = image.src.split("/")[2];
      const source = isOriginalMediaGuide ? image.src : Buffer.from(encoded, "base64url").toString("utf8");
      assert.ok(source.startsWith("/assets/") && existsSync(join(process.cwd(), "public", source)), `${version.publicPath}: real source image ${source}`);
    }
    assert.equal(version.faq.length, expectedGuideFaqCount(entity.id), `${version.publicPath}: FAQ`);
    assert.doesNotMatch(visibleText(version), /\b(?:SEO|GEO|AIO|AI Search|keyword optimization|ranking optimization)\b/i, `${version.publicPath}: no internal terminology`);
    assert.doesNotMatch(visibleText(version), /\uFFFD|鈥|脿|Ã/, `${version.publicPath}: no mojibake`);
    assert.doesNotMatch(
      visibleText(version)
        .replace(/\/[^\s)"']+/gu, "")
        .replace(/\b(?:OEM|ODM|Custom Logo|Private Label|Bulk Supply)\b/gi, ""),
      /\b(?:buyer|supplier|private[- ]label|repeat order|landed cost|quotation|drawing|finishing|marking|interface|alignment|packing list|packing instruction|commercial grade|heavy-duty|lead time|final inspection|incoming inspection|control plan|change control|golden sample|route card|heat treatment|artwork|forecast|packaging)\b/i,
      `${version.publicPath}: no avoidable English procurement prose`
    );

    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`, `${version.publicPath}: self canonical`);
    assert.equal(metadata.alternates?.languages?.id, `${siteUrl}${version.publicPath}`, `${version.publicPath}: Indonesian hreflang`);
    const english = contentRepository.getPublishedVersion(entity.id, "en");
    if (english) {
      assert.equal(metadata.alternates?.languages?.en, sitemapPageUrl(english.version.publicPath, siteUrl), `${version.publicPath}: English hreflang`);
      assert.equal(metadata.alternates?.languages?.["x-default"], sitemapPageUrl(english.version.publicPath, siteUrl), `${version.publicPath}: x-default`);
    }
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList" && node.inLanguage === "id"), `${version.publicPath}: breadcrumb schema`);
    assert.ok(graph.some((node) => node["@type"] === "FAQPage" && node.inLanguage === "id"), `${version.publicPath}: FAQ schema`);
    if (entity.type === "product") assert.ok(graph.some((node) => isProductEntity(node) && graph.some((page) => page["@type"] === "WebPage" && page.inLanguage === "id")), `${version.publicPath}: product schema`);
    if (entity.type === "blog") assert.ok(graph.some((node) => node["@type"] === "BlogPosting" && node.inLanguage === "id"), `${version.publicPath}: article schema`);

    if ((entity.type === "product" || entity.type === "blog") && !isOriginalMediaGuide) {
      const words = wordCount(version);
      assert.ok(words >= (entity.type === "product" ? 1000 : 1500), `${version.publicPath}: minimum content length ${words}`);
      assert.ok(words <= (entity.type === "product" ? 1500 : 2500), `${version.publicPath}: maximum content length ${words}`);
      assert.ok(version.body.filter((block) => block.type === "specifications").length >= 2, `${version.publicPath}: technical/comparison tables`);
      assert.ok(version.body.some((block) => block.type === "features"), `${version.publicPath}: buyer checklist`);
      const components = new Set(version.body.map((block) => block.data?.component));
      assert.ok(components.has("quick-answer") && components.has("definition"), `${version.publicPath}: answer-first structure`);
    }
  }

  for (const id of indonesianExcludedContentIds) {
    assert.equal(contentRepository.getPublishedVersion(id, "id"), undefined, `${id}: intentionally excluded`);
  }
  const contact = contentRepository.getPublishedVersion("contact", "id");
  assert.ok(contact?.version.body.some((block) => block.data?.component === "inquiry-form"), "Indonesian contact inquiry form");

  const grams = (version: LocalizedContentVersion) => {
    const bodyText = version.body.map((block) => block.content ?? "").join(" ");
    const tokens = bodyText.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
    return new Set(tokens.slice(0, -4).map((_, index) => tokens.slice(index, index + 5).join(" ")));
  };
  for (const type of ["product", "blog"] as const) {
    const scoped = pages.filter(({ entity }) => entity.type === type);
    let maximum = 0;
    for (let first = 0; first < scoped.length; first += 1) {
      for (let second = first + 1; second < scoped.length; second += 1) {
        const left = grams(scoped[first].version);
        const right = grams(scoped[second].version);
        const overlap = [...left].filter((value) => right.has(value)).length;
        maximum = Math.max(maximum, overlap / new Set([...left, ...right]).size);
      }
    }
    assert.ok(maximum < 0.65, `${type}: maximum same-language five-gram Jaccard similarity ${maximum.toFixed(3)}`);
  }
});

test("Polish launch meets active-page coverage, content, English-asset and metadata gates", () => {
  const pages = contentRepository.listPublished({ locale: "pl" }).filter(({ entity }) => entity.type !== "case");
  const counts = new Map<string, number>();
  for (const { entity } of pages) counts.set(entity.type, (counts.get(entity.type) ?? 0) + 1);
  assert.deepEqual(Object.fromEntries([...counts].sort()), {
    blog: 97,
    blog_index: 1,
    contact: 1,
    factory: 1,
    home: 1,
    landing: 1,
    oem: 1,
    product: 53,
    product_category: 4,
    projects: 1
  });
  assert.equal(new Set(pages.map(({ version }) => version.publicPath)).size, 161);
  assert.equal(new Set(pages.map(({ version }) => version.title)).size, 161);
  assert.equal(new Set(pages.map(({ version }) => version.h1)).size, 161);
  assert.equal(new Set(pages.map(({ version }) => version.body.slice(0, 8).map((block) => block.heading ?? "").join("||"))).size, 161, "distinct Polish section signatures");

  const visibleText = (version: LocalizedContentVersion) => [
    version.title,
    version.description,
    version.h1,
    ...version.body.flatMap((block) => [block.heading ?? "", block.content ?? "", JSON.stringify(block.data ?? {})]),
    ...version.faq.flatMap((item) => [item.question, item.answer])
  ].join(" ");
  const wordCount = (version: LocalizedContentVersion) => visibleText(version).split(/\s+/).filter(Boolean).length;

  for (const content of pages) {
    const { entity, version } = content;
    assert.equal(version.locale, "pl");
    const isOriginalMediaGuide = usesOriginalMediaSet(entity.id);
    assert.equal(version.translationStatus, "localized");
    assert.equal(version.reviewStatus, "approved");
    assert.equal(version.publishStatus, "published");
    assert.match(version.publicPath, /^\/pl(?:\/|$)/);
    assert.ok(version.author && version.reviewedBy && version.updatedAt, `${version.publicPath}: editorial provenance`);
    assert.ok(isOriginalMediaGuide ? version.images.length === expectedEditorialImageCount(entity.id) : version.images.length >= 2 && version.images.length <= 3, `${version.publicPath}: approved image set`);
    const english = contentRepository.getPublishedVersion(entity.id, "en");
if (english?.version.images[0]) assert.equal(version.images[0]?.src, entity.id === "lat-pulldown-bar-buying-inspection-guide" ? `/assets/resources/lat-pulldown-bars/${version.locale.toLowerCase()}-lat-pulldown-bar-buying-guide.webp` : entity.id === "triceps-rope-attachment-buying-inspection-guide" ? `/assets/resources/triceps-rope/${version.locale.toLowerCase()}-triceps-rope-buying-guide.webp` : entity.id === "weight-plate-grip-openings-handling-guide" ? `/assets/resources/plate-grip-openings/${version.locale.toLowerCase()}-weight-plate-grip-openings.webp` : entity.id === "kg-lb-free-weight-ordering-guide" ? `/assets/resources/kg-lb-units/${version.locale.toLowerCase()}-weight-assortment.webp` : entity.id === "fixed-vs-adjustable-dumbbells-commercial-guide" ? `/assets/resources/fixed-vs-adjustable-dumbbells/${version.locale.toLowerCase()}-fixed-adjustable-dumbbells.webp` : entity.id === "olympic-barbell-finish-coating-guide" ? `/assets/resources/barbell-finishes/${version.locale.toLowerCase()}-olympic-barbell-finishes.webp` : entity.id === "olympic-plate-hole-barbell-sleeve-fit-guide" ? `/assets/resources/plate-bar-fit/${version.locale.toLowerCase()}-plate-bar-fit.webp` : entity.id === "commercial-barbell-knurling-specification-guide" ? `/assets/resources/barbell-knurling/${version.locale.toLowerCase()}-barbell-knurling.webp` : entity.id === "bumper-plate-thickness-sleeve-capacity-guide" ? `/assets/resources/bumper-plate-loading/${version.locale.toLowerCase()}-bumper-plate-thickness.webp` : entity.id === "olympic-barbell-straightness-sleeve-runout-guide" ? `/assets/resources/barbell-straightness/${version.locale.toLowerCase()}-barbell-straightness.webp` : entity.id === "bumper-plate-bounce-shore-hardness-test-guide" ? `/assets/resources/bumper-plate-bounce/${version.locale.toLowerCase()}-bumper-plate-bounce.webp` : entity.id === "cable-attachment-load-rating-inspection-guide" ? `/assets/resources/cable-attachment-load/${version.locale.toLowerCase()}-cable-attachment-load.webp` : entity.id === "fixed-dumbbell-handle-specification-guide" ? `/assets/resources/dumbbell-handles/${version.locale.toLowerCase()}-dumbbell-handle-guide.webp` : entity.id === "weight-plate-outside-diameter-profile-guide" ? `/assets/resources/weight-plate-diameter/${version.locale.toLowerCase()}-weight-plate-diameter-guide.webp` : entity.id === "rubber-coating-adhesion-dumbbell-plate-guide" ? `/assets/resources/rubber-coating-adhesion/${version.locale.toLowerCase()}-rubber-coating-adhesion.webp` : entity.id === "olympic-barbell-tensile-yield-strength-guide" ? `/assets/resources/barbell-shaft-strength/${version.locale.toLowerCase()}-barbell-shaft-strength.webp` : entity.id === "cable-attachment-handle-grip-specification-guide" ? `/assets/resources/cable-attachment-grips/${version.locale.toLowerCase()}-cable-attachment-grip.webp` : entity.id === "bumper-plate-hub-insert-retention-guide" ? `/assets/resources/bumper-plate-hubs/${version.locale.toLowerCase()}-bumper-plate-hub.webp` : entity.id === "olympic-barbell-sleeve-retention-end-cap-guide" ? `/assets/resources/barbell-sleeve-retention/${version.locale.toLowerCase()}-barbell-sleeve-retention.webp` : entity.id === "olympic-barbell-collar-buying-inspection-guide" ? `/assets/resources/barbell-collars/${version.locale.toLowerCase()}-olympic-barbell-collars.webp` : entity.id === "olympic-barbell-bearing-bushing-sleeve-rotation-guide" ? `/assets/resources/barbell-sleeve-rotation/${version.locale.toLowerCase()}-olympic-barbell-sleeve-rotation.webp` : isOriginalMediaGuide ? version.images[0]?.src : english.version.images[0].src, `${version.publicPath}: approved primary asset`);
    for (const image of version.images) {
      assert.match(image.src, /^\/assets\//, `${version.publicPath}: original site asset`);
      assert.ok(existsSync(join(process.cwd(), "public", image.src)), `${version.publicPath}: image exists ${image.src}`);
      assert.ok(image.alt.length >= 20, `${version.publicPath}: Polish image alt`);
    }
    assert.equal(version.faq.length, expectedGuideFaqCount(entity.id), `${version.publicPath}: FAQ`);
    assert.doesNotMatch(visibleText(version), /\uFFFD|閳|臋|艂|偶|膮|贸|藕/, `${version.publicPath}: no mojibake`);
    assert.doesNotMatch(visibleText(version), /\b(?:untuk|dan|pabrik|panduan|permintaan|merek sendiri|pengadaan)\b/i, `${version.publicPath}: no Indonesian UI/content leakage`);

    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`, `${version.publicPath}: self canonical`);
    assert.equal(metadata.alternates?.languages?.pl, `${siteUrl}${version.publicPath}`, `${version.publicPath}: Polish hreflang`);
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList" && node.inLanguage === "pl"), `${version.publicPath}: breadcrumb schema`);
    assert.ok(graph.some((node) => node["@type"] === "FAQPage" && node.inLanguage === "pl"), `${version.publicPath}: FAQ schema`);
    if (entity.type === "product") assert.ok(graph.some((node) => isProductEntity(node) && graph.some((page) => page["@type"] === "WebPage" && page.inLanguage === "pl")), `${version.publicPath}: product schema`);
    if (entity.type === "blog") assert.ok(graph.some((node) => node["@type"] === "BlogPosting" && node.inLanguage === "pl"), `${version.publicPath}: article schema`);

    if ((entity.type === "product" || entity.type === "blog") && !isOriginalMediaGuide) {
      const words = wordCount(version);
      assert.ok(words >= (entity.type === "product" ? 1100 : 1400), `${version.publicPath}: minimum content length ${words}`);
      assert.ok(words <= (entity.type === "product" ? 1400 : 1700), `${version.publicPath}: maximum content length ${words}`);
      assert.ok(version.body.filter((block) => block.type === "specifications").length >= 2, `${version.publicPath}: technical/comparison tables`);
      assert.ok(version.body.some((block) => block.type === "features"), `${version.publicPath}: buyer checklist`);
      const components = new Set(version.body.map((block) => block.data?.component));
      assert.ok(components.has("quick-answer") && components.has("definition"), `${version.publicPath}: answer-first structure`);
    }
  }

  for (const id of indonesianExcludedContentIds) {
    assert.equal(contentRepository.getPublishedVersion(id, "pl"), undefined, `${id}: same intentional scope exclusion as Indonesian`);
  }
  const contact = contentRepository.getPublishedVersion("contact", "pl");
  assert.ok(contact?.version.body.some((block) => block.data?.component === "inquiry-form"), "Polish contact inquiry form");
});

test("Dutch launch meets active-page coverage, localized content, source assets and metadata gates", () => {
  const pages = contentRepository.listPublished({ locale: "nl" });
  const counts = new Map<string, number>();
  for (const { entity } of pages) counts.set(entity.type, (counts.get(entity.type) ?? 0) + 1);
  assert.deepEqual(Object.fromEntries([...counts].sort()), {
    blog: 97,
    blog_index: 1,
    case: 1,
    contact: 1,
    factory: 1,
    home: 1,
    landing: 1,
    oem: 1,
    product: 53,
    product_category: 4,
    projects: 1
  });
  assert.equal(new Set(pages.map(({ version }) => version.publicPath)).size, 162);
  assert.equal(new Set(pages.map(({ version }) => version.title)).size, 162);
  assert.equal(new Set(pages.map(({ version }) => version.h1)).size, 162);
  assert.equal(new Set(pages.map(({ version }) => version.body.slice(0, 8).map((block) => `${block.heading ?? ""}|${(block.content ?? "").slice(0, 80)}`).join("||"))).size, 162, "distinct Dutch section signatures");

  const visibleText = (version: LocalizedContentVersion) => [
    version.title,
    version.description,
    version.h1,
    ...version.body.flatMap((block) => [block.heading ?? "", block.content ?? "", JSON.stringify(block.data ?? {})]),
    ...version.faq.flatMap((item) => [item.question, item.answer])
  ].join(" ");
  const wordCount = (version: LocalizedContentVersion) => visibleText(version).split(/\s+/).filter(Boolean).length;

  for (const content of pages) {
    const { entity, version } = content;
    assert.equal(version.locale, "nl");
    const isOriginalMediaGuide = usesOriginalMediaSet(entity.id);
    assert.equal(version.translationStatus, "localized");
    assert.equal(version.reviewStatus, "approved");
    assert.equal(version.publishStatus, "published");
    assert.match(version.publicPath, /^\/nl(?:\/|$)/);
    assert.ok(version.author && version.reviewedBy && version.updatedAt, `${version.publicPath}: editorial provenance`);
    assert.ok(isOriginalMediaGuide ? version.images.length === expectedEditorialImageCount(entity.id) : version.images.length >= 2 && version.images.length <= 3, `${version.publicPath}: approved image set`);
    const english = contentRepository.getPublishedVersion(entity.id, "en");
    if (english?.version.images[0]) assert.equal(version.images[0]?.src, entity.id === "lat-pulldown-bar-buying-inspection-guide" ? `/assets/resources/lat-pulldown-bars/${version.locale.toLowerCase()}-lat-pulldown-bar-buying-guide.webp` : entity.id === "triceps-rope-attachment-buying-inspection-guide" ? `/assets/resources/triceps-rope/${version.locale.toLowerCase()}-triceps-rope-buying-guide.webp` : entity.id === "weight-plate-grip-openings-handling-guide" ? `/assets/resources/plate-grip-openings/${version.locale.toLowerCase()}-weight-plate-grip-openings.webp` : entity.id === "kg-lb-free-weight-ordering-guide" ? `/assets/resources/kg-lb-units/${version.locale.toLowerCase()}-weight-assortment.webp` : entity.id === "fixed-vs-adjustable-dumbbells-commercial-guide" ? `/assets/resources/fixed-vs-adjustable-dumbbells/${version.locale.toLowerCase()}-fixed-adjustable-dumbbells.webp` : entity.id === "olympic-barbell-finish-coating-guide" ? `/assets/resources/barbell-finishes/${version.locale.toLowerCase()}-olympic-barbell-finishes.webp` : entity.id === "olympic-plate-hole-barbell-sleeve-fit-guide" ? `/assets/resources/plate-bar-fit/${version.locale.toLowerCase()}-plate-bar-fit.webp` : entity.id === "commercial-barbell-knurling-specification-guide" ? `/assets/resources/barbell-knurling/${version.locale.toLowerCase()}-barbell-knurling.webp` : entity.id === "bumper-plate-thickness-sleeve-capacity-guide" ? `/assets/resources/bumper-plate-loading/${version.locale.toLowerCase()}-bumper-plate-thickness.webp` : entity.id === "olympic-barbell-straightness-sleeve-runout-guide" ? `/assets/resources/barbell-straightness/${version.locale.toLowerCase()}-barbell-straightness.webp` : entity.id === "bumper-plate-bounce-shore-hardness-test-guide" ? `/assets/resources/bumper-plate-bounce/${version.locale.toLowerCase()}-bumper-plate-bounce.webp` : entity.id === "cable-attachment-load-rating-inspection-guide" ? `/assets/resources/cable-attachment-load/${version.locale.toLowerCase()}-cable-attachment-load.webp` : entity.id === "fixed-dumbbell-handle-specification-guide" ? `/assets/resources/dumbbell-handles/${version.locale.toLowerCase()}-dumbbell-handle-guide.webp` : entity.id === "weight-plate-outside-diameter-profile-guide" ? `/assets/resources/weight-plate-diameter/${version.locale.toLowerCase()}-weight-plate-diameter-guide.webp` : entity.id === "rubber-coating-adhesion-dumbbell-plate-guide" ? `/assets/resources/rubber-coating-adhesion/${version.locale.toLowerCase()}-rubber-coating-adhesion.webp` : entity.id === "olympic-barbell-tensile-yield-strength-guide" ? `/assets/resources/barbell-shaft-strength/${version.locale.toLowerCase()}-barbell-shaft-strength.webp` : entity.id === "cable-attachment-handle-grip-specification-guide" ? `/assets/resources/cable-attachment-grips/${version.locale.toLowerCase()}-cable-attachment-grip.webp` : entity.id === "bumper-plate-hub-insert-retention-guide" ? `/assets/resources/bumper-plate-hubs/${version.locale.toLowerCase()}-bumper-plate-hub.webp` : entity.id === "olympic-barbell-sleeve-retention-end-cap-guide" ? `/assets/resources/barbell-sleeve-retention/${version.locale.toLowerCase()}-barbell-sleeve-retention.webp` : entity.id === "olympic-barbell-collar-buying-inspection-guide" ? `/assets/resources/barbell-collars/${version.locale.toLowerCase()}-olympic-barbell-collars.webp` : entity.id === "olympic-barbell-bearing-bushing-sleeve-rotation-guide" ? `/assets/resources/barbell-sleeve-rotation/${version.locale.toLowerCase()}-olympic-barbell-sleeve-rotation.webp` : isOriginalMediaGuide ? version.images[0]?.src : english.version.images[0].src, `${version.publicPath}: approved primary asset`);
    for (const image of version.images) {
      assert.match(image.src, /^\/assets\//, `${version.publicPath}: original site asset`);
      assert.ok(existsSync(join(process.cwd(), "public", image.src)), `${version.publicPath}: image exists ${image.src}`);
      assert.ok(image.alt.length >= 20, `${version.publicPath}: Dutch image alt`);
    }
    assert.equal(version.faq.length, expectedGuideFaqCount(entity.id), `${version.publicPath}: FAQ`);
    assert.doesNotMatch(visibleText(version), /\uFFFD/, `${version.publicPath}: no replacement characters`);
    assert.doesNotMatch(visibleText(version), /\b(?:penawaran|produk|pabrik|panduan|permintaan|pengadaan|zapytanie|wycena|producent sprzętu)\b/i, `${version.publicPath}: no Indonesian or Polish leakage`);

    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`, `${version.publicPath}: self canonical`);
    assert.equal(metadata.alternates?.languages?.nl, `${siteUrl}${version.publicPath}`, `${version.publicPath}: Dutch hreflang`);
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList" && node.inLanguage === "nl"), `${version.publicPath}: breadcrumb schema`);
    assert.ok(graph.some((node) => node["@type"] === "FAQPage" && node.inLanguage === "nl"), `${version.publicPath}: FAQ schema`);
    if (entity.type === "product") assert.ok(graph.some((node) => isProductEntity(node) && graph.some((page) => page["@type"] === "WebPage" && page.inLanguage === "nl")), `${version.publicPath}: product schema`);
    if (entity.type === "blog") assert.ok(graph.some((node) => node["@type"] === "BlogPosting" && node.inLanguage === "nl"), `${version.publicPath}: article schema`);

    if ((entity.type === "product" || entity.type === "blog") && !isOriginalMediaGuide) {
      const words = wordCount(version);
      assert.ok(words >= (entity.type === "product" ? 1000 : 1250), `${version.publicPath}: minimum content length ${words}`);
      assert.ok(words <= (entity.type === "product" ? 1200 : 1500), `${version.publicPath}: maximum content length ${words}`);
      assert.ok(version.body.filter((block) => block.type === "specifications").length >= 2, `${version.publicPath}: technical/comparison tables`);
      assert.ok(version.body.some((block) => block.type === "features"), `${version.publicPath}: buyer checklist`);
      const components = new Set(version.body.map((block) => block.data?.component));
      assert.ok(components.has("quick-answer") && components.has("definition"), `${version.publicPath}: answer-first structure`);
    }
  }

  for (const id of indonesianExcludedContentIds) {
    assert.equal(contentRepository.getPublishedVersion(id, "nl"), undefined, `${id}: same intentional scope exclusion as Indonesian`);
  }
  const contact = contentRepository.getPublishedVersion("contact", "nl");
  assert.ok(contact?.version.body.some((block) => block.data?.component === "inquiry-form"), "Dutch contact inquiry form");
});

test("Spanish blog content is differentiated by search intent", () => {
  const blogs = contentRepository.listPublished({ locale: "es" }).filter(({ entity }) => entity.type === "blog");
  const normalize = (text: string) => text.toLowerCase().replace(/[^a-záéíóúüñ0-9 ]/g, " ");
  const grams = (text: string) => {
    const words = normalize(text).split(/\s+/).filter(Boolean);
    return new Set(words.slice(0, -4).map((_, index) => words.slice(index, index + 5).join(" ")));
  };
  const articleText = blogs.map(({ entity, version }) => ({
    id: entity.id,
    grams: grams([
      version.h1,
      version.description,
      ...version.body.flatMap((block) => [
        block.heading ?? "",
        block.content ?? "",
        ...[block.data?.term, block.data?.columns, block.data?.rows, block.data?.items]
          .flat(3)
          .filter((value): value is string => typeof value === "string")
      ]),
      ...version.faq.flatMap((item) => [item.question, item.answer])
    ].join(" "))
  }));
  for (let left = 0; left < articleText.length; left += 1) {
    for (let right = left + 1; right < articleText.length; right += 1) {
      const a = articleText[left].grams;
      const b = articleText[right].grams;
      const intersection = [...a].filter((value) => b.has(value)).length;
      const jaccard = intersection / (a.size + b.size - intersection);
      assert.ok(jaccard < 0.3, `${articleText[left].id} / ${articleText[right].id}: ${jaccard}`);
    }
  }
});

test("German launch: published pages pass depth, media, metadata, schema and link gates", () => {
  const german = contentRepository.listPublished({ locale: "de" }).filter(({ entity }) => entity.type !== "case");
  const products = german.filter(({ entity }) => entity.type === "product");
  const guides = german.filter(({ entity }) => entity.type === "blog");
  assert.equal(german.length, 167);
  assert.equal(products.length, 64);
  assert.equal(guides.length, 92);

  const values = (value: unknown): string[] => {
    if (typeof value === "string") return [value];
    if (Array.isArray(value)) return value.flatMap(values);
    if (value && typeof value === "object") return Object.values(value).flatMap(values);
    return [];
  };
  const wordCount = (version: LocalizedContentVersion) => values([version.h1, version.description, version.body, version.faq]).join(" ").split(/\s+/).filter(Boolean).length;

  const urls = new Set(german.map(({ version }) => version.publicPath));
  const titles = new Set(german.map(({ version }) => version.title));
  const headings = new Set(german.map(({ version }) => version.h1));
  assert.equal(urls.size, german.length);
  assert.equal(titles.size, german.length);
  assert.equal(headings.size, german.length);

  for (const content of german) {
    const { entity, version } = content;
    const isOriginalMediaGuide = usesOriginalMediaSet(entity.id);
    assert.match(version.publicPath, /^\/de(?:\/|$)/);
    assert.equal(version.canonicalData.mode, "self");
    assert.notEqual(version.canonicalData.noindex, true);
    assert.equal(version.publishStatus, "published");
    assert.equal(version.reviewStatus, "approved");
    assert.ok(version.faq.length >= 4, `${version.publicPath}: FAQ`);
    assert.ok(version.author && version.reviewedBy, `${version.publicPath}: editorial attribution`);
    assert.ok(version.body.some((block) => block.data?.component === "quick-answer"), `${version.publicPath}: direct answer`);
    assert.ok(version.body.some((block) => block.type === "specifications"), `${version.publicPath}: table`);
    assert.ok(version.internalLinks.length >= 3, `${version.publicPath}: internal links`);
    for (const link of version.internalLinks) {
      assert.ok(contentRepository.getPublishedVersion(link.targetContentId, "de"), `${version.publicPath}: unresolved ${link.targetContentId}`);
    }
    for (const image of version.images) {
      assert.match(image.src, isOriginalMediaGuide ? /^\/assets\// : /^\/bilder\/[A-Za-z0-9_-]+\/[a-z0-9-]+\.(?:avif|gif|jpe?g|png|svg|webp)$/);
      const encoded = image.src.split("/")[2];
      const source = isOriginalMediaGuide ? image.src : Buffer.from(encoded, "base64url").toString("utf8");
      assert.ok(existsSync(join(process.cwd(), "public", source.replace(/^\//, ""))), `${version.publicPath}: ${source}`);
      assert.ok(image.alt.length > 25 && image.caption && image.caption.length > 25, `${version.publicPath}: localized image text`);
    }

    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`);
    assert.deepEqual(metadata.robots, { index: true, follow: true });
    const alternates = metadata.alternates?.languages ?? {};
    assert.equal(alternates.de, `${siteUrl}${version.publicPath}`);
    for (const href of Object.values(alternates)) assert.ok(typeof href === "string" && href.startsWith(siteUrl));

    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    const primary = entity.type === "product" ? "Thing" : entity.type === "blog" ? "BlogPosting" : undefined;
    if (primary) assert.ok(hasPrimaryNode(graph, primary, "de"), `${version.publicPath}: ${primary}`);
    assert.ok(graph.some((node) => node["@type"] === "FAQPage" && node.inLanguage === "de"), `${version.publicPath}: FAQ schema`);
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList" && node.inLanguage === "de"), `${version.publicPath}: breadcrumb schema`);
  }

  for (const { version } of products) assert.ok(wordCount(version) >= 1000 && wordCount(version) <= 1500, `${version.publicPath}: ${wordCount(version)} words`);
  for (const { entity, version } of guides) if (!usesOriginalMediaSet(entity.id)) assert.ok(wordCount(version) >= 1500 && wordCount(version) <= 2500, `${version.publicPath}: ${wordCount(version)} words`);

  const fiveGrams = (version: LocalizedContentVersion) => {
    const words = values([version.h1, version.body, version.faq]).join(" ").toLowerCase().replace(/[^a-zäöüß0-9 ]/g, " ").split(/\s+/).filter(Boolean);
    return new Set(words.slice(0, -4).map((_, index) => words.slice(index, index + 5).join(" ")));
  };
  for (const collection of [products, guides]) {
    for (let leftIndex = 0; leftIndex < collection.length; leftIndex += 1) {
      for (let rightIndex = leftIndex + 1; rightIndex < collection.length; rightIndex += 1) {
        const left = fiveGrams(collection[leftIndex].version);
        const right = fiveGrams(collection[rightIndex].version);
        const intersection = [...left].filter((gram) => right.has(gram)).length;
        const overlap = intersection / new Set([...left, ...right]).size;
        assert.ok(overlap < 0.85, `${collection[leftIndex].version.publicPath} / ${collection[rightIndex].version.publicPath}: ${overlap}`);
      }
    }
  }
});

test("French launch: active published pages pass depth, media, metadata, schema and link gates", () => {
  const french = contentRepository.listPublished({ locale: "fr" }).filter(({ entity }) => entity.type !== "case");
  const products = french.filter(({ entity }) => entity.type === "product");
  const guides = french.filter(({ entity }) => entity.type === "blog");
  assert.equal(french.length, 162);
  assert.equal(products.length, 64);
  assert.equal(guides.length, 87);

  const values = (value: unknown): string[] => {
    if (typeof value === "string") return [value];
    if (Array.isArray(value)) return value.flatMap(values);
    if (value && typeof value === "object") return Object.values(value).flatMap(values);
    return [];
  };
  const visibleText = (version: LocalizedContentVersion) => values([
    version.h1,
    version.description,
    version.body.flatMap((block) => [block.heading, block.content, block.data?.term, block.data?.columns, block.data?.rows, block.data?.items]),
    version.faq.flatMap((item) => [item.question, item.answer])
  ]).join(" ");
  const wordCount = (version: LocalizedContentVersion) => visibleText(version).split(/\s+/).filter(Boolean).length;
  assert.equal(new Set(french.map(({ version }) => version.publicPath)).size, french.length);
  assert.equal(new Set(french.map(({ version }) => version.title)).size, french.length);
  assert.equal(new Set(french.map(({ version }) => version.description)).size, french.length);
  assert.equal(new Set(french.map(({ version }) => version.h1)).size, french.length);

  for (const content of french) {
    const { entity, version } = content;
    const isOriginalMediaGuide = usesOriginalMediaSet(entity.id);
    assert.match(version.publicPath, /^\/fr(?:\/|$)/);
    assert.equal(version.canonicalData.mode, "self");
    assert.notEqual(version.canonicalData.noindex, true);
    assert.equal(version.publishStatus, "published");
    assert.equal(version.reviewStatus, "approved");
    assert.ok(version.faq.length >= 4, `${version.publicPath}: FAQ`);
    assert.ok(version.author && version.reviewedBy, `${version.publicPath}: attribution`);
    assert.ok(version.body.some((block) => block.data?.component === "quick-answer"), `${version.publicPath}: direct answer`);
    assert.ok(version.body.some((block) => block.type === "specifications"), `${version.publicPath}: table`);
    assert.ok(version.internalLinks.length >= 3, `${version.publicPath}: internal links`);
    for (const link of version.internalLinks) assert.ok(contentRepository.getPublishedVersion(link.targetContentId, "fr"), `${version.publicPath}: unresolved ${link.targetContentId}`);
    assert.equal(version.images.length, isOriginalMediaGuide ? expectedEditorialImageCount(entity.id) : 3, `${version.publicPath}: approved image count`);
    for (const image of version.images) {
      assert.match(image.src, isOriginalMediaGuide ? /^\/assets\// : /^\/images-fr\/[A-Za-z0-9_-]+\/[a-z0-9-]+\.(?:avif|gif|jpe?g|png|svg|webp)$/);
      const source = isOriginalMediaGuide ? image.src : Buffer.from(image.src.split("/")[2], "base64url").toString("utf8");
      assert.ok(existsSync(join(process.cwd(), "public", source.replace(/^\//, ""))), `${version.publicPath}: ${source}`);
      assert.ok(image.alt.length > 25 && image.caption && image.caption.length > 20, `${version.publicPath}: image text`);
    }

    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`);
    assert.deepEqual(metadata.robots, { index: true, follow: true });
    assert.equal(metadata.alternates?.languages?.fr, `${siteUrl}${version.publicPath}`);
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    const primary = entity.type === "product" ? "Thing" : entity.type === "blog" ? "BlogPosting" : undefined;
    if (primary) assert.ok(hasPrimaryNode(graph, primary, "fr"), `${version.publicPath}: ${primary}`);
    assert.ok(graph.some((node) => node["@type"] === "FAQPage" && node.inLanguage === "fr"), `${version.publicPath}: FAQ schema`);
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList" && node.inLanguage === "fr"), `${version.publicPath}: breadcrumb schema`);
    const visible = visibleText(version);
    assert.doesNotMatch(visible, /\b(?:SEO|GEO|AI Search|keyword optimization|Google ranking)\b/i, `${version.publicPath}: internal terminology`);
  }

  for (const { version } of products) assert.ok(wordCount(version) >= 1000 && wordCount(version) <= 1500, `${version.publicPath}: ${wordCount(version)} words`);
  for (const { entity, version } of guides) if (!usesOriginalMediaSet(entity.id)) assert.ok(wordCount(version) >= 1500 && wordCount(version) <= 2500, `${version.publicPath}: ${wordCount(version)} words`);

  const fiveGrams = (version: LocalizedContentVersion) => {
    const words = visibleText(version).toLowerCase().replace(/[^a-zàâçéèêëîïôûùüÿœ0-9 ]/g, " ").split(/\s+/).filter(Boolean);
    return new Set(words.slice(0, -4).map((_, index) => words.slice(index, index + 5).join(" ")));
  };
  for (const collection of [products, guides]) {
    for (let leftIndex = 0; leftIndex < collection.length; leftIndex += 1) {
      for (let rightIndex = leftIndex + 1; rightIndex < collection.length; rightIndex += 1) {
        const left = fiveGrams(collection[leftIndex].version);
        const right = fiveGrams(collection[rightIndex].version);
        const intersection = [...left].filter((gram) => right.has(gram)).length;
        const overlap = intersection / new Set([...left, ...right]).size;
        assert.ok(overlap < 0.85, `${collection[leftIndex].version.publicPath} / ${collection[rightIndex].version.publicPath}: ${overlap}`);
      }
    }
  }
});

test("Vietnamese launch: active published pages pass depth, media, metadata, schema and link gates", () => {
  const vietnamese = contentRepository.listPublished({ locale: "vi" }).filter(({ entity }) => entity.type !== "case");
  const products = vietnamese.filter(({ entity }) => entity.type === "product");
  const guides = vietnamese.filter(({ entity }) => entity.type === "blog");
  assert.equal(vietnamese.length, 162);
  assert.equal(products.length, 64);
  assert.equal(guides.length, 87);

  const values = (value: unknown): string[] => {
    if (typeof value === "string") return [value];
    if (Array.isArray(value)) return value.flatMap(values);
    if (value && typeof value === "object") return Object.values(value).flatMap(values);
    return [];
  };
  const visibleText = (version: LocalizedContentVersion) => values([
    version.h1,
    version.description,
    version.body.flatMap((block) => [block.heading, block.content, block.data?.term, block.data?.columns, block.data?.rows, block.data?.items]),
    version.faq.flatMap((item) => [item.question, item.answer])
  ]).join(" ");
  const wordCount = (version: LocalizedContentVersion) => visibleText(version).split(/\s+/).filter(Boolean).length;

  assert.equal(new Set(vietnamese.map(({ version }) => version.publicPath)).size, vietnamese.length);
  assert.equal(new Set(vietnamese.map(({ version }) => version.title)).size, vietnamese.length);
  assert.equal(new Set(vietnamese.map(({ version }) => version.description)).size, vietnamese.length);
  assert.equal(new Set(vietnamese.map(({ version }) => version.h1)).size, vietnamese.length);

  for (const content of vietnamese) {
    const { entity, version } = content;
    const isOriginalMediaGuide = usesOriginalMediaSet(entity.id);
    assert.match(version.publicPath, /^\/vi(?:\/|$)/);
    assert.equal(version.canonicalData.mode, "self");
    assert.notEqual(version.canonicalData.noindex, true);
    assert.equal(version.publishStatus, "published");
    assert.equal(version.reviewStatus, "approved");
    assert.ok(version.faq.length >= 4, `${version.publicPath}: FAQ`);
    assert.ok(version.author && version.reviewedBy, `${version.publicPath}: attribution`);
    assert.ok(version.body.some((block) => block.data?.component === "quick-answer"), `${version.publicPath}: direct answer`);
    assert.ok(version.body.some((block) => block.type === "specifications"), `${version.publicPath}: table`);
    assert.ok(version.internalLinks.length >= 3, `${version.publicPath}: internal links`);
    for (const link of version.internalLinks) assert.ok(contentRepository.getPublishedVersion(link.targetContentId, "vi"), `${version.publicPath}: unresolved ${link.targetContentId}`);
    assert.equal(version.images.length, isOriginalMediaGuide ? expectedEditorialImageCount(entity.id) : 3, `${version.publicPath}: approved image count`);
    for (const image of version.images) {
      assert.match(image.src, isOriginalMediaGuide ? /^\/assets\// : /^\/hinh-anh-vi\/[A-Za-z0-9_-]+\/[a-z0-9-]+\.(?:avif|gif|jpe?g|png|svg|webp)$/);
      const source = isOriginalMediaGuide ? image.src : Buffer.from(image.src.split("/")[2], "base64url").toString("utf8");
      assert.ok(existsSync(join(process.cwd(), "public", source.replace(/^\//, ""))), `${version.publicPath}: ${source}`);
      assert.ok(image.alt.length > 25 && image.caption && image.caption.length > 20, `${version.publicPath}: image text`);
    }

    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`);
    assert.deepEqual(metadata.robots, { index: true, follow: true });
    assert.equal(metadata.alternates?.languages?.vi, `${siteUrl}${version.publicPath}`);
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    const primary = entity.type === "product" ? "Thing" : entity.type === "blog" ? "BlogPosting" : undefined;
    if (primary) assert.ok(hasPrimaryNode(graph, primary, "vi"), `${version.publicPath}: ${primary}`);
    assert.ok(graph.some((node) => node["@type"] === "FAQPage" && node.inLanguage === "vi"), `${version.publicPath}: FAQ schema`);
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList" && node.inLanguage === "vi"), `${version.publicPath}: breadcrumb schema`);
    assert.doesNotMatch(visibleText(version), /\b(?:SEO|GEO|AI Search|keyword optimization|Google ranking)\b/i, `${version.publicPath}: internal terminology`);
  }

  for (const { version } of products) assert.ok(wordCount(version) >= 1000 && wordCount(version) <= 1500, `${version.publicPath}: ${wordCount(version)} words`);
  for (const { entity, version } of guides) if (!usesOriginalMediaSet(entity.id)) assert.ok(wordCount(version) >= 1500 && wordCount(version) <= 2500, `${version.publicPath}: ${wordCount(version)} words`);

  const fiveGrams = (version: LocalizedContentVersion) => {
    const words = visibleText(version).toLowerCase().replace(/[^a-z\u00c0-\u024f\u1e00-\u1eff0-9 ]/g, " ").split(/\s+/).filter(Boolean);
    return new Set(words.slice(0, -4).map((_, index) => words.slice(index, index + 5).join(" ")));
  };
  for (const collection of [products, guides]) {
    for (let leftIndex = 0; leftIndex < collection.length; leftIndex += 1) {
      for (let rightIndex = leftIndex + 1; rightIndex < collection.length; rightIndex += 1) {
        const left = fiveGrams(collection[leftIndex].version);
        const right = fiveGrams(collection[rightIndex].version);
        const intersection = [...left].filter((gram) => right.has(gram)).length;
        const overlap = intersection / new Set([...left, ...right]).size;
        assert.ok(overlap < 0.85, `${collection[leftIndex].version.publicPath} / ${collection[rightIndex].version.publicPath}: ${overlap}`);
      }
    }
  }
});

test("Swedish launch: active published pages pass depth, media, metadata, schema, links and differentiation gates", () => {
  const swedish = contentRepository.listPublished({ locale: "sv" }).filter(({ entity }) => entity.type !== "case");
  const products = swedish.filter(({ entity }) => entity.type === "product");
  const guides = swedish.filter(({ entity }) => entity.type === "blog");
  assert.equal(swedish.length, 162);
  assert.equal(products.length, 64);
  assert.equal(guides.length, 87);

  const values = (value: unknown): string[] => {
    if (typeof value === "string") return [value];
    if (Array.isArray(value)) return value.flatMap(values);
    if (value && typeof value === "object") return Object.values(value).flatMap(values);
    return [];
  };
  const visibleText = (version: LocalizedContentVersion) => values([
    version.h1,
    version.description,
    version.body.flatMap((block) => [block.heading, block.content, block.data?.term, block.data?.columns, block.data?.rows, block.data?.items]),
    version.faq.flatMap((item) => [item.question, item.answer])
  ]).join(" ");
  const wordCount = (version: LocalizedContentVersion) => visibleText(version).split(/\s+/).filter(Boolean).length;

  assert.equal(new Set(swedish.map(({ version }) => version.publicPath)).size, swedish.length);
  assert.equal(new Set(swedish.map(({ version }) => version.title)).size, swedish.length);
  assert.equal(new Set(swedish.map(({ version }) => version.description)).size, swedish.length);
  assert.equal(new Set(swedish.map(({ version }) => version.h1)).size, swedish.length);

  for (const content of swedish) {
    const { entity, version } = content;
    const isOriginalMediaGuide = usesOriginalMediaSet(entity.id);
    assert.match(version.publicPath, /^\/sv(?:\/|$)/);
    assert.equal(version.canonicalData.mode, "self");
    assert.notEqual(version.canonicalData.noindex, true);
    assert.equal(version.publishStatus, "published");
    assert.equal(version.reviewStatus, "approved");
    assert.ok(version.faq.length >= 4, `${version.publicPath}: FAQ`);
    assert.ok(version.author && version.reviewedBy, `${version.publicPath}: attribution`);
    assert.ok(version.body.some((block) => block.data?.component === "quick-answer"), `${version.publicPath}: direct answer`);
    assert.ok(version.body.some((block) => block.type === "specifications"), `${version.publicPath}: table`);
    assert.ok(version.internalLinks.length >= 3, `${version.publicPath}: internal links`);
    for (const link of version.internalLinks) assert.ok(contentRepository.getPublishedVersion(link.targetContentId, "sv"), `${version.publicPath}: unresolved ${link.targetContentId}`);
    assert.equal(version.images.length, isOriginalMediaGuide ? expectedEditorialImageCount(entity.id) : 3, `${version.publicPath}: approved image count`);
    for (const image of version.images) {
      assert.match(image.src, isOriginalMediaGuide ? /^\/assets\// : /^\/bilder-sv\/[A-Za-z0-9_-]+\/[a-z0-9-]+\.(?:avif|gif|jpe?g|png|svg|webp)$/);
      const source = isOriginalMediaGuide ? image.src : Buffer.from(image.src.split("/")[2], "base64url").toString("utf8");
      assert.ok(existsSync(join(process.cwd(), "public", source.replace(/^\//, ""))), `${version.publicPath}: ${source}`);
      assert.ok(image.alt.length > 25 && image.caption && image.caption.length > 20, `${version.publicPath}: image text`);
    }

    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`);
    assert.deepEqual(metadata.robots, { index: true, follow: true });
    assert.equal(metadata.alternates?.languages?.sv, `${siteUrl}${version.publicPath}`);
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    const primary = entity.type === "product" ? "Thing" : entity.type === "blog" ? "BlogPosting" : undefined;
    if (primary) assert.ok(hasPrimaryNode(graph, primary, "sv"), `${version.publicPath}: ${primary}`);
    assert.ok(graph.some((node) => node["@type"] === "FAQPage" && node.inLanguage === "sv"), `${version.publicPath}: FAQ schema`);
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList" && node.inLanguage === "sv"), `${version.publicPath}: breadcrumb schema`);
    assert.doesNotMatch(visibleText(version), /\b(?:SEO|GEO|AI Search|keyword optimization|Google ranking)\b/i, `${version.publicPath}: internal terminology`);
  }

  for (const { version } of products) assert.ok(wordCount(version) >= 1000 && wordCount(version) <= 1500, `${version.publicPath}: ${wordCount(version)} words`);
  for (const { entity, version } of guides) if (!usesOriginalMediaSet(entity.id)) assert.ok(wordCount(version) >= 1500 && wordCount(version) <= 2500, `${version.publicPath}: ${wordCount(version)} words`);

  const fiveGrams = (version: LocalizedContentVersion) => {
    const words = visibleText(version).toLowerCase().replace(/[^a-zåäö0-9 ]/g, " ").split(/\s+/).filter(Boolean);
    return new Set(words.slice(0, -4).map((_, index) => words.slice(index, index + 5).join(" ")));
  };
  for (const collection of [products, guides]) {
    for (let leftIndex = 0; leftIndex < collection.length; leftIndex += 1) {
      for (let rightIndex = leftIndex + 1; rightIndex < collection.length; rightIndex += 1) {
        const left = fiveGrams(collection[leftIndex].version);
        const right = fiveGrams(collection[rightIndex].version);
        const intersection = [...left].filter((gram) => right.has(gram)).length;
        const overlap = intersection / new Set([...left, ...right]).size;
        assert.ok(overlap < 0.85, `${collection[leftIndex].version.publicPath} / ${collection[rightIndex].version.publicPath}: ${overlap}`);
      }
    }
  }
});

test("Italian launch: active published pages pass localization, depth, media, metadata, schema and link gates", () => {
  const italian = contentRepository.listPublished({ locale: "it" }).filter(({ entity }) => entity.type !== "case");
  const products = italian.filter(({ entity }) => entity.type === "product");
  const guides = italian.filter(({ entity }) => entity.type === "blog");
  assert.equal(italian.length, 162);
  assert.equal(products.length, 64);
  assert.equal(guides.length, 87);

  const values = (value: unknown): string[] => {
    if (typeof value === "string") return [value];
    if (Array.isArray(value)) return value.flatMap(values);
    if (value && typeof value === "object") return Object.values(value).flatMap(values);
    return [];
  };
  const visibleText = (version: LocalizedContentVersion) => values([
    version.h1, version.description,
    version.body.flatMap((block) => [block.heading, block.content, block.data?.term, block.data?.columns, block.data?.rows, block.data?.items]),
    version.faq.flatMap((item) => [item.question, item.answer])
  ]).join(" ");
  const wordCount = (version: LocalizedContentVersion) => visibleText(version).split(/\s+/).filter(Boolean).length;

  assert.equal(new Set(italian.map(({ version }) => version.publicPath)).size, italian.length);
  assert.equal(new Set(italian.map(({ version }) => version.title)).size, italian.length);
  assert.equal(new Set(italian.map(({ version }) => version.h1)).size, italian.length);

  for (const content of italian) {
    const { entity, version } = content;
    const isOriginalMediaGuide = usesOriginalMediaSet(entity.id);
    assert.match(version.publicPath, /^\/it(?:\/|$)/);
    assert.equal(version.canonicalData.mode, "self");
    assert.notEqual(version.canonicalData.noindex, true);
    assert.equal(version.publishStatus, "published");
    assert.equal(version.reviewStatus, "approved");
    assert.ok(version.faq.length >= 4, `${version.publicPath}: FAQ`);
    assert.ok(version.author && version.reviewedBy, `${version.publicPath}: attribution`);
    assert.ok(version.body.some((block) => block.data?.component === "quick-answer"), `${version.publicPath}: quick answer`);
    assert.ok(version.body.some((block) => block.type === "specifications"), `${version.publicPath}: table`);
    assert.ok(version.body.some((block) => block.type === "features"), `${version.publicPath}: checklist`);
    for (const link of version.internalLinks) assert.ok(contentRepository.getPublishedVersion(link.targetContentId, "it"), `${version.publicPath}: unresolved ${link.targetContentId}`);
    assert.equal(version.images.length, isOriginalMediaGuide ? expectedEditorialImageCount(entity.id) : 3, `${version.publicPath}: images`);
    for (const image of version.images) {
      assert.match(image.src, isOriginalMediaGuide ? /^\/assets\// : /^\/immagini-it\/[A-Za-z0-9_-]+\/[a-z0-9-]+\.(?:avif|gif|jpe?g|png|svg|webp)$/);
      const source = isOriginalMediaGuide ? image.src : Buffer.from(image.src.split("/")[2], "base64url").toString("utf8");
      assert.ok(existsSync(join(process.cwd(), "public", source.replace(/^\//, ""))), `${version.publicPath}: ${source}`);
      assert.ok(image.alt.length > 25 && image.caption && image.caption.length > 20, `${version.publicPath}: image text`);
    }
    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`);
    assert.deepEqual(metadata.robots, { index: true, follow: true });
    assert.equal(metadata.alternates?.languages?.it, `${siteUrl}${version.publicPath}`);
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    const primary = entity.type === "product" ? "Thing" : entity.type === "blog" ? "BlogPosting" : undefined;
    if (primary) assert.ok(hasPrimaryNode(graph, primary, "it"), `${version.publicPath}: ${primary}`);
    assert.ok(graph.some((node) => node["@type"] === "FAQPage" && node.inLanguage === "it"), `${version.publicPath}: FAQ schema`);
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList" && node.inLanguage === "it"), `${version.publicPath}: breadcrumb schema`);
    assert.doesNotMatch(visibleText(version), /\b(?:SEO|GEO|AI Search|keyword optimization|Google ranking)\b/i, `${version.publicPath}: internal terminology`);
  }
  for (const { version } of products) assert.ok(wordCount(version) >= 1000 && wordCount(version) <= 1500, `${version.publicPath}: ${wordCount(version)} words`);
  for (const { entity, version } of guides) if (!usesOriginalMediaSet(entity.id)) assert.ok(wordCount(version) >= 1500 && wordCount(version) <= 2500, `${version.publicPath}: ${wordCount(version)} words`);

  const fiveGrams = (version: LocalizedContentVersion) => {
    const words = visibleText(version).toLowerCase().replace(/[^a-zà-ÿ0-9 ]/g, " ").split(/\s+/).filter(Boolean);
    return new Set(words.slice(0, -4).map((_, index) => words.slice(index, index + 5).join(" ")));
  };
  for (const collection of [products, guides]) for (let leftIndex = 0; leftIndex < collection.length; leftIndex += 1) for (let rightIndex = leftIndex + 1; rightIndex < collection.length; rightIndex += 1) {
    const left = fiveGrams(collection[leftIndex].version);
    const right = fiveGrams(collection[rightIndex].version);
    const overlap = [...left].filter((gram) => right.has(gram)).length / new Set([...left, ...right]).size;
    assert.ok(overlap < 0.86, `${collection[leftIndex].version.publicPath} / ${collection[rightIndex].version.publicPath}: ${overlap}`);
  }
});

test("Korean A-tier launch: active published pages pass localization, depth, media, metadata, schema and differentiation gates", () => {
  const korean = contentRepository.listPublished({ locale: "ko" }).filter(({ version }) => version.images.every((image) => image.src.startsWith("/images-ko/")));
  const products = korean.filter(({ entity }) => entity.type === "product");
  const guides = korean.filter(({ entity }) => entity.type === "blog");
  assert.equal(korean.length, 45);
  assert.equal(products.length, 15);
  assert.equal(guides.length, 19);

  const values = (value: unknown): string[] => {
    if (typeof value === "string") return [value];
    if (Array.isArray(value)) return value.flatMap(values);
    if (value && typeof value === "object") return Object.values(value).flatMap(values);
    return [];
  };
  const visibleText = (version: LocalizedContentVersion) => values([
    version.h1,
    version.description,
    version.body.flatMap((block) => [block.heading, block.content, block.data?.term, block.data?.columns, block.data?.rows, block.data?.items]),
    version.faq.flatMap((item) => [item.question, item.answer])
  ]).join(" ");
  const wordCount = (version: LocalizedContentVersion) => visibleText(version).split(/\s+/).filter(Boolean).length;

  assert.equal(new Set(korean.map(({ version }) => version.publicPath)).size, korean.length);
  assert.equal(new Set(korean.map(({ version }) => version.title)).size, korean.length);
  assert.equal(new Set(korean.map(({ version }) => version.description)).size, korean.length);
  assert.equal(new Set(korean.map(({ version }) => version.h1)).size, korean.length);

  for (const content of korean) {
    const { entity, version } = content;
    assert.match(version.publicPath, /^\/ko(?:\/|$)/);
    assert.equal(version.canonicalData.mode, "self");
    assert.notEqual(version.canonicalData.noindex, true);
    assert.equal(version.publishStatus, "published");
    assert.equal(version.reviewStatus, "approved");
    assert.ok(version.faq.length >= 5, `${version.publicPath}: FAQ`);
    assert.ok(version.author && version.reviewedBy, `${version.publicPath}: attribution`);
    assert.ok(version.body.some((block) => block.data?.component === "quick-answer"), `${version.publicPath}: quick answer`);
    assert.ok(version.body.some((block) => block.type === "specifications"), `${version.publicPath}: table`);
    assert.ok(version.body.some((block) => block.type === "features"), `${version.publicPath}: checklist`);
    assert.ok(version.internalLinks.length >= 4, `${version.publicPath}: internal links`);
    for (const link of version.internalLinks) assert.ok(contentRepository.getPublishedVersion(link.targetContentId, "ko"), `${version.publicPath}: unresolved ${link.targetContentId}`);
    assert.equal(version.images.length, 3, `${version.publicPath}: images`);
    for (const image of version.images) {
      assert.match(image.src, /^\/images-ko\/[A-Za-z0-9_-]+\/[a-z0-9-]+\.(?:avif|gif|jpe?g|png|svg|webp)$/);
      const source = Buffer.from(image.src.split("/")[2], "base64url").toString("utf8");
      assert.ok(existsSync(join(process.cwd(), "public", source.replace(/^\//, ""))), `${version.publicPath}: ${source}`);
      assert.ok(image.alt.length > 15 && image.caption && image.caption.length > 15, `${version.publicPath}: image text`);
    }
    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`);
    assert.deepEqual(metadata.robots, { index: true, follow: true });
    assert.equal(metadata.alternates?.languages?.ko, `${siteUrl}${version.publicPath}`);
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    const primary = entity.type === "product" ? "Thing" : entity.type === "blog" ? "BlogPosting" : undefined;
    if (primary) assert.ok(hasPrimaryNode(graph, primary, "ko"), `${version.publicPath}: ${primary}`);
    assert.ok(graph.some((node) => node["@type"] === "FAQPage" && node.inLanguage === "ko"), `${version.publicPath}: FAQ schema`);
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList" && node.inLanguage === "ko"), `${version.publicPath}: breadcrumb schema`);
    assert.doesNotMatch(visibleText(version), /\b(?:SEO|GEO|AIO|AI Search|keyword optimization|Google ranking)\b/i, `${version.publicPath}: internal terminology`);
  }
  for (const { version } of products) assert.ok(wordCount(version) >= 1000 && wordCount(version) <= 1500, `${version.publicPath}: ${wordCount(version)} words`);
  for (const { version } of guides) assert.ok(wordCount(version) >= 1500 && wordCount(version) <= 2500, `${version.publicPath}: ${wordCount(version)} words`);

  const fiveGrams = (version: LocalizedContentVersion) => {
    const words = visibleText(version).toLowerCase().replace(/[^가-힣a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
    return new Set(words.slice(0, -4).map((_, index) => words.slice(index, index + 5).join(" ")));
  };
  for (const [collection, threshold] of [[products, 0.65], [guides, 0.8]] as const) {
    for (let leftIndex = 0; leftIndex < collection.length; leftIndex += 1) {
      for (let rightIndex = leftIndex + 1; rightIndex < collection.length; rightIndex += 1) {
        const left = fiveGrams(collection[leftIndex].version);
        const right = fiveGrams(collection[rightIndex].version);
        const overlap = [...left].filter((gram) => right.has(gram)).length / new Set([...left, ...right]).size;
        assert.ok(overlap < threshold, `${collection[leftIndex].version.publicPath} / ${collection[rightIndex].version.publicPath}: ${overlap}`);
      }
    }
  }
});

test("commercial completion A: 17 active Portuguese, Spanish and Korean pages pass publish, media and link gates", () => {
  const paths = [
    "/pt/produtos/halteres/halter-ajustavel",
    "/pt/produtos/anilhas/anilha-bumper-competicao",
    "/pt/produtos/acessorios-de-academia/kettlebell-ferro-fundido",
    "/es/productos/mancuernas/mancuerna-ajustable",
    "/es/productos/discos-de-peso/disco-bumper-competicion",
    "/es/productos/accesorios-de-gimnasio/kettlebell-hierro-fundido",
    "/ko/products/dumbbells/adjustable-dumbbell",
    "/ko/projects",
    "/ko/blog/how-bumper-plates-are-made",
    "/ko/blog/how-dumbbells-are-weighed-in-factory",
    "/ko/blog/commercial-free-weight-rfq-checklist-korea",
    "/ko/blog/custom-logo-dumbbells-weight-plates",
    "/ko/blog/free-weight-reorder-batch-consistency-korea",
    "/ko/blog/landed-cost-wholesale-free-weights-korea",
    "/ko/blog/oem-free-weight-sample-approval-korea",
    "/ko/blog/plan-commercial-dumbbell-set-korea",
    "/ko/blog/training-vs-competition-bumper-plates-korea"
  ];
  const localized = contentRepository.listPublished().filter(({ version }) => paths.includes(version.publicPath));
  assert.equal(localized.length, paths.length);
  assert.deepEqual(new Set(localized.map(({ version }) => version.locale)), new Set(["pt-BR", "es", "ko"]));

  for (const content of localized) {
    const { entity, version } = content;
    assert.equal(version.reviewStatus, "approved");
    assert.equal(version.publishStatus, "published");
    assert.equal(version.canonicalData.mode, "self");
    assert.notEqual(version.canonicalData.noindex, true);
    assert.ok(version.title.length > 20 && version.description.length > 60 && version.h1.length > 10, version.publicPath);
    assert.ok(version.body.some((block) => block.data?.component === "quick-answer"));
    assert.ok(version.body.some((block) => block.type === "specifications"));
    assert.ok(version.body.some((block) => block.type === "features"));
    assert.ok(version.faq.length >= 5);
    assert.ok(version.author && version.reviewedBy);
    assert.equal(version.images.length, 3);
    for (const image of version.images) {
      const source = image.src.startsWith("/images-ko/")
        ? Buffer.from(image.src.split("/")[2], "base64url").toString("utf8")
        : image.src;
      assert.ok(existsSync(join(process.cwd(), "public", source.replace(/^\//, ""))), `${version.publicPath}: ${source}`);
      assert.ok(image.alt.length > 15 && image.caption && image.caption.length > 15);
    }
    for (const link of version.internalLinks) {
      assert.ok(contentRepository.getPublishedVersion(link.targetContentId, version.locale), `${version.publicPath}: unresolved ${link.targetContentId}`);
    }
    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`);
    assert.equal(metadata.alternates?.languages?.[version.locale === "pt-BR" ? "pt-BR" : version.locale], `${siteUrl}${version.publicPath}`);
    assert.ok(metadata.alternates?.languages?.en);
    assert.equal(metadata.alternates?.languages?.["x-default"], metadata.alternates?.languages?.en);
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    const primary = entity.type === "product" ? "Thing" : entity.type === "blog" ? "BlogPosting" : undefined;
    if (primary) assert.ok(hasPrimaryNode(graph, primary, version.locale));
    assert.ok(graph.some((node) => node["@type"] === "FAQPage" && node.inLanguage === version.locale));
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList" && node.inLanguage === version.locale));
  }
});

test("commercial completion B/C priority release: 114 active pages pass quality, media and metadata gates", () => {
  assert.equal(commercialCompletionBCSelections.length, 38);
  assert.equal(commercialCompletionBCSelections.filter((item) => item.grade === "B").length, 27);
  assert.equal(commercialCompletionBCSelections.filter((item) => item.grade === "C").length, 11);

  const values = (input: unknown): string[] => {
    if (typeof input === "string") return [input];
    if (Array.isArray(input)) return input.flatMap(values);
    if (input && typeof input === "object") return Object.values(input).flatMap(values);
    return [];
  };
  const visibleText = (version: LocalizedContentVersion) => values([
    version.title,
    version.description,
    version.h1,
    version.body,
    version.faq,
    version.images.map(({ alt, caption }) => [alt, caption])
  ]).join(" ");
  const contentText = (version: LocalizedContentVersion) => values([version.body, version.faq]).join(" ");
  const selectedIds = new Set(commercialCompletionBCSelections.map((item) => `product:${item.family}:${item.slug}`));
  const localized = contentRepository.listPublished().filter(({ entity, version }) => selectedIds.has(entity.id) && ["pt-BR", "es", "ko"].includes(version.locale));
  const allPublishedPaths = new Set(contentRepository.listPublished().map(({ version }) => version.publicPath));
  assert.equal(localized.length, 114);
  assert.equal(new Set(localized.map(({ version }) => version.publicPath)).size, 114);
  assert.equal(new Set(localized.map(({ version }) => version.title)).size, 114);
  assert.equal(new Set(localized.map(({ version }) => version.h1)).size, 114);

  for (const content of localized) {
    const { entity, version } = content;
    assert.equal(version.reviewStatus, "approved");
    assert.equal(version.publishStatus, "published");
    assert.equal(version.canonicalData.mode, "self");
    assert.notEqual(version.canonicalData.noindex, true);
    if (version.locale === "ko") assert.ok(version.title.length > 20 && version.description.length > 60 && version.h1.length > 10, version.publicPath);
    else assert.ok(version.title.length > 30 && version.description.length > 100 && version.h1.length > 15, version.publicPath);
    assert.ok(version.body.some((block) => block.data?.component === "quick-answer"), `${version.publicPath}: quick answer`);
    assert.ok(version.body.some((block) => block.data?.component === "definition"), `${version.publicPath}: definition`);
    assert.ok(version.body.filter((block) => block.type === "specifications").length >= 2, `${version.publicPath}: tables`);
    assert.ok(version.body.some((block) => block.type === "specifications"), `${version.publicPath}: checklist`);
    assert.ok(version.faq.length >= 5, `${version.publicPath}: FAQ`);
    assert.ok(version.author && version.reviewedBy && version.updatedAt, `${version.publicPath}: trust signals`);
    assert.ok(version.images.length >= 2 && version.images.length <= 3, `${version.publicPath}: images`);
    for (const image of version.images) {
      assert.ok(existsSync(join(process.cwd(), "public", image.src.replace(/^\//, ""))), `${version.publicPath}: ${image.src}`);
      assert.ok(image.alt.length > 15 && image.caption && image.caption.length > 15, `${version.publicPath}: localized image text`);
    }
    for (const link of version.internalLinks) {
      assert.ok(contentRepository.getPublishedVersion(link.targetContentId, version.locale), `${version.publicPath}: unresolved ${link.targetContentId}`);
    }
    assert.doesNotMatch(visibleText(version), /\b(?:SEO|GEO|AIO|AI Search|keyword optimization|Google ranking|classificação interna|clasificación interna)\b/i, `${version.publicPath}: internal terminology`);
    const words = contentText(version).split(/\s+/u).filter(Boolean).length;
    if (version.locale === "ko") assert.ok(words >= 950 && words <= 1200, `${version.publicPath}: ${words} tokens`);
    else assert.ok(words >= 1100 && words <= 1500, `${version.publicPath}: ${words} words`);

    const metadata = buildLocalizedMetadata(content, contentRepository, siteUrl, "PowerBaseFit");
    assert.equal(metadata.alternates?.canonical, `${siteUrl}${version.publicPath}`);
    assert.equal(metadata.alternates?.languages?.[version.locale], `${siteUrl}${version.publicPath}`);
    assert.equal(metadata.alternates?.languages?.en, `${siteUrl}${entity.versions.en?.publicPath}`);
    assert.equal(metadata.alternates?.languages?.["x-default"], metadata.alternates?.languages?.en);
    for (const alternate of Object.values(metadata.alternates?.languages ?? {})) {
      if (typeof alternate === "string") assert.ok(allPublishedPaths.has(new URL(alternate).pathname), `${version.publicPath}: missing alternate ${alternate}`);
    }
    const graph = buildLocalizedSchemaGraph(content, siteUrl);
    assert.ok(graph.some((node) => isProductEntity(node) && graph.some((page) => page["@type"] === "WebPage" && page.inLanguage === version.locale)));
    assert.ok(graph.some((node) => node["@type"] === "FAQPage" && node.inLanguage === version.locale));
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList" && node.inLanguage === version.locale));

    for (const targetLocale of ["pt-BR", "es", "ko"] as const) {
      const target = resolveLanguageSwitchTarget(entity.id, targetLocale, contentRepository);
      assert.equal(target, entity.versions[targetLocale]?.publicPath, `${version.publicPath}: switch to ${targetLocale}`);
    }
  }

  const sitemapPaths = new Set(sitemap().map((entry) => new URL(entry.url).pathname));
  for (const { version } of localized) assert.ok(sitemapPaths.has(version.publicPath), `${version.publicPath}: language sitemap`);
});

test("retired C-level rack completion cannot republish removed routes", () => {
  assert.equal(commercialCompletionCSelections.length, 0);
  assert.equal(commercialCompletionCSelections.filter((item) => item.tier === "A").length, 0);
  assert.equal(commercialCompletionCSelections.filter((item) => item.tier === "B").length, 0);

  const values = (input: unknown): string[] => {
    if (typeof input === "string") return [input];
    if (Array.isArray(input)) return input.flatMap(values);
    if (input && typeof input === "object") return Object.values(input).flatMap(values);
    return [];
  };
  const selectedIds = new Set(commercialCompletionCSelections.map((item) => `product:racks:${item.slug}`));
  const pages = contentRepository.listPublished().filter(({ entity, version }) => selectedIds.has(entity.id) && ["pt-BR", "es", "ko"].includes(version.locale));
  const allPaths = new Set(contentRepository.listPublished().map(({ version }) => version.publicPath));
  assert.equal(pages.length, 0);
  assert.equal(new Set(pages.map(({ version }) => version.publicPath)).size, 0);
  assert.equal(new Set(pages.map(({ version }) => version.title)).size, 0);
  assert.equal(new Set(pages.map(({ version }) => version.h1)).size, 0);

  for (const content of pages) {
    const { entity, version } = content;
    const visible = values([version.title,version.description,version.h1,version.body,version.faq,version.images.map(({alt,caption})=>[alt,caption])]).join(" ");
    const count = values([version.body,version.faq]).join(" ").split(/\s+/u).filter(Boolean).length;
    assert.equal(version.reviewStatus,"approved");
    assert.equal(version.publishStatus,"published");
    assert.equal(version.canonicalData.mode,"self");
    assert.notEqual(version.canonicalData.noindex,true);
    assert.ok(version.body.some((block)=>block.data?.component === "quick-answer"), `${version.publicPath}: quick answer`);
    assert.ok(version.body.some((block)=>block.data?.component === "definition"), `${version.publicPath}: definition`);
    assert.ok(version.body.filter((block)=>block.type === "specifications").length >= 2, `${version.publicPath}: tables`);
    assert.ok(version.body.some((block)=>block.type === "features"), `${version.publicPath}: checklist`);
    assert.equal(version.faq.length,5);
    assert.ok(version.author && version.reviewedBy && version.updatedAt);
    assert.equal(version.images.length,3);
    for (const image of version.images) {
      assert.ok(existsSync(join(process.cwd(),"public",image.src.replace(/^\//,""))), `${version.publicPath}: ${image.src}`);
      assert.ok(image.alt.length > 20 && image.caption && image.caption.length > 20, `${version.publicPath}: localized media text`);
    }
    for (const link of version.internalLinks) assert.ok(contentRepository.getPublishedVersion(link.targetContentId,version.locale), `${version.publicPath}: ${link.targetContentId}`);
    assert.doesNotMatch(visible,/\b(?:SEO|GEO|AIO|AI Search|keyword optimization|ranking optimization|classificação interna|clasificación interna|completion tier|completion score)\b/i, `${version.publicPath}: internal terminology`);
    if (version.locale === "ko") assert.ok(count >= 1000 && count <= 1500, `${version.publicPath}: ${count}`);
    else assert.ok(count >= 1000 && count <= 1500, `${version.publicPath}: ${count}`);

    const metadata = buildLocalizedMetadata(content,contentRepository,siteUrl,"PowerBaseFit");
    assert.equal(metadata.alternates?.canonical,`${siteUrl}${version.publicPath}`);
    assert.equal(metadata.alternates?.languages?.[version.locale],`${siteUrl}${version.publicPath}`);
    assert.equal(metadata.alternates?.languages?.en,`${siteUrl}${entity.versions.en?.publicPath}`);
    assert.equal(metadata.alternates?.languages?.["x-default"],metadata.alternates?.languages?.en);
    for (const alternate of Object.values(metadata.alternates?.languages ?? {})) if (typeof alternate === "string") assert.ok(allPaths.has(new URL(alternate).pathname), `${version.publicPath}: ${alternate}`);
    const graph = buildLocalizedSchemaGraph(content,siteUrl);
    assert.ok(hasPrimaryNode(graph, "Thing", version.locale));
    assert.ok(graph.some((node)=>node["@type"] === "FAQPage" && node.inLanguage === version.locale));
    assert.ok(graph.some((node)=>node["@type"] === "BreadcrumbList" && node.inLanguage === version.locale));
    for (const locale of ["en","pt-BR","es","de","fr","vi","sv","it","ko"] as const) {
      assert.equal(resolveLanguageSwitchTarget(entity.id,locale,contentRepository),entity.versions[locale]?.publicPath,`${version.publicPath}: switch ${locale}`);
    }
  }

  const fiveGrams = (version: LocalizedContentVersion) => {
    const words = values([version.body,version.faq]).join(" ").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").split(/\s+/u).filter(Boolean);
    return new Set(words.slice(0,-4).map((_,index)=>words.slice(index,index+5).join(" ")));
  };
  for (const locale of ["pt-BR","es","ko"] as const) {
    const localized = pages.filter(({version})=>version.locale === locale);
    for (let left=0;left<localized.length;left+=1) for (let right=left+1;right<localized.length;right+=1) {
      const a=fiveGrams(localized[left].version), b=fiveGrams(localized[right].version);
      const intersection=[...a].filter((gram)=>b.has(gram)).length;
      const similarity=intersection/new Set([...a,...b]).size;
      assert.ok(similarity < 0.65,`${localized[left].version.publicPath} / ${localized[right].version.publicPath}: ${similarity}`);
    }
  }

  assert.equal(contentRepository.getEntity("product:racks:multi-jungle-training-system"), undefined, "retired rack entity");
  const excluded = [
    "product:accessories:six-side-cable-handle","product:accessories:tetragonal-cable-handle","product:accessories:v-handle-attachments","product:accessories:straight-bar-cable-attachments","product:accessories:triceps-rope-handles",
    "product:accessories:tpe-yoga-mat","product:accessories:vipr-training-tube","product:accessories:yoga-ball","product:accessories:bosu-ball","product:accessories:aerobic-step","product:accessories:compact-aerobic-step"
  ];
  for (const id of excluded) {
    const entity=contentRepository.getEntity(id);
    assert.ok(entity);
    for (const locale of ["pt-BR","es","ko"] as const) assert.equal(entity.versions[locale],undefined,`${id}: ${locale} must remain excluded`);
    for (const locale of ["de","fr","vi","sv","it"] as const) assert.equal(entity.versions[locale]?.publishStatus,"published",`${id}: preserve ${locale}`);
  }

  const sitemapPaths=new Set(sitemap().map((entry)=>new URL(entry.url).pathname));
  for (const {version} of pages) assert.ok(sitemapPaths.has(version.publicPath),`${version.publicPath}: sitemap`);
});

test("legacy redirects land on published pages without hiding live routes or chaining", () => {
  const matches = (source: string, path: string) => {
    const branchSuffix = "/:path*";
    if (!source.endsWith(branchSuffix)) return path === source;
    const branch = source.slice(0, -branchSuffix.length);
    return path === branch || path.startsWith(`${branch}/`);
  };
  const sources = new Set<string>();
  const published = contentRepository.listPublished();
  for (const { source, destination, permanent } of legacyRedirects) {
    assert.equal(permanent, true, source);
    assert.ok(!sources.has(source), source);
    sources.add(source);

    const request = decideLocaleRequest(destination);
    assert.equal(request.action, "pass", destination);
    if (request.action !== "pass") continue;
    const target = contentRepository.resolvePublishedPath(request.internalLocale as InternalLocale, destination);
    assert.ok(target, destination);
    assert.equal(target.version.publicPath, destination);
    assert.ok(!isRetiredRacksBenchesEntity(target.entity), destination);
    assert.ok(!legacyRedirects.some((rule) => matches(rule.source, destination)), destination);
    assert.ok(!published.some(({ version }) => matches(source, version.publicPath)), source);
  }
});

test("legacy exhibition image URLs redirect permanently to existing AVIF files", () => {
  assert.equal(legacyAssetRedirects.filter(({ source }) => !source.endsWith("/")).length, 3);
  for (const { source, destination, permanent } of legacyAssetRedirects) {
    assert.match(source, /\.avif-\d+\/?$/);
    assert.equal(destination, source.replace(/-\d+\/?$/, ""));
    assert.equal(permanent, true);
    assert.ok(existsSync(`public${destination}`), destination);
  }
});

test("arabic homepage is indexable and in the home hreflang cluster", () => {
  const content = contentRepository.getPublishedVersion("home", "ar");
  assert.ok(content);
  assert.equal(content.version.publicPath, "/ar");
  assert.equal(content.version.publishStatus, "published");
  assert.equal(content.version.canonicalData.mode, "self");
  assert.notEqual(content.version.canonicalData.noindex, true);
  const entries = sitemap();
  const arabicHome = entries.find((entry) => new URL(entry.url).pathname === "/ar");
  const englishHome = entries.find((entry) => new URL(entry.url).pathname === "/");
  assert.ok(arabicHome, "sitemap contains /ar");
  assert.ok(englishHome, "sitemap contains English home");
  const expected = {
    ar: `${siteUrl}/ar`,
    en: siteUrl,
    "pt-BR": `${siteUrl}/pt`,
    es: `${siteUrl}/es`,
    de: `${siteUrl}/de`,
    fr: `${siteUrl}/fr`,
    vi: `${siteUrl}/vi`,
    sv: `${siteUrl}/sv`,
    it: `${siteUrl}/it`,
    ko: `${siteUrl}/ko`,
    id: `${siteUrl}/id`,
    pl: `${siteUrl}/pl`,
    nl: `${siteUrl}/nl`,
    "x-default": siteUrl
  };
  assert.deepEqual(arabicHome?.alternates?.languages, expected);
  assert.deepEqual(englishHome?.alternates?.languages, expected);
  assert.equal(arabicHome?.alternates?.languages?.["x-default"], arabicHome?.alternates?.languages?.en);
});


test("structured data: no Product item without offers, review or aggregateRating (Google Product snippet rule)", () => {
  let checked = 0;
  for (const version of contentRepository.listPublished()) {
    const graph = buildLocalizedSchemaGraph(version, siteUrl);
    for (const node of graph) {
      if (node["@type"] === "Product") {
        assert.ok(node.offers || node.review || node.aggregateRating, `${version.version.publicPath}: bare Product node`);
      }
    }
    checked += 1;
  }
  assert.ok(checked > 100);
});

test("sea freight guide publishes one complete article and FAQ per language", () => {
  const guides = contentRepository.listPublished().filter(({ entity }) => entity.id === seaFreightGuideId);
  assert.equal(guides.length, 13);
  const entries = new Map(sitemap().map(entry => [entry.url, entry]));
  const english = `${configuredSiteUrl}/resources/${seaFreightGuideId}`;
  for (const guide of guides) {
    const { version } = guide;
    const url = sitemapPageUrl(version.publicPath, configuredSiteUrl);
    const languages = entries.get(url)?.alternates?.languages;
    assert.equal(languages?.["x-default"], english, version.publicPath);
    assert.equal(Object.keys(languages ?? {}).length, 14);
    assert.equal(version.canonicalData.mode, "self");
    assert.deepEqual(version.body.filter(block => block.type === "gallery").map(block => block.data?.image), [0, 1, 2, 3]);
    assert.equal(version.images.length, 4);
    assert.ok(version.images.every(image => image.alt && image.caption && existsSync(join("public", image.src))));
    assert.equal(version.body.filter(block => block.type === "specifications").length, 3);
    const graph = buildLocalizedSchemaGraph(guide, configuredSiteUrl);
    assert.ok(graph.some(node => node["@type"] === "BlogPosting"));
    const faqs = graph.filter(node => node["@type"] === "FAQPage");
    assert.equal(faqs.length, 1);
    assert.ok(Array.isArray(faqs[0].mainEntity) && faqs[0].mainEntity.length === 6);
  }
});
