import assert from "node:assert/strict";
import { statSync } from "node:fs";
import test from "node:test";
import { NextRequest } from "next/server";
import { middleware } from "../../middleware";
import { unstable_getResponseFromNextConfig } from "next/experimental/testing/server";
import { siteUrl } from "../../app/site";
import { getLocaleByInternalLocale } from "../../i18n/locale-registry";
import { contentRepository } from "../../lib/content/repository";
import { decideLocaleRequest } from "../../lib/i18n/request-policy";
import { gonePaths } from "../../lib/seo/gone-paths";
import { legacyAssetRedirects, legacyRedirects } from "../../lib/seo/legacy-redirects.mjs";
import { buildPublishedSitemap } from "../../lib/seo/sitemap";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";
import nextConfigExport from "../../next.config.mjs";
import fixture from "../fixtures/gsc-404-2026-11-27.json";

// next.config.mjs exports a phase function (build-time publication cutoff); any non-build phase returns the shared config.
const nextConfig: NextConfig = typeof nextConfigExport === "function" ? nextConfigExport(PHASE_DEVELOPMENT_SERVER) : nextConfigExport;

const rules = [...legacyRedirects, ...legacyAssetRedirects];
const branchSuffix = "/:path*";
const stripSlash = (path: string) => path.replace(/\/$/, "");

function matches(source: string, path: string) {
  if (source.endsWith("/") !== path.endsWith("/")) return false;

  const unsuffixedSource = stripSlash(source);
  const unsuffixedPath = stripSlash(path);
  if (!unsuffixedSource.endsWith(branchSuffix)) return path === source;

  const branch = unsuffixedSource.slice(0, -branchSuffix.length);
  return unsuffixedPath === branch || unsuffixedPath.startsWith(`${branch}/`);
}

function assertRedirect(path: string, expectedTargetPath: string | null) {
  const matchingRules = rules.filter(({ source }) => matches(source, path));
  assert.equal(matchingRules.length, 1, path);
  const [rule] = matchingRules;
  assert.equal(rule.permanent, true, path);
  assert.equal(rule.destination, expectedTargetPath, path);
  return rule;
}

function assertPublished(path: string) {
  const decision = decideLocaleRequest(path);
  assert.equal(decision.action, "pass", path);
  if (decision.action === "pass") {
    const locale = getLocaleByInternalLocale(decision.internalLocale);
    assert.ok(locale, path);
    const content = contentRepository.resolvePublishedPath(locale.internalLocale, path);
    assert.equal(content?.version.publicPath, path);
  }
}

test("November 27 GSC fixture records all 234 unique source paths", () => {
  assert.equal(fixture.length, 234);
  assert.equal(new Set(fixture.map(({ sourcePath }) => sourcePath)).size, 234);
  assert.equal(fixture.filter(({ action }) => action === "308").length, 231);
  assert.deepEqual(
    fixture.filter(({ action }) => action !== "308")
      .map(({ sourcePath, action, expectedStatus, expectedTargetPath }) =>
        [sourcePath, action, expectedStatus, expectedTargetPath]),
    [
      ["/ar", "none", 200, null],
      ["/gym-flooring", "404", 404, null],
      ["/manufacturer/weight-plate-manufacturer", "410", 410, null]
    ]
  );
});

