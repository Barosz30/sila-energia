# Siła Energia — strona wizytówka

Statyczna strona siłowni **Siła Energia** w Myszyńcu (Next.js 15, TypeScript, SCSS + BEM, SSG).

## Wymagania

- Node.js 20+
- npm

## Uruchomienie lokalne

```bash
npm install
cp .env.example .env.local
# Uzupełnij NEXT_PUBLIC_GA_MEASUREMENT_ID oraz NEXT_PUBLIC_SITE_URL
npm run dev
```

Strona: [http://localhost:3000](http://localhost:3000)

## Google Analytics

1. Utwórz usługę GA4: [https://analytics.google.com/](https://analytics.google.com/)
2. Skopiuj **Measurement ID** (format `G-XXXXXXXXXX`)
3. W pliku `.env.local`:

```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Bez ID Analytics skrypt nie jest ładowany (strona działa normalnie).

## Build statyczny (SSG)

```bash
npm run build
```

Wynik w folderze `out/` — gotowy do hostingu statycznego.

Mapa Google działa ze SSG: to zwykły `<iframe>` w HTML, bez serwera Node.

## Deploy na Vercel (darmowo)

1. Załóż konto na [vercel.com](https://vercel.com)
2. Połącz repozytorium GitHub z tym projektem (lub użyj CLI: `npx vercel`)
3. W ustawieniach projektu → **Environment Variables** dodaj:
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID`
   - `NEXT_PUBLIC_SITE_URL` = URL z Vercel (np. `https://sila-energia.vercel.app`)
4. Deploy — Vercel sam wykryje Next.js i zbuduje stronę

### Własna domena później

W Vercel: **Settings → Domains** → dodaj kupioną domenę i ustaw DNS u rejestratora. Zaktualizuj `NEXT_PUBLIC_SITE_URL` na nową domenę i zrób ponowny deploy.

## GitHub Pages (alternatywa)

Po `npm run build` opublikuj zawartość folderu `out/` na branch `gh-pages`. Przy podstronie projektu (`username.github.io/repo/`) trzeba dodać w `next.config.ts`:

```ts
basePath: "/nazwa-repo",
assetPrefix: "/nazwa-repo/",
```

Na Vercel tego nie potrzeba.

## Zdjęcia

Pliki w `public/images/` (WebP):

- `LogoSilownia.webp`
- `SilowniaInside.webp`
- `lawka.webp` (strefa wolnych ciężarów)
- `cennik.webp` (opcjonalnie pod sekcję cennika)

Ponowna optymalizacja po dodaniu nowych zdjęć: `npm run optimize-images` (wymaga plików źródłowych JPG w tym folderze — patrz `scripts/optimize-images.mjs`).

## SEO

- Meta tagi i Open Graph
- JSON-LD (`HealthClub`, `WebPage`, `FAQPage`)
- `sitemap.xml`, `robots.txt`
- Treść lokalna: Myszyniec oraz okolice (Kadzidło, Rozogi, Łyse, Czarnia, Zbójna, Brok)
- Sekcja **Dojazd** (`#okolice`) — naturalne frazy pod wyszukiwania regionalne

Miejscowości można edytować w `lib/site.ts` → tablica `SERVICE_AREA`.

Po deploy zarejestruj stronę w [Google Search Console](https://search.google.com/search-console).

## Prezent dla Beaty

Po deploy wyślij link z Vercel. Gdy będzie domena — podmień tylko zmienną `NEXT_PUBLIC_SITE_URL` i DNS.
