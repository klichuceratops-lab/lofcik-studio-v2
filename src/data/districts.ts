export interface DistrictSEO {
  slug: string;
  name: string;
  matchName: string;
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
    matchName: 'Osada Jana',
    seoTitle: 'Mieszkania na sprzedaż Osada Jana Tarnowskie Góry — Bez pośredników (0%)',
    seoDescription:
      'Mieszkania po generalnym remoncie, pod wykończenie i do remontu na Osadzie Jana w Tarnowskich Górach. Zakup bezpośrednio od Lofcik Studio (0% prowizji), ogrzewanie miejskie PEC, niskie bloki.',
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
        question: 'Czy na Osadzie Jana macie mieszkania z ogrzewaniem miejskim?',
        answer:
          'Tak — zdecydowana większość lokali, które kupujemy i remontujemy na Osadzie Jana, ma ogrzewanie miejskie (PEC) oraz uregulowaną księgę wieczystą.',
      },
      {
        question: 'Chcesz sprzedać mieszkanie do remontu na Osadzie Jana?',
        answer:
          'Stale szukamy lokali 2- i 3-pokojowych na Osadzie Jana (rejon ul. Słoneczników, Kopernika, Zacisznej). Odkupimy je bezpośrednio, bez pośredników i prowizji.',
      },
    ],
  },
  {
    slug: 'srodmiescie',
    name: 'Śródmieście',
    matchName: 'Śródmieście',
    seoTitle: 'Mieszkania na sprzedaż Śródmieście Tarnowskie Góry — Lofty w kamienicach',
    seoDescription:
      'Klimatyczne mieszkania i lofty w kamienicach w Śródmieściu Tarnowskich Gór bez pośredników (0% prowizji). Wysokie sufity, odkryta cegła, blisko Rynku i Parku Miejskiego.',
    eyebrow: 'Historyczne centrum',
    headline: 'Śródmieście Tarnowskich Gór — wysokie kamienice z duszą i cegłą',
    lead: 'Serce miasta dla osób, które kochają ponad 3-metrowe sufity, oryginalną śląską cegłę, bliskość Rynku, kawiarni i zabytkowego Parku Miejskiego.',
    buildingCharacter:
      'Historyczne kamienice z przełomu XIX i XX wieku oraz zadbane budynki śródmiejskie. Grube mury z cegły zapewniają świetną akustykę i unikalny klimat, niemożliwy do podrobienia w nowym budownictwie.',
    heatingAndCosts:
      'W rewitalizowanych przez nas lokalach montujemy nowoczesne ogrzewanie podłogowe z energooszczędnymi kotłami kondensacyjnymi, co przy niskim czynszu do wspólnoty daje bardzo ekonomiczne utrzymanie.',
    lifestyleAndCommute:
      'Wszystko pod ręką: Rynek, restauracje, Park Miejski, Hala Targowa oraz Dworzec PKP i Centrum Przesiadkowe (szybki dojazd kolejowy do Katowic, Bytomia i na lotnisko w Pyrzowicach).',
    highlights: [
      'Wysokie pomieszczenia (2,9 – 3,3 m) i autentyczna cegła',
      '3–6 minut pieszo do Rynku i Parku Miejskiego',
      'Niskie czynsze we wspólnotach mieszkaniowych',
      'Bliskość stacji PKP i komunikacji metropolitalnej',
    ],
    avgPriceRange: '6 500 – 8 900 zł/m²',
    popularLayouts: '2 i 3 pokoje loftowe (48 – 72 m²)',
    faq: [
      {
        question: 'Czy mieszkania w kamienicach w Śródmieściu są ciepłe i ekonomiczne?',
        answer:
          'Kluczem jest technologia remontu: wykonujemy nowe izolowane posadzki z ogrzewaniem podłogowym, wymieniamy okna na 3-szybowe i instalujemy nowoczesne kotły kondensacyjne ze sterowaniem Wi-Fi.',
      },
      {
        question: 'Czy skupujecie mieszkania w kamienicach w centrum Tarnowskich Gór?',
        answer:
          'Tak — kamienice w Śródmieściu to nasza specjalność. Kupujemy lokale wymagające generalnego remontu, również ze starym ogrzewaniem piecowym.',
      },
    ],
  },
  {
    slug: 'lasowice',
    name: 'Lasowice',
    matchName: 'Lasowice',
    seoTitle: 'Mieszkania na sprzedaż Lasowice Tarnowskie Góry — Bez prowizji 0%',
    seoDescription:
      'Mieszkania na sprzedaż w dzielnicy Lasowice (Tarnowskie Góry) bez pośredników. Blisko Zalewu Nakło-Chechło i lasów, niskie bloki z loggiami i ogrzewaniem miejskim.',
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
      'Świetny stosunek ceny do jakości dla młodych i inwestorów',
    ],
    avgPriceRange: '6 400 – 8 800 zł/m²',
    popularLayouts: '2 i 3 pokoje (36 – 54 m²)',
    faq: [
      {
        question: 'Czy w Lasowicach można zarezerwować mieszkanie przed końcem remontu?',
        answer:
          'Tak — nasze realizacje w Lasowicach często rezerwowane są jeszcze na etapie prac wykończeniowych, co pozwala dopasować kolorystykę wnętrza.',
      },
    ],
  },
  {
    slug: 'stare-tarnowice',
    name: 'Stare Tarnowice',
    matchName: 'Stare Tarnowice',
    seoTitle: 'Mieszkania na sprzedaż Stare Tarnowice — Pod wykończenie i pod klucz',
    seoDescription:
      'Mieszkania na sprzedaż w Starych Tarnowicach (Tarnowskie Góry) bez pośredników 0% prowizji. Niskie bloki, blisko Zamku, szkół i terenów zielonych.',
    eyebrow: 'Dzielnica rodzinna',
    headline: 'Stare Tarnowice — przestronne układy w spokojnej, rodzinnej okolicy',
    lead: 'Zadbana dzielnica z historycznym Zamkiem w Starych Tarnowicach, rozległymi terenami spacerowymi i bardzo dobrym zapleczem edukacyjnym dla rodzin.',
    buildingCharacter:
      'Niskie bloki osiedlowe (m.in. Osiedle Przyjaźń i okolice ul. Wyszyńskiego / Morcinka) z funkcjonalnymi mieszkaniami 2- i 3-pokojowymi o bardzo korzystnym doświetleniu.',
    heatingAndCosts:
      'Ogrzewanie miejskie PEC, ocieplone elewacje i dobrze zarządzane spółdzielnie zapewniają stabilne, przewidywalne koszty utrzymania.',
    lifestyleAndCommute:
      'W pobliżu znajdują się szkoły, przedszkola, sklepy, Zamek w Starych Tarnowicach oraz szybki wyjazd na obwodnicę (DK11 / DK78) w stronę Gliwic i Zabrza.',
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
        question: 'Czy w Starych Tarnowicach oferujecie mieszkania w stanie pod wykończenie?',
        answer:
          'Tak — chętnie przygotowujemy w tej dzielnicy lokale po wymianie instalacji i gładziach, dając kupującym wolność w wyborze płytek, podłóg i kuchni.',
      },
    ],
  },
  {
    slug: 'strzybnica',
    name: 'Strzybnica',
    matchName: 'Strzybnica',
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
          'Tak — chętnie odkupujemy w Strzybnicy mieszkania 2-, 3- i 4-pokojowe wymagające remontu. Zapewniamy prostą i spokojną transakcję bez pośredników.',
      },
    ],
  },
  {
    slug: 'bobrowniki-slaskie',
    name: 'Bobrowniki Śląskie',
    matchName: 'Bobrowniki Śląskie',
    seoTitle: 'Mieszkania na sprzedaż Bobrowniki Śląskie Tarnowskie Góry — 0% prowizji',
    seoDescription:
      'Mieszkania na sprzedaż w Bobrownikach Śląskich (Tarnowskie Góry) bezpośrednio od właściciela. Blisko Rezerwatu Segiet, szybki dojazd do Bytomia i A1.',
    eyebrow: 'Blisko Rezerwatu Segiet',
    headline: 'Bobrowniki Śląskie — świetna cena wejścia i szybki wyjazd na aglomerację',
    lead: 'Południowa dzielnica Tarnowskich Gór tuż przy Rezerwacie Segiet i Sztolni Czarnego Pstrąga, z błyskawicznym dojazdem do Bytomia, Piekar i autostrady A1.',
    buildingCharacter:
      'Ocieplone bloki osiedlowe i kameralna zabudowa z atrakcyjnymi cenowo mieszkaniami M2 i M3 — często wybierane jako pierwsze mieszkanie lub inwestycja pod wynajem.',
    heatingAndCosts:
      'Jedna z najbardziej przystępnych cenowo dzielnic w Tarnowskich Górach, z miejskim ogrzewaniem i niskimi opłatami administracyjnymi.',
    lifestyleAndCommute:
      'Spacerem do Rezerwatu Segiet (UNESCO) i terenów rekreacyjnych Sport Doliny. 3 minuty autem do głównych tras wylotowych w stronę aglomeracji śląskiej.',
    highlights: [
      'Najbardziej przystępne ceny wejścia w Tarnowskich Górach',
      'Sąsiedztwo Rezerwatu Segiet (lista UNESCO) i lasów',
      'Błyskawiczny dojazd w stronę Bytomia, Piekar i A1',
      'Świetny potencjał inwestycyjny i pod pierwszy zakup',
    ],
    avgPriceRange: '5 600 – 7 600 zł/m²',
    popularLayouts: '2 i 3 pokoje (38 – 52 m²)',
    faq: [
      {
        question: 'Czy mogę kupić mieszkanie w Bobrownikach Śląskich do własnego remontu?',
        answer:
          'Tak — regularnie oferujemy tu lokale w stanie wyjściowym z czystą księgą wieczystą i opcją zlecenia nam remontu wybranego zakresu prac.',
      },
    ],
  },
];

export function getDistrictBySlug(slug: string): DistrictSEO | undefined {
  return DISTRICTS_SEO.find((d) => d.slug === slug);
}

export function getDistrictSlugByName(name: string): string | undefined {
  const normalized = name.toLowerCase();
  const match = DISTRICTS_SEO.find(
    (d) =>
      d.matchName.toLowerCase() === normalized ||
      normalized.includes(d.matchName.toLowerCase())
  );
  return match?.slug;
}
