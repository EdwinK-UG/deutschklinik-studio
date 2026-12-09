// k89 · Time, reason, manner and place: Angaben in the middle of the sentence (B2 Kapitel 4) · LONG, English.
// Lines come word-for-word from .local/films-b2c1/en/k89.md; staging is shared with ../k89-long/staging.mjs.
// Run: node .local/scenes/k89-en-long/script.mjs            → lines.json (format v1)
//      node .local/scenes/k89-en-long/script.mjs --record   → reuses DE character audio and records missing EN lines
import fs from 'node:fs';
import { film, readScript, STAGING } from '../k89-long/staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';
import { reuse, record, report } from '../en-audio.mjs';

const here = new URL('.', import.meta.url).pathname, DEDIR = here + '../k89-long/';
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const DE = JSON.parse(fs.readFileSync(DEDIR + 'lines.json', 'utf8'));
const md = fs.readFileSync(here + '../../films-b2c1/en/k89.md', 'utf8');

const lines = {
  ...readScript(md, 'narrator'),
  i01: { who: 'adler', text: 'Guten Morgen, Lena! Alles gepackt für deinen Prüfungstag? Sortieren wir jede Angabe ins richtige Fach.',
    gloss: 'Good morning, Lena! All packed for your exam day? Let’s sort every Angabe into the right compartment.' },
  ok1: { who: 'lena', text: 'Tock! Sitzt im Fach.', gloss: 'Tock! Right in its compartment.' },
  ok2: { who: 'adler', text: 'Genau richtig.', gloss: 'Just right.' },
  ok3: { who: 'lena', text: 'Klickt wie von selbst!', gloss: 'Clicks in by itself!' },
  fin: { who: 'adler', text: 'Bestanden! Auf dein Zertifikat, Lena – und danke fürs Mitspielen!',
    gloss: 'Passed! Here’s to your certificate, Lena – and thanks for playing along!' },
};
reuse(lines, old, DE, DEDIR, here);

const strips = {
  s_lena: [['Ich', 'n'], ['{v:fahre}', 'v', 'v'], ['morgen', 'x', 'te'], ['wegen der Prüfung', 'x', 'ka'], ['mit dem Rad', 'x', 'mo'], ['zur Uni.', 'x', 'lo']],
  s_lerne: [['Ich', 'n'], ['{v:lerne}', 'v'], ['seit Wochen', 'x', 'te'], ['für die Prüfung', 'x', 'ka'], ['mit meiner Freundin', 'x', 'mo'], ['in der Bibliothek.', 'x', 'lo']],
  s_morgen: [['Morgen', 'x', 'p1'], ['{v:fahre}', 'v', 'v'], ['ich', 'n', 's'], ['wegen der Prüfung', 'x'], ['mit dem Rad', 'x'], ['zur Uni.', 'x']],
  s_dir: [['Ich', 'n'], ['{v:bringe}', 'v'], ['{d:dir}', 'x', 'pr'], ['morgen früh', 'x'], ['zur Sicherheit', 'x'], ['einen Schirm {t:vorbei}.', 't']],
  s_news: [['Am Sonntagabend', 'x', 'te'], ['{v:ist}', 'v'], ['in einem Wohnhaus', 'x', 'l1'], ['in der Altstadt von Köln', 'x', 'l2'], ['ein Feuer', 'n'], ['{t:ausgebrochen}.', 't']],
};

