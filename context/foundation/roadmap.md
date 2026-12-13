---
project: Warsztaty Glina
version: 1
status: draft
created: 2026-12-13
updated: 2026-12-13
prd_version: 1
---

# Roadmap: Warsztaty Glina

> Derived from `context/foundation/prd.md` (v1). Items in dependency order; the table is the index.
> Opis „Co zbuduję” nie ma części „Pierwsza wersja i następne kawałki”, więc roadmapa ma jedną pozycję: pierwszą wersję z opisu. Szkielet (Next.js, Vitest, Playwright, polecenia uruchomienia i sprawdzenia) już jest, więc nie ma fundamentów; baza (better-sqlite3) i wygląd pojawiają się w tej pozycji, bo jako pierwsza ich potrzebuje.

## At a glance

| ID   | Change ID           | Outcome (user can …)                                                                                                                  | Prerequisites                                                                 | PRD refs                                                                            | Status |
| ---- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------ |
| S-01 | zapisy-na-warsztaty | uczestniczka zapisuje się i widzi wolne miejsca, limit ośmiu nie jest przekroczony, właścicielka zarządza listą tajnym linkiem | przed pierwszą publikacją: audyt zależności i zabezpieczenie tajnego linku (D-001) | US-01, US-02, US-03, US-04, FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, FR-008, FR-009, FR-010 | ready  |

## Foundations

Brak. Szkielet już dostarcza Next.js z TypeScriptem, Tailwind CSS, Vitest, Playwright 1.65.0 w dwóch rozdzielczościach i polecenia `npm run lokalnie`, `npm run verify`, `npm run test:ci`. Baza SQLite i hosting nie są fundamentami: baza pojawia się w pierwszym kawałku, który z niej korzysta, a wdrożenie robi pierwsza publikacja nad działającą aplikacją.

## Slices

### S-01: Zapisy na warsztaty z limitem ośmiu miejsc i listą właścicielki

- **Outcome:** uczestniczka otwiera stronę bez konta, widzi datę i liczbę wolnych miejsc, zapisuje się imieniem i e-mailem (ten sam e-mail drugi raz jest odrzucony, także zapisany inaczej), a zapis przestaje działać po ośmiu osobach, także przy kliknięciach w tej samej chwili i na starej stronie; właścicielka otwiera listę tajnym linkiem na każdym telefonie, zmienia datę, czyści listę po potwierdzeniu i usuwa osobę, która się wypisała. Ekrany i stany z prototypu: strona uczestnika `context/foundation/prototyp/prototyp.html?state=uczestnik` (stany: `siedem`, `naraz`, `stara`), strona listy właścicielki `context/foundation/prototyp/prototyp.html?state=wlascicielka` (stan: `nowy-tel`); prototyp przełącza stany przyciskami demonstracyjnymi o tych samych nazwach, które nie należą do aplikacji.
- **Change ID:** zapisy-na-warsztaty
- **Potrzebuje:** nic do budowy i testów lokalnie (baza to plik na dysku, losowy klucz listy powstaje lokalnie); do pierwszej publikacji konto Fly.io z kartą płatniczą, które zakłada człowiek przy publikacji, bez wartości sekretów w repo.
- **PRD refs:** US-01, US-02, US-03, US-04, FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, FR-008, FR-009, FR-010
- **Prerequisites:** przed pierwszą publikacją (nie przed budową): audyt zależności bez luk HIGH oraz zabezpieczenie tajnego linku listy (długi losowy klucz z sekretu, brak klucza w logach, `Referrer-Policy: no-referrer`, brak indeksowania, podgląd gałęzi tylko z danymi testowymi i innym kluczem listy) — sprawa D-001 w `context/foundation/limitations.md`, która zostaje tam bez zmian dla kroku przygotowania wdrożenia
- **Parallel with:** —
- **Blockers:** —
- **Unknowns:** —
- **Risk:** Jedyna pozycja pierwszej wersji, więc stoi pierwsza i obejmuje cały scenariusz 10 kroków (każdy sprawdzany w Chromium w 1280×800 i 390×844); kończy ją koniec PRD, a nie inny wyzwalacz. Najtrudniejsze: zapis, limit ośmiu i unikalny e-mail w jednej transakcji bazy (dwie niezależne sesje klikają naraz), prywatność listy (strona uczestnika nigdy nie zawiera imion ani e-maili, lista bez poprawnego linku nic nie pokazuje) oraz trwałość zapisów po ponownym uruchomieniu aplikacji.
- **Status:** ready

## Done

(Pusta przy pierwszym wygenerowaniu; `/archive` dopisuje wpisy.)
