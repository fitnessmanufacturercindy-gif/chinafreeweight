import { bumperImages, customLogoExamples } from "./images";
import type { BumperOverride } from "./types";

const minimum = "Die Mindestbestellmenge wird je Produkt und Spezifikation bestätigt.";

export const germanBumperOverride: BumperOverride = {
  title: "Bumper Plates 50 mm aus Vollgummi – Ø 450 mm | Hersteller",
  description: "Wettkampf-Hantelscheiben aus Gummi: Ø 450 mm, Stahlkern 50 mm, Gewichtsabweichung max. 10 g. Mit Aufdruck FITNESS, nur kg oder Ihrem Logo.",
  h1: "Wettkampf-Bumper-Plates aus Gummi mit 50-mm-Stahlkern",
  intro: "Als Wettkampf-Bumper-Plates bieten wir Hantelscheiben mit einem Vollgummikörper, Ø 450 mm und einer Bohrung von 50 mm im Stahleinsatz an. Für den Studio- und Händlereinkauf gilt eine Gewichtsabweichung von höchstens 10 g gegenüber dem aufgedruckten Nenngewicht.",
  categorySummary: "Vollgummischeibe mit Ø 450 mm, 50-mm-Bohrung im Stahleinsatz und höchstens 10 g Gewichtsabweichung.",
  updatedAt: "2026-12-08",
  ...bumperImages("Farbig abgestufte Wettkampf-Hantelscheiben aus Gummi mit FITNESS-Aufdruck", [
    "Graue 5-kg-Scheibe aus Vollgummi mit zwei Gewichtsangaben auf der Vorderseite",
    "Grüne Bumper Plate mit 10-kg-Kennzeichnung und Stahleinsatz",
    "Gelbe 15-kg-Hantelscheibe aus Gummi mit großer KG-Kennzeichnung",
    "Blaue 20-kg-Bumper-Plate aus Gummi mit 50-mm-Stahleinsatz",
    "Rote 25-kg-Gummischeibe mit sichtbarem Stahleinsatz und Gewichtsaufdruck",
  ]),
  specs: {
    caption: "Maße und Ausführung für die technische Freigabe",
    columns: ["Merkmal", "Ausführung"],
    rows: [
      ["Außendurchmesser", "Ø 450 mm im Bereich 5–25 kg"],
      ["Bohrung", "50 mm mit Stahleinsatz"],
      ["Gewichtsabweichung", "Höchstens 10 g"],
      ["Nenngewichte", "5, 10, 15, 20 und 25 kg"],
      ["Scheibenkörper", "Vollgummi"],
      ["Farbfolge", "Grau, Grün, Gelb, Blau, Rot"],
      ["Standardaufdruck", "FITNESS oder nur Gewichtsangabe in kg"],
    ],
  },
  colours: ["5 kg – Grau", "10 kg – Grün", "15 kg – Gelb", "20 kg – Blau", "25 kg – Rot"],
  faqs: [
    { question: "Welchen Durchmesser haben die Scheiben?", answer: "Der Außendurchmesser beträgt im Bereich von 5 bis 25 kg jeweils 450 mm." },
    { question: "Welche Lochgröße haben die Scheiben und passen sie auf Olympiastangen?", answer: "Die Bohrung im Stahleinsatz misst 50 mm und ist für Olympiastangen mit einer passenden Aufnahme vorgesehen." },
    { question: "Aus welchem Material bestehen die Scheiben?", answer: "Der Scheibenkörper besteht aus Vollgummi. In der Mitte sitzt ein Einsatz aus Stahl." },
    { question: "Wie genau ist das Gewicht?", answer: "Das gemessene Gewicht darf höchstens 10 g vom aufgedruckten Nenngewicht abweichen." },
    { question: "Wie wird das Logo freigegeben?", answer: "Sie erhalten eine Ansicht mit Position und Größe des Logos. Erst mit Ihrer Freigabe beginnt der Formenbau." },
    { question: "Welche Mindestmenge gilt?", answer: minimum },
    { question: "Ist ein Werksbesuch oder eine Vorab-Inspektion möglich?", answer: "Ja. Werksbesuche, Audits und Inspektionen vor dem Versand können Sie mit uns abstimmen." },
    { question: "Sind FOB, EXW, DAP oder DDP möglich?", answer: "Üblich sind FOB und EXW. DAP und DDP sind nach Absprache möglich." },
  ],
  customSections: [
    { id: "definition", heading: "Kurz erklärt: Was sind Bumper Plates?", body: "Bumper Plates sind Hantelscheiben mit einem tragenden Gummikörper. Bei der Ausstattung von Gewichtheberbereichen und bei der Sortimentsfreigabe im Fachhandel sollten Sie bei Olympia-Hantelscheiben die Aufnahme und den Außendurchmesser im Datenblatt abgleichen." },
    { id: "specs", heading: "Technische Daten", show: ["specs", "colours", "gallery"], body: "In der Standardausführung steht links und rechts auf der Vorderseite der Scheibe, auf neun und drei Uhr, die große Gewichtszahl über KG. Sie können Sonderfarben abstimmen. Das Bumper Plates Set umfasst die Gewichte 5, 10, 15, 20 und 25 kg." },
    { id: "weight-control", heading: "Gewichtstoleranz: was „max. 10 g“ für die Abnahme bedeutet", body: "Für die Abnahme zählt der Abstand zwischen Waagenanzeige und aufgedrucktem Nenngewicht. Halten Sie die Grenze von 10 g in der Bestellspezifikation fest und verwenden Sie dieselbe Bezugsgröße bei der Musterprüfung und der Kontrolle vor dem Versand." },
    {
      id: "comparison", heading: "Gummierte Hantelscheiben oder Bumper Plates?",
      body: "Bei einer gummierten Scheibe dieser Bauart trägt ein Gusseisenkörper den Gummimantel. Hier besteht der Scheibenkörper aus Vollgummi, mit Stahl an der Aufnahme. Für den Lieferantenvergleich sollten Sie dieselben Prüfpunkte ansetzen.",
      list: ["Lassen Sie sich Werkstoff, Außendurchmesser und Bohrung für jede Gewichtsvariante nennen.", "Vergleichen Sie die zugesicherte Gewichtsabweichung und die Bedingungen für eine Vorab-Inspektion.", "Prüfen Sie am Muster Sitz auf der Aufnahme, Oberflächenbild, Lesbarkeit und Farbzuordnung."],
      links: [
        { href: "/de/blog/training-vs-competition-bumper-plates", label: "Training- oder Competition-Bumper?" },
        { href: "/de/blog/wie-werden-bumper-plates-hergestellt", label: "Wie Bumper Plates hergestellt werden" },
        { href: "/de/blog/bumper-plate-dicke-hantelstange-ladekapazitaet", label: "Wie viele Scheiben auf die Hülse passen" },
      ],
    },
    {
      id: "logo", heading: "Eigenes Logo: Abstimmung, Werkzeug, Serie",
      body: "Für Hantelscheiben mit Logo stimmen wir die Gestaltung mit Ihnen ab. Mit dem Angebot bestätigen wir die Dauer des Formenbaus und ob das Werkzeug gesondert berechnet wird.",
      steps: ["Das Werk erstellt eine Ansicht mit Position und Größe Ihres Logos.", "Sie prüfen die Ansicht und geben sie frei.", "Das Werk fertigt die Form nach Ihrer Freigabe.", "Anschließend werden die Scheiben mit Ihrem Logo produziert."],
      links: [{ href: "/de/blog/logo-kurzhanteln-gewichtsscheiben-private-label", label: "Logo-Optionen für Scheiben und Kurzhanteln" }],
      examples: customLogoExamples([
        "Hellblaue 5-kg-Bumper-Plate mit individuellem Logo ober- und unterhalb des Stahlkerns",
        "Rosa 10-kg-Bumper-Plate mit individuellem Logo in kundeneigener Farbgestaltung",
        "Orangefarbene 20-kg-Bumper-Plate mit individuellem Logo am oberen und unteren Rand der Scheibe",
      ]),
    },
    { id: "surface", heading: "Oberfläche und Lebensdauer im Studioalltag", body: "Die Gummioberfläche ist verschleiß- und kratzfest. Dadurch behalten die Scheiben auch im laufenden Studiobetrieb ihr gepflegtes Aussehen. Fachhändler bestellen die Ausführung deshalb nach." },
    { id: "shipping", heading: "Lieferung, Muster, Werksaudit", body: `PowerBaseFit fertigt seit 2008 in Shandong, China. ${minimum} Die Bedingungen für kostenlose Muster klären wir mit Ihrer Anfrage. Werksbesuche, Audits und Inspektionen vor dem Versand sind möglich.

Üblich sind FOB und EXW über Qingdao oder Tianjin. DAP und DDP sind möglich. Wenn Sie bereits mit einer Spedition arbeiten, können Sie diese einsetzen.` },
    { id: "faq", heading: "FAQ", show: ["faq", "inquiry"], links: [{ href: "/de/kontakt", label: "Kontakt für Ihre technische Anfrage" }] },
  ],
};
