import type { ReactNode } from "react";
import type { BumperImage, BumperOverride } from "../../content/i18n/rubber-competition-bumper/types";
import { renderLocalizedMarkdown } from "./i18n/renderLocalizedMarkdown";

function PlateImage({ image }: { image: BumperImage }) {
  return <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />;
}

export default function BumperProductSections({ override, path, inquiry }: {
  override: BumperOverride;
  path: string;
  inquiry: ReactNode;
}) {
  return (
    <div className="bumper-product-sections">
      {override.customSections.map(({ id, heading, body, table, afterTable, list, steps, image, examples, show, links }) => {
        const sectionTable = show?.includes("specs") ? override.specs : table;
        return (
          <section id={id} key={id} data-bumper-section={id}>
            <h2>{heading}</h2>
            {body ? renderLocalizedMarkdown(body, path) : null}
            {sectionTable ? (
              <div className="localized-table-wrap" data-bumper-specs={show?.includes("specs") || undefined}>
                <table>
                  {sectionTable.caption ? <caption>{sectionTable.caption}</caption> : null}
                  <thead><tr>{sectionTable.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
                  <tbody>
                    {sectionTable.rows.map((row, index) => <tr key={index}>{row.map((cell, column) => <td key={column}>{cell}</td>)}</tr>)}
                  </tbody>
                </table>
              </div>
            ) : null}
            {afterTable ? renderLocalizedMarkdown(afterTable, path) : null}
            {list ? <ul>{list.map((item) => <li key={item}>{item}</li>)}</ul> : null}
            {steps ? <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol> : null}
            {image ? <figure className="bumper-inline-image"><PlateImage image={image} />
              {image.caption ? <figcaption>{image.caption}</figcaption> : null}
            </figure> : null}
            {examples?.length ? <div className="bumper-logo-examples">{examples.map((item) => <figure key={item.id}><PlateImage image={item} /></figure>)}</div> : null}
            {show?.includes("colours") ? <ul className="bumper-colours">{override.colours.map((colour) => <li key={colour}>{colour}</li>)}</ul> : null}
            {show?.includes("gallery") ? <div className="bumper-gallery">{override.gallery.map((item) => <PlateImage image={item} key={item.id} />)}</div> : null}
            {show?.includes("faq") ? <div className="localized-faq" data-bumper-faq>{override.faqs.map(({ question, answer }) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}</div> : null}
            {links?.map(({ href, label, description }) => <p key={href}><a href={href}>{label}</a>{description ? ` — ${description}` : null}</p>)}
            {show?.includes("inquiry") ? inquiry : null}
          </section>
        );
      })}
      {override.customSections.some(({ show }) => show?.includes("inquiry")) ? null : inquiry}
    </div>
  );
}
