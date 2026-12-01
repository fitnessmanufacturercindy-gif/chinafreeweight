import { isPublishedVersion, type ContentManifest, type LocalizedContentVersion } from "../../lib/content/types";

const title = "أدلة شراء الأوزان الحرة للمشترين التجاريين";
const publishedAt = "2026-11-30T00:00:00.000Z";
const publicPath = "/ar/blog";

const arabicBlogIndex: LocalizedContentVersion = {
  locale: "ar",
  translationStatus: "localized",
  reviewStatus: "approved",
  publishStatus: "published",
  slug: "blog",
  publicPath,
  title: `${title} | PowerBaseFit`,
  h1: title,
  description: "أدلة للمستوردين والموزعين ومشغّلي الصالات التجارية حول اختيار الأوزان الحرة، ومراجعة المواصفات، وتقييم المورّدين، وتجهيز طلبات عروض الأسعار.",
  body: [],
  faq: [],
  schemaData: {
    breadcrumbs: [{ name: "الرئيسية", path: "/ar" }, { name: "أدلة الشراء", path: publicPath }],
    extra: { eyebrow: "مكتبة أدلة الشراء", contactPath: "/contact" }
  },
  images: [],
  internalLinks: [],
  canonicalData: { mode: "self" },
  hreflangData: { include: true },
  updatedAt: publishedAt,
  publishedAt,
  version: 1
};

export function withArabicBlogIndex(manifest: ContentManifest): ContentManifest {
  const indexIsPublished = isPublishedVersion(arabicBlogIndex);
  return {
    ...manifest,
    entities: manifest.entities.map((entity) => {
      if (entity.id === "blog-index") {
        return { ...entity, versions: { ...entity.versions, ar: arabicBlogIndex } };
      }
      const ar = entity.versions.ar;
      if (!ar || !indexIsPublished) return entity;
      if (entity.id === "home") {
        return {
          ...entity,
          versions: {
            ...entity.versions,
            ar: { ...ar, internalLinks: [...ar.internalLinks, { targetContentId: "blog-index", label: "أدلة شراء الأوزان الحرة" }] }
          }
        };
      }
      if (entity.type !== "blog" || !ar.schemaData.breadcrumbs?.some(({ path }) => path === "/resources")) return entity;
      const breadcrumbs = ar.schemaData.breadcrumbs.map((crumb) => crumb.path === "/resources" ? { ...crumb, path: publicPath } : crumb);
      return { ...entity, versions: { ...entity.versions, ar: { ...ar, schemaData: { ...ar.schemaData, breadcrumbs } } } };
    })
  };
}
