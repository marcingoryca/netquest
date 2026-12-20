/* NetQuest — moduł 06 (EN) */
(function (NQ) {
    'use strict';

    NQ.dataLang = 'en';
    NQ.addLessons([
    {
        "id": "m06-l1",
        "module": "m06",
        "title": "DHCP step by step",
        "summary": "DORA, lease and four reasons why there is no address.",
        "lead": "DHCP looks like magic: you plug in a cable and you have an address. It's actually a short, four-step conversation. When this fails, it is worth knowing at what stage the other party is silent.",
        "level": "core",
        "minutes": 14,
        "objectives": [
            "Explain the four steps of DORA",
            "Read the lease time and DHCP options",
            "Recognize APIPA and the second DHCP server",
            "Schedule an address reservation for the device"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Four messages, one lease",
                "html": "<p><strong>DORA</strong> stands for Discover, Offer, Request, Ack. The client doesn't know its address, so it sends a <strong>DHCP Discover</strong> broadcast from 0.0.0.0 to 255.255.255.255. The server responds <strong>Offer</strong> with an address proposal. The client sends a <strong>Request</strong>, accepting the proposal, and the server confirms <strong>Ack</strong> and starts the lease.</p><p>The lease has an expiration time. Halfway through (T1), the client tries to renew it with the same server. After 87.5% (T2) it broadcasts the request to any server. If no one responds completely, the address is lost and APIPA appears. This is a normal mechanism, not a bug.</p>"
            },
            {
                "kind": "table",
                "title": "Options that the server sends with the address",
                "head": [
                    "Option",
                    "Meaning",
                    "Symptom on error"
                ],
                "rows": [
                    [
                        "1 — subnet mask",
                        "Local network boundary",
                        "No communication with neighbors"
                    ],
                    [
                        "3 — router",
                        "Default gateway",
                        "Works locally, no internet"
                    ],
                    [
                        "6 — DNS servers",
                        "Name resolvers",
                        "Ping to IP works, name does not work"
                    ],
                    [
                        "15 — domain suffix",
                        "Search domain",
                        "Short names do not resolve"
                    ],
                    [
                        "51 — lease time",
                        "How long the address is valid",
                        "Too short = frequent changes"
                    ],
                    [
                        "54 — Server ID",
                        "Which DHCP responded",
                        "The second router in the network"
                    ],
                    [
                        "119 — Search domain",
                        "Suffix list",
                        "Internal naming problems"
                    ]
                ]
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Get-NetIPInterface -InterfaceAlias \"Wi-Fi\" | Format-List InterfaceAlias, Dhcp, ConnectionState",
                        "out": "InterfaceAlias   : Wi-Fi\nDhcp             : Enabled\nConnectionState  : Connected"
                    },
                    {
                        "cmd": "ipconfig /all | findstr /i \"Lease DHCP DNS\"",
                        "out": "   DHCP enabled . . . . . . . . . . . : Yes\n   Lease obtained. . . . . . . . . : 10 Dec 2026 08:14:22\n   Lease expires . . . . . . . . . : 11 Dec 2026 08:14:22\n   DHCP Server . . . . . . . . . . . . : 192.168.1.1\n   DNS servers . . . . . . . . . . . . : 192.168.1.1\n                                        1.1.1.1"
                    }
                ],
                "note": "If \"Dhcp\" is disabled, the address is static or manually configured. Then ipconfig /renew will not change anything."
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "Two DHCP servers in one network",
                "html": "<p>A second router connected via LAN (not WAN) can distribute its own addresses. The computer then gets a gateway leading to the wrong device. Symptom: Internet works randomly, depends on which DHCP responded first. Solution: disable DHCP on one of the routers or use bridge mode.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: new laptop does not receive an address",
                "os": "cmd",
                "intro": "<p>The new laptop in the office has the address 169.254.33.12, even though other computers are working. How to narrow down the problem to DHCP?</p>",
                "steps": [
                    "Confirm APIPA: <code>ipconfig /all</code>. The lack of a DHCP gateway and server at the address 169.254 is a sign of a DHCP problem.",
                    "Check that the cable/Wi-Fi is connecting to the correct network. A guest network or VLAN without DHCP gives the same symptom.",
                    "Run <code>ipconfig /release</code> and <code>ipconfig /renew</code> as administrator. Observe if any DHCP server appears.",
                    "Check if the card has a static address: <code>Get-NetIPInterface -Dhcp Disabled</code>. If so, enable DHCP.",
                    "If other devices work but this laptop doesn't, check your router's MAC filter or lease limit. If all of them do not work, restart the DHCP service on the router."
                ],
                "outro": "<p><strong>Conclusion:</strong> APIPA indicates a lack of DHCP response, not \"bad internet\". First, determine whether the problem is affecting one client or the entire network — these are completely different fix paths.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know the four steps of DORA.",
                    "I know when a customer renews their lease.",
                    "I recognize options 1, 3 and 6.",
                    "I know how to detect a second DHCP server."
                ]
            }
        ]
    },
    {
        "id": "m06-l2",
        "module": "m06",
        "title": "Public, private, NAT and CGNAT",
        "summary": "Why your local network address is not your internet address.",
        "lead": "A router doesn't just direct traffic — it translates addresses. NAT allowed IPv4 to survive, but introduced its own classes of problems. Understand when you're behind one NAT and when you're behind two.",
        "level": "core",
        "minutes": 15,
        "objectives": [
            "Distinguish between private, public and CGNAT addresses",
            "Explain how NAT/PAT works",
            "Check your public IP address",
            "Recognize the symptoms of CGNAT"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Two worlds of addresses",
                "html": "<p>At home, the computer has a private address, e.g. <code>192.168.1.42</code>. This address is not routed on the Internet. The router replaces it with its public address and stores the translation in the NAT table. The response returns to the router, which directs it to the appropriate computer based on the source port.</p><p>This is <strong>PAT</strong> (Port Address Translation), commonly called NAT. One public address can handle hundreds of connections because it gives each one a different source port. When your carrier also uses NAT (CGNAT), there is another layer of translation between your router and the Internet — and then port forwarding stops working.</p>"
            },
            {
                "kind": "table",
                "title": "Three types of addresses",
                "head": [
                    "Type",
                    "Range",
                    "Routing on the Internet"
                ],
                "rows": [
                    [
                        "Private",
                        "10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16",
                        "No — only locally"
                    ],
                    [
                        "Public",
                        "The rest, assigned by the operator",
                        "Yes"
                    ],
                    [
                        "CGNAT",
                        "100.64.0.0/10",
                        "No — the operator translates to public"
                    ],
                    [
                        "Link-local",
                        "169.254.0.0/16",
                        "No — APIPA"
                    ],
                    [
                        "Loopback",
                        "127.0.0.0/8",
                        "No — localhost only"
                    ],
                    [
                        "Documentary",
                        "192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24",
                        "No — examples and tests"
                    ]
                ],
                "note": "100.64.0.0/10 is not an RFC 1918 private scope, but a shared operator space. Many ISPs use it for CGNAT."
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "ipconfig | findstr /i \"IPv4\"",
                        "out": "   IPv4 address. . . . . . . . . . . . . :192.168.1.42"
                    },
                    {
                        "cmd": "curl.exe -s https://api.ipify.org",
                        "out": "203.0.113.45"
                    }
                ],
                "note": "The first address is your local address. The second is the address that the server sees on the Internet. If they differ, NAT works. It's normal."
            },
            {
                "kind": "prose",
                "title": "How to detect CGNAT",
                "html": "<p>Compare the WAN address on the router with the address seen on the Internet. If the router has a public address equal to that of <code>api.ipify.org</code>, you are behind a single NAT. If the router has an address in the range 100.64.0.0/10, 10.x, 172.16–31.x or 192.168.x, and the Internet sees another public one — you are behind at least two NATs.</p><p>Second signal: port forwarding does not work despite the correct rules, and the service responds locally. Third: the public address changes frequently or is shared. In CGNAT you don't have your own public address, so you can't open a port without the help of your operator.</p>"
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "NAT is not a firewall",
                "html": "<p>NAT makes access difficult from the outside because there is no port mapping — but it does not analyze traffic and does not protect against attacks from inside the network. Don't use it as a replacement for a firewall. Port forwarding opens a specific service and it must be secure.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: server at home inaccessible from outside",
                "os": "cmd",
                "intro": "<p>You have set port 8080 forwarding on your router to 192.168.1.50, the service works locally, but no one connects from outside. How to check if it's CGNAT?</p>",
                "steps": [
                    "Check the public address from your home network: <code>curl.exe -s https://api.ipify.org</code>. Save the result.",
                    "Log in to the router and read the WAN address. If it is 100.64.x.x, 10.x or 192.168.x — the operator uses CGNAT or double NAT.",
                    "Compare addresses. Different public addresses mean traffic goes through an additional translation that you don't have a rule on.",
                    "Check redirection from another network (e.g. LTE phone, without Wi-Fi). A test from the same network may work thanks to hairpin NAT and falsely suggest success.",
                    "If it's CGNAT: ask your carrier for a public IP address, use IPv6, VPN or a cloud server with a tunnel. Port forwarding on the router will not help."
                ],
                "outro": "<p><strong>Conclusion:</strong> Port forwarding requires that you control the public address to which traffic arrives. In CGNAT this control rests with the operator. First establish the topology, then configure the rules.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know the private scopes of RFC 1918.",
                    "I understand how PAT distinguishes connections by port.",
                    "I can check the public IP address.",
                    "I recognize CGNAT by its WAN address and symptoms."
                ]
            }
        ]
    },
    {
        "id": "m06-l3",
        "module": "m06",
        "title": "Port forwarding without errors",
        "summary": "Rule, reservation, firewall and external test.",
        "lead": "Port forwarding is one of those things that \"almost works\". Success requires consistency at four levels: service, host, router, and carrier.",
        "level": "core",
        "minutes": 16,
        "objectives": [
            "Design a secure redirection rule",
            "Reserve an address for an internal server",
            "Test external access",
            "Avoid exposing unsafe services"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Four conditions that must be met",
                "html": "<p>Port forwarding only works if <strong>all</strong> of the following are true:</p><ul><li><strong>The service is listening</strong> on the correct interface and port — not just 127.0.0.1. </li><li><strong>The host has a static address</strong> on the local network: DHCP reservation or static address.</li><li><strong>Router redirects</strong> the external port to this address and the internal port.</li><li><strong>The host</strong>'s (and possibly router's) firewall allows the traffic. </li></ul><p>Additionally, you must have a public address and not be behind CGNAT. Testing from the same network can be misleading because many routers support hairpin NAT — the connection to your own public IP returns to the LAN bypassing the operator's rules.</p>"
            },
            {
                "kind": "table",
                "title": "Sample rules — and their risks",
                "head": [
                    "Service",
                    "Port",
                    "Risk",
                    "Recommendation"
                ],
                "rows": [
                    [
                        "Minecraft",
                        "25565/TCP",
                        "Medium — Public Game",
                        "Updates, whitelist, limits"
                    ],
                    [
                        "HTTP/HTTPS",
                        "80/443",
                        "Medium — depends on the application",
                        "Reverse proxy, WAF, updates"
                    ],
                    [
                        "SSH",
                        "22/TCP",
                        "High — brute force tests",
                        "Keys, fail2ban, VPN instead of public port"
                    ],
                    [
                        "RDP",
                        "3389/TCP",
                        "Very high",
                        "Don't expose. Use a VPN or RD gateway"
                    ],
                    [
                        "SMB",
                        "445/TCP",
                        "Critical",
                        "Never post it on the internet"
                    ],
                    [
                        "IP camera",
                        "554/8000",
                        "High — Default passwords",
                        "VPN, isolated VLAN, password change"
                    ],
                    [
                        "File server",
                        "21/22",
                        "High",
                        "SFTP with keys, IP restriction"
                    ]
                ],
                "note": "Principle of minimum exposure: open only what really needs to be public, and only for addresses you need, if your router allows it."
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Get-NetTCPConnection -LocalPort 8080 -State Listen | Format-List LocalAddress, LocalPort, OwningProcess",
                        "out": "LocalAddress  : 0.0.0.0\nLocalPort     : 8080\nOwningProcess : 14320"
                    },
                    {
                        "cmd": "Test-NetConnection 192.168.1.50 -Port 8080 -InformationLevel Quiet",
                        "out": "True"
                    },
                    {
                        "cmd": "curl.exe -s -o NUL -w \"%{http_code}\" http://203.0.113.45:8080",
                        "out": "000"
                    }
                ],
                "note": "The first two tests are local and pass. The third one — from the public address — returns 000, i.e. no connection. This is not evidence of the router's fault: it could be CGNAT, the firewall, or a bad public address."
            },
            {
                "kind": "callout",
                "tone": "danger",
                "title": "UPnP: convenient but risky",
                "html": "<p>UPnP allows applications to open ports on the router themselves. This is convenient for gaming, but any program on the network can take advantage of it — even malicious ones. If you don't need it, turn off UPnP. If you need to, open ports manually and monitor what is exposed.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: 443 redirect does not work",
                "os": "powershell",
                "intro": "<p>You have a web server on 192.168.1.10:443. The router has a rule 443 → 192.168.1.10:443. Locally HTTPS works, externally it doesn't. Go through the checklist.</p>",
                "steps": [
                    "Check listener: <code>Get-NetTCPConnection -LocalPort 443 -State Listen</code>. The address must be 0.0.0.0 or a LAN address, not 127.0.0.1.",
                    "Check the host's firewall: <code>Get-NetFirewallRule -Direction Inbound -Enabled True | Where-Object DisplayName -Like \"*443*\"</code>. Make sure the rule applies to the correct network profile.",
                    "Check the DHCP reservation: the address 192.168.1.10 must be static. Otherwise, after restarting, the server will get a different address and the rule will point to nothing.",
                    "Check the WAN address of the router and compare it with <code>curl.exe -s https://api.ipify.org</code>. If they differ, you are behind CGNAT or second NAT.",
                    "Test from outside (LTE, other Wi-Fi): <code>Test-NetConnection your-public-address -Port 443</code>. If it works locally but not externally, the problem is with the router/operator, not the server.",
                    "Check if your operator is not blocking port 80/443. Some people do this by default."
                ],
                "outro": "<p><strong>Conclusion:</strong> redirection is a string. The weakest link determines the whole. Test from the service up — listener, host, router, operator — and don't change several things at once.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know that the service must listen on 0.0.0.0 or the LAN address.",
                    "I understand the need to reserve DHCP for the server.",
                    "I'm testing redirection from another network.",
                    "I do not expose RDP, SMB or cameras without additional protection."
                ]
            }
        ]
    },
    {
        "id": "m06-l4",
        "module": "m06",
        "title": "Double NAT and address conflicts",
        "summary": "Two routers, two subnets and one shortcut.",
        "lead": "Two routers connected \"as is\" are the most common cause of strange failures at home. The symptoms look random until you see two layers of NAT and two DHCP pools.",
        "level": "core",
        "minutes": 14,
        "objectives": [
            "Recognize double NAT by route and addresses",
            "Select between Router, AP and Bridge mode",
            "Fix subnet conflict",
            "Design a clean home topology"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Two layers of translation",
                "html": "<p>Do you connect the second router with a cable to the LAN of the first one, and its WAN port to the Internet? Then two private subnets are created. The computer behind the second router has the address 192.168.1.x, the second router has WAN 192.168.0.x, and the first router only sees the second one. Each packet is translated twice.</p><p>Effects: port forwarding on the second router does not work from the outside because the first router does not know about the second subnet. VPNs, games and cameras may fail. The solution is a bridge/AP (one subnet) or a conscious configuration with redirection on both routers.</p>"
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "tracert -d -h 5 8.8.8.8",
                        "out": "Trace a route to 8.8.8.8 for up to 5 hops:\n\n  1     1 ms     1 ms     1 ms  192.168.1.1\n  2     2 ms     2 ms     2 ms  192.168.0.1\n  3    10 ms     9 ms    10 ms  10.0.0.1\n  4    14 ms    13 ms    14 ms  8.8.8.8\n\nTracking complete."
                    },
                    {
                        "cmd": "ipconfig | findstr /i \"IPv4 Gateway\"",
                        "out": "   IPv4 address. . . . . . . . . . . . . :192.168.1.42\n   Default gateway. . . . . . . . . . . : 192.168.1.1"
                    }
                ],
                "note": "Two private addresses in a row (192.168.1.1, then 192.168.0.1) are a classic double NAT signature. In a normal home network, the first public hop usually occurs after the ISP's gateway."
            },
            {
                "kind": "table",
                "title": "Three second router modes",
                "head": [
                    "Mode",
                    "How to connect",
                    "When to use"
                ],
                "rows": [
                    [
                        "Router (NAT)",
                        "WAN of the second → LAN of the first",
                        "Network isolation, but double NAT"
                    ],
                    [
                        "Access Point (AP)",
                        "LAN of the second → LAN of the first",
                        "One network, Wi-Fi without double NAT"
                    ],
                    [
                        "Bridge",
                        "LAN of the second → LAN of the first",
                        "Second router as switch + AP"
                    ],
                    [
                        "DMZ host",
                        "WAN of the second → LAN of the first",
                        "NAT bypass on the first router (risky)"
                    ]
                ],
                "note": "In AP mode, disable DHCP on the second router and set it to an address outside the DHCP pool of the first one. Otherwise you will still have two DHCP servers."
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "Subnet conflict is not just about double NAT",
                "html": "<p>If both routers use 192.168.1.0/24, their pools overlap. The second router may have WAN 192.168.1.x and LAN 192.168.1.x — then it doesn't know where one network ends and the other begins. Change the LAN subnet of the second router to a different one, e.g. 192.168.20.0/24, or connect it as an AP.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: The camera behind the second router is not available",
                "os": "cmd",
                "intro": "<p>The camera has the address 192.168.1.60 and is connected to the second router. Redirection on the second router points to the camera, but nothing works from the Internet. How to fix it?</p>",
                "steps": [
                    "Establish topology: <code>tracert -d 8.8.8.8</code> shows two private hops? It's double NAT.",
                    "Check the WAN address of the second router. If private (192.168.0.x), the first router has no route to 192.168.1.0/24.",
                    "Simplest solution: connect the second router as AP — LAN to LAN, disable DHCP, set the management address outside the pool. Everything goes back to one subnet.",
                    "If you need to keep a second router: add port forwarding to the second router's WAN address on the first router and port forwarding to the camera on the second router. That's two redirects and still fragile.",
                    "Alternative: place the camera on the first router's network or use a VPN. Do not expose the camera directly without changing the default password and updating."
                ],
                "outro": "<p><strong>Conclusion:</strong> before adding a rule, draw a topology. Two routers with NAT are two borders. The cleanest solution is one subnet and AP mode, not stacked redirections.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I recognize double NAT by the tracert and WAN address.",
                    "I know how to configure a second router as an AP.",
                    "I understand why overlapping subnets mess up routing.",
                    "I choose the topology before configuring port forwarding."
                ]
            }
        ]
    }
]);
    NQ.dataLang = 'pl';
})(window.NETQUEST);
