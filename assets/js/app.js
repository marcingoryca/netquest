/* NetQuest — powłoka, routing, widoki i interakcje */
(function () {
    'use strict';

    var NQ = window.NETQUEST;
    var I = window.NQIcons;
    var Store = NQ.Store;
    function T(pl, en) { return NQ.t ? NQ.t(pl, en) : pl; }
    var app = document.getElementById('app');
    var toastEl = document.getElementById('toast');
    var toastTimer = null;
    var tocObserver = null;
    var searchIndex = null;
    var searchState = { results: [], selected: 0 };

    var OS_META = {
        powershell: { title: 'Windows PowerShell', prompt: 'PS C:\\>', tag: 'Windows' },
        cmd: { title: 'Windows — cmd.exe', prompt: 'PS C:\\>', tag: 'cmd' },
        linux: { title: 'Linux — bash', prompt: '$', tag: 'Linux' },
        ios: { title: 'Cisco IOS', prompt: 'Router>', tag: 'IOS' }
    };

    function osPrompt(meta) {
        if (meta === OS_META.cmd) return T('C:\\Users\\ty>', 'C:\\Users\\you>');
        return meta.prompt;
    }

    /* ---------- Pomocnicze ---------- */
    function esc(value) { return NQ.escape(value); }
    function icon(name, cls) { return I.icon(name, cls); }

    function toast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).then(function () {
                toast(T('Skopiowano do schowka', 'Copied to clipboard'));
            }).catch(function () { fallbackCopy(text); });
        }
        fallbackCopy(text);
        return Promise.resolve();
    }

    function fallbackCopy(text) {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        document.body.appendChild(area);
        area.select();
        try { document.execCommand('copy'); toast(T('Skopiowano do schowka', 'Copied to clipboard')); }
        catch (error) { toast(T('Nie udało się skopiować', 'Could not copy')); }
        document.body.removeChild(area);
    }

    function levelBadge(level) {
        var data = NQ.levels[level] || NQ.levels.start;
        return '<span class="badge badge-' + data.tone + '">' + esc(data.label) + '</span>';
    }

    function osTag(os) {
        var meta = OS_META[os] || OS_META.powershell;
        var cls = os === 'linux' ? 'linux' : (os === 'ios' ? 'ios' : '');
        return '<span class="os-tag ' + cls + '">' + esc(meta.tag) + '</span>';
    }

    function moduleColorStyle(module) {
        return '--module-color:' + module.color + ';--card-color:' + module.color + ';';
    }

    function currentRoute() {
        var raw = (location.hash || '').replace(/^#\/?/, '');
        var parts = raw.split('/').filter(Boolean).map(function (part) {
            try { return decodeURIComponent(part); } catch (error) { return part; }
        });
        if (!parts.length) return { name: 'dashboard' };
        if (parts[0] === 'lekcja' && parts[1]) return { name: 'lesson', id: parts[1] };
        if (parts[0] === 'modul' && parts[1]) return { name: 'module', id: parts[1] };
        if (parts[0] === 'sciaga') return { name: 'cheatsheet' };
        if (parts[0] === 'sciezka') return { name: 'path' };
        return { name: 'notfound' };
    }

    /* ---------- Powłoka ---------- */
    function shellHtml() {
        return '' +
            '<div class="shell" id="shell">' +
                '<div class="scrim" data-scrim></div>' +
                '<aside class="sidebar" aria-label="' + esc(T('Nawigacja', 'Navigation')) + '">' +
                    '<a class="brand" href="#/">' + I.logo() +
                        '<span class="brand-text"><span class="brand-name">Net<em>Quest</em></span>' +
                        '<span class="brand-tag">' + esc(T('Akademia sieci', 'Network academy')) + '</span></span>' +
                    '</a>' +
                    '<div class="side-scroll">' +
                        '<div class="nav-section">' + esc(T('Nauka', 'Learn')) + '</div>' +
                        '<nav class="nav" data-nav-main>' +
                            navLink('#/', T('Pulpit', 'Dashboard'), 'dashboard', 'dashboard') +
                            navLink('#/sciezka', T('Ścieżka nauki', 'Learning path'), 'path', 'path') +
                            navLink('#/sciaga', T('Ściągawka poleceń', 'Command cheatsheet'), 'terminal', 'cheatsheet') +
                        '</nav>' +
                        '<div class="nav-section">' + esc(T('Moduły', 'Modules')) + '</div>' +
                        '<nav class="nav" data-nav-modules></nav>' +
                    '</div>' +
                    '<div class="sidebar-foot">' +
                        '<div class="side-progress">' +
                            '<div class="side-progress-head"><span>' + esc(T('Twój postęp', 'Your progress')) + '</span><strong data-side-pct>0%</strong></div>' +
                            '<div class="progress"><span class="progress-fill" data-side-bar style="width:0%"></span></div>' +
                            '<div class="side-progress-foot"><span data-side-count>' + esc(T('0 / 0 lekcji', '0 / 0 lessons')) + '</span><span data-side-time>0 min</span></div>' +
                        '</div>' +
                        '<div class="side-actions">' +
                            '<button class="side-reset" type="button" data-reset>' + esc(T('Resetuj postęp', 'Reset progress')) + '</button>' +
                            '<button class="icon-btn" type="button" data-theme-toggle aria-label="' + esc(T('Przełącz motyw', 'Toggle theme')) + '">' + icon('moon') + '</button>' +
                        '</div>' +
                        '<div class="side-version">v1.0 · Windows · Linux · IOS</div>' +
                    '</div>' +
                '</aside>' +
                '<div class="workspace">' +
                    '<header class="topbar">' +
                        '<div class="topbar-left">' +
                            '<button class="icon-btn menu-btn" type="button" data-menu aria-label="' + esc(T('Otwórz menu', 'Open menu')) + '">' + icon('menu') + '</button>' +
                            '<div class="crumbs" data-crumbs></div>' +
                        '</div>' +
                        '<div class="topbar-right">' +
                            '<div class="lang-switch" role="group" aria-label="' + esc(T('Język', 'Language')) + '">' +
                                '<button class="lang-btn" type="button" data-lang-btn="pl" aria-pressed="' + (NQ.lang === 'pl' ? 'true' : 'false') + '">PL</button>' +
                                '<button class="lang-btn" type="button" data-lang-btn="en" aria-pressed="' + (NQ.lang === 'en' ? 'true' : 'false') + '">EN</button>' +
                            '</div>' +
                            '<button class="search-trigger" type="button" data-search aria-label="' + esc(T('Szukaj lekcji, poleceń… Ctrl K', 'Search lessons, commands… Ctrl K')) + '">' +
                                icon('search') + '<span>' + esc(T('Szukaj lekcji, poleceń…', 'Search lessons, commands…')) + '</span> <span class="kbd">Ctrl K</span>' +
                            '</button>' +
                            '<button class="icon-btn" type="button" data-theme-toggle aria-label="' + esc(T('Przełącz motyw', 'Toggle theme')) + '">' + icon('moon') + '</button>' +
                        '</div>' +
                    '</header>' +
                    '<main id="main" class="main" tabindex="-1"></main>' +
                '</div>' +
            '</div>';
    }

    function navLink(href, label, iconName, routeName) {
        return '<a class="nav-link" href="' + href + '" data-route="' + routeName + '">' +
            icon(iconName) + '<span>' + esc(label) + '</span></a>';
    }

    function renderSidebarModules() {
        var nav = document.querySelector('[data-nav-modules]');
        if (!nav) return;
        nav.innerHTML = NQ.modules.map(function (module) {
            var lessons = NQ.lessonsIn(module.id);
            var done = Store.moduleDone(module.id);
            var dots = lessons.map(function (lesson) {
                return '<i class="nav-dot' + (Store.isComplete(lesson.id) ? ' on' : '') + '"></i>';
            }).join('');
            return '<a class="nav-module" href="#/modul/' + module.id + '" data-module="' + module.id + '">' +
                '<span class="nav-num">' + module.num + '</span>' +
                '<span class="nav-module-title">' + esc(module.title) + '</span>' +
                '<span class="nav-dots" title="' + esc(T(done + ' z ' + lessons.length, done + ' of ' + lessons.length)) + '">' + dots + '</span>' +
            '</a>';
        }).join('');
    }

    function updateSidebar() {
        var stats = Store.stats();
        var pct = document.querySelector('[data-side-pct]');
        var bar = document.querySelector('[data-side-bar]');
        var count = document.querySelector('[data-side-count]');
        var time = document.querySelector('[data-side-time]');
        if (pct) pct.textContent = stats.percent + '%';
        if (bar) bar.style.width = stats.percent + '%';
        if (count) count.textContent = T(stats.done + ' / ' + stats.total + ' lekcji', stats.done + ' / ' + stats.total + ' lessons');
        if (time) time.textContent = Math.round(stats.minutesDone) + ' min';
        renderSidebarModules();
        updateActiveNav();
        updateThemeButtons();
    }

    function updateActiveNav() {
        var route = currentRoute();
        document.querySelectorAll('[data-route]').forEach(function (link) {
            var key = link.getAttribute('data-route');
            var active = (key === 'dashboard' && route.name === 'dashboard') ||
                (key === 'path' && route.name === 'path') ||
                (key === 'cheatsheet' && route.name === 'cheatsheet');
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
        });
        document.querySelectorAll('[data-module]').forEach(function (link) {
            var active = route.name === 'module' && route.id === link.getAttribute('data-module');
            var lessonRoute = route.name === 'lesson' ? NQ.findLesson(route.id) : null;
            if (lessonRoute && lessonRoute.module === link.getAttribute('data-module')) active = true;
            link.classList.toggle('active', active);
        });
    }

    function updateThemeButtons() {
        var theme = document.documentElement.getAttribute('data-theme');
        document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
            button.innerHTML = icon(theme === 'light' ? 'sun' : 'moon');
            button.setAttribute('aria-label', theme === 'light' ? T('Włącz ciemny motyw', 'Switch to dark theme') : T('Włącz jasny motyw', 'Switch to light theme'));
        });
    }

    function setCrumbs(parts) {
        var el = document.querySelector('[data-crumbs]');
        if (!el) return;
        el.innerHTML = parts.map(function (part, index) {
            var isLast = index === parts.length - 1;
            var content = isLast
                ? '<span class="current">' + part.label + '</span>'
                : '<a href="' + part.href + '">' + part.label + '</a>';
            var sep = index > 0 ? '<span class="sep">/</span>' : '';
            return sep + content;
        }).join('');
    }

    /* ---------- Terminal ---------- */
    function renderTerminal(block, compact) {
        var meta = OS_META[block.os] || OS_META.powershell;
        var entries = Array.isArray(block.entries) ? block.entries : [];
        var barTitle = block.title || meta.title;
        var body = entries.map(function (entry) {
            var cmd = typeof entry === 'string' ? entry : (entry.cmd || '');
            var out = typeof entry === 'string' ? '' : (entry.out || '');
            var prompt = typeof entry === 'string' ? osPrompt(meta) : (entry.prompt || osPrompt(meta));
            return '<div class="term-entry">' +
                '<div class="term-cmd"><span class="term-prompt">' + esc(prompt) + '</span>' +
                    '<code>' + esc(cmd) + '</code>' +
                    '<button class="term-copy" type="button" data-copy-cmd aria-label="' + esc(T('Kopiuj polecenie', 'Copy command')) + '">' + icon('copy') + '</button>' +
                '</div>' +
                (out ? '<pre class="term-out">' + esc(out) + '</pre>' : '') +
            '</div>';
        }).join('');
        return '<div class="term' + (compact ? ' term-compact' : '') + '">' +
            '<div class="term-bar"><span class="term-dots"><i></i><i></i><i></i></span>' +
                '<span class="term-title">' + esc(barTitle) + '</span>' +
                '<button class="term-copy" type="button" data-copy-term aria-label="' + esc(T('Kopiuj wszystkie polecenia', 'Copy all commands')) + '">' + icon('copy') + '<span>' + esc(T('Kopiuj', 'Copy')) + '</span></button>' +
            '</div>' +
            '<div class="term-body">' + body + '</div>' +
            (block.note ? '<div class="term-foot">' + block.note + '</div>' : '') +
        '</div>';
    }

    /* ---------- Bloki lekcji ---------- */
    function renderBlock(block, lesson, index) {
        var id = 'blk-' + lesson.id + '-' + index;
        var title = block.title && block.kind !== 'checklist' ? '<h2>' + block.title + '</h2>' : '';
        var inner = '';

        if (block.kind === 'prose') {
            inner = '<div class="prose">' + block.html + '</div>';
        } else if (block.kind === 'terminal') {
            inner = renderTerminal(block);
        } else if (block.kind === 'table') {
            var head = (block.head || []).map(function (cell) { return '<th>' + cell + '</th>'; }).join('');
            var rows = (block.rows || []).map(function (row) {
                return '<tr>' + row.map(function (cell) { return '<td>' + cell + '</td>'; }).join('') + '</tr>';
            }).join('');
            inner = '<div class="tbl-wrap"><div class="tbl-scroll"><table class="tbl"><thead><tr>' + head +
                '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
                (block.note ? '<div class="tbl-note">' + block.note + '</div>' : '') + '</div>';
        } else if (block.kind === 'callout') {
            var tone = block.tone || 'info';
            var toneIcon = tone === 'danger' ? 'alert' : (tone === 'tip' ? 'bulb' : (tone === 'warn' ? 'alert' : 'info'));
            inner = '<div class="callout ' + tone + '">' +
                '<span class="callout-icon">' + icon(toneIcon) + '</span>' +
                '<div class="callout-body">' +
                    (block.title ? '<div class="callout-title">' + block.title + '</div>' : '') +
                    block.html +
                '</div></div>';
        } else if (block.kind === 'solution') {
            var steps = (block.steps || []).map(function (step) { return '<li>' + step + '</li>'; }).join('');
            var entries = block.entries && block.entries.length ? renderTerminal({ os: block.os, entries: block.entries, title: block.termTitle }) : '';
            inner = '<details class="solution">' +
                '<summary><span class="solution-badge">' + icon('bulb') + '</span>' +
                    '<span class="solution-title">' + esc(block.title || T('Rozwiązanie', 'Solution')) + '</span>' +
                    '<span class="solution-hint">' + esc(T('Pokaż rozwiązanie', 'Show solution')) + '</span>' + icon('chevronDown', 'chev') +
                '</summary>' +
                '<div class="solution-body">' +
                    (block.intro ? '<div class="solution-intro">' + block.intro + '</div>' : '') +
                    (steps ? '<ol class="solution-steps">' + steps + '</ol>' : '') +
                    entries +
                    (block.outro ? '<div class="solution-outro">' + block.outro + '</div>' : '') +
                '</div></details>';
        } else if (block.kind === 'checklist') {
            var checks = Store.checksFor(lesson.id);
            var saved = (block.items || []).map(function (item, i) { return checks[i] ? ' checked' : ''; });
            var doneCount = saved.filter(Boolean).length;
            inner = '<div class="checklist" data-checklist="' + lesson.id + '">' +
                '<div class="checklist-head"><span class="checklist-title">' + icon('flag') + esc(block.title || T('Checklista', 'Checklist')) + '</span>' +
                '<span class="checklist-count" data-check-count>' + doneCount + ' / ' + (block.items || []).length + '</span></div>' +
                '<div class="checklist-items">' +
                    (block.items || []).map(function (item, i) {
                        return '<label class="check-item"><input type="checkbox" data-check="' + i + '"' + saved[i] + '>' +
                            '<span class="check-box">' + icon('check') + '</span>' +
                            '<span class="check-text">' + item + '</span></label>';
                    }).join('') +
                '</div></div>';
        } else if (block.kind === 'cards') {
            inner = '<div class="card-grid">' + (block.items || []).map(function (item) {
                return '<div class="mini-card"><h4>' + item.title + '</h4><p>' + item.html + '</p></div>';
            }).join('') + '</div>';
        }

        return '<section class="block" id="' + id + '">' + title + inner + '</section>';
    }

    function renderToc(lesson) {
        var links = lesson.blocks.map(function (block, index) {
            if (!block.title) return '';
            return '<a href="#blk-' + lesson.id + '-' + index + '" data-target="blk-' + lesson.id + '-' + index + '">' + NQ.plain(block.title) + '</a>';
        }).join('');
        return '<aside class="toc" aria-label="' + esc(T('W tej lekcji', 'In this lesson')) + '">' +
            '<div class="toc-label">' + esc(T('W tej lekcji', 'In this lesson')) + '</div>' +
            '<nav>' + links + '</nav>' +
            '<div class="lesson-progress-note">' + esc(T('Postęp zapisuje się lokalnie w przeglądarce. Możesz wrócić do lekcji w dowolnym momencie.', 'Progress is saved locally in your browser. You can return to the lesson at any time.')) + '</div>' +
        '</aside>';
    }

    /* ---------- Pulpit ---------- */
    function dashboardView() {
        var stats = Store.stats();
        var next = Store.nextLesson();
        var last = Store.lastLesson();
        var cta = stats.done > 0 && next ? next : (NQ.lessons[0] || null);
        var ctaLabel = stats.done > 0 ? T('Kontynuuj naukę', 'Continue learning') : T('Zacznij od fundamentów', 'Start with the basics');
        var ctaSub = cta ? cta.title : '';

        var heroTerm = renderTerminal({
            os: 'cmd',
            title: 'Windows — cmd.exe',
            entries: [
                { cmd: 'ping -n 3 1.1.1.1', out: T('Odpowiedź z 1.1.1.1: bajtów=32 czas=11ms TTL=57\nOdpowiedź z 1.1.1.1: bajtów=32 czas=10ms TTL=57\nOdpowiedź z 1.1.1.1: bajtów=32 czas=11ms TTL=57\n\nStatystyka Ping dla 1.1.1.1:\n    Pakiety: Wysłano = 3, Odebrano = 3, Utracone = 0 (0% utraty),', 'Reply from 1.1.1.1: bytes=32 time=11ms TTL=57\nReply from 1.1.1.1: bytes=32 time=10ms TTL=57\nReply from 1.1.1.1: bytes=32 time=11ms TTL=57\n\nPing statistics for 1.1.1.1:\n    Packets: Sent = 3, Received = 3, Lost = 0 (0% loss),') },
                { cmd: 'tracert -d -h 5 1.1.1.1', out: T('  1    2 ms    1 ms    1 ms  192.168.1.1\n  2    9 ms    8 ms    9 ms  10.0.0.1\n  3   11 ms   10 ms   11 ms  1.1.1.1\nŚledzenie zakończone.', '  1    2 ms    1 ms    1 ms  192.168.1.1\n  2    9 ms    8 ms    9 ms  10.0.0.1\n  3   11 ms   10 ms   11 ms  1.1.1.1\nTrace complete.') }
            ]
        }, true);

        var moduleCards = NQ.modules.map(function (module) {
            var lessons = NQ.lessonsIn(module.id);
            var done = Store.moduleDone(module.id);
            var pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
            return '<a class="module-card" href="#/modul/' + module.id + '" style="' + moduleColorStyle(module) + '">' +
                '<div class="module-card-top">' +
                    '<span class="module-icon">' + icon(module.icon) + '</span>' +
                    '<span class="module-num">' + esc(T('MODUŁ', 'MODULE')) + ' <strong>' + module.num + '</strong></span>' +
                '</div>' +
                '<h3>' + esc(module.title) + '</h3>' +
                '<div class="module-tagline">' + esc(module.tagline) + '</div>' +
                '<p class="module-desc">' + esc(module.description) + '</p>' +
                '<div class="module-foot"><span>' + done + '/' + lessons.length + '</span>' +
                    '<span class="progress"><span class="progress-fill" style="width:' + pct + '%"></span></span>' +
                    '<span>' + pct + '%</span></div>' +
            '</a>';
        }).join('');

        return '<div class="view">' +
            '<section class="hero">' +
                '<div class="hero-copy">' +
                    '<span class="eyebrow">' + icon('sparkles') + esc(T('Od pierwszego ping do analizy pakietów', 'From the first ping to packet analysis')) + '</span>' +
                    '<h1>' + T('Zrozum sieć.<br><span class="accent">Przestań zgadywać.</span>', 'Understand the network.<br><span class="accent">Stop guessing.</span>') + '</h1>' +
                    '<p class="hero-lead">' + T('Praktyczna akademia sieci: <strong>Windows, Linux i routery IOS</strong>. ' +
                        'Prawdziwe wyniki terminala, wyjaśnione krok po kroku i gotowe rozwiązania scenariuszy. ' +
                        'Bez quizów z komend — uczysz się czytać sieć.</p>',
                        'A hands-on network academy: <strong>Windows, Linux and Cisco IOS routers</strong>. ' +
                        'Real terminal output explained step by step, plus ready-made scenario solutions. ' +
                        'No command quizzes — you learn to read the network.</p>') +
                    '<div class="hero-actions">' +
                        '<a class="btn btn-primary" href="#/lekcja/' + (cta ? cta.id : '') + '">' + icon('arrowRight') + esc(ctaLabel) + '</a>' +
                        '<a class="btn btn-ghost" href="#/sciaga">' + icon('terminal') + esc(T('Ściągawka poleceń', 'Command cheatsheet')) + '</a>' +
                    '</div>' +
                    '<div class="hero-meta">' +
                        '<span>' + icon('bookOpen') + esc(T(stats.total + ' lekcji', stats.total + ' lessons')) + '</span>' +
                        '<span>' + icon('layers') + esc(T(NQ.modules.length + ' modułów', NQ.modules.length + ' modules')) + '</span>' +
                        '<span>' + icon('clock') + esc(T('≈ ' + Math.round(stats.minutes / 60) + ' h materiału', '≈ ' + Math.round(stats.minutes / 60) + ' h of material')) + '</span>' +
                        '<span>' + icon('shield') + esc(T('teoria + rozwiązania', 'theory + solutions')) + '</span>' +
                    '</div>' +
                '</div>' +
                '<div class="hero-visual">' + heroTerm +
                    '<span class="hero-term-glow"><i></i>' + esc(T('3/3 pakiety · 11 ms', '3/3 packets · 11 ms')) + '</span>' +
                '</div>' +
            '</section>' +

            '<div class="stats">' +
                statCard(stats.done + ' <small>/ ' + stats.total + '</small>', T('ukończone lekcje', 'lessons completed')) +
                statCard(stats.percent + '<small>%</small>', T('postęp ścieżki', 'path progress')) +
                statCard(String(NQ.modules.length), T('modułów tematycznych', 'topic modules')) +
                statCard(Math.round(stats.minutesDone) + ' <small>min</small>', T('czasu nauki', 'learning time')) +
            '</div>' +

            (stats.done > 0 && next ?
                '<div class="continue-card">' +
                    '<span class="continue-icon">' + icon('bookOpen') + '</span>' +
                    '<div class="continue-text">' +
                        '<div class="continue-kicker">' + esc(T('Kontynuuj tam, gdzie skończyłeś', 'Pick up where you left off')) + '</div>' +
                        '<div class="continue-title">' + esc(next.title) + '</div>' +
                        '<div class="continue-sub">' + esc(NQ.moduleById(next.module).title) + ' · <span class="mono">' + next.minutes + ' min</span></div>' +
                    '</div>' +
                    '<a class="btn btn-soft btn-sm" href="#/lekcja/' + next.id + '">' + icon('arrowRight') + esc(T('Wróć do lekcji', 'Back to lesson')) + '</a>' +
                '</div>' : '') +

            (last && last.id !== (next ? next.id : '') ?
                '<div class="continue-card" style="border-color:var(--line)">' +
                    '<span class="continue-icon" style="background:var(--panel-3);color:var(--muted)">' + icon('clock') + '</span>' +
                    '<div class="continue-text">' +
                        '<div class="continue-kicker" style="color:var(--muted)">' + esc(T('Ostatnio otwierane', 'Recently opened')) + '</div>' +
                        '<div class="continue-title">' + esc(last.title) + '</div>' +
                        '<div class="continue-sub">' + esc(NQ.moduleById(last.module).title) + '</div>' +
                    '</div>' +
                    '<a class="btn btn-ghost btn-sm" href="#/lekcja/' + last.id + '">' + esc(T('Otwórz', 'Open')) + '</a>' +
                '</div>' : '') +

            '<section class="section">' +
                '<div class="section-head">' +
                    '<div><span class="eyebrow">' + esc(T('Program', 'Curriculum')) + '</span><h2>' + esc(T('Ścieżka od zera do ninja', 'The path from zero to ninja')) + '</h2>' +
                    '<p>' + esc(T('Dwanaście modułów, które układają się w jedną historię: od pakietu w kablu po własne śledztwo sieciowe.', 'Twelve modules that form one story: from a packet on the wire to your own network investigation.')) + '</p></div>' +
                    '<a class="section-link" href="#/sciezka">' + esc(T('Pełna ścieżka', 'Full path')) + icon('arrowRight') + '</a>' +
                '</div>' +
                '<div class="module-grid">' + moduleCards + '</div>' +
            '</section>' +

            '<section class="section">' +
                '<div class="section-head"><div><span class="eyebrow">' + esc(T('Zasady gry', 'Rules of the game')) + '</span><h2>' + esc(T('Jak uczyć się z NetQuest', 'How to learn with NetQuest')) + '</h2></div></div>' +
                '<div class="feature-grid">' +
                    '<div class="feature"><span class="icon-wrap">' + icon('terminal') + '</span><h3>' + esc(T('Terminal bez magii', 'Terminal without magic')) + '</h3>' +
                        '<p>' + esc(T('Każde polecenie ma przykładowy wynik i wyjaśnienie, na co patrzeć: TTL, trasa, kod odpowiedzi, stan gniazda.', 'Every command comes with sample output and an explanation of what to look at: TTL, route, status code, socket state.')) + '</p></div>' +
                    '<div class="feature"><span class="icon-wrap">' + icon('cpu') + '</span><h3>' + esc(T('Routery jak w Cisco', 'Routers like in Cisco')) + '</h3>' +
                        '<p>' + esc(T('IOS, routing statyczny, NAT, ACL i VLAN. Te same pojęcia, które spotkasz na egzaminie CCNA i w firmowym sprzęcie.', 'IOS, static routing, NAT, ACL and VLAN. The same concepts you will meet on CCNA exams and in corporate hardware.')) + '</p></div>' +
                    '<div class="feature"><span class="icon-wrap">' + icon('shield') + '</span><h3>' + esc(T('Teoria z rozwiązaniami', 'Theory with solutions')) + '</h3>' +
                        '<p>' + esc(T('Scenariusze awarii mają ukryte, kompletne rozwiązania. Klikasz „Pokaż rozwiązanie”, gdy chcesz sprawdzić tok myślenia.', 'Failure scenarios have complete hidden solutions. Click "Show solution" when you want to check the reasoning.')) + '</p></div>' +
                '</div>' +
            '</section>' +

            '<div class="note-strip">' + icon('info') +
                '<div>' + T('<strong>Zero sprawdzania komend.</strong> Ta platforma nie ocenia wpisywanych poleceń. Dostajesz teorię, realne wyniki i rozwiązania scenariuszy. Postęp czytania zapisuje się wyłącznie w Twojej przeglądarce.',
                    '<strong>No command checking.</strong> This platform does not grade the commands you type. You get theory, real output and scenario solutions. Reading progress is saved only in your browser.') + '</div>' +
            '</div>' +
        '</div>';
    }

    function statCard(value, label) {
        return '<div class="stat"><div class="stat-value">' + value + '</div><div class="stat-label">' + label + '</div></div>';
    }

    /* ---------- Ścieżka ---------- */
    function pathView() {
        var stats = Store.stats();
        var blocks = NQ.modules.map(function (module) {
            var lessons = NQ.lessonsIn(module.id);
            var done = Store.moduleDone(module.id);
            var pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
            return '<section class="path-block" style="' + moduleColorStyle(module) + '">' +
                '<div class="path-head">' +
                    '<span class="module-icon">' + icon(module.icon) + '</span>' +
                    '<div class="path-head-main">' +
                        '<div class="module-num">' + esc(T('MODUŁ', 'MODULE')) + ' <strong>' + module.num + '</strong></div>' +
                        '<h2>' + esc(module.title) + '</h2>' +
                        '<p>' + esc(module.description) + '</p>' +
                    '</div>' +
                    '<div class="path-head-side">' +
                        '<span class="mono">' + done + '/' + lessons.length + ' · ' + pct + '%</span>' +
                        '<span class="progress"><span class="progress-fill" style="width:' + pct + '%"></span></span>' +
                        '<a class="section-link" href="#/modul/' + module.id + '">' + esc(T('Otwórz', 'Open')) + icon('arrowRight') + '</a>' +
                    '</div>' +
                '</div>' +
                '<div class="lesson-list">' + lessons.map(function (lesson, index) {
                    return lessonRow(lesson, index, module);
                }).join('') + '</div>' +
            '</section>';
        }).join('');

        return '<div class="view">' +
            '<header class="cheat-head">' +
                '<div><span class="eyebrow">' + icon('path') + esc(T('Kompletny program', 'Complete curriculum')) + '</span>' +
                    '<h1>' + T('Ścieżka od zera<br>do ninja sieci', 'The path from zero<br>to network ninja') + '</h1>' +
                    '<p>' + esc(T('Przechodź moduły po kolei albo wskakuj w temat, który aktualnie rozwiązujesz. Każda lekcja kończy się praktyczną checklistą lub scenariuszem z rozwiązaniem.', 'Go through the modules in order or jump into the topic you are dealing with right now. Every lesson ends with a practical checklist or a scenario with a solution.')) + '</p></div>' +
                '<div class="cheat-count"><strong>' + stats.done + '/' + stats.total + '</strong><span>' + esc(T('ukończone', 'completed')) + '</span></div>' +
            '</header>' +
            blocks +
        '</div>';
    }

    /* ---------- Moduł ---------- */
    function moduleView(module) {
        var lessons = NQ.lessonsIn(module.id);
        var done = Store.moduleDone(module.id);
        var pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
        var first = lessons.find(function (lesson) { return !Store.isComplete(lesson.id); }) || lessons[0];
        var minutes = lessons.reduce(function (sum, lesson) { return sum + lesson.minutes; }, 0);

        return '<div class="view" style="' + moduleColorStyle(module) + '">' +
            '<header class="module-hero">' +
                '<div class="module-hero-top">' +
                    '<span class="module-icon">' + icon(module.icon) + '</span>' +
                    '<div><div class="module-hero-kicker">' + esc(T('Moduł', 'Module')) + ' <strong>' + module.num + '</strong> · ' + esc(module.tagline) + '</div>' +
                    '<h1>' + esc(module.title) + '</h1></div>' +
                '</div>' +
                '<p class="lead">' + esc(module.description) + '</p>' +
                '<div class="module-hero-meta">' +
                    levelBadge(module.level) +
                    '<span>' + icon('bookOpen') + ' ' + lessons.length + ' ' + esc(T(NQ.plural(lessons.length, 'lekcja', 'lekcje', 'lekcji'), NQ.plural(lessons.length, 'lesson', 'lessons', 'lessons'))) + '</span>' +
                    '<span>' + icon('clock') + ' ' + minutes + ' min</span>' +
                    '<span class="progress"><span class="progress-fill" style="width:' + pct + '%"></span></span>' +
                    '<strong>' + done + ' / ' + lessons.length + '</strong>' +
                '</div>' +
                '<div class="outcome">' + icon('flag') + '<div><strong>' + esc(T('Efekt modułu:', 'Module outcome:')) + '</strong> <span>' + esc(module.outcome) + '</span></div></div>' +
            '</header>' +
            '<div class="section-head">' +
                '<div><span class="eyebrow">' + esc(T('Lekcje', 'Lessons')) + '</span><h2>' + esc(T('Plan modułu', 'Module plan')) + '</h2></div>' +
                (first ? '<a class="btn btn-primary btn-sm" href="#/lekcja/' + first.id + '">' + icon('arrowRight') +
                    esc(done ? T('Kontynuuj moduł', 'Continue module') : T('Zacznij moduł', 'Start module')) + '</a>' : '') +
            '</div>' +
            '<div class="lesson-list">' + lessons.map(function (lesson, index) {
                return lessonRow(lesson, index, module);
            }).join('') + '</div>' +
        '</div>';
    }

    function lessonRow(lesson, index, module) {
        var done = Store.isComplete(lesson.id);
        return '<a class="lesson-row' + (done ? ' done' : '') + '" href="#/lekcja/' + lesson.id + '">' +
            '<span class="lesson-row-index">' + (done ? icon('check') : String(index + 1).padStart(2, '0')) + '</span>' +
            '<span class="lesson-row-main">' +
                '<span class="lesson-row-title">' + esc(lesson.title) + levelBadge(lesson.level) + '</span>' +
                '<span class="lesson-row-sum">' + esc(lesson.summary) + '</span>' +
            '</span>' +
            '<span class="lesson-row-side"><span>' + icon('clock') + ' ' + lesson.minutes + ' min</span>' +
                icon('chevronRight', 'lesson-row-chevron') + '</span>' +
        '</a>';
    }

    /* ---------- Lekcja ---------- */
    function lessonView(lesson) {
        var module = NQ.moduleById(lesson.module);
        var lessons = NQ.lessonsIn(lesson.module);
        var moduleIndex = lessons.findIndex(function (item) { return item.id === lesson.id; });
        var globalIndex = NQ.lessonIndex(lesson.id);
        var prev = NQ.lessons[globalIndex - 1];
        var next = NQ.lessons[globalIndex + 1];
        var done = Store.isComplete(lesson.id);

        Store.setLastLesson(lesson.id);

        var blocks = lesson.blocks.map(function (block, index) {
            return renderBlock(block, lesson, index);
        }).join('');

        return '<div class="view" style="' + moduleColorStyle(module) + '">' +
            '<header class="lesson-head">' +
                '<div class="lesson-kicker"><a href="#/modul/' + module.id + '">' + esc(T('Moduł ', 'Module ')) + module.num + ' · ' + esc(module.title) + '</a>' +
                    '<span>·</span><span>' + esc(T('Lekcja ', 'Lesson ')) + (moduleIndex + 1) + '/' + lessons.length + '</span></div>' +
                '<h1>' + esc(lesson.title) + '</h1>' +
                '<p class="lesson-lead">' + esc(lesson.lead || lesson.summary) + '</p>' +
                '<div class="lesson-meta">' +
                    levelBadge(lesson.level) +
                    '<span>' + icon('clock') + ' ' + lesson.minutes + ' ' + esc(T('min czytania', 'min read')) + '</span>' +
                    '<span data-done-badge' + (done ? '' : ' hidden') + '>' + icon('checkCircle') + ' ' + esc(T('ukończona', 'completed')) + '</span>' +
                    '<span>' + icon('terminal') + ' ' + esc(T('przykłady terminala', 'terminal examples')) + '</span>' +
                '</div>' +
            '</header>' +

            (lesson.objectives && lesson.objectives.length ?
                '<div class="objectives"><h2>' + icon('flag') + esc(T('Po tej lekcji', 'After this lesson')) + '</h2><ul>' +
                    lesson.objectives.map(function (item) { return '<li>' + item + '</li>'; }).join('') + '</ul></div>' : '') +

            '<div class="lesson-layout">' +
                '<article class="lesson-body">' + blocks +
                    '<div class="lesson-finish">' +
                        '<div class="lesson-finish-top">' +
                            '<div><h2>' + esc(done ? T('Lekcja ukończona', 'Lesson completed') : T('Masz to za sobą?', 'Got it done?')) + '</h2>' +
                                '<p>' + esc(done ? T('Możesz wrócić do niej w każdej chwili. Postęp jest zapisany lokalnie.', 'You can come back to it at any time. Progress is saved locally.') : T('Oznacz lekcję jako ukończoną, aby śledzić postęp ścieżki.', 'Mark the lesson as completed to track your path progress.')) + '</p></div>' +
                            '<button class="btn ' + (done ? 'btn-soft is-done' : 'btn-ghost') + '" type="button" data-complete="' + lesson.id + '">' +
                                icon('check') + '<span>' + esc(done ? T('Ukończona', 'Completed') : T('Oznacz jako ukończoną', 'Mark as completed')) + '</span></button>' +
                        '</div>' +
                    '</div>' +
                    '<nav class="lesson-pager" aria-label="' + esc(T('Poprzednia i następna lekcja', 'Previous and next lesson')) + '">' +
                        (prev ? '<a class="pager-card prev" href="#/lekcja/' + prev.id + '">' + icon('arrowLeft') +
                            '<span><span class="pager-label">' + esc(T('Poprzednia', 'Previous')) + '</span><span class="pager-title">' + esc(prev.title) + '</span></span></a>' : '<span></span>') +
                        (next ? '<a class="pager-card next" href="#/lekcja/' + next.id + '">' +
                            '<span><span class="pager-label">' + esc(T('Następna', 'Next')) + '</span><span class="pager-title">' + esc(next.title) + '</span></span>' + icon('arrowRight') + '</a>' : '<span></span>') +
                    '</nav>' +
                '</article>' +
                renderToc(lesson) +
            '</div>' +
        '</div>';
    }

    /* ---------- Ściągawka ---------- */
    var cheatFilter = { os: 'all', query: '' };

    function cheatsheetView() {
        return '<div class="view">' +
            '<header class="cheat-head">' +
                '<div><span class="eyebrow">' + icon('terminal') + esc(T('Szybka referencja', 'Quick reference')) + '</span>' +
                    '<h1>' + esc(T('Ściągawka poleceń', 'Command cheatsheet')) + '</h1>' +
                    '<p>' + esc(T('Sprawdzone polecenia do diagnostyki sieci. Windows na pierwszym miejscu, obok wersje linuksowe i składnia IOS. Kliknij ikonę, aby skopiować.', 'Tested commands for network diagnostics. Windows comes first, alongside Linux versions and IOS syntax. Click the icon to copy.')) + '</p></div>' +
                '<div class="cheat-count"><strong id="cheat-total">' + countCommands() + '</strong><span>' + esc(T('poleceń', 'commands')) + '</span></div>' +
            '</header>' +
            '<div class="cheat-controls">' +
                '<label class="cheat-search">' + icon('search') +
                    '<input type="search" id="cheat-query" placeholder="' + esc(T('Filtruj: ping, dns, port, nat, vlan…', 'Filter: ping, dns, port, nat, vlan…')) + '" autocomplete="off" aria-label="' + esc(T('Filtruj polecenia', 'Filter commands')) + '">' +
                '</label>' +
                '<div class="chips" role="group" aria-label="' + esc(T('Filtr systemu', 'System filter')) + '">' +
                    cheatChip('all', T('Wszystko', 'All')) + cheatChip('windows', 'Windows') +
                    cheatChip('linux', 'Linux') + cheatChip('ios', 'IOS') +
                '</div>' +
            '</div>' +
            '<div id="cheat-groups">' + cheatsheetGroups() + '</div>' +
        '</div>';
    }

    function countCommands() {
        return (NQ.cheatsheet || []).reduce(function (sum, group) { return sum + group.items.length; }, 0);
    }

    function cheatChip(os, label) {
        return '<button class="chip' + (cheatFilter.os === os ? ' active' : '') + '" type="button" data-cheat-os="' + os + '">' + label + '</button>';
    }

    function cheatsheetGroups() {
        var query = cheatFilter.query.toLowerCase().trim();
        var visible = 0;
        var html = (NQ.cheatsheet || []).map(function (group) {
            var items = group.items.filter(function (item) {
                var osOk = cheatFilter.os === 'all' || item.os === cheatFilter.os || item.os === 'both';
                if (!osOk) return false;
                if (!query) return true;
                return (item.cmd + ' ' + item.desc + ' ' + (item.tags || '')).toLowerCase().indexOf(query) !== -1;
            });
            if (!items.length) return '';
            visible += items.length;
            return '<section class="cheat-group" data-cheat-group>' +
                '<div class="cheat-group-head">' + icon(group.icon || 'terminal') +
                    '<h2>' + esc(group.title) + '</h2><span>' + items.length + '</span></div>' +
                '<div class="cmd-grid">' + items.map(commandCard).join('') + '</div>' +
            '</section>';
        }).join('');
        if (!visible) {
            return '<div class="cheat-empty">' + esc(T('Brak poleceń dla tego filtra. Spróbuj innej frazy albo zmień system.', 'No commands match this filter. Try another phrase or switch the system.')) + '</div>';
        }
        return html;
    }

    function commandCard(item) {
        var osLabel = item.os === 'both' ? T('Oba', 'Both') : (item.os === 'linux' ? 'Linux' : (item.os === 'ios' ? 'IOS' : 'Windows'));
        var osClass = item.os === 'linux' ? 'linux' : (item.os === 'ios' ? 'ios' : (item.os === 'both' ? 'both' : ''));
        return '<div class="cmd-card" data-cmd-card>' +
            '<div class="cmd-card-top"><code>' + esc(item.cmd) + '</code>' +
                '<span class="os-tag ' + osClass + '">' + osLabel + '</span>' +
                '<button class="cmd-copy" type="button" data-copy-cmd aria-label="' + esc(T('Kopiuj polecenie', 'Copy command')) + '">' + icon('copy') + '</button></div>' +
            '<p>' + item.desc + '</p>' +
        '</div>';
    }

    function bindCheatsheet() {
        var query = document.getElementById('cheat-query');
        if (query) {
            query.value = cheatFilter.query;
            query.addEventListener('input', function () {
                cheatFilter.query = query.value;
                document.getElementById('cheat-groups').innerHTML = cheatsheetGroups();
            });
        }
        document.querySelectorAll('[data-cheat-os]').forEach(function (button) {
            button.addEventListener('click', function () {
                cheatFilter.os = button.getAttribute('data-cheat-os');
                document.querySelectorAll('[data-cheat-os]').forEach(function (item) {
                    item.classList.toggle('active', item === button);
                });
                document.getElementById('cheat-groups').innerHTML = cheatsheetGroups();
            });
        });
    }

    /* ---------- Wyszukiwarka ---------- */
    function buildSearchIndex() {
        if (searchIndex) return searchIndex;
        searchIndex = NQ.lessons.map(function (lesson) {
            var module = NQ.moduleById(lesson.module);
            var strings = [lesson.title, lesson.summary, lesson.lead || '', module.title, (lesson.objectives || []).join(' ')];
            lesson.blocks.forEach(function (block) { collectStrings(block, strings); });
            return {
                id: lesson.id,
                title: lesson.title,
                summary: lesson.summary,
                module: module,
                text: NQ.plain(strings.join(' ')).toLowerCase()
            };
        });
        return searchIndex;
    }

    function collectStrings(value, out) {
        if (value == null) return;
        if (typeof value === 'string') { out.push(value); return; }
        if (Array.isArray(value)) { value.forEach(function (item) { collectStrings(item, out); }); return; }
        if (typeof value === 'object') {
            Object.keys(value).forEach(function (key) { collectStrings(value[key], out); });
        }
    }

    function openSearch() {
        var overlay = document.getElementById('search-overlay');
        if (!overlay) return;
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        var input = document.getElementById('search-input');
        input.value = '';
        searchState.results = [];
        searchState.selected = 0;
        renderSearchResults('');
        setTimeout(function () { input.focus(); }, 30);
    }

    function closeSearch() {
        var overlay = document.getElementById('search-overlay');
        if (!overlay) return;
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    function searchLessons(query) {
        var q = query.toLowerCase().trim();
        var index = buildSearchIndex();
        if (!q) {
            var suggestions = [Store.nextLesson()].filter(Boolean).concat(index.slice(0, 5).map(function (item) { return NQ.findLesson(item.id); }));
            var seen = {};
            return suggestions.filter(function (lesson) {
                if (!lesson || seen[lesson.id]) return false;
                seen[lesson.id] = true;
                return true;
            }).slice(0, 6).map(function (lesson) {
                return { lesson: lesson, score: 0, suggestion: true };
            });
        }
        var tokens = q.split(/\s+/).filter(Boolean);
        var results = [];
        index.forEach(function (item) {
            var title = item.title.toLowerCase();
            var hay = title + ' ' + item.text;
            var score = 0;
            var all = true;
            tokens.forEach(function (token) {
                if (hay.indexOf(token) === -1) { all = false; return; }
                if (title.indexOf(token) !== -1) score += 8;
                if (title.indexOf(token) === 0) score += 6;
                score += 2;
            });
            if (!all) return;
            if (title.indexOf(q) !== -1) score += 20;
            results.push({ lesson: NQ.findLesson(item.id), score: score });
        });
        results.sort(function (a, b) { return b.score - a.score; });
        return results.slice(0, 12);
    }

    function renderSearchResults(query) {
        var box = document.getElementById('search-results');
        if (!box) return;
        var results = searchLessons(query);
        searchState.results = results;
        searchState.selected = Math.min(searchState.selected, Math.max(0, results.length - 1));
        if (!results.length) {
            box.innerHTML = '<div class="search-empty">' + esc(T('Nic nie znaleziono. Spróbuj: ping, dns, nat, vlan, mtu.', 'Nothing found. Try: ping, dns, nat, vlan, mtu.')) + '</div>';
            return;
        }
        box.innerHTML = results.map(function (result, index) {
            var lesson = result.lesson;
            var module = NQ.moduleById(lesson.module);
            return '<div class="search-result' + (index === searchState.selected ? ' selected' : '') + '" data-result="' + index + '" role="option" aria-selected="' + (index === searchState.selected) + '">' +
                '<span class="search-result-icon">' + icon(module.icon) + '</span>' +
                '<span class="search-result-main">' +
                    '<span class="search-result-title">' + highlight(lesson.title, query) + '</span>' +
                    '<span class="search-result-sub">' + esc(module.num) + ' · ' + esc(module.title) + ' · ' + esc(lesson.summary) + '</span>' +
                '</span>' + icon('chevronRight') + '</div>';
        }).join('');
    }

    function highlight(text, query) {
        var safe = esc(text);
        var q = query.trim();
        if (!q) return safe;
        var parts = q.split(/\s+/).filter(Boolean).map(function (token) {
            return token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        });
        if (!parts.length) return safe;
        try {
            return safe.replace(new RegExp('(' + parts.join('|') + ')', 'ig'), '<mark>$1</mark>');
        } catch (error) {
            return safe;
        }
    }

    function bindSearchModal() {
        if (document.getElementById('search-overlay')) return;
        var overlay = document.createElement('div');
        overlay.className = 'search-overlay';
        overlay.id = 'search-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', T('Wyszukiwarka lekcji', 'Lesson search'));
        overlay.innerHTML = '<div class="search-panel">' +
            '<div class="search-field">' + icon('search') +
                '<input id="search-input" type="search" placeholder="' + esc(T('Szukaj lekcji, poleceń, pojęć…', 'Search lessons, commands, concepts…')) + '" autocomplete="off" aria-label="' + esc(T('Szukaj', 'Search')) + '">' +
                '<button class="icon-btn search-close" type="button" data-close-search aria-label="' + esc(T('Zamknij', 'Close')) + '">' + icon('close') + '</button>' +
            '</div>' +
            '<div class="search-results" id="search-results" role="listbox" aria-label="' + esc(T('Wyniki wyszukiwania', 'Search results')) + '"></div>' +
            '<div class="search-foot"><span><span class="kbd">↑</span><span class="kbd">↓</span> ' + esc(T('wybór', 'select')) + '</span>' +
                '<span><span class="kbd">Enter</span> ' + esc(T('otwórz', 'open')) + '</span><span><span class="kbd">Esc</span> ' + esc(T('zamknij', 'close')) + '</span></div>' +
        '</div>';
        document.body.appendChild(overlay);

        overlay.addEventListener('click', function (event) {
            if (event.target === overlay || event.target.closest('[data-close-search]')) closeSearch();
        });
        var input = document.getElementById('search-input');
        input.addEventListener('input', function () {
            searchState.selected = 0;
            renderSearchResults(input.value);
        });
        input.addEventListener('keydown', handleSearchKeys);

        document.getElementById('search-results').addEventListener('click', function (event) {
            var result = event.target.closest('[data-result]');
            if (!result) return;
            var index = Number(result.getAttribute('data-result'));
            var item = searchState.results[index];
            if (item) {
                closeSearch();
                location.hash = '#/lekcja/' + item.lesson.id;
            }
        });
    }

    function handleSearchKeys(event) {
        if (event.key === 'Escape') {
            closeSearch();
            return;
        }
        if (!searchState.results.length) return;
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            var delta = event.key === 'ArrowDown' ? 1 : -1;
            searchState.selected = (searchState.selected + delta + searchState.results.length) % searchState.results.length;
            document.querySelectorAll('.search-result').forEach(function (item, index) {
                item.classList.toggle('selected', index === searchState.selected);
                item.setAttribute('aria-selected', index === searchState.selected ? 'true' : 'false');
            });
        } else if (event.key === 'Enter') {
            event.preventDefault();
            var chosen = searchState.results[searchState.selected];
            if (chosen) {
                closeSearch();
                location.hash = '#/lekcja/' + chosen.lesson.id;
            }
        }
    }

    /* ---------- Routing ---------- */
    function route() {
        var current = currentRoute();
        var main = document.getElementById('main');
        if (!main) return;

        if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
        closeSearch();
        document.getElementById('shell').classList.remove('sidebar-open');
        document.body.style.overflow = '';

        if (current.name === 'dashboard') {
            main.innerHTML = dashboardView();
            setCrumbs([{ label: T('Pulpit', 'Dashboard') }]);
            document.title = T('NetQuest — akademia sieci', 'NetQuest — network academy');
        } else if (current.name === 'path') {
            main.innerHTML = pathView();
            setCrumbs([{ label: T('Pulpit', 'Dashboard'), href: '#/' }, { label: T('Ścieżka nauki', 'Learning path') }]);
            document.title = T('Ścieżka nauki — NetQuest', 'Learning path — NetQuest');
        } else if (current.name === 'module') {
            var module = NQ.moduleById(current.id);
            if (module) {
                main.innerHTML = moduleView(module);
                setCrumbs([{ label: T('Pulpit', 'Dashboard'), href: '#/' }, { label: T('Ścieżka', 'Path'), href: '#/sciezka' }, { label: module.title }]);
                document.title = module.title + ' — NetQuest';
            } else {
                main.innerHTML = notFoundView(); setCrumbs([{ label: T('Nie znaleziono', 'Not found') }]);
                document.title = T('Nie znaleziono — NetQuest', 'Not found — NetQuest');
            }
        } else if (current.name === 'lesson') {
            var lesson = NQ.findLesson(current.id);
            if (lesson) {
                var moduleOfLesson = NQ.moduleById(lesson.module);
                main.innerHTML = lessonView(lesson);
                setCrumbs([{ label: T('Pulpit', 'Dashboard'), href: '#/' }, { label: moduleOfLesson.title, href: '#/modul/' + moduleOfLesson.id, class: 'hide-sm' }, { label: lesson.title }]);
                document.title = lesson.title + ' — NetQuest';
                initToc(lesson);
            } else {
                main.innerHTML = notFoundView(); setCrumbs([{ label: T('Nie znaleziono', 'Not found') }]);
                document.title = T('Nie znaleziono — NetQuest', 'Not found — NetQuest');
            }
        } else if (current.name === 'cheatsheet') {
            main.innerHTML = cheatsheetView();
            setCrumbs([{ label: T('Pulpit', 'Dashboard'), href: '#/' }, { label: T('Ściągawka poleceń', 'Command cheatsheet') }]);
            document.title = T('Ściągawka poleceń — NetQuest', 'Command cheatsheet — NetQuest');
            bindCheatsheet();
        } else {
            main.innerHTML = notFoundView();
            setCrumbs([{ label: T('Nie znaleziono', 'Not found') }]);
            document.title = T('Nie znaleziono — NetQuest', 'Not found — NetQuest');
        }

        updateActiveNav();
        updateThemeButtons();
        window.scrollTo({ top: 0, behavior: 'auto' });
    }

    function notFoundView() {
        return '<div class="view"><div class="cheat-empty" style="padding:80px 20px">' +
            '<h1 style="font-size:32px;margin-bottom:10px">' + esc(T('Nie ma takiej strony', 'Page not found')) + '</h1>' +
            '<p>' + T('Wróć na <a href="#/" style="color:var(--accent)">pulpit</a> albo skorzystaj z wyszukiwarki.', 'Go back to the <a href="#/" style="color:var(--accent)">dashboard</a> or use the search.') + '</p></div></div>';
    }

    function initToc(lesson) {
        var links = document.querySelectorAll('.toc a[data-target]');
        var sections = Array.prototype.slice.call(document.querySelectorAll('.lesson-body .block[id]'));
        if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

        links.forEach(function (link) {
            link.addEventListener('click', function (event) {
                event.preventDefault();
                var target = document.getElementById(link.getAttribute('data-target'));
                if (!target) return;
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                history.replaceState(null, '', '#/lekcja/' + lesson.id);
            });
        });

        tocObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                links.forEach(function (link) {
                    link.classList.toggle('active', link.getAttribute('data-target') === entry.target.id);
                });
            });
        }, { rootMargin: '-90px 0px -68% 0px', threshold: 0 });
        sections.forEach(function (section) { tocObserver.observe(section); });
    }

    /* ---------- Zdarzenia globalne ---------- */
    function bindGlobalEvents() {
        document.addEventListener('click', function (event) {
            var menu = event.target.closest('[data-menu]');
            if (menu) {
                document.getElementById('shell').classList.add('sidebar-open');
                return;
            }
            if (event.target.closest('[data-scrim]')) {
                document.getElementById('shell').classList.remove('sidebar-open');
                return;
            }
            if (event.target.closest('[data-search]')) {
                openSearch();
                return;
            }
            if (event.target.closest('[data-close-search]')) {
                closeSearch();
                return;
            }
            var theme = event.target.closest('[data-theme-toggle]');
            if (theme) {
                Store.toggleTheme();
                updateThemeButtons();
                return;
            }
            if (event.target.closest('[data-reset]')) {
                if (window.confirm(T('Usunąć cały postęp i checklisty? Tej operacji nie można cofnąć.', 'Delete all progress and checklists? This cannot be undone.'))) {
                    Store.reset();
                    route();
                    toast(T('Postęp został wyczyszczony', 'Progress cleared'));
                }
                return;
            }
            var complete = event.target.closest('[data-complete]');
            if (complete) {
                var lessonId = complete.getAttribute('data-complete');
                var isDone = Store.toggleComplete(lessonId);
                updateCompleteUi(lessonId, isDone);
                toast(isDone ? T('Lekcja ukończona. Dobra robota.', 'Lesson completed. Well done.') : T('Cofnięto oznaczenie lekcji', 'Lesson completion removed'));
                return;
            }
            var copyBtn = event.target.closest('[data-copy-cmd]');
            if (copyBtn) {
                var scope = copyBtn.closest('.term-entry') || copyBtn.closest('.cmd-card');
                var code = scope ? scope.querySelector('code') : null;
                if (code) copyText(code.textContent);
                return;
            }
            var copyAll = event.target.closest('[data-copy-term]');
            if (copyAll) {
                var term = copyAll.closest('.term');
                if (term) {
                    var commands = Array.prototype.map.call(term.querySelectorAll('.term-cmd code'), function (node) {
                        return node.textContent;
                    }).join('\n');
                    copyText(commands);
                }
                return;
            }
            if (event.target.closest('.nav-link, .nav-module')) {
                document.getElementById('shell').classList.remove('sidebar-open');
            }
        });

        document.addEventListener('change', function (event) {
            var input = event.target.closest('[data-check]');
            if (!input) return;
            var box = input.closest('[data-checklist]');
            if (!box) return;
            var lessonId = box.getAttribute('data-checklist');
            Store.setCheck(lessonId, Number(input.getAttribute('data-check')), input.checked);
            var count = box.querySelector('[data-check-count]');
            if (count) {
                var checked = box.querySelectorAll('input[data-check]:checked').length;
                var total = box.querySelectorAll('input[data-check]').length;
                count.textContent = checked + ' / ' + total;
            }
        });

        document.addEventListener('keydown', function (event) {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault();
                var overlay = document.getElementById('search-overlay');
                if (overlay && overlay.classList.contains('open')) closeSearch();
                else openSearch();
            } else if (event.key === 'Escape') {
                closeSearch();
                document.getElementById('shell').classList.remove('sidebar-open');
            } else if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'l') {
                event.preventDefault();
                Store.toggleTheme();
                updateThemeButtons();
            }
        });

        window.addEventListener('beforeprint', function () {
            Array.prototype.forEach.call(document.querySelectorAll('details.solution'), function (item) {
                if (item.open) return;
                item.setAttribute('data-print-open', '');
                item.open = true;
            });
        });
        window.addEventListener('afterprint', function () {
            Array.prototype.forEach.call(document.querySelectorAll('details.solution[data-print-open]'), function (item) {
                item.removeAttribute('data-print-open');
                item.open = false;
            });
        });

        window.addEventListener('hashchange', route);

        document.addEventListener('nq:change', function () {
            updateSidebar();
        });

        document.addEventListener('nq:langchange', function () {
            closeSearch();
            var overlay = document.getElementById('search-overlay');
            if (overlay) overlay.remove();
            searchIndex = null;
            app.innerHTML = shellHtml();
            bindSearchModal();
            updateSidebar();
            route();
            if (NQ.syncLangButtons) NQ.syncLangButtons();
        });
    }

    function updateCompleteUi(lessonId, isDone) {
        var button = document.querySelector('[data-complete="' + lessonId + '"]');
        if (button) {
            button.classList.toggle('btn-soft', isDone);
            button.classList.toggle('is-done', isDone);
            button.classList.toggle('btn-ghost', !isDone);
            button.innerHTML = icon('check') + '<span>' + esc(isDone ? T('Ukończona', 'Completed') : T('Oznacz jako ukończoną', 'Mark as completed')) + '</span>';
        }
        var badge = document.querySelector('[data-done-badge]');
        if (badge) badge.hidden = !isDone;
        var title = document.querySelector('.lesson-finish h2');
        if (title) title.textContent = isDone ? T('Lekcja ukończona', 'Lesson completed') : T('Masz to za sobą?', 'Got it done?');
        var copy = document.querySelector('.lesson-finish p');
        if (copy) {
            copy.textContent = isDone
                ? T('Możesz wrócić do niej w każdej chwili. Postęp jest zapisany lokalnie.', 'You can come back to it at any time. Progress is saved locally.')
                : T('Oznacz lekcję jako ukończoną, aby śledzić postęp ścieżki.', 'Mark the lesson as completed to track your path progress.');
        }
        updateSidebar();
    }

    /* ---------- Start ---------- */
    function boot() {
        Store.init();
        app.innerHTML = shellHtml();
        bindSearchModal();
        bindGlobalEvents();
        updateSidebar();
        if (NQ.syncLangButtons) NQ.syncLangButtons();
        route();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
