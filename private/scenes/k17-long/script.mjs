// Kap 13 (id 17) · Der Akkusativ · LONG, German. Written on its own (not a translation of the English long script):
// it opens with sentences from everyday life (im Café, zu Hause), shows what they share – someone does something,
// something receives it – and then goes through the chapter in more detail than the short film.
// Run: node .local/scenes/k17-long/script.mjs → lines.json
import fs from 'node:fs';
// base.json + base/audio: the lines, strips and boards this film shares with the archived short version (frozen copy,
// 24 Nov 2026; the short versions are in .local/release-backups/20261124-short-pilots-k5-k17).
const here = new URL('.', import.meta.url).pathname, short = JSON.parse(fs.readFileSync(here + 'base.json', 'utf8'));
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const E = 'elisa';

const L = {
  // ---- Einstieg
  e01: [E, 'Hallo und herzlich willkommen! Heute geht es um den Akkusativ. Das klingt schwierig, aber du benutzt ihn schon jeden Tag.'],
  e02: [E, 'Denk an deinen Alltag. Im Café sagst du: Ich nehme einen Kaffee. Zu Hause rufst du: Ich suche den Schlüssel! Und bei Freunden fragst du: Habt ihr einen Hund?'],
  e03: [E, 'In allen drei Sätzen macht jemand etwas. Und etwas bekommt die Aktion ab: der Kaffee, der Schlüssel, der Hund. Das ist das Objekt, und das Objekt steht im Akkusativ.'],
  e04: [E, 'Heute lernst du, wie du den Akkusativ erkennst, und warum er so praktisch ist. Max zeigt es dir, auf seiner Wiese.'],
  // ---- Wer sieht wen?
  e05: [E, 'Max spielt auf der Wiese. Und da kommt ein Hund!'],
  m01: 'm01',
  e06: [E, '{n:Max} sieht {a:den Hund}. Wer sieht? Max. Max ist das Subjekt, er steht im Nominativ. Er bekommt einen gelben Ring.'],
  e07: [E, 'Und wen sieht Max? Den Hund. Der Hund ist das Objekt, er steht im Akkusativ, mit einem türkisen Ring. Und hör genau hin: nicht der Hund, sondern {a:den Hund}.'],
  // ---- Nur maskulin
  e08: [E, 'Jetzt kommt die gute Nachricht: Im Akkusativ ändert sich nur ein einziger Artikel, und zwar der von maskulinen Nomen.'],
  m02: 'm02', m03: 'm03', m04: 'm04', m05: 'm05',
  e09: [E, 'Aus der wird {a:den}. Aber das bleibt das, die bleibt die, und auch im Plural bleibt die.'],
  e10: [E, 'Andere Wörter machen es genauso: Aus ein wird {a:einen}, aus kein wird {a:keinen}, und aus mein wird {a:meinen}. Immer nur bei maskulinen Nomen.'],
  e11: [E, 'Zum Beispiel: Ich habe {a:einen Bruder}. Ich habe {a:keinen Hund}. Ich suche {a:meinen Schlüssel}.'],
  // ---- Wer jagt wen?
  m06: 'm06',
  e12: [E, '{n:Der Hund} jagt {a:den Ball}.'],
  e13: [E, 'Im Deutschen kann das Objekt auch vorne stehen: {a:Den Ball} jagt {n:der Hund}. Wer jagt? Immer noch der Hund! Der Artikel den zeigt: Der Ball ist das Objekt.'],
  e14: [E, 'Aber jetzt tauschen wir die Artikel: {n:Der Ball} jagt {a:den Hund}!'],
  m07: 'm07',
  e15: [E, 'Bei maskulinen Nomen zeigt also der Artikel, wer was macht – nicht die Position im Satz. Darum ist der Akkusativ so wichtig.'],
  // ---- Wer? Wen? Was?
  e16: [E, 'Wie findest du das Objekt? Mit einer Frage. Bei Personen und Tieren fragst du: Wer? Das ist das Subjekt. Und: Wen? Das ist das Objekt.'],
  m08: 'm08',
  e17: [E, 'Bei Sachen fragst du immer gleich: Was? Frag mal Max.'],
  m09: 'm09',
  e18: [E, 'Der Ball ist eine Sache, also fragst du: Was? Und der Artikel den zeigt dir: Akkusativ.'],
  // ---- Zusammenfassung
  e19: [E, 'Fassen wir zusammen. Erstens: Das Objekt steht im Akkusativ. Zweitens: Nur maskuline Artikel ändern sich: der wird den, ein wird einen. Drittens: Der Artikel zeigt, wer was macht, nicht die Position. Und viertens: Lern jedes Nomen mit seinem Artikel.'],
  e20: [E, 'Und denk an den Anfang: Ich nehme einen Kaffee. Ich suche den Schlüssel. Jetzt hörst du den Akkusativ überall!'],
  // ---- new in the richer version (24 Nov 2026): tips, memory aids, mistakes, a bonus, how to practise
  t01: [E, 'Ein Trick zum Merken: Hör auf das n! Maskulin im Akkusativ endet der Artikel auf n: den, einen, keinen, meinen. Alle anderen Artikel bleiben, wie sie sind.'],
  m11: ['max', 'Ich rufe {a:den Hund}!'],
  e21: [E, 'Max ruft den Hund. Hund ist maskulin, also: den Hund.'],
  m12: ['max', 'Und ich suche {a:die Katze}.'],
  e22: [E, 'Die Katze ist feminin. Der Artikel bleibt: die Katze.'],
  m13: ['max', 'Jetzt werfe ich {a:den Ball}!'],
  e23: [E, 'Und der Ball? Maskulin, also: den Ball. Schau, der Hund rennt hinterher!'],
  t02: [E, 'Darum ein wichtiger Tipp: Lern jedes Nomen mit seinem Artikel. Also der Hund, nicht nur Hund. Dann weißt du sofort: Aus der wird den.'],
  t03: [E, 'Zwei typische Fehler. Ich habe ein Hund? Nein! Hund ist maskulin, also: Ich habe einen Hund. Und: Ich sehe der Ball? Nein: Ich sehe den Ball!'],
  m10: ['max', 'Ich habe {a:einen Hund}!'],
  t04: [E, 'Und hier ein Bonus-Tipp: Nach es gibt steht immer der Akkusativ. Im Dorf gibt es einen Bäcker, einen Bach und einen Hund. Aber keinen Elefanten!'],
  t05: [E, 'Jetzt bist du dran! Tippe auf Mitspielen und lass die Tiere spielen. Unten im Kapitel findest du bei Üben noch mehr Aufgaben, und mit Neu bekommst du immer neue Sätze. Im Wörterbuch kannst du jedes Nomen mit seinem Artikel als Karte lernen.'],
};
for (const id of Object.keys(short.lines)) if (/^[pr]\d/.test(id)) L[id] = id;

