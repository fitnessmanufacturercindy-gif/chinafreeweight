import type { LocalizedImage } from "../../../lib/content/types";
import type { ProductSpecs } from "../../../app/products/types";

export type BumperImage = LocalizedImage & { width: number; height: number };
type BumperTable = NonNullable<ProductSpecs["sizeTable"]>;

export type BumperSection = {
  id: string;
  heading: string;
  /** Blank lines separate paragraphs. Supports links, bold text and level-three headings. */
  body?: string;
  table?: BumperTable;
  afterTable?: string;
  list?: string[];
  steps?: string[];
  image?: BumperImage;
  /** Custom-logo example photos shown as a row under the section content. */
  examples?: BumperImage[];
  show?: Array<"specs" | "colours" | "gallery" | "faq" | "inquiry">;
  links?: Array<{ href: string; label: string; description?: string }>;
};

export type BumperOverride = {
  title: string;
  description: string;
  h1: string;
  intro: string;
  categorySummary?: string;
  updatedAt: "2026-12-08";
  hero: BumperImage;
  gallery: BumperImage[];
  specs: BumperTable;
  colours: string[];
  faqs: Array<{ question: string; answer: string }>;
  customSections: BumperSection[];
};
