import type { ProductExtras } from "../../../app/products/types";
import { customLogoExamples } from "./images";
import type { BumperImage, BumperOverride } from "./types";

const assets = "/assets/products/weight-plates/rubber-competition-bumper";
const intro = "Rubber competition bumper plates are solid rubber bumper plates with a 450 mm outer diameter, a 50 mm centre hole with a steel hub, and weight deviation within 10 g. The range serves distributors, commercial gyms and private-label fitness brands.";
const weights = [
  [5, "grey"], [10, "green"], [15, "yellow"], [20, "blue"], [25, "red"],
] as const;
const gallery: BumperImage[] = weights.map(([kg, colour]) => ({
  id: colour,
  src: `${assets}/competition-bumper-plate-${kg}kg-${colour}-kg-only.webp`,
  alt: `${kg} kg ${colour} rubber bumper plate with a 50 mm steel hub and kg-only markings`,
  width: 1080,
  height: 1080,
}));
const specs = [
  { label: "Outer diameter", value: "450 mm across the 5–25 kg range" },
  { label: "Centre hole", value: "50 mm, with a steel hub" },
  { label: "Weight deviation", value: "Within 10 g" },
  { label: "Nominal weights", value: "5, 10, 15, 20 and 25 kg" },
  { label: "Body", value: "Solid rubber" },
  { label: "Standard prints", value: "FITNESS or kg only" },
];
const sizeTable = {
  caption: "Specifications for kg bumper plates, 5–25 kg",
  columns: ["Specification", "Details"],
  rows: specs.map(({ label, value }) => [label, value]),
};
const differentiators = [
  "The rubber surface resists wear and scratches, so plates stay presentable in commercial lifting areas. Distributors reorder the range for that reason.",
];
const compareWith = [
  { slug: "rubber-bumper-plate", difference: "Compare the rubber bumper plate range when choosing stock for general gym use." },
  { slug: "cpu-bumper-plate", difference: "Compare the separate CPU model if your order calls for a different construction." },
];
const faqs = [
  { question: "What diameter are these bumper plates?", answer: "The outer diameter is 450 mm across the 5–25 kg range. The centre hole is 50 mm with a steel hub." },
  { question: "Are all Olympic bumper plates the same diameter?", answer: "This range is made that way: every plate from 5–25 kg has a 450 mm outer diameter and a 50 mm centre hole." },
  { question: "What are the plates made of?", answer: "The plate body is solid rubber, with a steel insert at the centre." },
  { question: "How accurate is the weight?", answer: "Weight deviation is within 10 g of the marked weight." },
  { question: "What is the difference between competition and training bumper plates?", answer: "Use this competition-style range when a shared outer diameter and a stated weight tolerance matter to your order. Compare training models by their own dimensions, hub and weight tolerance." },
  { question: "Can you put our logo on the plates?", answer: "Yes. We prepare a proof showing the logo position and size. Once you approve it, we open the mold and produce the plates." },
  { question: "Can we choose different colours?", answer: "Yes. The standard colours are grey for 5 kg, green for 10 kg, yellow for 15 kg, blue for 20 kg and red for 25 kg. Send your colour reference for a custom order." },
  { question: "What is the MOQ?", answer: "MOQ is confirmed per product and specification." },
  { question: "Can we visit the factory or inspect the order before shipment?", answer: "Factory visits, audits and pre-shipment inspections are welcome. Certificates and audit reports are available on request." },
  { question: "Which ports and shipping terms do you use?", answer: "We usually ship FOB or EXW, with DAP or DDP possible. Qingdao and Tianjin are the usual ports. You can use your own forwarder." },
];
const steps = [
  "We prepare a logo proof showing the position and size on the plate.",
  "You confirm the proof.",
  "We open a mold after your approval.",
  "We produce the logo plates.",
];
const checklist = [
  "Compare the plate diameter, centre hole and hub construction against your bar and plate requirements.",
  "Ask the supplier to state the nominal weight and accepted deviation for the order.",
  "Review a sample for surface finish, colours and legibility of the weight marks.",
  "Agree on the logo proof, carton or pallet packing, and pre-shipment inspection before production.",
];

