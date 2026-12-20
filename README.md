# Lofcik Studio — Tarnowskie Góry, Bytom, Radzionków, Piekary Śląskie (v2.5)

Oficjalna strona internetowa **Lofcik Studio Grzegorz Kuciczek**, zbudowana w **Astro 5 (Static Site Generation)** + autorski **Vanilla CSS**.

## Najważniejsze funkcje
- **Zero-JS by default (Astro 5 SSG)** — lekkie statyczne podstrony HTML, self-hosted fonty (`@fontsource/bricolage-grotesque` i `@fontsource/inter`), brak Google Fonts, brak trackerów i brak uciążliwego banera cookies.
- **Lokalne SEO dla regionu** — 10 dedykowanych podstron lokalizacyjnych (`/dzielnice/...`: Tarnowskie Góry, Bytom Miechowice, Bytom Stroszek i Sucha Góra, Radzionków, Piekary Śląskie), mikrodane Schema.org JSON-LD (`LocalBusiness`, `RealEstateListing`, `Offer`, `Service`, `FAQPage`, `BreadcrumbList`) oraz automatyczna mapa witryny (`sitemap-index.xml`).
- **Interaktywne moduły** — filtrowanie i sortowanie ofert z obsługą parametrów URL (`city`, `dzielnica`, `standard`, `rooms`, `maxPrice`, `status`, `sort`), natywny fullscreen Lightbox (`<dialog>`), kalkulator oszczędności/kosztów (`Kupuję` / `Sprzedaję`), symulator raty kredytu, interaktywna mapa SVG regionu, rozkład pomieszczeń oraz formularze kontaktowe/wyceny z obsługą Web3Forms.
- **Bezpieczeństwo** — ścisłe nagłówki CSP (`font-src 'self'`, `style-src 'self' 'unsafe-inline'`) w `public/_headers` (Cloudflare Pages) oraz `server.js` (Node.js / Cloud Run).

## Szybki start lokalnie

```bash
bun install
bun run dev
```

Strona uruchomi się pod adresem `http://localhost:8080`.

Sprawdzanie typów i build produkcyjny:

```bash
bun run check
bun run build
```

## Zmienne środowiskowe (staging vs produkcja)
Konfiguracja w `astro.config.mjs` oraz `src/pages/robots.txt.ts` i `src/components/SEOHead.astro`:

- `SITE_URL` — domyślnie `https://klichuceratops-lab.github.io` (na produkcji: `https://lofcikstudio.pl`).
- `BASE_PATH` — domyślnie `/lofcik-studio-v2` (na produkcji: `/`).
- `PUBLIC_ALLOW_INDEXING` — domyślnie wyłączone (`robots.txt` emituje `Disallow: /`, a strony mają `noindex, nofollow`). Na produkcji ustaw `PUBLIC_ALLOW_INDEXING=true`.

Przykład buildu produkcyjnego:

```bash
SITE_URL=https://lofcikstudio.pl BASE_PATH=/ PUBLIC_ALLOW_INDEXING=true bun run build
```

## Checklista przed uruchomieniem produkcyjnym (`lofcikstudio.pl`)
- [ ] Podmień tymczasowy numer telefonu `+48 500 600 700` w [src/config/site.ts](src/config/site.ts).
- [ ] Wpisz aktywny klucz `web3formsKey` w [src/config/site.ts](src/config/site.ts) (do tego czasu formularz wyświetla uczciwy fallback z przyciskami `mailto:`, kopiowania treści i telefonu).
- [ ] Podmień przykładowe zdjęcia `.webp` w `public/images/` na autentyczne fotografie lokali oraz opcjonalnie dodaj pole `floorPlanImage` (rzut 2D) i zdjęcie właściciela w sekcji `#o-nas`.
- [ ] Zaktualizuj listę ofert `.md` w `src/content/mieszkania/` (pole `pricePerM2` wylicza się automatycznie z `price / area`).
- [ ] Ustaw zmienne `SITE_URL`, `BASE_PATH=/`, `PUBLIC_ALLOW_INDEXING=true` na środowisku produkcyjnym.
