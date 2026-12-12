/* Moduł 07 — Wi-Fi i warstwa 2 */
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm07-l1',
            module: 'm07',
            title: 'Wi-Fi: pasma, kanały, standardy',
            summary: 'Dlaczego 2,4 GHz jest zatłoczone, a 5 GHz nie zawsze lepsze.',
            lead: 'Wi-Fi to nie „internet bez kabla”. To współdzielone medium radiowe, w którym każdy nadaje w tym samym eterze. Zrozum pasma i kanały, a przestaniesz winić router za wszystko.',
            level: 'core',
            minutes: 15,
            objectives: [
                'Rozróżnić pasma 2,4, 5 i 6 GHz',
                'Dobrać kanały i szerokość pasma',
                'Odczytać standardy Wi-Fi i typ szyfrowania',
                'Wyjaśnić wpływ zakłóceń na opóźnienia'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Trzy pasma, trzy kompromisy',
                    html: '<p><strong>2,4 GHz</strong> ma najlepszy zasięg i najgorszą przepustowość. Tylko trzy kanały (1, 6, 11) nie nachodzą na siebie, a pasmo dzielą mikrofalówki, Bluetooth i sąsiedzi. <strong>5 GHz</strong> oferuje więcej kanałów i szersze pasma, ale słabiej przenika ściany. <strong>6 GHz</strong> (Wi-Fi 6E/7) jest najczystsze i najszybsze, ale wymaga nowych urządzeń i ma najmniejszy zasięg.</p>' +
                        '<p>Szerokość kanału to kompromis między prędkością a odpornością. 160 MHz daje wysoką przepustowość, ale zajmuje dużo widma i częściej trafia na zakłócenia. W bloku z dziesięcioma sieciami 80 MHz może być stabilniejsze niż 160 MHz.</p>'
                },
                {
                    kind: 'table',
                    title: 'Pasmo w praktyce',
                    head: ['Pasmo', 'Kanały', 'Zalety', 'Wady'],
                    rows: [
                        ['2,4 GHz', '1–13', 'Zasięg, przenikanie ścian', 'Zakłócenia, tylko 3 czyste kanały'],
                        ['5 GHz', '36–165', 'Więcej kanałów, mniejsze zakłócenia', 'Mniejszy zasięg, DFS'],
                        ['6 GHz', '1–233', 'Bardzo szerokie kanały, mało zakłóceń', 'Wymaga Wi-Fi 6E/7, mały zasięg'],
                        ['2,4 GHz kanał 14', '14', 'Tylko Japonia', 'Nie używaj w Europie']
                    ],
                    note: 'W 2,4 GHz wybieraj 1, 6 lub 11. Kanały 2–5 i 7–10 nachodzą na sąsiadów i pogarszają wszystkim jakość.'
                },
                {
                    kind: 'table',
                    title: 'Standardy, które zobaczysz w systemie',
                    head: ['Nazwa marketingowa', 'Standard', 'Pasmo', 'Typowa prędkość'],
                    rows: [
                        ['Wi-Fi 4', '802.11n', '2,4 / 5 GHz', 'do 600 Mbps'],
                        ['Wi-Fi 5', '802.11ac', '5 GHz', 'do ~3,5 Gbps'],
                        ['Wi-Fi 6', '802.11ax', '2,4 / 5 GHz', 'do ~9,6 Gbps'],
                        ['Wi-Fi 6E', '802.11ax', '+ 6 GHz', 'jak Wi-Fi 6, więcej widma'],
                        ['Wi-Fi 7', '802.11be', '2,4 / 5 / 6 GHz', 'do ~46 Gbps (teoretycznie)']
                    ],
                    note: 'Prędkość podana przez producenta to suma teoretyczna. Realna przepustowość to zwykle 40–60% wartości i zależy od odległości, liczby klientów i zakłóceń.'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'netsh wlan show interfaces',
                            out: 'There is 1 interface on the system:\n\n    Name                   : Wi-Fi\n    Description            : Intel(R) Wi-Fi 6 AX201 160MHz\n    Physical address       : 3c:58:c2:1a:7b:90\n    State                  : connected\n    SSID                   : Dom-5G\n    BSSID                  : a4:2b:8c:11:02:31\n    Network type           : Infrastructure\n    Radio type             : 802.11ax\n    Authentication         : WPA2-Personal\n    Cipher                 : CCMP\n    Connection mode        : Auto Connect\n    Channel                : 44\n    Receive rate (Mbps)    : 866.7\n    Transmit rate (Mbps)   : 866.7\n    Signal                 : 82%\n    Profile                : Dom-5G'
                        },
                        {
                            cmd: 'netsh wlan show drivers',
                            out: 'Interface name: Wi-Fi\n\n    Driver                    : Intel(R) Wi-Fi 6 AX201 160MHz\n    Vendor                    : Intel Corporation\n    Provider                  : Intel\n    Date                      : 12.08.2026\n    Version                   : 23.40.0.6\n    Radio types supported     : 802.11a 802.11b 802.11g 802.11n 802.11ac 802.11ax\n    FIPS mode                 : No\n    Authentication and cipher supported in infrastructure mode:\n                                Open            None\n                                WPA2-Personal   CCMP\n                                WPA3-Personal   CCMP'
                        }
                    ],
                    note: '„Radio type” i „Channel” mówią, z czym naprawdę się łączysz. Jeśli router obsługuje Wi-Fi 6, ale karta łączy się jako 802.11n, sprawdź standard i szerokość kanału w routerze.'
                },
                {
                    kind: 'callout',
                    tone: 'tip',
                    title: 'Nie włączaj wszystkiego na maksimum',
                    html: '<p>Moc nadawania 100% i kanał 160 MHz nie zawsze dają najlepszy wynik. Zbyt szeroki kanał zbiera więcej zakłóceń, a zbyt mocny sygnał może „prześwietlać” sąsiednie sieci. W bloku mieszkalnym często lepsze jest 80 MHz i kanał wybrany po skanie, a nie losowo.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: wieczorem Wi-Fi zwalnia',
                    os: 'cmd',
                    intro: '<p>W dzień Wi-Fi działa dobrze, wieczorem YouTube się buforuje, a ping rośnie. Jak ustalić, czy to zatłoczenie pasma, czy problem z internetem?</p>',
                    steps: [
                        'Zmierz ping do bramy: <code>ping -n 20 192.168.1.1</code>. Wysokie RTT i utrata już tutaj oznaczają problem radiowy lub lokalny, nie dostawcę.',
                        'Sprawdź jakość sygnału: <code>netsh wlan show interfaces</code>. Poniżej 60% i niska prędkość transmisji sugerują zasięg lub zakłócenia.',
                        'Zeskanuj sąsiednie sieci: <code>netsh wlan show networks mode=bssid</code>. Policz, ile sieci nadaje na Twoim kanale.',
                        'Porównaj z kablem: podłącz laptop Ethernetem i powtórz ping. Jeśli po kablu jest dobrze, wina leży w Wi-Fi.',
                        'Zmień kanał lub pasmo w routerze (np. z 2,4 na 5 GHz), a potem powtórz pomiary. Zmieniaj jedną rzecz naraz.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> „wieczorem wolno” to zwykle wzrost liczby klientów i zakłóceń, a nie awaria ISP. Pomiar do bramy oddziela radio od internetu. Dopiero potem warto dzwonić do operatora.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Wiem, które kanały 2,4 GHz nie nachodzą na siebie.',
                        'Rozumiem kompromis między szerokością kanału a zasięgiem.',
                        'Odróżniam standard 802.11ac od 802.11ax.',
                        'Mierzę ping do bramy, zanim oskarżę ISP.'
                    ]
                }
            ]
        },
        {
            id: 'm07-l2',
            module: 'm07',
            title: 'netsh wlan i diagnostyka sygnału',
            summary: 'RSSI, profile, raport WLAN i zrywane połączenia.',
            lead: 'Procent sygnału w Windows to wygładzona ocena, nie pełna prawda. Do diagnozy potrzebujesz BSSID, kanału, prędkości transmisji i historii zdarzeń. netsh daje to wszystko bez instalowania programów.',
            level: 'core',
            minutes: 15,
            objectives: [
                'Odczytać jakość sygnału i prędkość transmisji',
                'Zeskanować sąsiednie sieci i BSSID',
                'Wygenerować raport WLAN',
                'Zdiagnozować zrywane połączenie Wi-Fi'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Co naprawdę mówi „Signal: 82%”',
                    html: '<p>Windows mapuje RSSI (siłę sygnału w dBm) na procenty. Wartość 82% odpowiada mniej więcej −58 dBm. To dobry sygnał, ale nie mówi nic o zakłóceniach ani o tym, ilu klientów korzysta z tego samego punktu dostępowego.</p>' +
                        '<p>Ważniejsza bywa <strong>prędkość transmisji</strong> (Tx/Rx rate) i <strong>stabilność</strong>. Połączenie 866 Mbps, które co 30 sekund spada do 6 Mbps, jest gorsze niż stabilne 300 Mbps. Do wykrywania takich skoków użyj <code>netsh wlan show wlanreport</code> — generuje raport HTML z historią sesji i błędów.</p>'
                },
                {
                    kind: 'table',
                    title: 'Przybliżona interpretacja sygnału',
                    head: ['Procent', 'RSSI', 'Ocena', 'Co zwykle oznacza'],
                    rows: [
                        ['80–100%', '−50 do −60 dBm', 'Bardzo dobry', 'Blisko routera, pełna prędkość'],
                        ['60–79%', '−60 do −70 dBm', 'Dobry', 'Stabilnie, możliwe spadki przy ścianach'],
                        ['40–59%', '−70 do −80 dBm', 'Dostateczny', 'Wyraźne spadki prędkości'],
                        ['20–39%', '−80 do −90 dBm', 'Słaby', 'Zrywanie, wysokie opóźnienia'],
                        ['0–19%', 'poniżej −90 dBm', 'Bardzo słaby', 'Połączenie praktycznie nieużywalne']
                    ],
                    note: 'Wartości orientacyjne. Na jakość wpływa też SNR (stosunek sygnału do szumu). Sygnał −55 dBm przy szumie −90 dBm jest lepszy niż −45 dBm przy szumie −50 dBm.'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'netsh wlan show networks mode=bssid',
                            out: 'Interface name : Wi-Fi\nThere are 3 networks currently visible.\n\nSSID 1 : Dom-5G\n    Network type            : Infrastructure\n    Authentication          : WPA2-Personal\n    Encryption              : CCMP\n    BSSID 1                 : a4:2b:8c:11:02:31\n         Signal             : 82%\n         Radio type         : 802.11ax\n         Band               : 5 GHz\n         Channel            : 44\n\nSSID 2 : Dom-2G\n    Network type            : Infrastructure\n    Authentication          : WPA2-Personal\n    Encryption              : CCMP\n    BSSID 1                 : a4:2b:8c:11:02:30\n         Signal             : 54%\n         Radio type         : 802.11n\n         Band               : 2.4 GHz\n         Channel            : 6'
                        },
                        {
                            cmd: 'netsh wlan show wlanreport',
                            out: 'Report written to C:\\ProgramData\\Microsoft\\Windows\\WlanReport\\wlan-report-latest.html'
                        }
                    ],
                    note: 'Raport otwiera się w przeglądarce. Pokazuje sesje, rozłączenia, przyczyny błędów i jakość sygnału w czasie. To najlepsze darmowe narzędzie do „Wi-Fi co jakiś czas się rozłącza”.'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'netsh wlan show profiles',
                            out: 'Profiles on interface Wi-Fi:\n\nGroup policy profiles (read only)\n---------------------------------\n    <None>\n\nUser profiles\n-------------\n    All User Profile     : Dom-5G\n    All User Profile     : Dom-2G\n    All User Profile     : Kawiarnia_Guest'
                        },
                        {
                            cmd: 'netsh wlan show profile name="Dom-5G" key=clear',
                            out: 'Profile Dom-5G on interface Wi-Fi:\n\n    SSID name              : "Dom-5G"\n    Authentication         : WPA2-Personal\n    Cipher                 : CCMP\n    Security key           : Present\n    Key Content            : haslo-do-sieci'
                        }
                    ],
                    note: 'Parametr key=clear pokazuje zapisane hasło Wi-Fi w czystym tekście. To narzędzie do odzyskania własnego hasła — nie do podglądania cudzych komputerów.'
                },
                {
                    kind: 'callout',
                    tone: 'danger',
                    title: 'Hasło Wi-Fi jest widoczne lokalnie',
                    html: '<p>Każdy, kto ma uprawnienia administratora na komputerze, może odczytać zapisane hasła Wi-Fi. Nie zostawiaj niezablokowanego konta administratora, nie udostępniaj haseł w screenach, a w firmie używaj certyfikatów lub kont indywidualnych zamiast jednego hasła na wszystkich.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: Wi-Fi rozłącza się co kilka minut',
                    os: 'cmd',
                    intro: '<p>Laptop traci Wi-Fi na 10–20 sekund, potem łączy się ponownie. Router jest daleko, ale telefon w tym samym miejscu działa stabilnie. Jak znaleźć przyczynę?</p>',
                    steps: [
                        'Wygeneruj raport: <code>netsh wlan show wlanreport</code>, otwórz HTML i sprawdź sekcję rozłączeń oraz przyczyny.',
                        'Sprawdź zarządzanie energią karty: Menedżer urządzeń → karta Wi-Fi → Właściwości → Zarządzanie energią → odznacz „Zezwalaj komputerowi na wyłączenie tego urządzenia”.',
                        'Sprawdź, czy laptop nie przełącza się między 2,4 i 5 GHz. Ustaw osobne SSID dla pasm i przypisz Urządzenie do jednego z nich.',
                        'Zaktualizuj sterownik karty i firmware routera. Sprawdź, czy problem występuje także na kablu (dla porównania).',
                        'W raporcie sprawdź, czy rozłączenia korelują z roamingiem (zmiana BSSID). Jeśli tak, zmniejsz moc lub dodaj punkt dostępowy, zamiast zwiększać moc nadawania.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> zrywane Wi-Fi to najczęściej sterownik, oszczędzanie energii, roaming lub zakłócenia — nie „zły internet”. Raport WLAN zamienia domysły w dane.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Umiem odczytać BSSID, kanał i prędkość transmisji.',
                        'Wiem, że procent sygnału to nie cała prawda.',
                        'Potrafię wygenerować raport WLAN.',
                        'Sprawdzam oszczędzanie energii karty przy rozłączeniach.'
                    ]
                }
            ]
        },
        {
            id: 'm07-l3',
            module: 'm07',
            title: 'Ethernet, ARP i switching',
            summary: 'MAC, ramki, VLAN i pętla, która kładzie całe biuro.',
            lead: 'Warstwa 2 dostarcza ramki w obrębie jednego segmentu. Przełącznik uczy się adresów MAC i podejmuje decyzje w mikrosekundach. Gdy w tej warstwie powstanie pętla, sieć potrafi „zapaść się” bez żadnego błędu w systemie.',
            level: 'core',
            minutes: 15,
            objectives: [
                'Wyjaśnić rolę MAC i ramki Ethernet',
                'Odczytać tablicę adresów MAC przełącznika',
                'Odróżnić VLAN od podsieci IP',
                'Rozpoznać pętlę i burzę broadcastową'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Ramka, MAC i przełącznik',
                    html: '<p>W sieci Ethernet dane podróżują w <strong>ramkach</strong>. Każda ramka ma adres MAC źródłowy i docelowy. Przełącznik czyta adres źródłowy, zapisuje go w tablicy „MAC → port” i wysyła ramkę tylko na port prowadzący do celu. Jeśli nie zna adresu, rozgłasza ramkę na wszystkie porty — to <strong>flooding</strong>.</p>' +
                        '<p>MAC jest adresem fizycznym karty (48 bitów). IP jest adresem logicznym i może się zmieniać. W jednej podsieci IP nadal potrzebujesz MAC, żeby dostarczyć ramkę. Dlatego ARP i switching muszą współpracować.</p>'
                },
                {
                    kind: 'table',
                    title: 'VLAN a podsieć',
                    head: ['Pojęcie', 'Warstwa', 'Co definiuje', 'Przykład'],
                    rows: [
                        ['VLAN', '2', 'Izolowany domenę rozgłoszeniową w przełączniku', 'VLAN 10 — biuro'],
                        ['Podsieć IP', '3', 'Zakres adresów i trasę', '192.168.10.0/24'],
                        ['Trunk', '2', 'Łącze przenoszące wiele VLAN-ów (802.1Q)', 'Port do routera'],
                        ['Access port', '2', 'Port przypisany do jednego VLAN-u', 'Gniazdo na ścianie'],
                        ['Brama', '3', 'Adres routera dla podsieci', '192.168.10.1']
                    ],
                    note: 'VLAN i podsieć często idą w parze, ale nie są tym samym. Możesz mieć VLAN bez podsieci (np. tylko L2) i wiele podsieci w jednym VLAN (zły pomysł).'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Get-NetAdapter | Format-Table Name, MacAddress, LinkSpeed, Status -AutoSize',
                            out: 'Name             MacAddress        LinkSpeed Status\n----             ----------        --------- ------\nEthernet         00-1A-2B-3C-4D-5E 1 Gbps    Up\nWi-Fi            3C-58-C2-1A-7B-90 866.7 Mbps Up'
                        },
                        {
                            cmd: 'Get-NetNeighbor -InterfaceAlias "Ethernet" -AddressFamily IPv4 | Format-Table IPAddress, LinkLayerAddress, State -AutoSize',
                            out: 'IPAddress      LinkLayerAddress   State\n---------      ----------------   -----\n192.168.1.1    A4-2B-8C-11-02-31  Reachable\n192.168.1.10   00-1A-2B-3C-4D-5E  Reachable'
                        }
                    ],
                    note: 'Na laptopie widzisz tylko własne karty i sąsiadów. Tablicę MAC całego przełącznika zobaczysz przez konsolę zarządzania (np. show mac address-table na Cisco).'
                },
                {
                    kind: 'prose',
                    title: 'Pętla w warstwie 2',
                    html: '<p>Ethernet nie ma pola TTL, które ograniczałoby życie ramki. Jeśli dwa przełączniki połączysz dwoma kablami, broadcast zacznie krążyć w pętli i mnożyć się. Efekt: <strong>burza broadcastowa</strong>, świecące wszystkie diody, sieć niedostępna dla wszystkich.</p>' +
                        '<p><strong>STP</strong> (Spanning Tree Protocol) rozwiązuje to, blokując nadmiarowe porty. W małych sieciach bez STP pętla jest realnym ryzykiem — wystarczy, że ktoś podłączy oba końce kabla do tego samego switcha. Zarządzane przełączniki mają funkcje ochronne (BPDU guard, loop guard), ale najpierw trzeba ich użyć.</p>'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'Objawy pętli',
                    html: '<p>Wszystkie diody migają w tym samym rytmie, pingi do bramy giną, a nawet lokalne urządzenia przestają się widzieć. Restart switcha pomaga na chwilę, bo pętla wraca po podłączeniu. Rozwiązanie: fizycznie znajdź nadmiarowy kabel i usuń go, potem wdróż STP i dokumentację portów.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: całe biuro straciło sieć',
                    os: 'cmd',
                    intro: '<p>Nagle wszystkie komputery w biurze tracą sieć, diody na switchu migają jak szalone, a ping do bramy nie przechodzi. Co robić w pierwszej kolejności?</p>',
                    steps: [
                        'Nie restartuj wszystkiego naraz. Sprawdź, czy problem dotyczy całego biura czy jednego segmentu — zapytaj, kto jeszcze nie ma sieci.',
                        'Obejrzyj diody switcha. Jednoczesne, ciągłe miganie wszystkich portów to typowy objaw burzy broadcastowej lub pętli.',
                        'Odepnij podejrzane kable po jednym, obserwując, czy ruch się uspokaja. Najczęściej winny jest nowy kabel lub urządzenie dodane chwilę wcześniej.',
                        'Sprawdź, czy ktoś nie podłączył dwóch kabli między tymi samymi przełącznikami albo taniego switcha z pętlą.',
                        'Po ustabilizowaniu wdróż STP, opisz porty i oznacz kable. Dodaj monitorowanie liczby broadcastów, żeby wykryć problem szybciej następnym razem.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> warstwa 2 nie ma mechanizmu „zmniejsz TTL”. Pętla to fizyczny problem topologii. Najszybsza diagnoza to obserwacja diod i izolacja kabli, nie analiza DNS.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Wiem, że przełącznik uczy się MAC z ramek źródłowych.',
                        'Odróżniam VLAN od podsieci IP.',
                        'Rozpoznaję objawy pętli warstwy 2.',
                        'Wiem, po co jest STP i dlaczego warto go włączyć.'
                    ]
                }
            ]
        }
    ]);
})(window.NETQUEST);
