/* Moduł 03 — Podstawowa diagnostyka */
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm03-l1',
            module: 'm03',
            title: 'ping — pierwszy odczyt',
            summary: 'ICMP, TTL, opóźnienie i utrata pakietów bez mitów.',
            lead: 'ping nie jest testem „czy internet działa”. Jest testem „czy ten konkretny host odpowiada na ICMP i jak szybko”. Naucz się czytać cztery liczby, które naprawdę coś znaczą.',
            level: 'core',
            minutes: 13,
            objectives: [
                'Wyjaśnić, co robi ping i czego nie sprawdza',
                'Odczytać TTL, RTT i procent utraty',
                'Dobrać parametry -n, -l, -f i -4/-6',
                'Zinterpretować brak odpowiedzi bez paniki'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Co wysyła ping',
                    html: '<p><code>ping</code> wysyła komunikat <strong>ICMP Echo Request</strong> i czeka na <strong>Echo Reply</strong>. Mierzy czas rundy (RTT), liczy utracone pakiety i pokazuje TTL odpowiedzi. Nie otwiera połączenia TCP, nie sprawdza portu i nie gwarantuje, że usługa działa.</p>' +
                        '<p>W Windows domyślnie wysyłane są cztery pakiety. <code>-n</code> zmienia ich liczbę, <code>-l</code> rozmiar danych, <code>-f</code> ustawia flagę „nie fragmentuj”, <code>-4</code>/<code>-6</code> wymusza rodzinę adresów. <code>-t</code> pinguje bez końca — zatrzymasz go <code>Ctrl+C</code>.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'ping -n 5 192.168.1.1',
                            out: 'Badanie 192.168.1.1 z 32 bajtami danych:\nOdpowiedź z 192.168.1.1: bajtów=32 czas=2ms TTL=64\nOdpowiedź z 192.168.1.1: bajtów=32 czas=1ms TTL=64\nOdpowiedź z 192.168.1.1: bajtów=32 czas=2ms TTL=64\nOdpowiedź z 192.168.1.1: bajtów=32 czas=1ms TTL=64\nOdpowiedź z 192.168.1.1: bajtów=32 czas=2ms TTL=64\n\nStatystyka Ping dla 192.168.1.1:\n    Pakiety: Wysłano = 5, Odebrano = 5, Utracone = 0 (0% utraty),'
                        },
                        {
                            cmd: 'ping -n 4 8.8.8.8',
                            out: 'Badanie 8.8.8.8 z 32 bajtami danych:\nOdpowiedź z 8.8.8.8: bajtów=32 czas=14ms TTL=117\nOdpowiedź z 8.8.8.8: bajtów=32 czas=13ms TTL=117\nOdpowiedź z 8.8.8.8: bajtów=32 czas=14ms TTL=117\nOdpowiedź z 8.8.8.8: bajtów=32 czas=13ms TTL=117\n\nStatystyka Ping dla 8.8.8.8:\n    Pakiety: Wysłano = 4, Odebrano = 4, Utracone = 0 (0% utraty),'
                        },
                        {
                            cmd: 'ping -f -l 1472 8.8.8.8',
                            out: 'Badanie 8.8.8.8 z 1472 bajtami danych:\nOdpowiedź z 8.8.8.8: bajtów=1472 czas=15ms TTL=117\nOdpowiedź z 8.8.8.8: bajtów=1472 czas=15ms TTL=117\nOdpowiedź z 8.8.8.8: bajtów=1472 czas=15ms TTL=117\nOdpowiedź z 8.8.8.8: bajtów=1472 czas=15ms TTL=117'
                        }
                    ],
                    note: 'TTL 64 dla bramy oznacza, że nie przeszedł przez żaden router. TTL 117 dla 8.8.8.8 sugeruje kilka przeskoków (start od 128 lub 255, zależnie od systemu). Rozmiar 1472 + 28 bajtów nagłówków = 1500, typowe MTU Ethernetu.'
                },
                {
                    kind: 'table',
                    title: 'Jak czytać odpowiedzi',
                    head: ['Komunikat', 'Znaczenie', 'Co dalej'],
                    rows: [
                        ['Odpowiedź z … czas=…', 'Host odpowiada; RTT w milisekundach', 'Porównaj z innymi celami'],
                        ['Upłynął limit czasu żądania', 'Brak odpowiedzi w czasie', 'Możliwy filtr ICMP, zła trasa lub awaria'],
                        ['Host docelowy nieosiągalny', 'Router nie zna drogi', 'Sprawdź bramę i trasę'],
                        ['Nie można odnaleźć hosta', 'Błąd nazwy, nie łączności', 'To problem DNS'],
                        ['Pakiet wymaga fragmentacji…', 'Za duży pakiet przy DF', 'Zmniejsz -l lub sprawdź MTU'],
                        ['Odpowiedź z innego adresu', 'NAT, load balancer lub przekierowanie', 'Sprawdź, czy adres należy do usługi']
                    ]
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'Brak pinga nie znaczy „host nie żyje”',
                    html: '<p>Wiele serwerów i firewalli celowo blokuje ICMP. Strona może działać, a ping nie odpowiadać. I odwrotnie: host odpowiada na ping, ale usługa na porcie 443 jest wyłączona. Ping sprawdza tylko warstwę 3 i tylko wtedy, gdy ktoś chce odpowiedzieć.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: brama odpowiada, internet nie',
                    os: 'cmd',
                    intro: '<p>Wi-Fi jest połączone. <code>ping 192.168.1.1</code> działa, ale <code>ping 8.8.8.8</code> nie odpowiada. Co to oznacza i jak potwierdzić diagnozę?</p>',
                    steps: [
                        'Ping bramy potwierdza warstwę 1–2 i adresację lokalną. Problem jest dalej niż router.',
                        'Sprawdź drugi publiczny adres: <code>ping 1.1.1.1</code>. Jeśli oba publiczne adresy milczą, a brama odpowiada, podejrzenie pada na WAN routera lub ISP.',
                        'Sprawdź, czy problem dotyczy nazw: <code>nslookup example.com</code>. Jeśli DNS odpowiada, ale ping IP nie, to nie DNS.',
                        'Zajrzyj do routera: status WAN, adres publiczny, tryb połączenia. Jeśli WAN jest down, terminal nie naprawi dostępu do internetu.',
                        'Porównaj z telefonem w tej samej sieci. Jeśli telefon też nie ma internetu, wina leży po stronie routera/ISP, nie laptopa.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> ping bramy + ping publicznego IP + DNS to trzy niezależne testy. Dopiero ich kombinacja wskazuje, czy problem jest lokalny, czy po stronie dostawcy.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Wiem, że ping używa ICMP, a nie TCP.',
                        'Umiem odczytać TTL i RTT.',
                        'Rozumiem, że blokada ICMP jest normalna.',
                        'Potrafię użyć -l i -f do testu MTU.'
                    ]
                }
            ]
        },
        {
            id: 'm03-l2',
            module: 'm03',
            title: 'tracert i pathping',
            summary: 'Trasa pakietu, przeskoki i utrata na konkretnym łączu.',
            lead: 'ping mówi „czy”. tracert mówi „którędy”. pathping mówi „gdzie po drodze giną pakiety”. To trzy różne pytania i trzy różne narzędzia.',
            level: 'core',
            minutes: 15,
            objectives: [
                'Wyjaśnić mechanizm TTL w traceroute',
                'Odczytać trasę i rozpoznać gwiazdki',
                'Wykorzystać pathping do analizy utraty',
                'Odróżnić problem lokalny od problemu ISP'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Sztuczka z TTL',
                    html: '<p>Każdy pakiet IP ma pole <strong>TTL</strong> (Time To Live). Router, który je przetwarza, zmniejsza TTL o 1. Gdy TTL spadnie do zera, router odrzuca pakiet i odsyła komunikat ICMP „Time Exceeded”.</p>' +
                        '<p><code>tracert</code> wykorzystuje to celowo: wysyła pakiet z TTL=1, potem TTL=2, TTL=3… Pierwszy router odpowiada „time exceeded”, drugi — przy TTL=2, trzeci — przy TTL=3. W ten sposób odkrywamy kolejne przeskoki. Każdy przeskok jest próbowany trzy razy, dlatego widzisz trzy czasy.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'tracert -d example.com',
                            out: 'Śledzenie trasy do example.com [93.184.216.34]\nprzez maksymalnie 30 przeskoków:\n\n  1     2 ms     1 ms     1 ms  192.168.1.1\n  2     9 ms     8 ms     9 ms  10.0.0.1\n  3     *        *        *     Upłynął limit czasu żądania.\n  4    12 ms    11 ms    12 ms  83.16.4.1\n  5    13 ms    12 ms    13 ms  93.184.216.34\n\nŚledzenie zakończone.'
                        },
                        {
                            cmd: 'pathping -n example.com',
                            out: 'Śledzenie trasy do 93.184.216.34 przez maksymalnie 30 przeskoków:\n  0  192.168.1.42\n  1  192.168.1.1\n  2  10.0.0.1\n  3  83.16.4.1\n  4  93.184.216.34\n\nObliczanie statystyk przez 250 sekund...\n            Źródło do tutaj      Ten węzeł/łącze\nPrzeskok  RTT   Utracone/ wysłane = Pct  Utracone/ wysłane = Pct  Adres\n  0      0ms     0/ 100 =  0%     0/ 100 =  0%  192.168.1.42\n  1      1ms     0/ 100 =  0%     0/ 100 =  0%  192.168.1.1\n  2      9ms     0/ 100 =  0%     0/ 100 =  0%  10.0.0.1\n  3     12ms     1/ 100 =  1%     1/ 100 =  1%  83.16.4.1\n  4     13ms     1/ 100 =  1%     0/ 100 =  0%  93.184.216.34'
                        }
                    ],
                    note: 'Gwiazdki w tracert oznaczają brak odpowiedzi ICMP od danego routera — nie zawsze awarię. pathping pokazuje, czy utrata pojawia się na konkretnym łączu i czy utrzymuje się dalej.'
                },
                {
                    kind: 'table',
                    title: 'Co oznaczają poszczególne wyniki',
                    head: ['Objaw', 'Możliwa przyczyna', 'Weryfikacja'],
                    rows: [
                        ['Wszystkie przeskoki z gwiazdkami', 'ICMP blokowane lub brak trasy', 'ping bramy, ping publicznego IP'],
                        ['Gwiazdki tylko na środkowym przeskoku', 'Router nie odpowiada na ICMP, ale przepuszcza ruch', 'pathping / ping celu końcowego'],
                        ['Rosnące czasy dopiero na końcu', 'Obciążony serwer docelowy', 'Test innego portu/usługi'],
                        ['Utrata od konkretnego przeskoku i dalej', 'Problem na tym łączu', 'pathping, zgłoszenie do ISP'],
                        ['Trasa zmienia się przy każdym uruchomieniu', 'Load balancing / ECMP', 'Kilka pomiarów, nie jeden'],
                        ['Pierwszy przeskok to publiczny adres', 'Brak NAT lub inne łącze', 'Sprawdź ipconfig i VPN']
                    ]
                },
                {
                    kind: 'callout',
                    tone: 'info',
                    title: 'tracert to fotografia, nie film',
                    html: '<p>Każdy pakiet może pójść inną trasą. Wynik tracert pokazuje jedną z możliwych ścieżek w danym momencie. Routery mogą też priorytetowo traktować ICMP albo je blokować. Do pomiaru utraty używaj <code>pathping</code> lub wielu prób <code>tracert</code>, a nie jednego przebiegu.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: strona wolna tylko z domu',
                    os: 'cmd',
                    intro: '<p>Strona firmowa otwiera się szybko z telefonu w LTE, ale z domowego Wi-Fi ładuje się kilkanaście sekund. Jak ustalić, czy problem jest w domu, czy po drodze?</p>',
                    steps: [
                        'Zmierz czas do bramy: <code>ping -n 10 192.168.1.1</code>. Wysokie RTT już tutaj oznacza problem z Wi-Fi lub lokalnym routerem.',
                        'Sprawdź trasę: <code>tracert -d adres-strony.pl</code>. Zapisz, na którym przeskoku czasy gwałtownie rosną.',
                        'Uruchom <code>pathping -n adres-strony.pl</code>. Szukaj pierwszego przeskoku, od którego utrata lub RTT pozostają wysokie.',
                        'Porównaj z innym celem: <code>tracert -d 1.1.1.1</code>. Jeśli wszystkie cele mają wysoki pierwszy przeskok, problem jest lokalny. Jeśli tylko strona firmowa — po stronie serwera lub trasy do niego.',
                        'Powtórz test na kablu lub w innym paśmie Wi-Fi. To eliminuje radio jako zmienną.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> „wolno” trzeba zamienić na liczbę. Pierwszy przeskok z wysokim RTT lub utratą wskazuje miejsce odpowiedzialne za problem. Dopiero wtedy warto zgłaszać awarię — z konkretnym adresem i pomiarem.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Rozumiem, jak TTL pozwala odkrywać kolejne routery.',
                        'Wiem, że gwiazdka nie zawsze oznacza awarię.',
                        'Potrafię wskazać pierwszy przeskok z utratą w pathping.',
                        'Umiem odróżnić problem lokalny od problemu po stronie ISP.'
                    ]
                }
            ]
        },
        {
            id: 'm03-l3',
            module: 'm03',
            title: 'DNS w praktyce: nslookup i Resolve-DnsName',
            summary: 'Zapytania, serwery, typy rekordów i trzy różne błędy.',
            lead: 'Gdy „internet nie działa”, bardzo często działa doskonale — tylko nazwa nie została rozwiązana. Naucz się rozdzielać awarię łączności od awarii DNS.',
            level: 'core',
            minutes: 15,
            objectives: [
                'Wysłać zapytanie do konkretnego serwera DNS',
                'Odczytać odpowiedź autorytatywną i nieautorytatywną',
                'Rozróżnić NXDOMAIN, SERVFAIL i timeout',
                'Wyczyścić i sprawdzić lokalny cache DNS'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Dwie strony rozmowy',
                    html: '<p><code>nslookup</code> ma dwa tryby: interaktywny i jednorazowy. W trybie jednorazowym podajesz nazwę i opcjonalnie serwer: <code>nslookup example.com 1.1.1.1</code>. Pierwsze zapytanie idzie do wskazanego resolvera, a nie do tego z konfiguracji karty — to kluczowe przy diagnozie.</p>' +
                        '<p>Odpowiedź „nieautorytatywna” oznacza, że serwer zna wynik z cache, a nie bezpośrednio od serwera autorytatywnego dla strefy. To normalne. „Autorytatywna” pojawia się, gdy pytasz serwer odpowiedzialny za domenę.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'nslookup example.com',
                            out: 'Serwer:  UnKnown\nAddress:  192.168.1.1\n\nOdpowiedź nieautorytatywna:\nNazwa:    example.com\nAddresses:  2606:2800:220:1:248:1893:25c8:1946\n            93.184.216.34'
                        },
                        {
                            cmd: 'nslookup -type=mx example.com 1.1.1.1',
                            out: 'Serwer:  one.one.one.one\nAddress:  1.1.1.1\n\nexample.com     MX preference = 0, mail exchanger = mail.example.com'
                        },
                        {
                            cmd: 'nslookup nieistnieje.example.com',
                            out: 'Serwer:  UnKnown\nAddress:  192.168.1.1\n\n*** UnKnown nie może odnaleźć nieistnieje.example.com: Non-existent domain'
                        }
                    ],
                    note: 'Pierwszy test używa DNS z routera. Drugi wymusza Cloudflare. Jeśli pierwszy zawodzi, a drugi działa, problem jest w lokalnym resolverze lub konfiguracji karty.'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Resolve-DnsName example.com -Type A -Server 1.1.1.1',
                            out: 'Name                                           Type   TTL   Section    IPAddress\n----                                           ----   ---   -------    ---------\nexample.com                                    A      3600  Answer     93.184.216.34'
                        },
                        {
                            cmd: 'Get-DnsClientCache | Where-Object Entry -Like "*example*"',
                            out: 'Entry         RecordName    RecordType  Status  Section  TimeToLive  DataLength Data\n-----         ----------    ----------  ------  -------  ----------  ---------- ----\nexample.com   example.com   A           Success Answer   3600        4          93.184.216.34'
                        }
                    ],
                    note: 'Resolve-DnsName zwraca obiekty — możesz filtrować po typie i serwerze. Get-DnsClientCache pokazuje, co Windows już wie. Jeśli w cache jest stary adres, wyczyść go przed ponownym testem.'
                },
                {
                    kind: 'table',
                    title: 'Trzy awarie, które wyglądają podobnie',
                    head: ['Wynik', 'Znaczenie', 'Typowa przyczyna'],
                    rows: [
                        ['NXDOMAIN / Non-existent domain', 'Domena nie istnieje w DNS', 'Literówka, wygasła domena, zła strefa'],
                        ['SERVFAIL', 'Serwer nie potrafi odpowiedzieć', 'Awaria DNSSEC, przeciążenie, zła delegacja'],
                        ['Timeout / brak odpowiedzi', 'Nie dotarliśmy do serwera DNS', 'Firewall, zła trasa, niedostępny resolver'],
                        ['Odpowiedź z innego IP', 'Rekord został zmieniony lub cache', 'Propagacja, TTL, split-horizon DNS'],
                        ['Odpowiedź tylko IPv6', 'Brak rekordu A, jest AAAA', 'Niekompletna konfiguracja strefy']
                    ],
                    note: 'NXDOMAIN to odpowiedź serwera. Timeout to brak odpowiedzi. To fundamentalna różnica — pierwsze wskazuje na dane, drugie na łączność.'
                },
                {
                    kind: 'callout',
                    tone: 'tip',
                    title: 'Zawsze porównaj dwa resolvery',
                    html: '<p>Jedno zapytanie do domyślnego DNS nie wystarcza. Sprawdź też publiczny resolver (1.1.1.1 lub 8.8.8.8). Jeśli wyniki się różnią, masz problem z cache lub lokalnym DNS. Jeśli oba milczą, sprawdź łączność z portem 53.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: strona działa w LTE, nie działa w Wi-Fi',
                    os: 'cmd',
                    intro: '<p>Strona <code>klient.example</code> otwiera się z telefonu w LTE, ale w domowym Wi-Fi przeglądarka pokazuje błąd. Ping do 1.1.1.1 działa. Jak potwierdzić, że to DNS?</p>',
                    steps: [
                        'Sprawdź nazwę domyślnym resolverem: <code>nslookup klient.example</code>. Zwróć uwagę na adres serwera i typ błędu.',
                        'Powtórz zapytanie z publicznym DNS: <code>nslookup klient.example 1.1.1.1</code>. Jeśli działa, problem jest w lokalnym DNS (router, Pi-hole, firmowy resolver).',
                        'Sprawdź, czy stary wpis siedzi w cache: <code>ipconfig /displaydns | findstr /i "klient.example"</code>. Jeśli jest, wyczyść: <code>ipconfig /flushdns</code>.',
                        'Sprawdź konfigurację DNS karty: <code>Get-DnsClientServerAddress -AddressFamily IPv4</code>. Upewnij się, że nie ma ręcznie wpisanego wyłączonego serwera.',
                        'Jeśli router pełni rolę DNS, zaloguj się i sprawdź, czy nie ma wpisu w „static DNS” lub blokadzie rodzicielskiej.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> LTE i Wi-Fi używają różnych resolverów. Porównanie odpowiedzi to najszybszy test. Dopiero potem zmieniaj DNS na karcie lub w routerze — i pamiętaj, że zmiana DNS nie naprawi braku trasy.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Umiem wysłać zapytanie do wybranego serwera DNS.',
                        'Rozróżniam NXDOMAIN, SERVFAIL i timeout.',
                        'Wiem, czym jest odpowiedź nieautorytatywna.',
                        'Potrafię sprawdzić i wyczyścić cache DNS w Windows.'
                    ]
                }
            ]
        },
        {
            id: 'm03-l4',
            module: 'm03',
            title: 'ARP i tablica sąsiadów',
            summary: 'Jak IP znajduje MAC w sieci lokalnej i co zdradza konflikt.',
            lead: 'W tej samej podsieci pakiety nie są wysyłane „na adres IP”. Są wysyłane do adresu MAC. ARP jest mostem między jednym a drugim — i częstym świadkiem awarii.',
            level: 'core',
            minutes: 13,
            objectives: [
                'Wyjaśnić rolę ARP w sieci lokalnej',
                'Odczytać tablicę ARP i stany sąsiadów',
                'Rozpoznać konflikt adresów IP',
                'Wiedzieć, kiedy ARP może być wykorzystany do ataku'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Adres IP nie wystarcza w kablu',
                    html: '<p>Gdy komputer chce wysłać pakiet do innego urządzenia w tej samej podsieci, potrzebuje adresu MAC karty docelowej. Jeśli go nie zna, wysyła <strong>broadcast ARP</strong>: „Kto ma adres 192.168.1.1? Podaj swój MAC”. Właściciel odpowiada, a wynik trafia do tablicy ARP na kilkanaście minut.</p>' +
                        '<p>Gdy cel jest poza podsiecią, komputer nie pyta o MAC celu — pyta o MAC <strong>bramy</strong>. Dlatego uszkodzony wpis ARP dla bramy potrafi odciąć cały internet, mimo poprawnego adresu IP.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'arp -a',
                            out: 'Interfejs: 192.168.1.42 --- 0xe\n  Adres internetowy      Adres fizyczny        Typ\n  192.168.1.1           a4-2b-8c-11-02-31     dynamiczny\n  192.168.1.20          3c-58-c2-1a-7b-90     dynamiczny\n  192.168.1.255         ff-ff-ff-ff-ff-ff     statyczny\n  224.0.0.22            01-00-5e-00-00-16     statyczny\n  239.255.255.250       01-00-5e-7f-ff-fa     statyczny'
                        }
                    ],
                    note: 'Wpisy dynamiczne wygasają. Wpisy statyczne/multicast są stałe. Adres broadcast kończy się na ff-ff-ff-ff-ff-ff. Jeśli dwa różne IP mają ten sam MAC, to może być konflikt lub celowa konfiguracja (np. load balancer).'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Get-NetNeighbor -InterfaceAlias "Wi-Fi" -AddressFamily IPv4 | Format-Table IPAddress, LinkLayerAddress, State -AutoSize',
                            out: 'IPAddress     LinkLayerAddress  State\n---------     ----------------  -----\n192.168.1.1   A4-2B-8C-11-02-31 Reachable\n192.168.1.20  3C-58-C2-1A-7B-90 Stale\n192.168.1.30  00-1A-2B-3C-4D-5E Incomplete\n224.0.0.22    01-00-5E-00-00-16 Permanent'
                        }
                    ],
                    note: 'Reachable = świeżo potwierdzony. Stale = wpis istnieje, ale wymaga odświeżenia. Incomplete = ARP pytał, nikt nie odpowiedział. Permanent = wpis statyczny lub multicast.'
                },
                {
                    kind: 'table',
                    title: 'Stany sąsiada w Windows',
                    head: ['Stan', 'Znaczenie', 'Co robić'],
                    rows: [
                        ['Reachable', 'MAC potwierdzony niedawno', 'Nic — działa'],
                        ['Stale', 'Wpis wygasł, ale jest używany', 'System odświeży przy następnym pakiecie'],
                        ['Delay / Probe', 'Trwa potwierdzanie', 'Chwila cierpliwości'],
                        ['Incomplete', 'Brak odpowiedzi ARP', 'Sprawdź, czy host żyje i jest w tej samej podsieci'],
                        ['Permanent', 'Wpis statyczny', 'Sprawdź, czy nie jest przestarzały'],
                        ['Unreachable', 'Host nieosiągalny', 'Brama lub host odrzuca ruch']
                    ]
                },
                {
                    kind: 'callout',
                    tone: 'danger',
                    title: 'ARP nie ma uwierzytelniania',
                    html: '<p>Każdy w sieci lokalnej może odpowiedzieć na zapytanie ARP. Atakujący może podszyć się pod bramę (ARP spoofing) i przechwycić ruch. W domu to rzadkość, w firmie — realne ryzyko. Ochroną są izolacja portów, dynamic ARP inspection na przełącznikach i szyfrowanie ruchu (HTTPS, VPN).</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: dwa urządzenia z tym samym adresem IP',
                    os: 'powershell',
                    intro: '<p>Po dodaniu nowej kamery IP ping do 192.168.1.50 raz działa, raz nie. Jak potwierdzić konflikt adresów?</p>',
                    steps: [
                        'Wyczyść tablicę ARP: <code>Remove-NetNeighbor -IPAddress 192.168.1.50 -Confirm:$false</code>, następnie sprowokuj ruch: <code>ping 192.168.1.50</code>.',
                        'Sprawdź sąsiada: <code>Get-NetNeighbor -IPAddress 192.168.1.50</code>. Zapisz MAC.',
                        'Powtórz ping kilka razy i ponownie odczytaj MAC. Jeśli adres MAC się zmienia, dwa urządzenia odpowiadają na ten sam IP.',
                        'Wejdź do routera i sprawdź dzierżawy DHCP. Zobacz, które urządzenie ma 192.168.1.50 na stałe, a które dostało je dynamicznie.',
                        'Rozwiąż konflikt: zmień adres statyczny kamery poza pulą DHCP albo zarezerwuj adres w routerze. Nie zostawiaj dwóch urządzeń z tym samym IP.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> ARP pokazuje prawdę o warstwie 2. Jeśli MAC odpowiedzi się zmienia, nie ma sensu szukać problemu w DNS. To konflikt adresów lub drugie urządzenie podszywające się pod ten sam adres.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Wiem, że ARP działa tylko w obrębie jednej podsieci.',
                        'Umiem odczytać MAC bramy z tablicy ARP.',
                        'Rozpoznaję stan Incomplete i wiem, co oznacza.',
                        'Wiem, dlaczego ARP jest podatny na podszywanie się.'
                    ]
                }
            ]
        }
    ]);
})(window.NETQUEST);
