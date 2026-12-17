import unpairedLocalePosts from "../../content/seo/unpaired-locale-posts.json";
import { isSitemapContentEligible } from "../seo/sitemap-eligibility";
import blogLinkMap from "../../content/seo/blog-link-map.json";
import { dumbbellProducts } from "../../app/products/dumbbells/productData";
import { gymAccessoryProducts } from "../../app/products/gym-accessories/productData";
import { weightPlateProducts } from "../../app/products/weight-plates/productData";
import { getPostBySlug } from "../../app/resources/blogData";
import { getBumperOverride } from "../../content/i18n/rubber-competition-bumper";
import type { InternalLocale } from "../../i18n/locale-registry";
import { contentRepository, type ContentRepository } from "./repository";
import type { ContentEntity, ContentType, PublishedContent } from "./types";

const productPaths = [
  ...dumbbellProducts.map(({ slug, name }) => [`/products/dumbbells/${slug}`, name] as const),
  ...weightPlateProducts.map(({ slug, name }) => [`/products/weight-plates/${slug}`, name] as const),
  ...gymAccessoryProducts.map(({ slug, name }) => [`/products/gym-accessories/${slug}`, name] as const)
];
const englishProducts = new Map<string, string>(productPaths);
const productOrder = new Map<string, number>(productPaths.map(([path], index) => [path, index]));
const unpairedGuides = new Map(Object.entries(unpairedLocalePosts));
const unpairedPostsByGuide = new Map<string, string[]>();
for (const [id, slugs] of unpairedGuides) {
  for (const slug of slugs) {
    const path = `/resources/${slug}`;
    const ids = unpairedPostsByGuide.get(path) ?? [];
    ids.push(id);
    unpairedPostsByGuide.set(path, ids);
  }
}

const blogMap = new Map(blogLinkMap.map((row) => [row.en_path, row]));

// These existing English resource pages are file-backed and have no manifest entity.
const standaloneEnglishGuides = new Set([
  "/resources/do-dumbbells-help-with-bone-density",
  "/resources/why-is-it-called-a-dumbbell",
  "/resources/can-i-build-muscle-with-only-dumbbells"
]);

export type InternalLink = { href: string; label: string; description?: string };

function asLink({ version }: PublishedContent): InternalLink {
  return { href: version.publicPath, label: version.h1 };
}

export function projectLinks(
  { entity, version }: PublishedContent,
  repository: ContentRepository = contentRepository
): InternalLink[] {
  let targets: PublishedContent[];
  if (entity.type === "projects") {
    targets = repository.listPublished({ locale: version.locale, type: "case" });
  } else if (entity.type === "case" || entity.type === "factory" || entity.type === "oem") {
    targets = repository.listPublished({ locale: version.locale, type: "projects" });
  } else {
    return [];
  }
  return targets.filter((target) => isSitemapContentEligible(target, repository)).map(asLink);
}

export function nextSiblingProducts<T>(
  items: readonly T[],
  current: string,
  key: (item: T) => string
): T[] {
  const index = items.findIndex((item) => key(item) === current);
  if (index < 0) return [];
  return Array.from({ length: Math.min(4, items.length - 1) }, (_, offset) =>
    items[(index + offset + 1) % items.length]
  );
}

function productCategoryPath({ entity, version }: PublishedContent, repository: ContentRepository) {
  const parent = version.schemaData.breadcrumbs?.at(-2)?.path;
  const hub = repository.getPublishedVersion("products-hub", version.locale)?.version.publicPath;
  if (!parent || parent !== hub) return parent;

  // Some Korean product breadcrumbs point at the catalog hub. Their English
  // product paths still identify the existing category without changing breadcrumbs.
  const englishPath = entity.versions.en?.publicPath;
  if (!englishPath) return parent;
  const englishCategoryPath = englishPath.slice(0, englishPath.lastIndexOf("/"));
  const englishCategory = repository.resolvePublishedPath("en", englishCategoryPath);
  return englishCategory && repository.getPublishedVersion(englishCategory.entity.id, version.locale)?.version.publicPath;
}

export function listCategoryProducts(
  locale: InternalLocale,
  categoryPath: string,
  repository: ContentRepository = contentRepository
): PublishedContent[] {
  const rank = ({ entity }: PublishedContent) =>
    productOrder.get(entity.versions.en?.publicPath ?? "") ?? Infinity;
  return repository.listPublished({ locale, type: "product" })
    .filter((product) => productCategoryPath(product, repository) === categoryPath)
    .sort((a, b) => rank(a) - rank(b));
}

