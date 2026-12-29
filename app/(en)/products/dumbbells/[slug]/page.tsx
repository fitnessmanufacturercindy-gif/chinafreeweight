import { EnglishProjectLinks } from "../../../../components/i18n/InternalLinkLists";
import ProductQuoteForm, { ProductQuoteLink } from "../../../../components/ProductQuoteForm";
import TrustStrip from "../../../../components/TrustStrip";
﻿import WhatsAppButton from "../../../../components/WhatsAppButton";
import { catalogWhatsAppMessage } from "../../../../../lib/whatsapp";
import type { Metadata } from "next";
import { nextSiblingProducts } from "../../../../../lib/content/internal-links";
import { notFound } from "next/navigation";
import { CmsDetail, cmsMetadata } from "../../../../components/CmsPilot";
import { findCmsEntry } from "../../../../../lib/content/wordpress";
import { ArrowRight, CheckCircle2, Factory, PackageCheck, ShieldCheck } from "lucide-react";
import MegaMenu from "../../../../components/MegaMenu";
import { ProductComparison, ProductFaqJsonLd, ProductGallery, ProductQuickAnswer, ProductSpecifications } from "../../../../components/ProductDetailExtras";
import { siteUrl, sourcingFacts } from "../../../../site";
import { dumbbellProducts, getDumbbellProduct } from "../../../../products/dumbbells/productData";
import { getEnglishPageMetadata } from "../../../../../lib/seo/english-alternates";
import { buildProductPageJsonLd } from "../../../../../lib/seo/schema";
import { productGallerySrc } from "../../../../products/types";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Unknown slugs may be WordPress pilot entries (findCmsEntry); notFound() still returns HTTP 404.
export const dynamicParams = true;

export function generateStaticParams() {
  return dumbbellProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getDumbbellProduct(slug);

  if (!product) {
    const entry = await findCmsEntry("products", slug, "dumbbells");
    return entry ? cmsMetadata(entry) : {};
  }

  return {
    title: product.metaTitle ?? `${product.name} | ${product.range} | PowerBaseFit Dumbbell Supplier`,
    description: product.metaDescription ?? `${product.name} from PowerBaseFit. ${product.copy} Weight range: ${product.range}. OEM dumbbell customization and export support for global gym equipment buyers.`,
    keywords: product.seoKeywords ?? [product.seoKeyword, "commercial dumbbells", "OEM dumbbell supplier"],
    ...getEnglishPageMetadata(`/products/dumbbells/${product.slug}`),
    openGraph: {
      title: product.metaTitle ?? product.name,
      description: product.metaDescription ?? product.copy,
      url: `/products/dumbbells/${product.slug}`,
      type: "website",
      images: [{ url: product.image, alt: `${product.name} product photo` }]
    }
  };
}

