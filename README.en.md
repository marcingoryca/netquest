FULL AI GENERATED PLATFORM at the moment!

Use with extreme caution and at own risk

[Polski](README.md) | **English**

# NetQuest

**A practical networking academy in the browser — in Polish and English (PL / EN switcher)** — from the first `ping` to packet analysis and Cisco router configuration. 12 modules, 40 lessons, 45 scenarios with solutions and 140 commands in the cheat sheet. Windows comes first, alongside Linux and Cisco IOS. Lesson content, modules, the cheat sheet and the whole interface are available in both languages.

No build step, no backend, no account and no external libraries. The whole app is static HTML, CSS and JavaScript, so it also works when you open `index.html` directly from disk.

## What's inside

- **A learning path from zero to ninja** — networking fundamentals, Windows, diagnostics, PowerShell, DNS, DHCP/NAT, Wi-Fi and layer 2, firewall, Linux, Cisco IOS, IPv6 and advanced investigations.
- **Theory with solutions, without command checking** — no quizzes or validation of typed commands. Scenarios have expandable step-by-step solutions, so you can try on your own first.
- **Real terminal examples** — commands and realistic output for `cmd.exe`, PowerShell, bash and IOS, with a copy button.
- **Cheat sheet with 140 commands** — filtering by system and phrase, topic groups, one-click copying.
- **Local progress** — completed lessons, checklists and theme saved in `localStorage` (`netquest:v1`). Nothing is sent to a server.
- **`Ctrl+K` search** — searches titles, summaries, objectives and lesson content.
- **Dark and light mode**, a full-path view, lesson table of contents, responsive layout and print styles.
- **PL / EN language switcher** — all content (modules, lessons, solutions, cheat sheet) and the interface are translated into English. The selected language is saved in `localStorage`, and you can also force it with the `?lang=en` or `?lang=pl` query parameter. Progress and checklists are shared between both language versions.

## Requirements

- Any modern browser (Chrome, Edge, Firefox, Safari).
- Optionally Python 3 or PHP if you want to run a local HTTP server instead of `file://`.
- Node.js 18+ only for validating the content (`node scripts/validate.js`).

## Running

### The simplest way

Open `index.html` in a browser. The app does not use `fetch` or ES modules, so it works from `file://`.

### Local server (optional)

```powershell
# PowerShell — defaults to http://127.0.0.1:8130/
.\start.ps1

# different port, without opening a browser
.\start.ps1 -Port 9000 -NoBrowser
```

```bat
:: cmd.exe
start.bat
start.bat 9000
```

The scripts use Python (`py -3` or `python`). If it is not installed, just open `index.html` manually.

Manually, without scripts:

```powershell
py -3 -m http.server 8130 --bind 127.0.0.1
```

## Project structure

```
netquest/
├─ index.html
├─ start.bat
├─ start.ps1
├─ README.md
├─ README.en.md
├─ assets/
│  ├─ css/
│  │  └─ app.css
│  └─ js/
│     ├─ icons.js          # SVG icons and logo
│     ├─ data.js           # modules, levels, helpers (PL)
│     ├─ content-01.js     # module 01 content (PL)
│     ├─ …
│     ├─ content-12.js     # module 12 content (PL)
│     ├─ cheatsheet.js     # cheat sheet data (PL)
│     ├─ en/
│     │  ├─ data.en.js             # levels and modules (EN)
│     │  ├─ content-01.en.js … content-12.en.js  # lessons (EN)
│     │  └─ cheatsheet.en.js       # cheat sheet (EN)
│     ├─ store.js          # localStorage: progress, checklists, theme
│     ├─ i18n.js           # PL / EN language selection, data swapping, NQ.t()
│     └─ app.js            # routing, views, search, interactions
└─ scripts/
   └─ validate.js         # PL and EN content schema validation
```

Script loading order in `index.html` matters: `data.js` must come before the content files, Polish data is loaded first, then English (`en/data.en.js`, `en/content-01.en.js`…`en/content-12.en.js`, `en/cheatsheet.en.js`), and finally `store.js`, `i18n.js` and `app.js`. `i18n.js` remembers the Polish data sets and swaps in the active English ones when EN is selected.

## Interface language (PL / EN)

- The `PL | EN` switcher is in the top-right bar (`.topbar-right`). Clicking changes the language without reloading the page.
- Language selection order: `?lang=pl|en` query parameter → `localStorage` (`netquest-lang`) → Polish by default.
- `assets/js/i18n.js` exposes `NQ.t(pl, en)` (shortcut `T()` in `app.js`), `NQ.lang`, `NQ.isEn` and `NQ.setLang()`, and dispatches the `nq:langchange` event after a change. `app.js` then rebuilds the shell, resets the search index and renders the current view.
- EN data files `content-NN.en.js` set `NQ.dataLang = 'en'`, so `NQ.addLessons()` writes to `NQ.enLessons`. PL and EN share identical lesson identifiers, so progress, checklists and “last opened lesson” work across both.
- The EN version can also be opened directly: `index.html?lang=en`.

## How to add or change a lesson

