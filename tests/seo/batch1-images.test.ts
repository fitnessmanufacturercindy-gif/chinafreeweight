import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ResourcePage from "../../app/(en)/resources/[slug]/page";
import { batch1ArticleImages } from "../../lib/content/batch1-article-images";

const slots = Object.values(batch1ArticleImages);

test("Batch 1 image assets and the original product photos exist", () => {
  assert.equal(slots.length, 14);
  for (const { src } of slots) {
    assert.ok(statSync(`public${src}`).isFile(), src);
  }
  for (const path of [
    "public/assets/products/dumbbells/classic-rubber-round/classic-rubber-round-dumbbell-detail.webp",
    "public/assets/products/weight-plates/solid-steel/solid-steel-barbell-plate-main.webp"
  ]) {
    assert.ok(statSync(path).isFile(), path);
  }
});

test("Batch 1 pages render the mapped images with dimensions and loading attributes", async (context) => {
  context.mock.method(globalThis, "fetch", () => { throw new Error("Unexpected fetch during render"); });
  Object.assign(globalThis, { React });
  context.after(() => Reflect.deleteProperty(globalThis, "React"));

  const require = createRequire(import.meta.url);
  const previous = require.extensions[".css"];
  require.extensions[".css"] = (module) => { module.exports = {}; };
  let OemPage: typeof import("../../app/(en)/oem/[slug]/page").default;
  try {
    OemPage = (await import("../../app/(en)/oem/[slug]/page")).default;
  } finally {
    if (previous) require.extensions[".css"] = previous;
    else delete require.extensions[".css"];
  }

  for (const path of new Set(slots.map(({ pagePath }) => pagePath))) {
    const slug = path.split("/").at(-1)!;
    const oem = path.startsWith("/oem/");
    const params = Promise.resolve({ slug });
    const html = renderToStaticMarkup(await (oem ? OemPage : ResourcePage)({ params }));
    const article = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1];
    const cover = html.match(/<figure class="article-hero-media">([\s\S]*?)<\/figure>/)?.[1];
    assert.ok(article, path);

    for (const image of slots.filter(({ pagePath }) => pagePath === path)) {
      const { slot, src, alt, width, height, role } = image;
      const resourceCover = role === "cover" && !oem;
      const region: string | undefined = resourceCover ? cover : article;
      assert.ok(region, slot);
      const matches: string[] = (region.match(/<img\b[^>]*>/g) ?? []).filter((tag) => tag.includes(`src="${src}"`));
      assert.equal(matches.length, 1, slot);
      const [tag] = matches;
      if (slot !== "A06-1") assert.ok(tag.includes(`alt="${alt}"`), slot);
      assert.ok(tag.includes(`width="${width}"`), slot);
      assert.ok(tag.includes(`height="${height}"`), slot);
      assert.ok(tag.includes('decoding="async"'), slot);
      assert.ok(tag.includes('sizes="'), slot);
      if (role === "article") assert.match(tag, /loading="lazy"/, slot);
      else assert.doesNotMatch(tag, /loading="lazy"/, slot);
      if (resourceCover) assert.match(tag, /fetchpriority="high"/i, slot);
      if (slot === "A01-4") assert.ok(region.includes(`<figcaption>${alt}</figcaption>`), slot);
    }

    if (path === "/resources/olympic-vs-standard-weight-plates") {
      assert.ok(cover?.includes('src="/assets/case-gym.avif"'));
    }
    if (!oem) assert.doesNotMatch(article, /src="\/assets\/case-gym\.avif"/, path);
  }
});
