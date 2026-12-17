import { bumperImages, customLogoExamples } from "./images";
import type { BumperOverride } from "./types";

export const spanishBumperOverride: BumperOverride = {
  title: "Discos bumper de competición en goma · 450 mm · Fabricante",
  description: "Discos bumper olímpicos de goma: 450 mm, inserto de acero 50 mm, desviación máx. 10 g. Versión FITNESS, solo kg o con su logo.",
  h1: "Discos bumper de competición personalizados con su logo",
  intro: "Para equipar un gimnasio o preparar una línea de marca propia, un disco bumper de competición es un disco olímpico con cuerpo de goma maciza. Esta gama tiene 450 mm de diámetro exterior y un orificio de 50 mm con inserto de acero. La diferencia entre el peso medido y el indicado es de hasta 10 g.",
  categorySummary: "Disco de goma de 450 mm de diámetro y orificio de 50 mm con inserto de acero. Desviación de peso de hasta 10 g.",
  updatedAt: "2026-12-08",
  ...bumperImages("Juego de discos de competición en goma, de distintos colores y con la inscripción FITNESS", [
    "Disco gris de 5 kg con el peso indicado a ambos lados del centro",
    "Disco bumper de 10 kg verde, goma, inserto de acero de 50 mm",
    "Disco amarillo de 15 kg con el número del peso encima de KG",
    "Disco azul de 20 kg con el inserto central de acero a la vista",
    "Disco rojo de 25 kg con dos marcas de peso en la cara frontal",
  ]),
  specs: {
    caption: "Medidas de la gama de competición",
    columns: ["Dato", "Especificación"],
    rows: [
      ["Diámetro exterior", "450 mm en la gama de 5 a 25 kg"],
      ["Orificio central", "50 mm con inserto de acero"],
      ["Desviación de peso", "Hasta 10 g"],
      ["Pesos nominales", "5, 10, 15, 20 y 25 kg"],
      ["Cuerpo", "Goma maciza"],
      ["Marcado de serie", "FITNESS o solo el peso en kg"],
    ],
  },
  colours: ["5 kg: gris", "10 kg: verde", "15 kg: amarillo", "20 kg: azul", "25 kg: rojo"],
  faqs: [
    { question: "¿Qué son los discos bumper?", answer: "Son discos para barra con cuerpo de goma. En esta gama de competición, el orificio central lleva un inserto de acero." },
    { question: "¿Para qué sirven?", answer: "Se usan para cargar barras en zonas de halterofilia de gimnasios y centros de entrenamiento. También se pueden incorporar a un catálogo de distribución o de marca propia." },
    { question: "¿De qué material son?", answer: "El cuerpo del disco es de goma maciza y el inserto central es de acero." },
    { question: "¿Qué diámetro tienen?", answer: "El diámetro exterior es de 450 mm en toda la gama de 5 a 25 kg." },
    { question: "¿Cuánto miden los discos bumper?", answer: "El diámetro exterior es de 450 mm en toda la gama de 5 a 25 kg, y el orificio central mide 50 mm, con inserto de acero." },
    { question: "¿Sirven para una barra olímpica de 50 mm?", answer: "Sí. El orificio de 50 mm está previsto para una manga de barra olímpica de esa medida." },
    { question: "¿Cuánto tarda la aprobación del logo?", answer: "Depende de cuándo confirme usted la vista con la posición y el tamaño del logo. Con su aprobación, se fabrica el molde y después se producen los discos. El plazo del molde y cualquier cargo asociado se confirman con la cotización." },
    { question: "¿Cuál es el pedido mínimo?", answer: "El pedido mínimo se confirma por producto y especificación." },
    { question: "¿Puedo visitar la fábrica?", answer: "Sí. Puede coordinar una visita, una auditoría o una inspección antes del envío." },
  ],
  customSections: [
    {
      id: "logo", heading: "Así se fabrica un disco con su logo",
      body: "Si está preparando discos bumper personalizados, envíenos el diseño de su marca y la ubicación que tiene en mente. El plazo del molde y cualquier cargo asociado se confirman con la cotización.",
      steps: ["La fábrica prepara una vista del disco con el tamaño y la posición del logo.", "Usted revisa y confirma el diseño.", "La fábrica prepara el molde una vez aprobado el diseño.", "Con ese molde se producen los discos con su logo."],
      links: [{ href: "/es/blog/logo-personalizado-mancuernas-discos", label: "Opciones para aplicar su marca en mancuernas y discos" }],
      examples: customLogoExamples([
        "Disco bumper azul claro de 5 kg con logo personalizado encima y debajo del inserto de acero",
        "Disco bumper rosa de 10 kg con logo personalizado en una combinación de colores a medida",
        "Disco bumper naranja de 20 kg con logo personalizado en la parte superior e inferior de la cara",
      ]),
    },
    { id: "definition", heading: "Qué son los discos bumper y para qué sirven", body: "El cuerpo de goma rodea el inserto que recibe la barra. Para montar una zona de halterofilia en un gimnasio o un box, defina cuántos pares necesita de cada peso y compruebe que las mangas de las barras sean compatibles." },
    { id: "specs", heading: "Medidas y tabla técnica", show: ["specs", "colours", "gallery"], afterTable: "### Colores de los discos de halterofilia\n\nLa cifra grande sobre KG aparece dos veces en la cara del disco, a las nueve y a las tres. Si necesita un color propio, adjunte una referencia en su consulta.", links: [{ href: "/es/blog/grosor-disco-bumper-capacidad-barra", label: "Cómo comprobar cuántos discos caben en la barra" }] },
    { id: "surface", heading: "Goma resistente al desgaste: por qué los distribuidores repiten", body: "En un gimnasio, conservar el buen aspecto del material importa también en las zonas de uso diario. La superficie de goma resiste el desgaste y los rayones. Los distribuidores vuelven a pedir este modelo por ese acabado." },
    { id: "weight-control", heading: "Control de peso (10 g)", body: "Al pesar una muestra, tome como referencia el valor impreso en el disco. La diferencia entre ambos valores debe quedar dentro de 10 g. Use ese mismo criterio al revisar el pedido antes del envío." },
    { id: "comparison", heading: "Antes de elegir proveedor", list: ["Pida el diámetro exterior, la medida del orificio y el material del inserto.", "Acuerde por escrito la desviación de peso admitida.", "Compruebe en la muestra el acabado, la lectura del peso y el color acordado.", "Confirme qué diseño se aprueba, cómo se embala el pedido y cuándo puede inspeccionarlo."] },
    { id: "faq", heading: "FAQ", show: ["faq"] },
    { id: "inquiry", heading: "Contacto", show: ["inquiry"], body: "Si compra discos bumper al por mayor para España o Latinoamérica, indique las cantidades por peso, el destino y si necesita su logo. Puede solicitar una muestra gratuita y consultar las condiciones al enviar su solicitud.", links: [{ href: "/es/contacto", label: "Consultar con el equipo de PowerBaseFit" }] },
  ],
};
