---
starter_id: next
package_manager: npm
project_name: warsztaty-glina
hints:
  language_family: js
  team_size: solo
  deployment_target: fly
  ci_provider: github-actions
  ci_default_flow: auto-deploy-on-merge
  bootstrapper_confidence: verified
  path_taken: custom
  quality_override: false
  self_check_answers: null
  has_auth: false
  has_payments: false
  has_realtime: false
  has_ai: false
  has_background_jobs: false
---

## Why this stack

Strona zapisów ma dwa ekrany oglądane w przeglądarce (uczestnik i lista właścicielki pod tajnym linkiem) i musi trzymać zapisy w bazie na serwerze, bo zapis nie może zginąć po zmianie telefonu, a dziewiąta osoba nie może się zapisać nawet przy kliknięciach w tej samej chwili. Dlatego wybieram Next.js z TypeScriptem na Node.js 22: jeden projekt z ekranami i serwerem, który wykonuje zapis w jednej transakcji bazy SQLite (limit ośmiu miejsc i unikalny e-mail pilnuje baza, nie strona). Technologia zaakceptowanego prototypu (strona HTML bez budowania, bez serwera i bazy) nie pasuje do całego projektu, bo nie ma gdzie trzymać zapisów ani pilnować limitu. Wygląd prototypu (kolory gliny, wąska kolumna, duże przyciski) da się zbudować w Tailwind CSS: jego motyw przyjmuje dokładnie te kolory i ten układ. Domyślny wybór dla stron w JavaScripcie odpada, bo jest przeznaczony na hosting bez trwałego dysku, a plik bazy musi gdzieś przetrwać restart; Next.js ma hosting z dyskiem wśród swoich ustawień. Aplikacja liczy najwyżej kilkanaście osób na termin, więc SQLite w jednym pliku wystarcza i działa lokalnie bez żadnych kont.

## Narzędzia i usługi

- Testy przeglądarkowe: Playwright 1.65.0 (pakiet projektu w tej samej wersji, klient w TypeScripcie), Chromium w dwóch rozdzielczościach: komputer 1280×800 i telefon 390×844, ze sprawdzeniem układu w obu (bez przewijania w poziomie, elementy kroku widoczne i klikalne). Scenariusz pierwszej wersji ma 10 kroków, więc wszystkie idą w obu rozdzielczościach. Uruchamiany wprost, bez docker run i bez roota, w kontenerze projektu z obrazu factory-projekt:v1.65.0-1, zbudowanego z mcr.microsoft.com/playwright:v1.65.0-noble@sha256:6e3fb709361521eb27161606e6da6d2674e5e89fa16516cb37d6fdd91372273d.
- Testy bez przeglądarki: Vitest (logika zapisu, limit, unikalność e-maila).
- Baza: SQLite w pliku (biblioteka better-sqlite3), lokalnie bez kont; na hostingu plik wymaga trwałego dysku.
- Biblioteka wyglądu: Tailwind CSS z motywem w kolorach prototypu.
- Usługi zewnętrzne: żadne (bez e-maili, płatności, modelu AI i kont).
