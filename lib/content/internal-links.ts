import blogLinkMap from "../../content/seo/blog-link-map.json";
import { dumbbellProducts } from "../../app/products/dumbbells/productData";
import { gymAccessoryProducts } from "../../app/products/gym-accessories/productData";
import { weightPlateProducts } from "../../app/products/weight-plates/productData";
import { getPostBySlug } from "../../app/resources/blogData";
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
const blogMap = new Map(blogLinkMap.map((row) => [row.en_path, row]));

// These existing English resource pages are file-backed and have no manifest entity.
const standaloneEnglishGuides = new Set([
  "/resources/do-dumbbells-help-with-bone-density",
  "/resources/why-is-it-called-a-dumbbell",
  "/resources/can-i-build-muscle-with-only-dumbbells"
]);

export type InternalLink = { href: string; label: string };

function asLink({ version }: PublishedContent): InternalLink {
  return { href: version.publicPath, label: version.h1 };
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
  return listCategoryProducts(version.locale, version.publicPath).map(asLink);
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
  englishPath: string | undefined,
  locale: InternalLocale,
  repository: ContentRepository = contentRepository
): { guides: InternalLink[]; products: InternalLink[] } {
  const row = englishPath ? blogMap.get(englishPath) : undefined;
  if (!row) return { guides: [], products: [] };

  function resolve(path: string, type: ContentType): InternalLink[] {
    if (locale === "en" && type === "product") {
      const label = englishProducts.get(path);
      return label ? [{ href: path, label }] : [];
    }
    const english = repository.resolvePublishedPath("en", path);
    if (english) {
      if (english.entity.type !== type) return [];
      const target = repository.getPublishedVersion(english.entity.id, locale);
      return target ? [asLink(target)] : [];
    }
    if (locale !== "en" || type !== "blog" || !standaloneEnglishGuides.has(path)) return [];
    const label = getPostBySlug(path.slice("/resources/".length))?.title;
    return label ? [{ href: path, label }] : [];
  }

  const guides = row.related_guide_slugs.flatMap((slug) => {
    const path = `/resources/${slug}`;
    return path === englishPath ? [] : resolve(path, "blog");
  });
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
