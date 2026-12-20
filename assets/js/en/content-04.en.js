/* NetQuest — moduł 04 (EN) */
(function (NQ) {
    'use strict';

    NQ.dataLang = 'en';
    NQ.addLessons([
    {
        "id": "m04-l1",
        "module": "m04",
        "title": "Connections and ports without a table",
        "summary": "Get-NetTCPConnection, socket states, and the process that is actually listening.",
        "lead": "netstat still works, but PowerShell gives you objects: you can filter by port, address and process. This turns a tedious table search into a single command.",
        "level": "advanced",
        "minutes": 15,
        "objectives": [
            "List the TCP and UDP listening ports",
            "Read connection states and their meaning",
            "Bind a port to a process and file path",
            "Find an unknown service listening on the network"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "The socket has a state",
                "html": "<p>The TCP connection cycles through states. <strong>LISTENING</strong> means that the service is waiting for connections. <strong>ESTABLISHED</strong> is an active conversation. <strong>TIME_WAIT</strong> appears after closing and is normal — it protects against late packets. <strong>CLOSE_WAIT</strong> means that the other party has closed the connection and our application has not done so yet; a long-lasting CLOSE_WAIT often indicates an error in the program.</p><p>UDP has no connection states. <code>Get-NetUDPEndpoint</code> will only show the local address and port and the process that took it.</p>"
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Get-NetTCPConnection -State Listen | Sort-Object LocalPort | Select-Object -First 8 LocalAddress, LocalPort, OwningProcess",
                        "out": "LocalAddress LocalPort OwningProcess\n------------ --------- -------------\n0.0.0.0              135          1024\n0.0.0.0              445             4\n0.0.0.0             3389          1880\n0.0.0.0             5040          7216\n127.0.0.1           3000         14532\n127.0.0.1          27017          9124\n::                   443          2216\n::                   5939         19876"
                    },
                    {
                        "cmd": "Get-Process -Id 14532 | Select-Object Id, ProcessName, Path",
                        "out": "   Id ProcessName Path\n   -- ----------- ----\n14532 node        C:\\Program Files\\nodejs\\node.exe"
                    }
                ],
                "note": "0.0.0.0 means \"all IPv4 interfaces\" and :: \"all IPv6 interfaces\". The 127.0.0.1 address limits the service to this computer only — you will not be able to connect from a phone on the same network."
            },
            {
                "kind": "table",
                "title": "Conditions worth recognizing",
                "head": [
                    "Condition",
                    "Meaning",
                    "When to worry"
                ],
                "rows": [
                    [
                        "LISTENING",
                        "The service is waiting for connections",
                        "Unknown port on 0.0.0.0"
                    ],
                    [
                        "ESTABLISHED",
                        "Active connection",
                        "Calls to unknown addresses"
                    ],
                    [
                        "TIME_WAIT",
                        "Once closed, expires ~2 minutes",
                        "Usually normal"
                    ],
                    [
                        "CLOSE_WAIT",
                        "The other site closed, the app didn't",
                        "Takes a long time = application error"
                    ],
                    [
                        "SYN_SENT",
                        "Trying to establish a connection",
                        "Long = no response / firewall"
                    ],
                    [
                        "FIN_WAIT_1/2",
                        "Closing the connection",
                        "In short — normal"
                    ],
                    [
                        "Bound",
                        "UDP port busy",
                        "Unknown process on public interface"
                    ]
                ]
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe",
                "entries": [
                    {
                        "cmd": "netstat -ano | findstr LISTENING",
                        "out": "  TCP    0.0.0.0:135            0.0.0.0:0              LISTENING       1024\n  TCP    0.0.0.0:445            0.0.0.0:0              LISTENING       4\n  TCP    0.0.0.0:3389           0.0.0.0:0              LISTENING       1880\n  TCP    127.0.0.1:3000         0.0.0.0:0              LISTENING       14532"
                    }
                ],
                "note": "PID 4 is the System process — port 445 (SMB) is supported by the kernel. Don't \"kill\" PID 4. Use its manager or Disable-WindowsOptionalFeature to stop the service."
            },
            {
                "kind": "callout",
                "tone": "tip",
                "title": "Filter by process, not by port",
                "html": "<p>If you know the suspect process is <code>node</code>, use <code>Get-Process node | Select-Object Id</code> and then <code>Get-NetTCPConnection -OwningProcess &lt;PID&gt;</code>. The other way around: given the port, find the PID, then the process and the path. Only the path and digital signature tell what the process really is.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: unknown port 8080 on all interfaces",
                "os": "powershell",
                "intro": "<p>The firewall reports traffic coming to port 8080, and you don't know what opened it. How to conduct an investigation?</p>",
                "steps": [
                    "Find socket: <code>Get-NetTCPConnection -LocalPort 8080 -State Listen</code>. Pay attention to LocalAddress and OwningProcess.",
                    "Check the process: <code>Get-Process -Id &lt;PID&gt; | Format-List Id, ProcessName, Path, Company</code>.",
                    "Check the file signature: <code>Get-AuthenticodeSignature \"C:\\path\\file.exe\"</code>. Valid status and a known publisher are a good signal, but not a guarantee.",
                    "Check if the service is installed: <code>Get-CimInstance Win32_Service | Where-Object ProcessId -eq &lt;PID&gt;</code>.",
                    "If the process is unknown, block the traffic with a firewall rule and scan the file. Don't turn off your firewall \"just to check.\""
                ],
                "outro": "<p><strong>Conclusion:</strong> the port is just a symptom. The full chain of custody is port → PID → process → path → signature → service. Only this set allows you to safely decide whether to leave or remove something.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can list TCP and UDP ports.",
                    "I distinguish between LISTENING, ESTABLISHED and CLOSE_WAIT.",
                    "I can go from port to process and path.",
                    "I know what listening on 0.0.0.0 and 127.0.0.1 means."
                ]
            }
        ]
    },
    {
        "id": "m04-l2",
        "module": "m04",
        "title": "Test-NetConnection and port scan",
        "summary": "Check the service, not just the host. Build a simple scanner in PowerShell.",
        "lead": "Ping checks the host. Test-NetConnection checks a specific service. It's a difference that saves hours when the server responds but the application doesn't.",
        "level": "advanced",
        "minutes": 15,
        "objectives": [
            "Use Test-NetConnection to test the port",
            "Read TcpTestSucceeded and source address",
            "Build a loop checking several ports",
            "Know when it is legal and safe to scan"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "One command, three responses",
                "html": "<p><code>Test-NetConnection</code> by default pings, resolves the name and tries to connect to port 80. With <code>-Port</code> it checks for a specific service. With <code>-InformationLevel Quiet</code> it only returns <code>True</code> or <code>False</code> — perfect for scripting.</p><p>The result of <code>TcpTestSucceeded : True</code> means that the TCP three-way handshake was successful. It does not mean that the application will respond correctly — only that it is listening and accepting connections.</p>"
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Test-NetConnection 192.168.1.10 -Port 443 -InformationLevel Detailed",
                        "out": "ComputerName            : 192.168.1.10\nRemoteAddress           : 192.168.1.10\nRemotePort              : 443\nNameResolutionResults   : 192.168.1.10\nMatchingIPsecRules      :\nNetworkIsolationContext : Private Network\nInterfaceAlias          : Wi-Fi\nSourceAddress           : 192.168.1.42\nNetRoute (NextHop)      : 192.168.1.10\nTcpTestSucceeded        : True"
                    },
                    {
                        "cmd": "Test-NetConnection 192.168.1.10 -Port 8080 -InformationLevel Quiet",
                        "out": "False"
                    }
                ],
                "note": "\"False\" does not tell why the port is not responding. It may not be listening, it may be blocked by a firewall, it may have a wrong route. The next step is to check the host and rules."
            },
            {
                "kind": "prose",
                "title": "Loop through ports",
                "html": "<p>To check several ports, <code>ForEach-Object</code> is enough. The following example tests a typical set of services on a single host. Only run it on devices you have permission to access — scanning other people's networks may be illegal.</p><ul><li><code>$target = \"192.168.1.10\"</code> — set up your own host or device in the lab.</li><li><code>22, 80, 443, 445, 3389 | ForEach-Object { ... }</code> — list of ports.</li><li><code>Test-NetConnection $target -Port $_ -InformationLevel Quiet -WarningAction SilentlyContinue</code> — single port test.</li><li>Result <code>True</code> means listening; <code>False</code> — no response.</li></ul><p>Test-NetConnection is quite slow on many ports because it waits for a timeout. For larger scans, use <code>nmap</code> (module 08) or the parallel <code>ForEach-Object -Parallel</code> in PowerShell 7.</p>"
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell 7",
                "entries": [
                    {
                        "cmd": "22,80,443,445,3389 | ForEach-Object -Parallel { if (Test-NetConnection 192.168.1.10 -Port $_ -InformationLevel Quiet -WarningAction SilentlyContinue) { \"PORT $_ OTWARTY\" } } -ThrottleLimit 10",
                        "out": "PORT 443 OPEN\nPORT 22 OPEN"
                    }
                ],
                "note": "The order of results may vary — tasks finish at different times. With PowerShell 5.1, use a regular loop; it will be slower, but without -Parallel."
            },
            {
                "kind": "callout",
                "tone": "danger",
                "title": "Legal and ethical boundary",
                "html": "<p>Scanning ports on your own network and devices is normal diagnostics. Scanning someone else's infrastructure without consent may violate the law and regulations. In a company, you need the consent of the network owner. This is not an exaggeration — it is a condition for responsible work.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: the service works locally but not from another computer",
                "os": "powershell",
                "intro": "<p>On the server, the application responds to <code>localhost:8080</code>, but you cannot connect from a laptop on the same network. Where to look for the cause?</p>",
                "steps": [
                    "On the server, check that the service is listening on the correct interface: <code>Get-NetTCPConnection -LocalPort 8080 -State Listen</code>. The address 127.0.0.1 means that only localhost can see it.",
                    "From the laptop, check connectivity to the host: <code>ping 192.168.1.10</code> and then the port: <code>Test-NetConnection 192.168.1.10 -Port 8080</code>.",
                    "If ping works but the port doesn't, check the firewall on the server: <code>Get-NetFirewallRule -Enabled True -Direction Inbound</code> and the rules for port 8080.",
                    "Check that the service is not exclusively IPv6 or localhost bound. Changing the bind address in the application configuration is often the right solution.",
                    "Check whether both devices are in the same subnet and whether the router is not isolating clients (AP isolation in Wi-Fi)."
                ],
                "outro": "<p><strong>Conclusion:</strong> \"running locally\" tests the application, not the network. Only a test from another host checks the binding, firewall and route. Start by listening, not by disabling the firewall.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can test a specific TCP port.",
                    "I understand what TcpTestSucceeded means.",
                    "I can build a loop through a list of ports.",
                    "I know when scanning is allowed."
                ]
            }
        ]
    },
    {
        "id": "m04-l3",
        "module": "m04",
        "title": "HTTP from terminal: curl and Invoke-WebRequest",
        "summary": "Statuses, headers, redirections and certificate diagnosis.",
        "lead": "The browser hides most details. The terminal shows the response code, headers, and redirect chain — exactly what you need when the site is down.",
        "level": "advanced",
        "minutes": 15,
        "objectives": [
            "Get HTTP response headers",
            "Read status and redirection codes",
            "Check the TLS certificate from the terminal",
            "Separate application problems from network problems"
        ],
        "blocks": [
            {
                "kind": "prose",
                "title": "First the headers, then the body",
                "html": "<p><code>curl.exe</code> is available in Windows 10/11 by default. <code>-I</code> sends a HEAD request and shows only headers, <code>-L</code> follows redirects, <code>-v</code> shows connection and TLS details. In PowerShell, <code>Invoke-WebRequest</code> returns an object with a status code and headers.</p><p>If a site \"doesn't work\", the first question is: did the server respond at all? Codes 200, 301, 404 and 500 are completely different worlds. No response means a network or TLS problem, not HTML.</p>"
            },
            {
                "kind": "terminal",
                "os": "cmd",
                "title": "Windows — cmd.exe (curl.exe)",
                "entries": [
                    {
                        "cmd": "curl.exe -I https://example.com",
                        "out": "HTTP/1.1 200 OK\nContent-Type: text/html; charset=UTF-8\nContent-Length: 1256\nConnection: keep-alive\nCache-Control: max-age=86000\nDate: Thu, 10 Dec 2026 19:42:10 GMT"
                    },
                    {
                        "cmd": "curl.exe -I http://example.com",
                        "out": "HTTP/1.1 301 Moved Permanently\nLocation: https://example.com/\nContent-Type: text/html\nContent-Length: 162\nConnection: keep-alive"
                    }
                ],
                "note": "Code 301 is a redirect to HTTPS. The browser will follow it automatically, curl without -L will only show the first step. Use -L and -v to diagnose redirects."
            },
            {
                "kind": "terminal",
                "os": "powershell",
                "title": "Windows PowerShell",
                "entries": [
                    {
                        "cmd": "Invoke-WebRequest -Uri https://example.com -Method Head -UseBasicParsing | Select-Object StatusCode, StatusDescription, Headers",
                        "out": "StatusCode StatusDescription Headers\n---------- ----------------- -------\n       200 OK                {[Content-Type, text/html; charset=UTF-8], [Content-Length, 1256], ...}"
                    },
                    {
                        "cmd": "curl.exe -v https://example.com -o NUL",
                        "out": "*   Trying 93.184.216.34:443...\n* Connected to example.com (93.184.216.34) port 443\n* schannel: SSL/TLS connection with example.com port 443 (step 1/3)\n* schannel: checking server certificate revocation\n* schannel: SSL/TLS handshake complete\n* SSL certificate verify ok.\n> HEAD / HTTP/1.1\n< HTTP/1.1 200 OK"
                    }
                ],
                "note": "In PowerShell 5.1 add -UseBasicParsing if you don't have Internet Explorer. In PowerShell 7 the parameter is not needed. curl.exe on Windows uses Schannel, so the message may differ from Linux OpenSSL."
            },
            {
                "kind": "table",
                "title": "Codes you need to recognize",
                "head": [
                    "Code",
                    "Meaning",
                    "Typical cause"
                ],
                "rows": [
                    [
                        "200",
                        "OK",
                        "Everything works"
                    ],
                    [
                        "301 / 302",
                        "Redirection",
                        "HTTP → HTTPS, domain change"
                    ],
                    [
                        "304",
                        "Not Modified",
                        "Browser cache"
                    ],
                    [
                        "400",
                        "Bad Request",
                        "Bad header or request"
                    ],
                    [
                        "401",
                        "Unauthorized",
                        "Missing or bad authentication"
                    ],
                    [
                        "403",
                        "Forbidden",
                        "No permissions, WAF blocked"
                    ],
                    [
                        "404",
                        "NotFound",
                        "Wrong path or missing resource"
                    ],
                    [
                        "429",
                        "Too Many Requests",
                        "Rate limiting"
                    ],
                    [
                        "500",
                        "Internal Server Error",
                        "Application error"
                    ],
                    [
                        "502 / 503",
                        "Bad Gateway / Unavailable",
                        "Proxy, overload, restart"
                    ],
                    [
                        "504",
                        "Gateway Timeout",
                        "The backend did not respond in time"
                    ]
                ],
                "note": "A 4xx code usually means a problem with the request or permissions. 5xx is the server side. The absence of any code points to a lower layer: DNS, TCP, TLS or firewall."
            },
            {
                "kind": "callout",
                "tone": "tip",
                "title": "Measure time, not just status",
                "html": "<p><code>curl.exe -w \"DNS: %{time_namelookup}s, TCP: %{time_connect}s, TLS: %{time_appconnect}s, Total: %{time_total}s\" -o NUL -s https://example.com</code> shows at which stage time is running out. High <code>time_namelookup</code> is DNS. High <code>time_connect</code> is a network or firewall. High <code>time_appconnect</code> is TLS. High <code>time_total</code> and low remaining is the application server.</p>"
            },
            {
                "kind": "solution",
                "title": "Scenario: certificate error on only one computer",
                "os": "powershell",
                "intro": "<p>On most computers the website opens correctly, but on one computer the browser reports a certificate error. How to determine whether the problem is in the computer or in the certificate?</p>",
                "steps": [
                    "Check the date and time: <code>Get-Date</code>. Incorrect time is the most common cause of an \"expired\" certificate.",
                    "Check the certificate from the terminal: <code>curl.exe -v https://example.org -o NUL</code>. Look for information about the chain, name and expiration date.",
                    "Check if the computer does not have a non-standard root or proxy certificate installed. Corporate tools often capture TLS.",
                    "Compare the certificate fingerprint with another computer: <code>openssl s_client -connect example.org:443 -servername example.org</code> (if you have openssl) or details in your browser.",
                    "If the certificate is valid on other devices, clear the TLS/browser state and check the certificate store. Don't click \"continue anyway\" without understanding why."
                ],
                "outro": "<p><strong>Conclusion:</strong> Certificate error is a trust issue, not a connectivity issue. The terminal shows whether the certificate is valid or whether this computer just doesn't trust it. These are two different problems and two different solutions.</p>"
            },
            {
                "kind": "checklist",
                "title": "Before you continue",
                "items": [
                    "I can download HTTP headers via curl.exe and Invoke-WebRequest.",
                    "I recognize the codes 2xx, 3xx, 4xx and 5xx.",
                    "I know that no code means a lower layer problem.",
                    "I can check the certificate and system time."
                ]
            }
        ]
    }
]);
    NQ.dataLang = 'pl';
})(window.NETQUEST);
