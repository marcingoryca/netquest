/* Moduł 10 — Routery: Cisco IOS */
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm10-l1',
            module: 'm10',
            title: 'Anatomia Cisco IOS',
            summary: 'Tryby, interfejsy, zapis konfiguracji i pierwsze bezpieczne wejście.',
            lead: 'IOS wygląda jak stary terminal, bo jest nim. Ma jednak precyzyjną hierarchię trybów. Zrozum, gdzie jesteś, a połowa błędów „invalid input” zniknie.',
            level: 'ninja',
            minutes: 16,
            objectives: [
                'Rozpoznać tryby EXEC i konfiguracji',
                'Ustawić nazwę, hasło i adres interfejsu',
                'Zapisać konfigurację i zweryfikować stan',
                'Włączyć SSH zamiast Telnetu'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Tryby IOS — gdzie jesteś',
                    html: '<p>Po połączeniu z konsolą router wita promptem <code>Router&gt;</code>. To <strong>user EXEC</strong>: można sprawdzić podstawowe informacje, ale nie zmienić konfiguracji. <code>enable</code> przenosi do <strong>privileged EXEC</strong> (<code>#</code>), gdzie działa <code>show running-config</code> i zapis.</p>' +
                        '<p><code>configure terminal</code> wchodzi do <strong>global configuration</strong> (<code>(config)#</code>). Z niej przechodzisz do konfiguracji interfejsu (<code>(config-if)#</code>), routera (<code>(config-router)#</code>) lub linii (<code>(config-line)#</code>). <code>exit</code> cofa o jeden poziom, <code>end</code> wraca od razu do privileged EXEC. Każda komenda działa tylko w swoim trybie — to najczęstsza przyczyna błędów początkujących.</p>'
                },
                {
                    kind: 'table',
                    title: 'Tryby i typowe polecenia',
                    head: ['Tryb', 'Prompt', 'Co można'],
                    rows: [
                        ['User EXEC', '<code>Router&gt;</code>', 'ping, traceroute, show (ograniczone)'],
                        ['Privileged EXEC', '<code>Router#</code>', 'show running-config, copy, reload, debug'],
                        ['Global config', '<code>Router(config)#</code>', 'hostname, routing, ACL, DHCP'],
                        ['Interface config', '<code>Router(config-if)#</code>', 'ip address, no shutdown, switchport'],
                        ['Line config', '<code>Router(config-line)#</code>', 'password, login, transport input'],
                        ['Router config', '<code>Router(config-router)#</code>', 'network, router-id, redistribute']
                    ],
                    note: 'Znak zapytania ? pokazuje dostępne komendy w danym trybie. Tab dopełnia nazwę. To najszybsza dokumentacja, jaka istnieje.'
                },
                {
                    kind: 'terminal',
                    os: 'ios',
                    title: 'Cisco IOS — konsola',
                    entries: [
                        { prompt: 'Router>', cmd: 'enable', out: 'Router#' },
                        { prompt: 'Router#', cmd: 'configure terminal', out: 'Enter configuration commands, one per line.  End with CNTL/Z.\nRouter(config)#' },
                        { prompt: 'Router(config)#', cmd: 'hostname R1', out: 'R1(config)#' },
                        { prompt: 'R1(config)#', cmd: 'enable secret Class123!', out: 'R1(config)#' },
                        { prompt: 'R1(config)#', cmd: 'interface GigabitEthernet0/0', out: 'R1(config-if)#' },
                        { prompt: 'R1(config-if)#', cmd: 'ip address 192.168.1.1 255.255.255.0', out: 'R1(config-if)#' },
                        { prompt: 'R1(config-if)#', cmd: 'no shutdown', out: 'R1(config-if)#\n%LINK-3-UPDOWN: Interface GigabitEthernet0/0, changed state to up\n%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/0, changed state to up' },
                        { prompt: 'R1(config-if)#', cmd: 'end', out: 'R1#' }
                    ],
                    note: 'Po zmianie hostname prompt od razu się zmienia. „no shutdown” jest konieczne — interfejsy administracyjnie wyłączone nie przepuszczają ruchu, nawet jeśli kabel jest podłączony.'
                },
                {
                    kind: 'terminal',
                    os: 'ios',
                    title: 'Cisco IOS — weryfikacja i zapis',
                    entries: [
                        { prompt: 'R1#', cmd: 'show ip interface brief', out: 'Interface              IP-Address      OK? Method Status                Protocol\nGigabitEthernet0/0     192.168.1.1     YES manual up                    up\nGigabitEthernet0/1     unassigned      YES unset  administratively down down' },
                        { prompt: 'R1#', cmd: 'copy running-config startup-config', out: 'Destination filename [startup-config]?\nBuilding configuration...\n[OK]' },
                        { prompt: 'R1#', cmd: 'show running-config | include hostname|secret', out: 'hostname R1\nenable secret 9 $9$...' }
                    ],
                    note: 'Konfiguracja działa od razu w running-config, ale po restarcie wróci startup-config. Zapisuj po każdej większej zmianie. „write memory” to starszy skrót.'
                },
                {
                    kind: 'prose',
                    title: 'Bezpieczne zarządzanie: SSH zamiast Telnetu',
                    html: '<p>Telnet przesyła hasła jawnym tekstem. SSH szyfruje sesję. Minimalna konfiguracja:</p>' +
                        '<ul>' +
                        '<li><code>username admin secret SilneHaslo!</code> — konto lokalne.</li>' +
                        '<li><code>crypto key generate rsa modulus 2048</code> — para kluczy dla SSH.</li>' +
                        '<li><code>ip domain-name example.lan</code> — wymagane do wygenerowania klucza.</li>' +
                        '<li><code>line vty 0 4</code>, <code>login local</code>, <code>transport input ssh</code> — tylko SSH.</li>' +
                        '<li><code>service password-encryption</code> — maskuje hasła w konfiguracji, ale nie zastępuje silnych haseł.</li>' +
                        '</ul>' +
                        '<p>Hasło <code>enable secret</code> jest zahaszowane, <code>enable password</code> — nie. Zawsze używaj <code>secret</code>.</p>'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'Running vs startup config',
                    html: '<p>Zmiany w IOS są natychmiast aktywne, ale ulotne. Jeśli zapomnisz <code>copy running-config startup-config</code>, restart przywróci poprzedni stan. Zanim zapiszesz, sprawdź <code>show running-config</code> — nadpisujesz ostatnią działającą konfigurację.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: nowy router, tylko konsola',
                    os: 'ios',
                    intro: '<p>Masz świeży router Cisco i kabel konsolowy. Chcesz ustawić nazwę, adres LAN, hasło uprzywilejowane i zapisać konfigurację. Jak wygląda minimalna ścieżka?</p>',
                    steps: [
                        'Połącz się konsolą (np. PuTTY, 9600 8N1) i naciśnij Enter. Zobaczysz prompt <code>Router&gt;</code> lub kreator początkowy.',
                        'Wejdź w tryb uprzywilejowany: <code>enable</code>. Jeśli kreator pyta o konfigurację, możesz ją pominąć i przejść do CLI.',
                        'Ustaw nazwę i hasło: <code>configure terminal</code>, <code>hostname R1</code>, <code>enable secret ...</code>.',
                        'Skonfiguruj interfejs LAN: <code>interface GigabitEthernet0/0</code>, <code>ip address 192.168.1.1 255.255.255.0</code>, <code>no shutdown</code>.',
                        'Sprawdź stan: <code>show ip interface brief</code>. Status „up/up” oznacza, że warstwa 1 i 2 działają.',
                        'Zapisz: <code>copy running-config startup-config</code>. Następnie skonfiguruj SSH i przetestuj logowanie z komputera w LAN.'
                    ],
                    entries: [
                        { prompt: 'Router>', cmd: 'enable', out: 'Router#' },
                        { prompt: 'Router#', cmd: 'configure terminal', out: 'Router(config)#' },
                        { prompt: 'Router(config)#', cmd: 'hostname R1', out: 'R1(config)#' },
                        { prompt: 'R1(config)#', cmd: 'interface GigabitEthernet0/0', out: 'R1(config-if)#' },
                        { prompt: 'R1(config-if)#', cmd: 'ip address 192.168.1.1 255.255.255.0', out: 'R1(config-if)#' },
                        { prompt: 'R1(config-if)#', cmd: 'no shutdown', out: 'R1(config-if)#' },
                        { prompt: 'R1(config-if)#', cmd: 'end', out: 'R1#' },
                        { prompt: 'R1#', cmd: 'copy running-config startup-config', out: 'Destination filename [startup-config]?\nBuilding configuration...\n[OK]' }
                    ],
                    outro: '<p><strong>Wniosek:</strong> najpierw tryb, potem komenda. Jeśli IOS mówi „invalid input”, w 90% przypadków jesteś w złym trybie albo użyłeś złej składni. <code>?</code> i <code>show running-config</code> to Twoi najlepsi doradcy.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Rozpoznaję tryb po promptcie.',
                        'Wiem, że no shutdown jest wymagane dla interfejsu.',
                        'Zapisuję konfigurację przez copy running-config startup-config.',
                        'Używam enable secret i SSH zamiast Telnetu.'
                    ]
                }
            ]
        },
        {
            id: 'm10-l2',
            module: 'm10',
            title: 'Routing statyczny i domyślny',
            summary: 'Trasy, next-hop, administrative distance i dwie strony rozmowy.',
            lead: 'Router zna tylko sieci bezpośrednio podłączone. Resztę musi się nauczyć — statycznie lub dynamicznie. Routing statyczny jest prosty, ale wymaga, aby obie strony miały drogę powrotną.',
            level: 'ninja',
            minutes: 16,
            objectives: [
                'Odczytać tabelę routingu IOS',
                'Dodać trasę statyczną i domyślną',
                'Wyjaśnić rolę administrative distance',
                'Zdiagnozować brak trasy powrotnej'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Trzy źródła tras',
                    html: '<p>Router buduje tabelę z trzech źródeł: <strong>connected</strong> (sieci bezpośrednio podłączone), <strong>static</strong> (wpisane ręcznie) i <strong>dynamic</strong> (OSPF, BGP itd.). W tabeli zobaczysz kody: <code>C</code> dla connected, <code>L</code> dla adresu lokalnego interfejsu, <code>S</code> dla statycznej, <code>S*</code> dla domyślnej.</p>' +
                        '<p>Trasa statyczna ma postać <code>ip route sieć maska next-hop</code>. Next-hop musi być osiągalny przez interfejs, który jest up. Jeśli wskażesz adres spoza podsieci, router odrzuci trasę. <strong>Administrative distance</strong> (AD) określa zaufanie do źródła: connected 0, static 1, EIGRP 90, OSPF 110. Niższa wartość wygrywa przy tym samym prefiksie.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'ios',
                    title: 'Cisco IOS — konfiguracja',
                    entries: [
                        { prompt: 'R1(config)#', cmd: 'ip route 192.168.2.0 255.255.255.0 10.0.0.2', out: 'R1(config)#' },
                        { prompt: 'R1(config)#', cmd: 'ip route 0.0.0.0 0.0.0.0 203.0.113.1', out: 'R1(config)#' },
                        { prompt: 'R1#', cmd: 'show ip route', out: 'Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP\n       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area\n       * - candidate default, U - per-user static route\n\nGateway of last resort is 203.0.113.1 to network 0.0.0.0\n\nS*    0.0.0.0/0 [1/0] via 203.0.113.1\n      10.0.0.0/8 is variably subnetted, 2 subnets, 2 masks\nC        10.0.0.0/30 is directly connected, GigabitEthernet0/1\nL        10.0.0.1/32 is directly connected, GigabitEthernet0/1\n      192.168.1.0/24 is variably subnetted, 2 subnets, 2 masks\nC        192.168.1.0/24 is directly connected, GigabitEthernet0/0\nL        192.168.1.1/32 is directly connected, GigabitEthernet0/0\nS     192.168.2.0/24 [1/0] via 10.0.0.2' }
                    ],
                    note: '[1/0] oznacza administrative distance 1 i metric 0. „Gateway of last resort” to trasa domyślna używana, gdy nie ma bardziej szczegółowego dopasowania.'
                },
                {
                    kind: 'table',
                    title: 'Kody w tabeli tras',
                    head: ['Kod', 'Znaczenie', 'Uwagi'],
                    rows: [
                        ['C', 'Connected', 'Sieć bezpośrednio na interfejsie'],
                        ['L', 'Local', 'Adres samego interfejsu (/32)'],
                        ['S', 'Static', 'Wpisana ręcznie'],
                        ['S*', 'Static default', 'Trasa domyślna 0.0.0.0/0'],
                        ['O', 'OSPF', 'Nauczona dynamicznie'],
                        ['D', 'EIGRP', 'Nauczona dynamicznie'],
                        ['R', 'RIP', 'Nauczona dynamicznie'],
                        ['*', 'Candidate default', 'Kandydat na trasę domyślną']
                    ],
                    note: 'Brak trasy do sieci oznacza, że router ją odrzuci. Nie ma „domyślnego szukania” — musi istnieć pasujący wpis.'
                },
                {
                    kind: 'prose',
                    title: 'Droga powrotna jest równie ważna',
                    html: '<p>Komputer A pinguje komputer B. Pakiet żądania dociera do B, ale odpowiedź nie ma trasy do A — więc ping nie działa. To klasyczny <strong>asymmetric routing</strong> lub brak trasy powrotnej. Zawsze sprawdzaj oba routery i oba kierunki.</p>' +
                        '<p>W sieci z dwoma routerami każdy potrzebuje trasy do zdalnej LAN-u. Można to zrobić statycznie, domyślną trasą w stronę ISP lub routingiem dynamicznym. Domyślna trasa działa dobrze w topologii gwiazdy (jeden router dostępowy), ale nie zastąpi tras w sieci z wieloma ścieżkami.</p>'
                },
                {
                    kind: 'callout',
                    tone: 'tip',
                    title: 'Floating static route',
                    html: '<p>Możesz dodać zapasową trasę statyczną z wyższą AD, np. <code>ip route 0.0.0.0 0.0.0.0 198.51.100.1 200</code>. Będzie używana tylko wtedy, gdy trasa główna zniknie. To prosty failover bez protokołu dynamicznego.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: dwie LAN-y nie widzą się',
                    os: 'ios',
                    intro: '<p>R1 ma LAN 192.168.1.0/24, R2 ma LAN 192.168.2.0/24, a łącze między nimi to 10.0.0.0/30. Komputery pingują swoje bramy, ale nie siebie nawzajem. Co sprawdzić?</p>',
                    steps: [
                        'Sprawdź interfejsy: na obu routerach <code>show ip interface brief</code>. Wszystkie potrzebne porty muszą być up/up.',
                        'Sprawdź adresy i maski. Łącze między routerami musi być w tej samej podsieci, a bramy komputerów muszą wskazywać lokalne routery.',
                        'Dodaj trasy: na R1 <code>ip route 192.168.2.0 255.255.255.0 10.0.0.2</code>, na R2 <code>ip route 192.168.1.0 255.255.255.0 10.0.0.1</code>.',
                        'Sprawdź tabele: <code>show ip route</code> na obu routerach. Trasa musi mieć kod S lub C, a next-hop musi być osiągalny.',
                        'Przetestuj z routera: <code>ping 192.168.2.1 source 192.168.1.1</code>. Potem z komputera. Jeśli router pinguje, a komputer nie, sprawdź bramę i firewall hosta.'
                    ],
                    entries: [
                        { prompt: 'R1#', cmd: 'show ip route 192.168.2.0', out: 'Routing entry for 192.168.2.0/24\n  Known via "static", distance 1, metric 0\n  Routing Descriptor Blocks:\n  * 10.0.0.2\n      Route metric is 0, traffic share count is 1' },
                        { prompt: 'R1#', cmd: 'ping 192.168.2.10 source 192.168.1.1', out: 'Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to 192.168.2.10, timeout is 2 seconds:\nPacket sent with a source address of 192.168.1.1\n!!!!!\nSuccess rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms' }
                    ],
                    outro: '<p><strong>Wniosek:</strong> routing to umowa dwustronna. Obie strony muszą znać drogę. „Ping nie działa” nie oznacza, że trasa nie istnieje w jedną stronę — sprawdzaj oba routery i oba kierunki.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Czytam kody C, L, S i S* w tabeli tras.',
                        'Umiem dodać trasę statyczną i domyślną.',
                        'Wiem, że next-hop musi być osiągalny.',
                        'Sprawdzam trasę powrotną, nie tylko żądanie.'
                    ]
                }
            ]
        },
        {
            id: 'm10-l3',
            module: 'm10',
            title: 'DHCP, NAT i ACL na routerze',
            summary: 'Serwer adresów, tłumaczenie i filtr w jednym urządzeniu.',
            lead: 'Router dostępowy robi zwykle trzy rzeczy naraz: rozdaje adresy, tłumaczy je na publiczne i filtruje ruch. Każda z nich ma własne pułapki i własne polecenia weryfikacji.',
            level: 'ninja',
            minutes: 18,
            objectives: [
                'Skonfigurować pulę DHCP na IOS',
                'Włączyć PAT z ACL',
                'Napisać prostą ACL rozszerzoną',
                'Zweryfikować translacje i dzierżawy'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'DHCP na routerze',
                    html: '<p>Router Cisco może być serwerem DHCP. Tworzysz pulę, wykluczasz adresy infrastruktury, ustawiasz bramę i DNS. Klienci w LAN dostają adres automatycznie, a router staje się ich bramą.</p>' +
                        '<p>Kolejność: najpierw <code>ip dhcp excluded-address</code>, potem <code>ip dhcp pool</code>. Wyklucz co najmniej adres routera, przełączników i serwerów. Bez tego DHCP może przydzielić adres bramy komputerowi — i sieć „losowo” przestanie działać.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'ios',
                    title: 'Cisco IOS — DHCP',
                    entries: [
                        { prompt: 'R1(config)#', cmd: 'ip dhcp excluded-address 192.168.1.1 192.168.1.20', out: 'R1(config)#' },
                        { prompt: 'R1(config)#', cmd: 'ip dhcp pool LAN', out: 'R1(dhcp-config)#' },
                        { prompt: 'R1(dhcp-config)#', cmd: 'network 192.168.1.0 255.255.255.0', out: 'R1(dhcp-config)#' },
                        { prompt: 'R1(dhcp-config)#', cmd: 'default-router 192.168.1.1', out: 'R1(dhcp-config)#' },
                        { prompt: 'R1(dhcp-config)#', cmd: 'dns-server 1.1.1.1 9.9.9.9', out: 'R1(dhcp-config)#' },
                        { prompt: 'R1(dhcp-config)#', cmd: 'lease 0 8', out: 'R1(dhcp-config)#' },
                        { prompt: 'R1(dhcp-config)#', cmd: 'exit', out: 'R1(config)#' },
                        { prompt: 'R1#', cmd: 'show ip dhcp binding', out: 'Bindings from all pools not associated with VRF:\nIP address      Client-ID/              Lease expiration        Type\n                Hardware address/\n                User name\n192.168.1.21    0100.1a2b.3c4d.5e      Dec 11 2026 08:14 AM    Automatic' }
                    ],
                    note: '„lease 0 8” oznacza 0 dni i 8 godzin. Bez parametru lease domyślna wartość to 1 dzień. Sprawdź też „show ip dhcp pool”, żeby zobaczyć zajętość puli.'
                },
                {
                    kind: 'prose',
                    title: 'NAT i PAT',
                    html: '<p>NAT na IOS wymaga oznaczenia interfejsów jako <code>ip nat inside</code> i <code>ip nat outside</code>. Następnie definiujesz ACL z adresami wewnętrznymi i włączasz translację:</p>' +
                        '<ul>' +
                        '<li><code>access-list 1 permit 192.168.1.0 0.0.0.255</code> — wildcard mask, nie subnet mask.</li>' +
                        '<li><code>ip nat inside source list 1 interface GigabitEthernet0/1 overload</code> — PAT na adres interfejsu WAN.</li>' +
                        '<li><code>ip nat inside source static tcp 192.168.1.50 8080 interface GigabitEthernet0/1 8080</code> — statyczne przekierowanie portu.</li>' +
                        '</ul>' +
                        '<p>ACL użyta do NAT nie filtruje ruchu — tylko wybiera, które adresy podlegają translacji. Do filtrowania służy osobna ACL na interfejsie.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'ios',
                    title: 'Cisco IOS — NAT i weryfikacja',
                    entries: [
                        { prompt: 'R1(config)#', cmd: 'interface GigabitEthernet0/0', out: 'R1(config-if)#' },
                        { prompt: 'R1(config-if)#', cmd: 'ip nat inside', out: 'R1(config-if)#' },
                        { prompt: 'R1(config-if)#', cmd: 'exit', out: 'R1(config)#' },
                        { prompt: 'R1(config)#', cmd: 'interface GigabitEthernet0/1', out: 'R1(config-if)#' },
                        { prompt: 'R1(config-if)#', cmd: 'ip nat outside', out: 'R1(config-if)#' },
                        { prompt: 'R1(config-if)#', cmd: 'exit', out: 'R1(config)#' },
                        { prompt: 'R1(config)#', cmd: 'access-list 1 permit 192.168.1.0 0.0.0.255', out: 'R1(config)#' },
                        { prompt: 'R1(config)#', cmd: 'ip nat inside source list 1 interface GigabitEthernet0/1 overload', out: 'R1(config)#' },
                        { prompt: 'R1#', cmd: 'show ip nat translations', out: 'Pro  Inside global         Inside local          Outside local         Outside global\ntcp  203.0.113.5:1024      192.168.1.42:52344    93.184.216.34:443     93.184.216.34:443\nicmp 203.0.113.5:1         192.168.1.42:1        8.8.8.8:1             8.8.8.8:1' }
                    ],
                    note: 'Inside local to adres prywatny, inside global to publiczny. „overload” oznacza PAT, czyli wiele urządzeń za jednym adresem. Bez niego potrzebowałbyś puli publicznych adresów.'
                },
                {
                    kind: 'prose',
                    title: 'ACL: kolejność i domyślne deny',
                    html: '<p>ACL czyta reguły od góry do dołu i zatrzymuje się na pierwszym dopasowaniu. Na końcu każdej ACL działa ukryte <code>deny any</code>. Jeśli dodasz permit po regule deny, która już pasuje, permit nigdy nie zadziała. Zawsze umieszczaj najbardziej szczegółowe reguły na górze.</p>' +
                        '<p>ACL standardowa filtruje tylko po źródle (numery 1–99, 1300–1999). Rozszerzona filtruje źródło, cel, protokół i port (100–199, 2000–2699). Standardową umieszczaj blisko celu, rozszerzoną blisko źródła — to ogranicza niepotrzebny ruch.</p>'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'Wildcard mask to nie maska podsieci',
                    html: '<p>W ACL Cisco <code>0.0.0.255</code> oznacza „dowolny host w tej podsieci”, a <code>0.0.0.0</code> — dokładny adres. Maska podsieci 255.255.255.0 w ACL da zupełnie inny (błędny) wynik. Wildcard to odwrotność maski: 0 = musi się zgadzać, 1 = dowolny bit.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: komputery dostają adres, ale nie mają internetu',
                    os: 'ios',
                    intro: '<p>Po skonfigurowaniu DHCP i NAT klienci dostają adresy 192.168.1.x, ale nie otwierają stron. Ping do bramy działa. Przejdź przez listę kontrolną IOS.</p>',
                    steps: [
                        'Sprawdź dzierżawy i bramę: <code>show ip dhcp binding</code> oraz <code>show ip dhcp pool</code>. Klient musi mieć bramę 192.168.1.1 i DNS.',
                        'Sprawdź interfejsy NAT: <code>show ip nat statistics</code>. Inside i outside muszą być przypisane do właściwych interfejsów.',
                        'Sprawdź ACL NAT: <code>show access-lists</code>. Reguła permit musi obejmować podsieć klientów. Pamiętaj o ukrytym deny.',
                        'Sprawdź translacje: <code>show ip nat translations</code>. Brak wpisów oznacza, że ruch nie wchodzi do NAT lub ACL go nie kwalifikuje.',
                        'Sprawdź trasę domyślną i WAN: <code>show ip route</code>, <code>show ip interface brief</code>. NAT bez trasy do internetu nic nie da.',
                        'Sprawdź DNS klienta: <code>nslookup</code>. Częsty błąd to brak opcji DNS w puli DHCP.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> DHCP, NAT i routing to trzy niezależne warstwy konfiguracji. Adres działa, ale internet nie — zwykle problem jest w NAT, ACL lub trasie domyślnej. Weryfikuj każdą warstwę osobno.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Umiem skonfigurować pulę DHCP i wykluczyć adresy.',
                        'Wiem, że ACL do NAT nie filtruje ruchu.',
                        'Rozumiem wildcard mask.',
                        'Sprawdzam translacje, trasę domyślną i DNS razem.'
                    ]
                }
            ]
        },
        {
            id: 'm10-l4',
            module: 'm10',
            title: 'VLAN, trunk i routing między VLAN-ami',
            summary: 'Jeden switch, wiele sieci i router-on-a-stick.',
            lead: 'VLAN dzieli fizyczny switch na logiczne segmenty. Trunk przenosi wiele VLAN-ów jednym kablem, a router lub przełącznik L3 nadaje im bramy. To fundament sieci biurowych.',
            level: 'ninja',
            minutes: 18,
            objectives: [
                'Utworzyć VLAN i przypisać porty access',
                'Skonfigurować trunk 802.1Q',
                'Skonfigurować bramy przez subinterfejsy',
                'Zweryfikować VLAN-y i routing'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Access, trunk, VLAN',
                    html: '<p><strong>Port access</strong> należy do jednego VLAN-u i obsługuje urządzenia końcowe. <strong>Port trunk</strong> przenosi wiele VLAN-ów, oznaczając ramki tagiem 802.1Q. Komputer zwykle nie rozumie tagów, więc jego port musi być access. Router lub przełącznik L3 potrzebuje trunk-a, żeby zobaczyć wszystkie VLAN-y.</p>' +
                        '<p>Każdy VLAN powinien mieć osobną podsieć IP i bramę. VLAN bez bramy to izolowany segment warstwy 2 — urządzenia widzą się w ramach VLAN-u, ale nie wychodzą poza niego. To przydatne dla IoT lub sieci gościnnej, ale nie dla biura.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'ios',
                    title: 'Cisco IOS — switch',
                    entries: [
                        { prompt: 'SW1(config)#', cmd: 'vlan 10', out: 'SW1(config-vlan)#' },
                        { prompt: 'SW1(config-vlan)#', cmd: 'name BIURO', out: 'SW1(config-vlan)#' },
                        { prompt: 'SW1(config-vlan)#', cmd: 'vlan 20', out: 'SW1(config-vlan)#' },
                        { prompt: 'SW1(config-vlan)#', cmd: 'name GUEST', out: 'SW1(config-vlan)#' },
                        { prompt: 'SW1(config-vlan)#', cmd: 'exit', out: 'SW1(config)#' },
                        { prompt: 'SW1(config)#', cmd: 'interface range GigabitEthernet0/1-2', out: 'SW1(config-if-range)#' },
                        { prompt: 'SW1(config-if-range)#', cmd: 'switchport mode access', out: 'SW1(config-if-range)#' },
                        { prompt: 'SW1(config-if-range)#', cmd: 'switchport access vlan 10', out: 'SW1(config-if-range)#' },
                        { prompt: 'SW1(config-if-range)#', cmd: 'exit', out: 'SW1(config)#' },
                        { prompt: 'SW1(config)#', cmd: 'interface GigabitEthernet0/24', out: 'SW1(config-if)#' },
                        { prompt: 'SW1(config-if)#', cmd: 'switchport mode trunk', out: 'SW1(config-if)#' },
                        { prompt: 'SW1(config-if)#', cmd: 'switchport trunk allowed vlan 10,20', out: 'SW1(config-if)#' }
                    ],
                    note: 'Na przełącznikach warstwy 2 interfejsy są domyślnie w VLAN 1. Nie zostawiaj portów użytkowników w VLAN 1 bez powodu — to domyślna sieć zarządzania i ruchu.'
                },
                {
                    kind: 'terminal',
                    os: 'ios',
                    title: 'Cisco IOS — weryfikacja',
                    entries: [
                        { prompt: 'SW1#', cmd: 'show vlan brief', out: 'VLAN Name                             Status    Ports\n---- -------------------------------- --------- -------------------------------\n1    default                          active    Gi0/3, Gi0/4\n10   BIURO                            active    Gi0/1, Gi0/2\n20   GUEST                            active    Gi0/5\n1002 fddi-default                     act/unsup\n1003 token-ring-default               act/unsup' },
                        { prompt: 'SW1#', cmd: 'show interfaces trunk', out: 'Port        Mode         Encapsulation  Status        Native vlan\nGi0/24      on           802.1q         trunking      1\n\nPort        Vlans allowed on trunk\nGi0/24      10,20\n\nPort        Vlans allowed and active in management domain\nGi0/24      10,20' }
                    ],
                    note: '„Vlans allowed on trunk” musi zawierać wszystkie potrzebne VLAN-y. Domyślnie trunk przepuszcza wszystkie, ale ograniczenie jest dobrą praktyką bezpieczeństwa.'
                },
                {
                    kind: 'terminal',
                    os: 'ios',
                    title: 'Cisco IOS — router-on-a-stick',
                    entries: [
                        { prompt: 'R1(config)#', cmd: 'interface GigabitEthernet0/0', out: 'R1(config-if)#' },
                        { prompt: 'R1(config-if)#', cmd: 'no shutdown', out: 'R1(config-if)#' },
                        { prompt: 'R1(config-if)#', cmd: 'interface GigabitEthernet0/0.10', out: 'R1(config-subif)#' },
                        { prompt: 'R1(config-subif)#', cmd: 'encapsulation dot1Q 10', out: 'R1(config-subif)#' },
                        { prompt: 'R1(config-subif)#', cmd: 'ip address 192.168.10.1 255.255.255.0', out: 'R1(config-subif)#' },
                        { prompt: 'R1(config-subif)#', cmd: 'interface GigabitEthernet0/0.20', out: 'R1(config-subif)#' },
                        { prompt: 'R1(config-subif)#', cmd: 'encapsulation dot1Q 20', out: 'R1(config-subif)#' },
                        { prompt: 'R1(config-subif)#', cmd: 'ip address 192.168.20.1 255.255.255.0', out: 'R1(config-subif)#' },
                        { prompt: 'R1#', cmd: 'show ip route connected', out: 'C    192.168.10.0/24 is directly connected, GigabitEthernet0/0.10\nC    192.168.20.0/24 is directly connected, GigabitEthernet0/0.20' }
                    ],
                    note: 'Subinterfejs musí mieć ten sam numer VLAN w encapsulation dot1Q co tag na trunku. Literówka = brak ruchu, mimo poprawnych adresów.'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'Native VLAN i niezgodność trunków',
                    html: '<p>Niezgody native VLAN lub allowed VLAN powodują trudne do wykrycia problemy: część ruchu przechodzi, część nie. Na obu końcach trunk-a ustaw tę samą native VLAN (najlepiej nieużywaną, np. 999) i jawnie ogranicz allowed VLAN. Sprawdzaj <code>show interfaces trunk</code> po obu stronach.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: VLAN 20 nie ma internetu',
                    os: 'ios',
                    intro: '<p>VLAN 10 działa, VLAN 20 nie pinguje bramy 192.168.20.1. Porty access są przypisane, trunk skonfigurowany. Co sprawdzić?</p>',
                    steps: [
                        'Sprawdź, czy VLAN 20 istnieje i ma aktywne porty: <code>show vlan brief</code>. VLAN musi być active, a port w odpowiedniej kolumnie.',
                        'Sprawdź trunk: <code>show interfaces trunk</code>. VLAN 20 musi być w „Vlans allowed on trunk” i „allowed and active”.',
                        'Sprawdź subinterfejs routera: <code>show ip interface brief</code>. Gi0/0.20 musi być up/up i mieć adres 192.168.20.1.',
                        'Sprawdź encapsulation: <code>show running-config interface Gi0/0.20</code>. Numer dot1Q musi wynosić 20.',
                        'Sprawdź, czy port routera jest trunk-iem i czy native VLAN nie powoduje problemu. Na przełączniku ustaw port do routera jako trunk.',
                        'Przetestuj z hosta: <code>ping 192.168.20.1</code>, potem <code>ping 8.8.8.8</code>. Jeśli brama działa, a internet nie, wróć do NAT i trasy domyślnej.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> VLAN to łańcuch: port access → VLAN → trunk → subinterfejs → trasa. Przerwa w dowolnym ogniwie daje ten sam objaw. Weryfikuj po kolei, a nie wszystko naraz.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Wiem, czym różni się port access od trunk.',
                        'Umiem sprawdzić allowed VLAN na trunku.',
                        'Rozumiem encapsulation dot1Q na subinterfejsie.',
                        'Każdy VLAN ma osobną podsieć i bramę.'
                    ]
                }
            ]
        }
    ]);
})(window.NETQUEST);