const lines = {};
for (const [id, v] of Object.entries(L)) {
  const ln = typeof v === 'string' ? { ...short.lines[v] } : { who: v[0], text: v[1] };
  const prev = old.lines[id];
  if (prev && prev.text === ln.text && prev.who === ln.who) Object.assign(ln, { audio: prev.audio, hash: prev.hash });
  else if (typeof v === 'string' && short.lines[v].audio) { fs.mkdirSync(here + 'audio', { recursive: true }); fs.copyFileSync(here + 'base/' + short.lines[v].audio, here + 'audio/' + id + '.mp3'); ln.audio = 'audio/' + id + '.mp3'; }
  else { delete ln.audio; delete ln.hash; }
  lines[id] = ln;
}

const strips = { ...short.strips,
  ik1: [['Ich', 'n'], ['nehme', 'v'], ['einen Kaffee', 'a', 'kaffee']],
  x1: [['Ich', 'n'], ['rufe', 'v'], ['den Hund', 'a', 'hund']],
  x2: [['Ich', 'n'], ['suche', 'v'], ['die Katze', 'a', 'katze']],
  x3: [['Jetzt', 'x'], ['werfe', 'v'], ['ich', 'n'], ['den Ball', 'a', 'ball']],
  x4: [['Ich', 'n'], ['habe', 'v'], ['einen Hund', 'a', 'hund']] };
