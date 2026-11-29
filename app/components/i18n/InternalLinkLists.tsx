import {
  englishBlogPath, groupedBlogPosts, resolveBlogLinks, type InternalLink
} from "../../../lib/content/internal-links";
import type { ContentEntity, LocalizedContentVersion } from "../../../lib/content/types";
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

export function InternalLinkList({ heading, links }: { heading: string; links: InternalLink[] }) {
  if (!links.length) return null;
  return (
    <section className="internal-link-list">
      <h2>{heading}</h2>
      <ul>
        {links.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}
      </ul>
    </section>
  );
}

export function BlogRelatedLinks(props: { locale: InternalLocale; className?: string } & (
  { entity: ContentEntity } | { englishPath: string }
)) {
  const { locale } = props;
  const path = "entity" in props ? englishBlogPath(props.entity) : props.englishPath;
  const { guides, products } = resolveBlogLinks(path, locale);
  if (!guides.length && !products.length) return null;
  const lists = (
    <>
      <InternalLinkList heading={relatedHeading(locale)} links={guides} />
      <InternalLinkList heading={relatedProductHeading(locale)} links={products} />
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
