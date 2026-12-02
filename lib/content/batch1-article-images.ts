type Batch1ArticleImage = {
  slot: string;
  pagePath: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  role: "cover" | "article";
  caption?: string;
};

export const batch1ArticleImages = {
  "A01-1": {
    slot: "A01-1",
    pagePath: "/resources/cpu-vs-tpu-vs-rubber-dumbbells",
    src: "/assets/resources/cpu-vs-tpu-vs-rubber-dumbbells/a01-1-commercial-dumbbell-racks.webp",
    alt: "Commercial dumbbell racks with chrome and rubber-coated dumbbells arranged by weight in a showroom aisle",
    width: 1600,
    height: 900,
    role: "cover"
  },
  "A01-2": {
    slot: "A01-2",
    pagePath: "/resources/cpu-vs-tpu-vs-rubber-dumbbells",
    src: "/assets/resources/cpu-vs-tpu-vs-rubber-dumbbells/a01-2-rubber-dumbbell-end-cap-texture.webp",
    alt: "Close-up of a 7.5 kg rubber-coated round dumbbell end cap, showing the textured rubber surface and the stamped weight mark",
    width: 1600,
    height: 900,
    role: "article"
  },
  "A01-4": {
    slot: "A01-4",
    pagePath: "/resources/cpu-vs-tpu-vs-rubber-dumbbells",
    src: "/assets/resources/cpu-vs-tpu-vs-rubber-dumbbells/a01-4-cpu-tpu-pu-hex-dumbbell-strip.webp",
    alt: "Four OEM dumbbell constructions — CPU, TPU, PU and hexagonal rubber — shown as product photographs",
    width: 1600,
    height: 900,
    role: "article",
    caption: "Four OEM dumbbell constructions — CPU, TPU, PU and hexagonal rubber — shown as product photographs"
  },
  "A02-1": {
    slot: "A02-1",
    pagePath: "/resources/how-to-import-dumbbells-weight-plates-from-china",
    src: "/assets/resources/how-to-import-dumbbells-weight-plates-from-china/a02-1-warehouse-orders-ready-for-shipment.webp",
    alt: "Warehouse pallets of boxed dumbbell and weight-plate orders marked by kilogram weight, ready for shipment",
    width: 1600,
    height: 900,
    role: "cover"
  },
  "A03-2": {
    slot: "A03-2",
    pagePath: "/resources/olympic-vs-standard-weight-plates",
    src: "/assets/resources/olympic-vs-standard-weight-plates/a03-2-bumper-plates-on-olympic-bar-rims.webp",
    alt: "Competition bumper plates loaded on an Olympic barbell, showing knurled rubber rims and the chrome sleeve",
    width: 1600,
    height: 900,
    role: "article"
  },
  "A06-1": {
    slot: "A06-1",
    pagePath: "/resources/exw-fob-cif-ddp-free-weight-import-guide",
    src: "/assets/resources/free-weight-incoterms/en-free-weight-incoterms.webp",
    alt: "Unbranded dumbbells and weight plates beside a packed export pallet and blank freight documents",
    width: 1536,
    height: 1024,
    role: "cover",
    caption: "A comparable quote fixes the product basis, named handoff, risk point and every included or excluded logistics line."
  },
  "A06-2": {
    slot: "A06-2",
    pagePath: "/resources/exw-fob-cif-ddp-free-weight-import-guide",
    src: "/assets/resources/free-weight-incoterms/a06-2-packed-cartons-ready-for-exw-fob.webp",
    alt: "Factory-floor pallets of packed cartons marked 20 kg and 2.5 kg, ready for EXW or FOB handover",
    width: 1600,
    height: 900,
    role: "article",
    caption: "Factory-floor pallets of packed cartons marked 20 kg and 2.5 kg, ready for EXW or FOB handover"
  },
  "A08-1": {
    slot: "A08-1",
    pagePath: "/oem/custom-bumper-plates",
    src: "/assets/oem/custom-bumper-plates/a08-1-iwf-bumper-plates-5-10-15-20-25kg.webp",
    alt: "IWF-colour bumper plates in 5, 10, 15, 20 and 25 kg, with stacked kilogram marks and steel inserts and no brand",
    width: 1600,
    height: 900,
    role: "cover"
  },
  "A08-2": {
    slot: "A08-2",
    pagePath: "/oem/custom-bumper-plates",
    src: "/assets/oem/custom-bumper-plates/a08-2-bumper-plate-steel-insert-close-up.webp",
    alt: "Close-up of a bumper-plate steel insert and 50 mm centre hole, with a knurled rubber rim",
    width: 1600,
    height: 900,
    role: "article"
  },
  "A08-3": {
    slot: "A08-3",
    pagePath: "/oem/custom-bumper-plates",
    src: "/assets/oem/custom-bumper-plates/a08-3-red-25kg-bumper-plate-face.webp",
    alt: "Red 25 kg competition bumper plate with stacked 25/KG marks at nine and three o’clock and a steel insert",
    width: 1600,
    height: 900,
    role: "article"
  },
  "A41-2": {
    slot: "A41-2",
    pagePath: "/oem/custom-weight-plates",
    src: "/assets/oem/custom-weight-plates/a41-2-solid-steel-olympic-plate-20kg.webp",
    alt: "Solid steel 20 kg Olympic plate with a 50 mm centre hole, grip windows and a machined face",
    width: 1600,
    height: 900,
    role: "article"
  },
  "A41-3": {
    slot: "A41-3",
    pagePath: "/oem/custom-weight-plates",
    src: "/assets/oem/custom-weight-plates/a41-3-grip-plates-kg-and-lb-set.webp",
    alt: "Cast-iron grip plates with kilogram and pound markings from 1.25 kg to 25 kg on a plywood board, with no brand",
    width: 1600,
    height: 900,
    role: "article"
  },
  "A11-1": {
    slot: "A11-1",
    pagePath: "/oem/custom-kettlebells",
    src: "/assets/oem/custom-kettlebells/a11-1-kettlebell-display-rack.webp",
    alt: "Showroom rack of colour and cast-iron kettlebells with kilogram marks only",
    width: 1600,
    height: 900,
    role: "cover"
  },
  "A11-3": {
    slot: "A11-3",
    pagePath: "/oem/custom-kettlebells",
    src: "/assets/oem/custom-kettlebells/a11-3-colour-kettlebells-with-kg-marks.webp",
    alt: "Colour competition-style kettlebells with kilogram marks on a black rack, and otherwise blank bodies",
    width: 1600,
    height: 900,
    role: "article"
  },
} satisfies Record<string, Batch1ArticleImage>;
