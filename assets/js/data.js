/* NetQuest — model ścieżki nauki i wspólne helpery */
(function (global) {
    'use strict';

    var NQ = global.NETQUEST = global.NETQUEST || {};
    NQ.lessons = NQ.lessons || [];
    NQ.enLessons = NQ.enLessons || [];

    NQ.levels = {
        start: { label: 'Start', tone: 'start', description: 'Absolutne podstawy — bez założeń' },
        core: { label: 'Rdzeń', tone: 'core', description: 'Codzienna diagnostyka i konfiguracja' },
        advanced: { label: 'Zaawansowane', tone: 'advanced', description: 'Głębsza analiza i automatyzacja' },
        ninja: { label: 'Ninja', tone: 'ninja', description: 'Śledztwa, pakiety, routery' }
    };

    NQ.modules = [
        {
            id: 'm01',
            num: '01',
            title: 'Fundamenty sieci',
            tagline: 'Warstwy, adresy, pakiety',
            description: 'Zrozum, co naprawdę dzieje się między kliknięciem a odpowiedzią serwera. Model OSI, TCP/IP, adresacja IPv4 i porty — bez magicznych skrótów.',
            outcome: 'Będziesz czytać adresy, maski i protokoły jak język ojczysty.',
            level: 'start',
            color: '#3ee0c8',
            icon: 'layers'
        },
        {
            id: 'm02',
            num: '02',
            title: 'Windows od środka',
            tagline: 'Co widzi system',
            description: 'Interfejsy, adresy, brama i tabela tras. Nauczysz się odczytywać konfigurację Windows zamiast jej się domyślać.',
            outcome: 'Samodzielnie opiszesz konfigurację sieciową dowolnego komputera z Windows.',
            level: 'core',
            color: '#5aa9ff',
            icon: 'monitor'
        },
        {
            id: 'm03',
            num: '03',
            title: 'Podstawowa diagnostyka',
            tagline: 'ping, tracert, DNS, ARP',
            description: 'Cztery narzędzia, które rozwiązują większość problemów: ping, tracert, nslookup i ARP. Nauczysz się czytać ich wyniki, nie tylko je wpisywać.',
            outcome: 'Zdiagnozujesz brak internetu w kilku krokach i uzasadnisz każdy z nich.',
            level: 'core',
            color: '#9b8cff',
            icon: 'activity'
        },
        {
            id: 'm04',
            num: '04',
            title: 'PowerShell dla sieci',
            tagline: 'Porty, testy, HTTP',
            description: 'Cmdlety zamiast klikania. Sprawdzisz nasłuchujące porty, przetestujesz usługi, pobierzesz nagłówki HTTP i zautomatyzujesz powtarzalne kontrole.',
            outcome: 'Napiszesz własne polecenia diagnostyczne i odczytasz ich wyniki.',
            level: 'advanced',
            color: '#ffb454',
            icon: 'terminal'
        },
        {
            id: 'm05',
            num: '05',
            title: 'DNS od podszewki',
            tagline: 'Rekordy, cache, śledztwa',
            description: 'Dlaczego jedna strona działa, a druga nie? Rekordy A, MX, TXT, delegacja, TTL, cache i reverse DNS — z praktycznymi śledztwami.',
            outcome: 'Rozwiążesz problem DNS używając rekordów i cache, a nie „wyłącz i włącz”.',
            level: 'core',
            color: '#4fd1ff',
            icon: 'globe'
        },
        {
            id: 'm06',
            num: '06',
            title: 'DHCP, NAT i router',
            tagline: 'Adresy i tłumaczenie',
            description: 'Jak komputer dostaje adres, jak router tłumaczy adresy prywatne na publiczne i dlaczego port forwarding bywa zdradliwy. Zrozumiesz własną domową sieć.',
            outcome: 'Skonfigurujesz dostęp z zewnątrz i naprawisz konflikt adresów.',
            level: 'core',
            color: '#ff7a9c',
            icon: 'router'
        },
        {
            id: 'm07',
            num: '07',
            title: 'Wi-Fi i warstwa 2',
            tagline: 'Eter, MAC, VLAN',
            description: 'Kanały, pasma, RSSI, ARP i switching. Dowiesz się, czemu Wi-Fi „działa, ale wolno” i jak odróżnić problem radia od problemu sieci.',
            outcome: 'Zoptymalizujesz Wi-Fi i prześledzisz komunikację w warstwie 2.',
            level: 'core',
            color: '#b6e35b',
            icon: 'wifi'
        },
        {
            id: 'm08',
            num: '08',
            title: 'Firewall i bezpieczeństwo',
            tagline: 'Reguły, skan, hardening',
            description: 'Profile firewalla, reguły inbound/outbound, skanowanie portów i minimalizacja powierzchni ataku. Bez straszenia — konkretne decyzje.',
            outcome: 'Sprawdzisz, co wystawiasz do sieci, i świadomie to ograniczysz.',
            level: 'advanced',
            color: '#ff6b81',
            icon: 'shield'
        },
        {
            id: 'm09',
            num: '09',
            title: 'Linux w sieci',
            tagline: 'ip, ss, dig, tcpdump',
            description: 'Świat bez ipconfig: nowoczesne iproute2, ss, dig, resolvectl, traceroute, tcpdump i nftables. Wersje poleceń dla serwerów i WSL.',
            outcome: 'Zdiagnozujesz sieć na Linuksie bez zgadywania i bez starych navyków.',
            level: 'advanced',
            color: '#f0c674',
            icon: 'linux'
        },
        {
            id: 'm10',
            num: '10',
            title: 'Routery: Cisco IOS',
            tagline: 'Konfiguracja od zera',
            description: 'Tryby IOS, interfejsy, routing statyczny, DHCP, NAT, ACL i VLAN. Te same pojęcia, które spotkasz na egzaminach CCNA i w firmowych routerach.',
            outcome: 'Skonfigurujesz i zweryfikujesz podstawowy router oraz przełącznik.',
            level: 'ninja',
            color: '#c792ea',
            icon: 'cpu'
        },
        {
            id: 'm11',
            num: '11',
            title: 'IPv6 bez paniki',
            tagline: 'Nowa generacja adresacji',
            description: 'Notacja, prefiksy, SLAAC, DHCPv6 i diagnostyka. IPv6 wygląda obco tylko do momentu, w którym zobaczysz jego logikę.',
            outcome: 'Odczytasz adres IPv6 i sprawdzisz łączność w sieci dual-stack.',
            level: 'advanced',
            color: '#64d8ff',
            icon: 'route'
        },
        {
            id: 'm12',
            num: '12',
            title: 'Ninja: śledztwa',
            tagline: 'Pakiety, wydajność, awarie',
            description: 'Metodyka troubleshootingu, przechwytywanie pakietów, MTU, jitter, loss i sześć prawdziwych scenariuszy awarii z pełnymi rozwiązaniami.',
            outcome: 'Poprowadzisz śledztwo od objawu do przyczyny i udokumentujesz wniosek.',
            level: 'ninja',
            color: '#ffd166',
            icon: 'sparkles'
        }
    ];

    NQ.moduleById = function (id) {
        return NQ.modules.find(function (module) { return module.id === id; }) || null;
    };

    NQ.lessonsIn = function (moduleId) {
        return NQ.lessons.filter(function (lesson) { return lesson.module === moduleId; });
    };

    NQ.findLesson = function (id) {
        return NQ.lessons.find(function (lesson) { return lesson.id === id; }) || null;
    };

    NQ.lessonIndex = function (id) {
        return NQ.lessons.findIndex(function (lesson) { return lesson.id === id; });
    };

    NQ.addLessons = function (list) {
        var target = NQ.dataLang === 'en' ? NQ.enLessons : NQ.lessons;
        list.forEach(function (lesson) { target.push(lesson); });
    };

    NQ.plain = function (html) {
        return String(html || '')
            .replace(/<script[\s\S]*?<\/script>/gi, ' ')
            .replace(/<style[\s\S]*?<\/style>/gi, ' ')
            .replace(/<[^>]+>/g, ' ')
            .replace(/&nbsp;/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .replace(/\s+/g, ' ')
            .trim();
    };

    NQ.escape = function (value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    };

    NQ.totalMinutes = function () {
        return NQ.lessons.reduce(function (sum, lesson) { return sum + (lesson.minutes || 0); }, 0);
    };

    NQ.plural = function (count, one, few, many) {
        if (count === 1) return one;
        var rest = count % 10;
        var tens = count % 100;
        if (rest >= 2 && rest <= 4 && (tens < 12 || tens > 14)) return few;
        return many;
    };
})(window);
