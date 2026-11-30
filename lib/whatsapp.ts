import type { InternalLocale } from "../i18n/locale-registry";

export const localizedWhatsAppMessages: Partial<Record<InternalLocale, string>> = {
  ar: "مرحبًا، أود الحصول على معلومات عن معدات PowerBaseFit وعرض سعر للشراء التجاري.",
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

const englishWhatsAppFieldPrompts = {
  page: "Page",
  quantity: "Target quantity",
  country: "Destination country",
  branding: "Logo or packaging requirements"
};

export const localizedWhatsAppFieldPrompts: Partial<Record<InternalLocale, { page: string; quantity: string; country: string; branding: string }>> = {
  ar: { page: "الصفحة", quantity: "الكمية التقريبية", country: "بلد الوجهة", branding: "متطلبات الشعار أو التغليف" },
  nl: { page: "Pagina", quantity: "Geschatte hoeveelheid", country: "Land van bestemming", branding: "Wensen voor logo of verpakking" },
  pl: { page: "Strona", quantity: "Szacowana ilość", country: "Kraj dostawy", branding: "Wymagania dotyczące logo lub opakowania" },
  id: { page: "Halaman", quantity: "Perkiraan jumlah", country: "Negara tujuan", branding: "Ketentuan logo atau kemasan" },
  ko: { page: "페이지", quantity: "예상 수량", country: "배송 국가", branding: "로고 또는 포장 요구 사항" },
  it: { page: "Pagina", quantity: "Quantità stimata", country: "Paese di destinazione", branding: "Requisiti per logo o imballaggio" },
  sv: { page: "Sida", quantity: "Beräknad kvantitet", country: "Destinationsland", branding: "Krav på logotyp eller förpackning" },
  vi: { page: "Trang", quantity: "Số lượng dự kiến", country: "Quốc gia nhận hàng", branding: "Yêu cầu về logo hoặc bao bì" },
  fr: { page: "Page", quantity: "Quantité estimée", country: "Pays de destination", branding: "Exigences relatives au logo ou à l’emballage" },
  de: { page: "Seite", quantity: "Voraussichtliche Menge", country: "Zielland", branding: "Anforderungen an Logo oder Verpackung" },
  es: { page: "Página", quantity: "Cantidad estimada", country: "País de destino", branding: "Requisitos de logotipo o embalaje" },
  "pt-BR": { page: "Página", quantity: "Quantidade estimada", country: "País de destino", branding: "Requisitos de logo ou embalagem" }
};

export function catalogWhatsAppMessage(name: string, canonical: string, locale: InternalLocale = "en") {
  const localizedMessage = localizedWhatsAppMessages[locale];
  const introduction = localizedMessage
    ? `${localizedMessage.slice(0, -1)}: ${name}.`
    : `Hello PowerBaseFit, I'm interested in ${name}.`;
  const { page, quantity, country, branding } = localizedWhatsAppFieldPrompts[locale] ?? englishWhatsAppFieldPrompts;
  const colon = locale === "fr" ? "\u00a0:" : ":";
  return `${introduction} ${page}${colon} ${canonical}. ${quantity}${colon} / ${country}${colon} / ${branding}${colon}`;
}

export const localizedWhatsAppLabels: Partial<Record<InternalLocale, string>> = {
  ar: "تواصل مع PowerBaseFit عبر واتساب",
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
