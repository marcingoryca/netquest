/* NetQuest — moduł 11 (EN) */
(function (NQ) {
    'use strict';

    NQ.dataLang = 'en';
    NQ.addLessons([
    {
        "id": "m11-l1",
        "module": "m11",
        "title": "IPv6 addresses without panic",
        "summary": "Notation, prefixes and address types in practice.",
        "lead": "IPv6 only looks foreign until you see its logic. 128 bits, a fixed /64 prefix, and some clear address types are all you need to get started.",
        "level": "advanced",
        "minutes": 15,
        "objectives": [
            "Clean and compress an IPv6 address",
            "Distinguish between global unicast, link-local and unique local",
            "Check IPv6 addresses in Windows",
            "Understand why /64 is the standard"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "128 bits, eight groups",
                "html": "<p>An IPv6 address is 128 bits long, written as eight groups of four hexadecimal digits: <code>2001:0db8:0001:0002:0000:0000:0000:0042</code>. There are two compression rules: leading zeros in a group can be omitted, and one string of zeros can be replaced with a double colon. We write the above address as <code>2001:db8:1:2::42</code>.</p><p>The double colon can only appear once — otherwise the number of groups would not be reproducible. The prefix acts as an IPv4 mask: <code>/64</code> marks the first 64 bits as part of the network. In LANs, the standard is /64, because SLAAC needs exactly 64 bits for the interface identifier.</p>"
            },
            {
                "kind": "table",
                "title": "Address types you need to recognize",
                "head": [
                    "Prefix",
                    "Type",
                    "Meaning"
                ],
                "rows": [
                    [
                        "2000::/3",
                        "Global unicast",
                        "Publicly routable, equivalent to public IPv4"
                    ],
                    [
                        "fc00::/7",
                        "Unique local (ULA)",
                        "Local, equivalent to private; fd00::/8 in practice"
                    ],
                    [
                        "fe80::/10",
                        "Link-local",
                        "Only within a link, created automatically"
                    ],
                    [
                        "ff00::/8",
                        "Multicast",
                        "Broadcast equivalent, but with groups"
                    ],
                    [
                        "::1",
                        "Loopback",
                        "This computer, equivalent to 127.0.0.1"
                    ],
                    [
                        "::",
                        "Unspecified",
                        "No address, used in RS/DHCPv6"
                    ],
                    [
                        "::ffff:0:0/96",
                        "IPv4-mapped",
                        "IPv4 representation in the socket API"
                    ]
                ],
                "note": "IPv6 has no broadcast. Instead it uses multicast, e.g. ff02::1 (all nodes) and ff02::2 (all routers)."
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "ipconfig | findstr /i \"IPv6\"",
                        "out": "   IPv6 address . . . . . . . . . . . . . :2001:db8:1:2::42(Preferred)\n   Temporary IPv6 address . . . . . . . : 2001:db8:1:2:1234:5678:9abc:def0(Preferred)\n   Default gateway . . . . . . . . . . . :fe80::1%14"
                    },
                    {
                        "cmd": "ping -6 -n 3 2606:4700:4700::1111",
                        "out": "Study 2606:4700:4700::1111 with 32 bytes of data:\nReply from 2606:4700:4700::1111: time=12ms\nReply from 2606:4700:4700::1111: time=11ms\nReply from 2606:4700:4700::1111: time=12ms\n\nPing statistics for 2606:4700:4700::1111:\n    Packets: Sent = 3, Received = 3, Lost = 0 (0% loss),"
                    }
                ],
                "note": "A temporary address (privacy extension) is used to protect privacy — it changes over time. Link-local with %14 means the zone of the interface with index 14. Without a zone, it is not known which link to send the packet on."
            },
            {
                "kind": "prose",
                "title": "Why /64 and not /24?",
                "html": "<p>In IPv4, the mask can be any. In IPv6, the /64 prefix is a convention, not just a convenience. SLAAC assumes 64 bits for the interface identifier, and many mechanisms (e.g. privacy extensions) are based on this division. Smaller prefixes make auto-configuration more difficult and may violate protocol assumptions.</p><p>This does not mean that there are no other masks. Point-to-point links often use /127 (two addresses), and loops often use /128. On LANs, stick to /64, even if you use 1% of the addresses. There is no shortage of addresses, and simplicity is worth more than saving.</p>"
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "IPv6 does not excuse you from the firewall",
                "html": "<p>The lack of NAT in IPv6 means that devices can have publicly routable addresses. This doesn't mean they are safe. The firewall still needs to block unwanted incoming traffic. Many home routers filter IPv6 by default, but not all — check this consciously.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: an application connects over IPv6 but IPv4 doesn't work",
                "os": "powershell",
                "intro": "<p>The server has A and AAAA records. The application connects, but does not work from one network. How to determine whether it chooses IPv6 or IPv4?</p>",
                "steps": [
                    "Check the records: <code>Resolve-DnsName name -Type A</code> and <code>-Type AAAA</code>. The system may prefer IPv6 if available.",
                    "Check local addresses: <code>Get-NetIPAddress -AddressFamily IPv6</code>. Do you have a global IPv6 address or just link-local?",
                    "Test separately: <code>ping -4 name</code> and <code>ping -6 name</code>. This separates the address family from the name.",
                    "Check the IPv6 route: <code>Get-NetRoute -AddressFamily IPv6</code>. No default route ::/0 means that IPv6 does not go beyond the LAN.",
                    "Check firewall and IPv6 rules. Many Windows rules only apply to IPv4 by default — check to see if the rule has an AddressFamily restriction.",
                    "If IPv6 is unfinished, you may temporarily prefer IPv4, but eventually fix the route and firewall instead of disabling IPv6."
                ],
                "outro": "<p><strong>Conclusion:</strong> \"works/doesn't work\" in a dual-stack network should be separated into IPv4 and IPv6. The name may refer to both families, but the problem may only affect one of them.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can compress a simple IPv6 address.",
                    "I recognize global unicast, link-local and ULA.",
                    "I know IPv6 doesn't use broadcast.",
                    "I check IPv4 and IPv6 separately when diagnosing."
                ]
            }
        ]
    },
    {
        "id": "m11-l2",
        "module": "m11",
        "title": "SLAAC, DHCPv6 and diagnostics",
        "summary": "Router advertisements, NDP and why the address disappears.",
        "lead": "In IPv6, the address is often created itself, without a DHCP server. The router announces the prefix, the host creates the address and checks for duplicates. When something doesn't work, you need to look at RA and NDP.",
        "level": "advanced",
        "minutes": 16,
        "objectives": [
            "Explain the role of RA and SLAAC",
            "Distinguish DHCPv6 stateful from stateless",
            "Check IPv6 neighbors and default route",
            "Diagnose address conflict via DAD"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Auto-configuration without a server",
                "html": "<p>The host sends <strong>Router Solicitation</strong> (ICMPv6 type 133) to group ff02::2. The router responds with <strong>Router Advertisement</strong> (type 134) with a prefix, flags, and gateway information. The host takes the /64 prefix, appends the interface ID, and creates a <strong>SLAAC</strong> address.</p><p>Before it starts using the address, it sends a <strong>Neighbor Solicitation</strong> (type 135) to the solicited-node multicast address, asking \"does anyone already have this address?\" This is <strong>DAD</strong>(Duplicate Address Detection). If no one responds, the address is ready. When someone replies, the address is marked as a duplicate and is not used.</p>"
            },
            {
                "kind": "table",
                "title": "ICMPv6 worth knowing",
                "head": [
                    "Type",
                    "Name",
                    "Task"
                ],
                "rows": [
                    [
                        "133",
                        "Router Solicitation",
                        "The host asks routers for a prefix"
                    ],
                    [
                        "134",
                        "Router Advertisement",
                        "The router announces the prefix and gateway"
                    ],
                    [
                        "135",
                        "Neighbor Solicitation",
                        "Equivalent to an ARP query"
                    ],
                    [
                        "136",
                        "Neighbor Advertisement",
                        "Reply to NS"
                    ],
                    [
                        "1",
                        "Destination Unreachable",
                        "Delivery error"
                    ],
                    [
                        "2",
                        "Packet Too Big",
                        "Packet too large (MTU) signal"
                    ],
                    [
                        "3",
                        "Time Exceeded",
                        "TTL/hop limit exceeded"
                    ],
                    [
                        "128 / 129",
                        "Echo Request / Reply",
                        "Ping"
                    ]
                ],
                "note": "NDP (Neighbor Discovery Protocol) replaces ARP and partially ICMP Router Discovery. Works on link-local and multicast."
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Get-NetIPAddress -AddressFamily IPv6 | Format-Table InterfaceAlias, IPAddress, PrefixLength, PrefixOrigin, SuffixOrigin -AutoSize",
                        "out": "InterfaceAlias IPAddress                    PrefixLength PrefixOrigin          SuffixOrigin\n-------------- ---------                    ------------ ------------          ------------\nLoopback       ::1                                    128 WellKnown             WellKnown\nWi-Fi          2001:db8:1:2::42                        64 RouterAdvertisement   Random\nWi-Fi          fe80::a1b2:c3d4:e5f6:7890%14            64 WellKnown             LinkLayerAddress"
                    },
                    {
                        "cmd": "Get-NetRoute -AddressFamily IPv6 | Format-Table DestinationPrefix, NextHop, InterfaceAlias, RouteMetric -AutoSize",
                        "out": "DestinationPrefix NextHop               InterfaceAlias RouteMetric\n----------------- -------               -------------- -----------\n::/0              fe80::1               Wi-Fi                    256\n2001:db8:1:2::/64 ::                    Wi-Fi                    256\nfe80::/64         ::                    Wi-Fi                    256\nff00::/8          ::                    Wi-Fi                    256"
                    }
                ],
                "note": "No route ::/0 means no default IPv6 gateway — the host may have a global address, but will not go outside the LAN. PrefixOrigin \"RouterAdvertisement\" confirms SLAAC."
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "netsh interface ipv6 show neighbors",
                        "out": "Interface 14: Wi-Fi\n\nInternet Address                              Physical Address   Type\n--------------------------------------------- ------------------ -----------\nfe80::1                                       a4-2b-8c-11-02-31  Reachable\n2001:db8:1:2::10                              00-1a-2b-3c-4d-5e  Stale\nff02::1                                      33-33-00-00-00-01  Permanent"
                    },
                    {
                        "cmd": "tracert -6 -d -h 6 2606:4700:4700::1111",
                        "out": "Tracking a route to 2606:4700:4700::1111 for up to 6 hops:\n\n  1     1 ms     1 ms     1 ms  2001:db8:1:1::1\n  2    11 ms    10 ms    11 ms  2001:db8:ffff::1\n  3    12 ms    12 ms    12 ms  2606:4700:4700::1111\n\nTracking complete."
                    }
                ],
                "note": "There is no ARP in IPv6 — neighbors are in NDP. Multicast addresses start from 33-33 (MAC mapping). Link-local gateways are usually fe80::1."
            },
            {
                "kind": "prose",
                "title": "DHCPv6: when you still need it",
                "html": "<p>SLAAC is sufficient for addressing, but does not provide a list of DNS servers or other options. Therefore, in IPv6, SLAAC is often combined with <strong>stateless DHCPv6</strong>: the router announces the prefix (flags M=0, O=1) and the host retrieves additional options from DHCPv6. In <strong>stateful DHCPv6</strong> (M=1), the server also assigns addresses.</p><p>In corporate networks, DHCPv6 is sometimes needed for registering addresses in DNS, policies and auditing. At home, SLAAC plus DNS with RA (RDNSS) is often sufficient. Don't assume that \"IPv6 doesn't have DHCP\" — it does, just differently.</p>"
            },
            {
                "kind": "callout",
                "tone": "tip",
                "title": "Temporary addresses are a feature, not a bug",
                "html": "<p>Windows generates temporary IPv6 addresses (privacy extensions) that change over time. This makes it more difficult to track the device by address. If you need a static address for the service, use DHCPv6 reservations or a static address, rather than disabling privacy globally.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: IPv6 address disappears after reboot",
                "os": "powershell",
                "intro": "<p>The computer has a global IPv6 address, but after restarting the router the address disappears or is marked as \"Duplicate\". How to check RA and DAD?</p>",
                "steps": [
                    "Check if the router is still advertising the prefix: <code>Get-NetIPAddress -AddressFamily IPv6</code>. PrefixOrigin \"RouterAdvertisement\" must be present.",
                    "Check the default route: <code>Get-NetRoute -AddressFamily IPv6 -DestinationPrefix ::/0</code>. No route = no RA or the router is not the default gateway.",
                    "Check neighbors: <code>netsh interface ipv6 show neighbors</code>. The link-local gateway must be Reachable.",
                    "If the address is marked as Duplicate, another device with the same address exists on the network. Check whether a static address has been manually set or whether there is a cloned virtual machine.",
                    "Restart the interface: <code>Restart-NetAdapter -Name \"Wi-Fi\"</code> (as administrator) and check again. If the address comes back, the problem was in the RA, not the host configuration.",
                    "Check your router logs and RA settings. Don't \"permanently\" disable IPv6 — it masks the problem and breaks other services."
                ],
                "outro": "<p><strong>Conclusion:</strong> IPv6 is more automatic, but not magical. The address comes from RA, the gateway from link-local, and the uniqueness is confirmed by DAD. Diagnosis involves checking these three elements.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know what RA, RS, NS and NA are for.",
                    "I distinguish between SLAAC, stateless and stateful DHCPv6.",
                    "I check route ::/0 and IPv6 neighbors.",
                    "I understand what DAD is for."
                ]
            }
        ]
    }
]);
    NQ.dataLang = 'pl';
})(window.NETQUEST);