const B = short.boards;
const boards = {
  e01: { title: 'Heute: der Akkusativ', items: [{ chips: [{ t: 'Akkusativ', c: 'a', at: 'Akkusativ' }, { t: 'jeden Tag', at: 'jeden Tag' }] }] },
  e02: { title: 'Akkusativ im Alltag', items: [{ cards: [{ pic: 'kaffee', t: 'Ich nehme {a:einen Kaffee}.', at: 'Im Café' }, { pic: 'schluessel', t: 'Ich suche {a:den Schlüssel}!', at: 'Zu Hause' }] }] },
  e03: { items: [{ strip: 'ik1', steps: [{ at: 'macht jemand', mark: 'Ich', label: 'macht etwas' }, { at: 'bekommt', mark: 'kaffee', label: 'Objekt · Akkusativ' }] }] },
  e04: { items: [{ chips: [{ t: 'erkennen', at: 'erkennst' }, { t: 'praktisch', at: 'praktisch' }] }] },
  e06: { items: [{ strip: 's2', steps: [{ at: 'Wer sieht', mark: 'Max', label: 'Wer? · Subjekt' }] }] },
  e07: { items: [{ strip: 's2', steps: [{ at: 'Wer sieht', mark: 'Max', label: 'Subjekt' }, { at: 'wen sieht', mark: 'hund', label: 'Wen? · Objekt' }] }, { chips: [{ t: 'der Hund → {a:den Hund}', at: 'nicht der Hund' }] }] },
  e09: { title: 'Akkusativ: nur maskulin', items: [{ rows: [{ c: ['der', '→ {a:den}'], at: 'der wird' }, { c: ['das', 'bleibt das'], at: 'das bleibt' }, { c: ['die', 'bleibt die'], at: 'die bleibt' }, { c: ['die (Plural)', 'bleibt die'], at: 'Plural' }] }] },
  e10: { title: 'Genauso', items: [{ rows: [{ c: ['ein', '→ {a:einen}'], at: 'ein wird' }, { c: ['kein', '→ {a:keinen}'], at: 'kein wird' }, { c: ['mein', '→ {a:meinen}'], at: 'mein wird' }] }] },
  e11: { items: [{ chips: [{ t: 'Ich habe {a:einen Bruder}.', at: 'einen Bruder' }, { t: 'Ich habe {a:keinen Hund}.', at: 'keinen Hund' }, { t: 'Ich suche {a:meinen Schlüssel}.', at: 'meinen Schlüssel' }] }] },
  e12: B.e05,
  e13: { items: [{ strip: 's4', steps: [{ at: 'Den Ball', mark: 'ball', label: 'Objekt · vorne' }, { at: 'Wer jagt', mark: 'hund', label: 'Subjekt · jagt' }] }] },
  e14: B.e07,
  e15: B.e08,
  e16: B.e09,
  e17: B.e10,
  e18: { items: [{ strip: 's7', steps: [{ at: 'Sache', mark: 'Was', label: 'Was? · Sache' }, { at: 'den zeigt', mark: 'hund', label: 'Subjekt' }] }] },
  e19: { title: 'Zusammenfassung', items: [{ rows: [{ c: ['1', 'Objekt → {a:Akkusativ}'], at: 'Erstens' }, { c: ['2', 'nur maskulin: der → {a:den} · ein → {a:einen}'], at: 'Zweitens' }, { c: ['3', 'der Artikel zeigt, wer was macht'], at: 'Drittens' }, { c: ['4', 'Nomen mit Artikel lernen: der Hund'], at: 'viertens' }] }] },
  t01: { title: 'Zum Merken: das n', items: [{ chips: [{ t: 'de{a:n}', c: 'a', at: 'den' }, { t: 'eine{a:n}', c: 'a', at: 'einen' }, { t: 'keine{a:n}', c: 'a', at: 'keinen' }, { t: 'meine{a:n}', c: 'a', at: 'meinen' }] }, { chips: [{ t: 'das · die: bleiben', at: 'Alle anderen' }] }] },
  e21: { items: [{ rows: [{ c: ['maskulin', 'der Hund → {a:den Hund}'], at: 'maskulin' }] }] },
  e22: { items: [{ rows: [{ c: ['feminin', 'die Katze → {a:die Katze}'], at: 'feminin' }] }] },
  e23: { items: [{ rows: [{ c: ['maskulin', 'der Ball → {a:den Ball}'], at: 'Maskulin' }] }] },
  t02: { title: 'Tipp', items: [{ chips: [{ t: '{n:der} Hund', at: 'Nomen' }, { t: 'die Katze', at: 'Artikel' }, { t: 'das Lamm', at: 'Also' }] }, { chips: [{ t: 'der → {a:den}', at: 'Aus der' }] }] },
  t03: { title: 'Typische Fehler', items: [{ rows: [{ c: ['✗', 'Ich habe {e:ein} Hund.'], at: 'ein Hund' }, { c: ['✓', 'Ich habe {a:einen Hund}.'], at: 'einen Hund' }, { c: ['✗', 'Ich sehe {e:der} Ball.'], at: 'der Ball' }, { c: ['✓', 'Ich sehe {a:den Ball}.'], at: 'den Ball' }] }] },
  t04: { title: 'Bonus-Tipp: es gibt', items: [{ chips: [{ t: 'Es gibt {a:einen Bäcker}.', at: 'Bäcker' }, { t: '{a:einen Bach}', at: 'Bach' }, { t: '{a:einen Hund}', at: 'einen Hund' }, { t: '… {a:keinen Elefanten}!', at: 'Elefanten' }] }] },
  t05: { title: 'So übst du weiter', items: [{ chips: [{ t: '▶ Mitspielen', at: 'Mitspielen' }, { t: 'Üben · Neu', at: 'Üben' }, { t: 'Wörterbuch · Als Karte lernen', at: 'Wörterbuch' }] }] },
  e20: { items: [{ cards: [{ pic: 'kaffee', t: 'Ich nehme {a:einen Kaffee}.', at: 'Ich nehme' }, { pic: 'schluessel', t: 'Ich suche {a:den Schlüssel}.', at: 'Ich suche' }] }] },
};

