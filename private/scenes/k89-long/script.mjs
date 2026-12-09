// k89 · Zeit, Grund, Art und Ort: Angaben in der Satzmitte (B2 Kapitel 4) · LONG, German.
// Lines come word-for-word from .local/films-b2c1/de/k89.md; staging is shared with k89-en-long via ./staging.mjs.
// Run: node .local/scenes/k89-long/script.mjs → lines.json (format v1)
import fs from 'node:fs';
import { film, readScript, STAGING } from './staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';

const here = new URL('.', import.meta.url).pathname;
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const md = fs.readFileSync(here + '../../films-b2c1/de/k89.md', 'utf8');

const lines = {
  ...readScript(md, 'elisa'),
  i01: { who: 'adler', text: 'Guten Morgen, Lena! Alles gepackt für deinen Prüfungstag? Sortieren wir jede Angabe ins richtige Fach.' },
  ok1: { who: 'lena', text: 'Tock! Sitzt im Fach.' },
  ok2: { who: 'adler', text: 'Genau richtig.' },
  ok3: { who: 'lena', text: 'Klickt wie von selbst!' },
  fin: { who: 'adler', text: 'Bestanden! Auf dein Zertifikat, Lena – und danke fürs Mitspielen!' },
};
for (const [id, ln] of Object.entries(lines)) {
  const prev = old.lines[id];
  if (prev && prev.text === ln.text && prev.who === ln.who && prev.audio) Object.assign(ln, { audio: prev.audio, hash: prev.hash });
}

const strips = {
  s_lena: [['Ich', 'n'], ['{v:fahre}', 'v', 'v'], ['morgen', 'x', 'te'], ['wegen der Prüfung', 'x', 'ka'], ['mit dem Rad', 'x', 'mo'], ['zur Uni.', 'x', 'lo']],
  s_lerne: [['Ich', 'n'], ['{v:lerne}', 'v'], ['seit Wochen', 'x', 'te'], ['für die Prüfung', 'x', 'ka'], ['mit meiner Freundin', 'x', 'mo'], ['in der Bibliothek.', 'x', 'lo']],
  s_morgen: [['Morgen', 'x', 'p1'], ['{v:fahre}', 'v', 'v'], ['ich', 'n', 's'], ['wegen der Prüfung', 'x'], ['mit dem Rad', 'x'], ['zur Uni.', 'x']],
  s_dir: [['Ich', 'n'], ['{v:bringe}', 'v'], ['{d:dir}', 'x', 'pr'], ['morgen früh', 'x'], ['zur Sicherheit', 'x'], ['einen Schirm {t:vorbei}.', 't']],
  s_news: [['Am Sonntagabend', 'x', 'te'], ['{v:ist}', 'v'], ['in einem Wohnhaus', 'x', 'l1'], ['in der Altstadt von Köln', 'x', 'l2'], ['ein Feuer', 'n'], ['{t:ausgebrochen}.', 't']],
};

