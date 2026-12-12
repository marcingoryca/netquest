/* Moduł 04 — PowerShell dla sieci */
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm04-l1',
            module: 'm04',
            title: 'Połączenia i porty bez tabelki',
            summary: 'Get-NetTCPConnection, stany gniazd i proces, który naprawdę nasłuchuje.',
            lead: 'netstat nadal działa, ale PowerShell daje obiekty: możesz filtrować po porcie, adresie i procesie. To zmienia żmudne szukanie w tabeli w jedno polecenie.',
            level: 'advanced',
            minutes: 15,
            objectives: [
                'Wylistować nasłuchujące porty TCP i UDP',
                'Odczytać stany połączeń i ich znaczenie',
                'Powiązać port z procesem i ścieżką pliku',
                'Znaleźć nieznaną usługę nasłuchującą w sieci'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Gniazdo ma stan',
                    html: '<p>Połączenie TCP przechodzi przez stany. <strong>LISTENING</strong> oznacza, że usługa czeka na połączenia. <strong>ESTABLISHED</strong> to aktywna rozmowa. <strong>TIME_WAIT</strong> pojawia się po zamknięciu i jest normalny — chroni przed spóźnionymi pakietami. <strong>CLOSE_WAIT</strong> oznacza, że druga strona zamknęła połączenie, a nasza aplikacja jeszcze tego nie zrobiła; długo utrzymujący się CLOSE_WAIT często wskazuje na błąd w programie.</p>' +
                        '<p>UDP nie ma stanów połączenia. <code>Get-NetUDPEndpoint</code> pokaże tylko lokalny adres i port oraz proces, który go zajął.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Get-NetTCPConnection -State Listen | Sort-Object LocalPort | Select-Object -First 8 LocalAddress, LocalPort, OwningProcess',
                            out: 'LocalAddress LocalPort OwningProcess\n------------ --------- -------------\n0.0.0.0              135          1024\n0.0.0.0              445             4\n0.0.0.0             3389          1880\n0.0.0.0             5040          7216\n127.0.0.1           3000         14532\n127.0.0.1          27017          9124\n::                   443          2216\n::                   5939         19876'
                        },
                        {
                            cmd: 'Get-Process -Id 14532 | Select-Object Id, ProcessName, Path',
                            out: '   Id ProcessName Path\n   -- ----------- ----\n14532 node        C:\\Program Files\\nodejs\\node.exe'
                        }
                    ],
                    note: '0.0.0.0 oznacza „wszystkie interfejsy IPv4”, a :: „wszystkie interfejsy IPv6”. Adres 127.0.0.1 ogranicza usługę wyłącznie do tego komputera — z telefonu w tej samej sieci się nie połączysz.'
                },
                {
                    kind: 'table',
                    title: 'Stany, które warto rozpoznać',
                    head: ['Stan', 'Znaczenie', 'Kiedy się martwić'],
                    rows: [
                        ['LISTENING', 'Usługa czeka na połączenia', 'Nieznany port na 0.0.0.0'],
                        ['ESTABLISHED', 'Aktywne połączenie', 'Połączenia do nieznanych adresów'],
                        ['TIME_WAIT', 'Po zamknięciu, wygasa ~2 minuty', 'Zwykle normalne'],
                        ['CLOSE_WAIT', 'Druga strona zamknęła, aplikacja nie', 'Utrzymuje się długo = błąd aplikacji'],
                        ['SYN_SENT', 'Próba nawiązania połączenia', 'Długo = brak odpowiedzi / firewall'],
                        ['FIN_WAIT_1/2', 'Zamykanie połączenia', 'Krótko — normalne'],
                        ['Bound', 'Port UDP zajęty', 'Nieznany proces na publicznym interfejsie']
                    ]
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'netstat -ano | findstr LISTENING',
                            out: '  TCP    0.0.0.0:135            0.0.0.0:0              LISTENING       1024\n  TCP    0.0.0.0:445            0.0.0.0:0              LISTENING       4\n  TCP    0.0.0.0:3389           0.0.0.0:0              LISTENING       1880\n  TCP    127.0.0.1:3000         0.0.0.0:0              LISTENING       14532'
                        }
                    ],
                    note: 'PID 4 to proces System — port 445 (SMB) jest obsługiwany przez jądro. Nie „zabijaj” PID 4. Do zatrzymania usługi użyj jej menedżera lub Disable-WindowsOptionalFeature.'
                },
                {
                    kind: 'callout',
                    tone: 'tip',
                    title: 'Filtruj po procesie, nie po porcie',
                    html: '<p>Jeśli wiesz, że podejrzany proces to <code>node</code>, użyj <code>Get-Process node | Select-Object Id</code>, a potem <code>Get-NetTCPConnection -OwningProcess &lt;PID&gt;</code>. W drugą stronę: mając port, znajdź PID, potem proces i ścieżkę. Dopiero ścieżka i podpis cyfrowy mówią, czym proces naprawdę jest.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: nieznany port 8080 na wszystkich interfejsach',
                    os: 'powershell',
                    intro: '<p>Firewall zgłasza ruch przychodzący na port 8080, a Ty nie wiesz, co go otworzyło. Jak przeprowadzić śledztwo?</p>',
                    steps: [
                        'Znajdź gniazdo: <code>Get-NetTCPConnection -LocalPort 8080 -State Listen</code>. Zwróć uwagę na LocalAddress i OwningProcess.',
                        'Sprawdź proces: <code>Get-Process -Id &lt;PID&gt; | Format-List Id, ProcessName, Path, Company</code>.',
                        'Sprawdź podpis pliku: <code>Get-AuthenticodeSignature "C:\\ścieżka\\plik.exe"</code>. Status Valid i znany wydawca to dobry sygnał, ale nie gwarancja.',
                        'Sprawdź, czy usługa jest zainstalowana: <code>Get-CimInstance Win32_Service | Where-Object ProcessId -eq &lt;PID&gt;</code>.',
                        'Jeśli proces jest nieznany, zablokuj ruch regułą firewalla i przeskanuj plik. Nie wyłączaj firewalla „żeby sprawdzić”.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> port to tylko objaw. Pełny łańcuch dowodowy to port → PID → proces → ścieżka → podpis → usługa. Dopiero ten zestaw pozwala bezpiecznie zdecydować, czy coś zostawić, czy usunąć.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Umiem wylistować porty TCP i UDP.',
                        'Rozróżniam LISTENING, ESTABLISHED i CLOSE_WAIT.',
                        'Potrafię przejść od portu do procesu i ścieżki.',
                        'Wiem, co oznacza nasłuch na 0.0.0.0 i 127.0.0.1.'
                    ]
                }
            ]
        },
        {
            id: 'm04-l2',
            module: 'm04',
            title: 'Test-NetConnection i skan portów',
            summary: 'Sprawdź usługę, nie tylko hosta. Zbuduj prosty skaner w PowerShellu.',
            lead: 'Ping sprawdza hosta. Test-NetConnection sprawdza konkretną usługę. To różnica, która ratuje godziny, gdy serwer odpowiada, ale aplikacja nie.',
            level: 'advanced',
            minutes: 15,
            objectives: [
                'Użyć Test-NetConnection do testu portu',
                'Odczytać TcpTestSucceeded i adres źródłowy',
                'Zbudować pętlę sprawdzającą kilka portów',
                'Wieć, kiedy skanowanie jest legalne i bezpieczne'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Jedno polecenie, trzy odpowiedzi',
                    html: '<p><code>Test-NetConnection</code> domyślnie wykonuje ping, rozwiązuje nazwę i próbuje połączyć się z portem 80. Z <code>-Port</code> sprawdza konkretną usługę. Z <code>-InformationLevel Quiet</code> zwraca tylko <code>True</code> lub <code>False</code> — idealne do skryptów.</p>' +
                        '<p>Wynik <code>TcpTestSucceeded : True</code> oznacza, że trójstopniowe uzgadnianie TCP zakończyło się sukcesem. Nie oznacza, że aplikacja odpowie poprawnie — tylko że nasłuchuje i akceptuje połączenia.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Test-NetConnection 192.168.1.10 -Port 443 -InformationLevel Detailed',
                            out: 'ComputerName            : 192.168.1.10\nRemoteAddress           : 192.168.1.10\nRemotePort              : 443\nNameResolutionResults   : 192.168.1.10\nMatchingIPsecRules      :\nNetworkIsolationContext : Private Network\nInterfaceAlias          : Wi-Fi\nSourceAddress           : 192.168.1.42\nNetRoute (NextHop)      : 192.168.1.10\nTcpTestSucceeded        : True'
                        },
                        {
                            cmd: 'Test-NetConnection 192.168.1.10 -Port 8080 -InformationLevel Quiet',
                            out: 'False'
                        }
                    ],
                    note: '„False” nie mówi, dlaczego port nie odpowiada. Może nie nasłuchiwać, może blokować go firewall, może być zła trasa. Kolejny krok to sprawdzenie hosta i reguł.'
                },
                {
                    kind: 'prose',
                    title: 'Pętla po portach',
                    html: '<p>Do sprawdzenia kilku portów wystarczy <code>ForEach-Object</code>. Poniższy przykład testuje typowy zestaw usług na jednym hoście. Uruchamiaj go tylko wobec urządzeń, do których masz prawo — skanowanie cudzych sieci może być nielegalne.</p>' +
                        '<ul>' +
                        '<li><code>$target = "192.168.1.10"</code> — ustaw własny host lub urządzenie w laboratorium.</li>' +
                        '<li><code>22, 80, 443, 445, 3389 | ForEach-Object { ... }</code> — lista portów.</li>' +
                        '<li><code>Test-NetConnection $target -Port $_ -InformationLevel Quiet -WarningAction SilentlyContinue</code> — test pojedynczego portu.</li>' +
                        '<li>Wynik <code>True</code> oznacza nasłuch; <code>False</code> — brak odpowiedzi.</li>' +
                        '</ul>' +
                        '<p>Test-NetConnection jest dość wolny przy wielu portach, bo czeka na timeout. Do większych skanów użyj <code>nmap</code> (moduł 08) albo równoległego <code>ForEach-Object -Parallel</code> w PowerShell 7.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell 7',
                    entries: [
                        {
                            cmd: '22,80,443,445,3389 | ForEach-Object -Parallel { if (Test-NetConnection 192.168.1.10 -Port $_ -InformationLevel Quiet -WarningAction SilentlyContinue) { "PORT $_ OTWARTY" } } -ThrottleLimit 10',
                            out: 'PORT 443 OTWARTY\nPORT 22 OTWARTY'
                        }
                    ],
                    note: 'Kolejność wyników może się różnić — zadania kończą się w różnym czasie. Przy PowerShell 5.1 użyj zwykłej pętli; będzie wolniej, ale bez -Parallel.'
                },
                {
                    kind: 'callout',
                    tone: 'danger',
                    title: 'Granica prawna i etyczna',
                    html: '<p>Skanowanie portów we własnej sieci i na własnych urządzeniach jest normalną diagnostyką. Skanowanie cudzej infrastruktury bez zgody może naruszać prawo i regulaminy. W firmie potrzebujesz zgody właściciela sieci. To nie jest przesada — to warunek odpowiedzialnej pracy.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: usługa działa lokalnie, nie działa z innego komputera',
                    os: 'powershell',
                    intro: '<p>Na serwerze aplikacja odpowiada pod <code>localhost:8080</code>, ale z laptopa w tej samej sieci nie można się połączyć. Gdzie szukać przyczyny?</p>',
                    steps: [
                        'Na serwerze sprawdź, czy usługa nasłuchuje na właściwym interfejsie: <code>Get-NetTCPConnection -LocalPort 8080 -State Listen</code>. Adres 127.0.0.1 oznacza, że tylko localhost ją widzi.',
                        'Z laptopa sprawdź łączność z hostem: <code>ping 192.168.1.10</code>, a potem port: <code>Test-NetConnection 192.168.1.10 -Port 8080</code>.',
                        'Jeśli ping działa, a port nie, sprawdź firewall na serwerze: <code>Get-NetFirewallRule -Enabled True -Direction Inbound</code> i reguły dla portu 8080.',
                        'Sprawdź, czy usługa nie jest związana wyłącznie z IPv6 lub localhost. Zmiana bind address w konfiguracji aplikacji to często właściwe rozwiązanie.',
                        'Sprawdź, czy oba urządzenia są w tej samej podsieci i czy router nie izoluje klientów (AP isolation w Wi-Fi).'
                    ],
                    outro: '<p><strong>Wniosek:</strong> „działa lokalnie” testuje aplikację, nie sieć. Dopiero test z innego hosta sprawdza binding, firewall i trasę. Zaczynaj od nasłuchu, nie od wyłączania firewalla.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Umiem przetestować konkretny port TCP.',
                        'Rozumiem, co oznacza TcpTestSucceeded.',
                        'Potrafię zbudować pętlę po liście portów.',
                        'Wiem, kiedy skanowanie jest dozwolone.'
                    ]
                }
            ]
        },
        {
            id: 'm04-l3',
            module: 'm04',
            title: 'HTTP z terminala: curl i Invoke-WebRequest',
            summary: 'Statusy, nagłówki, przekierowania i diagnoza certyfikatów.',
            lead: 'Przeglądarka ukrywa większość szczegółów. Terminal pokazuje kod odpowiedzi, nagłówki i łańcuch przekierowań — czyli dokładnie to, czego potrzebujesz, gdy „strona nie działa”.',
            level: 'advanced',
            minutes: 15,
            objectives: [
                'Pobrać nagłówki odpowiedzi HTTP',
                'Odczytać kody statusu i przekierowania',
                'Sprawdzić certyfikat TLS z terminala',
                'Odseparować problem aplikacji od problemu sieci'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Najpierw nagłówki, potem treść',
                    html: '<p><code>curl.exe</code> jest dostępny w Windows 10/11 domyślnie. <code>-I</code> wysyła żądanie HEAD i pokazuje tylko nagłówki, <code>-L</code> podąża za przekierowaniami, <code>-v</code> pokazuje szczegóły połączenia i TLS. W PowerShellu <code>Invoke-WebRequest</code> zwraca obiekt z kodem statusu i nagłówkami.</p>' +
                        '<p>Jeśli strona „nie działa”, pierwsze pytanie brzmi: czy serwer w ogóle odpowiedział? Kod 200, 301, 404 i 500 to zupełnie różne światy. Brak odpowiedzi to problem sieci lub TLS, nie HTML.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe (curl.exe)',
                    entries: [
                        {
                            cmd: 'curl.exe -I https://example.com',
                            out: 'HTTP/1.1 200 OK\nContent-Type: text/html; charset=UTF-8\nContent-Length: 1256\nConnection: keep-alive\nCache-Control: max-age=86000\nDate: Thu, 10 Dec 2026 19:42:10 GMT'
                        },
                        {
                            cmd: 'curl.exe -I http://example.com',
                            out: 'HTTP/1.1 301 Moved Permanently\nLocation: https://example.com/\nContent-Type: text/html\nContent-Length: 162\nConnection: keep-alive'
                        }
                    ],
                    note: 'Kod 301 to przekierowanie na HTTPS. Przeglądarka podąży za nim automatycznie, curl bez -L pokaże tylko pierwszy krok. Do diagnozy przekierowań używaj -L i -v.'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Invoke-WebRequest -Uri https://example.com -Method Head -UseBasicParsing | Select-Object StatusCode, StatusDescription, Headers',
                            out: 'StatusCode StatusDescription Headers\n---------- ----------------- -------\n       200 OK                {[Content-Type, text/html; charset=UTF-8], [Content-Length, 1256], ...}'
                        },
                        {
                            cmd: 'curl.exe -v https://example.com -o NUL',
                            out: '*   Trying 93.184.216.34:443...\n* Connected to example.com (93.184.216.34) port 443\n* schannel: SSL/TLS connection with example.com port 443 (step 1/3)\n* schannel: checking server certificate revocation\n* schannel: SSL/TLS handshake complete\n* SSL certificate verify ok.\n> HEAD / HTTP/1.1\n< HTTP/1.1 200 OK'
                        }
                    ],
                    note: 'W PowerShell 5.1 dodaj -UseBasicParsing, jeśli nie masz Internet Explorera. W PowerShell 7 parametr nie jest potrzebny. curl.exe w Windows korzysta z Schannel, więc komunikat może się różnić od linuksowego OpenSSL.'
                },
                {
                    kind: 'table',
                    title: 'Kody, które trzeba rozpoznać',
                    head: ['Kod', 'Znaczenie', 'Typowa przyczyna'],
                    rows: [
                        ['200', 'OK', 'Wszystko działa'],
                        ['301 / 302', 'Przekierowanie', 'HTTP → HTTPS, zmiana domeny'],
                        ['304', 'Not Modified', 'Cache przeglądarki'],
                        ['400', 'Bad Request', 'Zły nagłówek lub żądanie'],
                        ['401', 'Unauthorized', 'Brak lub złe uwierzytelnienie'],
                        ['403', 'Forbidden', 'Brak uprawnień, blokada WAF'],
                        ['404', 'Not Found', 'Zła ścieżka lub brak zasobu'],
                        ['429', 'Too Many Requests', 'Rate limiting'],
                        ['500', 'Internal Server Error', 'Błąd aplikacji'],
                        ['502 / 503', 'Bad Gateway / Unavailable', 'Proxy, przeciążenie, restart'],
                        ['504', 'Gateway Timeout', 'Backend nie odpowiedział na czas']
                    ],
                    note: 'Kod 4xx zwykle oznacza problem z żądaniem lub uprawnieniami. 5xx to strona serwera. Brak jakiegokolwiek kodu to warstwa niższa: DNS, TCP, TLS lub firewall.'
                },
                {
                    kind: 'callout',
                    tone: 'tip',
                    title: 'Mierz czas, nie tylko status',
                    html: '<p><code>curl.exe -w "DNS: %{time_namelookup}s, TCP: %{time_connect}s, TLS: %{time_appconnect}s, Total: %{time_total}s" -o NUL -s https://example.com</code> pokazuje, na którym etapie ucieka czas. Wysokie <code>time_namelookup</code> to DNS. Wysokie <code>time_connect</code> to sieć lub firewall. Wysokie <code>time_appconnect</code> to TLS. Wysokie <code>time_total</code> przy niskich pozostałych to serwer aplikacji.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: błąd certyfikatu tylko na jednym komputerze',
                    os: 'powershell',
                    intro: '<p>Na większości komputerów strona otwiera się poprawnie, ale na jednym przeglądarka zgłasza błąd certyfikatu. Jak ustalić, czy problem jest w komputerze, czy w certyfikacie?</p>',
                    steps: [
                        'Sprawdź datę i godzinę: <code>Get-Date</code>. Błędny czas to najczęstsza przyczyna „wygasłego” certyfikatu.',
                        'Sprawdź certyfikat z terminala: <code>curl.exe -v https://strona.pl -o NUL</code>. Szukaj informacji o łańcuchu, nazwie i dacie ważności.',
                        'Sprawdź, czy komputer nie ma zainstalowanego nietypowego certyfikatu root lub proxy. Narzędzia firmowe często przechwytują TLS.',
                        'Porównaj odcisk certyfikatu z innym komputerem: <code>openssl s_client -connect strona.pl:443 -servername strona.pl</code> (jeśli masz openssl) lub szczegóły w przeglądarce.',
                        'Jeśli certyfikat jest poprawny na innych urządzeniach, wyczyść stan TLS/przeglądarki i sprawdź magazyn certyfikatów. Nie klikaj „kontynuuj mimo to” bez zrozumienia przyczyny.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> błąd certyfikatu to problem zaufania, nie z łącznością. Terminal pokazuje, czy certyfikat jest ważny, czy tylko ten komputer mu nie ufa. To dwa różne problemy i dwa różne rozwiązania.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Umiem pobrać nagłówki HTTP przez curl.exe i Invoke-WebRequest.',
                        'Rozpoznaję kody 2xx, 3xx, 4xx i 5xx.',
                        'Wiem, że brak kodu oznacza problem niższej warstwy.',
                        'Potrafię sprawdzić certyfikat i czas systemowy.'
                    ]
                }
            ]
        }
    ]);
})(window.NETQUEST);
