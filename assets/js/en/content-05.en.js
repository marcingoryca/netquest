/* NetQuest — moduł 05 (EN) */
(function (NQ) {
    'use strict';

    NQ.dataLang = 'en';
    NQ.addLessons([
    {
        "id": "m05-l1",
        "module": "m05",
        "title": "DNS records and delegation",
        "summary": "A, AAAA, CNAME, MX, NS, TXT — who is responsible and for what.",
        "lead": "DNS is a distributed database, not a single phone book. Each domain has a zone owner, and the records describe different types of information. Get to know the ones you really diagnose.",
        "level": "core",
        "minutes": 15,
        "objectives": [
            "Distinguish between record types and their uses",
            "Read zone delegation via NS and SOA",
            "Check the MX and TXT for the domain",
            "Understand the difference between registrar and DNS"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Zone, delegation, record",
                "html": "<p>The <code>example.com</code> domain is served by a <strong>DNS zone</strong> on name servers. NS records indicate which servers are authoritative for the zone. The SOA record contains the zone version number and propagation parameters. The rest of the records describe services: addresses, mail, domain verification.</p><p><strong>Registrar</strong> (e.g. domain seller) and <strong>DNS operator</strong> are often two different companies. Changing records in the registrar panel only works if the zone is actually hosted there. This is a classic trap: \"I changed the record and nothing happened\" because the domain uses completely different NS servers.</p>"
            },
            {
                "kind": "table",
                "title": "Records you need to know",
                "head": [
                    "Type",
                    "Meaning",
                    "Example"
                ],
                "rows": [
                    [
                        "<strong>A</strong>",
                        "Name → IPv4 address",
                        "<code>example.com → 93.184.216.34</code>"
                    ],
                    [
                        "<strong>AAAA</strong>",
                        "Name → IPv6 address",
                        "<code>example.com → 2606:2800::1</code>"
                    ],
                    [
                        "<strong>CNAME</strong>",
                        "Alias for another name",
                        "<code>www → example.com</code>"
                    ],
                    [
                        "<strong>MX</strong>",
                        "Mail server for the domain",
                        "<code>example.com → mail.example.com (10)</code>"
                    ],
                    [
                        "<strong>NS</strong>",
                        "Zone authoritative servers",
                        "<code>example.com → ns1.example.net</code>"
                    ],
                    [
                        "<strong>SOA</strong>",
                        "Zone parameters and version number",
                        "serial, refresh, retry, expire, minimum"
                    ],
                    [
                        "<strong>TXT</strong>",
                        "Free text, verification, SPF, DKIM, DMARC",
                        "<code>v=spf1 include:... ~all</code>"
                    ],
                    [
                        "<strong>SRV</strong>",
                        "Service, port and priority",
                        "<code>_sip._tcp → 10 60 5060 sip.example.com</code>"
                    ],
                    [
                        "<strong>CAA</strong>",
                        "Which offices can issue the certificate",
                        "<code>0 issue \"letsencrypt.org\"</code>"
                    ],
                    [
                        "<strong>PTR</strong>",
                        "Address → name (reverse DNS)",
                        "<code>8.8.8.8 → dns.google</code>"
                    ]
                ]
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
                        "cmd": "Resolve-DnsName example.com -Type NS",
                        "out": "Name                                           Type   TTL   Section    NameHost\n----                                           ----   ---   -------    --------\nexample.com                                    NS     3600  Answer     a.iana-servers.net\nexample.com                                    NS     3600  Answer     b.iana-servers.net"
                    },
                    {
                        "cmd": "Resolve-DnsName example.com -Type MX",
                        "out": "Name                                     Type TTL   Section NameExchange Preference\n----                                     ---- ---   ------- ------------ ----------\nexample.com                              MX   3600  Answer  mail.example.com        0"
                    }
                ],
                "note": "NS records tell you who to go to with questions about the zone. If you change your DNS at your registrar, but the NSs point to the old company, the new records will never work."
            },
            {
                "kind": "prose",
                "title": "CNAME and the Single Purpose Principle",
                "html": "<p><strong>CNAME</strong> is an alias: \"this name means the same as that name\". It is convenient, but has limitations. It cannot be combined with other records of the same name (e.g. MX). Also, do not place the CNAME in the zone vertex (<code>example.com</code>), because the vertex must have SOA and NS records. In practice, an A/AAAA record is used, or the ALIAS/ANAME mechanism if the operator supports it.</p><p><strong>MX</strong> has priority: a lower number means a higher priority. If you have two mail servers, the client tries the one with the smaller number first and treats the other one as a backup. The MX record indicates a hostname, not an IP address.</p>"
            },
            {
                "kind": "callout",
                "tone": "warn",
                "title": "An A record does not mean \"the site is working\"",
                "html": "<p>The A record only tells you which address to go to. The server at this address may not have port 443 open, may have a bad certificate, or may return an application error. DNS is a naming layer, not a service guarantee.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: mail does not arrive, but the website works",
                "os": "cmd",
                "intro": "<p>The domain and website work, but messages sent to <code>kontakt@example.com</code> return with an error. How to check MX?</p>",
                "steps": [
                    "Check MX records: <code>nslookup -type=mx example.com 1.1.1.1</code>. No MX means mail goes to the domain's A record — usually to nowhere.",
                    "Check if the MX host exists: <code>nslookup mail.example.com</code>. A common error is an MX pointing to a name without an A record.",
                    "Check your priorities. If two MXs have the same priority, broadcasting is random; if one is higher, it acts as a backup.",
                    "Check SPF/DKIM/DMARC in TXT. Even a valid MX won't help if the recipient rejects the mail due to an incorrect policy.",
                    "Check that the domain does not have a CNAME in the vertex — this may conflict with MX and NS."
                ],
                "outro": "<p><strong>Conclusion:</strong> WWW and email are different records. The live page says nothing about MX. Always check MX, A mail host and TXT policy together.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know the use of A, AAAA, CNAME, MX, NS and TXT.",
                    "I know that MX indicates a name, not an IP address.",
                    "I understand why NS and SOA records are there.",
                    "I know why CNAME in the zone vertex is a problem."
                ]
            }
        ]
    },
    {
        "id": "m05-l2",
        "module": "m05",
        "title": "Cache, TTL and propagation",
        "summary": "Why does the old address come back and when do you really have to wait?",
        "lead": "DNS is designed with caching in mind. This speeds up the internet, but means changing the record doesn't take effect immediately. Understand TTL before you assume \"DNS is broken.\"",
        "level": "core",
        "minutes": 14,
        "objectives": [
            "Explain the role of TTL and recursive cache",
            "Read local Windows cache",
            "Clear client and browser cache",
            "Distinguish between local cache and global propagation"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Who remembers the answer",
                "html": "<p>DNS queries rarely go directly to the authoritative server. They go to a <strong>recursive resolver</strong> (router, ISP, 1.1.1.1). It queries subsequent servers and stores the result for the time set by the record's <strong>TTL</strong>. Until the TTL expires, it answers from cache — quickly, but potentially with a stale value.</p><p>Along the way there is also a system cache, a browser cache and an application cache. Clear one and another may still remember the old address. That is why diagnosis requires checking several places, not just <code>ipconfig /flushdns</code>.</p>"
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "ipconfig /displaydns",
                        "out": "Windows IP configuration\n\n    example.com\n    ----------------------------------------\n    Record Name . . . . . . . . : example.com\n    Record type . . . . . . . . . : 1\n    TTL . . . . . . . . . . . . . : 3184\n    Data Length . . . . . . . . : 4\n    Section . . . . . . . . . . . . : Answer\n    A Record (Host):\n        93.184.216.34"
                    },
                    {
                        "cmd": "ipconfig /flushdns",
                        "out": "DNS resolver cache successfully flushed."
                    }
                ],
                "note": "TTL 3184 means the entry has just over 53 minutes left. Each refresh reduces the value. Flush clears the local cache, but not the ISP resolver cache."
            },
            {
                "kind": "table",
                "title": "TTL in practice",
                "head": [
                    "TTL",
                    "Application",
                    "Consequence of change"
                ],
                "rows": [
                    [
                        "60–300 pp",
                        "Records that change frequently (failover)",
                        "Fast propagation, more queries"
                    ],
                    [
                        "3600 s (1 h)",
                        "Typical A record",
                        "The change is visible for up to an hour"
                    ],
                    [
                        "86400 s (24 h)",
                        "Stable records",
                        "The change may not be visible until the next day"
                    ],
                    [
                        "300 s negative",
                        "No record / NXDOMAIN",
                        "After adding a record, you need to wait"
                    ],
                    [
                        "0 p",
                        "Very rarely, tests",
                        "No cache, high load"
                    ]
                ],
                "note": "Before the planned migration, lower the TTL to 300 s the day before the change. After changing it, you can lift it back up."
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Resolve-DnsName example.com -Type A -DnsOnly -NoHostsFile",
                        "out": "Name                                           Type   TTL   Section    IPAddress\n----                                           ----   ---   -------    ---------\nexample.com                                    A      2987  Answer     93.184.216.34"
                    },
                    {
                        "cmd": "Get-DnsClientDohServerAddress",
                        "out": "ServerAddress        AllowFallbackToUdp  AutoUpgrade  DohTemplate\n-------------        ------------------  -----------  -----------\n1.1.1.1 False True https://cloudflare-dns.com/dns-query\n8.8.8.8 False True https://dns.google/dns-query"
                    }
                ],
                "note": "-DnsOnly omits the NetBIOS hosts file and cache, so it shows the true DNS response. DoH (DNS over HTTPS) encrypts queries, but is still subject to TTL and cache."
            },
            {
                "kind": "callout",
                "tone": "tip",
                "title": "Flush is not magic",
                "html": "<p><code>ipconfig /flushdns</code> only clears the local system cache. If the ISP resolver has a record with TTL 3600, it will still return it. Check multiple resolvers (<code>nslookup example.com 1.1.1.1</code>, <code>nslookup example.com 8.8.8.8</code>) and remember about browser cache and CDN.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: I changed the A record and the old address still works",
                "os": "cmd",
                "intro": "<p>You moved the site to a new server and changed the A record. It's been 10 minutes and some people are still going to the old address. How to check if it's a cache or a configuration error?</p>",
                "steps": [
                    "Check the record at source: <code>nslookup example.com ns1.operatora.pl</code> — you're asking an authoritative server, so you're bypassing the cache.",
                    "Check the two public resolvers: <code>nslookup example.com 1.1.1.1</code> and <code>nslookup example.com 8.8.8.8</code>. Different answers = ongoing propagation.",
                    "Check the TTL of the record. If it was 86400, 10 minutes was definitely not enough.",
                    "Clear local cache: <code>ipconfig /flushdns</code>, then browser cache (or private window).",
                    "Check for a CNAME or parking page record at the registrar that overwrites A. Also check the zone in the DNS panel, not just the registrar."
                ],
                "outro": "<p><strong>Conclusion:</strong> source record, resolver cache and client cache are three layers. Only the comparison of all three tells you whether to wait or repair the configuration.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I understand that TTL determines the lifetime of a cache entry.",
                    "I can read TTL from ipconfig /displaydns.",
                    "I know that flushdns does not clear the ISP cache.",
                    "I plan to lower the TTL before migrating the domain."
                ]
            }
        ]
    },
    {
        "id": "m05-l3",
        "module": "m05",
        "title": "Reverse DNS, SPF and DMARC",
        "summary": "PTR, TXT, and an investigation into mail ending up in spam.",
        "lead": "TXT records can be mysterious, but they determine whether email is trusted. Reverse DNS, in turn, allows you to check whether the IP address really belongs to the declared name.",
        "level": "advanced",
        "minutes": 15,
        "objectives": [
            "Check reverse DNS for the IP address",
            "Read SPF, DKIM and DMARC records",
            "Understand what DMARC alignment is",
            "Conduct basic postal investigation"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "Reverse DNS is not the same as a PTR record in the reverse zone",
                "html": "<p><strong>Reverse DNS</strong> answers the question \"what name corresponds to this IP address?\" Uses special zone <code>in-addr.arpa</code> for IPv4 and <code>ip6.arpa</code> for IPv6. The owner of this zone is the address operator, not the domain owner. That's why you don't set PTR in your website's DNS panel — your internet or hosting provider has to do it.</p><p>PTR is important for mail servers: many recipients reject messages from addresses without proper reverse DNS. For an ordinary user, PTR is a curiosity, for an administrator — an element of reputation.</p>"
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Resolve-DnsName 8.8.8.8 -Type PTR",
                        "out": "Name                           Type TTL Section NameHost\n----                           ---- --- ------- --------\n8.8.8.8.in-addr.arpa PTR 3600 Answer dns.google"
                    },
                    {
                        "cmd": "nslookup -type=txt example.com 1.1.1.1",
                        "out": "Server: one.one.one.one\nAddress:  1.1.1.1\n\nexample.com     text =\n\n        \"v=spf1 include:_spf.google.com ~all\""
                    }
                ],
                "note": "PTR 8.8.8.8 → dns.google confirms that the address belongs to Google. TXT can contain multiple strings; the record viewer can merge or split them."
            },
            {
                "kind": "table",
                "title": "Three pillars of mail trust",
                "head": [
                    "Mechanism",
                    "Where",
                    "What he does"
                ],
                "rows": [
                    [
                        "<strong>SPF</strong>",
                        "TXT of the domain",
                        "List of servers allowed to send mail from the domain"
                    ],
                    [
                        "<strong>DKIM</strong>",
                        "TXT <code>selector._domainkey.example.com</code>",
                        "Cryptographic signature of the message; the recipient verifies the key"
                    ],
                    [
                        "<strong>DMARC</strong>",
                        "TXT <code>_dmarc.example.com</code>",
                        "Policy for messages without SPF/DKIM and reporting"
                    ],
                    [
                        "<strong>Alignment</strong>",
                        "DMARC",
                        "The domain in From must match the SPF/DKIM domain"
                    ],
                    [
                        "<strong>PTR</strong>",
                        "Reverse zone",
                        "Name for IP; server reputation element"
                    ]
                ],
                "note": "SPF alone is not enough. DMARC connects SPF/DKIM to the domain visible to the user in the From field. Without alignment, protection is incomplete."
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "nslookup -type=txt _dmarc.example.com 1.1.1.1",
                        "out": "Server: one.one.one.one\nAddress:  1.1.1.1\n\n_dmarc.example.com      text =\n\n        \"v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com; pct=100\""
                    },
                    {
                        "cmd": "nslookup -type=txt google._domainkey.example.com 1.1.1.1",
                        "out": "Server: one.one.one.one\nAddress:  1.1.1.1\n\ngoogle._domainkey.example.com   text =\n\n        \"v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8A...\""
                    }
                ],
                "note": "The DKIM selector (here: google) depends on the email provider. Wrong selector = missing key = DKIM fail. Check your supplier's documentation, don't guess."
            },
            {
                "kind": "callout",
                "tone": "danger",
                "title": "TXT is not the place for secrets",
                "html": "<p>TXT records are public. The DKIM public key may be visible — this is normal. Never put passwords, API tokens or private keys there. Domain verification via TXT should also be one-time and deleted upon completion.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: company email goes to spam",
                "os": "cmd",
                "intro": "<p>Messages from the <code>firma.pl</code> domain sent by an external system go to clients' spam. Check SPF, DKIM and DMARC.</p>",
                "steps": [
                    "Check SPF: <code>nslookup -type=txt firma.pl 1.1.1.1</code>. Make sure the shipping system is included (include or ip4). Only one SPF record — two records is an error.",
                    "Set the DKIM selector with the provider (e.g. <code>s1</code>) and check: <code>nslookup -type=txt s1._domainkey.firma.pl 1.1.1.1</code>. No record = DKIM not working.",
                    "Check DMARC: <code>nslookup -type=txt _dmarc.firma.pl 1.1.1.1</code>. Note the policy <code>p=</code> and the report address <code>rua=</code>.",
                    "Send a test message and look at the headers: <code>Authentication-Results</code> will show spf=pass/fail, dkim=pass/fail, dmarc=pass/fail.",
                    "Fix alignment: domain in From must match SPF or DKIM domain. A common error is sending \"on behalf of\" another domain without the correct DKIM."
                ],
                "outro": "<p><strong>Conclusion:</strong> Spam is often a matter of reputation and policies, not content. SPF says \"who can send\", DKIM says \"if the message is authentic\", and DMARC says \"what to do if it doesn't match\". Diagnose all three together.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I know that PTR is configured by the IP address operator.",
                    "I distinguish an SPF record from DKIM and DMARC.",
                    "I understand why there is alignment in DMARC.",
                    "I can check the Authentication-Results headers."
                ]
            }
        ]
    }
]);
    NQ.dataLang = 'pl';
})(window.NETQUEST);
