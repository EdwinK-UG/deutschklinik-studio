// k439 · Futur II: Vermutungen über Vergangenes und Abschlüsse in der Zukunft (C1) · LONG, German. "Lenas Umzug auf
// dem Zeitband". The lines come from the reviewed script .local/films-b2c1/de/k439.md (readScript); this file adds what
// the screen shows (boards synced to words, strips, the practice texts) and hands everything to the shared staging
// (staging.mjs), which an English version (k439-en-long/script.mjs) can use the same way with its own text pack.
// Keeps the recordings of lines whose text has not changed.
// Run: node .local/scenes/k439-long/script.mjs → lines.json (format v1, compiled with tools/scene-compile.mjs)
import fs from 'node:fs';
import { film, readScript, STAGING } from './staging.mjs';
// the German sentences on the props and the band come from staging.mjs (WORDS): every version shows them
import { compileScene, staging } from '../../../tools/scene-compile.mjs';

const here = new URL('.', import.meta.url).pathname;
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const md = fs.readFileSync(here + '../../films-b2c1/de/k439.md', 'utf8');

const lines = {
  ...readScript(md, 'elisa'),
  // the practice's own short lines (not in the script): its start, the reactions to a right answer, its end
  i01: { who: 'lena', text: 'Dienstag, und noch so viele Kisten! Hilfst du mit? Jede richtige Antwort packt eine aus.' },
  ok1: { who: 'lena', text: 'Eine Kiste weniger!' },
  ok2: { who: 'huber', text: 'Genau so.' },
  ok3: { who: 'anton', text: 'Erledigt!' },
  fin: { who: 'lena', text: 'Geschafft! Alles fertig. Danke fürs Mitspielen!' },
};
for (const [id, ln] of Object.entries(lines)) {
  const prev = old.lines[id];
  if (prev && prev.text === ln.text && prev.who === ln.who && prev.audio) Object.assign(ln, { audio: prev.audio, hash: prev.hash });
}

const strips = {
  perf: [['Lena', 'n'], ['hat', 'v', 'hat'], ['den Bus', 'x'], ['verpasst', 't']],
  fut2: [['Lena', 'n'], ['wird', 'v', 'wird'], ['den Bus', 'x'], ['verpasst haben', 't', 'end']],
  neben: [['wenn wir', 'c'], ['das Regal', 'x'], ['aufgebaut haben', 't'], ['werden', 'v', 'werden']],
};

const HEAD = { c: ['', 'Position 2', 'Mitte', 'Ende'], cls: 'head' };
const FI = { c: ['Futur I: Lena', '{v:wird}', 'gleich hier', '{t:sein}.'] };
const PERF = ['Vergangenheit', 'Gestern {v:habe} ich Kato {t:getroffen}.'], GEG = ['Abgeschlossenheit in der Gegenwart', 'Wer {t:bezahlt} {v:hat}, darf hinein. (immer wieder)'],
  ZUK = ['Abgeschlossenheit in der Zukunft', 'Morgen um acht {v:habe} ich den Bericht {t:fertiggestellt}. (erst später fertig)'];
