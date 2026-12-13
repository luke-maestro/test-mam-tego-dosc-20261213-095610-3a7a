---
project: warsztaty-glina
researched_at: 2026-12-13
recommended_platform: Fly.io (aplikacja Next.js na jednej maszynie z trwałym dyskiem, podglądy gałęzi jako osobne aplikacje)
---

## Recommendation

**Run on Fly.io.**

Aplikacja to Next.js na Node.js 22 z bazą SQLite w jednym pliku (`better-sqlite3`), więc potrzebuje procesu, który działa cały czas, i dysku, który przetrwa restart. Fly.io daje maszynę z trwałym wolumenem, codzienne migawki dysku, podgląd każdej gałęzi jako osobną aplikację z własnym adresem (przez oficjalną akcję GitHub) i pełną obsługę z wiersza poleceń (wdrożenie, logi, wycofanie). Aplikację otwierają uczestnicy z internetu (publiczny adres) i właścicielka tajnym linkiem, więc serwer Factory z prywatnym adresem Tailscale odpada, a hosting bez trwałego dysku (Vercel: system plików tylko do odczytu plus `/tmp` na jedną instancję) wymagałby bazy w usłudze zewnętrznej, czyli wysłania imion i e-maili poza stronę, na co opis nie daje zgody.

Tryb lokalny: aplikacja uruchamia się i przechodzi polecenie sprawdzające lokalnie bez żadnych kont (plik SQLite na dysku komputera). Konta potrzebne przed szkieletem: żadne. Konta potrzebne dopiero do wdrożenia: Fly.io (plus karta płatnicza, patrz niżej). Repo na GitHubie już jest.

