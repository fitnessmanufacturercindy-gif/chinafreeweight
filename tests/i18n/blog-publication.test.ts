import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sitemap from "../../app/sitemap";
import { GET as blogSitemap } from "../../app/sitemaps/blogs.xml/route";
import { siteUrl } from "../../app/site";
import { contentRepository, createContentRepository } from "../../lib/content/repository";
import { isPublishedVersion, type ContentEntity, type LocalizedContentVersion } from "../../lib/content/types";
import blogSitemapBaseline from "./blog-sitemap-2026-11-29.json";

const release = "2026-12-12";
const releaseTime = Date.parse(release);
const delayedPath = "/id/blog/publication-fixture";
const frenchPath = "/fr/blog/publication-fixture";
const relatedPath = "/fr/blog/related-fixture";
const dayZeroPath = "/pt/blog/day-zero-fixture";
const englishPath = "/resources/how-to-choose-commercial-dumbbells";
const fixtureId = "publication-fixture";

test("publication dates use UTC midnight and honor an explicit offset", () => {
  const version = { publishStatus: "published", publishedAt: release } as const;
  assert.equal(isPublishedVersion(version, releaseTime - 1), false);
  assert.equal(isPublishedVersion(version, releaseTime), true);
  const offsetVersion = { ...version, publishedAt: "2026-12-12T08:30:00+08:00" };
  assert.equal(isPublishedVersion(offsetVersion, releaseTime), false);
  assert.equal(isPublishedVersion(offsetVersion, releaseTime + 30 * 60_000), true);
  assert.equal(isPublishedVersion({ ...version, publishedAt: "invalid" }, releaseTime), false);
  assert.equal(isPublishedVersion({ ...version, publishedAt: undefined }, releaseTime), false);
  assert.equal(isPublishedVersion({ ...version, publishStatus: "draft" }, releaseTime), false);
});

test("the sitemap retains every existing blog path", () => {
  assert.equal(blogSitemapBaseline.length, 1161);
  const paths = new Set(sitemap().map(({ url }) => new URL(url).pathname));
  assert.deepEqual(blogSitemapBaseline.filter((path) => !paths.has(path)), []);
});

test("a staggered locale enters the route, sitemap, hreflang, index and links together", async (context) => {
  // tsx runs outside Next's CSS loader and automatic JSX runtime.
  const require = createRequire(import.meta.url);
  const originalCssLoader = require.extensions[".css"];
  require.extensions[".css"] = (module) => Object.assign(module, { exports: {} });
  Object.assign(globalThis, { React });
  context.after(() => {
    if (originalCssLoader) require.extensions[".css"] = originalCssLoader;
    else delete require.extensions[".css"];
    Reflect.deleteProperty(globalThis, "React");
  });
  const route = require("../../app/[locale]/[[...segments]]/page") as typeof import("../../app/[locale]/[[...segments]]/page");

  const english = contentRepository.resolvePublishedPath("en", englishPath);
  const indonesianIndex = contentRepository.resolvePublishedPath("id", "/id/blog");
  assert.ok(english && indonesianIndex);
  const base: LocalizedContentVersion = {
    ...english.version,
    slug: fixtureId,
    body: [],
    faq: [],
    images: [],
    internalLinks: []
  };
  const post: ContentEntity = {
    id: fixtureId,
    type: "blog",
    defaultLocale: "en",
    versions: {
      en: { ...base, publicPath: englishPath },
      fr: { ...base, locale: "fr", publicPath: frenchPath, publishedAt: release },
      id: { ...base, locale: "id", publicPath: delayedPath, publishedAt: release }
    }
  };
  const related: ContentEntity = {
    id: "related-fixture",
    type: "blog",
    defaultLocale: "fr",
    versions: {
      fr: {
        ...base,
        locale: "fr",
        publicPath: relatedPath,
        internalLinks: [{ targetContentId: fixtureId, label: "Related guide" }]
      },
      "pt-BR": {
        ...base,
        locale: "pt-BR",
        publicPath: dayZeroPath,
        body: [{
          id: "markdown",
          type: "custom",
          data: { markdown: `[Delayed guide](${delayedPath}) and [Relative guide](../..${delayedPath})` }
        }]
      }
    }
  };
  const delayedParams = { locale: "id", segments: ["blog", fixtureId] };

  for (const released of [false, true]) {
    await context.test(released ? "after release" : "before release", async (phase) => {
      const repository = createContentRepository(
        { schemaVersion: 1, entities: [post, related, indonesianIndex.entity] },
        releaseTime + (released ? 1 : -1)
      );
      for (const method of [
        "getPublishedVersion", "getPublishedVersions", "resolvePublishedPath", "listPublished", "isUnpublishedBlogPath"
      ] as const) {
        phase.mock.method(contentRepository, method, repository[method]);
      }

      assert.equal(route.dynamicParams, false);
      assert.equal(route.generateStaticParams().some(({ segments, locale }) =>
        locale === delayedParams.locale && segments.join("/") === delayedParams.segments.join("/")
      ), released);
      const renderRoute = async (params: typeof delayedParams) =>
        renderToStaticMarkup(await route.default({ params: Promise.resolve(params) }));

      if (released) assert.ok(await renderRoute(delayedParams));
      else await assert.rejects(renderRoute(delayedParams), { digest: "NEXT_HTTP_ERROR_FALLBACK;404" });

      const url = `${siteUrl}${delayedPath}`;
      const entries = sitemap();
      const delayed = entries.find((entry) => entry.url === url);
      const dayZero = entries.find((entry) => entry.url === `${siteUrl}${englishPath}`);
      assert.ok(dayZero);
      assert.equal(Boolean(delayed), released);
      assert.equal(dayZero.alternates.languages.id, released ? url : undefined);
      if (delayed) assert.deepEqual(delayed.alternates.languages, dayZero.alternates.languages);
      assert.equal((await (await blogSitemap()).text()).includes(`<loc>${url}</loc>`), released);

      const index = await renderRoute({ locale: "id", segments: ["blog"] });
      assert.equal(index.includes(`href="${delayedPath}"`), released);
      const relatedArticle = await renderRoute({ locale: "fr", segments: ["blog", "related-fixture"] });
      assert.equal(relatedArticle.includes(`href="${frenchPath}">Related guide</a>`), released);
      const dayZeroArticle = await renderRoute({ locale: "pt", segments: ["blog", "day-zero-fixture"] });
      assert.equal(dayZeroArticle.includes(`href="${delayedPath}">Delayed guide</a>`), released);
      assert.equal(dayZeroArticle.includes(`href="../..${delayedPath}">Relative guide</a>`), released);
      assert.ok(dayZeroArticle.includes("Delayed guide") && dayZeroArticle.includes("Relative guide"));
    });
  }
});