const boards = {
  e02: { title: 'Heute: Futur II', items: [{ chips: [{ t: 'Sie {v:wird} den Bus {t:verpasst haben}.', at: 'verpasst haben' }, { t: 'Bis Freitag {v:werden} wir alles {t:geschafft haben}.', at: 'geschafft haben' }] }] },
  e03: { title: 'Zwei Richtungen', items: [{ cards: [
    { pic: 'lupe', t: 'Sie {v:wird} den Bus {t:verpasst haben}. → zurück: eine Vermutung', at: 'vermutet' },
    { pic: 'zielfahne', t: 'Bis Freitag {v:werden} wir alles {t:geschafft haben}. → nach vorn: dann ist es erledigt', at: 'erledigt' }] }] },
  e04: { title: 'Wo du es triffst', items: [{ cards: [
    { pic: 'meeresspiegel', t: 'Bis 2050 {v:wird} der Meeresspiegel {t:gestiegen sein}.', at: 'Nachrichten' },
    { pic: 'abgabe', t: 'Bis Juni {v:wird} sie ihre Arbeit {t:abgegeben haben}.', at: 'Fristen' },
    { pic: 'schluessel', t: 'Er {v:wird} den Schlüssel {t:verloren haben}.', at: 'Gespräch' }] }] },
  e05: { title: 'Eine Frage', items: [{ chips: [{ t: 'schon passiert … aber {v:wird}?', at: 'Warum' }] }] },
  e06: { title: 'Aus dem Perfekt …', items: [{ strip: 'perf', steps: [{ at: 'Perfektsatz', mark: 'hat', label: 'Perfekt' }] }] },
  e07: { title: '… wird Futur II', items: [{ strip: 'fut2', steps: [{ at: 'Position 2', mark: 'wird', label: 'Position 2' }, { at: 'ans Ende', mark: 'end', label: 'Ende' }] }] },
  e08: { title: 'Am Ende: zwei Wörter', items: [{ chips: [{ t: 'Ende = {t:Partizip II} + {t:haben / sein}', at: 'zwei Wörter' }] }, { chips: [{ t: '= Infinitiv der Vergangenheit', at: 'Das nennt man' }] }] },
  e09: { title: 'Futur I und Futur II', items: [{ rows: [HEAD, { ...FI, at: 'Futur I' }] }] },
  e10: { title: 'Futur I und Futur II', items: [{ rows: [HEAD, FI,
    { c: ['Futur II: Lena', '{v:wird}', 'den Bus', '{t:verpasst haben}.'], at: 'verpasst haben' },
    { c: ['Futur II: Lena', '{v:wird}', 'zu Fuß', '{t:gegangen sein}.'], at: 'gegangen sein' }] }] },
  e11: { title: 'haben oder sein?', items: [{ rows: [
    { c: ['{v:hat} verpasst', '→ {v:wird} {t:verpasst haben}'], at: 'entscheidet' }, { c: ['{v:ist} gegangen', '→ {v:wird} {t:gegangen sein}'], at: 'bleibt es bei sein' }] }] },
  e12: { title: 'auch mit sein und haben', items: [{ chips: [{ t: 'ist gewesen → {v:wird} {t:gewesen sein}', at: 'gewesen sein' }, { t: 'hat gehabt → {v:wird} {t:gehabt haben}', at: 'gehabt haben' }] }] },
  e13: { title: 'Passiv: drei Wörter am Ende', items: [{ chips: [{ t: 'Das Paket {v:wird} beim Nachbarn …', at: 'drei Wörter' }] },
    { chips: [{ t: '{t:abgegeben}', at: 'abgegeben' }, { t: '{t:worden}', at: 'worden' }, { t: '{t:sein}', at: 'sein' }] }] },
  e14: { title: 'Bedeutung 1: Vermutung', items: [{ chips: [{ t: 'hier: {v:wird} = ich vermute', at: 'ich vermute' }] }] },
  e15: { title: 'Bedeutung 1: Vermutung', items: [{ chips: [{ t: 'hier: {v:wird} = ich vermute' }] }, { chips: [{ t: 'nichts gesehen', at: 'nichts gesehen' }, { t: '→ ein Schluss', at: 'Schluss' }] }] },
  e16: { title: 'Oft dabei', items: [{ chips: [{ t: '{e:wohl}', at: 'wohl' }, { t: '{e:sicher}', at: 'sicher' }, { t: '{e:bestimmt}', at: 'bestimmt' }] }] },
  h04: { items: [{ chips: [{ t: 'Den {v:wirst} du {e:wohl} in der Werkstatt {t:gelassen haben}.', at: 'wohl' }] }] },
  e17: { title: 'Zwei Vermutungen über Jonas', items: [{ timeline: { now: 0.62, marks: [{ x: 0.62, t: 'jetzt' }], notes: [
    { x: 0.2, t: 'Futur II: {v:wird} … {t:gegangen sein}', at: 'hinter uns' }, { x: 0.66, t: 'Futur I: {v:wird} … {t:liegen}', at: 'Das ist jetzt', row: 1 }] } }] },
  e18: { title: 'Bedeutung 2: zurück aus der Zukunft', items: [{ timeline: { now: 0.12, marks: [{ x: 0.12, t: 'jetzt' }, { x: 0.88, t: 'Freitag', flag: true, at: 'Freitag' }],
    arcs: [{ from: 0.88, to: 0.32, t: 'schon erledigt', at: 'schau zurück' }] } }] },
  e19: { title: 'Ein Zeitpunkt in der Zukunft', items: [{ chips: [{ t: '{v:werden} zeigt hier nach vorn', at: 'wirklich nach vorn' }] }, { rows: [
    { c: ['bis Freitag', 'Bis Freitag {v:werden} wir alle Kisten {t:ausgepackt haben}.'], at: 'bis Freitag' },
    { c: ['in einem Jahr', 'In einem Jahr {v:wird} Jonas sein Studium {t:beendet haben}.'], at: 'in einem Jahr' },
    { c: ['bis Juni', 'Bis Juni {v:wird} Wanjiru ihre Doktorarbeit {t:abgegeben haben}.'], at: 'bis Juni' }] }] },
  e20: { title: 'Im Nebensatz', items: [{ strip: 'neben', steps: [{ at: 'ganz ans Ende', mark: 'werden', label: 'ganz am Ende' }] }, { chips: [{ t: 'richtig, aber feierlich', at: 'feierlich' }] }] },
  e21: { title: 'Im Alltag: Perfekt', items: [{ rows: [
    { c: ['förmlich · Futur II', 'Wenn die Ministerin ihre Rede {t:gehalten haben} {v:wird}, {v:wird} die Fragerunde {t:beginnen}.'], at: 'förmlich' },
    { c: ['im Alltag · Perfekt', 'Wenn die Ministerin ihre Rede {t:gehalten} {v:hat}, {v:beginnt} die Fragerunde.'], at: 'meistens das Perfekt' }] }] },
  e22: { title: 'Perfekt + Zeitangabe', items: [{ rows: [
    { c: ['förmlich · Futur II', 'Bis Freitag {v:werden} wir alles {t:geschafft haben}.'], at: 'Zukunft' },
    { c: ['im Alltag · Perfekt', '{e:Bis Freitag} {v:haben} wir alles {t:geschafft}.'], at: 'Zeitangabe' }] }, { chips: [{ t: 'Freitag → Das kommt erst noch.', at: 'erst noch' }] }] },
  e23: { title: 'Das Perfekt kann drei Dinge', items: [{ rows: [{ c: PERF, at: 'Vergangenes' }] }] },
  e24: { title: 'Das Perfekt kann drei Dinge', items: [{ rows: [{ c: PERF }, { c: GEG, at: 'Abgeschlossenheit in der Gegenwart' }] }] },
  e25: { title: 'Das Perfekt kann drei Dinge', items: [{ rows: [{ c: PERF }, { c: GEG }, { c: ZUK, at: 'Abgeschlossenheit in der Zukunft' }] }] },
  e26: { title: 'haben oder sein?', items: [{ rows: [{ c: ['✗', 'nach Hause gegangen {e:haben}'], at: 'Fast' }, { c: ['{v:ist} gegangen →', '✓ {t:gegangen sein}'], at: 'auch im Futur II sein' }] }] },
  e27: { title: 'Die Reihenfolge am Ende', items: [{ rows: [{ c: ['✗', 'Selin wird Glück {e:haben gehabt}.'], at: 'Nicht' }, { c: ['✓', 'Selin {v:wird} Glück {t:gehabt haben}.'], at: 'Zuerst' }] }] },
  e28: { title: 'Passiv: worden', items: [{ morph: [{ t: '✗ abgegeben {e:ge}worden sein', at: 'zu viel', to: '✓ {t:abgegeben worden sein}', toAt: 'Im Passiv', fx: 'cork' }] }] },
  e29: { title: 'Eselsbrücke', items: [{ chips: [{ t: 'Perfekt + {v:werden}', at: 'Zum Merken' }] }, { chips: [{ t: 'hat → {t:haben}', at: 'Aus hat' }, { t: 'ist → {t:sein}', at: 'aus ist' }] }, { chips: [{ t: '… ganz ans Ende', at: 'ganz ans Ende' }] }] },
  e30: { title: 'Zwei Bilder', items: [{ cards: [{ pic: 'lupe', t: 'Lupe: Vermutung über Vergangenes', at: 'Die Lupe' }, { pic: 'zielfahne', t: 'Zielfahne: fertig bis …', at: 'Die Zielfahne' }] }] },
  e31: { title: 'Zusammenfassung', items: [{ rows: [
    { c: ['1', '{v:werden} auf Position 2 · Ende: {t:Partizip II + haben/sein}'], at: 'Erstens' },
    { c: ['2', 'Vermutung über Vergangenes: {v:wird} wohl … {t:verpasst haben}'], at: 'Zweitens' },
    { c: ['3', 'fertig bis …: Bis Freitag {v:werden} wir … {t:geschafft haben}'], at: 'Drittens' },
    { c: ['4', 'Alltag: Bis Freitag {v:haben} wir … {t:geschafft}'], at: 'viertens' }] }] },
  e32: { title: 'Bonus-Tipp', items: [{ cards: [
    { pic: 'plan', t: 'Plan: Am Montag {v:fange} ich {t:an}.', at: 'Präsens' },
    { pic: 'ankommen', t: 'Vermutung: Sie {v:wird} schon {t:angekommen sein}.', at: 'Vermutungen' }] }] },
  e33: { title: 'So übst du weiter', items: [{ chips: [{ t: 'Üben · Prüfen', at: 'Üben' }, { t: 'Im Spiel üben', at: 'Im Spiel' }] }] },
  e34: { items: [{ chips: [{ t: '▶ Mitspielen', at: 'Mitspielen' }] }] },
};

