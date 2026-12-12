/* Moduł 12 — Ninja: śledztwa i wydajność */
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm12-l1',
            module: 'm12',
            title: 'Metodyka śledztwa sieciowego',
            summary: 'Od objawu do przyczyny bez restartowania wszystkiego.',
            lead: 'Doświadczony administrator nie zna wszystkich odpowiedzi. Zna kolejność pytań. Metodyka jest ważniejsza od liczby poleceń, bo chroni przed naprawianiem objawów zamiast przyczyn.',
            level: 'ninja',
            minutes: 15,
            objectives: [
                'Zdefiniować problem w kategoriach mierzalnych',
                'Zawęzić obszar od warstwy 1 do aplikacji',
                'Stawiać i weryfikować hipotezy pojedynczo',
                'Dokumentować śledztwo tak, by dało się powtórzyć'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Sześć kroków, które zawsze działają',
                    html: '<ol>' +
                        '<li><strong>Zdefiniuj objaw.</strong> „Internet nie działa” to nie objaw. „Ping do 8.8.8.8 ma 40% utraty od 18:00, tylko na Wi-Fi” — to objaw.</li>' +
                        '<li><strong>Ustal zakres.</strong> Jeden komputer czy wszystkie? Jedna sieć czy wszystkie? Od kiedy? Co się zmieniło?</li>' +
                        '<li><strong>Zbierz fakty.</strong> Adresy, trasa, DNS, porty, logi. Nie zmieniaj jeszcze niczego.</li>' +
                        '<li><strong>Postaw hipotezę.</strong> „Podejrzewam zakłócenia Wi-Fi, bo ping do bramy rośnie tylko na kanale 6”.</li>' +
                        '<li><strong>Przetestuj jedną zmienną.</strong> Zmień kanał albo podłącz kabel — nie jedno i drugie naraz.</li>' +
                        '<li><strong>Zapisz wynik.</strong> Co pomogło, co nie, jakie dane. Następnym razem oszczędzisz godzinę.</li>' +
                        '</ol>'
                },
                {
                    kind: 'table',
                    title: 'Objaw → pierwsze pytanie',
                    head: ['Objaw', 'Pierwsze sprawdzenie', 'Narzędzie'],
                    rows: [
                        ['Brak internetu na jednym PC', 'Adres, brama, ping bramy', 'ipconfig /all, ping'],
                        ['Brak internetu na wszystkich', 'WAN routera, ping publicznego IP', 'router, ping 1.1.1.1'],
                        ['Nazwy nie działają, IP działa', 'DNS', 'nslookup, Resolve-DnsName'],
                        ['Wolno, ale stabilnie', 'Przepustowość, obciążenie łącza', 'Task Manager, iperf3'],
                        ['Zrywa połączenie', 'Logi, sterowniki, roaming', 'wlanreport, Event Viewer'],
                        ['Jeden port nie działa', 'Nasłuch, firewall, usługa', 'netstat, Test-NetConnection'],
                        ['Działa lokalnie, nie z zewnątrz', 'NAT, CGNAT, firewall', 'tracert, public IP, router'],
                        ['Działa po kablu, nie po Wi-Fi', 'Radio, kanał, RSSI', 'netsh wlan']
                    ],
                    note: 'Wybierz pierwsze pytanie, które najbardziej zawęża obszar. Nie zaczynaj od najbardziej skomplikowanego narzędzia.'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'Nie zmieniaj dwóch rzeczy naraz',
                    html: '<p>Jeśli zmienisz DNS, kanał Wi-Fi i restartujesz router w jednej sesji, nie będziesz wiedzieć, co pomogło. A jeśli problem wróci, nie będziesz umieć go odtworzyć. Jedna zmiana, jeden pomiar, jedna notatka.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: wideokonferencje zacinają się po południu',
                    intro: '<p>Użytkownik zgłasza, że po 14:00 rozmowy wideo się zacinają, a reszta internetu działa. Jak poprowadzić śledztwo?</p>',
                    steps: [
                        'Zdefiniuj objaw: czy zacinają się wszystkie aplikacje wideo, czy jedna? Czy problem dotyczy jednego komputera, czy całego biura? Czy dzieje się też po kablu?',
                        'Zmierz opóźnienie i utratę do bramy oraz do serwera wideokonferencji: <code>ping -n 50 192.168.1.1</code>, potem <code>pathping</code> do usługi.',
                        'Sprawdź obciążenie łącza w godzinach problemu: Task Manager → Wydajność → Sieć, oraz statystyki routera. Może ktoś uruchamia backup lub aktualizacje.',
                        'Sprawdź Wi-Fi: <code>netsh wlan show interfaces</code> (signal, rate) i raport WLAN. Jeśli problem tylko na Wi-Fi, sprawdź kanał i liczbę klientów.',
                        'Sprawdź QoS lub priorytetyzację. Wideokonferencje są wrażliwe na jitter i utratę, nie tylko na przepustowość. Szybki speedtest nie wykryje jitteru.',
                        'Wprowadź jedną zmianę: ogranicz backup w godzinach szczytu albo przenieś rozmowy na kabel. Zmierz ponownie i zapisz wynik.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> „wolny internet” i „zacinające się wideo” to różne problemy. Wideo wymaga niskiego jitteru i małej utraty. Metodyka pozwala oddzielić przepustowość od jakości.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Twoja skrzynka ninja',
                    items: [
                        'Mam szablon notatki: objaw, zakres, pomiary, hipoteza, wynik.',
                        'Zaczynam od najprostszego testu, który zawęża obszar.',
                        'Zmieniam jedną rzecz naraz.',
                        'Zapisuję adresy IP i czasy pomiarów, nie tylko „działa/nie działa”.'
                    ]
                }
            ]
        },
        {
            id: 'm12-l2',
            module: 'm12',
            title: 'Przechwytywanie pakietów',
            summary: 'pktmon, Wireshark i tcpdump — co naprawdę leci w kablu.',
            lead: 'Logi aplikacji mówią, co aplikacja myśli. Pakiety mówią, co naprawdę dotarło. Przechwytywanie jest ostatecznym arbitrem w sporze „to nie moja wina”.',
            level: 'ninja',
            minutes: 17,
            objectives: [
                'Uruchomić przechwytywanie w Windows przez pktmon',
                'Użyć filtrów przechwytywania i wyświetlania',
                'Rozpoznać retransmisję i reset TCP',
                'Zachować ostrożność wobec danych wrażliwych'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Filtr przechwytywania vs filtr wyświetlania',
                    html: '<p><strong>Filtr przechwytywania</strong> decyduje, co trafi do pliku. Jest wydajny, ale nieodwracalny — czego nie złapiesz, tego nie przeanalizujesz. <strong>Filtr wyświetlania</strong> działa na już zebranych pakietach i można go zmieniać dowolnie. W Wiresharku filtry wyświetlania są bogatsze, więc często lepiej złapać więcej i zawęzić później.</p>' +
                        '<p>W Windows masz wbudowany <code>pktmon</code>. Nie ma interfejsu graficznego, ale potrafi zapisać ruch do ETL i przekonwertować go na tekst. Do głębszej analizy użyj Wiresharka na pliku pcap/etl.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe (administrator)',
                    entries: [
                        {
                            cmd: 'pktmon start --capture --pkt-size 128',
                            out: 'Logger started.\nCapture Type: Real-time\nPackets: 0\nDropped: 0'
                        },
                        {
                            cmd: 'pktmon stop',
                            out: 'Logger stopped.\nPackets: 1482\nDropped: 0\nLog file: PktMon.etl'
                        },
                        {
                            cmd: 'pktmon format PktMon.etl -o net.txt',
                            out: 'Processing PktMon.etl...\nDone.\nOutput file: net.txt'
                        }
                    ],
                    note: '--pkt-size 128 ogranicza zapis do nagłówków, co wystarcza do analizy TCP/IP i chroni przed zapisaniem całej treści. Do analizy aplikacji zwiększ rozmiar świadomie.'
                },
                {
                    kind: 'table',
                    title: 'Filtry Wiresharka, które rozwiązują 80% spraw',
                    head: ['Filtr', 'Co pokazuje'],
                    rows: [
                        ['<code>ip.addr == 192.168.1.42</code>', 'Ruch danego hosta'],
                        ['<code>tcp.port == 443</code>', 'HTTPS'],
                        ['<code>dns</code>', 'Zapytania i odpowiedzi DNS'],
                        ['<code>tcp.flags.syn == 1 && tcp.flags.ack == 0</code>', 'Próby nawiązania połączenia'],
                        ['<code>tcp.analysis.retransmission</code>', 'Retransmisje TCP'],
                        ['<code>tcp.analysis.zero_window</code>', 'Zerowe okno — odbiorca nie nadąża'],
                        ['<code>tcp.flags.reset == 1</code>', 'Resety połączeń'],
                        ['<code>http.request</code>', 'Żądania HTTP (bez TLS)'],
                        ['<code>tls.handshake</code>', 'Uzgadnianie TLS'],
                        ['<code>icmp</code>', 'Ping i błędy ICMP']
                    ],
                    note: 'Filtry wyświetlania wpisujesz w pasku Wiresharka. Nie myl ich z filtrem przechwytywania (BPF), który ma inną składnię.'
                },
                {
                    kind: 'prose',
                    title: 'Co czytać w TCP',
                    html: '<p>Połączenie TCP zaczyna się od <strong>SYN → SYN-ACK → ACK</strong>. Jeśli widzisz powtarzane SYN bez odpowiedzi, pakiet ginie lub port jest filtrowany. Jeśli widzisz SYN, SYN-ACK, a potem RST, usługa odrzuca połączenie. Jeśli dane lecą, ale pojawiają się retransmisje, gdzieś giną pakiety.</p>' +
                        '<p><strong>Zero window</strong> oznacza, że odbiorca nie nadąża przetwarzać danych. <strong>Window full</strong> i niskie okno sugerują przeciążenie aplikacji, nie sieci. To ważne rozróżnienie: dokładanie pasma nie pomoże, jeśli aplikacja nie czyta z gniazda.</p>'
                },
                {
                    kind: 'callout',
                    tone: 'danger',
                    title: 'Pcap to dane osobowe',
                    html: '<p>Przechwycony ruch może zawierać hasła, ciasteczka sesyjne, adresy e-mail i treść dokumentów. Traktuj pliki pcap jak dane wrażliwe: szyfruj, ograniczaj dostęp, usuwaj po analizie. W firmie sprawdź politykę i podstawę prawną przechwytywania.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: aplikacja łączy się z opóźnieniem 3 sekund',
                    os: 'cmd',
                    intro: '<p>Po wpisaniu adresu aplikacja „myśli” 3 sekundy, zanim cokolwiek pokaże. Serwer odpowiada szybko, gdy pytasz go bezpośrednio. Jak sprawdzić, gdzie ucieka czas?</p>',
                    steps: [
                        'Zmierz etapy: <code>curl.exe -w "DNS: %{time_namelookup} TCP: %{time_connect} TLS: %{time_appconnect} Total: %{time_total}" -o NUL -s https://aplikacja</code>. Zobacz, który etap jest długi.',
                        'Jeśli długi jest DNS, sprawdź, czy system nie próbuje najpierw IPv6, a potem IPv4. Porównaj <code>ping -4</code> i <code>ping -6</code> oraz czasy <code>Resolve-DnsName</code>.',
                        'Uruchom przechwytywanie: <code>pktmon start --capture --pkt-size 128</code>, odtwórz problem, zatrzymaj i sformatuj.',
                        'W Wiresharku filtruj <code>dns</code> i <code>tcp.flags.syn == 1</code>. Sprawdź, czy pierwsze SYN idzie na zły adres lub czy DNS zwraca najpierw nieosiągalny rekord.',
                        'Sprawdź retransmisje: <code>tcp.analysis.retransmission</code>. Jeśli SYN jest wysyłany ponownie po ~1 s i ~3 s, to klasyczny timeout połączenia, nie wolna aplikacja.',
                        'Napraw przyczynę: rekord DNS, trasę IPv6 lub firewall. Nie zwiększaj timeoutów w aplikacji, jeśli problem jest w sieci.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> opóźnienie ma etap. DNS, TCP, TLS i aplikacja to osobne zegary. Przechwytywanie pokazuje, który z nich naprawdę się zatrzymał.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Umiem uruchomić i zatrzymać pktmon.',
                        'Znam różnicę między filtrem przechwytywania a wyświetlania.',
                        'Rozpoznaję SYN, SYN-ACK, RST i retransmisję.',
                        'Traktuję pliki pcap jak dane wrażliwe.'
                    ]
                }
            ]
        },
        {
            id: 'm12-l3',
            module: 'm12',
            title: 'Wydajność, jitter i MTU',
            summary: 'Opóźnienie, utrata, okno TCP i czarna dziura MTU.',
            lead: 'Szybkość to nie wszystko. Wideokonferencja znosi 5 Mbps, ale nie znosi 10% utraty. Zrozum metryki, a przestaniesz mierzyć internet „na oko”.',
            level: 'ninja',
            minutes: 17,
            objectives: [
                'Rozróżnić przepustowość, opóźnienie, jitter i utratę',
                'Zmienić MTU i przetestować je bezpiecznie',
                'Odczytać statystyki interfejsu i TCP',
                'Zdiagnozować „czarną dziurę MTU”'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Cztery metryki, cztery problemy',
                    html: '<p><strong>Przepustowość</strong> to maksymalna ilość danych na sekundę. <strong>Opóźnienie</strong> (latency) to czas rundy. <strong>Jitter</strong> to zmienność opóźnienia — zabójca rozmów VoIP. <strong>Utrata</strong> to procent pakietów, które nie dotarły. Wysoka przepustowość nie rekompensuje wysokiego jitteru.</p>' +
                        '<p>Do pomiaru przepustowości użyj <code>iperf3</code> między dwoma własnymi hostami, a nie speedtestu do przypadkowego serwera. Do opóźnienia i utraty — <code>ping</code> i <code>pathping</code>. Do jakości Wi-Fi — <code>netsh wlan show interfaces</code> i raport WLAN.</p>'
                },
                {
                    kind: 'table',
                    title: 'Wartości orientacyjne',
                    head: ['Metryka', 'Dobrze', 'Źle', 'Wpływ'],
                    rows: [
                        ['Opóźnienie LAN', '< 5 ms', '> 20 ms', 'Interaktywność'],
                        ['Opóźnienie internet', '< 50 ms', '> 150 ms', 'Strony, gry, RDP'],
                        ['Jitter', '< 10 ms', '> 30 ms', 'VoIP, wideo'],
                        ['Utrata', '< 0,5%', '> 2%', 'Retransmisje, zacinanie'],
                        ['RSSI Wi-Fi', '> −65 dBm', '< −75 dBm', 'Prędkość i stabilność'],
                        ['Retransmisje TCP', '< 1%', '> 3%', 'Spadek efektywnej przepustowości']
                    ],
                    note: 'Progi zależą od aplikacji. Gra sieciowa zniesie 80 ms, ale nie 5% utraty. Backup zniesie opóźnienie, ale nie 20% utraty.'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'netsh interface ipv4 show subinterfaces',
                            out: '    MTU  MediaSenseState      Bajty wejściowe  Bajty wyjściowe  Interfejs\n-------  ---------------  ----------------  ----------------  ---------\n   1500                1          184920331          20934112  Wi-Fi\n   1500                1           9203314           2093411  Ethernet\n  4294967295          1                 0                 0  Loopback Pseudo-Interface 1'
                        },
                        {
                            cmd: 'netsh int tcp show global',
                            out: 'Parametry Receive Window Auto-Tuning Level : normal\nAdd-On Congestion Control Provider : default\nECN Capability : disabled\nRFC 1323 Timestamps : allowed\nInitial RTO : 3000\nReceive Segment Coalescing State : enabled\nNon Sack RTT Resiliency : disabled\nMax SYN Retransmissions : 2'
                        },
                        {
                            cmd: 'Get-NetAdapterStatistics -Name "Wi-Fi" | Format-List Name, ReceivedBytes, SentBytes, ReceivedUnicastPackets, OutboundUnicastPackets',
                            out: 'Name                    : Wi-Fi\nReceivedBytes           : 184920331\nSentBytes               : 20934112\nReceivedUnicastPackets  : 142331\nOutboundUnicastPackets  : 98211'
                        }
                    ],
                    note: 'MTU 1500 to standard Ethernetu. Statystyki rosnące szybko w tle mogą oznaczać aktualizacje lub backup. Sprawdzaj je w kontekście, nie w izolacji.'
                },
                {
                    kind: 'prose',
                    title: 'MTU i czarna dziura',
                    html: '<p><strong>MTU</strong> to największy pakiet, jaki interfejs może wysłać bez fragmentacji. Ethernet ma 1500 bajtów, ale VPN, PPPoE i niektóre tunele zmniejszają tę wartość. Gdy pakiet jest za duży i ma ustawioną flagę DF (Don\'t Fragment), router powinien odesłać ICMP „Packet Too Big”. Jeśli ICMP jest blokowane, nadawca się o tym nie dowie — powstaje <strong>czarna dziura MTU</strong>.</p>' +
                        '<p>Objaw: małe strony działają, duże pobierania się zawieszają, SSH loguje się, ale „wisi” po wpisaniu dłuższego polecenia. Test: <code>ping -f -l 1472 8.8.8.8</code>. 1472 + 28 bajtów nagłówków = 1500. Jeśli 1472 nie przechodzi, zmniejszaj, aż znajdziesz maksimum.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'ping -f -l 1472 8.8.8.8',
                            out: 'Badanie 8.8.8.8 z 1472 bajtami danych:\nOdpowiedź z 8.8.8.8: bajtów=1472 czas=14ms TTL=117\nOdpowiedź z 8.8.8.8: bajtów=1472 czas=14ms TTL=117'
                        },
                        {
                            cmd: 'ping -f -l 1473 8.8.8.8',
                            out: 'Badanie 8.8.8.8 z 1473 bajtami danych:\nPakiet wymaga fragmentacji, ale flaga DF jest ustawiona.\nUpłynął limit czasu żądania.'
                        }
                    ],
                    note: 'Maksymalny payload 1472 przy MTU 1500. W VPN często maksimum wynosi 1400–1420. Jeśli znajdziesz mniejszą wartość, ustaw MTU interfejsu lub MSS clamping na routerze.'
                },
                {
                    kind: 'callout',
                    tone: 'tip',
                    title: 'MSS clamping na routerze',
                    html: '<p>Nie zawsze możesz zmienić MTU wszystkich klientów. Wtedy na routerze włącz „TCP MSS clamping” (np. <code>ip tcp adjust-mss 1400</code> na Cisco), aby router obniżał rozmiar segmentu w uzgadnianiu TCP. To naprawia czarną dziurę bez dotykania każdego hosta.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: przez VPN duże pliki się zawieszają',
                    intro: '<p>Po połączeniu z VPN poczta i strony działają, ale pobieranie dużych plików zatrzymuje się po kilku sekundach. Małe pliki przechodzą. Co jest przyczyną?</p>',
                    steps: [
                        'Sprawdź MTU interfejsu VPN: <code>netsh interface ipv4 show subinterfaces</code>. Porównaj z 1500.',
                        'Znajdź maksymalny pakiet bez fragmentacji: <code>ping -f -l 1472 8.8.8.8</code>, potem zmniejszaj o 10, aż do sukcesu. Dodaj 28, aby otrzymać MTU.',
                        'Sprawdź, czy ICMP „Packet Too Big” nie jest blokowane. Jeśli ping -f 1472 nie daje błędu, ale duże pliki się psują, możesz mieć czarną dziurę.',
                        'Ustaw MTU na interfejsie VPN: <code>netsh interface ipv4 set subinterface "VPN" mtu=1400 store=persistent</code> (nazwa musi być dokładna).',
                        'Alternatywnie poproś administratora VPN o MSS clamping. To rozwiązanie działa dla wszystkich klientów i nie wymaga zmian lokalnych.',
                        'Przetestuj ponownie duży transfer. Sprawdź, czy problem nie wrócił po zmianie sieci (VPN może mieć różne MTU na różnych trasach).'
                    ],
                    outro: '<p><strong>Wniosek:</strong> „działa dla małych, nie działa dla dużych” to klasyczny podpis MTU. Nie zwiększaj timeoutów — znajdź realny rozmiar pakietu i dopasuj MTU/MSS.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Rozróżniam przepustowość, opóźnienie, jitter i utratę.',
                        'Umiem sprawdzić MTU i przetestować je ping -f.',
                        'Wiem, czym jest czarna dziura MTU.',
                        'Znam różnicę między zmianą MTU hosta a MSS clamping na routerze.'
                    ]
                }
            ]
        },
        {
            id: 'm12-l4',
            module: 'm12',
            title: 'Sześć śledztw z rozwiązaniami',
            summary: 'Prawdziwe scenariusze awarii i pełny tok dochodzenia.',
            lead: 'Wiedza zaczyna działać dopiero wtedy, gdy pojawia się problem. Oto sześć sytuacji, w których typowe odruchy zawodzą. Każda ma ukryte rozwiązanie i uzasadnienie.',
            level: 'ninja',
            minutes: 20,
            objectives: [
                'Połączyć narzędzia w spójny tok śledztwa',
                'Odrzucić błędne hipotezy na podstawie pomiarów',
                'Dobierać rozwiązanie do przyczyny, nie do objawu',
                'Dokumentować wnioski dla następnej osoby'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Jak korzystać z tej lekcji',
                    html: '<p>Przeczytaj scenariusz i spróbuj najpierw samodzielnie zaplanować pierwsze trzy kroki. Dopiero potem rozwiń rozwiązanie. Nie chodzi o zapamiętanie poleceń, ale o kolejność pytań. Każde śledztwo kończy się wnioskiem, który można zapisać w dokumentacji.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Śledztwo 1: „Internet działa tylko w Chrome”',
                    intro: '<p>Użytkownik twierdzi, że Chrome otwiera strony, ale Edge i aplikacja pocztowa nie. System pokazuje „brak połączenia z internetem”. Co jest naprawdę zepsute?</p>',
                    steps: [
                        'Sprawdź, czy to nie cache/proxy w Chrome. Otwórz stronę w trybie incognito i porównaj z <code>curl.exe -I https://example.com</code>. Jeśli curl działa, sieć jest sprawna.',
                        'Sprawdź ustawienia proxy: <code>netsh winhttp show proxy</code> oraz Ustawienia → Sieć → Proxy. Chrome często używa proxy systemowego, ale może mieć własne rozszerzenie.',
                        'Sprawdź DNS i połączenia: <code>Resolve-DnsName example.com</code>, <code>Test-NetConnection example.com -Port 443</code>. Jeśli oba działają, problem jest w aplikacjach, nie w sieci.',
                        'Sprawdź zaporę lub politykę aplikacji. Edge może być blokowany przez regułę, a poczta przez inny port. Porównaj, co dokładnie nie działa.',
                        'Sprawdź, czy „brak internetu” to tylko ikona NCSI. Windows mierzy łączność przez określony adres; jeśli jest blokowany, ikona kłamie, a internet działa.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> „działa w Chrome” nie dowodzi, że sieć jest sprawna, ale często dowodzi, że problem jest w aplikacji, proxy lub wskaźniku NCSI. Zawsze testuj niezależnym narzędziem, np. curl.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Śledztwo 2: połowa portów w nowym switchu nie działa',
                    intro: '<p>Po dodaniu switcha do szafy działa tylko część gniazd. Kable są sprawne, diody świecą. Jak to możliwe?</p>',
                    steps: [
                        'Sprawdź, czy porty nie są administracyjnie wyłączone lub przypisane do złego VLAN-u: <code>show interfaces status</code> i <code>show vlan brief</code>.',
                        'Sprawdź, czy switch nie jest zarządzany i nie ma konfiguracji z poprzedniej instalacji. Nowy sprzęt czasem przychodzi z konfiguracją z demo lub od integratora.',
                        'Sprawdź trunk do reszty sieci: <code>show interfaces trunk</code>. Jeśli allowed VLAN nie obejmuje VLAN-u użytkowników, część portów będzie izolowana.',
                        'Sprawdź, czy porty nie są w trybie access do VLAN-u, który nie ma bramy. Adresacja może działać, ale brak routingu.',
                        'Sprawdź błędy na portach: <code>show interfaces counters errors</code>. CRC, late collisions lub runts mogą wskazywać na zły kabel lub dupleks.',
                        'Porównaj konfigurację z działającym switchem. Najczęściej problem to VLAN lub brak trunk-a, nie uszkodzony sprzęt.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> „połowa portów nie działa” zwykle nie jest awarią sprzętu, a konfiguracją. VLAN, trunk i allowed list to pierwsze miejsca do sprawdzenia.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Śledztwo 3: VPN łączy, ale zasoby firmowe są niedostępne',
                    intro: '<p>VPN nawiązuje połączenie, ping do bramy VPN działa, ale serwer plików i intranet nie odpowiadają. Co sprawdzić?</p>',
                    steps: [
                        'Sprawdź, czy trasy do sieci firmowych są dodane: <code>Get-NetRoute | Where-Object InterfaceAlias -Like "*VPN*"</code>. Brak trasy do 10.0.0.0/8 oznacza split tunneling lub błąd profilu.',
                        'Sprawdź DNS: <code>Resolve-DnsName serwer.firma.lan</code>. Jeśli nazwa nie rozwiązuje się, VPN nie przekazał serwera DNS lub sufiksów.',
                        'Sprawdź, czy firewall VPN nie blokuje portów 445/443. Ping może działać, ale usługa nie.',
                        'Sprawdź, czy nie ma konfliktu podsieci: Twoja domowa sieć 192.168.1.0/24 może kolidować z firmową. Wtedy ruch do „firmowego” adresu idzie lokalnie.',
                        'Sprawdź uprawnienia i grupę VPN. Połączenie może działać, ale polityka nie pozwalać na dostęp do zasobów.',
                        'Porównaj z innym użytkownikiem. Jeśli u niego działa, problem jest w koncie lub profilu, nie w całej VPN.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> VPN to nie tylko tunel. To trasy, DNS, uprawnienia i brak konfliktów podsieci. „Połączono” znaczy tylko, że tunel powstał.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Śledztwo 4: kamera działa w LAN, nie działa z internetu',
                    intro: '<p>Kamera IP odpowiada pod 192.168.1.60. Przekierowanie portu na routerze jest ustawione, ale z zewnątrz nie ma dostępu. Jakie są możliwe przyczyny?</p>',
                    steps: [
                        'Sprawdź, czy kamera nasłuchuje na 0.0.0.0, a nie tylko na localhost. Wiele kamer ma interfejs tylko w LAN — wtedy port forwarding nie pomoże.',
                        'Sprawdź firewall kamery i routera. Reguła musi dotyczyć właściwego portu i protokołu (TCP/UDP).',
                        'Sprawdź CGNAT: porównaj adres WAN routera z publicznym IP. Jeśli to 100.64.x.x lub inny prywatny, operator nie przekazuje ruchu.',
                        'Sprawdź, czy testujesz z zewnątrz. Z tej samej sieci możesz trafić na hairpin NAT i fałszywy sukces.',
                        'Sprawdź, czy operator nie blokuje portu. Niektóre ISP blokują 80/443, ale rzadko niestandardowe porty.',
                        'Jeśli to CGNAT, użyj VPN, IPv6 lub chmurowego pośrednika. Nie wystawiaj kamery bezpośrednio bez zmiany hasła i aktualizacji.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> dostęp z zewnątrz wymaga publicznego adresu i kontroli nad NAT-em. Kamera w LAN za CGNAT nie będzie dostępna bez dodatkowego rozwiązania.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Śledztwo 5: pełny sygnał Wi-Fi, zerowa przepustowość',
                    intro: '<p>Windows pokazuje 100% sygnału, ale prędkość transmisji spada do 1 Mbps, a ping do bramy ma 500 ms. Co się dzieje?</p>',
                    steps: [
                        'Sprawdź <code>netsh wlan show interfaces</code>: signal, receive/transmit rate, channel. Pełny sygnał przy 1 Mbps oznacza interferencję lub problem z klientem, nie z zasięgiem.',
                        'Sprawdź, czy w pobliżu nie ma urządzenia zakłócającego: mikrofalówka, kamera bezprzewodowa, nadajnik 2,4 GHz.',
                        'Zeskanuj sąsiednie sieci: <code>netsh wlan show networks mode=bssid</code>. Jeśli Twój kanał jest zatłoczony, zmień go.',
                        'Sprawdź, czy router nie ogranicza klienta przez QoS lub kontrolę rodzicielską. 1 Mbps to typowy limit, nie przypadkowa wartość.',
                        'Sprawdź sterownik i raport WLAN. Jeśli problem występuje tylko na jednym urządzeniu, to karta/sterownik; jeśli na wszystkich — router lub zakłócenia.',
                        'Przenieś punkt dostępowy lub użyj 5 GHz. Pełny sygnał nie oznacza dobrego SNR.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> procent sygnału to nie przepustowość. Interferencje, limit QoS i sterownik mogą dławić ruch przy doskonałym zasięgu. Zawsze patrz na prędkość transmisji i kanał.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Śledztwo 6: po zmianie DNS strona firmowa nie działa',
                    intro: '<p>Po zmianie DNS na 1.1.1.1 strona wewnętrzna <code>intranet.firma.lan</code> przestała się otwierać, a publiczne strony działają. Jak to naprawić?</p>',
                    steps: [
                        'Sprawdź, czy nazwa jest wewnętrzna: <code>nslookup intranet.firma.lan 1.1.1.1</code> zwróci NXDOMAIN, bo publiczny resolver nie zna strefy prywatnej.',
                        'Sprawdź, jaki DNS był wcześniej: <code>Get-DnsClientServerAddress</code> i konfiguracja DHCP. Firmowy DNS prawdopodobnie obsługiwał strefę split-horizon.',
                        'Przywróć firmowy DNS dla sieci firmowej lub dodaj sufiks wyszukiwania. Publiczny DNS może być dodatkiem, ale nie zastąpi wewnętrznego.',
                        'Sprawdź cache: <code>ipconfig /flushdns</code>, potem ponów zapytanie. Negatywny cache mógł zapamiętać NXDOMAIN.',
                        'Sprawdź, czy VPN nie wymusza własnego DNS. Split tunneling bez DNS firmowego daje dokładnie ten objaw.',
                        'Udokumentuj: dla sieci firmowej używaj firmowego DNS; publiczny tylko jako zapas dla domen publicznych.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> DNS publiczny nie zna twojej strefy wewnętrznej. Zmiana resolvera musi uwzględniać split-horizon i sufiksy. „Szybki DNS” nie zawsze jest kompatybilny z firmą.</p>'
                },
                {
                    kind: 'cards',
                    title: 'Twoja skrzynka narzędziowa',
                    items: [
                        { title: 'Adresacja', html: 'ipconfig /all, Get-NetIPConfiguration, ip addr, ip route' },
                        { title: 'Łączność', html: 'ping, Test-NetConnection, tracert, pathping, mtr' },
                        { title: 'Nazwy', html: 'nslookup, Resolve-DnsName, dig, resolvectl' },
                        { title: 'Porty i usługi', html: 'netstat -ano, Get-NetTCPConnection, ss -tulpn, nmap' },
                        { title: 'Warstwa 2', html: 'arp -a, Get-NetNeighbor, netsh wlan, tcpdump' },
                        { title: 'Aplikacja', html: 'curl.exe, Invoke-WebRequest, nagłówki i kody HTTP' }
                    ]
                },
                {
                    kind: 'checklist',
                    title: 'Koniec ścieżki — co dalej',
                    items: [
                        'Umiem zaplanować śledztwo, zanim wpiszę pierwsze polecenie.',
                        'Potrafię uzasadnić każdy krok pomiarem.',
                        'Rozwiązuję przyczynę, nie tylko objaw.',
                        'Zapisuję wnioski i konfigurację, żeby następna osoba nie zaczynała od zera.'
                    ]
                }
            ]
        }
    ]);
})(window.NETQUEST);
