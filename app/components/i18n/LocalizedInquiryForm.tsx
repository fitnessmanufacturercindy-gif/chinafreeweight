import { INQUIRY_FORM_ACTION, INQUIRY_FORM_METHOD, INQUIRY_FORM_TEMPLATE, INQUIRY_FORM_CAPTCHA } from "../../../lib/forms/inquiry-endpoint";
import LocalizedInquirySubmit from "../forms/LocalizedInquirySubmit";
import LeadAttributionFields from "../LeadAttributionFields";

export const localizedInquiryCopy = {
  "pt-BR": {
    subject: "Nova solicitação em português — ChinaFreeWeight",
    next: "https://www.chinafreeweight.com/pt/contato?inquiry=sent#consulta",
    source: "ChinaFreeWeight página em português",
    name: "Nome", namePlaceholder: "Seu nome completo",
    email: "E-mail corporativo", phone: "WhatsApp / telefone (opcional)", phonePlaceholder: "+55 11 99999 9999",
    company: "Empresa", companyPlaceholder: "Nome da empresa ou academia",
    country: "País / região", countryPlaceholder: "Brasil",
    demand: "Produtos de interesse", demandPlaceholder: "Halteres, anilhas, OEM, projeto de academia...",
    category: "Categoria", select: "Selecione",
    categories: ["Halteres", "Anilhas", "Bumper Plates", "OEM / marca própria", "Solução para academia"],
    quantity: "Quantidade estimada", quantityPlaceholder: "Ex.: 200 pares / 1 contêiner",
    project: "Tipo de projeto", projects: ["Distribuição / importação", "Marca própria", "Nova academia", "Varejo"],
    message: "Mensagem", messagePlaceholder: "Informe pesos, quantidades, logo, embalagem, destino e prazo desejado.",
    submit: "Solicitar cotação"
  },
  es: {
    subject: "Nueva solicitud en español — ChinaFreeWeight",
    next: "https://www.chinafreeweight.com/es/contacto?inquiry=sent#consulta",
    source: "ChinaFreeWeight página en español",
    name: "Nombre", namePlaceholder: "Nombre y apellidos",
    email: "Correo corporativo", phone: "WhatsApp / teléfono (opcional)", phonePlaceholder: "+34 / +52 / código de país",
    company: "Empresa", companyPlaceholder: "Empresa, distribuidor o gimnasio",
    country: "País / región", countryPlaceholder: "España, México, Colombia...",
    demand: "Productos de interés", demandPlaceholder: "Mancuernas, discos, OEM, proyecto de gimnasio...",
    category: "Categoría", select: "Seleccionar",
    categories: ["Mancuernas", "Discos de peso", "Discos bumper", "OEM / marca propia", "Solución para gimnasio"],
    quantity: "Cantidad estimada", quantityPlaceholder: "Ej.: 200 pares / 1 contenedor",
    project: "Tipo de proyecto", projects: ["Distribución / importación", "Marca propia", "Nuevo gimnasio", "Venta minorista"],
    message: "Mensaje", messagePlaceholder: "Indique pesos, cantidades, logotipo, embalaje, destino y plazo.",
    submit: "Solicitar cotización"
  },
  de: {
    subject: "Neue deutschsprachige B2B-Anfrage — ChinaFreeWeight",
    next: "https://www.chinafreeweight.com/de/kontakt?inquiry=sent#anfrage",
    source: "ChinaFreeWeight deutsche Website",
    name: "Name", namePlaceholder: "Vor- und Nachname",
    email: "Geschäftliche E-Mail", phone: "Telefon / WhatsApp (optional)", phonePlaceholder: "+49 / +43 / +41",
    company: "Unternehmen", companyPlaceholder: "Unternehmen, Fachhandel oder Fitnessstudio",
    country: "Land / Region", countryPlaceholder: "Deutschland, Österreich oder Schweiz",
    demand: "Gesuchte Produkte", demandPlaceholder: "Kurzhanteln, Gewichtsscheiben, OEM, Studioausstattung ...",
    category: "Produktgruppe", select: "Bitte auswählen",
    categories: ["Kurzhanteln", "Gewichtsscheiben", "Bumper Plates", "OEM / Private Label", "Komplette Studioausstattung"],
    quantity: "Voraussichtliche Menge", quantityPlaceholder: "z. B. 200 Paare / 1 Container",
    project: "Projektart", projects: ["Import / Großhandel", "Private Label", "Neues Fitnessstudio", "Fachhandel"],
    message: "Projektbeschreibung", messagePlaceholder: "Bitte nennen Sie Gewichte, Mengen, Logo, Verpackung, Zielort und Termin.",
    submit: "B2B-Angebot anfordern"
  },
  fr: {
    subject: "Nouvelle demande B2B en français — ChinaFreeWeight",
    next: "https://www.chinafreeweight.com/fr/contact?inquiry=sent#demande",
    source: "ChinaFreeWeight site français",
    name: "Nom", namePlaceholder: "Nom et prénom",
    email: "E-mail professionnel", phone: "Téléphone / WhatsApp (optionnel)", phonePlaceholder: "+33 / +32 / +41 / +1",
    company: "Entreprise", companyPlaceholder: "Importateur, distributeur, marque ou salle de sport",
    country: "Pays / région", countryPlaceholder: "France, Belgique, Suisse, Canada...",
    demand: "Produits recherchés", demandPlaceholder: "Haltères, disques, OEM, équipement de salle...",
    category: "Catégorie", select: "Sélectionner",
    categories: ["Haltères", "Disques de musculation", "Bumper plates", "OEM / marque privée", "Équipement de salle"],
    quantity: "Quantité estimée", quantityPlaceholder: "Ex. 200 paires / 1 conteneur",
    project: "Type de projet", projects: ["Importation / distribution", "Marque privée", "Nouvelle salle", "Réseau de revendeurs"],
    message: "Description du projet", messagePlaceholder: "Précisez les poids, quantités, logo, emballage, destination et calendrier souhaité.",
    submit: "Demander un devis B2B"
  },
  vi: {
    subject: "Yêu cầu B2B mới bằng tiếng Việt — ChinaFreeWeight",
    next: "https://www.chinafreeweight.com/vi/lien-he?inquiry=sent#yeu-cau",
    source: "ChinaFreeWeight trang tiếng Việt",
    name: "Họ và tên", namePlaceholder: "Tên người liên hệ",
    email: "Email doanh nghiệp", phone: "Điện thoại / WhatsApp (không bắt buộc)", phonePlaceholder: "+84 hoặc mã quốc gia",
    company: "Doanh nghiệp", companyPlaceholder: "Nhà nhập khẩu, nhà phân phối, thương hiệu hoặc phòng gym",
    country: "Quốc gia / khu vực", countryPlaceholder: "Việt Nam",
    demand: "Sản phẩm quan tâm", demandPlaceholder: "Tạ tay, bánh tạ, OEM, dự án phòng gym...",
    category: "Danh mục", select: "Chọn danh mục",
    categories: ["Tạ tay", "Bánh tạ", "Bumper plate", "OEM / thương hiệu riêng", "Thiết bị phòng gym"],
    quantity: "Số lượng dự kiến", quantityPlaceholder: "Ví dụ: 200 cặp / 1 container",
    project: "Loại dự án", projects: ["Nhập khẩu / phân phối", "Thương hiệu riêng", "Phòng gym mới", "Chuỗi bán lẻ"],
    message: "Mô tả yêu cầu", messagePlaceholder: "Vui lòng ghi trọng lượng, số lượng, logo, bao bì, địa điểm giao và thời gian mong muốn.",
    submit: "Yêu cầu báo giá B2B"
  },
  sv: {
    subject: "Ny B2B-förfrågan på svenska — ChinaFreeWeight",
    next: "https://www.chinafreeweight.com/sv/kontakt?inquiry=sent#forfragan",
    source: "ChinaFreeWeight svensk webbplats",
    name: "Namn", namePlaceholder: "Kontaktpersonens namn",
    email: "E-post för företag", phone: "Telefon / WhatsApp (valfritt)", phonePlaceholder: "+46 eller landskod",
    company: "Företag", companyPlaceholder: "Importör, distributör, varumärke eller gym",
    country: "Land / region", countryPlaceholder: "Sverige eller annan marknad",
    demand: "Produkter av intresse", demandPlaceholder: "Hantlar, viktskivor, OEM, gymprojekt...",
    category: "Produktkategori", select: "Välj kategori",
    categories: ["Hantlar", "Viktskivor", "Bumpervikter", "OEM / eget varumärke", "Komplett gymutrustning"],
    quantity: "Beräknad kvantitet", quantityPlaceholder: "Exempel: 200 par / 1 container",
    project: "Projekttyp", projects: ["Import / distribution", "Eget varumärke", "Nytt gym", "Återförsäljning"],
    message: "Beskrivning", messagePlaceholder: "Ange vikter, antal, logotyp, förpackning, destination och önskad tidsplan.",
    submit: "Begär B2B-offert"
  },
  it: {
    subject: "Nuova richiesta B2B in italiano — ChinaFreeWeight",
    next: "https://www.chinafreeweight.com/it/contatti?inquiry=sent#richiesta",
    source: "ChinaFreeWeight sito italiano",
    name: "Nome e cognome", namePlaceholder: "Referente aziendale",
    email: "E-mail aziendale", phone: "Telefono / WhatsApp (facoltativo)", phonePlaceholder: "+39 / +41 o prefisso internazionale",
    company: "Azienda", companyPlaceholder: "Importatore, distributore, brand o palestra",
    country: "Paese / regione", countryPlaceholder: "Italia o Svizzera",
    demand: "Prodotti di interesse", demandPlaceholder: "Manubri, dischi, OEM, progetto palestra...",
    category: "Categoria", select: "Seleziona",
    categories: ["Manubri", "Dischi pesi", "Dischi bumper", "OEM / marchio privato", "Fornitura completa palestra"],
    quantity: "Quantità stimata", quantityPlaceholder: "Es. 200 coppie / 1 container",
    project: "Tipo di progetto", projects: ["Importazione / distribuzione", "Marchio privato", "Nuova palestra", "Rete rivenditori"],
    message: "Descrizione del progetto", messagePlaceholder: "Indica pesi, quantità, logo, imballaggio, destinazione e tempistica.",
    submit: "Richiedi preventivo B2B"
  },
  ko: {
    subject: "새 한국어 B2B 문의 - ChinaFreeWeight",
    next: "https://www.chinafreeweight.com/ko/contact?inquiry=sent#inquiry",
    source: "ChinaFreeWeight 한국어 웹사이트",
    name: "담당자 이름", namePlaceholder: "성함을 입력하세요",
    email: "회사 이메일", phone: "전화 / WhatsApp (선택사항)", phonePlaceholder: "+82 또는 국가번호",
    company: "회사명", companyPlaceholder: "수입업체, 유통사, 브랜드 또는 헬스장",
    country: "국가 / 지역", countryPlaceholder: "대한민국",
    demand: "관심 제품", demandPlaceholder: "덤벨, 원판, OEM, 헬스장 프로젝트...",
    category: "제품 카테고리", select: "선택하세요",
    categories: ["덤벨", "웨이트 원판", "범퍼 플레이트", "OEM / 자체 브랜드", "헬스장 전체 장비"],
    quantity: "예상 수량", quantityPlaceholder: "예: 200쌍 / 컨테이너 1대",
    project: "프로젝트 유형", projects: ["수입 / 유통", "자체 브랜드", "신규 헬스장", "프로젝트 공급"],
    message: "프로젝트 설명", messagePlaceholder: "제품, 중량, 수량, 로고, 포장, 도착지와 희망 일정을 알려 주세요.",
    submit: "B2B 견적 요청"
  },
  id: {
    subject: "Permintaan B2B baru dalam Bahasa Indonesia — ChinaFreeWeight",
    next: "https://www.chinafreeweight.com/id/kontak?inquiry=sent#permintaan",
    source: "ChinaFreeWeight situs Bahasa Indonesia",
    name: "Nama", namePlaceholder: "Nama kontak",
    email: "Email perusahaan", phone: "Telepon / WhatsApp (tidak wajib)", phonePlaceholder: "+62 atau kode negara",
    company: "Perusahaan", companyPlaceholder: "Importir, distributor, brand, atau gym",
    country: "Negara / wilayah", countryPlaceholder: "Indonesia",
    demand: "Produk yang dicari", demandPlaceholder: "Dumbbell, piring beban, OEM, proyek gym...",
    category: "Kategori", select: "Pilih kategori",
    categories: ["Dumbbell", "Piring beban", "Bumper plate", "OEM / merek sendiri", "Peralatan gym lengkap"],
    quantity: "Perkiraan jumlah", quantityPlaceholder: "Contoh: 200 pasang / 1 kontainer",
    project: "Jenis proyek", projects: ["Impor / distribusi", "Merek sendiri", "Gym baru", "Pasokan proyek"],
    message: "Deskripsi kebutuhan", messagePlaceholder: "Tuliskan produk, berat, jumlah, logo, kemasan, tujuan, dan jadwal.",
    submit: "Minta penawaran B2B"
  },
  pl: {
    subject: "Nowe zapytanie B2B w języku polskim — ChinaFreeWeight",
    next: "https://www.chinafreeweight.com/pl/kontakt?inquiry=sent#zapytanie",
    source: "Polska wersja ChinaFreeWeight",
    name: "Imię i nazwisko", namePlaceholder: "Osoba kontaktowa",
    email: "E-mail firmowy", phone: "Telefon / WhatsApp (opcjonalnie)", phonePlaceholder: "+48 lub numer międzynarodowy",
    company: "Firma", companyPlaceholder: "Importer, dystrybutor, marka lub siłownia",
    country: "Kraj / region", countryPlaceholder: "Polska",
    demand: "Poszukiwane produkty", demandPlaceholder: "Hantle, obciążenia, OEM, wyposażenie siłowni...",
    category: "Kategoria", select: "Wybierz kategorię",
    categories: ["Hantle", "Obciążenia", "Talerze bumper", "OEM / marka własna", "Kompletne wyposażenie siłowni"],
    quantity: "Szacowana ilość", quantityPlaceholder: "Np. 200 par / 1 kontener",
    project: "Rodzaj projektu", projects: ["Import / dystrybucja", "Marka własna", "Nowa siłownia", "Dostawa projektowa"],
    message: "Opis zapotrzebowania", messagePlaceholder: "Podaj produkty, warianty wagowe, ilości, logo, opakowanie, miejsce dostawy i termin.",
    submit: "Poproś o wycenę B2B"
  },
  nl: {
    subject: "Nieuwe Nederlandstalige B2B-aanvraag — ChinaFreeWeight",
    next: "https://www.chinafreeweight.com/nl/contact?inquiry=sent#aanvraag",
    source: "Nederlandse versie van ChinaFreeWeight",
    name: "Naam", namePlaceholder: "Naam van de contactpersoon",
    email: "Zakelijk e-mailadres", phone: "Telefoon / WhatsApp (optioneel)", phonePlaceholder: "+31, +32 of internationale landcode",
    company: "Bedrijf", companyPlaceholder: "Importeur, distributeur, merk of sportschool",
    country: "Land / regio", countryPlaceholder: "Nederland of België",
    demand: "Gezochte producten", demandPlaceholder: "Halters, halterschijven, OEM, fitnessproject...",
    category: "Productcategorie", select: "Selecteer een categorie",
    categories: ["Halters", "Halterschijven", "Bumper plates", "OEM / private label", "Complete fitnessinrichting"],
    quantity: "Geschatte hoeveelheid", quantityPlaceholder: "Bijv. 200 paar / 1 container",
    project: "Projecttype", projects: ["Import / distributie", "Private label", "Nieuwe sportschool", "Projectlevering"],
    message: "Omschrijving van de aanvraag", messagePlaceholder: "Vermeld producten, gewichten, aantallen, logo, verpakking, bestemming en planning.",
    submit: "B2B-offerte aanvragen"
  },
  ar: {
    subject: "طلب عرض سعر جديد بالعربية — ChinaFreeWeight",
    next: "https://www.chinafreeweight.com/ar?inquiry=sent#talab",
    source: "الصفحة الرئيسية العربية لـ ChinaFreeWeight",
    name: "الاسم", namePlaceholder: "الاسم الكامل",
    email: "البريد الإلكتروني للعمل", phone: "واتساب / الهاتف (اختياري)", phonePlaceholder: "+966 / +971 / رمز الدولة",
    company: "الشركة", companyPlaceholder: "اسم الشركة أو الصالة أو الموزّع",
    country: "البلد / المنطقة", countryPlaceholder: "السعودية، الإمارات، مصر...",
    demand: "المنتجات المطلوبة", demandPlaceholder: "دمبل، أقراص أثقال، تصنيع حسب الطلب، مشروع صالة...",
    category: "الفئة", select: "اختر",
    categories: ["دمبل", "أقراص أثقال", "أقراص بامبر", "تصنيع حسب الطلب / علامة خاصة", "حلول للصالات"],
    quantity: "الكمية التقريبية", quantityPlaceholder: "مثال: 200 زوج / حاوية واحدة",
    project: "نوع المشروع", projects: ["توزيع / استيراد", "علامة خاصة", "صالة جديدة", "بيع تجزئة"],
    message: "الرسالة", messagePlaceholder: "بيّن الأوزان والكميات والشعار والتعبئة ووجهة الشحن والجدول الزمني المطلوب.",
    submit: "طلب عرض سعر"
  },
} as const;

