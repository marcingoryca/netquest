/* NetQuest — moduł 01 (EN) */
(function (NQ) {
    'use strict';

    NQ.dataLang = 'en';
    NQ.addLessons([
    {
        "id": "m01-l1",
        "module": "m01",
        "title": "Network in one sentence",
        "summary": "Packets, addresses and the path from click to server response.",
        "lead": "Before you type your first command, see what's really traveling between computers. This lesson lays out the vocabulary you will use by the end of the course.",
        "level": "start",
        "minutes": 12,
        "objectives": [
            "Distinguish between a local network, WAN and the Internet",
            "Explain the role of IP address, mask, gateway and DNS",
            "Trace the packet from the application to the server",
            "Recognize the client-server model in everyday services"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "The shortest possible definition",
                "html": "<p><strong>A computer network is a set of devices that exchange data according to common rules.</strong> It's not about cables or Wi-Fi — these are just a medium. The essence is the contract: how to address the recipient, how to divide the data and how to confirm that it has arrived.</p><p>Modern networks divide data into <strong>packets</strong>. A short message may fit into one package, but a website, video or system update contains thousands of smaller pieces. Each packet travels separately and the recipient's computer puts them back together. This allows multiple devices to use one link at the same time — the packets simply intertwine.</p><p>Scale matters. <strong>LAN</strong> is a local network: home, office, cafe. <strong>WAN</strong> connects local networks over a larger area — e.g. company branches or an Internet provider with customers. The <strong>Internet</strong> is a network of networks: a huge collection of interconnected LANs and WANs that use a common IP protocol.</p>"
            },
            {
                "kind": "table",
                "title": "Four concepts you need to understand",
                "head": [
                    "Concept",
                    "What he does",
                    "Good analogy"
                ],
                "rows": [
                    [
                        "<strong>IP address</strong>",
                        "Identifies an interface on the network. In IPv4 it is 32 bits, written as four numbers, e.g. <code>192.168.1.42</code>.",
                        "Home address — without it the letter will not be delivered."
                    ],
                    [
                        "<strong>Subnet mask</strong>",
                        "Tells which part of the address describes the network and which part describes the hosts. <code>/24</code> means 24 bits of the network.",
                        "Boundary between street and house number."
                    ],
                    [
                        "<strong>Default gateway</strong>",
                        "The router that receives traffic going outside your subnet.",
                        "Building reception — directs you to other buildings."
                    ],
                    [
                        "<strong>DNS</strong>",
                        "Translates names, e.g. <code>example.com</code>, to IP addresses.",
                        "Internet phone book."
                    ]
                ],
                "note": "Remember the order: address and mask first, then gateway, finally DNS. Each of these elements can be diagnosed separately."
            },
            {
                "kind": "prose",
                "title": "What happens after you type an address",
                "html": "<p>You type <code>https://example.com</code> into your browser. Several things happen in the background, usually within milliseconds:</p><ol><li><strong>DNS</strong> translates the name into an IP address. If the result is already cached, the query may never leave the computer.</li><li><strong>The system chooses a route.</strong> It checks whether the address is in your subnet. If not, the packet goes to the default gateway.</li><li><strong>TCP or QUIC</strong> establishes a connection to port 443 on the server. It is a kind of handshake: \"can you hear me, can we talk?\".</li><li><strong>TLS</strong> encrypts the channel, and <strong>HTTP</strong> sends the request and receives the response.</li><li>Packets return through successive routers. The browser assembles the response and renders the page.</li></ol><p>Each of these steps can be checked separately. That is exactly what network diagnostics do: they do not guess, they narrow down which stage is failing.</p>"
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "ping -n 4 example.com",
                        "out": "Testing example.com [93.184.216.34] with 32 bytes of data:\nResponse from 93.184.216.34: bytes=32 time=12ms TTL=56\nResponse from 93.184.216.34: bytes=32 time=11ms TTL=56\nResponse from 93.184.216.34: bytes=32 time=13ms TTL=56\nResponse from 93.184.216.34: bytes=32 time=12ms TTL=56\n\nPing statistics for 93.184.216.34:\n    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),"
                    },
                    {
                        "cmd": "ipconfig | findstr /i \"IPv4 Gateway\"",
                        "out": "   IPv4 address. . . . . . . . . . . . . :192.168.1.42\n   Default gateway. . . . . . . . . . . : 192.168.1.1"
                    }
                ],
                "note": "The first command confirms that the name has been resolved and that the responses are coming back. The second one shows your address and the router through which you go outside."
            },
            {
                "kind": "callout",
                "tone": "tip",
                "title": "Why packets and not one stream?",
                "html": "<p>If the entire page had to arrive as one unbreakable block, any disruption would mean a retransmission. Division into packets allows only the missing fragment to be retransmitted, and different applications can use the link in parallel. Price: Packets may be lost, duplicated or arrive out of order. The transport layer (TCP) organizes them and ensures completeness.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: one site works, the other doesn't",
                "os": "powershell",
                "intro": "<p>A friend says: \"The Internet works because YouTube opens, but our company website does not.\" How to approach this without restarting the router?</p>",
                "steps": [
                    "Check connectivity to the public IP address: <code>ping 1.1.1.1</code>. If it works, the network layer and output to the world are operational.",
                    "Check the name resolution: <code>nslookup ourcompany.example</code>. No response or wrong address indicates a DNS problem, not an Internet problem.",
                    "Check the specific service port: <code>Test-NetConnection ourcompany.example -Port 443</code>. Ping itself says nothing about whether the web server is accepting connections.",
                    "Compare the result with another network or phone in the hotspot. This separates the local DNS/firewall issue from a server-side failure."
                ],
                "entries": [
                    {
                        "cmd": "Test-NetConnection naszastrona.pl -Port 443",
                        "out": "ComputerName     : ourcompany.example\nRemoteAddress    : 203.0.113.24\nRemotePort       : 443\nInterfaceAlias   : Wi-Fi\nSourceAddress    : 192.168.1.42\nTcpTestSucceeded : True"
                    }
                ],
                "outro": "<p><strong>Conclusion:</strong> \"the Internet works\" is an oversimplification. You check the addressing, route, DNS and service separately. Only four results together allow us to identify the culprit.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know the difference between an IP address and a MAC address.",
                    "I understand why there is a subnet mask and default gateway.",
                    "I can explain why the data is split into packets.",
                    "I know that DNS translates a name to an IP address, not the other way around."
                ]
            }
        ]
    },
    {
        "id": "m01-l2",
        "module": "m01",
        "title": "The OSI model and the TCP/IP stack",
        "summary": "Seven layers, encapsulation and symptom mapping to layers.",
        "lead": "OSI is not a theory to be recited. This is a map that tells you where to look for the problem and how to name what you see in the terminal.",
        "level": "start",
        "minutes": 14,
        "objectives": [
            "Name the seven layers of OSI and their tasks",
            "Bind OSI to the four-layer TCP/IP stack",
            "Explain encapsulation from application to cable",
            "Assign the typical symptom to the appropriate layer"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Who needs a layer model",
                "html": "<p>Imagine if each application had to deal with cabling, addressing, retransmission and encryption itself. This would be unsustainable. The layering model divides this responsibility: the application says <em>what</em> it wants to send, and the lower layers decide <em>how</em> to deliver it.</p><p><strong>OSI</strong> has seven layers and is the reference model — used for conversation and diagnosis. <strong>TCP/IP</strong> has four layers and describes the real stack that the system uses. They do not compete: OSI is the concept map, TCP/IP is the implementation.</p>"
            },
            {
                "kind": "table",
                "title": "The seven layers of OSI in practice",
                "head": [
                    "#",
                    "Layer",
                    "Task",
                    "What you will encounter"
                ],
                "rows": [
                    [
                        "7",
                        "<strong>Application</strong>",
                        "Protocols used by the program",
                        "HTTP, DNS, SMTP, SSH"
                    ],
                    [
                        "6",
                        "<strong>Presentation</strong>",
                        "Format, encoding, encryption",
                        "TLS, JPEG, UTF-8"
                    ],
                    [
                        "5",
                        "<strong>Session</strong>",
                        "Maintaining conversation between applications",
                        "sessions, RPC, sockets"
                    ],
                    [
                        "4",
                        "<strong>Transport</strong>",
                        "Ports, reliability, order",
                        "TCP, UDP, QUIC"
                    ],
                    [
                        "3",
                        "<strong>Networks</strong>",
                        "Logical addresses and route selection",
                        "IP, ICMP, routing"
                    ],
                    [
                        "2",
                        "<strong>Data Links</strong>",
                        "Physical addresses, frames, medium access",
                        "Ethernet, Wi-Fi, ARP, VLAN"
                    ],
                    [
                        "1",
                        "<strong>Physical</strong>",
                        "Bits, cables, radio waves",
                        "cable, connector, Wi-Fi channel"
                    ]
                ],
                "note": "Practical simplification: think of layers 5-7 together as an \"application\". In TCP/IP it is one application layer."
            },
            {
                "kind": "prose",
                "title": "Encapsulation in thirty seconds",
                "html": "<p>When you send an HTTP request, the data goes down the stack and each layer adds its own header:</p><ul><li><strong>Application:</strong> \"GET / HTTP/1.1\" + headers.</li><li><strong>Transport:</strong> TCP adds the source and destination ports (e.g. 52344 → 443) and the number sequence.</li><li><strong>Network:</strong> IP adds source and destination addresses and TTL.</li><li><strong>Link:</strong> Ethernet/Wi-Fi adds MAC addresses and creates a frame.</li><li><strong>Physics:</strong> the frame becomes a string of bits on a cable or a radio wave.</li></ul><p>At the receiving end, the opposite happens: each layer removes its own header and passes the rest up. The router looks mainly at the IP header, the switch at the Ethernet header, and the web server only at the HTTP request.</p>"
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Test-NetConnection example.com -Port 443",
                        "out": "ComputerName     : example.com\nRemoteAddress    : 93.184.216.34\nRemotePort       : 443\nInterfaceAlias   : Wi-Fi\nSourceAddress    : 192.168.1.42\nTcpTestSucceeded : True"
                    }
                ],
                "note": "One command touches several layers: resolves a name (DNS, layer 7), selects a route (IP, layer 3), opens a TCP socket (layer 4), and uses the Wi-Fi interface (layer 2). A \"True\" result does not yet tell you whether the server will return the correct page — only that the port is accepting connections."
            },
            {
                "kind": "callout",
                "tone": "tip",
                "title": "A way to remember",
                "html": "<p>From the bottom: <strong>P</strong> hysical, <strong>D</strong> ata Link, <strong>N</strong> etwork, <strong>T</strong> ransport, <strong>S</strong> ession, <strong>P</strong> resentation, <strong>A</strong> pplication. Just remember that data grows from bits to meaning. Don't learn the names in isolation — for each layer, think of one command or symptom that represents it.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: which layer to look for?",
                "intro": "<p>You have four symptoms. Adjust the layer and the first diagnostic command before you start changing anything.</p>",
                "steps": [
                    "<strong>No LED on the Ethernet port and \"cable disconnected\".</strong> Layer 1. Check the cable, port and other end — no system command will fix this.",
                    "<strong>Ping to 192.168.1.1 works, ping to <code>google.com</code> does not.</strong> First DNS (application), then route. Use <code>nslookup google.com</code> and <code>ping 8.8.8.8</code>.",
                    "<strong>Ping the server works, but the browser does not open the page.</strong> Transport/application layer: check port 443 with <code>Test-NetConnection</code> and HTTP code with <code>curl -I</code>.",
                    "<strong>Everything works locally, but not from another network.</strong> NAT, firewall or port forwarding — layer 3/4 on the router side. Return to module 06."
                ],
                "outro": "<p><strong>Rule:</strong> always start from the bottom, but don't start from scratch. If your computer has the correct address and gateway, Layer 1-3 is most likely working. Going down only makes sense when higher layers give conflicting signals.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can identify the layer for TCP, IP, Ethernet and HTTP.",
                    "I understand that a router primarily operates at Layer 3 and a switch operates at Layer 2.",
                    "I know what encapsulation and decapsulation are.",
                    "I can match the first command to the symptom from layers 1, 3 and 7."
                ]
            }
        ]
    },
    {
        "id": "m01-l3",
        "module": "m01",
        "title": "IPv4, masks and subnets",
        "summary": "Network address, broadcast and host range — no calculator required.",
        "lead": "The subnet mask is not a random string of numbers. This is the boundary that tells the computer who it can look for directly and who it must send the packet to through the gateway.",
        "level": "start",
        "minutes": 16,
        "objectives": [
            "Read the IPv4 address, mask and prefix",
            "Calculate network address, broadcast and host range",
            "Recognize private, public and link-local addresses",
            "Diagnose the address in the APIPA range"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "An address is two pieces of information",
                "html": "<p>IPv4 has 32 bits, written as four octets: <code>192.168.1.42</code>. The address itself is not enough — you need a mask that divides it into <strong>network</strong> part and <strong>host</strong> part.</p><p>The notation <code>192.168.1.42/24</code> means that the first 24 bits (three octets) describe the network, and the remaining 8 bits describe a specific device. The network address is <code>192.168.1.0</code>, broadcast <code>192.168.1.255</code>, and hosts are in the range <code>192.168.1.1–254</code>. The network and broadcast addresses are reserved, so there are 254 available addresses.</p><p>Two computers are in the same subnet only if their addresses, after applying a mask, give the same network address. This is why a poorly positioned mask can \"lose\" a neighbor, even though the cable and Wi-Fi work.</p>"
            },
            {
                "kind": "table",
                "title": "The masks you will encounter most often",
                "head": [
                    "Prefix",
                    "Mask",
                    "Host addresses",
                    "Typical use"
                ],
                "rows": [
                    [
                        "/24",
                        "255.255.255.0",
                        "254",
                        "Home, small office"
                    ],
                    [
                        "/25",
                        "255.255.255.128",
                        "126",
                        "Division of the /24 network into two parts"
                    ],
                    [
                        "/26",
                        "255.255.255.192",
                        "62",
                        "VLAN or guest segment"
                    ],
                    [
                        "/27",
                        "255.255.255.224",
                        "30",
                        "Small point subnetwork"
                    ],
                    [
                        "/28",
                        "255.255.255.240",
                        "14",
                        "Management segment"
                    ],
                    [
                        "/29",
                        "255.255.255.248",
                        "6",
                        "Access points, devices"
                    ],
                    [
                        "/30",
                        "255.255.255.252",
                        "2",
                        "Point-to-point link"
                    ],
                    [
                        "/31",
                        "255.255.255.254",
                        "2*",
                        "Modern p2p connections (RFC 3021)"
                    ],
                    [
                        "/32",
                        "255.255.255.255",
                        "1",
                        "Single host/route"
                    ]
                ],
                "note": "* There is no network or broadcast address in /31 — both addresses can be hosts. This is an exception to the classic rule."
            },
            {
                "kind": "prose",
                "title": "How to count subnets in your head",
                "html": "<p>Example: <code>192.168.10.77/26</code>. The /26 mask denotes blocks of 64 addresses (256 − 192 = 64). Network addresses start at 64: <code>.0</code>, <code>.64</code>, <code>.128</code>, <code>.192</code>.</p><ul><li><strong>Network address:</strong> 192.168.10.64 (highest multiple 64, which does not exceed 77).</li><li><strong>Broadcast:</strong> 192.168.10.127 (last block address).</li><li><strong>Hosts:</strong> 192.168.10.65–192.168.10.126, i.e. 62 addresses.</li><li><strong>Mask:</strong> 255.255.255.192.</li></ul><p>For /27 the block has 32 addresses. For /28 — 16. Just remember that the number of addresses in the subnet is <code>2^(32−prefiks)</code> and there are two fewer hosts (except /31 and /32).</p>"
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Get-NetIPAddress -InterfaceAlias \"Wi-Fi\" -AddressFamily IPv4",
                        "out": "IPAddress         : 192.168.1.42\nInterfaceIndex    : 14\nInterfaceAlias    : Wi-Fi\nAddressFamily : IPv4\nPrefixLength      : 24\nPrefixOrigin      : Dhcp\nSuffixOrigin      : Dhcp\nAddressState      : Preferred\nValidLifetime     : 23:58:11\nPreferredLifetime : 23:58:11\nSkipAsSource      : False\nPolicyStore       : ActiveStore"
                    }
                ],
                "note": "PrefixLength is nothing else than the number of mask bits. PrefixOrigin \"Dhcp\" means that the address was assigned by the router. \"Manual\" would mean manual configuration."
            },
            {
                "kind": "table",
                "title": "Ranges you need to recognize",
                "head": [
                    "Range",
                    "Meaning",
                    "Notes"
                ],
                "rows": [
                    [
                        "10.0.0.0/8",
                        "Private (RFC 1918)",
                        "Large corporate networks"
                    ],
                    [
                        "172.16.0.0/12",
                        "Private (RFC 1918)",
                        "172.16–172.31"
                    ],
                    [
                        "192.168.0.0/16",
                        "Private (RFC 1918)",
                        "Houses in practice: /24"
                    ],
                    [
                        "127.0.0.0/8",
                        "Loopback",
                        "127.0.0.1 is \"this computer\""
                    ],
                    [
                        "169.254.0.0/16",
                        "Link-local / APIPA",
                        "No DHCP — address assigned in an emergency"
                    ],
                    [
                        "0.0.0.0",
                        "Undefined",
                        "Often the default route in the routing table"
                    ],
                    [
                        "224.0.0.0/4",
                        "Multicast",
                        "mDNS, streaming, routing"
                    ],
                    [
                        "255.255.255.255",
                        "Broadcast limited",
                        "Local network only"
                    ]
                ],
                "note": "If your computer has an address of 169.254.x.x, there is no point in checking the DNS or route. First look for DHCP."
            },
            {
                "kind": "solution",
                "title": "Exercise: 10.20.30.200/27",
                "intro": "<p>Enter the network address, broadcast, host range and mask. Try to count yourself first.</p>",
                "steps": [
                    "Mask /27 = 255.255.255.224. The block has 32 addresses (256 − 224 = 32).",
                    "Multiples of 32 in the last octet: 0, 32, 64, 96, 128, 160, 192, 224. Address 200 is in block 192–223.",
                    "Network address: 10.20.30.192. Broadcast: 10.20.30.223.",
                    "Hosts: 10.20.30.193–10.20.30.222. There are 30 of them (32 − 2).",
                    "The gateway must be in this range, e.g. 10.20.30.193. Address .192 and .223 are reserved."
                ],
                "outro": "<p><strong>Check:</strong> 200 is between 192 and 223, so the choice is correct. If the host had an address of 10.20.30.224/27, it would already belong to the next subnet — even though it only differs by one.</p>"
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "The most common error in the home network",
                "html": "<p>Two DHCP routers in one network distribute addresses from different pools. The computer gets the address from one subnet, and the gateway from the other — and there is \"no Internet\", although everything seems to be connected. Before you change anything in DNS, make sure the address, mask and gateway are consistent.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can calculate the network address and broadcast for /24–/30.",
                    "I know how many hosts have /26 and /27.",
                    "I recognize private address, loopback and APIPA.",
                    "I understand why the mask must be identical on both sides of the link."
                ]
            }
        ]
    },
    {
        "id": "m01-l4",
        "module": "m01",
        "title": "Ports, sockets and protocols",
        "summary": "TCP vs UDP, well-known ports and what \"listens\" really means.",
        "lead": "The IP address points to the computer. The port indicates a service on this computer. Without ports, one machine couldn't handle web, email and SSH at the same time.",
        "level": "start",
        "minutes": 13,
        "objectives": [
            "Explain the difference between TCP and UDP",
            "Identify the most important service ports",
            "Understand the concepts of socket and ephemeral port",
            "Distinguish between \"port closed\" and \"service not responding\""
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Port is the service number",
                "html": "<p>An IP address is like a building's address, and a port is like an apartment number. A web server listens on port 443, an SSH server on 22, and a DNS server on 53. When a browser connects to a server, it picks a random <strong>ephemeral port</strong> (usually 49152–65535) so that responses return to the right browser tab.</p><p>A pair of addresses and ports forms a <strong>socket</strong>. A connection is uniquely described by a four-tuple: source IP, source port, destination IP, destination port. That is why two browser tabs can connect to the same server at the same time — they have different source ports.</p>"
            },
            {
                "kind": "table",
                "title": "TCP or UDP?",
                "head": [
                    "Feature",
                    "TCP",
                    "UDP"
                ],
                "rows": [
                    [
                        "Connection",
                        "Established (SYN, SYN-ACK, ACK)",
                        "No connection"
                    ],
                    [
                        "Reliability",
                        "Retransmission, acknowledgments",
                        "No delivery guaranteed"
                    ],
                    [
                        "Order",
                        "Saved",
                        "Not preserved"
                    ],
                    [
                        "Overhead",
                        "Larger header and controls",
                        "Minimal"
                    ],
                    [
                        "Typical uses",
                        "HTTP/1.1, SSH, SMTP, SMB",
                        "DNS, DHCP, VoIP, games, QUIC"
                    ],
                    [
                        "When to choose",
                        "When completeness counts",
                        "When delay counts"
                    ]
                ],
                "note": "QUIC (HTTP/3) runs on UDP but implements reliability and congestion control itself. \"UDP = unreliable\" is a simplification — it is the transport layer that is unreliable, not the application."
            },
            {
                "kind": "table",
                "title": "Ports that are worth knowing by heart",
                "head": [
                    "Port",
                    "Service",
                    "Protocol",
                    "Notes"
                ],
                "rows": [
                    [
                        "22",
                        "SSH",
                        "TCP",
                        "Remote Console, SFTP"
                    ],
                    [
                        "25 / 587",
                        "SMTP",
                        "TCP",
                        "Outgoing mail, 587 from STARTTLS"
                    ],
                    [
                        "53",
                        "DNS",
                        "UDP/TCP",
                        "TCP with large responses and zones"
                    ],
                    [
                        "80",
                        "HTTP",
                        "TCP",
                        "Frequently redirects to 443"
                    ],
                    [
                        "123",
                        "NTP",
                        "UDP",
                        "Time synchronization"
                    ],
                    [
                        "161",
                        "SNMP",
                        "UDP",
                        "Device monitoring"
                    ],
                    [
                        "443",
                        "HTTPS",
                        "TCP",
                        "HTTP/3 uses UDP/443"
                    ],
                    [
                        "445",
                        "SMB",
                        "TCP",
                        "Windows shares"
                    ],
                    [
                        "3389",
                        "RDP",
                        "TCP",
                        "Remote Desktop"
                    ],
                    [
                        "5353",
                        "mDNS",
                        "UDP",
                        ".local, printer names"
                    ]
                ],
                "note": "Ports 0–1023 are well-known ports. Registered ones occupy 1024–49151, and dynamic/ephemeral ones occupy 49152–65535."
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "netstat -ano | findstr :443",
                        "out": "  TCP    192.168.1.42:52344     93.184.216.34:443      ESTABLISHED     4120\n  TCP    192.168.1.42:52351     93.184.216.34:443      ESTABLISHED     4120\n  TCP    0.0.0.0:443            0.0.0.0:0              LISTENING       2216"
                    }
                ],
                "note": "Columns: local address:port, remote address:port, state, PID. \"LISTENING\" on 0.0.0.0:443 indicates a service waiting on all interfaces. \"ESTABLISHED\" is an active connection. PID 4120 can be indicated in the Task Manager."
            },
            {
                "kind": "callout",
                "tone": "info",
                "title": "\"Port closed\" does not always mean \"blocked\"",
                "html": "<p>No listening and firewall blocking give a similar symptom from the outside: the connection is not established. The difference is on the host side. First check if the service is listening at all (<code>netstat -ano</code>), and only then check the firewall rules. Opening a port that isn't listening will do nothing.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: localhost:3000 is not responding",
                "os": "powershell",
                "intro": "<p>You run the web application locally. The browser shows \"Unable to connect to localhost:3000\". How to check if the problem is in the application or on the network?</p>",
                "steps": [
                    "Check if anything is listening on port 3000: <code>Get-NetTCPConnection -LocalPort 3000 -State Listen</code>. No result = the application did not start or selected a different port.",
                    "Check the owner process: column <code>OwningProcess</code>, then <code>Get-Process -Id &lt;PID&gt;</code>. Make sure it's your app and not another program.",
                    "Test connection: <code>Test-NetConnection 127.0.0.1 -Port 3000</code>. If the listener exists and the test passes, the problem is in the application (e.g. incorrect HTTP response), not in the network.",
                    "If there is no listening, check the server logs and what interface it is connected to. A server associated solely with <code>127.0.0.1</code> will not be accessible from a phone on the same network."
                ],
                "entries": [
                    {
                        "cmd": "Test-NetConnection 127.0.0.1 -Port 3000",
                        "out": "ComputerName     : 127.0.0.1\nRemoteAddress    : 127.0.0.1\nRemotePort       : 3000\nInterfaceAlias   : Loopback Pseudo-Interface 1\nSourceAddress    : 127.0.0.1\nTcpTestSucceeded : True"
                    }
                ],
                "outro": "<p><strong>Conclusion:</strong> localhost bypasses the physical network but still uses the TCP/IP stack. This is the purest test of “if a service is alive.” Only then is it worth checking the firewall and external access.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know the difference between a port and an IP address.",
                    "I know ports 22, 53, 80, 443, 445 and 3389.",
                    "I understand what the ephemeral port is for.",
                    "I can distinguish the LISTENING state from the ESTABLISHED state."
                ]
            }
        ]
    }
]);
    NQ.dataLang = 'pl';
})(window.NETQUEST);
