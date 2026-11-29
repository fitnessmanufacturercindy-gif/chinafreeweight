import assert from "node:assert/strict";
import test from "node:test";
import nextConfigExport from "../../next.config.mjs";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";
import { dynamicParams, generateStaticParams } from "../../app/(en)/products/dumbbells/[slug]/page";
import { generateStaticParams as weightPlateParams } from "../../app/(en)/products/weight-plates/[slug]/page";
import { generateStaticParams as gymAccessoryParams } from "../../app/(en)/products/gym-accessories/[slug]/page";
import { dumbbellProducts } from "../../app/products/dumbbells/productData";
import { productSeoRoutes } from "../../app/seo-data";
import { siteUrl } from "../../app/site";
import sitemap from "../../app/sitemap";
import { GET as productsSitemap } from "../../app/sitemaps/products.xml/route";

// next.config.mjs exports a phase function (build-time publication cutoff); any non-build phase returns the shared config.
const nextConfig: NextConfig = typeof nextConfigExport === "function" ? nextConfigExport(PHASE_DEVELOPMENT_SERVER) : nextConfigExport;
const category = "/products/dumbbells";
const pairs = [
  ["cpu-dumbbell-lb", "cpu-dumbbell-kg"],
  ["cpu-square-dumbbell-lb", "cpu-square-dumbbell-kg"],
  ["neoprene-dumbbell-lb", "neoprene-dumbbell-kg"],
  ["hex-dumbbell-lb", "hex-dumbbell-kg"],
  ["pu-dumbbell-lb", "pu-dumbbell-kg"],
  ["tpu-dumbbell-lb", "tpu-dumbbell-kg"],
  ["sus304-dumbbell-lb", "sus304-dumbbell-kg"],
  ["adjustable-dumbbell-lb", "adjustable-dumbbell-kg"],
  ["tpu-adjustable-dumbbell-lb", "adjustable-dumbbell-kg"]
] as const;

test("retired English LB dumbbells redirect directly to live KG routes", async () => {
  assert.ok(nextConfig.redirects);
  const redirects = await nextConfig.redirects();
  const staticSlugs = new Set(generateStaticParams().map(({ slug }) => slug));
  const products = new Map(dumbbellProducts.map((product) => [product.slug, product]));
  const seoPaths = new Set(productSeoRoutes().map(({ path }) => path));
  const entries = sitemap();
  const sitemapUrls = new Set(entries.map(({ url }) => url));
  const productXml = await (await productsSitemap()).text();
  const productUrls = [...productXml.matchAll(/<loc>([^<]+)<\/loc>/gu)].map((match) => match[1]);

  // main uses dynamicParams = false; the cms-pilot branch sets it to true for WordPress entries.
  // Redirects run before routing, so the 9 LB sources still 308 to their KG targets either way.
  assert.equal(typeof dynamicParams, "boolean");
  assert.equal(products.size, 22);
  assert.equal(staticSlugs.size, 22);
  assert.equal(staticSlugs.size + weightPlateParams().length + gymAccessoryParams().length, 65);
  assert.equal(seoPaths.size, 65);
  assert.equal(productUrls.filter((url) => new URL(url).pathname.startsWith("/products/")).length, 65);
  assert.equal(productUrls.filter((url) => !new URL(url).pathname.startsWith("/products/")).length, 638);
  assert.ok(dumbbellProducts.every((product) => !("lbRange" in product)), "no LB range is carried onto KG pages");

  for (const [sourceSlug, targetSlug] of pairs) {
    const source = `${category}/${sourceSlug}`;
    const destination = `${category}/${targetSlug}`;
    assert.deepEqual(redirects.filter((rule) => rule.source === source), [
      {
        source,
        has: [{ type: "host", value: "chinafreeweight.com" }],
        destination: `${siteUrl}${destination}`,
        permanent: true
      },
      { source, destination, permanent: true }
    ]);
    assert.ok(!redirects.some((rule) => rule.source === destination || (
      rule.source.endsWith("/:path*") && destination.startsWith(rule.source.slice(0, -6)) && !rule.has?.length
    )), destination);
    assert.ok(staticSlugs.has(targetSlug) && products.has(targetSlug), destination);
    assert.ok(!staticSlugs.has(sourceSlug) && !products.has(sourceSlug), source);
    assert.ok(!seoPaths.has(source) && seoPaths.has(destination), source);
    assert.ok(!sitemapUrls.has(`${siteUrl}${source}`) && sitemapUrls.has(`${siteUrl}${destination}`), source);
    assert.ok(!productXml.includes(`${siteUrl}${source}`) && productUrls.includes(`${siteUrl}${destination}`), source);
  }
});

test("sitemap hreflang clusters stay reciprocal after the LB removals", () => {
  const entries = sitemap();
  const languagesByUrl = new Map(entries.map(({ url, alternates }) => [url, alternates?.languages]));
  for (const [url, languages] of languagesByUrl) {
    for (const href of Object.values(languages ?? {})) {
      assert.deepEqual(languagesByUrl.get(String(href)), languages, `${url} → ${href}`);
    }
  }
});