// Mitspielen: the script's ten items (src = the script's id; react = the reaction line spoken after a wrong answer)
const PERFEKT3 = ['Vergangenheit', 'Abgeschlossenheit in der Gegenwart', 'Abgeschlossenheit in der Zukunft'];
const schraube = ['wohl den Schraubenzieher vergessen haben', 'den Schraubenzieher wohl vergessen haben', 'ihn wohl vergessen haben'];
const practice = [
  { part: 'choice', kind: 'choice', src: 'p01', q: 'Jonas ist heute nicht gekommen. Frau Huber: „Er wird den Bus verpasst ___.“', options: ['haben', 'sein'], right: 0,
    why: { 1: 'Im Perfekt: Er {v:hat} den Bus verpasst. Also: {t:verpasst haben}.' }, react: 'r01', pic: 'bus' },
  { part: 'choice', kind: 'choice', src: 'p02', q: 'Die Nachbarin ist nicht mehr im Treppenhaus. Lena: „Sie wird schon nach Hause gegangen ___.“', options: ['sein', 'haben'], right: 0,
    why: { 1: 'Im Perfekt: Sie {v:ist} gegangen. Also: {t:gegangen sein}.' }, react: 'r02', pic: 'nachbarin' },
  { part: 'choice', kind: 'choice', src: 'p03', q: 'Anton geht nicht ans Telefon. Was vermutest du über jetzt? „___“', options: ['Er wird jetzt im Auto sein.', 'Er wird jetzt im Auto gewesen sein.'], right: 0,
    why: { 1: 'Das wäre eine Vermutung über vorhin. Für jetzt: Futur I, {v:wird} … {t:sein}.' }, react: 'r03', pic: 'auto' },
  { part: 'type', kind: 'type', src: 'p04', cue: 'Lena: „Hat Anton den Schraubenzieher vergessen?“ Antworte mit „Ja, er wird wohl …“.',
    ok: schraube.flatMap((x) => [`Ja, er wird ${x}`, `Ja er wird ${x}`]), end: '.',
    chips: ['Ja, er wird wohl', 'den Schraubenzieher', 'vergessen', 'haben', 'sein'],
    bad: { 'Ja, er wird wohl den Schraubenzieher vergessen': 'Am Ende fehlt noch {t:haben}: {t:vergessen haben}.', 'Ja, er wird wohl den Schraubenzieher vergessen sein': 'Im Perfekt: Er {v:hat} ihn vergessen. Also: {t:vergessen haben}.',
      'Ja, er wird wohl den Schraubenzieher haben vergessen': 'Zuerst das Partizip, dann haben: {t:vergessen haben}.', 'Ja, er hat wohl den Schraubenzieher vergessen': 'Das ist das Perfekt. Für die Vermutung: {v:wird} … {t:vergessen haben}.' },
    hint: 'Ja, er {v:wird} wohl den Schraubenzieher {t:vergessen haben}.', react: 'r04', pic: 'vergessen' },
  { part: 'order', kind: 'order', src: 'p05', cue: 'Bau die Vermutung. Eine Kachel bleibt übrig.', tiles: ['Das Paket', 'wird', 'beim Nachbarn', 'abgegeben', 'worden', 'sein', 'geworden'], roles: ['n', 'v', 'x', 't', 't', 't', 't'], slots: 6,
    ok: ['Das Paket wird beim Nachbarn abgegeben worden sein'], end: '.', bad: { 'Das Paket wird beim Nachbarn abgegeben geworden sein': 'Ein ge zu viel: Im Passiv heißt es {t:worden}.' },
    why: { mid: 'Am Ende drei Wörter, in dieser Reihenfolge: {t:abgegeben worden sein}.', t_end: 'Am Ende drei Wörter, in dieser Reihenfolge: {t:abgegeben worden sein}.' }, react: 'r05', pic: 'paket' },
  { part: 'order', kind: 'order', src: 'p06', cue: 'Anton steckt die Fahne auf den Freitag. Bau seinen Satz.', tiles: ['Bis Freitag', 'werden', 'wir', 'das Regal', 'aufgebaut', 'haben'], roles: ['x', 'v', 'n', 'x', 't', 't'], first: 0,
    ok: ['Bis Freitag werden wir das Regal aufgebaut haben', 'Wir werden bis Freitag das Regal aufgebaut haben', 'Das Regal werden wir bis Freitag aufgebaut haben'], end: '.',
    bad: { 'Bis Freitag werden wir das Regal haben aufgebaut': 'Zuerst das Partizip, dann haben: {t:aufgebaut haben}.' },
    why: { t_end: 'Ganz am Ende: {t:aufgebaut haben}.', v_2: '{v:werden} steht auf Position 2.', mid: 'Schau auf die Mitte: Wer baut bis Freitag was auf?' }, react: 'r06', pic: 'regal' },
  { part: 'type', kind: 'type', src: 'p07', cue: 'Sag es wie im Alltag, mit Perfekt: „Bis Freitag werden wir alle Lampen aufgehängt haben.“',
    ok: ['Bis Freitag haben wir alle Lampen aufgehängt', 'Wir haben bis Freitag alle Lampen aufgehängt', 'Alle Lampen haben wir bis Freitag aufgehängt'], end: '.',
    chips: ['Bis Freitag', 'haben', 'werden', 'wir', 'alle Lampen', 'aufgehängt'],
    bad: { 'Bis Freitag haben wir alle Lampen aufgehängt haben': 'Im Perfekt steht am Ende nur {t:aufgehängt}.', 'Bis Freitag wir haben alle Lampen aufgehängt': '{v:haben} steht auf Position 2.',
      'Bis Freitag werden wir alle Lampen aufgehängt haben': 'Das ist noch das Futur II. Im Alltag: {v:haben} … {t:aufgehängt}.', 'Bis Freitag hängen wir alle Lampen auf': 'Das ist das Präsens. Gesucht ist das Perfekt: {v:haben} … {t:aufgehängt}.' },
    hint: 'Bis Freitag {v:haben} wir alle Lampen {t:aufgehängt}.', react: 'r07', pic: 'lampen' },
  { part: 'meaning', kind: 'choice', src: 'p08', q: 'Lena: „Sobald ich die Lampe aufgehängt habe, rufe ich dich an.“ Das Perfekt bedeutet hier: ___', options: PERFEKT3, right: 2,
    why: { 0: 'Die Lampe hängt noch nicht: Es geht um später.', 1: 'Keine Regel für immer: Es geht um einmal, später.' }, react: 'r08' },
  { part: 'meaning', kind: 'choice', src: 'p09', q: 'Frau Huber: „Wer seine Kiste ausgepackt hat, bekommt ein Stück Kuchen.“ Das Perfekt bedeutet hier: ___', options: PERFEKT3, right: 1,
    why: { 0: 'Nicht gestern: Das gilt jedes Mal.', 2: 'Nicht nur einmal später: Das gilt immer wieder.' }, react: 'r09' },
  { part: 'order', kind: 'order', src: 'p10', cue: 'Anton, ganz feierlich: „Wir werden erst Pause machen, wenn wir die Küche …“', tiles: ['eingeräumt', 'werden', 'haben'], roles: ['t', 't', 't'],
    ok: ['eingeräumt haben werden'], end: '.', why: { mid: 'Im Nebensatz steht {v:werden} ganz am Ende: {t:eingeräumt haben werden}.' }, react: 'r10', pic: 'rede' },
];

