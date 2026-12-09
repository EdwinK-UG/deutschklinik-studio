// Kap 18 (id 5) · Modalverben · LONG, German. Written on its own (not a translation of the English long script):
// it opens like a class – a story first (Liv plans her day), then what modal verbs mean and where you meet them –
// and goes into more detail than the short film. Run: node .local/scenes/k05-long/script.mjs → lines.json
// (keeps the recorded audio of lines whose text has not changed; character lines shared with the short film reuse
// its recordings).
import fs from 'node:fs';
// base.json + base/audio: the lines, strips and boards this film shares with the archived short version (frozen copy,
// 24 Nov 2026; the short versions are in .local/release-backups/20261124-short-pilots-k5-k17).
const here = new URL('.', import.meta.url).pathname, short = JSON.parse(fs.readFileSync(here + 'base.json', 'utf8'));
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };

const L = {
  // ---- Einstieg
  e01: ['elisa', 'Hallo und herzlich willkommen! Heute geht es um eine kleine Gruppe von Verben, die du jeden Tag brauchst: die Modalverben. Können, müssen, dürfen, wollen, sollen und möchten.'],
  e02: ['elisa', 'Das ist Liv. Sie plant gerade ihren Tag. Was will sie heute machen? Was muss sie machen? Und was kann sie richtig gut?'],
  i01: ['liv', 'Ich {v:will} heute {t:schwimmen}.'],
  i02: ['liv', 'Aber zuerst {v:muss} ich {t:putzen}.'],
  i03: ['liv', 'Und am Abend? Ich {v:kann} gut {t:tanzen}!'],
  e03: ['elisa', 'Wollen, müssen, können: Das sind Modalverben. Sie sagen nicht nur, was Liv macht. Sie sagen, wie sie es meint: Ist es ein Wunsch, eine Pflicht oder etwas, das sie kann?'],
  e04: ['elisa', 'Du hörst sie überall. Im Café sagst du: Ich möchte einen Kaffee. Auf einem Schild liest du: Hier darf man nicht parken. Und im Kurs fragst du: Kann ich das Fenster aufmachen?'],
  e05: ['elisa', 'Jedes Modalverb hat seine eigene Bedeutung. Können ist eine Fähigkeit oder eine Möglichkeit. Müssen ist eine Pflicht. Dürfen ist eine Erlaubnis. Wollen ist ein Wunsch oder ein Plan. Sollen ist ein Auftrag von einer anderen Person. Und möchten ist ein höflicher Wunsch.'],
  e06: ['elisa', 'Modalverben verändern aber auch den Satz. Wie, das zeigt uns Meister Anton in seiner Werkstatt. Komm mit!'],
  // ---- Die Klammer
  e07: ['elisa', 'Das ist die Werkstatt von Meister Anton. Hier baut er Möbel – und heute auch Sätze.'],
  a01: 'a01', l01: 'l01',
  e08: ['elisa', 'Ein ganz normaler Satz. Das Verb {v:koche} steht auf Position 2.'],
  e09: ['elisa', 'Jetzt sagt Liv, dass sie das heute vorhat. Dafür nimmt sie das Modalverb wollen.'],
  l02: 'l02', a02: 'a02',
  e10: ['elisa', 'Was ist passiert? Das Modalverb {v:will} steht jetzt auf Position 2. Das Verb {t:kochen} wandert ans Ende, und zwar im Infinitiv, also in der Grundform.'],
  e11: ['elisa', 'Die zwei Verben halten den Satz zusammen, wie eine Klammer. Alles andere steht dazwischen: heute, Suppe. Das nennen wir die Satzklammer.'],
  a09: ['anton', 'Und ich {v:möchte} jetzt einen Kaffee {t:trinken}.'],
  t01: ['elisa', 'Ein kleiner Trick für jeden Satz: Zähl die Verben. Ist ein Modalverb dabei, steht es auf Position 2. Das zweite Verb wandert ganz ans Ende.'],
  e12: ['elisa', 'Das funktioniert mit jedem Modalverb. Ich {v:kann} heute Suppe {t:kochen}. Ich {v:muss} heute Suppe {t:kochen}. Ich {v:möchte} heute Suppe {t:kochen}.'],
  // ---- Das Vokalrad
  e13: ['elisa', 'Jetzt zu den Formen. Bei ich, du und er, sie, es ändern vier Modalverben ihren Vokal: können, müssen, dürfen und wollen.'],
  a03: 'a03', l03: 'l03',
  e14: ['elisa', 'Aus können wird {v:kann}, aus müssen wird {v:muss}. Genauso bei dürfen und wollen: ich {v:darf}, ich {v:will}.'],
  n01: 'n01', n02: 'n02',
  e15: ['elisa', 'Hast du es gehört? Lena sagt: wir {v:können}. Im Plural kommt der alte Vokal zurück: wir {v:können}, ihr {v:könnt}, sie {v:können}.'],
  e16: ['elisa', 'Zwei Modalverben machen es dir leicht: sollen und möchten. Sie ändern den Vokal nie. Ich {v:soll}, wir {v:sollen}. Ich {v:möchte}, wir {v:möchten}.'],
  t02: ['elisa', 'Ein Trick zum Merken: Ich kann, ich muss, ich darf, ich will. Vier kurze Wörter, jedes mit einem neuen Vokal. Sag sie dreimal laut, dann sitzen sie!'],
  // ---- Ohne Endung
  e17: ['elisa', 'Noch etwas ist besonders: Bei ich und bei er, sie, es hat das Modalverb keine Endung. Kein e, kein t.'],
  a04: 'a04', n03: 'n03',
  e18: ['elisa', 'Ich {v:kann}, sie {v:kann}: die gleiche Form. Eine Endung gibt es nur bei du und ihr: du {v:kannst}, ihr {v:könnt}.'],
  e19: ['elisa', 'Hier ist die ganze Tabelle von können. Schau sie dir in Ruhe an.'],
  t03: ['elisa', 'Ein typischer Fehler: er kannt, oder ich kanne. Das gibt es nicht! Bei ich und bei er, sie, es bleibt das Modalverb ganz kurz, ohne Endung.'],
  // ---- man
  a05: 'a05',
  e20: ['elisa', 'Man heißt: alle Leute, jede Person. Du siehst das oft auf Schildern, im Zug, im Park, im Museum. Das Verb hat die gleiche Form wie bei er, sie, es: man {v:darf}, man {v:muss}.'],
  a06: 'a06', l05: 'l05',
  e24b: ['elisa', 'Solche Schilder siehst du überall. Hier darf man nicht parken. Hier darf man nicht telefonieren. Und nach der Arbeit muss man aufräumen.'],
  // ---- Fragen
  n04: 'n04', a07: 'a07',
  e21: ['elisa', 'Bei einer Ja/Nein-Frage steht das Modalverb ganz vorn, auf Position 1. Der Infinitiv bleibt am Ende. Und schau: Das trennbare Verb {t:aufmachen} steht am Ende wieder zusammen.'],
  l06: 'l06', a08: 'a08',
  e22: ['elisa', 'Mit einem Fragewort wie wann, wo oder was steht das Fragewort vorn. Das Modalverb steht wieder auf Position 2.'],
  // ---- Typische Fehler
  l07: ['liv', 'Ich {v:will} {t:gehen} nach Hause!'],
  e25: ['elisa', 'Hm, fast! Hör mal: Zwei Verben. Wohin muss gehen?'],
  l08: ['liv', 'Ich {v:will} nach Hause {t:gehen}!'],
  a10: ['anton', 'Genau! Die Klammer ist zu.'],
  e26: ['elisa', 'Merk dir: Das Modalverb steht immer auf Position 2, und der Infinitiv wartet ganz hinten. Alles andere steht in der Mitte: nach Hause, heute, morgen früh.'],
  // ---- Bonus
  a11: ['anton', 'Heute {v:musst} du nicht {t:putzen}, Liv.'],
  l09: ['liv', 'Juhu!'],
  e27: ['elisa', 'Und hier ein Bonus-Tipp: Muss nicht und darf nicht sind nicht dasselbe. Du musst nicht putzen heißt: Es ist nicht nötig. Aber hier darf man nicht rauchen heißt: Es ist verboten!'],
  // ---- Zusammenfassung
  e23: ['elisa', 'Fassen wir zusammen. Erstens: Das Modalverb steht auf Position 2, der Infinitiv am Ende. Zweitens: Bei ich und er, sie, es gibt es oft einen anderen Vokal und keine Endung. Drittens: Bei der Ja/Nein-Frage steht das Modalverb auf Position 1. Und viertens: Muss nicht ist nicht nötig, darf nicht ist verboten.'],
  e24: ['elisa', 'Und jetzt denk an deinen Tag. Was willst du heute machen? Was musst du machen? Sag es laut, mit Klammer!'],
  e28: ['elisa', 'Jetzt bist du dran! Tippe auf Mitspielen und bau selbst die Klammer. Unten im Kapitel findest du bei Üben noch mehr Aufgaben, und mit Neu bekommst du immer neue Sätze. Im Wörterbuch kannst du jedes Modalverb mit Als Karte lernen üben.'],
};
for (const id of Object.keys(short.lines)) if (/^[pr]\d/.test(id)) L[id] = id;     // practice lines as in the short film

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
  i1: [['Ich', 'n'], ['will', 'v'], ['heute', 'x'], ['schwimmen', 't']],
  i2: [['Zuerst', 'x'], ['muss', 'v'], ['ich', 'n'], ['putzen', 't']],
  i3: [['Ich', 'n'], ['kann', 'v'], ['gut', 'x'], ['tanzen', 't']],
  k1: [['Ich', 'n'], ['möchte', 'v'], ['jetzt', 'x'], ['einen Kaffee', 'x'], ['trinken', 't']],
  w1: [['Ich', 'n'], ['will', 'v'], ['gehen', 't', 'gehen'], ['nach Hause', 'x', 'haus']],
  w2: [['Ich', 'n'], ['will', 'v'], ['nach Hause', 'x', 'haus'], ['gehen', 't', 'gehen']],
  b1: [['Heute', 'x'], ['musst', 'v'], ['du', 'n'], ['nicht', 'x'], ['putzen', 't']] };
