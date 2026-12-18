export const SITE_CONFIG = {
  name: 'Lofcik Studio',
  legalName: 'LOFCIK STUDIO GRZEGORZ KUCICZEK',
  owner: 'Grzegorz Kuciczek',
  creator: 'Maciej Klich',
  tagline: 'Mieszkania na sprzedaż i skup — Tarnowskie Góry, Bytom (Miechowice, Stroszek), Radzionków, Piekary Śląskie',
  description:
    'Lofcik Studio — bezpośrednia sprzedaż mieszkań bez prowizji (0%) oraz spokojny skup lokali w każdym stanie na terenie Tarnowskich Gór, Bytomia (Miechowice, Stroszek, Sucha Góra), Radzionkowa, Piekar Śląskich i powiatu tarnogórskiego.',
  url: 'https://lofcikstudio.pl',

  contact: {
    phoneDisplay: '+48 500 600 700',
    phoneHref: 'tel:+48500600700',
    whatsappHref:
      'https://wa.me/48500600700?text=Dzie%C5%84%20dobry%2C%20pisz%C4%99%20w%20sprawie%20oferty%20Lofcik%20Studio',
    email: 'kontakt@lofcikstudio.pl',
    hours: 'Pon – Sob, 08:00 – 19:00',
    web3formsKey: '',
  },

  company: {
    nip: '6272280821',
    regon: '545496223',
    street: 'ul. Leopolda Staffa 7b',
    postalCode: '42-605',
    city: 'Tarnowskie Góry',
    region: 'śląskie',
    country: 'Polska',
    geo: {
      latitude: 50.4648,
      longitude: 18.8475,
    },
  },

  socials: {
    facebook: '',
    instagram: '',
    otodom: '',
  },

  serviceAreas: {
    mainCity: 'Tarnowskie Góry',
    cities: ['Tarnowskie Góry', 'Bytom', 'Radzionków', 'Piekary Śląskie'],
    districts: [
      'Śródmieście',
      'Osada Jana',
      'Lasowice',
      'Stare Tarnowice',
      'Strzybnica',
      'Bobrowniki Śląskie',
      'Opatowice',
      'Repty Śląskie',
      'Sowice',
      'Rybna',
    ],
    bytomDistricts: ['Miechowice', 'Stroszek', 'Sucha Góra', 'Szombierki'],
    nearbyTowns: [
      'Bytom (Miechowice, Stroszek, Sucha Góra)',
      'Radzionków',
      'Piekary Śląskie',
      'Miasteczko Śląskie',
      'Nakło Śląskie',
      'Świerklaniec',
      'Zbrosławice',
      'Tworóg',
      'Kalety',
    ],
  },

  finishStandards: {
    'do-remontu': {
      key: 'do-remontu',
      name: 'Do remontu',
      shortLabel: 'Do remontu',
      priceNote: 'stan do własnej aranżacji',
    },
    'pod-wykonczenie': {
      key: 'pod-wykonczenie',
      name: 'Pod wykończenie',
      shortLabel: 'Pod wykończenie',
      priceNote: 'po pracach bazowych',
    },
    'pod-klucz': {
      key: 'pod-klucz',
      name: 'Gotowe pod klucz',
      shortLabel: 'Pod klucz',
      priceNote: 'gotowe do wprowadzenia',
    },
  } as const,

  faqs: [
    {
      question: 'W jakich miastach i dzielnicach działacie?',
      answer:
        'Nasza siedziba mieści się w Tarnowskich Górach, ale na co dzień kupujemy i sprzedajemy mieszkania w całym regionie: w Tarnowskich Górach (Osada Jana, Śródmieście, Lasowice, Stare Tarnowice, Strzybnica, Bobrowniki Śląskie), w Bytomiu (Miechowice, Stroszek, Sucha Góra, Szombierki), w Radzionkowie, Piekarach Śląskich oraz w sąsiednich gminach powiatu tarnogórskiego.',
    },
    {
      question: 'Czy przy zakupie mieszkania od Lofcik Studio płacę prowizję?',
      answer:
        'Nie — płacisz 0% prowizji. Jesteśmy bezpośrednim właścicielem każdego oferowanego lokalu. Kupując bezpośrednio zamiast przez agencję, oszczędzasz zwykle od 10 000 do 18 000 zł (a przy pierwszym mieszkaniu z rynku wtórnego także 2% podatku PCC).',
    },
    {
      question: 'Jakie mieszkania macie w ofercie?',
      answer:
        'Oferujemy mieszkania w różnych wariantach — od lokali gotowych do wprowadzenia po remoncie, przez mieszkania przygotowane pod własne wykończenie, po lokale do remontu w niższej cenie wejścia. Każde mieszkanie jest inne i ma jasno opisany aktualny stan oraz wyposażenie.',
    },
    {
      question: 'Czy mieszkanie od Was można kupić na kredyt hipoteczny?',
      answer:
        'Tak. Wszystkie nasze mieszkania mają uregulowany stan prawny i czystą księgę wieczystą bez obciążeń. Przekazujemy komplet dokumentów wymaganych przez rzeczoznawcę bankowego i notariusza.',
    },
    {
      question: 'Chcę sprzedać swoje mieszkanie — jakie lokale kupujecie?',
      answer:
        'Kupujemy mieszkania w każdym stanie: do remontu, starsze, po spadku lub wymagające szybkiej sprzedaży. Kupujemy je bezpośrednio na własny rachunek — bez pośredników, bez prowizji i bez dziesiątek obcych osób oglądających lokal.',
    },
    {
      question: 'Jak szybko przebiega sprzedaż mieszkania do Lofcik Studio?',
      answer:
        'Po krótkiej rozmowie umawiamy się na oględziny i przedstawiamy konkretną propozycję cenową bez żadnej presji. Jeśli warunki Ci odpowiadają, możemy sfinalizować transakcję u notariusza nawet w kilka dni — albo w terminie, który będzie dla Ciebie najwygodniejszy.',
    },
  ],
};

export type FinishStandardKey = keyof typeof SITE_CONFIG.finishStandards;
