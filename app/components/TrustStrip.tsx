import React from "react";
import type { InternalLocale } from "../../i18n/locale-registry";
import CountUp from "./CountUp";

const trustCopy = {
  en: [
    "free-weight factory for commercial buyers in Shandong, China, manufacturing since 2008",
    "cooperative clients",
    "OEM and private label",
    "Branding, agreed specifications and export packaging",
    "Lead time: about 10 days after deposit",
    "Free samples",
    "MOQ confirmed per product and specification"
  ],
  "pt-BR": [
    "Fábrica de pesos livres para compradores comerciais em Shandong, China, com produção desde 2008",
    "clientes com quem já trabalhamos",
    "OEM e marca própria",
    "Personalização da marca, especificações acordadas e embalagem para exportação",
    "Prazo de produção: cerca de 10 dias após o pagamento do sinal",
    "Amostras gratuitas",
    "O pedido mínimo é confirmado por produto e especificação"
  ],
  es: [
    "Fábrica de pesos libres para compradores profesionales en Shandong, China, con producción desde 2008",
    "clientes con los que hemos trabajado",
    "OEM y marca propia",
    "Personalización de marca, especificaciones acordadas y embalaje de exportación",
    "Plazo de producción: unos 10 días tras recibir el anticipo",
    "Muestras gratuitas",
    "El pedido mínimo se confirma por producto y especificación"
  ],
  de: [
    "Fertigung von Freihanteln für gewerbliche Abnehmer in Shandong, China, seit 2008",
    "Kunden, mit denen wir zusammengearbeitet haben",
    "OEM und Eigenmarken",
    "Markenanpassung, vereinbarte Spezifikationen und Exportverpackung",
    "Fertigungszeit: ca. 10 Tage nach Eingang der Anzahlung",
    "Kostenlose Muster",
    "Die Mindestbestellmenge wird je Produkt und Spezifikation bestätigt"
  ],
  fr: [
    "Usine de poids libres pour acheteurs professionnels dans le Shandong, Chine, en activité depuis 2008",
    "clients avec lesquels nous avons travaillé",
    "OEM et marques privées",
    "Personnalisation de marque, spécifications convenues et emballage export",
    "Délai de production : environ 10 jours après réception de l’acompte",
    "Échantillons gratuits",
    "La quantité minimale de commande est confirmée pour chaque produit et spécification"
  ],
  vi: [
    "Nhà máy sản xuất tạ tự do cho khách hàng doanh nghiệp tại Sơn Đông, Trung Quốc, từ năm 2008",
    "khách hàng đã hợp tác",
    "OEM và thương hiệu riêng",
    "Tùy chỉnh nhận diện thương hiệu, thông số đã thống nhất và bao bì xuất khẩu",
    "Thời gian sản xuất: khoảng 10 ngày sau khi nhận tiền đặt cọc",
    "Mẫu miễn phí",
    "Số lượng đặt hàng tối thiểu được xác nhận theo từng sản phẩm và thông số"
  ],
  sv: [
    "Fabrik för fria vikter för företagskunder i Shandong, Kina, med tillverkning sedan 2008",
    "kunder vi har samarbetat med",
    "OEM och egna varumärken",
    "Varumärkesanpassning, avtalade specifikationer och exportförpackning",
    "Produktionstid: cirka 10 dagar efter mottagen handpenning",
    "Kostnadsfria prover",
    "Minsta orderkvantitet bekräftas per produkt och specifikation"
  ],
  it: [
    "Fabbrica di pesi liberi per acquirenti professionali nello Shandong, Cina, con produzione dal 2008",
    "clienti con cui abbiamo lavorato",
    "OEM e marchi privati",
    "Personalizzazione del marchio, specifiche concordate e imballaggio per l’esportazione",
    "Tempi di produzione: circa 10 giorni dal ricevimento dell’acconto",
    "Campioni gratuiti",
    "Il quantitativo minimo d’ordine viene confermato per prodotto e specifica"
  ],
  nl: [
    "Fabriek voor vrije gewichten voor zakelijke inkopers in Shandong, China, met productie sinds 2008",
    "klanten met wie we hebben samengewerkt",
    "OEM en private label",
    "Merkaanpassing, afgesproken specificaties en exportverpakking",
    "Productietijd: circa 10 dagen na ontvangst van de aanbetaling",
    "Gratis monsters",
    "De minimale bestelhoeveelheid wordt per product en specificatie bevestigd"
  ],
  ar: [
    "مصنع أوزان حرة للمشترين التجاريين في شاندونغ، الصين، ينتج منذ عام 2008",
    "عميلًا سبق أن عملنا معهم",
    "تصنيع حسب الطلب وعلامة خاصة",
    "تخصيص العلامة التجارية والمواصفات المتفق عليها وتغليف التصدير",
    "مدة الإنتاج: نحو 10 أيام بعد استلام الدفعة المقدّمة",
    "عينات مجانية",
    "يُؤكَّد الحد الأدنى للطلب حسب المنتج والمواصفات"
  ],
  ko: [
    "중국 산둥성에서 2008년부터 상업용 프리웨이트를 생산하는 공장",
    "고객사와 협력",
    "OEM 및 자체 브랜드",
    "브랜드 맞춤 적용, 합의된 사양 및 수출 포장",
    "생산 소요 기간: 계약금 입금 후 약 10일",
    "무료 샘플",
    "최소 주문 수량은 제품과 사양별로 확인"
  ],
  id: [
    "Pabrik beban bebas untuk pembeli bisnis di Shandong, Tiongkok, berproduksi sejak 2008",
    "pelanggan yang telah bekerja sama dengan kami",
    "OEM dan merek sendiri",
    "Penyesuaian merek, spesifikasi yang disepakati, dan kemasan ekspor",
    "Waktu produksi: sekitar 10 hari setelah uang muka diterima",
    "Sampel gratis",
    "Jumlah pesanan minimum dikonfirmasi berdasarkan produk dan spesifikasi"
  ],
  pl: [
    "Fabryka wolnych ciężarów dla odbiorców biznesowych w prowincji Shandong w Chinach, produkująca od 2008 roku",
    "klientów, z którymi współpracowaliśmy",
    "OEM i marka własna",
    "Personalizacja marki, uzgodnione specyfikacje i opakowania eksportowe",
    "Czas produkcji: około 10 dni od otrzymania zaliczki",
    "Bezpłatne próbki",
    "Minimalna wielkość zamówienia jest potwierdzana dla danego produktu i specyfikacji"
  ]
};

export default function TrustStrip({ locale = "en" }: { locale?: InternalLocale }) {
  const [factory, clients, ...items] = trustCopy[locale === "ja" || locale === "ru" ? "en" : locale];

  return (
    <ul className="trust-strip">
      <li><bdi>PowerBaseFit</bdi>{` · ${factory}`}</li>
      <li><CountUp target={7829} />{` ${clients}`}</li>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
