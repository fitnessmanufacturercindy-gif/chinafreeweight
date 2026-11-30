import { localizedWhatsAppLabels, localizedWhatsAppMessages } from "../../lib/whatsapp";
import { NextIntlClientProvider } from "next-intl";
import type { Metadata } from "next";
import "../globals.css";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getLocaleByRouteLocale } from "../../i18n/locale-registry";
import LocalizedSiteFooter from "../components/i18n/LocalizedSiteFooter";
import LocalizedSiteHeader from "../components/i18n/LocalizedSiteHeader";
import RootDocument from "../components/RootDocument";
import { siteUrl } from "../site";

export const metadata: Metadata = { metadataBase: new URL(siteUrl) };

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  const definition = getLocaleByRouteLocale(locale);
  if (!definition || definition.default || !definition.public) notFound();

  setRequestLocale(locale);
  const spanish = definition.internalLocale === "es";
  const german = definition.internalLocale === "de";
  const french = definition.internalLocale === "fr";
  const vietnamese = definition.internalLocale === "vi";
  const swedish = definition.internalLocale === "sv";
  const italian = definition.internalLocale === "it";
  const korean = definition.internalLocale === "ko";
  const indonesian = definition.internalLocale === "id";
  const polish = definition.internalLocale === "pl";
  const dutch = definition.internalLocale === "nl";

  return (
    <RootDocument
      lang={definition.internalLocale}
      direction={definition.direction}
      header={<LocalizedSiteHeader locale={definition.internalLocale} />}
      footer={<LocalizedSiteFooter locale={definition.internalLocale} />}
      whatsAppLabel={localizedWhatsAppLabels[definition.internalLocale] ?? localizedWhatsAppLabels["pt-BR"]}
      whatsAppMessage={localizedWhatsAppMessages[definition.internalLocale] ?? localizedWhatsAppMessages["pt-BR"]}
      schemaLocale={definition.internalLocale === "pt-BR" ? "pt-BR" : spanish ? "es" : german ? "de" : french ? "fr" : vietnamese ? "vi" : swedish ? "sv" : italian ? "it" : korean ? "ko" : indonesian ? "id" : polish ? "pl" : dutch ? "nl" : undefined}
    >
      <NextIntlClientProvider locale={definition.internalLocale} messages={{}}>
        {children}
      </NextIntlClientProvider>
    </RootDocument>
  );
}