const boards = {
  e02: { title: 'Vier Angaben in einem Satz', items: [
    { strip: 's_lena', steps: [
      { at: 'wann', mark: 'te', label: 'wann?' },
      { at: 'warum', mark: 'ka', label: 'warum?' },
      { at: 'wie', mark: 'mo', label: 'wie?' },
      { at: 'wohin', mark: 'lo', label: 'wo?' },
    ] },
  ] },
  e03: { title: 'Wo du das brauchst', items: [
    { cards: [
      { pic: 'plan', t: 'Ich {v:komme} am Montag mit dem Zug nach Berlin.', at: 'Terminen' },
      { pic: 'email', t: 'Ich {v:konnte} gestern wegen einer Erkältung nicht ins Büro {t:kommen}.', at: 'E-Mail' },
      { pic: 'hafenstadt', t: 'von einer Reise erzählen', at: 'Reise' },
    ] },
  ] },
  e04: { title: 'Eine Frage zum Nachdenken', items: [
    { rows: [
      { c: ['✓', 'Ich {v:fahre} morgen wegen der Prüfung mit dem Rad zur Uni.'], at: 'natürlich' },
      { c: ['?', 'Ich {v:fahre} zur Uni mit dem Rad morgen?'], at: 'seltsam' },
    ] },
  ] },
  e05: { title: 'Vier Fragen, vier Fächer', items: [
    { rows: [
      { c: ['wann? wie oft? wie lange?', '→ {e:temporal}'], at: 'Zeit' },
      { c: ['warum? wozu? trotz was?', '→ {e:kausal}'], at: 'Grund' },
      { c: ['wie? womit? mit wem?', '→ {e:modal}'], at: 'Art' },
      { c: ['wo? wohin? woher?', '→ {e:lokal}'], at: 'Ort' },
    ] },
  ] },
  e06: { title: 'Die Fachwörter', items: [
    { chips: [
      { t: '{e:te}mporal', at: 'temporal' },
      { t: '{e:ka}usal', at: 'kausal' },
      { t: '{e:mo}dal', at: 'modal' },
      { t: '{e:lo}kal', at: 'lokal' },
    ] },
    { chips: [{ t: '= {e:tekamolo}', at: 'tekamolo' }] },
  ] },
  e07: { title: 'Fach 2: kausal (warum?)', items: [
    { rows: [
      { c: ['Grund', 'wegen des Glatteises · aus Neugier · vor Kälte · dank deiner Hilfe'], at: 'Grund' },
      { c: ['Zweck (wozu?)', 'für die Prüfung · zum Schutz'], at: 'Zweck' },
      { c: ['Gegengrund', 'trotz des Regens'], at: 'trotz' },
    ] },
  ] },
  e08: { title: 'Fach 3: modal (wie?)', items: [
    { rows: [
      { c: ['Art', 'zu Fuß · ganz leise · ungern'], at: 'Art' },
      { c: ['Mittel (womit?)', 'mit dem Rad'], at: 'womit' },
      { c: ['Begleitung (mit wem?)', 'mit Freunden'], at: 'mit wem' },
    ] },
  ] },
  e09: { title: 'Zwei Fragen zugleich', items: [
    { strip: 's_lerne', steps: [
      { at: 'Fragen', mark: 'te', label: 'wann?' },
      { at: 'Fragen', mark: 'ka', label: 'warum?' },
      { at: 'Fragen', mark: 'mo', label: 'wie?' },
      { at: 'Fragen', mark: 'lo', label: 'wo?' },
    ] },
    { chips: [{ t: '{e:beim Training}: wann? + wo?', at: 'beim Training' }] },
  ] },
  e10: { title: 'Position 1', items: [
    { strip: 's_morgen', steps: [
      { at: 'Position 1', mark: 'p1', label: 'Position 1' },
      { at: 'hinter das Verb', mark: 's', label: 'Subjekt' },
    ] },
  ] },
  e11: { title: 'Betonung verschiebt', items: [
    { rows: [{ c: ['Betonung', '… mit dem Rad zur Uni – {e:wegen der Baustelle}.'] }] },
    { chips: [{ t: 'neue Information → nach hinten', at: 'neue Information' }] },
  ] },
  e12: { title: 'Die eine feste Grenze', items: [
    { chips: [{ t: '🔒 nie Ort vor Zeit', at: 'Grenze' }] },
    { rows: [
      { c: ['✓', 'Wir {v:treffen} uns {e:am Freitag} {e:im Park}.'], at: 'richtig' },
      { c: ['✗', 'Wir treffen uns im Park am Freitag.'], at: 'Im Park' },
    ] },
  ] },
  e13: { title: 'Pronomen stehen davor', items: [
    { strip: 's_dir', steps: [{ at: 'vor den Angaben', mark: 'pr', label: 'vor den Angaben' }] },
  ] },
  e14: { title: 'Mehrere Zeiten: groß → klein', items: [
    { chips: [{ t: 'Zeit-Zoom: groß → klein', at: 'Zoom' }] },
    { rows: [
      { c: ['1 · Tag', '{e:morgen}'], at: 'der Tag' },
      { c: ['2 · Tageszeit', '{e:Vormittag}'], at: 'die Tageszeit' },
      { c: ['3 · Uhrzeit', '{e:um neun Uhr}'], at: 'die Uhrzeit' },
    ] },
  ] },
  e15: { title: 'Mehrere Orte: klein → groß', items: [
    { chips: [{ t: 'Ort: klein → groß', at: 'umgekehrt' }] },
    { rows: [
      { c: ['Prüfung', 'in einem kleinen Raum → unter dem Dach → in einem alten Schloss → in Heidelberg'], at: 'kleinen Punkt' },
      { c: ['Briefumschlag', 'Person → Straße → Stadt'], at: 'Briefumschlag' },
    ] },
  ] },
  e16: { title: 'Zeit und Ort im Vergleich', items: [
    { rows: [
      { c: ['Lenas Raum', 'in Raum 214 → im zweiten Stock → im Hauptgebäude'] },
      { c: ['Zeit', '{e:groß → klein} (im Juni · an einem Montag · morgens · um acht)'], at: 'Zeit' },
      { c: ['Ort', '{e:klein → groß} (in Raum 214 · im zweiten Stock · im Hauptgebäude)'], at: 'Ort' },
    ] },
  ] },
  e17: { title: 'Typischer Fehler 1: Ort vor Zeit', items: [
    { morph: [{ t: '✗ … in der Mensa {e:morgen um zwölf}.', at: 'Fehler', to: '✓ Wir {v:treffen} uns {e:morgen um zwölf} in der Mensa.', toAt: 'Richtig', fx: 'flip' }] },
  ] },
  e18: { title: 'Typischer Fehler 2: Zeit am Ende', items: [
    { morph: [{ t: '✗ … auf dem Markt Obst {e:seit Jahren}.', at: 'Zeit', to: '✓ Ich {v:kaufe} {e:seit Jahren} auf dem Markt Obst.', toAt: 'nach vorn', fx: 'flip' }] },
  ] },
  e19: { title: 'Typischer Fehler 3: Pronomen zu spät', items: [
    { morph: [{ t: '✗ … kann man mittags oft {e:sich} kaum bewegen.', at: 'Pronomen', to: '✓ In der Mensa {v:kann} man {e:sich} mittags oft kaum {t:bewegen}.', toAt: 'In der Mensa', fx: 'flip' }] },
  ] },
  e20: { title: 'Eselsbrücke: tekamolo', items: [
    { chips: [
      { t: '{e:te} – wann?', at: 'wann' },
      { t: '{e:ka} – warum?', at: 'warum' },
      { t: '{e:mo} – wie?', at: 'wie' },
      { t: '{e:lo} – wo?', at: 'wo' },
    ] },
    { chips: [
      { t: 'Zeit: Zoom rein', at: 'zoomst du rein' },
      { t: 'Ort: Zoom raus', at: 'zoomst du raus' },
      { t: 'nie Ort vor Zeit', at: 'nie' },
    ] },
  ] },
  e21: { title: 'Zusammenfassung', items: [
    { rows: [
      { c: ['1', '{e:tekamolo}: wann – warum – wie – wo'], at: 'Erstens' },
      { c: ['2', 'Position 1: jede Angabe · Betonung: Neues nach hinten'], at: 'Zweitens' },
      { c: ['3', 'in der Mitte: {e:nie Ort vor Zeit}'], at: 'Drittens' },
      { c: ['4', 'Zeit: groß → klein · Ort: klein → groß'], at: 'viertens' },
    ] },
  ] },
  e22: { title: 'Bonus-Tipp: Nachrichten hören', items: [
    { strip: 's_news', steps: [
      { at: 'Zeit', mark: 'te', label: 'wann?' },
      { at: 'Ort', mark: 'l1', label: 'klein →' },
      { at: 'Ort', mark: 'l2', label: '→ groß' },
    ] },
  ] },
  e23: { title: 'So übst du weiter', items: [
    { chips: [
      { t: 'Üben · Neu', at: 'Üben' },
      { t: 'Sprechen', at: 'Sprechen' },
    ] },
  ] },
  e24: { items: [{ chips: [{ t: '▶ Mitspielen', at: 'Mitspielen' }] }] },
};

