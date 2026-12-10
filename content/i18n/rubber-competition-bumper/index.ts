import type { InternalLocale } from "../../../i18n/locale-registry";
import type { ContentManifest, PublishedContent } from "../../../lib/content/types";
import { germanBumperOverride } from "./de";
import { spanishBumperOverride } from "./es";
import { frenchBumperOverride } from "./fr";
import { brazilianBumperOverride } from "./pt-br";
import { englishBumperOverride } from "./en";
import { italianBumperOverride } from "./it";
import { dutchBumperOverride } from "./nl";
import { swedishBumperOverride } from "./sv";
import { polishBumperOverride } from "./pl";
import { vietnameseBumperOverride } from "./vi";
import { indonesianBumperOverride } from "./id";
import { koreanBumperOverride } from "./ko";
import type { BumperOverride } from "./types";

export const bumperSlug = "rubber-competition-bumper-plate";
export const bumperPath = `/products/weight-plates/${bumperSlug}`;
export const bumperOverrides: Partial<Record<InternalLocale, BumperOverride>> = {
  en: englishBumperOverride,
  de: germanBumperOverride,
  fr: frenchBumperOverride,
  es: spanishBumperOverride,
  "pt-BR": brazilianBumperOverride,
  it: italianBumperOverride,
  nl: dutchBumperOverride,
  sv: swedishBumperOverride,
  pl: polishBumperOverride,
  vi: vietnameseBumperOverride,
  id: indonesianBumperOverride,
  ko: koreanBumperOverride,
};

export function getBumperOverride(englishPath: string | undefined, locale: InternalLocale) {
  return englishPath === bumperPath ? bumperOverrides[locale] : undefined;
}

export function withBumperOverride(content: PublishedContent): PublishedContent {
  const { entity, version } = content;
  const override = getBumperOverride(entity.versions.en?.publicPath, version.locale);
  if (!override) return content;

  const images = [override.hero, ...override.gallery, ...override.customSections.flatMap(({ image }) => image ? [image] : [])];
  return {
    entity,
    version: {
      ...version,
      title: override.title,
      description: override.description,
      h1: override.h1,
      updatedAt: override.updatedAt,
      images: [...new Map(images.map((image) => [image.src, image])).values()],
      schemaData: {
        ...version.schemaData,
        price: undefined,
        priceCurrency: undefined,
        breadcrumbs: version.schemaData.breadcrumbs?.map((item) => item.path === version.publicPath ? { ...item, name: override.h1 } : item)
          ?? (version.locale === "en" ? [
            { name: "Home", path: "/" },
            { name: "Weight Plates", path: "/products/weight-plates" },
            { name: override.h1, path: bumperPath },
          ] : undefined),
      },
      faq: override.faqs.map((faq, index) => ({ id: `bumper-faq-${index + 1}`, ...faq })),
    },
  };
}

/** Keep sitemap dates in sync while retaining the catalog labels used by sibling pages. */
export function withBumperUpdateDates(manifest: ContentManifest): ContentManifest {
  return {
    ...manifest,
    entities: manifest.entities.map((entity) => {
      if (entity.versions.en?.publicPath !== bumperPath) return entity;
      const versions = { ...entity.versions };
      for (const version of Object.values(versions)) {
        if (!version) continue;
        const override = bumperOverrides[version.locale];
        if (override) versions[version.locale] = { ...version, updatedAt: override.updatedAt };
      }
      return { ...entity, versions };
    }),
  };
}
