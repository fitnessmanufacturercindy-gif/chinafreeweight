import type { InternalLocale } from "../../i18n/locale-registry";
import type { ContentBlock, ContentEntity, ContentManifest, LocalizedContentVersion, LocalizedImage } from "../../lib/content/types";
import { privateLabelFreeWeightsOemPrimaryCopies } from "./private-label-free-weights-oem-guide-copy-primary";
import { privateLabelFreeWeightsOemEuWestCopies } from "./private-label-free-weights-oem-guide-copy-eu-west";
import { privateLabelFreeWeightsOemEuNorthCopies } from "./private-label-free-weights-oem-guide-copy-eu-north";
import { privateLabelFreeWeightsOemGlobalCopies } from "./private-label-free-weights-oem-guide-copy-global";

type Section = { heading: string; markdown: string };
type Table = { heading: string; intro: string; columns: string[]; rows: string[][] };

export type PrivateLabelOemGuideCopy = {
  locale: InternalLocale;
  path: string;
  title: string;
  description: string;
  h1: string;
  keyword: string;
  home: string;
  library: string;
  eyebrow: string;
  leadHeading: string;
  leadText: string;
  roadmapTable: Table;
  stage1: Section;
  stage2: Section;
  stage3Checks: Section;
  stage3Record: Section;
  stage4Packaging: Section;
  stage4Barcodes: Section;
  stage5: Section;
  stage6: Section;
  launchChecklistTable: Table;
  rfqChecklist: { heading: string; intro: string; items: string[] };
  furtherReading: string;
  faqHeading: string;
  faq: string[][];
  linkHeading: string;
  linkLabels: string[];
  images: Array<{ alt: string; caption: string }>;
  cta: string[];
};

const copies = [
  ...privateLabelFreeWeightsOemPrimaryCopies,
  ...privateLabelFreeWeightsOemEuWestCopies,
  ...privateLabelFreeWeightsOemEuNorthCopies,
  ...privateLabelFreeWeightsOemGlobalCopies,
];
const english = copies.find((copy) => copy.locale === "en")!;
const entityId = "private-label-free-weights-oem-brand-launch-guide";
const publishedAt = "2026-12-18T06:00:00.000Z";
const targets = [
  "dumbbells-category",
  "weight-plates-category",
  "oem-private-label",
  "custom-logo-free-weights",
  "oem-sample-approval-free-weights",
  "custom-free-weight-tooling-ownership-guide",
  "private-label-free-weight-gtin-packaging-guide",
  "free-weight-moq-mixed-sku-order-guide",
];
const englishPaths = [
  "/products/dumbbells",
  "/products/weight-plates",
  "/oem",
  "/resources/custom-logo-options-dumbbells-weight-plates",
  "/resources/oem-free-weight-sample-approval-process",
  "/resources/custom-free-weight-tooling-mold-ownership-guide",
  "/resources/private-label-free-weight-gtin-barcode-guide",
  "/resources/free-weight-moq-mixed-sku-order-guide",
];

const photos = [
  { src: "/assets/resources/cpu-vs-tpu-vs-rubber-dumbbells/a01-4-cpu-tpu-pu-hex-dumbbell-strip.webp", width: 1600, height: 900 },
  { src: "/assets/products/weight-plates/rubber-competition-bumper/custom-logo-bumper-plate-10kg-pink-customer-sample.webp", width: 900, height: 1195 },
  { src: "/assets/resources/free-weight-incoterms/a06-2-packed-cartons-ready-for-exw-fob.webp", width: 1600, height: 900 },
  { src: "/assets/resources/how-to-import-dumbbells-weight-plates-from-china/a02-1-warehouse-orders-ready-for-shipment.webp", width: 1600, height: 900 },
];

function imagesFor(copy: PrivateLabelOemGuideCopy): LocalizedImage[] {
  return photos.map((photo, index) => ({
    id: `${entityId}-${copy.locale.toLowerCase()}-${index}`,
    ...photo,
    ...copy.images[index],
  }));
}

function localizedPath(manifest: ContentManifest | undefined, id: string, locale: InternalLocale, fallback: string) {
  return manifest?.entities.find((entry) => entry.id === id)?.versions[locale]?.publicPath ?? fallback;
}

function linkMarkdown(copy: PrivateLabelOemGuideCopy, manifest?: ContentManifest) {
  const links = targets.map((id, index) => `- [${copy.linkLabels[index]}](${localizedPath(manifest, id, copy.locale, englishPaths[index])})`);
  return [copy.furtherReading, links.join("\n")].join("\n\n");
}

function bodyFor(copy: PrivateLabelOemGuideCopy, manifest?: ContentManifest): ContentBlock[] {
  const section = (id: string, { heading, markdown }: Section): ContentBlock => ({
    id: `${entityId}-${id}`, type: "custom", heading, data: { component: "markdown-section", markdown },
  });
  const table = (id: string, { heading, intro, columns, rows }: Table): ContentBlock => ({
    id: `${entityId}-${id}`, type: "specifications", heading, content: intro, data: { columns, rows },
  });
  return [
    { id: `${entityId}-lead`, type: "rich_text", heading: copy.leadHeading, content: copy.leadText, data: { component: "quick-answer" } },
    table("roadmap", copy.roadmapTable),
    section("stage-1", copy.stage1),
    section("stage-2", copy.stage2),
    section("stage-3-checks", copy.stage3Checks),
    section("stage-3-record", copy.stage3Record),
    section("stage-4-packaging", copy.stage4Packaging),
    section("stage-4-barcodes", copy.stage4Barcodes),
    section("stage-5", copy.stage5),
    section("stage-6", copy.stage6),
    table("launch-checklist", copy.launchChecklistTable),
    { id: `${entityId}-rfq`, type: "features", heading: copy.rfqChecklist.heading, content: copy.rfqChecklist.intro, data: { items: copy.rfqChecklist.items } },
    section("links", { heading: copy.linkHeading, markdown: linkMarkdown(copy, manifest) }),
  ];
}

