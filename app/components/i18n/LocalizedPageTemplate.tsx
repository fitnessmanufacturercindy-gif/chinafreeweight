import ProductQuoteForm, { ProductQuoteLink } from "../ProductQuoteForm";
import TrustStrip from "../TrustStrip";
import { sitemapPageUrl } from "../../../lib/seo/sitemap-eligibility";
import { siteUrl } from "../../site";
import { categoryProductLinks, relatedProductLinks } from "../../../lib/content/internal-links";
import { CatalogLinks, SupportingLinks, BlogIndexLinks, BlogRelatedLinks, InternalLinkList, ProjectLinkList } from "./InternalLinkLists";
import { pageCopy } from "./localized-page-copy";
import { renderLocalizedInlineMarkdown, renderLocalizedMarkdown } from "./renderLocalizedMarkdown";
import { getBumperOverride } from "../../../content/i18n/rubber-competition-bumper";
import BumperProductSections from "../BumperProductSections";
import { contentRepository } from "../../../lib/content/repository";
import type { PublishedContent } from "../../../lib/content/types";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Fragment } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import { InquiryDirectContact } from "../forms/InquiryContact";
import LocalizedInquiryForm from "./LocalizedInquiryForm";

function paragraphs(content: string, publicPath: string) {
  return content.split("\n\n").map((paragraph) => <p key={paragraph}>{renderLocalizedInlineMarkdown(paragraph, publicPath)}</p>);
}

function stringArray(value: unknown): string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string") ? value : [];
}

function tableRows(value: unknown): string[][] {
  return Array.isArray(value) && value.every((row) => Array.isArray(row) && row.every((cell) => typeof cell === "string"))
    ? value
    : [];
}

