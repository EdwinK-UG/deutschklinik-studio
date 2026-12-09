// k99 · Passiv: Formen, Gebrauch und der Handelnde (B2) · LONG, German. "Die Werkstatt der unsichtbaren Hände".
// The lines come from the reviewed script .local/films-b2c1/de/k99.md (readScript); this file adds what the screen
// shows (boards synced to words, strips, the practice texts) and hands everything to the shared staging (staging.mjs),
// which the English, French and Swahili versions use too. Keeps the recordings of lines whose text has not changed.
// Run: node .local/scenes/k99-long/script.mjs → lines.json (format v1, compiled with tools/scene-compile.mjs)
import fs from 'node:fs';
import { film, readScript, STAGING } from './staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';

const here = new URL('.', import.meta.url).pathname;
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const md = fs.readFileSync(here + '../../films-b2c1/de/k99.md', 'utf8');

const lines = {
  ...readScript(md, 'elisa'),
  // the practice's own short lines (not in the script): its start, the reactions to a right answer, its end
  i01: { who: 'anton', text: 'Jetzt bist du dran. Sag mir, was in der Werkstatt gemacht wird. Im Passiv, natürlich.' },
  ok1: { who: 'anton', text: 'Genau so wird es gemacht.' },
  ok2: { who: 'lena', text: 'Stimmt!' },
  ok3: { who: 'huber', text: 'Sehr schön.' },
  fin: { who: 'anton', text: 'Alles erledigt. Danke für deine Hilfe!' },
};
for (const [id, ln] of Object.entries(lines)) {
  const prev = old.lines[id];
  if (prev && prev.text === ln.text && prev.who === ln.who && prev.audio) Object.assign(ln, { audio: prev.audio, hash: prev.hash });
}

const strips = {
  anton: [['Anton', 'n'], ['flickt', 'v'], ['den Reifen', 'a', 'reifen']],
  reifen: [['Der Reifen', 'n', 'reifen'], ['wird', 'v'], ['geflickt', 't']],
  von: [['Der Reifen', 'n', 'reifen'], ['wird', 'v'], ['(von Anton)', 'd', 'von'], ['geflickt', 't']],
  dach: [['Das Dach', 'n'], ['wird', 'v'], ['morgen', 'x'], ['repariert', 't']],
  perf: [['Das Dach', 'n'], ['ist', 'v'], ['im Mai', 'x'], ['repariert', 't', 'rep'], ['worden', 't', 'worden']],
  fut: [['Das Dach', 'n'], ['wird', 'v'], ['bald', 'x'], ['repariert', 't', 'rep'], ['werden', 't', 'werden']],
  // in the bubbles (the characters' example sentences)
  l03: [['Mein altes Fahrrad', 'n'], ['wurde', 'v'], ['letztes Jahr', 'x'], ['gestohlen', 't']],
  a04: [['Das', 'n'], ['wird', 'v'], ['wahrscheinlich erst nächste Woche', 'x'], ['repariert werden', 't']],
  l04: [['In einer besseren Welt', 'x'], ['würde', 'v'], ['der Müll', 'n'], ['jeden Tag', 'x'], ['abgeholt', 't']],
  h02: [['er', 'n'], ['werde', 'v'], ['im Ferienlager gut', 'x'], ['betreut', 't']],
  h03: [['die Kinder', 'n'], ['würden', 'v'], ['dort gut', 'x'], ['betreut', 't']],
  l05: [['Sind', 'v'], ['die', 'n'], ['schon', 'x'], ['geprüft geworden', 't']],
  a06: [['Sobald es fertig ist,', 'x'], ['wirst', 'v'], ['du', 'n'], ['angerufen', 't']],
  l06: [['Dann', 'x'], ['werde', 'v'], ['ich', 'n'], ['dich', 'x'], ['anrufen', 't']],
};

