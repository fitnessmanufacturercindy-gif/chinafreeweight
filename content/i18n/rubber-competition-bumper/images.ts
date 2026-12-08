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