export default async function DumbbellDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getDumbbellProduct(slug);

  if (!product) {
    const entry = await findCmsEntry("products", slug, "dumbbells");
    if (entry) return <CmsDetail entry={entry} />;
    notFound();
  }

  const related = nextSiblingProducts(dumbbellProducts, product.slug, (item) => item.slug);
  const faqs = product.faqs?.length ? product.faqs : [
    {
      question: "Can this product support OEM customization?",
      answer: "Yes. Logo, color details, packaging, and carton marks can be discussed based on the selected material, target quantity, and buyer market."
    },
    {
      question: "What information is needed for quotation?",
      answer: "Send the product name, weight range, quantity, destination country, packaging requirements, and any logo or sample request."
    },
    { question: "What is the MOQ for this dumbbell?", answer: sourcingFacts.moq },
    { question: "How are dumbbells packed for export?", answer: sourcingFacts.packaging },
    { question: "What is the usual lead time?", answer: sourcingFacts.leadTime },
    {
      question: "Can this be ordered with other free weight products?",
      answer: "Yes. Dumbbells can be planned together with weight plates, racks, benches, bars, and gym accessories for mixed container orders."
    },
    {
      question: "Is this suitable for commercial gym use?",
      answer: "This depends on the selected material and use scenario. PowerBaseFit can help match the dumbbell type with commercial gym, retail, or OEM requirements."
    }
  ];
  const gallery = product.gallery?.map(productGallerySrc).filter((src) => src.trim());
  const jsonLd = buildProductPageJsonLd({
    url: `${siteUrl}/products/dumbbells/${product.slug}`,
    name: product.name,
    description: `${product.copy} Weight range: ${product.range}.`,
    sku: product.slug,
    images: (gallery?.length ? gallery : [product.image]).map((image) => `${siteUrl}${image}`),
    inLanguage: "en"
  });
  const hasExistingVideo = product.slug === "textured-rubber-hex-dumbbell" && product.video;
  const videoJsonLd = hasExistingVideo ? {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${product.name} product detail video`,
    description: `Real product video showing the ${product.name.toLowerCase()} head shape, surface texture, weight marking, and handle.`,
    thumbnailUrl: `${siteUrl}${product.videoPoster}`,
    contentUrl: `${siteUrl}${product.video}`,
    inLanguage: "en"
  } : null;

  const productUrl = `${siteUrl}/products/dumbbells/${product.slug}`;

  return <>
    <WhatsAppButton catalog message={catalogWhatsAppMessage(product.name, productUrl)} productName={product.name} />
    <main className="product-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductFaqJsonLd faqs={faqs} />
      {videoJsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }} /> : null}
      <header className="products-header">
        <a className="products-brand" href="/">
          <img src="/assets/logo-readable.webp" alt="PowerBaseFit" />
        </a>
        <nav aria-label="Product detail navigation">
          <MegaMenu />
          <a href="/factory">Factory</a>
          <a href="/resources">Resources</a>
          <a href="/projects">Projects</a>
          <a href="/contact">Contact</a>
        </nav>
        <a className="products-top-cta" href="/contact">
          Get a Quote <ArrowRight size={18} />
        </a>
      </header>

      <section className="product-detail-hero">
        <div className="product-detail-media">
          <img src={product.image} alt={`${product.name} for commercial gym equipment buyers`} width={900} height={700} loading="eager" fetchPriority="high" decoding="async" />
        </div>
        <div className="product-detail-copy">
          <a className="breadcrumb-link" href="/products/dumbbells">
            Dumbbells / {product.type}
          </a>
          <h1>{product.name}</h1>
          <p>{product.copy}</p>
          <div className="product-detail-specs">
            <div>
              <span>Weight range</span>
              <strong>{product.range}</strong>
            </div>
            <div>
              <span>Product type</span>
              <strong>{product.type}</strong>
            </div>
            <div>
              <span>Buyer focus</span>
              <strong>Gym projects, distributors, OEM brands</strong>
            </div>
          </div>
          <div className="hero-actions">
            <ProductQuoteLink name={product.name} showLeadTime />
            <a className="secondary-button" href="/products/dumbbells">
              Back to Dumbbells
            </a>
          </div>
        </div>
      </section>
      <TrustStrip />

      <ProductSpecifications specs={product.specs} />
      <div className="products-section product-quote-actions"><ProductQuoteLink name={product.name} /></div>
      <ProductQuoteForm name={product.name} canonical={productUrl} />
      <ProductGallery
        product={product}
        videoCaption={hasExistingVideo ? "Real product video showing the textured rubber head, hex profile, weight marking, and knurled handle." : undefined}
      >
        <p>
          Review the dumbbell head, handle knurling, surface finish, and
          weight marking details before confirming custom logo or weight
          requirements.
        </p>
      </ProductGallery>
      <ProductQuickAnswer product={product} />

      <section className="products-section detail-seo-grid">
        <article>
          <span>Product overview</span>
          <h2>{product.name} for B2B gym equipment sourcing</h2>
          <p>
            This {product.name.toLowerCase()} is positioned for buyers who need
            reliable free weight products for commercial gym projects,
            wholesale programs, or private label fitness equipment lines. The
            key sourcing point is to confirm the weight range, finish, logo
            requirement, packaging method, and shipment plan before bulk
            production.
          </p>
          <p>{product.buyerNotes}</p>
        </article>
        <article>
          <span>Buyer decision guide</span>
          <h2>What buyers usually compare</h2>
          <ProductComparison product={product} siblings={dumbbellProducts} categoryPath="/products/dumbbells">
            <p>
              Buyers evaluating this product usually compare durability, finish,
              weight range, order quantity, OEM options, and export packing. Clear
              answers to these points help the purchasing team prepare a faster
              and more accurate quotation request.
            </p>
          </ProductComparison>
        </article>
      </section>

      <section className="products-section detail-info-section">
        <div className="section-heading-wide">
          <div>
            <span>Product details</span>
            <h2>What buyers should confirm before ordering</h2>
          </div>
          <p>
            Clear product information helps importers, gym owners, and OEM
            buyers prepare accurate quotations and reduce back-and-forth
            communication.
          </p>
        </div>
        <div className="detail-list-grid">
          {product.details.map((item) => (
            <div key={item}>
              <CheckCircle2 size={21} />
              <span>{item}</span>
            </div>
          ))}
          <div>
            <ShieldCheck size={21} />
            <span>QC can include appearance review, weight range confirmation, packing check, and shipment inspection.</span>
          </div>
          <div>
            <PackageCheck size={21} />
            <span>Export packing can be planned for carton, pallet, mixed container, or gym project delivery.</span>
          </div>
          <div>
            <Factory size={21} />
            <span>OEM options depend on product material, logo position, quantity, and sample confirmation.</span>
          </div>
        </div>
      </section>

      <section className="products-section detail-applications">
        <div>
          <span>Applications</span>
          <h2>Where this dumbbell is commonly used</h2>
        </div>
        <div className="application-card-grid">
          {product.applications.map((item) => (
            <article key={item}>
              <h3>{item}</h3>
              <p>
                Suitable for buyers preparing product lists, gym layouts, dealer
                stock, or private label catalog planning.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="products-section detail-faq">
        <div className="section-heading-wide">
          <div>
            <span>FAQ</span>
            <h2>{product.name} sourcing questions</h2>
          </div>
        </div>
        <div className="faq-list">
          {faqs.map((item) => (
            <article key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <EnglishProjectLinks pink={product.slug === "cpu-dumbbell-kg"} chrome={product.slug === "chrome-dumbbell"} />
      <section className="products-section related-products">
        <div className="section-heading-wide">
          <div>
            <span>Related products</span>
            <h2>Other dumbbell options</h2>
          </div>
        </div>
        <div className="dumbbell-grid compact-related-grid">
          {related.map((item) => (
            <article className="dumbbell-card" key={item.slug}>
              <picture>
                <img src={item.image} alt={`${item.name} - ${item.range}`} loading="lazy" decoding="async" />
              </picture>
              <div>
                <span>{item.type}</span>
                <h3>
                  <a href={`/products/dumbbells/${item.slug}`}>{item.name}</a>
                </h3>
                <strong>{item.range}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="product-final-cta">
        <span>Product quotation</span>
        <h2>Send requirements for {product.name}</h2>
        <p>
          Share your target range, quantity, destination country, logo needs,
          and packing requirements. PowerBaseFit will prepare a practical quotation for
          your gym project, distributor order, or OEM product line.
        </p>
        <ProductQuoteLink name={product.name} />
      </section>
    </main>
  </>;
}
// The (en) route group preserves the existing public URL while allowing locale-specific root documents.
