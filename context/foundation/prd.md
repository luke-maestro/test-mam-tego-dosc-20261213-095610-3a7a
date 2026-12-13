---
project: Warsztaty Glina
version: 1
status: draft
created: 2026-12-13
context_type: greenfield
product_type: web-app
target_scale: { users: small, qps: "poniżej 1 zapytania na sekundę", data_volume: "osiem zapisów na termin, kilkaset w roku" }
---

# Warsztaty Glina: PRD

Źródło: zaakceptowany opis „Co zbuduję” w `context/foundation/co-zbuduje.md`. PRD bierze z niego wszystko i nic ponad niego.

## Vision & Problem Statement

„Dziś zapisy zbieram w wiadomościach na Instagramie i przepisuję je do zeszytu, a dwa razy zapisałam dziewiątą osobę, bo zgubiłam wiadomość.” Właścicielka prowadzi warsztaty ceramiki w sobotę rano, osiem miejsc, mniej więcej raz w miesiącu (10–12 razy w roku).

Formularz Google nie pokazuje osobom, ile miejsc zostało („Próbowałam formularza Google, ale nie pokazuje osobom, ile miejsc zostało.”). Cel: prosta strona, na której osoba wpisuje imię i e-mail i widzi, ile miejsc zostało; licznik sam spada do zera, a po ośmiu osobach zapis przestaje działać. Przyczyny i to, czym każda jest załatwiona, są w tabeli „Problem” w `context/foundation/co-zbuduje.md`.

## User & Persona

Główna persona: właścicielka warsztatów ceramiki. Otwiera listę zapisanych na swoim telefonie, bez konta i bez terminala. Sięga po stronę, gdy chce zobaczyć, kto się zapisał, a po warsztatach, gdy zmienia datę, czyści listę albo usuwa osobę, która się wypisała.

### Secondary persona

Uczestnik sobotnich warsztatów. Zapisuje się na telefonie albo komputerze, bez konta i logowania; widzi tylko datę i liczbę wolnych miejsc.

Ograniczenie: tylko przeglądarka z internetem.

## Success Criteria

### Primary

- Zapisy nie giną: osiem zapisów jest na liście także po zmianie telefonu właścicielki i po ponownym uruchomieniu aplikacji.
- Limit ośmiu miejsc nie zostaje przekroczony przez zapisy na stronie, także gdy dwie osoby klikają „zapisz” w tej samej chwili.

### Secondary

- Osoby widzą, ile miejsc zostało, bez udziału właścicielki (licznik wylicza się z zapisów, nie z ręcznego wpisu).
- Właścicielka zmienia datę, czyści listę i usuwa osobę na stronie listy, bez konta i terminala.

### Guardrails

- Prywatność listy: uczestnik nigdy nie widzi cudzych imion ani e-maili; lista zapisanych jest tylko dla właścicielki.
- Prostota: bez kont i logowania dla uczestników, jeden termin naraz.
- Ten sam e-mail nie zapisze się dwa razy.
- Zapisy spoza strony (np. z Instagrama) strona nie liczy, więc limit dotyczy tylko zapisów przez stronę.

### Scenariusz pierwszej wersji

Factory sprawdza każdy krok sama przed scaleniem kawałka; każdy ma odpowiedź tak albo nie. Aplikacja ma ekrany oglądane w przeglądarce, więc każdy krok sprawdza test w przeglądarce Chromium w dwóch rozdzielczościach, komputera 1280×800 i telefonu 390×844, ze sprawdzeniem układu w obu (bez przewijania w poziomie, elementy kroku widoczne i klikalne). Żaden krok nie zależy od usługi z zewnątrz (nie ma e-maili ani płatności), więc nie ma zdań „Na żywo”; żaden nie wymaga danych niewidocznych w aplikacji ani niedostępnych dla Factory, więc nie ma zdań „Wyjątek”.

1. Uczestniczka otwiera stronę.
   - Oczekiwane: widzi datę i 8 wolnych miejsc, bez imion i e-maili.
   - Sprawdzenie: test w Chromium w 1280×800 i 390×844 otwiera stronę bez zapisów i sprawdza datę, licznik 8, brak jakiegokolwiek imienia i e-maila na stronie oraz układ w obu rozdzielczościach.
