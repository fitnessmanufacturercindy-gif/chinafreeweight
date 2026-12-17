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

export function BlogRelatedLinks(props: { locale: InternalLocale; className?: string; headingLevel?: "h2" | "h3" } & (
  { entity: ContentEntity } | { englishPath: string }
)) {
  const { locale } = props;
  const source = "entity" in props ? props.entity : props.englishPath;
  const { guides, products } = resolveBlogLinks(source, locale);
  if (!guides.length && !products.length) return null;
  const lists = (
    <>
      <InternalLinkList heading={relatedHeading(locale)} headingLevel={props.headingLevel} links={guides} />
      <InternalLinkList heading={relatedProductHeading(locale)} headingLevel={props.headingLevel} links={products} />
    </>
  );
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