const boards = {
  e02: { title: 'Four Angaben in one sentence', items: [
    { strip: 's_lena', steps: [
      { at: 'when', mark: 'te', label: 'wann? · when?' },
      { at: 'why', mark: 'ka', label: 'warum? · why?' },
      { at: 'how', mark: 'mo', label: 'wie? · how?' },
      { at: 'where to', mark: 'lo', label: 'wo? · where?' },
    ] },
  ] },
  e03: { title: 'Where you need this', items: [
    { cards: [
      { pic: 'plan', t: 'Ich {v:komme} am Montag mit dem Zug nach Berlin.\nI’m coming to Berlin by train on Monday.', at: 'appointments' },
      { pic: 'email', t: 'Ich {v:konnte} gestern wegen einer Erkältung nicht ins Büro {t:kommen}.\nI couldn’t come to the office yesterday.', at: 'email' },
      { pic: 'hafenstadt', t: 'talking about a trip', at: 'talk about' },
    ] },
  ] },
  e04: { title: 'Something to think about', items: [
    { rows: [
      { c: ['✓', 'Ich {v:fahre} morgen wegen der Prüfung mit dem Rad zur Uni.'], at: 'natural' },
      { c: ['?', 'Ich {v:fahre} zur Uni mit dem Rad morgen?'], at: 'strange' },
    ] },
  ] },
  e05: { title: 'Four questions, four compartments', items: [
    { rows: [
      { c: ['wann? wie oft? wie lange?', '→ {e:temporal} · time'], at: 'time' },
      { c: ['warum? wozu? trotz was?', '→ {e:kausal} · reason'], at: 'reason' },
      { c: ['wie? womit? mit wem?', '→ {e:modal} · manner'], at: 'manner' },
      { c: ['wo? wohin? woher?', '→ {e:lokal} · place'], at: 'place' },
    ] },
  ] },
  e06: { title: 'The technical words', items: [
    { chips: [
      { t: '{e:te}mporal', at: 'temporal' },
      { t: '{e:ka}usal', at: 'kausal' },
      { t: '{e:mo}dal', at: 'modal' },
      { t: '{e:lo}kal', at: 'lokal' },
    ] },
    { chips: [{ t: '= {e:tekamolo}', at: 'tekamolo' }] },
  ] },
  e07: { title: 'Box 2: kausal · reason', items: [
    { rows: [
      { c: ['Grund · reason', 'wegen des Glatteises · aus Neugier · vor Kälte · dank deiner Hilfe'], at: 'reason' },
      { c: ['Zweck · purpose', 'für die Prüfung · zum Schutz'], at: 'purpose' },
      { c: ['Gegengrund · against', 'trotz des Regens · despite the rain'], at: 'trotz' },
    ] },
  ] },
  e08: { title: 'Box 3: modal · manner', items: [
    { rows: [
      { c: ['Art · manner', 'zu Fuß · ganz leise · ungern'], at: 'manner' },
      { c: ['Mittel · means', 'mit dem Rad'], at: 'with what' },
      { c: ['Begleitung · company', 'mit Freunden'], at: 'with whom' },
    ] },
  ] },
  e09: { title: 'Two questions at once', items: [
    { strip: 's_lerne', steps: [
      { at: 'questions', mark: 'te', label: 'wann?' },
      { at: 'questions', mark: 'ka', label: 'warum?' },
      { at: 'questions', mark: 'mo', label: 'wie?' },
      { at: 'questions', mark: 'lo', label: 'wo?' },
    ] },
    { chips: [{ t: '{e:beim Training}: when? + where?', at: 'beim Training' }] },
  ] },
  e10: { title: 'Position 1', items: [
    { strip: 's_morgen', steps: [
      { at: 'position one', mark: 'p1', label: 'Position 1' },
      { at: 'behind the verb', mark: 's', label: 'subject' },
    ] },
  ] },
  e11: { title: 'Stress moves new info back', items: [
    { rows: [{ c: ['stress', '… mit dem Rad zur Uni – {e:wegen der Baustelle}.'] }] },
    { chips: [{ t: 'new info → further back', at: 'new information' }] },
  ] },
  e12: { title: 'The one fixed limit', items: [
    { chips: [{ t: '🔒 never place before time', at: 'limit' }] },
    { rows: [
      { c: ['✓', 'Wir {v:treffen} uns {e:am Freitag} {e:im Park}.'], at: "That's right" },
      { c: ['✗', 'Wir treffen uns im Park am Freitag.'], at: 'im Park am Freitag' },
    ] },
  ] },
  e13: { title: 'Pronouns come first', items: [
    { strip: 's_dir', steps: [{ at: 'come first', mark: 'pr', label: 'pronoun first' }] },
  ] },
  e14: { title: 'Several times: big → small', items: [
    { chips: [{ t: 'time zoom: big → small', at: 'zoom' }] },
    { rows: [
      { c: ['1 · day', '{e:morgen}'], at: 'the day' },
      { c: ['2 · time of day', '{e:Vormittag}'], at: 'time of day' },
      { c: ['3 · clock', '{e:um neun Uhr}'], at: 'the clock' },
    ] },
  ] },
  e15: { title: 'Several places: small → big', items: [
    { chips: [{ t: 'place: small → big', at: 'other way round' }] },
    { rows: [
      { c: ['exam', 'in einem kleinen Raum → unter dem Dach → in einem alten Schloss → in Heidelberg'], at: 'small spot' },
      { c: ['envelope', 'person → street → town'], at: 'envelope' },
    ] },
  ] },
  e16: { title: 'Time vs. place', items: [
    { rows: [
      { c: ['Lena’s room', 'in Raum 214 → im zweiten Stock → im Hauptgebäude'] },
      { c: ['time', '{e:big → small} (im Juni · an einem Montag · morgens · um acht)'], at: 'time' },
      { c: ['place', '{e:small → big} (in Raum 214 · im zweiten Stock · im Hauptgebäude)'], at: 'place' },
    ] },
  ] },
  e17: { title: 'Mistake 1: place before time', items: [
    { morph: [{ t: '✗ … in der Mensa {e:morgen um zwölf}.', at: 'mistake', to: '✓ Wir {v:treffen} uns {e:morgen um zwölf} in der Mensa.', toAt: 'The right way', fx: 'flip' }] },
  ] },
  e18: { title: 'Mistake 2: time at the end', items: [
    { morph: [{ t: '✗ … auf dem Markt Obst {e:seit Jahren}.', at: 'at the end', to: '✓ Ich {v:kaufe} {e:seit Jahren} auf dem Markt Obst.', toAt: 'towards the front', fx: 'flip' }] },
  ] },
  e19: { title: 'Mistake 3: pronoun too late', items: [
    { morph: [{ t: '✗ … kann man mittags oft {e:sich} kaum bewegen.', at: 'pronouns', to: '✓ In der Mensa {v:kann} man {e:sich} mittags oft kaum {t:bewegen}.', toAt: 'In der Mensa', fx: 'flip' }] },
  ] },
  e20: { title: 'Eselsbrücke · tekamolo', items: [
    { chips: [
      { t: '{e:te} – wann? · when?', at: 'when' },
      { t: '{e:ka} – warum? · why?', at: 'why' },
      { t: '{e:mo} – wie? · how?', at: 'how' },
      { t: '{e:lo} – wo? · where?', at: 'where' },
    ] },
    { chips: [
      { t: 'time: zoom in', at: 'zoom in' },
      { t: 'place: zoom out', at: 'zoom out' },
      { t: 'nie Ort vor Zeit', at: 'never' },
    ] },
  ] },
  e21: { title: 'Summary', items: [
    { rows: [
      { c: ['1', '{e:tekamolo}: wann – warum – wie – wo (time, reason, manner, place)'], at: 'One' },
      { c: ['2', 'position 1: any Angabe · stress: new part further back'], at: 'Two' },
      { c: ['3', 'in the middle: {e:nie Ort vor Zeit} (never place before time)'], at: 'Three' },
      { c: ['4', 'time: big → small · place: small → big'], at: 'four' },
    ] },
  ] },
  e22: { title: 'Bonus tip: listening to the news', items: [
    { strip: 's_news', steps: [
      { at: 'time first', mark: 'te', label: 'wann? · time' },
      { at: 'then the place', mark: 'l1', label: 'small →' },
      { at: 'then the place', mark: 'l2', label: '→ big' },
    ] },
    { rows: [{ c: ['EN', 'On Sunday evening a fire broke out in a block of flats in Cologne’s old town.'], at: 'Am Sonntagabend' }] },
  ] },
  e23: { title: 'Keep practising', items: [
    { chips: [
      { t: 'Üben · Neu', at: 'Üben' },
      { t: 'Sprechen', at: 'Sprechen' },
    ] },
  ] },
  e24: { items: [{ chips: [{ t: '▶ Play along', at: 'Play along' }] }] },
};

