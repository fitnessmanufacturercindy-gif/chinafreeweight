import {
  groupedBlogPosts, projectLinks, resolveBlogLinks, type InternalLink
} from "../../../lib/content/internal-links";
import { contentRepository } from "../../../lib/content/repository";
import { isSitemapContentEligible } from "../../../lib/seo/sitemap-eligibility";
import type { ContentEntity, LocalizedContentVersion, PublishedContent } from "../../../lib/content/types";
import type { InternalLocale } from "../../../i18n/locale-registry";
import { dutchCatalogLabel, dutchGuidesLabel } from "./LocalizedSiteFooter";
import { pageCopy } from "./localized-page-copy";

function relatedHeading(locale: InternalLocale): string {
  if (locale === "nl") return dutchGuidesLabel;
  if (locale === "ru" || locale === "ja") return pageCopy.en.related;
  return pageCopy[locale].related;
}

export function relatedProductHeading(locale: InternalLocale): string {
  if (locale === "en") return "Related products";
  return locale === "nl" ? dutchCatalogLabel : relatedHeading(locale);
}

export function InternalLinkList({ heading, links, headingLevel = "h2" }: { heading: string; links: InternalLink[]; headingLevel?: "h2" | "h3" }) {
  if (!links.length) return null;
  const Heading = headingLevel;
  return (
    <section className="internal-link-list">
      <Heading>{heading}</Heading>
      <ul>
        {links.map(({ href, label, description }) => <li key={href}><a href={href}>{label}</a>{description ? <p>{description}</p> : null}</li>)}
      </ul>
    </section>
  );
}

export function ProjectLinkList({ content }: { content: PublishedContent }) {
  const links = projectLinks(content);
  if (content.entity.type === "case") {
    const siblings = contentRepository.listPublished({ locale: content.version.locale, type: "case" });
    links.push(...publishedLinks(siblings.filter(({ entity }) => entity.id !== content.entity.id)
      .map(({ entity }) => entity.id), content.version.locale));
  }
  if (!links.length) return null;
  const { locale } = content.version;
  const heading = locale === "nl"
    ? contentRepository.listPublished({ locale, type: "case" })[0]?.version.schemaData.breadcrumbs?.at(-2)?.name
    : relatedHeading(locale);
  return <InternalLinkList heading={heading ?? content.version.h1} links={links} />;
}

export function ProjectHomeBreadcrumb({ version }: { version: LocalizedContentVersion }) {
  const home = contentRepository.getPublishedVersion("home", version.locale);
  const firstCrumb = version.schemaData.breadcrumbs?.[0];
  if (!home || firstCrumb?.path !== home.version.publicPath ||
      !isSitemapContentEligible(home, contentRepository)) return null;
  const label = version.locale === "id" || version.locale === "pl"
    ? pageCopy[version.locale].breadcrumb
    : version.h1;

  return (
    <nav className="localized-breadcrumbs" aria-label={label}>
      <a href={home.version.publicPath}>{home.version.h1}</a>
      <span aria-current="page"> / {version.h1}</span>
    </nav>
  );
}

export function BlogRelatedLinks(props: { locale: InternalLocale; exclude?: Set<string>; className?: string; headingLevel?: "h2" | "h3" } & (
  { entity: ContentEntity } | { englishPath: string }
)) {
  const { locale } = props;
  const source = "entity" in props ? props.entity : props.englishPath;
  const guides = resolveBlogLinks(source, locale).guides.filter(({ href }) => !props.exclude?.has(href));
  if (!guides.length) return null;
  const lists = <InternalLinkList heading={relatedHeading(locale)} headingLevel={props.headingLevel} links={guides} />;
  return props.className ? <div className={props.className}>{lists}</div> : lists;
}

export function BlogIndexLinks({ version }: { version: LocalizedContentVersion }) {
  return (
    <section className="internal-link-list">
      <h2>{relatedHeading(version.locale)}</h2>
      {[...groupedBlogPosts(version.locale)].map(([cluster, posts]) => (
        <ul key={cluster} data-blog-cluster={cluster}>
          {posts.map(({ entity, version: post }) => (
            <li key={entity.id}><a href={post.publicPath}>{post.h1}</a></li>
          ))}
        </ul>
      ))}
    </section>
  );
}

const categories = ["dumbbells-category", "weight-plates-category", "gym-accessories-category"];
const seaFreightGuide = "weight-plate-dumbbell-palletizing-sea-freight-loading-guide";
const launchGuide = "private-label-free-weights-oem-brand-launch-guide";

function publishedLinks(ids: string[], locale: InternalLocale): InternalLink[] {
  return ids.flatMap((id) => {
    const target = contentRepository.getPublishedVersion(id, locale);
    if (!target || !isSitemapContentEligible(target, contentRepository)) return [];
    return [{ href: target.version.publicPath, label: target.version.h1 }];
  });
}

function LinkRow({ links }: { links: InternalLink[] }) {
  if (!links.length) return null;
  return <ul className="catalog-link-row">
    {links.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}
  </ul>;
}

export function CatalogLinks({ locale, article, exclude }: {
  exclude?: Set<string>;
  locale: InternalLocale;
  article?: ContentEntity | string;
}) {
  const products = article ? resolveBlogLinks(article, locale).products : [];
  const include = ({ href }: InternalLink) => !exclude?.has(href);
  if (products.length) return <LinkRow links={products.filter(include)} />;

  const topic = typeof article === "string" ? article : article?.id ?? "";
  const fallback = /cable|kettlebell|accessor/.test(topic) ? [categories[2]]
    : /barbell|plate|olympic/.test(topic) ? [categories[1]]
    : /dumbbell/.test(topic) ? [categories[0]] : categories.slice(0, 2);
  const links = publishedLinks(fallback, locale === "ar" ? "en" : locale);
  return <LinkRow links={links.filter(include)} />;
}

export function SupportingLinks({ content }: { content: PublishedContent }) {
  const { entity, version: { locale } } = content;
  const mirror = ["id", "nl", "pl"].includes(locale);
  const ids: string[] = [];
  if (entity.id === "products-hub" && (locale === "it" || locale === "ko")) ids.push(...categories);
  const needsCategories = (mirror || locale === "sv") && ["oem", "factory"].includes(entity.type);
  if (needsCategories || (mirror && entity.type === "projects")) ids.push(...categories.slice(0, 2));
  if (mirror && entity.type === "landing") ids.push(categories[0]);
  if (entity.id === "case-compact-chrome-dumbbell-set" && (locale === "pl" || locale === "ar")) ids.push("chrome-dumbbell");
  if (entity.type === "oem") ids.push(launchGuide, seaFreightGuide);
  if (locale === "ar" && entity.id === "wholesale-free-weight-container-loading-guide") {
    return <LinkRow links={publishedLinks([seaFreightGuide], locale)} />;
  }
  return <LinkRow links={publishedLinks(ids, locale === "ar" ? "en" : locale)} />;
}

export function EnglishProjectLinks({ pink, chrome, oem }: { pink?: boolean; chrome?: boolean; oem?: boolean }) {
  const ids = [];
  if (pink || chrome) ids.push("projects");
  if (pink) ids.push("case-custom-pink-cpu-dumbbells-weight-plates");
  if (chrome) ids.push("case-chrome-dumbbell-distributor-fulfillment");
  if (oem) ids.push(launchGuide, seaFreightGuide);
  return <LinkRow links={publishedLinks(ids, "en")} />;
}
