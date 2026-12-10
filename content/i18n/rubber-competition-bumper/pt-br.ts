import { bumperImages, customLogoExamples } from "./images";
import type { BumperOverride } from "./types";

export const brazilianBumperOverride: BumperOverride = {
  title: "Anilha Bumper de Competição 450 mm | Fábrica com Logo",
  description: "Anilhas bumper de borracha: 450 mm, inserto de aço 50 mm, variação de até 10 g. Versão FITNESS, só kg ou com a sua marca.",
  h1: "Anilha bumper de competição em borracha — kit de 5 a 25 kg",
  intro: "O que caracteriza esta anilha bumper de competição é o corpo de borracha maciça, com 450 mm de diâmetro externo e furo de 50 mm no inserto de aço. A linha atende lojistas, importadores e redes de academias que precisam especificar uma variação de até 10 g em relação ao peso marcado.",
  categorySummary: "Anilha de borracha com 450 mm de diâmetro e furo de 50 mm no inserto de aço. Variação de peso de até 10 g.",
  updatedAt: "2026-12-08",
  ...bumperImages("Conjunto de anilhas bumper coloridas de borracha com a inscrição FITNESS", [
    "Anilha cinza de 5 kg com a indicação do peso dos dois lados do centro",
    "Anilha verde de 10 kg com marcação em kg e inserto central de aço",
    "Anilha bumper de 15 kg amarela em borracha com inserto de aço de 50 mm",
    "Anilha azul de 20 kg com números grandes acima da sigla KG",
    "Anilha vermelha de 25 kg com furo central e duas indicações de peso na frente",
  ]),
  specs: {
    caption: "Kit de anilhas bumper de 5 a 25 kg",
    columns: ["Item", "Especificação"],
    rows: [
      ["Diâmetro externo", "450 mm em toda a linha de 5 a 25 kg"],
      ["Furo central", "50 mm com inserto de aço"],
      ["Variação de peso", "Até 10 g"],
      ["Pesos nominais", "5, 10, 15, 20 e 25 kg"],
      ["Corpo", "Borracha maciça"],
      ["Marcação de linha", "FITNESS ou somente o peso em kg"],
    ],
  },
  colours: ["5 kg em cinza", "10 kg em verde", "15 kg em amarelo", "20 kg em azul", "25 kg em vermelho"],
  faqs: [
    { question: "O que é uma anilha bumper?", answer: "É uma anilha para barra olímpica cujo corpo é feito de borracha maciça, com inserto de aço no furo central. Nesta linha de competição, as versões de 5 a 25 kg têm 450 mm de diâmetro externo." },
    { question: "Qual é a diferença entre anilha bumper e emborrachada?", answer: "Nesta bumper, a borracha forma o corpo da peça e o aço fica no inserto central. Na emborrachada de ferro fundido, a borracha reveste o corpo metálico." },
    { question: "Qual é o diâmetro da anilha?", answer: "São 450 mm de diâmetro externo nas versões de 5 a 25 kg." },
    { question: "Serve em barra olímpica?", answer: "Sim. O furo de 50 mm é destinado a barras olímpicas com ponta dessa medida." },
    { question: "Quais são as cores? Posso escolher outras?", answer: "De série, as anilhas são cinza para 5 kg, verdes para 10 kg, amarelas para 15 kg, azuis para 20 kg e vermelhas para 25 kg. A fábrica também pode produzir cores sob encomenda." },
    { question: "Como funciona a personalização?", answer: "Sua empresa recebe uma prova com o local e o tamanho da marca. Com a sua aprovação, a fábrica faz o molde e produz as anilhas." },
    { question: "Qual é o pedido mínimo?", answer: "O pedido mínimo é confirmado por produto e especificação." },
    { question: "Vocês enviam amostra?", answer: "Sim. Há amostras gratuitas, com condições confirmadas na consulta." },
    { question: "Posso usar meu agente de cargas?", answer: "Sim. Informe quem fará o transporte para combinarmos a retirada ou o embarque conforme o Incoterm acertado." },
  ],
  customSections: [
    {
      id: "comparison", heading: "Anilha bumper ou anilha emborrachada?",
      body: "Ao cotar anilhas olímpicas, confira a construção da peça. No modelo com revestimento, a borracha cobre um corpo de ferro fundido. Na bumper desta linha, a própria borracha forma o corpo, e o aço fica no centro. A distinção ajuda a descrever o produto no catálogo e a conferir a amostra destinada à academia ou ao box de treino funcional. Ao comparar fornecedores, use a mesma lista de conferência para todos.",
      list: ["Peça aos fornecedores a especificação do corpo, do furo e do inserto.", "Confira o diâmetro por peso e a variação aceita na pesagem.", "Verifique a cor, a leitura da marcação e o acabamento na amostra.", "Combine a embalagem e a inspeção antes do embarque."],
      links: [{ href: "/pt/blog/como-sao-fabricadas-anilhas-bumper", label: "Como é a fabricação das anilhas bumper" }],
    },
    { id: "specs", heading: "Ficha técnica e cores", show: ["specs", "colours", "gallery"], body: "A marcação fica às nove e às três horas na face da anilha, com o número grande acima de KG. Para uma cor fora do padrão, envie uma referência com sua consulta." },
    { id: "surface", heading: "Por que os revendedores voltam a comprar", body: "No estoque da loja e no salão da academia, a aparência da peça faz parte da apresentação da linha. A superfície de borracha resiste ao desgaste e a riscos e conserva o bom aspecto no uso diário. É por isso que os revendedores voltam a comprar esse modelo." },
    {
      id: "logo", heading: "Anilhas personalizadas com a sua marca: prova, aprovação, molde",
      body: "Envie a arte da sua marca para a fábrica avaliar a aplicação na face da anilha. O prazo do molde e a eventual cobrança pela ferramenta são confirmados na proposta.",
      steps: ["A fábrica monta uma prova com a posição e o tamanho da marca.", "Sua empresa confere e aprova a aplicação.", "Com a aprovação, a fábrica faz o molde.", "A fábrica produz a série de anilhas com a sua marca."],
      examples: customLogoExamples([
        "Anilha bumper azul-clara de 5 kg com logo personalizado acima e abaixo do núcleo de aço",
        "Anilha bumper rosa de 10 kg com logo personalizado em uma combinação de cores sob medida",
        "Anilha bumper laranja de 20 kg com logo personalizado na parte superior e inferior da face",
      ]),
    },
    { id: "weight-control", heading: "Precisão de peso", body: "Na hora de pesar a amostra, use a marcação da própria anilha como referência. A diferença entre a leitura da balança e o peso nominal deve ser de até 10 g. Combine esse critério para a conferência do lote antes do embarque." },
    {
      id: "shipping", heading: "Importação: FOB/EXW, portos, amostras",
      body: "A PowerBaseFit fabrica em Shandong, na China, desde 2008. Os embarques costumam sair de Qingdao ou Tianjin em FOB ou EXW. Também é possível combinar DAP ou DDP e trabalhar com o seu agente de cargas. Consulte as condições para receber uma amostra gratuita.",
      links: [{ href: "/pt/fabrica", label: "Conheça a fábrica de anilhas" }],
    },
    { id: "faq", heading: "FAQ", show: ["faq", "inquiry"], links: [{ href: "/pt/contato", label: "Fale com o fornecedor de anilhas no atacado" }] },
  ],
};
