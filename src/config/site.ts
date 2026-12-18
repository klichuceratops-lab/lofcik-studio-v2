export const SITE_CONFIG = {
  name: 'Lofcik Studio',
  legalName: 'LOFCIK STUDIO GRZEGORZ KUCICZEK',
  owner: 'Grzegorz Kuciczek',
  creator: 'Maciej Klich',
  tagline: 'Mieszkania w Tarnowskich Górach — bez pośredników, w trzech standardach wykończenia',
  description:
    'Lofcik Studio Tarnowskie Góry — lokalna pracownia Grzegorza Kuciczka. Kup mieszkanie bezpośrednio bez prowizji (0%): gotowe pod klucz z meblami i AGD, w stanie pod wykończenie po wymianie instalacji albo do własnego remontu. Odkupujemy też lokale do remontu.',
  url: 'https://lofcikstudio.pl',

  contact: {
    phoneDisplay: '+48 500 600 700',
    phoneHref: 'tel:+48500600700',
    whatsappHref:
      'https://wa.me/48500600700?text=Dzie%C5%84%20dobry%2C%20pisz%C4%99%20w%20sprawie%20oferty%20Lofcik%20Studio',
    email: 'kontakt@lofcikstudio.pl',
    hours: 'Poniedziałek – Sobota, 08:00 – 19:00',
    // Wpisz bezpłatny klucz z https://web3forms.com aby wysyłać formularze w tle na e-mail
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
    nearbyTowns: [
      'Radzionków',
      'Miasteczko Śląskie',
      'Nakło Śląskie',
      'Świerklaniec',
      'Zbrosławice',
      'Tworóg',
      'Kalety',
      'Piekary Śląskie',
      'Bytom (Stroszek, Sucha Góra)',
    ],
  },

  finishStandards: {
    'do-remontu': {
      key: 'do-remontu',
      orderLabel: '01',
      name: 'Stan wyjściowy (Do remontu)',
      shortLabel: 'Do remontu',
      priceNote: 'stan wyjściowy',
      forWhom:
        'Dla osób z własną wizją wnętrza, majsterkowiczów lub inwestorów szukających najniższej ceny wejścia.',
      headline: 'Czysta księga wieczysta, opróżniony lokal i pełna swoboda aranżacji.',
      doneItems: [
        'Zweryfikowany stan prawny i księga wieczysta bez obciążeń',
        'Lokal opróżniony ze starych mebli, gotowy do wejścia ekipy',
        'Atrakcyjna cena zakupu bezpośrednio od właściciela (0% prowizji)',
      ],
      flexibleNote:
        'Możesz zlecić nam wycenę i wykonanie remontu wybranego zakresu prac po zakupie.',
    },
    'pod-wykonczenie': {
      key: 'pod-wykonczenie',
      orderLabel: '02',
      name: 'Stan pod wykończenie',
      shortLabel: 'Pod wykończenie',
      priceNote: 'po wymianie instalacji',
      forWhom:
        'Dla kupujących, którzy chcą uniknąć kucia ścian i brudnych prac, ale sami wybrać płytki, podłogi i kuchnię.',
      headline: 'Nowa elektryka, hydraulika i gładzie już gotowe — wykańczasz po swojemu.',
      doneItems: [
        'Nowa instalacja elektryczna (3-fazowa 400V) i wodno-kanalizacyjna',
        'Równe ściany (gładzie) i wyrównane posadzki pod podłogi',
        'Przestrzeń przygotowana pod indywidualny dobór okładzin i mebli',
      ],
      flexibleNote:
        'Chcesz zdać się na nas przy łazience lub kuchni? Dopniemy wybrane etapy pod Twój gust.',
    },
    'pod-klucz': {
      key: 'pod-klucz',
      orderLabel: '03',
      name: 'Gotowe pod klucz',
      shortLabel: 'Pod klucz',
      priceNote: 'z meblami i AGD',
      forWhom:
        'Dla par, rodzin i osób zabieganych, które chcą odebrać klucze po notariuszu i zamieszkać od pierwszego dnia.',
      headline: 'Generalny remont, kuchnia od stolarza, nowe AGD i meble w jednym kredycie.',
      doneItems: [
        'Pełna wymiana instalacji, drzwi bezprzylgowe i wykończona łazienka',
        'Kuchnia i szafy na wymiar od lokalnego stolarza (systemy Blum)',
        'Nowy sprzęt AGD na 2-letniej gwarancji i meble w cenie lokalu',
      ],
      flexibleNote:
        'Wchodzisz z walizką bez dopłat, opóźnień ekip i nieprzewidzianych kosztów.',
    },
  } as const,

  processSteps: [
    {
      step: '01',
      title: 'Selekcja lokalizacji i audyt prawny',
      description:
        'Wybieramy mieszkania w sprawdzonych punktach Tarnowskich Gór — z jasnym stanem prawnym, dobrym rozkładem i dostępem do zieleni, szkół oraz parkingu.',
    },
    {
      step: '02',
      title: 'Generalny remont od gołych ścian',
      description:
        'Żadnego malowania po starych tapetach. Kładziemy nową miedzianą elektrykę 3-fazową, nową hydraulikę, równe wylewki i gładzie — wszystko dokumentujemy na zdjęciach.',
    },
    {
      step: '03',
      title: 'Autorski projekt i lokalny stolarz',
      description:
        'Wnętrza projektujemy w ponadczasowym, śląskim klimacie: ciepły dąb, cegła, matowy grafit, kamień. Zabudowy kuchenne i szafy powstają na wymiar.',
    },
    {
      step: '04',
      title: 'Nowe AGD, rękojmia i przekazanie kluczy',
      description:
        'Otrzymujesz komplet dokumentów do kredytu, karty gwarancyjne na sprzęty oraz rękojmię legalnie działającej firmy z Tarnowskich Gór.',
    },
  ],

  faqs: [
    {
      question: 'Czy kupując mieszkanie od Lofcik Studio płacę prowizję jak w biurze nieruchomości?',
      answer:
        'Nie — płacisz 0% prowizji. Lofcik Studio Grzegorz Kuciczek jest bezpośrednim właścicielem każdego oferowanego lokalu. Przy cenach w Tarnowskich Górach oznacza to realną oszczędność od 10 000 do 18 000 zł już na starcie.',
    },
    {
      question: 'Czym różnią się standardy „do remontu”, „pod wykończenie” i „pod klucz”?',
      answer:
        'Dopasowujemy etap zakupu do Twojego budżetu. „Stan wyjściowy (do remontu)” to mieszkanie z czystą księgą wieczystą i najniższą ceną wejścia. „Pod wykończenie” oznacza wykonane najcięższe prace (nowa elektryka, hydraulika, gładzie, wylewki) — sam wybierasz płytki i meble. „Pod klucz” to w pełni urządzone mieszkanie z kuchnią od stolarza i nowym AGD, gotowe do zamieszkania od zaraz.',
    },
    {
      question: 'Czy mieszkanie od Was można kupić na kredyt hipoteczny?',
      answer:
        'Tak. Każde mieszkanie ma uregulowany stan prawny, wyodrębnioną księgę wieczystą bez obciążeń i pełny komplet zaświadczeń dla rzeczoznawcy bankowego. W opcji pod klucz wartość remontu i zabudów mieści się w jednym kredycie hipotecznym.',
    },
    {
      question: 'Czy dostaję gwarancję i dokumentację wykonanego remontu?',
      answer:
        'Tak. Jako legalnie działająca firma z Tarnowskich Gór (NIP: 6272280821) odpowiadamy z tytułu rękojmi, przekazujemy faktury i gwarancje na sprzęty AGD oraz udostępniamy zdjęcia z wymiany instalacji przed zamknięciem ścian.',
    },
    {
      question: 'Mam mieszkanie do remontu w Tarnowskich Górach — jak wygląda sprzedaż do Was?',
      answer:
        'Działamy spokojnie i po sąsiedzku. Zadzwoń lub zostaw krótki opis w formularzu. Umawiamy się na niezobowiązujące oględziny w dogodnym terminie, przedstawiamy konkretną propozycję cenową bez presji i dostosowujemy termin notariusza oraz wyprowadzki do Twojej sytuacji.',
    },
    {
      question: 'Czy mogę zarezerwować mieszkanie w trakcie remontu i wybrać detale?',
      answer:
        'Tak — lokale ze statusem „W przygotowaniu” można obejrzeć i zarezerwować przed publikacją na portalach ogłoszeniowych. Na wcześniejszym etapie możesz często wybrać kolor ścian, odcień frontów czy detale oświetlenia.',
    },
  ],
};

export type FinishStandardKey = keyof typeof SITE_CONFIG.finishStandards;
