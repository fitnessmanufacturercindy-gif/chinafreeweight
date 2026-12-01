export type ProductSpecRow = { label: string; value: string; note?: string };

export type ProductSpecs = {
  rows?: ProductSpecRow[];
  sizeTable?: { caption?: string; columns: string[]; rows: string[][] };
  packaging?: ProductSpecRow[];
  certifications?: Array<{ name: string; evidence: string }>;
};

export type ProductGalleryImage = string | { src: string; caption?: string };

export type ProductExtras = {
  updatedAt?: string;
  specs?: ProductSpecs;
  differentiators?: string[];
  compareWith?: Array<{ slug: string; difference: string }>;
  quickAnswer?: string;
  faqs?: Array<{ question: string; answer: string }>;
  gallery?: ProductGalleryImage[];
  video?: string;
  videoPoster?: string;
};

export function productGallerySrc(image: ProductGalleryImage) {
  return typeof image === "string" ? image : image.src;
}
