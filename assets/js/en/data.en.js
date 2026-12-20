/* NetQuest — dane angielskie: poziomy i moduły (EN) */
(function (NQ) {
    'use strict';

    NQ.enLevels = {
  "start": {
    "label": "Start",
    "tone": "start",
    "description": "Absolute basics — no assumptions"
  },
  "core": {
    "label": "Core",
    "tone": "core",
    "description": "Daily diagnostics and configuration"
  },
  "advanced": {
    "label": "Advanced",
    "tone": "advanced",
    "description": "Deeper analysis and automation"
  },
  "ninja": {
    "label": "Ninja",
    "tone": "ninja",
    "description": "Investigations, packets, routers"
  }
};

    NQ.enModules = [
  {
    "id": "m01",
    "num": "01",
    "title": "Network foundations",
    "tagline": "Layers, addresses, packets",
    "description": "Understand what really happens between a click and a server response. OSI model, TCP/IP, IPv4 addressing and ports — no magic shortcuts.",
    "outcome": "You will read addresses, masks and protocols like a native language.",
    "level": "start",
    "color": "#3ee0c8",
    "icon": "layers"
  },
  {
    "id": "m02",
    "num": "02",
    "title": "Windows from the inside",
    "tagline": "What the system sees",
    "description": "Interfaces, addresses, gateway and route table. You will learn to read Windows configuration instead of guessing it.",
    "outcome": "You can independently describe the network configuration of any Windows computer.",
    "level": "core",
    "color": "#5aa9ff",
    "icon": "monitor"
  },
  {
    "id": "m03",
    "num": "03",
    "title": "Basic diagnostics",
    "tagline": "ping, tracert, DNS, ARP",
    "description": "Four tools that solve most problems: ping, tracert, nslookup and ARP. You will learn to read their results, not just type them.",
    "outcome": "You will diagnose the lack of internet in a few steps and justify each of them.",
    "level": "core",
    "color": "#9b8cff",
    "icon": "activity"
  },
  {
    "id": "m04",
    "num": "04",
    "title": "PowerShell for networking",
    "tagline": "Ports, tests, HTTP",
    "description": "Cmdlets instead of clicking. You will check listening ports, test services, download HTTP headers and automate repetitive checks.",
    "outcome": "You will write your own diagnostic commands and read their results.",
    "level": "advanced",
    "color": "#ffb454",
    "icon": "terminal"
  },
  {
    "id": "m05",
    "num": "05",
    "title": "DNS from the inside out",
    "tagline": "Records, cache, investigations",
    "description": "Why does one site work and the other doesn't? A, MX and TXT records, delegation, TTL, cache and reverse DNS — with hands-on investigations.",
    "outcome": "You will solve DNS problems using records and cache, not by \"turning it off and on again\".",
    "level": "core",
    "color": "#4fd1ff",
    "icon": "globe"
  },
  {
    "id": "m06",
    "num": "06",
    "title": "DHCP, NAT and the router",
    "tagline": "Addresses and translation",
    "description": "How a computer gets an address, how a router translates private addresses into public ones and why port forwarding can be tricky. You will understand your own home network.",
    "outcome": "You will configure external access and repair the address conflict.",
    "level": "core",
    "color": "#ff7a9c",
    "icon": "router"
  },
  {
    "id": "m07",
    "num": "07",
    "title": "Wi-Fi and Layer 2",
    "tagline": "Ether, MAC, VLAN",
    "description": "Channels, bands, RSSI, ARP and switching. You'll learn why Wi-Fi \"works but slowly\" and how to distinguish a radio problem from a network problem.",
    "outcome": "You will optimize Wi-Fi and trace Layer 2 communications.",
    "level": "core",
    "color": "#b6e35b",
    "icon": "wifi"
  },
  {
    "id": "m08",
    "num": "08",
    "title": "Firewall and security",
    "tagline": "Rules, scanning, hardening",
    "description": "Firewall profiles, inbound/outbound rules, port scanning and attack surface minimization. No scare tactics — concrete decisions.",
    "outcome": "You will check what you put online and consciously limit it.",
    "level": "advanced",
    "color": "#ff6b81",
    "icon": "shield"
  },
  {
    "id": "m09",
    "num": "09",
    "title": "Linux on the network",
    "tagline": "ip, ss, dig, tcpdump",
    "description": "A world without ipconfig: modern iproute2, ss, dig, resolvectl, traceroute, tcpdump and nftables. Command versions for servers and WSL.",
    "outcome": "You will diagnose the network on Linux without guessing and without old habits.",
    "level": "advanced",
    "color": "#f0c674",
    "icon": "linux"
  },
  {
    "id": "m10",
    "num": "10",
    "title": "Routers: Cisco IOS",
    "tagline": "Configuration from scratch",
    "description": "IOS modes, interfaces, static routing, DHCP, NAT, ACL and VLAN. The same concepts you'll encounter on CCNA exams and in corporate routers.",
    "outcome": "You will configure and verify the basic router and switch.",
    "level": "ninja",
    "color": "#c792ea",
    "icon": "cpu"
  },
  {
    "id": "m11",
    "num": "11",
    "title": "IPv6 without panic",
    "tagline": "A new generation of addressing",
    "description": "Notation, prefixes, SLAAC, DHCPv6 and diagnostics. IPv6 only looks foreign until you see its logic.",
    "outcome": "You will read the IPv6 address and check connectivity in the dual-stack network.",
    "level": "advanced",
    "color": "#64d8ff",
    "icon": "route"
  },
  {
    "id": "m12",
    "num": "12",
    "title": "Ninja: Investigations",
    "tagline": "Packets, performance, failures",
    "description": "Troubleshooting methodology, packet capture, MTU, jitter, loss and six real failure scenarios with full solutions.",
    "outcome": "You will conduct an investigation from symptom to cause and document the conclusion.",
    "level": "ninja",
    "color": "#ffd166",
    "icon": "sparkles"
  }
];
})(window.NETQUEST);
