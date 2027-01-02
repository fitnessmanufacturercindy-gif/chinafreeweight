import { withBumperOverride } from "../../../content/i18n/rubber-competition-bumper";
import WhatsAppButton from "../../components/WhatsAppButton";
import { catalogWhatsAppMessage, localizedWhatsAppLabels, localizedWhatsAppMessages } from "../../../lib/whatsapp";
import { sitemapPageUrl } from "../../../lib/seo/sitemap-eligibility";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedPageTemplate, { OrderedArticle } from "../../components/i18n/LocalizedPageTemplate";
import IndonesianMirrorPage from "../../components/i18n/IndonesianMirrorPage";
import { getLocaleByInternalLocale, getLocaleByRouteLocale } from "../../../i18n/locale-registry";
import { contentRepository } from "../../../lib/content/repository";
import { buildLocalizedMetadata } from "../../../lib/seo/metadata";
import { asJsonLdDocument, buildLocalizedSchemaGraph } from "../../../lib/seo/schema";
import { siteName, siteUrl } from "../../site";
import { getSitemapLanguages } from "../../sitemap-languages";

type LocalizedPageProps = {
  params: Promise<{ locale: string; segments?: string[] }>;
};

// Only published locale paths are generated. Unlisted paths use the global 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return contentRepository.listPublished().flatMap(({ version }) => {
    if (version.locale === "en") return [];
    const definition = getLocaleByInternalLocale(version.locale);
    if (!definition?.public) return [];
    return [{
      locale: definition.routeLocale,
      segments: version.publicPath.split("/").filter(Boolean).slice(1)
    }];
  });
}

function pathFromParams(locale: string, segments: string[] | undefined): string {
  return `/${[locale, ...(segments ?? [])].join("/")}`;
}

async function resolveContent(params: LocalizedPageProps["params"]) {
  const { locale, segments } = await params;
  const definition = getLocaleByRouteLocale(locale);
  if (!definition || definition.default || !definition.public) return undefined;
  const content = contentRepository.resolvePublishedPath(definition.internalLocale, pathFromParams(locale, segments));
  return content && withBumperOverride(content);
}

export async function generateMetadata({ params }: LocalizedPageProps): Promise<Metadata> {
  const content = await resolveContent(params);
  if (!content) return { robots: { index: false, follow: false } };
  return buildLocalizedMetadata(content, contentRepository, siteUrl, siteName, getSitemapLanguages());
}

export default async function LocalizedPage({ params }: LocalizedPageProps) {
  const content = await resolveContent(params);
  if (!content) notFound();

  const { entity, version } = content;
  const isProduct = entity.type === "product";
  const isCatalog = isProduct || entity.type === "product_category";
  const jsonLd = asJsonLdDocument(buildLocalizedSchemaGraph(content, siteUrl));

  return (
    <>
      <WhatsAppButton
        catalog={isCatalog}
        label={localizedWhatsAppLabels[version.locale]}
        message={isCatalog
          ? catalogWhatsAppMessage(version.h1, sitemapPageUrl(version.publicPath, siteUrl), version.locale)
          : localizedWhatsAppMessages[version.locale]}
        productName={isProduct ? version.h1 : undefined}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {version.schemaData.extra?.orderedArticle ? <OrderedArticle content={content} /> : content.version.locale === "id" || content.version.locale === "pl" || content.version.locale === "nl" ? <IndonesianMirrorPage content={content} /> : <LocalizedPageTemplate content={content} />}
    </>
  );
}
