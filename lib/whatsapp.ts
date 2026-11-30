import type { InternalLocale } from "../i18n/locale-registry";

export const localizedWhatsAppMessages: Partial<Record<InternalLocale, string>> = {
  "nl": "Goedendag, ik ontvang graag productinformatie en een B2B-offerte van PowerBaseFit voor de Nederlandse markt.",
  "pl": "Dzień dobry, proszę o informacje produktowe i ofertę B2B na sprzęt fitness PowerBaseFit dla rynku polskiego.",
  "id": "Halo, saya ingin meminta informasi produk dan penawaran B2B peralatan gym PowerBaseFit untuk pasar Indonesia.",
  "ko": "안녕하세요. PowerBaseFit 상업용 피트니스 장비의 B2B 제품 정보와 견적을 요청합니다.",
  "it": "Buongiorno, desidero informazioni e un preventivo B2B per attrezzature fitness PowerBaseFit.",
  "sv": "Hej, jag vill ha information och en B2B-offert på gymutrustning från PowerBaseFit.",
  "vi": "Xin chào, tôi cần thông tin và báo giá B2B cho thiết bị phòng gym PowerBaseFit.",
  "fr": "Bonjour, je souhaite obtenir des informations et un devis B2B pour des équipements de musculation PowerBaseFit.",
  "de": "Guten Tag, ich interessiere mich für Fitnessstudio-Ausstattung von PowerBaseFit und möchte ein B2B-Angebot anfragen.",
  "es": "Hola, me interesan los equipos de PowerBaseFit. Quisiera recibir información para una cotización B2B.",
  "pt-BR": "Olá, tenho interesse nos equipamentos da PowerBaseFit. Gostaria de receber mais informações para uma cotação B2B."
};

export function catalogWhatsAppMessage(name: string, canonical: string, locale: InternalLocale = "en") {
  const localizedMessage = localizedWhatsAppMessages[locale];
  const introduction = localizedMessage
    ? `${localizedMessage.slice(0, -1)}: ${name}.`
    : `Hello PowerBaseFit, I'm interested in ${name}.`;
  return `${introduction} Page: ${canonical}. Target quantity: / Destination country: / Logo or packaging requirements:`;
}

export const localizedWhatsAppLabels: Partial<Record<InternalLocale, string>> = {
  "nl": "Neem via WhatsApp contact op met PowerBaseFit",
  "pl": "Skontaktuj się z PowerBaseFit przez WhatsApp",
  "id": "Hubungi PowerBaseFit melalui WhatsApp",
  "ko": "WhatsApp으로 PowerBaseFit에 문의",
  "it": "Contatta PowerBaseFit su WhatsApp",
  "sv": "Kontakta PowerBaseFit via WhatsApp",
  "vi": "Liên hệ PowerBaseFit qua WhatsApp",
  "fr": "Contacter PowerBaseFit sur WhatsApp",
  "de": "PowerBaseFit per WhatsApp kontaktieren",
  "es": "Hable con PowerBaseFit por WhatsApp",
  "pt-BR": "Fale com a PowerBaseFit pelo WhatsApp"
};