const cap = (s) => [s, s.charAt(0).toUpperCase() + s.slice(1)];
const practice = [
  { part: 'choice', kind: 'choice', src: 'p01', q: 'Welche Frage beantwortet „trotz des Regens“? ___', options: ['temporal', 'kausal', 'modal', 'lokal'], right: 1, end: '',
    why: { 0: 'Trotz zeigt keinen Zeitpunkt, sondern einen Gegengrund: {e:kausal}.', 2: 'Modal sagt wie oder womit. Trotz nennt einen Gegengrund: {e:kausal}.', 3: 'Lokal fragt nach dem Ort. Trotz zeigt einen Gegengrund: {e:kausal}.' },
    react: 'r01', pic: 'regenschirm' },
  { part: 'choice', kind: 'choice', src: 'p02', q: 'Und „mit dem Rad“? ___', options: ['temporal', 'kausal', 'modal', 'lokal'], right: 2, end: '',
    why: { 0: 'Mit dem Rad sagt nicht wann, sondern womit: {e:modal}.', 1: 'Mit dem Rad nennt keinen Grund, sondern das Mittel: {e:modal}.', 3: 'Mit dem Rad nennt keinen Ort, sondern womit Lena fährt: {e:modal}.' },
    react: 'r02', pic: 'fahrplan' },
  { part: 'choice', kind: 'choice', src: 'p03', q: 'Es regnet. „Ich fahre ___ zur Uni.“', options: ['heute mit dem Bus', 'mit dem Bus heute'], right: 0,
    why: { 1: 'In der Mitte steht die Zeit vor der Art und Weise: erst {e:heute}, dann {e:mit dem Bus}.' },
    react: 'r03', pic: 'bus' },
  { part: 'act', kind: 'choice', src: 'p04', q: 'Lena verabredet sich: „Wir treffen uns ___.“', options: ['am Freitag im Park', 'im Park am Freitag'], right: 0,
    why: { 1: 'In der Satzmitte steht der Ort nie vor der Zeit: erst {e:am Freitag}, dann {e:im Park}.' },
    react: 'r04', pic: 'feier' },
  { part: 'type', kind: 'type', src: 'p05', cue: 'Frau Adler fragt: „Wann gehst du in die Bibliothek? Heute Nachmittag?“ Antworte mit „Ja, ich“.',
    ok: ['Ja, ich gehe heute Nachmittag in die Bibliothek'], end: '.',
    chips: ['Ja,', 'ich', 'gehe', 'heute Nachmittag', 'in die Bibliothek'],
    bad: {
      'Ja, ich gehe in die Bibliothek heute Nachmittag': 'Zeit vor Ort: erst {e:heute Nachmittag}, dann {e:in die Bibliothek}.',
      'Ja, heute Nachmittag ich gehe in die Bibliothek': 'Nach „Ja,“ folgt ich und direkt das Verb: Ja, ich {v:gehe} …',
    },
    hint: 'Ja, ich {v:gehe} {e:heute Nachmittag} {e:in die Bibliothek}', react: 'r05', pic: 'studium' },
  { part: 'order', kind: 'order', src: 'p06', cue: 'Bau den Satz neutral, mit Lena vorn.',
    tiles: ['Lena', 'fährt', 'zur Uni', 'mit dem Rad', 'wegen der Prüfung', 'morgen'],
    roles: ['n', 'v', 'x', 'x', 'x', 'x'], first: 0,
    ok: ['Lena fährt morgen wegen der Prüfung mit dem Rad zur Uni'], end: '.',
    why: { first: 'Beginne mit Lena vorn.', v_2: 'Das Verb fährt steht auf Position 2.', mid: 'In der Mitte gilt tekamolo: {e:morgen} · {e:wegen der Prüfung} · {e:mit dem Rad} · {e:zur Uni}.' },
    react: 'r06', pic: 'studium' },
  { part: 'type', kind: 'type', src: 'p07', cue: 'Ordne die Zeit: (um zwölf Uhr · nächste Woche · am Freitag) Lena schreibt ihrer Freundin: „Wir essen ___ in der Mensa.“',
    ok: [...cap('nächste Woche am Freitag um zwölf Uhr'), 'Wir essen nächste Woche am Freitag um zwölf Uhr in der Mensa'], end: '',
    chips: ['nächste Woche', 'am Freitag', 'um zwölf Uhr'],
    bad: {
      'um zwölf Uhr am Freitag nächste Woche': 'Bei der Zeit zoomst du rein, von groß nach klein: {e:nächste Woche am Freitag um zwölf Uhr}.',
      'am Freitag nächste Woche um zwölf Uhr': 'Erst die Woche, dann der Tag: {e:nächste Woche am Freitag um zwölf Uhr}.',
      'nächste Woche um zwölf Uhr am Freitag': 'Erst der Tag, dann die Uhrzeit: {e:am Freitag um zwölf Uhr}.',
    },
    hint: '{e:nächste Woche} {e:am Freitag} {e:um zwölf Uhr}', react: 'r07', pic: 'essen' },
  { part: 'type', kind: 'type', src: 'p08', cue: 'Ordne die Orte: (im Hauptgebäude · in Raum 214 · im zweiten Stock) „Die Prüfung ist ___.“',
    ok: [...cap('in Raum 214 im zweiten Stock im Hauptgebäude'), 'Die Prüfung ist in Raum 214 im zweiten Stock im Hauptgebäude'], end: '',
    chips: ['in Raum 214', 'im zweiten Stock', 'im Hauptgebäude'],
    bad: {
      'im Hauptgebäude im zweiten Stock in Raum 214': 'Beim Ort zoomst du raus, vom Kleinen zum Großen: {e:in Raum 214 im zweiten Stock im Hauptgebäude}.',
      'im zweiten Stock in Raum 214 im Hauptgebäude': 'Erst der genaue Raum, dann das Stockwerk: {e:in Raum 214 im zweiten Stock}.',
    },
    hint: '{e:in Raum 214} {e:im zweiten Stock} {e:im Hauptgebäude}', react: 'r08', pic: 'studium' },
  { part: 'type', kind: 'type', src: 'p09', cue: 'Lena bleibt vorn. Verschieb nur einen Teil, dann ist die Reihenfolge neutral: „Lena ist mit ihrer Freundin nach der Prüfung ins Café gegangen.“',
    ok: ['Lena ist nach der Prüfung mit ihrer Freundin ins Café gegangen'], end: '.',
    chips: ['Lena', 'ist', 'nach der Prüfung', 'mit ihrer Freundin', 'ins Café', 'gegangen'],
    bad: {
      'Lena ist mit ihrer Freundin nach der Prüfung ins Café gegangen': 'Die Zeit kommt vor die Art und Weise: erst {e:nach der Prüfung}, dann {e:mit ihrer Freundin}.',
      'Lena ist nach der Prüfung ins Café mit ihrer Freundin gegangen': 'Der Ort steht hinter der Art und Weise: erst {e:mit ihrer Freundin}, dann {e:ins Café}.',
    },
    hint: 'Lena {v:ist} {e:nach der Prüfung} {e:mit ihrer Freundin} ins Café {t:gegangen}', react: 'r09', pic: 'essen' },
  { part: 'order', kind: 'order', src: 'p10', cue: 'Der Abend nach der Prüfung. Bau den Satz neutral, mit Lena vorn.',
    tiles: ['Lena', 'hat', 'im Garten', 'mit Frau Adler', 'am Abend', 'aus Freude', 'gefeiert'],
    roles: ['n', 'v', 'x', 'x', 'x', 'x', 't'], first: 0,
    ok: ['Lena hat am Abend aus Freude mit Frau Adler im Garten gefeiert'], end: '.',
    why: { first: 'Beginne mit Lena vorn.', v_2: 'Das Verb hat steht auf Position 2.', t_end: 'gefeiert steht ganz am Ende.', mid: 'Tekamolo: {e:am Abend} · {e:aus Freude} · {e:mit Frau Adler} · {e:im Garten}.' },
    react: 'r10', pic: 'feier' },
];

