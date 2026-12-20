/* NetQuest — i18n: PL / EN
   - wybór języka: ?lang=pl|en lub localStorage("netquest-lang")
   - podmienia aktywne zestawy danych (poziomy, moduły, lekcje, ściągawka)
   - NQ.t(pl, en) dla tekstów interfejsu w app.js
   - przycisk [data-lang-btn] przełącza język bez przeładowania strony
*/
(function () {
    'use strict';

    var NQ = window.NETQUEST = window.NETQUEST || {};
    var KEY = 'netquest-lang';

    var query = '';
    try { query = new URLSearchParams(location.search).get('lang') || ''; } catch (error) { /* brak URLSearchParams */ }
    var saved = '';
    try { saved = localStorage.getItem(KEY) || ''; } catch (error) { /* tryb prywatny */ }
    var lang = query === 'en' || query === 'pl' ? query : (saved === 'en' ? 'en' : 'pl');

    /* Zapamiętaj polskie zestawy przed podmianą na angielskie. */
    NQ.plLevels = NQ.levels;
    NQ.plModules = NQ.modules;
    NQ.plLessons = NQ.lessons;
    NQ.plCheatsheet = NQ.cheatsheet;

    var META = {
        pl: {
            title: 'NetQuest — akademia sieci',
            desc: 'NetQuest — praktyczna akademia sieci. Od pierwszego ping do analizy pakietów. Windows, Linux i routery IOS. Teoria z rozwiązaniami, bez sprawdzania komend.'
        },
        en: {
            title: 'NetQuest — network academy',
            desc: 'NetQuest — a hands-on network academy. From the first ping to packet analysis. Windows, Linux and Cisco IOS routers. Theory with solutions, no command checking.'
        }
    };

    var SKIP = { pl: 'Przejdź do treści', en: 'Skip to content' };

    NQ.lang = lang;
    NQ.isEn = lang === 'en';
    NQ.meta = META;

    NQ.t = function (pl, en) {
        return NQ.lang === 'en' ? en : pl;
    };

    function applyData(next) {
        if (next === 'en') {
            NQ.levels = NQ.enLevels || NQ.plLevels;
            NQ.modules = NQ.enModules || NQ.plModules;
            NQ.lessons = (NQ.enLessons && NQ.enLessons.length) ? NQ.enLessons : NQ.plLessons;
            NQ.cheatsheet = NQ.enCheatsheet || NQ.plCheatsheet;
        } else {
            NQ.levels = NQ.plLevels;
            NQ.modules = NQ.plModules;
            NQ.lessons = NQ.plLessons;
            NQ.cheatsheet = NQ.plCheatsheet;
        }
        NQ.lang = next;
        NQ.isEn = next === 'en';
        document.documentElement.setAttribute('lang', next);
    }

    function applyStatic() {
        var meta = document.querySelector('meta[name="description"]');
        if (meta) meta.setAttribute('content', META[NQ.lang].desc);
        var skip = document.querySelector('.skip-link');
        if (skip) skip.textContent = SKIP[NQ.lang];
    }

    function syncButtons() {
        Array.prototype.forEach.call(document.querySelectorAll('[data-lang-btn]'), function (button) {
            var active = button.getAttribute('data-lang-btn') === NQ.lang;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    }

    NQ.syncLangButtons = syncButtons;

    NQ.setLang = function (next) {
        var target = next === 'en' ? 'en' : 'pl';
        try { localStorage.setItem(KEY, target); } catch (error) { /* ignoruj */ }
        applyData(target);
        applyStatic();
        try {
            var url = new URL(location.href);
            if (target === 'pl') url.searchParams.delete('lang');
            else url.searchParams.set('lang', target);
            history.replaceState(null, '', url.toString());
        } catch (error) { /* file:// lub brak history API */ }
        syncButtons();
        document.dispatchEvent(new CustomEvent('nq:langchange', { detail: { lang: target } }));
    };

    document.addEventListener('click', function (event) {
        var button = event.target.closest ? event.target.closest('[data-lang-btn]') : null;
        if (!button) return;
        var next = button.getAttribute('data-lang-btn');
        if (next && next !== NQ.lang) NQ.setLang(next);
    });

    applyData(lang);
    applyStatic();
    document.title = META[lang].title;
    syncButtons();
})();
