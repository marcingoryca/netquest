FULL AI GENERATED PLATFORM at the moment!

Use with extreme caution and at own risk

Now in Polish only

# NetQuest

**Praktyczna akademia sieci w przeglądarce** — od pierwszego `ping` do analizy pakietów i konfiguracji routera Cisco. 12 modułów, 40 lekcji, 45 scenariuszy z rozwiązaniami i 140 poleceń w ściągawce. Windows na pierwszym miejscu, obok Linux i Cisco IOS.

Bez budowania, bez backendu, bez konta i bez zewnętrznych bibliotek. Cała aplikacja to statyczne HTML, CSS i JavaScript, więc działa również po otwarciu `index.html` bezpośrednio z dysku.

## Co jest w środku

- **Ścieżka nauki od zera do ninja** — fundamenty sieci, Windows, diagnostyka, PowerShell, DNS, DHCP/NAT, Wi-Fi i warstwa 2, firewall, Linux, Cisco IOS, IPv6 oraz zaawansowane śledztwa.
- **Teoria z rozwiązaniami, bez sprawdzania komend** — brak quizów i walidacji wpisywanych poleceń. Scenariusze mają rozwijane rozwiązania krok po kroku, więc można najpierw spróbować samodzielnie.
- **Prawdziwe przykłady terminala** — polecenia i realistyczne wyniki dla `cmd.exe`, PowerShell, bash i IOS, z przyciskiem kopiowania.
- **Ściągawka 140 poleceń** — filtrowanie po systemie i frazie, grupy tematyczne, kopiowanie jednym kliknięciem.
- **Postęp lokalny** — ukończone lekcje, checklisty i motyw zapisywane w `localStorage` (`netquest:v1`). Nic nie jest wysyłane na serwer.
- **Wyszukiwarka `Ctrl+K`** — przeszukuje tytuły, streszczenia, cele i treść lekcji.
- **Tryb ciemny i jasny**, widok pełnej ścieżki, spis treści lekcji, responsywny układ i style do druku.

## Wymagania

- Dowolna współczesna przeglądarka (Chrome, Edge, Firefox, Safari).
- Opcjonalnie Python 3 lub PHP, jeśli chcesz uruchomić lokalny serwer HTTP zamiast `file://`.
- Node.js 18+ tylko do walidacji treści (`node scripts/validate.js`).

## Uruchomienie

### Najprościej

Otwórz `index.html` w przeglądarce. Aplikacja nie używa `fetch` ani ES modules, więc działa z `file://`.

### Lokalny serwer (opcjonalnie)

```powershell
# PowerShell — domyślnie http://127.0.0.1:8130/
.\start.ps1

# inny port, bez otwierania przeglądarki
.\start.ps1 -Port 9000 -NoBrowser
```

```bat
:: cmd.exe
start.bat
start.bat 9000
```

Skrypty korzystają z Pythona (`py -3` lub `python`). Jeśli go nie ma, po prostu otwórz `index.html` ręcznie.

Ręcznie, bez skryptów:

```powershell
py -3 -m http.server 8130 --bind 127.0.0.1
```

## Struktura projektu

```text
netquest/
├─ index.html
├─ start.bat
├─ start.ps1
├─ assets/
│  ├─ css/
│  │  └─ app.css
│  └─ js/
│     ├─ icons.js          # ikony SVG i logo
│     ├─ data.js           # moduły, poziomy, helpery
│     ├─ content-01.js     # treść modułu 01
│     ├─ …
│     ├─ content-12.js     # treść modułu 12
│     ├─ cheatsheet.js     # dane ściągawki
│     ├─ store.js          # localStorage: postęp, checklisty, motyw
│     └─ app.js            # routing, widoki, wyszukiwarka, interakcje
└─ scripts/
   └─ validate.js         # walidacja schematu treści
```

Kolejność ładowania skryptów w `index.html` ma znaczenie: `data.js` musi być przed plikami treści, a `cheatsheet.js`, `store.js` i `app.js` na końcu.

## Jak dodać lub zmienić lekcję

Lekcje są zwykłymi obiektami JavaScriptu dopisywanymi przez `NQ.addLessons([...])` w plikach `content-NN.js`. Minimalny szkielet:

```js
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm01-l1',
            module: 'm01',
            title: 'Tytuł lekcji',
            summary: 'Jedno zdanie do listy i wyszukiwarki.',
            lead: 'Krótki akapit wprowadzający.',
            level: 'start',          // start | core | advanced | ninja
            minutes: 12,
            objectives: [
                'Co czytelnik będzie umieć po lekcji'
            ],
            blocks: [
                { kind: 'prose', title: 'Sekcja', html: '<p>Treść…</p>' }
            ]
        }
    ]);
})(window.NETQUEST);
```

### Rodzaje bloków

