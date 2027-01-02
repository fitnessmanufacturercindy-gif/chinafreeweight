import { resolveBlogLinks } from "../../../../lib/content/internal-links";
import { BlogRelatedLinks, CatalogLinks, EnglishProjectLinks } from "../../../components/i18n/InternalLinkLists";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { CmsDetail, cmsMetadata } from "../../../components/CmsPilot";
import { findCmsEntry } from "../../../../lib/content/wordpress";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Factory,
  FileText,
  Mail
} from "lucide-react";
import type { ResourceImage, ResourcePost } from "../../../resources/blogData";
import { inlineFormat } from "../../../resources/inline-markdown";
import { getAllPosts, getPostBySlug } from "../../../resources/blogData";
import { getEnglishPageMetadata } from "../../../../lib/seo/english-alternates";
import { siteName, siteUrl } from "../../../site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

type Faq = { question: string; answer: string };

// Unknown slugs may be WordPress pilot entries (findCmsEntry); notFound() still returns HTTP 404.
export const dynamicParams = true;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    const entry = await findCmsEntry("articles", slug);
    return entry ? cmsMetadata(entry) : {};
  }

  return {
    title: post.seoTitle,
    description: post.metaDescription,
    keywords: [post.primaryKeyword, ...post.secondaryKeywords],
    authors: [{ name: organizationGuides.has(post.slug) ? siteName : (post.author ?? "PowerBaseFit Technical Team"), url: "/factory" }],
    ...getEnglishPageMetadata(`/resources/${post.slug}`),
    openGraph: {
      type: "article",
      siteName,
      title: post.seoTitle,
      description: post.metaDescription,
      url: `/resources/${post.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [{ url: post.coverImage, alt: post.coverAlt }]
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.metaDescription,
      images: [post.coverImage]
    }
  };
}

function cleanMarkdown(text: string) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/^[-\d.\s]+/, "")
    .trim();
}

function getFaqs(content: string): Faq[] {
  const section = content.split(/^## (?:Frequently Asked Questions|[^\n]*\bFAQ\b)[^\n]*$/im)[1];
  if (!section) return [];
  const faqBody = section.split(/^(?:## |\*\*(?:Sources|Evidence))/m)[0];
  return faqBody
    .split(/^### /m)
    .slice(1)
    .map((entry) => {
      const [question, ...answer] = entry.trim().split("\n");
      return {
        question: cleanMarkdown(question),
        answer: cleanMarkdown(answer.join(" ").replace(/\n+/g, " "))
      };
    });
}

function slugify(value: string) {
  return cleanMarkdown(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseTableRow(line: string) {
  return line
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim());
}

function avifSibling(src: string) {
  if (!src.startsWith("/assets/") || !src.endsWith(".webp")) return undefined;
  const candidate = src.replace(/\.webp$/u, ".avif");
  return existsSync(join(process.cwd(), "public", candidate.replace(/^\//u, ""))) ? candidate : undefined;
}

function renderArticleImage(image: ResourceImage, key: string) {
  const avifSource = avifSibling(image.src);
  return (
    <figure className="article-image" key={key}>
      <picture>
        {avifSource ? <source srcSet={avifSource} type="image/avif" sizes="(max-width: 900px) 100vw, 900px" /> : null}
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          sizes="(max-width: 900px) 100vw, 900px"
        />
      </picture>
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}

const markdownImage = /^!\[(.*?)\]\((.*?)\)$/;

function renderMarkdown(content: string, images: ResourceImage[], publicPath: string, relatedLinks: ReactNode, catalog?: ReactNode) {
  const hasSummary = Boolean(catalog);
  const format = (text: string) => inlineFormat(text, publicPath);
  const lines = content.split("\n");
  const explicitImageSources = new Set(lines.flatMap((line) => {
    const image = line.trim().match(markdownImage);
    return image ? [image[2]] : [];
  }));
  const imagesBySrc = new Map(images.map((image) => [image.src, image]));
  const remainingImages = images.filter((image) => !explicitImageSources.has(image.src));
  const blocks: ReactNode[] = [];
  let index = 0;
  let h2Count = 0;
  let imageIndex = 0;
  let faqMode = false;
  let insertedRelatedLinks = false;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    const image = line.match(markdownImage);
    if (image) {
      const [, alt, src] = image;
      const metadata = imagesBySrc.get(src);
      blocks.push(renderArticleImage({
        src,
        alt,
        width: metadata?.width ?? 1600,
        height: metadata?.height ?? 900,
        caption: metadata?.caption ?? alt
      }, `markdown-image-${index}`));
      index += 1;
      continue;
    }

    if (line.startsWith("# ")) {
      index += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      h2Count += 1;
      faqMode = line.includes("Frequently Asked Questions") || /\bFAQ\b/i.test(line) ||
        (hasSummary && /^## Frequently asked questions/i.test(line));
      if ([4, 7].includes(h2Count) && remainingImages[imageIndex]) {
        blocks.push(renderArticleImage(remainingImages[imageIndex], `article-image-${imageIndex}`));
        imageIndex += 1;
      }
      if (faqMode && !insertedRelatedLinks) {
        blocks.push(relatedLinks);
        insertedRelatedLinks = true;
      }
      const heading = line.slice(3);
      blocks.push(
        <h2 className={heading.startsWith("Quick Answer") ? "quick-answer-heading" : undefined} id={slugify(heading)} key={`h2-${index}`}>
          {heading}
        </h2>
      );
      index += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      const heading = line.slice(4);
      blocks.push(
        <h3 className={faqMode ? "faq-question" : undefined} id={slugify(heading)} key={`h3-${index}`}>
          {heading}
        </h3>
      );
      index += 1;
      continue;
    }

    if (line.startsWith("| ") && lines[index + 1]?.trim().match(/^\|?\s*:?-+/)) {
      const headers = parseTableRow(line);
      index += 2;
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        rows.push(parseTableRow(lines[index].trim()));
        index += 1;
      }
      blocks.push(
        <div className="article-table-wrap" key={`table-${index}`}>
          <table>
            <thead>
              <tr>{headers.map((header) => <th key={header}>{format(header)}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={`row-${rowIndex}`}>
                  {row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{format(cell)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      if (catalog) {
        blocks.push(catalog);
        catalog = undefined;
      }
      continue;
    }

    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith("- ")) {
        items.push(lines[index].trim().slice(2));
        index += 1;
      }
      blocks.push(
        <ul className="article-checklist" key={`ul-${index}`}>
          {items.map((item) => <li key={item}><CheckCircle2 size={18} /> <span>{format(item)}</span></li>)}
        </ul>
      );
      continue;
    }

    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\. /.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^\d+\. /, ""));
        index += 1;
      }
      blocks.push(
        <ol className="article-steps" key={`ol-${index}`}>
          {items.map((item) => <li key={item}><span>{format(item)}</span></li>)}
        </ol>
      );
      continue;
    }

    if (/^CTA Button:/.test(line)) {
      blocks.push(
        <a className="article-inline-cta" href="/contact" key={`cta-${index}`}>
          {line.replace("CTA Button:", "").trim()} <ArrowRight size={18} />
        </a>
      );
      index += 1;
      continue;
    }

    if (/^\*\*(?:Sources|Evidence)/.test(line)) {
      faqMode = false;
    }

    const paragraphLines = [line];
    index += 1;
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^(#|\||- |\d+\. |CTA Button:|!\[)/.test(lines[index].trim())
    ) {
      paragraphLines.push(lines[index].trim());
      index += 1;
    }
    const paragraph = paragraphLines.join(" ");
    blocks.push(
      <p className={faqMode ? "faq-answer" : undefined} key={`p-${index}`}>
        {format(paragraph)}
      </p>
    );
  }

  while (imageIndex < remainingImages.length) {
    blocks.push(renderArticleImage(remainingImages[imageIndex], `article-image-tail-${imageIndex}`));
    imageIndex += 1;
  }
  if (!insertedRelatedLinks) blocks.push(relatedLinks);
  return blocks;
}

const organizationGuides = new Set([
  "cpu-vs-tpu-vs-rubber-dumbbells",
  "olympic-vs-standard-weight-plates",
  "hex-vs-round-dumbbells-commercial-gyms",
  "training-vs-competition-bumper-plates",
  "how-to-import-dumbbells-weight-plates-from-china",
  "evaluate-oem-gym-equipment-factory-china",
  "pre-shipment-inspection-dumbbells-weight-plates",
  "exw-fob-cif-ddp-free-weight-import-guide",
  "landed-cost-wholesale-free-weights",
  "where-to-source-oem-free-weights-china-vietnam-india-taiwan-europe",
  "how-are-dumbbells-weighed",
  "why-is-it-called-a-dumbbell",
  "verify-oem-free-weight-test-reports-certificates",
  "export-packaging-dumbbells-weight-plates",
  "oem-free-weight-supplier-quality-agreement-guide"
]);

function articleSchemas(post: ResourcePost, faqs: Faq[]) {
  const url = `${siteUrl}/resources/${post.slug}`;
  const organization = organizationGuides.has(post.slug)
    ? { "@type": "Organization", "@id": `${siteUrl}#organization`, name: siteName }
    : undefined;
  const images = [
    { src: post.coverImage, alt: post.coverAlt },
    ...post.articleImages
  ];
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      headline: post.title,
      description: post.metaDescription,
      image: [`${siteUrl}${post.coverImage}`, ...post.articleImages.map((image) => `${siteUrl}${image.src}`)],
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: organization ?? { "@type": "Organization", name: post.author ?? "PowerBaseFit Technical Team", url: `${siteUrl}/factory` },
      publisher: organization ?? {
        "@type": "Organization",
        name: siteName,
        logo: { "@type": "ImageObject", url: `${siteUrl}/assets/logo-readable.webp` }
      },
      about: post.secondaryKeywords,
      inLanguage: "en"
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      ...(organization ? { url } : {}),
      inLanguage: "en",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer }
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      inLanguage: "en",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Resources", item: `${siteUrl}/resources` },
        { "@type": "ListItem", position: 3, name: post.title, item: url }
      ]
    },
    ...images.map((image, index) => ({
      "@context": "https://schema.org",
      "@type": "ImageObject",
      "@id": `${url}#image-${index + 1}`,
      contentUrl: `${siteUrl}${image.src}`,
      caption: "caption" in image ? image.caption : image.alt,
      inLanguage: "en"
    }))
  ];
}