const WANN = 'Wann Passiv?';
const handlung = { pic: 'rauchen', t: 'Die Handlung zählt' }, unbekannt = { pic: 'gestohlen', t: 'Täter unbekannt' }, klar = { pic: 'post', t: 'Täter selbstverständlich' };
const boards = {
  e02: { title: 'Das Passiv', items: [{ chips: [{ t: 'Was passiert? ✓', at: 'was passiert' }, { t: 'Wer tut es? –', at: 'wer es tut' }] }] },
  e03: { title: 'Passiv im Alltag', items: [{ cards: [
    { pic: 'rauchen', t: 'Hier {v:wird} nicht {t:geraucht}.', at: 'Schildern' },
    { pic: 'zeitung', t: 'Die Bürgermeisterin {v:ist} {t:wiedergewählt worden}.', at: 'Nachrichten' },
    { pic: 'paket', t: 'Ihr Paket {v:wird} morgen {t:zugestellt}.', at: 'Lieferdienst' }] }] },
  e04: { items: [{ cards: [{ pic: 'wer', t: 'Wer flickt den Reifen?', at: 'Wer flickt' }] }, { chips: [{ t: 'ohne Person?', at: 'ohne die handelnde' }, { t: 'zurückholen?', at: 'zurück' }] }] },
  e05: { title: 'Aktiv', items: [{ strip: 'anton', steps: [{ at: 'Subjekt', mark: 'Anton', label: 'Subjekt' }, { at: 'Akkusativ', mark: 'reifen', label: 'Objekt · Akkusativ' }] }] },
  e06: { title: 'Passiv', items: [{ morph: [{ t: '{a:den Reifen}', to: '{n:der Reifen}', toAt: 'aus den Reifen', fx: 'flip' }] }, { strip: 'reifen', steps: [{ at: 'wird zum Subjekt', mark: 'reifen', label: 'Subjekt' }] }] },
  e07: { title: 'Der Täter', items: [{ strip: 'von', steps: [{ at: 'wegfallen', mark: 'von', label: 'kann wegfallen' }, { at: 'mit von zurück', mark: 'von', label: 'von + Dativ' }] }] },
  e08: { items: [{ chips: [{ t: 'Passiv = {v:werden} + Partizip II', at: 'immer gleich' }] }, { rows: [
    { c: ['die Kette', '{v:wird} {t:geölt}'], at: 'Die Kette' }, { c: ['die Bremsen', '{v:werden} {t:geprüft}'], at: 'Die Bremsen' }, { c: ['du', '{v:wirst} {t:angerufen}'], at: 'Und du' }] }] },
  e09: { title: WANN, items: [{ cards: [{ ...handlung, at: 'Handlung zählt' }] }] },
  e10: { title: WANN, items: [{ cards: [handlung, { ...unbekannt, at: 'nicht weiß' }] }] },
  e11: { title: WANN, items: [{ cards: [handlung, unbekannt, { ...klar, at: 'jeder weiß' }] }] },
  e12: { title: 'Lieber Aktiv: ich · wir', items: [{ rows: [
    { c: ['✗', 'Dieser Kuchen {v:wurde} {d:von mir} {t:gebacken}.'], at: 'steif' }, { c: ['✓', 'Ich {v:habe} den Kuchen selbst {t:gebacken}.'], at: 'Natürlicher' }] },
    { chips: [{ t: 'Person wichtig → Aktiv', at: 'Person wichtig' }] }] },
  e13: { title: 'Die Passiv-Klammer', items: [{ strip: 'dach', steps: [{ at: 'Position 2', mark: 'wird', label: 'Position 2' }, { at: 'am Ende', mark: 'repariert', label: 'Ende' }, { at: 'Dazwischen', mark: 'morgen', label: 'Mittelfeld' }, { at: 'alles andere', clamp: true }] }] },
  e14: { title: 'Antons Zeitlinie', items: [{ chips: [{ t: 'immer derselbe Satz: Das Dach … {t:repariert}', at: 'demselben Satz' }] }] },
  e15: { title: 'Die Zeiten im Passiv', items: [{ rows: [{ c: ['Präsens', 'Das Dach {v:wird} heute {t:repariert}.'], at: 'Präsens' }, { c: ['Präteritum', 'Das Dach {v:wurde} im Mai {t:repariert}.'], at: 'Präteritum' }] }] },
  e16: { title: 'Perfekt', items: [{ strip: 'perf', steps: [{ at: 'sein', mark: 'ist', label: 'sein, nie haben' }, { at: 'Ende steht worden', mark: 'worden', label: 'worden' }] }] },
  e17: { title: 'worden oder geworden?', items: [{ morph: [{ t: '{e:ge}worden', to: 'worden', toAt: 'ohne ge', fx: 'shave' }] }, { cards: [
    { pic: 'vertrag', t: 'Passiv: Der Vertrag {v:ist} {t:unterschrieben} {e:worden}.', at: 'Der Vertrag' }, { pic: 'aerztin', t: 'werden allein: Sie {v:ist} Ärztin {e:geworden}.', at: 'Ärztin' }] }] },
  e18: { title: 'Futur I', items: [{ strip: 'fut', steps: [{ at: 'vorne', mark: 'wird', label: 'Zukunft' }, { at: 'hinten', mark: 'werden', label: 'Passiv' }] }] },
  e19: { items: [{ chips: [{ t: 'Vermutung: wahrscheinlich · bestimmt', at: 'Vermutung' }] }] },
  e20: { title: 'Konjunktiv II im Passiv', items: [{ rows: [{ c: ['Wunsch', '{v:würde} + Partizip II'], at: 'Wünsche' }, { c: ['gesprochen auch', '{v:würde} … {t:abgeholt werden}'], at: 'Beim Sprechen' }] }] },
  e21: { title: 'Indirekte Rede', items: [{ rows: [{ c: ['Konjunktiv I', '{v:werde} + Partizip II'], at: 'Konjunktiv I' }] }, { chips: [{ t: 'Er sagt, er {v:werde} gut {t:betreut}.', at: 'werde und' }] }] },
  e22: { title: 'Konjunktiv I von werden', items: [{ chips: [{ t: 'du {e:werdest}', at: 'du werdest' }, { t: 'er · sie · es {e:werde}', at: 'er werde' }] },
    { morph: [['ich werde', 'ich {v:würde}'], ['wir werden', 'wir {v:würden}'], ['ihr werdet', 'ihr {v:würdet}'], ['sie werden', 'sie {v:würden}']].map(([t, to]) => ({ t, at: 'allen anderen', twin: '= Indikativ', twinAt: 'genauso', to, toAt: 'würde-Form', fx: 'stamp', stamp: 'gleich!' })) }] },
  e23: { title: 'Von wem? Wodurch? Womit?', items: [{ drawers: [{ t: 'von', c: 'd', at: 'von,' }, { t: 'durch', c: 'a', at: 'durch und' }, { t: 'mit', c: 'd', at: 'und mit' }] }] },
  e24: { items: [{ drawers: [
    { t: 'von', c: 'd', open: 'Personen', items: ['+ Dativ: Personen, Institutionen', { t: '{d:von unserer Nachbarin}', at: 'von unserer' }, { t: '{d:vom Stadtrat}', at: 'vom Stadtrat' }] },
    { t: 'durch', c: 'a' },
    { t: 'mit', c: 'd', open: 'Werkzeuge', items: ['+ Dativ: Werkzeuge, Hilfsmittel', { t: '{d:mit einem Bohrer}', at: 'mit einem Bohrer' }, { t: '{d:mit einer App}', at: 'mit einer App' }] }] },
    { chips: [{ t: 'Das Loch {v:wird} {d:von Anton} {d:mit einem Bohrer} {t:gebohrt}.', at: 'Das Loch' }] }] },
  e25: { items: [{ drawers: [{ t: 'von', c: 'd' },
    { t: 'durch', c: 'a', open: 'Ursachen', items: ['+ Akkusativ: Ursachen, Vorgänge, Vermittler', { t: '{a:durch die Bauarbeiten}', at: 'durch die Bauarbeiten' }, { t: '{a:durch einen Kurier}', at: 'durch einen Kurier' }] },
    { t: 'mit', c: 'd' }] },
    { cards: [{ pic: 'stromausfall', t: 'Der Stromausfall {v:wurde} {a:durch die Bauarbeiten} {t:verursacht}.', at: 'Der Stromausfall' }, { pic: 'kurier', t: 'Die Ersatzteile {v:werden} {a:durch einen Kurier} {t:geliefert}.', at: 'Die Ersatzteile' }] }] },
  e26: { title: 'Kombiniert', items: [{ chips: [{ t: 'Die Mieter {v:wurden} {d:von der Verwaltung} {a:durch einen Aushang} über die Bauarbeiten {t:informiert}.', at: 'Die Mieter' }] },
    { rows: [{ c: ['{d:von der Verwaltung}', 'von wem?'], at: 'von der Verwaltung' }, { c: ['{a:durch einen Aushang}', 'wodurch?'], at: 'durch einen Aushang' }] },
    { cards: [{ pic: 'aushang', t: 'Aushang = ein Zettel an der Tür', at: 'Zettel' }] }] },
  e27: { title: 'Zwei Klassiker', items: [{ rows: [
    { c: ['✗', 'geprüft {e:geworden}'], at: 'Geworden statt' }, { c: ['✓', 'geprüft {e:worden}'], at: 'gerade gehört' },
    { c: ['✗', 'Der Tisch {e:hat} gedeckt worden.'], at: 'Tisch hat' }, { c: ['✓', 'Der Tisch {v:ist} {t:gedeckt worden}.'], at: 'Nein' }] }] },
  e28: { title: 'Hör genau hin', items: [{ cards: [
    { pic: 'angerufen', t: 'Du {v:wirst} {t:angerufen}.\n= Passiv: Jemand ruft dich an.', at: 'Jemand ruft' }, { pic: 'anrufen', t: 'Ich {v:werde} dich {t:anrufen}.\n= Futur: Ich rufe an.', at: 'Ich rufe selbst' }] }] },
  e29: { title: 'Zum Merken', items: [{ morph: [{ t: '{e:ge}worden', to: 'worden', toAt: 'hobelt', fx: 'shave' }] },
    { drawers: [{ t: 'Von wem?', c: 'd', at: 'Von wem', open: 'Person', items: ['Person'] }, { t: 'Wodurch?', c: 'a', at: 'Wodurch', open: 'Ursache', items: ['Ursache'] }, { t: 'Womit?', c: 'd', at: 'Womit', open: 'Werkzeug', items: ['Werkzeug'] }] }] },
  e30: { title: 'Zusammenfassung', items: [{ rows: [
    { c: ['1', 'Die Handlung zählt: Objekt → Subjekt · Täter mit {d:von} oder weg · ich / wir: lieber Aktiv'], at: 'Erstens' },
    { c: ['2', '{v:werden} … Partizip II · Perfekt: {v:ist} … {t:worden}'], at: 'Zweitens' },
    { c: ['3', '{v:würde} … Partizip II · indirekt: {v:werde} … Partizip II'], at: 'Drittens' },
    { c: ['4', '{d:von} Person · {a:durch} Ursache · {d:mit} Werkzeug'], at: 'viertens' }] }] },
  e31: { title: 'Bonus-Tipp: Schlagzeilen', items: [{ cards: [{ pic: 'zeitung', t: 'Bürgermeisterin wiedergewählt', at: 'Schlagzeilen' }] },
    { morph: [{ t: 'Bürgermeisterin wiedergewählt', to: '{e:Die} Bürgermeisterin {e:ist} wiedergewählt {e:worden}.', at: 'Bürgermeisterin wiedergewählt', toAt: 'heißt', fx: 'grow' }] }] },
  e32: { title: 'So übst du weiter', items: [{ chips: [{ t: 'Üben', at: 'Bei Üben' }, { t: 'Neu', at: 'Mit Neu' }, { t: 'Sprechen', at: 'unter Sprechen' }] },
    { chips: [{ t: 'Lass nur, die Kisten {v:sind} schon {t:gepackt worden}.', at: 'Lass nur' }] }] },
  e33: { items: [{ chips: [{ t: '▶ Mitspielen', at: 'Mitspielen' }] }] },
};

