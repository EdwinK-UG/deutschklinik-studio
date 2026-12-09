// k482 · Nominalstil: Verben werden zu Nomen (C1) · LONG, German. "Die Spalte ist zu schmal" (the newsroom of the
// Stadtanzeiger). The lines come from the reviewed script .local/films-b2c1/de/k482.md (readScript); this file adds what
// the screen shows (boards synced to words, the practice texts) and hands everything to the shared staging
// (staging.mjs), which an English version (k482-en-long/script.mjs) can use the same way with its own text pack.
// Keeps the recordings of lines whose text has not changed.
// Run: node .local/scenes/k482-long/script.mjs → lines.json (format v1, compiled with tools/scene-compile.mjs)
import fs from 'node:fs';
import { film, readScript, STAGING } from './staging.mjs';
// the German words on the props and the screen come from staging.mjs (WORDS): every version shows them
import { compileScene, staging } from '../../../tools/scene-compile.mjs';

const here = new URL('.', import.meta.url).pathname;
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const md = fs.readFileSync(here + '../../films-b2c1/de/k482.md', 'utf8');

const lines = {
  ...readScript(md, 'elisa'),
  // the practice's own short lines (not in the script): its start, the reactions to a right answer, its end
  i01: { who: 'adler', text: 'Halb sechs, und die Spalte ist noch leer. Zehn Meldungen, alle zu breit. Hilfst du Lena?' },
  ok1: { who: 'adler', text: 'Passt in die Spalte!' },
  ok2: { who: 'lena', text: 'Klick! Drin.' },
  ok3: { who: 'adler', text: 'Genau so.' },
  fin: { who: 'adler', text: 'Achtzehn Uhr, Druck! Hier, Lena: dein erstes Exemplar. Danke fürs Mitspielen!' },
};
for (const [id, ln] of Object.entries(lines)) {
  const prev = old.lines[id];
  if (prev && prev.text === ln.text && prev.who === ln.who && prev.audio) Object.assign(ln, { audio: prev.audio, hash: prev.hash });
}

