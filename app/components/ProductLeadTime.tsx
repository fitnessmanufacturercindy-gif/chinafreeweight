import React from "react";
import type { InternalLocale } from "../../i18n/locale-registry";

export const productLeadTime = {
  en: "Lead time: about 10 days after deposit",
  "pt-BR": "Prazo de entrega: cerca de 10 dias após o recebimento do adiantamento",
  es: "Plazo de entrega: unos 10 días tras recibir el anticipo",
  de: "Lieferzeit: ca. 10 Tage nach Eingang der Anzahlung",
  fr: "Délai de livraison : environ 10 jours après réception de l’acompte",
  vi: "Thời gian giao hàng: khoảng 10 ngày sau khi nhận tiền đặt cọc",
  sv: "Leveranstid: cirka 10 dagar efter mottagen handpenning",
  it: "Tempi di consegna: circa 10 giorni dal ricevimento dell’acconto",
  nl: "Levertijd: circa 10 dagen na ontvangst van de aanbetaling",
  ar: "مدة التسليم: نحو 10 أيام بعد استلام الدفعة المقدّمة",
  ko: "납기: 계약금 입금 후 약 10일",
  id: "Waktu pengiriman: sekitar 10 hari setelah uang muka diterima",
  pl: "Czas realizacji: około 10 dni od otrzymania zaliczki"
};

export default function ProductLeadTime({ locale }: { locale: InternalLocale }) {
  return <small className="product-lead-time">{productLeadTime[locale === "ja" || locale === "ru" ? "en" : locale]}</small>;
}