export default function LocalizedInquiryForm({ locale, directContact = false }: {
  locale: keyof typeof localizedInquiryCopy;
  directContact?: boolean;
}) {
  const text = localizedInquiryCopy[locale];
  return (
    <LocalizedInquirySubmit
      action={INQUIRY_FORM_ACTION}
      method={INQUIRY_FORM_METHOD}
      locale={locale}
      submitLabel={text.submit}
      directContact={directContact}
    >
      <input type="hidden" name="_subject" value={text.subject} />
      <input type="hidden" name="_template" value={INQUIRY_FORM_TEMPLATE} />
      <input type="hidden" name="_captcha" value={INQUIRY_FORM_CAPTCHA} />
      <input type="hidden" name="_next" value={text.next} />
      <input type="hidden" name="source" value={text.source} />
      <LeadAttributionFields language={locale} />
      <input type="text" name="_honey" aria-hidden="true" className="spam-field" tabIndex={-1} autoComplete="off" />
      <label>{text.name} <span className="required-mark">*</span><input name="name" type="text" placeholder={text.namePlaceholder} required /></label>
      <label>{text.email} <span className="required-mark">*</span><input name="email" type="email" placeholder={locale === "nl" ? "naam@bedrijf.nl" : locale === "pl" ? "imie@firma.pl" : locale === "id" ? "nama@perusahaan.co.id" : locale === "ko" ? "name@company.co.kr" : locale === "de" ? "name@unternehmen.de" : locale === "fr" ? "nom@entreprise.fr" : locale === "vi" ? "ten@doanhnghiep.vn" : locale === "sv" ? "namn@foretag.se" : locale === "it" ? "nome@azienda.it" : locale === "ar" ? "name@company.com" : "nombre@empresa.com"} required /></label>
      <label>{text.phone}<input name="phone" type="tel" placeholder={text.phonePlaceholder} /></label>
      <label>{text.company}<input name="company" type="text" placeholder={text.companyPlaceholder} /></label>
      <label>{text.country}<input name="country" type="text" placeholder={text.countryPlaceholder} /></label>
      <label>{text.demand}<input name="productDemand" type="text" placeholder={text.demandPlaceholder} /></label>
      <label>{text.category}<select name="productCategory" defaultValue=""><option value="">{text.select}</option>{text.categories.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label>{text.quantity}<input name="quantity" type="text" placeholder={text.quantityPlaceholder} /></label>
      <label>{text.project}<select name="projectType" defaultValue=""><option value="">{text.select}</option>{text.projects.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label className="full">{text.message}<textarea name="message" placeholder={text.messagePlaceholder} /></label>
    </LocalizedInquirySubmit>
  );
}
