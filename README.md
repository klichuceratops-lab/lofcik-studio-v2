# Lofcik Studio — Tarnowskie Góry (v2.0)

Oficjalna strona internetowa **Lofcik Studio Grzegorz Kuciczek** w estetyce **Nowoczesnego Śląskiego Loftu**, zbudowana w **Astro 5 (Static Site Generation)** + autorski **Vanilla CSS**.

## Najważniejsze funkcje
- **Zero-JS by default (Astro 5 SSG)** — 18 statycznych podstron HTML, natychmiastowe ładowanie i minimalna powierzchnia ataku.
- **Lokalne SEO dla Tarnowskich Gór** — 6 dedykowanych podstron dzielnicowych (`/dzielnice/osada-jana`, `/dzielnice/srodmiescie`, `/dzielnice/lasowice`, `/dzielnice/stare-tarnowice`, `/dzielnice/strzybnica`, `/dzielnice/bobrowniki-slaskie`), pełne mikrodane Schema.org JSON-LD (`RealEstateAgent`, `RealEstateListing`, `Offer`, `Service`, `FAQPage`, `BreadcrumbList`) oraz automatyczna mapa witryny (`sitemap-index.xml`).
- **Spójna fotografia WebP** — lokalne, zoptymalizowane obrazy w `public/images/` (łącznie ~700 KB), gotowe do podmiany 1:1 na realne zdjęcia z inwestycji.
- **Interaktywne moduły** — suwak *Przed / Po*, filtrowanie ofert (standard, status, dzielnica), pełnoekranowy Lightbox galerii, kalkulator raty kredytu i oszczędności na 0% prowizji, rozkład pomieszczeń oraz formularze kontaktowe/wyceny z obsługą Web3Forms.
- **Nagłówki bezpieczeństwa** — gotowe `public/_headers` (Cloudflare Pages) oraz `server.js` (Node.js / Cloud Run).

## Szybki start lokalnie

```bash
npm install
npm run dev
```

Strona uruchomi się pod adresem `http://localhost:8080`.

## Publikacja na Cloudflare Pages (0 zł / msc)
1. Wejdź w **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git**.
2. Wybierz repozytorium `lofcik-studio-v2`.
3. Ustaw:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Kliknij **Save and Deploy** — gotowe!

## Podmiana danych i zdjęć
- **Dane firmy, telefon, e-mail, klucz Web3Forms, FAQ:** edytuj [src/config/site.ts](src/config/site.ts).
- **Oferty mieszkań:** dodawaj lub edytuj pliki `.md` w katalogu `src/content/mieszkania/`.
- **Zdjęcia:** podmień pliki `.webp` w katalogu `public/images/`.
