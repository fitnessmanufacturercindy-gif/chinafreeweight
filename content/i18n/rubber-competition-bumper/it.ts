import { bumperImages, customLogoExamples } from "./images";
import type { BumperOverride } from "./types";

export const italianBumperOverride: BumperOverride = {
  title: "Dischi bumper competition in gomma Ø 450 mm, foro 50 mm",
  description: "Dischi bumper colorati in gomma: Ø 450 mm, inserto in acciaio 50 mm, scarto di peso entro 10 g. Stampa FITNESS, solo kg o con il vostro logo.",
  h1: "Dischi bumper competition personalizzati per palestre e rivenditori",
  intro: "Con il corpo interamente in gomma e l’inserto in acciaio, questi dischi bumper di tipo competition hanno un diametro esterno di 450 mm e un foro da 50 mm. Lo scarto rispetto al peso indicato è entro 10 g. La serie è pensata per allestimenti di palestre e assortimenti a marchio dei rivenditori.",
  categorySummary: "Dischi bumper in gomma con diametro di 450 mm, foro da 50 mm con inserto in acciaio e scarto di peso entro 10 g.",
  updatedAt: "2026-12-08",
  ...bumperImages("Serie di dischi bumper in gomma da 5 a 25 kg con scritta FITNESS", [
    "Disco bumper 5 kg grigio in gomma con inserto in acciaio 50 mm",
    "Disco in gomma verde da 10 kg con il peso stampato su entrambi i lati",
    "Disco bumper giallo da 15 kg con la sola indicazione del peso",
    "Disco in gomma blu da 20 kg con inserto centrale in acciaio",
    "Disco bumper rosso da 25 kg con il numero sopra la sigla KG",
  ]),
  specs: {
    caption: "Set di dischi bumper da 5 a 25 kg",
    columns: ["Caratteristica", "Dato tecnico"],
    rows: [
      ["Diametro esterno", "450 mm"],
      ["Foro centrale", "50 mm con inserto in acciaio"],
      ["Scarto di peso", "Entro 10 g"],
      ["Pesi nominali", "5, 10, 15, 20 e 25 kg"],
      ["Corpo del disco", "Gomma piena"],
      ["Stampe standard", "FITNESS oppure solo il peso in kg"],
    ],
  },
  colours: ["5 kg grigio", "10 kg verde", "15 kg giallo", "20 kg blu", "25 kg rosso"],
  faqs: [
    { question: "Cosa sono i dischi bumper?", answer: "Sono dischi per bilanciere con corpo in gomma. In questa serie di tipo competition, il foro centrale è ricavato in un inserto in acciaio." },
    { question: "Che diametro hanno?", answer: "Il diametro esterno della serie da 5 a 25 kg è di 450 mm." },
    { question: "Si montano su un bilanciere olimpico?", answer: "Sì, si montano sui bilancieri olimpici con manicotti da 50 mm. Verificate questo diametro sui bilancieri previsti per l’allestimento." },
    { question: "Che differenza c’è tra dischi pesi gommati e dischi bumper?", answer: "Nei dischi gommati la gomma riveste un corpo metallico. In questi bumper il corpo del disco è in gomma, con un inserto centrale in acciaio." },
    { question: "Su quale documento approviamo il logo?", answer: "Approvate il bozzetto che mostra la posizione e la dimensione del logo sul disco. Solo dopo la vostra conferma realizziamo lo stampo e produciamo i dischi." },
    { question: "Qual è la quantità minima?", answer: "La quantità minima viene confermata per ciascun prodotto e specifica." },
    { question: "Possiamo ispezionare la merce prima della spedizione?", answer: "Sì, potete concordare un’ispezione del lotto in fabbrica prima della spedizione." },
  ],
  customSections: [
    {
      id: "marchio", heading: "Il vostro marchio sul disco",
      body: "Se state allestendo più palestre o preparando una linea a marchio vostro, potete coordinare la grafica dei dischi con il resto dell’attrezzatura. I tempi di realizzazione dello stampo e l’eventuale contributo per lo stampo si confermano con il preventivo.",
      steps: [
        "Prepariamo un bozzetto che mostra dove comparirà il logo e in quale dimensione.",
        "Verificate il risultato e date il vostro assenso.",
        "Realizziamo lo stampo dopo la vostra approvazione.",
        "Avviamo la produzione dei dischi con il logo approvato.",
      ],
      links: [{ href: "/it/blog/logo-personalizzato-manubri-dischi", label: "Soluzioni per abbinare il logo su dischi e manubri" }],
      examples: customLogoExamples([
        "Disco bumper azzurro da 5 kg con logo personalizzato sopra e sotto il mozzo in acciaio",
        "Disco bumper rosa da 10 kg con logo personalizzato in una combinazione di colori su misura",
        "Disco bumper arancione da 20 kg con logo personalizzato nella parte superiore e inferiore",
      ]),
    },
    {
      id: "definizione", heading: "Cosa sono i dischi bumper",
      body: "In un disco di questa serie il corpo è in gomma e il bilanciere passa nell’inserto in acciaio. Il formato competition dà a chi deve attrezzare una zona di pesistica misure e scarto di peso da riportare nel capitolato. Per questo la serie viene scelta come dischi pesi palestra da palestre commerciali, distributori e marchi propri.",
    },
    {
      id: "colori", heading: "Dischi bumper colorati: codice colori 5–25 kg", show: ["colours", "gallery"],
      body: "Nelle versioni standard potete scegliere la scritta FITNESS o la sola marcatura del peso. Il numero grande compare sopra «KG» sia a ore nove sia a ore tre. Potete indicare un riferimento cromatico se desiderate colori personalizzati.",
    },
    {
      id: "dati", heading: "Diametro e dati tecnici", show: ["specs"],
      links: [{ href: "/it/blog/spessore-dischi-bumper-capacita-bilanciere", label: "Come calcolare lo spazio disponibile sul manicotto" }],
    },
    {
      id: "superficie", heading: "Superficie resistente a usura e graffi",
      body: "Quando gli stessi dischi passano di mano per tutta la giornata, anche l’aspetto della gomma conta. La superficie resiste all’usura e alle rigature e si mantiene in ordine con l’uso. Per questo i rivenditori tornano a ordinare la serie.",
    },
    {
      id: "peso", heading: "Peso entro 10 g: come lo controlliamo",
      body: "Il riferimento per la pesatura è il valore stampato. Si confronta la lettura della bilancia con quel valore e si verifica che lo scarto rientri nei 10 g. Potete usare lo stesso criterio per valutare il campione o durante l’ispezione del lotto.\n\n### Cosa verificare quando confrontate i fornitori",
      list: [
        "Chiedete una scheda con diametro, foro e costruzione dell’inserto.",
        "Fate indicare lo scarto di peso ammesso e come verrà verificato.",
        "Confrontate campioni per finitura, leggibilità del peso e resa del logo. Concordate l’imballaggio e i controlli prima della spedizione.",
      ],
    },
    {
      id: "spedizione", heading: "Spedizione, campioni, visita in fabbrica",
      body: "Potete richiedere campioni gratuiti, con condizioni da confermare al momento della richiesta, e concordare una visita alla fabbrica nello Shandong. Di norma spediamo FOB o EXW. Sono possibili anche DAP e DDP. Potete incaricare il vostro spedizioniere per le partenze da Qingdao o Tianjin.",
      links: [{ href: "/it/fabbrica", label: "Informazioni sulla fabbrica e sulle visite" }],
    },
    { id: "faq", heading: "Domande frequenti", show: ["faq"] },
    {
      id: "richiesta", heading: "Richiedete una fornitura per la vostra rete", show: ["inquiry"],
      body: "Indicate le quantità per peso, la finitura desiderata e la destinazione. Se volete coordinare la serie con il vostro marchio, allegate la grafica e il riferimento del colore.",
      links: [{ href: "/it/contatti", label: "Contattate PowerBaseFit per il vostro assortimento" }],
    },
  ],
};