const BASE = -1.3, start = { home: [], max: true };
const acts = [
  { name: 'Heute: der Akkusativ', cast: ['max'], beats: [
    { ...start, cam: [BASE, 1.0, 0.1], face: { max: 'happy' }, say: 'e01' },
    { pet: { dog: [3.4, { left: true }] }, move: { dog: 'home' }, say: 'e02' },
    { hop: 'dog', face: { max: 'laugh' }, trig: { max: 'point' }, say: 'e03' },
    { calm: ['max'], say: 'e04' },
  ] },
  { name: 'Wer sieht wen?', cast: ['max'], beats: [
    { ...start, cam: [BASE, 1.0, 0.6], pet: { dog: [3.4, { left: true }] } },
    { move: { dog: 'home' }, say: 'e05' },
    { hop: 'dog', face: { max: 'surprised' }, wait: 0.5 },
    { face: { max: 'laugh' }, trig: { max: 'point' }, ring: { max: 'n', dog: 'a' }, line: 'm01', strip: 's1', at: 'max' },
    { face: { max: 'happy' }, band: 's2', say: 'e06' },
    { say: 'e07' },
  ] },
  { name: 'Nur maskulin', cast: ['max'], beats: [
    { home: ['dog'], max: true, cam: [BASE, 1.0, 0.8], lamps: true, say: 'e08' },
    { trig: { max: 'point' }, hop: 'dog', lamp: 0, say: 'm02', sayOpt: { frame: false } },
    { cam: [-6.3, 1.0, 1.2], wait: 1.2 },
    { bleat: true, lamp: 1, say: 'm03', sayOpt: { frame: false } },
    { cam: [BASE, 1.0, 1.0], wait: 1.0 },
    { pet: { cat: ['home', { left: false }] }, lamp: 2, say: 'm04', sayOpt: { frame: false } },
    { birds: true, lamp: 3, say: 'm05', sayOpt: { frame: false } },
    { wait: 0.8, say: 'e09' },
    { lamps: false, say: 'e10' },
    { say: 'e11' },
    { say: 't01' },
  ] },
  { name: 'Max im Alltag', cast: ['max'], beats: [
    { home: ['dog', 'ball'], max: true, cam: [BASE, 1.0, 0.8], trig: { max: 'wave' }, line: 'm11', strip: 'x1', at: 'max' },
    { mood: { dog: 'happy' }, dash: { dog: 'max' }, ring: { max: 'n', dog: 'a' }, say: 'e21' },
    { ringsOff: true, hideBubble: true, look: { dog: true }, pet: { cat: [-5.6, { left: false }] }, move: { cat: 'home' }, trig: { max: 'think' }, line: 'm12', strip: 'x2', at: 'max' },
    { ring: { max: 'n', cat: 'a' }, say: 'e22' },
    { ringsOff: true, hideBubble: true, trig: { max: 'point' }, line: 'm13', strip: 'x3', at: 'max' },
    { ring: { dog: 'n', ball: 'a' }, chase: ['dog', 'ball'], say: 'e23' },
    { ringsOff: true, backHome: true },
  ] },
  { name: 'Wer jagt wen?', cast: ['max'], beats: [
    { home: ['dog', 'cat'], max: true, cam: [BASE, 1.0, 0.8], pet: { ball: [-1.95, { left: false }] } },
    { trig: { max: 'point' }, face: { max: 'laugh' }, say: 'm06' },
    { move: { ball: 'home' }, wait: 0.6 },
    { face: { max: 'happy' }, ring: { dog: 'n', ball: 'a' }, chase: ['dog', 'ball'], say: 'e12' },
    { chase: ['dog', 'ball'], say: 'e13' },
    { ring: { ball: 'n', dog: 'a' }, say: 'e14' },
    { chase: ['ball', 'dog'], wait: 1.2, face: { max: 'laugh' }, say: 'm07', sayOpt: { frame: false } },
    { face: { max: 'happy' }, backHome: true },
    { say: 'e15' },
    { say: 't02' },
  ] },
  { name: 'Wer? Wen? Was?', cast: ['max'], beats: [
    { home: ['dog', 'ball', 'cat'], max: true, cam: [BASE, 1.0, 0.8], say: 'e16' },
    { band: ['s6', 'max'], ring: { dog: 'n', max: 'a' }, mood: { dog: 'happy' }, dash: { dog: 'max' } },
    { look: { dog: true }, hop: 'dog', face: { max: 'laugh' }, say: 'm08' },
    { face: { max: 'happy' }, ringsOff: true, hideBubble: true, say: 'e17' },
    { dash: { dog: -0.6 } },
    { look: { dog: false }, carry: true, wait: 0.3 },
    { dash: { dog: 'max' } },
    { look: { dog: true }, mood: { dog: 'happy' }, ring: { dog: 'n', ball: 'a' }, trig: { max: 'point' }, line: 'm09', strip: 's7', at: 'max' },
    { carry: false, say: 'e18' },
  ] },
  { name: 'Typische Fehler', cast: ['max'], beats: [
    { home: ['dog', 'ball', 'cat'], max: true, cam: [BASE, 1.0, 0.8], say: 't03' },
    { mood: { dog: 'happy' }, dash: { dog: 'max' }, face: { max: 'laugh' }, ring: { max: 'n', dog: 'a' }, line: 'm10', strip: 'x4', at: 'max' },
    { calm: ['max'], ringsOff: true },
  ] },
  { name: 'Bonus-Tipp', cast: ['max'], beats: [
    { home: ['dog', 'ball', 'cat'], max: true, cam: [BASE, 1.0, 0.8] },
    // the camera follows the examples: the bakery (einen Bäcker), the stream (einen Bach), the dog (einen Hund); word
    // cues, so every language keeps the timing (the German examples are in every version's line)
    { cam: [6.0, 1.0, 2.2], cues: [['einen Bach', { cam: [1.9, 1.0, 0.8] }], ['einen Hund', { cam: [BASE, 1.0, 0.7] }]], say: 't04' },
    { wait: 0.4 },
  ] },
  { name: 'Zusammenfassung', cast: ['max'], beats: [
    { home: ['dog', 'ball', 'cat'], max: true, cam: [BASE, 1.0, 0.8], ring: { dog: 'n', ball: 'a' }, say: 'e19' },
    { merk: 'merk', face: { max: 'laugh' }, hop: 'dog', mood: { dog: 'happy' }, say: 'e20' },
    { face: { max: 'laugh' }, trig: { max: 'wave' }, hop: 'dog', say: 't05' },
    { calm: ['max'] },
  ] },
];

const { lines: _l, boards: _b, strips: _s, acts: _a, ...rest } = short;
const out = { ...rest, title: 'Wer jagt wen?', start: { title: 'Wer jagt wen?', text: 'Was ist der Akkusativ, wo brauchst du ihn, und wie zeigt der Artikel, wer was macht? Mit Tipps, typischen Fehlern und einem Bonus. Danach lässt du die Tiere spielen.' }, lines, strips, boards, acts };
fs.writeFileSync(here + 'lines.json', JSON.stringify(out, null, 1));
const need = Object.entries(lines).filter(([, l]) => !l.audio).map(([k]) => k);
console.log(Object.keys(lines).length, 'lines,', acts.length, 'acts; to record:', need.join(' ') || 'none');

// scene format v1 (docs/scene-format.md): the shortcuts above, compiled into the closed vocabulary every player reads
{ const { compileScene } = await import(new URL('../../../tools/scene-compile.mjs', import.meta.url)); const f = here + 'lines.json';
  fs.writeFileSync(f, JSON.stringify(compileScene(JSON.parse(fs.readFileSync(f, 'utf8')), 'k17'), null, 1) + '\n'); }