const strips = {};
const boards = {
  e02: { title: 'Heute: Nominalstil', items: [{ morph: [{ t: 'Die Stadt {v:saniert} die Brücke.', at: 'Aus dem Verb', to: 'die {e:Sanierung} {g:der Brücke} {a:durch die Stadt}', toAt: 'die Sanierung', fx: 'fold' }] },
    { chips: [{ t: 'Satz → Satzteil', at: 'Satzteil' }, { t: '= Nominalstil', at: 'Nominalstil' }] }] },
  e03: { title: 'Wo du ihn liest', items: [{ cards: [
    { pic: 'zeitung', t: 'Nach Abschluss der Bauarbeiten …', at: 'Zeitungsmeldungen' },
    { pic: 'fachbuch', t: 'Wegen der starken Erwärmung der Meere kommt es zu häufigeren Stürmen.', at: 'Fachtexten' },
    { pic: 'amtsbrief', t: 'die Pflicht, sich anzumelden', at: 'vom Amt' }] }, { chips: [{ t: 'viel Information auf wenig Platz', at: 'wenig Platz' }] }] },
  e04: { title: 'Eine Frage', items: [{ chips: [{ t: 'die Sanierung der Brücke durch die Stadt' }] }, { chips: [{ t: 'Wer hat saniert?', at: 'wer was' }, { t: 'Was wurde saniert?', at: 'gemacht' }] }] },
  e05: { title: 'Schritt 1: das Verb', items: [{ drawers: [{ t: '-ung', open: 'Endung ung', items: [{ t: 'sanieren → die {e:Sanierung}', at: 'Sanierung' }] }, { t: 'Infinitiv' }, { t: 'ohne Endung' }] }] },
  e06: { title: 'Schritt 1: das Verb', items: [{ drawers: [{ t: 'Infinitiv', open: 'Infinitiv', items: [{ t: 'fahren → das {e:F}ahren', at: 'fahren' }] },
    { t: 'ohne Endung', open: 'keine Endung', items: [{ t: 'abfahren → die {e:Abfahrt}', at: 'Abfahrt' }, { t: 'ausbrechen → der {e:Ausbruch}', at: 'Ausbruch' }] }] }] },
  e07: { title: 'Der Satz schrumpft', items: [{ morph: [{ t: 'Die Meere erwärmen sich stark.', at: 'schrumpft', to: 'die {e:starke} {e:Erwärmung} {g:der Meere}', toAt: 'Nominalgruppe', fx: 'fold' }] },
    { chips: [{ t: 'Nominalgruppe = ein Nomen mit allem, was dazugehört', at: 'mit allem' }] }] },
  e08: { title: 'Viel in einem Satz', items: [{ chips: [{ t: 'die {e:starke} {e:Erwärmung} {g:der Meere}' }] }, { rows: [{ c: ['{e:Wegen} der starken Erwärmung der Meere kommt es zu häufigeren Stürmen.'], at: 'Wegen' }] }] },
  e09: { title: 'Schritt 2: Wer macht was?', items: [{ chips: [{ t: '{n:Subjekt}', at: 'Subjekt' }, { t: '{a:Objekt}', at: 'Objekt' }] }, { chips: [{ t: 'kein Akkusativobjekt: Subjekt → {g:Genitiv}', at: 'zum Genitiv' }] }] },
  e10: { title: 'Subjekt → Genitiv', items: [{ rows: [{ c: ['Der Vulkan bricht aus.', '→ der Ausbruch {g:des Vulkans}'] }, { c: ['Die Kinder erholen {e:sich}.', '→ die Erholung {g:der Kinder}'], at: 'Wort sich' }] }] },
  e11: { title: 'Objekt → Genitiv', items: [{ rows: [{ c: ['Sie analysiert {a:die Daten}.', '→ die Analyse {g:der Daten}'], at: 'Akkusativobjekt' }] }] },
  e12: { title: 'Subjekt und Objekt', items: [{ chips: [{ t: 'Objekt → {g:Genitiv}', at: 'bekommt das Objekt' }, { t: 'wer handelt → {a:durch + Akkusativ}', at: 'wer handelt' }] },
    { chips: [{ t: 'der Test {g:des Impfstoffs} {a:durch das Labor}', at: 'Akkusativ' }] }] },
  e13: { title: 'Passiv: aus von wird durch', items: [{ morph: [{ t: '{d:vom Land}', to: '{a:durch das Land}', toAt: 'Aus von wird durch', fx: 'flip' }] }, { chips: [{ t: 'die Sanierung der Brücke {a:durch das Land}', at: 'die Sanierung' }] }] },
  e14: { title: 'Kein Artikel? Dann von.', items: [{ chips: [{ t: 'Die Stadt baut Wohnungen.', at: 'Die Stadt baut' }, { t: 'der Bau {d:von Wohnungen} durch die Stadt', at: 'Also' }] }, { chips: [{ t: '{d:von + Dativ}', at: 'Dann hilft von' }] }] },
  e15: { title: 'Manche Nomen wollen eine Präposition', items: [{ chips: [{ t: 'Die Presse kritisiert den Plan.', at: 'Die Presse' }, { t: 'die Kritik der Presse {d:an} dem Plan', at: 'die Kritik' }] }] },
  e16: { title: 'Präposition bleibt · Pronomen → Possessivartikel', items: [{ rows: [
    { c: ['Er wartet auf die Antwort.', '→ das Warten {e:auf die Antwort}'], at: 'Er wartet' }, { c: ['Sie wartet auf die Antwort.', '→ {e:ihr} Warten auf die Antwort'], at: 'Sie wartet' }] },
    { chips: [{ t: 'ich → {e:mein} · er → {e:sein} · sie → {e:ihr}', at: 'Possessivartikel' }] }] },
  e17: { title: 'Vorsicht, mehrdeutig', items: [{ chips: [{ t: 'das Porträt {g:der Malerin}' }] }, { cards: [{ pic: 'malerin', t: 'Sie hat gemalt?', at: 'alte Subjekt' }, { pic: 'portraet', t: 'Sie ist zu sehen?', at: 'alte Objekt' }] },
    { chips: [{ t: 'die Befragung {g:der Lehrerin}: Hat sie gefragt? Wurde sie befragt?', at: 'Kontext' }, { t: '{a:durch} = wer handelt', at: 'mit durch' }] }] },
  e18: { title: 'Schritt 3: Adverb → Adjektiv mit Endung', items: [{ rows: [{ c: ['Er antwortete höflich.', '→ seine {e:höfliche} Antwort'], at: 'höflich' }] }] },
  e19: { title: 'Adverb → Adjektiv mit Endung', items: [{ rows: [
    { c: ['höflich', 'seine {e:höfliche} Antwort'] },
    { c: ['gestern · heute · morgen', '{e:gestrig-} · {e:heutig-} · {e:morgig-}'], at: 'Wörtern für die Zeit' },
    { c: ['gestern gekündigt', 'ihre {e:gestrige} Kündigung'], at: 'gekündigt' },
    { c: ['oft', '{e:häufig-}: seine häufigen Fragen'], at: 'oft wird' }] }] },
  e20: { title: 'nicht und kaum', items: [{ chips: [{ t: '{e:nicht} · {e:kein} · {e:kaum}', at: 'nicht oder kaum' }, { t: 'nicht weglassen!', at: 'verloren' }] }, { chips: [{ t: 'vor einem Nomen: kein Platz', at: 'keinen Platz' }] }] },
  e21: { title: 'Verneinung im Nominalstil', items: [{ rows: [
    { c: ['nicht · kein', '{e:fehlend-} · {e:mangelnd-} · {e:das Fehlen} · {e:der Mangel an}: der Mangel an Personal'], at: 'nicht oder kein' },
    { c: ['kaum', '{e:gering-}: das geringe Interesse'], at: 'Kaum' },
    { c: ['zu wenig', '{e:unzureichend-}: die unzureichende Planung'], at: 'zu wenig' }] }] },
  e22: { title: 'Schritt 4: Nebensatz → Präpositionalgruppe', items: [{ chips: [{ t: 'wenn · weil · bevor · obwohl', at: 'wenn oder weil' }, { t: 'Konnektor → {e:Präposition}', at: 'eine Präposition' }] }] },
  e23: { title: 'Konnektor → Präposition', items: [{ rows: [
    { c: ['wenn → {e:bei}', 'beim Fallen des Vorhangs'], at: 'Wenn der Vorhang' }, { c: ['weil → {e:wegen}', 'wegen des Zugausfalls'], at: 'Weil' },
    { c: ['bevor → {e:vor}', 'vor Beginn der Saison'], at: 'Bevor' }, { c: ['obwohl → {e:trotz}', 'trotz des Regens'], at: 'obwohl' }] }] },
  e24: { title: 'Modalverb → Nomen + , zu …', items: [{ chips: [{ t: 'das {e:Verbot}, hier zu angeln', at: 'passende Nomen' }, { t: 'Komma + Infinitiv mit zu', at: 'Komma' }] }] },
  e25: { title: 'Modalverb → Nomen + , zu …', items: [{ rows: [
    { c: ['müssen', '{e:Pflicht}, Zwang: die Pflicht, sich anzumelden'], at: 'Müssen' },
    { c: ['wollen / möchten', '{e:Absicht}, Plan, Wunsch, Wille: seine Absicht, umzuziehen'], at: 'Wollen' },
    { c: ['können', '{e:Fähigkeit}, Möglichkeit, Kenntnis, Berechtigung: ihre Fähigkeit, zu tauchen'], at: 'Können' },
    { c: ['dürfen', '{e:Erlaubnis}, Berechtigung, Möglichkeit'], at: 'dürfen wird' },
    { c: ['nicht dürfen', 'das {e:Verbot}: das Verbot, hier zu angeln'], at: 'nicht dürfen' }] }] },
  e26: { title: 'durch, nicht von', items: [{ morph: [{ t: '✗ die Rettung der Katze {d:von der Feuerwehr}', at: 'Fast', to: '✓ die Rettung der Katze {a:durch die Feuerwehr}', toAt: 'durch die Feuerwehr', fx: 'flip' }] }] },
  e27: { title: 'Ein nicht zu viel', items: [{ morph: [{ t: '✗ das Verbot, hier {e:nicht} zu grillen', at: 'zu viel', to: '✓ das {e:Verbot}, hier zu grillen', toAt: 'Also', fx: 'cork' }] }, { chips: [{ t: 'Verbot = schon Nein', at: 'Nein' }] }] },
  e28: { title: 'Das Adjektiv braucht eine Endung', items: [{ morph: [{ t: '✗ ihre gestern Ankunft', at: 'Nicht:', to: '✓ ihre {e:gestrige} Ankunft', toAt: 'Sondern', fx: 'flip' }] }] },
  e29: { title: 'Nicht jedes Verb hat -ung', items: [{ rows: [
    { c: ['✗ die Senkung des Schiffs', '✓ das {e:Sinken} des Schiffs'], at: 'Schiff sinkt' }, { c: ['senken', 'jemand macht etwas niedriger: die Senkung der Kosten'], at: 'niedriger' }] }] },
  e30: { title: 'Eselsbrücke', items: [{ chips: [{ t: 'Artikel · Possessivartikel · Adjektiv', at: 'Davor' }, { t: '{e:NOMEN}', at: 'in der Mitte' }, { t: 'Genitiv · durch … · Präposition …', at: 'Dahinter' }] }] },
  e31: { title: 'Nichts bleibt, wie es war', items: [{ chips: [{ t: 'sie → {e:ihre}', at: 'ein Pronomen' }, { t: 'ausführlich → ausführlich{e:e}', at: 'Ein Adverb' },
    { t: 'erklärte → Erkl{e:ärung}', at: 'dieser Plätze' }, { t: 'die Regeln → {g:der Regeln}', at: 'dieser Plätze' }] }] },
  e32: { title: 'Zusammenfassung', items: [{ rows: [
    { c: ['1', 'Verb → {e:Nomen} · Satz → Nominalgruppe'], at: 'Erstens' },
    { c: ['2', 'Subjekt / Objekt → {g:Genitiv} · wer handelt → {a:durch}'], at: 'Zweitens' },
    { c: ['3', 'sie → {e:ihr} · höflich → {e:höfliche} · nicht → {e:fehlende}'], at: 'Drittens' },
    { c: ['4', 'weil → {e:wegen} · muss → {e:die Pflicht}, … zu'], at: 'viertens' }] }] },
  e33: { title: 'Bonus-Tipp', items: [{ chips: [{ t: 'zu schwer? Pack ihn aus: Nomen → Verben', at: 'pack ihn aus' }] }, { rows: [
    { c: ['Nominalstil', 'lesen: Berichte, Briefe vom Amt'], at: 'vom Amt' }, { c: ['Verbalstil', 'sprechen, Nachrichten an Freunde'], at: 'Freunden' }] }] },
  e34: { title: 'So übst du weiter', items: [{ chips: [{ t: 'Üben · Prüfen', at: 'Üben' }, { t: 'Wörterbuch · Als Karte lernen', at: 'Wörterbuch' }] }] },
  e35: { items: [{ chips: [{ t: '▶ Mitspielen', at: 'Mitspielen' }] }] },
};

