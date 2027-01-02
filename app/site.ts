export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.chinafreeweight.com";

export const siteName = "PowerBaseFit";

export const company = {
  brandName: siteName,
  legalName: "Powerbase Fitness Equipment Co.,Ltd",
  address: "Zhengyang Road, Ningjin County, Dezhou, Shandong Province, China",
  localAddress: "中国山东省德州市宁津县正阳路",
  founded: "2008",
  factorySize: "15,000 m²",
  email: "kloe@powerbasefit.com",
  phone: "+86 18963018533",
  whatsapp: "+86 18963018533",
  mainProducts: ["Dumbbells", "Weight Plates", "Bumper Plates", "Rubber Gym Flooring"],
  exportMarkets: ["Europe", "USA", "North America", "South America", "Middle East"]
};

export const sourcingFacts = {
  moq:
    "MOQ depends on the product style, customization requirements, and order plan. PowerBaseFit confirms the practical MOQ after reviewing the buyer's product list and market needs.",
  packaging:
    "Dumbbells, weight plates, and gym accessories are usually packed in cartons, or customized according to buyer requirements.",
  leadTime:
    "Lead time depends on order quantity and customization details. Standard orders can usually be shipped around 10 days after deposit when materials and production schedule are confirmed.",
  quality:
    "Quality checks can include material review, surface finish inspection, weight confirmation, assembly check, packing inspection, and shipment preparation."
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}#organization`,
  inLanguage: "en",
  name: company.brandName,
  legalName: company.legalName,
  alternateName: ["ChinaFreeWeight"],
  url: siteUrl,
  logo: { "@type": "ImageObject", url: `${siteUrl}/assets/logo-readable.webp` },
  image: `${siteUrl}/assets/factory.avif`,
  description: "PowerBaseFit is a free-weight manufacturer and OEM supplier in Dezhou, Shandong, China, established in 2008. PowerBaseFit manufactures dumbbells, weight plates, bumper plates and rubber gym flooring, and coordinates the supply of matching racks, benches, barbells and cable attachments for wholesalers, private-label brands and commercial gym projects.",
  foundingDate: company.founded,
  email: company.email,
  telephone: company.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Zhengyang Road, Ningjin County",
    addressLocality: "Dezhou",
    addressRegion: "Shandong",
    addressCountry: "CN"
  },
  areaServed: company.exportMarkets,
  contactPoint: [{
    "@type": "ContactPoint",
    contactType: "sales",
    email: company.email,
    telephone: company.phone,
    url: `${siteUrl}/contact`
  }],
  knowsAbout: [
    "Dumbbell manufacturing",
    "Weight plate manufacturing",
    "Bumper plates",
    "Rubber gym flooring",
    "OEM and private-label free weights"
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "PowerBaseFit free-weight products",
    url: `${siteUrl}/products`,
    itemListElement: [
      {
        "@type": "Thing",
        name: "Commercial dumbbells manufactured by PowerBaseFit",
        url: `${siteUrl}/products/dumbbells`
      },
      {
        "@type": "Thing",
        name: "Weight plates and bumper plates manufactured by PowerBaseFit",
        url: `${siteUrl}/products/weight-plates`
      }
    ]
  }
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}#website`,
  name: siteName,
  alternateName: "PowerBaseFit Free Weight Equipment Manufacturer",
  url: siteUrl,
  inLanguage: "en",
  publisher: {
    "@type": "Organization",
    "@id": `${siteUrl}#organization`,
    name: company.brandName,
    url: siteUrl
  }
};

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  inLanguage: "en",
  "@id": `${siteUrl}#local-business`,
  name: company.brandName,
  legalName: company.legalName,
  parentOrganization: { "@id": organizationJsonLd["@id"] },
  url: siteUrl,
  image: `${siteUrl}/assets/factory.avif`,
  logo: `${siteUrl}/assets/logo-readable.webp`,
  email: company.email,
  telephone: company.phone,
  foundingDate: company.founded,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Zhengyang Road, Ningjin County",
    addressLocality: "Dezhou",
    addressRegion: "Shandong",
    addressCountry: "CN"
  },
  areaServed: company.exportMarkets,
  description: "PowerBaseFit manufactures dumbbells, weight plates, bumper plates and rubber gym flooring in Dezhou, Shandong, China, and coordinates the supply of matching racks, benches, barbells and cable attachments."
};
