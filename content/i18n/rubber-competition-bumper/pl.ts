import { bumperImages, customLogoExamples } from "./images";
import type { BumperOverride } from "./types";

export const polishBumperOverride: BumperOverride = {
  title: "Talerze bumper competition z gumy Ø 450 mm | Producent",
  description: "Gumowe talerze bumper: średnica 450 mm, stalowa tuleja 50 mm, odchyłka masy do 10 g. Nadruk FITNESS, same kg lub Twoje logo.",
  h1: "Gumowe talerze bumper typu competition z otworem 50 mm",
  intro: "W talerzach bumper typu competition część obciążająca jest wykonana w całości z gumy, a stalowa tuleja wyznacza otwór o średnicy 50 mm. Średnica zewnętrzna wynosi 450 mm, a odchyłka od masy podanej na talerzu mieści się w 10 g. Seria jest przeznaczona dla hurtowni, sieci siłowni i dostawców sprzętu pod marką własną.",
  categorySummary: "Gumowy talerz o średnicy 450 mm ze stalową tuleją z otworem 50 mm i odchyłką masy do 10 g.",
  updatedAt: "2026-12-08",
  ...bumperImages("Zestaw kolorowych talerzy bumper od 5 do 25 kg z napisem FITNESS", [
    "Szary talerz gumowy 5 kg z oznaczeniem masy po obu stronach tulei",
    "Zielony talerz bumper 10 kg z samym oznaczeniem masy",
    "Żółty talerz gumowy 15 kg z liczbą nad oznaczeniem KG",
    "Niebieski talerz bumper 20 kg z gumy ze stalową tuleją 50 mm",
    "Czerwony talerz bumper 25 kg z widoczną stalową tuleją",
  ]),
  specs: {
    caption: "Zestaw talerzy bumper od 5 do 25 kg",
    columns: ["Parametr", "Wartość lub wykonanie"],
    rows: [
      ["Średnica zewnętrzna", "450 mm"],
      ["Otwór na gryf olimpijski", "50 mm, tuleja stalowa"],
      ["Odchyłka masy", "Do 10 g"],
      ["Masy nominalne", "5, 10, 15, 20 i 25 kg"],
      ["Korpus", "Pełna guma"],
      ["Nadruk standardowy", "FITNESS albo samo oznaczenie masy w kg"],
    ],
  },
  colours: ["5 kg szary", "10 kg zielony", "15 kg żółty", "20 kg niebieski", "25 kg czerwony"],
  faqs: [
    { question: "Jaka jest średnica zewnętrzna talerzy?", answer: "W serii od 5 do 25 kg średnica zewnętrzna wynosi 450 mm." },
    { question: "Czy talerze pasują do gryfu olimpijskiego 50 mm?", answer: "Tak, otwór w stalowej tulei jest przeznaczony do gryfów olimpijskich z częścią załadunkową o średnicy 50 mm." },
    { question: "Czym różni się ten talerz od obciążenia gumowanego?", answer: "Obciążenie gumowane ma metalowy korpus pokryty gumą. Tutaj z gumy wykonany jest cały korpus, a stal znajduje się w środkowej tulei." },
    { question: "Co akceptujemy przed wykonaniem formy?", answer: "Akceptują Państwo wizualizację z położeniem i rozmiarem logo na talerzu. Po tej akceptacji wykonujemy formę, a następnie talerze z logo." },
    { question: "Jakie jest minimalne zamówienie?", answer: "Minimalną wielkość zamówienia potwierdzamy dla każdego produktu i specyfikacji." },
    { question: "Czy możemy przeprowadzić inspekcję przed wysyłką?", answer: "Tak, mogą Państwo uzgodnić kontrolę gotowej partii w fabryce przed wysyłką." },
  ],
  customSections: [
    {
      id: "porownanie", heading: "Talerze bumper czy obciążenia żeliwne/gumowane?",
      body: "Przy tworzeniu oferty dla siłowni warto zacząć od budowy talerza. W obciążeniu żeliwnym masę nadaje odlew. W wersji gumowanej odlew pokrywa warstwa gumy. W tej serii obciążeń bumperowych korpus jest gumowy, a stalowa tuleja współpracuje z gryfem. Takie obciążenia bumperowe nadają się do stref podnoszenia ciężarów w siłowniach i do oferty hurtowni.\n\n### Co sprawdzić przy porównywaniu dostawców",
      list: [
        "Proszę sprawdzić w specyfikacji średnicę zewnętrzną, wymiar otworu i budowę tulei.",
        "Warto ustalić, do jakiej masy odnosi się dopuszczalna odchyłka i jak będzie sprawdzana przy odbiorze.",
        "Proszę ocenić powierzchnię i oznaczenia na próbce oraz uzgodnić pakowanie i inspekcję partii.",
      ],
      links: [{ href: "/pl/blog/talerze-bumper-training-a-competition", label: "Kiedy wybrać talerze treningowe, a kiedy serię competition" }],
    },
    {
      id: "specyfikacja", heading: "Specyfikacja i kolory", show: ["specs", "colours", "gallery"],
      afterTable: "Masa jest widoczna na godzinie dziewiątej i trzeciej. W obu miejscach duża liczba znajduje się nad napisem KG. Na potrzeby zamówienia mogą Państwo wybrać inne kolory.",
      links: [{ href: "/pl/blog/grubosc-talerzy-bumper-pojemnosc-gryfu", label: "Jak uwzględnić grubość talerzy przy doborze gryfu" }],
    },
    {
      id: "masa", heading: "Kontrola masy: do 10 g",
      body: "Podczas kontroli porównujemy wskazanie wagi z masą nominalną widoczną na talerzu. Różnica ma się mieścić w 10 g. Przy odbiorze mogą Państwo odnieść wynik do oznaczenia na sprawdzanym talerzu i zapisać odchyłkę w protokole.",
    },
    {
      id: "logo", heading: "Logo na talerzach: projekt, akceptacja, forma, produkcja",
      body: "Zamawiając obciążenia z logo, mogą Państwo przesłać znak wraz z wymaganiami dotyczącymi jego rozmieszczenia. Termin wykonania formy i ewentualną opłatę za formę potwierdzamy wraz z ofertą.",
      steps: [
        "Przygotowujemy wizualizację z położeniem i wielkością znaku.",
        "Akceptują Państwo wizualizację.",
        "Po akceptacji wykonujemy formę.",
        "Produkujemy talerze z zatwierdzonym logo.",
      ],
      examples: customLogoExamples([
        "Jasnoniebieski talerz bumper 5 kg z logo klienta nad i pod stalową tuleją",
        "Różowy talerz bumper 10 kg z logo klienta w indywidualnej kolorystyce",
        "Pomarańczowy talerz bumper 20 kg z logo klienta u góry i u dołu talerza",
      ]),
    },
    {
      id: "powierzchnia", heading: "Odporna na ścieranie powierzchnia",
      body: "Na sali talerze regularnie trafiają z gryfu na stojak i ze stojaka na gryf. Powierzchnia gumy jest odporna na ścieranie i zarysowania, dzięki czemu talerze dłużej zachowują schludny wygląd. Dystrybutorzy wracają po kolejne partie tej serii.",
    },
    {
      id: "dostawa", heading: "Dostawa: FOB/EXW/DAP/DDP, porty Qingdao i Tianjin",
      body: "Najczęściej stosujemy warunki FOB lub EXW. Możliwe są również DAP i DDP. Wysyłamy przez Qingdao i Tianjin, także za pośrednictwem spedytora wybranego przez Państwa. Warunki otrzymania bezpłatnych próbek ustalamy przy zapytaniu.",
      links: [{ href: "/pl/fabryka", label: "Informacje o wizycie w fabryce" }],
    },
    { id: "faq", heading: "Pytania przed zamówieniem", show: ["faq"] },
    {
      id: "zapytanie", heading: "Zapytanie o dostawę hurtową", show: ["inquiry"],
      body: "Prosimy o podanie liczby talerzy w poszczególnych wagach, rodzaju nadruku, wymagań dotyczących opakowań i miejsca dostawy.",
      links: [{ href: "/pl/kontakt", label: "Kontakt w sprawie zamówienia dla hurtowni lub sieci siłowni" }],
    },
  ],
};