// Mitspielen: the script's ten items (src = the script's id; react = the reaction line spoken after a wrong answer)
const cap = (s) => [s, s.charAt(0).toUpperCase() + s.slice(1)];
const practice = [
  { part: 'choice', kind: 'choice', src: 'p01', q: 'Meldung: „Das Schiff sinkt.“ ___', options: ['die Senkung des Schiffs', 'das Sinken des Schiffs', 'das Sinken das Schiff'], right: 1,
    why: { 0: 'Senkung kommt von senken: Da macht jemand etwas niedriger. Das Schiff sinkt von allein: das {e:Sinken}.', 2: 'Das Schiff wird Genitiv: {g:des Schiffs}.' }, react: 'r01', pic: 'schiff' },
  { part: 'type', kind: 'type', src: 'p02', cue: 'Meldung: „Der Vulkan bricht aus.“ Schreib die Nominalgruppe mit Artikel.', ok: cap('der Ausbruch des Vulkans'), end: '',
    chips: ['der', 'Ausbruch', 'des Vulkans', 'von dem Vulkan'],
    bad: { 'der Ausbruch von dem Vulkan': 'Kein Akkusativobjekt: Das Subjekt wird Genitiv, {g:des Vulkans}.', 'der Ausbruch vom Vulkan': 'Kein Akkusativobjekt: Das Subjekt wird Genitiv, {g:des Vulkans}.',
      'der Ausbruch der Vulkan': 'Hier braucht es den Genitiv: {g:des Vulkans}.', 'der Ausbruch des Vulkan': 'Im Genitiv bekommt Vulkan ein s: {g:des Vulkans}.', 'die Ausbruch des Vulkans': 'Ausbruch ist maskulin: {e:der} Ausbruch.' },
    hint: 'der {e:Ausbruch} {g:des Vulkans}', react: 'r02', pic: 'vulkan' },
  { part: 'act', kind: 'choice', src: 'p03', q: 'Meldung: „Die Feuerwehr rettet die Katze.“ ___', options: ['die Rettung der Feuerwehr durch die Katze', 'die Rettung der Katze durch die Feuerwehr'], right: 1,
    why: { 0: 'Gerettet wird die Katze: Das Objekt wird Genitiv. Wer handelt, kommt mit {a:durch}.' }, react: 'r03', pic: 'katzerettung' },
  { part: 'gap', kind: 'choice', src: 'p04', q: 'Meldung: „Der Gutachter prüft den Antrag.“ Nominalgruppe: „die Prüfung des Antrags durch ___ Gutachter“', options: ['den', 'dem', 'des'], right: 0, end: '',
    why: { 1: 'Nach {a:durch} steht immer der Akkusativ: {a:den} Gutachter.', 2: 'Der Genitiv ist schon da: des Antrags. Nach {a:durch} kommt der Akkusativ.' }, react: 'r04', pic: 'vertrag' },
  { part: 'type', kind: 'type', src: 'p05', cue: 'Meldung: „Er entschuldigt sich für den Fehler.“ Schreib die Nominalgruppe.', ok: cap('seine Entschuldigung für den Fehler'), end: '',
    chips: ['seine', 'die', 'Entschuldigung', 'sich', 'für den Fehler', 'des Fehlers'],
    bad: { 'die Entschuldigung für den Fehler': 'Aus dem Pronomen er wird ein Possessivartikel: {e:seine}.', 'seine Entschuldigung des Fehlers': 'Die Präposition {e:für} bleibt einfach stehen.',
      'sein Entschuldigung für den Fehler': 'Entschuldigung ist feminin: {e:seine} Entschuldigung.', 'seine Entschuldigung sich für den Fehler': 'Das Wort sich fällt weg.',
      'ihre Entschuldigung für den Fehler': 'Er entschuldigt sich: Aus er wird {e:sein}.' },
    hint: '{e:seine} Entschuldigung für den Fehler', react: 'r05', pic: 'entschuldigung' },
  { part: 'type', kind: 'type', src: 'p06', cue: 'Meldung über die Bürgermeisterin: „Sie kam gestern an.“ Schreib die Nominalgruppe.', ok: cap('ihre gestrige Ankunft'), end: '',
    chips: ['ihre', 'seine', 'gestern', 'gestrige', 'Ankunft'],
    bad: { 'ihre gestern Ankunft': 'gestern kann nicht vor einem Nomen stehen. Daraus wird {e:gestrige}.', 'die gestrige Ankunft': 'Aus sie wird ein Possessivartikel: {e:ihre}.',
      'ihre gestrig Ankunft': 'Das Adjektiv braucht eine Endung: gestrig{e:e}.', 'seine gestrige Ankunft': 'Sie kam an: Aus sie wird {e:ihre}.' },
    hint: 'ihre {e:gestrige} Ankunft', react: 'r06', pic: 'ankommen' },
  { part: 'choice', kind: 'choice', src: 'p07', q: 'Meldung: „Die Gäste waren kaum interessiert.“ ___', options: ['das kaum Interesse der Gäste', 'das Interesse der Gäste', 'das geringe Interesse der Gäste'], right: 2,
    why: { 0: 'kaum passt nicht vor ein Nomen. Kaum wird {e:gering}.', 1: 'Ohne kaum waren die Gäste plötzlich begeistert! Kaum wird {e:gering}.' }, react: 'r07', pic: 'gaehnen' },
  { part: 'order', kind: 'order', src: 'p08', cue: 'Mach aus dem Nebensatz eine Präpositionalgruppe: „Weil die Gewerkschaft streikt, fallen viele Züge aus.“ Eine Kachel bleibt übrig.',
    tiles: ['Wegen', 'des Streiks', 'der Gewerkschaft', 'fallen', 'viele Züge', 'aus', 'Weil'], roles: ['x', 'x', 'x', 'x', 'x', 't', 'x'], slots: 6, first: 0,
    ok: ['Wegen des Streiks der Gewerkschaft fallen viele Züge aus'], end: '.',
    bad: { 'Weil des Streiks der Gewerkschaft fallen viele Züge aus': 'weil ist ein Konnektor. Die Präposition heißt {e:wegen}.' },
    why: { first: 'Zuerst die Präposition: {e:Wegen} …', mid: 'Nach wegen der Genitiv: {g:des Streiks} {g:der Gewerkschaft}. Dann das Verb: fallen.', t_end: 'aus steht ganz am Ende.' }, react: 'r08', pic: 'streik' },
  { part: 'act', kind: 'choice', src: 'p09', q: 'Meldung: „Im Stadtpark darf man nicht grillen.“ ___', options: ['das Verbot, im Stadtpark nicht zu grillen', 'das Verbot, im Stadtpark zu grillen', 'die Erlaubnis, im Stadtpark zu grillen'], right: 1,
    why: { 0: 'Das Verbot sagt schon Nein. Ein zweites nicht macht daraus wieder ein Ja.', 2: 'Eine Erlaubnis wäre das Gegenteil: Hier darf man nicht grillen.' }, react: 'r09', pic: 'grillverbot' },
  { part: 'type', kind: 'type', src: 'p10', cue: 'Letzte Meldung, alles zusammen: „Der Park wurde von Freiwilligen gründlich gesäubert.“ Schreib die Nominalgruppe.',
    ok: [...cap('die gründliche Säuberung des Parks durch Freiwillige'), ...cap('die gründliche Säuberung des Parkes durch Freiwillige')], end: '',
    chips: ['die', 'gründliche', 'gründlich', 'Säuberung', 'des Parks', 'durch Freiwillige', 'von Freiwilligen'],
    bad: { 'die gründliche Säuberung des Parks von Freiwilligen': 'In der Nominalgruppe heißt es {a:durch}, nicht von: {a:durch Freiwillige}.', 'die gründlich Säuberung des Parks durch Freiwillige': 'gründlich braucht eine Endung: gründlich{e:e}.',
      'die gründliche Säuberung der Park durch Freiwillige': 'Der Park wird Genitiv: {g:des Parks}.', 'die Säuberung des Parks durch Freiwillige': 'Fast! Das Adverb fehlt noch: die {e:gründliche} Säuberung.',
      'die gründliche Säuberung des Parks durch Freiwilligen': 'Nach durch der Akkusativ: {a:durch Freiwillige}.' },
    hint: 'die {e:gründliche} Säuberung {g:des Parks} {a:durch Freiwillige}', react: 'r10', pic: 'park' },
];

