import { bumperImages, customLogoExamples } from "./images";
import type { BumperOverride } from "./types";

export const dutchBumperOverride: BumperOverride = {
  title: "Rubberen competition bumper plates Ø 450 mm | 50 mm",
  description: "Bumper plates van rubber: Ø 450 mm, stalen kern 50 mm, gewichtsafwijking max. 10 g. Opdruk FITNESS, alleen kg of uw eigen logo.",
  h1: "Competition bumper plates van rubber voor groothandel en sportscholen",
  intro: "Met competition bumper plates haalt u als groothandel of sportschoolketen olympische halterschijven met een massief rubberen schijflichaam in huis. De schijven hebben een buitendiameter van 450 mm en een boring van 50 mm in de stalen kern. Het verschil met het aangegeven gewicht blijft binnen 10 g.",
  categorySummary: "Rubberen halterschijf met een diameter van 450 mm, een boring van 50 mm in de stalen kern en een gewichtsafwijking van hoogstens 10 g.",
  updatedAt: "2026-12-08",
  ...bumperImages("Rubberen bumper plates van 5 tot 25 kg in vijf kleuren met FITNESS-opdruk", [
    "Grijze rubberen halterschijf van 5 kg met een boring van 50 mm",
    "Groene schijf van 10 kg met de gewichtsaanduiding links en rechts",
    "Gele bumper plate van 15 kg met alleen het gewicht op de schijf",
    "Blauwe halterschijf van 20 kg met zichtbare stalen kern",
    "Rode 25 kg rubberen bumper plate met stalen kern van 50 mm",
  ]),
  specs: {
    caption: "Maten en gewichten voor uw assortiment",
    columns: ["Kenmerk", "Uitvoering"],
    rows: [
      ["Buitendiameter", "450 mm"],
      ["Boring", "50 mm met stalen kern"],
      ["Gewichtsafwijking", "Binnen 10 g"],
      ["Nominale gewichten", "5, 10, 15, 20 en 25 kg"],
      ["Schijflichaam", "Massief rubber"],
      ["Standaardopdruk", "FITNESS of alleen de kg-aanduiding"],
    ],
  },
  colours: ["5 kg grijs", "10 kg groen", "15 kg geel", "20 kg blauw", "25 kg rood"],
  faqs: [
    { question: "Wat is de buitendiameter van de bumper plates?", answer: "De buitendiameter van deze reeks van 5 tot 25 kg is 450 mm." },
    { question: "Past de schijf op een olympische halterstang?", answer: "De boring van 50 mm is bedoeld voor olympische stangen met een opname van 50 mm. Controleer de maat van de opname bij uw stangenleverancier." },
    { question: "Kunnen we voor onze keten eigen kleuren kiezen?", answer: "Ja, geef bij uw aanvraag de gewenste kleurreferentie op." },
    { question: "Wat moeten we bij de logoproef goedkeuren?", answer: "U controleert de plaats en grootte van het logo op de schijf. Na uw akkoord maken we de mal en produceren we de schijven." },
    { question: "Wat is de minimale afname?", answer: "De minimale afname wordt per product en specificatie bevestigd." },
    { question: "Kunnen we de fabriek bezoeken of de partij laten inspecteren?", answer: "Ja, u kunt een fabrieksbezoek afspreken of vóór verzending een inspectie laten uitvoeren." },
  ],
  customSections: [
    {
      id: "kort", heading: "In het kort",
      list: [
        "Waarvoor neemt u deze serie op? Voor de gewichthefzone van uw sportscholen of voor uw groothandelsassortiment.",
        "Waar ziet u het gewicht? Links en rechts op de schijf staat een groot cijfer boven KG, op negen en drie uur.",
        "Welke opdruk kunt u kiezen? FITNESS, alleen de kg-aanduiding of uw eigen logo.",
      ],
      links: [{ href: "/nl/blog/training-of-competition-bumper-plates", label: "Trainingsschijven en competition-uitvoeringen naast elkaar" }],
    },
    {
      id: "specificaties", heading: "Specificaties en kleurcode", show: ["specs", "colours", "gallery"],
      body: "Deze halterschijven met een boring van 50 mm passen op olympische halterstangen; de buitendiameter is 450 mm. U kunt deze bumper plates set van 5 tot 25 kg per gewicht in de gewenste aantallen bestellen.",
      afterTable: "Met de vaste kleuren herkent uw personeel het gewicht wanneer het schijven uit het rek haalt. Voor een serie in uw huisstijl kunt u andere kleuren laten maken.",
    },
    {
      id: "logo", heading: "Uw logo erop: proef, akkoord, mal, productie",
      body: "Stuur het ontwerp mee als u halterschijven met logo wilt opnemen in uw assortiment. Bij de offerte hoort de bevestiging van de levertijd van de mal en een eventuele toeslag voor de mal.",
      steps: [
        "Van uw ontwerp maken we een proef met de positie en het formaat op de schijf.",
        "U geeft op die proef uw akkoord.",
        "Daarna maken we de mal.",
        "Met de mal produceren we de schijven met uw logo.",
      ],
      examples: customLogoExamples([
        "Lichtblauwe rubberen bumper plate van 5 kg met een eigen logo boven en onder de stalen kern",
        "Roze rubberen bumper plate van 10 kg met een eigen logo in een kleurencombinatie op maat",
        "Oranje rubberen bumper plate van 20 kg met een eigen logo aan de boven- en onderkant",
      ]),
    },
    {
      id: "rubber", heading: "Waarom slijtvast rubber minder vervanging betekent",
      body: "In een drukke sportschool gaan de schijven vaak van rek naar stang en weer terug. Het rubberen oppervlak is bestand tegen slijtage en krassen, zodat de schijven langer netjes blijven en minder snel aan vervanging toe zijn. Voor distributeurs is dat een reden om de serie opnieuw te bestellen.",
      links: [{ href: "/nl/producten/halterschijven/rubberen-bumper-plate", label: "De rubberen schijf voor trainingsassortimenten bekijken" }],
    },
    {
      id: "gewicht", heading: "Gewichtscontrole tot 10 g",
      body: "Bij de weging geldt het getal op de schijf als uitgangspunt. Trek het laagste van de twee gewichten af van het hoogste. Het verschil tussen de weging en de opdruk mag hoogstens 10 g bedragen.\n\n### Leveranciers vergelijken voor uw inkoop",
      list: [
        "Leg diameter, boring en opbouw van de kern naast de eisen voor uw halterstangen.",
        "Vraag per uitvoering naar de opgegeven afwijking en hoe de leverancier deze bij een partij controleert.",
        "Loop met een monster de afwerking, leesbaarheid en kleur na. Spreek vervolgens af welke verpakking en eindcontrole bij uw levering horen.",
      ],
    },
    {
      id: "benelux", heading: "Leveren naar de Benelux: Incoterms, havens, uw eigen expediteur",
      body: "Voor leveringen aan distributeurs en ketens in Nederland en België werken we doorgaans met FOB of EXW. DAP en DDP zijn ook mogelijk. Uw eigen expediteur kan de zending vanuit Qingdao of Tianjin verzorgen. Vraagt u een gratis monster aan, dan bevestigen we de voorwaarden bij uw aanvraag.",
    },
    { id: "vragen", heading: "Veelgestelde vragen", show: ["faq"] },
    {
      id: "aanvraag", heading: "Geef uw bestelling per gewicht door", show: ["inquiry"],
      body: "Vermeld voor uw groothandel in fitnessapparatuur of voor uw vestigingen het aantal per gewicht, de gewenste opdruk en de afleverplaats.",
      links: [{ href: "/nl/contact", label: "Neem contact op over uw levering" }],
    },
  ],
};