const B = short.boards;
const boards = {
  e01: { title: 'Heute: Modalverben', items: [{ cards: [['kann', 'können'], ['muss', 'müssen'], ['darf', 'dürfen'], ['will', 'wollen'], ['soll', 'sollen'], ['moechte', 'möchten']].map(([icon, t]) => ({ icon, t, at: t.replace(/^./, (c) => c.toUpperCase()) === 'Können' ? 'Können' : t })) }] },
  e02: { items: [{ cards: [{ icon: 'will', t: 'wollen?', at: 'will sie' }, { icon: 'muss', t: 'müssen?', at: 'muss sie' }, { icon: 'kann', t: 'können?', at: 'kann sie' }] }] },
  e03: { title: 'Was meint Liv?', items: [{ cards: [{ icon: 'will', t: '{v:wollen}: ein Wunsch', at: 'Wunsch' }, { icon: 'muss', t: '{v:müssen}: eine Pflicht', at: 'Pflicht' }, { icon: 'kann', t: '{v:können}: das kann sie', at: 'das sie kann' }] }] },
  e04: { title: 'Modalverben im Alltag', items: [{ cards: [{ pic: 'kaffee', icon: 'moechte', t: 'Ich {v:möchte} einen Kaffee.', at: 'Im Café' }, { pic: 'parken', icon: 'darf', t: 'Hier {v:darf} man nicht {t:parken}.', at: 'Schild' }, { pic: 'fenster', icon: 'kann', t: '{v:Kann} ich das Fenster {t:aufmachen}?', at: 'im Kurs' }] }] },
  e05: { title: 'Was bedeuten sie?', items: [{ cards: [['kann', 'können', 'Fähigkeit · Möglichkeit', 'Können ist'], ['muss', 'müssen', 'Pflicht', 'Müssen ist'], ['darf', 'dürfen', 'Erlaubnis', 'Dürfen ist'], ['will', 'wollen', 'Wunsch · Plan', 'Wollen ist'], ['soll', 'sollen', 'Auftrag', 'Sollen ist'], ['moechte', 'möchten', 'höflicher Wunsch', 'möchten ist']].map(([icon, v, t, at]) => ({ icon, t: `{v:${v}}\n${t}`, at })) }] },
  e07: B.e01,
  e08: { items: [{ strip: 's1', steps: [{ at: 'koche', mark: 'koche', label: 'Position 2' }] }] },
  e09: B.e02,
  e10: { title: 'Die Satzklammer', items: [{ strip: 's2', steps: [{ at: 'will', mark: 'will', label: 'Position 2' }, { at: 'kochen', mark: 'koche', label: 'Ende · Infinitiv' }] }] },
  e11: { title: 'Die Satzklammer', items: [{ strip: 's2', steps: [{ at: 'Die zwei', mark: 'will', label: 'Position 2' }, { at: 'Klammer', mark: 'koche', label: 'Ende' }, { at: 'Klammer', clamp: true }] }] },
  e12: { title: 'Mit jedem Modalverb', items: [{ chips: [{ t: 'Ich {v:kann} heute Suppe {t:kochen}.', at: 'Ich kann' }, { t: 'Ich {v:muss} heute Suppe {t:kochen}.', at: 'Ich muss' }, { t: 'Ich {v:möchte} heute Suppe {t:kochen}.', at: 'Ich möchte' }] }] },
  e13: B.e04,
  e14: { title: 'Singular: ein anderer Vokal', items: [{ wheels: B.e04.items[0].wheels, at: ['kann', 'muss', 'darf', 'will'] }] },
  e15: { title: 'Plural: der Vokal kommt zurück', items: [{ rows: [{ c: ['ich', 'k{e:a}nn'] }, { c: ['wir', 'k{e:ö}nnen'], at: 'Plural' }, { c: ['ihr', 'k{e:ö}nnt'], at: 'ihr' }, { c: ['sie', 'k{e:ö}nnen'], at: 'sie können' }] }] },
  e16: { title: 'Immer gleich', items: [{ rows: [{ c: ['ich · wir', 's{e:o}ll · s{e:o}llen'], at: 'Ich soll' }, { c: ['ich · wir', 'm{e:ö}chte · m{e:ö}chten'], at: 'Ich möchte' }] }] },
  e17: B.e07,
  e18: { items: [{ rows: [{ c: ['ich', 'kann {e:–}'], at: 'Ich kann' }, { c: ['sie', 'kann {e:–}'], at: 'sie kann' }, { c: ['du', 'kann{e:st}'], at: 'du kannst' }, { c: ['ihr', 'könn{e:t}'], at: 'ihr könnt' }] }] },
  e19: { title: 'können', items: [{ rows: [{ c: ['ich', 'kann'] }, { c: ['du', 'kann{e:st}'] }, { c: ['er · sie · es · man', 'kann'] }, { c: ['wir', 'können'] }, { c: ['ihr', 'könn{e:t}'] }, { c: ['sie · Sie', 'können'] }] }] },
  e20: { title: 'man', items: [{ pic: 'leute' }, { chips: [{ t: 'man = alle Leute', at: 'alle Leute' }, { t: 'man {v:darf}', at: 'man darf' }, { t: 'man {v:muss}', at: 'man muss' }] }] },
  e21: { title: 'Ja/Nein-Frage', items: [{ strip: 's9', steps: [{ at: 'Position 1', mark: 'Soll', label: 'Position 1' }, { at: 'Infinitiv', mark: 'aufmachen', label: 'Ende' }, { at: 'zusammen', clamp: true }] }] },
  e22: B.e11,
  e23: { title: 'Zusammenfassung', items: [{ rows: [{ c: ['1', '{v:Modalverb} auf Position 2 · {t:Infinitiv} am Ende'], at: 'Erstens' }, { c: ['2', 'ich · er · sie · es: k{e:a}nn, ohne Endung'], at: 'Zweitens' }, { c: ['3', 'Ja/Nein-Frage: {v:Modalverb} auf Position 1'], at: 'Drittens' }, { c: ['4', '{v:muss} nicht = nicht nötig · {v:darf} nicht = verboten'], at: 'viertens' }] }] },
  t01: { title: 'Trick: Verben zählen', items: [{ chips: [{ t: '1 Verb: Ich {v:koche} Suppe.', at: 'Zähl' }, { t: '2 Verben: Ich {v:will} Suppe {t:kochen}.', at: 'Modalverb dabei' }] }, { strip: 's2', steps: [{ at: 'Position 2', mark: 'will', label: 'Position 2' }, { at: 'ganz ans Ende', mark: 'koche', label: 'Ende' }, { at: 'Ende', clamp: true }] }] },
  t02: { title: 'Zum Merken', items: [{ chips: [{ t: 'ich k{e:a}nn', at: 'Ich kann' }, { t: 'ich m{e:u}ss', at: 'ich muss' }, { t: 'ich d{e:a}rf', at: 'ich darf' }, { t: 'ich w{e:i}ll', at: 'ich will' }] }, { chips: [{ t: '3 × laut sagen!', at: 'dreimal' }] }] },
  t03: { title: 'Typischer Fehler', items: [{ rows: [{ c: ['✗', 'er kann{e:t}'], at: 'er kannt' }, { c: ['✗', 'ich kann{e:e}'], at: 'ich kanne' }, { c: ['✓', 'ich · er · sie · es {v:kann}'], at: 'ganz kurz' }] }] },
  e24b: { title: 'Schilder', items: [{ cards: [{ pic: 'parken', icon: 'nicht', t: 'Hier {v:darf} man nicht {t:parken}.', at: 'nicht parken' }, { pic: 'telefonieren', icon: 'nicht', t: 'Hier {v:darf} man nicht {t:telefonieren}.', at: 'telefonieren' }, { pic: 'aufraeumen', icon: 'muss', t: 'Man {v:muss} {t:aufräumen}.', at: 'aufräumen' }] }] },
  e26: { title: 'Die Satzklammer', items: [{ strip: 'w2', steps: [{ at: 'Position 2', mark: 'will', label: 'Position 2' }, { at: 'ganz hinten', mark: 'gehen', label: 'Ende' }, { at: 'Mitte', mark: 'haus', label: 'Mitte' }, { at: 'Mitte', clamp: true }] }] },
  e27: { title: 'Bonus-Tipp', items: [{ cards: [{ pic: 'putzen', icon: 'muss', t: '{v:muss} nicht = nicht nötig', at: 'nicht nötig' }, { pic: 'rauchen', icon: 'nicht', t: '{v:darf} nicht = verboten', at: 'verboten' }] }] },
  e28: { title: 'So übst du weiter', items: [{ chips: [{ t: '▶ Mitspielen', at: 'Mitspielen' }, { t: 'Üben · Neu', at: 'Üben' }, { t: 'Wörterbuch · Als Karte lernen', at: 'Als Karte' }] }] },
  e24: { items: [{ cards: [{ icon: 'will', t: 'Ich {v:will} heute …', at: 'willst du' }, { icon: 'muss', t: 'Ich {v:muss} heute …', at: 'musst du' }] }] },
};

