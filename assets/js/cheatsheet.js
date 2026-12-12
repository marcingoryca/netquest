/* NetQuest — ściągawka poleceń (Windows, Linux, Cisco IOS) */
(function (NQ) {
    'use strict';

    NQ.cheatsheet = [
        {
            title: 'Adresacja i interfejsy',
            icon: 'monitor',
            items: [
                { cmd: 'ipconfig', desc: 'Podstawowy adres, maska i brama dla wszystkich interfejsów.', os: 'windows', tags: 'ip adres brama maska' },
                { cmd: 'ipconfig /all', desc: 'Pełna konfiguracja: MAC, DHCP, dzierżawa, DNS, sufiksy.', os: 'windows', tags: 'dhcp dns mac dzierzawa' },
                { cmd: 'ipconfig /release', desc: 'Zwolnienie dzierżawy DHCP na wybranym interfejsie.', os: 'windows', tags: 'dhcp release' },
                { cmd: 'ipconfig /renew', desc: 'Ponowne pobranie adresu z serwera DHCP.', os: 'windows', tags: 'dhcp renew' },
                { cmd: 'ipconfig /flushdns', desc: 'Czyszczenie lokalnego cache resolvera DNS.', os: 'windows', tags: 'dns cache flush' },
                { cmd: 'Get-NetIPConfiguration', desc: 'Czytelny podgląd adresów, bramy i DNS w PowerShellu.', os: 'windows', tags: 'powershell ipconfig' },
                { cmd: 'Get-NetIPAddress -AddressFamily IPv4', desc: 'Wszystkie adresy IPv4 z prefiksem i interfejsem.', os: 'windows', tags: 'powershell ipv4 adres' },
                { cmd: 'Get-NetAdapter', desc: 'Lista kart sieciowych, prędkość łącza i stan.', os: 'windows', tags: 'powershell karta mac speed' },
                { cmd: 'ip addr show', desc: 'Adresy, prefiksy i stan interfejsów na Linuksie.', os: 'linux', tags: 'iproute2 ifconfig adres' },
                { cmd: 'ip -br addr', desc: 'Skrócona lista interfejsów i adresów w jednej linii.', os: 'linux', tags: 'iproute2 brief' },
                { cmd: 'ip link set eth0 up', desc: 'Włączenie interfejsu (wymaga uprawnień root).', os: 'linux', tags: 'interfejs link up' },
                { cmd: 'nmcli device status', desc: 'Stan urządzeń zarządzanych przez NetworkManager.', os: 'linux', tags: 'networkmanager nmcli' },
                { cmd: 'sudo dhclient -v eth0', desc: 'Ręczne pobranie adresu DHCP z podglądem DORA.', os: 'linux', tags: 'dhcp dora' },
                { cmd: 'show ip interface brief', desc: 'Adresy, status i protokół interfejsów w IOS.', os: 'ios', tags: 'interfejs status ip' },
                { cmd: 'show interfaces', desc: 'Szczegóły interfejsów: błędy, MTU, dupleks, prędkość.', os: 'ios', tags: 'błędy mtu duplex' }
            ]
        },
        {
            title: 'Łączność i trasy',
            icon: 'route',
            items: [
                { cmd: 'ping 8.8.8.8', desc: 'Test łączności z adresem IP, bez udziału DNS.', os: 'both', tags: 'icmp lacznosc' },
                { cmd: 'ping -n 20 192.168.1.1', desc: '20 pakietów do bramy — pokazuje utratę i zmienność opóźnienia.', os: 'windows', tags: 'icmp brama jitter loss' },
                { cmd: 'ping -4 nazwa', desc: 'Wymuszenie IPv4 dla nazwy (i odwrotnie: -6 dla IPv6).', os: 'windows', tags: 'ipv4 ipv6 rodzin' },
                { cmd: 'ping -f -l 1472 8.8.8.8', desc: 'Test MTU bez fragmentacji. 1472 + 28 = 1500.', os: 'windows', tags: 'mtu df fragmentacja' },
                { cmd: 'tracert -d 8.8.8.8', desc: 'Trasa do celu bez rozwiązywania nazw przeskoków.', os: 'windows', tags: 'trasa traceroute hop' },
                { cmd: 'pathping 8.8.8.8', desc: 'Trasa plus statystyka utraty pakietów na każdym przeskoku.', os: 'windows', tags: 'loss jitter trasa' },
                { cmd: 'Test-NetConnection host -Port 443', desc: 'Test TCP do portu z pomiarem czasu i szczegółami.', os: 'windows', tags: 'powershell tcp port test' },
                { cmd: 'Test-NetConnection host -TraceRoute', desc: 'Trasa z poziomu PowerShell, bez tracert.', os: 'windows', tags: 'powershell trasa' },
                { cmd: 'Get-NetRoute -AddressFamily IPv4', desc: 'Tabela tras Windows z metrykami i interfejsami.', os: 'windows', tags: 'trasa routing tabela' },
                { cmd: 'traceroute -n 8.8.8.8', desc: 'Trasa na Linuksie bez odwrotnego DNS.', os: 'linux', tags: 'trasa hop' },
                { cmd: 'mtr -n 8.8.8.8', desc: 'Ciągły traceroute z utratą i opóźnieniem na przeskokach.', os: 'linux', tags: 'mtr loss jitter' },
                { cmd: 'ip route', desc: 'Trasa domyślna i trasy lokalne na Linuksie.', os: 'linux', tags: 'trasa default gateway' },
                { cmd: 'ip route get 8.8.8.8', desc: 'Który interfejs i brama zostaną użyte do celu.', os: 'linux', tags: 'trasa wybor interfejs' },
                { cmd: 'ping -c 4 -W 2 8.8.8.8', desc: 'Cztery pingi z timeoutem 2 s każdy.', os: 'linux', tags: 'icmp timeout' },
                { cmd: 'show ip route', desc: 'Tabela routingu IOS z kodami C, L, S, O.', os: 'ios', tags: 'routing tabela kody' },
                { cmd: 'ip route 192.168.2.0 255.255.255.0 10.0.0.2', desc: 'Trasa statyczna do zdalnej podsieci.', os: 'ios', tags: 'static trasa' },
                { cmd: 'ip route 0.0.0.0 0.0.0.0 203.0.113.1', desc: 'Domyślna trasa w stronę operatora (gateway of last resort).', os: 'ios', tags: 'default gateway' },
                { cmd: 'traceroute 8.8.8.8', desc: 'Trasa z poziomu IOS (składnia jak w Cisco).', os: 'ios', tags: 'trasa hop' }
            ]
        },
        {
            title: 'DNS i nazwy',
            icon: 'globe',
            items: [
                { cmd: 'nslookup example.com', desc: 'Podstawowe zapytanie do domyślnego resolvera.', os: 'both', tags: 'dns zapytanie' },
                { cmd: 'nslookup example.com 1.1.1.1', desc: 'Zapytanie do wskazanego serwera DNS, z pominięciem cache.', os: 'both', tags: 'dns serwer cache' },
                { cmd: 'nslookup -type=mx example.com 1.1.1.1', desc: 'Rekordy MX — serwery poczty i priorytety.', os: 'windows', tags: 'mx poczta' },
                { cmd: 'nslookup -type=txt example.com 1.1.1.1', desc: 'Rekordy TXT: SPF, weryfikacja domeny, inne polityki.', os: 'windows', tags: 'txt spf dkim dmarc' },
                { cmd: 'nslookup -type=ptr 8.8.8.8', desc: 'Reverse DNS — nazwa przypisana do adresu IP.', os: 'windows', tags: 'ptr reverse' },
                { cmd: 'Resolve-DnsName example.com -Type A', desc: 'Czytelne zapytanie DNS w PowerShellu, z TTL.', os: 'windows', tags: 'powershell dns ttl' },
                { cmd: 'Resolve-DnsName example.com -DnsOnly -NoHostsFile', desc: 'Pomija plik hosts i cache NetBIOS — czysty DNS.', os: 'windows', tags: 'powershell hosts cache' },
                { cmd: 'ipconfig /displaydns', desc: 'Zawartość lokalnego cache DNS z pozostałym TTL.', os: 'windows', tags: 'cache ttl' },
                { cmd: 'Get-DnsClientServerAddress', desc: 'Jakie serwery DNS są przypisane do interfejsów.', os: 'windows', tags: 'powershell dns serwer' },
                { cmd: 'dig example.com', desc: 'Pełna odpowiedź DNS: sekcje, TTL, użyty serwer.', os: 'linux', tags: 'dns dig sekcje' },
                { cmd: 'dig +short example.com MX', desc: 'Tylko wynik — szybki podgląd rekordu.', os: 'linux', tags: 'dns short mx' },
                { cmd: 'dig @1.1.1.1 example.com +short', desc: 'Zapytanie do konkretnego resolvera.', os: 'linux', tags: 'dns serwer' },
                { cmd: 'dig +trace example.com', desc: 'Śledzenie delegacji od korzenia do strefy.', os: 'linux', tags: 'dns delegacja trace' },
                { cmd: 'resolvectl status', desc: 'Resolver systemd: upstreamy, domeny, tryb stub.', os: 'linux', tags: 'systemd resolved dns' },
                { cmd: 'resolvectl query example.com', desc: 'Zapytanie przez systemd-resolved z informacją o źródle.', os: 'linux', tags: 'systemd resolved query' },
                { cmd: 'resolvectl flush-caches', desc: 'Czyszczenie cache systemd-resolved.', os: 'linux', tags: 'dns cache flush' },
                { cmd: 'cat /etc/resolv.conf', desc: 'Konfiguracja resolvera — często stub 127.0.0.53.', os: 'linux', tags: 'resolv conf stub' },
                { cmd: 'cat /etc/hosts', desc: 'Lokalne wpisy nazw, które wygrywają z DNS.', os: 'linux', tags: 'hosts lokalne' }
            ]
        },
        {
            title: 'Porty i połączenia',
            icon: 'terminal',
            items: [
                { cmd: 'netstat -ano', desc: 'Wszystkie połączenia i nasłuchy z PID procesu.', os: 'windows', tags: 'porty połączenia pid' },
                { cmd: 'netstat -ano | findstr :443', desc: 'Filtrowanie połączeń po porcie 443.', os: 'windows', tags: 'port filtr' },
                { cmd: 'Get-NetTCPConnection -State Listen', desc: 'Nasłuchujące gniazda TCP z adresem i PID.', os: 'windows', tags: 'powershell nasluch tcp' },
                { cmd: 'Get-NetUDPEndpoint', desc: 'Nasłuchujące endpointy UDP (DNS, mDNS, UPnP).', os: 'windows', tags: 'powershell udp nasluch' },
                { cmd: 'Get-Process -Id 14320', desc: 'Nazwa procesu na podstawie PID z netstat.', os: 'windows', tags: 'pid proces' },
                { cmd: 'Get-NetTCPConnection -LocalPort 8080 -State Listen', desc: 'Kto nasłuchuje na konkretnym porcie i na jakim adresie.', os: 'windows', tags: 'port 8080 nasluch' },
                { cmd: 'ss -tulpn', desc: 'Nasłuchy TCP/UDP z procesami — szybsze niż netstat.', os: 'linux', tags: 'ss porty procesy' },
                { cmd: 'ss -tan state established', desc: 'Tylko aktywne połączenia TCP.', os: 'linux', tags: 'ss established' },
                { cmd: 'ss -s', desc: 'Statystyka gniazd: ile TCP, UDP, TIME-WAIT.', os: 'linux', tags: 'ss statystyka' },
                { cmd: 'lsof -i :443', desc: 'Który proces trzyma port 443.', os: 'linux', tags: 'lsof port proces' },
                { cmd: 'nmap -sT -p 22,80,443 host', desc: 'Skan TCP connect wybranych portów (tylko własne hosty).', os: 'linux', tags: 'nmap skan porty' },
                { cmd: 'nmap -sU -p 53,123 host', desc: 'Skan UDP — wolniejszy i mniej jednoznaczny.', os: 'linux', tags: 'nmap udp' },
                { cmd: 'nmap -sV host', desc: 'Próba rozpoznania usług i wersji na otwartych portach.', os: 'linux', tags: 'nmap wersje uslugi' },
                { cmd: 'nc -vz host 443', desc: 'Szybki test, czy port TCP przyjmuje połączenie.', os: 'linux', tags: 'netcat port test' },
                { cmd: 'show ip sockets', desc: 'Gniazda i nasłuchy widziane przez IOS.', os: 'ios', tags: 'ios gniazda' }
            ]
        },
        {
            title: 'HTTP, TLS i usługi',
            icon: 'external',
            items: [
                { cmd: 'curl.exe -I https://example.com', desc: 'Nagłówki odpowiedzi HTTP bez pobierania treści.', os: 'windows', tags: 'http naglowki curl' },
                { cmd: 'curl.exe -v https://example.com', desc: 'Pełny przebieg: DNS, TCP, TLS, nagłówki.', os: 'windows', tags: 'http tls debug' },
                { cmd: 'curl.exe -w "DNS: %{time_namelookup} TCP: %{time_connect} TLS: %{time_appconnect} Total: %{time_total}" -o NUL -s https://example.com', desc: 'Rozbicie czasu połączenia na etapy — gdzie ucieka czas.', os: 'windows', tags: 'czas dns tls pomiar' },
                { cmd: 'curl.exe -s -o NUL -w "%{http_code}" https://example.com', desc: 'Sam kod HTTP, bez treści odpowiedzi.', os: 'windows', tags: 'kod http status' },
                { cmd: 'Invoke-WebRequest https://example.com -Method Head', desc: 'Nagłówki przez PowerShell, bez pobierania ciała.', os: 'windows', tags: 'powershell http head' },
                { cmd: 'Invoke-RestMethod https://api.example.com/data', desc: 'Pobranie i sparsowanie odpowiedzi JSON.', os: 'windows', tags: 'powershell json api' },
                { cmd: 'Resolve-DnsName example.com -Type AAAA', desc: 'Sprawdzenie, czy usługa ma adres IPv6.', os: 'windows', tags: 'ipv6 aaaa' },
                { cmd: 'curl -I https://example.com', desc: 'Nagłówki HTTP na Linuksie.', os: 'linux', tags: 'http naglowki' },
                { cmd: 'curl -w "%{http_code} %{time_total}\\n" -o /dev/null -s https://example.com', desc: 'Kod i czas odpowiedzi w jednej linii.', os: 'linux', tags: 'http czas kod' },
                { cmd: 'openssl s_client -connect example.com:443 -servername example.com', desc: 'Podgląd łańcucha certyfikatów i uzgadniania TLS.', os: 'linux', tags: 'tls certyfikat openssl' },
                { cmd: 'openssl x509 -enddate -noout -in cert.pem', desc: 'Data ważności certyfikatu z pliku.', os: 'linux', tags: 'certyfikat waznosc' },
                { cmd: 'journalctl -u nginx --since "1 hour ago"', desc: 'Logi usługi z ostatniej godziny (systemd).', os: 'linux', tags: 'logi systemd usluga' }
            ]
        },
        {
            title: 'Wi-Fi i warstwa 2',
            icon: 'wifi',
            items: [
                { cmd: 'netsh wlan show interfaces', desc: 'SSID, BSSID, kanał, standard, prędkość i sygnał.', os: 'windows', tags: 'wifi sygnal kanal bssid' },
                { cmd: 'netsh wlan show networks mode=bssid', desc: 'Skan sąsiednich sieci z BSSID i kanałami.', os: 'windows', tags: 'wifi skan kanal zaklocenia' },
                { cmd: 'netsh wlan show profiles', desc: 'Zapisane profile Wi-Fi na komputerze.', os: 'windows', tags: 'wifi profil' },
                { cmd: 'netsh wlan show profile name="Dom" key=clear', desc: 'Odzyskanie zapisanego hasła własnej sieci.', os: 'windows', tags: 'wifi haslo' },
                { cmd: 'netsh wlan show wlanreport', desc: 'Raport HTML z historią sesji i rozłączeń Wi-Fi.', os: 'windows', tags: 'wifi raport rozlaczenia' },
                { cmd: 'netsh wlan show drivers', desc: 'Obsługiwane standardy i typy szyfrowania karty.', os: 'windows', tags: 'wifi sterownik standard' },
                { cmd: 'arp -a', desc: 'Tablica ARP: adresy IP przypisane do MAC.', os: 'windows', tags: 'arp mac sasiedzi' },
                { cmd: 'Get-NetNeighbor -AddressFamily IPv4', desc: 'Sąsiedzi z PowerShellu, ze stanem Reachable/Stale.', os: 'windows', tags: 'powershell arp neigh' },
                { cmd: 'ip neigh', desc: 'Tablica sąsiadów (ARP/NDP) na Linuksie.', os: 'linux', tags: 'arp neigh ndp' },
                { cmd: 'iw dev', desc: 'Interfejsy bezprzewodowe i ich tryby pracy.', os: 'linux', tags: 'wifi iw interfejs' },
                { cmd: 'iw dev wlan0 link', desc: 'Aktualne SSID, sygnał i prędkość połączenia.', os: 'linux', tags: 'wifi sygnal link' },
                { cmd: 'iw dev wlan0 scan | grep -E "SSID|signal|DS Parameter"', desc: 'Skan sieci z sygnałem i kanałem.', os: 'linux', tags: 'wifi skan kanal' },
                { cmd: 'bridge link', desc: 'Porty mostu i ich stany (odpowiednik tablicy switching).', os: 'linux', tags: 'bridge switch porty' },
                { cmd: 'show mac address-table', desc: 'Tablica MAC przełącznika: adres, VLAN, port.', os: 'ios', tags: 'mac switching tabela' },
                { cmd: 'show vlan brief', desc: 'VLAN-y i przypisane do nich porty access.', os: 'ios', tags: 'vlan porty' },
                { cmd: 'show interfaces trunk', desc: 'Trunki, enkapsulacja, native VLAN i allowed VLAN.', os: 'ios', tags: 'trunk 802.1q vlan' },
                { cmd: 'show spanning-tree', desc: 'Stan STP: root bridge, porty, koszty.', os: 'ios', tags: 'stp petla bridge' },
                { cmd: 'show interfaces counters errors', desc: 'Błędy warstwy 1/2: CRC, runts, collisions.', os: 'ios', tags: 'bledy crc kabel' }
            ]
        },
        {
            title: 'Firewall i bezpieczeństwo',
            icon: 'shield',
            items: [
                { cmd: 'Get-NetFirewallProfile', desc: 'Stan profili Domain, Private, Public i domyślne akcje.', os: 'windows', tags: 'firewall profil' },
                { cmd: 'Get-NetFirewallRule -Direction Inbound -Enabled True', desc: 'Wszystkie aktywne reguły przychodzące.', os: 'windows', tags: 'firewall reguly inbound' },
                { cmd: 'Get-NetFirewallPortFilter | Where-Object LocalPort -eq 8080', desc: 'Filtry portów powiązane z regułami.', os: 'windows', tags: 'firewall port filtr' },
                { cmd: 'New-NetFirewallRule -DisplayName "App 8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow -Profile Private', desc: 'Wąska reguła zezwalająca tylko w sieci prywatnej.', os: 'windows', tags: 'firewall regula allow' },
                { cmd: 'Remove-NetFirewallRule -DisplayName "App 8080"', desc: 'Usunięcie reguły po zakończeniu testów.', os: 'windows', tags: 'firewall usun' },
                { cmd: 'Get-NetConnectionProfile', desc: 'Czy sieć jest rozpoznana jako Public, Private czy Domain.', os: 'windows', tags: 'profil sieci public' },
                { cmd: 'Get-SmbServerConfiguration', desc: 'Stan SMB, w tym niebezpieczny protokół SMB1.', os: 'windows', tags: 'smb smb1 udostepnianie' },
                { cmd: 'Get-LocalUser', desc: 'Konta lokalne i informacja, które są aktywne.', os: 'windows', tags: 'konta uzytkownicy' },
                { cmd: 'nft list ruleset', desc: 'Pełny zestaw reguł nftables z politykami łańcuchów.', os: 'linux', tags: 'nftables firewall' },
                { cmd: 'ufw status verbose', desc: 'Stan i reguły prostego firewalla Ubuntu.', os: 'linux', tags: 'ufw firewall' },
                { cmd: 'iptables -L -n -v', desc: 'Starszy firewall — reguły z licznikami pakietów.', os: 'linux', tags: 'iptables firewall' },
                { cmd: 'ss -tulpn', desc: 'Audyt nasłuchów: co jest widoczne z sieci.', os: 'linux', tags: 'audyt nasluch porty' },
                { cmd: 'show access-lists', desc: 'ACL w IOS z licznikami dopasowań.', os: 'ios', tags: 'acl firewall reguly' },
                { cmd: 'show ip nat translations', desc: 'Aktywne translacje NAT/PAT.', os: 'ios', tags: 'nat pat translacje' },
                { cmd: 'show running-config | include access-list', desc: 'Szybki podgląd wszystkich wpisów ACL.', os: 'ios', tags: 'acl config' }
            ]
        },
        {
            title: 'DHCP, NAT i routery',
            icon: 'router',
            items: [
                { cmd: 'Get-NetIPInterface -Dhcp Enabled', desc: 'Interfejsy, które pobierają adres z DHCP.', os: 'windows', tags: 'dhcp powershell' },
                { cmd: 'Get-DhcpServerv4Lease -ComputerName serwer', desc: 'Dzierżawy serwera DHCP Windows (rola DHCP).', os: 'windows', tags: 'dhcp dzierzawy serwer' },
                { cmd: 'ipconfig /all | findstr /i "DHCP DNS"', desc: 'Szybki filtr informacji o DHCP i DNS.', os: 'windows', tags: 'dhcp dns filtr' },
                { cmd: 'curl.exe -s https://api.ipify.org', desc: 'Publiczny adres IP widziany przez internet.', os: 'windows', tags: 'publiczny ip nat' },
                { cmd: 'tracert -d -h 5 8.8.8.8', desc: 'Krótka trasa — dwa prywatne przeskoki sugerują double NAT.', os: 'windows', tags: 'double nat cgnat trasa' },
                { cmd: 'ip dhcp pool LAN', desc: 'Utworzenie puli DHCP w IOS.', os: 'ios', tags: 'dhcp pula' },
                { cmd: 'ip dhcp excluded-address 192.168.1.1 192.168.1.20', desc: 'Wykluczenie adresów infrastruktury z puli DHCP.', os: 'ios', tags: 'dhcp wykluczenie' },
                { cmd: 'show ip dhcp binding', desc: 'Aktywne dzierżawy DHCP na routerze.', os: 'ios', tags: 'dhcp dzierzawy' },
                { cmd: 'show ip dhcp pool', desc: 'Zajętość puli i parametry dzierżawy.', os: 'ios', tags: 'dhcp pula zajetosc' },
                { cmd: 'ip nat inside', desc: 'Oznaczenie interfejsu wewnętrznego dla NAT.', os: 'ios', tags: 'nat inside' },
                { cmd: 'ip nat outside', desc: 'Oznaczenie interfejsu zewnętrznego dla NAT.', os: 'ios', tags: 'nat outside' },
                { cmd: 'ip nat inside source list 1 interface Gi0/1 overload', desc: 'PAT: wiele urządzeń za jednym publicznym adresem.', os: 'ios', tags: 'nat pat overload' },
                { cmd: 'ip nat inside source static tcp 192.168.1.50 8080 interface Gi0/1 8080', desc: 'Statyczne przekierowanie portu na host wewnętrzny.', os: 'ios', tags: 'port forwarding nat static' },
                { cmd: 'show ip nat statistics', desc: 'Stan NAT: interfejsy, liczba translacji, trafienia.', os: 'ios', tags: 'nat statystyki' }
            ]
        },
        {
            title: 'Diagnostyka zaawansowana',
            icon: 'gauge',
            items: [
                { cmd: 'pktmon start --capture --pkt-size 128', desc: 'Wbudowane przechwytywanie pakietów w Windows.', os: 'windows', tags: 'pktmon przechwytywanie' },
                { cmd: 'pktmon stop', desc: 'Zatrzymanie przechwytywania i zapis pliku ETL.', os: 'windows', tags: 'pktmon stop' },
                { cmd: 'pktmon format PktMon.etl -o net.txt', desc: 'Konwersja przechwytywania do czytelnego tekstu.', os: 'windows', tags: 'pktmon format' },
                { cmd: 'netsh int tcp show global', desc: 'Parametry stosu TCP: autotuning, ECN, retransmisje.', os: 'windows', tags: 'tcp stos rto' },
                { cmd: 'netsh interface ipv4 show subinterfaces', desc: 'MTU i liczniki bajtów dla interfejsów.', os: 'windows', tags: 'mtu liczniki' },
                { cmd: 'Get-NetAdapterStatistics', desc: 'Liczniki odebranych i wysłanych pakietów.', os: 'windows', tags: 'statystyki karta' },
                { cmd: 'tcpdump -i any -n -c 20 "tcp port 443"', desc: 'Przechwycenie 20 pakietów HTTPS na wszystkich interfejsach.', os: 'linux', tags: 'tcpdump pakiety' },
                { cmd: 'tcpdump -i eth0 -n "host 192.168.1.42 and not port 22"', desc: 'Ruch hosta bez własnej sesji SSH.', os: 'linux', tags: 'tcpdump filtr host' },
                { cmd: 'tcpdump -i eth0 -w plik.pcap', desc: 'Zapis ruchu do pliku dla Wiresharka.', os: 'linux', tags: 'tcpdump pcap wireshark' },
                { cmd: 'tcpdump -r plik.pcap -n', desc: 'Odczyt zapisanego przechwytywania.', os: 'linux', tags: 'tcpdump odczyt' },
                { cmd: 'iperf3 -s', desc: 'Serwer pomiaru przepustowości między własnymi hostami.', os: 'linux', tags: 'iperf throughput' },
                { cmd: 'iperf3 -c 192.168.1.50 -t 30', desc: '30-sekundowy pomiar przepustowości do serwera.', os: 'linux', tags: 'iperf throughput' },
                { cmd: 'debug ip icmp', desc: 'Podgląd ICMP w IOS — używaj krótko i ostrożnie.', os: 'ios', tags: 'debug icmp' },
                { cmd: 'show logging', desc: 'Bufor logów IOS: błędy interfejsów i zdarzenia.', os: 'ios', tags: 'logi ios' },
                { cmd: 'show processes cpu sorted', desc: 'Obciążenie CPU routera — co zajmuje procesor.', os: 'ios', tags: 'cpu wydajnosc' }
            ]
        }
    ];
})(window.NETQUEST);
