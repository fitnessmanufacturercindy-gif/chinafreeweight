import { EnglishProjectLinks } from "../../../../components/i18n/InternalLinkLists";
import { bumperPath, getBumperOverride, withBumperOverride } from "../../../../../content/i18n/rubber-competition-bumper";
import { contentRepository } from "../../../../../lib/content/repository";
import BumperProductSections from "../../../../components/BumperProductSections";
import ProductQuoteForm, { ProductQuoteLink } from "../../../../components/ProductQuoteForm";
import TrustStrip from "../../../../components/TrustStrip";
﻿import WhatsAppButton from "../../../../components/WhatsAppButton";
import { catalogWhatsAppMessage } from "../../../../../lib/whatsapp";
import type { Metadata } from "next";
import { nextSiblingProducts } from "../../../../../lib/content/internal-links";
import { notFound } from "next/navigation";
import { CmsDetail, cmsMetadata } from "../../../../components/CmsPilot";
import { findCmsEntry } from "../../../../../lib/content/wordpress";
import { ArrowRight, CheckCircle2, Factory, Globe2, PackageCheck, ShieldCheck } from "lucide-react";
import MegaMenu from "../../../../components/MegaMenu";
import { ProductComparison, ProductFaqJsonLd, ProductGallery, ProductQuickAnswer, ProductSpecifications } from "../../../../components/ProductDetailExtras";
import { siteUrl, sourcingFacts } from "../../../../site";
import { getWeightPlateProduct, weightPlateProducts } from "../../../../products/weight-plates/productData";
import { getEnglishPageMetadata } from "../../../../../lib/seo/english-alternates";
import { asJsonLdDocument, buildLocalizedSchemaGraph, buildProductPageJsonLd } from "../../../../../lib/seo/schema";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Unknown slugs may be WordPress pilot entries (findCmsEntry); notFound() still returns HTTP 404.
export const dynamicParams = true;

export function generateStaticParams() {
  return weightPlateProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getWeightPlateProduct(slug);

  if (!product) {
    const entry = await findCmsEntry("products", slug, "weight-plates");
    return entry ? cmsMetadata(entry) : {};
  }

  const override = getBumperOverride(`/products/weight-plates/${slug}`, "en");
  if (override) {
    return {
      title: override.title,
      description: override.description,
      ...getEnglishPageMetadata(bumperPath)
    };
  }

  return {
    title: `Weight Plates Manufacturer | ${product.name}`,
    description: `${product.name} from PowerBaseFit weight plates manufacturer. ${product.copy} OEM customization, commercial gym plates, and global supply for Europe, USA, Middle East, and South America.`,
    ...getEnglishPageMetadata(`/products/weight-plates/${product.slug}`)
  };
}

