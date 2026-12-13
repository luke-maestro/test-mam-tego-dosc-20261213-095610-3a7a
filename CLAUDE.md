Dopóki context/foundation/start.md nie ma sekcji „## Lista końcowa”, przy prośbie o budowę albo zmianę sesja czyta /tmp/przebieg-rozmowy-79_dol_9/grupa-1/kopia/docs/start-projektu.md i działa według niego.
Gdy człowiek w rozmowie mówi „zrób zmianę”, „zrób <ID kawałka>”, „zrób kolejny kawałek”, „kontynuuj <change-id>” albo „co się dzieje?”, albo gdy kończy się wywołanie autopilota uruchomione w tle, sesja czyta /tmp/przebieg-rozmowy-79_dol_9/grupa-1/kopia/docs/sesja-glowna.md i działa według niego. Krok claude -p autopilota (ma w środowisku zmienną AUTOPILOT_KROK) tego nie robi i nie uruchamia autopilota.

## Aplikacja

Warsztaty Glina: strona zapisów na sobotnie warsztaty ceramiki (jeden termin, osiem miejsc). Next.js (App Router, `src/`) z TypeScriptem na Node.js 22 (`mise.toml`), npm, zapisy w SQLite w jednym pliku (biblioteka better-sqlite3 dojdzie z kawałkiem o zapisach), testy Vitest (`tests/unit`) i Playwright 1.65.0 (`tests/e2e`, Chromium w 1280×800 i 390×844). Zakres i scenariusz: `context/foundation/co-zbuduje.md`, `context/foundation/prd.md`; wybór technologii: `context/foundation/tech-stack.md`; hosting: `context/foundation/infrastructure.md`.

Uwagi o Next.js (z AGENTS.md startera): ta wersja Next.js ma zmiany łamiące zgodność, więc przed kodem czytaj odpowiedni przewodnik w `node_modules/next/dist/docs/` i zważaj na ostrzeżenia o przestarzałych API. `next dev` nie odtwarza AGENTS.md (w `next.config.ts` jest `agentRules: false` i `experimental.agentUpgrade: false`); nie dodawaj AGENTS.md z powrotem.

## Wygląd

Tailwind CSS (motyw w kolorach prototypu z `context/foundation/prd.md`); nie dodawaj drugiej biblioteki wyglądu.

## Uruchomienie lokalne

`npm run lokalnie`

Sprawdza wymagania komputera (git, python3, gitleaks, Node.js 22, npm), instaluje zależności, gdy ich brak, przygotowuje dane lokalne w `.lokalne/<skrót folderu>/` (plik bazy i losowy klucz listy; kopia kodu w innym folderze ma własne dane) i uruchamia aplikację. Usług pomocniczych nie ma (baza to plik). Port bierze ze zmiennej środowiska `PORT` (domyślnie 3000), adres z `HOST` (domyślnie tylko `127.0.0.1`). Gdy port zajmuje inny projekt, polecenie wypisuje, jak go zwolnić albo który port wziąć zamiast niego.

## Testy w CI

`npm run test:ci`

Testy przeglądarkowe Playwright (budują aplikację, uruchamiają ją na 127.0.0.1:3100 i sprawdzają ją w Chromium w dwóch rozdzielczościach); same instalują zależności, gdy ich brak. Polecenie sprawdzające (`## Verify`) uruchamia testy Vitest, a to polecenie autopilot uruchamia po nim.

## Usługi testów

Brak usług testów: baza to plik SQLite, bez osobnej usługi.

## Verify

Run `npm run verify` before every commit that changes a file outside `context/`; a commit of only files in `context/` runs no check. When the command installs the dependencies and the commit does not change the lock file of the dependencies, run only its part without the install. It runs lint, typecheck, tests and a secret scan of the git history and exits non-zero if anything fails.

Last passing run (2026-12-13):

```
✓ Types generated successfully
10:26AM INF no leaks found
```