2. Wpisuje imię i e-mail i zapisuje się.
   - Oczekiwane: widzi potwierdzenie, licznik pokazuje 7.
   - Sprawdzenie: test w Chromium w 1280×800 i 390×844 wypełnia formularz, klika „Zapisz mnie”, sprawdza potwierdzenie i licznik 7 oraz układ w obu rozdzielczościach.
3. Zapisuje się drugi raz tym samym e-mailem (także wielkimi literami).
   - Oczekiwane: odrzucenie z komunikatem, licznik 7, jeden wpis.
   - Sprawdzenie: test w Chromium w 1280×800 i 390×844 wysyła ten sam e-mail małymi i wielkimi literami, sprawdza komunikat, licznik 7 i jeden wpis na liście właścicielki oraz układ w obu rozdzielczościach.
4. Przy jednym wolnym miejscu dwie osoby klikają „zapisz” naraz.
   - Oczekiwane: zapisze się jedna, licznik 0, osiem wpisów.
   - Sprawdzenie: test w Chromium w 1280×800 i 390×844 prowadzi dwie niezależne sesje przeglądarki, które klikają „Zapisz mnie” w tej samej chwili, i sprawdza jeden zapis, jedno odrzucenie, licznik 0, osiem wpisów oraz układ w obu rozdzielczościach.
5. Osoba ze starą stroną („1 miejsce”) klika „zapisz” po zapełnieniu.
   - Oczekiwane: odrzucenie, jej strona pokazuje 0.
   - Sprawdzenie: test w Chromium w 1280×800 i 390×844 otwiera stronę przy jednym wolnym miejscu, zapełnia listę w drugiej sesji, klika „Zapisz mnie” na starej stronie i sprawdza odrzucenie oraz licznik 0, a także układ w obu rozdzielczościach.
6. Dziewiąta osoba wchodzi na stronę.
   - Oczekiwane: nie zapisze się, nie widzi cudzych danych; lista bez linku nic nie pokazuje.
   - Sprawdzenie: test w Chromium w 1280×800 i 390×844 otwiera stronę przy zapełnionej liście, sprawdza komunikat o braku miejsc, zablokowany zapis, brak imion i e-maili na stronie, a otwarcie adresu listy bez tajnego linku nic nie pokazuje; układ sprawdzony w obu rozdzielczościach.
7. Właścicielka otwiera listę tajnym linkiem.
   - Oczekiwane: widzi osiem osób; błędny link się nie otwiera.
   - Sprawdzenie: test w Chromium w 1280×800 i 390×844 otwiera listę poprawnym linkiem i sprawdza osiem osób z imionami i e-mailami, a błędny link sprawdza jako niedziałający, oraz układ w obu rozdzielczościach.
8. Zmienia telefon i otwiera listę tym samym linkiem.
   - Oczekiwane: osiem zapisów jest, także po ponownym uruchomieniu aplikacji.
   - Sprawdzenie: test w Chromium w 1280×800 i 390×844 otwiera listę w nowej, czystej sesji przeglądarki (jak na nowym telefonie) tym samym linkiem, także po ponownym uruchomieniu aplikacji, i sprawdza osiem zapisów oraz układ w obu rozdzielczościach.
9. Po warsztatach zmienia datę i czyści listę.
   - Oczekiwane: bez potwierdzenia nic nie znika; potem nowa data, 8 miejsc, pusta lista.
   - Sprawdzenie: test w Chromium w 1280×800 i 390×844 zmienia datę, klika „Wyczyść listę po warsztatach”, sprawdza, że po „Anuluj” lista zostaje, a po „Tak, wyczyść” jest pusta, a strona uczestnika pokazuje nową datę i 8 miejsc; układ sprawdzony w obu rozdzielczościach.
10. Usuwa osobę, która się wypisała.
    - Oczekiwane: licznik rośnie o jeden.
    - Sprawdzenie: test w Chromium w 1280×800 i 390×844 klika „Usuń” przy jednej osobie i sprawdza, że lista ma o jeden wpis mniej, a licznik na stronie uczestnika rośnie o jeden, oraz układ w obu rozdzielczościach.

## User Stories

### US-01: Uczestniczka zapisuje się i widzi wolne miejsca

- **Given** uczestniczka, która otwiera stronę bez konta i bez logowania
- **When** wpisuje imię i e-mail i zapisuje się
- **Then** widzi potwierdzenie, a licznik wolnych miejsc spada o jeden; przez cały czas widzi tylko liczbę wolnych miejsc, nigdy cudze imiona ani e-maile

