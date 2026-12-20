/* NetQuest — moduł 02 (EN) */
(function (NQ) {
    'use strict';

    NQ.dataLang = 'en';
    NQ.addLessons([
    {
        "id": "m02-l1",
        "module": "m02",
        "title": "ipconfig without secrets",
        "summary": "Full view of interfaces, DHCP lease, gateway and DNS.",
        "lead": "ipconfig is the first command that runs when there is a network problem. The problem is that most people only look at the IPv4 address and ignore the rest — and the answer is usually in the details.",
        "level": "core",
        "minutes": 14,
        "objectives": [
            "Read full output of ipconfig /all",
            "Resolve the DHCP lease and DNS server",
            "Clear and reload configuration",
            "Recognize the APIPA address and its causes"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "What ipconfig actually shows",
                "html": "<p><code>ipconfig</code> prints the configuration of network interfaces as seen by Windows. Without parameters, it shows only basic addresses. <code>/all</code> reveals everything: MAC address, card description, DHCP status, lease time, DNS servers and protocol details.</p><p>On a computer with Wi-Fi and Ethernet, you will see several sections. The active card has an IPv4 address and a gateway. A disconnected card may have a \"No operation\" entry and empty addresses. The loopback interface (<code>Loopback</code>) is 127.0.0.1 — this is normal.</p>"
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "ipconfig /all",
                        "out": "Windows IP configuration\n\n   Hostname . . . . . . . . . . . . : OFFICE-01\n   Primary DNS Suffix . . . . . . . : lan\n   Node type . . . . . . . . . . . . . : Hybrid\n   IP routing enabled . . . . . . . . : No\n   WINS proxy enabled. . . . . : No\n\nWireless network card Wireless LAN:\n\n   Description . . . . . . . . . . . . . . . : Intel(R) Wi-Fi 6 AX201 160MHz\n   Physical address. . . . . . . . . . . : 3C-58-C2-1A-7B-90\n   DHCP enabled . . . . . . . . . . . : Yes\n   Auto-configuration enabled. . . . . : Yes\n   IPv4 address. . . . . . . . . . . . . : 192.168.1.42(Preferred)\n   Subnet mask. . . . . . . . . . . :255.255.255.0\n   Lease obtained. . . . . . . . . : 10 Dec 2026 08:14:22\n   Lease expires . . . . . . . . . : 11 Dec 2026 08:14:22\n   Default gateway. . . . . . . . . . . : 192.168.1.1\n   DHCP Server . . . . . . . . . . . . : 192.168.1.1\n   DNS servers . . . . . . . . . . . . : 192.168.1.1\n                                        1.1.1.1\n   NetBIOS over TCP/IP . . . . . . . : Enabled"
                    }
                ],
                "note": "A lease valid for 24 hours is not a mistake. The router renews it in the background, usually after half the time. It is important that the DHCP server and gateway are consistent."
            },
            {
                "kind": "table",
                "title": "What to look for in the result",
                "head": [
                    "Field",
                    "What does it mean",
                    "When the alarm"
                ],
                "rows": [
                    [
                        "Physical address",
                        "MAC of the network card",
                        "Two devices with the same MAC = conflict"
                    ],
                    [
                        "IPv4 address",
                        "The logical address of the interface",
                        "169.254.x.x = no DHCP"
                    ],
                    [
                        "Subnet mask",
                        "Local network boundary",
                        "Different than in the rest of the network = no connection with neighbors"
                    ],
                    [
                        "Default gateway",
                        "Output router",
                        "Empty = no exit from the subnet"
                    ],
                    [
                        "DHCP server",
                        "Who assigned the address",
                        "Other than gateway = possible second router"
                    ],
                    [
                        "DNS servers",
                        "Who solves names",
                        "Blank or invalid = names do not work"
                    ],
                    [
                        "Lease",
                        "Address validity time",
                        "No dates with DHCP = static address"
                    ]
                ]
            },
            {
                "kind": "prose",
                "title": "Flushing and renewing",
                "html": "<p>Windows maintains a DNS cache and a DHCP lease. Two commands solve most \"weird\" situations after changing your router or network:</p><ul><li><code>ipconfig /flushdns</code> — Removes DNS entries from the cache. Does not touch IP configuration.</li><li><code>ipconfig /release</code> and <code>ipconfig /renew</code> — Releases and reacquires the DHCP address. Requires administrator privileges.</li><li><code>ipconfig /displaydns</code> — Shows what the system remembers. Useful when an old DNS response \"sticks\" despite changes.</li></ul><p>Don't use <code>/release</code> on a computer you're connecting to remotely via Wi-Fi or VPN — you may lose your connection before you can type <code>/renew</code>.</p>"
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "169.254.x.x is not an \"emergency internet\" address",
                "html": "<p>When DHCP fails to respond, Windows assigns itself a link-local address in the range 169.254.0.0/16 (APIPA). Such an address allows you to talk to other devices in the same segment, but <strong>does not provide a gateway or Internet</strong>. Don't set it manually just to test it — it masks the real cause.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: address 169.254.18.7 and no internet",
                "os": "cmd",
                "intro": "<p>After returning to the office, the laptop received the address 169.254.18.7. Wi-Fi is connected but nothing works. What do you check one by one?</p>",
                "steps": [
                    "Confirm it's APIPA: <code>ipconfig /all</code> will show 169.254.x.x and no gateway. This is proof that DHCP did not respond.",
                    "Run the terminal as administrator and execute <code>ipconfig /release</code> and then <code>ipconfig /renew</code>. If you get the correct address 192.168.x.x, the problem was temporary.",
                    "If APIPA is still present, check that the router is working and that DHCP is enabled. Other devices on the network also have 169.254? This points to the router, not the laptop.",
                    "Check if the card does not have a manually entered static address with an incorrect mask. <code>Get-NetIPInterface -Dhcp Disabled</code> will show interfaces without DHCP.",
                    "Only at the end restart the DHCP Client service: <code>Restart-Service Dhcp</code> (as administrator)."
                ],
                "outro": "<p><strong>Conclusion:</strong> APIPA is not a disease, just a \"I didn't hear DHCP\" message. The treatment involves repairing the DHCP or connection to the router, rather than hard-typing the address.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can specify the gateway, DNS and DHCP server in the output of ipconfig /all.",
                    "I know when to use /flushdns and when to use /release and /renew.",
                    "I recognize APIPA and I know its cause.",
                    "I check the consistency of the mask and gateway before I start changing DNS."
                ]
            }
        ]
    },
    {
        "id": "m02-l2",
        "module": "m02",
        "title": "Adapters and configuration in PowerShell",
        "summary": "Get-NetAdapter, Get-NetIPConfiguration and conscious address change.",
        "lead": "PowerShell gives you access to the same data as ipconfig, but in the form of objects: you can filter, compare and automate. This is the difference between \"copy from the screen\" and \"count live\".",
        "level": "core",
        "minutes": 15,
        "objectives": [
            "List the adapters and their status",
            "Read full IP configuration with one command",
            "Change DNS servers and static address",
            "Safely return to DHCP"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Three commands that replace ipconfig",
                "html": "<p>You don't need to parse text in PowerShell. <code>Get-NetAdapter</code> shows tabs, <code>Get-NetIPConfiguration</code> associates addresses with gateway and DNS, and <code>Get-NetIPAddress</code> gives raw address data. All three can be filtered by name, status or address family.</p><p>The names of the interfaces can be confusing: \"Wi-Fi\", \"Ethernet\", \"Ethernet 2\" or in Polish \"Wireless network\". Instead of guessing, use <code>Get-NetAdapter</code> and copy the value from the <code>Name</code> column.</p>"
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Get-NetAdapter | Format-Table Name, InterfaceDescription, Status, LinkSpeed -AutoSize",
                        "out": "Name       InterfaceDescription                  Status LinkSpeed\n----       --------------------                  ------ ---------\nEthernet   Realtek PCIe GbE Family Controller     Up     1 Gbps\nWi-Fi      Intel(R) Wi-Fi 6 AX201 160MHz          Up     866.7 Mbps\nvEthernet (WSL)  Hyper-V Virtual Ethernet Adapter  Up     10 Gbps"
                    },
                    {
                        "cmd": "Get-NetIPConfiguration -InterfaceAlias \"Wi-Fi\"",
                        "out": "InterfaceAlias       : Wi-Fi\nInterfaceIndex       : 14\nInterfaceDescription : Intel(R) Wi-Fi 6 AX201 160MHz\nNetAdapter           : MSFT_NetAdapter (CreationClassName = \"MSFT_NetAdapter\", ...)\nIPv4Address          : 192.168.1.42/24\nIPv6Address          : fe80::a1b2:c3d4:e5f6:7890%14\nIPv6DefaultGateway   :\nIPv4DefaultGateway   : 192.168.1.1\nDNSServer            : 192.168.1.1\n                       1.1.1.1"
                    }
                ],
                "note": "vEthernet (WSL) is a virtual Hyper-V adapter used by WSL2. It has its own subnet and you shouldn't be surprised by the results."
            },
            {
                "kind": "table",
                "title": "Cmdlets worth knowing",
                "head": [
                    "Command",
                    "To what",
                    "Filter example"
                ],
                "rows": [
                    [
                        "<code>Get-NetAdapter</code>",
                        "Tab list and link status",
                        "<code>-Status Up</code>"
                    ],
                    [
                        "<code>Get-NetIPConfiguration</code>",
                        "Addresses + gateway + DNS together",
                        "<code>-InterfaceAlias \"Wi-Fi\"</code>"
                    ],
                    [
                        "<code>Get-NetIPAddress</code>",
                        "Single addresses and prefixes",
                        "<code>-AddressFamily IPv4</code>"
                    ],
                    [
                        "<code>Get-DnsClientServerAddress</code>",
                        "DNS servers per interface",
                        "<code>-AddressFamily IPv4</code>"
                    ],
                    [
                        "<code>Get-NetConnectionProfile</code>",
                        "Network Profile (Public/Private)",
                        "<code>-InterfaceAlias \"Wi-Fi\"</code>"
                    ],
                    [
                        "<code>Get-NetRoute</code>",
                        "Routing table",
                        "<code>-DestinationPrefix 0.0.0.0/0</code>"
                    ],
                    [
                        "<code>Get-NetNeighbor</code>",
                        "ARP table / neighbors",
                        "<code>-State Reachable</code>"
                    ]
                ]
            },
            {
                "kind": "prose",
                "title": "Changing DNS and address — consciously",
                "html": "<p>Changing DNS is safe and reversible. Setting a static address requires more care: you need to know the free tip, mask, gateway and DNS. Run the following commands in PowerShell as an administrator, preferably in the lab first:</p><ul><li><code>Set-DnsClientServerAddress -InterfaceAlias \"Wi-Fi\" -ServerAddresses 1.1.1.1,9.9.9.9</code> — sets DNS.</li><li><code>Set-DnsClientServerAddress -InterfaceAlias \"Wi-Fi\" -ResetServerAddresses</code> — returns to DNS from DHCP.</li><li><code>New-NetIPAddress -InterfaceAlias \"Ethernet\" -IPAddress 192.168.1.50 -PrefixLength 24 -DefaultGateway 192.168.1.1</code> — adds a static address (disable DHCP first interface).</li><li><code>Remove-NetIPAddress -InterfaceAlias \"Ethernet\" -IPAddress 192.168.1.50</code> — removes the static address. </li></ul><p>The order matters: when switching to static first <code>Set-NetIPInterface -Dhcp Disabled</code>, when returning to DHCP remove the static addresses and enable DHCP. Otherwise, you may have two addresses on one card and an unpredictable route.</p>"
            },
            {
                "kind": "callout",
                "tone": "danger",
                "title": "Don't change your address via remote connection without a plan B",
                "html": "<p>If you connect via RDP or SSH, changing the IP address or mask may immediately break the session. Schedule access via console, secondary interface, or automatic rollback. At home, the effect may be less painful, but at work — very painful.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: going back from a static address to DHCP",
                "os": "powershell",
                "intro": "<p>A friend set a static address on his laptop 192.168.1.50/24 and then moved it to another network. The laptop has no internet. How to safely restore DHCP?</p>",
                "steps": [
                    "Check what is set: <code>Get-NetIPConfiguration</code> and <code>Get-NetIPInterface -InterfaceAlias \"Wi-Fi\"</code>. Search for <code>Dhcp : Disabled</code>.",
                    "Remove static address: <code>Remove-NetIPAddress -InterfaceAlias \"Wi-Fi\" -IPAddress 192.168.1.50 -Confirm:$false</code>.",
                    "Enable DHCP: <code>Set-NetIPInterface -InterfaceAlias \"Wi-Fi\" -Dhcp Enabled</code>.",
                    "Refresh tenant: <code>ipconfig /renew</code>. Check if the gateway and DNS from the new network appear.",
                    "If the address is still wrong, turn the adapter off and on: <code>Disable-NetAdapter -Name \"Wi-Fi\" -Confirm:$false</code>, then <code>Enable-NetAdapter -Name \"Wi-Fi\"</code>."
                ],
                "outro": "<p><strong>Conclusion:</strong> The static address is assigned to the interface, not the network. When moving a computer, always return to DHCP or prepare a separate configuration for each location.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can list active adapters and recognize virtual ones.",
                    "I will read the address, gateway and DNS from Get-NetIPConfiguration.",
                    "I know how to set and clear DNS.",
                    "I know the order of operations when changing static ↔ DHCP."
                ]
            }
        ]
    },
    {
        "id": "m02-l3",
        "module": "m02",
        "title": "Route table and gateway selection",
        "summary": "How Windows decides where to send each packet.",
        "lead": "The computer does not have one \"path to the Internet\". It has a route table and selection rules. Understanding them explains why ping sometimes goes through the VPN and sometimes next to it.",
        "level": "core",
        "minutes": 14,
        "objectives": [
            "Read the Windows route table",
            "Explain the longest prefix rule",
            "Recognize the impact of metrics and interface",
            "Check which route the packet will take"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Three questions before sending the package",
                "html": "<p>For each packet, Windows asks itself three questions: <strong>Is the target on my subnet?</strong>, <strong>if not, which route is the best match?</strong> and <strong>which interface has the lowest metric?</strong>.</p><p>A route consists of a target network, a mask, a gateway, and an interface. Windows selects the route with the <strong>longest prefix</strong> (the most detailed). Therefore, the <code>192.168.1.0/24</code> route wins over <code>0.0.0.0/0</code>. If several routes have the same prefix, the metric decides — lower is better.</p>"
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "route print -4",
                        "out": "===========================================================================\nList of interfaces\n 14...3c 58 c2 1a 7b 90 ......Intel(R) Wi-Fi 6 AX201 160MHz\n 12...00 15 5d 01 02 03 ......Hyper-V Virtual Ethernet Adapter\n===========================================================================\n\nIPv4 — Route Table\n===========================================================================\nActive routes:\nDestination Network Netmask Gateway Interface Metric\n          0.0.0.0          0.0.0.0     192.168.1.1    192.168.1.42     35\n        127.0.0.0 255.0.0.0 Connected 127.0.0.1 331\n      192.168.1.0 255.255.255.0 Connected 192.168.1.42 291\n     192.168.1.42 255.255.255.255 Connected 192.168.1.42 291\n        224.0.0.0 240.0.0.0 Connected 192.168.1.42 291\n  255.255.255.255 255.255.255.255 Connected 192.168.1.42 291"
                    }
                ],
                "note": "\"On-link\" means that the target is directly on the same subnet and a gateway is not needed. Route 0.0.0.0/0 is the default gateway — used when nothing more specific fits."
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Get-NetRoute -DestinationPrefix \"0.0.0.0/0\" | Format-List ifIndex, InterfaceAlias, NextHop, RouteMetric, InterfaceMetric",
                        "out": "ifIndex         : 14\nInterfaceAlias  : Wi-Fi\nNextHop         : 192.168.1.1\nRouteMetric     : 0\nInterfaceMetric : 35"
                    },
                    {
                        "cmd": "Find-NetRoute -RemoteIPAddress 1.1.1.1 | Select-Object InterfaceAlias, IPAddress, NextHop",
                        "out": "InterfaceAlias IPAddress     NextHop\n-------------- ---------     -------\nWi-Fi          192.168.1.42  192.168.1.1"
                    }
                ],
                "note": "Find-NetRoute is the fastest way to ask Windows: \"which interface and gateway will a packet go to this address?\""
            },
            {
                "kind": "prose",
                "title": "Metrics are not cosmetic",
                "html": "<p>The metric is the cost of the route. Windows sums the route metric and the interface metric. Ethernet usually has a lower metric than Wi-Fi, so with both cards active, traffic prefers the cable. VPN adds a virtual interface and often routes <code>0.0.0.0/1</code> and <code>128.0.0.0/1</code> — more granular than <code>0.0.0.0/0</code>, so they capture all traffic even if the \"primary\" gateway hasn't changed.</p><p>This explains the classic \"I turned off VPN but the internet still doesn't work\" symptom. The virtual adapter could stay, and with it the routes. Check <code>Get-NetAdapter</code> and <code>Get-NetRoute</code> instead of restarting your computer.</p>"
            },
            {
                "kind": "callout",
                "tone": "tip",
                "title": "Two default gateways is not always a mistake",
                "html": "<p>A laptop can have Wi-Fi and Ethernet at the same time. Both tabs can have a default route and Windows will choose the one with the lower metric. It's intentional. The problem begins when the metrics are equal or when one of the gateways leads to a network that does not route further.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: ping to 8.8.8.8 goes through VPN",
                "os": "powershell",
                "intro": "<p>After connecting the company VPN, all traffic — including private traffic — goes through the company. You want the VPN to only support corporate networks. How to check and describe it?</p>",
                "steps": [
                    "Check active interfaces: <code>Get-NetAdapter | Where-Object Status -eq \"Up\"</code>. Find a VPN adapter (e.g. \"Fortinet SSL VPN\").",
                    "View routes: <code>Get-NetRoute | Sort-Object RouteMetric | Format-Table DestinationPrefix, NextHop, InterfaceAlias, RouteMetric</code>. Search for routes 0.0.0.0/0, 0.0.0.0/1 and 128.0.0.0/1 via VPN.",
                    "Check which route the packet will take: <code>Find-NetRoute -RemoteIPAddress 8.8.8.8</code>. If the interface is VPN, all traffic is captured.",
                    "The VPN client-side solution is \"split tunneling\" — a setup that only adds routes to corporate networks. Do not change routes manually if company policy prohibits it.",
                    "After disconnecting the VPN, check if the routes have disappeared: <code>Get-NetRoute -InterfaceAlias \"Fortinet SSL VPN\"</code>. If the interface does not exist, the command will return an error — this is a good sign."
                ],
                "outro": "<p><strong>Conclusion:</strong> VPN doesn't \"break the internet\". Changes the route table. Diagnosis involves comparing prefixes and metrics, not disabling random services.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can read the target network, mask, gateway and metric.",
                    "I understand the longest prefix rule.",
                    "I know that route 0.0.0.0/0 is the default gateway.",
                    "I can use Find-NetRoute to check a selected route."
                ]
            }
        ]
    }
]);
    NQ.dataLang = 'pl';
})(window.NETQUEST);
