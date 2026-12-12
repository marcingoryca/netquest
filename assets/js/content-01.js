/* Moduł 01 — Fundamenty sieci */
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm01-l1',
            module: 'm01',
            title: 'Sieć w jednym zdaniu',
            summary: 'Pakiety, adresy i droga od kliknięcia do odpowiedzi serwera.',
            lead: 'Zanim wpiszesz pierwsze polecenie, zobacz, co naprawdę podróżuje między komputerami. Ta lekcja układa słownictwo, którym będziesz się posługiwać do końca kursu.',
            level: 'start',
            minutes: 12,
            objectives: [
                'Odróżnić sieć lokalną, WAN i internet',
                'Wyjaśnić rolę adresu IP, maski, bramy i DNS',
                'Prześledzić drogę pakietu od aplikacji do serwera',
                'Rozpoznać model klient–serwer w codziennych usługach'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Najkrótsza możliwa definicja',
                    html: '<p><strong>Sieć komputerowa to zbiór urządzeń, które wymieniają dane według wspólnych zasad.</strong> Nie chodzi o kable ani o Wi-Fi — te są tylko nośnikiem. Istotą jest umowa: jak zaadresować odbiorcę, jak podzielić dane i jak potwierdzić, że dotarły.</p>' +
                        '<p>Współczesne sieci dzielą dane na <strong>pakiety</strong>. Krótka wiadomość może zmieścić się w jednym pakiecie, ale strona internetowa, film czy aktualizacja systemu to tysiące mniejszych fragmentów. Każdy pakiet podróżuje osobno, a komputer odbiorcy układa je z powrotem w całość. Dzięki temu wiele urządzeń może korzystać z jednego łącza jednocześnie — pakiety po prostu się przeplatają.</p>' +
                        '<p>Skala ma znaczenie. <strong>LAN</strong> to sieć lokalna: dom, biuro, kawiarnia. <strong>WAN</strong> łączy sieci lokalne na większym obszarze — np. oddziały firmy albo dostawcę internetu z klientami. <strong>Internet</strong> to sieć sieci: ogromny zbiór połączonych LAN-ów i WAN-ów, które używają wspólnego protokołu IP.</p>'
                },
                {
                    kind: 'table',
                    title: 'Cztery pojęcia, które musisz rozumieć',
                    head: ['Pojęcie', 'Co robi', 'Dobra analogia'],
                    rows: [
                        ['<strong>Adres IP</strong>', 'Identyfikuje interfejs w sieci. W IPv4 ma 32 bity, zapisywane jako cztery liczby, np. <code>192.168.1.42</code>.', 'Adres domu — bez niego list nie trafi.'],
                        ['<strong>Maska podsieci</strong>', 'Mówi, która część adresu opisuje sieć, a która hosts. <code>/24</code> oznacza 24 bity sieci.', 'Granica między ulicą a numerem domu.'],
                        ['<strong>Brama domyślna</strong>', 'Router, do którego trafia ruch wychodzący poza Twoją podsieć.', 'Recepcja w budynku — kieruje do innych budynków.'],
                        ['<strong>DNS</strong>', 'Tłumaczy nazwy, np. <code>example.com</code>, na adresy IP.', 'Książka telefoniczna internetu.']
                    ],
                    note: 'Zapamiętaj kolejność: najpierw adres i maska, potem brama, na końcu DNS. Każdy z tych elementów można zdiagnozować osobno.'
                },
                {
                    kind: 'prose',
                    title: 'Co dzieje się po wpisaniu adresu',
                    html: '<p>Wpisujesz w przeglądarce <code>https://example.com</code>. W tle dzieje się kilka rzeczy, zwykle w milisekundach:</p>' +
                        '<ol>' +
                        '<li><strong>DNS</strong> zamienia nazwę na adres IP. Jeśli wynik jest już w pamięci podręcznej, zapytanie może nie opuścić komputera.</li>' +
                        '<li><strong>System wybiera trasę.</strong> Sprawdza, czy adres jest w Twojej podsieci. Jeśli nie, pakiet idzie do bramy domyślnej.</li>' +
                        '<li><strong>TCP lub QUIC</strong> nawiązuje połączenie z portem 443 serwera. To rodzaj uzgodnienia: „słyszysz mnie, możemy rozmawiać?”.</li>' +
                        '<li><strong>TLS</strong> szyfruje kanał, a <strong>HTTP</strong> wysyła żądanie i odbiera odpowiedź.</li>' +
                        '<li>Pakiety wracają przez kolejne routery. Przeglądarka składa odpowiedź i renderuje stronę.</li>' +
                        '</ol>' +
                        '<p>Każdy z tych kroków można sprawdzić osobno. To właśnie robi diagnostyka sieci: nie zgaduje, tylko zawęża, na którym etapie coś się psuje.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'ping -n 4 example.com',
                            out: 'Badanie example.com [93.184.216.34] z 32 bajtami danych:\nOdpowiedź z 93.184.216.34: bajtów=32 czas=12ms TTL=56\nOdpowiedź z 93.184.216.34: bajtów=32 czas=11ms TTL=56\nOdpowiedź z 93.184.216.34: bajtów=32 czas=13ms TTL=56\nOdpowiedź z 93.184.216.34: bajtów=32 czas=12ms TTL=56\n\nStatystyka Ping dla 93.184.216.34:\n    Pakiety: Wysłano = 4, Odebrano = 4, Utracone = 0 (0% utraty),'
                        },
                        {
                            cmd: 'ipconfig | findstr /i "IPv4 Gateway"',
                            out: '   Adres IPv4. . . . . . . . . . . . . : 192.168.1.42\n   Brama domyślna. . . . . . . . . . . : 192.168.1.1'
                        }
                    ],
                    note: 'Pierwsze polecenie potwierdza, że nazwa została rozwiązana i że odpowiedzi wracają. Drugie pokazuje Twój adres oraz router, przez który wychodzisz na zewnątrz.'
                },
                {
                    kind: 'callout',
                    tone: 'tip',
                    title: 'Dlaczego pakiety, a nie jeden strumień?',
                    html: '<p>Gdyby cała strona musiała dotrzeć jako jeden nierozerwalny blok, każde zakłócenie oznaczałoby przesyłanie od nowa. Podział na pakiety pozwala retransmitować tylko brakujący fragment, a różnym aplikacjom korzystać z łącza równolegle. Cena: pakiety mogą się gubić, dublować albo docierać poza kolejnością. Warstwa transportowa (TCP) porządkuje je i pilnuje kompletności.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: jedna strona działa, druga nie',
                    os: 'powershell',
                    intro: '<p>Kolega mówi: „Internet działa, bo YouTube się otwiera, ale nasza strona firmowa nie”. Jak podejść do tego bez restartowania routera?</p>',
                    steps: [
                        'Sprawdź łączność z publicznym adresem IP: <code>ping 1.1.1.1</code>. Jeśli działa, warstwa sieciowa i wyjście na świat są sprawne.',
                        'Sprawdź rozwiązanie nazwy: <code>nslookup naszastrona.pl</code>. Brak odpowiedzi lub zły adres oznacza problem DNS, a nie internetu.',
                        'Sprawdź konkretny port usługi: <code>Test-NetConnection naszastrona.pl -Port 443</code>. Sam ping nie mówi nic o tym, czy serwer WWW przyjmuje połączenia.',
                        'Porównaj wynik z inną siecią lub telefonem w hotspotcie. To oddziela problem lokalnego DNS/firewalla od awarii po stronie serwera.'
                    ],
                    entries: [
                        { cmd: 'Test-NetConnection naszastrona.pl -Port 443', out: 'ComputerName     : naszastrona.pl\nRemoteAddress    : 203.0.113.24\nRemotePort       : 443\nInterfaceAlias   : Wi-Fi\nSourceAddress    : 192.168.1.42\nTcpTestSucceeded : True' }
                    ],
                    outro: '<p><strong>Wniosek:</strong> „internet działa” to zbyt duże uproszczenie. Osobno sprawdzasz adresację, trasę, DNS i usługę. Dopiero cztery wyniki razem pozwalają wskazać winnego.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Wiem, czym różni się adres IP od adresu MAC.',
                        'Rozumiem, po co jest maska podsieci i brama domyślna.',
                        'Potrafię wyjaśnić, dlaczego dane są dzielone na pakiety.',
                        'Wiem, że DNS tłumaczy nazwę na adres IP, a nie odwrotnie.'
                    ]
                }
            ]
        },
        {
            id: 'm01-l2',
            module: 'm01',
            title: 'Model OSI i stos TCP/IP',
            summary: 'Siedem warstw, enkapsulacja i mapowanie objawów na warstwy.',
            lead: 'OSI nie jest teorią do wyrecytowania. To mapa, która mówi, gdzie szukać problemu i jak nazwać to, co widzisz w terminalu.',
            level: 'start',
            minutes: 14,
            objectives: [
                'Nazwać siedem warstw OSI i ich zadania',
                'Powiązać OSI z czterowarstwowym stosem TCP/IP',
                'Wyjaśnić enkapsulację od aplikacji do kabla',
                'Przypisać typowy objaw do właściwej warstwy'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Po co komu model warstw',
                    html: '<p>Wyobraź sobie, że każda aplikacja musiałaby sama zajmować się kablami, adresowaniem, retransmisją i szyfrowaniem. Byłoby to nie do utrzymania. Model warstw dzieli tę odpowiedzialność: aplikacja mówi <em>co</em> chce wysłać, a niższe warstwy ustalają <em>jak</em> to dostarczyć.</p>' +
                        '<p><strong>OSI</strong> ma siedem warstw i jest modelem odniesienia — używanym do rozmowy i diagnozy. <strong>TCP/IP</strong> ma cztery warstwy i opisuje realny stos, którego używa system. Nie konkurują: OSI to mapa pojęć, TCP/IP to implementacja.</p>'
                },
                {
                    kind: 'table',
                    title: 'Siedem warstw OSI w praktyce',
                    head: ['#', 'Warstwa', 'Zadanie', 'Co spotkasz'],
                    rows: [
                        ['7', '<strong>Aplikacji</strong>', 'Protokoły, z których korzysta program', 'HTTP, DNS, SMTP, SSH'],
                        ['6', '<strong>Prezentacji</strong>', 'Format, kodowanie, szyfrowanie', 'TLS, JPEG, UTF-8'],
                        ['5', '<strong>Sesji</strong>', 'Utrzymanie rozmowy między aplikacjami', 'sesje, RPC, gniazda'],
                        ['4', '<strong>Transportu</strong>', 'Porty, niezawodność, kolejność', 'TCP, UDP, QUIC'],
                        ['3', '<strong>Sieci</strong>', 'Adresy logiczne i wybór trasy', 'IP, ICMP, routing'],
                        ['2', '<strong>Łącza danych</strong>', 'Adresy fizyczne, ramki, dostęp do medium', 'Ethernet, Wi-Fi, ARP, VLAN'],
                        ['1', '<strong>Fizyczna</strong>', 'Bity, kable, fale radiowe', 'kabel, złącze, kanał Wi-Fi']
                    ],
                    note: 'Praktyczne uproszczenie: warstwy 5–7 traktuj razem jako „aplikację”. W TCP/IP to jedna warstwa aplikacji.'
                },
                {
                    kind: 'prose',
                    title: 'Enkapsulacja w trzydzieści sekund',
                    html: '<p>Gdy wysyłasz żądanie HTTP, dane schodzą w dół stosu, a każda warstwa dokłada własny nagłówek:</p>' +
                        '<ul>' +
                        '<li><strong>Aplikacja:</strong> „GET / HTTP/1.1” + nagłówki.</li>' +
                        '<li><strong>Transport:</strong> TCP dokłada porty źródłowy i docelowy (np. 52344 → 443) oraz numer sekwencji.</li>' +
                        '<li><strong>Sieć:</strong> IP dokłada adresy źródłowy i docelowy oraz TTL.</li>' +
                        '<li><strong>Łącze:</strong> Ethernet/Wi-Fi dokłada adresy MAC i tworzy ramkę.</li>' +
                        '<li><strong>Fizyka:</strong> ramka staje się ciągiem bitów w kablu lub falą radiową.</li>' +
                        '</ul>' +
                        '<p>Po stronie odbiorcy dzieje się odwrotność: każda warstwa zdejmuje swój nagłówek i przekazuje resztę wyżej. Router zagląda głównie do nagłówka IP, przełącznik do nagłówka Ethernet, a serwer WWW dopiero do żądania HTTP.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Test-NetConnection example.com -Port 443',
                            out: 'ComputerName     : example.com\nRemoteAddress    : 93.184.216.34\nRemotePort       : 443\nInterfaceAlias   : Wi-Fi\nSourceAddress    : 192.168.1.42\nTcpTestSucceeded : True'
                        }
                    ],
                    note: 'Jedno polecenie dotyka kilku warstw: rozwiązuje nazwę (DNS, warstwa 7), wybiera trasę (IP, warstwa 3), otwiera gniazdo TCP (warstwa 4) i korzysta z interfejsu Wi-Fi (warstwa 2). Wynik „True” nie mówi jeszcze, czy serwer zwróci poprawną stronę — tylko że port przyjmuje połączenia.'
                },
                {
                    kind: 'callout',
                    tone: 'tip',
                    title: 'Sposób na zapamiętanie',
                    html: '<p>Od dołu: <strong>F</strong>izyczna, <strong>Ł</strong>ącza, <strong>S</strong>ieci, <strong>T</strong>ransportu, <strong>S</strong>esji, <strong>P</strong>rezentacji, <strong>A</strong>plikacji. Wystarczy zapamiętać, że dane rosną od bitów do znaczenia. Nie ucz się nazw w izolacji — przy każdej warstwie pomyśl o jednym poleceniu lub objawie, który ją reprezentuje.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: na której warstwie szukać?',
                    intro: '<p>Masz cztery objawy. Dopasuj warstwę i pierwsze polecenie diagnostyczne, zanim zaczniesz cokolwiek zmieniać.</p>',
                    steps: [
                        '<strong>Brak diody na porcie Ethernet i „kabel odłączony”.</strong> Warstwa 1. Sprawdź kabel, port i drugi koniec — żadne polecenie systemowe tego nie naprawi.',
                        '<strong>Ping do 192.168.1.1 działa, ping do <code>google.com</code> nie.</strong> Najpierw DNS (aplikacja), potem trasa. Użyj <code>nslookup google.com</code> i <code>ping 8.8.8.8</code>.',
                        '<strong>Ping do serwera działa, ale przeglądarka nie otwiera strony.</strong> Warstwa transportu/aplikacji: sprawdź port 443 przez <code>Test-NetConnection</code> i kod HTTP przez <code>curl -I</code>.',
                        '<strong>Wszystko działa lokalnie, ale nie z innej sieci.</strong> NAT, firewall lub port forwarding — warstwa 3/4 po stronie routera. Wróć do modułu 06.'
                    ],
                    outro: '<p><strong>Zasada:</strong> zawsze zaczynaj od dołu, ale nie zaczynaj od zera. Jeśli komputer ma poprawny adres i bramę, warstwa 1–3 najprawdopodobniej działa. Schodzenie w dół ma sens tylko wtedy, gdy wyższe warstwy dają sprzeczne sygnały.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Potrafię wskazać warstwę dla TCP, IP, Ethernet i HTTP.',
                        'Rozumiem, że router działa głównie w warstwie 3, a przełącznik w warstwie 2.',
                        'Wiem, czym jest enkapsulacja i dekapsulacja.',
                        'Umiem dobrać pierwsze polecenie do objawu z warstwy 1, 3 i 7.'
                    ]
                }
            ]
        },
        {
            id: 'm01-l3',
            module: 'm01',
            title: 'IPv4, maski i podsieci',
            summary: 'Adres sieci, broadcast i zakres hostów — bez kalkulatora.',
            lead: 'Maska podsieci to nie losowy ciąg liczb. To granica, która mówi komputerowi, kogo może szukać bezpośrednio, a do kogo musi wysłać pakiet przez bramę.',
            level: 'start',
            minutes: 16,
            objectives: [
                'Odczytać adres IPv4, maskę i prefiks',
                'Obliczyć adres sieci, broadcast i zakres hostów',
                'Rozpoznać adresy prywatne, publiczne i link-local',
                'Zdiagnozować adres z przedziału APIPA'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Adres to dwie informacje',
                    html: '<p>IPv4 ma 32 bity, zapisywane jako cztery oktety: <code>192.168.1.42</code>. Sam adres nie wystarcza — potrzebna jest maska, która dzieli go na <strong>część sieciową</strong> i <strong>część hosta</strong>.</p>' +
                        '<p>Zapis <code>192.168.1.42/24</code> oznacza, że pierwsze 24 bity (trzy oktety) opisują sieć, a pozostałe 8 bitów — konkretne urządzenie. Adres sieci to <code>192.168.1.0</code>, broadcast <code>192.168.1.255</code>, a hosty mieszczą się w zakresie <code>192.168.1.1–254</code>. Adres sieci i broadcast są zarezerwowane, więc dostępnych adresów jest 254.</p>' +
                        '<p>Dwa komputery są w tej samej podsieci tylko wtedy, gdy ich adresy po zastosowaniu maski dają identyczny adres sieci. To dlatego źle ustawiona maska potrafi „zgubić” sąsiada, mimo że kabel i Wi-Fi działają.</p>'
                },
                {
                    kind: 'table',
                    title: 'Maski, które spotkasz najczęściej',
                    head: ['Prefiks', 'Maska', 'Adresy hostów', 'Typowe zastosowanie'],
                    rows: [
                        ['/24', '255.255.255.0', '254', 'Dom, małe biuro'],
                        ['/25', '255.255.255.128', '126', 'Podział sieci /24 na dwie części'],
                        ['/26', '255.255.255.192', '62', 'VLAN lub segment gości'],
                        ['/27', '255.255.255.224', '30', 'Mała podsieć punktowa'],
                        ['/28', '255.255.255.240', '14', 'Segment zarządzania'],
                        ['/29', '255.255.255.248', '6', 'Punkty dostępowe, urządzenia'],
                        ['/30', '255.255.255.252', '2', 'Łącze punkt–punkt'],
                        ['/31', '255.255.255.254', '2*', 'Nowoczesne łącza p2p (RFC 3021)'],
                        ['/32', '255.255.255.255', '1', 'Pojedynczy host / trasa']
                    ],
                    note: '* W /31 nie ma adresu sieci ani broadcastu — oba adresy mogą być hostami. To wyjątek od klasycznej reguły.'
                },
                {
                    kind: 'prose',
                    title: 'Jak policzyć podsieć w głowie',
                    html: '<p>Przykład: <code>192.168.10.77/26</code>. Maska /26 oznacza bloki po 64 adresy (256 − 192 = 64). Adresy sieci zaczynają się co 64: <code>.0</code>, <code>.64</code>, <code>.128</code>, <code>.192</code>.</p>' +
                        '<ul>' +
                        '<li><strong>Adres sieci:</strong> 192.168.10.64 (największa wielokrotność 64, która nie przekracza 77).</li>' +
                        '<li><strong>Broadcast:</strong> 192.168.10.127 (ostatni adres bloku).</li>' +
                        '<li><strong>Hosty:</strong> 192.168.10.65–192.168.10.126, czyli 62 adresy.</li>' +
                        '<li><strong>Maska:</strong> 255.255.255.192.</li>' +
                        '</ul>' +
                        '<p>Dla /27 blok ma 32 adresy. Dla /28 — 16. Wystarczy zapamiętać, że liczba adresów w podsieci to <code>2^(32−prefiks)</code>, a hostów jest o dwa mniej (poza /31 i /32).</p>'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Get-NetIPAddress -InterfaceAlias "Wi-Fi" -AddressFamily IPv4',
                            out: 'IPAddress         : 192.168.1.42\nInterfaceIndex    : 14\nInterfaceAlias    : Wi-Fi\nAddressFamily     : IPv4\nPrefixLength      : 24\nPrefixOrigin      : Dhcp\nSuffixOrigin      : Dhcp\nAddressState      : Preferred\nValidLifetime     : 23:58:11\nPreferredLifetime : 23:58:11\nSkipAsSource      : False\nPolicyStore       : ActiveStore'
                        }
                    ],
                    note: 'PrefixLength to nic innego jak liczba bitów maski. PrefixOrigin „Dhcp” oznacza, że adres przydzielił router. „Manual” oznaczałby konfigurację ręczną.'
                },
                {
                    kind: 'table',
                    title: 'Zakresy, które musisz rozpoznać',
                    head: ['Zakres', 'Znaczenie', 'Uwagi'],
                    rows: [
                        ['10.0.0.0/8', 'Prywatny (RFC 1918)', 'Duże sieci firmowe'],
                        ['172.16.0.0/12', 'Prywatny (RFC 1918)', '172.16–172.31'],
                        ['192.168.0.0/16', 'Prywatny (RFC 1918)', 'Domy w praktyce: /24'],
                        ['127.0.0.0/8', 'Loopback', '127.0.0.1 to „ten komputer”'],
                        ['169.254.0.0/16', 'Link-local / APIPA', 'Brak DHCP — adres nadany awaryjnie'],
                        ['0.0.0.0', 'Nieokreślony', 'Często trasa domyślna w tabeli routingu'],
                        ['224.0.0.0/4', 'Multicast', 'mDNS, streaming, routing'],
                        ['255.255.255.255', 'Broadcast ograniczony', 'Tylko sieć lokalna']
                    ],
                    note: 'Jeśli komputer ma adres 169.254.x.x, nie ma sensu sprawdzać DNS ani trasy. Najpierw szukaj DHCP.'
                },
                {
                    kind: 'solution',
                    title: 'Ćwiczenie: 10.20.30.200/27',
                    intro: '<p>Podaj adres sieci, broadcast, zakres hostów i maskę. Spróbuj najpierw policzyć samodzielnie.</p>',
                    steps: [
                        'Maska /27 = 255.255.255.224. Blok ma 32 adresy (256 − 224 = 32).',
                        'Wielokrotności 32 w ostatnim oktecie: 0, 32, 64, 96, 128, 160, 192, 224. Adres 200 leży w bloku 192–223.',
                        'Adres sieci: 10.20.30.192. Broadcast: 10.20.30.223.',
                        'Hosty: 10.20.30.193–10.20.30.222. Jest ich 30 (32 − 2).',
                        'Brama musi należeć do tego zakresu, np. 10.20.30.193. Adres .192 i .223 są zarezerwowane.'
                    ],
                    outro: '<p><strong>Sprawdzenie:</strong> 200 mieści się między 192 a 223, więc wybór jest poprawny. Gdyby host miał adres 10.20.30.224/27, należałby już do kolejnej podsieci — mimo że różni się tylko o jeden.</p>'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'Najczęstszy błąd w domowej sieci',
                    html: '<p>Dwa routery z DHCP w jednej sieci rozdzielają adresy z różnych pul. Komputer dostaje adres z jednej podsieci, a brama z drugiej — i „nie ma internetu”, choć wszystko wygląda na podłączone. Zanim zmienisz cokolwiek w DNS, sprawdź, czy adres, maska i brama są spójne.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Potrafię obliczyć adres sieci i broadcast dla /24–/30.',
                        'Wiem, ile hostów ma /26 i /27.',
                        'Rozpoznaję adres prywatny, loopback i APIPA.',
                        'Rozumiem, dlaczego maska musi być identyczna po obu stronach łącza.'
                    ]
                }
            ]
        },
        {
            id: 'm01-l4',
            module: 'm01',
            title: 'Porty, gniazda i protokoły',
            summary: 'TCP vs UDP, dobrze znane porty i co naprawdę znaczy „nasłuchuje”.',
            lead: 'Adres IP wskazuje komputer. Port wskazuje usługę na tym komputerze. Bez portów jedna maszyna nie mogłaby jednocześnie obsługiwać WWW, poczty i SSH.',
            level: 'start',
            minutes: 13,
            objectives: [
                'Wyjaśnić różnicę między TCP i UDP',
                'Rozpoznać najważniejsze porty usług',
                'Zrozumieć pojęcie gniazda i portu efemerycznego',
                'Odróżnić „port zamknięty” od „usługa nie odpowiada”'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Port to numer usługi',
                    html: '<p>Adres IP jest jak adres budynku, a port jak numer mieszkania. Serwer WWW nasłuchuje na porcie 443, serwer SSH na 22, a DNS na 53. Gdy przeglądarka łączy się z serwerem, wybiera dla siebie losowy <strong>port efemeryczny</strong> (zwykle 49152–65535), żeby odpowiedzi wróciły do właściwej karty przeglądarki.</p>' +
                        '<p>Para adresów i portów tworzy <strong>gniazdo</strong>. Połączenie jest jednoznacznie opisane przez czwórkę: źródłowy IP, źródłowy port, docelowy IP, docelowy port. Dlatego dwie karty przeglądarki mogą równocześnie łączyć się z tym samym serwerem — mają różne porty źródłowe.</p>'
                },
                {
                    kind: 'table',
                    title: 'TCP czy UDP?',
                    head: ['Cecha', 'TCP', 'UDP'],
                    rows: [
                        ['Połączenie', 'Ustanawiane (SYN, SYN-ACK, ACK)', 'Bez połączenia'],
                        ['Niezawodność', 'Retransmisja, potwierdzenia', 'Brak gwarancji dostarczenia'],
                        ['Kolejność', 'Zachowana', 'Nie zachowana'],
                        ['Narzut', 'Większy nagłówek i sterowanie', 'Minimalny'],
                        ['Typowe zastosowania', 'HTTP/1.1, SSH, SMTP, SMB', 'DNS, DHCP, VoIP, gry, QUIC'],
                        ['Kiedy wybrać', 'Gdy liczy się kompletność', 'Gdy liczy się opóźnienie']
                    ],
                    note: 'QUIC (HTTP/3) działa na UDP, ale sam implementuje niezawodność i kontrolę przeciążenia. „UDP = zawodny” to uproszczenie — zawodna jest warstwa transportowa, nie aplikacja.'
                },
                {
                    kind: 'table',
                    title: 'Porty, które warto znać na pamięć',
                    head: ['Port', 'Usługa', 'Protokół', 'Uwagi'],
                    rows: [
                        ['22', 'SSH', 'TCP', 'Zdalna konsola, SFTP'],
                        ['25 / 587', 'SMTP', 'TCP', 'Poczta wychodząca, 587 z STARTTLS'],
                        ['53', 'DNS', 'UDP/TCP', 'TCP przy dużych odpowiedziach i strefach'],
                        ['80', 'HTTP', 'TCP', 'Często przekierowuje na 443'],
                        ['123', 'NTP', 'UDP', 'Synchronizacja czasu'],
                        ['161', 'SNMP', 'UDP', 'Monitoring urządzeń'],
                        ['443', 'HTTPS', 'TCP', 'HTTP/3 używa UDP/443'],
                        ['445', 'SMB', 'TCP', 'Udziały Windows'],
                        ['3389', 'RDP', 'TCP', 'Pulpit zdalny'],
                        ['5353', 'mDNS', 'UDP', 'Nazwy .local, drukarki']
                    ],
                    note: 'Porty 0–1023 to porty dobrze znane. Rejestrowane zajmują 1024–49151, a dynamiczne/efemeryczne 49152–65535.'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'netstat -ano | findstr :443',
                            out: '  TCP    192.168.1.42:52344     93.184.216.34:443      ESTABLISHED     4120\n  TCP    192.168.1.42:52351     93.184.216.34:443      ESTABLISHED     4120\n  TCP    0.0.0.0:443            0.0.0.0:0              LISTENING       2216'
                        }
                    ],
                    note: 'Kolumny: lokalny adres:port, zdalny adres:port, stan, PID. „LISTENING” na 0.0.0.0:443 oznacza usługę czekającą na wszystkich interfejsach. „ESTABLISHED” to aktywne połączenie. PID 4120 wskażesz w Menedżerze zadań.'
                },
                {
                    kind: 'callout',
                    tone: 'info',
                    title: '„Port zamknięty” nie zawsze znaczy „zablokowany”',
                    html: '<p>Brak nasłuchu i blokada firewalla dają podobny objaw z zewnątrz: połączenie nie powstaje. Różnica jest po stronie hosta. Najpierw sprawdź, czy usługa w ogóle nasłuchuje (<code>netstat -ano</code>), a dopiero potem reguły firewalla. Otwieranie portu, na którym nic nie słucha, nic nie da.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: localhost:3000 nie odpowiada',
                    os: 'powershell',
                    intro: '<p>Uruchamiasz aplikację webową lokalnie. Przeglądarka pokazuje „Nie można połączyć się z localhost:3000”. Jak sprawdzić, czy problem jest w aplikacji, czy w sieci?</p>',
                    steps: [
                        'Sprawdź, czy cokolwiek nasłuchuje na porcie 3000: <code>Get-NetTCPConnection -LocalPort 3000 -State Listen</code>. Brak wyniku = aplikacja nie wystartowała lub wybrała inny port.',
                        'Sprawdź proces właściciela: kolumna <code>OwningProcess</code>, potem <code>Get-Process -Id &lt;PID&gt;</code>. Upewnij się, że to Twoja aplikacja, a nie inny program.',
                        'Przetestuj połączenie: <code>Test-NetConnection 127.0.0.1 -Port 3000</code>. Jeśli nasłuch istnieje i test przechodzi, problem jest w aplikacji (np. błędna odpowiedź HTTP), nie w sieci.',
                        'Jeśli nasłuchu nie ma, sprawdź logi serwera i to, na jakim interfejsie się wiąże. Serwer związany wyłącznie z <code>127.0.0.1</code> nie będzie dostępny z telefonu w tej samej sieci.'
                    ],
                    entries: [
                        { cmd: 'Test-NetConnection 127.0.0.1 -Port 3000', out: 'ComputerName     : 127.0.0.1\nRemoteAddress    : 127.0.0.1\nRemotePort       : 3000\nInterfaceAlias   : Loopback Pseudo-Interface 1\nSourceAddress    : 127.0.0.1\nTcpTestSucceeded : True' }
                    ],
                    outro: '<p><strong>Wniosek:</strong> localhost omija fizyczną sieć, ale nadal używa stosu TCP/IP. To najczystszy test „czy usługa żyje”. Dopiero potem warto sprawdzać firewall i dostęp z zewnątrz.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Wiem, czym różni się port od adresu IP.',
                        'Znam porty 22, 53, 80, 443, 445 i 3389.',
                        'Rozumiem, do czego służy port efemeryczny.',
                        'Potrafię odróżnić stan LISTENING od ESTABLISHED.'
                    ]
                }
            ]
        }
    ]);
})(window.NETQUEST);