#### Acceptance Criteria

- Kroki 1–3 w „Scenariusz pierwszej wersji”.

### US-02: Limit ośmiu miejsc nie zostaje przekroczony

- **Given** jedno wolne miejsce albo strona otwarta wcześniej z nieaktualnym licznikiem
- **When** dwie osoby klikają „zapisz” naraz albo osoba ze starą stroną klika „zapisz” po zapełnieniu
- **Then** zapisze się najwyżej jedna, pozostałe dostają komunikat, że miejsc nie ma, a strona pokazuje 0

#### Acceptance Criteria

- Kroki 4–6 w „Scenariusz pierwszej wersji”.

### US-03: Właścicielka widzi listę zapisanych na każdym telefonie

- **Given** właścicielka z tajnym linkiem do listy
- **When** otwiera listę na swoim telefonie, a po zmianie telefonu na nowym, tym samym linkiem
- **Then** widzi wszystkie zapisane osoby; bez linku albo z błędnym linkiem lista nic nie pokazuje

#### Acceptance Criteria

- Kroki 7–8 w „Scenariusz pierwszej wersji”.

### US-04: Właścicielka przygotowuje kolejny termin i usuwa osobę

- **Given** właścicielka na stronie listy po warsztatach
- **When** zmienia datę i czyści listę (po potwierdzeniu) albo usuwa osobę, która się wypisała
- **Then** zapisy ruszają od nowa z nową datą i 8 miejscami, albo licznik rośnie o jeden

#### Acceptance Criteria

- Kroki 9–10 w „Scenariusz pierwszej wersji”.

## Functional Requirements

### Strona uczestnika

- FR-001: Uczestnik może otworzyć stronę bez konta i zobaczyć nazwę, datę warsztatów i liczbę wolnych miejsc. Priority: must-have
- FR-002: Uczestnik może zapisać się, wpisując imię i e-mail; po zapisie widzi potwierdzenie. Priority: must-have
- FR-003: Strona odrzuca zapis tym samym e-mailem drugi raz, także zapisanym inaczej (wielkie litery, spacja na końcu), ze zrozumiałym komunikatem. Priority: must-have
- FR-004: Strona odrzuca zapis, gdy wszystkie osiem miejsc jest zajętych, także przy kliknięciach w tej samej chwili i na stronie otwartej wcześniej z nieaktualnym licznikiem; odrzucona osoba widzi aktualną liczbę wolnych miejsc. Priority: must-have
- FR-005: Liczba wolnych miejsc wylicza się z zapisów i odświeża się sama, bez udziału właścicielki. Priority: must-have
- FR-006: Uczestnik widzi wyłącznie liczbę wolnych miejsc, nigdy cudze imiona ani e-maile. Priority: must-have

### Strona listy właścicielki

- FR-007: Właścicielka może otworzyć listę zapisanych (imiona i e-maile) tajnym linkiem, tym samym na każdym telefonie, bez konta; bez linku albo z błędnym linkiem lista nic nie pokazuje. Priority: must-have
- FR-008: Właścicielka może zmienić datę warsztatów na stronie listy. Priority: must-have
- FR-009: Właścicielka może wyczyścić listę po warsztatach; bez jej potwierdzenia nic nie znika, a po wyczyszczeniu jest 8 wolnych miejsc i pusta lista. Priority: must-have
- FR-010: Właścicielka może usunąć z listy osobę, która się wypisała; zwolnione miejsce może zająć nowa osoba. Priority: must-have

### Ekrany i wygląd (z prototypu)

Ekrany, ich stany i wygląd pierwszej wersji bierze się z `context/foundation/prototyp/prototyp.html`, który zaakceptował właściciel (`prototyp.html sha256: 55dbd3fe8d3097ee6ae40fa74389e127f53513a4be577f80f2894954db767875`, zgodnie z `context/foundation/prototyp/akceptacja.md`). Pasek „Prototyp — dane zmyślone” i przyciski demonstracyjne nie należą do aplikacji.