// Mitspielen: the script's ten items (src = the script's id; react = the reaction line spoken after a wrong answer)
const practice = [
  { part: 'choice', kind: 'choice', src: 'p01', q: 'Lenas Fahrrad: „Die Bremsen ___ gerade geprüft.“', options: ['wird', 'werden', 'werdet'], right: 1,
    why: { 0: 'Die Bremsen: Plural. Also {v:werden}.', 2: '{e:werdet} passt nur zu ihr.' }, react: 'r01' },
  { part: 'choice', kind: 'choice', src: 'p02', q: 'Anton verspricht Lena: „Du wirst nach der Reparatur ___.“', options: ['anrufen', 'angerufen'], right: 1,
    why: { 0: '{v:werden} + Infinitiv ist Futur: Dann rufst du selbst an.' }, react: 'r02', pic: 'angerufen' },
  { part: 'type', kind: 'type', src: 'p03', cue: 'Vorher – nachher: „Die Gitarre klang schief. Jetzt klingt sie sauber.“ Was wurde gemacht? (stimmen · Präteritum)',
    ok: ['Die Gitarre wurde gestimmt', 'Sie wurde gestimmt'], end: '.', chips: ['Die Gitarre', 'wurde', 'wird', 'ist', 'gestimmt', 'worden'],
    bad: { 'Die Gitarre wird gestimmt': 'Das ist Präsens. Gefragt ist Präteritum: {v:wurde}.', 'Die Gitarre ist gestimmt worden': 'Das ist Perfekt. Gefragt ist Präteritum: {v:wurde} … {t:gestimmt}.',
      'Die Gitarre wurde gestimmt worden': 'Im Präteritum kein worden: {v:wurde} … {t:gestimmt}.', 'Die Gitarre wurde stimmt': 'Am Ende steht das Partizip II: {t:gestimmt}.' },
    hint: 'Die Gitarre + {v:wurde} + {t:gestimmt}.', react: 'r03', pic: 'gitarre' },
  { part: 'choice', kind: 'choice', src: 'p04', q: '„Die Kette ist schon ___.“', options: ['geölt geworden', 'geölt worden', 'geölt werden'], right: 1,
    why: { 0: 'Im Passiv-Perfekt ohne ge: {e:worden}.', 2: 'Nach {v:ist} steht im Perfekt {e:worden}, nicht werden.' }, react: 'r04' },
  { part: 'type', kind: 'type', src: 'p05', cue: 'Frau Huber bereitet ein Fest vor. Lena fragt: „Soll ich die Kerzen anzünden?“ Antworte im Passiv Perfekt mit „Lass nur, …“ und schon.', pre: 'Lass nur,',
    ok: ['die Kerzen sind schon angezündet worden', 'sie sind schon angezündet worden', 'die sind schon angezündet worden',
      'Lass nur, die Kerzen sind schon angezündet worden', 'Lass nur, sie sind schon angezündet worden', 'Lass nur, die sind schon angezündet worden'],
    end: '.', chips: ['die Kerzen', 'sind', 'haben', 'schon', 'angezündet', 'worden', 'geworden'],
    bad: { 'die Kerzen sind schon angezündet geworden': 'Im Passiv-Perfekt heißt es {e:worden}, ohne ge.', 'die Kerzen haben schon angezündet worden': 'Das Passiv-Perfekt geht mit sein: {v:sind} … {t:worden}.',
      'die Kerzen wurden schon angezündet': 'Das ist Präteritum. Gefragt ist das Perfekt: {v:sind} … {t:angezündet worden}.', 'die Kerzen sind schon angezündet': 'Im Passiv-Perfekt fehlt noch {e:worden} am Ende.' },
    hint: 'die Kerzen + {v:sind} + schon + {t:angezündet worden}.', react: 'r05', pic: 'kerzen' },
  { part: 'choice', kind: 'choice', src: 'p06', q: 'Frau Huber fragt: „Wird das Dach bis Freitag repariert?“ Anton vermutet – im Futur I: „Ja, es wird bestimmt bis Freitag ___.“',
    options: ['repariert', 'repariert werden', 'repariert worden'], right: 1,
    why: { 0: 'Gefragt ist Futur I: vorne {v:wird}, hinten {t:repariert werden}.', 2: '{e:worden} gehört zum Perfekt. Im Futur I: {t:repariert werden}.' }, react: 'r06', pic: 'dach' },
  { part: 'choice', kind: 'choice', src: 'p07', q: 'Ein Fußball fliegt durchs Werkstattfenster. „Das Fenster ist ___ zerbrochen worden.“', options: ['von einem Fußball', 'durch einen Fußball', 'mit einem Fußball'], right: 1,
    why: { 0: '{d:von} steht für Personen. Der Ball ist keine Person.', 2: '{d:mit} steht für Werkzeuge. Niemand hat den Ball als Werkzeug benutzt.' }, react: 'r07', pic: 'scheibe' },
  { part: 'order', kind: 'order', src: 'p08', tiles: ['mit einem Bohrer', 'gebohrt', 'Das Loch', 'von Anton', 'wurde'], roles: ['d', 't', 'n', 'd', 'v'], first: 2,
    ok: ['Das Loch wurde von Anton mit einem Bohrer gebohrt', 'Das Loch wurde mit einem Bohrer von Anton gebohrt'], end: '.', react: 'r08', pic: 'bohren' },
  { part: 'choice', kind: 'choice', src: 'p09', q: 'Lena träumt: „In einer besseren Welt ___ Fahrräder nie gestohlen.“', options: ['würden', 'wurden', 'werden'], right: 0,
    why: { 1: '{e:wurden} ist Vergangenheit. Für einen Traum: {v:würden}.', 2: '{e:werden} ist die Wirklichkeit. Für einen Traum: {v:würden}.' }, react: 'r09' },
  { part: 'choice', kind: 'choice', src: 'p10', q: 'Frau Huber gibt Antons Worte in indirekter Rede wieder, im Konjunktiv I: „Anton sagt, der Reifen ___ heute noch geflickt, und die Bremsen ___ auch geprüft.“',
    options: ['werde … würden', 'wird … werden', 'werde … werden'], right: 0,
    why: { 1: '{e:wird} und {e:werden} sind die normalen Formen. Indirekte Rede: der Reifen {v:werde}.', 2: 'die Bremsen {e:werden} sieht aus wie die normale Form. Darum: {v:würden}.' }, react: 'r10' },
];

