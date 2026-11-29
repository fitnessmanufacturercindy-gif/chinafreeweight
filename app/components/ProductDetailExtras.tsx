import type { ReactNode } from "react";
import { productGallerySrc, type ProductExtras, type ProductSpecs } from "../products/types";

function hasSpecValue(value: string) {
  return value.trim() !== "" && !/^(?:TBC|N\/A)$/iu.test(value.trim());
}

export function ProductSpecifications({ specs }: { specs?: ProductSpecs }) {
  const rows = specs?.rows?.filter(({ label, value }) => hasSpecValue(label) && hasSpecValue(value)) ?? [];
  const packaging = specs?.packaging?.filter(({ label, value }) => hasSpecValue(label) && hasSpecValue(value)) ?? [];
  const sizeTable = specs?.sizeTable;
  const columns = sizeTable?.columns ?? [];
  const sizes = columns.length && columns.every(hasSpecValue)
    ? sizeTable?.rows.filter((row) => row.length === columns.length && row.every(hasSpecValue)) ?? []
    : [];

  if (!rows.length && !sizes.length && !packaging.length) return null;

  const width = Math.max(2, sizes.length ? columns.length : 0);

  return (
    <section className="products-section">
      <div className="localized-table-wrap">
        <table>
          <caption>Specifications</caption>
          {[
            { label: null, entries: rows },
            { label: "Packaging", entries: packaging }
          ].map(({ label, entries }) => entries.length ? (
            <tbody key={label ?? "Specifications"}>
              {label ? <tr><th scope="rowgroup" colSpan={width}>{label}</th></tr> : null}
              {entries.map(({ label, value, note }, index) => (
                <tr key={index}>
                  <th scope="row">{label}</th>
                  <td colSpan={width - 1}>{value}{note && hasSpecValue(note) ? <><br /><small>{note}</small></> : null}</td>
                </tr>
              ))}
            </tbody>
          ) : null)}
          {sizes.length ? (
            <tbody>
              <tr><th scope="rowgroup" colSpan={width}>{sizeTable?.caption?.trim() || "Dimensions"}</th></tr>
              <tr>{columns.map((column, index) => (
                <th scope="col" key={index} colSpan={index === columns.length - 1 ? width - columns.length + 1 : undefined}>{column}</th>
              ))}</tr>
              {sizes.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, index) => (
                    <td key={index} colSpan={index === row.length - 1 ? width - row.length + 1 : undefined}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          ) : null}
        </table>
      </div>
    </section>
  );
}

type ProductWithExtras = ProductExtras & { name: string; slug: string };

export function ProductComparison({ product, siblings, categoryPath, children }: {
  product: ProductWithExtras;
  siblings: ReadonlyArray<{ slug: string; name: string }>;
  categoryPath: string;
  children: ReactNode;
}) {
  const differentiators = product.differentiators?.filter((item) => item.trim()) ?? [];
  const comparisons = product.compareWith?.flatMap(({ slug, difference }) => {
    if (slug === product.slug || !difference.trim()) return [];
    const sibling = siblings.find((item) => item.slug === slug);
    return sibling ? [{ ...sibling, difference }] : [];
  }) ?? [];

  if (!differentiators.length && !comparisons.length) return children;

  return (
    <ul>
      {differentiators.map((item) => <li key={item}>{item}</li>)}
      {comparisons.map(({ slug, name, difference }) => (
        <li key={slug}><a href={`${categoryPath}/${slug}`}>{name}</a> – {difference}</li>
      ))}
    </ul>
  );
}

export function ProductQuickAnswer({ product }: { product: ProductWithExtras }) {
  if (!product.quickAnswer?.trim()) return null;

  return (
    <section className="products-section product-quick-answer" aria-labelledby="quick-answer-title">
      <span>Quick answer</span>
      <h2 id="quick-answer-title">What should buyers know about the {product.name}?</h2>
      <p>{product.quickAnswer}</p>
    </section>
  );
}

export function ProductGallery({ product, children, videoCaption }: {
  product: ProductWithExtras;
  children?: ReactNode;
  videoCaption?: string;
}) {
  const gallery = product.gallery?.filter((image) => productGallerySrc(image).trim()) ?? [];
  if (!gallery.length && !product.video?.trim()) return null;

  return (
    <section className="products-section product-gallery-strip">
      <div className="section-heading-wide">
        <div>
          <span>Product photos</span>
          <h2>Real product details for quotation review</h2>
        </div>
        {children}
      </div>
      <div className="detail-photo-grid">
        {gallery.map((image, index) => {
          const src = productGallerySrc(image);
          const caption = typeof image === "string" ? undefined : image.caption?.trim();
          const alt = caption ? `${product.name} – ${caption}` : `${product.name} product detail ${index + 1}`;
          return <img src={src} alt={alt} key={src} loading="lazy" decoding="async" />;
        })}
        {product.video?.trim() ? (
          <figure className="product-detail-video">
            <video controls playsInline preload="metadata" poster={product.videoPoster}>
              <source src={product.video} type="video/mp4" />
              Your browser does not support the product video.
            </video>
            {videoCaption ? <figcaption>{videoCaption}</figcaption> : null}
          </figure>
        ) : null}
      </div>
    </section>
  );
}

export function ProductFaqJsonLd({ faqs }: { faqs: NonNullable<ProductExtras["faqs"]> }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer
      }
    }))
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
