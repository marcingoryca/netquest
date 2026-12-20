/* NetQuest — moduł 10 (EN) */
(function (NQ) {
    'use strict';

    NQ.dataLang = 'en';
    NQ.addLessons([
    {
        "id": "m10-l1",
        "module": "m10",
        "title": "Anatomy of Cisco IOS",
        "summary": "Modes, interfaces, saving configuration and first safe input.",
        "lead": "IOS looks like an old terminal, because it is one. However, it has a precise hierarchy of modes. Understand where you are and half of the \"invalid input\" errors will go away.",
        "level": "ninja",
        "minutes": 16,
        "objectives": [
            "Recognize EXEC and configuration modes",
            "Set the interface name, password and address",
            "Save the configuration and verify the status",
            "Enable SSH instead of Telnet"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "IOS modes — where are you?",
                "html": "<p>After connecting to the console, the router greets you with the prompt <code>Router&gt;</code>. To <strong>user EXEC</strong>: you can check basic information but not change the configuration. <code>enable</code> takes you to <strong>privileged EXEC</strong> (<code>#</code>), where <code>show running-config</code> runs and saves.</p><p><code>configure terminal</code> goes to <strong>global configuration</strong> (<code>(config)#</code>). From there you go to the configuration of the interface (<code>(config-if)#</code>), router (<code>(config-router)#</code>) or line (<code>(config-line)#</code>). <code>exit</code> goes back one level, <code>end</code> goes straight back to privileged EXEC. Each command only works in its own mode — this is the most common cause of beginner errors.</p>"
            },
            {
                "kind": "table",
                "title": "Modes and common commands",
                "head": [
                    "Mode",
                    "Prompt",
                    "What can be done"
                ],
                "rows": [
                    [
                        "User EXEC",
                        "<code>Router&gt;</code>",
                        "ping, traceroute, show (limited)"
                    ],
                    [
                        "Privileged EXEC",
                        "<code>Router#</code>",
                        "show running-config, copy, reload, debug"
                    ],
                    [
                        "Global config",
                        "<code>Router(config)#</code>",
                        "hostname, routing, ACL, DHCP"
                    ],
                    [
                        "Interface config",
                        "<code>Router(config-if)#</code>",
                        "ip address, no shutdown, switchport"
                    ],
                    [
                        "Line config",
                        "<code>Router(config-line)#</code>",
                        "password, login, transport input"
                    ],
                    [
                        "Router config",
                        "<code>Router(config-router)#</code>",
                        "network, router-id, redistribute"
                    ]
                ],
                "note": "Question mark ? shows available commands in a given mode. Tab completes the name. It's the fastest documentation there is."
            },
            {
                "kind": "terminal",
                "os": "ios",
                "title": "Cisco IOS — Console",
                "entries": [
                    {
                        "prompt": "Router>",
                        "cmd": "enable",
                        "out": "Router#"
                    },
                    {
                        "prompt": "Router#",
                        "cmd": "configure terminal",
                        "out": "Enter configuration commands, one per line.  End with CNTL/Z.\nRouter(config)#"
                    },
                    {
                        "prompt": "Router(config)#",
                        "cmd": "hostname R1",
                        "out": "R1(config)#"
                    },
                    {
                        "prompt": "R1(config)#",
                        "cmd": "enable secret Class123!",
                        "out": "R1(config)#"
                    },
                    {
                        "prompt": "R1(config)#",
                        "cmd": "interface GigabitEthernet0/0",
                        "out": "R1(config-if)#"
                    },
                    {
                        "prompt": "R1(config-if)#",
                        "cmd": "ip address 192.168.1.1 255.255.255.0",
                        "out": "R1(config-if)#"
                    },
                    {
                        "prompt": "R1(config-if)#",
                        "cmd": "no shutdown",
                        "out": "R1(config-if)#\n%LINK-3-UPDOWN: Interface GigabitEthernet0/0, changed state to up\n%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/0, changed state to up"
                    },
                    {
                        "prompt": "R1(config-if)#",
                        "cmd": "end",
                        "out": "R1#"
                    }
                ],
                "note": "After changing the hostname, the prompt changes immediately. \"no shutdown\" is necessary — administratively disabled interfaces do not allow traffic to pass, even if the cable is connected."
            },
            {
                "kind": "terminal",
                "os": "ios",
                "title": "Cisco IOS — verification and saving",
                "entries": [
                    {
                        "prompt": "R1#",
                        "cmd": "show ip interface brief",
                        "out": "Interface              IP-Address      OK? Method Status                Protocol\nGigabitEthernet0/0     192.168.1.1     YES manual up                    up\nGigabitEthernet0/1     unassigned      YES unset  administratively down down"
                    },
                    {
                        "prompt": "R1#",
                        "cmd": "copy running-config startup-config",
                        "out": "Destination filename [startup-config]?\nBuilding configuration...\n[OK]"
                    },
                    {
                        "prompt": "R1#",
                        "cmd": "show running-config | include hostname|secret",
                        "out": "hostname R1\nenable secret 9 $9$..."
                    }
                ],
                "note": "The configuration works immediately in running-config, but after a restart startup-config will return. Save after each major change. \"write memory\" is an older abbreviation."
            },
            {
                "kind": "prose",
                "title": "Secure management: SSH instead of Telnet",
                "html": "<p>Telnet sends passwords in clear text. SSH encrypts the session. Minimum configuration:</p><ul><li><code>username admin secret SilneHaslo!</code> — local account.</li><li><code>crypto key generate rsa modulus 2048</code> — key pair for SSH.</li><li><code>ip domain-name example.lan</code> — required to generate the key.</li><li><code>line vty 0 4</code>, <code>login local</code>, <code>transport input ssh</code> — SSH only.</li><li><code>service password-encryption</code> — masks passwords in the configuration, but does not replace strong passwords.</li></ul><p>The password <code>enable secret</code> is hashed, <code>enable password</code> — no. Always use <code>secret</code>.</p>"
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "Running vs startup config",
                "html": "<p>IOS changes are immediately active but fleeting. If you forget <code>copy running-config startup-config</code>, a restart will restore the previous state. Before saving, check <code>show running-config</code> — you are overwriting the last working configuration.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: new router, console only",
                "os": "ios",
                "intro": "<p>You have a fresh Cisco router and a console cable. You want to set the name, LAN address, privileged password and save the configuration. What does the minimum path look like?</p>",
                "steps": [
                    "Connect to a console (e.g. PuTTY, 9600 8N1) and press Enter. You will see the <code>Router&gt;</code> prompt or initial wizard.",
                    "Enter privileged mode: <code>enable</code>. If the wizard asks for configuration, you can skip it and go to the CLI.",
                    "Set name and password: <code>configure terminal</code>, <code>hostname R1</code>, <code>enable secret ...</code>.",
                    "Configure the LAN interface: <code>interface GigabitEthernet0/0</code>, <code>ip address 192.168.1.1 255.255.255.0</code>, <code>no shutdown</code>.",
                    "Check status: <code>show ip interface brief</code>. The \"up/up\" status means that layers 1 and 2 are working.",
                    "Save: <code>copy running-config startup-config</code>. Then configure SSH and test logging in from your computer on the LAN."
                ],
                "entries": [
                    {
                        "prompt": "Router>",
                        "cmd": "enable",
                        "out": "Router#"
                    },
                    {
                        "prompt": "Router#",
                        "cmd": "configure terminal",
                        "out": "Router(config)#"
                    },
                    {
                        "prompt": "Router(config)#",
                        "cmd": "hostname R1",
                        "out": "R1(config)#"
                    },
                    {
                        "prompt": "R1(config)#",
                        "cmd": "interface GigabitEthernet0/0",
                        "out": "R1(config-if)#"
                    },
                    {
                        "prompt": "R1(config-if)#",
                        "cmd": "ip address 192.168.1.1 255.255.255.0",
                        "out": "R1(config-if)#"
                    },
                    {
                        "prompt": "R1(config-if)#",
                        "cmd": "no shutdown",
                        "out": "R1(config-if)#"
                    },
                    {
                        "prompt": "R1(config-if)#",
                        "cmd": "end",
                        "out": "R1#"
                    },
                    {
                        "prompt": "R1#",
                        "cmd": "copy running-config startup-config",
                        "out": "Destination filename [startup-config]?\nBuilding configuration...\n[OK]"
                    }
                ],
                "outro": "<p><strong>Conclusion:</strong> first the mode, then the command. If IOS says \"invalid input\", 90% of the time you are in the wrong mode or you used the wrong syntax. <code>?</code> and <code>show running-config</code> are your best advisors.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I recognize the mode by the prompt.",
                    "I know that no shutdown is required for the interface.",
                    "I save the configuration via copy running-config startup-config.",
                    "I use enable secret and SSH instead of Telnet."
                ]
            }
        ]
    },
    {
        "id": "m10-l2",
        "module": "m10",
        "title": "Static and default routing",
        "summary": "Routes, next-hop, administrative distance and two sides of the conversation.",
        "lead": "The router only knows directly connected networks. The rest has to be learned — either statically or dynamically. Static routing is simple, but requires that both sides have a return path.",
        "level": "ninja",
        "minutes": 16,
        "objectives": [
            "Read the IOS routing table",
            "Add static and default route",
            "Explain the role of administrative distance",
            "Diagnose the lack of a return route"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Three route sources",
                "html": "<p>The router builds a table from three sources: <strong>connected</strong> (directly connected networks), <strong>static</strong> (entered manually) and <strong>dynamic</strong> (OSPF, BGP, etc.). In the table you will see the codes: <code>C</code> for connected, <code>L</code> for the local interface address, <code>S</code> for static, <code>S*</code> for default.</p><p>A static route has the form <code>ip route network mask next-hop</code>. Next-hop must be reachable through an interface that is up. If you specify an address outside the subnet, the router will reject the route. <strong>Administrative distance</strong> (AD) determines the trust of the source: connected 0, static 1, EIGRP 90, OSPF 110. The lower value wins with the same prefix.</p>"
            },
            {
                "kind": "terminal",
                "os": "ios",
                "title": "Cisco IOS — Configuration",
                "entries": [
                    {
                        "prompt": "R1(config)#",
                        "cmd": "ip route 192.168.2.0 255.255.255.0 10.0.0.2",
                        "out": "R1(config)#"
                    },
                    {
                        "prompt": "R1(config)#",
                        "cmd": "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
                        "out": "R1(config)#"
                    },
                    {
                        "prompt": "R1#",
                        "cmd": "show ip route",
                        "out": "Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP\n       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area\n       * - candidate default, U - per-user static route\n\nGateway of last resort is 203.0.113.1 to network 0.0.0.0\n\nS*    0.0.0.0/0 [1/0] via 203.0.113.1\n      10.0.0.0/8 is variably subnetted, 2 subnets, 2 masks\nC        10.0.0.0/30 is directly connected, GigabitEthernet0/1\nL        10.0.0.1/32 is directly connected, GigabitEthernet0/1\n      192.168.1.0/24 is variably subnetted, 2 subnets, 2 masks\nC        192.168.1.0/24 is directly connected, GigabitEthernet0/0\nL        192.168.1.1/32 is directly connected, GigabitEthernet0/0\nS     192.168.2.0/24 [1/0] via 10.0.0.2"
                    }
                ],
                "note": "[1/0] means administrative distance 1 and metric 0. \"Gateway of last resort\" is the default route used when there is no more specific match."
            },
            {
                "kind": "table",
                "title": "Codes in the route table",
                "head": [
                    "Code",
                    "Meaning",
                    "Notes"
                ],
                "rows": [
                    [
                        "C",
                        "Connected",
                        "Network directly on the interface"
                    ],
                    [
                        "L",
                        "Local",
                        "Address of the interface itself (/32)"
                    ],
                    [
                        "S",
                        "Static",
                        "Manually entered"
                    ],
                    [
                        "S*",
                        "Static default",
                        "Default route 0.0.0.0/0"
                    ],
                    [
                        "Oh",
                        "OSPF",
                        "Learned dynamically"
                    ],
                    [
                        "D",
                        "EIGRP",
                        "Learned dynamically"
                    ],
                    [
                        "R",
                        "RIP",
                        "Learned dynamically"
                    ],
                    [
                        "*",
                        "Candidate default",
                        "Default route candidate"
                    ]
                ],
                "note": "If there is no route to the network, the router will reject it. There is no \"default search\" — there must be a matching entry."
            },
            {
                "kind": "prose",
                "title": "The way back is equally important",
                "html": "<p>Computer A pings computer B. The request packet reaches B, but the response has no route to A — so the ping doesn't work. This is classic <strong>asymmetric routing</strong> or no return route. Always check both routers and both directions.</p><p>In a two-router network, each router needs a route to the remote LAN. This can be done statically, with a default route towards the ISP, or with dynamic routing. The default route works well in a star topology (single access router), but will not replace routes in a multi-path network.</p>"
            },
            {
                "kind": "callout",
                "tone": "tip",
                "title": "Floating static route",
                "html": "<p>You can add a backup static route with a higher AD, e.g. <code>ip route 0.0.0.0 0.0.0.0 198.51.100.1 200</code>. It will only be used when the main route disappears. This is a simple failover without a dynamic protocol.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: two LANs cannot see each other",
                "os": "ios",
                "intro": "<p>R1 has LAN 192.168.1.0/24, R2 has LAN 192.168.2.0/24, and the link between them is 10.0.0.0/30. Computers ping each other's gateways, but not each other's. What to check?</p>",
                "steps": [
                    "Check the interfaces: on both routers <code>show ip interface brief</code>. All needed ports must be up/up.",
                    "Check addresses and masks. The link between the routers must be on the same subnet, and the computer gateways must point to local routers.",
                    "Add routes: on R1 <code>ip route 192.168.2.0 255.255.255.0 10.0.0.2</code>, on R2 <code>ip route 192.168.1.0 255.255.255.0 10.0.0.1</code>.",
                    "Check the tables: <code>show ip route</code> on both routers. The route must have an S or C code and the next-hop must be reachable.",
                    "Test from the router: <code>ping 192.168.2.1 source 192.168.1.1</code>. Then from the computer. If the router pings but the computer does not, check the host's gateway and firewall."
                ],
                "entries": [
                    {
                        "prompt": "R1#",
                        "cmd": "show ip route 192.168.2.0",
                        "out": "Routing entry for 192.168.2.0/24\n  Known via \"static\", distance 1, metric 0\n  Routing Descriptor Blocks:\n  * 10.0.0.2\n      Route metric is 0, traffic share count is 1"
                    },
                    {
                        "prompt": "R1#",
                        "cmd": "ping 192.168.2.10 source 192.168.1.1",
                        "out": "Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to 192.168.2.10, timeout is 2 seconds:\nPacket sent with a source address of 192.168.1.1\n!!!!!\nSuccess rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms"
                    }
                ],
                "outro": "<p><strong>Conclusion:</strong> routing is a two-party contract. Both sides must know the way. \"Ping isn't working\" doesn't mean there isn't a one-way route — check both routers and both directions.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I read the C, L, S and S* codes in the route table.",
                    "I can add a static and default route.",
                    "I know that next-hop has to be achievable.",
                    "I'm checking the return route, not just the request."
                ]
            }
        ]
    },
    {
        "id": "m10-l3",
        "module": "m10",
        "title": "DHCP, NAT and ACL on the router",
        "summary": "Address server, translation and filter in one device.",
        "lead": "An access router usually does three things at once: distributes addresses, translates them into public ones, and filters traffic. Each of them has its own traps and its own verification commands.",
        "level": "ninja",
        "minutes": 18,
        "objectives": [
            "Configure a DHCP pool on IOS",
            "Enable PAT with ACL",
            "Write a simple extended ACL",
            "Verify translations and leases"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "DHCP on the router",
                "html": "<p>A Cisco router can be a DHCP server. You create a pool, exclude infrastructure addresses, set the gateway and DNS. Clients on the LAN receive the address automatically, and the router becomes their gateway.</p><p>Order: first <code>ip dhcp excluded-address</code>, then <code>ip dhcp pool</code>. Exclude at least the address of your router, switches and servers. Without this, DHCP may assign the gateway address to the computer — and the network will \"randomly\" stop working.</p>"
            },
            {
                "kind": "terminal",
                "os": "ios",
                "title": "Cisco IOS — DHCP",
                "entries": [
                    {
                        "prompt": "R1(config)#",
                        "cmd": "ip dhcp excluded-address 192.168.1.1 192.168.1.20",
                        "out": "R1(config)#"
                    },
                    {
                        "prompt": "R1(config)#",
                        "cmd": "ip dhcp pool LAN",
                        "out": "R1(dhcp-config)#"
                    },
                    {
                        "prompt": "R1(dhcp-config)#",
                        "cmd": "network 192.168.1.0 255.255.255.0",
                        "out": "R1(dhcp-config)#"
                    },
                    {
                        "prompt": "R1(dhcp-config)#",
                        "cmd": "default-router 192.168.1.1",
                        "out": "R1(dhcp-config)#"
                    },
                    {
                        "prompt": "R1(dhcp-config)#",
                        "cmd": "dns-server 1.1.1.1 9.9.9.9",
                        "out": "R1(dhcp-config)#"
                    },
                    {
                        "prompt": "R1(dhcp-config)#",
                        "cmd": "lease 0 8",
                        "out": "R1(dhcp-config)#"
                    },
                    {
                        "prompt": "R1(dhcp-config)#",
                        "cmd": "exit",
                        "out": "R1(config)#"
                    },
                    {
                        "prompt": "R1#",
                        "cmd": "show ip dhcp binding",
                        "out": "Bindings from all pools not associated with VRF:\nIP address      Client-ID/              Lease expiration        Type\n                Hardware address/\n                User name\n192.168.1.21    0100.1a2b.3c4d.5e      Dec 11 2026 08:14 AM    Automatic"
                    }
                ],
                "note": "\"lease 0 8\" means 0 days and 8 hours. Without the lease parameter, the default value is 1 day. Also check \"show ip dhcp pool\" to see how busy the pool is."
            },
            {
                "kind": "prose",
                "title": "NAT and PAT",
                "html": "<p>NAT on IOS requires interfaces to be marked as <code>ip nat inside</code> and <code>ip nat outside</code>. Then you define ACL with internal addresses and enable translation:</p><ul><li><code>access-list 1 permit 192.168.1.0 0.0.0.255</code> — wildcard mask, not subnet mask.</li><li><code>ip nat inside source list 1 interface GigabitEthernet0/1 overload</code> — PAT to WAN interface address.</li><li><code>ip nat inside source static tcp 192.168.1.50 8080 interface GigabitEthernet0/1 8080</code> — static port forwarding.</li></ul><p>ACL used for NAT it does not filter traffic — it only selects which addresses are translated. There is a separate ACL on the interface for filtering.</p>"
            },
            {
                "kind": "terminal",
                "os": "ios",
                "title": "Cisco IOS — NAT and verification",
                "entries": [
                    {
                        "prompt": "R1(config)#",
                        "cmd": "interface GigabitEthernet0/0",
                        "out": "R1(config-if)#"
                    },
                    {
                        "prompt": "R1(config-if)#",
                        "cmd": "ip nat inside",
                        "out": "R1(config-if)#"
                    },
                    {
                        "prompt": "R1(config-if)#",
                        "cmd": "exit",
                        "out": "R1(config)#"
                    },
                    {
                        "prompt": "R1(config)#",
                        "cmd": "interface GigabitEthernet0/1",
                        "out": "R1(config-if)#"
                    },
                    {
                        "prompt": "R1(config-if)#",
                        "cmd": "ip nat outside",
                        "out": "R1(config-if)#"
                    },
                    {
                        "prompt": "R1(config-if)#",
                        "cmd": "exit",
                        "out": "R1(config)#"
                    },
                    {
                        "prompt": "R1(config)#",
                        "cmd": "access-list 1 permit 192.168.1.0 0.0.0.255",
                        "out": "R1(config)#"
                    },
                    {
                        "prompt": "R1(config)#",
                        "cmd": "ip nat inside source list 1 interface GigabitEthernet0/1 overload",
                        "out": "R1(config)#"
                    },
                    {
                        "prompt": "R1#",
                        "cmd": "show ip nat translations",
                        "out": "Pro  Inside global         Inside local          Outside local         Outside global\ntcp  203.0.113.5:1024      192.168.1.42:52344    93.184.216.34:443     93.184.216.34:443\nicmp 203.0.113.5:1         192.168.1.42:1        8.8.8.8:1             8.8.8.8:1"
                    }
                ],
                "note": "Inside local is a private address, inside global is a public address. \"overload\" means PAT, i.e. many devices at one address. Without it, you would need a pool of public addresses."
            },
            {
                "kind": "prose",
                "title": "ACL: order and default deny",
                "html": "<p>ACL reads the rules from top to bottom and stops at the first match. At the end of each ACL there is a hidden <code>deny any</code>. If you add permit after a deny rule that already matches, permit will never work. Always place the most specific rules at the top.</p><p>The standard ACL filters only by source (numbers 1-99, 1300-1999). Extended filters source, destination, protocol and port (100-199, 2000-2699). Place the standard one close to the target and the extended one close to the source — this reduces unnecessary movement.</p>"
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "Wildcard mask is not a subnet mask",
                "html": "<p>In the Cisco ACL, <code>0.0.0.255</code> means \"any host on this subnet\" and <code>0.0.0.0</code> means the exact address. A subnet mask of 255.255.255.0 in the ACL will give a completely different (wrong) result. Wildcard is the inverse of a mask: 0 = must match, 1 = any bit.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: computers get an address, but no internet",
                "os": "ios",
                "intro": "<p>After configuring DHCP and NAT, clients receive 192.168.1.x addresses, but do not open websites. Ping to the gateway works. Go through the IOS checklist.</p>",
                "steps": [
                    "Check the tenants and gateway: <code>show ip dhcp binding</code> and <code>show ip dhcp pool</code>. The client must have a 192.168.1.1 gateway and DNS.",
                    "Check NAT interfaces: <code>show ip nat statistics</code>. Inside and outside must be assigned to the correct interfaces.",
                    "Check NAT ACL: <code>show access-lists</code>. The permit rule must cover the client subnet. Remember about the hidden deny.",
                    "Check translations: <code>show ip nat translations</code>. No entries mean that the traffic does not enter the NAT or the ACL does not qualify it.",
                    "Check the default route and WAN: <code>show ip route</code>, <code>show ip interface brief</code>. NAT without a route to the Internet will do nothing.",
                    "Check client DNS: <code>nslookup</code>. A common error is the lack of DNS options in the DHCP pool."
                ],
                "outro": "<p><strong>Conclusion:</strong> DHCP, NAT and routing are three independent configuration layers. The address works, but the internet doesn't — usually the problem is with the NAT, ACL or default route. Verify each layer individually.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can configure a DHCP pool and exclude addresses.",
                    "I know that ACL to NAT does not filter traffic.",
                    "I understand wildcard mask.",
                    "I check the translations, default route and DNS together."
                ]
            }
        ]
    },
    {
        "id": "m10-l4",
        "module": "m10",
        "title": "VLANs, trunks and inter-VLAN routing",
        "summary": "One switch, many networks and router-on-a-stick.",
        "lead": "VLAN divides the physical switch into logical segments. A trunk carries multiple VLANs over a single cable, and a router or L3 switch gives them gateways. This is the foundation of office networks.",
        "level": "ninja",
        "minutes": 18,
        "objectives": [
            "Create a VLAN and assign access ports",
            "Configure the 802.1Q trunk",
            "Configure gateways via subinterfaces",
            "Verify VLANs and routing"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Access, trunk, VLAN",
                "html": "<p><strong>Port access</strong> belongs to one VLAN and supports end devices. A <strong>port trunk</strong> carries multiple VLANs, tagging frames with an 802.1Q tag. The computer usually does not understand tags, so its port must be access. The L3 router or switch needs a trunk to see all VLANs.</p><p>Each VLAN should have a separate IP subnet and gateway. A gatewayless VLAN is an isolated Layer 2 segment — devices see each other within the VLAN but do not go beyond it. This is useful for IoT or a guest network, but not for the office.</p>"
            },
            {
                "kind": "terminal",
                "os": "ios",
                "title": "Cisco IOS — switch",
                "entries": [
                    {
                        "prompt": "SW1(config)#",
                        "cmd": "vlan 10",
                        "out": "SW1(config-vlan)#"
                    },
                    {
                        "prompt": "SW1(config-vlan)#",
                        "cmd": "name BIURO",
                        "out": "SW1(config-vlan)#"
                    },
                    {
                        "prompt": "SW1(config-vlan)#",
                        "cmd": "vlan 20",
                        "out": "SW1(config-vlan)#"
                    },
                    {
                        "prompt": "SW1(config-vlan)#",
                        "cmd": "name GUEST",
                        "out": "SW1(config-vlan)#"
                    },
                    {
                        "prompt": "SW1(config-vlan)#",
                        "cmd": "exit",
                        "out": "SW1(config)#"
                    },
                    {
                        "prompt": "SW1(config)#",
                        "cmd": "interface range GigabitEthernet0/1-2",
                        "out": "SW1(config-if-range)#"
                    },
                    {
                        "prompt": "SW1(config-if-range)#",
                        "cmd": "switchport mode access",
                        "out": "SW1(config-if-range)#"
                    },
                    {
                        "prompt": "SW1(config-if-range)#",
                        "cmd": "switchport access vlan 10",
                        "out": "SW1(config-if-range)#"
                    },
                    {
                        "prompt": "SW1(config-if-range)#",
                        "cmd": "exit",
                        "out": "SW1(config)#"
                    },
                    {
                        "prompt": "SW1(config)#",
                        "cmd": "interface GigabitEthernet0/24",
                        "out": "SW1(config-if)#"
                    },
                    {
                        "prompt": "SW1(config-if)#",
                        "cmd": "switchport mode trunk",
                        "out": "SW1(config-if)#"
                    },
                    {
                        "prompt": "SW1(config-if)#",
                        "cmd": "switchport trunk allowed vlan 10,20",
                        "out": "SW1(config-if)#"
                    }
                ],
                "note": "On Layer 2 switches, interfaces default to VLAN 1. Don't leave user ports on VLAN 1 for no reason — it's the default management and traffic network."
            },
            {
                "kind": "terminal",
                "os": "ios",
                "title": "Cisco IOS — Review",
                "entries": [
                    {
                        "prompt": "SW1#",
                        "cmd": "show vlan brief",
                        "out": "VLAN Name Status Ports\n---- -------------------------------- --------- -------------------------------\n1    default                          active    Gi0/3, Gi0/4\n10   BIURO                            active    Gi0/1, Gi0/2\n20   GUEST                            active    Gi0/5\n1002 fddi-default                     act/unsup\n1003 token-ring-default               act/unsup"
                    },
                    {
                        "prompt": "SW1#",
                        "cmd": "show interfaces trunk",
                        "out": "Port Mode Encapsulation Status Native vlan\nGi0/24      on           802.1q         trunking      1\n\nPort Vlans allowed on trunk\nGi0/24      10,20\n\nPort Vlans allowed and active in management domain\nGi0/24      10,20"
                    }
                ],
                "note": "\"Vlans allowed on trunk\" must contain all necessary VLANs. By default, trunk allows all, but limiting it is good security practice."
            },
            {
                "kind": "terminal",
                "os": "ios",
                "title": "Cisco IOS — router-on-a-stick",
                "entries": [
                    {
                        "prompt": "R1(config)#",
                        "cmd": "interface GigabitEthernet0/0",
                        "out": "R1(config-if)#"
                    },
                    {
                        "prompt": "R1(config-if)#",
                        "cmd": "no shutdown",
                        "out": "R1(config-if)#"
                    },
                    {
                        "prompt": "R1(config-if)#",
                        "cmd": "interface GigabitEthernet0/0.10",
                        "out": "R1(config-subif)#"
                    },
                    {
                        "prompt": "R1(config-subif)#",
                        "cmd": "encapsulation dot1Q 10",
                        "out": "R1(config-subif)#"
                    },
                    {
                        "prompt": "R1(config-subif)#",
                        "cmd": "ip address 192.168.10.1 255.255.255.0",
                        "out": "R1(config-subif)#"
                    },
                    {
                        "prompt": "R1(config-subif)#",
                        "cmd": "interface GigabitEthernet0/0.20",
                        "out": "R1(config-subif)#"
                    },
                    {
                        "prompt": "R1(config-subif)#",
                        "cmd": "encapsulation dot1Q 20",
                        "out": "R1(config-subif)#"
                    },
                    {
                        "prompt": "R1(config-subif)#",
                        "cmd": "ip address 192.168.20.1 255.255.255.0",
                        "out": "R1(config-subif)#"
                    },
                    {
                        "prompt": "R1#",
                        "cmd": "show ip route connected",
                        "out": "C    192.168.10.0/24 is directly connected, GigabitEthernet0/0.10\nC    192.168.20.0/24 is directly connected, GigabitEthernet0/0.20"
                    }
                ],
                "note": "The subinterface must have the same VLAN number in encapsulation dot1Q as the tag on the trunk. Typo = no traffic, despite correct addresses."
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "Native VLAN and trunk mismatch",
                "html": "<p>Native VLAN or allowed VLAN mismatches cause problems that are difficult to detect: some traffic passes, some does not. Set the same native VLAN on both ends of the trunk (preferably unused, e.g. 999) and explicitly limit allowed VLAN. Check <code>show interfaces trunk</code> on both sides.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: VLAN 20 has no internet",
                "os": "ios",
                "intro": "<p>VLAN 10 works, VLAN 20 does not ping the gateway 192.168.20.1. Access ports are assigned, trunk configured. What to check?</p>",
                "steps": [
                    "Check if VLAN 20 exists and has active ports: <code>show vlan brief</code>. The VLAN must be active and the port must be in the appropriate column.",
                    "Check trunk: <code>show interfaces trunk</code>. VLAN 20 must be in \"Vlans allowed on trunk\" and \"allowed and active\".",
                    "Check the router subinterface: <code>show ip interface brief</code>. Gi0/0.20 must be up/up and have the address 192.168.20.1.",
                    "Check encapsulation: <code>show running-config interface Gi0/0.20</code>. The dot1Q number must be 20.",
                    "Check if the router port is a trunk and if the native VLAN is not causing the problem. On the switch, set the port to the router as trunk.",
                    "Test from host: <code>ping 192.168.20.1</code>, then <code>ping 8.8.8.8</code>. If the gateway works but the internet doesn't, revert to NAT and the default route."
                ],
                "outro": "<p><strong>Conclusion:</strong> VLAN is a chain: port access → VLAN → trunk → subinterface → route. A break in any link gives the same symptom. Verify one by one, not all at once.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know the difference between port access and trunk.",
                    "I can check allowed VLAN on the trunk.",
                    "I understand dot1Q encapsulation on a subinterface.",
                    "Each VLAN has a separate subnet and gateway."
                ]
            }
        ]
    }
]);
    NQ.dataLang = 'pl';
})(window.NETQUEST);