const T = {
  narrator: 'elisa', lines, strips, boards, practice, tape: ['Mai', 'heute', 'bald'],
  acts: ['Die unsichtbaren Hände', 'Wer handelt?', 'Wann Passiv?', 'Klammer und Zeiten', 'Konjunktiv im Passiv', 'Von wem? Wodurch? Womit?', 'Typische Fehler', 'Eselsbrücke', 'Zusammenfassung', 'Bonus-Tipp', 'So übst du weiter'],
};
const F = film(T);
const out = {
  chapter: 99, level: 'B2', title: 'Die Werkstatt der unsichtbaren Hände',
  start: { title: 'Die Werkstatt der unsichtbaren Hände', text: 'Passiv: Wer tut etwas – und wann ist das egal? Formen, Gebrauch und der Handelnde, mit Tipps, typischen Fehlern und einem Bonus. Danach lässt du die unsichtbaren Hände arbeiten.' },
  lines, strips, boards,
  signs: { geraucht: 'Hier {v:wird} nicht {t:geraucht}.' },
  cards: { merkTitle: 'Merksatz', merk: 'Passiv = {v:werden} + Partizip II · Perfekt: {v:ist} … {t:worden}' },
  parts: {
    choice: 'Tippe die richtige Form an.',
    type: 'Schreib den Satz im Passiv.',
    order: 'Tippe die Teile in der richtigen Reihenfolge an: die Form von werden auf Position 2, das Partizip ans Ende.',
  },
  why: {
    form: 'Schau auf das Subjekt und auf die Zeit.', type: 'Passiv: eine Form von werden und das Partizip II am Ende.', caps: 'Fast! Schau auf die großen und kleinen Buchstaben.',
    t_end: 'Das Partizip steht am Ende.', v_2: 'Die Form von werden steht auf Position 2.', first: 'Der große Anfangsbuchstabe zeigt den Satzanfang.', mid: 'Anfang und Ende stimmen. Schau noch einmal auf die Mitte.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k99', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
const need = Object.entries(lines).filter(([, l]) => !l.audio).map(([k]) => k);
const chars = Object.values(lines).reduce((n, l) => n + l.text.replace(/\{[a-z]+:([^}]*)\}/g, '$1').length, 0);
console.log(Object.keys(lines).length, 'lines,', F.acts.length, 'acts,', chars, 'characters; to record:', need.join(' ') || 'none');