export default async function ResourceArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    const entry = await findCmsEntry("articles", slug);
    if (entry) return <CmsDetail entry={entry} />;
    notFound();
  }

  const faqs = getFaqs(post.content);
  const inlineGuides = new Set(Array.from(post.content.matchAll(/\]\((?:https?:\/\/[^/]+)?(\/resources\/[^)#?]+)/g), ([, path]) => path));
  const mapped = resolveBlogLinks(`/resources/${slug}`, "en");
  const linkedGuides = new Set([...inlineGuides, ...mapped.guides.map(({ href }) => href)]);
  const relatedPosts = getAllPosts().filter((item) =>
    item.slug !== slug && !linkedGuides.has(`/resources/${item.slug}`)
  ).slice(0, 4);
  const schemas = articleSchemas(post, faqs);
  const hasSummary = organizationGuides.has(slug);
  const inlineProducts = hasSummary
    ? new Set(Array.from(post.content.matchAll(/\]\((\/products\/[^)#?]+)/g), ([, path]) => path))
    : undefined;
  const catalog = <CatalogLinks key="catalog" locale="en" article={`/resources/${slug}`} exclude={inlineProducts} />;
  const coverAvif = avifSibling(post.coverImage);

  return (
    <main className="article-page">
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <section className="article-hero">
        <div className="article-hero-copy">
          <a className="back-link" href="/resources"><ArrowLeft size={17} /> Resource library</a>
          <span className="article-eyebrow">PowerBaseFit Technical Guide</span>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <span><Factory size={17} /> Manufacturer perspective</span>
            <span><BookOpen size={17} /> {post.readingTime}</span>
            <span>Updated {post.updatedAt}</span>
          </div>
        </div>
        {!post.inlineCover && <figure className="article-hero-media">
          <picture>
            {coverAvif ? <source srcSet={coverAvif} type="image/avif" sizes="(max-width: 900px) 100vw, 52vw" /> : null}
            <img src={post.coverImage} alt={post.coverAlt} width={post.coverWidth} height={post.coverHeight} fetchPriority="high" decoding="async" sizes="(max-width: 900px) 100vw, 52vw" />
          </picture>
        </figure>}
      </section>

      {!hasSummary && catalog}
      <div className="article-layout">
        <article className="article-content">{renderMarkdown(post.content, post.inlineCover ? [post.inlineCover, ...post.articleImages] : post.articleImages, `/resources/${post.slug}`,
          <BlogRelatedLinks key="mapped-related-links" exclude={inlineGuides} locale="en" englishPath={`/resources/${slug}`} />,
          hasSummary ? catalog : undefined
        )}</article>

        <aside className="article-sidebar" aria-label="Factory and enquiries">
          <div className="sidebar-card sidebar-products">
            <span>Manufacturing</span>
            <h2>Build the right free weight range</h2>
            <a href="/factory"><Factory size={18} /> Factory capabilities <ArrowRight size={16} /></a>
          </div>
          <div className="sidebar-card sidebar-cta">
            <FileText size={26} />
            <span>Buyer resources</span>
            <h2>Request the product catalog</h2>
            <p>Share your target products, weight range, market, and destination for a relevant catalog.</p>
            <a href="/contact">Request catalog <ArrowRight size={17} /></a>
          </div>
          <div className="sidebar-card sidebar-cta sidebar-cta-dark">
            <Mail size={26} />
            <span>OEM / Private label</span>
            <h2>Discuss a custom project</h2>
            <p>Prepare logo files, quantities, packaging needs, and your target delivery window.</p>
            <a href="/contact">Send an OEM inquiry <ArrowRight size={17} /></a>
          </div>
        </aside>
      </div>

      <EnglishProjectLinks pink={slug === "cpu-vs-tpu-vs-rubber-dumbbells"} chrome={slug === "how-to-choose-commercial-dumbbells"} />
      <section className="related-section">
        <div className="related-heading">
          <span>Continue researching</span>
          <h2>More free weight guides</h2>
        </div>
        <div className="related-grid">
          {relatedPosts.map((item) => (
            <a href={`/resources/${item.slug}`} key={item.slug}>
              <img src={item.coverImage} alt={item.coverAlt} loading="lazy" />
              <div><strong>{item.title}</strong></div>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
