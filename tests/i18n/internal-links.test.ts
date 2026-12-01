import assert from "node:assert/strict";
import test from "node:test";
import { dumbbellProducts } from "../../app/products/dumbbells/productData";
import {
  categoryProductLinks,
  englishBlogPath,
  groupedBlogPosts,
  nextSiblingProducts,
  projectLinks,
  relatedProductLinks,
  resolveBlogLinks
} from "../../lib/content/internal-links";
import { contentRepository, createContentRepository } from "../../lib/content/repository";

test("cyclic related products give each product four distinct sibling sources", () => {
  for (const size of [0, 1, 4, 5, 6, 31]) {
    const items = Array.from({ length: size }, (_, index) => String(index));
    const inbound = new Map(items.map((item) => [item, 0]));
    for (const [index, item] of items.entries()) {
      const siblings = nextSiblingProducts(items, item, (id) => id);
      assert.deepEqual(siblings, Array.from({ length: Math.min(4, size - 1) }, (_, offset) =>
        items[(index + offset + 1) % size]
      ));
      for (const sibling of siblings) inbound.set(sibling, inbound.get(sibling)! + 1);
    }
    for (const count of inbound.values()) assert.equal(count, Math.min(4, size - 1));
    assert.deepEqual(nextSiblingProducts(items, "missing", (id) => id), []);
  }
});

test("localized category lists include every published product in English catalog order", () => {
  const categories = contentRepository.listPublished({ type: "product_category" });
  for (const category of categories) {
    if (category.version.locale === "en" || category.entity.id === "products-hub") continue;
    const { locale } = category.version;
    const englishCategory = category.entity.versions.en!.publicPath;
    const products = contentRepository.listPublished({ locale, type: "product" })
      .filter(({ entity }) => entity.versions.en?.publicPath.startsWith(`${englishCategory}/`));
    const links = categoryProductLinks(category);
    assert.deepEqual(new Set(links.map(({ href, label }) => `${href} ${label}`)), new Set(
      products.map(({ version }) => `${version.publicPath} ${version.h1}`)
    ));
    const inbound = new Map(links.map(({ href }) => [href, 0]));
    for (const product of products) {
      for (const { href } of relatedProductLinks(product)) inbound.set(href, inbound.get(href)! + 1);
    }
    for (const count of inbound.values()) assert.equal(count, Math.min(4, products.length - 1));
  }

  const category = contentRepository.getPublishedVersion("dumbbells-category", "fr")!;
  const frenchSlugs = categoryProductLinks(category).map(({ href }) =>
    contentRepository.resolvePublishedPath("fr", href)!.entity.versions.en!.slug);
  const catalogSlugs = dumbbellProducts.map(({ slug }) => slug);
  assert.deepEqual(frenchSlugs, catalogSlugs.filter((slug) => frenchSlugs.includes(slug)));
});

test("mapped blog links use published targets in the same language and fall back to categories", () => {
  const source = "/resources/olympic-barbell-maintenance-cleaning-guide";
  const french = resolveBlogLinks(source, "fr");
  assert.ok(french.guides.length > 0);
  assert.ok(french.products.some(({ href }) => contentRepository.resolvePublishedPath("fr", href)?.entity.type === "product"));
  assert.ok(french.products.some(({ href }) => contentRepository.resolvePublishedPath("fr", href)?.entity.type === "product_category"));
  for (const { href, label } of [...french.guides, ...french.products]) {
    assert.equal(contentRepository.resolvePublishedPath("fr", href)?.version.h1, label);
  }

  const cablePost = "/resources/custom-logo-cable-attachments-private-label-guide";
  const english = resolveBlogLinks(cablePost, "en");
  assert.ok(english.products.some(({ href }) => href.startsWith("/products/gym-accessories/")));
  const draftTargets = createContentRepository({
    schemaVersion: 1,
    entities: contentRepository.listPublished({ locale: "en" })
      .map(({ entity }) => {
        const french = entity.versions.fr;
        if (!french || (entity.type !== "product" && entity.type !== "blog")) return entity;
        return { ...entity, versions: { ...entity.versions, fr: { ...french, publishStatus: "draft" } } };
      })
  });
  const fallback = resolveBlogLinks(cablePost, "fr", draftTargets);
  assert.deepEqual(fallback.guides, []);
  assert.deepEqual(fallback.products.map(({ href }) => href), [
    contentRepository.getPublishedVersion("gym-accessories-category", "fr")!.version.publicPath
  ]);
  assert.deepEqual(resolveBlogLinks(undefined, "fr"), { guides: [], products: [] });
});

