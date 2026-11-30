import type { InternalLocale } from "../../i18n/locale-registry";

const trustCopy = {
  en: [
    "Free-weight factory for commercial buyers in Dezhou, Shandong, China, manufacturing since 2008",
    "OEM and private label",
    "Branding, agreed specifications and export packaging",
    "Free samples are available",
    "MOQ is confirmed per product and specification"
  ],
  "pt-BR": [
    "Fábrica de pesos livres para compradores comerciais em Dezhou, Shandong, China, com produção desde 2008",
    "OEM e marca própria",
    "Personalização da marca, especificações acordadas e embalagem para exportação",
    "Amostras gratuitas disponíveis",
    "O pedido mínimo é confirmado por produto e especificação"
  ],
  es: [
    "Fábrica de pesos libres para compradores profesionales en Dezhou, Shandong, China, con producción desde 2008",
    "OEM y marca propia",
    "Personalización de marca, especificaciones acordadas y embalaje de exportación",
    "Muestras gratuitas disponibles",
    "El pedido mínimo se confirma por producto y especificación"
  ],
  de: [
    "Fertigung von Freihanteln für gewerbliche Abnehmer in Dezhou, Shandong, China, seit 2008",
    "OEM und Eigenmarken",
    "Markenanpassung, vereinbarte Spezifikationen und Exportverpackung",
    "Kostenlose Muster verfügbar",
    "Die Mindestbestellmenge wird je Produkt und Spezifikation bestätigt"
  ],
  fr: [
    "Usine de poids libres pour acheteurs professionnels à Dezhou, Shandong, Chine, en activité depuis 2008",
    "OEM et marques privées",
    "Personnalisation de marque, spécifications convenues et emballage export",
    "Échantillons gratuits disponibles",
    "La quantité minimale de commande est confirmée pour chaque produit et spécification"
  ],
  vi: [
    "Nhà máy sản xuất tạ tự do cho khách hàng doanh nghiệp tại Đức Châu, Sơn Đông, Trung Quốc, từ năm 2008",
    "OEM và thương hiệu riêng",
    "Tùy chỉnh nhận diện thương hiệu, thông số đã thống nhất và bao bì xuất khẩu",
    "Có mẫu miễn phí",
    "Số lượng đặt hàng tối thiểu được xác nhận theo từng sản phẩm và thông số"
  ],
  sv: [
    "Fabrik för fria vikter för företagskunder i Dezhou, Shandong, Kina, med tillverkning sedan 2008",
    "OEM och egna varumärken",
    "Varumärkesanpassning, avtalade specifikationer och exportförpackning",
    "Kostnadsfria prover finns",
    "Minsta orderkvantitet bekräftas per produkt och specifikation"
  ],
  it: [
    "Fabbrica di pesi liberi per acquirenti professionali a Dezhou, Shandong, Cina, con produzione dal 2008",
    "OEM e marchi privati",
    "Personalizzazione del marchio, specifiche concordate e imballaggio per l’esportazione",
    "Campioni gratuiti disponibili",
    "Il quantitativo minimo d’ordine viene confermato per prodotto e specifica"
  ],
  nl: [
    "Fabriek voor vrije gewichten voor zakelijke inkopers in Dezhou, Shandong, China, met productie sinds 2008",
    "OEM en private label",
    "Merkaanpassing, afgesproken specificaties en exportverpakking",
    "Gratis monsters beschikbaar",
    "De minimale bestelhoeveelheid wordt per product en specificatie bevestigd"
  ],
  ar: [
    "مصنع أوزان حرة للمشترين التجاريين في ديتشو، شاندونغ، الصين، ينتج منذ عام 2008",
    "تصنيع حسب الطلب وعلامة خاصة",
    "تخصيص العلامة التجارية والمواصفات المتفق عليها وتغليف التصدير",
    "عينات مجانية متاحة",
    "يُؤكَّد الحد الأدنى للطلب حسب المنتج والمواصفات"
  ],
  ko: [
    "중국 산둥성 더저우에서 2008년부터 상업용 프리웨이트를 생산하는 공장",
    "OEM 및 자체 브랜드",
    "브랜드 맞춤 적용, 합의된 사양 및 수출 포장",
    "무료 샘플 제공 가능",
    "최소 주문 수량은 제품과 사양별로 확인"
  ],
  id: [
    "Pabrik beban bebas untuk pembeli bisnis di Dezhou, Shandong, Tiongkok, berproduksi sejak 2008",
    "OEM dan merek sendiri",
    "Penyesuaian merek, spesifikasi yang disepakati, dan kemasan ekspor",
    "Sampel gratis tersedia",
    "Jumlah pesanan minimum dikonfirmasi berdasarkan produk dan spesifikasi"
  ],
  pl: [
    "Fabryka wolnych ciężarów dla odbiorców biznesowych w Dezhou, w prowincji Shandong w Chinach, produkująca od 2008 roku",
    "OEM i marka własna",
    "Personalizacja marki, uzgodnione specyfikacje i opakowania eksportowe",
    "Bezpłatne próbki są dostępne",
    "Minimalna wielkość zamówienia jest potwierdzana dla danego produktu i specyfikacji"
  ]
};

export default function TrustStrip({ locale = "en" }: { locale?: InternalLocale }) {
  const items = locale === "ja" || locale === "ru" ? trustCopy.en : trustCopy[locale];
  return <ul className="trust-strip">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}
