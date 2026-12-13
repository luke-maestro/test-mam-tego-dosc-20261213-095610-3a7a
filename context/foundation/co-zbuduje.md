# Co zbuduję: Warsztaty Glina

**Problem.** „Dziś zapisy zbieram w wiadomościach na Instagramie i przepisuję je do zeszytu, a dwa razy zapisałam dziewiątą osobę, bo zgubiłam wiadomość.” Formularz Google nie pokazuje osobom, ile miejsc zostało.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Dziewiąta osoba zapisana dwa razy | Zapisy żyją w wiadomościach i w zeszycie, więc nic nie pilnuje limitu ośmiu miejsc, a przepisanie ręczne gubi wiadomości | „dwa razy zapisałam dziewiątą osobę, bo zgubiłam wiadomość” | krok 4 i krok 5: limit ośmiu miejsc sprawdza sam zapis, a nie ręczna lista |
| Osoby nie wiedzą, ile miejsc zostało | Formularz Google nie pokazuje liczby wolnych miejsc, a ręczny wpis w opisie wymaga pamięci właścicielki | „Próbowałam formularza Google, ale nie pokazuje osobom, ile miejsc zostało.” | krok 1 i krok 2: licznik wylicza się z zapisów, a nie z ręcznego wpisu |
| Zapis mógłby zginąć po zmianie telefonu | Zapisy trzymane na urządzeniu właścicielki (zeszyt, notatki, wiadomości) giną razem z nim | „zapis nie może zginąć po zmianie mojego telefonu” | krok 8: zapisy leżą w bazie na serwerze, a nie na telefonie |
| Lista zapisanych mogłaby być widoczna dla innych | Strona, którą otwierają wszyscy, nie odróżnia właścicielki od uczestnika | „Lista zapisanych ma być tylko dla mnie” | krok 6 i krok 7: lista jest za tajnym linkiem |
| Jak właścicielka ma wejść do listy bez konta | niewiadoma: czy lepsze jest hasło, czy tajny link na jej telefonie, i jak wchodzi na nowym telefonie | niewiadoma: czy lepsze jest hasło, czy tajny link na jej telefonie, i jak wchodzi na nowym telefonie | krok 7 i krok 8: tajny link, ten sam na każdym telefonie |
| Jak właścicielka zmienia datę, czyści listę i usuwa osobę bez konta i terminala | niewiadoma: gdzie to robi i czy coś chroni przed przypadkowym wyczyszczeniem (robi to 10–12 razy w roku) | niewiadoma: gdzie właścicielka zmienia datę, czyści listę i usuwa osobę i jak chroni się to przed pomyłką | krok 9 i krok 10: na stronie listy, z potwierdzeniem przed wyczyszczeniem |
| Zapis spoza strony i nieprawdziwy e-mail | Zapisy z Instagrama strona nie liczy, a bez potwierdzenia e-mailem (poza zakresem) ktoś może wpisać cudzy albo fałszywy adres | „wysyłanie e-maili z potwierdzeniem” poza pierwszą wersją | nie zbuduję, bo limit liczy tylko zapisy przez stronę, a e-maile z potwierdzeniem są poza pierwszą wersją |

**Przykład.**
1. Uczestniczka otwiera stronę.
   - Sprawdzenie: widzi datę i 8 wolnych miejsc, bez imion i e-maili.
2. Wpisuje imię i e-mail i zapisuje się.
   - Sprawdzenie: widzi potwierdzenie, licznik pokazuje 7.
3. Zapisuje się drugi raz tym samym e-mailem (także wielkimi literami).
   - Sprawdzenie: odrzucenie z komunikatem, licznik 7, jeden wpis.
4. Przy jednym wolnym miejscu dwie osoby klikają „zapisz” naraz.
   - Sprawdzenie: zapisze się jedna, licznik 0, osiem wpisów.
5. Osoba ze starą stroną („1 miejsce”) klika „zapisz” po zapełnieniu.
   - Sprawdzenie: odrzucenie, jej strona pokazuje 0.
6. Dziewiąta osoba wchodzi na stronę.
   - Sprawdzenie: nie zapisze się, nie widzi cudzych danych; lista bez linku nic nie pokazuje.
7. Właścicielka otwiera listę tajnym linkiem.
   - Sprawdzenie: widzi osiem osób; błędny link się nie otwiera.
8. Zmienia telefon i otwiera listę tym samym linkiem.
   - Sprawdzenie: osiem zapisów jest, także po restarcie serwera.
9. Po warsztatach zmienia datę i czyści listę.
   - Sprawdzenie: bez potwierdzenia nic nie znika; potem nowa data, 8 miejsc, pusta lista.
10. Usuwa osobę, która się wypisała.
   - Sprawdzenie: licznik rośnie o jeden.

**Po co w strategii.** Zapisy nie giną, limit ośmiu nie zostanie przekroczony. Nie może zepsuć prywatności listy.

**Istniejące dane.** brak danych.

**Czy warto to budować.** Tak: realny ból.
- Wykonalność: niskie — jedna tabela, limit pilnuje baza.

**Czego nie zbuduję.**
- Płatności, odwoływanie przez uczestników, kilka terminów, e-maile z potwierdzeniem, konta: „płatności, odwoływanie zapisów przez uczestników, kilka terminów, wysyłanie e-maili z potwierdzeniem i konta” — poza wersją.
- Wypisywanie się przez uczestników: „usunę go sama” — usuwa właścicielka.

**Czego nie wiem.**
- Jak właścicielka ma wejść do listy bez konta — tajny link, ten sam na każdym telefonie (dodałem).
- Jak właścicielka zmienia datę, czyści listę i usuwa osobę bez konta i terminala — na stronie listy, wyczyszczenie z potwierdzeniem (dodałem, bo pomyłka kasuje).

**Granice.** Zainstaluję Node.js bez administratora; hosting wybierze krok infrastruktury; dane zostają w bazie.

**Kogo dotyczy.** Uczestnicy i właścicielka. Problem u użytkownika: tak — „dwa razy zapisałam dziewiątą osobę, bo zgubiłam wiadomość”. Gdzie zmiana nie działa: plik — nie działa, bo baza; baza lokalna — nie działa, bo zapis nie może zginąć z telefonem; baza w usłudze zewnętrznej — nie działa, bo dane wyszłyby poza stronę; komputer właściciela — nie działa, bo telefon; serwer — działa; hosting — działa; sklep — nie działa, bo strona; strona — działa; terminal — nie działa, bo bez terminala; rozszerzenie przeglądarki — nie działa, bo strona; nowa — działa; przejęta — nie działa, bo nowa; laboratorium — nie działa, bo aplikacja.

**Ograniczenia.**
- Tylko przeglądarka z internetem.

**W czym zbuduję i co zainstaluję.** Node.js 22, TypeScript, Express, SQLite, kolory gliny, testy Vitest i Playwright; zainstaluję: Node.js 22, npm, Playwright (bez administratora).

**Potrzebne zgody.**
- publiczne repo https://github.com/luke-maestro/test-mam-tego-dosc-20261213-095610-3a7a i wysyłka kodu na końcu startu
- domyślne zabezpieczenia projektu
