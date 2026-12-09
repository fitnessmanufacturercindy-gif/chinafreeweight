import { bumperImages, customLogoExamples } from "./images";
import type { BumperOverride } from "./types";

export const swedishBumperOverride: BumperOverride = {
  title: "Bumper plates i gummi Ø 450 mm, 50 mm nav | Tillverkare",
  description: "Tävlingsviktskivor i gummi: Ø 450 mm, stålnav 50 mm, viktavvikelse högst 10 g. Tryck FITNESS, bara kg eller er egen logga.",
  h1: "Bumper plates i gummi för gym och grossister",
  intro: "För gymkedjor och grossister är det här en serie tävlingsinriktade bumper plates med skivkropp i helgummi. Ytterdiametern är 450 mm, stålnavets hål mäter 50 mm och vikten avviker högst 10 g från märkningen.",
  categorySummary: "Bumperviktskiva i gummi med ytterdiameter 450 mm, hål på 50 mm i stålnavet och högst 10 g viktavvikelse.",
  updatedAt: "2026-12-08",
  ...bumperImages("Färgkodade viktskivor i gummi från 5 till 25 kg med trycket FITNESS", [
    "Grå viktskiva på 5 kg i gummi med viktmärkning på båda sidor om navet",
    "Grön bumper plate 10 kg i gummi med stålnav 50 mm",
    "Gul viktskiva på 15 kg med enbart vikten angiven",
    "Blå bumperviktskiva på 20 kg med stålnav i mitten",
    "Röd gummiskiva på 25 kg med viktsiffran ovanför KG",
  ]),
  specs: {
    caption: "Mått och vikter för gummiserien",
    columns: ["Egenskap", "Utförande"],
    rows: [
      ["Ytterdiameter", "450 mm"],
      ["Centrumhål", "50 mm i stålnavet"],
      ["Viktavvikelse", "Högst 10 g"],
      ["Märkvikter", "5, 10, 15, 20 och 25 kg"],
      ["Skivkropp", "Helgummi"],
      ["Standardtryck", "FITNESS eller enbart viktmärkning i kg"],
    ],
  },
  colours: ["5 kg grå", "10 kg grön", "15 kg gul", "20 kg blå", "25 kg röd"],
  faqs: [
    { question: "Vilken ytterdiameter har skivorna?", answer: "Serien på 5–25 kg har en ytterdiameter på 450 mm." },
    { question: "Passar skivorna på våra olympiska stänger?", answer: "Ja, om era stänger har hylsor på 50 mm. Hålet i stålnavet är avsett för det måttet." },
    { question: "Vilken färg hör till respektive vikt?", answer: "Grå står för 5 kg, grön för 10 kg, gul för 15 kg, blå för 20 kg och röd för 25 kg. Vill ni ha egna färger kan ni skicka med färgreferenser." },
    { question: "När godkänner vi loggan?", answer: "Ni godkänner korrekturet med loggans placering och storlek innan vi tar fram formen. Sedan tillverkar vi skivorna med den godkända loggan." },
    { question: "Hur stor är minsta order?", answer: "Minsta orderkvantitet bekräftas för varje produkt och specifikation." },
    { question: "Går det att besöka fabriken?", answer: "Ja. Ni kan boka ett fabriksbesök eller komma överens med oss om en inspektion före leverans." },
  ],
  customSections: [
    {
      id: "slitage", heading: "Därför väljer återförsäljare samma skivor igen",
      body: "På ett gym där skivorna används hela dagen syns slitage snabbt. Gummiytan tål nötning och repor, så skivorna håller sig fräscha längre och behöver inte bytas ut lika ofta. Det är en anledning till att återförsäljare fyller på med samma serie.",
    },
    {
      id: "matt", heading: "Mått och färgkod 5–25 kg", show: ["specs", "colours", "gallery"],
      body: "Dessa viktskivor 50mm passar olympiska stänger med 50 mm hylsa, eftersom centrumhålet i stålnavet är 50 mm. Skivornas ytterdiameter är 450 mm.",
      afterTable: "Vikten står till vänster och höger om navet, vid klockan nio och tre, med en stor siffra över KG. Utöver standardfärgerna kan ni välja egna kulörer.",
    },
    {
      id: "vikt", heading: "Viktkontroll: högst 10 g avvikelse",
      body: "Läs av vikten på vågen och jämför med märkvikten på skivan. Skillnaden får vara högst 10 g. När ni beställer prover eller planerar en inspektion kan ni ange samma gräns som kontrollpunkt.",
      links: [{ href: "/sv/blogg/sa-tillverkas-bumperviktskivor", label: "Så ingår vägningen i tillverkningen av bumperviktskivor" }],
    },
    {
      id: "logga", heading: "Er logga på skivan, steg för steg",
      body: "Om ni vill ha viktskivor med logga för flera anläggningar får ni se hur märkningen hamnar på skivan innan formen tas fram. Tidsåtgången för formen och eventuell formavgift bekräftas i offerten.",
      steps: [
        "Vi tar fram ett korrektur där loggans placering och storlek framgår.",
        "Ni granskar korrekturet och godkänner det.",
        "Därefter tar vi fram formen.",
        "Vi tillverkar skivorna med den godkända loggan.",
      ],
      examples: customLogoExamples([
        "Ljusblå bumperviktskiva på 5 kg med egen logga ovanför och nedanför stålnavet",
        "Rosa bumperviktskiva på 10 kg med egen logga i en kundanpassad färgkombination",
        "Orange bumperviktskiva på 20 kg med egen logga upptill och nedtill på skivan",
      ]),
    },
    {
      id: "konstruktion", heading: "Helgummi eller gummiklädda viktskivor?",
      body: "En skiva med gummibeläggning har en metallkropp under ytan. I den här serien utgör gummit själva skivkroppen och stålet sitter i navet.\n\n### Frågor att ställa när ni jämför leverantörer",
      list: [
        "Vilka mått har skivan och hålet, och hur är navet konstruerat?",
        "Hur kontrolleras vikten mot märkningen på prover och inför leverans?",
        "Kan ni granska yta, färg och tryck på provet och avtala om emballage och slutkontroll?",
      ],
      links: [{ href: "/sv/blogg/traningsvikter-eller-tavlingsvikter-bumper", label: "När passar träningsvikter respektive tävlingsvikter?" }],
    },
    {
      id: "leverans", heading: "Leverans, prover och fabriksbesök",
      body: "Ni kan besöka fabriken i Shandong eller boka en kontroll före leverans. Kostnadsfria prover finns, med villkor som bekräftas när ni skickar er förfrågan. Vanligen levererar vi FOB eller EXW. DAP och DDP är också möjliga, och ni kan anlita egen speditör från Qingdao eller Tianjin.",
    },
    { id: "faq", heading: "Vanliga frågor från inköpare", show: ["faq"] },
    {
      id: "forfragan", heading: "Förfrågan för gymkedjor och grossister", show: ["inquiry"],
      body: "Ange hur många skivor ni behöver av varje vikt, vilken märkning serien ska ha och vart den ska levereras.",
      links: [{ href: "/sv/kontakt", label: "Kontakta oss om ert inköp" }],
    },
  ],
};
