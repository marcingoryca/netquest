/* NetQuest — moduł 09 (EN) */
(function (NQ) {
    'use strict';

    NQ.dataLang = 'en';
    NQ.addLessons([
    {
        "id": "m09-l1",
        "module": "m09",
        "title": "ip and ss — a new foundation",
        "summary": "Addresses, routes, neighbors and sockets without ifconfig.",
        "lead": "On Linux, ipconfig does not exist — and that's good. The iproute2 kit is consistent, fast and shows more. Once you master these four commands, you'll replace most of your old guides.",
        "level": "advanced",
        "minutes": 15,
        "objectives": [
            "Display addresses and interfaces via ip addr",
            "Read default route and neighbors",
            "List listening sockets by ss",
            "Switch from old commands to iproute2"
        ],
        "blocks": [
            {
                "kind": "table",
                "title": "Old and new commands",
                "head": [
                    "Old",
                    "New",
                    "Notes"
                ],
                "rows": [
                    [
                        "ifconfig",
                        "<code>ip addr</code>",
                        "ifconfig is sometimes unavailable"
                    ],
                    [
                        "route -n",
                        "<code>ip route</code>",
                        "More readable format"
                    ],
                    [
                        "arp -a",
                        "<code>ip neigh</code>",
                        "Neighbors instead of ARP"
                    ],
                    [
                        "netstat -tulpn",
                        "<code>ss -tulpn</code>",
                        "Faster with multiple sockets"
                    ],
                    [
                        "netstat -rn",
                        "<code>ip route</code>",
                        "Same thing, different format"
                    ],
                    [
                        "iwconfig",
                        "<code>iw dev</code>",
                        "Wi-Fi usually requires i"
                    ],
                    [
                        "nslookup",
                        "<code>dig</code> / <code>resolvectl</code>",
                        "More details"
                    ]
                ],
                "note": "In new distributions, net-tools (ifconfig, route, netstat) is often not installed. iproute2 is present by default."
            },
            {
                "kind": "terminal",
                "os": "linux",
                "title": "Linux — bash",
                "entries": [
                    {
                        "cmd": "ip addr show",
                        "out": "1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000\n    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00\n    inet 127.0.0.1/8 scope host lo\n       valid_lft forever preferred_lft forever\n    inet6 ::1/128 scope host\n       valid_lft forever preferred_lft forever\n2: enp3s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000\n    link/ether 00:1a:2b:3c:4d:5e brd ff:ff:ff:ff:ff:ff\n    inet 192.168.1.50/24 brd 192.168.1.255 scope global dynamic enp3s0\n       valid_lft 84231sec preferred_lft 84231sec\n    inet6 fe80::21a:2bff:fe3c:4d5e/64 scope link\n       valid_lft forever preferred_lft forever"
                    },
                    {
                        "cmd": "ip route",
                        "out": "default via 192.168.1.1 dev enp3s0 proto dhcp src 192.168.1.50 metric 100\n192.168.1.0/24 dev enp3s0 proto kernel scope link src 192.168.1.50 metric 100"
                    },
                    {
                        "cmd": "ip neigh",
                        "out": "192.168.1.1 dev enp3s0 lladdr a4:2b:8c:11:02:31 REACHABLE\n192.168.1.20 dev enp3s0 lladdr 3c:58:c2:1a:7b:90 STALE"
                    }
                ],
                "note": "`ip addr` is short for `ip address show`. `default via` is the default route. `lladdr` is the neighbor's MAC address and REACHABLE/STALE corresponds to ARP states."
            },
            {
                "kind": "terminal",
                "os": "linux",
                "title": "Linux — bash",
                "entries": [
                    {
                        "cmd": "ss -tulpn",
                        "out": "Netid State Recv-Q Send-Q Local Address:Port Peer Address:Port Process\nudp   UNCONN 0      0      0.0.0.0:68          0.0.0.0:*     users:((\"dhclient\",pid=812,fd=10))\ntcp   LISTEN 0      128    0.0.0.0:22          0.0.0.0:*     users:((\"sshd\",pid=901,fd=3))\ntcp   LISTEN 0      5      127.0.0.1:631       0.0.0.0:*     users:((\"cupsd\",pid=1024,fd=7))\ntcp   LISTEN 0      511    [::]:443            [::]:*        users:((\"nginx\",pid=1500,fd=6))"
                    },
                    {
                        "cmd": "ss -tan state established",
                        "out": "State Recv-Q Send-Q Local Address:Port Peer Address:Port\nESTAB       0      0      192.168.1.50:22      192.168.1.42:52418\nESTAB       0      0      192.168.1.50:443     192.168.1.42:52420"
                    }
                ],
                "note": "Flags: -t TCP, -u UDP, -l listening, -p process, -n numbers instead of names. `ss` reads sockets directly from the kernel, so it is faster than netstat."
            },
            {
                "kind": "callout",
                "tone": "tip",
                "title": "Address with suffix /24",
                "html": "<p>In Linux, the address almost always comes with a prefix, e.g. <code>192.168.1.50/24</code>. This is not cosmetic — the prefix is part of the interface configuration. If you omit it in <code>ip addr add</code>, the system will assume the default address class, which often results in a bad mask.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: the server has an address, but no internet",
                "os": "linux",
                "intro": "<p>After migration, the server responds on LAN but cannot download updates. The IP address is correct. How to check route and DNS?</p>",
                "steps": [
                    "Check the address and interface status: <code>ip addr show</code>. The interface must have the UP flag and an address with the correct prefix.",
                    "Check the default route: <code>ip route</code>. The absence of a `default via` entry means that the server does not know how to get outside the subnet.",
                    "Check connectivity to the gateway: <code>ping -c 4 192.168.1.1</code>. If the gateway is not responding, there is a problem with Layer 2 or addressing.",
                    "Check DNS: <code>resolvectl status</code> or <code>cat /etc/resolv.conf</code>. Then <code>dig example.com</code>.",
                    "If the route and DNS are correct, check the firewall: <code>nft list ruleset</code> or <code>ufw status</code>."
                ],
                "outro": "<p><strong>Conclusion:</strong> on Linux the order is always the same: interface → route → gateway → DNS → firewall. Each step has a separate command, so there's no guesswork.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can read the address, prefix and interface status.",
                    "I know what the default route looks like in ip route.",
                    "I can list listening sockets via ss.",
                    "I don't use ifconfig, route and netstat as my first choice."
                ]
            }
        ]
    },
    {
        "id": "m09-l2",
        "module": "m09",
        "title": "dig, resolvectl and DNS files",
        "summary": "Queries, trace, cache systemd-resolved and /etc/hosts.",
        "lead": "Linux provides several layers of DNS: hosts file, system resolver, systemd-resolved and DNS server. When a name works in one place but doesn't work in another, you need to know which layer is responsible.",
        "level": "advanced",
        "minutes": 15,
        "objectives": [
            "Send a dig request to the selected server",
            "Read DNS response sections",
            "Check the resolver via resolvectl",
            "Clear cache and bypass /etc/hosts"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "dig reads DNS like a pro",
                "html": "<p><code>dig</code> shows the full response by default: header, question section, answers, authoritative servers, and additional records. For quick result use <code>+short</code>. To point to the server — <code>@1.1.1.1</code>. For delegation tracking — <code>+trace</code>.</p><p>On systems with systemd-resolved, <code>/etc/resolv.conf</code> often points to <code>127.0.0.53</code>. It's a local stub resolver, not a real DNS server. <code>resolvectl status</code> shows what upstreams are used for each interface.</p>"
            },
            {
                "kind": "terminal",
                "os": "linux",
                "title": "Linux — bash",
                "entries": [
                    {
                        "cmd": "dig example.com",
                        "out": "; <<>> DiG 9.18.28 <<>> example.com\n;; global options: +cmd\n;; Got answer:\n;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 52341\n;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1\n\n;; OPT PSEUDOSECTION:\n; EDNS: version: 0, flags:; udp: 1232\n;; QUESTION SECTION:\n;example.com.           IN      A\n\n;; ANSWER SECTION:\nexample.com.    3600    IN      A       93.184.216.34\n\n;; Query time: 24 msec\n;; SERVER: 192.168.1.1#53(192.168.1.1) (UDP)\n;; WHEN: Thu Dec 10 20:18:44 CET 2026\n;; MSG SIZE  rcvd: 56"
                    },
                    {
                        "cmd": "dig +short example.com MX",
                        "out": "0 mail.example.com."
                    },
                    {
                        "cmd": "dig @1.1.1.1 example.com +short",
                        "out": "93.184.216.34"
                    }
                ],
                "note": "The ANSWER section is the response. SERVER tells who the question was sent to. If the result differs between the default resolver and @1.1.1.1, the problem may be in the cache or local configuration."
            },
            {
                "kind": "terminal",
                "os": "linux",
                "title": "Linux — bash",
                "entries": [
                    {
                        "cmd": "resolvectl status",
                        "out": "Global\n         Protocols: +LLMNR +mDNS -DNSOverTLS DNSSEC=no/unsupported\n  resolv.conf mode: stub\n\nLink 2 (enp3s0)\n    Current Scopes: DNS LLMNR/IPv4 LLMNR/IPv6\n         Protocols: +DefaultRoute +LLMNR -mDNS -DNSOverTLS DNSSEC=no/unsupported\nCurrent DNS Server: 192.168.1.1\n       DNS Servers: 192.168.1.1 1.1.1.1\n        DNS Domain: lan"
                    },
                    {
                        "cmd": "resolvectl query example.com",
                        "out": "example.com: 93.184.216.34\n              (example.com)\n\n-- Information acquired via DNS protocol in 18.4ms.\n-- Data is authenticated: no; Data was acquired via local or encrypted transport: no\n-- Data from: network"
                    }
                ],
                "note": "If resolv.conf shows 127.0.0.53, this is normal with systemd-resolved. You will find real upstreams in resolvectl status."
            },
            {
                "kind": "table",
                "title": "Where Linux looks for names",
                "head": [
                    "Layer",
                    "File/service",
                    "Order"
                ],
                "rows": [
                    [
                        "Local file",
                        "<code>/etc/hosts</code>",
                        "Usually first — bypasses DNS"
                    ],
                    [
                        "Resolver",
                        "<code>/etc/nsswitch.conf</code>",
                        "Specifies the order of sources"
                    ],
                    [
                        "Stub",
                        "<code>127.0.0.53</code> (systemd-resolved)",
                        "Upstream intermediary"
                    ],
                    [
                        "Upstream",
                        "DNS with DHCP or static",
                        "Real queries"
                    ],
                    [
                        "Cache",
                        "systemd-resolved / nscd",
                        "Can return old entries"
                    ]
                ],
                "note": "The /etc/hosts entry wins against DNS. If the name \"won't change\", check this file before blaming the DNS server."
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "Don't edit resolv.conf mindlessly",
                "html": "<p>On systems with systemd-resolved, the <code>/etc/resolv.conf</code> file is often a symlink managed by the service. Manual edits may be overwritten on restart. Change configuration via <code>resolvectl dns</code>, NetworkManager or netplan files, depending on your distribution.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: a domain resolves to the wrong server",
                "os": "linux",
                "intro": "<p>The server is downloading updates, but the internal application name <code>app.lan</code> is not working. Other names work. How to check if it's split DNS, hosts or cache?</p>",
                "steps": [
                    "Check the hosts file: <code>grep app.lan /etc/hosts</code>. If there is an old entry there, it wins against DNS.",
                    "Ask the internal server directly: <code>dig app.lan @192.168.1.10</code>. If it works, the problem is in the resolver, not the zone.",
                    "Check what DNS is used: <code>resolvectl status</code>. The <code>lan</code> domain must be assigned to the correct link or search server.",
                    "Check cache: <code>resolvectl flush-caches</code>, then repeat the query. If it helped, the entry had a bad TTL or source.",
                    "Check the suffix search: <code>resolvectl query app.lan</code> and compare with <code>dig app.lan.</code> (the dot at the end indicates the full name)."
                ],
                "outro": "<p><strong>Conclusion:</strong> Linux has many layers of naming. First hosts, then resolver, then upstream. Only when all three fail does the problem lie in the DNS zone.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can use dig with +short and @server.",
                    "I understand DNS response sections.",
                    "I know 127.0.0.53 is a local stub.",
                    "I check /etc/hosts before DNS diagnosis."
                ]
            }
        ]
    },
    {
        "id": "m09-l3",
        "module": "m09",
        "title": "tcpdump, nmap and nftables",
        "summary": "Packets, scanning and firewall — eavesdropping and control on Linux.",
        "lead": "On Linux, diagnostics sometimes go lower than ping. tcpdump shows packets, nmap shows an outside perspective, and nftables decides what even gets into the service.",
        "level": "advanced",
        "minutes": 16,
        "objectives": [
            "Capture traffic with tcpdump filter",
            "Read TCP three-way handshake",
            "Perform a controlled nmap scan",
            "Check nftables/ufw rules"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "tcpdump: minimum filter set",
                "html": "<p><code>tcpdump</code> requires permissions (root or capability). A filter that is too broad generates a lot of traffic, so always narrow it down: interface, host, port, protocol. <code>-n</code> disables name resolution, <code>-c</code> limits the number of packets, <code>-A</code> shows ASCII content (be careful with sensitive data).</p><p>Capturing on a production server may reveal passwords, tokens and personal information. Use filters, limits and short sessions. Treat the pcap file as sensitive data.</p>"
            },
            {
                "kind": "terminal",
                "os": "linux",
                "title": "Linux — bash (root)",
                "entries": [
                    {
                        "cmd": "tcpdump -i any -n -c 6 \"tcp port 443 and host 93.184.216.34\"",
                        "out": "tcpdump: data link type LINUX_SLL2\ntcpdump: verbose output suppressed, use -v[v]... for full protocol decode\nlistening on any, link-type LINUX_SLL2 (Linux cooked v2), snapshot length 262144 bytes\n20:21:03.421337 IP 192.168.1.42.52344 > 93.184.216.34.443: Flags [S], seq 123456789, win 64240, options [mss 1460,sackOK,TS val 1234567 ecr 0,nop,wscale 7], length 0\n20:21:03.432119 IP 93.184.216.34.443 > 192.168.1.42.52344: Flags [S.], seq 987654321, ack 123456790, win 65535, options [mss 1460,sackOK,TS val 987654 ecr 1234567,nop,wscale 8], length 0\n20:21:03.432301 IP 192.168.1.42.52344 > 93.184.216.34.443: Flags [.], ack 1, win 502, options [nop,nop,TS val 1234568 ecr 987654], length 0\n6 packets captured\n6 packets received by filter\n0 packets dropped by kernel"
                    }
                ],
                "note": "The [S], [S.], [.] flags are SYN, SYN-ACK, and ACK — a three-step TCP handshake. If you only see SYN with no response, the packet is lost along the way or blocked."
            },
            {
                "kind": "table",
                "title": "tcpdump filters worth knowing",
                "head": [
                    "Filter",
                    "Meaning"
                ],
                "rows": [
                    [
                        "<code>host 192.168.1.10</code>",
                        "Traffic to or from the host"
                    ],
                    [
                        "<code>src host 192.168.1.42</code>",
                        "Source only"
                    ],
                    [
                        "<code>port 53</code>",
                        "DNS TCP/UDP traffic"
                    ],
                    [
                        "<code>tcp port 443</code>",
                        "TCP 443 only"
                    ],
                    [
                        "<code>udp and port 53</code>",
                        "DNS UDP"
                    ],
                    [
                        "<code>icmp</code>",
                        "Ping and ICMP messages"
                    ],
                    [
                        "<code>not port 22</code>",
                        "Exclude SSH (so you don't catch your own session)"
                    ],
                    [
                        "<code>-w file.pcap</code>",
                        "Writing to a file for Wireshark"
                    ]
                ],
                "note": "You connect filters with the and, or, not operators. Quotation marks protect the expression from being interpreted by the shell."
            },
            {
                "kind": "terminal",
                "os": "linux",
                "title": "Linux — bash (root)",
                "entries": [
                    {
                        "cmd": "nmap -sT -p 22,80,443 192.168.1.50",
                        "out": "Starting Nmap 7.95 ( https://nmap.org ) at 2026-12-10 20:24 CET\nNmap scan report for 192.168.1.50\nHost is up (0.0018s latency).\n\nPORT STATE SERVICE\n22/tcp  open     ssh\n80/tcp  closed   http\n443/tcp open     https\n\nNmap done: 1 IP address (1 host up) scanned in 0.18 seconds"
                    },
                    {
                        "cmd": "nft list ruleset",
                        "out": "table inet filter {\n        chain input {\n                type filter hook input priority filter; policy drop;\n                ct state established,related accept\n                iif \"lo\" accept\n                tcp dport 22 accept\n                tcp dport 443 accept\n                icmp type echo-request accept\n        }\n}"
                    }
                ],
                "note": "The end-of-chain drop policy means that anything not explicitly allowed is dropped. Port 80 is closed because nothing is listening on it — this is not the same as filtered."
            },
            {
                "kind": "callout",
                "tone": "danger",
                "title": "Pcap may contain secrets",
                "html": "<p>Captured HTTP, FTP, SMTP traffic or unencrypted tokens may contain login credentials. Do not send pcap files without security, do not leave them on a shared server and delete them after analysis. The company has data protection procedures in place — traffic interception may require consent.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: The service on port 443 is not responding externally",
                "os": "linux",
                "intro": "<p>Nginx works on the server, <code>curl -k https://localhost</code> responds locally, but not from another computer. How to track traffic?</p>",
                "steps": [
                    "Check listener: <code>ss -tulpn | grep :443</code>. The address must be 0.0.0.0 or ::, not 127.0.0.1.",
                    "Check your firewall: <code>nft list ruleset</code> or <code>ufw status verbose</code>. Port 443 must be allowed for the correct interface.",
                    "Start capture: <code>tcpdump -i any -n \"tcp port 443 and host 192.168.1.42\"</code>. Try to connect from a second computer.",
                    "If you see SYN without SYN-ACK, the packet is arriving but the response is blocked or the service is not listening. If you don't even see SYN, the problem is earlier — routing, NAT or network firewall.",
                    "Check the return route and NAT rules. Asymmetric routing can lose the response even though the request has arrived."
                ],
                "outro": "<p><strong>Conclusion:</strong> tcpdump resolves disputes. Instead of guessing whether a packet has arrived, you look at the interface. This is the fastest way to answer \"where traffic is dying\".</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can narrow down tcpdump to host and port.",
                    "I recognize SYN, SYN-ACK and ACK.",
                    "I know the difference between closed and filtered.",
                    "I check nftables/ufw before blaming the app."
                ]
            }
        ]
    }
]);
    NQ.dataLang = 'pl';
})(window.NETQUEST);
