import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
import test, { before } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ResourcePage, * as resourceRoute from "../../app/(en)/resources/[slug]/page";
import { canLinkToBlogPath } from "../../app/resources/blog-links";
import { getAllPosts } from "../../app/resources/blogData";
import { siteUrl } from "../../app/site";
import sitemap from "../../app/sitemap";
import { contentRepository } from "../../lib/content/repository";
import { readFrontmatter } from "../../lib/content/read-frontmatter";
import { buildLanguageCluster } from "../../lib/seo/hreflang";

const updated = "2026-12-01";
const guideUpdated = "2027-01-02";
const olympic = "/resources/olympic-vs-standard-weight-plates";
const incoterms = "/resources/exw-fob-cif-ddp-free-weight-import-guide";
const materials = "/resources/rubber-vs-urethane-dumbbells-commercial-gyms";
const comparison = "/resources/cpu-vs-tpu-vs-rubber-dumbbells";
const pages = [
  [comparison, "CPU vs TPU vs Rubber Dumbbells: B2B Buyer's Guide", "CPU, TPU or rubber dumbbells? Compare durability, odor, floor marking, logo options, price tier and MOQ before you request an OEM quote."],
  ["/resources/how-to-import-dumbbells-weight-plates-from-china", "How to Import Dumbbells & Weight Plates from China", "Step-by-step B2B guide to importing dumbbells and weight plates from China: HS 9506.91, duties, Incoterms, documents, inspection and shipping."],
  [olympic, "Olympic vs Standard Weight Plates: Hole Size & Fit", "Olympic and standard plates use different holes and bars. Specify finished hole size, bar sleeve and construction before you request a plate quote."],
  [incoterms, "Incoterms 2020 for Free Weights: Who Pays, Who Bears Risk", "Compare EXW, FOB, CFR, CIF, DAP and DDP for wholesale dumbbells and plates: who pays freight and insurance, and where risk transfers under Incoterms® 2020."],
  ["/oem/custom-bumper-plates", "Custom Bumper Plates OEM: Logo, Color, Samples, Lead Time", "OEM and private-label bumper plates from PowerBaseFit in Shandong, China, since 2008. Logo, color and packing confirmed per model. MOQ confirmed per specification."],
  ["/oem/custom-kettlebells", "Custom Kettlebells OEM: Logo, Color, Samples, Lead Time", "OEM and private-label kettlebells from PowerBaseFit in Shandong, China, since 2008. Cast iron, competition and vinyl styles. MOQ confirmed per specification."],
  ["/oem/custom-weight-plates", "Custom Weight Plates OEM: Logo, Paint, Steel, Samples", "OEM and private-label weight plates from PowerBaseFit in Shandong, China, since 2008. Logo, painted and steel styles, plus other live non-bumper plates. MOQ confirmed per specification."]
] as const;
const posts = getAllPosts();
const batchPaths = new Set<string>(pages.map(([path]) => path));
const entries = new Map(sitemap().map((entry) => [new URL(entry.url).pathname, entry]));

function pageSource(path: string) {
  if (path.startsWith("/oem/")) {
    const { data, content } = readFrontmatter(readFileSync(`content${path}.md`, "utf8"));
    assert.equal(data.updated_at, updated, path);
    return content;
  }
  const post = posts.find(({ slug }) => `/resources/${slug}` === path);
  assert.ok(post, path);
  return post.content;
}

function internalLinks(source: string) {
  return new Set(Array.from(source.matchAll(/(?<!!)\[[^\]\n]*\]\((\/(?!\/)[^)]+)\)|^- (\/(?!\/)\S+)$/gm), ([, inline, bare]) => inline ?? bare));
}

type OemRoute = typeof import("../../app/(en)/oem/[slug]/page");
let oemRoute: OemRoute;
let OemPage: OemRoute["default"];

before(async () => {
  // The OEM landing route now renders the shared OEM inquiry form, which imports a CSS module.
  const require = createRequire(import.meta.url);
  const previous = require.extensions[".css"];
  require.extensions[".css"] = (module) => { module.exports = {}; };
  try {
    oemRoute = await import("../../app/(en)/oem/[slug]/page");
    OemPage = oemRoute.default;
  } finally {
    if (previous) require.extensions[".css"] = previous;
    else delete require.extensions[".css"];
  }
});

test("Batch 1 links target published routes and survive the article link gate", () => {
  const knownRoutes = new Set([
    ...entries.keys(),
    ...posts.map(({ slug }) => `/resources/${slug}`),
    ...readdirSync("content/oem").filter((file) => file.endsWith(".md")).map((file) => `/oem/${file.slice(0, -3)}`)
  ]);
  for (const [path] of pages) {
    for (const href of internalLinks(pageSource(path))) {
      assert.ok(knownRoutes.has(new URL(href, siteUrl).pathname), `${path}: ${href}`);
      assert.equal(canLinkToBlogPath(href, path), true, `${path}: ${href}`);
    }
  }
  assert.equal(new Set(posts.map(({ slug }) => slug)).size, posts.length);
});

