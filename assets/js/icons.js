/* NetQuest — zestaw ikon SVG (bez zależności zewnętrznych) */
(function (global) {
    'use strict';

    var paths = {
        dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
        path: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
        terminal: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m7 9 3 3-3 3"/><path d="M13 15h4"/>',
        book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5z"/><path d="M8 7h8M8 11h6"/>',
        search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.41M17.66 6.34l1.41-1.41"/>',
        moon: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/>',
        menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
        close: '<path d="M6 6l12 12M18 6L6 18"/>',
        check: '<path d="m4 12 5 5L20 6"/>',
        checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
        chevronRight: '<path d="m9 5 7 7-7 7"/>',
        chevronDown: '<path d="m5 9 7 7 7-7"/>',
        arrowRight: '<path d="M4 12h16"/><path d="m14 6 6 6-6 6"/>',
        arrowLeft: '<path d="M20 12H4"/><path d="m10 6-6 6 6 6"/>',
        copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
        clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        layers: '<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
        monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
        activity: '<path d="M3 12h4l2.5-7 4 14 2.5-7h5"/>',
        globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3z"/>',
        router: '<rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 16.5h.01M11 16.5h.01"/><path d="M6 9a8 8 0 0 1 12 0M9 6a4.5 4.5 0 0 1 6 0"/>',
        wifi: '<path d="M3 9a14 14 0 0 1 18 0"/><path d="M6.5 12.5a9 9 0 0 1 11 0"/><path d="M10 16a4 4 0 0 1 4 0"/><circle cx="12" cy="19" r="1" fill="currentColor" stroke="none"/>',
        shield: '<path d="M12 3 4 6v6c0 4.5 3.4 7.8 8 9 4.6-1.2 8-4.5 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/>',
        linux: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m7 9 2.5 3L7 15M12.5 15H17"/>',
        cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 9h6v6H9z"/><path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"/>',
        sparkles: '<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/><path d="m5 15 .7 1.6 1.8.7-1.8.7L5 19.6l-.7-1.6L2.5 17.3l1.8-.7L5 15z"/>',
        external: '<path d="M14 4h6v6M20 4l-8 8"/><path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/>',
        reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
        windows: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
        alert: '<path d="M12 3 2.5 20h19L12 3z"/><path d="M12 9v5M12 17h.01"/>',
        info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
        bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.2.9 2h5.2c0-.8.3-1.5.9-2A6 6 0 0 0 12 3z"/>',
        wrench: '<path d="M14.5 6.5a4.5 4.5 0 0 0-6 6L3 18l3 3 5.5-5.5a4.5 4.5 0 0 0 6-6l-3 3-2.5-2.5 3-3z"/>',
        flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
        lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
        filter: '<path d="M3 5h18l-7 8v6l-4 2v-8L3 5z"/>',
        list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
        route: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h7a4 4 0 0 1 0 8H9a3 3 0 0 0 0 6h8"/>',
        gauge: '<path d="M4 18a9 9 0 1 1 16 0"/><path d="m12 14 4-4"/><circle cx="12" cy="18" r="1" fill="currentColor" stroke="none"/>',
        download: '<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>',
        bookOpen: '<path d="M12 5.5C10 4 7 3.5 4 4v15c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4c-3-.5-6 0-8 1.5z"/><path d="M12 5.5v15"/>',
        home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>'
    };

    function icon(name, className) {
        var body = paths[name] || paths.info;
        return '<svg class="icon ' + (className || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
    }

    function logoMark() {
        return '<svg class="brand-mark" viewBox="0 0 48 48" role="img" aria-label="NetQuest">' +
            '<rect x="1.5" y="1.5" width="45" height="45" rx="13" fill="none" stroke="currentColor" stroke-opacity=".22" stroke-width="1.5"/>' +
            '<path d="M14 16.5 24 11l10 5.5v14L24 36l-10-5.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" opacity=".5"/>' +
            '<path d="M24 11v25M14 16.5l10 6 10-6M14 31.5l10-6 10 6" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".22"/>' +
            '<circle cx="24" cy="11" r="3.6" fill="currentColor"/>' +
            '<circle cx="14" cy="16.5" r="2.8" fill="currentColor" opacity=".78"/>' +
            '<circle cx="34" cy="16.5" r="2.8" fill="currentColor" opacity=".78"/>' +
            '<circle cx="24" cy="24.5" r="3.2" fill="currentColor" opacity=".9"/>' +
            '<circle cx="14" cy="31.5" r="2.4" fill="currentColor" opacity=".55"/>' +
            '<circle cx="34" cy="31.5" r="2.4" fill="currentColor" opacity=".55"/>' +
            '<circle cx="24" cy="36" r="2.6" fill="currentColor" opacity=".7"/>' +
            '</svg>';
    }

    global.NQIcons = { icon: icon, logo: logoMark };
})(window);
