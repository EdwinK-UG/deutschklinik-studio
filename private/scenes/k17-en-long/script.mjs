// Kap 13 (id 17) · the accusative · LONG, English explanations with German examples. Written on its own, for English
// speakers (not a translation of the German long script): it starts from what English already does – "I see him",
// never "I see he" – and from the one big difference: in English the word order says who does what, in German the
// article can. German inside narrator lines is marked {de:…}, always two words or more (split recording).
// Run: node .local/scenes/k17-en-long/script.mjs → lines.json
import fs from 'node:fs';
// base.json + base/audio: the lines, strips and boards this film shares with the archived short version (frozen copy,
// 24 Nov 2026; the short versions are in .local/release-backups/20261124-short-pilots-k5-k17).
const here = new URL('.', import.meta.url).pathname, short = JSON.parse(fs.readFileSync(here + 'base.json', 'utf8'));
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const N = 'narrator';
const DE = JSON.parse(fs.readFileSync(here + '../k17-long/lines.json', 'utf8'));   // the German film: its new character lines

const L = {
  // ---- Today's topic
  e01: [N, "Hi, and welcome! Today we're meeting the accusative. It sounds technical, but here's a secret: you already use it in English, every day."],
  e02: [N, "You'd never say I see he. You say I see him. He is the one doing the seeing, and him is the one being seen. That little change, from he to him, is the accusative."],
  e03: [N, "German does the same thing, and it goes one step further: it changes the word for the, too. {de:der Hund} becomes {de:den Hund} when the dog is the one being seen."],
  e04: [N, "And here's why that matters. In English, the word order tells you who does what. The dog chases the ball is not the same as the ball chases the dog. In German, the article can tell you. Let's go to the meadow and see."],
  // ---- Who sees whom?
  e05: [N, "Here's Max, playing on the meadow. And look who's coming!"],
  m01: 'm01',
  e06: [N, "{de:Max sieht den Hund}. Who's doing the seeing? Max. He's the subject, in the nominative, so he gets the yellow ring."],
  e07: [N, "And who does Max see? The dog. The dog is the object, in the accusative, with the teal ring. Listen to the article: {de:den Hund}, not {de:der Hund}."],
  // ---- Only masculine
  e08: [N, "Now some good news. In the accusative, only one article changes: the masculine one. Watch the lamps."],
  m02: 'm02', m03: 'm03', m04: 'm04', m05: 'm05',
  e09: [N, "{de:der Hund} became {de:den Hund}. But {de:das Lamm}, {de:die Katze} and {de:die Vögel} stayed exactly the same."],
  e10: [N, "The same goes for a, no and my. {de:ein Hund} becomes {de:einen Hund}, {de:kein Hund} becomes {de:keinen Hund}, and {de:mein Hund} becomes {de:meinen Hund}."],
  e11: [N, "You'll need this all the time. At a café: {de:Ich nehme einen Kaffee}. With friends: {de:Ich habe keinen Hund}. And at home, when you're late again: {de:Ich suche meinen Schlüssel}!"],
  t01: [N, "A trick to remember it: listen for the n! A masculine article in the accusative ends in n: {de:den, einen, keinen, meinen}. All the other articles stay as they are."],
  // ---- Max's day
  m11: ['max', 'Ich rufe {a:den Hund}!', "I'm calling the dog!"],
  e21: [N, "Max calls the dog. The dog is masculine, {de:der Hund}, so: {de:Ich rufe den Hund}."],
  m12: ['max', 'Und ich suche {a:die Katze}.', "And I'm looking for the cat."],
  e22: [N, "The cat is feminine, {de:die Katze}. Its article stays the same: {de:Ich suche die Katze}."],
  m13: ['max', 'Jetzt werfe ich {a:den Ball}!', "Now I'm throwing the ball!"],
  e23: [N, "And the ball? Masculine, {de:der Ball}, so: {de:den Ball}. Look, the dog's running after it!"],
  // ---- Who chases whom?
  m06: 'm06',
  e12: [N, "{de:Der Hund jagt den Ball}. The dog chases the ball."],
  e13: [N, "Now watch this. German can put the object first: {de:Den Ball jagt der Hund}. In English, that order would mean the ball is chasing. But {de:den Ball} tells you the ball is the object. So the dog is still the one chasing!"],
  e14: [N, "But if we swap the articles: {de:Der Ball jagt den Hund}!"],
  m07: 'm07',
  e15: [N, "So with masculine nouns, the article tells you who does what, not the word order. That's the big difference from English."],
  t02: [N, "So here's an important tip, especially coming from English, where the word the has no gender. Learn every noun together with its article: {de:der Hund}, {de:die Katze}, {de:das Lamm}. Then you'll know straight away when {de:der Hund} turns into {de:den Hund}."],
  // ---- Who? Whom? What?
  e16: [N, "To find the object, ask a question. For people and animals, the subject answers {de:wer sieht?}, like who, and the object answers {de:wen sieht er?}, like whom. German still uses its whom every day!"],
  m08: 'm08',
  e17: [N, "For things, there's just one question word, and it's the same for subject and object. Let's ask Max."],
  m09: 'm09',
  e18: [N, "{de:Was hat der Hund?} What does the dog have? {de:Den Ball}. A thing, so the question is what, and the article tells you it's the object."],
  // ---- Typical mistakes
  t03: [N, "Two typical mistakes. {de:Ich habe ein Hund}? No! The dog is masculine, so it's {de:Ich habe einen Hund}. And {de:Ich sehe der Ball}? No: {de:Ich sehe den Ball}!"],
  m10: ['max', 'Ich habe {a:einen Hund}!', 'I have a dog!'],
  // ---- Bonus tip
  t04: [N, "And here's a bonus tip: after {de:es gibt}, there is, always use the accusative. In this village, {de:es gibt einen Bäcker}, {de:einen Bach} and {de:einen Hund}: a baker, a stream and a dog. But no elephant: {de:keinen Elefanten}!"],
  // ---- Summary
  e19: [N, "Let's sum up. One: the object goes in the accusative. Two: only masculine words change, {de:der wird den}, {de:ein wird einen}. Three: the article, not the word order, tells you who does what. And four: learn every noun with its article."],
  e20: [N, "Remember him from the beginning? Now you know the German version too: {de:Ich nehme einen Kaffee}, {de:Ich suche den Schlüssel}. You'll start hearing the accusative everywhere!"],
  t05: [N, "Now it's your turn! Tap Play along and make the animals play. Further down in the chapter, under Practise, you'll find more exercises, and New always gives you fresh sentences. And in the dictionary, you can learn every noun with its article, with Study as a card."],
};
for (const id of Object.keys(short.lines)) if (/^[pr]\d/.test(id)) L[id] = id;

