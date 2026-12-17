import type { BumperImage } from "./types";

const assets = "/assets/products/weight-plates/rubber-competition-bumper";
const variants = [[5, "grey"], [10, "green"], [15, "yellow"], [20, "blue"], [25, "red"]] as const;

export function bumperImages(heroAlt: string, galleryAlts: readonly [string, string, string, string, string]) {
  const hero: BumperImage = {
    id: "fitness-set",
    src: `${assets}/rubber-competition-bumper-plate-main.webp`,
    alt: heroAlt,
    width: 1100,
    height: 820,
  };
  const gallery: BumperImage[] = variants.map(([kg, colour], index) => ({
    id: colour,
    src: `${assets}/competition-bumper-plate-${kg}kg-${colour}-kg-only.webp`,
    alt: galleryAlts[index],
    width: 1080,
    height: 1080,
  }));
  return { hero, gallery };
}

const customLogoSamples = [
  ["custom-logo-light-blue", "custom-logo-bumper-plate-5kg-light-blue-customer-sample.webp"],
  ["custom-logo-pink", "custom-logo-bumper-plate-10kg-pink-customer-sample.webp"],
  ["custom-logo-orange", "custom-logo-bumper-plate-20kg-orange-customer-sample.webp"],
] as const;

/** Customer custom-logo plates (use approved by the owner, 2026-12-09). Alt text never names the customer's brand. */
export function customLogoExamples(alts: readonly [string, string, string]): BumperImage[] {
  return customLogoSamples.map(([id, file], index) => ({
    id,
    src: `${assets}/${file}`,
    alt: alts[index],
    width: 900,
    height: 1195,
  }));
}
