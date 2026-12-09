/* Nachschlagen – Ordinalzahlen und Datum. Liste, Regeln und Trainer (jede Runde neue Zahlen und Daten). */
(function () {
const ONES = ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
const below100 = n => n < 20 ? ONES[n] : (n % 10 ? (n % 10 === 1 ? 'ein' : ONES[n % 10]) + 'und' : '') + TENS[Math.floor(n / 10)];
// ordinal stems 1–19 (without ending); 7 also has the older long form siebent-
const SMALL = n => ({ 1: ['erst'], 3: ['dritt'], 7: ['siebt', 'siebent'], 8: ['acht'] })[n] || [ONES[n] + 't'];
// every correct spelling of the ordinal for 1–1000, base form with -e (der/die/das …e); first = form shown
const ordinals = n => {
  if (n === 1000) return ['tausendste', 'eintausendste'];
  const h = Math.floor(n / 100), r = n % 100, pre = h === 0 ? [''] : h === 1 ? ['hundert', 'einhundert'] : [ONES[h] + 'hundert'];
  const tail = r === 0 ? ['st'] : r < 20 ? SMALL(r) : [below100(r) + 'st'];
  return pre.flatMap(p => tail.map(t => p + t + 'e'));
};
const shown = n => (n >= 100 && n < 200 ? '(ein)' : '') + ordinals(n)[0];
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// [Zahl, eigenes Beispiel]
const LIST = [
  [1, 'der erste Schultag'], [2, 'die zweite Tür links'], [3, 'der dritte Versuch'], [4, 'im vierten Stock'], [5, 'die fünfte Klasse'], [6, 'am sechsten Januar'],
  [7, 'das siebte Kapitel'], [8, 'auf dem achten Platz'], [9, 'die neunte Sinfonie'], [10, 'zum zehnten Mal'], [11, 'der elfte Spieler'], [12, 'am zwölften Dezember'],
  [13, 'das dreizehnte Monatsgehalt'], [14, 'am vierzehnten Februar'], [15, 'ihr fünfzehnter Geburtstag'], [16, 'im sechzehnten Jahrhundert'], [17, 'die siebzehnte Etage'],
  [18, 'mein achtzehnter Geburtstag'], [19, 'das neunzehnte Jahrhundert'], [20, 'am zwanzigsten Mai'], [21, 'das einundzwanzigste Jahrhundert'], [22, 'die zweiundzwanzigste Sitzung'],
  [23, 'am dreiundzwanzigsten Juli'], [24, 'am vierundzwanzigsten Dezember'], [25, 'der fünfundzwanzigste Hochzeitstag'], [26, 'am sechsundzwanzigsten August'],
  [27, 'die siebenundzwanzigste Folge'], [28, 'am achtundzwanzigsten Februar'], [29, 'der neunundzwanzigste Februar – nur im Schaltjahr'], [30, 'mein dreißigster Geburtstag'],
  [31, 'am einunddreißigsten Oktober'], [40, 'Papas vierzigster Geburtstag'], [50, 'das fünfzigste Jubiläum'], [60, 'der sechzigste Kilometer'], [70, 'die siebzigste Minute'],
  [80, 'Omas achtzigster Geburtstag'], [90, 'in der neunzigsten Minute'], [100, 'der hundertste Kunde'], [101, 'die hunderterste Nachricht'], [102, 'der hundertzweite Tag'],
  [112, 'die hundertzwölfte Folge'], [745, 'der siebenhundertfünfundvierzigste Besucher'], [1000, 'das tausendste Foto']
];
const NUMS = LIST.map(x => x[0]).concat([103, 107, 111, 120, 199, 200, 333, 508, 999]);
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const deck = arr => { let pile = []; return n => { const out = []; while (out.length < Math.min(n, arr.length)) { if (!pile.length) pile = shuffle(arr); const v = pile.pop(); if (!out.includes(v)) out.push(v); } return out; }; };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const date = () => { const m = rnd(0, 11); return [rnd(1, DAYS[m]), m]; };
const stem = (n, i = 0) => ordinals(n)[i].slice(0, -1);
const withEnd = (n, end) => ordinals(n).map(o => o.slice(0, -1) + end);
// Sätze für die Endungen: [Text mit # für die Ordinalzahl, Endung, kleinste Zahl, größte Zahl, Nomen nach der Zahl]
const FRAMES = [
  ['Heute ist der # #M.', 'e', 1, 31], ['Der Wievielte ist heute? – Der #.', 'e', 1, 31], ['Wir sehen uns am # #M.', 'en', 1, 31],
  ['Kato wohnt im # Stock.', 'en', 1, 12], ['Ich fahre heute zum # Mal Ski.', 'en', 2, 10], ['Das ist mein # Halbmarathon.', 'er', 1, 9],
  ['Das ist ihr # Kind.', 'es', 1, 6], ['Wir sitzen in der # Reihe.', 'en', 1, 30], ['Nimm die # Straße rechts.', 'e', 1, 5],
  ['Amara macht gerade ihr # Praktikum.', 'es', 1, 4], ['Lena ist die # Person in der Schlange.', 'e', 1, 20], ['Nach der # Woche wird es leichter.', 'en', 1, 12]
];
const fillFrame = (f, n) => { const m = MONTHS[rnd(0, 11)]; return f[0].replace('#M', m); };
const Q = ['Wann hast du Geburtstag?', 'Wann beginnt dein Urlaub?', 'Wann ist der Termin beim Zahnarzt?', 'Wann ziehst du um?', 'Wann ist die Hochzeit von Jonas?', 'Wann kommt das Paket?', 'Wann ist die Prüfung?', 'Wann fängt der Sprachkurs an?'];
const dNum = deck(NUMS), dFrame = deck(FRAMES), dQ = deck(Q), dEnd = deck(FRAMES);

GRAM.add({
  n: 106, level: 'Liste', group: 'Nachschlagen und trainieren',
  title: 'Ordinalzahlen und Datum',
  kicker: 'der erste, der zweite, der dritte …',
  intro: 'Mit Ordinalzahlen sagst du eine Reihenfolge und das Datum: der <b>erste</b>, der <b>zweite</b>, am <b>dritten</b> Mai. Bis 19 kommt <b>-t-</b> an die Zahl, ab 20 <b>-st-</b>, dazu eine Endung wie beim Adjektiv. Geschrieben steht eine Zahl mit Punkt: 3. = dritte. Die Trainer bringen bei jedem „Neu“ andere Zahlen.',
  hero: 'Mein Geburtstag ist {e:am dritten} März.',
  art: K => K.svg(K.room() + K.table(240, 250, 240) +
    `<rect x="170" y="196" width="140" height="54" rx="8" fill="var(--die)"/><rect x="180" y="166" width="120" height="34" rx="8" fill="var(--card)"/><path d="M180 186q15 10 30 0t30 0t30 0t30 0" stroke="var(--die)" stroke-width="5" fill="none"/>
${[210, 240, 270].map(x => `<rect x="${x - 3}" y="140" width="6" height="28" rx="2" fill="var(--akk)"/><path d="M${x} 126q8 8 0 14q-8 -6 0 -14z" fill="var(--sun)"/>`).join('')}
<g transform="translate(406 154) rotate(6)"><rect x="-50" y="-58" width="100" height="116" rx="10" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><rect x="-50" y="-58" width="100" height="30" rx="10" fill="var(--der)"/><rect x="-50" y="-38" width="100" height="10" fill="var(--der)"/>
<text y="-36" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="800" fill="var(--card)">MÄRZ</text><text y="34" text-anchor="middle" font-family="Fraunces,serif" font-size="56" font-weight="700" fill="var(--ink)">3.</text></g>` +
    K.tag(240, 92, 'am dritten März', 'die'),
    'Ein Geburtstagskuchen mit drei Kerzen und ein Kalenderblatt: 3. März.'),
  lemmas: { dritten: 'dritte', ersten: 'erste', zweiten: 'zweite' },

  understand: [
    { type: 'cards', title: 'So bildest du Ordinalzahlen', min: '13rem', items: [
      { t: '1. bis 19.', k: 'n', p: 'Zahl + {e:t} + Endung', ex: 'vier → der vier{e:te} · zwölf → der zwölf{e:te}' },
      { t: 'ab 20.', k: 'd', p: 'Zahl + {e:st} + Endung', ex: 'zwanzig → der zwanzig{e:ste} · sechzig → der sechzig{e:ste}' },
      { t: 'Ausnahmen', k: 'f', p: 'Diese vier musst du extra lernen.', ex: 'der {e:erste} · der {e:dritte} · der {e:siebte} · der {e:achte}' },
      { t: 'große Zahlen', k: 'ac', p: 'Nur das letzte Stück zählt: Endet die Zahl auf 1–19, gilt die Regel für 1–19.', ex: '101. hundert{e:erste} · 103. hundert{e:dritte} · 120. hundertzwanzig{e:ste}' } ],
      foot: 'Bei 100 bis 199 darfst du „ein“ sagen oder weglassen: (ein)hundertste. Statt siebte hört man selten auch die ältere Form siebente.' },
    { type: 'grid', title: 'Das Datum', head: ['Frage', 'Antwort', 'geschrieben'], rows: [
      ['Welches Datum ist heute?', 'Heute ist {e:der dritte} Mai.', 'der 3. Mai'],
      ['Der Wievielte ist heute?', 'Heute ist {e:der dritte}.', '3.5. / 03.05.'],
      ['Wann hast du Geburtstag?', '{e:Am dritten} Mai.', 'am 3. Mai'],
      ['Datum im Brief', 'Nairobi, {e:den dritten} Mai 2026', 'Nairobi, den 3. Mai 2026'] ],
      foot: 'Im Deutschen steht der Tag vor dem Monat: 03.05. = 3. Mai. Für „wann?“ brauchst du am (Kapitel 32).' },
    { type: 'grid', title: 'Endungen wie beim Adjektiv', head: ['nach …', 'Beispiel'], rows: [
      ['der / die / das (Nominativ)', 'der erst{e:e} Tag · die zweit{e:e} Tür · das dritt{e:e} Kapitel'],
      ['am / im / zum / in der (Dativ)', 'am viert{e:en} Juni · im fünft{e:en} Stock · zum zehnt{e:en} Mal · in der dritt{e:en} Reihe'],
      ['mein / ihr / ein (Nominativ)', 'mein erst{e:er} Job · ihr zweit{e:es} Kind · meine dritt{e:e} Reise'] ],
      foot: 'Die Ordinalzahl ist ein Adjektiv – die Endungen findest du in Kapitel 84.' },
    { type: 'note', title: 'Noch mehr mit Ordinalzahlen', text: '{e:zum ersten Mal} · Aufzählung: {e:erstens, zweitens, drittens} · Könige und Päpste: Karl V. = Karl {e:der Fünfte}. Jahreszahlen bis 1999 sagt man in Hunderten: 1998 = neunzehnhundertachtundneunzig. Ab 2000: 2026 = zweitausendsechsundzwanzig. Man sagt „2026“ oder „im Jahr 2026“.' },
    { type: 'merk', text: 'Wann? → {e:am} + …{e:ten} + Monat: am ersten, am dritten, am zwanzigsten Mai.' },
    { type: 'reflist', title: 'Alle Ordinalzahlen der Liste', intro: '1.–19.: -te · ab 20.: -ste. Tippe auf eine Zahl, um sie im Wörterbuch zu sehen.', head: ['Zahl', 'Ordinalzahl', 'Beispiel'],
      rows: LIST.map(([n, ex]) => [n + '.', 'der/die/das ' + shown(n), ex]) }
  ],

  examples: [
    'Heute ist der {e:zweite} Oktober.',
    'Wanjiru wohnt im {e:vierten} Stock.',
    'Mein Geburtstag ist am {e:siebten} Juli.',
    'Das ist Katos {e:erstes} Konzert!',
    'Der Kurs beginnt am {e:ersten} September.',
    'Wir feiern am {e:einunddreißigsten} Dezember Silvester.',
    'Jonas ist der {e:dritte} in der Schlange.'
  ],

  exercises: [
    { id: 'u1', type: 'fill', title: 'Ordinalzahlen schreiben', instr: 'Schreib die Ordinalzahl als Wort. Bei „Neu“ kommen andere Zahlen.',
      gen: () => dNum(8).map(n => `${n}. → der [[${ordinals(n).join('|')}]]`) },
    { id: 'u2', type: 'choice', title: 'Die richtige Endung', instr: 'Wähle die richtige Form.',
      gen: () => dFrame(6).map(f => { const n = rnd(f[2], f[3]), opts = [f[1]].concat(shuffle(['e', 'en', 'er', 'es'].filter(e => e !== f[1])).slice(0, 2));
        return fillFrame(f).replace('#', `((${opts.map(e => stem(n) + e).join('|')}))`); }) },
    { id: 'u3', type: 'type', title: 'Wann ist das?', instr: 'Antworte mit am + Ordinalzahl (als Wort).',
      gen: () => dQ(6).map(q => { const [d, m] = date(); return { q: `${q} (${d}.${m + 1}.)`, pre: 'Am', end: ` ${MONTHS[m]}.`, ok: withEnd(d, 'en'), bad: [ordinals(d)[0]] }; }) },
    { id: 'u4', type: 'fill', title: 'Endungen', instr: 'Schreib die Ordinalzahl mit der richtigen Endung.',
      gen: () => dEnd(6).map(f => { const n = rnd(f[2], f[3]); return `(${n}.) ` + fillFrame(f).replace('#', `[[${withEnd(n, f[1]).join('|')}]]`); }) },
    { id: 'u5', type: 'type', title: 'Datum lesen', instr: 'Schreib die Zahl als Wort.',
      gen: () => Array.from({ length: 6 }, () => { const [d, m] = date(); return { q: `Heute ist der ${d}.${m + 1}.`, pre: 'Heute ist der', end: ` ${MONTHS[m]}.`, ok: withEnd(d, 'e'), bad: [withEnd(d, 'en')[0]] }; }) }
  ],

  speak: { title: 'Daten sagen', intro: 'Sag das Datum laut – dann deck auf. Bei jedem Besuch gibt es neue Daten.', altLabel: 'Wann?',
    gen: () => Array.from({ length: 6 }, () => { const [d, m] = date(); return { cue: [['x', 'calendar', `${d}.${m + 1}.`]], say: `Heute ist der {e:${ordinals(d)[0]}} ${MONTHS[m]}.`, alt: `Am {e:${withEnd(d, 'en')[0]}} ${MONTHS[m]}.` }; }) }
});
})();