Lessons are plain JavaScript objects added through `NQ.addLessons([...])` in `content-NN.js` files. Minimal skeleton:

```js
(function (NQ) {
    'use strict';

    NQ.addLessons([
        {
            id: 'm01-l1',
            module: 'm01',
            title: 'Lesson title',
            summary: 'One sentence for the list and search.',
            lead: 'Short introductory paragraph.',
            level: 'start',          // start | core | advanced | ninja
            minutes: 12,
            objectives: [
                'What the reader will be able to do after the lesson'
            ],
            blocks: [
                { kind: 'prose', title: 'Section', html: '<p>Content…</p>' }
            ]
        }
    ]);
})(window.NETQUEST);
```

### Block types

| `kind` | Required fields | Purpose |
| --- | --- | --- |
| `prose` | `html` | Paragraphs, lists, bold text. |
| `terminal` | `os`, `entries` | Commands and output. `os`: `cmd`, `powershell`, `linux`, `ios`. |
| `table` | `head`, `rows` | Comparison or reference table. |
| `callout` | `tone`, `html` | Highlighted note. `tone`: `info`, `tip`, `warn`, `danger`. |
| `solution` | `title`, `steps` | Expandable scenario solution. Optional `intro`, `outro`, `os`, `entries`. |
| `checklist` | `items` | Self-assessment list saved locally. |
| `cards` | `items` | Grid of small cards `{ title, html }`. |

Terminal block:

```js
{
    kind: 'terminal',
    os: 'cmd',
    title: 'Windows — cmd.exe',
    entries: [
        { cmd: 'ipconfig', out: 'IPv4 Address. . . : 192.168.1.42' }
    ],
    note: 'Caption under the terminal.'
}
```

In an IOS block you can set a prompt for a specific entry:

```js
{ prompt: 'R1(config)#', cmd: 'hostname R1', out: 'R1(config)#' }
```

Solution block:

```js
{
    kind: 'solution',
    title: 'Scenario: no internet',
    os: 'cmd',
    intro: '<p>Situation description.</p>',
    steps: [
        'Check the address and gateway: <code>ipconfig /all</code>.',
        'Check connectivity to the gateway: <code>ping 192.168.1.1</code>.'
    ],
    entries: [
        { cmd: 'ping -n 4 192.168.1.1', out: '…' }
    ],
    outro: '<p><strong>Conclusion:</strong> …</p>'
}
```

### Content rules

- Lesson identifiers have the form `m01-l1` and must be unique — they are used for progress and search.
- One `content-NN.js` file corresponds to module `mNN` from `data.js`.
- Do not use literal backticks or `${` in text fields — everything is embedded in JS strings.
- In Windows paths double the backslashes: `C:\\Users\\you`.
- Text in `html` is inserted as HTML. Escape `<`, `>` and `&` if they should be visible literally.
- Examples about scanning, traffic capture and firewalls are educational. Do not scan other people's networks without permission.
- Add English lesson counterparts in `assets/js/en/content-NN.en.js` (with `NQ.dataLang = 'en'` at the start and end), with the same `id`, `module`, `level`, `minutes` and block order as PL. EN modules and levels are in `assets/js/en/data.en.js`, and the cheat sheet in `assets/js/en/cheatsheet.en.js`.

## Cheat sheet

`assets/js/cheatsheet.js` exports an array of groups:

```js
NQ.cheatsheet = [
    {
        title: 'Connectivity and routes',
        icon: 'route',
        items: [
            {
                cmd: 'ping 8.8.8.8',
                desc: 'Tests connectivity to an IP address, without DNS.',
                os: 'both',          // windows | linux | ios | both
                tags: 'icmp connectivity'
            }
        ]
    }
];
```

The `desc` field may contain simple HTML. `tags` feeds search alongside `cmd` and `desc`.

## Content validation

```powershell
node scripts/validate.js
```

The script loads `data.js`, all `content-*.js` files, `cheatsheet.js` and the English version (`en/data.en.js`, `en/content-*.en.js`, `en/cheatsheet.en.js`) in a Node `vm` sandbox, then checks:

- uniqueness and format of lesson identifiers,
- `module` matching the module list and `level` matching the level list,
- required lesson fields and validity of all block types,
- table row lengths, terminal systems, callout tones,
- cheat sheet completeness and command count,
- for EN: matching module, lesson, block, table row and command counts with PL, identifiers, levels, systems and the absence of Polish diacritics in texts.

Exit code `1` means errors; warnings do not block validation.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl+K` / `Cmd+K` | Open search |
| `Esc` | Close search or menu |
| `Ctrl+Shift+L` | Toggle theme (app shortcut) |

## Progress and data

- The `netquest:v1` key in `localStorage` stores completed lessons, checklists and theme.
- The `netquest-lang` key in `localStorage` stores the selected language (`pl` or `en`).
- “Reset progress” in the panel removes only NetQuest data.
- Private mode may clear data when the window closes.
- The app sends no data and requires no internet connection (apart from opening the local files themselves).

## License and scope

Educational project. Cisco IOS configuration examples are illustrative — before deploying to production, verify the syntax for your model and IOS version. Product names belong to their owners.