**Cost:** Fly.io ogłosiło 2026-11-23 plan Free: „$5 of usage every month, covering Machines, Postgres, Sprites, volumes, bandwidth and networking” (https://fly.io/changelog/introducing-the-free-plan.md), „enough for a hobby app on a shared-cpu-1x Machine, running all month”; po przekroczeniu 5 USD „you move to Pay As You Go and keep running. Nothing gets shut off”. Nagłówek dokumentacji (docs.fly.io) mówi inaczej: „$1 of credit to start, $5 of usage a month once you add a card”, więc przy najgorszym przypadku trzeba założyć, że konto wymaga karty. Dokładnych cen maszyny i wolumenu nie sprawdziłem w źródle (strona cennika nie była czytana); skala jest mała (jedna maszyna, wolumen 1 GB, kilkanaście osób na termin, poniżej 1 zapytania na sekundę), więc oczekiwany rachunek mieści się w 5 USD miesięcznie lub jest o kilka dolarów wyższy; podglądy gałęzi liczą się tylko, dopóki gałąź jest otwarta. Konta: jedno konto Fly.io z kartą, zakłada je człowiek przy wdrożeniu, nie przy starcie.

## Hosting criteria

- **podgląd gałęzi i kto go otworzy**: tak. Oficjalna akcja `superfly/fly-pr-review-apps` przy otwarciu, zmianie i zamknięciu pull requestu tworzy i usuwa osobną aplikację pod adresem `https://pr-<numer>-<właściciel>-<repo>.fly.dev`. Otwiera go robot Factory (testy Playwright) i właścicielka linkiem; strona dokumentacji nie mówi, czy adres jest publiczny, więc zakładam, że tak (najgorszy przypadek) · source: https://docs.fly.io/blueprints/review-apps-guide
- **ochrona podglądu i produkcji**: Fly nie ma wbudowanego hasła do aplikacji (nie znalazłem go w dokumentacji). Produkcja: lista właścicielki jest za tajnym linkiem z losowym kluczem z sekretu aplikacji, HTTPS wymuszony w `fly.toml`, aplikacja bez publicznych adresów IP możliwa tylko przez Flycast (nieużywana, bo uczestnicy muszą wejść z internetu). Podgląd jest publiczny, ale ma wyłącznie dane testowe, własny inny klucz listy i `noindex`; prawdziwe zapisy nigdy nie trafiają do podglądu · source: https://docs.fly.io/networking/flycast („If you have public IP addresses assigned to your app, then services in fly.toml are exposed to the public internet.”)
- **wersja produkcyjna zbudowana bez włączenia**: patrz niżej, osobny wiersz.
- **osobna baza podglądu**: tak, z konstrukcji: każdy podgląd to osobna aplikacja, a wolumen należy do jednej aplikacji i jednej maszyny („A volume belongs to one app”, „A volume can be attached to only one Machine”). Strona przewodnika podglądów nie opisuje wolumenu podglądu („will spin up a single application without other resources”), więc tworzenie wolumenu i danych testowych dla podglądu trzeba dopisać do workflow i sprawdzić w kawałku przygotowania wdrożenia (ryzyko niżej) · source: https://docs.fly.io/volumes/overview
- **darmowy zapas, gdy właścicielka odmówi płatnego planu**: częściowo. Plan Free daje 5 USD zużycia miesięcznie łącznie z wolumenami, bez wyłączania po przekroczeniu (przejście na płatność za zużycie); może wymagać karty (sprzeczne źródła). Gdyby karta była niedopuszczalna, drugim wyborem byłby Railway (plan Free: „$5 of free usage per month and no credit card”, ale 1 wolumen 0,5 GB na projekt, usługi mogą zasypiać, bez polecenia wycofania w CLI) · source: https://fly.io/changelog/introducing-the-free-plan.md oraz https://docs.railway.com/pricing/plans
- **production build without switching it on**: Fly nie ma wersji, którą można wgrać i obejrzeć pod własnym adresem bez włączenia. Jest tylko zbudowanie obrazu bez wdrożenia: `--build-only`. Weryfikacja przed scaleniem idzie więc przez podgląd gałęzi (osobna aplikacja), a po scaleniu przez wdrożenie produkcji z punktem zdrowia i wycofaniem · source: https://docs.fly.io/flyctl/deploy „Build but do not deploy” · refusal: not in the documentation · publish at once: `flyctl deploy --remote-only --ha=false` (uruchamiane z checkoutu commita {commit})

Inne miejsca, które odpadły: Vercel (system plików tylko do odczytu i `/tmp` per instancja, https://vercel.com/kb/guide/is-sqlite-supported-in-vercel), Render (dyski tylko w płatnych usługach, podglądy wymagają planu Pro, https://render.com/docs/preview-environments), serwer Factory (adres tylko w prywatnej sieci Tailscale, nie jest publiczny).

## Operational Story

- **Preview deploys**: pull request otwiera workflow z `superfly/fly-pr-review-apps`, który tworzy aplikację `pr-<numer>-<właściciel>-<repo>` z własnym wolumenem i danymi testowymi; robot Factory sprawdza scenariusz w Chromium (1280×800 i 390×844) pod jej adresem; zamknięcie pull requestu usuwa aplikację. Adres może otworzyć każdy, kto go zna, ale są tam tylko dane testowe.
- **Secrets**: klucz listy właścicielki (`LISTA_TOKEN`, losowy, co najmniej 32 znaki) żyje w sekretach aplikacji Fly (`fly secrets`) i, jako dostęp, w pliku poza repo; token wdrożenia Fly (`fly tokens create deploy`, ograniczony do jednej aplikacji) jest w sekretach GitHub (`FLY_API_TOKEN`). Czyta je tylko workflow i polecenie wczytujące z wejścia. Wymiana klucza listy: nowy sekret plus nowy link dla właścicielki.
- **Rollback**: `fly releases` pokazuje wersje, powrót to `fly deploy --image <obraz poprzedniej wersji> --ha=false` (flaga `--rollback` wymaga `--image`); około minuty. Migracje bazy nie cofają się same, więc przed zmianą układu bazy idzie migawka wolumenu. Polecenie bez parametrów, które cofa o jedną wersję, nie istnieje, więc pole `cofnięcie` jest `brak` i cofa agent z numerem wersji.
- **Approval**: człowiek: założenie konta Fly i karty, pierwsza publikacja, wymiana klucza listy, usunięcie wolumenu lub przywrócenie danych z migawki. Agent bez pytania: podgląd gałęzi, wdrożenie scalonego commita workflow, logi, wycofanie wersji kodu bez zmiany układu bazy.
- **Logs**: `fly logs -a warsztaty-glina` (tylko do odczytu), `fly status -a warsztaty-glina`, `fly releases -a warsztaty-glina`; dla podglądu `-a pr-<numer>-<właściciel>-<repo>`.

## Wdrożenie

Pola poniżej uzupełniają kroki przygotowania wdrożenia i dostępów; wartości po „(do napisania)” to pliki, których jeszcze nie ma w repo, a nazwy dostępów powstają na posiedzeniu dostępów. Fly nie wgrywa wersji bez włączenia pod własnym adresem, więc pól `wersja bez włączenia`, `adres wersji` i `włączenie` nie ma.

- workflow: .github/workflows/deploy.yml (do napisania)
- krok wdrożenia: Deploy to Fly.io
- narzędzia z sekretami: superfly/flyctl-actions/setup-flyctl
- sekret: gh secret set FLY_API_TOKEN < fly-deploy-token
- sekret: flyctl secrets import --app warsztaty-glina < lista-sekret-env
- cofnięcie: brak
- adres: https://warsztaty-glina.fly.dev (nazwa aplikacji może być zajęta; wtedy dopisek)
- punkt zdrowia: https://warsztaty-glina.fly.dev/api/health (do napisania)
- kopia: bash scripts/kopia-produkcji.sh (do napisania: tworzy migawkę wolumenu przez `fly volumes snapshots create`)
- przywrócenie: bash scripts/przywroc-produkcje.sh (do napisania: nowy wolumen z migawki przez `fly volumes create --snapshot-id`)
- przeniesienie: bash scripts/przenies-baze.sh (do napisania, idempotentne)
- porównanie: bash scripts/porownaj-baze.sh (do napisania)
- pliki migracji: migrations
- dokumentacja publikacji: https://docs.fly.io/flyctl/deploy „Build but do not deploy” (opis `--build-only`: zbudowanie obrazu bez wdrożenia; nie ma wersji do obejrzenia pod własnym adresem)
- odmowa wersji: not in the documentation
- publikacja od razu: flyctl deploy --remote-only --ha=false

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Wyciek tajnego linku listy (historia przeglądarki, logi, nagłówek Referer, przesłanie dalej) pokazuje imiona i e-maile obcym | M | H | Losowy klucz ≥32 znaki z sekretu; `Referrer-Policy: no-referrer`, `noindex`, brak klucza w logach aplikacji; wymiana klucza jednym sekretem i nowym linkiem |
| Wdrożenie tworzy drugą maszynę bez wolumenu (domyślnie `--ha` jest włączone) i część zapisów trafia do pustej bazy | M | H | Zawsze `--ha=false`, jedna maszyna z jednym wolumenem; sprawdzenie `fly status` po wdrożeniu |
| Utrata danych z wolumenu (jeden dysk na jednym serwerze; migawki domyślnie 5 dni) | L | H | Retencja migawek 30 dni, `kopia` przed każdą migracją, dokumentacja zaleca co najmniej dwa wolumeny („Always provision at least two volumes per app”); przy tej skali kopia plików przez `kopia` zamiast replikacji |
| Krótka przerwa przy każdym wdrożeniu (jedna maszyna z wolumenem nie ma wdrożenia bez przerwy) | H | L | Wdrożenia poza godzinami zapisów; punkt zdrowia po wdrożeniu |
| Rachunek powyżej 5 USD (Free przechodzi na płatność za zużycie, „Nothing gets shut off”), karta wymagana | M | M | Jedna maszyna shared-cpu-1x, wolumen 1 GB, podglądy zamykane z pull requestem i zatrzymywane przy bezczynności; sprawdzić zużycie na stronie rozliczeń po pierwszym miesiącu; cen nie sprawdziłem w źródle |
| Sprzeczne opisy planu Free (changelog: 5 USD; nagłówek dokumentacji: 1 USD, potem 5 USD po dodaniu karty) | M | L | Przy zakładaniu konta czytać aktualną stronę https://fly.io/pricing; założyć kartę |
| Podgląd gałęzi jest publiczny, a dokumentacja nie mówi o wolumenie podglądu | M | M | Tylko dane testowe i inny klucz listy; workflow tworzy wolumen i dane testowe jawnie; sprawdzić w kawałku przygotowania wdrożenia |
| Natywny moduł `better-sqlite3` nie buduje się w obrazie lub Next.js go nie dołącza (zależne od wersji Next i trybu `standalone`) | M | M | Obraz na `node:22` z narzędziami do kompilacji, `serverExternalPackages` zgodnie z wersją Next z `package.json` po szkielecie; wersje sprawdzić w kroku szkieletu przed napisaniem `Dockerfile` |
| Zmiana wersji `flyctl` (flagi `--ha`, `--rollback`, `--build-only` opisane wg dokumentacji z 2026-12-13) | L | M | Przypiąć wersję `flyctl` w workflow; sprawdzić `flyctl deploy --help` w kawałku wdrożenia |
| Brak polecenia cofnięcia o jedną wersję bez parametrów | M | L | Cofnięcie przez `fly deploy --image` z numerem z `fly releases`; pole `cofnięcie` zostaje `brak` |
| Prywatne dane (imiona, e-maile) w publicznym repo przez pomyłkę | L | H | Baza i klucze tylko poza repo (`.gitignore`, skaner sekretów w zabezpieczeniach projektu) |

## Getting Started

1. Po szkielecie ustalić wersję Next.js z `package.json` i sprawdzić w jej dokumentacji, jak zbudować tryb `standalone` z natywnym `better-sqlite3`; napisać `Dockerfile` (Node.js 22) i `fly.toml` z jedną maszyną, `[[mounts]]` na `/data`, `force_https = true`, `auto_stop_machines` dla podglądów, plik bazy w `/data`.
2. Zainstalować `flyctl` w kawałku wdrożenia (bez roota, do konta użytkownika) i sprawdzić `flyctl deploy --help` pod kątem `--ha`, `--build-only`, `--image` w zainstalowanej wersji; nie uruchamiać jeszcze niczego na koncie.
3. Na posiedzeniu dostępów człowiek zakłada konto Fly.io i wystawia token wdrożenia ograniczony do aplikacji (`fly tokens create deploy`), a Factory zapisuje go jako sekret GitHub (`FLY_API_TOKEN`); osobno ustawia `LISTA_TOKEN` w sekretach aplikacji.
4. Pierwsze wdrożenie: `flyctl apps create warsztaty-glina`, `flyctl volumes create dane --size 1 --region fra`, `flyctl deploy --remote-only --ha=false`; sprawdzić punkt zdrowia i adres.
5. Dodać workflow podglądu z `superfly/fly-pr-review-apps` (zdarzenia opened, reopened, synchronize, closed) tworzący wolumen i dane testowe podglądu, oraz workflow wdrożenia po scaleniu do `main`.

## Sprawy odłożone

- Audyt zależności i przegląd zabezpieczeń tajnego linku nie są możliwe przed szkieletem (nie ma jeszcze kodu ani zależności); wpis w rejestrze ograniczeń D-001 z terminem „przed produkcją”.
- Wolumen i dane testowe podglądu gałęzi, polecenia `kopia`, `przywrócenie`, `przeniesienie`, `porównanie` i punkt zdrowia: do napisania w kawałku przygotowania wdrożenia (pola w `## Wdrożenie`).

## Polecenia na serwerze

- brak
