# Limitations

## D-001 Ograniczenie: audyt zależności i zabezpieczenie tajnego linku listy przed produkcją
- Co odłożone: nie ma jeszcze kodu ani zależności, więc nie sprawdzono luk w zależnościach (Next.js, better-sqlite3) ani zabezpieczeń tajnego linku listy (długi losowy klucz z sekretu, brak klucza w logach, nagłówki bez przekazywania adresu dalej, brak indeksowania); podgląd gałęzi na hostingu jest publiczny, więc musi mieć tylko dane testowe i inny klucz listy. Skutek: bez tego imiona i e-maile zapisanych mogłyby wyjść do obcych.
- Kategoria: A
- Termin: przed produkcją
- Status: obowiązuje
