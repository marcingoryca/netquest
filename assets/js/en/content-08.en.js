/* NetQuest — moduł 08 (EN) */
(function (NQ) {
    'use strict';

    NQ.dataLang = 'en';
    NQ.addLessons([
    {
        "id": "m08-l1",
        "module": "m08",
        "title": "Windows Defender Firewall",
        "summary": "Profiles, rules, and why \"disable firewall\" is a bad test.",
        "lead": "The firewall is not the enemy. It is a filter that makes decisions based on profile, program, port and direction. Instead of turning it off, learn to add precise rules.",
        "level": "advanced",
        "minutes": 15,
        "objectives": [
            "Distinguish between Domain, Private and Public profiles",
            "Read existing rules",
            "Add a rule for an application or port",
            "Check which profile is active"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Three profiles, three levels of trust",
                "html": "<p>Windows selects a profile based on the network to which it is connected. <strong>Domain</strong> refers to a company domain, <strong>Private</strong> — a trusted home network, <strong>Public</strong> — a cafe, airport, hotel. By default, incoming traffic is blocked and outgoing traffic is allowed.</p><p>A rule has a direction, program or port, protocol, profile, action, and address range. This is why \"I opened the port\" may not work: the rule may have been added only for the Private profile, and the network is recognized as Public. Or the rule applies to TCP and the service uses UDP.</p>"
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell (Admin)",
                "entries": [
                    {
                        "cmd": "Get-NetFirewallProfile | Format-Table Name, Enabled, DefaultInboundAction, DefaultOutboundAction -AutoSize",
                        "out": "Name    Enabled DefaultInboundAction DefaultOutboundAction\n----    ------- ------------------- --------------------\nDomain     True Block               Allow\nPrivate    True Block               Allow\nPublic     True Block               Allow"
                    },
                    {
                        "cmd": "Get-NetFirewallRule -Direction Inbound -Enabled True | Where-Object DisplayName -Like \"*8080*\" | Format-List DisplayName, Profile, Action",
                        "out": "DisplayName : NetQuest App 8080\nProfiles : Private\nAction      : Allow"
                    }
                ],
                "note": "If the rule has a \"Private\" Profile and Windows has identified the network as Public, traffic will still be blocked. Check the profile: <code>Get-NetConnectionProfile</code>."
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell (Admin)",
                "entries": [
                    {
                        "cmd": "New-NetFirewallRule -DisplayName \"NetQuest App 8080\" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow -Profile Private",
                        "out": "Name                  : NetQuest App 8080\nDisplayName           : NetQuest App 8080\nEnabled               : True\nProfiles : Private\nDirection             : Inbound\nAction                : Allow\nProtocol              : TCP\nLocalPort             : 8080"
                    }
                ],
                "note": "The name of the rule should say what it applies to. Don't add an \"Any/Any/Allow\" rule just to make something work. Open a specific port, protocol and profile."
            },
            {
                "kind": "table",
                "title": "Anatomy of a rule",
                "head": [
                    "Field",
                    "Meaning",
                    "Typical error"
                ],
                "rows": [
                    [
                        "Direction",
                        "Inbound or Outbound",
                        "Rule added in the wrong direction"
                    ],
                    [
                        "Program",
                        "Application path",
                        "The update changed the path"
                    ],
                    [
                        "Protocol",
                        "TCP, UDP, ICMP…",
                        "The service uses UDP and the rule uses TCP"
                    ],
                    [
                        "LocalPort",
                        "Port on this computer",
                        "Wrong number or range"
                    ],
                    [
                        "RemoteAddress",
                        "Where is it allowed",
                        "Restricted to the old subnet"
                    ],
                    [
                        "Profiles",
                        "Domain/Private/Public",
                        "Network marked as Public"
                    ],
                    [
                        "Action",
                        "Allow or Block",
                        "The Block rule beats Allow"
                    ]
                ],
                "note": "Block rules take precedence over Allow. If an old blocking rule exists, the new allow rule may not be enough."
            },
            {
                "kind": "callout",
                "tone": "danger",
                "title": "Disabling the firewall as a test",
                "html": "<p>\"I'll turn off the firewall and check\" is the worst diagnostic habit. It opens your computer to the entire network, and the result doesn't tell you much — you still don't know which rule is blocking. Instead, enable discarded packet logging or add a temporary rule limited to your own IP address.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: the application does not accept LAN connections",
                "os": "powershell",
                "intro": "<p>You run the server on port 8080. It works on localhost, but a phone on the same network cannot connect. Check your firewall and listener.</p>",
                "steps": [
                    "Check listener: <code>Get-NetTCPConnection -LocalPort 8080 -State Listen</code>. If the address is 127.0.0.1, the application will not accept connections from the LAN — it's not a firewall.",
                    "Check the network profile: <code>Get-NetConnectionProfile</code>. If InterfaceAlias is Wi-Fi and NetworkCategory = Public, Windows treats the network as untrusted.",
                    "Check the rules for the port: <code>Get-NetFirewallPortFilter -Protocol TCP | Where-Object LocalPort -eq 8080</code>, then the related rules.",
                    "Add a rule for private network only: <code>New-NetFirewallRule -DisplayName \"App 8080\" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow -Profile Private</code>.",
                    "Test from your phone: <code>http://192.168.1.42:8080</code>. If it still doesn't work, check the client isolation on the router or AP."
                ],
                "outro": "<p><strong>Conclusion:</strong> the firewall is just one layer. First determine whether the service is listening on the correct interface, then whether the network is private, and finally add a narrow rule.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know three firewall profiles and their uses.",
                    "I can read the rules for a port or program.",
                    "I only add rules for the profile and scope I need.",
                    "I do not disable the firewall as a diagnostic method."
                ]
            }
        ]
    },
    {
        "id": "m08-l2",
        "module": "m08",
        "title": "Port scanning and listening",
        "summary": "nmap, ss and an audit of what you are really exposing.",
        "lead": "Port scanning is sometimes associated with an attack, but in its network it is a basic audit. The question is: which services can an outsider see and should all of them be visible?",
        "level": "advanced",
        "minutes": 15,
        "objectives": [
            "Perform a basic scan of your own host",
            "Interpret the open, closed and filtered states",
            "Check the local watch and associate it with the process",
            "Plan to reduce unnecessary services"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Open, closed, filtered",
                "html": "<p><strong>Open</strong> means the service is accepting connections. <strong>Closed</strong> — The host responded, but nothing is listening on this port. <strong>Filtered</strong> — no response, probably a firewall or router is dropping packets. Without a response, you can't tell the difference between \"closed by firewall\" and \"host is dead\" until you check otherwise.</p><p>On Windows, the simplest local audits are <code>Get-NetTCPConnection -State Listen</code> and <code>Get-NetUDPEndpoint</code>. External scan (nmap) shows the attacker's perspective — and this is the most important for security.</p>"
            },
            {
                "kind": "terminal",
                "os": "linux",
                "title": "Linux / WSL — nmap",
                "entries": [
                    {
                        "cmd": "nmap -sT -Pn -p 22,80,443,445,3389,8080 192.168.1.42",
                        "out": "Starting Nmap 7.95 ( https://nmap.org ) at 2026-12-10 20:15 CET\nNmap scan report for 192.168.1.42\nHost is up (0.0021s latency).\n\nPORT STATE SERVICE\n22/tcp   open     ssh\n80/tcp   closed   http\n443/tcp  open     https\n445/tcp  filtered microsoft-ds\n3389/tcp filtered ms-wbt-server\n8080/tcp open     http-proxy\n\nNmap done: 1 IP address (1 host up) scanned in 2.41 seconds"
                    }
                ],
                "note": "Only scan on your own devices or with written consent. nmap for Windows requires installation; in WSL it works like on Linux. -sT is TCP connect scan, -Pn skips ping."
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Get-NetTCPConnection -State Listen | Sort-Object LocalPort | Select-Object LocalAddress, LocalPort, OwningProcess -Unique | Format-Table -AutoSize",
                        "out": "LocalAddress LocalPort OwningProcess\n------------ --------- -------------\n0.0.0.0              135          1024\n0.0.0.0              445             4\n0.0.0.0            3389          1880\n127.0.0.1          3000         14532\n::                  443          2216\n::                  8080         14320"
                    },
                    {
                        "cmd": "Get-NetUDPEndpoint | Sort-Object LocalPort | Select-Object LocalAddress, LocalPort, OwningProcess -First 5",
                        "out": "LocalAddress LocalPort OwningProcess\n------------ --------- -------------\n0.0.0.0             53          2216\n0.0.0.0            123           892\n0.0.0.0            3702          912\n0.0.0.0            5353          2216\n127.0.0.1          1900          4212"
                    }
                ],
                "note": "Address 0.0.0.0 or :: means listening on all interfaces. 127.0.0.1 is just the local computer. This is the first filter in the audit: what is visible from the network and what is not."
            },
            {
                "kind": "table",
                "title": "What should and shouldn't normally be listening",
                "head": [
                    "Port",
                    "Service",
                    "On your home network",
                    "Note"
                ],
                "rows": [
                    [
                        "135/139/445",
                        "RPC/SMB",
                        "Usually LAN only",
                        "Never to the Internet"
                    ],
                    [
                        "3389",
                        "RDP",
                        "Disable if not using",
                        "VPN instead of public RDP"
                    ],
                    [
                        "22",
                        "SSH",
                        "Only if consciously",
                        "Keys, not passwords"
                    ],
                    [
                        "80/443",
                        "WWW",
                        "Only if you host",
                        "Updates, TLS"
                    ],
                    [
                        "5353",
                        "mDNS",
                        "Usually needed",
                        "Broadcasts names locally"
                    ],
                    [
                        "1900",
                        "UPnP/SSDP",
                        "Often unnecessary",
                        "Disable UPnP on your router"
                    ],
                    [
                        "3000/8080",
                        "Dev server",
                        "Locally only",
                        "Don't set it to 0.0.0.0 unnecessarily"
                    ]
                ],
                "note": "The list depends on the role of the computer. The file server needs SMB on LAN; laptop in a cafe — no. The audit starts with the question \"does this service need to be visible here?\""
            },
            {
                "kind": "callout",
                "tone": "danger",
                "title": "Scanning is not a game",
                "html": "<p>Scanning random addresses on the Internet may be perceived as an attempt to hack and violate the law. In your company, only scan scopes for which you have consent. At home — your own devices. This is a boundary that is not worth pushing \"for a test\".</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: laptop audit before travel",
                "os": "powershell",
                "intro": "<p>You go to a cafe with your laptop. You want to check what the laptop puts out and what it really needs. Where to start?</p>",
                "steps": [
                    "List TCP and UDP listeners: <code>Get-NetTCPConnection -State Listen</code> and <code>Get-NetUDPEndpoint</code>. Save unique ports.",
                    "For each port, set the process: <code>Get-Process -Id &lt;PID&gt;</code>. Skip system services that are needed (RPC, client DNS).",
                    "Check what is listening on 0.0.0.0/:: and what is only listening on 127.0.0.1. The latter is not visible from the network.",
                    "Disable unnecessary services: file sharing, RDP, UPnP, development servers. Don't kill PID 4 or system services.",
                    "Set your network profile to Public while traveling and check if your firewall is blocking incoming traffic. Public is more restrictive by default."
                ],
                "outro": "<p><strong>Conclusion:</strong> an audit is not a one-time scan, but a habit: a minimum number of services, only the necessary interfaces, an aware network profile. The less it listens, the smaller the attack surface.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I distinguish between open, closed and filtered.",
                    "I can check the local TCP and UDP listening.",
                    "I know which ports should never be public.",
                    "I only scan my own or authorized devices."
                ]
            }
        ]
    },
    {
        "id": "m08-l3",
        "module": "m08",
        "title": "Network hardening without paranoia",
        "summary": "Segmentation, minimal access, backups and hygiene.",
        "lead": "Network security is not one product. These are a few decisions that reduce the effects of the error: fewer exposed services, segment isolation, updates and backups.",
        "level": "advanced",
        "minutes": 15,
        "objectives": [
            "Reduce the attack surface on your home and small business network",
            "Design VLAN/SSID segmentation",
            "Assess the risk of exposed services",
            "Implement a basic backup plan"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "First the inventory, then the tools",
                "html": "<p>You can't secure what you don't know. Before you buy a firewall, make a list of devices, services and access. Who needs SMB? RDP who? Does the camera need to be able to see the laptop? Does the TV need access to the entire network?</p><p><strong>Segmentation</strong> is the division of the network into zones with different trust levels: main, guest, IoT, management. VLANs or separate SSIDs limit traffic between zones. Even a simple router with a guest network and client isolation reduces the risk of one device being compromised.</p>"
            },
            {
                "kind": "table",
                "title": "Hardening priorities",
                "head": [
                    "Area",
                    "Action",
                    "Effect"
                ],
                "rows": [
                    [
                        "Updates",
                        "System, router firmware, applications",
                        "Closes known vulnerabilities"
                    ],
                    [
                        "Passwords and MFA",
                        "Long passwords, manager, 2FA",
                        "Limits account takeover"
                    ],
                    [
                        "Minimal access",
                        "Disable SMB1, RDP, UPnP, unused services",
                        "Smaller attack surface"
                    ],
                    [
                        "Segmentation",
                        "VLAN/SSID guest, IoT, management",
                        "Limits lateral movement"
                    ],
                    [
                        "Backup",
                        "3 copies, 2 media, 1 away",
                        "Resistance to ransomware"
                    ],
                    [
                        "Logs",
                        "Firewall, router, logins",
                        "Detection and Evidence"
                    ],
                    [
                        "Physical",
                        "Lock, wardrobe, ports",
                        "Local access protection"
                    ]
                ],
                "note": "The order is not random. Updates and passwords give you the most for the least effort. Segmentation is effective, but requires planning."
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell (Admin)",
                "entries": [
                    {
                        "cmd": "Get-SmbServerConfiguration | Select-Object EnableSMB1Protocol, EnableSMB2Protocol, RequireSecuritySignature",
                        "out": "EnableSMB1Protocol    : False\nEnableSMB2Protocol    : True\nRequireSecuritySignature : False"
                    },
                    {
                        "cmd": "Get-NetFirewallProfile | Format-Table Name, Enabled, DefaultInboundAction -AutoSize",
                        "out": "Name    Enabled DefaultInboundAction\n----    ------- -------------------\nDomain     True Block\nPrivate    True Block\nPublic     True Block"
                    },
                    {
                        "cmd": "Get-LocalUser | Where-Object Enabled -eq $true | Select-Object Name, LastLogon",
                        "out": "Name          LastLogon\n----          ---------\nAdministrator 10.12.2026 07:55\nMarcin        10.12.2026 18:02"
                    }
                ],
                "note": "SMB1 should be disabled. It is worth requiring an SMB signature in the company network. The Administrator account should be disabled or have a very strong password and MFA if it must exist."
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "Backup is part of network security",
                "html": "<p>Ransomware encrypts data and often deletes copies available online. Keep at least one copy offline or on a service with versioning and MFA, not accessible from the same account as your working files. Test restore — a copy you can't restore is not a copy.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: audit of a small company in one day",
                "intro": "<p>You have 12 computers, an ISP router, two switches, an IP camera and a guest network. How to conduct a basic audit without a budget for consultants?</p>",
                "steps": [
                    "Take inventory: IP addresses, device names, roles, owners. Use <code>arp -a</code>, DHCP leases, and cable labels.",
                    "Check what is set: port forwarding and UPnP on the router, 0.0.0.0 listening on the computers. Set the list \"public / LAN / local only\".",
                    "Close unnecessary: disable RDP and SMB where they are not needed; remove port forwarding; disable UPnP; change default device passwords.",
                    "Implement segmentation: guest network without access to LAN, IoT and camera in a separate VLAN/SSID. Check whether the rules actually block traffic between zones.",
                    "Set up updates and backups: automatic system updates, router firmware, 3-2-1 for data. Test playing one file.",
                    "Document: topology, addresses, rules, passwords in the manager, response plan. The document is part of the security — without it, knowledge goes with the employee."
                ],
                "outro": "<p><strong>Conclusion:</strong> Hardening is a process, not a state. Even partial implementation of the above steps significantly reduces the risk. The most important thing: know what's on display and have a plan if something fails.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I have a list of devices and services on my network.",
                    "I know which ports are visible from the Internet.",
                    "I have a separate guest network or a plan to implement one.",
                    "I tested restoring a backup."
                ]
            }
        ]
    }
]);
    NQ.dataLang = 'pl';
})(window.NETQUEST);