const T = {
  narrator: 'elisa', lines, strips, boards, practice,
  acts: [
    'Der Abend vor der Prüfung',
    'Vier Fragen, vier Fächer',
    'Was ist beweglich – und was nie?',
    'Mehrere Zeiten, mehrere Orte',
    'Tipps & typische Fehler',
    'Eselsbrücke',
    'Zusammenfassung',
    'Bonus-Tipp',
    'So übst du weiter',
  ],
};
const F = film(T);
const out = {
  chapter: 89, level: 'B2', lang: 'de', title: 'Zeit, Grund, Art und Ort: Angaben in der Satzmitte',
  start: {
    title: 'Der Abend vor der Prüfung',
    text: 'Zeit, Grund, Art und Ort in der Satzmitte (tekamolo), die feste Grenze zwischen Zeit und Ort, und Ketten aus mehreren Zeiten oder Orten. Danach begleitest du Lena durch ihren Prüfungstag.',
  },
  lines, strips, boards,
  parts: {
    choice: 'Tippe die passende Antwort an.',
    act: 'Tippe an – und schau, was passiert.',
    type: 'Schreib die Antwort in der richtigen Reihenfolge.',
    order: 'Tippe die Teile in der richtigen Reihenfolge an.',
  },
  why: {
    form: 'Frag dich: wann, warum, wie oder wo? In der Mitte gilt meistens tekamolo.',
    type: 'Zeit vor Grund, Art und Ort. Zeit: groß → klein. Ort: klein → groß.',
    caps: 'Fast! Schau auf die großen und kleinen Buchstaben.',
    t_end: 'Der zweite Verbteil gehört ganz ans Ende.',
    v_2: 'Das konjugierte Verb steht auf Position 2.',
    first: 'Beginne mit Lena auf Position 1.',
    mid: 'Schau auf die Reihenfolge in der Mitte: wann – warum – wie – wo.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k89', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
const need = Object.entries(lines).filter(([, l]) => !l.audio).map(([k]) => k);
const chars = Object.values(lines).reduce((n, l) => n + l.text.replace(/\{[a-z]+:([^}]*)\}/g, '$1').length, 0);
console.log(Object.keys(lines).length, 'lines,', F.acts.length, 'acts,', chars, 'characters; to record:', need.join(' ') || 'none');
