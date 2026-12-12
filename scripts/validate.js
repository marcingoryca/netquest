/* NetQuest — walidacja treści i ściągawki.
 * Użycie: node scripts/validate.js
 * Ładuje pliki JS w piaskownicy Node (vm) i sprawdza schemat danych.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const jsDir = path.join(root, 'assets', 'js');
const errors = [];
const warnings = [];

function fail(message) {
    errors.push(message);
}

function warn(message) {
    warnings.push(message);
}

function read(file) {
    return fs.readFileSync(path.join(jsDir, file), 'utf8');
}

const sandbox = {
    console,
    setTimeout,
    clearTimeout
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
const context = vm.createContext(sandbox);

function load(file) {
    const source = read(file);
    try {
        vm.runInContext(source, context, { filename: file, timeout: 5000 });
    } catch (error) {
        fail(file + ': błąd wykonania — ' + error.message);
    }
}

load('data.js');

const contentFiles = fs.readdirSync(jsDir)
    .filter((name) => /^content-\d{2}\.js$/.test(name))
    .sort();

contentFiles.forEach(load);
load('cheatsheet.js');

const NQ = sandbox.NETQUEST;
if (!NQ) {
    console.error('Brak window.NETQUEST — nie można kontynuować.');
    process.exit(1);
}

const lessons = NQ.lessons || [];
const modules = NQ.modules || [];
const levels = Object.keys(NQ.levels || {});
const knownKinds = ['prose', 'terminal', 'table', 'callout', 'solution', 'checklist', 'cards'];
const knownOs = ['powershell', 'cmd', 'linux', 'ios'];
const knownTones = ['info', 'tip', 'warn', 'danger'];

const seenIds = new Set();
const moduleIds = new Set(modules.map((m) => m.id));

modules.forEach((module) => {
    if (!/^m\d{2}$/.test(module.id)) fail('Moduł ' + module.id + ': nieprawidłowy identyfikator.');
    if (!module.title) fail('Moduł ' + module.id + ': brak tytułu.');
    if (!levels.includes(module.level)) fail('Moduł ' + module.id + ': nieznany poziom "' + module.level + '".');
});

lessons.forEach((lesson) => {
    const where = lesson.id || '(lekcja bez id)';

    if (!lesson.id) fail('Lekcja bez identyfikatora.');
    if (seenIds.has(lesson.id)) fail(where + ': zduplikowany identyfikator lekcji.');
    seenIds.add(lesson.id);

    if (!/^m\d{2}-l\d+$/.test(lesson.id)) fail(where + ': identyfikator powinien mieć postać m01-l1.');
    if (!moduleIds.has(lesson.module)) fail(where + ': nieznany moduł "' + lesson.module + '".');
    if (!lesson.title) fail(where + ': brak tytułu.');
    if (!lesson.summary) fail(where + ': brak streszczenia.');
    if (!lesson.lead) fail(where + ': brak leadu.');
    if (typeof lesson.summary === 'string' && lesson.summary.length > 180) {
        warn(where + ': streszczenie ma ' + lesson.summary.length + ' znaków (zalecane <= 180).');
    }
    if (!levels.includes(lesson.level)) fail(where + ': nieznany poziom "' + lesson.level + '".');
    if (!Number.isFinite(lesson.minutes) || lesson.minutes <= 0) fail(where + ': minutes musi być liczbą > 0.');
    if (!Array.isArray(lesson.objectives) || !lesson.objectives.length) fail(where + ': brak celów lekcji.');
    if (!Array.isArray(lesson.blocks) || !lesson.blocks.length) fail(where + ': brak bloków treści.');

    (lesson.blocks || []).forEach((block, index) => {
        const at = where + ' / blok ' + (index + 1) + ' (' + (block.kind || '?') + ')';
        if (!block || typeof block !== 'object') {
            fail(at + ': blok nie jest obiektem.');
            return;
        }
        if (!knownKinds.includes(block.kind)) {
            fail(at + ': nieznany rodzaj bloku.');
            return;
        }

        if (block.kind === 'prose') {
            if (!block.html) fail(at + ': brak html.');
        }

        if (block.kind === 'terminal') {
            if (!knownOs.includes(block.os)) fail(at + ': nieznany system "' + block.os + '".');
            if (!Array.isArray(block.entries) || !block.entries.length) fail(at + ': brak wpisów terminala.');
            (block.entries || []).forEach((entry, entryIndex) => {
                const eat = at + ' / wpis ' + (entryIndex + 1);
                if (typeof entry === 'string') return;
                if (!entry || typeof entry !== 'object') {
                    fail(eat + ': wpis nie jest obiektem ani tekstem.');
                    return;
                }
                if (!entry.cmd) fail(eat + ': brak cmd.');
                if (entry.out != null && typeof entry.out !== 'string') fail(eat + ': out musi być tekstem.');
                if (entry.prompt != null && typeof entry.prompt !== 'string') fail(eat + ': prompt musi być tekstem.');
                if (entry.prompt && block.os !== 'ios') warn(eat + ': własny prompt poza blokiem IOS.');
            });
        }

        if (block.kind === 'table') {
            if (!Array.isArray(block.head) || !block.head.length) fail(at + ': brak nagłówków tabeli.');
            if (!Array.isArray(block.rows) || !block.rows.length) fail(at + ': brak wierszy tabeli.');
            (block.rows || []).forEach((row, rowIndex) => {
                if (!Array.isArray(row)) {
                    fail(at + ' / wiersz ' + (rowIndex + 1) + ': wiersz nie jest tablicą.');
                    return;
                }
                if (Array.isArray(block.head) && row.length !== block.head.length) {
                    fail(at + ' / wiersz ' + (rowIndex + 1) + ': ' + row.length + ' komórek, oczekiwano ' + block.head.length + '.');
                }
            });
        }

        if (block.kind === 'callout') {
            if (!knownTones.includes(block.tone || 'info')) fail(at + ': nieznany ton "' + block.tone + '".');
            if (!block.html) fail(at + ': brak html.');
            if (!block.title) warn(at + ': callout bez tytułu.');
        }

        if (block.kind === 'solution') {
            if (!block.title) fail(at + ': brak tytułu rozwiązania.');
            if (!Array.isArray(block.steps) || !block.steps.length) fail(at + ': brak kroków rozwiązania.');
            if (block.os != null && !knownOs.includes(block.os)) fail(at + ': nieznany system "' + block.os + '".');
            if (block.entries != null) {
                if (!Array.isArray(block.entries) || !block.entries.length) {
                    fail(at + ': entries musi być niepustą tablicą, jeśli występuje.');
                } else {
                    block.entries.forEach((entry, entryIndex) => {
                        if (typeof entry === 'string') return;
                        if (!entry || typeof entry !== 'object') {
                            fail(at + ' / wpis ' + (entryIndex + 1) + ': wpis nie jest obiektem.');
                            return;
                        }
                        if (!entry.cmd) fail(at + ' / wpis ' + (entryIndex + 1) + ': brak cmd.');
                    });
                    if (!block.os) fail(at + ': entries wymaga pola os.');
                }
            }
            if (!block.intro && !block.outro) warn(at + ': rozwiązanie bez intro i outro.');
        }

        if (block.kind === 'checklist') {
            if (!Array.isArray(block.items) || !block.items.length) fail(at + ': brak elementów checklisty.');
            (block.items || []).forEach((item, itemIndex) => {
                if (!item || typeof item !== 'string') fail(at + ' / element ' + (itemIndex + 1) + ': musi być tekstem.');
            });
        }

        if (block.kind === 'cards') {
            if (!Array.isArray(block.items) || !block.items.length) fail(at + ': brak kart.');
            (block.items || []).forEach((item, itemIndex) => {
                if (!item || !item.title || !item.html) fail(at + ' / karta ' + (itemIndex + 1) + ': wymaga title i html.');
            });
        }
    });
});

modules.forEach((module) => {
    const count = lessons.filter((lesson) => lesson.module === module.id).length;
    if (!count) fail('Moduł ' + module.id + ' (' + module.title + ') nie ma żadnej lekcji.');
    if (count < 2) warn('Moduł ' + module.id + ' ma tylko ' + count + ' lekcję.');
});

const groups = NQ.cheatsheet || [];
if (!Array.isArray(groups) || !groups.length) fail('Brak ściągawki (NQ.cheatsheet).');
let commandCount = 0;
groups.forEach((group, groupIndex) => {
    const at = 'Ściągawka / grupa ' + (groupIndex + 1) + ' (' + (group.title || '?') + ')';
    if (!group.title) fail(at + ': brak tytułu.');
    if (!Array.isArray(group.items) || !group.items.length) fail(at + ': brak poleceń.');
    (group.items || []).forEach((item, itemIndex) => {
        commandCount++;
        const iat = at + ' / polecenie ' + (itemIndex + 1);
        if (!item || typeof item !== 'object') {
            fail(iat + ': polecenie nie jest obiektem.');
            return;
        }
        if (!item.cmd) fail(iat + ': brak cmd.');
        if (!item.desc) fail(iat + ': brak desc.');
        if (!['windows', 'linux', 'ios', 'both'].includes(item.os)) fail(iat + ': nieznany system "' + item.os + '".');
        if (item.tags != null && typeof item.tags !== 'string') fail(iat + ': tags musi być tekstem.');
    });
});

const totalMinutes = lessons.reduce((sum, lesson) => sum + (lesson.minutes || 0), 0);
const blockCount = lessons.reduce((sum, lesson) => sum + (lesson.blocks || []).length, 0);
const solutionCount = lessons.reduce((sum, lesson) => sum + (lesson.blocks || []).filter((b) => b.kind === 'solution').length, 0);

console.log('NetQuest — raport walidacji');
console.log('  moduły:        ' + modules.length);
console.log('  lekcje:        ' + lessons.length);
console.log('  bloki treści:  ' + blockCount);
console.log('  rozwiązania:   ' + solutionCount);
console.log('  polecenia:     ' + commandCount);
console.log('  czas lekcji:   ' + totalMinutes + ' min (~' + Math.round(totalMinutes / 60) + ' h)');
console.log('  pliki treści:  ' + contentFiles.length);

if (warnings.length) {
    console.log('\nOstrzeżenia (' + warnings.length + '):');
    warnings.forEach((message) => console.log('  ! ' + message));
}

if (errors.length) {
    console.log('\nBłędy (' + errors.length + '):');
    errors.forEach((message) => console.log('  x ' + message));
    process.exitCode = 1;
} else {
    console.log('\nWszystko wygląda dobrze.');
}
