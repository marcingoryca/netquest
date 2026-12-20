/* NetQuest — moduł 03 (EN) */
(function (NQ) {
    'use strict';

    NQ.dataLang = 'en';
    NQ.addLessons([
    {
        "id": "m03-l1",
        "module": "m03",
        "title": "ping — first read",
        "summary": "ICMP, TTL, delay and packet loss without myths.",
        "lead": "ping is not a test of \"if the internet is working\". It is a test of \"if this particular host responds to ICMP and how quickly.\" Learn to read four numbers that really mean something.",
        "level": "core",
        "minutes": 13,
        "objectives": [
            "Explain what ping does and does not check",
            "Read TTL, RTT and loss percentage",
            "Select the parameters -n, -l, -f and -4/-6",
            "Interpret the lack of response without panicking"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "What does ping send?",
                "html": "<p><code>ping</code> sends an <strong>ICMP Echo Request</strong> message and waits for an <strong>Echo Reply</strong>. It measures the round-trip time (RTT), counts lost packets and shows the TTL of the response. It does not open a TCP connection, does not check the port, and does not guarantee that the service is working.</p><p>In Windows, four packets are sent by default. <code>-n</code> changes their number, <code>-l</code> data size, <code>-f</code> sets the \"do not fragment\" flag, <code>-4</code>/<code>-6</code> forces the address family. <code>-t</code> pings endlessly — you stop it with <code>Ctrl+C</code>.</p>"
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "ping -n 5 192.168.1.1",
                        "out": "Testing 192.168.1.1 with 32 bytes of data:\nResponse from 192.168.1.1: bytes=32 time=2ms TTL=64\nResponse from 192.168.1.1: bytes=32 time=1ms TTL=64\nResponse from 192.168.1.1: bytes=32 time=2ms TTL=64\nResponse from 192.168.1.1: bytes=32 time=1ms TTL=64\nResponse from 192.168.1.1: bytes=32 time=2ms TTL=64\n\nPing statistics for 192.168.1.1:\n    Packets: Sent = 5, Received = 5, Lost = 0 (0% loss),"
                    },
                    {
                        "cmd": "ping -n 4 8.8.8.8",
                        "out": "Study 8.8.8.8 with 32 bytes of data:\nResponse from 8.8.8.8: bytes=32 time=14ms TTL=117\nReply from 8.8.8.8: bytes=32 time=13ms TTL=117\nResponse from 8.8.8.8: bytes=32 time=14ms TTL=117\nReply from 8.8.8.8: bytes=32 time=13ms TTL=117\n\nPing statistics for 8.8.8.8:\n    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),"
                    },
                    {
                        "cmd": "ping -f -l 1472 8.8.8.8",
                        "out": "Study 8.8.8.8 with 1472 bytes of data:\nReply from 8.8.8.8: bytes=1472 time=15ms TTL=117\nReply from 8.8.8.8: bytes=1472 time=15ms TTL=117\nReply from 8.8.8.8: bytes=1472 time=15ms TTL=117\nReply from 8.8.8.8: bytes=1472 time=15ms TTL=117"
                    }
                ],
                "note": "TTL 64 for the gateway means it did not go through any router. TTL 117 for 8.8.8.8 suggests several hops (starting at 128 or 255, depending on the system). Size 1472 + 28 bytes of headers = 1500, typical Ethernet MTU."
            },
            {
                "kind": "table",
                "title": "How to read replies",
                "head": [
                    "Message",
                    "Meaning",
                    "What's next"
                ],
                "rows": [
                    [
                        "Reply from ... time=...",
                        "Host responds; RTT in milliseconds",
                        "Compare with other targets"
                    ],
                    [
                        "The request timed out",
                        "No response in time",
                        "Possible ICMP filter, bad route or failure"
                    ],
                    [
                        "Destination host unreachable",
                        "The router doesn't know the way",
                        "Check gate and route"
                    ],
                    [
                        "The host could not be found",
                        "Name error, not connection error",
                        "This is a DNS problem"
                    ],
                    [
                        "Package requires fragmentation…",
                        "Too big a package for DF",
                        "Decrease -l or check MTU"
                    ],
                    [
                        "Reply from another address",
                        "NAT, load balancer or redirection",
                        "Check if the address belongs to a service"
                    ]
                ]
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "No ping does not mean \"the host is dead\"",
                "html": "<p>Many servers and firewalls intentionally block ICMP. The website may be working but the ping may not respond. Conversely: the host responds to the ping, but the service on port 443 is disabled. Ping only checks Layer 3 and only when someone wants to respond.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: gateway responds, internet does not",
                "os": "cmd",
                "intro": "<p>Wi-Fi is connected. <code>ping 192.168.1.1</code> is working, but <code>ping 8.8.8.8</code> is not responding. What does this mean and how to confirm the diagnosis?</p>",
                "steps": [
                    "Gateway ping confirms layer 1-2 and local addressing. The problem is further than the router.",
                    "Check the second public address: <code>ping 1.1.1.1</code>. If both public addresses are silent and the gateway responds, suspicion falls on the router's WAN or ISP.",
                    "Check if the problem affects the names: <code>nslookup example.com</code>. If DNS responds but IP ping doesn't, it's not DNS.",
                    "Look into the router: WAN status, public address, connection mode. If WAN is down, the terminal will not repair internet access.",
                    "Compare with a phone on the same network. If the phone also does not have Internet, the fault lies with the router/ISP, not the laptop."
                ],
                "outro": "<p><strong>Conclusion:</strong> Gateway ping + public IP ping + DNS are three independent tests. Only their combination indicates whether the problem is local or on the supplier's side.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know that ping uses ICMP, not TCP.",
                    "I can read TTL and RTT.",
                    "I understand that ICMP blocking is normal.",
                    "I can use -l and -f for the MTU test."
                ]
            }
        ]
    },
    {
        "id": "m03-l2",
        "module": "m03",
        "title": "tracert and pathping",
        "summary": "Packet route, hops and loss on a specific link.",
        "lead": "ping says \"if\". tracert says \"which way\". pathping says \"where packets get lost along the way\". These are three different questions and three different tools.",
        "level": "core",
        "minutes": 15,
        "objectives": [
            "Explain TTL mechanism in traceroute",
            "Read the route and recognize the stars",
            "Use pathping to analyze loss",
            "Distinguish between a local problem and an ISP problem"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "The TTL trick",
                "html": "<p>Every IP packet has a <strong>TTL</strong> (Time To Live) field. The router that processes them reduces the TTL by 1. When the TTL drops to zero, the router discards the packet and sends back an ICMP \"Time Exceeded\" message.</p><p><code>tracert</code> uses this intentionally: it sends the packet with TTL=1, then TTL=2, TTL=3... The first router responds with \"time exceeded\", the second — with TTL=2, the third — with TTL=3. This is how we discover subsequent leaps. Each hop is tried three times, so you see three times.</p>"
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "tracert -d example.com",
                        "out": "Tracking route to example.com [93.184.216.34]\nfor a maximum of 30 hops:\n\n  1     2 ms     1 ms     1 ms  192.168.1.1\n  2     9 ms     8 ms     9 ms  10.0.0.1\n  3 * * * The request timed out.\n  4    12 ms    11 ms    12 ms  83.16.4.1\n  5    13 ms    12 ms    13 ms  93.184.216.34\n\nTracking complete."
                    },
                    {
                        "cmd": "pathping -n example.com",
                        "out": "Trace a route to 93.184.216.34 for up to 30 hops:\n  0  192.168.1.42\n  1  192.168.1.1\n  2  10.0.0.1\n  3  83.16.4.1\n  4  93.184.216.34\n\nCalculating statistics for 250 seconds...\n            Source to here This node/link\nRTT Skip Lost/Sent = Pct Lost/Sent = Pct Address\n  0      0ms     0/ 100 =  0%     0/ 100 =  0%  192.168.1.42\n  1      1ms     0/ 100 =  0%     0/ 100 =  0%  192.168.1.1\n  2      9ms     0/ 100 =  0%     0/ 100 =  0%  10.0.0.1\n  3     12ms     1/ 100 =  1%     1/ 100 =  1%  83.16.4.1\n  4     13ms     1/ 100 =  1%     0/ 100 =  0%  93.184.216.34"
                    }
                ],
                "note": "Asterisks in tracert indicate no ICMP response from the router in question — not always a failure. pathping shows whether the loss occurs on a specific link and whether it persists."
            },
            {
                "kind": "table",
                "title": "What each result means",
                "head": [
                    "Symptom",
                    "Possible cause",
                    "Verification"
                ],
                "rows": [
                    [
                        "All star skips",
                        "ICMP blocked or route missing",
                        "gateway ping, public IP ping"
                    ],
                    [
                        "Stars only on middle skip",
                        "The router does not respond to ICMP, but allows traffic",
                        "pathping / ping the end target"
                    ],
                    [
                        "Growing times are only at the end",
                        "Target server loaded",
                        "Test another port/service"
                    ],
                    [
                        "Loss from a specific hop and beyond",
                        "Problem on this link",
                        "pathping, reporting to ISP"
                    ],
                    [
                        "The route changes every time you start it",
                        "Load balancing / ECMP",
                        "Several measurements, not one"
                    ],
                    [
                        "First hop is the public address",
                        "No NAT or other link",
                        "Check ipconfig and VPN"
                    ]
                ]
            },
            {
                "kind": "callout",
                "tone": "info",
                "title": "tracert is a photograph, not a film",
                "html": "<p>Each packet can take a different route. The tracert result shows one of the possible paths at a given time. Routers can also prioritize or block ICMP. Use <code>pathping</code> or multiple runs of <code>tracert</code> rather than a single pass to measure loss.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: a site is slow only from home",
                "os": "cmd",
                "intro": "<p>The company website opens quickly from the phone in LTE, but it takes a dozen or so seconds to load from home Wi-Fi. How to determine if the problem is at home or on the road?</p>",
                "steps": [
                    "Time to gate: <code>ping -n 10 192.168.1.1</code>. A high RTT here already indicates a problem with Wi-Fi or the local router.",
                    "Check route: <code>tracert -d example.org</code>. Note down which hop the times increase dramatically.",
                    "Run <code>pathping -n example.org</code>. Look for the first hop from which the loss or RTT remains high.",
                    "Compare with another target: <code>tracert -d 1.1.1.1</code>. If all targets have a high first hop, the problem is local. If only a corporate website — on the server side or the route to it.",
                    "Repeat the test on a cable or another Wi-Fi band. This eliminates radio as a variable."
                ],
                "outro": "<p><strong>Conclusion:</strong> \"slow\" needs to be converted to a number. The first hop with a high RTT or loss indicates the location responsible for the problem. Only then is it worth reporting the failure — with a specific address and measurement.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I understand how TTL allows you to discover more routers.",
                    "I know that an asterisk does not always mean a failure.",
                    "I can identify the first hop loss in pathping.",
                    "I can distinguish a local problem from a problem on the ISP side."
                ]
            }
        ]
    },
    {
        "id": "m03-l3",
        "module": "m03",
        "title": "DNS in practice: nslookup and Resolve-DnsName",
        "summary": "Queries, servers, record types and three different errors.",
        "lead": "When the \"internet is down\", very often it works perfectly — just the name has not been resolved. Learn to separate a connectivity failure from a DNS failure.",
        "level": "core",
        "minutes": 15,
        "objectives": [
            "Send a query to a specific DNS server",
            "Read the authoritative and non-authoritative response",
            "Distinguish between NXDOMAIN, SERVFAIL and timeout",
            "Clear and check local DNS cache"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Two sides of a conversation",
                "html": "<p><code>nslookup</code> has two modes: interactive and one-time. In one-time mode, you provide a name and optionally a server: <code>nslookup example.com 1.1.1.1</code>. The first query goes to the indicated resolver, and not to the one from the card configuration — this is crucial for diagnosis.</p><p>The \"non-authoritative\" response means that the server knows the result from the cache, and not directly from the authoritative server for the zone. It's normal. \"Authoritative\" appears when you query the server responsible for the domain.</p>"
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "nslookup example.com",
                        "out": "Server: UnKnown\nAddress:  192.168.1.1\n\nNon-authoritative answer:\nName: example.com\nAddresses:  2606:2800:220:1:248:1893:25c8:1946\n            93.184.216.34"
                    },
                    {
                        "cmd": "nslookup -type=mx example.com 1.1.1.1",
                        "out": "Server: one.one.one.one\nAddress:  1.1.1.1\n\nexample.com     MX preference = 0, mail exchanger = mail.example.com"
                    },
                    {
                        "cmd": "nslookup nieistnieje.example.com",
                        "out": "Server: UnKnown\nAddress:  192.168.1.1\n\n*** UnKnown cannot find non-existent domain"
                    }
                ],
                "note": "The first test uses DNS from the router. The second one forces Cloudflare. If the first one fails and the second one works, the problem is in the local resolver or card configuration."
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Resolve-DnsName example.com -Type A -Server 1.1.1.1",
                        "out": "Name                                           Type   TTL   Section    IPAddress\n----                                           ----   ---   -------    ---------\nexample.com                                    A      3600  Answer     93.184.216.34"
                    },
                    {
                        "cmd": "Get-DnsClientCache | Where-Object Entry -Like \"*example*\"",
                        "out": "Entry         RecordName    RecordType  Status  Section  TimeToLive  DataLength Data\n-----         ----------    ----------  ------  -------  ----------  ---------- ----\nexample.com   example.com   A           Success Answer   3600        4          93.184.216.34"
                    }
                ],
                "note": "Resolve-DnsName returns objects — you can filter by type and server. Get-DnsClientCache shows what Windows already knows. If there is an old address in the cache, clear it before testing again."
            },
            {
                "kind": "table",
                "title": "Three failures that look similar",
                "head": [
                    "Result",
                    "Meaning",
                    "Typical cause"
                ],
                "rows": [
                    [
                        "NXDOMAIN / Non-existent domain",
                        "The domain does not exist in DNS",
                        "Typo, expired domain, wrong zone"
                    ],
                    [
                        "SERVFAIL",
                        "The server cannot respond",
                        "DNSSEC failure, congestion, bad delegation"
                    ],
                    [
                        "Timeout / no response",
                        "We couldn't reach the DNS server",
                        "Firewall, bad route, unavailable resolver"
                    ],
                    [
                        "Response from another IP",
                        "The record has been changed or cached",
                        "Propagation, TTL, split-horizon DNS"
                    ],
                    [
                        "IPv6 only response",
                        "No A record, it's AAAA",
                        "Incomplete zone configuration"
                    ]
                ],
                "note": "NXDOMAIN is the server response. Timeout is no response. This is a fundamental difference — the former refers to data, the latter to connectivity."
            },
            {
                "kind": "callout",
                "tone": "tip",
                "title": "Always compare two resolvers",
                "html": "<p>One query to the default DNS is not enough. Also check the public resolver (1.1.1.1 or 8.8.8.8). If the results differ, you have a cache or local DNS problem. If both are silent, check connectivity to port 53.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: a site works on LTE but not on Wi-Fi",
                "os": "cmd",
                "intro": "<p>The <code>client.example</code> page opens from the phone in LTE, but on home Wi-Fi the browser shows an error. Ping to 1.1.1.1 works. How do I confirm it's DNS?</p>",
                "steps": [
                    "Check the name with the default resolver: <code>nslookup client.example</code>. Note the server address and type of error.",
                    "Retry the query with public DNS: <code>nslookup client.example 1.1.1.1</code>. If it works, the problem is in the local DNS (router, Pi-hole, corporate resolver).",
                    "Check if the old entry is in the cache: <code>ipconfig /displaydns | findstr /i \"client.example\"</code>. If there is, clear: <code>ipconfig /flushdns</code>.",
                    "Check the DNS configuration of the card: <code>Get-DnsClientServerAddress -AddressFamily IPv4</code>. Make sure there is no manually entered disabled server.",
                    "If your router is acting as DNS, log in and check for an entry for \"static DNS\" or parental lock."
                ],
                "outro": "<p><strong>Conclusion:</strong> LTE and Wi-Fi use different resolvers. Comparing the answers is the fastest test. Only then change the DNS on the card or router — and remember that changing DNS will not fix the missing route.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can send a query to the selected DNS server.",
                    "I distinguish between NXDOMAIN, SERVFAIL and timeout.",
                    "I know what a non-authoritative answer is.",
                    "I can check and clear the DNS cache in Windows."
                ]
            }
        ]
    },
    {
        "id": "m03-l4",
        "module": "m03",
        "title": "ARP and neighbor table",
        "summary": "How IP finds MAC in the local network and what reveals a conflict.",
        "lead": "In the same subnet, packets are not sent \"to the IP address\". They are sent to the MAC address. ARP is a bridge between the two — and a frequent witness to failures.",
        "level": "core",
        "minutes": 13,
        "objectives": [
            "Explain the role of ARP in a local network",
            "Read the ARP table and neighbor states",
            "Recognize IP address conflict",
            "Know when ARP can be used for an attack"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "An IP address is not enough on the local wire",
                "html": "<p>When a computer wants to send a packet to another device on the same subnet, it needs the MAC address of the destination card. If it doesn't know it, it sends <strong>broadcast ARP</strong>: \"Who has the address 192.168.1.1? Enter your MAC.\" The owner responds, and the result goes into the ARP table for several minutes.</p><p>When the target is outside the subnet, the computer does not ask for the target's MAC — it asks for the <strong>gateway</strong>'s MAC. Therefore, a damaged ARP entry for the gateway can cut off the entire Internet, despite the correct IP address.</p>"
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "arp -a",
                        "out": "Interface: 192.168.1.42 --- 0xe\n  Internet Address Physical Address Type\n  192.168.1.1 a4-2b-8c-11-02-31 dynamic\n  192.168.1.20 3c-58-c2-1a-7b-90 dynamic\n  192.168.1.255 ff-ff-ff-ff-ff-ff static\n  224.0.0.22 01-00-5e-00-00-16 static\n  239.255.255.250 01-00-5e-7f-ff-fa static"
                    }
                ],
                "note": "Dynamic entries expire. Static/multicast entries are permanent. The broadcast address ends in ff-ff-ff-ff-ff-ff. If two different IPs have the same MAC, it may be a conflict or an intentional configuration (e.g. load balancer)."
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Get-NetNeighbor -InterfaceAlias \"Wi-Fi\" -AddressFamily IPv4 | Format-Table IPAddress, LinkLayerAddress, State -AutoSize",
                        "out": "IPAddress     LinkLayerAddress  State\n---------     ----------------  -----\n192.168.1.1   A4-2B-8C-11-02-31 Reachable\n192.168.1.20  3C-58-C2-1A-7B-90 Stale\n192.168.1.30  00-1A-2B-3C-4D-5E Incomplete\n224.0.0.22    01-00-5E-00-00-16 Permanent"
                    }
                ],
                "note": "Reachable = newly confirmed. Constantly = the entry exists but needs to be refreshed. Incomplete = ARP asked, no one answered. Permanent = static or multicast entry."
            },
            {
                "kind": "table",
                "title": "Neighbor states in Windows",
                "head": [
                    "Condition",
                    "Meaning",
                    "What to do"
                ],
                "rows": [
                    [
                        "Reachable",
                        "MAC confirmed recently",
                        "Nothing — it works"
                    ],
                    [
                        "Constantly",
                        "The entry has expired but is in use",
                        "The system will refresh on the next packet"
                    ],
                    [
                        "Delay / Probe",
                        "Confirming",
                        "A moment of patience"
                    ],
                    [
                        "Incomplete",
                        "No ARP response",
                        "Check if the host is alive and in the same subnet"
                    ],
                    [
                        "Permanent",
                        "Static entry",
                        "Check if it is out of date"
                    ],
                    [
                        "Unreachable",
                        "Host unreachable",
                        "The gateway or host rejects the traffic"
                    ]
                ]
            },
            {
                "kind": "callout",
                "tone": "danger",
                "title": "ARP has no authentication",
                "html": "<p>Anyone on the local network can respond to an ARP request. The attacker can impersonate the gateway (ARP spoofing) and intercept traffic. At home it is a rarity, in a company — a real risk. Protection includes port isolation, dynamic ARP inspection on switches and traffic encryption (HTTPS, VPN).</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: two devices with the same IP address",
                "os": "powershell",
                "intro": "<p>After adding a new IP camera, ping to 192.168.1.50 sometimes works, sometimes not. How to confirm an address conflict?</p>",
                "steps": [
                    "Clear the ARP table: <code>Remove-NetNeighbor -IPAddress 192.168.1.50 -Confirm:$false</code>, then trigger traffic: <code>ping 192.168.1.50</code>.",
                    "Check neighbor: <code>Get-NetNeighbor -IPAddress 192.168.1.50</code>. Save MAC.",
                    "Repeat the ping several times and read the MAC again. If the MAC address changes, the two devices respond to the same IP.",
                    "Go to the router and check the DHCP leases. See which device has 192.168.1.50 permanently and which got it dynamically.",
                    "Resolve the conflict: change the camera's static address outside the DHCP pool or reserve an address in the router. Don't leave two devices with the same IP."
                ],
                "outro": "<p><strong>Conclusion:</strong> ARP shows the truth about layer 2. If the MAC of the response changes, there is no point in looking for the problem in DNS. This is an address conflict or a second device impersonating the same address.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know that ARP only works within one subnet.",
                    "I can read the gateway MAC from the ARP table.",
                    "I recognize the Incomplete status and know what it means.",
                    "I know why ARP is susceptible to spoofing."
                ]
            }
        ]
    }
]);
    NQ.dataLang = 'pl';
})(window.NETQUEST);
