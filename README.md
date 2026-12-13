# Warsztaty Glina

Strona zapisów na sobotnie warsztaty ceramiki: osoba wpisuje imię i e-mail i widzi, ile miejsc zostało (osiem miejsc, jeden termin naraz); właścicielka otwiera listę zapisanych tajnym linkiem na telefonie. Zakres: `context/foundation/co-zbuduje.md` i `context/foundation/prd.md`.

Technologia: Next.js (TypeScript) na Node.js 22, SQLite w pliku, Tailwind CSS, testy Vitest i Playwright.

## Uruchomienie lokalne

`npm run lokalnie`

Polecenie sprawdza wymagania komputera (git, python3, gitleaks, Node.js 22 z `mise.toml`, npm), instaluje zależności, przygotowuje dane lokalne w `.lokalne/` i uruchamia aplikację pod `http://127.0.0.1:3000`. Port i adres zmienisz zmiennymi środowiska `PORT` i `HOST`. Żadne konto nie jest potrzebne.

## Sprawdzenie i testy

- `npm run verify`: lint, typecheck, testy Vitest i skan sekretów w historii gita.
- `npm run test:ci`: testy przeglądarkowe Playwright (Chromium w 1280×800 i 390×844).