const lines = {};
for (const [id, v] of Object.entries(L)) {
  const ln = typeof v === 'string' ? { ...short.lines[v] } : { who: v[0], text: v[1], ...(v[2] ? { en: v[2] } : {}) };
  const prev = old.lines[id];
  if (prev && prev.text === ln.text && prev.who === ln.who) Object.assign(ln, { audio: prev.audio, hash: prev.hash });
  else if (typeof v === 'string' && short.lines[v].audio) { fs.mkdirSync(here + 'audio', { recursive: true }); fs.copyFileSync(here + 'base/' + short.lines[v].audio, here + 'audio/' + id + '.mp3'); ln.audio = 'audio/' + id + '.mp3'; }
  else if (DE.lines[id] && DE.lines[id].who === ln.who && DE.lines[id].text === ln.text && DE.lines[id].audio) { fs.mkdirSync(here + 'audio', { recursive: true }); fs.copyFileSync(here + '../k17-long/' + DE.lines[id].audio, here + 'audio/' + id + '.mp3'); Object.assign(ln, { audio: 'audio/' + id + '.mp3', hash: DE.lines[id].hash }); }
  else { delete ln.audio; delete ln.hash; }
  lines[id] = ln;
}

const strips = { ...short.strips,
  en1: [['I', 'n'], ['see', 'v'], ['him', 'a', 'him']],
  en2: [['The dog', 'n', 'hund'], ['chases', 'v'], ['the ball', 'a', 'ball']],
  en3: [['The ball', 'n', 'ball'], ['chases', 'v'], ['the dog', 'a', 'hund']],
  x1: [['Ich', 'n'], ['rufe', 'v'], ['den Hund', 'a', 'hund']],
  x2: [['Ich', 'n'], ['suche', 'v'], ['die Katze', 'a', 'katze']],
  x3: [['Jetzt', 'x'], ['werfe', 'v'], ['ich', 'n'], ['den Ball', 'a', 'ball']],
  x4: [['Ich', 'n'], ['habe', 'v'], ['einen Hund', 'a', 'hund']] };
