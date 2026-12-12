/* Moduł 05 — DNS od podszewki */
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm05-l1',
            module: 'm05',
            title: 'Rekordy DNS i delegacja',
            summary: 'A, AAAA, CNAME, MX, NS, TXT — kto odpowiada i za co.',
            lead: 'DNS to rozproszona baza danych, nie jedna książka telefoniczna. Każda domena ma właściciela strefy, a rekordy opisują różne rodzaje informacji. Poznaj te, które naprawdę diagnozujesz.',
            level: 'core',
            minutes: 15,
            objectives: [
                'Rozróżnić typy rekordów i ich zastosowania',
                'Odczytać delegację strefy przez NS i SOA',
                'Sprawdzić MX i TXT dla domeny',
                'Zrozumieć, czym różni się registrar od DNS'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Strefa, delegacja, rekord',
                    html: '<p>Domena <code>example.com</code> jest obsługiwana przez <strong>strefę DNS</strong> na serwerach nazw. Rekordy NS wskazują, które serwery są autorytatywne dla strefy. Rekord SOA zawiera numer wersji strefy i parametry propagacji. Reszta rekordów opisuje usługi: adresy, pocztę, weryfikację domeny.</p>' +
                        '<p><strong>Registrar</strong> (np. sprzedawca domeny) i <strong>operator DNS</strong> to często dwie różne firmy. Zmiana rekordów w panelu rejestratora działa tylko wtedy, gdy strefa faktycznie jest tam hostowana. To klasyczna pułapka: „zmieniłem rekord, a nic się nie stało”, bo domena używa zupełnie innych serwerów NS.</p>'
                },
                {
                    kind: 'table',
                    title: 'Rekordy, które musisz znać',
                    head: ['Typ', 'Znaczenie', 'Przykład'],
                    rows: [
                        ['<strong>A</strong>', 'Nazwa → adres IPv4', '<code>example.com → 93.184.216.34</code>'],
                        ['<strong>AAAA</strong>', 'Nazwa → adres IPv6', '<code>example.com → 2606:2800::1</code>'],
                        ['<strong>CNAME</strong>', 'Alias na inną nazwę', '<code>www → example.com</code>'],
                        ['<strong>MX</strong>', 'Serwer poczty dla domeny', '<code>example.com → mail.example.com (10)</code>'],
                        ['<strong>NS</strong>', 'Serwery autorytatywne strefy', '<code>example.com → ns1.example.net</code>'],
                        ['<strong>SOA</strong>', 'Parametry strefy i numer wersji', 'serial, refresh, retry, expire, minimum'],
                        ['<strong>TXT</strong>', 'Dowolny tekst, weryfikacja, SPF, DKIM, DMARC', '<code>v=spf1 include:... ~all</code>'],
                        ['<strong>SRV</strong>', 'Usługa, port i priorytet', '<code>_sip._tcp → 10 60 5060 sip.example.com</code>'],
                        ['<strong>CAA</strong>', 'Które urzędy mogą wydać certyfikat', '<code>0 issue "letsencrypt.org"</code>'],
                        ['<strong>PTR</strong>', 'Adres → nazwa (reverse DNS)', '<code>8.8.8.8 → dns.google</code>']
                    ]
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
                            cmd: 'Resolve-DnsName example.com -Type NS',
                            out: 'Name                                           Type   TTL   Section    NameHost\n----                                           ----   ---   -------    --------\nexample.com                                    NS     3600  Answer     a.iana-servers.net\nexample.com                                    NS     3600  Answer     b.iana-servers.net'
                        },
                        {
                            cmd: 'Resolve-DnsName example.com -Type MX',
                            out: 'Name                                     Type TTL   Section NameExchange Preference\n----                                     ---- ---   ------- ------------ ----------\nexample.com                              MX   3600  Answer  mail.example.com        0'
                        }
                    ],
                    note: 'Rekordy NS mówią, do kogo iść z pytaniem o strefę. Jeśli zmieniasz DNS u rejestratora, ale NS wskazują na starą firmę, nowe rekordy nigdy nie zaczną działać.'
                },
                {
                    kind: 'prose',
                    title: 'CNAME i zasada jednego celu',
                    html: '<p><strong>CNAME</strong> to alias: „ta nazwa znaczy tyle samo co tamta”. Jest wygodny, ale ma ograniczenia. Nie można go łączyć z innymi rekordami tej samej nazwy (np. MX). Nie należy też umieszczać CNAME w wierzchołku strefy (<code>example.com</code>), bo wierzchołek musi mieć rekordy SOA i NS. W praktyce używa się wtedy rekordu A/AAAA lub mechanizmu ALIAS/ANAME, jeśli operator go wspiera.</p>' +
                        '<p><strong>MX</strong> ma priorytet: niższa liczba oznacza wyższy priorytet. Jeśli masz dwa serwery poczty, klient najpierw próbuje ten z mniejszym numerem, a drugi traktuje jako zapasowy. Rekord MX wskazuje nazwę hosta, nie adres IP.</p>'
                },
                {
                    kind: 'callout',
                    tone: 'warn',
                    title: 'Rekord A nie oznacza „strona działa”',
                    html: '<p>Rekord A mówi tylko, pod jaki adres iść. Serwer pod tym adresem może nie mieć otwartego portu 443, może mieć zły certyfikat albo zwracać błąd aplikacji. DNS jest warstwą nazewniczą, nie gwarancją usługi.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: poczta nie dociera, ale strona działa',
                    os: 'cmd',
                    intro: '<p>Domena i strona WWW działają, ale wiadomości wysyłane na <code>kontakt@example.com</code> wracają z błędem. Jak sprawdzić MX?</p>',
                    steps: [
                        'Sprawdź rekordy MX: <code>nslookup -type=mx example.com 1.1.1.1</code>. Brak MX oznacza, że poczta idzie na rekord A domeny — zwykle donikąd.',
                        'Sprawdź, czy host z MX istnieje: <code>nslookup mail.example.com</code>. Częsty błąd to MX wskazujący nazwę bez rekordu A.',
                        'Sprawdź priorytety. Jeśli dwa MX mają ten sam priorytet, rozsyłanie jest losowe; jeśli jeden jest wyższy, pełni rolę zapasową.',
                        'Sprawdź SPF/DKIM/DMARC w TXT. Nawet poprawny MX nie pomoże, jeśli odbiorca odrzuca pocztę z powodu błędnej polityki.',
                        'Sprawdź, czy domena nie ma CNAME w wierzchołku — to może kolidować z MX i NS.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> WWW i poczta to różne rekordy. Działająca strona nic nie mówi o MX. Zawsze sprawdzaj MX, A hosta pocztowego i polityki TXT razem.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Znam zastosowanie A, AAAA, CNAME, MX, NS i TXT.',
                        'Wiem, że MX wskazuje nazwę, nie adres IP.',
                        'Rozumiem, po co są rekordy NS i SOA.',
                        'Wiem, dlaczego CNAME w wierzchołku strefy jest problemem.'
                    ]
                }
            ]
        },
        {
            id: 'm05-l2',
            module: 'm05',
            title: 'Cache, TTL i propagacja',
            summary: 'Dlaczego stary adres wraca i kiedy naprawdę trzeba czekać.',
            lead: 'DNS jest zaprojektowany z myślą o cache. To przyspiesza internet, ale sprawia, że zmiana rekordu nie działa natychmiast. Zrozum TTL, zanim uznasz, że „DNS się zepsuł”.',
            level: 'core',
            minutes: 14,
            objectives: [
                'Wyjaśnić rolę TTL i cache rekurencyjnego',
                'Odczytać lokalny cache Windows',
                'Wyczyścić cache klienta i przeglądarki',
                'Odróżnić cache lokalny od propagacji globalnej'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Kto pamięta odpowiedź',
                    html: '<p>Zapytanie DNS rzadko idzie bezpośrednio do serwera autorytatywnego. Trafia do <strong>resolvera rekurencyjnego</strong> (router, ISP, 1.1.1.1). Ten pyta kolejne serwery i zapisuje wynik na czas określony przez <strong>TTL</strong> rekordu. Dopóki TTL nie wygaśnie, odpowiada z cache — szybko, ale potencjalnie starą wartością.</p>' +
                        '<p>Po drodze jest jeszcze cache systemowy, cache przeglądarki i cache aplikacji. Wyczyść jeden, a drugi nadal może pamiętać stary adres. Dlatego diagnoza wymaga sprawdzenia kilku miejsc, nie tylko <code>ipconfig /flushdns</code>.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'ipconfig /displaydns',
                            out: 'Konfiguracja IP systemu Windows\n\n    example.com\n    ----------------------------------------\n    Nazwa rekordu . . . . . . . . : example.com\n    Typ rekordu . . . . . . . . . : 1\n    TTL . . . . . . . . . . . . . : 3184\n    Długość danych . . . . . . . . : 4\n    Sekcja . . . . . . . . . . . . : Odpowiedź\n    Rekord A (Host):\n        93.184.216.34'
                        },
                        {
                            cmd: 'ipconfig /flushdns',
                            out: 'Pomyślnie opróżniono pamięć podręczną resolvera DNS.'
                        }
                    ],
                    note: 'TTL 3184 oznacza, że wpisowi zostało nieco ponad 53 minuty. Każde odświeżenie zmniejsza wartość. Flush usuwa cache lokalny, ale nie cache resolvera u ISP.'
                },
                {
                    kind: 'table',
                    title: 'TTL w praktyce',
                    head: ['TTL', 'Zastosowanie', 'Konsekwencja zmiany'],
                    rows: [
                        ['60–300 s', 'Rekordy, które często się zmieniają (failover)', 'Szybka propagacja, więcej zapytań'],
                        ['3600 s (1 h)', 'Typowy rekord A', 'Zmiana widoczna do godziny'],
                        ['86400 s (24 h)', 'Stabilne rekordy', 'Zmiana może być widoczna dopiero następnego dnia'],
                        ['300 s negatywny', 'Brak rekordu / NXDOMAIN', 'Po dodaniu rekordu trzeba odczekać'],
                        ['0 s', 'Bardzo rzadko, testy', 'Brak cache, duże obciążenie']
                    ],
                    note: 'Przed planowaną migracją obniż TTL do 300 s na dzień przed zmianą. Po zmianie możesz podnieść go z powrotem.'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Resolve-DnsName example.com -Type A -DnsOnly -NoHostsFile',
                            out: 'Name                                           Type   TTL   Section    IPAddress\n----                                           ----   ---   -------    ---------\nexample.com                                    A      2987  Answer     93.184.216.34'
                        },
                        {
                            cmd: 'Get-DnsClientDohServerAddress',
                            out: 'ServerAddress        AllowFallbackToUdp  AutoUpgrade  DohTemplate\n-------------        ------------------  -----------  -----------\n1.1.1.1              False               True         https://cloudflare-dns.com/dns-query\n8.8.8.8              False               True         https://dns.google/dns-query'
                        }
                    ],
                    note: '-DnsOnly pomija plik hosts i cache NetBIOS, więc pokazuje prawdziwą odpowiedź DNS. DoH (DNS over HTTPS) szyfruje zapytania, ale nadal podlega TTL i cache.'
                },
                {
                    kind: 'callout',
                    tone: 'tip',
                    title: 'Flush to nie czary',
                    html: '<p><code>ipconfig /flushdns</code> czyści tylko lokalny cache systemu. Jeśli resolver ISP ma rekord z TTL 3600, nadal będzie go zwracał. Sprawdzaj wiele resolverów (<code>nslookup domena 1.1.1.1</code>, <code>nslookup domena 8.8.8.8</code>) i pamiętaj o cache przeglądarki oraz CDN.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: zmieniłem rekord A, a stary adres nadal działa',
                    os: 'cmd',
                    intro: '<p>Przeniosłeś stronę na nowy serwer i zmieniłeś rekord A. Minęło 10 minut, a część osób nadal trafia na stary adres. Jak sprawdzić, czy to cache, czy błąd konfiguracji?</p>',
                    steps: [
                        'Sprawdź rekord u źródła: <code>nslookup example.com ns1.operatora.pl</code> — pytasz serwer autorytatywny, więc omijasz cache.',
                        'Sprawdź dwóch publicznych resolverów: <code>nslookup example.com 1.1.1.1</code> i <code>nslookup example.com 8.8.8.8</code>. Różne odpowiedzi = trwająca propagacja.',
                        'Sprawdź TTL rekordu. Jeśli wynosił 86400, 10 minut to zdecydowanie za mało.',
                        'Wyczyść lokalny cache: <code>ipconfig /flushdns</code>, potem cache przeglądarki (lub okno prywatne).',
                        'Sprawdź, czy nie ma rekordu CNAME lub „parking page” u rejestratora, który nadpisuje A. Sprawdź też strefę w panelu DNS, a nie tylko w rejestratorze.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> rekord u źródła, cache resolverów i cache klienta to trzy warstwy. Dopiero porównanie wszystkich trzech mówi, czy czekać, czy naprawiać konfigurację.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Rozumiem, że TTL określa czas życia wpisu w cache.',
                        'Umiem odczytać TTL z ipconfig /displaydns.',
                        'Wiem, że flushdns nie czyści cache ISP.',
                        'Planuję obniżenie TTL przed migracją domeny.'
                    ]
                }
            ]
        },
        {
            id: 'm05-l3',
            module: 'm05',
            title: 'Reverse DNS, SPF i DMARC',
            summary: 'PTR, TXT i śledztwo w sprawie poczty, która trafia do spamu.',
            lead: 'Rekordy TXT bywają tajemnicze, ale to one decydują o zaufaniu do poczty. Reverse DNS z kolei pozwala sprawdzić, czy adres IP naprawdę należy do deklarowanej nazwy.',
            level: 'advanced',
            minutes: 15,
            objectives: [
                'Sprawdzić reverse DNS dla adresu IP',
                'Odczytać rekordy SPF, DKIM i DMARC',
                'Zrozumieć, czym jest alignment w DMARC',
                'Przeprowadzić podstawowe śledztwo pocztowe'
            ],
            blocks: [
                {
                    kind: 'prose',
                    title: 'Reverse DNS to nie to samo co PTR w A',
                    html: '<p><strong>Reverse DNS</strong> odpowiada na pytanie „jaka nazwa odpowiada temu adresowi IP?”. Używa specjalnej strefy <code>in-addr.arpa</code> dla IPv4 i <code>ip6.arpa</code> dla IPv6. Właścicielem tej strefy jest operator adresu, nie właściciel domeny. Dlatego nie ustawisz PTR w panelu DNS swojej strony — musi zrobić to dostawca internetu lub hostingu.</p>' +
                        '<p>PTR jest ważny dla serwerów poczty: wiele odbiorców odrzuca wiadomości z adresów bez poprawnego reverse DNS. Dla zwykłego użytkownika PTR bywa ciekawostką, dla administratora — elementem reputacji.</p>'
                },
                {
                    kind: 'terminal',
                    os: 'powershell',
                    title: 'Windows PowerShell',
                    entries: [
                        {
                            cmd: 'Resolve-DnsName 8.8.8.8 -Type PTR',
                            out: 'Name                           Type TTL Section NameHost\n----                           ---- --- ------- --------\n8.8.8.8.in-addr.arpa           PTR  3600 Answer  dns.google'
                        },
                        {
                            cmd: 'nslookup -type=txt example.com 1.1.1.1',
                            out: 'Serwer:  one.one.one.one\nAddress:  1.1.1.1\n\nexample.com     text =\n\n        "v=spf1 include:_spf.google.com ~all"'
                        }
                    ],
                    note: 'PTR 8.8.8.8 → dns.google potwierdza, że adres należy do Google. TXT może zawierać wiele ciągów; przeglądarka rekordów może je sklejać lub dzielić.'
                },
                {
                    kind: 'table',
                    title: 'Trzy filary zaufania poczty',
                    head: ['Mechanizm', 'Gdzie', 'Co robi'],
                    rows: [
                        ['<strong>SPF</strong>', 'TXT domeny', 'Lista serwerów, którym wolno wysyłać pocztę z domeny'],
                        ['<strong>DKIM</strong>', 'TXT <code>selector._domainkey.domena</code>', 'Podpis kryptograficzny wiadomości; odbiorca weryfikuje klucz'],
                        ['<strong>DMARC</strong>', 'TXT <code>_dmarc.domena</code>', 'Polityka wobec wiadomości bez SPF/DKIM i raportowanie'],
                        ['<strong>Alignment</strong>', 'DMARC', 'Domena w From musi pasować do domeny SPF/DKIM'],
                        ['<strong>PTR</strong>', 'Strefa reverse', 'Nazwa dla IP; element reputacji serwera']
                    ],
                    note: 'SPF sam nie wystarcza. DMARC łączy SPF/DKIM z domeną widoczną dla użytkownika w polu From. Bez alignmentu ochrona jest niepełna.'
                },
                {
                    kind: 'terminal',
                    os: 'cmd',
                    title: 'Windows — cmd.exe',
                    entries: [
                        {
                            cmd: 'nslookup -type=txt _dmarc.example.com 1.1.1.1',
                            out: 'Serwer:  one.one.one.one\nAddress:  1.1.1.1\n\n_dmarc.example.com      text =\n\n        "v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com; pct=100"'
                        },
                        {
                            cmd: 'nslookup -type=txt google._domainkey.example.com 1.1.1.1',
                            out: 'Serwer:  one.one.one.one\nAddress:  1.1.1.1\n\ngoogle._domainkey.example.com   text =\n\n        "v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8A..."'
                        }
                    ],
                    note: 'Selektor DKIM (tu: google) zależy od dostawcy poczty. Zły selektor = brak klucza = DKIM fail. Sprawdzaj dokumentację dostawcy, nie zgaduj.'
                },
                {
                    kind: 'callout',
                    tone: 'danger',
                    title: 'TXT nie jest miejscem na sekrety',
                    html: '<p>Rekordy TXT są publiczne. Klucz publiczny DKIM może być widoczny — to normalne. Nigdy nie umieszczaj tam haseł, tokenów API ani prywatnych kluczy. Weryfikacja domeny przez TXT również powinna być jednorazowa i usuwana po zakończeniu.</p>'
                },
                {
                    kind: 'solution',
                    title: 'Scenariusz: firmowa poczta trafia do spamu',
                    os: 'cmd',
                    intro: '<p>Wiadomości z domeny <code>firma.pl</code> wysyłane przez zewnętrzny system trafiają do spamu u klientów. Sprawdź SPF, DKIM i DMARC.</p>',
                    steps: [
                        'Sprawdź SPF: <code>nslookup -type=txt firma.pl 1.1.1.1</code>. Upewnij się, że system wysyłkowy jest uwzględniony (include lub ip4). Tylko jeden rekord SPF — dwa rekordy to błąd.',
                        'Ustal selektor DKIM u dostawcy (np. <code>s1</code>) i sprawdź: <code>nslookup -type=txt s1._domainkey.firma.pl 1.1.1.1</code>. Brak rekordu = DKIM nie działa.',
                        'Sprawdź DMARC: <code>nslookup -type=txt _dmarc.firma.pl 1.1.1.1</code>. Zwróć uwagę na politykę <code>p=</code> i adres raportów <code>rua=</code>.',
                        'Wyślij testową wiadomość i obejrzyj nagłówki: <code>Authentication-Results</code> pokaże spf=pass/fail, dkim=pass/fail, dmarc=pass/fail.',
                        'Napraw alignment: domena w From musi zgadzać się z domeną SPF lub DKIM. Częsty błąd to wysyłka „w imieniu” innej domeny bez poprawnego DKIM.'
                    ],
                    outro: '<p><strong>Wniosek:</strong> spam to często kwestia reputacji i polityk, nie treści. SPF mówi „kto może wysyłać”, DKIM „czy wiadomość jest autentyczna”, a DMARC „co zrobić, gdy się nie zgadza”. Diagnozuj wszystkie trzy razem.</p>'
                },
                {
                    kind: 'checklist',
                    title: 'Zanim przejdziesz dalej',
                    items: [
                        'Wiem, że PTR konfiguruje operator adresu IP.',
                        'Odróżniam rekord SPF od DKIM i DMARC.',
                        'Rozumiem, po co jest alignment w DMARC.',
                        'Potrafię sprawdzić nagłówki Authentication-Results.'
                    ]
                }
            ]
        }
    ]);
})(window.NETQUEST);