test("Next config applies legacy and canonical slash redirects in the right order", async () => {
  const cases = [
    ["/fabrik/", "/de/fabrik"],
    ["/fabrik", "/de/fabrik"],
    ["/de/produkte/racks-hantelbaenke/", "/de/produkte"],
    ["/assets/exhibitions/pbf-exhibition-05.avif-4/", "/assets/exhibitions/pbf-exhibition-05.avif"],
    ["/manufacturer/rubber-hex-dumbbell-manufacturer/", "/manufacturer/rubber-hex-dumbbells-manufacturer"],
    ["/products/dumbbells/", "/products/dumbbells"]
  ];
  const query = "?utm_source=gsc&tag=legacy";
  for (const host of ["www.chinafreeweight.com", "chinafreeweight.com"]) {
    for (const [source, destination] of cases) {
      const { status, headers } = await unstable_getResponseFromNextConfig({
        url: `https://${host}${source}${query}`,
        headers: { host },
        nextConfig
      });
      assert.equal(status, 308, `${host}${source}`);
      assert.equal(headers.get("location"), `https://www.chinafreeweight.com${destination}${query}`);
    }
  }

  const wwwRoot = await unstable_getResponseFromNextConfig({ url: "https://www.chinafreeweight.com/", nextConfig });
  assert.equal(wwwRoot.status, 200);

  const apexLive = await unstable_getResponseFromNextConfig({
    url: "https://chinafreeweight.com/products/dumbbells?utm_source=gsc",
    headers: { host: "chinafreeweight.com" },
    nextConfig
  });
  assert.equal(apexLive.status, 308);
  assert.equal(apexLive.headers.get("location"), "https://www.chinafreeweight.com/products/dumbbells?utm_source=gsc");

  const apexRoot = await unstable_getResponseFromNextConfig({
    url: "https://chinafreeweight.com/",
    headers: { host: "chinafreeweight.com" },
    nextConfig
  });
  assert.equal(apexRoot.status, 308);
  assert.equal(apexRoot.headers.get("location"), "https://www.chinafreeweight.com/");

  const wwwLive = await unstable_getResponseFromNextConfig({
    url: "https://www.chinafreeweight.com/products/dumbbells",
    headers: { host: "www.chinafreeweight.com" },
    nextConfig
  });
  assert.equal(wwwLive.status, 200);
  assert.equal(wwwLive.headers.get("location"), null);
});

test("GSC redirects reach published pages or existing assets in one hop", () => {
  for (const row of fixture.filter(({ action }) => action === "308")) {
    const { sourcePath, expectedStatus, expectedTargetPath } = row;
    assert.equal(expectedStatus, 308, sourcePath);
    const rule = assertRedirect(sourcePath, expectedTargetPath);
    assertRedirect(`${stripSlash(sourcePath)}/`, expectedTargetPath);

    const { destination } = rule;
    assert.equal(destination, stripSlash(destination), sourcePath);
    assert.ok(!rules.some(({ source }) => matches(source, stripSlash(destination))), destination);
    if (legacyAssetRedirects.includes(rule) || sourcePath.startsWith("/assets/")) {
      assert.ok(statSync(`public${destination}`, { throwIfNoEntry: false })?.isFile(), destination);
    } else {
      assertPublished(destination);
    }
  }
});

test("all legacy redirect sources handle trailing slashes directly", () => {
  assert.equal(new Set(rules.map(({ source }) => source)).size, rules.length);
  for (const { source, destination } of rules) {
    const unsuffixedSource = stripSlash(source);
    const paths = unsuffixedSource.endsWith(branchSuffix)
      ? [unsuffixedSource.slice(0, -branchSuffix.length), unsuffixedSource.replace(branchSuffix, "/child/grandchild")]
      : [unsuffixedSource];

    for (const path of paths) {
      assertRedirect(path, destination);
      assertRedirect(`${path}/`, destination);
    }
  }
});

test("GSC sources stay out of the sitemap except for the published Arabic homepage", () => {
  const sitemapPaths = new Set(buildPublishedSitemap(contentRepository, siteUrl)
    .map(({ url }) => new URL(url).pathname));

  for (const { sourcePath, action } of fixture) {
    // PR #49 restored /ar to 200, so it belongs in the sitemap.
    assert.equal(sitemapPaths.has(sourcePath), sourcePath === "/ar", sourcePath);
    if (action !== "308") {
      for (const path of [sourcePath, `${sourcePath}/`]) {
        assert.ok(!rules.some(({ source }) => matches(source, path)), path);
      }
    }
  }

  assertPublished("/ar");
  assert.ok(gonePaths.has("/manufacturer/weight-plate-manufacturer"));
});

test("the retired CMS samples return 410 in middleware", async () => {
  const samples = ["/products/dumbbells/12-sided-steel-dumbbell-cms-sample", "/resources/free-weight-catalog-cms-sample"];
  for (const path of samples.flatMap((sample) => [sample, `${sample}/`])) {
    const response = middleware(new NextRequest(new URL(path, siteUrl)));
    assert.equal(response.status, 410, path);
    assert.equal(response.headers.get("x-robots-tag"), "noindex", path);
    assert.equal(await response.text(), "410 Gone", path);
  }
});
