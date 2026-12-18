export interface DistrictSEO {
  slug: string;
  name: string;
  locative: string;
  city: string;
  matchName: string;
  zone: 'tg' | 'bytom' | 'okolice';
  shortTag: string;
  mapX: number;
  mapY: number;
  mapLabel?: string;
  mapLabelOffsetX?: number;
  mapLabelOffsetY?: number;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  lead: string;
  buildingCharacter: string;
  heatingAndCosts: string;
  lifestyleAndCommute: string;
  highlights: string[];
  avgPriceRange: string;
  popularLayouts: string;
  faq: Array<{ question: string; answer: string }>;
}

export const DISTRICTS_SEO: DistrictSEO[] = [
  {
    slug: 'osada-jana',
    name: 'Osada Jana',
    locative: 'na Osadzie Jana',
    city: 'Tarnowskie Góry',
    matchName: 'Osada Jana',
    zone: 'tg',
    shortTag: 'Niskie bloki · PEC',
    mapX: 242,
    mapY: 162,
    mapLabelOffsetX: -12,
    mapLabelOffsetY: 22,
    seoTitle: 'Mieszkania na sprzedaż Osada Jana Tarnowskie Góry — Bez pośredników (0%)',
    seoDescription:
      'Mieszkania na sprzedaż i bezpośredni skup na Osadzie Jana w Tarnowskich Górach. Zakup od właściciela bez prowizji (0%), niskie bloki i ogrzewanie miejskie PEC.',
    eyebrow: 'Dzielnica Tarnowskich Gór',
    headline: 'Mieszkania na Osadzie Jana — zielone osiedle z pełną infrastrukturą',
    lead: 'Jedna z najbardziej poszukiwanych dzielnic mieszkaniowych w Tarnowskich Górach. Niskie, ocieplone bloki, ogrzewanie miejskie PEC i wszystko w zasięgu krótkiego spaceru.',
    buildingCharacter:
      'Dominują tu 4-piętrowe bloki po termomodernizacji z przestronnymi, dwustronnymi układami M2 i M3 (45–60 m²) oraz dużymi balkonami. Klatki są zadbane, a pomiędzy budynkami zachowano sporo zieleni.',
    heatingAndCosts:
      'Ogromnym atutem Osady Jana jest miejskie centralne ogrzewanie (PEC) oraz ciepła woda z sieci w większości zasobów — bez piecyków gazowych, co przekłada się na bezpieczeństwo i przewidywalny czynsz.',
    lifestyleAndCommute:
      'Na miejscu działają szkoły, przedszkola, przychodnie, piekarnie i przystanki autobusowe. Do Parku Miejskiego dotrzesz w kilkanaście minut pieszo, a na Rynek w 4 minuty autem.',
    highlights: [
      'Niskie, ocieplone bloki 4-piętrowe z dużymi balkonami',
      'Ogrzewanie miejskie PEC i ciepła woda z sieci',
      'Szkoły, przedszkola i sklepy w promieniu 200–400 m',
      'Wysoka płynność przy późniejszej odsprzedaży lub wynajmie',
    ],
    avgPriceRange: '6 800 – 9 000 zł/m²',
    popularLayouts: '2 i 3 pokoje (42 – 58 m²)',
    faq: [
      {
        question: 'Czy na Osadzie Jana pojawiają się mieszkania z ogrzewaniem miejskim?',
        answer:
          'Tak — zdecydowana większość lokali na Osadzie Jana posiada ogrzewanie miejskie (PEC) oraz uregulowaną księgę wieczystą bez obciążeń.',
      },
      {
        question: 'Chcesz sprzedać mieszkanie na Osadzie Jana?',
        answer:
          'Stale kupujemy mieszkania w każdym stanie na Osadzie Jana (rejon ul. Słoneczników, Kopernika, Zacisznej). Transakcja odbywa się bezpośrednio, bez pośredników i prowizji.',
      },
    ],
  },
  {
    slug: 'srodmiescie',
    name: 'Śródmieście',
    locative: 'w Śródmieściu',
    city: 'Tarnowskie Góry',
    matchName: 'Śródmieście',
    zone: 'tg',
    shortTag: 'Kamienice · Rynek',
    mapX: 288,
    mapY: 126,
    mapLabelOffsetY: -15,
    seoTitle: 'Mieszkania na sprzedaż Śródmieście Tarnowskie Góry — Bez prowizji',
    seoDescription:
      'Mieszkania w kamienicach i centrum Tarnowskich Gór bez pośredników (0% prowizji). Blisko Rynku, Parku Miejskiego i Dworca PKP.',
    eyebrow: 'Historyczne centrum',
    headline: 'Śródmieście Tarnowskich Gór — wysokie kamienice blisko Rynku i PKP',
    lead: 'Serce miasta dla osób ceniących wysokie sufity, gruby mur z cegły oraz bliskość Rynku, kawiarni, Parku Miejskiego i dworca kolejowego.',
    buildingCharacter:
      'Historyczne kamienice z przełomu XIX i XX wieku oraz zadbane budynki śródmiejskie. Oryginalna cegła i wysokie okna dają świetną akustykę oraz poczucie przestrzeni.',
    heatingAndCosts:
      'W zależności od budynku spotkasz tu ogrzewanie gazowe, podłogowe lub miejskie. Przy wspólnocie mieszkaniowej czynsz jest zwykle niższy niż w dużych blokach spółdzielczych.',
    lifestyleAndCommute:
      'Wszystko pod ręką: Rynek, restauracje, Park Miejski, Hala Targowa oraz Dworzec PKP i Centrum Przesiadkowe (szybki dojazd do Bytomia, Katowic i na lotnisko w Pyrzowicach).',
    highlights: [
      'Wysokie pomieszczenia (2,9 – 3,3 m) i ponadczasowy klimat',
      '3–6 minut pieszo do Rynku i Parku Miejskiego',
      'Niskie czynsze we wspólnotach mieszkaniowych',
      'Bliskość stacji PKP i komunikacji metropolitalnej',
    ],
    avgPriceRange: '6 500 – 8 900 zł/m²',
    popularLayouts: '2 i 3 pokoje (48 – 72 m²)',
    faq: [
      {
        question: 'Czy kupujecie mieszkania w kamienicach w centrum Tarnowskich Gór?',
        answer:
          'Tak — kupujemy lokale w kamienicach w Śródmieściu w każdym stanie technicznym, także do generalnego remontu lub ze starszym typem ogrzewania.',
      },
      {
        question: 'Czy dojazd do Katowic lub Bytomia z centrum jest wygodny?',
        answer:
          'Tak — z pobliskiego dworca PKP i węzła przesiadkowego regularnie kursują pociągi oraz autobusy w stronę Bytomia, Katowic i lotniska.',
      },
    ],
  },
  {
    slug: 'lasowice',
    name: 'Lasowice',
    locative: 'w Lasowicach',
    city: 'Tarnowskie Góry',
    matchName: 'Lasowice',
    zone: 'tg',
    shortTag: 'Przy lasach · Loggie',
    mapX: 358,
    mapY: 112,
    mapLabelOffsetY: -15,
    seoTitle: 'Mieszkania na sprzedaż Lasowice Tarnowskie Góry — Bez prowizji 0%',
    seoDescription:
      'Mieszkania na sprzedaż w dzielnicy Lasowice (Tarnowskie Góry) bez pośredników. Blisko Zalewu Nakło-Chechło i lasów, niskie bloki z loggiami.',
    eyebrow: 'Zielona strona miasta',
    headline: 'Lasowice — spokój, zieleń i szybka trasa nad Zalew Nakło-Chechło',
    lead: 'Kameralna, otoczona zielenią dzielnica idealna dla singli, par i osób aktywnych. Świetny balans między ciszą a 5-minutowym dojazdem do centrum.',
    buildingCharacter:
      'Przeważają tu kameralne, ocieplone bloki z lat 70. i 80. z ustawnymi mieszkaniami M2 i M3 (często z szerokimi loggiami wychodzącymi na zieleń) oraz zabudowa jednorodzinna.',
    heatingAndCosts:
      'Mieszkania w blokach posiadają centralne ogrzewanie miejskie i bardzo rozsądne opłaty eksploatacyjne, co czyni Lasowice atrakcyjnym miejscem również pod wynajem.',
    lifestyleAndCommute:
      'Bezpośrednie sąsiedztwo tras rowerowych prowadzących nad Zalew Nakło-Chechło i do lasów. Szybki wyjazd w kierunku Miasteczka Śląskiego, Świerklańca i autostrady A1.',
    highlights: [
      'Bliskość tras rowerowych i Zalewu Nakło-Chechło',
      'Kameralne bloki z szerokimi loggiami i parkingami',
      'Niskie koszty utrzymania i ogrzewanie miejskie',
      'Świetny stosunek ceny do jakości na start lub pod wynajem',
    ],
    avgPriceRange: '6 400 – 8 800 zł/m²',
    popularLayouts: '2 i 3 pokoje (36 – 54 m²)',
    faq: [
      {
        question: 'Czy kupujecie także mieszkania w Lasowicach?',
        answer:
          'Tak — chętnie kupimy mieszkanie 1-, 2- lub 3-pokojowe w Lasowicach bezpośrednio od właściciela, bez prowizji pośredników.',
      },
    ],
  },
  {
    slug: 'stare-tarnowice',
    name: 'Stare Tarnowice',
    locative: 'w Starych Tarnowicach',
    city: 'Tarnowskie Góry',
    matchName: 'Stare Tarnowice',
    zone: 'tg',
    shortTag: 'Rodzinnie · Zamek',
    mapX: 162,
    mapY: 192,
    mapLabelOffsetX: -10,
    mapLabelOffsetY: 22,
    seoTitle: 'Mieszkania na sprzedaż Stare Tarnowice — Bez pośredników (0%)',
    seoDescription:
      'Mieszkania na sprzedaż i skup w Starych Tarnowicach (Tarnowskie Góry) bez pośredników 0% prowizji. Niskie bloki, blisko Zamku, szkół i obwodnicy.',
    eyebrow: 'Dzielnica rodzinna',
    headline: 'Stare Tarnowice — przestronne układy w spokojnej, rodzinnej okolicy',
    lead: 'Zadbana dzielnica z historycznym Zamkiem w Starych Tarnowicach, rozległymi terenami spacerowymi i bardzo dobrym zapleczem edukacyjnym dla rodzin.',
    buildingCharacter:
      'Niskie bloki osiedlowe (m.in. Osiedle Przyjaźń i okolice ul. Wyszyńskiego / Morcinka) z funkcjonalnymi mieszkaniami 2- i 3-pokojowymi o bardzo korzystnym doświetleniu.',
    heatingAndCosts:
      'Ogrzewanie miejskie PEC, ocieplone elewacje i dobrze zarządzane spółdzielnie zapewniają stabilne, przewidywalne koszty utrzymania.',
    lifestyleAndCommute:
      'W pobliżu znajdują się szkoły, przedszkola, sklepy, Zamek w Starych Tarnowicach oraz szybki wyjazd na obwodnicę (DK11 / DK78) w stronę Gliwic, Zabrza i Bytomia.',
    highlights: [
      'Spokojne osiedla z pełnym zapleczem dla rodzin',
      'Sąsiedztwo Zamku w Starych Tarnowicach i zieleni',
      'Ustawne, dwustronne mieszkania M3 (50 – 62 m²)',
      'Szybki dojazd w kierunku Gliwic, Zabrza i centrum TG',
    ],
    avgPriceRange: '6 200 – 8 400 zł/m²',
    popularLayouts: '3 pokoje (50 – 62 m²)',
    faq: [
      {
        question: 'Czy w Starych Tarnowicach oferujecie mieszkania do własnego wykończenia?',
        answer:
          'W naszej ofercie pojawiają się zarówno lokale gotowe do wprowadzenia, jak i mieszkania w stanie bazowym lub pod własne wykończenie — zależnie od bieżących ofert.',
      },
    ],
  },
  {
    slug: 'strzybnica',
    name: 'Strzybnica',
    locative: 'w Strzybnicy',
    city: 'Tarnowskie Góry',
    matchName: 'Strzybnica',
    zone: 'tg',
    shortTag: 'Blisko lasu · M3/M4',
    mapX: 152,
    mapY: 112,
    mapLabelOffsetY: -15,
    seoTitle: 'Mieszkania na sprzedaż Strzybnica Tarnowskie Góry — Bez pośredników',
    seoDescription:
      'Rodzinne mieszkania 3- i 4-pokojowe w Strzybnicy (Tarnowskie Góry) bez prowizji. Blisko lasów, spokojne osiedla, bezpośrednia sprzedaż i skup Lofcik Studio.',
    eyebrow: 'W otoczeniu lasów',
    headline: 'Strzybnica — rodzinne metraże tuż przy kompleksie leśnym',
    lead: 'Zielona, samowystarczalna dzielnica na północy Tarnowskich Gór, ceniona przez rodziny szukające większego metrażu w rozsądnym budżecie.',
    buildingCharacter:
      'Niskie bloki otoczone zielenią z większymi mieszkaniami 3- i 4-pokojowymi (55–70 m²), gdzie łatwo wydzielić osobną sypialnię, pokój dziecięcy i gabinet.',
    heatingAndCosts:
      'Bardzo korzystna cena za metr kwadratowy w porównaniu do centrum, przy zachowaniu ogrzewania miejskiego i niskich kosztów życia.',
    lifestyleAndCommute:
      'Kilka minut pieszo do Lasów Lubliniecko-Tarnogórskich. Na miejscu szkoła, przedszkole, przychodnia, sklepy oraz sprawna komunikacja z centrum miasta.',
    highlights: [
      'Bezpośrednie sąsiedztwo Lasów Lubliniecko-Tarnogórskich',
      'Duże, rodzinne układy M3 i M4 w świetnej cenie/m²',
      'Kompletna infrastruktura dzielnicowa na miejscu',
      'Cisza i brak zgiełku ścisłego centrum',
    ],
    avgPriceRange: '5 900 – 7 900 zł/m²',
    popularLayouts: '3 i 4 pokoje (54 – 68 m²)',
    faq: [
      {
        question: 'Szukacie mieszkań do zakupu w Strzybnicy?',
        answer:
          'Tak — chętnie odkupujemy w Strzybnicy mieszkania 2-, 3- i 4-pokojowe w każdym stanie. Zapewniamy prostą i spokojną transakcję bez pośredników.',
      },
    ],
  },
  {
    slug: 'bobrowniki-slaskie',
    name: 'Bobrowniki Śląskie',
    locative: 'w Bobrownikach Śląskich',
    city: 'Tarnowskie Góry',
    matchName: 'Bobrowniki Śląskie',
    zone: 'tg',
    shortTag: 'Rezerwat Segiet',
    mapX: 350,
    mapY: 176,
    mapLabel: 'Bobrowniki Śl.',
    mapLabelOffsetX: 16,
    mapLabelOffsetY: -15,
    seoTitle: 'Mieszkania na sprzedaż Bobrowniki Śląskie Tarnowskie Góry — 0% prowizji',
    seoDescription:
      'Mieszkania na sprzedaż i skup w Bobrownikach Śląskich (Tarnowskie Góry) bezpośrednio od właściciela. Blisko Rezerwatu Segiet, szybki dojazd do Bytomia i A1.',
    eyebrow: 'Blisko Rezerwatu Segiet',
    headline: 'Bobrowniki Śląskie — dobra cena wejścia i szybki wyjazd na Bytom i A1',
    lead: 'Południowa dzielnica Tarnowskich Gór tuż przy Rezerwacie Segiet (UNESCO), bezpośrednio granicząca z Bytomiem (Sucha Góra, Stroszek) i Radzionkowem.',
    buildingCharacter:
      'Ocieplone bloki osiedlowe i kameralna zabudowa z przystępnymi cenowo mieszkaniami M2 i M3 — często wybierane jako pierwsze mieszkanie lub inwestycja.',
    heatingAndCosts:
      'Jedna z najbardziej korzystnych cenowo dzielnic w Tarnowskich Górach, z miejskim ogrzewaniem i niskimi opłatami administracyjnymi.',
    lifestyleAndCommute:
      'Spacerem do Rezerwatu Segiet i terenów rekreacyjnych Sport Doliny. Kilka minut autem do Stroszka, Radzionkowa oraz autostrady A1.',
    highlights: [
      'Atrakcyjne ceny wejścia na tle Tarnowskich Gór',
      'Sąsiedztwo Rezerwatu Segiet (lista UNESCO) i lasów',
      'Bezpośrednie sąsiedztwo Bytomia (Sucha Góra, Stroszek) i A1',
      'Dobre połączenia autobusowe w kierunku całej aglomeracji',
    ],
    avgPriceRange: '5 600 – 7 600 zł/m²',
    popularLayouts: '2 i 3 pokoje (38 – 52 m²)',
    faq: [
      {
        question: 'Czy kupujecie także mieszkania w sąsiedztwie Bobrownik (Sucha Góra, Stroszek)?',
        answer:
          'Tak — działamy po obu stronach granicy miast. Bobrowniki Śląskie, Sucha Góra, Stroszek i Radzionków to jeden z naszych głównych obszarów działania.',
      },
    ],
  },
  {
    slug: 'bytom-miechowice',
    name: 'Miechowice',
    locative: 'w Miechowicach',
    city: 'Bytom',
    matchName: 'Miechowice',
    zone: 'bytom',
    shortTag: 'Las Miechowicki · DK88',
    mapX: 214,
    mapY: 280,
    mapLabelOffsetY: 21,
    seoTitle: 'Mieszkania na sprzedaż Bytom Miechowice — Bez pośredników (0% prowizji)',
    seoDescription:
      'Mieszkania na sprzedaż i bezpośredni skup w Bytomiu — dzielnica Miechowice. Zakup bez prowizji (0%), blisko Lasu Miechowickiego, DK88 i autostrady A1.',
    eyebrow: 'Dzielnica Bytomia',
    headline: 'Bytom Miechowice — zielona dzielnica ze świetnym dojazdem na A1 i DK88',
    lead: 'Jedna z najbardziej zielonych i cenionych dzielnic mieszkaniowych Bytomia. Niska zabudowa, bliskość Lasu Miechowickiego oraz atrakcyjne ceny za metr względem centrum aglomeracji.',
    buildingCharacter:
      'W Miechowicach dominują niskie bloki osiedlowe po termomodernizacji (rejon ul. Felińskiego, Francuskiej, Reptowskiej, Nickla) oraz kameralne osiedla z funkcjonalnymi układami M2 i M3.',
    heatingAndCosts:
      'W większości bloków działa ogrzewanie miejskie z sieci, a czynsze i ceny zakupu za m² są wyraźnie niższe niż w pobliskich Gliwicach czy Katowicach.',
    lifestyleAndCommute:
      'Na miejscu szkoły, przedszkola, sklepy i liczne tereny spacerowe (Las Miechowicki, Dolomity Sportowa Dolina). Błyskawiczny wyjazd na DK88, DK11 i autostradę A1 (dojazd do Tarnowskich Gór w 10 min, do Zabrza i Gliwic w 12–18 min).',
    highlights: [
      'Atrakcyjne ceny zakupu przy wysokim standardzie zieleni',
      'Bezpośrednie sąsiedztwo Lasu Miechowickiego i tras rowerowych',
      'Szybki wyjazd na DK88, DK11 i autostradę A1',
      'Duży popyt zarówno na mieszkania rodzinne, jak i pod wynajem',
    ],
    avgPriceRange: '5 200 – 7 400 zł/m²',
    popularLayouts: '2 i 3 pokoje (40 – 56 m²)',
    faq: [
      {
        question: 'Czy sprzedajecie i kupujecie mieszkania w Bytomiu Miechowicach?',
        answer:
          'Tak — Bytom Miechowice to jeden z naszych głównych rynków poza Tarnowskimi Górami. Sprzedajemy tam mieszkania bez prowizji (0%) i chętnie odkupujemy lokale w każdym stanie.',
      },
      {
        question: 'Czy mogę sprzedać mieszkanie w Miechowicach do remontu bez pośredników?',
        answer:
          'Oczywiście. Wystarczy krótka rozmowa i oględziny — kupujemy mieszkania w Miechowicach bezpośrednio na własny rachunek, dopasowując termin notariusza do Ciebie.',
      },
    ],
  },
  {
    slug: 'bytom-stroszek-sucha-gora',
    name: 'Stroszek i Sucha Góra',
    locative: 'na Stroszku i w Suchej Górze',
    city: 'Bytom',
    matchName: 'Stroszek',
    zone: 'bytom',
    shortTag: 'Tramwaj · Przy TG i A1',
    mapX: 306,
    mapY: 256,
    mapLabel: 'Stroszek',
    mapLabelOffsetY: 21,
    seoTitle: 'Mieszkania na sprzedaż Bytom Stroszek i Sucha Góra — 0% prowizji',
    seoDescription:
      'Mieszkania na sprzedaż i skup w Bytomiu (Stroszek, Sucha Góra). Bezpośrednio bez prowizji — tuż przy Tarnowskich Górach, Radzionkowie i Rezerwacie Segiet.',
    eyebrow: 'Północny Bytom',
    headline: 'Stroszek i Sucha Góra — świetny punkt między Bytomiem a Tarnowskimi Górami',
    lead: 'Północna część Bytomia bezpośrednio granicząca z Tarnowskimi Górami i Radzionkowem. Ceniona za tramwaj, szybki dojazd do A1 i bliskość Rezerwatu Segiet.',
    buildingCharacter:
      'Znajdziesz tu zarówno ocieplone bloki spółdzielcze z lat 70./80. na Stroszku (os. Tysiąclecia, rejon ul. Wojciechowskiego i Strzelców Bytomskich), jak i spokojną, zieloną zabudowę w Suchej Górze.',
    heatingAndCosts:
      'Centralne ogrzewanie miejskie w większości zasobów Stroszka oraz bardzo przystępna cena wejścia za m² sprawiają, że to jeden z najrozsądniejszych wyborów budżetowych w okolicy.',
    lifestyleAndCommute:
      'Dobry dostęp do tramwaju, linii autobusowych ZTM oraz trasy DK11 i autostrady A1. W kilka minut dotrzesz do Sport Doliny, Rezerwatu Segiet, Radzionkowa i centrum Tarnowskich Gór.',
    highlights: [
      'Bardzo korzystne ceny za m² na północy aglomeracji',
      'Bezpośrednie połączenie z Tarnowskimi Górami i Radzionkowem',
      'Dobra komunikacja (tramwaj, ZTM, szybki wjazd na DK11 i A1)',
      'Bliskość zieleni — Sucha Góra i Rezerwat Segiet',
    ],
    avgPriceRange: '4 800 – 6 800 zł/m²',
    popularLayouts: '2 i 3 pokoje (38 – 55 m²)',
    faq: [
      {
        question: 'Czy kupujecie mieszkania na Stroszku i w Suchej Górze?',
        answer:
          'Tak — regularnie szukamy mieszkań do bezpośredniego zakupu na Stroszku, w Suchej Górze oraz w sąsiednim Radzionkowie i Bobrownikach Śląskich.',
      },
      {
        question: 'Czy oferty z Bytomia Stroszka mają 0% prowizji?',
        answer:
          'Tak — wszystkie mieszkania wystawione na naszej stronie są naszą własnością i sprzedajemy je bezpośrednio bez prowizji pośrednika.',
      },
    ],
  },
  {
    slug: 'radzionkow',
    name: 'Radzionków',
    locative: 'w Radzionkowie',
    city: 'Radzionków',
    matchName: 'Radzionków',
    zone: 'okolice',
    shortTag: 'Księża Góra · PKP',
    mapX: 404,
    mapY: 222,
    mapLabelOffsetY: -15,
    seoTitle: 'Mieszkania na sprzedaż Radzionków — Bez pośredników (0% prowizji)',
    seoDescription:
      'Mieszkania na sprzedaż i bezpośredni skup w Radzionkowie (Rojca, Centrum, Stroszek-granica). Kupujesz lub sprzedajesz bezpośrednio z Lofcik Studio bez prowizji.',
    eyebrow: 'Powiat tarnogórski',
    headline: 'Radzionków — kameralne miasto między Tarnowskimi Górami, Bytomiem i Piekarami',
    lead: 'Zadbane, spokojne miasto z pełną infrastrukturą, parkiem Księża Góra i błyskawicznym dojazdem do autostrady A1 oraz lotniska w Pyrzowicach.',
    buildingCharacter:
      'Niskie bloki na osiedlach (m.in. Rojca i centrum) oraz zadbane budynki wielorodzinne z popularnymi metrażami 2- i 3-pokojowymi, chętnie wybieranymi przez rodziny i pary.',
    heatingAndCosts:
      'W większości bloków ogrzewanie miejskie i stabilne czynsze, przy zachowaniu niższych cen niż w większych miastach ościennych.',
    lifestyleAndCommute:
      'Park Księża Góra, stacja kolejowa (linia do Tarnowskich Gór, Bytomia i Katowic), DK11 oraz kilka minut jazdy do wjazdu na A1 (węzeł Piekary / Radzionków).',
    highlights: [
      'Świetne położenie między TG, Bytomiem i Piekarami',
      'Księża Góra i spokojny, małomiasteczkowy charakter',
      'Stacja PKP i szybki dojazd na lotnisko w Pyrzowicach',
      'Bezpośrednie transakcje kupna i sprzedaży bez pośredników',
    ],
    avgPriceRange: '5 800 – 7 900 zł/m²',
    popularLayouts: '2 i 3 pokoje (40 – 58 m²)',
    faq: [
      {
        question: 'Czy kupujecie mieszkania w Radzionkowie i na Rojcy?',
        answer:
          'Tak — Radzionków (w tym Rojca i okolice centrum) jest w stałym obszarze naszego zainteresowania zarówno przy zakupie mieszkań od właścicieli, jak i przy sprzedaży.',
      },
    ],
  },
  {
    slug: 'piekary-slaskie',
    name: 'Piekary Śląskie',
    locative: 'w Piekarach Śląskich',
    city: 'Piekary Śląskie',
    matchName: 'Piekary Śląskie',
    zone: 'okolice',
    shortTag: 'Blisko A1 · DK94',
    mapX: 468,
    mapY: 268,
    mapLabel: 'Piekary Śl.',
    mapLabelOffsetY: 21,
    seoTitle: 'Mieszkania na sprzedaż i skup Piekary Śląskie — Bez pośredników',
    seoDescription:
      'Bezpośredni zakup i sprzedaż mieszkań w Piekarach Śląskich (Centrum, Osiedle Wieczorka, Brzeziny Śląskie, Kozłowa Góra). 0% prowizji — Lofcik Studio.',
    eyebrow: 'Sąsiedni rynek',
    headline: 'Piekary Śląskie — dobry dojazd do A1 i przystępny rynek mieszkaniowy',
    lead: 'Sąsiadujące z Radzionkowem i Bytomiem miasto, idealnie skomunikowane z całym Górnym Śląskiem poprzez autostradę A1 i DK94.',
    buildingCharacter:
      'Sprawdzone bloki na Osiedlu Wieczorka, w centrum i w Brzezinach Śląskich oraz kameralna zabudowa w Kozłowej Górze z funkcjonalnymi rozkładami M2–M3.',
    heatingAndCosts:
      'Racjonalne ceny zakupu za m² i rozsądne koszty utrzymania sprawiają, że Piekary cieszą się niesłabnącym zainteresowaniem kupujących pierwsze mieszkanie.',
    lifestyleAndCommute:
      'Zalew Świerklaniec/Kozłowa Góra, Kopiec Wyzwolenia, pełne zaplecze handlowo-szkolne oraz błyskawiczny dostęp do A1 (Katowice w 20–25 min, lotnisko Pyrzowice w 15 min).',
    highlights: [
      'Bardzo szybki dojazd do autostrady A1 i lotniska',
      'Przystępne ceny zakupu względem Katowic czy Chorzowa',
      'Dobre zaplecze rekreacyjne (Kopiec Wyzwolenia, zalew)',
      'Bezpośredni skup mieszkań w każdym stanie',
    ],
    avgPriceRange: '5 400 – 7 500 zł/m²',
    popularLayouts: '2 i 3 pokoje (38 – 56 m²)',
    faq: [
      {
        question: 'Czy działacie na terenie całych Piekar Śląskich?',
        answer:
          'Tak — przyjeżdżamy na oględziny i rozmawiamy o bezpośrednim zakupie lokali we wszystkich dzielnicach Piekar Śląskich, m.in. na Osiedlu Wieczorka, w Centrum, Szarleju i Kozłowej Górze.',
      },
    ],
  },
];

export function getDistrictBySlug(slug: string): DistrictSEO | undefined {
  return DISTRICTS_SEO.find((d) => d.slug === slug);
}

export function getDistrictSlugByName(name: string, city?: string): string | undefined {
  const n = name.toLowerCase();
  const c = (city || '').toLowerCase();

  // Exact match by matchName or slug/name
  const exact = DISTRICTS_SEO.find(
    (d) =>
      d.matchName.toLowerCase() === n ||
      d.name.toLowerCase() === n ||
      (c && d.city.toLowerCase() === c && d.name.toLowerCase().includes(n))
  );
  if (exact) return exact.slug;

  // Substring fallbacks for grouped districts (e.g. Sucha Góra -> Stroszek i Sucha Góra)
  if (n.includes('sucha góra') || n.includes('sucha gora') || n.includes('stroszek')) {
    return 'bytom-stroszek-sucha-gora';
  }
  if (n.includes('miechowic')) return 'bytom-miechowice';
  if (n.includes('radzionk')) return 'radzionkow';
  if (n.includes('piekar')) return 'piekary-slaskie';

  const partial = DISTRICTS_SEO.find((d) => n.includes(d.matchName.toLowerCase()));
  return partial?.slug;
}