const B = short.boards;
const boards = {
  e01: { title: 'Today: the accusative', items: [{ chips: [{ t: 'Akkusativ', c: 'a', at: 'accusative' }, { t: 'already in English', at: 'English' }] }] },
  e02: { title: 'You know it already', items: [{ strip: 'en1', steps: [{ at: 'He is the one', mark: 'I', label: 'doing' }, { at: 'him is the one', mark: 'him', label: 'being seen' }] }, { chips: [{ t: 'he → {a:him}', at: 'from he to him' }] }] },
  e03: { items: [{ chips: [{ t: 'der Hund → {a:den Hund}', at: 'der Hund' }] }, { strip: 's2', steps: [{ at: 'being seen', mark: 'hund', label: 'object' }] }] },
  e04: { title: 'Who does what?', items: [{ strip: 'en2', steps: [{ at: 'The dog chases', mark: 'hund', label: 'first = doing' }] }, { strip: 'en3', steps: [{ at: 'the ball chases', mark: 'ball', label: 'first = doing' }] }] },
  e06: { items: [{ strip: 's2', steps: [{ at: "Who's doing", mark: 'Max', label: 'who? · subject' }] }] },
  e07: { items: [{ strip: 's2', steps: [{ at: "Who's", mark: 'Max', label: 'subject' }, { at: 'who does Max', mark: 'hund', label: 'whom? · object' }] }, { chips: [{ t: 'der Hund → {a:den Hund}', at: 'Listen' }] }] },
  e09: { title: 'Accusative: only masculine', items: [{ rows: [{ c: ['der', '→ {a:den}'], at: 'der Hund' }, { c: ['das', 'stays das'], at: 'das Lamm' }, { c: ['die', 'stays die'], at: 'die Katze' }, { c: ['die (plural)', 'stays die'], at: 'die Vögel' }] }] },
  e10: { title: 'The same with a, no, my', items: [{ rows: [{ c: ['ein', '→ {a:einen}'], at: 'ein Hund' }, { c: ['kein', '→ {a:keinen}'], at: 'kein Hund' }, { c: ['mein', '→ {a:meinen}'], at: 'mein Hund' }] }] },
  e11: { title: 'Every day', items: [{ chips: [{ t: 'Ich nehme {a:einen Kaffee}.', at: 'café' }, { t: 'Ich habe {a:keinen Hund}.', at: 'friends' }, { t: 'Ich suche {a:meinen Schlüssel}!', at: 'at home' }] }] },
  t01: { title: 'To remember: the n', items: [{ chips: [{ t: 'de{a:n}', c: 'a', at: 'den' }, { t: 'eine{a:n}', c: 'a', at: 'einen' }, { t: 'keine{a:n}', c: 'a', at: 'keinen' }, { t: 'meine{a:n}', c: 'a', at: 'meinen' }] }, { chips: [{ t: 'das · die: stay', at: 'All the other' }] }] },
  e21: { items: [{ rows: [{ c: ['masculine', 'der Hund → {a:den Hund}'], at: 'masculine' }] }] },
  e22: { items: [{ rows: [{ c: ['feminine', 'die Katze → {a:die Katze}'], at: 'feminine' }] }] },
  e23: { items: [{ rows: [{ c: ['masculine', 'der Ball → {a:den Ball}'], at: 'Masculine' }] }] },
  t02: { title: 'Tip', items: [{ chips: [{ t: '{n:der} Hund', at: 'der Hund' }, { t: 'die Katze', at: 'die Katze' }, { t: 'das Lamm', at: 'das Lamm' }] }, { chips: [{ t: 'der → {a:den}', at: 'straight away' }] }] },
  t03: { title: 'Typical mistakes', items: [{ rows: [{ c: ['✗', 'Ich habe {e:ein} Hund.'], at: 'ein Hund' }, { c: ['✓', 'Ich habe {a:einen Hund}.'], at: 'einen Hund' }, { c: ['✗', 'Ich sehe {e:der} Ball.'], at: 'der Ball' }, { c: ['✓', 'Ich sehe {a:den Ball}.'], at: 'den Ball' }] }] },
  t04: { title: 'Bonus tip: es gibt', items: [{ chips: [{ t: 'Es gibt {a:einen Bäcker}.', at: 'Bäcker' }, { t: '{a:einen Bach}', at: 'Bach' }, { t: '{a:einen Hund}', at: 'einen Hund' }, { t: '… {a:keinen Elefanten}!', at: 'Elefanten' }] }] },
  t05: { title: 'Keep practising', items: [{ chips: [{ t: '▶ Play along', at: 'Play along' }, { t: 'Practise · New', at: 'Practise' }, { t: 'Dictionary · Study as a card', at: 'Study as a card' }] }] },
  e12: { items: [{ strip: 's3', steps: [{ at: 'Der Hund', mark: 'hund', label: 'subject' }, { at: 'den Ball', mark: 'ball', label: 'object' }] }] },
  e13: { items: [{ strip: 's4', steps: [{ at: 'object first', mark: 'ball', label: 'object · first' }, { at: 'still the one', mark: 'hund', label: 'subject · chasing' }] }] },
  e14: { items: [{ strip: 's5', steps: [{ at: 'Der Ball', mark: 'ball', label: 'subject' }, { at: 'den Hund', mark: 'hund', label: 'object' }] }] },
  e15: { title: 'The article shows who chases', items: [{ strip: 's3', steps: [{ at: 'article', mark: 'hund', label: 'der = subject' }] }, { strip: 's4', steps: [{ at: 'not the word order', mark: 'hund', label: 'der = subject' }] }] },
  e16: { items: [{ chips: [{ t: 'Wer? = who → subject', at: 'wer sieht', c: 'n' }, { t: 'Wen? = whom → object', at: 'wen sieht', c: 'a' }] }] },
  e17: { items: [{ chips: [{ t: 'Wer? → subject', c: 'n' }, { t: 'Wen? → object', c: 'a' }, { t: 'Was? → a thing', at: 'one question word' }] }] },
  e18: { items: [{ strip: 's7', steps: [{ at: 'Was hat', mark: 'Was', label: 'what? · thing' }, { at: 'the article', mark: 'hund', label: 'subject' }] }] },
  e19: { title: 'Summary', items: [{ rows: [{ c: ['1', 'object → {a:Akkusativ}'], at: 'One' }, { c: ['2', 'only masculine: der → {a:den} · ein → {a:einen}'], at: 'Two' }, { c: ['3', 'the article shows who does what'], at: 'Three' }, { c: ['4', 'learn nouns with their article: der Hund'], at: 'four' }] }] },
  e20: { items: [{ chips: [{ t: 'he → {a:him}', at: 'him' }, { t: 'der → {a:den}', at: 'German version' }] }, { cards: [{ pic: 'kaffee', t: 'Ich nehme {a:einen Kaffee}.', at: 'Ich nehme' }, { pic: 'schluessel', t: 'Ich suche {a:den Schlüssel}.', at: 'Ich suche' }] }] },
};