- Strona uczestnika: nazwa „Warsztaty Glina”, data (np. „Sobota rano, sobota 20 grudnia, godz. 9:00”), duży licznik wolnych miejsc z opisem („wolne miejsca”), formularz Imię i E-mail z przyciskiem „Zapisz mnie”, komunikat o powodzeniu albo błędzie, stopka: „Widzisz tylko liczbę wolnych miejsc. Imiona i e-maile innych osób są prywatne.”
- Stany strony uczestnika: świeży licznik, po zapisie („Dziękujemy, jesteś zapisana/zapisany! Zostało N miejsc.”), błędy („Wpisz imię.”, „Wpisz poprawny adres e-mail.”, „Ten e-mail jest już zapisany na te warsztaty.”, „Niestety nie ma już wolnych miejsc.”), pełna lista (licznik 0 w kolorze błędu, „Wszystkie miejsca są zajęte.”, „Zapisy są zamknięte: wszystkie miejsca zajęte.”, przycisk zapisu wyłączony) i strona otwarta wcześniej z nieaktualnym „1 miejsce”, po której zapis kończy się odrzuceniem i odświeżonym licznikiem.
- Strona listy właścicielki: „Lista zapisanych”, informacja „Strona tylko dla Ciebie” z podpowiedzią, by zachować adres w zakładkach, „N z 8 miejsc zajętych”, lista osób (imię, e-mail, przycisk „Usuń”), stan pusty „Nikt jeszcze się nie zapisał.”, pole „Data warsztatów” z przyciskiem „Zmień datę”, przycisk „Wyczyść listę po warsztatach” z potwierdzeniem „Usunę wszystkich zapisanych (N). Tego nie da się cofnąć.” i wyborem „Tak, wyczyść” albo „Anuluj”, komunikaty po zmianie daty, usunięciu osoby i wyczyszczeniu listy.
- Wygląd: jasno i spokojnie, kolory gliny: tło `#f6efe6`, karty `#fffaf3`, glina `#b5654a`, ciemna glina `#8a4632`, brąz tekstu `#4a3428`, piasek `#e6d5c0`, zieleń potwierdzeń `#5d7a55`, czerwień błędów `#a63d2f`; wąska kolumna (do ok. 520 px), duże przyciski i pola czytelne na telefonie.

## Non-Functional Requirements

- Zapisy są trwałe: nie giną po zmianie telefonu właścicielki ani po ponownym uruchomieniu aplikacji.
- Limit ośmiu miejsc i unikalność e-maila obowiązują także przy kliknięciach w tej samej chwili.
- Imiona i e-maile zapisanych nie są widoczne dla nikogo poza właścicielką i nie wychodzą do innych usług bez jej zgody.
- Aplikacja działa w przeglądarce z internetem na telefonie 390×844 i na komputerze 1280×800, bez przewijania w poziomie.

## Business Logic

Liczba wolnych miejsc to osiem minus liczba zapisów, a zapis przez stronę jest przyjęty tylko wtedy, gdy zostało wolne miejsce i e-maila (bez względu na wielkość liter i spacje na końcu) nie ma jeszcze na liście.

Wejście: imię i e-mail wpisane przez uczestnika. Wynik: potwierdzenie i zmniejszony licznik albo odrzucenie z komunikatem. Uczestnik styka się z tym na stronie zapisów, właścicielka na liście, gdzie usunięcie osoby zwalnia miejsce, a wyczyszczenie listy po warsztatach przywraca 8 miejsc.

## Access Control

Dwie role, bez kont i logowania.

- Uczestnik: otwiera stronę zapisów, widzi datę i liczbę wolnych miejsc, zapisuje się; nie widzi nikogo innego.
- Właścicielka: otwiera listę tajnym linkiem, tym samym na każdym telefonie; widzi imiona i e-maile, zmienia datę, czyści listę (z potwierdzeniem) i usuwa osoby. Bez linku albo z błędnym linkiem lista nic nie pokazuje.

## Non-Goals

- Płatności: poza pierwszą wersją.
- Odwoływanie i wypisywanie się przez uczestników: właścicielka usuwa osobę sama.
- Kilka terminów, osobna strona na każdy termin i kalendarz z wieloma terminami: jeden termin naraz, żeby było prosto.
- E-maile z potwierdzeniem: poza pierwszą wersją, więc adres e-mail nie jest potwierdzany.
- Konta i logowanie uczestników: poza pierwszą wersją.
- Liczenie zapisów spoza strony (np. z Instagrama): limit dotyczy tylko zapisów przez stronę.

## Open Questions

None.