const cap = (s) => [s, s.charAt(0).toUpperCase() + s.slice(1)];
const practice = [
  { part: 'choice', kind: 'choice', src: 'p01', q: 'Which question does „trotz des Regens“ (despite the rain) answer? ___', options: ['temporal', 'kausal', 'modal', 'lokal'], right: 1, end: '',
    why: { 0: 'Trotz shows a reason against, not a time: {e:kausal}.', 2: 'Modal tells how or with what. Trotz shows a reason against: {e:kausal}.', 3: 'Lokal asks where. Trotz shows a reason against: {e:kausal}.' },
    react: ['r01', 'r01b'], pic: 'regenschirm' },
  { part: 'choice', kind: 'choice', src: 'p02', q: 'And „mit dem Rad“ (by bike)? ___', options: ['temporal', 'kausal', 'modal', 'lokal'], right: 2, end: '',
    why: { 0: 'Mit dem Rad doesn’t say when; it says with what: {e:modal}.', 1: 'Mit dem Rad isn’t a reason; it’s the means: {e:modal}.', 3: 'Mit dem Rad isn’t a place; it says how Lena travels: {e:modal}.' },
    react: ['r02', 'r02b'], pic: 'fahrplan' },
  { part: 'choice', kind: 'choice', src: 'p03', q: 'It’s raining. „Ich fahre ___ zur Uni.“', options: ['heute mit dem Bus', 'mit dem Bus heute'], right: 0,
    why: { 1: 'In the middle, time comes before manner: first {e:heute}, then {e:mit dem Bus}.' },
    react: 'r03', pic: 'bus' },
  { part: 'act', kind: 'choice', src: 'p04', q: 'Lena makes a plan with her friend: „Wir treffen uns ___.“', options: ['am Freitag im Park', 'im Park am Freitag'], right: 0,
    why: { 1: 'In the middle, place never comes before time: first {e:am Freitag}, then {e:im Park}.' },
    react: ['r04', 'r04b'], pic: 'feier' },
  { part: 'type', kind: 'type', src: 'p05', cue: 'Frau Adler asks: „Wann gehst du in die Bibliothek? Heute Nachmittag?“ Answer with „Ja, ich“ and use both phrases.',
    ok: ['Ja, ich gehe heute Nachmittag in die Bibliothek'], end: '.',
    chips: ['Ja,', 'ich', 'gehe', 'heute Nachmittag', 'in die Bibliothek'],
    bad: {
      'Ja, ich gehe in die Bibliothek heute Nachmittag': 'Time before place: first {e:heute Nachmittag}, then {e:in die Bibliothek}.',
      'Ja, heute Nachmittag ich gehe in die Bibliothek': 'After „Ja,“ comes ich and then the verb: Ja, ich {v:gehe} …',
    },
    hint: 'Ja, ich {v:gehe} {e:heute Nachmittag} {e:in die Bibliothek}', react: ['r05', 'r05b'], pic: 'studium' },
  { part: 'order', kind: 'order', src: 'p06', cue: 'Build the sentence in the neutral order, with Lena at the front.',
    tiles: ['Lena', 'fährt', 'zur Uni', 'mit dem Rad', 'wegen der Prüfung', 'morgen'],
    roles: ['n', 'v', 'x', 'x', 'x', 'x'], first: 0,
    ok: ['Lena fährt morgen wegen der Prüfung mit dem Rad zur Uni'], end: '.',
    why: { first: 'Put Lena at the front.', v_2: 'The verb fährt goes in position 2.', mid: 'In the middle, use tekamolo: {e:morgen} · {e:wegen der Prüfung} · {e:mit dem Rad} · {e:zur Uni}.' },
    react: 'r06', pic: 'studium' },
  { part: 'type', kind: 'type', src: 'p07', cue: 'Put the times in order: (um zwölf Uhr · nächste Woche · am Freitag) Lena writes to her friend: „Wir essen ___ in der Mensa.“',
    ok: [...cap('nächste Woche am Freitag um zwölf Uhr'), 'Wir essen nächste Woche am Freitag um zwölf Uhr in der Mensa'], end: '',
    chips: ['nächste Woche', 'am Freitag', 'um zwölf Uhr'],
    bad: {
      'um zwölf Uhr am Freitag nächste Woche': 'With time, zoom in from big to small: {e:nächste Woche am Freitag um zwölf Uhr}.',
      'am Freitag nächste Woche um zwölf Uhr': 'First the week, then the day: {e:nächste Woche am Freitag um zwölf Uhr}.',
      'nächste Woche um zwölf Uhr am Freitag': 'First the day, then the clock time: {e:am Freitag um zwölf Uhr}.',
    },
    hint: '{e:nächste Woche} {e:am Freitag} {e:um zwölf Uhr}', react: ['r07', 'r07b'], pic: 'essen' },
  { part: 'type', kind: 'type', src: 'p08', cue: 'Put the places in order: (im Hauptgebäude · in Raum 214 · im zweiten Stock) „Die Prüfung ist ___.“',
    ok: [...cap('in Raum 214 im zweiten Stock im Hauptgebäude'), 'Die Prüfung ist in Raum 214 im zweiten Stock im Hauptgebäude'], end: '',
    chips: ['in Raum 214', 'im zweiten Stock', 'im Hauptgebäude'],
    bad: {
      'im Hauptgebäude im zweiten Stock in Raum 214': 'With places, zoom out from small to big: {e:in Raum 214 im zweiten Stock im Hauptgebäude}.',
      'im zweiten Stock in Raum 214 im Hauptgebäude': 'First the room, then the floor: {e:in Raum 214 im zweiten Stock}.',
    },
    hint: '{e:in Raum 214} {e:im zweiten Stock} {e:im Hauptgebäude}', react: ['r08', 'r08b'], pic: 'studium' },
  { part: 'type', kind: 'type', src: 'p09', cue: 'Lena stays at the front. Move just one part so that the order is neutral: „Lena ist mit ihrer Freundin nach der Prüfung ins Café gegangen.“',
    ok: ['Lena ist nach der Prüfung mit ihrer Freundin ins Café gegangen'], end: '.',
    chips: ['Lena', 'ist', 'nach der Prüfung', 'mit ihrer Freundin', 'ins Café', 'gegangen'],
    bad: {
      'Lena ist mit ihrer Freundin nach der Prüfung ins Café gegangen': 'Time comes before manner: first {e:nach der Prüfung}, then {e:mit ihrer Freundin}.',
      'Lena ist nach der Prüfung ins Café mit ihrer Freundin gegangen': 'Place comes after manner: first {e:mit ihrer Freundin}, then {e:ins Café}.',
    },
    hint: 'Lena {v:ist} {e:nach der Prüfung} {e:mit ihrer Freundin} ins Café {t:gegangen}', react: 'r09', pic: 'essen' },
  { part: 'order', kind: 'order', src: 'p10', cue: 'The evening after the exam. Build the sentence in the neutral order, with Lena at the front.',
    tiles: ['Lena', 'hat', 'im Garten', 'mit Frau Adler', 'am Abend', 'aus Freude', 'gefeiert'],
    roles: ['n', 'v', 'x', 'x', 'x', 'x', 't'], first: 0,
    ok: ['Lena hat am Abend aus Freude mit Frau Adler im Garten gefeiert'], end: '.',
    why: { first: 'Put Lena at the front.', v_2: 'The verb hat goes in position 2.', t_end: 'gefeiert goes right at the end.', mid: 'Tekamolo: {e:am Abend} · {e:aus Freude} · {e:mit Frau Adler} · {e:im Garten}.' },
    react: ['r10', 'r10b'], pic: 'feier' },
];