const T = {
  narrator: 'elisa', lines, strips, boards, practice,
  acts: ['Wo bleibt Lena?', 'Aus dem Perfekt wird Futur II', 'Vermuten, was passiert ist', 'Ein Blick zurück aus der Zukunft', 'Perfekt statt Futur II', 'Typische Fehler', 'Eselsbrücke', 'Zusammenfassung', 'Bonus-Tipp', 'So übst du weiter'],
};
const F = film(T);
const out = {
  chapter: 439, level: 'C1', title: 'Lenas Umzug auf dem Zeitband',
  start: { title: 'Lenas Umzug auf dem Zeitband', text: 'Futur II: Vermutungen über Vergangenes – und was bis zu einem Zeitpunkt in der Zukunft fertig ist. Mit Tipps, typischen Fehlern und einem Bonus. Danach hilfst du Lena beim Umzug.' },
  lines, strips, boards,
  parts: {
    choice: 'Tippe die richtige Form an.',
    meaning: 'Was bedeutet das Perfekt hier? Tippe an.',
    order: 'Tippe die Teile in der richtigen Reihenfolge an.',
    type: 'Schreib den Satz.',
  },
  why: {
    form: 'Frag dich: Wie heißt das Perfekt? Geht es um vorhin, jetzt oder später?', type: 'Futur II: {v:werden} auf Position 2, am Ende Partizip und haben oder sein.', caps: 'Fast! Schau auf die großen und kleinen Buchstaben.',
    t_end: 'Am Ende stehen Partizip und haben oder sein.', v_2: '{v:werden} steht auf Position 2.', v_1: 'Das Verb steht auf Position 1.', first: 'Der große Anfangsbuchstabe zeigt den Satzanfang.', mid: 'Anfang und Ende stimmen. Schau noch einmal auf die Mitte.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k439', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
const need = Object.entries(lines).filter(([, l]) => !l.audio).map(([k]) => k);
const chars = Object.values(lines).reduce((n, l) => n + l.text.replace(/\{[a-z]+:([^}]*)\}/g, '$1').length, 0);
console.log(Object.keys(lines).length, 'lines,', F.acts.length, 'acts,', chars, 'characters; to record:', need.join(' ') || 'none');