test("localized indexes group every published post and include unpaired posts", () => {
  for (const { version: index } of contentRepository.listPublished({ type: "blog_index" })) {
    if (index.locale === "en") continue;
    const groups = groupedBlogPosts(index.locale);
    const posts = contentRepository.listPublished({ locale: index.locale, type: "blog" });
    assert.equal([...groups.values()].flat().length, posts.length);
    assert.deepEqual(new Set([...groups.values()].flat().map(({ entity }) => entity.id)),
      new Set(posts.map(({ entity }) => entity.id)));
    for (const group of groups.values()) {
      const dates = group.map(({ version }) => Date.parse(version.publishedAt!));
      assert.deepEqual(dates, [...dates].sort((a, b) => b - a));
    }
  }
  const uncategorizedSpanish = groupedBlogPosts("es").get("");
  assert.ok(uncategorizedSpanish?.some(({ entity }) => !englishBlogPath(entity)));
  const olympic = uncategorizedSpanish?.find(({ entity }) => entity.id === "olympic-vs-standard-guide");
  assert.ok(olympic);
  assert.equal(englishBlogPath(olympic.entity), "/resources/olympic-vs-standard-weight-plates");
  assert.ok(resolveBlogLinks(olympic.entity, "es").guides.length > 0);
});

test("every published unpaired post exchanges topical guides in its own locale", () => {
  const posts = contentRepository.listPublished({ type: "blog" })
    .filter(({ entity }) => !englishBlogPath(entity));
  assert.ok(posts.length > 0);
  for (const { entity, version } of posts) {
    const { locale, publicPath, h1 } = version;
    const guides = resolveBlogLinks(entity, locale).guides;
    assert.ok(guides.length >= 3 && guides.length <= 7, publicPath);
    assert.equal(new Set(guides.map(({ href }) => href)).size, guides.length, publicPath);
    for (const { href, label } of guides) {
      const target = contentRepository.resolvePublishedPath(locale, href);
      assert.equal(target?.entity.type, "blog", href);
      assert.equal(target?.version.h1, label);
      assert.ok(resolveBlogLinks(target!.entity, locale).guides.some(
        (link) => link.href === publicPath && link.label === h1
      ), href);
    }
  }
});

test("reciprocal guide links respect the publication gate in both directions", () => {
  const post = contentRepository.getPublishedVersion("moq-guide", "pt-BR")!;
  const guidePath = "/resources/free-weight-moq-mixed-sku-order-guide";
  const guide = contentRepository.resolvePublishedPath("en", guidePath)!;
  const unpublished = createContentRepository({
    schemaVersion: 1,
    entities: [post.entity, guide.entity].map((entity) => ({
      ...entity,
      versions: {
        ...entity.versions,
        "pt-BR": { ...entity.versions["pt-BR"]!, publishedAt: "2099-01-01" }
      }
    }))
  });
  assert.deepEqual(resolveBlogLinks(post.entity, "pt-BR", unpublished).guides, []);
  assert.deepEqual(resolveBlogLinks(guidePath, "pt-BR", unpublished).guides, []);
});

test("Arabic supplemental guide links resolve only on Arabic posts", () => {
  const source = "/resources/exw-fob-cif-ddp-free-weight-import-guide";
  const target = "/resources/tt-vs-letter-of-credit-free-weight-order-guide";
  const englishTarget = contentRepository.resolvePublishedPath("en", target)!;
  const arabicTarget = contentRepository.getPublishedVersion(englishTarget.entity.id, "ar")!;
  assert.ok(resolveBlogLinks(source, "ar").guides.some(({ href, label }) =>
    href === arabicTarget.version.publicPath && label === arabicTarget.version.h1
  ));
  assert.ok(resolveBlogLinks(source, "en").guides.every(({ href }) => href !== target));
});

test("localized project hubs and case studies link to each other", () => {
  for (const hub of contentRepository.listPublished({ type: "projects" })) {
    const { locale, publicPath, h1 } = hub.version;
    const cases = contentRepository.listPublished({ locale, type: "case" });
    assert.deepEqual(projectLinks(hub), cases.map(({ version }) => ({
      href: version.publicPath, label: version.h1
    })));
    for (const project of cases) {
      assert.deepEqual(projectLinks(project), [{ href: publicPath, label: h1 }]);
    }
  }
});
