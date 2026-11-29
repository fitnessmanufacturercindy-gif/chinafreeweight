import { retiredRacksBenchesCategoryPaths } from "../content/retired-racks-benches-paths.mjs";

const retiredCategoryPaths = [
  ...retiredRacksBenchesCategoryPaths,
  "/en/products/racks-benches"
];

// Pending 春燕's confirmation. Alternative: /products/dumbbells/selectorized-adjustable-dumbbell-kg.
const TPU_ADJUSTABLE_LB_REDIRECT_TARGET = "/products/dumbbells/adjustable-dumbbell-kg";

const exactRedirects = {
  "/blog": "/resources",
  "/blogg": "/sv/blogg",
  "/contato": "/pt/contato",
  "/contatti": "/it/contatti",
  "/du-an": "/vi/du-an",
  "/fabbrica": "/it/fabbrica",
  "/fabrik": "/de/fabrik",
  "/fabryka": "/pl/fabryka",
  "/kontak": "/id/kontak",
  "/kontakt": "/de/kontakt",
  "/lien-he": "/vi/lien-he",
  "/oem-marka-wlasna": "/pl/oem-marka-wlasna",
  "/oem-merek-sendiri": "/id/oem-merek-sendiri",
  "/pabrik": "/id/pabrik",
  "/prodotti": "/it/prodotti",
  "/prodotti/manubri": "/it/prodotti/manubri",
  "/producten": "/nl/producten",
  "/producten/halterschijven": "/nl/producten/halterschijven",
  "/productos": "/es/productos",
  "/produk": "/id/produk",
  "/produk/dumbbell": "/id/produk/dumbbell",
  "/produkter": "/sv/produkter",
  "/produkter/hantlar": "/sv/produkter/hantlar",
  "/produkter/viktskivor": "/sv/produkter/viktskivor",
  "/produtos/anilhas": "/pt/produtos/anilhas",
  "/produtos/halteres": "/pt/produtos/halteres",
  "/proyectos": "/es/proyectos",
  "/san-pham": "/vi/san-pham",
  "/san-pham/banh-ta": "/vi/san-pham/banh-ta",
  "/products/dumbbells/cpu-dumbbell-lb": "/products/dumbbells/cpu-dumbbell-kg",
  "/products/dumbbells/cpu-square-dumbbell-lb": "/products/dumbbells/cpu-square-dumbbell-kg",
  "/products/dumbbells/neoprene-dumbbell-lb": "/products/dumbbells/neoprene-dumbbell-kg",
  "/products/dumbbells/hex-dumbbell-lb": "/products/dumbbells/hex-dumbbell-kg",
  "/products/dumbbells/pu-dumbbell-lb": "/products/dumbbells/pu-dumbbell-kg",
  "/products/dumbbells/tpu-dumbbell-lb": "/products/dumbbells/tpu-dumbbell-kg",
  "/products/dumbbells/sus304-dumbbell-lb": "/products/dumbbells/sus304-dumbbell-kg",
  "/products/dumbbells/adjustable-dumbbell-lb": "/products/dumbbells/adjustable-dumbbell-kg",
  "/products/dumbbells/tpu-adjustable-dumbbell-lb": TPU_ADJUSTABLE_LB_REDIRECT_TARGET,
  "/resources/cable-attachment-sku-compatibility-register": "/resources/are-cable-machine-attachments-universal"
};

/** @param {{ source: string, destination: string, permanent: true }[]} rules */
function withTrailingSlashSources(rules) {
  // Next can also match a slash request with the unsuffixed rule. Put the
  // explicit slash variant first so it wins for those requests.
  return rules.flatMap((rule) => [{ ...rule, source: `${rule.source}/` }, rule]);
}

export const legacyRedirects = withTrailingSlashSources([
  ...retiredCategoryPaths.map((path) => ({
    source: `${path}/:path*`,
    destination: path.slice(0, path.lastIndexOf("/")).replace(/^\/en\//, "/"),
    permanent: true
  })),
  ...Object.entries(exactRedirects).map(([source, destination]) => ({
    source,
    destination,
    permanent: true
  }))
]);

// Historical carousel keys discovered as URLs in Search Console.
export const legacyAssetRedirects = withTrailingSlashSources([
  {
    source: "/assets/exhibitions/pbf-exhibition-05.avif-4",
    destination: "/assets/exhibitions/pbf-exhibition-05.avif",
    permanent: true
  },
  {
    source: "/assets/exhibitions/pbf-exhibition-07.avif-15",
    destination: "/assets/exhibitions/pbf-exhibition-07.avif",
    permanent: true
  },
  {
    source: "/assets/exhibitions/pbf-exhibition-01.avif-0",
    destination: "/assets/exhibitions/pbf-exhibition-01.avif",
    permanent: true
  }
]);