export default async function WeightPlateDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getWeightPlateProduct(slug);

  if (!product) {
    const entry = await findCmsEntry("products", slug, "weight-plates");
    if (entry) return <CmsDetail entry={entry} />;
    notFound();
  }

  const related = nextSiblingProducts(weightPlateProducts, product.slug, (item) => item.slug);
  const productUrl = `${siteUrl}/products/weight-plates/${product.slug}`;
  const override = getBumperOverride(`/products/weight-plates/${slug}`, "en");
  const bumperContent = override && contentRepository.resolvePublishedPath("en", bumperPath);
  const faqs = product.faqs?.length ? product.faqs : [
    { question: "What is the MOQ for this weight plate?", answer: sourcingFacts.moq },
    { question: "How do you control plate quality?", answer: sourcingFacts.quality },
    { question: "How are weight plates packed?", answer: sourcingFacts.packaging },
    { question: "What is the production lead time?", answer: sourcingFacts.leadTime }
  ];
  const jsonLd = bumperContent ? asJsonLdDocument(buildLocalizedSchemaGraph(withBumperOverride(bumperContent), siteUrl)) : buildProductPageJsonLd({
    url: productUrl,
    name: product.name,
    description: product.copy,
    images: [`${siteUrl}${product.image}`],
    inLanguage: "en"
  });

  const name = override?.h1 ?? product.name;
  const RelatedHeading = override ? "h3" : "h2";

  return <>
    <WhatsAppButton catalog message={catalogWhatsAppMessage(name, productUrl)} productName={name} />
    <main className="product-page" data-bumper-page={override ? "en" : undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {!override && product.faqs?.length ? <ProductFaqJsonLd faqs={faqs} /> : null}
      <header className="products-header">
        <a className="products-brand" href="/">
          <img src="/assets/logo-readable.webp" alt="PowerBaseFit" />
        </a>
        <nav aria-label="Weight plate detail navigation">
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
          <img src={product.image} alt={override?.hero.alt ?? `${product.name} for commercial gym plates`} width={override?.hero.width ?? 900} height={override?.hero.height ?? 700} loading="eager" fetchPriority="high" decoding="async" />
        </div>
        <div className="product-detail-copy">
          <a className="breadcrumb-link" href="/products/weight-plates">
            Weight Plates / {product.type}
          </a>
          <h1>{name}</h1>
          <p>{override?.intro ?? product.copy}</p>
          <div className="product-detail-specs">
            <div>
              <span>Plate range</span>
              <strong>{product.range}</strong>
            </div>
            <div>
              <span>Product style</span>
              <strong>{product.type}</strong>
            </div>
            <div>
              <span>Buyer focus</span>
              <strong>Commercial gyms, dealers, OEM brands</strong>
            </div>
          </div>
          <div className="hero-actions">
            <ProductQuoteLink name={name} showLeadTime />
            <a className="secondary-button" href="/products/weight-plates">
              Back to Weight Plates
            </a>
          </div>
        </div>
      </section>
      <TrustStrip />

      {override ? <BumperProductSections override={override} path={bumperPath} inquiry={
        <ProductQuoteForm name={name} canonical={productUrl} headingLevel="h3" />
      } /> : <>
      <ProductSpecifications specs={product.specs} />
      <div className="products-section product-quote-actions"><ProductQuoteLink name={product.name} /></div>
      <ProductQuoteForm name={product.name} canonical={productUrl} />
      <ProductGallery product={product} />
      <ProductQuickAnswer product={product} />

      <section className="products-section detail-seo-grid">
        <article>
          <span>Product Overview</span>
          <h2>{product.name} for B2B gym equipment sourcing</h2>
          <p>
            This {product.name.toLowerCase()} is supplied by PowerBaseFit as a weight
            plates manufacturer for importers, commercial gym buyers,
            distributors, and private label fitness brands. It is positioned
            for buyers who need clear plate style, material, weight range,
            packing method, and shipment planning before placing a bulk order.
          </p>
          <p>{product.buyerNotes}</p>
        </article>
        <article>
          <span>Material & Construction</span>
          <h2>Built for commercial gym plates and export supply</h2>
          <p>{product.material}</p>
          <p>
            As a gym equipment supplier, PowerBaseFit helps buyers compare material
            choice, finish, center hole accuracy, plate handling, and OEM
            customization before confirming production.
          </p>
        </article>
      </section>

      <section className="products-section detail-seo-grid">
        <article>
          <span>Manufacturing Process</span>
          <h2>Factory process and quality control</h2>
          <p>{product.process}</p>
          <p>
            QC can include surface finish review, center insert inspection,
            durability testing, weight tolerance checking, packaging inspection,
            and final export documentation before shipment.
          </p>
        </article>
        <article>
          <span>Global Shipping & Supply</span>
          <h2>Europe, USA, Middle East, and South America supply</h2>
          <p>
            PowerBaseFit supports Europe / USA / Middle East / South America supply for
            commercial gym projects, dealer stock programs, and OEM fitness
            brands. Plate orders can be planned with dumbbells, racks, benches,
            barbells, and gym accessories in mixed containers.
          </p>
        </article>
      </section>

      <section className="products-section detail-info-section">
        <div className="section-heading-wide">
          <div>
            <span>Features & Advantages</span>
            <h2>Why buyers choose this plate style</h2>
          </div>
          <ProductComparison product={product} siblings={weightPlateProducts} categoryPath="/products/weight-plates">
            <p>
              Each weight plate style should be evaluated by material, handling,
              finish quality, weight marking, packaging, and target application.
            </p>
          </ProductComparison>
        </div>
        <div className="detail-list-grid">
          {product.features.map((item) => (
            <div key={item}>
              <CheckCircle2 size={21} />
              <span>{item}</span>
            </div>
          ))}
          <div>
            <ShieldCheck size={21} />
            <span>Suitable for commercial gym plates, dealer programs, and private label product lines.</span>
          </div>
          <div>
            <Factory size={21} />
            <span>Produced by a weight plates manufacturer with OEM and export packing support.</span>
          </div>
          <div>
            <Globe2 size={21} />
            <span>Global shipment planning available for Europe, USA, Middle East, and South America.</span>
          </div>
        </div>
      </section>

      <section className="products-section detail-applications">
        <div>
          <span>Application Scenarios</span>
          <h2>Commercial gym and home gym use</h2>
        </div>
        <div className="application-card-grid">
          {product.applications.map((item) => (
            <article key={item}>
              <h3>{item}</h3>
              <p>
                Suitable for buyers preparing gym layouts, product lists,
                dealer inventory, or private label plate programs.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="products-section detail-info-section">
        <div className="section-heading-wide">
          <div>
            <span>OEM Customization Options</span>
            <h2>Custom plate details for your brand</h2>
          </div>
          <p>
            OEM options depend on material, target quantity, plate style, logo
            position, packaging requirements, and destination market.
          </p>
        </div>
        <div className="detail-list-grid">
          {product.oemOptions.map((item) => (
            <div key={item}>
              <PackageCheck size={21} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="products-section detail-faq">
        <div className="section-heading-wide">
          <div>
            <span>Buyer FAQ</span>
            <h2>{product.name} sourcing questions</h2>
          </div>
          <p>
            These answers help buyers compare quality, MOQ, packing, and lead
            time before requesting a weight plate quotation.
          </p>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <article key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      </>}

      <EnglishProjectLinks pink={product.slug === "cpu-grip-plate" || product.slug === "cpu-bumper-plate"} />
      <section className="products-section related-products">
        <div className="section-heading-wide">
          <div>
            <span>Related weight plates</span>
            <RelatedHeading>More Weight Plates products</RelatedHeading>
          </div>
          <p>
            Continue comparing plate styles before sending your final product
            list for quotation.
          </p>
        </div>
        <div className="dumbbell-grid compact-related-grid">
          {related.map((item) => (
            <article className="dumbbell-card" key={item.slug}>
              <picture>
                <img src={item.image} alt={`${item.name} from PowerBaseFit`} loading="lazy" decoding="async" />
              </picture>
              <div>
                <span>{item.type}</span>
                <h3>
                  <a href={`/products/weight-plates/${item.slug}`}>{item.name}</a>
                </h3>
                <strong>{item.range}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      {override ? null : <section className="product-final-cta">
        <span>Product quotation</span>
        <h2>Send requirements for {product.name}</h2>
        <p>
          Share plate style, target quantity, KG/LB range, logo needs,
          packaging requirements, and destination country. PowerBaseFit will prepare a
          practical quotation for your gym project or wholesale plate program.
        </p>
        <div className="hero-actions">
          <ProductQuoteLink name={product.name} />
          <a className="secondary-button" href="/products/weight-plates">
            Back to Weight Plates
          </a>
        </div>
      </section>}
    </main>
  </>;
}
// The (en) route group preserves the existing public URL while allowing locale-specific root documents.
