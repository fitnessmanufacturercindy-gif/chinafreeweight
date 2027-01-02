import type { ContentBlock, ContentManifest } from "../../lib/content/types";
import copy from "./buyer-guide-summaries.json";

type Summary = {
  answer: string;
  columns: string[];
  rows: string[][];
  question: string;
  reply: string;
};

const summaries: Record<string, Record<string, Summary>> = copy;

// Apply after all locale builders so the article and its schema share one FAQ list.
export function withBuyerGuideSummaries(manifest: ContentManifest): ContentManifest {
  return {
    ...manifest,
    entities: manifest.entities.map((entity) => {
      const translations = summaries[entity.id];
      if (!translations) return entity;

      const versions = { ...entity.versions };
      for (const version of Object.values(entity.versions)) {
        const summary = translations[version.locale];
        if (!summary) continue;

        const { answer, columns, rows, question, reply } = summary;
        const body: ContentBlock[] = [
          { id: "guide-answer", type: "custom", content: answer, data: { component: "quick-answer" } },
          { id: "guide-summary", type: "specifications", data: { columns, rows } }
        ];
        for (const block of version.body) {
          if (block.data?.component === "quick-answer") {
            // Some trade guides put contract details after their opening paragraph.
            const details = block.content?.split(/\n\n+/).slice(1).join("\n\n");
            if (details && entity.id === "wholesale-free-weight-incoterms-import-guide") {
              body.push({ id: "contract-details", type: "rich_text", content: details });
            }
            continue;
          }
          // These Markdown editions already include the packaging table in the body.
          if (entity.id === "export-packaging-free-weights" && block.id === "section-13" &&
              (version.locale === "es" || version.locale === "pt-BR")) continue;
          body.push(block);
        }
        versions[version.locale] = {
          ...version,
          author: version.author?.name === "PowerBaseFit Technical Team" ? { ...version.author, name: "PowerBaseFit" } : version.author,
          updatedAt: "2027-01-02T08:00:00.000Z",
          body,
          faq: [...version.faq, { id: "guide-faq", question, answer: reply }]
        };
      }
      return { ...entity, versions };
    })
  };
}