| `kind` | Wymagane pola | Przeznaczenie |
| --- | --- | --- |
| `prose` | `html` | Akapity, listy, pogrubienia. |
| `terminal` | `os`, `entries` | Polecenia i wyniki. `os`: `cmd`, `powershell`, `linux`, `ios`. |
| `table` | `head`, `rows` | Tabela porównawcza lub referencyjna. |
| `callout` | `tone`, `html` | Wyróżniona uwaga. `tone`: `info`, `tip`, `warn`, `danger`. |
| `solution` | `title`, `steps` | Rozwijane rozwiązanie scenariusza. Opcjonalnie `intro`, `outro`, `os`, `entries`. |
| `checklist` | `items` | Lista samooceny zapisywana lokalnie. |
| `cards` | `items` | Siatka małych kart `{ title, html }`. |

Blok terminala:

```js
{
    kind: 'terminal',
    os: 'cmd',
    title: 'Windows — cmd.exe',
    entries: [
        { cmd: 'ipconfig', out: 'Adres IPv4. . . : 192.168.1.42' }
    ],
    note: 'Komentarz pod terminalem.'
}
```

W bloku IOS możesz ustawić prompt konkretnego wpisu:

```js
{ prompt: 'R1(config)#', cmd: 'hostname R1', out: 'R1(config)#' }
```

Blok rozwiązania:

```js
{
    kind: 'solution',
    title: 'Scenariusz: brak internetu',
    os: 'cmd',
    intro: '<p>Opis sytuacji.</p>',
    steps: [
        'Sprawdź adres i bramę: <code>ipconfig /all</code>.',
        'Sprawdź łączność z bramą: <code>ping 192.168.1.1</code>.'
    ],
    entries: [
        { cmd: 'ping -n 4 192.168.1.1', out: '…' }
    ],
    outro: '<p><strong>Wniosek:</strong> …</p>'
}
```

### Zasady treści

- Identyfikatory lekcji mają postać `m01-l1` i muszą być unikalne — służą do postępu i wyszukiwarki.
- Jeden plik `content-NN.js` odpowiada modułowi `mNN` z `data.js`.
- Nie używaj dosłownych backticków ani `${` w polach tekstowych — całość jest osadzana w łańcuchach JS.
- W ścieżkach Windows podwajaj ukośniki: `C:\\Users\\ty`.
- Tekst w `html` jest wstawiany jako HTML. Escapuj `<`, `>` i `&`, jeśli mają być widoczne dosłownie.
- Przykłady dotyczące skanowania, przechwytywania ruchu i firewalli mają charakter edukacyjny. Nie skanuj cudzych sieci bez zgody.

## Ściągawka

`assets/js/cheatsheet.js` eksportuje tablicę grup:

```js
NQ.cheatsheet = [
    {
        title: 'Łączność i trasy',
        icon: 'route',
        items: [
            {
                cmd: 'ping 8.8.8.8',
                desc: 'Test łączności z adresem IP, bez udziału DNS.',
                os: 'both',          // windows | linux | ios | both
                tags: 'icmp lacznosc'
            }
        ]
    }
];
```

Pole `desc` może zawierać proste HTML. `tags` zasila wyszukiwanie obok `cmd` i `desc`.

## Walidacja treści

```powershell
node scripts/validate.js
```

Skrypt ładuje `data.js`, wszystkie pliki `content-*.js` i `cheatsheet.js` w piaskownicy Node `vm`, a następnie sprawdza:

- unikalność i format identyfikatorów lekcji,
- zgodność `module` z listą modułów i `level` z listą poziomów,
- wymagane pola lekcji i poprawność wszystkich typów bloków,
- długości wierszy tabel, systemy terminala, tony calloutów,
- kompletność ściągawki i liczbę poleceń.

Kod wyjścia `1` oznacza błędy; ostrzeżenia nie blokują walidacji.

## Skróty klawiszowe

| Skrót | Działanie |
| --- | --- |
| `Ctrl+K` / `Cmd+K` | Otwórz wyszukiwarkę |
| `Esc` | Zamknij wyszukiwarkę lub menu |
| `Ctrl+Shift+L` | Przełącz motyw (skrót aplikacji) |

## Postęp i dane

- Klucz `netquest:v1` w `localStorage` przechowuje ukończone lekcje, checklisty i motyw.
- „Reset postępu” w panelu usuwa tylko dane NetQuest.
- Tryb prywatny może czyścić dane po zamknięciu okna.
- Aplikacja nie wysyła żadnych danych i nie wymaga połączenia z internetem (poza samym otwarciem plików lokalnych).

## Licencja i zakres

Projekt edukacyjny. Przykłady konfiguracji Cisco IOS mają charakter poglądowy — przed wdrożeniem w produkcji sprawdź składnię dla swojego modelu i wersji IOS. Nazwy produktów należą do ich właścicieli.
