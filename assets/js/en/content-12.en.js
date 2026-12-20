/* NetQuest — moduł 12 (EN) */
(function (NQ) {
    'use strict';

    NQ.dataLang = 'en';
    NQ.addLessons([
    {
        "id": "m12-l1",
        "module": "m12",
        "title": "Network investigation methodology",
        "summary": "From symptom to cause without restarting everything.",
        "lead": "An experienced administrator does not have all the answers. Knows the order of questions. Methodology is more important than the number of referrals because it prevents you from fixing the symptoms instead of the causes.",
        "level": "ninja",
        "minutes": 15,
        "objectives": [
            "Define the problem in measurable terms",
            "Narrow down from layer 1 to application",
            "Pose and verify hypotheses one at a time",
            "Document the investigation so that it can be repeated"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Six steps that always work",
                "html": "<ol><li><strong>Define a symptom.</strong> \"The Internet is down\" is not a symptom. “Ping to 8.8.8.8 has 40% loss since 6pm, only on Wi-Fi” is a symptom.</li><li><strong>Set a scope.</strong> One computer or all? One network or all? Since when? What has changed?</li><li><strong>Get the facts.</strong> Addresses, route, DNS, ports, logs. Don't change anything yet.</li><li><strong>Make a hypothesis.</strong> \"I suspect Wi-Fi interference because the ping to the gateway only increases on channel 6.\"</li><li><strong>Test one variable.</strong> Change the channel or connect the cable — not both.</li><li><strong>Save the result.</strong> What helped, what didn't, what data. Next time you'll save an hour.</li></ol>"
            },
            {
                "kind": "table",
                "title": "Symptom → first question",
                "head": [
                    "Symptom",
                    "First check",
                    "Tool"
                ],
                "rows": [
                    [
                        "No internet on one PC",
                        "Address, gateway, gateway ping",
                        "ipconfig /all, ping"
                    ],
                    [
                        "No internet for everyone",
                        "Router WAN, ping public IP",
                        "router, ping 1.1.1.1"
                    ],
                    [
                        "Names don't work, IP works",
                        "DNS",
                        "nslookup, Resolve-DnsName"
                    ],
                    [
                        "Slow but steady",
                        "Bandwidth, link load",
                        "Task Manager, iperf3"
                    ],
                    [
                        "Disconnects",
                        "Logs, drivers, roaming",
                        "wlanreport, Event Viewer"
                    ],
                    [
                        "One port is not working",
                        "Listening, firewall, service",
                        "netstat, Test-NetConnection"
                    ],
                    [
                        "Works locally, not externally",
                        "NAT, CGNAT, firewall",
                        "tracert, public IP, router"
                    ],
                    [
                        "Works via cable, not Wi-Fi",
                        "Radio, channel, RSSI",
                        "netsh wlan"
                    ]
                ],
                "note": "Select the first question that narrows the area the most. Don't start with the most complicated tool."
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "Don't change two things at once",
                "html": "<p>If you change the DNS, Wi-Fi channel and restart the router in one session, you won't know what helped. And if the problem comes back, you won't be able to reproduce it. One change, one measurement, one note.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: video calls stutter in the afternoon",
                "intro": "<p>User reports that after 2 p.m. video calls drop out, but the rest of the internet works. How to conduct an investigation?</p>",
                "steps": [
                    "Define the symptom: Do all video apps freeze or just one? Is the problem affecting one computer or the entire office? Is it also happening on cable?",
                    "Measure latency and loss to the gateway and to the video conferencing server: <code>ping -n 50 192.168.1.1</code>, then <code>pathping</code> to the service.",
                    "Check the connection load during problem hours: Task Manager → Performance → Network, and router statistics. Maybe someone is running backups or updates.",
                    "Check Wi-Fi: <code>netsh wlan show interfaces</code> (signal, rate) and WLAN report. If the problem is only on Wi-Fi, check the channel and number of clients.",
                    "Check QoS or prioritization. Videoconferencing is sensitive to jitter and loss, not just bandwidth. A quick speedtest will not detect jitter.",
                    "Make one change: limit backups during peak hours or switch calls to cable. Measure again and record the result."
                ],
                "outro": "<p><strong>Conclusion:</strong> \"slow internet\" and \"stuttering video\" are different problems. Video requires low jitter and low loss. The methodology allows you to separate throughput from quality.</p>"
            },
            {
                "kind": "checklist",
                "title": "Your ninja toolkit",
                "items": [
                    "I have a note template: symptom, scope, measurements, hypothesis, result.",
                    "I start with the simplest test that narrows down the area.",
                    "I'm changing one thing at a time.",
                    "I record IP addresses and measurement times, not just \"working/not working\"."
                ]
            }
        ]
    },
    {
        "id": "m12-l2",
        "module": "m12",
        "title": "Packet capture",
        "summary": "pktmon, Wireshark and tcpdump — what's really going on in the cable.",
        "lead": "Application logs tell you what the application is thinking. Packets tell you what really arrived. Capture is the final arbiter of the \"it's not my fault\" argument.",
        "level": "ninja",
        "minutes": 17,
        "objectives": [
            "Start capture on Windows via pktmon",
            "Use capture and display filters",
            "Recognize TCP retransmission and reset",
            "Be careful with sensitive data"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Capture filter vs display filter",
                "html": "<p><strong>The capture filter</strong> decides what goes into the file. It's efficient, but irreversible — what you don't catch, you don't analyze. The <strong>Display filter</strong> works on already collected packages and can be changed at will. In Wireshark, the display filters are richer, so it's often better to catch more and narrow it down later.</p><p>In Windows you have <code>pktmon</code> built in. It has no graphical interface, but it can save traffic to ETL and convert it to text. For deeper analysis, use Wireshark on the pcap/etl.</p> file"
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe (admin)",
                "entries": [
                    {
                        "cmd": "pktmon start --capture --pkt-size 128",
                        "out": "Logger started.\nCapture Type: Real-time\nPackets: 0\nDropped: 0"
                    },
                    {
                        "cmd": "pktmon stop",
                        "out": "Logger stopped.\nPackets: 1482\nDropped: 0\nLog file: PktMon.etl"
                    },
                    {
                        "cmd": "pktmon format PktMon.etl -o net.txt",
                        "out": "Processing PktMon.etl...\nDone.\nOutput file: net.txt"
                    }
                ],
                "note": "--pkt-size 128 limits writing to headers, which is sufficient for TCP/IP parsing and prevents writing the entire content. For application analysis, increase the size consciously."
            },
            {
                "kind": "table",
                "title": "Wireshark filters that solve 80% of problems",
                "head": [
                    "Filter",
                    "What it shows"
                ],
                "rows": [
                    [
                        "<code>ip.addr == 192.168.1.42</code>",
                        "Traffic for this host"
                    ],
                    [
                        "<code>tcp.port == 443</code>",
                        "HTTPS"
                    ],
                    [
                        "<code>dns</code>",
                        "DNS queries and responses"
                    ],
                    [
                        "<code>tcp.flags.syn == 1 && tcp.flags.ack == 0</code>",
                        "Attempts to establish a connection"
                    ],
                    [
                        "<code>tcp.analysis.retransmission</code>",
                        "TCP retransmissions"
                    ],
                    [
                        "<code>tcp.analysis.zero_window</code>",
                        "Zero window — recipient can't keep up"
                    ],
                    [
                        "<code>tcp.flags.reset == 1</code>",
                        "Connection resets"
                    ],
                    [
                        "<code>http.request</code>",
                        "HTTP requests (no TLS)"
                    ],
                    [
                        "<code>tls.handshake</code>",
                        "TLS handshake"
                    ],
                    [
                        "<code>icmp</code>",
                        "Ping and ICMP errors"
                    ]
                ],
                "note": "You enter display filters in the Wireshark bar. Don't confuse them with the capture filter (BPF), which has a different syntax."
            },
            {
                "kind": "prose",
                "title": "What to read in TCP",
                "html": "<p>TCP connection starts with <strong>SYN → SYN-ACK → ACK</strong>. If you see repeated SYNs with no response, the packet is being lost or the port is being filtered. If you see SYN, SYN-ACK, and then RST, the service is rejecting the connection. If data is transmitted but retransmissions occur, packets are lost somewhere.</p><p><strong>Zero window</strong> means that the recipient cannot keep up with processing the data. <strong>Window full</strong> and a low window suggest application overload, not network overload. This is an important distinction: adding bandwidth will not help if the application does not read from the socket.</p>"
            },
            {
                "kind": "callout",
                "tone": "danger",
                "title": "Pcap is personal data",
                "html": "<p>Captured traffic may include passwords, session cookies, email addresses, and document content. Treat pcap files as sensitive data: encrypt, restrict access, delete after analysis. Check the company's policy and legal basis for interception.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: Application connects with a delay of 3 seconds",
                "os": "cmd",
                "intro": "<p>After entering the address, the application \"thinks\" for 3 seconds before showing anything. The server responds quickly when you ask him directly. How to check where time is going?</p>",
                "steps": [
                    "Measure stages: <code>curl.exe -w \"DNS: %{time_namelookup} TCP: %{time_connect} TLS: %{time_appconnect} Total: %{time_total}\" -o NUL -s https://aplikacja</code>. See which stage is long.",
                    "If DNS is long, check that the system is not trying IPv6 first and then IPv4. Compare <code>ping -4</code> and <code>ping -6</code> and <code>Resolve-DnsName</code> times.",
                    "Run capture: <code>pktmon start --capture --pkt-size 128</code>, reproduce the problem, stop and format.",
                    "In Wireshark, filter <code>dns</code> and <code>tcp.flags.syn == 1</code>. Check if the first SYN goes to the wrong address or if DNS returns an unreachable record first.",
                    "Check retransmissions: <code>tcp.analysis.retransmission</code>. If SYN is resent after ~1 s and ~3 s, it's a classic connection timeout, not a slow application.",
                    "Fix the cause: DNS record, IPv6 route or firewall. Do not increase application timeouts if the problem is in the network."
                ],
                "outro": "<p><strong>Conclusion:</strong> the delay has a stage. DNS, TCP, TLS and application are separate clocks. The capture shows which one actually stopped.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can start and stop pktmon.",
                    "I know the difference between a capture and display filter.",
                    "I recognize SYN, SYN-ACK, RST and retransmission.",
                    "I treat pcap files as sensitive data."
                ]
            }
        ]
    },
    {
        "id": "m12-l3",
        "module": "m12",
        "title": "Performance, jitter and MTU",
        "summary": "Latency, loss, TCP window and MTU black hole.",
        "lead": "Speed isn't everything. Videoconferencing can tolerate 5 Mbps, but cannot tolerate 10% loss. Understand the metrics and you will stop measuring the Internet \"by eye\".",
        "level": "ninja",
        "minutes": 17,
        "objectives": [
            "Distinguish between throughput, delay, jitter and loss",
            "Change the MTU and test it safely",
            "Read interface and TCP statistics",
            "Diagnose an \"MTU black hole\""
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Four metrics, four problems",
                "html": "<p><strong>Throughput</strong> is the maximum amount of data per second. <strong>Delay</strong> (latency) is the round time. <strong>Jitter</strong> is latency variability — the killer of VoIP calls. <strong>Loss</strong> is the percentage of packets that did not arrive. High throughput does not compensate for high jitter.</p><p>To measure throughput, use <code>iperf3</code> between two of your own hosts, rather than speedtesting a random server. For delay and loss — <code>ping</code> and <code>pathping</code>. For Wi-Fi quality — <code>netsh wlan show interfaces</code> and WLAN report.</p>"
            },
            {
                "kind": "table",
                "title": "Indicative values",
                "head": [
                    "Metric",
                    "Good",
                    "Wrong",
                    "Impact"
                ],
                "rows": [
                    [
                        "LAN delay",
                        "< 5 ms",
                        "> 20 ms",
                        "Interactivity"
                    ],
                    [
                        "Internet delay",
                        "< 50 ms",
                        "> 150 ms",
                        "Sites, games, RDP"
                    ],
                    [
                        "Jitter",
                        "< 10 ms",
                        "> 30 ms",
                        "VoIP, video"
                    ],
                    [
                        "Loss",
                        "< 0.5%",
                        "> 2%",
                        "Retransmissions, stuttering"
                    ],
                    [
                        "RSSI Wi-Fi",
                        "> −65 dBm",
                        "< −75 dBm",
                        "Speed and stability"
                    ],
                    [
                        "TCP retransmissions",
                        "< 1%",
                        "> 3%",
                        "Decrease in effective throughput"
                    ]
                ],
                "note": "Thresholds depend on the application. Online play will tolerate 80ms, but not 5% loss. Backup will eliminate the delay, but not the 20% loss."
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "netsh interface ipv4 show subinterfaces",
                        "out": "    MTU MediaSenseState Input bytes Output bytes Interface\n-------  ---------------  ----------------  ----------------  ---------\n   1500                1          184920331          20934112  Wi-Fi\n   1500                1           9203314           2093411  Ethernet\n  4294967295          1                 0                 0  Loopback Pseudo-Interface 1"
                    },
                    {
                        "cmd": "netsh int tcp show global",
                        "out": "Parametry Receive Window Auto-Tuning Level : normal\nAdd-On Congestion Control Provider : default\nECN Capability : disabled\nRFC 1323 Timestamps : allowed\nInitial RTO : 3000\nReceive Segment Coalescing State : enabled\nNon Sack RTT Resiliency : disabled\nMax SYN Retransmissions : 2"
                    },
                    {
                        "cmd": "Get-NetAdapterStatistics -Name \"Wi-Fi\" | Format-List Name, ReceivedBytes, SentBytes, ReceivedUnicastPackets, OutboundUnicastPackets",
                        "out": "Name                    : Wi-Fi\nReceivedBytes           : 184920331\nSentBytes               : 20934112\nReceivedUnicastPackets  : 142331\nOutboundUnicastPackets  : 98211"
                    }
                ],
                "note": "MTU 1500 is an Ethernet standard. Statistics growing rapidly in the background may indicate updates or backups. Check them in context, not in isolation."
            },
            {
                "kind": "prose",
                "title": "MTU and the black hole",
                "html": "<p><strong>MTU</strong> is the largest packet an interface can send without fragmentation. Ethernet has 1500 bytes, but VPNs, PPPoE and some tunnels reduce that value. When a packet is too large and has the DF (Don't Fragment) flag set, the router should send back ICMP \"Packet Too Big\". If ICMP is blocked, the sender never finds out — an <strong>MTU black hole</strong> is created.</p><p>Symptom: small sites work, large downloads hang, SSH logs in but \"hangs\" after you type a longer command. Test: <code>ping -f -l 1472 8.8.8.8</code>. 1472 + 28 bytes of headers = 1500. If 1472 doesn't get through, keep lowering it until you find the maximum.</p>"
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "ping -f -l 1472 8.8.8.8",
                        "out": "Study 8.8.8.8 with 1472 bytes of data:\nReply from 8.8.8.8: bytes=1472 time=14ms TTL=117\nReply from 8.8.8.8: bytes=1472 time=14ms TTL=117"
                    },
                    {
                        "cmd": "ping -f -l 1473 8.8.8.8",
                        "out": "Study 8.8.8.8 with 1473 bytes of data:\nThe packet requires fragmentation, but the DF flag is set.\nThe request timed out."
                    }
                ],
                "note": "Maximum payload 1472 with MTU 1500. In VPNs the maximum is often 1400-1420. If you find a smaller value, set the interface MTU or MSS clamping on the router."
            },
            {
                "kind": "callout",
                "tone": "tip",
                "title": "MSS clamping on the router",
                "html": "<p>You cannot always change the MTU of all clients. Then enable \"TCP MSS clamping\" on the router (e.g. <code>ip tcp adjust-mss 1400</code> on Cisco) to have the router reduce the segment size in the TCP handshake. This fixes the black hole without touching every host.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: large files hang due to VPN",
                "intro": "<p>When connected to a VPN, email and websites work, but large file downloads stop after a few seconds. Small files pass through. What is the cause?</p>",
                "steps": [
                    "Check the MTU of the VPN interface: <code>netsh interface ipv4 show subinterfaces</code>. Compare with 1500.",
                    "Find the maximum packet without fragmentation: <code>ping -f -l 1472 8.8.8.8</code>, then reduce by 10 until successful. Add 28 to get the MTU.",
                    "Check if ICMP \"Packet Too Big\" is not blocked. If ping -f 1472 gives no error but large files are corrupting, you may have a black hole.",
                    "Set the MTU on the VPN interface: <code>netsh interface ipv4 set subinterface \"VPN\" mtu=1400 store=persistent</code> (name must be exact).",
                    "Alternatively, ask your VPN administrator for MSS clamping. This solution works for all customers and does not require local changes.",
                    "Retest large transfer. Check if the problem has not returned after changing networks (VPN may have different MTUs on different routes)."
                ],
                "outro": "<p><strong>Conclusion:</strong> \"works for small, doesn't work for big\" is a classic MTU signature. Don't increase timeouts — find the actual packet size and adjust the MTU/MSS.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I differentiate between throughput, delay, jitter and loss.",
                    "I can check the MTU and test it with ping -f.",
                    "I know what an MTU black hole is.",
                    "I know the difference between changing host MTU and MSS clamping on a router."
                ]
            }
        ]
    },
    {
        "id": "m12-l4",
        "module": "m12",
        "title": "Six investigations with solutions",
        "summary": "Real failure scenarios and full investigation.",
        "lead": "Knowledge only comes into play when a problem arises. Here are six situations where typical reflexes fail. Each has a hidden solution and justification.",
        "level": "ninja",
        "minutes": 20,
        "objectives": [
            "Combine tools into a coherent investigation flow",
            "Reject false hypotheses based on measurements",
            "Match the solution to the cause, not the symptom",
            "Document requests for the next person"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "How to use this lesson",
                "html": "<p>Read the scenario and try to plan the first three steps yourself first. Only then develop the solution. It's not about remembering the instructions, but about the order of the questions. Each investigation ends with a conclusion that can be recorded in the documentation.</p>"
            },
            {
                "kind": "solution",
                "title": "Investigation 1: \"Internet only works in Chrome\"",
                "intro": "<p>User says Chrome opens pages but Edge and email app don't. The system shows \"no internet connection\". What's really broken?</p>",
                "steps": [
                    "Check if it's cache/proxy in Chrome. Open the website in incognito mode and compare it with <code>curl.exe -I https://example.com</code>. If curl works, the network is good.",
                    "Check the proxy settings: <code>netsh winhttp show proxy</code> and Settings → Network → Proxy. Chrome often uses a system proxy, but may have its own extension.",
                    "Check DNS and connections: <code>Resolve-DnsName example.com</code>, <code>Test-NetConnection example.com -Port 443</code>. If both work, the problem is in the applications, not the network.",
                    "Check your firewall or application policy. Edge can be blocked by a rule and mail by a different port. Compare what exactly isn't working.",
                    "Check if \"no internet\" is just an NCSI icon. Windows measures connectivity by a specific address; if it is blocked, the icon lies and the internet works."
                ],
                "outro": "<p><strong>Conclusion:</strong> \"working in Chrome\" does not prove that the network is OK, but it often proves that the problem is in the application, proxy or NCSI pointer. Always test with a third-party tool, e.g. curl.</p>"
            },
            {
                "kind": "solution",
                "title": "Investigation 2: half of the ports in the new switch do not work",
                "intro": "<p>After adding the switch to the cabinet, only some of the sockets work. The cables are functional and the diodes are on. How is that possible?</p>",
                "steps": [
                    "Check if the ports are not administratively disabled or assigned to the wrong VLAN: <code>show interfaces status</code> and <code>show vlan brief</code>.",
                    "Check that the switch is unmanaged and has no configuration from a previous installation. New equipment sometimes comes with a configuration from a demo or from an integrator.",
                    "Check the trunk to the rest of the network: <code>show interfaces trunk</code>. If allowed VLAN does not include the users' VLAN, some ports will be isolated.",
                    "Check if the ports are in access mode to a VLAN that does not have a gateway. Addressing may work, but no routing.",
                    "Check for errors on ports: <code>show interfaces counters errors</code>. CRC, late collisions or runts may indicate a bad cable or duplex.",
                    "Compare the configuration with a working switch. Most often, the problem is VLAN or missing trunk, not damaged hardware."
                ],
                "outro": "<p><strong>Conclusion:</strong> \"Half the ports are down\" is usually not a hardware failure, but a configuration issue. VLAN, trunk and allowed list are the first places to check.</p>"
            },
            {
                "kind": "solution",
                "title": "Investigation 3: VPN connects, but corporate resources are unavailable",
                "intro": "<p>The VPN connects, the ping to the VPN gateway works, but the file server and intranet do not respond. What to check?</p>",
                "steps": [
                    "Check if routes to corporate networks are added: <code>Get-NetRoute | Where-Object InterfaceAlias -Like \"*VPN*\"</code>. No route to 10.0.0.0/8 means split tunneling or profile error.",
                    "Check DNS: <code>Resolve-DnsName server.company.lan</code>. If the name doesn't resolve, the VPN didn't pass the DNS server or suffixes.",
                    "Check if the VPN firewall is not blocking ports 445/443. Ping may work, but the service may not.",
                    "Check for subnet conflict: Your home network 192.168.1.0/24 may conflict with your work network. Then traffic to the \"corporate\" address goes locally.",
                    "Check permissions and VPN group. The connection may be working, but the policy is not to allow access to resources.",
                    "Compare with another user. If it works for him, the problem is in the account or profile, not the entire VPN."
                ],
                "outro": "<p><strong>Conclusion:</strong> VPN is not just a tunnel. These are routes, DNS, permissions and no subnet conflicts. \"Connected\" only means that the tunnel has been created.</p>"
            },
            {
                "kind": "solution",
                "title": "Investigation 4: the camera works on the LAN but not from the Internet",
                "intro": "<p>The IP camera responds to 192.168.1.60. Port forwarding is set on the router, but there is no external access. What are the possible causes?</p>",
                "steps": [
                    "Check if the camera is listening on 0.0.0.0 and not just localhost. Many cameras have a LAN-only interface — then port forwarding will not help.",
                    "Check the camera and router firewall. The rule must apply to the correct port and protocol (TCP/UDP).",
                    "Check CGNAT: compare the router's WAN address with the public IP. If it is 100.64.x.x or other private, the operator does not forward the traffic.",
                    "Check if you are testing externally. From the same network you may encounter a NAT hairpin and a false success.",
                    "Check if your operator is blocking the port. Some ISPs block 80/443, but rarely non-standard ports.",
                    "If it's CGNAT, use a VPN, IPv6, or cloud proxy. Do not expose the camera directly without changing the password and updating."
                ],
                "outro": "<p><strong>Conclusion:</strong> external access requires a public address and NAT control. The camera in the LAN behind CGNAT will not be available without an additional solution.</p>"
            },
            {
                "kind": "solution",
                "title": "Investigation 5: Full Wi-Fi signal, zero bandwidth",
                "intro": "<p>Windows shows 100% signal, but the transmission speed drops to 1 Mbps and the ping to the gateway is 500 ms. What's going on?</p>",
                "steps": [
                    "Check <code>netsh wlan show interfaces</code>: signal, receive/transmit rate, channel. A full signal at 1 Mbps indicates interference or a problem with the client, not with the range.",
                    "Check if there is any interfering device nearby: microwave, wireless camera, 2.4 GHz transmitter.",
                    "Scan neighboring networks: <code>netsh wlan show networks mode=bssid</code>. If your feed is crowded, change it.",
                    "Check if the router is not restricting the client via QoS or parental controls. 1 Mbps is a typical limit, not a random value.",
                    "Check the driver and WLAN report. If the issue only occurs on one device, it's the card/driver; if on all — router or interference.",
                    "Move the AP or use 5 GHz. A full signal does not mean a good SNR."
                ],
                "outro": "<p><strong>Conclusion:</strong> signal percentage is not bandwidth. Interference, QoS limit and driver can choke traffic with excellent coverage. Always check the transmission speed and channel.</p>"
            },
            {
                "kind": "solution",
                "title": "Investigation 6: after changing DNS, the company website does not work",
                "intro": "<p>After changing DNS to 1.1.1.1, the internal site <code>intranet.firma.lan</code> stopped opening and the public sites work. How to fix it?</p>",
                "steps": [
                    "Check if the name is internal: <code>nslookup intranet.firma.lan 1.1.1.1</code> will return NXDOMAIN because the public resolver does not know the private zone.",
                    "Check what DNS was before: <code>Get-DnsClientServerAddress</code> and DHCP configuration. The company DNS probably supported the split-horizon zone.",
                    "Restore corporate DNS for the corporate network or add a search suffix. Public DNS can be an addition, but it will not replace internal DNS.",
                    "Check cache: <code>ipconfig /flushdns</code>, then retry the query. The negative cache could be remembered by NXDOMAIN.",
                    "Check if the VPN is not enforcing its own DNS. Split tunneling without corporate DNS gives exactly this symptom.",
                    "Document: use corporate DNS for corporate network; public only as a backup for public domains."
                ],
                "outro": "<p><strong>Conclusion:</strong> Public DNS does not know your internal zone. Changing the resolver must take into account split-horizon and suffixes. \"Fast DNS\" is not always compatible with the company.</p>"
            },
            {
                "kind": "cards",
                "title": "Your toolbox",
                "items": [
                    {
                        "title": "Addressing",
                        "html": "ipconfig /all, Get-NetIPConfiguration, ip addr, ip route"
                    },
                    {
                        "title": "Communications",
                        "html": "ping, Test-NetConnection, tracert, pathping, mtr"
                    },
                    {
                        "title": "Names",
                        "html": "nslookup, Resolve-DnsName, dig, resolvectl"
                    },
                    {
                        "title": "Ports and services",
                        "html": "netstat -ano, Get-NetTCPConnection, ss -tulpn, nmap"
                    },
                    {
                        "title": "Layer 2",
                        "html": "arp -a, Get-NetNeighbor, netsh wlan, tcpdump"
                    },
                    {
                        "title": "Application",
                        "html": "curl.exe, Invoke-WebRequest, HTTP headers and codes"
                    }
                ]
            },
            {
                "kind": "checklist",
                "title": "The end of the path — what's next",
                "items": [
                    "I can plan an investigation before I type the first command.",
                    "I can justify each step with a measurement.",
                    "I solve the cause, not just the symptom.",
                    "I save my conclusions and configuration so that the next person doesn't have to start from scratch."
                ]
            }
        ]
    }
]);
    NQ.dataLang = 'pl';
})(window.NETQUEST);