test("Batch 1 sitemap dates and the existing Olympic entity's reciprocal hreflang", async () => {
  for (const path of batchPaths) {
    const entry = entries.get(path);
    assert.ok(entry?.lastModified, path);
    assert.equal(new Date(entry.lastModified).toISOString().slice(0, 10), path.startsWith("/resources/") ? guideUpdated : updated, path);
  }
  assert.ok(entries.has(materials));
  const cluster = buildLanguageCluster("olympic-vs-standard-guide", contentRepository, siteUrl);
  assert.equal(cluster.en, siteUrl + olympic);
  assert.equal(cluster["x-default"], cluster.en);
  assert.equal(cluster["pt-BR"], siteUrl + "/pt/blog/anilha-olimpica-vs-padrao");
  assert.equal(cluster.es, siteUrl + "/es/blog/disco-olimpico-vs-estandar");
  for (const url of new Set(Object.values(cluster))) {
    const path = new URL(url).pathname;
    assert.deepEqual(entries.get(path)?.alternates.languages, cluster, path);
  }
  const metadata = await resourceRoute.generateMetadata({ params: Promise.resolve({ slug: olympic.split("/").at(-1)! }) });
  assert.deepEqual(metadata.alternates?.languages, cluster);
  assert.equal(contentRepository.resolvePublishedPath("en", incoterms)?.version.updatedAt, guideUpdated);
});

test("Batch 1 pages render approved metadata, dates, FAQ schema and internal links", async (context) => {
  Object.assign(globalThis, { React });
  context.after(() => Reflect.deleteProperty(globalThis, "React"));
  const resourceSlugs = resourceRoute.generateStaticParams().map(({ slug }) => slug);
  const oemSlugs = oemRoute.generateStaticParams().map(({ slug }) => slug);
  for (const [path, title, description] of pages) {
    const slug = path.split("/").at(-1)!;
    const oem = path.startsWith("/oem/");
    assert.ok((oem ? oemSlugs : resourceSlugs).includes(slug), path);
    const params = Promise.resolve({ slug });
    const metadata = await (oem ? oemRoute : resourceRoute).generateMetadata({ params });
    assert.equal(metadata.title, title, path);
    assert.equal(metadata.description, description, path);
    const html = renderToStaticMarkup(await (oem ? OemPage : ResourcePage)({ params }));
    const source = pageSource(path);
    const schemas = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), ([, json]) => JSON.parse(json));
    const faq = schemas.find((schema) => schema["@type"] === "FAQPage");
    const faqBody = source.split(/^## (?:FAQ|Frequently Asked Questions)$/im)[1]?.split(/^## /m)[0] ?? "";
    const questions = Array.from(faqBody.matchAll(/^### (.+)$/gm), ([, question]) => question);
    assert.ok(questions.length > 0, path);
    assert.deepEqual(faq?.mainEntity.map((item: { name: string }) => item.name), questions, path);
    for (const item of faq.mainEntity) assert.ok(item.acceptedAnswer.text, path);
    assert.match(html, oem ? /<strong>Last updated:<\/strong> 1 December 2026 \(Asia\/Shanghai\)/ : /<strong>Last updated:<\/strong> 2 January 2027 \(Asia\/Shanghai\)/, path);
    for (const href of internalLinks(source)) {
      assert.ok(html.includes(`href="${href.replaceAll("&", "&amp;")}"`), `${path}: ${href}`);
    }
    assert.doesNotMatch(html, /\[CONFIRM|\[NEED FROM FACTORY|```json/i, path);
    if (oem) {
      assert.ok(schemas.some((schema) => schema["@type"] === "Service"), path);
      assert.ok(schemas.some((schema) => schema["@type"] === "BreadcrumbList"), path);
      assert.match(html, /<td[^>]*>[^<]*(?:<strong>|<a href="\/)/, path);
      assert.doesNotMatch(html, /\[[^\]]+\]\(\/|\*\*[^*]+\*\*/, path);
    } else {
      const article = schemas.find((schema) => schema["@type"] === "BlogPosting");
      assert.equal(article?.dateModified, guideUpdated, path);
      assert.equal(article.datePublished.slice(0, 10), path === incoterms ? "2026-11-21" : updated, path);
    }
  }
  assert.ok(resourceSlugs.includes(materials.split("/").at(-1)!));
  const historical = renderToStaticMarkup(await ResourcePage({ params: Promise.resolve({ slug: materials.split("/").at(-1)! }) }));
  assert.ok(historical.includes(`href="${comparison}">CPU vs TPU vs rubber dumbbells</a>`));
});

const prerender = ".next/prerender-manifest.json";
test("the Next build prerenders all seven URLs and the historical article as 200 responses", {
  skip: !existsSync(prerender) && "requires a production build"
}, () => {
  const { routes } = JSON.parse(readFileSync(prerender, "utf8"));
  const { redirects } = JSON.parse(readFileSync(".next/routes-manifest.json", "utf8"));
  for (const path of [...batchPaths, materials]) {
    assert.ok(routes[path], path);
    assert.equal(routes[path].initialStatus ?? 200, 200, path);
    assert.equal(redirects.some(({ regex, has, missing }: { regex: string; has?: unknown[]; missing?: unknown[] }) =>
      !has?.length && !missing?.length && new RegExp(regex).test(path)), false, path);
    const html = readFileSync(join(".next/server/app", `${path.slice(1)}.html`), "utf8");
    assert.doesNotMatch(html, /\[CONFIRM|\[NEED FROM FACTORY|```json/i, path);
    if (path === materials) assert.ok(html.includes(`href="${comparison}">CPU vs TPU vs rubber dumbbells</a>`), path);
  }
});
