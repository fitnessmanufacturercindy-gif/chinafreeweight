import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { contentRepository } from "../lib/content/repository";
import { listCategoryProducts } from "../lib/content/internal-links";
import { getLocaleByRouteLocale } from "../i18n/locale-registry";
import { getRouteLocaleFromPath } from "../lib/i18n/paths";

type HtmlElement = {
  querySelectorAll(selector: string): HtmlElement[];
  getAttribute(name: string): string | undefined;
  remove(): void;
};

// Use the HTML parser bundled with Next.js to read rendered anchors, not RSC payloads.
const { parse } = createRequire(import.meta.url)("next/dist/compiled/node-html-parser") as {
  parse(html: string): HtmlElement;
};

const args = process.argv.slice(2);
const buildRoot = resolve(args.find((arg) => !arg.startsWith("--")) ?? ".next/server/app");
const reportOnly = args.includes("--report-only");

function pagePath(path: string) {
  return decodeURI(path).replace(/\/+$/, "") || "/";
}

const sitemap = readFileSync(join(buildRoot, "sitemap.xml.body"), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) =>
  new URL(loc.replaceAll("&amp;", "&"))
);
if (!urls.length) throw new Error("No page URLs found in sitemap.xml.body");

const pages = new Map(urls.map((url) => {
  const path = pagePath(url.pathname);
  const locale = getLocaleByRouteLocale(getRouteLocaleFromPath(path) ?? "en")?.internalLocale ?? "en";
  const content = contentRepository.resolvePublishedPath(locale, path);
  const type = content?.entity.id === "products-hub" ? "product_index"
    : content?.entity.type ?? (/^\/products\/[^/]+\/[^/]+$/.test(path) ? "product"
      : path.startsWith("/resources/") ? "blog" : "other");
  return [path, { url, locale, type, sources: new Set<string>(), instances: 0, targets: new Set<string>() }];
}));

let unreadable = 0;
for (const [path, source] of pages) {
  const route = path === "/" ? "index" : path.slice(1);
  const file = [join(buildRoot, `${route}.html`), join(buildRoot, route, "index.html")].find(existsSync);
  if (!file) {
    console.error(`Missing prerendered HTML: ${path}`);
    unreadable++;
    continue;
  }
  const mains = parse(readFileSync(file, "utf8")).querySelectorAll("main");
  if (!mains.length) {
    console.error(`Missing <main>: ${path}`);
    unreadable++;
    continue;
  }
  for (const main of mains) {
    const excluded = main.querySelectorAll('header, footer, nav[aria-label="Language selector"], .route-language-switcher');
    for (const element of excluded) element.remove();
    for (const anchor of main.querySelectorAll("a[href]")) {
      const href = anchor.getAttribute("href");
      if (!href) continue;
      let url: URL;
      let targetPath: string;
      try {
        url = new URL(href, source.url);
        targetPath = pagePath(url.pathname);
      } catch {
        continue;
      }
      const target = pages.get(targetPath);
      if (url.origin !== source.url.origin || targetPath === path || !target || target.locale !== source.locale) continue;
      target.sources.add(path);
      target.instances++;
      source.targets.add(targetPath);
    }
  }
}

type Page = (typeof pages extends Map<string, infer T> ? T : never);

function report(by: (page: Page) => string) {
  const groups = new Map<string, Page[]>();
  for (const page of pages.values()) {
    const key = by(page);
    const group = groups.get(key) ?? [];
    group.push(page);
    groups.set(key, group);
  }
  console.log("| Group | URLs | Min | Median | Max | Zero | Anchor instances |");
  console.log("| --- | ---: | ---: | ---: | ---: | ---: | ---: |");
  for (const [key, group] of [...groups].sort(([a], [b]) => a.localeCompare(b))) {
    const values = group.map((page) => page.sources.size).sort((a, b) => a - b);
    const median = (values[Math.floor((values.length - 1) / 2)] + values[Math.floor(values.length / 2)]) / 2;
    console.log(`| ${key} | ${values.length} | ${values[0]} | ${median} | ${values.at(-1)} | ${values.filter((n) => n === 0).length} | ${group.reduce((sum, page) => sum + page.instances, 0)} |`);
  }
}

console.log(`Sitemap URLs: ${pages.size}. Inbound counts use distinct same-language source URLs.`);
report((page) => page.locale);
console.log("\nBy page type");
report((page) => page.type);
console.log("\nBy language and page type");
report((page) => `${page.locale} / ${page.type}`);

const zero = [...pages].filter(([, page]) => page.sources.size === 0);
const lowProducts = [...pages.values()].filter((page) => page.type === "product" && page.sources.size < 4);
const lowBlogs = [...pages.values()].filter((page) => page.type === "blog" && page.sources.size < 3);
const incomplete = [...pages].flatMap(([path, page]) => {
  if (page.type !== "product_category") return [];
  const products = page.locale === "en"
    ? [...pages].filter(([target, item]) => item.type === "product" && target.startsWith(`${path}/`)).map(([target]) => target)
    : listCategoryProducts(page.locale, path).map(({ version }) => version.publicPath);
  const missing = products.filter((product) => !page.targets.has(product));
  return missing.length ? [`${path} (${products.length - missing.length}/${products.length})`] : [];
});
console.log(`\nProducts below 4: ${lowProducts.length}. Posts below 3: ${lowBlogs.length}. Posts at 0–1: ${[...pages.values()].filter((page) => page.type === "blog" && page.sources.size <= 1).length}.`);
console.log(`Categories missing product links: ${incomplete.length}\n${incomplete.join("\n")}`);
console.log(`Zero-inbound URLs: ${zero.length}\n${zero.map(([path]) => path).join("\n")}`);

console.log("\nPosts below 3 (URL and distinct inbound sources):");
for (const page of lowBlogs) console.log(`${pagePath(page.url.pathname)} (${page.sources.size})`);

if (unreadable || (!reportOnly && (zero.length || lowProducts.length || lowBlogs.length || incomplete.length))) {
  process.exitCode = 1;
}