function articleImage(
  image: PublishedContent["version"]["images"][number],
  className: string,
  priority = false
) {
  const avifSource = image.src.startsWith("/assets/") && image.src.endsWith(".webp")
    ? image.src.replace(/\.webp$/u, ".avif")
    : undefined;
  const hasAvifSource = avifSource
    ? existsSync(join(process.cwd(), "public", avifSource.replace(/^\//u, "")))
    : false;
  return (
    <figure className={className}>
      <picture>
        {hasAvifSource && avifSource ? <source srcSet={avifSource} type="image/avif" sizes="(max-width: 900px) 100vw, 900px" /> : null}
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          sizes="(max-width: 900px) 100vw, 900px"
        />
      </picture>
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
    </figure>
  );
}

export function OrderedArticle({ content: { entity, version } }: { content: PublishedContent }) {
  return (
    <main className="localized-page">
      <article>
        <nav className="localized-breadcrumbs">
          {version.schemaData.breadcrumbs?.map((item, index) => <span key={item.path}>{index ? " / " : ""}<a href={item.path}>{item.name}</a></span>)}
        </nav>
        <header className="localized-hero">
          <h1>{version.h1}</h1>
          <p>{version.author?.name}</p>
          <div className="localized-hero-actions"><LanguageSwitcher contentId={entity.id} currentLocale={version.locale} /></div>
        </header>
        <div className="localized-content">
          {version.body.map(({ id, heading, data }) => (
            <Fragment key={id}>
              {heading && <h2>{heading}</h2>}
              {typeof data?.markdown === "string" && renderLocalizedMarkdown(data.markdown, version.publicPath)}
              {typeof data?.image === "number" && articleImage(version.images[data.image], "localized-inline-image", data.image === 0)}
              {data?.component === "faq" && version.faq.map(item => (
                <div key={item.id}><h3>{item.question}</h3>{renderLocalizedMarkdown(item.answer, version.publicPath)}</div>
              ))}
            </Fragment>
          ))}
        </div>
      </article>
    </main>
  );
}

export default function LocalizedPageTemplate({ content }: { content: PublishedContent }) {
  const { entity, version } = content;
  const override = getBumperOverride(entity.versions.en?.publicPath, version.locale);
  const breadcrumbs = version.schemaData.breadcrumbs ?? [];
  const locale = version.locale === "en" ? "en" : version.locale === "ar" ? "ar" : version.locale === "pl" ? "pl" : version.locale === "id" ? "id" : version.locale === "ko" ? "ko" : version.locale === "it" ? "it" : version.locale === "sv" ? "sv" : version.locale === "vi" ? "vi" : version.locale === "fr" ? "fr" : version.locale === "de" ? "de" : version.locale === "es" ? "es" : "pt-BR";
  const text = pageCopy[locale];
  const extra = version.schemaData.extra ?? {};
  const eyebrow = typeof extra.eyebrow === "string" ? extra.eyebrow : text.eyebrow;
  const contactPath = typeof extra.contactPath === "string" ? extra.contactPath : text.contactPath;
  const heroCtaLabel = typeof extra.heroCtaLabel === "string" ? extra.heroCtaLabel : text.quote;
  const ctaTitle = typeof extra.ctaTitle === "string" ? extra.ctaTitle : text.finalTitle;
  const ctaText = typeof extra.ctaText === "string" ? extra.ctaText : text.finalText;
  const ctaLabel = typeof extra.ctaLabel === "string" ? extra.ctaLabel : text.finalLink;
  const formLocale = locale === "en" ? "es" : locale;
  const isProduct = entity.type === "product";
  const showTrustStrip = isProduct || entity.type === "product_category";
  const hasSummary = version.body[0]?.id === "guide-answer";
  const specsIndex = version.body.findLastIndex((block) => block.type === "specifications");
  const quoteLink = <ProductQuoteLink name={version.h1} locale={version.locale} className="primary-cta" />;
  const quoteSection = (
    <>
      <div className="product-quote-actions">{quoteLink}</div>
      <ProductQuoteForm name={version.h1} canonical={sitemapPageUrl(version.publicPath, siteUrl)} locale={version.locale} />
    </>
  );
  const inlineImagePositions = entity.type === "case" ? [2, 5, 8, 11] : [3, 7, 11, 12];

  return (
    <main className="localized-page" data-bumper-page={override ? version.locale : undefined}>
      <article>
        {breadcrumbs.length > 1 ? (
          <nav className="localized-breadcrumbs" aria-label={text.breadcrumb}>
            {breadcrumbs.map((item, index) => <span key={item.path}>{index ? " / " : ""}<a href={item.path}>{item.name}</a></span>)}
          </nav>
        ) : null}
        <header className="localized-hero">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{version.h1}</h1>
          {!hasSummary && <p>{override?.intro ?? version.description}</p>}
          <div className="localized-hero-actions">
            {isProduct ? <ProductQuoteLink name={version.h1} locale={version.locale} className="primary-cta" showLeadTime /> : <a className="primary-cta" href={contactPath}>{heroCtaLabel}</a>}
            <LanguageSwitcher contentId={entity.id} currentLocale={version.locale} />
          </div>
          <div className="localized-editorial-meta">
            {version.author ? <span>{text.by} {version.author.name}{version.author.role ? ` · ${version.author.role}` : ""}</span> : null}
            {version.reviewedBy ? <span>{text.reviewed} {version.reviewedBy.name}{version.reviewedBy.role ? ` · ${version.reviewedBy.role}` : ""}</span> : null}
            <time dateTime={version.updatedAt}>{text.updated} {new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(version.updatedAt))}</time>
          </div>
        </header>
        {showTrustStrip ? <TrustStrip locale={version.locale} /> : null}

        {version.images[0] ? articleImage(version.images[0], "localized-feature-image", true) : null}

        <div className="localized-content">
          {override ? <>
            <BumperProductSections override={override} path={version.publicPath} inquiry={
              <ProductQuoteForm name={version.h1} canonical={sitemapPageUrl(version.publicPath, siteUrl)} locale={version.locale} headingLevel="h3" />
            } />
            <InternalLinkList heading={text.related} links={relatedProductLinks(content)} headingLevel="h3" />
          </> : <>
          {entity.type === "blog" && !hasSummary && <CatalogLinks locale={version.locale} article={entity} />}
          {entity.type === "blog_index" && ["pt-BR", "es", "fr", "vi", "ar"].includes(version.locale) && <CatalogLinks locale={version.locale} />}
          <SupportingLinks content={content} />
          {isProduct && specsIndex === -1 ? quoteSection : null}
          {version.body.map((block, blockIndex) => (
            <Fragment key={block.id}>
            <section data-content-block={block.type} id={block.id}>
              {block.heading ? <h2>{block.heading}</h2> : null}
              {block.data?.component === "definition" && typeof block.data.term === "string" ? <p className="localized-definition-term">{block.data.term}</p> : null}
              {block.content ? <div className={block.data?.component === "quick-answer" ? "localized-quick-answer" : block.data?.component === "definition" ? "localized-definition" : undefined}>{paragraphs(block.content, version.publicPath)}</div> : null}
              {typeof block.data?.markdown === "string" ? <div className={block.data?.component === "quick-answer" ? "localized-quick-answer" : block.data?.component === "definition" ? "localized-definition" : undefined}>{renderLocalizedMarkdown(block.data.markdown, version.publicPath)}</div> : null}
              {block.type === "specifications" && stringArray(block.data?.columns).length && tableRows(block.data?.rows).length ? (
                <div className="localized-table-wrap">
                  <table>
                    {typeof block.data?.caption === "string" ? <caption>{block.data.caption}</caption> : null}
                    <thead><tr>{stringArray(block.data?.columns).map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
                    <tbody>{tableRows(block.data?.rows).map((row, rowIndex) => <tr key={`${block.id}-${rowIndex}`}>{row.map((cell, cellIndex) => <td key={`${block.id}-${rowIndex}-${cellIndex}`}>{renderLocalizedInlineMarkdown(cell, version.publicPath)}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              ) : null}
              {block.type === "features" && stringArray(block.data?.items).length ? <ul className="localized-checklist">{stringArray(block.data?.items).map((item) => <li key={item}>{renderLocalizedInlineMarkdown(item, version.publicPath)}</li>)}</ul> : null}
              {block.data?.component === "inquiry-form" ? <>
                {entity.type === "contact" && <InquiryDirectContact locale={formLocale} />}
                <LocalizedInquiryForm locale={formLocale} directContact={entity.type === "contact"} />
              </> : null}
            </section>
            {block.id === "guide-summary" && <CatalogLinks locale={version.locale} article={entity} />}
            {isProduct && blockIndex === specsIndex ? quoteSection : null}
            {inlineImagePositions.includes(blockIndex) && version.images[inlineImagePositions.indexOf(blockIndex) + 1]
              ? articleImage(version.images[inlineImagePositions.indexOf(blockIndex) + 1], "localized-inline-image")
              : null}
            </Fragment>
          ))}

          {entity.type === "product_category" && entity.id !== "products-hub" ? (
            <InternalLinkList heading={text.related} links={categoryProductLinks(content)} />
          ) : null}
          {entity.type === "product" ? (
            <InternalLinkList heading={text.related} links={relatedProductLinks(content)} />
          ) : null}
          {entity.type === "projects" || entity.type === "case" ? <ProjectLinkList content={content} /> : null}
          {entity.type === "blog_index" ? <BlogIndexLinks version={version} /> : null}
          {entity.type === "blog" ? <BlogRelatedLinks locale={version.locale} entity={entity} headingLevel={extra.relatedHeadingLevel === "h3" ? "h3" : "h2"} /> : null}

          {version.internalLinks.length ? (
            <section className="localized-related" aria-labelledby={`${entity.id}-related`}>
              <h2 id={`${entity.id}-related`}>{text.related}</h2>
              <div>
                {version.internalLinks.flatMap((link) => {
                  const target = contentRepository.getPublishedVersion(link.targetContentId, version.locale);
                  return target ? [<a key={link.targetContentId} href={target.version.publicPath}>{link.label}</a>] : [];
                })}
              </div>
            </section>
          ) : null}

          {version.faq.length ? (
            <section className="localized-faq" aria-labelledby={`${entity.id}-faq`}>
              <h2 id={`${entity.id}-faq`}>{text.faq}</h2>
              {version.faq.map((item) => <details key={item.id}><summary>{item.question}</summary><p>{renderLocalizedInlineMarkdown(item.answer, version.publicPath)}</p></details>)}
            </section>
          ) : null}

          <section className="localized-final-cta">
            <h2>{ctaTitle}</h2>
            <p>{ctaText}</p>
            {isProduct ? <ProductQuoteLink name={version.h1} locale={version.locale} className="primary-cta" showLeadTime /> : <a className="primary-cta" href={contactPath}>{ctaLabel}</a>}
          </section>
          </>}
        </div>
      </article>
    </main>
  );
}
