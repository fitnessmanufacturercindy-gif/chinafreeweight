import type { InternalLocale } from "../../../i18n/locale-registry";
import { company } from "../../site";

const footerCopy = {
  "pt-BR": { prefix: "/pt", since: "Desde", factory: "fábrica de", email: "E-mail", links: [["/produtos/halteres", "Produtos"], ["/fabrica", "Fábrica"], ["/blog", "Conteúdo"], ["/projetos", "Projetos"], ["/contato", "Contato"]] },
  es: { prefix: "/es", since: "Desde", factory: "fábrica de", email: "Correo", links: [["/productos", "Productos"], ["/fabrica", "Fábrica"], ["/blog", "Contenido"], ["/proyectos", "Proyectos"], ["/contacto", "Contacto"]] },
  de: { prefix: "/de", since: "Seit", factory: "Fertigung auf", email: "E-Mail", links: [["/produkte", "Produkte"], ["/fabrik", "Fabrik"], ["/blog", "Ratgeber"], ["/projekte", "Projekte"], ["/kontakt", "Kontakt"]] },
  fr: { prefix: "/fr", since: "Depuis", factory: "usine de", email: "E-mail", links: [["/produits", "Produits"], ["/usine", "Usine"], ["/blog", "Guides"], ["/projets", "Projets"], ["/contact", "Contact"]] },
  vi: { prefix: "/vi", since: "Thành lập", factory: "nhà máy", email: "Email", links: [["/san-pham", "Sản phẩm"], ["/nha-may", "Nhà máy"], ["/blog", "Hướng dẫn"], ["/du-an", "Dự án"], ["/lien-he", "Liên hệ"]] },
  sv: { prefix: "/sv", since: "Sedan", factory: "fabrik på", email: "E-post", links: [["/produkter", "Produkter"], ["/fabrik", "Fabrik"], ["/blogg", "Guider"], ["/projekt", "Projekt"], ["/kontakt", "Kontakt"]] },
  it: { prefix: "/it", since: "Dal", factory: "stabilimento di", email: "E-mail", links: [["/prodotti", "Prodotti"], ["/fabbrica", "Fabbrica"], ["/blog", "Guide"], ["/progetti", "Progetti"], ["/contatti", "Contatti"]] },
  ko: { prefix: "/ko", since: "설립", factory: "규모의 생산 시설", email: "이메일", links: [["/products", "제품"], ["/factory", "공장"], ["/oem-private-label", "OEM"], ["/blog", "구매 가이드"], ["/contact", "문의"]] },
  id: { prefix: "/id", since: "Sejak", factory: "fasilitas produksi", email: "Email", links: [["/produk", "Produk"], ["/pabrik", "Pabrik"], ["/oem-merek-sendiri", "OEM"], ["/blog", "Panduan"], ["/kontak", "Kontak"]] },
  pl: { prefix: "/pl", since: "Od", factory: "zakład produkcyjny", email: "E-mail", links: [["/produkty", "Produkty"], ["/fabryka", "Fabryka"], ["/oem-marka-wlasna", "OEM"], ["/blog", "Poradniki"], ["/kontakt", "Kontakt"]] },
  nl: { prefix: "/nl", since: "Sinds", factory: "productielocatie van", email: "E-mail", links: [["/producten", "Producten"], ["/fabriek", "Fabriek"], ["/oem-private-label", "OEM"], ["/blog", "Inkoopgidsen"], ["/contact", "Contact"]] }
} as const;

export const dutchCatalogLabel = footerCopy.nl.links[0][1];
export const dutchGuidesLabel = footerCopy.nl.links[3][1];

export default function LocalizedSiteFooter({ locale }: { locale: InternalLocale }) {
  const logo = <img className="footer-logo" src="/assets/logo-readable.webp" alt={company.brandName} />;
  if (locale === "ar") {
    return (
      <footer className="footer global-footer" dir="rtl">
        {logo}
        <div>
          <strong>{company.brandName}</strong>
          <span>دتشو، شاندونغ، الصين</span>
          <span>منذ {company.founded} · مساحة المصنع <bdi dir="ltr">15,000</bdi> م²</span>
          <span>تواصل معنا عبر <a href={`mailto:${company.email}`}>البريد الإلكتروني <bdi>{company.email}</bdi></a></span>
          <span><a href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`}>واتساب <bdi dir="ltr">{company.whatsapp}</bdi></a></span>
        </div>
        <div className="footer-links">
          <a href="/ar">الرئيسية</a>
          <a href="/ar/blog">أدلة الشراء</a>
          <a href="/ar/projects/compact-chrome-dumbbell-set">طقم دمبل كروم مع حامل</a>
          <a href="/ar/projects/custom-dumbbells-weight-plates-fitness-chain">أوزان مخصصة لسلسلة صالات رياضية</a>
        </div>
      </footer>
    );
  }
  if (locale !== "pt-BR" && locale !== "es" && locale !== "de" && locale !== "fr" && locale !== "vi" && locale !== "sv" && locale !== "it" && locale !== "ko" && locale !== "id" && locale !== "pl" && locale !== "nl") return null;
  const copy = footerCopy[locale];

  return (
    <footer className="footer global-footer">
      {logo}
      <div>
        <strong>{company.legalName}</strong>
        <span>{company.address}</span>
        <span>{copy.since} {company.founded} · {copy.factory} {company.factorySize}</span>
        <span>{copy.email}: {company.email} · WhatsApp: {company.whatsapp}</span>
      </div>
      <div className="footer-links">
        {copy.links.map(([path, label]) => <a key={path} href={`${copy.prefix}${path}`}>{label}</a>)}
      </div>
    </footer>
  );
}
