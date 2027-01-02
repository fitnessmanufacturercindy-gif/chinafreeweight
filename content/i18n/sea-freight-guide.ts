import type { InternalLocale } from "../../i18n/locale-registry";
import type { ContentEntity, ContentManifest, LocalizedContentVersion } from "../../lib/content/types";
import { copies } from "./sea-freight-guide-copy";

export type SeaFreightCopy = {
  locale: InternalLocale;
  path: string;
  title: string;
  description: string;
  h1: string;
  keyword: string;
  blocks: Array<{ heading?: string; markdown?: string; component?: string; image?: number }>;
  faq: Array<{ question: string; answer: string }>;
  images: Array<{ src: string; alt: string; caption: string }>;
};

const entityId = "weight-plate-dumbbell-palletizing-sea-freight-loading-guide";
const publishedAt = "2027-01-02T00:00:00.000Z";

function imagesFor(copy: SeaFreightCopy) {
  return copy.images.map((image, index) => ({
    ...image, id: `${entityId}-${copy.locale}-${index}`, width: 1200, height: 675,
  }));
}

function versionFor(copy: SeaFreightCopy, manifest: ContentManifest): LocalizedContentVersion {
  const { locale, path, title, description, h1, keyword } = copy;
  const library = manifest.entities.find(({ id }) => id === "blog-index")?.versions[locale];
  const home = manifest.entities.find(({ id }) => id === "home")?.versions[locale];
  const author = { id: "powerbasefit", name: "PowerBaseFit", kind: "Organization" as const };
  const internalLinks = copy.blocks.flatMap(({ markdown }) =>
    Array.from((markdown ?? "").matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)).flatMap(([, label, href]) => {
      const target = manifest.entities.find(({ versions }) => versions[locale]?.publicPath === href);
      return target?.versions[locale]?.publishStatus === "published" ? [{ targetContentId: target.id, label }] : [];
    })
  );
  return {
    locale, title, description, h1, publicPath: path, slug: path.split("/").at(-1)!,
    translationStatus: locale === "en" ? "published" : "localized",
    reviewStatus: "approved", publishStatus: "published",
    body: copy.blocks.map(({ heading, ...data }, index) => ({
      id: `${entityId}-${index}`, type: data.image !== undefined ? "gallery"
        : data.markdown?.includes("|---") ? "specifications"
        : data.markdown?.includes("\n- ") ? "features" : "custom",
      heading, data,
    })),
    faq: copy.faq.map((item, index) => ({ ...item, id: `${entityId}-faq-${index + 1}` })),
    author, reviewedBy: author, internalLinks, images: imagesFor(copy),
    schemaData: {
      category: keyword,
      breadcrumbs: [
        { name: home?.h1 ?? "PowerBaseFit", path: home?.publicPath ?? "/" },
        { name: library?.h1 ?? "Resources", path: library?.publicPath ?? "/resources" },
        { name: h1, path },
      ],
      extra: { primaryKeyword: keyword, orderedArticle: true },
    },
    canonicalData: { mode: "self" }, hreflangData: { include: true },
    publishedAt, updatedAt: publishedAt, version: 1,
  };
}

export function withSeaFreightGuide(manifest: ContentManifest): ContentManifest {
  if (manifest.entities.some(({ id }) => id === entityId)) throw new Error(`Duplicate content entity: ${entityId}`);
  const entity: ContentEntity = {
    id: entityId, type: "blog", defaultLocale: "en",
    versions: Object.fromEntries(copies.map(copy => [copy.locale, versionFor(copy, manifest)])),
  };
  return { ...manifest, entities: [...manifest.entities, entity] };
}

const english = copies.find(copy => copy.locale === "en")!;
const images = imagesFor(english);
export const seaFreightPost = {
  slug: entityId, author: "PowerBaseFit", title: english.h1, seoTitle: english.title, metaDescription: english.description,
  primaryKeyword: english.keyword,
  secondaryKeywords: ["dumbbell export pallet", "container loading weight plates", "PET strapping export cartons", "plywood pallet free weights", "container weight distribution", "VGM container loading photos"],
  searchIntent: "Plan packing, palletizing and container loading for heavy free weights",
  content: english.blocks.map(({ heading, markdown, component, image }) => {
    if (image !== undefined) return `![${images[image].alt}](${images[image].src})`;
    const body = component === "faq"
      ? english.faq.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n")
      : markdown;
    return heading ? `## ${heading}\n\n${body}` : body;
  }).join("\n\n"),
  excerpt: english.description,
  coverImage: images[0].src, coverAlt: images[0].alt, coverWidth: 1200, coverHeight: 675,
  inlineCover: images[0], articleImages: images.slice(1), publishedAt, updatedAt: publishedAt,
};
