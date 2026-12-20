/* NetQuest — ściągawka poleceń (EN) */
(function (NQ) {
    'use strict';

    NQ.enCheatsheet = [
    {
        "title": "Addressing and interfaces",
        "icon": "monitor",
        "items": [
            {
                "cmd": "ipconfig",
                "desc": "Primary address, mask and gateway for all interfaces.",
                "os": "windows",
                "tags": "ip address gateway mask"
            },
            {
                "cmd": "ipconfig /all",
                "desc": "Full configuration: MAC, DHCP, lease, DNS, suffixes.",
                "os": "windows",
                "tags": "DHCP dns mac lease"
            },
            {
                "cmd": "ipconfig /release",
                "desc": "Release the DHCP lease on the selected interface.",
                "os": "windows",
                "tags": "DHCP release"
            },
            {
                "cmd": "ipconfig /renew",
                "desc": "Renewing the address from the DHCP server.",
                "os": "windows",
                "tags": "DHCP renew"
            },
            {
                "cmd": "ipconfig /flushdns",
                "desc": "Clearing the local DNS resolver cache.",
                "os": "windows",
                "tags": "dns cache flush"
            },
            {
                "cmd": "Get-NetIPConfiguration",
                "desc": "Clear preview of addresses, gateway and DNS in PowerShell.",
                "os": "windows",
                "tags": "PowerShell ipconfig"
            },
            {
                "cmd": "Get-NetIPAddress -AddressFamily IPv4",
                "desc": "All IPv4 addresses with prefix and interface.",
                "os": "windows",
                "tags": "PowerShell ipv4 address"
            },
            {
                "cmd": "Get-NetAdapter",
                "desc": "List of network cards, link speed and status.",
                "os": "windows",
                "tags": "PowerShell card mac speed"
            },
            {
                "cmd": "ip addr show",
                "desc": "Addresses, prefixes and interface state on Linux.",
                "os": "linux",
                "tags": "iproute2 ifconfig address"
            },
            {
                "cmd": "ip -br addr",
                "desc": "Short list of interfaces and addresses in one line.",
                "os": "linux",
                "tags": "iproute2 brief"
            },
            {
                "cmd": "ip link set eth0 up",
                "desc": "Enable interface (requires root privileges).",
                "os": "linux",
                "tags": "interface link up"
            },
            {
                "cmd": "nmcli device status",
                "desc": "Status of devices managed by NetworkManager.",
                "os": "linux",
                "tags": "networkmanager nmcli"
            },
            {
                "cmd": "sudo dhclient -v eth0",
                "desc": "Manually retrieve DHCP address with DORA preview.",
                "os": "linux",
                "tags": "DHCP dora"
            },
            {
                "cmd": "show ip interface brief",
                "desc": "Addresses, status and protocol of interfaces in IOS.",
                "os": "ios",
                "tags": "interface status ip"
            },
            {
                "cmd": "show interfaces",
                "desc": "Interface details: errors, MTU, duplex, speed.",
                "os": "ios",
                "tags": "errors mtu duplex"
            }
        ]
    },
    {
        "title": "Communications and routes",
        "icon": "route",
        "items": [
            {
                "cmd": "ping 8.8.8.8",
                "desc": "IP address connectivity test, without DNS.",
                "os": "both",
                "tags": "icmp connectivity"
            },
            {
                "cmd": "ping -n 20 192.168.1.1",
                "desc": "20 packets to gateway — shows loss and delay variability.",
                "os": "windows",
                "tags": "icmp gateway jitter loss"
            },
            {
                "cmd": "ping -4 name",
                "desc": "Force IPv4 for name (and vice versa: -6 for IPv6).",
                "os": "windows",
                "tags": "ipv4 ipv6 families"
            },
            {
                "cmd": "ping -f -l 1472 8.8.8.8",
                "desc": "MTU test without fragmentation. 1472 + 28 = 1500.",
                "os": "windows",
                "tags": "mtu df fragmentation"
            },
            {
                "cmd": "tracert -d 8.8.8.8",
                "desc": "Route to a destination without resolving hop names.",
                "os": "windows",
                "tags": "route traceroute hop"
            },
            {
                "cmd": "pathping 8.8.8.8",
                "desc": "Route plus packet loss statistics at each hop.",
                "os": "windows",
                "tags": "loss jitter route"
            },
            {
                "cmd": "Test-NetConnection host -Port 443",
                "desc": "TCP test to port with timing and details.",
                "os": "windows",
                "tags": "PowerShell tcp port test"
            },
            {
                "cmd": "Test-NetConnection host -TraceRoute",
                "desc": "Route from PowerShell, without tracert.",
                "os": "windows",
                "tags": "PowerShell route"
            },
            {
                "cmd": "Get-NetRoute -AddressFamily IPv4",
                "desc": "Windows route table with metrics and interfaces.",
                "os": "windows",
                "tags": "route routing table"
            },
            {
                "cmd": "traceroute -n 8.8.8.8",
                "desc": "Route on Linux without reverse DNS.",
                "os": "linux",
                "tags": "route hop"
            },
            {
                "cmd": "mtr -n 8.8.8.8",
                "desc": "Continuous traceroute with loss and hop delay.",
                "os": "linux",
                "tags": "mtr loss jitter"
            },
            {
                "cmd": "ip route",
                "desc": "Default route and local routes on Linux.",
                "os": "linux",
                "tags": "route default gateway"
            },
            {
                "cmd": "ip route get 8.8.8.8",
                "desc": "Which interface and gateway will be used for the target.",
                "os": "linux",
                "tags": "route choice interface"
            },
            {
                "cmd": "ping -c 4 -W 2 8.8.8.8",
                "desc": "Four pings with a timeout of 2 s each.",
                "os": "linux",
                "tags": "icmp timeout"
            },
            {
                "cmd": "show ip route",
                "desc": "IOS routing table with C, L, S, O codes.",
                "os": "ios",
                "tags": "routing table codes"
            },
            {
                "cmd": "ip route 192.168.2.0 255.255.255.0 10.0.0.2",
                "desc": "Static route to the remote subnet.",
                "os": "ios",
                "tags": "static route"
            },
            {
                "cmd": "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
                "desc": "Default route towards the operator (gateway of last resort).",
                "os": "ios",
                "tags": "default gateway"
            },
            {
                "cmd": "traceroute 8.8.8.8",
                "desc": "Route from IOS (syntax as in Cisco).",
                "os": "ios",
                "tags": "route hop"
            }
        ]
    },
    {
        "title": "DNS and names",
        "icon": "globe",
        "items": [
            {
                "cmd": "nslookup example.com",
                "desc": "Basic query to the default resolver.",
                "os": "both",
                "tags": "dns query"
            },
            {
                "cmd": "nslookup example.com 1.1.1.1",
                "desc": "Query to the specified DNS server, bypassing the cache.",
                "os": "both",
                "tags": "dns server cache"
            },
            {
                "cmd": "nslookup -type=mx example.com 1.1.1.1",
                "desc": "MX records — mail servers and priorities.",
                "os": "windows",
                "tags": "mx mail"
            },
            {
                "cmd": "nslookup -type=txt example.com 1.1.1.1",
                "desc": "TXT records: SPF, domain verification and other policies.",
                "os": "windows",
                "tags": "txt spf dkim dmarc"
            },
            {
                "cmd": "nslookup -type=ptr 8.8.8.8",
                "desc": "Reverse DNS — the name assigned to an IP address.",
                "os": "windows",
                "tags": "ptr reverse"
            },
            {
                "cmd": "Resolve-DnsName example.com -Type A",
                "desc": "Readable DNS query in PowerShell, with TTL.",
                "os": "windows",
                "tags": "PowerShell dns ttl"
            },
            {
                "cmd": "Resolve-DnsName example.com -DnsOnly -NoHostsFile",
                "desc": "Bypasses hosts file and NetBIOS cache — pure DNS.",
                "os": "windows",
                "tags": "PowerShell hosts cache"
            },
            {
                "cmd": "ipconfig /displaydns",
                "desc": "Contents of the local DNS cache with remaining TTL.",
                "os": "windows",
                "tags": "cache ttl"
            },
            {
                "cmd": "Get-DnsClientServerAddress",
                "desc": "What DNS servers are assigned to the interfaces.",
                "os": "windows",
                "tags": "PowerShell dns server"
            },
            {
                "cmd": "dig example.com",
                "desc": "Full DNS answer: sections, TTL, server used.",
                "os": "linux",
                "tags": "dns dig sections"
            },
            {
                "cmd": "dig +short example.com MX",
                "desc": "Result only — quick view of the record.",
                "os": "linux",
                "tags": "dns short mx"
            },
            {
                "cmd": "dig @1.1.1.1 example.com +short",
                "desc": "Query a specific resolver.",
                "os": "linux",
                "tags": "dns server"
            },
            {
                "cmd": "dig +trace example.com",
                "desc": "Delegation tracking from root to zone.",
                "os": "linux",
                "tags": "dns delegation trace"
            },
            {
                "cmd": "resolvectl status",
                "desc": "systemd-resolved status: upstreams, domains, stub mode.",
                "os": "linux",
                "tags": "systemd resolved dns"
            },
            {
                "cmd": "resolvectl query example.com",
                "desc": "Query through systemd-resolved with source information.",
                "os": "linux",
                "tags": "systemd resolved query"
            },
            {
                "cmd": "resolvectl flush-caches",
                "desc": "Clearing the systemd-resolved cache.",
                "os": "linux",
                "tags": "dns cache flush"
            },
            {
                "cmd": "cat /etc/resolv.conf",
                "desc": "Resolver configuration — often the stub 127.0.0.53.",
                "os": "linux",
                "tags": "resolv conf stub"
            },
            {
                "cmd": "cat /etc/hosts",
                "desc": "Local name entries that beat DNS.",
                "os": "linux",
                "tags": "hosts local"
            }
        ]
    },
    {
        "title": "Ports and connections",
        "icon": "terminal",
        "items": [
            {
                "cmd": "netstat -ano",
                "desc": "All connections and listeners with the process PID.",
                "os": "windows",
                "tags": "ports connection pid"
            },
            {
                "cmd": "netstat -ano | findstr :443",
                "desc": "Filtering connections by port 443.",
                "os": "windows",
                "tags": "port filter"
            },
            {
                "cmd": "Get-NetTCPConnection -State Listen",
                "desc": "Listening TCP sockets with address and PID.",
                "os": "windows",
                "tags": "PowerShell listening tcp"
            },
            {
                "cmd": "Get-NetUDPEndpoint",
                "desc": "Listening UDP endpoints (DNS, mDNS, UPnP).",
                "os": "windows",
                "tags": "PowerShell udp listening"
            },
            {
                "cmd": "Get-Process -Id 14320",
                "desc": "Process name based on PID from netstat.",
                "os": "windows",
                "tags": "pid process"
            },
            {
                "cmd": "Get-NetTCPConnection -LocalPort 8080 -State Listen",
                "desc": "Who is listening on a given port and on which address.",
                "os": "windows",
                "tags": "port 8080 listening"
            },
            {
                "cmd": "ss -tulpn",
                "desc": "TCP/UDP listeners with processes — faster than netstat.",
                "os": "linux",
                "tags": "pp ports processes"
            },
            {
                "cmd": "ss -tan state established",
                "desc": "Active TCP connections only.",
                "os": "linux",
                "tags": "pp established"
            },
            {
                "cmd": "ss -s",
                "desc": "Socket statistics: how many TCP, UDP, TIME-WAIT.",
                "os": "linux",
                "tags": "pp statistics"
            },
            {
                "cmd": "lsof -i :443",
                "desc": "Which process holds port 443.",
                "os": "linux",
                "tags": "lsof port process"
            },
            {
                "cmd": "nmap -sT -p 22,80,443 host",
                "desc": "TCP connect scan of selected ports (your own hosts only).",
                "os": "linux",
                "tags": "nmap scan ports"
            },
            {
                "cmd": "nmap -sU -p 53,123 host",
                "desc": "UDP scan — slower and less accurate.",
                "os": "linux",
                "tags": "nmap udp"
            },
            {
                "cmd": "nmap -sV host",
                "desc": "Attempt to recognize services and versions on open ports.",
                "os": "linux",
                "tags": "nmap versions services"
            },
            {
                "cmd": "nc -vz host 443",
                "desc": "Quick test to see if a TCP port is accepting a connection.",
                "os": "linux",
                "tags": "netcat port test"
            },
            {
                "cmd": "show ip sockets",
                "desc": "Sockets and listeners seen by IOS.",
                "os": "ios",
                "tags": "IOS sockets"
            }
        ]
    },
    {
        "title": "HTTP, TLS and services",
        "icon": "external",
        "items": [
            {
                "cmd": "curl.exe -I https://example.com",
                "desc": "HTTP response headers without fetching the content.",
                "os": "windows",
                "tags": "http headers curl"
            },
            {
                "cmd": "curl.exe -v https://example.com",
                "desc": "Full flow: DNS, TCP, TLS, headers.",
                "os": "windows",
                "tags": "http tls debug"
            },
            {
                "cmd": "curl.exe -w \"DNS: %{time_namelookup} TCP: %{time_connect} TLS: %{time_appconnect} Total: %{time_total}\" -o NUL -s https://example.com",
                "desc": "Breaking down connection time into stages — where time goes.",
                "os": "windows",
                "tags": "time dns tls measurement"
            },
            {
                "cmd": "curl.exe -s -o NUL -w \"%{http_code}\" https://example.com",
                "desc": "HTTP code only, no response content.",
                "os": "windows",
                "tags": "code http status"
            },
            {
                "cmd": "Invoke-WebRequest https://example.com -Method Head",
                "desc": "Headers via PowerShell, without downloading the body.",
                "os": "windows",
                "tags": "PowerShell http head"
            },
            {
                "cmd": "Invoke-RestMethod https://api.example.com/data",
                "desc": "Download and parse the JSON response.",
                "os": "windows",
                "tags": "PowerShell json api"
            },
            {
                "cmd": "Resolve-DnsName example.com -Type AAAA",
                "desc": "Check if the service has an IPv6 address.",
                "os": "windows",
                "tags": "ipv6 aaaah"
            },
            {
                "cmd": "curl -I https://example.com",
                "desc": "HTTP headers on Linux.",
                "os": "linux",
                "tags": "http headers"
            },
            {
                "cmd": "curl -w \"%{http_code} %{time_total}\\n\" -o /dev/null -s https://example.com",
                "desc": "Code and response time in one line.",
                "os": "linux",
                "tags": "http time code"
            },
            {
                "cmd": "openssl s_client -connect example.com:443 -servername example.com",
                "desc": "View certificate chain and TLS handshake.",
                "os": "linux",
                "tags": "tls certificate openssl"
            },
            {
                "cmd": "openssl x509 -enddate -noout -in cert.pem",
                "desc": "The expiration date of the certificate from the file.",
                "os": "linux",
                "tags": "certificate validity"
            },
            {
                "cmd": "journalctl -u nginx --since \"1 hour ago\"",
                "desc": "Service logs from the last hour (systemd).",
                "os": "linux",
                "tags": "logs systemd service"
            }
        ]
    },
    {
        "title": "Wi-Fi and Layer 2",
        "icon": "wifi",
        "items": [
            {
                "cmd": "netsh wlan show interfaces",
                "desc": "SSID, BSSID, channel, standard, speed and signal.",
                "os": "windows",
                "tags": "wifi signal channel bssid"
            },
            {
                "cmd": "netsh wlan show networks mode=bssid",
                "desc": "Scan neighboring networks with BSSID and channels.",
                "os": "windows",
                "tags": "wifi scan channel glitches"
            },
            {
                "cmd": "netsh wlan show profiles",
                "desc": "Saved Wi-Fi profiles on your computer.",
                "os": "windows",
                "tags": "wifi profile"
            },
            {
                "cmd": "netsh wlan show profile name=\"Home\" key=clear",
                "desc": "Recovering the saved password of your own network.",
                "os": "windows",
                "tags": "wifi password"
            },
            {
                "cmd": "netsh wlan show wlanreport",
                "desc": "HTML report with Wi-Fi session and disconnection history.",
                "os": "windows",
                "tags": "wifi report disconnection"
            },
            {
                "cmd": "netsh wlan show drivers",
                "desc": "Supported card encryption standards and types.",
                "os": "windows",
                "tags": "wifi driver standard"
            },
            {
                "cmd": "arp -a",
                "desc": "ARP table: IP addresses assigned to MAC.",
                "os": "windows",
                "tags": "arp mac neighbors"
            },
            {
                "cmd": "Get-NetNeighbor -AddressFamily IPv4",
                "desc": "PowerShell neighbors, with Reachable/Stale state.",
                "os": "windows",
                "tags": "PowerShell arp neigh"
            },
            {
                "cmd": "ip neigh",
                "desc": "Neighbor table (ARP/NDP) on Linux.",
                "os": "linux",
                "tags": "arp neigh n.p"
            },
            {
                "cmd": "iw dev",
                "desc": "Wireless interfaces and their operating modes.",
                "os": "linux",
                "tags": "wifi and interface"
            },
            {
                "cmd": "iw dev wlan0 link",
                "desc": "Current SSID, signal and connection speed.",
                "os": "linux",
                "tags": "wifi signal link"
            },
            {
                "cmd": "iw dev wlan0 scan | grep -E \"SSID|signal|DS Parameter\"",
                "desc": "Network scan with signal and channel.",
                "os": "linux",
                "tags": "wifi scan channel"
            },
            {
                "cmd": "bridge link",
                "desc": "Bridge ports and their states (equivalent to the switching table).",
                "os": "linux",
                "tags": "bridge switch ports"
            },
            {
                "cmd": "show mac address-table",
                "desc": "Switch MAC table: address, VLAN, port.",
                "os": "ios",
                "tags": "mac switching table"
            },
            {
                "cmd": "show vlan brief",
                "desc": "VLANs and access ports assigned to them.",
                "os": "ios",
                "tags": "VLAN ports"
            },
            {
                "cmd": "show interfaces trunk",
                "desc": "Trunks, encapsulation, native VLAN and allowed VLAN.",
                "os": "ios",
                "tags": "trunk 802.1q VLAN"
            },
            {
                "cmd": "show spanning-tree",
                "desc": "STP status: root bridge, ports, costs.",
                "os": "ios",
                "tags": "stp loop bridge"
            },
            {
                "cmd": "show interfaces counters errors",
                "desc": "Layer 1/2 errors: CRC, runts, collisions.",
                "os": "ios",
                "tags": "errors crc cable"
            }
        ]
    },
    {
        "title": "Firewall and security",
        "icon": "shield",
        "items": [
            {
                "cmd": "Get-NetFirewallProfile",
                "desc": "Domain, Private, Public profile status and default actions.",
                "os": "windows",
                "tags": "firewall profile"
            },
            {
                "cmd": "Get-NetFirewallRule -Direction Inbound -Enabled True",
                "desc": "All active incoming rules.",
                "os": "windows",
                "tags": "firewall rules inbound"
            },
            {
                "cmd": "Get-NetFirewallPortFilter | Where-Object LocalPort -eq 8080",
                "desc": "Rule-related port filters.",
                "os": "windows",
                "tags": "firewall port filter"
            },
            {
                "cmd": "New-NetFirewallRule -DisplayName \"App 8080\" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow -Profile Private",
                "desc": "Narrow rule allowing only on private network.",
                "os": "windows",
                "tags": "firewall regul allow"
            },
            {
                "cmd": "Remove-NetFirewallRule -DisplayName \"App 8080\"",
                "desc": "Delete the rule after testing.",
                "os": "windows",
                "tags": "firewall delete"
            },
            {
                "cmd": "Get-NetConnectionProfile",
                "desc": "Whether the network is recognized as Public, Private or Domain.",
                "os": "windows",
                "tags": "profile networks public"
            },
            {
                "cmd": "Get-SmbServerConfiguration",
                "desc": "SMB status, including insecure SMB1 protocol.",
                "os": "windows",
                "tags": "smb smb1 sharing"
            },
            {
                "cmd": "Get-LocalUser",
                "desc": "Local accounts and information about which ones are active.",
                "os": "windows",
                "tags": "account users"
            },
            {
                "cmd": "nft list ruleset",
                "desc": "Full nftables ruleset with chain policies.",
                "os": "linux",
                "tags": "nftables firewall"
            },
            {
                "cmd": "ufw status verbose",
                "desc": "Ubuntu's simple firewall status and rules.",
                "os": "linux",
                "tags": "ufw firewall"
            },
            {
                "cmd": "iptables -L -n -v",
                "desc": "Legacy firewall — rules with packet counters.",
                "os": "linux",
                "tags": "iptables firewall"
            },
            {
                "cmd": "ss -tulpn",
                "desc": "Listening audit: what is visible from the network.",
                "os": "linux",
                "tags": "audit listening ports"
            },
            {
                "cmd": "show access-lists",
                "desc": "ACL in IOS with match counters.",
                "os": "ios",
                "tags": "acl firewall rules"
            },
            {
                "cmd": "show ip nat translations",
                "desc": "Active NAT/PAT.",
                "os": "ios",
                "tags": "NAT pat translations"
            },
            {
                "cmd": "show running-config | include access-list",
                "desc": "Quick view of all ACL entries.",
                "os": "ios",
                "tags": "acl config"
            }
        ]
    },
    {
        "title": "DHCP, NAT and routers",
        "icon": "router",
        "items": [
            {
                "cmd": "Get-NetIPInterface -Dhcp Enabled",
                "desc": "Interfaces that obtain an address from DHCP.",
                "os": "windows",
                "tags": "DHCP PowerShell"
            },
            {
                "cmd": "Get-DhcpServerv4Lease -ComputerName server",
                "desc": "Windows DHCP server leases (DHCP role).",
                "os": "windows",
                "tags": "DHCP leases server"
            },
            {
                "cmd": "ipconfig /all | findstr /i \"DHCP DNS\"",
                "desc": "Quick filter for DHCP and DNS information.",
                "os": "windows",
                "tags": "DHCP dns filter"
            },
            {
                "cmd": "curl.exe -s https://api.ipify.org",
                "desc": "The public IP address as seen by the Internet.",
                "os": "windows",
                "tags": "public ip NAT"
            },
            {
                "cmd": "tracert -d -h 5 8.8.8.8",
                "desc": "Short route — two private hops suggest double NAT.",
                "os": "windows",
                "tags": "double NAT cgnat route"
            },
            {
                "cmd": "ip dhcp pool LAN",
                "desc": "Creating a DHCP pool in IOS.",
                "os": "ios",
                "tags": "DHCP pool"
            },
            {
                "cmd": "ip dhcp excluded-address 192.168.1.1 192.168.1.20",
                "desc": "Exclusion of infrastructure addresses from the DHCP pool.",
                "os": "ios",
                "tags": "DHCP exclusion"
            },
            {
                "cmd": "show ip dhcp binding",
                "desc": "Active DHCP leases on the router.",
                "os": "ios",
                "tags": "DHCP leases"
            },
            {
                "cmd": "show ip dhcp pool",
                "desc": "Pool occupancy and lease parameters.",
                "os": "ios",
                "tags": "DHCP pool busy"
            },
            {
                "cmd": "ip nat inside",
                "desc": "Designation of the internal interface for NAT.",
                "os": "ios",
                "tags": "NAT inside"
            },
            {
                "cmd": "ip nat outside",
                "desc": "External interface designation for NAT.",
                "os": "ios",
                "tags": "NAT outside"
            },
            {
                "cmd": "ip nat inside source list 1 interface Gi0/1 overload",
                "desc": "PAT: multiple devices behind one public address.",
                "os": "ios",
                "tags": "NAT pat overload"
            },
            {
                "cmd": "ip nat inside source static tcp 192.168.1.50 8080 interface Gi0/1 8080",
                "desc": "Static port forwarding to internal host.",
                "os": "ios",
                "tags": "port forwarding NAT static"
            },
            {
                "cmd": "show ip nat statistics",
                "desc": "NAT status: interfaces, number of translations, hits.",
                "os": "ios",
                "tags": "NAT statistics"
            }
        ]
    },
    {
        "title": "Advanced diagnostics",
        "icon": "gauge",
        "items": [
            {
                "cmd": "pktmon start --capture --pkt-size 128",
                "desc": "Built-in packet capture in Windows.",
                "os": "windows",
                "tags": "ptmon capture"
            },
            {
                "cmd": "pktmon stop",
                "desc": "Stop capture and write ETL file.",
                "os": "windows",
                "tags": "ptmon stop"
            },
            {
                "cmd": "pktmon format PktMon.etl -o net.txt",
                "desc": "Convert capture to readable text.",
                "os": "windows",
                "tags": "ptmon format"
            },
            {
                "cmd": "netsh int tcp show global",
                "desc": "TCP stack parameters: autotuning, ECN, retransmissions.",
                "os": "windows",
                "tags": "tcp stack rto"
            },
            {
                "cmd": "netsh interface ipv4 show subinterfaces",
                "desc": "MTU and byte counters for interfaces.",
                "os": "windows",
                "tags": "mtu counters"
            },
            {
                "cmd": "Get-NetAdapterStatistics",
                "desc": "Counters of received and sent packets.",
                "os": "windows",
                "tags": "statistics card"
            },
            {
                "cmd": "tcpdump -i any -n -c 20 \"tcp port 443\"",
                "desc": "Capturing 20 HTTPS packets on all interfaces.",
                "os": "linux",
                "tags": "tcpdump packages"
            },
            {
                "cmd": "tcpdump -i eth0 -n \"host 192.168.1.42 and not port 22\"",
                "desc": "Host traffic without its own SSH session.",
                "os": "linux",
                "tags": "tcpdump filter host"
            },
            {
                "cmd": "tcpdump -i eth0 -w file.pcap",
                "desc": "Saving traffic to a file for Wireshark.",
                "os": "linux",
                "tags": "tcpdump pcap wireshark"
            },
            {
                "cmd": "tcpdump -r file.pcap -n",
                "desc": "Read a saved capture.",
                "os": "linux",
                "tags": "tcpdump reading"
            },
            {
                "cmd": "iperf3 -s",
                "desc": "Bandwidth measurement server between own hosts.",
                "os": "linux",
                "tags": "iperf throughput"
            },
            {
                "cmd": "iperf3 -c 192.168.1.50 -t 30",
                "desc": "30-second bandwidth measurement to the server.",
                "os": "linux",
                "tags": "iperf throughput"
            },
            {
                "cmd": "debug ip icmp",
                "desc": "ICMP debug in IOS — use briefly and carefully.",
                "os": "ios",
                "tags": "debug icmp"
            },
            {
                "cmd": "show logging",
                "desc": "IOS log buffer: interface errors and events.",
                "os": "ios",
                "tags": "logs IOS"
            },
            {
                "cmd": "show processes cpu sorted",
                "desc": "Router CPU load — what takes up the CPU.",
                "os": "ios",
                "tags": "cpu performance"
            }
        ]
    }
];
})(window.NETQUEST);
