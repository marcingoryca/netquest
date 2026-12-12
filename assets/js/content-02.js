/* Moduł 02 — Windows od środka */
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm02-l1',
            module: 'm02',
            title: 'ipconfig bez tajemnic',
            summary: 'Pełny obraz interfejsów, dzierżawy DHCP, bramy i DNS.',
            lead: 'ipconfig to pierwsze polecenie, które uruchamia się przy problemie z siecią. Problem w tym, że większość osób patrzy tylko na adres IPv4 i pomija resztę — a odpowiedź zwykle siedzi w szczegółach.',
            level: 'core',
            minutes: 14,
            objectives: [
                'Odczytać pełny wynik ipconfig /all',
                'Rozpoznać dzierżawę DHCP i serwer DNS',
                'Wyczyścić oraz przeładować konfigurację',
                'Rozpoznać adres APIPA i jego przyczyny'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Co właściwie pokazuje ipconfig',
                    html: '<p><code>ipconfig</code> wypisuje konfigurację interfejsów sieciowych widzianych przez Windows. Bez parametrów pokazuje tylko podstawowe adresy. <code>/all</code> odsłania wszystko: adres MAC, opis karty, stan DHCP, czas dzierżawy, serwery DNS i szczegóły protokołów.</p>' +
                        '<p>Na komputerze z Wi-Fi i Ethernetem zobaczysz kilka sekcji. Aktywna karta ma adres IPv4 i bramę. Karta odłączona może mieć wpis „No operation” i puste adresy. Interfejs pętli zwrotnej (<code>Loopback</code>) ma 127.0.0.1 — to normalne.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'ipconfig /all',
                            out: 'Konfiguracja IP systemu Windows\n\n   Nazwa hosta . . . . . . . . . . . . : BIURO-01\n   Podstawowy sufiks DNS . . . . . . . : lan\n   Typ węzła . . . . . . . . . . . . . : Hybrydowy\n   Routing IP włączony . . . . . . . . : Nie\n   Serwer WINS proxy włączony . . . . . : Nie\n\nKarta sieciowa bezprzewodowa Sieć bezprzewodowa LAN:\n\n   Opis . . . . . . . . . . . . . . . : Intel(R) Wi-Fi 6 AX201 160MHz\n   Adres fizyczny. . . . . . . . . . . : 3C-58-C2-1A-7B-90\n   DHCP włączone . . . . . . . . . . . : Tak\n   Autokonfiguracja włączona . . . . . : Tak\n   Adres IPv4. . . . . . . . . . . . . : 192.168.1.42(Preferowany)\n   Maska podsieci. . . . . . . . . . . : 255.255.255.0\n   Dzierżawa uzyskana. . . . . . . . . : 10 grudnia 2026 08:14:22\n   Dzierżawa wygasa . . . . . . . . . : 11 grudnia 2026 08:14:22\n   Brama domyślna. . . . . . . . . . . : 192.168.1.1\n   Serwer DHCP . . . . . . . . . . . . : 192.168.1.1\n   Serwery DNS . . . . . . . . . . . . : 192.168.1.1\n                                        1.1.1.1\n   NetBIOS przez TCP/IP . . . . . . . : Włączony'
                        }
                    ],
                    note: 'Dzierżawa ważna 24 godziny nie jest błędem. Router odnawia ją w tle, zwykle po połowie czasu. Ważne, żeby serwer DHCP i brama były spójne.'
                },
                {
                    kind: 'table',
                    title: 'Na co patrzeć w wyniku',
                    head: ['Pole', 'Co oznacza', 'Kiedy alarm'],
                    rows: [
                        ['Adres fizyczny', 'MAC karty sieciowej', 'Dwa urządzenia z tym samym MAC = konflikt'],
                        ['Adres IPv4', 'Adres logiczny interfejsu', '169.254.x.x = brak DHCP'],
                        ['Maska podsieci', 'Granica sieci lokalnej', 'Inna niż w reszcie sieci = brak łączności z sąsiadami'],
                        ['Brama domyślna', 'Router wyjściowy', 'Pusta = brak wyjścia poza podsieć'],
                        ['Serwer DHCP', 'Kto przydzielił adres', 'Inny niż brama = możliwy drugi router'],
                        ['Serwery DNS', 'Kto rozwiązuje nazwy', 'Puste lub błędne = nazwy nie działają'],
                        ['Dzierżawa', 'Czas ważności adresu', 'Brak dat przy DHCP = adres statyczny']
                    ]
                },
                {
                    kind: 'prose',
                    title: 'Czyszczenie i odnawianie',
                    html: '<p>Windows trzyma pamięć podręczną DNS oraz dzierżawę DHCP. Dwa polecenia rozwiązują większość „dziwnych” sytuacji po zmianie routera lub sieci:</p>' +
                        '<ul>' +
                        '<li><code>ipconfig /flushdns</code> — usuwa wpisy DNS z pamięci podręcznej. Nie dotyka konfiguracji IP.</li>' +
                        '<li><code>ipconfig /release</code> i <code>ipconfig /renew</code> — zwalnia i ponownie pobiera adres DHCP. Wymaga uprawnień administratora.</li>' +
                        '<li><code>ipconfig /displaydns</code> — pokazuje, co system pamięta. Przydatne, gdy stara odpowiedź DNS „trzyma się” mimo zmian.</li>' +
                        '</ul>' +
                        '<p>Nie używaj <code>/release</code> na komputerze, do którego łączysz się zdalnie przez Wi-Fi lub VPN — możesz stracić połączenie zanim zdążysz wpisać <code>/renew</code>.</p>'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: '169.254.x.x to nie adres „awaryjny do internetu”',
                    html: '<p>Gdy DHCP nie odpowie, Windows nadaje sobie adres link-local z zakresu 169.254.0.0/16 (APIPA). Taki adres pozwala porozmawiać z innymi urządzeniami w tym samym segmencie, ale <strong>nie daje bramy ani internetu</strong>. Nie ustawiaj go ręcznie „na próbę” — to maskuje prawdziwą przyczynę.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: adres 169.254.18.7 i brak internetu',
                    os: 'cmd',
                    intro: '<p>Po powrocie do biura laptop dostał adres 169.254.18.7. Wi-Fi jest połączone, ale nic nie działa. Co sprawdzasz po kolei?</p>',
                    steps: [
                        'Potwierdź, że to APIPA: <code>ipconfig /all</code> pokaże 169.254.x.x i brak bramy. To dowód, że DHCP nie odpowiedział.',
                        'Uruchom terminal jako administrator i wykonaj <code>ipconfig /release</code>, a potem <code>ipconfig /renew</code>. Jeśli dostaniesz poprawny adres 192.168.x.x, problem był chwilowy.',
                        'Jeśli nadal jest APIPA, sprawdź, czy router działa i czy DHCP jest włączone. Inne urządzenia w sieci też mają 169.254? To wskazuje na router, nie laptopa.',
                        'Sprawdź, czy karta nie ma ręcznie wpisanego adresu statycznego z błędną maską. <code>Get-NetIPInterface -Dhcp Disabled</code> pokaże interfejsy bez DHCP.',
                        'Dopiero na końcu restartuj usługę DHCP Client: <code>Restart-Service Dhcp</code> (jako administrator).'
                    ],
                    outro: '<p><strong>Wniosek:</strong> APIPA nie jest chorobą, tylko komunikatem „nie usłyszałem DHCP”. Leczenie polega na naprawie DHCP lub połączenia z routerem, a nie na wpisywaniu adresu na sztywno.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Umiem wskazać bramę, DNS i serwer DHCP w wyniku ipconfig /all.',
                        'Wiem, kiedy użyć /flushdns, a kiedy /release i /renew.',
                        'Rozpoznaję APIPA i znam jej przyczynę.',
                        'Sprawdzam spójność maski i bramy, zanim zacznę zmieniać DNS.'
                    ]
                }
            ]
        },
        {
            id: 'm02-l2',
            module: 'm02',
            title: 'Adaptery i konfiguracja w PowerShell',
            summary: 'Get-NetAdapter, Get-NetIPConfiguration i świadoma zmiana adresu.',
            lead: 'PowerShell daje dostęp do tych samych danych co ipconfig, ale w formie obiektów: możesz filtrować, porównywać i automatyzować. To różnica między „przepisz z ekranu” a „policz na żywo”.',
            level: 'core',
            minutes: 15,
            objectives: [
                'Wylistować adaptery i ich stan',
                'Odczytać pełną konfigurację IP jednym poleceniem',
                'Zmienić serwery DNS i adres statyczny',
                'Bezpiecznie wrócić do DHCP'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Trzy polecenia, które zastępują ipconfig',
                    html: '<p>W PowerShellu nie musisz parsować tekstu. <code>Get-NetAdapter</code> pokazuje karty, <code>Get-NetIPConfiguration</code> wiąże adresy z bramą i DNS, a <code>Get-NetIPAddress</code> daje surowe dane adresów. Wszystkie trzy można filtrować po nazwie, stanie lub rodzinie adresów.</p>' +
                        '<p>Nazwy interfejsów bywają mylące: „Wi-Fi”, „Ethernet”, „Ethernet 2” albo po polsku „Sieć bezprzewodowa”. Zamiast zgadywać, użyj <code>Get-NetAdapter</code> i skopiuj wartość z kolumny <code>Name</code>.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Get-NetAdapter | Format-Table Name, InterfaceDescription, Status, LinkSpeed -AutoSize',
                            out: 'Name       InterfaceDescription                  Status LinkSpeed\n----       --------------------                  ------ ---------\nEthernet   Realtek PCIe GbE Family Controller     Up     1 Gbps\nWi-Fi      Intel(R) Wi-Fi 6 AX201 160MHz          Up     866.7 Mbps\nvEthernet (WSL)  Hyper-V Virtual Ethernet Adapter  Up     10 Gbps'
                        },
                        {
                            cmd: 'Get-NetIPConfiguration -InterfaceAlias "Wi-Fi"',
                            out: 'InterfaceAlias       : Wi-Fi\nInterfaceIndex       : 14\nInterfaceDescription : Intel(R) Wi-Fi 6 AX201 160MHz\nNetAdapter           : MSFT_NetAdapter (CreationClassName = "MSFT_NetAdapter", ...)\nIPv4Address          : 192.168.1.42/24\nIPv6Address          : fe80::a1b2:c3d4:e5f6:7890%14\nIPv6DefaultGateway   :\nIPv4DefaultGateway   : 192.168.1.1\nDNSServer            : 192.168.1.1\n                       1.1.1.1'
                        }
                    ],
                    note: 'vEthernet (WSL) to wirtualny adapter Hyper-V używany przez WSL2. Ma własną podsieć i nie powinien dziwić Cię w wynikach.'
                },
                {
                    kind: 'table',
                    title: 'Cmdele, które warto znać',
                    head: ['Polecenie', 'Do czego', 'Przykład filtra'],
                    rows: [
                        ['<code>Get-NetAdapter</code>', 'Lista kart i stan łącza', '<code>-Status Up</code>'],
                        ['<code>Get-NetIPConfiguration</code>', 'Adresy + brama + DNS razem', '<code>-InterfaceAlias "Wi-Fi"</code>'],
                        ['<code>Get-NetIPAddress</code>', 'Pojedyncze adresy i prefiksy', '<code>-AddressFamily IPv4</code>'],
                        ['<code>Get-DnsClientServerAddress</code>', 'Serwery DNS per interfejs', '<code>-AddressFamily IPv4</code>'],
                        ['<code>Get-NetConnectionProfile</code>', 'Profil sieci (Public/Private)', '<code>-InterfaceAlias "Wi-Fi"</code>'],
                        ['<code>Get-NetRoute</code>', 'Tabela routingu', '<code>-DestinationPrefix 0.0.0.0/0</code>'],
                        ['<code>Get-NetNeighbor</code>', 'Tablica ARP / sąsiedzi', '<code>-State Reachable</code>']
                    ]
                },
                {
                    kind: 'prose',
                    title: 'Zmiana DNS i adresu — świadomie',
                    html: '<p>Zmiana DNS jest bezpieczna i odwracalna. Ustawienie adresu statycznego wymaga większej ostrożności: musisz znać wolną końcówkę, maskę, bramę i DNS. Poniższe polecenia uruchamiaj w PowerShellu jako administrator, najlepiej najpierw w laboratorium:</p>' +
                        '<ul>' +
                        '<li><code>Set-DnsClientServerAddress -InterfaceAlias "Wi-Fi" -ServerAddresses 1.1.1.1,9.9.9.9</code> — ustawia DNS.</li>' +
                        '<li><code>Set-DnsClientServerAddress -InterfaceAlias "Wi-Fi" -ResetServerAddresses</code> — wraca do DNS z DHCP.</li>' +
                        '<li><code>New-NetIPAddress -InterfaceAlias "Ethernet" -IPAddress 192.168.1.50 -PrefixLength 24 -DefaultGateway 192.168.1.1</code> — dodaje adres statyczny (najpierw wyłącz DHCP na interfejsie).</li>' +
                        '<li><code>Remove-NetIPAddress -InterfaceAlias "Ethernet" -IPAddress 192.168.1.50</code> — usuwa adres statyczny.</li>' +
                        '</ul>' +
                        '<p>Kolejność ma znaczenie: przy przejściu na statyczny najpierw <code>Set-NetIPInterface -Dhcp Disabled</code>, przy powrocie do DHCP usuń adresy statyczne i włącz DHCP. W przeciwnym razie możesz mieć dwa adresy na jednej karcie i nieprzewidywalną trasę.</p>'
                },
                {
                    kind: 'callout',
                    tone: 'danger',
                    title: 'Nie zmieniaj adresu przez zdalne połączenie bez planu B',
                    html: '<p>Jeśli łączysz się przez RDP lub SSH, zmiana adresu IP albo maski może natychmiast zerwać sesję. Zaplanuj dostęp przez konsolę, drugi interfejs lub automatyczne cofnięcie zmian. W domu skutek bywa mniej bolesny, ale w firmie — bardzo.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: powrót z adresu statycznego do DHCP',
                    os: 'powershell',
                    intro: '<p>Kolega ustawił w laptopie adres statyczny 192.168.1.50/24, a potem przeniósł go do innej sieci. Laptop nie ma internetu. Jak bezpiecznie przywrócić DHCP?</p>',
                    steps: [
                        'Sprawdź, co jest ustawione: <code>Get-NetIPConfiguration</code> i <code>Get-NetIPInterface -InterfaceAlias "Wi-Fi"</code>. Szukaj <code>Dhcp : Disabled</code>.',
                        'Usuń adres statyczny: <code>Remove-NetIPAddress -InterfaceAlias "Wi-Fi" -IPAddress 192.168.1.50 -Confirm:$false</code>.',
                        'Włącz DHCP: <code>Set-NetIPInterface -InterfaceAlias "Wi-Fi" -Dhcp Enabled</code>.',
                        'Odśwież dzierżawę: <code>ipconfig /renew</code>. Sprawdź, czy pojawiła się brama i DNS z nowej sieci.',
                        'Jeśli adres nadal jest zły, wyłącz i włącz adapter: <code>Disable-NetAdapter -Name "Wi-Fi" -Confirm:$false</code>, potem <code>Enable-NetAdapter -Name "Wi-Fi"</code>.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> adres statyczny jest przypisany do interfejsu, nie do sieci. Przenosząc komputer, zawsze wracaj do DHCP albo przygotuj osobną konfigurację dla każdej lokalizacji.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Potrafię wylistować aktywne adaptery i rozpoznać wirtualne.',
                        'Odczytam adres, bramę i DNS z Get-NetIPConfiguration.',
                        'Wiem, jak ustawić i wyczyścić DNS.',
                        'Znam kolejność operacji przy zmianie statyczny ↔ DHCP.'
                    ]
                }
            ]
        },
        {
            id: 'm02-l3',
            module: 'm02',
            title: 'Tabela tras i wybór bramy',
            summary: 'Jak Windows decyduje, którędy wysłać każdy pakiet.',
            lead: 'Komputer nie ma jednej „drogi do internetu”. Ma tabelę tras i reguły wyboru. Zrozumienie ich wyjaśnia, dlaczego ping czasem idzie przez VPN, a czasem obok niego.',
            level: 'core',
            minutes: 14,
            objectives: [
                'Odczytać tabelę tras Windows',
                'Wyjaśnić regułę najdłuższego prefiksu',
                'Rozpoznać wpływ metryki i interfejsu',
                'Sprawdzić, którą trasą pójdzie pakiet'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Trzy pytania przed wysłaniem pakietu',
                    html: '<p>Dla każdego pakietu Windows zadaje sobie trzy pytania: <strong>czy cel jest w mojej podsieci?</strong>, <strong>jeśli nie, to która trasa pasuje najlepiej?</strong> i <strong>który interfejs ma najniższą metrykę?</strong>.</p>' +
                        '<p>Trasa składa się z sieci docelowej, maski, bramy i interfejsu. Windows wybiera trasę z <strong>najdłuższym prefiksem</strong> (najbardziej szczegółową). Dlatego trasa <code>192.168.1.0/24</code> wygrywa z <code>0.0.0.0/0</code>. Jeśli kilka tras ma ten sam prefiks, decyduje metryka — niższa jest lepsza.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'route print -4',
                            out: '===========================================================================\nLista interfejsów\n 14...3c 58 c2 1a 7b 90 ......Intel(R) Wi-Fi 6 AX201 160MHz\n 12...00 15 5d 01 02 03 ......Hyper-V Virtual Ethernet Adapter\n===========================================================================\n\nIPv4 — tabela tras\n===========================================================================\nAktywne trasy:\nSieć docelowa      Maska sieci     Brama         Interfejs     Metryka\n          0.0.0.0          0.0.0.0     192.168.1.1    192.168.1.42     35\n        127.0.0.0        255.0.0.0      Połączone      127.0.0.1    331\n      192.168.1.0    255.255.255.0      Połączone    192.168.1.42    291\n     192.168.1.42  255.255.255.255      Połączone    192.168.1.42    291\n        224.0.0.0        240.0.0.0      Połączone    192.168.1.42    291\n  255.255.255.255  255.255.255.255      Połączone    192.168.1.42    291'
                        }
                    ],
                    note: '„Połączone” (On-link) oznacza, że cel jest bezpośrednio w tej samej podsieci i brama nie jest potrzebna. Trasa 0.0.0.0/0 to brama domyślna — używana, gdy nic bardziej szczegółowego nie pasuje.'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Get-NetRoute -DestinationPrefix "0.0.0.0/0" | Format-List ifIndex, InterfaceAlias, NextHop, RouteMetric, InterfaceMetric',
                            out: 'ifIndex         : 14\nInterfaceAlias  : Wi-Fi\nNextHop         : 192.168.1.1\nRouteMetric     : 0\nInterfaceMetric : 35'
                        },
                        {
                            cmd: 'Find-NetRoute -RemoteIPAddress 1.1.1.1 | Select-Object InterfaceAlias, IPAddress, NextHop',
                            out: 'InterfaceAlias IPAddress     NextHop\n-------------- ---------     -------\nWi-Fi          192.168.1.42  192.168.1.1'
                        }
                    ],
                    note: 'Find-NetRoute to najszybszy sposób, by zapytać Windows: „którym interfejsem i do jakiej bramy pójdzie pakiet do tego adresu?”.'
                },
                {
                    kind: 'prose',
                    title: 'Metryka nie jest kosmetyką',
                    html: '<p>Metryka to koszt trasy. Windows sumuje metrykę trasy i metrykę interfejsu. Ethernet ma zwykle niższą metrykę niż Wi-Fi, dlatego przy obu aktywnych kartach ruch preferuje kabel. VPN dodaje wirtualny interfejs i często trasy <code>0.0.0.0/1</code> oraz <code>128.0.0.0/1</code> — bardziej szczegółowe niż <code>0.0.0.0/0</code>, więc przechwytują cały ruch, nawet jeśli „główna” brama się nie zmieniła.</p>' +
                        '<p>To wyjaśnia klasyczny objaw: „wyłączyłem VPN, ale internet nadal nie działa”. Wirtualny adapter mógł zostać, a wraz z nim trasy. Sprawdź <code>Get-NetAdapter</code> i <code>Get-NetRoute</code>, zamiast restartować komputer.</p>'
                },
                {
                    kind: 'callout',
                    tone: 'tip',
                    title: 'Dwie bramy domyślne to nie zawsze błąd',
                    html: '<p>Laptop może mieć Wi-Fi i Ethernet jednocześnie. Obie karty mogą mieć trasę domyślną, a Windows wybierze tę z niższą metryką. To celowe. Problem zaczyna się, gdy metryki są równe lub gdy jedna z bram prowadzi do sieci, która nie routuje dalej.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: ping do 8.8.8.8 idzie przez VPN',
                    os: 'powershell',
                    intro: '<p>Po podłączeniu firmowego VPN cały ruch — także prywatny — wychodzi przez firmę. Chcesz, aby VPN obsługiwał tylko sieci firmowe. Jak to sprawdzić i opisać?</p>',
                    steps: [
                        'Sprawdź aktywne interfejsy: <code>Get-NetAdapter | Where-Object Status -eq "Up"</code>. Znajdź adapter VPN (np. „Fortinet SSL VPN”).',
                        'Wyświetl trasy: <code>Get-NetRoute | Sort-Object RouteMetric | Format-Table DestinationPrefix, NextHop, InterfaceAlias, RouteMetric</code>. Szukaj tras 0.0.0.0/0, 0.0.0.0/1 i 128.0.0.0/1 przez VPN.',
                        'Sprawdź, którą trasą pójdzie pakiet: <code>Find-NetRoute -RemoteIPAddress 8.8.8.8</code>. Jeśli interfejs to VPN, cały ruch jest przechwytywany.',
                        'Rozwiązanie po stronie klienta VPN to „split tunneling” — konfiguracja, która dodaje tylko trasy do sieci firmowych. Nie zmieniaj tras ręcznie, jeśli polityka firmy tego zabrania.',
                        'Po rozłączeniu VPN sprawdź, czy trasy zniknęły: <code>Get-NetRoute -InterfaceAlias "Fortinet SSL VPN"</code>. Jeśli interfejs nie istnieje, polecenie zwróci błąd — to dobry znak.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> VPN nie „psuje internetu”. Zmienia tabelę tras. Diagnoza polega na porównaniu prefiksów i metryk, a nie na wyłączaniu losowych usług.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Umiem odczytać sieć docelową, maskę, bramę i metrykę.',
                        'Rozumiem regułę najdłuższego prefiksu.',
                        'Wiem, że trasa 0.0.0.0/0 to brama domyślna.',
                        'Potrafię użyć Find-NetRoute do sprawdzenia wybranej trasy.'
                    ]
                }
            ]
        }
    ]);
})(window.NETQUEST);