export const englishBumperProduct = {
  copy: intro,
  material: "Solid rubber body with a steel hub around the 50 mm centre hole.",
  process: "For logo orders, we prepare a proof, wait for your approval, open the mold and produce the plates.",
  features: ["Wear- and scratch-resistant rubber surface", "Weight deviation within 10 g", "Colour-coded kg markings at nine and three o’clock on the plate face"],
  applications: ["Commercial gym bumper plates for lifting areas", "Distributor stock and private-label plate ranges"],
  oemOptions: ["Custom logo from an approved proof", "Custom colours", "KG or LB marking requests", "Retail carton or pallet packing"],
  buyerNotes: "Confirm dimensions, weight deviation, print and packing against the sample before placing a bulk order.",
  quickAnswer: intro,
  specs: { rows: specs, sizeTable },
  differentiators,
  compareWith,
  faqs,
  gallery,
  updatedAt: "2026-12-08" as const,
} satisfies ProductExtras & Record<"copy" | "material" | "process" | "buyerNotes", string> &
  Record<"features" | "applications" | "oemOptions", string[]>;

export const englishBumperOverride: BumperOverride = {
  title: "Rubber Competition Bumper Plates 450 mm | OEM Factory",
  description: "450 mm rubber competition bumper plates, 50 mm steel hub, within 10 g per plate. FITNESS or kg-only print, or your logo from an approved proof.",
  h1: "Rubber Competition Bumper Plates — 450 mm, 50 mm Steel Hub, Custom Logo",
  intro,
  updatedAt: englishBumperProduct.updatedAt,
  hero: {
    id: "fitness-set",
    src: `${assets}/rubber-competition-bumper-plate-main.webp`,
    alt: "Set of colour-coded 5–25 kg rubber competition bumper plates printed FITNESS",
    width: 1100, height: 820,
  },
  gallery,
  specs: sizeTable,
  colours: weights.map(([kg, colour]) => `${kg} kg — ${colour}`),
  faqs,
  customSections: [
    { id: "quick-facts", heading: "Quick facts", show: ["specs"] },
    { id: "surface", heading: "Why distributors reorder: a surface that resists wear and scratches", body: differentiators[0] },
    {
      id: "colour-code", heading: "Colour code 5–25 kg", show: ["colours", "gallery"],
      body: "### Standard prints: FITNESS or kg only\n\nThe weight appears at nine and three o’clock on the face, as a large number above KG. Custom colours are available.",
    },
    {
      id: "custom-logo", heading: "Your logo on the plate: proof, approval, mold, production",
      body: "For custom logo bumper plates, send your artwork and preferred placement. Mold lead time and any mold fee are confirmed with the quotation. You can also specify custom colours, request KG or LB markings, and choose retail carton or pallet packing.",
      steps,
      links: [{ href: "/resources/custom-logo-options-dumbbells-weight-plates", label: "Logo options for plates and dumbbells" }],
      examples: customLogoExamples([
        "Light blue 5 kg rubber bumper plate with a custom logo printed above and below the steel hub",
        "Pink 10 kg rubber bumper plate with a custom logo and weight marks in a custom colour layout",
        "Orange 20 kg rubber bumper plate with a custom logo at the top and bottom of the plate face",
      ]),
    },
    {
      id: "weight-control", heading: "Weight control within 10 g",
      body: "Use the marked weight as the reference when you check a sample or inspect the finished order. If your commercial gym bumper plates need a consistent loading height across the range, check the outer diameter alongside the weight and hub fit.",
    },
    {
      id: "supplier-checklist", heading: "Checklist: comparing bumper plate suppliers", list: checklist,
      links: compareWith.map(({ slug, difference }, index) => ({
        href: `/products/weight-plates/${slug}`,
        label: index === 0 ? "Rubber bumper plates" : "CPU bumper plates",
        description: difference,
      })),
    },
    {
      id: "shipping-samples", heading: "Shipping, samples, MOQ",
      body: "PowerBaseFit manufactures in Shandong, China, and has been making free weights since 2008. MOQ is confirmed per product and specification. Free samples are available, with terms confirmed with your inquiry.\n\nStandard orders usually ship about 10 days after deposit once materials and scheduling are confirmed. Custom logos, colours, packing or new tooling can take longer. We usually ship FOB or EXW through Qingdao or Tianjin. DAP and DDP are possible, and you can use your own forwarder.",
    },
    {
      id: "faq", heading: "FAQ", show: ["faq"],
      links: [{ href: "/resources/training-vs-competition-bumper-plates", label: "Competition vs training bumper plates" }],
    },
    {
      id: "request-quote", heading: "Request a wholesale or bulk quote", show: ["inquiry"],
      body: "These olympic bumper plates are available for wholesale and bulk orders, with custom colours and your own logo. Send your quantities by weight, logo artwork, packing requirements and destination to PowerBaseFit, your bumper plate manufacturer.",
      links: [{ href: "/contact", label: "Contact PowerBaseFit" }],
    },
  ],
};
