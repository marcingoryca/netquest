/* Moduł 11 — IPv6 bez paniki */
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm11-l1',
            module: 'm11',
            title: 'Adresy IPv6 bez paniki',
            summary: 'Notacja, prefiksy i typy adresów w praktyce.',
            lead: 'IPv6 wygląda obco tylko do momentu, w którym zobaczysz jego logikę. 128 bitów, stały prefiks /64 i kilka jasnych typów adresów — to wszystko, czego potrzebujesz na start.',
            level: 'advanced',
            minutes: 15,
            objectives: [
                'Odczyskać i skompresować adres IPv6',
                'Odróżnić global unicast, link-local i unique local',
                'Sprawdzić adresy IPv6 w Windows',
                'Zrozumieć, dlaczego /64 jest standardem'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: '128 bitów, osiem grup',
                    html: '<p>Adres IPv6 ma 128 bitów, zapisywane jako osiem grup po cztery cyfry szesnastkowe: <code>2001:0db8:0001:0002:0000:0000:0000:0042</code>. Reguły kompresji są dwie: wiodące zera w grupie można pominąć, a jeden ciąg zer można zastąpić podwójnym dwukropkiem. Powyższy adres zapisujemy jako <code>2001:db8:1:2::42</code>.</p>' +
                        '<p>Podwójny dwukropek może wystąpić tylko raz — inaczej nie dałoby się odtworzyć liczby grup. Prefiks działa jak maska IPv4: <code>/64</code> oznacza pierwsze 64 bity jako część sieci. W sieciach LAN standardem jest /64, bo SLAAC potrzebuje dokładnie 64 bitów na identyfikator interfejsu.</p>'
                },
                {
                    kind: 'table',
                    title: 'Typy adresów, które musisz rozpoznać',
                    head: ['Prefiks', 'Typ', 'Znaczenie'],
                    rows: [
                        ['2000::/3', 'Global unicast', 'Publicznie routowalny, odpowiednik publicznego IPv4'],
                        ['fc00::/7', 'Unique local (ULA)', 'Lokalny, odpowiednik prywatnego; fd00::/8 w praktyce'],
                        ['fe80::/10', 'Link-local', 'Tylko w obrębie łącza, tworzony automatycznie'],
                        ['ff00::/8', 'Multicast', 'Odpowiednik broadcastu, ale z grupami'],
                        ['::1', 'Loopback', 'Ten komputer, odpowiednik 127.0.0.1'],
                        ['::', 'Unspecified', 'Brak adresu, używany w RS/DHCPv6'],
                        ['::ffff:0:0/96', 'IPv4-mapped', 'Reprezentacja IPv4 w API gniazd']
                    ],
                    note: 'IPv6 nie ma broadcastu. Zamiast niego używa multicastu, np. ff02::1 (wszystkie węzły) i ff02::2 (wszystkie routery).'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'ipconfig | findstr /i "IPv6"',
                            out: '   Adres IPv6 . . . . . . . . . . . . . : 2001:db8:1:2::42(Preferowany)\n   Adres IPv6 tymczasowy . . . . . . . : 2001:db8:1:2:1234:5678:9abc:def0(Preferowany)\n   Brama domyślna . . . . . . . . . . . : fe80::1%14'
                        },
                        {
                            cmd: 'ping -6 -n 3 2606:4700:4700::1111',
                            out: 'Badanie 2606:4700:4700::1111 z 32 bajtami danych:\nOdpowiedź z 2606:4700:4700::1111: czas=12ms\nOdpowiedź z 2606:4700:4700::1111: czas=11ms\nOdpowiedź z 2606:4700:4700::1111: czas=12ms\n\nStatystyka Ping dla 2606:4700:4700::1111:\n    Pakiety: Wysłano = 3, Odebrano = 3, Utracone = 0 (0% utraty),'
                        }
                    ],
                    note: 'Adres tymczasowy (privacy extension) służy do ochrony prywatności — zmienia się w czasie. Link-local z %14 oznacza strefę interfejsu o indeksie 14. Bez strefy nie wiadomo, którym łączem wysłać pakiet.'
                },
                {
                    kind: 'prose',
                    title: 'Dlaczego /64, a nie /24?',
                    html: '<p>W IPv4 maska może być dowolna. W IPv6 prefiks /64 jest konwencją, nie tylko wygodą. SLAAC zakłada 64 bity na identyfikator interfejsu, a wiele mechanizmów (np. privacy extensions) opiera się na tym podziale. Mniejsze prefiksy utrudniają autokonfigurację i mogą łamać założenia protokołów.</p>' +
                        '<p>To nie znaczy, że nie ma innych masek. Łącza punkt–punkt często używają /127 (dwa adresy), a pętla /128. W LAN-ach trzymaj się /64, nawet jeśli wykorzystujesz 1% adresów. Adresów nie brakuje, a prostota jest warta więcej niż oszczędzanie.</p>'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'IPv6 nie zwalnia z firewalla',
                    html: '<p>Brak NAT w IPv6 oznacza, że urządzenia mogą mieć publicznie routowalne adresy. To nie znaczy, że są bezpieczne. Firewall nadal musi blokować niechciany ruch przychodzący. Wiele routerów domowych domyślnie filtruje IPv6, ale nie wszystkie — sprawdź to świadomie.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: aplikacja łączy się przez IPv6, a IPv4 nie działa',
                    os: 'powershell',
                    intro: '<p>Serwer ma rekordy A i AAAA. Aplikacja łączy się, ale z jednej sieci nie działa. Jak ustalić, czy wybiera IPv6, czy IPv4?</p>',
                    steps: [
                        'Sprawdź rekordy: <code>Resolve-DnsName nazwa -Type A</code> i <code>-Type AAAA</code>. System może preferować IPv6, jeśli jest dostępny.',
                        'Sprawdź adresy lokalne: <code>Get-NetIPAddress -AddressFamily IPv6</code>. Czy masz globalny adres IPv6, czy tylko link-local?',
                        'Przetestuj osobno: <code>ping -4 nazwa</code> i <code>ping -6 nazwa</code>. To rozdziela rodzinę adresów od nazwy.',
                        'Sprawdź trasę IPv6: <code>Get-NetRoute -AddressFamily IPv6</code>. Brak trasy domyślnej ::/0 oznacza, że IPv6 nie wychodzi poza LAN.',
                        'Sprawdź firewall i reguły IPv6. Wiele reguł Windows domyślnie dotyczy tylko IPv4 — sprawdź, czy reguła nie ma ograniczenia AddressFamily.',
                        'Jeśli IPv6 jest niedokończone, czasowo możesz preferować IPv4, ale docelowo napraw trasę i firewall zamiast wyłączać IPv6.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> „działa/nie działa” w sieci dual-stack trzeba rozdzielić na IPv4 i IPv6. Nazwa może wskazywać obie rodziny, a problem może dotyczyć tylko jednej z nich.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Umiem skompresować prosty adres IPv6.',
                        'Rozpoznaję global unicast, link-local i ULA.',
                        'Wiem, że IPv6 nie używa broadcastu.',
                        'Sprawdzam IPv4 i IPv6 osobno przy diagnozie.'
                    ]
                }
            ]
        },
        {
            id: 'm11-l2',
            module: 'm11',
            title: 'SLAAC, DHCPv6 i diagnostyka',
            summary: 'Router advertisements, NDP i dlaczego adres znika.',
            lead: 'W IPv6 adres często powstaje sam, bez serwera DHCP. Router ogłasza prefiks, host tworzy adres i sprawdza, czy nie jest duplikatem. Gdy coś nie działa, trzeba patrzeć na RA i NDP.',
            level: 'advanced',
            minutes: 16,
            objectives: [
                'Wyjaśnić rolę RA i SLAAC',
                'Odróżnić DHCPv6 stateful od stateless',
                'Sprawdzić sąsiadów IPv6 i trasę domyślną',
                'Zdiagnozować konflikt adresu przez DAD'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Autokonfiguracja bez serwera',
                    html: '<p>Host wysyła <strong>Router Solicitation</strong> (ICMPv6 typ 133) do grupy ff02::2. Router odpowiada <strong>Router Advertisement</strong> (typ 134) z prefiksem, flagami i informacją o bramie. Host bierze prefiks /64, dokleja identyfikator interfejsu i tworzy adres <strong>SLAAC</strong>.</p>' +
                        '<p>Zanim zacznie używać adresu, wysyła <strong>Neighbor Solicitation</strong> (typ 135) na adres solicited-node multicast, pytając „czy ktoś już ma ten adres?”. To <strong>DAD</strong> (Duplicate Address Detection). Jeśli nikt nie odpowie, adres jest gotowy. Gdy ktoś odpowie, adres zostaje oznaczony jako duplikat i nie jest używany.</p>'
                },
                {
                    kind: 'table',
                    title: 'ICMPv6, które warto znać',
                    head: ['Typ', 'Nazwa', 'Zadanie'],
                    rows: [
                        ['133', 'Router Solicitation', 'Host pyta routery o prefiks'],
                        ['134', 'Router Advertisement', 'Router ogłasza prefiks i bramę'],
                        ['135', 'Neighbor Solicitation', 'Odpowiednik zapytania ARP'],
                        ['136', 'Neighbor Advertisement', 'Odpowiedź na NS'],
                        ['1', 'Destination Unreachable', 'Błąd dostarczenia'],
                        ['2', 'Packet Too Big', 'Sygnał o zbyt dużym pakiecie (MTU)'],
                        ['3', 'Time Exceeded', 'TTL/hop limit przekroczony'],
                        ['128 / 129', 'Echo Request / Reply', 'Ping']
                    ],
                    note: 'NDP (Neighbor Discovery Protocol) zastępuje ARP i częściowo ICMP Router Discovery. Działa na link-local i multicastu.'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Get-NetIPAddress -AddressFamily IPv6 | Format-Table InterfaceAlias, IPAddress, PrefixLength, PrefixOrigin, SuffixOrigin -AutoSize',
                            out: 'InterfaceAlias IPAddress                    PrefixLength PrefixOrigin          SuffixOrigin\n-------------- ---------                    ------------ ------------          ------------\nLoopback       ::1                                    128 WellKnown             WellKnown\nWi-Fi          2001:db8:1:2::42                        64 RouterAdvertisement   Random\nWi-Fi          fe80::a1b2:c3d4:e5f6:7890%14            64 WellKnown             LinkLayerAddress'
                        },
                        {
                            cmd: 'Get-NetRoute -AddressFamily IPv6 | Format-Table DestinationPrefix, NextHop, InterfaceAlias, RouteMetric -AutoSize',
                            out: 'DestinationPrefix NextHop               InterfaceAlias RouteMetric\n----------------- -------               -------------- -----------\n::/0              fe80::1               Wi-Fi                    256\n2001:db8:1:2::/64 ::                    Wi-Fi                    256\nfe80::/64         ::                    Wi-Fi                    256\nff00::/8          ::                    Wi-Fi                    256'
                        }
                    ],
                    note: 'Brak trasy ::/0 oznacza brak domyślnej bramy IPv6 — host może mieć adres globalny, ale nie wyjdzie poza LAN. PrefixOrigin „RouterAdvertisement” potwierdza SLAAC.'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'netsh interface ipv6 show neighbors',
                            out: 'Interface 14: Wi-Fi\n\nInternet Address                              Physical Address   Type\n--------------------------------------------- ------------------ -----------\nfe80::1                                       a4-2b-8c-11-02-31  Reachable\n2001:db8:1:2::10                              00-1a-2b-3c-4d-5e  Stale\nff02::1                                      33-33-00-00-00-01  Permanent'
                        },
                        {
                            cmd: 'tracert -6 -d -h 6 2606:4700:4700::1111',
                            out: 'Śledzenie trasy do 2606:4700:4700::1111 przez maksymalnie 6 przeskoków:\n\n  1     1 ms     1 ms     1 ms  2001:db8:1:1::1\n  2    11 ms    10 ms    11 ms  2001:db8:ffff::1\n  3    12 ms    12 ms    12 ms  2606:4700:4700::1111\n\nŚledzenie zakończone.'
                        }
                    ],
                    note: 'W IPv6 nie ma ARP — sąsiedzi są w NDP. Adresy multicast zaczynają się od 33-33 (mapowanie MAC). Link-local bramy to zwykle fe80::1.'
                },
                {
                    kind: 'prose',
                    title: 'DHCPv6: kiedy jeszcze jest potrzebny',
                    html: '<p>SLAAC wystarcza do adresacji, ale nie przekazuje listy serwerów DNS ani innych opcji. Dlatego w IPv6 często łączy się SLAAC z <strong>stateless DHCPv6</strong>: router ogłasza prefiks (flagi M=0, O=1), a host pobiera dodatkowe opcje z DHCPv6. W <strong>stateful DHCPv6</strong> (M=1) serwer przydziela również adresy.</p>' +
                        '<p>W sieciach firmowych DHCPv6 bywa potrzebny do rejestracji adresów w DNS, polityk i audytu. W domu często wystarcza SLAAC plus DNS z RA (RDNSS). Nie zakładaj, że „IPv6 nie ma DHCP” — ma, tylko inaczej.</p>'
                },
                {
                    kind: 'callout',
                    tone: 'tip',
                    title: 'Adresy tymczasowe to funkcja, nie błąd',
                    html: '<p>Windows generuje tymczasowe adresy IPv6 (privacy extensions), które zmieniają się w czasie. Dzięki temu trudniej śledzić urządzenie po adresie. Jeśli potrzebujesz stałego adresu do usługi, użyj rezerwacji DHCPv6 lub adresu statycznego, a nie wyłączaj prywatności globalnie.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: adres IPv6 znika po restarcie',
                    os: 'powershell',
                    intro: '<p>Komputer ma globalny adres IPv6, ale po restarcie routera adres znika lub jest oznaczony jako „Duplicate”. Jak sprawdzić RA i DAD?</p>',
                    steps: [
                        'Sprawdź, czy router nadal ogłasza prefiks: <code>Get-NetIPAddress -AddressFamily IPv6</code>. PrefixOrigin „RouterAdvertisement” musi występować.',
                        'Sprawdź trasę domyślną: <code>Get-NetRoute -AddressFamily IPv6 -DestinationPrefix ::/0</code>. Brak trasy = brak RA lub router nie jest domyślnym gatewayem.',
                        'Sprawdź sąsiadów: <code>netsh interface ipv6 show neighbors</code>. Link-local bramy musi być Reachable.',
                        'Jeśli adres jest oznaczony jako Duplicate, w sieci istnieje inne urządzenie z tym samym adresem. Sprawdź, czy nie ustawiono statycznego adresu ręcznie lub czy nie ma sklonowanej maszyny wirtualnej.',
                        'Zrestartuj interfejs: <code>Restart-NetAdapter -Name "Wi-Fi"</code> (jako administrator) i sprawdź ponownie. Jeśli adres wraca, problem był w RA, nie w konfiguracji hosta.',
                        'Sprawdź logi routera i ustawienia RA. Nie wyłączaj IPv6 „na stałe” — to maskuje problem i psuje inne usługi.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> IPv6 jest bardziej automatyczny, ale nie magiczny. Adres pochodzi z RA, brama z link-local, a unikalność potwierdza DAD. Diagnoza polega na sprawdzeniu tych trzech elementów.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Wiem, do czego służą RA, RS, NS i NA.',
                        'Rozróżniam SLAAC, stateless i stateful DHCPv6.',
                        'Sprawdzam trasę ::/0 i sąsiadów IPv6.',
                        'Rozumiem, po co jest DAD.'
                    ]
                }
            ]
        }
    ]);
})(window.NETQUEST);
