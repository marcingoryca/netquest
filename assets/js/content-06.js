/* Moduł 06 — DHCP, NAT i router */
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm06-l1',
            module: 'm06',
            title: 'DHCP krok po kroku',
            summary: 'DORA, dzierżawa i cztery powody, dla których nie ma adresu.',
            lead: 'DHCP wygląda na magię: podłączasz kabel i masz adres. W rzeczywistości to krótka, czteroetapowa rozmowa. Gdy się nie udaje, warto wiedzieć, na którym etapie milczy druga strona.',
            level: 'core',
            minutes: 14,
            objectives: [
                'Wyjaśnić cztery kroki DORA',
                'Odczytać czas dzierżawy i opcje DHCP',
                'Rozpoznać APIPA i drugi serwer DHCP',
                'Zaplanować rezerwację adresu dla urządzenia'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Cztery wiadomości, jedna dzierżawa',
                    html: '<p><strong>DORA</strong> to skrót od Discover, Offer, Request, Ack. Klient nie zna swojego adresu, więc wysyła broadcast <strong>DHCP Discover</strong> z 0.0.0.0 do 255.255.255.255. Serwer odpowiada <strong>Offer</strong> z propozycją adresu. Klient wysyła <strong>Request</strong>, akceptując propozycję, a serwer potwierdza <strong>Ack</strong> i uruchamia dzierżawę.</p>' +
                        '<p>Dzierżawa ma czas ważności. W połowie (T1) klient próbuje ją odnowić u tego samego serwera. Po 87,5% (T2) rozgłasza prośbę do dowolnego serwera. Jeśli nikt nie odpowie do końca, adres przepada i pojawia się APIPA. To normalny mechanizm, nie błąd.</p>'
                },
                {
                    kind: 'table',
                    title: 'Opcje, które serwer przysyła razem z adresem',
                    head: ['Opcja', 'Znaczenie', 'Objaw przy błędzie'],
                    rows: [
                        ['1 — maska podsieci', 'Granica sieci lokalnej', 'Brak łączności z sąsiadami'],
                        ['3 — router', 'Brama domyślna', 'Działa lokalnie, nie ma internetu'],
                        ['6 — serwery DNS', 'Resolvery nazw', 'Działa ping do IP, nie działa nazwa'],
                        ['15 — sufiks domeny', 'Domena wyszukiwania', 'Krótkie nazwy nie rozwiązują się'],
                        ['51 — czas dzierżawy', 'Jak długo adres jest ważny', 'Zbyt krótki = częste zmiany'],
                        ['54 — identyfikator serwera', 'Który DHCP odpowiedział', 'Drugi router w sieci'],
                        ['119 — domena wyszukiwania', 'Lista sufiksów', 'Problemy z nazwami wewnętrznymi']
                    ]
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Get-NetIPInterface -InterfaceAlias "Wi-Fi" | Format-List InterfaceAlias, Dhcp, ConnectionState',
                            out: 'InterfaceAlias   : Wi-Fi\nDhcp             : Enabled\nConnectionState  : Connected'
                        },
                        {
                            cmd: 'ipconfig /all | findstr /i "Dzierżawa DHCP DNS"',
                            out: '   DHCP włączone . . . . . . . . . . . : Tak\n   Dzierżawa uzyskana. . . . . . . . . : 10 grudnia 2026 08:14:22\n   Dzierżawa wygasa . . . . . . . . . : 11 grudnia 2026 08:14:22\n   Serwer DHCP . . . . . . . . . . . . : 192.168.1.1\n   Serwery DNS . . . . . . . . . . . . : 192.168.1.1\n                                        1.1.1.1'
                        }
                    ],
                    note: 'Jeśli „Dhcp” jest wyłączone, adres jest statyczny lub skonfigurowany ręcznie. Wtedy ipconfig /renew nic nie zmieni.'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'Dwa serwery DHCP w jednej sieci',
                    html: '<p>Drugi router podłączony przez LAN (a nie WAN) może rozdawać własne adresy. Komputer dostaje wtedy bramę prowadzącą do niewłaściwego urządzenia. Objaw: internet działa losowo, zależy od tego, który DHCP odpowiedział pierwszy. Rozwiązanie: wyłącz DHCP na jednym z routerów albo użyj trybu mostu.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: nowy laptop nie dostaje adresu',
                    os: 'cmd',
                    intro: '<p>Nowy laptop w biurze ma adres 169.254.33.12, mimo że inne komputery działają. Jak zawęzić problem do DHCP?</p>',
                    steps: [
                        'Potwierdź APIPA: <code>ipconfig /all</code>. Brak bramy i serwera DHCP przy adresie 169.254 to podpis problemu z DHCP.',
                        'Sprawdź, czy kabel/Wi-Fi na pewno łączy się z właściwą siecią. Gościnna sieć lub VLAN bez DHCP daje ten sam objaw.',
                        'Uruchom <code>ipconfig /release</code> i <code>ipconfig /renew</code> jako administrator. Obserwuj, czy pojawia się jakikolwiek serwer DHCP.',
                        'Sprawdź, czy karta nie ma statycznego adresu: <code>Get-NetIPInterface -Dhcp Disabled</code>. Jeśli tak, włącz DHCP.',
                        'Jeśli inne urządzenia działają, a ten laptop nie, sprawdź filtr MAC na routerze lub limit dzierżaw. Jeśli wszystkie nie działają, restart usługi DHCP na routerze.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> APIPA wskazuje na brak odpowiedzi DHCP, nie na „zły internet”. Najpierw ustal, czy problem dotyczy jednego klienta, czy całej sieci — to zupełnie inne ścieżki naprawy.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Znam cztery kroki DORA.',
                        'Wiem, kiedy klient odnawia dzierżawę.',
                        'Rozpoznaję opcje 1, 3 i 6.',
                        'Wiem, jak wykryć drugi serwer DHCP.'
                    ]
                }
            ]
        },
        {
            id: 'm06-l2',
            module: 'm06',
            title: 'Publiczne, prywatne, NAT i CGNAT',
            summary: 'Dlaczego Twój adres w sieci to nie Twój adres w internecie.',
            lead: 'Router nie tylko kieruje ruchem — tłumaczy adresy. NAT pozwolił przetrwać IPv4, ale wprowadził własne klasy problemów. Zrozum, kiedy jesteś za jednym NAT-em, a kiedy za dwoma.',
            level: 'core',
            minutes: 15,
            objectives: [
                'Rozróżnić adres prywatny, publiczny i CGNAT',
                'Wyjaśnić działanie NAT/PAT',
                'Sprawdzić swój publiczny adres IP',
                'Rozpoznać objawy CGNAT'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Dwa światy adresów',
                    html: '<p>W domu komputer ma adres prywatny, np. <code>192.168.1.42</code>. Ten adres nie jest routowany w internecie. Router zastępuje go swoim adresem publicznym i zapisuje tłumaczenie w tablicy NAT. Odpowiedź wraca do routera, a ten kieruje ją do właściwego komputera na podstawie portu źródłowego.</p>' +
                        '<p>To <strong>PAT</strong> (Port Address Translation), potocznie nazywany NAT-em. Jeden publiczny adres może obsłużyć setki połączeń, bo każdemu nadaje inny port źródłowy. Gdy operator również stosuje NAT (CGNAT), między Twoim routerem a internetem jest jeszcze jedna warstwa tłumaczenia — i wtedy port forwarding przestaje działać.</p>'
                },
                {
                    kind: 'table',
                    title: 'Trzy rodzaje adresów',
                    head: ['Typ', 'Zakres', 'Routing w internecie'],
                    rows: [
                        ['Prywatny', '10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16', 'Nie — tylko lokalnie'],
                        ['Publiczny', 'Reszta, przydzielona przez operatora', 'Tak'],
                        ['CGNAT', '100.64.0.0/10', 'Nie — operator tłumaczy na publiczny'],
                        ['Link-local', '169.254.0.0/16', 'Nie — APIPA'],
                        ['Loopback', '127.0.0.0/8', 'Nie — tylko lokalny host'],
                        ['Dokumentacyjny', '192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24', 'Nie — przykłady i testy']
                    ],
                    note: '100.64.0.0/10 to nie prywatny zakres RFC 1918, ale współdzielona przestrzeń operatora. Wielu ISP używa jej do CGNAT.'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'ipconfig | findstr /i "IPv4"',
                            out: '   Adres IPv4. . . . . . . . . . . . . : 192.168.1.42'
                        },
                        {
                            cmd: 'curl.exe -s https://api.ipify.org',
                            out: '203.0.113.45'
                        }
                    ],
                    note: 'Pierwszy adres to Twój adres lokalny. Drugi to adres, który widzi serwer w internecie. Jeśli różnią się — działa NAT. To normalne.'
                },
                {
                    kind: 'prose',
                    title: 'Jak wykryć CGNAT',
                    html: '<p>Porównaj adres WAN na routerze z adresem widzianym przez internet. Jeśli router ma adres publiczny równy temu z <code>api.ipify.org</code>, jesteś za jednym NAT-em. Jeśli router ma adres z zakresu 100.64.0.0/10, 10.x, 172.16–31.x lub 192.168.x, a internet widzi inny publiczny — jesteś za co najmniej dwoma NAT-ami.</p>' +
                        '<p>Drugi sygnał: port forwarding nie działa mimo poprawnych reguł, a usługa odpowiada lokalnie. Trzeci: adres publiczny zmienia się często lub jest współdzielony. W CGNAT nie masz własnego publicznego adresu, więc nie możesz otworzyć portu bez pomocy operatora.</p>'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'NAT nie jest firewallem',
                    html: '<p>NAT utrudnia dostęp z zewnątrz, bo nie ma mapowania portu — ale nie analizuje ruchu i nie chroni przed atakami z wnętrza sieci. Nie traktuj go jako zamiennika firewalla. Port forwarding otwiera konkretną usługę i to ona musi być bezpieczna.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: serwer w domu niedostępny z zewnątrz',
                    os: 'cmd',
                    intro: '<p>Ustawiłeś na routerze przekierowanie portu 8080 na 192.168.1.50, usługa działa lokalnie, ale z zewnątrz nikt się nie łączy. Jak sprawdzić, czy to CGNAT?</p>',
                    steps: [
                        'Sprawdź publiczny adres z sieci domowej: <code>curl.exe -s https://api.ipify.org</code>. Zapisz wynik.',
                        'Zaloguj się do routera i odczytaj adres WAN. Jeśli to 100.64.x.x, 10.x lub 192.168.x — operator stosuje CGNAT lub podwójny NAT.',
                        'Porównaj adresy. Różne adresy publiczne oznaczają, że ruch przechodzi przez dodatkowe tłumaczenie, na którym nie masz reguły.',
                        'Sprawdź przekierowanie z innej sieci (np. telefon w LTE, bez Wi-Fi). Test z tej samej sieci może działać dzięki hairpin NAT i mylnie sugerować sukces.',
                        'Jeśli to CGNAT: poproś operatora o publiczny adres IP, użyj IPv6, VPN lub serwera w chmurze z tunelem. Przekierowanie portu na routerze nic nie da.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> port forwarding wymaga, abyś kontrolował publiczny adres, na który przychodzi ruch. W CGNAT ta kontrola należy do operatora. Najpierw ustal topologię, potem konfiguruj reguły.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Znam prywatne zakresy RFC 1918.',
                        'Rozumiem, jak PAT rozróżnia połączenia po porcie.',
                        'Potrafię sprawdzić publiczny adres IP.',
                        'Rozpoznaję CGNAT po adresie WAN i objawach.'
                    ]
                }
            ]
        },
        {
            id: 'm06-l3',
            module: 'm06',
            title: 'Port forwarding bez błędów',
            summary: 'Reguła, rezerwacja, firewall i test z zewnątrz.',
            lead: 'Przekierowanie portu to jedna z tych rzeczy, które „prawie działają”. Sukces wymaga spójności na czterech poziomach: usługi, hosta, routera i operatora.',
            level: 'core',
            minutes: 16,
            objectives: [
                'Zaprojektować bezpieczną regułę przekierowania',
                'Zarezerwować adres dla serwera wewnętrznego',
                'Przetestować dostęp z zewnątrz',
                'Uniknąć wystawiania niebezpiecznych usług'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Cztery warunki, które muszą być spełnione',
                    html: '<p>Przekierowanie portu działa tylko wtedy, gdy <strong>wszystkie</strong> poniższe warunki są prawdziwe:</p>' +
                        '<ul>' +
                        '<li><strong>Usługa nasłuchuje</strong> na właściwym interfejsie i porcie — nie tylko na 127.0.0.1.</li>' +
                        '<li><strong>Host ma stały adres</strong> w sieci lokalnej: rezerwacja DHCP lub adres statyczny.</li>' +
                        '<li><strong>Router przekierowuje</strong> port zewnętrzny na ten adres i port wewnętrzny.</li>' +
                        '<li><strong>Firewall hosta</strong> (i ewentualnie routera) pozwala na ruch.</li>' +
                        '</ul>' +
                        '<p>Dodatkowo musisz mieć publiczny adres i nie być za CGNAT. Test z tej samej sieci bywa mylący, bo wiele routerów obsługuje hairpin NAT — połączenie do własnego publicznego IP wraca do LAN-u z pominięciem reguł operatora.</p>'
                },
                {
                    kind: 'table',
                    title: 'Przykładowe reguły — i ich ryzyko',
                    head: ['Usługa', 'Port', 'Ryzyko', 'Zalecenie'],
                    rows: [
                        ['Minecraft', '25565/TCP', 'Średnie — publiczna gra', 'Aktualizacje, whitelist, limity'],
                        ['HTTP/HTTPS', '80/443', 'Średnie — zależy od aplikacji', 'Reverse proxy, WAF, aktualizacje'],
                        ['SSH', '22/TCP', 'Wysokie — próby brute force', 'Klucze, fail2ban, VPN zamiast publicznego portu'],
                        ['RDP', '3389/TCP', 'Bardzo wysokie', 'Nie wystawiaj. Użyj VPN lub bramy RD'],
                        ['SMB', '445/TCP', 'Krytyczne', 'Nigdy nie wystawiaj do internetu'],
                        ['Kamera IP', '554/8000', 'Wysokie — domyślne hasła', 'VPN, izolowany VLAN, zmiana haseł'],
                        ['Serwer plików', '21/22', 'Wysokie', 'SFTP z kluczami, ograniczenie IP']
                    ],
                    note: 'Zasada minimalnego eksponowania: otwieraj tylko to, co naprawdę musi być publiczne, i tylko dla potrzebnych adresów, jeśli router to umożliwia.'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Get-NetTCPConnection -LocalPort 8080 -State Listen | Format-List LocalAddress, LocalPort, OwningProcess',
                            out: 'LocalAddress  : 0.0.0.0\nLocalPort     : 8080\nOwningProcess : 14320'
                        },
                        {
                            cmd: 'Test-NetConnection 192.168.1.50 -Port 8080 -InformationLevel Quiet',
                            out: 'True'
                        },
                        {
                            cmd: 'curl.exe -s -o NUL -w "%{http_code}" http://203.0.113.45:8080',
                            out: '000'
                        }
                    ],
                    note: 'Pierwsze dwa testy są lokalne i przechodzą. Trzeci — z publicznego adresu — zwraca 000, czyli brak połączenia. To nie dowód winy routera: może to być CGNAT, firewall lub błędny adres publiczny.'
                },
                {
                    kind: 'callout',
                    tone: 'danger',
                    title: 'UPnP: wygodne, ale ryzykowne',
                    html: '<p>UPnP pozwala aplikacjom same otwierać porty na routerze. To wygodne w grach, ale każdy program w sieci może z tego skorzystać — również złośliwy. Jeśli nie potrzebujesz, wyłącz UPnP. Jeśli potrzebujesz, otwieraj porty ręcznie i kontroluj, co jest wystawione.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: przekierowanie 443 nie działa',
                    os: 'powershell',
                    intro: '<p>Masz serwer WWW na 192.168.1.10:443. Router ma regułę 443 → 192.168.1.10:443. Lokalnie HTTPS działa, z zewnątrz nie. Przejdź przez checklistę.</p>',
                    steps: [
                        'Sprawdź nasłuch: <code>Get-NetTCPConnection -LocalPort 443 -State Listen</code>. Adres musi być 0.0.0.0 lub adres LAN, nie 127.0.0.1.',
                        'Sprawdź firewall hosta: <code>Get-NetFirewallRule -Direction Inbound -Enabled True | Where-Object DisplayName -Like "*443*"</code>. Upewnij się, że reguła dotyczy właściwego profilu sieciowego.',
                        'Sprawdź rezerwację DHCP: adres 192.168.1.10 musi być stały. Inaczej po restarcie serwer dostanie inny adres i reguła będzie wskazywać w próżnię.',
                        'Sprawdź adres WAN routera i porównaj z <code>curl.exe -s https://api.ipify.org</code>. Jeśli się różnią, jesteś za CGNAT lub drugim NAT-em.',
                        'Przetestuj z zewnątrz (LTE, inne Wi-Fi): <code>Test-NetConnection twoj-adres-publiczny -Port 443</code>. Jeśli lokalnie działa, a z zewnątrz nie, problem jest w routerze/operatorze, nie w serwerze.',
                        'Sprawdź, czy operator nie blokuje portu 80/443. Niektórzy robią to domyślnie.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> przekierowanie to łańcuch. Najsłabsze ogniwo decyduje o całości. Testuj od usługi w górę — nasłuch, host, router, operator — i nie zmieniaj kilku rzeczy naraz.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Wiem, że usługa musi nasłuchiwać na 0.0.0.0 lub adresie LAN.',
                        'Rozumiem potrzebę rezerwacji DHCP dla serwera.',
                        'Testuję przekierowanie z innej sieci.',
                        'Nie wystawiam RDP, SMB ani kamer bez dodatkowej ochrony.'
                    ]
                }
            ]
        },
        {
            id: 'm06-l4',
            module: 'm06',
            title: 'Double NAT i konflikty adresów',
            summary: 'Dwa routery, dwie podsieci i jedna droga na skróty.',
            lead: 'Dwa routery podłączone „jak leci” to najczęstsza przyczyna dziwnych awarii w domu. Objawy wyglądają losowo, dopóki nie zobaczysz dwóch warstw NAT i dwóch pul DHCP.',
            level: 'core',
            minutes: 14,
            objectives: [
                'Rozpoznać double NAT po trasie i adresach',
                'Wybrać między trybem routera, AP i mostem',
                'Naprawić konflikt podsieci',
                'Zaprojektować czystą topologię domową'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Dwie warstwy tłumaczenia',
                    html: '<p>Podłączasz drugi router kablem do LAN pierwszego, a jego port WAN do internetu? Wtedy powstają dwie prywatne podsieci. Komputer za drugim routerem ma adres 192.168.1.x, drugi router ma WAN 192.168.0.x, a pierwszy router widzi tylko ten drugi. Każdy pakiet jest tłumaczony dwa razy.</p>' +
                        '<p>Skutki: port forwarding na drugim routerze nie działa z zewnątrz, bo pierwszy router nie wie o drugiej podsieci. VPN, gry i kamery mogą zawodzić. Rozwiązaniem jest most/AP (jedna podsieć) albo świadoma konfiguracja z przekierowaniem na obu routerach.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'tracert -d -h 5 8.8.8.8',
                            out: 'Śledzenie trasy do 8.8.8.8 przez maksymalnie 5 przeskoków:\n\n  1     1 ms     1 ms     1 ms  192.168.1.1\n  2     2 ms     2 ms     2 ms  192.168.0.1\n  3    10 ms     9 ms    10 ms  10.0.0.1\n  4    14 ms    13 ms    14 ms  8.8.8.8\n\nŚledzenie zakończone.'
                        },
                        {
                            cmd: 'ipconfig | findstr /i "IPv4 Gateway"',
                            out: '   Adres IPv4. . . . . . . . . . . . . : 192.168.1.42\n   Brama domyślna. . . . . . . . . . . : 192.168.1.1'
                        }
                    ],
                    note: 'Dwa prywatne adresy pod rząd (192.168.1.1, potem 192.168.0.1) to klasyczny podpis double NAT. W normalnej sieci domowej pierwszy publiczny przeskok pojawia się zwykle po bramie operatora.'
                },
                {
                    kind: 'table',
                    title: 'Trzy tryby drugiego routera',
                    head: ['Tryb', 'Jak podłączyć', 'Kiedy stosować'],
                    rows: [
                        ['Router (NAT)', 'WAN drugiego → LAN pierwszego', 'Izolacja sieci, ale podwójny NAT'],
                        ['Access Point (AP)', 'LAN drugiego → LAN pierwszego', 'Jedna sieć, Wi-Fi bez podwójnego NAT'],
                        ['Most / bridge', 'LAN drugiego → LAN pierwszego', 'Drugi router jako switch + AP'],
                        ['DMZ host', 'WAN drugiego → LAN pierwszego', 'Obejście NAT na pierwszym routerze (ryzykowne)']
                    ],
                    note: 'W trybie AP wyłącz DHCP na drugim routerze i ustaw mu adres spoza puli DHCP pierwszego. W przeciwnym razie nadal będziesz mieć dwa serwery DHCP.'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'Konflikt podsieci to nie tylko double NAT',
                    html: '<p>Jeśli oba routery używają 192.168.1.0/24, ich pule się nakładają. Drugi router może mieć WAN 192.168.1.x i LAN 192.168.1.x — wtedy nie wie, gdzie kończy się jedna sieć, a zaczyna druga. Zmień podsieć LAN drugiego routera na inną, np. 192.168.20.0/24, albo połącz go jako AP.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: kamera za drugim routerem nie jest dostępna',
                    os: 'cmd',
                    intro: '<p>Kamera ma adres 192.168.1.60 i jest podłączona do drugiego routera. Przekierowanie na drugim routerze wskazuje na kamerę, ale z internetu nic nie działa. Jak to naprawić?</p>',
                    steps: [
                        'Ustal topologię: <code>tracert -d 8.8.8.8</code> pokazuje dwa prywatne przeskoki? To double NAT.',
                        'Sprawdź adres WAN drugiego routera. Jeśli jest prywatny (192.168.0.x), pierwszy router nie ma trasy do 192.168.1.0/24.',
                        'Najprostsze rozwiązanie: połącz drugi router jako AP — LAN do LAN, wyłącz DHCP, ustaw adres zarządzania poza pulą. Wszystko wraca do jednej podsieci.',
                        'Jeśli musisz zachować drugi router: na pierwszym routerze dodaj przekierowanie portu na adres WAN drugiego routera, a na drugim — na kamerę. To dwa przekierowania i nadal kruche.',
                        'Alternatywa: umieść kamerę w sieci pierwszego routera lub użyj VPN. Nie wystawiaj kamery bezpośrednio bez zmiany domyślnego hasła i aktualizacji.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> zanim dodasz regułę, narysuj topologię. Dwa routery z NAT-em to dwie granice. Najczystsze rozwiązanie to jedna podsieć i tryb AP, a nie piętrowe przekierowania.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Rozpoznaję double NAT po tracert i adresie WAN.',
                        'Wiem, jak skonfigurować drugi router jako AP.',
                        'Rozumiem, dlaczego nakładające się podsieci psują routing.',
                        'Wybieram topologię przed konfiguracją port forwardingu.'
                    ]
                }
            ]
        }
    ]);
})(window.NETQUEST);
