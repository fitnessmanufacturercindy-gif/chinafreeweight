import { bumperImages, customLogoExamples } from "./images";
import type { BumperOverride } from "./types";

export const frenchBumperOverride: BumperOverride = {
  title: "Disques bumper compétition en caoutchouc Ø 450 mm",
  description: "Disques bumper d'haltérophilie en caoutchouc : Ø 450 mm, insert acier 50 mm, écart de poids ≤ 10 g. Logo personnalisé validé sur maquette.",
  h1: "Disques bumper de compétition en caoutchouc, alésage 50 mm",
  intro: "Destiné aux salles, aux box et aux revendeurs, ce disque bumper de compétition est un disque olympique en caoutchouc plein. Son diamètre extérieur est de 450 mm et son insert en acier présente un alésage de 50 mm. L’écart par rapport au poids indiqué ne dépasse pas 10 g.",
  categorySummary: "Disque en caoutchouc de 450 mm de diamètre, alésage de 50 mm sur insert acier et écart de poids de 10 g au maximum.",
  updatedAt: "2026-12-08",
  ...bumperImages("Jeu de disques en caoutchouc de plusieurs couleurs avec marquage FITNESS", [
    "Disque gris de 5 kg avec le poids inscrit à gauche et à droite de l’insert",
    "Disque bumper vert de 10 kg avec son insert en acier apparent",
    "Disque d’haltérophilie jaune de 15 kg marqué uniquement en kg",
    "Disque bleu de 20 kg en caoutchouc avec alésage central de 50 mm",
    "Disque bumper 25 kg rouge en caoutchouc, insert acier 50 mm",
  ]),
  specs: {
    caption: "Dimensions et marquages de la gamme",
    columns: ["Caractéristique", "Valeur"],
    rows: [
      ["Diamètre extérieur", "Ø 450 mm de 5 à 25 kg"],
      ["Alésage", "50 mm, insert en acier"],
      ["Écart de poids", "10 g au maximum"],
      ["Poids nominaux", "5, 10, 15, 20 et 25 kg"],
      ["Corps du disque", "Caoutchouc plein"],
      ["Marquage de série", "FITNESS ou indication du poids seule"],
    ],
  },
  colours: ["5 kg en gris", "10 kg en vert", "15 kg en jaune", "20 kg en bleu", "25 kg en rouge"],
  faqs: [
    { question: "Quel est le diamètre extérieur des disques ?", answer: "Il est de 450 mm pour chaque poids de la gamme de 5 à 25 kg." },
    { question: "Peut-on les monter sur une barre olympique de 50 mm ?", answer: "Oui, l’alésage de l’insert en acier est prévu pour un manchon de 50 mm." },
    { question: "Peut-on choisir d’autres couleurs ?", answer: "Oui. Vous pouvez nous transmettre une référence de couleur pour une fabrication personnalisée." },
    { question: "Comment se passe la validation du logo ?", answer: "Vous validez une maquette qui indique la taille et l’emplacement de votre logo. Nous réalisons le moule après votre accord, puis nous lançons la série." },
    { question: "Quelle est la quantité minimale de commande ?", answer: "La quantité minimale est confirmée pour chaque produit et chaque spécification." },
    { question: "Peut-on visiter l’usine ou faire inspecter la commande avant expédition ?", answer: "Oui. Nous pouvons convenir d’une visite, d’un audit ou d’une inspection avant expédition." },
    { question: "Quels sont les Incoterms et les ports utilisés ?", answer: "Nous travaillons généralement en FOB ou EXW. DAP et DDP sont possibles. Les ports habituels sont Qingdao et Tianjin." },
  ],
  customSections: [
    { id: "definition", heading: "Le disque bumper, c'est quoi ?", body: "Un disque d'haltérophilie de type bumper se reconnaît à son corps en caoutchouc. Pour équiper un plateau ou constituer une gamme de revente, partez des cotes de la barre et du disque." },
    {
      id: "logo", heading: "Votre logo sur le disque : de la maquette au moule",
      body: "Indiquez où vous souhaitez faire figurer votre marque. Le délai de réalisation du moule et les éventuels frais d’outillage sont confirmés avec le devis.",
      steps: ["L’usine prépare une maquette cotée qui montre l’emplacement du logo.", "Vous donnez votre accord sur la maquette.", "L’atelier réalise le moule.", "L’usine fabrique les disques à votre marque."],
      links: [{ href: "/fr/blog/logo-halteres-disques-marque-privee", label: "Options de logo pour disques et haltères" }],
      examples: customLogoExamples([
        "Disque bumper bleu clair de 5 kg avec un logo personnalisé au-dessus et au-dessous du moyeu en acier",
        "Disque bumper rose de 10 kg avec un logo personnalisé dans une combinaison de couleurs sur mesure",
        "Disque bumper orange de 20 kg avec un logo personnalisé en haut et en bas de la face",
      ]),
    },
    { id: "colours", heading: "Code couleur des disques d'haltérophilie 5–25 kg", show: ["colours", "gallery"], body: "Avec ou sans la mention FITNESS, la face du disque porte le poids à gauche et à droite, à neuf et trois heures. Le chiffre se détache au-dessus de KG. Pour une gamme à vos couleurs, transmettez-nous votre référence." },
    { id: "specs", heading: "Fiche technique", show: ["specs"], links: [{ href: "/fr/blog/epaisseur-bumper-plate-capacite-barre", label: "Capacité de la barre selon l’épaisseur des disques" }] },
    { id: "surface", heading: "Un revêtement qui résiste à l'usure et aux rayures", body: "La surface du corps en caoutchouc résiste à l’usure et aux rayures. Les disques gardent ainsi un aspect soigné sur les plateaux des clubs, un point qui compte pour les revendeurs lorsqu’ils renouvellent leur stock." },
    { id: "weight-control", heading: "Précision du poids : 10 g maximum", body: "Prenez le poids inscrit sur le disque comme référence de pesée. Lors de la réception de l’échantillon ou de l’inspection avant expédition, comparez la mesure à ce poids nominal pour vérifier que l’écart reste dans la limite de 10 g." },
    {
      id: "comparison", heading: "Comparer deux fournisseurs : 6 points à vérifier",
      list: ["Le diamètre extérieur pour chaque poids.", "L’alésage et la matière de l’insert.", "L’écart admis par rapport au poids marqué.", "L’état de surface et la lisibilité sur un échantillon.", "La maquette approuvée et la référence couleur.", "Le conditionnement et les modalités de contrôle avant départ."],
      links: [{ href: "/fr/blog/bumper-plates-entrainement-vs-competition", label: "Entraînement ou compétition : comment choisir" }],
    },
    { id: "faq", heading: "FAQ", show: ["faq"] },
    { id: "inquiry", heading: "Demande de devis", show: ["inquiry"], body: "Vous équipez des clubs ou assurez la vente de matériel de musculation professionnel en France, en Belgique, au Maroc, en Tunisie ou en Algérie ? Indiquez vos quantités par poids, la destination et le marquage souhaité. Vous pouvez aussi demander un échantillon gratuit, dont les modalités seront précisées avec votre demande.", links: [{ href: "/fr/contact", label: "Contacter votre fournisseur de matériel de musculation" }] },
  ],
};
