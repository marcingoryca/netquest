/* Moduł 09 — Linux w sieci */
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm09-l1',
            module: 'm09',
            title: 'ip i ss — nowy fundament',
            summary: 'Adresy, trasy, sąsiedzi i gniazda bez ifconfig.',
            lead: 'Na Linuksie ipconfig nie istnieje — i dobrze. Zestaw iproute2 jest spójny, szybki i pokazuje więcej. Jeśli opanujesz cztery polecenia, zastąpisz większość starych poradników.',
            level: 'advanced',
            minutes: 15,
            objectives: [
                'Wyświetlić adresy i interfejsy przez ip addr',
                'Odczytać trasę domyślną i sąsiadów',
                'Wylistować nasłuchujące gniazda przez ss',
                'Przejść ze starych poleceń na iproute2'
            ],
            blocks: [
                {
                    kind: 'table',
                    title: 'Stare i nowe polecenia',
                    head: ['Stare', 'Nowe', 'Uwagi'],
                    rows: [
                        ['ifconfig', '<code>ip addr</code>', 'ifconfig bywa niedostępny'],
                        ['route -n', '<code>ip route</code>', 'Czytelniejszy format'],
                        ['arp -a', '<code>ip neigh</code>', 'Sąsiedzi zamiast ARP'],
                        ['netstat -tulpn', '<code>ss -tulpn</code>', 'Szybszy przy wielu gniazdach'],
                        ['netstat -rn', '<code>ip route</code>', 'To samo, inny format'],
                        ['iwconfig', '<code>iw dev</code>', 'Wi-Fi wymaga zwykle iw'],
                        ['nslookup', '<code>dig</code> / <code>resolvectl</code>', 'Więcej szczegółów']
                    ],
                    note: 'W nowych dystrybucjach net-tools (ifconfig, route, netstat) często nie jest instalowany. iproute2 jest domyślnie obecny.'
                },
                {
                    kind: 'terminal',
                    os: 'linux',
                    title: 'Linux — bash',
                    entries: [
                        {
                            cmd: 'ip addr show',
                            out: '1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000\n    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00\n    inet 127.0.0.1/8 scope host lo\n       valid_lft forever preferred_lft forever\n    inet6 ::1/128 scope host\n       valid_lft forever preferred_lft forever\n2: enp3s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000\n    link/ether 00:1a:2b:3c:4d:5e brd ff:ff:ff:ff:ff:ff\n    inet 192.168.1.50/24 brd 192.168.1.255 scope global dynamic enp3s0\n       valid_lft 84231sec preferred_lft 84231sec\n    inet6 fe80::21a:2bff:fe3c:4d5e/64 scope link\n       valid_lft forever preferred_lft forever'
                        },
                        {
                            cmd: 'ip route',
                            out: 'default via 192.168.1.1 dev enp3s0 proto dhcp src 192.168.1.50 metric 100\n192.168.1.0/24 dev enp3s0 proto kernel scope link src 192.168.1.50 metric 100'
                        },
                        {
                            cmd: 'ip neigh',
                            out: '192.168.1.1 dev enp3s0 lladdr a4:2b:8c:11:02:31 REACHABLE\n192.168.1.20 dev enp3s0 lladdr 3c:58:c2:1a:7b:90 STALE'
                        }
                    ],
                    note: '`ip addr` to skrót od `ip address show`. `default via` to trasa domyślna. `lladdr` to adres MAC sąsiada, a REACHABLE/STALE odpowiada stanom ARP.'
                },
                {
                    kind: 'terminal',
                    os: 'linux',
                    title: 'Linux — bash',
                    entries: [
                        {
                            cmd: 'ss -tulpn',
                            out: 'Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port Process\nudp   UNCONN 0      0      0.0.0.0:68          0.0.0.0:*     users:(("dhclient",pid=812,fd=10))\ntcp   LISTEN 0      128    0.0.0.0:22          0.0.0.0:*     users:(("sshd",pid=901,fd=3))\ntcp   LISTEN 0      5      127.0.0.1:631       0.0.0.0:*     users:(("cupsd",pid=1024,fd=7))\ntcp   LISTEN 0      511    [::]:443            [::]:*        users:(("nginx",pid=1500,fd=6))'
                        },
                        {
                            cmd: 'ss -tan state established',
                            out: 'State       Recv-Q Send-Q Local Address:Port   Peer Address:Port\nESTAB       0      0      192.168.1.50:22      192.168.1.42:52418\nESTAB       0      0      192.168.1.50:443     192.168.1.42:52420'
                        }
                    ],
                    note: 'Flagi: -t TCP, -u UDP, -l listening, -p proces, -n numery zamiast nazw. `ss` czyta gniazda bezpośrednio z jądra, więc jest szybszy niż netstat.'
                },
                {
                    kind: 'callout',
                    tone: 'tip',
                    title: 'Adres z suffixem /24',
                    html: '<p>W Linuksie adres prawie zawsze występuje z prefiksem, np. <code>192.168.1.50/24</code>. To nie kosmetyka — prefiks jest częścią konfiguracji interfejsu. Jeśli go pominiesz w <code>ip addr add</code>, system przyjmie domyślną klasę adresu, co często daje złą maskę.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: serwer ma adres, ale nie ma internetu',
                    os: 'linux',
                    intro: '<p>Po migracji serwer odpowiada w LAN, ale nie może pobrać aktualizacji. Adres IP jest poprawny. Jak sprawdzić trasę i DNS?</p>',
                    steps: [
                        'Sprawdź adres i stan interfejsu: <code>ip addr show</code>. Interfejs musi mieć flagę UP i adres z właściwym prefiksem.',
                        'Sprawdź trasę domyślną: <code>ip route</code>. Brak wpisu `default via` oznacza, że serwer nie wie, jak wyjść poza podsieć.',
                        'Sprawdź łączność z bramą: <code>ping -c 4 192.168.1.1</code>. Jeśli brama nie odpowiada, problem jest w warstwie 2 lub adresacji.',
                        'Sprawdź DNS: <code>resolvectl status</code> lub <code>cat /etc/resolv.conf</code>. Potem <code>dig example.com</code>.',
                        'Jeśli trasa i DNS są poprawne, sprawdź firewall: <code>nft list ruleset</code> lub <code>ufw status</code>.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> na Linuksie kolejność jest zawsze taka sama: interfejs → trasa → brama → DNS → firewall. Każdy krok ma osobne polecenie, więc nie trzeba zgadywać.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Umiem odczytać adres, prefiks i stan interfejsu.',
                        'Wiem, jak wygląda trasa domyślna w ip route.',
                        'Potrafię wylistować nasłuchujące gniazda przez ss.',
                        'Nie używam ifconfig, route i netstat jako pierwszego wyboru.'
                    ]
                }
            ]
        },
        {
            id: 'm09-l2',
            module: 'm09',
            title: 'dig, resolvectl i pliki DNS',
            summary: 'Zapytania, trace, cache systemd-resolved i /etc/hosts.',
            lead: 'Linux daje kilka warstw DNS: plik hosts, resolver systemowy, systemd-resolved i serwer DNS. Gdy nazwa działa w jednym miejscu, a nie działa w innym, trzeba wiedzieć, która warstwa odpowiada.',
            level: 'advanced',
            minutes: 15,
            objectives: [
                'Wysłać zapytanie dig do wybranego serwera',
                'Odczytać sekcje odpowiedzi DNS',
                'Sprawdzić resolver przez resolvectl',
                'Wyczyścić cache i ominąć /etc/hosts'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'dig czyta DNS jak profesjonalista',
                    html: '<p><code>dig</code> domyślnie pokazuje pełną odpowiedź: nagłówek, sekcję pytania, odpowiedzi, autorytatywne serwery i dodatkowe rekordy. Do szybkiego wyniku użyj <code>+short</code>. Do wskazania serwera — <code>@1.1.1.1</code>. Do śledzenia delegacji — <code>+trace</code>.</p>' +
                        '<p>W systemach z systemd-resolved <code>/etc/resolv.conf</code> często wskazuje na <code>127.0.0.53</code>. To lokalny stub resolver, nie prawdziwy serwer DNS. <code>resolvectl status</code> pokazuje, jakie upstreamy są używane dla każdego interfejsu.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'linux',
                    title: 'Linux — bash',
                    entries: [
                        {
                            cmd: 'dig example.com',
                            out: '; <<>> DiG 9.18.28 <<>> example.com\n;; global options: +cmd\n;; Got answer:\n;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 52341\n;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1\n\n;; OPT PSEUDOSECTION:\n; EDNS: version: 0, flags:; udp: 1232\n;; QUESTION SECTION:\n;example.com.           IN      A\n\n;; ANSWER SECTION:\nexample.com.    3600    IN      A       93.184.216.34\n\n;; Query time: 24 msec\n;; SERVER: 192.168.1.1#53(192.168.1.1) (UDP)\n;; WHEN: Thu Dec 10 20:18:44 CET 2026\n;; MSG SIZE  rcvd: 56'
                        },
                        {
                            cmd: 'dig +short example.com MX',
                            out: '0 mail.example.com.'
                        },
                        {
                            cmd: 'dig @1.1.1.1 example.com +short',
                            out: '93.184.216.34'
                        }
                    ],
                    note: 'Sekcja ANSWER to odpowiedź. SERVER mówi, do kogo pytanie trafiło. Jeśli wynik różni się między domyślnym resolverem a @1.1.1.1, problem może być w cache lub lokalnej konfiguracji.'
                },
                {
                    kind: 'terminal',
                    os: 'linux',
                    title: 'Linux — bash',
                    entries: [
                        {
                            cmd: 'resolvectl status',
                            out: 'Global\n         Protocols: +LLMNR +mDNS -DNSOverTLS DNSSEC=no/unsupported\n  resolv.conf mode: stub\n\nLink 2 (enp3s0)\n    Current Scopes: DNS LLMNR/IPv4 LLMNR/IPv6\n         Protocols: +DefaultRoute +LLMNR -mDNS -DNSOverTLS DNSSEC=no/unsupported\nCurrent DNS Server: 192.168.1.1\n       DNS Servers: 192.168.1.1 1.1.1.1\n        DNS Domain: lan'
                        },
                        {
                            cmd: 'resolvectl query example.com',
                            out: 'example.com: 93.184.216.34\n              (example.com)\n\n-- Information acquired via protocol DNS in 18.4ms.\n-- Data is authenticated: no; Data was acquired via local or encrypted transport: no\n-- Data from: network'
                        }
                    ],
                    note: 'Jeśli resolv.conf pokazuje 127.0.0.53, to normalne przy systemd-resolved. Prawdziwe upstreamy znajdziesz w resolvectl status.'
                },
                {
                    kind: 'table',
                    title: 'Gdzie Linux szuka nazw',
                    head: ['Warstwa', 'Plik / usługa', 'Kolejność'],
                    rows: [
                        ['Plik lokalny', '<code>/etc/hosts</code>', 'Zwykle pierwszy — omija DNS'],
                        ['Resolver', '<code>/etc/nsswitch.conf</code>', 'Określa kolejność źródeł'],
                        ['Stub', '<code>127.0.0.53</code> (systemd-resolved)', 'Pośrednik do upstreamów'],
                        ['Upstream', 'DNS z DHCP lub statyczny', 'Prawdziwe zapytania'],
                        ['Cache', 'systemd-resolved / nscd', 'Może zwracać stare wpisy']
                    ],
                    note: 'Wpis w /etc/hosts wygrywa z DNS. Jeśli nazwa „nie chce się zmienić”, sprawdź ten plik, zanim oskarżysz serwer DNS.'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'Nie edytuj resolv.conf bezmyślnie',
                    html: '<p>W systemach z systemd-resolved plik <code>/etc/resolv.conf</code> jest często symlinkiem zarządzanym przez usługę. Ręczna edycja może zostać nadpisana przy restarcie. Zmieniaj konfigurację przez <code>resolvectl dns</code>, NetworkManager lub pliki netplan, zależnie od dystrybucji.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: jedna domena nie rozwiązuje się na serwerze',
                    os: 'linux',
                    intro: '<p>Serwer pobiera aktualizacje, ale nazwa wewnętrznej aplikacji <code>app.lan</code> nie działa. Inne nazwy działają. Jak sprawdzić, czy to split DNS, hosts czy cache?</p>',
                    steps: [
                        'Sprawdź plik hosts: <code>grep app.lan /etc/hosts</code>. Jeśli jest tam stary wpis, wygrywa z DNS.',
                        'Zapytaj bezpośrednio serwer wewnętrzny: <code>dig app.lan @192.168.1.10</code>. Jeśli działa, problem jest w resolverze, nie w strefie.',
                        'Sprawdź, jaki DNS jest używany: <code>resolvectl status</code>. Domena <code>lan</code> musi być przypisana do właściwego linku lub serwera wyszukiwania.',
                        'Sprawdź cache: <code>resolvectl flush-caches</code>, potem powtórz zapytanie. Jeśli pomogło, wpis miał zły TTL lub źródło.',
                        'Sprawdź wyszukiwanie sufiksów: <code>resolvectl query app.lan</code> i porównaj z <code>dig app.lan.</code> (kropka na końcu oznacza pełną nazwę).'
                    ],
                    outro: '<p><strong>Wniosek:</strong> Linux ma wiele warstw nazewnictwa. Najpierw hosts, potem resolver, potem upstream. Dopiero gdy wszystkie trzy zawiodą, problem jest w strefie DNS.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Umiem użyć dig z +short i @serwer.',
                        'Rozumiem sekcje odpowiedzi DNS.',
                        'Wiem, że 127.0.0.53 to lokalny stub.',
                        'Sprawdzam /etc/hosts przed diagnozą DNS.'
                    ]
                }
            ]
        },
        {
            id: 'm09-l3',
            module: 'm09',
            title: 'tcpdump, nmap i nftables',
            summary: 'Pakiety, skan i firewall — podsłuch i kontrola na Linuksie.',
            lead: 'Na Linuksie diagnostyka schodzi czasem niżej niż ping. tcpdump pokazuje pakiety, nmap perspektywę z zewnątrz, a nftables decyduje, co w ogóle dojdzie do usługi.',
            level: 'advanced',
            minutes: 16,
            objectives: [
                'Przechwycić ruch filtrem tcpdump',
                'Odczytać trójstopniowe uzgadnianie TCP',
                'Wykonać kontrolowany skan nmap',
                'Sprawdzić reguły nftables/ufw'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'tcpdump: minimalny zestaw filtrów',
                    html: '<p><code>tcpdump</code> wymaga uprawnień (root lub capability). Zbyt szeroki filtr generuje ogromny ruch, więc zawsze zawężaj: interfejs, host, port, protokół. <code>-n</code> wyłącza rozwiązywanie nazw, <code>-c</code> ogranicza liczbę pakietów, <code>-A</code> pokazuje treść ASCII (ostrożnie z danymi wrażliwymi).</p>' +
                        '<p>Przechwytywanie na serwerze produkcyjnym może ujawnić hasła, tokeny i dane osobowe. Używaj filtrów, limitów i krótkich sesji. Plik pcap traktuj jak dane wrażliwe.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'linux',
                    title: 'Linux — bash (root)',
                    entries: [
                        {
                            cmd: 'tcpdump -i any -n -c 6 "tcp port 443 and host 93.184.216.34"',
                            out: 'tcpdump: data link type LINUX_SLL2\ntcpdump: verbose output suppressed, use -v[v]... for full protocol decode\nlistening on any, link-type LINUX_SLL2 (Linux cooked v2), snapshot length 262144 bytes\n20:21:03.421337 IP 192.168.1.42.52344 > 93.184.216.34.443: Flags [S], seq 123456789, win 64240, options [mss 1460,sackOK,TS val 1234567 ecr 0,nop,wscale 7], length 0\n20:21:03.432119 IP 93.184.216.34.443 > 192.168.1.42.52344: Flags [S.], seq 987654321, ack 123456790, win 65535, options [mss 1460,sackOK,TS val 987654 ecr 1234567,nop,wscale 8], length 0\n20:21:03.432301 IP 192.168.1.42.52344 > 93.184.216.34.443: Flags [.], ack 1, win 502, options [nop,nop,TS val 1234568 ecr 987654], length 0\n6 packets captured\n6 packets received by filter\n0 packets dropped by kernel'
                        }
                    ],
                    note: 'Flagi [S], [S.], [.] to SYN, SYN-ACK i ACK — trójstopniowe uzgadnianie TCP. Jeśli widzisz tylko SYN bez odpowiedzi, pakiet ginie po drodze lub jest blokowany.'
                },
                {
                    kind: 'table',
                    title: 'Filtry tcpdump, które warto znać',
                    head: ['Filtr', 'Znaczenie'],
                    rows: [
                        ['<code>host 192.168.1.10</code>', 'Ruch do lub z hosta'],
                        ['<code>src host 192.168.1.42</code>', 'Tylko źródło'],
                        ['<code>port 53</code>', 'Ruch DNS TCP/UDP'],
                        ['<code>tcp port 443</code>', 'Tylko TCP 443'],
                        ['<code>udp and port 53</code>', 'DNS UDP'],
                        ['<code>icmp</code>', 'Ping i komunikaty ICMP'],
                        ['<code>not port 22</code>', 'Wyklucz SSH (żeby nie złapać własnej sesji)'],
                        ['<code>-w plik.pcap</code>', 'Zapis do pliku dla Wiresharka']
                    ],
                    note: 'Filtry łączysz operatorami and, or, not. Cudzysłowy chronią wyrażenie przed interpretacją przez powłokę.'
                },
                {
                    kind: 'terminal',
                    os: 'linux',
                    title: 'Linux — bash (root)',
                    entries: [
                        {
                            cmd: 'nmap -sT -p 22,80,443 192.168.1.50',
                            out: 'Starting Nmap 7.95 ( https://nmap.org ) at 2026-12-10 20:24 CET\nNmap scan report for 192.168.1.50\nHost is up (0.0018s latency).\n\nPORT    STATE    SERVICE\n22/tcp  open     ssh\n80/tcp  closed   http\n443/tcp open     https\n\nNmap done: 1 IP address (1 host up) scanned in 0.18 seconds'
                        },
                        {
                            cmd: 'nft list ruleset',
                            out: 'table inet filter {\n        chain input {\n                type filter hook input priority filter; policy drop;\n                ct state established,related accept\n                iif "lo" accept\n                tcp dport 22 accept\n                tcp dport 443 accept\n                icmp type echo-request accept\n        }\n}'
                        }
                    ],
                    note: 'Polityka drop na końcu łańcucha oznacza, że wszystko, co nie zostało jawnie dozwolone, jest odrzucane. Port 80 jest zamknięty, bo nic na nim nie nasłuchuje — to nie to samo co filtered.'
                },
                {
                    kind: 'callout',
                    tone: 'danger',
                    title: 'Pcap może zawierać sekrety',
                    html: '<p>Przechwycony ruch HTTP, FTP, SMTP lub niezaszyfrowane tokeny mogą zawierać dane logowania. Nie wysyłaj plików pcap bez zabezpieczenia, nie zostawiaj ich na współdzielonym serwerze i usuwaj po analizie. W firmie obowiązują procedury ochrony danych — przechwytywanie ruchu może wymagać zgody.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: usługa na porcie 443 nie odpowiada z zewnątrz',
                    os: 'linux',
                    intro: '<p>Nginx na serwerze działa, lokalnie <code>curl -k https://localhost</code> odpowiada, ale z innego komputera nie. Jak prześledzić ruch?</p>',
                    steps: [
                        'Sprawdź nasłuch: <code>ss -tulpn | grep :443</code>. Adres musi być 0.0.0.0 lub ::, nie 127.0.0.1.',
                        'Sprawdź firewall: <code>nft list ruleset</code> lub <code>ufw status verbose</code>. Port 443 musi być dozwolony dla właściwego interfejsu.',
                        'Uruchom przechwytywanie: <code>tcpdump -i any -n "tcp port 443 and host 192.168.1.42"</code>. Spróbuj połączyć się z drugiego komputera.',
                        'Jeśli widzisz SYN bez SYN-ACK, pakiet dochodzi, ale odpowiedź jest blokowana lub usługa nie nasłuchuje. Jeśli nie widzisz nawet SYN, problem jest wcześniej — routing, NAT lub firewall sieci.',
                        'Sprawdź trasę powrotną i reguły NAT. Asymetryczny routing potrafi zgubić odpowiedź, mimo że żądanie dotarło.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> tcpdump rozstrzyga spory. Zamiast zgadywać, czy pakiet dotarł, patrzysz na interfejs. To najszybsza droga do odpowiedzi „gdzie ginie ruch”.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Umiem zawęzić tcpdump do hosta i portu.',
                        'Rozpoznaję SYN, SYN-ACK i ACK.',
                        'Wiem, czym różni się closed od filtered.',
                        'Sprawdzam nftables/ufw przed oskarżeniem aplikacji.'
                    ]
                }
            ]
        }
    ]);
})(window.NETQUEST);
