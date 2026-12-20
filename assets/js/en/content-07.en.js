/* NetQuest — moduł 07 (EN) */
(function (NQ) {
    'use strict';

    NQ.dataLang = 'en';
    NQ.addLessons([
    {
        "id": "m07-l1",
        "module": "m07",
        "title": "Wi-Fi: bands, channels, standards",
        "summary": "Why 2.4 GHz is crowded and 5 GHz is not always better.",
        "lead": "Wi-Fi is not \"internet without cable\". It is a shared radio medium where everyone broadcasts on the same airwaves. Understand the bands and channels and you'll stop blaming your router for everything.",
        "level": "core",
        "minutes": 15,
        "objectives": [
            "Distinguish between 2.4, 5 and 6 GHz bands",
            "Select channels and bandwidth",
            "Read Wi-Fi standards and encryption type",
            "Explain the effect of noise on latency"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Three bands, three compromises",
                "html": "<p><strong>2.4 GHz</strong> has the best range and the worst throughput. Only three channels (1, 6, 11) do not overlap, and the band is shared by microwaves, Bluetooth and neighbors. <strong>5 GHz</strong> offers more channels and wider bands, but penetrates walls less easily. <strong>6 GHz</strong> (Wi-Fi 6E/7) is the cleanest and fastest, but requires new devices and has the shortest range.</p><p>Channel width is a compromise between speed and resistance. 160 MHz provides high bandwidth, but takes up a lot of spectrum and is more likely to encounter interference. In a block with ten networks, 80 MHz may be more stable than 160 MHz.</p>"
            },
            {
                "kind": "table",
                "title": "Frequency bands in practice",
                "head": [
                    "Bandwidth",
                    "Channels",
                    "Advantages",
                    "Disadvantages"
                ],
                "rows": [
                    [
                        "2.4 GHz",
                        "1–13",
                        "Range, wall penetration",
                        "Noise, only 3 clear channels"
                    ],
                    [
                        "5 GHz",
                        "36–165",
                        "More channels, less interference",
                        "Lower range, DFS"
                    ],
                    [
                        "6 GHz",
                        "1–233",
                        "Very wide channels, little interference",
                        "Requires Wi-Fi 6E/7, low range"
                    ],
                    [
                        "2.4 GHz channel 14",
                        "14",
                        "Japan only",
                        "Do not use in Europe"
                    ]
                ],
                "note": "In 2.4 GHz, select 1, 6 or 11. Channels 2-5 and 7-10 overlap neighbors and reduce quality for everyone."
            },
            {
                "kind": "table",
                "title": "Standards you will see in the system",
                "head": [
                    "Marketing name",
                    "Standard",
                    "Bandwidth",
                    "Typical speed"
                ],
                "rows": [
                    [
                        "Wi-Fi 4",
                        "802.11n",
                        "2.4 / 5 GHz",
                        "up to 600 Mbps"
                    ],
                    [
                        "Wi-Fi 5",
                        "802.11ac",
                        "5 GHz",
                        "up to ~3.5 Gbps"
                    ],
                    [
                        "Wi-Fi 6",
                        "802.11ax",
                        "2.4 / 5 GHz",
                        "up to ~9.6 Gbps"
                    ],
                    [
                        "Wi-Fi 6E",
                        "802.11ax",
                        "+ 6 GHz",
                        "like Wi-Fi 6, more spectrum"
                    ],
                    [
                        "Wi-Fi 7",
                        "802.11be",
                        "2.4 / 5 / 6 GHz",
                        "up to ~46 Gbps (theoretically)"
                    ]
                ],
                "note": "The speed given by the manufacturer is a theoretical sum. Real throughput is usually 40-60% of the value and depends on distance, number of clients and interference."
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "netsh wlan show interfaces",
                        "out": "There is 1 interface on the system:\n\n    Name                   : Wi-Fi\n    Description            : Intel(R) Wi-Fi 6 AX201 160MHz\n    Physical address       : 3c:58:c2:1a:7b:90\n    State                  : connected\n    SSID                   : Home-5G\n    BSSID                  : a4:2b:8c:11:02:31\n    Network type           : Infrastructure\n    Radio type             : 802.11ax\n    Authentication         : WPA2-Personal\n    Cipher                 : CCMP\n    Connection mode        : Auto Connect\n    Channel                : 44\n    Receive rate (Mbps)    : 866.7\n    Transmit rate (Mbps)   : 866.7\n    Signal                 : 82%\n    Profiles : Home-5G"
                    },
                    {
                        "cmd": "netsh wlan show drivers",
                        "out": "Interface name: Wi-Fi\n\n    Driver                    : Intel(R) Wi-Fi 6 AX201 160MHz\n    Vendor                    : Intel Corporation\n    Provider                  : Intel\n    Date                      : 12.08.2026\n    Version                   : 23.40.0.6\n    Radio types supported     : 802.11a 802.11b 802.11g 802.11n 802.11ac 802.11ax\n    FIPS mode                 : No\n    Authentication and cipher supported in infrastructure mode:\n                                Open            None\n                                WPA2-Personal   CCMP\n                                WPA3-Personal   CCMP"
                    }
                ],
                "note": "“Radio type” and “Channel” tell you what you really connect with. If your router supports Wi-Fi 6, but the card connects as 802.11n, check the standard and channel width in the router."
            },
            {
                "kind": "callout",
                "tone": "tip",
                "title": "Don't turn everything up to maximum",
                "html": "<p>100% transmit power and a 160 MHz channel do not always give the best result. Too wide a channel collects more interference, and too strong a signal may overexpose neighboring networks. In an apartment block, 80 MHz and a channel selected after scanning, rather than randomly, are often better.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: Wi-Fi slows down in the evening",
                "os": "cmd",
                "intro": "<p>Wi-Fi works fine during the day, in the evening YouTube buffers and the ping increases. How to determine if it's bandwidth congestion or an internet problem?</p>",
                "steps": [
                    "Measure the ping to the gateway: <code>ping -n 20 192.168.1.1</code>. High RTT and loss here already indicate a radio or local problem, not the supplier.",
                    "Check the signal quality: <code>netsh wlan show interfaces</code>. Below 60% and low transmission speed suggest range or interference.",
                    "Scan neighboring networks: <code>netsh wlan show networks mode=bssid</code>. Count how many networks broadcast on your channel.",
                    "Compare with a cable: connect the laptop via Ethernet and repeat the ping. If the cable works fine, the fault is in Wi-Fi.",
                    "Change the channel or band in the router (e.g. from 2.4 to 5 GHz), and then repeat the measurements. Change one thing at a time."
                ],
                "outro": "<p><strong>Conclusion:</strong> \"Slow in the evening\" is usually an increase in the number of customers and disruptions, not an ISP failure. Gateway measurement separates radio from the Internet. Only then is it worth calling the operator.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know which 2.4 GHz channels do not overlap.",
                    "I understand the trade-off between channel width and range.",
                    "I distinguish the 802.11ac standard from 802.11ax.",
                    "I ping the gateway before I blame the ISP."
                ]
            }
        ]
    },
    {
        "id": "m07-l2",
        "module": "m07",
        "title": "netsh wlan and signal diagnostics",
        "summary": "RSSI, profiles, WLAN report and dropped connections.",
        "lead": "Signal percentage in Windows is a smoothed estimate, not the full truth. For diagnosis you need BSSID, channel, baud rate and event history. netsh gives you all this without installing any programs.",
        "level": "core",
        "minutes": 15,
        "objectives": [
            "Read the signal quality and transmission speed",
            "Scan neighboring networks and BSSID",
            "Generate WLAN report",
            "Diagnose a dropped Wi-Fi connection"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "What \"Signal: 82%\" really says",
                "html": "<p>Windows maps RSSI (signal strength in dBm) to percentages. A value of 82% corresponds to approximately −58 dBm. It's a good signal, but it doesn't say anything about interference or how many clients are using the same access point.</p><p>What's more important is <strong>transmission speed</strong> (Tx/Rx rate) and <strong>stability</strong>. An 866 Mbps connection that drops to 6 Mbps every 30 seconds is worse than a stable 300 Mbps connection. To detect such spikes, use <code>netsh wlan show wlanreport</code> — it generates an HTML report with session and error history.</p>"
            },
            {
                "kind": "table",
                "title": "Approximate interpretation of the signal",
                "head": [
                    "Percentage",
                    "RSSI",
                    "Rating",
                    "Which usually means"
                ],
                "rows": [
                    [
                        "80–100%",
                        "−50 to −60 dBm",
                        "Very good",
                        "Close to the router, full speed"
                    ],
                    [
                        "60–79%",
                        "−60 to −70 dBm",
                        "Good",
                        "Stable, possible falls near walls"
                    ],
                    [
                        "40–59%",
                        "−70 to −80 dBm",
                        "Sufficient",
                        "Noticeable speed drops"
                    ],
                    [
                        "20–39%",
                        "−80 to −90 dBm",
                        "Weak",
                        "Breaking up, high latency"
                    ],
                    [
                        "0–19%",
                        "below −90 dBm",
                        "Very weak",
                        "The connection is practically unusable"
                    ]
                ],
                "note": "Indicative values. The quality is also influenced by SNR (signal to noise ratio). A −55 dBm signal with −90 dBm noise is better than −45 dBm with −50 dBm noise."
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "netsh wlan show networks mode=bssid",
                        "out": "Interface name : Wi-Fi\nThere are 3 networks currently visible.\n\nSSID 1 : Home-5G\n    Network type            : Infrastructure\n    Authentication          : WPA2-Personal\n    Encryption              : CCMP\n    BSSID 1                 : a4:2b:8c:11:02:31\n         Signal             : 82%\n         Radio type         : 802.11ax\n         Band               : 5 GHz\n         Channel            : 44\n\nSSID 2 : Dom-2G\n    Network type            : Infrastructure\n    Authentication          : WPA2-Personal\n    Encryption              : CCMP\n    BSSID 1                 : a4:2b:8c:11:02:30\n         Signal             : 54%\n         Radio type         : 802.11n\n         Band               : 2.4 GHz\n         Channel            : 6"
                    },
                    {
                        "cmd": "netsh wlan show wlanreport",
                        "out": "Report written to C:\\ProgramData\\Microsoft\\Windows\\WlanReport\\wlan-report-latest.html"
                    }
                ],
                "note": "The report opens in the browser. Shows sessions, disconnections, error causes and signal quality over time. This is the best free tool for \"Wi-Fi keeps disconnecting from time to time\"."
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "netsh wlan show profiles",
                        "out": "Profiles on interface Wi-Fi:\n\nGroup policy profiles (read only)\n---------------------------------\n    <None>\n\nUser profiles\n-------------\n    All User Profile : Home-5G\n    All User Profile : Dom-2G\n    All User Profile : Kawiarnia_Guest"
                    },
                    {
                        "cmd": "netsh wlan show profile name=\"Dom-5G\" key=clear",
                        "out": "Profile Home-5G on interface Wi-Fi:\n\n    SSID name              : \"Home-5G\"\n    Authentication         : WPA2-Personal\n    Cipher                 : CCMP\n    Security key           : Present\n    Key Content            : home-wifi-password"
                    }
                ],
                "note": "The key=clear parameter shows the saved Wi-Fi password in clear text. This is a tool for recovering your own password — not for spying on other people's computers."
            },
            {
                "kind": "callout",
                "tone": "danger",
                "title": "Wi-Fi password is visible locally",
                "html": "<p>Anyone with administrator privileges on your computer can read your saved Wi-Fi passwords. Don't leave the administrator account unlocked, don't share passwords in screenshots, and in the company, use certificates or individual accounts instead of one password for all.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: Wi-Fi disconnects every few minutes",
                "os": "cmd",
                "intro": "<p>Laptop loses Wi-Fi for 10-20 seconds, then reconnects. The router is far away, but the phone in the same place works stably. How to find the cause?</p>",
                "steps": [
                    "Generate report: <code>netsh wlan show wlanreport</code>, open HTML and check the disconnections and causes section.",
                    "Check the adapter's power management: Device Manager → Wi-Fi adapter → Properties → Power Management → uncheck \"Allow the computer to turn off this device.\"",
                    "Check if the laptop is not switching between 2.4 and 5 GHz. Set separate SSIDs for bands and assign the Device to one of them.",
                    "Update the card driver and router firmware. Check if the problem also occurs on the cable (for comparison).",
                    "In the report, check if disconnections correlate with roaming (BSSID change). If so, reduce the power or add an access point instead of increasing the transmit power."
                ],
                "outro": "<p><strong>Conclusion:</strong> dropped Wi-Fi is most often a driver, power saving, roaming, or interference problem — not \"bad internet\". The WLAN report turns guesses into data.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can read the BSSID, channel and baud rate.",
                    "I know that signal percentage is not the whole truth.",
                    "I can generate a WLAN report.",
                    "I check the card's power saving during disconnections."
                ]
            }
        ]
    },
    {
        "id": "m07-l3",
        "module": "m07",
        "title": "Ethernet, ARP and switching",
        "summary": "MAC, frames, VLANs and a loop that takes down the whole office.",
        "lead": "Layer 2 delivers frames within a single segment. The switch learns MAC addresses and makes decisions in microseconds. When a loop is created in this layer, the network can \"collapse\" without any error in the system.",
        "level": "core",
        "minutes": 15,
        "objectives": [
            "Explain the role of MAC and Ethernet frame",
            "Read the switch's MAC address table",
            "Distinguish between VLANs and IP subnets",
            "Recognize loop and broadcast storm"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Frame, MAC and switch",
                "html": "<p>In an Ethernet network, data travels in <strong>frames</strong>. Each frame has a source and destination MAC address. The switch reads the source address, stores it in the \"MAC → port\" table and sends the frame only to the port leading to the destination. If it does not know the address, it broadcasts the frame to all ports — this is <strong>flooding</strong>.</p><p>MAC is the physical address of the card (48 bits). IP is a logical address and can change. In one IP subnet you still need a MAC to deliver the frame. Therefore, ARP and switching must work together.</p>"
            },
            {
                "kind": "table",
                "title": "VLAN and subnet",
                "head": [
                    "Concept",
                    "Layer",
                    "What defines",
                    "Example"
                ],
                "rows": [
                    [
                        "VLAN",
                        "2",
                        "Isolated broadcast domain in a switch",
                        "VLAN 10 — Office"
                    ],
                    [
                        "IP subnet",
                        "3",
                        "Address range and route",
                        "192.168.10.0/24"
                    ],
                    [
                        "Trunk",
                        "2",
                        "Link carrying multiple VLANs (802.1Q)",
                        "Port to the router"
                    ],
                    [
                        "Accessport",
                        "2",
                        "Port assigned to one VLAN",
                        "Socket on the wall"
                    ],
                    [
                        "Gate",
                        "3",
                        "The router address for the subnet",
                        "192.168.10.1"
                    ]
                ],
                "note": "VLAN and subnet often go hand in hand, but they are not the same thing. You can have a VLAN with no subnets (e.g. only L2) and multiple subnets in one VLAN (bad idea)."
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Get-NetAdapter | Format-Table Name, MacAddress, LinkSpeed, Status -AutoSize",
                        "out": "Name             MacAddress        LinkSpeed Status\n----             ----------        --------- ------\nEthernet         00-1A-2B-3C-4D-5E 1 Gbps    Up\nWi-Fi            3C-58-C2-1A-7B-90 866.7 Mbps Up"
                    },
                    {
                        "cmd": "Get-NetNeighbor -InterfaceAlias \"Ethernet\" -AddressFamily IPv4 | Format-Table IPAddress, LinkLayerAddress, State -AutoSize",
                        "out": "IPAddress      LinkLayerAddress   State\n---------      ----------------   -----\n192.168.1.1    A4-2B-8C-11-02-31  Reachable\n192.168.1.10   00-1A-2B-3C-4D-5E  Reachable"
                    }
                ],
                "note": "On your laptop, you only see your own cards and your neighbors. You will see the MAC table of the entire switch through the management console (e.g. show mac address-table on Cisco)."
            },
            {
                "kind": "prose",
                "title": "Layer 2 loop",
                "html": "<p>Ethernet does not have a TTL field that would limit the frame's lifetime. If you connect two switches with two cables, the broadcast will start to loop and multiply. Effect: <strong>broadcast storm</strong>, all diodes lit, network unavailable to everyone.</p><p><strong>STP</strong> (Spanning Tree Protocol) solves this by blocking redundant ports. In small networks without STP, looping is a real risk — all it takes is someone plugging both ends of the cable into the same switch. Managed switches have protective functions (BPDU guard, loop guard), but they must be used first.</p>"
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "Loop symptoms",
                "html": "<p>All LEDs flash at the same rhythm, pings to the gateway are lost, and even local devices stop seeing each other. Restarting the switch helps for a while, because the loop returns after connecting. Solution: Physically locate the redundant cable and remove it, then implement STP and port documentation.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: The entire office lost its network",
                "os": "cmd",
                "intro": "<p>Suddenly all the computers in the office lose the network, the LEDs on the switch flash like crazy, and the ping to the gateway does not go through. What to do first?</p>",
                "steps": [
                    "Don't restart everything at once. Check if the problem is affecting the entire office or one segment — ask who else is not on the network.",
                    "Look at the switch diodes. Simultaneous, continuous blinking of all ports is a typical symptom of a broadcast storm or loop.",
                    "Unplug the suspicious cables one at a time, watching for traffic to calm down. Most often, the culprit is a new cable or a device added a while ago.",
                    "Check if someone has connected two cables between the same switches or a cheap switch with a loop.",
                    "Once stabilized, deploy STP, label ports and label cables. Add broadcast count monitoring to detect a problem faster next time."
                ],
                "outro": "<p><strong>Conclusion:</strong> Layer 2 has no \"reduce TTL\" mechanism. A loop is a physical problem of topology. The quickest diagnosis is to observe the diodes and cable insulation, not DNS analysis.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know that the switch learns MAC from source frames.",
                    "I distinguish between VLANs and IP subnets.",
                    "I recognize the symptoms of Layer 2 loops.",
                    "I know what STP is for and why it's worth enabling."
                ]
            }
        ]
    }
]);
    NQ.dataLang = 'pl';
})(window.NETQUEST);