const T = {
  narrator: 'elisa', lines, strips, boards, practice,
  acts: ['Die Spalte ist zu schmal', 'Aus dem Verb wird ein Nomen', 'Wer macht was?', 'Adverbien und Verneinung', 'Nebensätze und Modalverben', 'Typische Fehler', 'Eselsbrücke', 'Zusammenfassung', 'Bonus-Tipp', 'So übst du weiter'],
};
const F = film(T);
const out = {
  chapter: 482, level: 'C1', title: 'Die Spalte ist zu schmal',
  start: { title: 'Die Spalte ist zu schmal', text: 'Nominalstil: Aus Verben werden Nomen, aus Sätzen Satzteile. Mit Tipps, typischen Fehlern und einem Bonus. Danach hilfst du Lena, ihre Meldungen in die Spalte zu bringen.' },
  lines, strips, boards,
  parts: {
    choice: 'Welche Nominalgruppe passt? Tippe an.',
    act: 'Tippe an – und schau, was passiert.',
    gap: 'Tippe die richtige Form an.',
    type: 'Schreib die Nominalgruppe.',
    order: 'Tippe die Teile in der richtigen Reihenfolge an.',
  },
  why: {
    form: 'Frag dich: Was wird aus dem Subjekt, was aus dem Objekt? Wer handelt?', type: 'Aus dem Verb ein Nomen. Subjekt oder Objekt → Genitiv. Wer handelt → durch.', caps: 'Fast! Schau auf die großen und kleinen Buchstaben.',
    t_end: 'Das Wort am Ende gehört ganz ans Ende.', v_2: 'Das Verb steht auf Position 2.', first: 'Schau auf den Anfang.', mid: 'Anfang und Ende stimmen. Schau noch einmal auf die Mitte.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k482', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
const need = Object.entries(lines).filter(([, l]) => !l.audio).map(([k]) => k);
const chars = Object.values(lines).reduce((n, l) => n + l.text.replace(/\{[a-z]+:([^}]*)\}/g, '$1').length, 0);
console.log(Object.keys(lines).length, 'lines,', F.acts.length, 'acts,', chars, 'characters; to record:', need.join(' ') || 'none');
