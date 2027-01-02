import { GA_PRODUCTION_HOST, getGaMeasurementId } from "../../lib/analytics/ga";
import { localBusinessJsonLd, organizationJsonLd, websiteJsonLd } from "../site";

type RootDocumentProps = {
  children: React.ReactNode;
  header: React.ReactNode;
  footer: React.ReactNode;
  lang: string;
  direction: "ltr" | "rtl";
  preloadEnglishHero?: boolean;
  schemaLocale?: "pt" | "pt-BR" | "es" | "de" | "fr" | "vi" | "sv" | "it" | "ko" | "id" | "pl" | "nl";
};

export default function RootDocument({
  children,
  header,
  footer,
  lang,
  direction,
  preloadEnglishHero = false,
  schemaLocale
}: RootDocumentProps) {
  const analyticsScript = `
    (() => {
      const measurementId = ${JSON.stringify(getGaMeasurementId()).replace(/</g, "\\u003c")};
      if (window.location.hostname !== ${JSON.stringify(GA_PRODUCTION_HOST)}) return;
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
      const clean = (value) => (value || "").replace(/\\s+/g, " ").trim().slice(0, 120);
      const track = (name, parameters = {}) => window.gtag("event", name, {
        page_path: window.location.pathname,
        page_language: document.documentElement.lang || "en",
        ...parameters
      });
      document.addEventListener("click", (event) => {
        const target = event.target instanceof Element ? event.target : null;
        const link = target?.closest("a");
        const href = link?.getAttribute("href") || "";
        const label = clean(target?.closest("a, button")?.textContent);
        const normalized = (label + " " + href).toLowerCase();
        const leadType = link?.getAttribute("data-lead-type") || "";
        const leadChannel = link?.getAttribute("data-lead-channel") || "";
        const sourceSection = link?.getAttribute("data-analytics-section") || "unknown";
        if (leadType === "free-sample") {
          track("free_sample_click", {
            event_category: "lead",
            event_label: label || "Free Sample",
            lead_channel: leadChannel || "unknown",
            source_section: sourceSection
          });
          if (leadChannel === "whatsapp") {
            track("sample_whatsapp_click", { event_category: "lead", source_section: sourceSection });
          } else if (leadChannel === "email") {
            track("sample_email_click", { event_category: "lead", source_section: sourceSection });
          }
        }
        const productName = document.querySelector("[data-whatsapp-catalog]")?.getAttribute("data-product-name");
        const productParameters = productName ? { product_name: productName } : {};
        const quoteProduct = link?.getAttribute("data-product-quote");
        if (quoteProduct) {
          track("get_quote_click", { event_category: "lead", event_label: label, product_name: quoteProduct });
        } else if (href.startsWith("https://wa.me/") || href.includes("whatsapp")) {
          track("whatsapp_click", { event_category: "lead", event_label: label || "WhatsApp", link_url: href, ...productParameters });
        } else if (href.startsWith("mailto:")) {
          track("email_click", { event_category: "lead", event_label: label || href.replace("mailto:", ""), link_url: href });
        } else if (normalized.includes("get a quote") || normalized.includes("request quote") || normalized.includes("get factory price")) {
          track("get_quote_click", { event_category: "lead", event_label: label || "Get Quote" });
        }
        if (normalized.includes("catalog") || normalized.includes("download") || href.toLowerCase().endsWith(".pdf")) {
          track("download_catalog", { event_category: "content", event_label: label || "Catalog", link_url: href });
        }
      }, { passive: true });
      if (measurementId) {
        window.setTimeout(() => {
          window.gtag("js", new Date());
          window.gtag("config", measurementId);
          const script = document.createElement("script");
          script.async = true;
          script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
          document.head.appendChild(script);
        }, 3500);
      }
    })();
  `;
  const schemaLanguage = lang === "ar" ? "ar" : schemaLocale;
  const localizedSchema = lang === "ar"
    ? {
        products: ["دمبل", "أقراص أوزان", "أقراص بامبر", "أرضيات مطاطية للصالات"],
        websiteName: "PowerBaseFit لتصنيع الأوزان الحرة",
        businessDescription: "تصنع PowerBaseFit الدمبل وأقراص الأوزان وأقراص البامبر وأرضيات الصالات المطاطية في ديتشو بمقاطعة شاندونغ في الصين، وتنسق توريد الحوامل والمقاعد وقضبان الأوزان وملحقات الكابلات المتوافقة."
      }
    : schemaLocale === "pt" || schemaLocale === "pt-BR"
    ? {
        products: ["Halteres", "Anilhas", "Barras", "Acessórios para academia"],
        websiteName: "PowerBaseFit fabricante de equipamentos para academia",
        businessDescription: "A PowerBaseFit fabrica halteres, anilhas, anilhas bumper e pisos de borracha para academias em Dezhou, Shandong, China, e coordena o fornecimento de suportes, bancos, barras e acessórios para polias compatíveis."
      }
    : schemaLocale === "es"
      ? {
          products: ["Mancuernas", "Discos de peso", "Barras", "Accesorios de gimnasio"],
          websiteName: "PowerBaseFit fabricante de equipos de gimnasio",
          businessDescription: "PowerBaseFit fabrica mancuernas, discos de peso, discos bumper y suelos de caucho para gimnasios en Dezhou, Shandong, China, y coordina el suministro de soportes, bancos, barras y accesorios para poleas compatibles."
        }
      : schemaLocale === "de"
        ? {
            products: ["Kurzhanteln", "Gewichtsscheiben", "Bumper Plates", "Fitnesszubeh\u00f6r"],
            websiteName: "PowerBaseFit Hersteller f\u00fcr Fitnessstudio-Ausstattung",
            businessDescription: "PowerBaseFit fertigt in Dezhou, Shandong, China, Kurzhanteln, Hantelscheiben, Bumper Plates und Gummiböden für Fitnessstudios und koordiniert die Lieferung passender Ständer, Bänke, Langhantelstangen und Kabelzuggriffe."
          }
        : schemaLocale === "fr"
          ? {
              products: ["Haltères", "Disques de musculation", "Bumper plates", "Accessoires de fitness"],
              websiteName: "PowerBaseFit fabricant d’équipements de musculation professionnels",
              businessDescription: "PowerBaseFit fabrique des haltères, des disques de musculation, des disques bumper et des sols en caoutchouc pour salles de sport à Dezhou, dans le Shandong, en Chine, et coordonne la fourniture de supports, bancs, barres et accessoires de poulie adaptés."
            }
          : schemaLocale === "vi"
            ? {
                products: ["Tạ tay", "Bánh tạ", "Đĩa tạ bumper", "Phụ kiện phòng gym"],
                websiteName: "PowerBaseFit nhà sản xuất thiết bị phòng gym chuyên nghiệp",
                businessDescription: "PowerBaseFit sản xuất tạ tay, bánh tạ, bánh tạ bumper và sàn cao su phòng tập tại Đức Châu, Sơn Đông, Trung Quốc, đồng thời điều phối việc cung ứng giá đỡ, ghế tập, đòn tạ và phụ kiện máy kéo cáp phù hợp."
              }
            : schemaLocale === "sv"
              ? {
                  products: ["Hantlar", "Viktskivor", "Bumpervikter", "Gymtillbehör"],
                  websiteName: "PowerBaseFit tillverkare av professionell gymutrustning",
                  businessDescription: "PowerBaseFit tillverkar hantlar, viktskivor, bumperskivor och gummigolv för gym i Dezhou i Shandong, Kina, och samordnar leveranser av passande ställ, bänkar, skivstänger och kabeltillbehör."
                }
            : schemaLocale === "it"
              ? {
                  products: ["Manubri", "Dischi pesi", "Dischi bumper", "Accessori palestra"],
                  websiteName: "PowerBaseFit produttore di attrezzature fitness professionali",
                  businessDescription: "PowerBaseFit produce manubri, dischi, dischi bumper e pavimenti in gomma per palestre a Dezhou, nello Shandong, in Cina, e coordina la fornitura di supporti, panche, bilancieri e accessori per cavi compatibili."
                }
            : schemaLocale === "ko"
              ? {
                  products: ["상업용 덤벨", "웨이트 원판", "범퍼 플레이트", "헬스장 액세서리"],
                  websiteName: "PowerBaseFit 상업용 헬스기구 제조업체",
                  businessDescription: "PowerBaseFit는 중국 산둥성 더저우에서 덤벨, 중량 원판, 범퍼 플레이트와 헬스장용 고무 바닥재를 제조하며 이에 맞는 랙, 벤치, 바벨과 케이블 액세서리 공급을 조율합니다."
                }
            : schemaLocale === "id"
              ? {
                  products: ["Dumbbell komersial", "Piring beban", "Bumper plate", "Aksesori gym"],
                  websiteName: "PowerBaseFit produsen peralatan gym profesional",
                  businessDescription: "PowerBaseFit memproduksi dumbbell, pelat beban, bumper plate, dan lantai karet untuk gym di Dezhou, Shandong, Tiongkok, serta mengoordinasikan pasokan rak, bangku, barbel, dan aksesori kabel yang sesuai."
                }
            : schemaLocale === "pl"
              ? {
                  products: ["Hantle komercyjne", "Obciążenia olimpijskie", "Talerze bumper", "Akcesoria fitness"],
                  websiteName: "PowerBaseFit producent profesjonalnego sprzętu fitness",
                  businessDescription: "PowerBaseFit produkuje hantle, talerze obciążeniowe, talerze bumper i gumowe podłogi do siłowni w Dezhou w prowincji Shandong w Chinach oraz koordynuje dostawy pasujących stojaków, ławek, gryfów i akcesoriów do wyciągów."
                }
            : schemaLocale === "nl"
              ? {
                  products: ["Commerciële halters", "Halterschijven", "Bumper plates", "Fitnessaccessoires"],
                  websiteName: "PowerBaseFit fabrikant van professionele fitnessapparatuur",
                  businessDescription: "PowerBaseFit produceert dumbbells, halterschijven, bumper plates en rubberen sportvloeren in Dezhou, Shandong, China, en coördineert de levering van bijpassende rekken, banken, halterstangen en kabelaccessoires."
                }
          : undefined;
  const schemas = localizedSchema && schemaLanguage
    ? [
        {
          ...organizationJsonLd,
          inLanguage: schemaLanguage,
          // Product names are listed as topics, not as Offer/Product items: Google flags
          // Offer/Product markup without price, review or rating as invalid, and this B2B OEM
          // site has no public prices. See lib/seo/schema.ts (buildProductEntityNode).
          knowsAbout: localizedSchema.products
        },
        {
          ...websiteJsonLd,
          alternateName: localizedSchema.websiteName,
          inLanguage: schemaLanguage
        },
        {
          ...localBusinessJsonLd,
          inLanguage: schemaLanguage,
          description: localizedSchema.businessDescription
        }
      ]
    : [organizationJsonLd, websiteJsonLd, localBusinessJsonLd];

  return (
    <html lang={lang} dir={direction}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        {preloadEnglishHero ? (
          <>
            <link rel="preload" as="image" href="/assets/hero-poster.avif" type="image/avif" media="(min-width: 701px)" fetchPriority="high" />
            <link rel="preload" as="image" href="/assets/hero-poster-mobile.avif" type="image/avif" media="(max-width: 700px)" fetchPriority="high" />
          </>
        ) : null}
      </head>
      <body>
        {schemas.map((schema, index) => (
          <script key={`${schema["@type"]}-${index}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        ))}
        {header}
        {children}
        {footer}
        <script dangerouslySetInnerHTML={{ __html: analyticsScript }} />
      </body>
    </html>
  );
}