function versionFor(copy: PrivateLabelOemGuideCopy, manifest: ContentManifest): LocalizedContentVersion {
  const parts = copy.path.split("/").filter(Boolean);
  const homePath = localizedPath(manifest, "home", copy.locale, copy.locale === "en" || copy.locale === "ar" ? "/" : `/${parts[0]}`);
  const libraryFallback = copy.locale === "en" || copy.locale === "ar" ? "/resources" : copy.locale === "sv" ? "/sv/blogg" : `/${parts.slice(0, 2).join("/")}`;
  const libraryPath = localizedPath(manifest, "blog-index", copy.locale, libraryFallback);
  const internalLinks = targets
    .filter((id) => manifest.entities.find((entry) => entry.id === id)?.versions[copy.locale]?.publishStatus === "published")
    .map((id) => ({ targetContentId: id, label: copy.linkLabels[targets.indexOf(id)] }));
  return {
    locale: copy.locale,
    translationStatus: copy.locale === "en" ? "published" : "localized",
    reviewStatus: "approved",
    publishStatus: "published",
    slug: parts.at(-1)!,
    publicPath: copy.path,
    title: copy.title,
    description: copy.description,
    h1: copy.h1,
    body: bodyFor(copy, manifest),
    faq: copy.faq.map(([question, answer], index) => ({ id: `${entityId}-faq-${index + 1}`, question, answer })),
    author: { id: `chinafreeweight-private-label-oem-${copy.locale}`, name: "ChinaFreeWeight Technical Editorial Team", kind: "Organization", role: copy.eyebrow },
    reviewedBy: { id: `chinafreeweight-private-label-oem-review-${copy.locale}`, name: "ChinaFreeWeight Technical Editorial Team", kind: "Organization", role: copy.launchChecklistTable.heading },
    schemaData: {
      category: copy.keyword,
      breadcrumbs: [{ name: copy.home, path: homePath }, { name: copy.library, path: libraryPath }, { name: copy.h1, path: copy.path }],
      extra: { primaryKeyword: copy.keyword, useLocalizedHero: true, eyebrow: copy.eyebrow, contactPath: localizedPath(manifest, "contact", copy.locale, "/contact"), ctaTitle: copy.cta[0], ctaText: copy.cta[1], ctaLabel: copy.cta[2] },
    },
    images: imagesFor(copy),
    internalLinks,
    canonicalData: { mode: "self" },
    hreflangData: { include: true },
    publishedAt,
    updatedAt: publishedAt,
    version: 1,
  };
}

function englishMarkdown() {
  const images = imagesFor(english);
  const inlineImages = new Map([[3, images[1]], [7, images[2]], [8, images[3]]]);
  const blocks = bodyFor(english).map((block, index) => {
    const parts = [`## ${block.heading}`, block.content, block.data?.markdown];
    if (block.type === "specifications") {
      const { columns, rows } = block.data as Pick<Table, "columns" | "rows">;
      parts.push([columns, columns.map(() => "---"), ...rows].map((row) => `| ${row.join(" | ")} |`).join("\n"));
    }
    if (block.type === "features") parts.push(english.rfqChecklist.items.map((item) => `- ${item}`).join("\n"));
    const image = inlineImages.get(index);
    if (image) parts.push(`![${image.alt}](${image.src})`);
    return parts.filter(Boolean).join("\n\n");
  });
  const faq = english.faq.map(([question, answer]) => `### ${question}\n\n${answer}`).join("\n\n");
  const [title, text, contact, oem] = english.cta;
  return [...blocks, `## ${english.faqHeading}`, faq, `## ${title}`, text, `[${contact}](/contact) · [${oem}](/oem)`].join("\n\n");
}

export const privateLabelFreeWeightsOemGuideEnglishPost = {
  entityId,
  publicPath: english.path,
  title: english.title,
  h1: english.h1,
  description: english.description,
  primaryKeyword: english.keyword,
  secondaryKeywords: ["private label dumbbells", "custom weight plates", "China OEM factory", "custom logo bumper plates", "free weight MOQ"],
  searchIntent: "plan a private-label dumbbell and weight plate launch with a China OEM factory from product selection through reorders",
  content: englishMarkdown(),
  images: imagesFor(english),
  publishedAt,
  updatedAt: publishedAt,
};

export function withPrivateLabelFreeWeightsOemGuide(manifest: ContentManifest): ContentManifest {
  if (manifest.entities.some((entity) => entity.id === entityId)) throw new Error(`Duplicate content entity: ${entityId}`);
  const entity: ContentEntity = { id: entityId, type: "blog", defaultLocale: "en", versions: Object.fromEntries(copies.map((copy) => [copy.locale, versionFor(copy, manifest)])) as ContentEntity["versions"] };
  return { ...manifest, entities: [...manifest.entities, entity] };
}