const BASE = -1.3, start = { home: [], max: true };
// the English opener: the meadow with the dog already there, and the boards compare English with German
const acts = [
  { name: "Today's topic", cast: ['max'], beats: [
    { ...start, pet: { dog: ['home', { left: true }] }, cam: [BASE, 1.0, 0.1], face: { max: 'happy' }, say: 'e01' },
    { trig: { max: 'point' }, say: 'e02' },
    { calm: ['max'], ring: { dog: 'a' }, hop: 'dog', say: 'e03' },
    { ringsOff: true, say: 'e04' },
  ] },
  { name: 'Who sees whom?', cast: ['max'], beats: [
    { ...start, cam: [BASE, 1.0, 0.6], pet: { dog: [3.4, { left: true }] } },
    { move: { dog: 'home' }, say: 'e05' },
    { hop: 'dog', face: { max: 'surprised' }, wait: 0.5 },
    { face: { max: 'laugh' }, trig: { max: 'point' }, ring: { max: 'n', dog: 'a' }, line: 'm01', strip: 's1', at: 'max' },
    { face: { max: 'happy' }, band: 's2', say: 'e06' },
    { say: 'e07' },
  ] },
  { name: 'Only masculine', cast: ['max'], beats: [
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
  { name: "Max's day", cast: ['max'], beats: [
    { home: ['dog', 'ball'], max: true, cam: [BASE, 1.0, 0.8], trig: { max: 'wave' }, line: 'm11', strip: 'x1', at: 'max' },
    { mood: { dog: 'happy' }, dash: { dog: 'max' }, ring: { max: 'n', dog: 'a' }, say: 'e21' },
    { ringsOff: true, hideBubble: true, look: { dog: true }, pet: { cat: [-5.6, { left: false }] }, move: { cat: 'home' }, trig: { max: 'think' }, line: 'm12', strip: 'x2', at: 'max' },
    { ring: { max: 'n', cat: 'a' }, say: 'e22' },
    { ringsOff: true, hideBubble: true, trig: { max: 'point' }, line: 'm13', strip: 'x3', at: 'max' },
    { ring: { dog: 'n', ball: 'a' }, chase: ['dog', 'ball'], say: 'e23' },
    { ringsOff: true, backHome: true },
  ] },
  { name: 'Who chases whom?', cast: ['max'], beats: [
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
  { name: 'Who? Whom? What?', cast: ['max'], beats: [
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
  { name: 'Typical mistakes', cast: ['max'], beats: [
    { home: ['dog', 'ball', 'cat'], max: true, cam: [BASE, 1.0, 0.8], say: 't03' },
    { mood: { dog: 'happy' }, dash: { dog: 'max' }, face: { max: 'laugh' }, ring: { max: 'n', dog: 'a' }, line: 'm10', strip: 'x4', at: 'max' },
    { calm: ['max'], ringsOff: true },
  ] },
  { name: 'Bonus tip', cast: ['max'], beats: [
    { home: ['dog', 'ball', 'cat'], max: true, cam: [BASE, 1.0, 0.8] },
    // the camera follows the examples (word cues: right in every language, the German examples are in every line)
    { cam: [6.0, 1.0, 2.2], cues: [['einen Bach', { cam: [1.9, 1.0, 0.8] }], ['einen Hund', { cam: [BASE, 1.0, 0.7] }]], say: 't04' },
    { wait: 0.4 },
  ] },
  { name: 'Summary', cast: ['max'], beats: [
    { home: ['dog', 'ball', 'cat'], max: true, cam: [BASE, 1.0, 0.8], ring: { dog: 'n', ball: 'a' }, say: 'e19' },
    { merk: 'merk', face: { max: 'laugh' }, hop: 'dog', mood: { dog: 'happy' }, say: 'e20' },
    { face: { max: 'laugh' }, trig: { max: 'wave' }, hop: 'dog', say: 't05' },
    { calm: ['max'] },
  ] },
];

const { lines: _l, boards: _b, strips: _s, acts: _a, ...rest } = short;
const out = { ...rest, title: 'Who chases whom?', start: { title: 'Who chases whom?', text: 'What the accusative is, why you already know it from English, and how the German article shows who does what – explained in English, with German examples, tips, typical mistakes and a bonus. Then you make the animals play.' }, lines, strips, boards, acts };
fs.writeFileSync(here + 'lines.json', JSON.stringify(out, null, 1));
const need = Object.entries(lines).filter(([, l]) => !l.audio).map(([k]) => k);
console.log(Object.keys(lines).length, 'lines,', acts.length, 'acts; to record:', need.join(' ') || 'none');
for (const [id, l] of Object.entries(lines)) if (l.who === N) for (const m of l.text.matchAll(/\{de:([^}]*)\}/g)) if (m[1].trim().split(/\s+/).length < 2) console.log('SHORT GERMAN PART', id, m[1]);

// scene format v1 (docs/scene-format.md): the shortcuts above, compiled into the closed vocabulary every player reads
{ const { compileScene } = await import(new URL('../../../tools/scene-compile.mjs', import.meta.url)); const f = here + 'lines.json';
  fs.writeFileSync(f, JSON.stringify(compileScene(JSON.parse(fs.readFileSync(f, 'utf8')), 'k17'), null, 1) + '\n'); }