export function categoryProductLinks({ version }: PublishedContent): InternalLink[] {
  return listCategoryProducts(version.locale, version.publicPath).map((product) => {
    const link = asLink(product);
    const description = getBumperOverride(product.entity.versions.en?.publicPath, version.locale)?.categorySummary;
    return description ? { ...link, description } : link;
  });
}

export function relatedProductLinks(product: PublishedContent): InternalLink[] {
  const { version } = product;
  const category = productCategoryPath(product, contentRepository);
  if (!category) return [];
  return nextSiblingProducts(
    listCategoryProducts(version.locale, category), version.publicPath, (item) => item.version.publicPath
  ).map(asLink);
}

export function englishBlogPath(entity: ContentEntity): string | undefined {
  const path = entity.versions.en?.publicPath;
  return path?.startsWith("/resources/") ? path : undefined;
}

export function resolveBlogLinks(
  source: string | ContentEntity | undefined,
  locale: InternalLocale,
  repository: ContentRepository = contentRepository
): { guides: InternalLink[]; products: InternalLink[] } {
  const englishPath = typeof source === "string" ? source : source && englishBlogPath(source);
  const row = englishPath ? blogMap.get(englishPath) : undefined;
  // Keep curated locale links when a translation gains an English page without its own map entry.
  const supplementalGuideSlugs = !row && locale !== "en" && source && typeof source !== "string"
    ? unpairedGuides.get(source.id)
    : undefined;

  function resolve(path: string, type: ContentType): InternalLink[] {
    if (locale === "en" && type === "product") {
      const label = englishProducts.get(path);
      return label ? [{ href: path, label }] : [];
    }
    const english = repository.resolvePublishedPath("en", path);
    if (english) {
      if (english.entity.type !== type) return [];
      const target = repository.getPublishedVersion(english.entity.id, locale);
      return target && isSitemapContentEligible(target, repository) ? [asLink(target)] : [];
    }
    if (locale !== "en" || type !== "blog" || !standaloneEnglishGuides.has(path)) return [];
    const label = getPostBySlug(path.slice("/resources/".length))?.title;
    return label ? [{ href: path, label }] : [];
  }

  const localizedPosts = (englishPath ? unpairedPostsByGuide.get(englishPath) ?? [] : []).flatMap((id) => {
    const post = repository.getPublishedVersion(id, locale);
    return post?.entity.type === "blog" && !blogMap.has(englishBlogPath(post.entity) ?? "") &&
      isSitemapContentEligible(post, repository) ? [asLink(post)] : [];
  });
  const guideSlugs = supplementalGuideSlugs ?? [
    ...(row?.related_guide_slugs ?? []),
    ...(locale === "ar" ? row?.arabic_related_guide_slugs ?? [] : [])
  ];
  const mappedGuides = guideSlugs.flatMap((slug) => {
    const path = `/resources/${slug}`;
    return path === englishPath ? [] : resolve(path, "blog");
  });
  const guides = [...mappedGuides, ...localizedPosts].slice(0, 7);
  if (!row) return { guides, products: [] };

  const products = row.related_product_paths.flatMap((path) => resolve(path, "product"));
  if (row.cluster === "olympic-barbell" || !row.related_product_paths.length ||
      products.length < row.related_product_paths.length) {
    products.push(...row.category_fallback_paths.flatMap((path) => resolve(path, "product_category")));
  }

  return { guides, products: [...new Map(products.map((link) => [link.href, link])).values()] };
}

export function groupedBlogPosts(locale: InternalLocale): Map<string, PublishedContent[]> {
  const groups = new Map<string, PublishedContent[]>();
  for (const post of contentRepository.listPublished({ locale, type: "blog" })) {
    const cluster = blogMap.get(englishBlogPath(post.entity) ?? "")?.cluster ?? "";
    const group = groups.get(cluster) ?? [];
    group.push(post);
    groups.set(cluster, group);
  }
  for (const posts of groups.values()) {
    posts.sort((a, b) => Date.parse(b.version.publishedAt!) - Date.parse(a.version.publishedAt!));
  }
  return groups;
}