// the staging, act by act (grammatik/buehne/regie.js)
const acts = [
  { name: 'Heute: Modalverben', cast: ['liv'], beats: [
    { place: { liv: [0.9, { left: false }] }, cam: [0.9, 1.0, 0.1], say: 'e01' },
    { face: { liv: 'happy' }, trig: { liv: 'think' }, say: 'e02' },
    { face: { liv: 'laugh' }, line: 'i01', kind: 'think', pic: 'schwimmen', icon: 'will', strip: 'i1' },
    { face: { liv: 'sad' }, line: 'i02', kind: 'think', pic: 'putzen', icon: 'muss', strip: 'i2' },
    { face: { liv: 'laugh' }, trig: { liv: 'cheer' }, line: 'i03', pic: 'tanzen', icon: 'kann', strip: 'i3' },
    { calm: ['liv'], say: 'e03' },
    { say: 'e04' },
    { say: 'e05' },
    { trig: { liv: 'wave' }, say: 'e06' },
  ] },
  { name: 'Die Klammer', cast: ['anton', 'liv'], beats: [
    { place: { liv: [-2.6, { left: false, show: false }] }, cam: [1.6, 1.0, 2.5], say: 'e07' },
    { trig: { anton: 'wave' }, face: { anton: 'happy' }, run: { liv: 0.8 }, say: 'a01', sayOpt: { frame: false } },
    { face: { liv: 'happy' }, line: 'l01', pic: 'suppe', strip: 's1' },
    { say: 'e08' },
    { say: 'e09' },
    { face: { liv: 'laugh' }, line: 'l02', kind: 'think', pic: 'suppe', icon: 'will', strip: 's2' },
    { calm: ['liv'], face: { anton: 'laugh' }, say: 'a02' },
    { calm: ['anton'], say: 'e10' },
    { say: 'e11' },
    { say: 'e12' },
    { face: { anton: 'happy' }, line: 'a09', pic: 'kaffee', icon: 'moechte', strip: 'k1' },
    { say: 't01' },
    { merk: 'merk', wait: 2.2 },
  ] },
  { name: 'Das Vokalrad', cast: ['anton', 'liv'], need: ['lena'], beats: [
    { place: { liv: [0.8, { left: false }] }, cam: [1.6, 1.0, 1.0], say: 'e13' },
    { trig: { anton: 'pull' }, line: 'a03', pic: 'reparieren', icon: 'kann', strip: 's3' },
    { face: { liv: 'sad' }, line: 'l03', kind: 'think', pic: 'aufstehen', icon: 'muss', strip: 's4' },
    { calm: ['liv'], say: 'e14' },
    { place: { lena: ['door+0.5', { d: -0.25, left: false, show: false }] }, cam: [-0.6, 1.0, 1.6], turn: { liv: true }, walk: { lena: -0.2 } },
    { turn: { lena: false }, trig: { lena: 'wave' }, face: { lena: 'happy' }, say: 'n01' },
    { face: { liv: 'laugh' }, line: 'n02', pic: 'zusammen', icon: 'kann', strip: 's5' },
    { calm: ['liv'], cam: [1.5, 1.0, 1.2], say: 'e15' },
    { say: 'e16' },
    { face: { liv: 'laugh', lena: 'laugh' }, say: 't02' },
    { calm: ['liv', 'lena'] },
  ] },
  { name: 'Ohne Endung', cast: ['anton', 'liv', 'lena'], beats: [
    { place: { lena: [-0.2, { d: 0.05, left: false }], liv: [0.9, { left: false }] }, cam: [1.5, 1.0, 1.0], say: 'e17' },
    { saw: 3, line: 'a04', pic: 'saegen', icon: 'kann', strip: 's6' },
    { trig: { lena: 'point' }, turn: { liv: true }, face: { liv: 'laugh' }, line: 'n03', pic: 'malen', icon: 'kann', strip: 's6b', sayOpt: { frame: ['lena', 'liv'] } },
    { calm: ['liv'], say: 'e18' },
    { say: 'e19', wait: 2.5 },
    { say: 't03' },
  ] },
  { name: 'man', cast: ['anton', 'liv'], beats: [
    { place: { liv: [-2.9, { left: true }], anton: [-4.2, { left: true }] }, cam: [-4.0, 1.0, 1.2] },
    { trig: { anton: 'point' }, line: 'a05', pic: 'rauchen', icon: 'nicht', strip: 's7', sayOpt: { frame: false } },
    { say: 'e20' },
    { sign: { key: 'aufräumen', pic: 'aufraeumen', glow: true }, trig: { anton: 'point' }, line: 'a06', pic: 'aufraeumen', icon: 'muss', strip: 's8', sayOpt: { frame: false } },
    { sweep: true, face: { liv: 'sad' }, say: 'l05', sayOpt: { frame: false } },
    { calm: ['liv'], say: 'e24b' },
  ] },
  { name: 'Fragen', cast: ['anton', 'liv', 'lena'], beats: [
    { place: { anton: [0.3, { d: -0.1, left: true }], liv: [-0.8, { left: false }], lena: [-1.9, { d: 0.05, left: false }] }, cam: [-1.5, 1.0, 1.2] },
    { line: 'n04', pic: 'fenster', icon: 'soll', strip: 's9' },
    { face: { anton: 'laugh' }, say: 'a07' },
    { calm: ['anton'], walk: { lena: 'window+0.35' } },
    { turn: { lena: true }, trig: { lena: 'pull' }, wait: 0.5 },
    { window: true, turn: { lena: false } },
    { say: 'e21' },
    { line: 'l06', kind: 'think', pic: 'essen', icon: 'kann', strip: 's10' },
    { face: { anton: 'laugh' }, say: 'a08' },
    { calm: ['anton'], say: 'e22' },
  ] },
  { name: 'Typische Fehler', cast: ['anton', 'liv'], beats: [
    { place: { liv: [0.9, { left: false }] }, cam: [1.5, 1.0, 1.0], face: { liv: 'happy' }, line: 'l07', strip: 'w1' },
    { face: { liv: 'surprised' }, trig: { liv: 'think' }, say: 'e25' },
    { face: { liv: 'laugh' }, line: 'l08', strip: 'w2' },
    { calm: ['liv'], face: { anton: 'laugh' }, trig: { anton: 'clap' }, say: 'a10' },
    { calm: ['anton'], say: 'e26' },
  ] },
  { name: 'Bonus-Tipp', cast: ['anton', 'liv'], beats: [
    { place: { liv: [0.9, { left: false }] }, cam: [1.5, 1.0, 1.0], face: { anton: 'happy' }, line: 'a11', pic: 'putzen', icon: 'muss', strip: 'b1' },
    { face: { liv: 'laugh' }, trig: { liv: 'cheer' }, say: 'l09' },
    { calm: ['liv'], say: 'e27' },
  ] },
  { name: 'Zusammenfassung', cast: ['anton', 'liv', 'lena'], beats: [
    { place: { lena: [-0.2, { d: 0.05, left: false }], liv: [0.9, { left: false }] }, cam: [1.5, 1.0, 1.0], say: 'e23' },
    { face: { liv: 'laugh' }, say: 'e24' },
    { face: { anton: 'laugh', liv: 'laugh', lena: 'laugh' }, trig: { anton: 'clap' }, say: 'e28' },
    { calm: ['anton', 'liv', 'lena'] },
  ] },
];

const { lines: _l, boards: _b, strips: _s, acts: _a, ...rest } = short;
const out = { ...rest, title: 'Die Klammer-Werkstatt', start: { title: 'Die Klammer-Werkstatt', text: 'Was sind Modalverben, wofür brauchst du sie, und wie bauen sie den Satz? Mit Tipps, typischen Fehlern und einem Bonus. Danach baust du selbst Sätze.' }, lines, strips, boards, acts };
fs.writeFileSync(here + 'lines.json', JSON.stringify(out, null, 1));
const need = Object.entries(lines).filter(([, l]) => !l.audio).map(([k]) => k);
console.log(Object.keys(lines).length, 'lines,', acts.length, 'acts; to record:', need.join(' ') || 'none');

// scene format v1 (docs/scene-format.md): the shortcuts above, compiled into the closed vocabulary every player reads
{ const { compileScene } = await import(new URL('../../../tools/scene-compile.mjs', import.meta.url)); const f = here + 'lines.json';
  fs.writeFileSync(f, JSON.stringify(compileScene(JSON.parse(fs.readFileSync(f, 'utf8')), 'k05'), null, 1) + '\n'); }