const T = {
  narrator: 'narrator', lines, strips, boards, practice,
  cue: {
    e01nb: 'neighbour',
    e02t: 'when', e02k: 'why', e02m: 'how', e02l: 'where to',
    e05t: 'first the time', e05k: 'then the reason', e05m: 'then the manner', e05l: 'last the place',
    e07g: 'reason', e08a: 'manner',
    e09bt: 'beim Training', e09when: 'when', e09where: 'where', e09ok: 'no problem',
    e10pos1: 'position one',
    e12lim: 'limit', e12wrong: 'sounds wrong',
    e14zoom: 'zoom', e14clock: 'the clock',
    e15rev: 'other way round',
    e17err: 'mistake', e17fix: 'The right way',
    e18front: 'towards the front',
    e19sich: 'sich',
    e20sea: 'tekamolo', e20zIn: 'zoom in', e20zOut: 'zoom out',
    e24play: 'Play along',
  },
  acts: [
    'The evening before the exam',
    'Four questions, four compartments',
    'What can move, and what never can',
    'Several times, several places',
    'Tips & typical mistakes',
    'Eselsbrücke',
    'Summary',
    'Bonus tip',
    'Keep practising',
  ],
};
const F = film(T);
const out = {
  chapter: 89, level: 'B2', lang: 'en', title: 'Time, reason, manner and place: Angaben in the middle of the sentence',
  start: {
    title: 'The evening before the exam',
    text: 'Time, reason, manner and place in the middle of a German sentence (tekamolo), the fixed limit between time and place, and chains of several times or places. Explained in English with German examples – then help Lena through her exam day.',
  },
  lines, strips, boards,
  parts: {
    choice: 'Tap the right answer.',
    act: 'Tap one – and watch what happens.',
    type: 'Write the answer in the right order.',
    order: 'Tap the pieces in the right order.',
  },
  why: {
    form: 'Ask yourself: when, why, how or where? In the middle, tekamolo usually applies.',
    type: 'Time before reason, manner and place. Time: big → small. Place: small → big.',
    caps: 'Almost! Check the capital and small letters.',
    t_end: 'The second verb part goes right at the end.',
    v_2: 'The conjugated verb goes in position 2.',
    first: 'Start with Lena in position 1.',
    mid: 'Check the order in the middle: when – why – how – where.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k89', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
if (process.argv.includes('--record')) await record(here, v1);
report(v1);
