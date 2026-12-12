/* Moduł 08 — Firewall i bezpieczeństwo */
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm08-l1',
            module: 'm08',
            title: 'Windows Defender Firewall',
            summary: 'Profile, reguły i dlaczego „wyłącz firewall” to zły test.',
            lead: 'Firewall nie jest wrogiem. Jest filtrem, który podejmuje decyzje na podstawie profilu, programu, portu i kierunku. Zamiast go wyłączać, naucz się dodawać precyzyjne reguły.',
            level: 'advanced',
            minutes: 15,
            objectives: [
                'Rozróżnić profile Domain, Private i Public',
                'Odczytać istniejące reguły',
                'Dodać regułę dla aplikacji lub portu',
                'Sprawdzić, który profil jest aktywny'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Trzy profile, trzy poziomy zaufania',
                    html: '<p>Windows wybiera profil na podstawie sieci, do której jest podłączony. <strong>Domain</strong> dotyczy domeny firmowej, <strong>Private</strong> — zaufanej sieci domowej, <strong>Public</strong> — kawiarni, lotniska, hotelu. Domyślnie ruch przychodzący jest blokowany, a wychodzący dozwolony.</p>' +
                        '<p>Reguła ma kierunek, program lub port, protokół, profil, akcję i zakres adresów. To dlatego „otworzyłem port” może nie działać: reguła mogła zostać dodana tylko dla profilu Private, a sieć jest rozpoznana jako Public. Albo reguła dotyczy TCP, a usługa używa UDP.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell (administrator)',
                    entries: [
                        {
                            cmd: 'Get-NetFirewallProfile | Format-Table Name, Enabled, DefaultInboundAction, DefaultOutboundAction -AutoSize',
                            out: 'Name    Enabled DefaultInboundAction DefaultOutboundAction\n----    ------- ------------------- --------------------\nDomain     True Block               Allow\nPrivate    True Block               Allow\nPublic     True Block               Allow'
                        },
                        {
                            cmd: 'Get-NetFirewallRule -Direction Inbound -Enabled True | Where-Object DisplayName -Like "*8080*" | Format-List DisplayName, Profile, Action',
                            out: 'DisplayName : NetQuest App 8080\nProfile     : Private\nAction      : Allow'
                        }
                    ],
                    note: 'Jeśli reguła ma Profile „Private”, a Windows uznał sieć za Public, ruch nadal będzie blokowany. Sprawdź profil: <code>Get-NetConnectionProfile</code>.'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell (administrator)',
                    entries: [
                        {
                            cmd: 'New-NetFirewallRule -DisplayName "NetQuest App 8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow -Profile Private',
                            out: 'Name                  : NetQuest App 8080\nDisplayName           : NetQuest App 8080\nEnabled               : True\nProfile               : Private\nDirection             : Inbound\nAction                : Allow\nProtocol              : TCP\nLocalPort             : 8080'
                        }
                    ],
                    note: 'Nazwa reguły powinna mówić, czego dotyczy. Nie dodawaj reguły „Any/Any/Allow” tylko po to, żeby coś zadziałało. Otwieraj konkretny port, protokół i profil.'
                },
                {
                    kind: 'table',
                    title: 'Anatomia reguły',
                    head: ['Pole', 'Znaczenie', 'Typowy błąd'],
                    rows: [
                        ['Direction', 'Inbound lub Outbound', 'Reguła dodana w złym kierunku'],
                        ['Program', 'Ścieżka aplikacji', 'Aktualizacja zmieniła ścieżkę'],
                        ['Protocol', 'TCP, UDP, ICMP…', 'Usługa używa UDP, a reguła TCP'],
                        ['LocalPort', 'Port na tym komputerze', 'Zły numer lub zakres'],
                        ['RemoteAddress', 'Skąd wolno', 'Ograniczenie do starej podsieci'],
                        ['Profile', 'Domain/Private/Public', 'Sieć oznaczona jako Public'],
                        ['Action', 'Allow lub Block', 'Reguła Block wygrywa z Allow']
                    ],
                    note: 'Reguły Block mają pierwszeństwo przed Allow. Jeśli istnieje stara reguła blokująca, nowa reguła zezwalająca może nie wystarczyć.'
                },
                {
                    kind: 'callout',
                    tone: 'danger',
                    title: 'Wyłączanie firewalla jako test',
                    html: '<p>„Wyłączę firewall i sprawdzę” to najgorszy nawyk w diagnostyce. Otwiera komputer na całą sieć, a wynik niewiele mówi — nadal nie wiesz, która reguła blokuje. Zamiast tego włącz logowanie odrzuconych pakietów lub dodaj tymczasową regułę z ograniczeniem do własnego adresu IP.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: aplikacja nie przyjmuje połączeń z LAN',
                    os: 'powershell',
                    intro: '<p>Uruchamiasz serwer na porcie 8080. Na localhost działa, ale telefon w tej samej sieci nie może się połączyć. Sprawdź firewall i nasłuch.</p>',
                    steps: [
                        'Sprawdź nasłuch: <code>Get-NetTCPConnection -LocalPort 8080 -State Listen</code>. Jeśli adres to 127.0.0.1, aplikacja nie przyjmie połączeń z LAN — to nie firewall.',
                        'Sprawdź profil sieci: <code>Get-NetConnectionProfile</code>. Jeśli InterfaceAlias to Wi-Fi i NetworkCategory = Public, Windows traktuje sieć jako niezaufaną.',
                        'Sprawdź reguły dla portu: <code>Get-NetFirewallPortFilter -Protocol TCP | Where-Object LocalPort -eq 8080</code>, potem powiązane reguły.',
                        'Dodaj regułę tylko dla sieci prywatnej: <code>New-NetFirewallRule -DisplayName "App 8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow -Profile Private</code>.',
                        'Przetestuj z telefonu: <code>http://192.168.1.42:8080</code>. Jeśli nadal nie działa, sprawdź izolację klientów na routerze lub AP.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> firewall to tylko jedna z warstw. Najpierw ustal, czy usługa nasłuchuje na właściwym interfejsie, potem czy sieć jest prywatna, a na końcu dodaj wąską regułę.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Znam trzy profile firewalla i ich zastosowanie.',
                        'Umiem odczytać reguły dla portu lub programu.',
                        'Dodaję reguły tylko dla potrzebnego profilu i zakresu.',
                        'Nie wyłączam firewalla jako metody diagnostyki.'
                    ]
                }
            ]
        },
        {
            id: 'm08-l2',
            module: 'm08',
            title: 'Skanowanie portów i nasłuch',
            summary: 'nmap, ss i audyt tego, co naprawdę wystawiasz.',
            lead: 'Skanowanie portów bywa kojarzone z atakiem, ale w swojej sieci jest podstawowym audytem. Chodzi o pytanie: które usługi widzi osoba z zewnątrz i czy wszystkie powinny być widoczne?',
            level: 'advanced',
            minutes: 15,
            objectives: [
                'Wykonać podstawowy skan własnego hosta',
                'Zinterpretować stany open, closed i filtered',
                'Sprawdzić nasłuch lokalny i powiązać go z procesem',
                'Zaplanować redukcję niepotrzebnych usług'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Open, closed, filtered',
                    html: '<p><strong>Open</strong> oznacza, że usługa przyjmuje połączenia. <strong>Closed</strong> — host odpowiedział, ale nic nie nasłuchuje na tym porcie. <strong>Filtered</strong> — brak odpowiedzi, prawdopodobnie firewall lub router odrzuca pakiety. Bez odpowiedzi nie da się odróżnić „zamknięte przez firewall” od „host nie żyje”, dopóki nie sprawdzisz tego inaczej.</p>' +
                        '<p>Na Windows najprostszy audyt lokalny to <code>Get-NetTCPConnection -State Listen</code> i <code>Get-NetUDPEndpoint</code>. Skan z zewnątrz (nmap) pokazuje perspektywę atakującego — i to ona jest najważniejsza dla bezpieczeństwa.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'linux',
                    title: 'Linux / WSL — nmap',
                    entries: [
                        {
                            cmd: 'nmap -sT -Pn -p 22,80,443,445,3389,8080 192.168.1.42',
                            out: 'Starting Nmap 7.95 ( https://nmap.org ) at 2026-12-10 20:15 CET\nNmap scan report for 192.168.1.42\nHost is up (0.0021s latency).\n\nPORT     STATE    SERVICE\n22/tcp   open     ssh\n80/tcp   closed   http\n443/tcp  open     https\n445/tcp  filtered microsoft-ds\n3389/tcp filtered ms-wbt-server\n8080/tcp open     http-proxy\n\nNmap done: 1 IP address (1 host up) scanned in 2.41 seconds'
                        }
                    ],
                    note: 'Wykonuj skan tylko na własnych urządzeniach lub za pisemną zgodą. nmap na Windows wymaga instalacji; w WSL działa jak na Linuksie. -sT to skan TCP connect, -Pn pomija ping.'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Get-NetTCPConnection -State Listen | Sort-Object LocalPort | Select-Object LocalAddress, LocalPort, OwningProcess -Unique | Format-Table -AutoSize',
                            out: 'LocalAddress LocalPort OwningProcess\n------------ --------- -------------\n0.0.0.0              135          1024\n0.0.0.0              445             4\n0.0.0.0            3389          1880\n127.0.0.1          3000         14532\n::                  443          2216\n::                  8080         14320'
                        },
                        {
                            cmd: 'Get-NetUDPEndpoint | Sort-Object LocalPort | Select-Object LocalAddress, LocalPort, OwningProcess -First 5',
                            out: 'LocalAddress LocalPort OwningProcess\n------------ --------- -------------\n0.0.0.0             53          2216\n0.0.0.0            123           892\n0.0.0.0            3702          912\n0.0.0.0            5353          2216\n127.0.0.1          1900          4212'
                        }
                    ],
                    note: 'Adres 0.0.0.0 lub :: oznacza nasłuch na wszystkich interfejsach. 127.0.0.1 to tylko lokalny komputer. To pierwszy filtr przy audycie: co jest widoczne z sieci, a co nie.'
                },
                {
                    kind: 'table',
                    title: 'Co zwykle powinno, a co nie powinno nasłuchiwać',
                    head: ['Port', 'Usługa', 'W sieci domowej', 'Uwaga'],
                    rows: [
                        ['135/139/445', 'RPC/SMB', 'Zwykle tylko LAN', 'Nigdy do internetu'],
                        ['3389', 'RDP', 'Wyłącz, jeśli nie używasz', 'VPN zamiast publicznego RDP'],
                        ['22', 'SSH', 'Tylko jeśli świadomie', 'Klucze, nie hasła'],
                        ['80/443', 'WWW', 'Tylko jeśli hostujesz', 'Aktualizacje, TLS'],
                        ['5353', 'mDNS', 'Zwykle potrzebny', 'Rozgłasza nazwy lokalnie'],
                        ['1900', 'UPnP/SSDP', 'Często niepotrzebny', 'Wyłącz UPnP na routerze'],
                        ['3000/8080', 'Dev server', 'Tylko lokalnie', 'Nie wystawiaj na 0.0.0.0 bez potrzeby']
                    ],
                    note: 'Lista zależy od roli komputera. Serwer plików potrzebuje SMB w LAN; laptop w kawiarni — nie. Audyt zaczyna się od pytania „czy ta usługa musi być widoczna tutaj?”.'
                },
                {
                    kind: 'callout',
                    tone: 'danger',
                    title: 'Skanowanie to nie zabawa',
                    html: '<p>Skanowanie przypadkowych adresów w internecie może być odebrane jako próba włamania i naruszać prawo. W firmie skanuj tylko zakresy, na które masz zgodę. W domu — własne urządzenia. To granica, której nie warto przesuwać „dla testu”.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: audyt laptopa przed podróżą',
                    os: 'powershell',
                    intro: '<p>Wyjeżdżasz z laptopem do kawiarni. Chcesz sprawdzić, co laptop wystawia i czego naprawdę potrzebuje. Od czego zacząć?</p>',
                    steps: [
                        'Wylistuj nasłuch TCP i UDP: <code>Get-NetTCPConnection -State Listen</code> oraz <code>Get-NetUDPEndpoint</code>. Zapisz unikalne porty.',
                        'Dla każdego portu ustal proces: <code>Get-Process -Id &lt;PID&gt;</code>. Pomiń systemowe usługi, które są potrzebne (RPC, DNS klienta).',
                        'Sprawdź, co nasłuchuje na 0.0.0.0/::, a co tylko na 127.0.0.1. To drugie nie jest widoczne z sieci.',
                        'Wyłącz niepotrzebne usługi: udostępnianie plików, RDP, UPnP, serwery deweloperskie. Nie zabijaj PID 4 ani usług systemowych.',
                        'Ustaw profil sieci na Public w podróży i sprawdź, czy firewall blokuje ruch przychodzący. Public jest domyślnie bardziej restrykcyjny.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> audyt to nie jednorazowe skanowanie, a nawyk: minimalna liczba usług, tylko potrzebne interfejsy, świadomy profil sieci. Im mniej nasłuchuje, tym mniejsza powierzchnia ataku.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Rozróżniam open, closed i filtered.',
                        'Umiem sprawdzić nasłuch lokalny TCP i UDP.',
                        'Wiem, które porty nigdy nie powinny być publiczne.',
                        'Skanuję tylko własne lub autoryzowane urządzenia.'
                    ]
                }
            ]
        },
        {
            id: 'm08-l3',
            module: 'm08',
            title: 'Hardening sieci bez paranoi',
            summary: 'Segmentacja, minimalny dostęp, kopie zapasowe i higiena.',
            lead: 'Bezpieczeństwo sieci to nie jeden produkt. To kilka decyzji, które zmniejszają skutki błędu: mniej wystawionych usług, izolacja segmentów, aktualizacje i kopie zapasowe.',
            level: 'advanced',
            minutes: 15,
            objectives: [
                'Zmniejszyć powierzchnię ataku w sieci domowej i małej firmie',
                'Zaprojektować segmentację VLAN/SSID',
                'Ocenić ryzyko wystawionych usług',
                'Wdrożyć podstawowy plan kopii zapasowych'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Najpierw inwentarz, potem narzędzia',
                    html: '<p>Nie da się zabezpieczyć tego, czego się nie zna. Zanim kupisz firewall, zrób listę urządzeń, usług i dostępu. Kto potrzebuje SMB? Kto RDP? Czy kamera musi widzieć laptopa? Czy telewizor potrzebuje dostępu do całej sieci?</p>' +
                        '<p><strong>Segmentacja</strong> to podział sieci na strefy o różnym zaufaniu: główna, gościnna, IoT, zarządzanie. VLAN lub osobne SSID ograniczają ruch między strefami. Nawet prosty router z siecią gościnną i izolacją klientów zmniejsza ryzyko, gdy jeden device zostanie przejęty.</p>'
                },
                {
                    kind: 'table',
                    title: 'Priorytety hardeningu',
                    head: ['Obszar', 'Działanie', 'Efekt'],
                    rows: [
                        ['Aktualizacje', 'System, firmware routera, aplikacje', 'Zamyka znane luki'],
                        ['Hasła i MFA', 'Długie hasła, menedżer, 2FA', 'Ogranicza przejęcie konta'],
                        ['Minimalny dostęp', 'Wyłącz SMB1, RDP, UPnP, nieużywane usługi', 'Mniejsza powierzchnia ataku'],
                        ['Segmentacja', 'VLAN/SSID gość, IoT, zarządzanie', 'Ogranicza ruch boczny'],
                        ['Backup', '3 kopie, 2 nośniki, 1 poza domem', 'Odporność na ransomware'],
                        ['Logi', 'Firewall, router, logowania', 'Wykrywanie i dowody'],
                        ['Fizyczne', 'Zamek, szafa, porty', 'Ochrona przed dostępem lokalnym']
                    ],
                    note: 'Kolejność nie jest przypadkowa. Aktualizacje i hasła dają najwięcej za najmniej wysiłku. Segmentacja jest skuteczna, ale wymaga planowania.'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell (administrator)',
                    entries: [
                        {
                            cmd: 'Get-SmbServerConfiguration | Select-Object EnableSMB1Protocol, EnableSMB2Protocol, RequireSecuritySignature',
                            out: 'EnableSMB1Protocol    : False\nEnableSMB2Protocol    : True\nRequireSecuritySignature : False'
                        },
                        {
                            cmd: 'Get-NetFirewallProfile | Format-Table Name, Enabled, DefaultInboundAction -AutoSize',
                            out: 'Name    Enabled DefaultInboundAction\n----    ------- -------------------\nDomain     True Block\nPrivate    True Block\nPublic     True Block'
                        },
                        {
                            cmd: 'Get-LocalUser | Where-Object Enabled -eq $true | Select-Object Name, LastLogon',
                            out: 'Name          LastLogon\n----          ---------\nAdministrator 10.12.2026 07:55\nMarcin        10.12.2026 18:02'
                        }
                    ],
                    note: 'SMB1 powinien być wyłączony. Podpis SMB warto wymagać w sieci firmowej. Konto Administrator powinno być wyłączone lub mieć bardzo silne hasło i MFA, jeśli musi istnieć.'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'Kopia zapasowa to część bezpieczeństwa sieci',
                    html: '<p>Ransomware szyfruje dane i często usuwa kopie dostępne online. Trzymaj co najmniej jedną kopię offline lub w usłudze z wersjonowaniem i MFA, niedostępną z tego samego konta co pliki robocze. Testuj odtwarzanie — kopia, której nie umiesz przywrócić, nie jest kopią.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: audyt małej firmy w jeden dzień',
                    intro: '<p>Masz 12 komputerów, router ISP, dwa przełączniki, kamerę IP i sieć gościnną. Jak przeprowadzić podstawowy audyt bez budżetu na konsultantów?</p>',
                    steps: [
                        'Zrób inwentarz: adresy IP, nazwy urządzeń, role, właściciele. Użyj <code>arp -a</code>, dzierżaw DHCP i etykiet na kablach.',
                        'Sprawdź, co jest wystawione: na routerze przekierowania portów i UPnP, na komputerach nasłuch 0.0.0.0. Zestaw listę „publiczne / LAN / tylko lokalne”.',
                        'Zamknij zbędne: wyłącz RDP i SMB tam, gdzie nie są potrzebne; usuń przekierowania portów; wyłącz UPnP; zmień domyślne hasła urządzeń.',
                        'Wdróż segmentację: sieć gościnna bez dostępu do LAN, IoT i kamery w osobnym VLAN/SSID. Sprawdź, czy reguły faktycznie blokują ruch między strefami.',
                        'Ustaw aktualizacje i kopie: automatyczne aktualizacje systemów, firmware routera, 3-2-1 dla danych. Przetestuj odtworzenie jednego pliku.',
                        'Udokumentuj: topologia, adresy, reguły, hasła w menedżerze, plan reakcji. Dokument jest częścią zabezpieczenia — bez niego wiedza odchodzi z pracownikiem.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> hardening to proces, nie stan. Nawet częściowe wdrożenie powyższych kroków znacząco zmniejsza ryzyko. Najważniejsze: wiedzieć, co jest wystawione, i mieć plan, gdy coś zawiedzie.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Mam listę urządzeń i usług w swojej sieci.',
                        'Wiem, które porty są widoczne z internetu.',
                        'Mam oddzielną sieć gościnną lub plan jej wdrożenia.',
                        'Testowałem odtwarzanie kopii zapasowej.'
                    ]
                }
            ]
        }
    ]);
})(window.NETQUEST);
