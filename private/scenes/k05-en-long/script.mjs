// Kap 18 (id 5) · modal verbs · LONG, English explanations with German examples. Written on its own, for English
// speakers (not a translation of the German long script): it opens with what learners already know from English
// ("I can dance") and shows the one place where German does it differently, then the meanings, then the details.
// German inside narrator lines is marked {de:…} and is always a phrase of two words or more, so the split recording
// speaks it with the German voice (tools/split-voice.cjs).
// Run: node .local/scenes/k05-en-long/script.mjs → lines.json
import fs from 'node:fs';
// base.json + base/audio: the lines, strips and boards this film shares with the archived short version (frozen copy,
// 24 Nov 2026; the short versions are in .local/release-backups/20261124-short-pilots-k5-k17).
const here = new URL('.', import.meta.url).pathname, short = JSON.parse(fs.readFileSync(here + 'base.json', 'utf8'));
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const N = 'narrator';
const DE = JSON.parse(fs.readFileSync(here + '../k05-long/lines.json', 'utf8'));   // the German film: its new character lines

const L = {
  // ---- Today's topic
  e01: [N, "Hi, and welcome! Today's topic is one you'll use every single day in German: modal verbs. Little words like {de:ich kann}, {de:ich muss} and {de:ich will}."],
  e02: [N, "Good news first: you already use them in English. Can, must, want to. Here's Liv. Listen to what she says about herself."],
  i01: ['liv', 'Ich {v:kann} richtig gut {t:tanzen}!', 'I can dance really well!'],
  e03: [N, "In English, can and dance sit right next to each other: I can dance really well. In German they split up. {de:Ich kann} stays near the front, and the dancing, {de:gut tanzen}, moves to the very end of the sentence."],
  e04: [N, "Keep that picture in your head. It's the big rule of today, and we'll come back to it in a minute."],
  e05: [N, "But first, what do these verbs actually mean? {de:Ich kann} means I can, I'm able to. {de:Ich muss} means I have to. {de:Ich darf} means I'm allowed to. {de:Ich will} means I want to, or I'm planning to. {de:Ich soll} means someone else wants me to. And {de:ich möchte} means I'd like to. That's the polite one."],
  e06: [N, "You'll hear them everywhere. In a café: {de:Ich möchte einen Kaffee}. On a sign: {de:Hier darf man nicht parken}. And in your German class, you might ask: {de:Kann ich das Fenster aufmachen?}"],
  e07: [N, "Now let's see the big rule in action, in Master Anton's workshop."],
  // ---- The clamp
  e08: [N, "This is Master Anton. He builds furniture, and today he's building sentences too."],
  a01: 'a01', l01: 'l01',
  e09: [N, "A normal German sentence. The verb, {de:ich koche}, is in position two."],
  e10: [N, "Now Liv wants to say this is her plan for today, so she adds {de:ich will}."],
  l02: 'l02', a02: 'a02',
  e11: [N, "Here's what happened. The modal verb, {de:ich will}, takes position two. The main verb jumps to the very end and goes back to its dictionary form, the infinitive: {de:Suppe kochen}."],
  e12: [N, "The two verbs hold the sentence like a clamp, with everything else squeezed in between. In German it's called {de:die Satzklammer}. It's exactly what happened with {de:Ich kann richtig gut tanzen}."],
  e13: [N, "And it works the same way with every modal verb. {de:Ich kann heute Suppe kochen}. {de:Ich muss heute Suppe kochen}. {de:Ich möchte heute Suppe kochen}."],
  a09: ['anton', 'Und ich {v:möchte} jetzt einen Kaffee {t:trinken}.', "And I'd like to drink a coffee now."],
  t01: [N, "Here's a little trick for any sentence: count the verbs. If one of them is a modal verb, it takes position two, and the other verb goes all the way to the end."],
  // ---- The vowel wheel
  e14: [N, "Now for the forms. Four modal verbs change their vowel when you talk about yourself, about you, or about one other person: {de:können, müssen, dürfen und wollen}."],
  a03: 'a03', l03: 'l03',
  e15: [N, "So {de:wir können} turns into {de:ich kann}, and {de:wir müssen} into {de:ich muss}. The same happens with {de:ich darf} and {de:ich will}."],
  n01: 'n01', n02: 'n02',
  e16: [N, "Did you catch that? {de:Wir können}. In the plural, the original vowel comes back: {de:wir können, ihr könnt, sie können}."],
  e17: [N, "And two of them never change their vowel at all, which is good news for you: {de:ich soll, wir sollen}, and {de:ich möchte, wir möchten}."],
  t02: [N, "A trick to remember them: {de:ich kann, ich muss, ich darf, ich will}. Four short words, each with its own new vowel. Say them out loud three times, and they'll stick."],
  // ---- No ending
  e18: [N, "Here's something English speakers find easy. With I and with he, she or it, there's no ending at all: {de:ich kann, er kann}. Just like English: I can, he can."],
  a04: 'a04', n03: 'n03',
  e19: [N, "The only endings come with you, {de:du kannst}, and with you all, {de:ihr könnt}."],
  e20: [N, "Here's the whole table in one place. Take a moment to look at it."],
  t03: [N, "A typical mistake: {de:er kannt}, or {de:ich kanne}. Those forms don't exist! With I and with he, she or it, the modal verb stays short, with no ending."],
  // ---- man
  a05: 'a05',
  e21: [N, "You'll see this on signs all over Germany. {de:Man darf}, {de:man muss}. It means people in general, like you in you can't smoke here. And it takes the same form as he or she."],
  a06: 'a06', l05: 'l05',
  e21b: [N, "You'll see signs like these everywhere. {de:Hier darf man nicht parken}. {de:Hier darf man nicht telefonieren}. And after work: {de:Man muss aufräumen}."],
  // ---- Questions
  n04: 'n04', a07: 'a07',
  e22: [N, "To ask a yes or no question, the modal verb jumps to the very front, and the infinitive still waits at the end: {de:Soll ich das Fenster aufmachen?} English does something similar: Shall I open the window?"],
  l06: 'l06', a08: 'a08',
  e23: [N, "With a question word like {de:wann, wo oder was}, the question word comes first, and the modal verb is back in position two: {de:Wann können wir essen?}"],
  // ---- Typical mistakes
  l07: ['liv', 'Ich {v:will} {t:gehen} nach Hause!', 'I want go home! (wrong order)'],
  m01: [N, "Hmm, almost! That's English word order: I want to go home. But in German, the second verb doesn't stay next to the modal verb. Where does it go?"],
  l08: ['liv', 'Ich {v:will} nach Hause {t:gehen}!', 'I want to go home!'],
  a10: ['anton', 'Genau! Die Klammer ist zu.', 'Exactly! The clamp is shut.'],
  m02: [N, "So remember: the modal verb sits in position two, and the infinitive waits at the very end. Everything else goes in the middle: {de:nach Hause}, {de:heute Abend}, {de:morgen früh}."],
  // ---- Bonus tip
  a11: ['anton', 'Heute {v:musst} du nicht {t:putzen}, Liv.', "You don't have to clean today, Liv."],
  l09: ['liv', 'Juhu!', 'Yay!'],
  b01: [N, "And here's a bonus tip: two false friends. {de:Du musst nicht putzen} doesn't mean you must not clean. It means you don't have to. When something is forbidden, German says {de:darf nicht}: {de:Hier darf man nicht rauchen}. And {de:ich will} always means I want, never I will."],
  // ---- Summary
  e24: [N, "Let's sum up. One: the modal verb in position two, the infinitive at the end. Two: with I and he, she or it, often a new vowel and never an ending. Three: in a yes or no question, the modal verb comes first. And four: {de:muss nicht} means not necessary, {de:darf nicht} means forbidden."],
  e25: [N, "Now think about your own day. What do you want to do today? What do you have to do? Say it out loud, with the clamp: {de:Ich will heute}, and your plan at the very end."],
  f01: [N, "Now it's your turn! Tap Play along and build the clamp yourself. Further down in the chapter, under Practise, you'll find more exercises, and New always gives you fresh sentences. And in the dictionary, you can learn every modal verb with Study as a card."],
};
for (const id of Object.keys(short.lines)) if (/^[pr]\d/.test(id)) L[id] = id;

const lines = {};
for (const [id, v] of Object.entries(L)) {
  const ln = typeof v === 'string' ? { ...short.lines[v] } : { who: v[0], text: v[1], ...(v[2] ? { en: v[2] } : {}) };
  const prev = old.lines[id];
  if (prev && prev.text === ln.text && prev.who === ln.who) Object.assign(ln, { audio: prev.audio, hash: prev.hash });
  else if (typeof v === 'string' && short.lines[v].audio) { fs.mkdirSync(here + 'audio', { recursive: true }); fs.copyFileSync(here + 'base/' + short.lines[v].audio, here + 'audio/' + id + '.mp3'); ln.audio = 'audio/' + id + '.mp3'; }
  else if (DE.lines[id] && DE.lines[id].who === ln.who && DE.lines[id].text === ln.text && DE.lines[id].audio) { fs.mkdirSync(here + 'audio', { recursive: true }); fs.copyFileSync(here + '../k05-long/' + DE.lines[id].audio, here + 'audio/' + id + '.mp3'); Object.assign(ln, { audio: 'audio/' + id + '.mp3', hash: DE.lines[id].hash }); }
  else { delete ln.audio; delete ln.hash; }
  lines[id] = ln;
}

const strips = { ...short.strips,
  en1: [['I', 'n'], ['can', 'v', 'kann'], ['dance', 't', 'tanzen'], ['really well', 'x']],
  i1: [['Ich', 'n'], ['kann', 'v'], ['richtig gut', 'x'], ['tanzen', 't']],
  k1: [['Ich', 'n'], ['möchte', 'v'], ['jetzt', 'x'], ['einen Kaffee', 'x'], ['trinken', 't']],
  w1: [['Ich', 'n'], ['will', 'v'], ['gehen', 't', 'gehen'], ['nach Hause', 'x', 'haus']],
  w2: [['Ich', 'n'], ['will', 'v'], ['nach Hause', 'x', 'haus'], ['gehen', 't', 'gehen']],
  b1: [['Heute', 'x'], ['musst', 'v'], ['du', 'n'], ['nicht', 'x'], ['putzen', 't']] };
const B = short.boards;
const boards = {
  e01: { title: 'Today: modal verbs', items: [{ cards: [{ icon: 'kann', t: 'ich {v:kann}', at: 'ich kann' }, { icon: 'muss', t: 'ich {v:muss}', at: 'ich muss' }, { icon: 'will', t: 'ich {v:will}', at: 'ich will' }] }] },
  e02: { items: [{ chips: [{ t: 'can', at: 'Can' }, { t: 'must', at: 'must' }, { t: 'want to', at: 'want to' }] }] },
  e03: { title: 'English vs. German', items: [
    { strip: 'en1', steps: [{ at: 'can and dance', mark: 'kann', label: 'can' }, { at: 'next to each other', mark: 'tanzen', label: 'together' }] },
    { strip: 'i1', steps: [{ at: 'Ich kann', mark: 'kann', label: 'front' }, { at: 'very end', mark: 'tanzen', label: 'the end' }] }] },
  e04: { items: [{ strip: 'i1', steps: [{ at: 'picture', mark: 'kann', label: 'position 2' }, { at: 'big rule', mark: 'tanzen', label: 'end' }, { at: 'big rule', clamp: true }] }] },
  e05: { title: 'What do they mean?', items: [{ cards: [['kann', 'ich kann', 'I can', 'Ich kann'], ['muss', 'ich muss', 'I have to', 'Ich muss'], ['darf', 'ich darf', "I'm allowed to", 'Ich darf'], ['will', 'ich will', 'I want to', 'Ich will'], ['soll', 'ich soll', "I'm supposed to", 'Ich soll'], ['moechte', 'ich möchte', "I'd like to", 'ich möchte']].map(([icon, de, t, at]) => ({ icon, t: `{de:${de}}\n${t}`, at })) }] },
  e06: { title: 'Out and about', items: [{ cards: [{ pic: 'kaffee', icon: 'moechte', t: 'Ich {v:möchte} einen Kaffee.', at: 'café' }, { pic: 'parken', icon: 'darf', t: 'Hier {v:darf} man nicht {t:parken}.', at: 'sign' }, { pic: 'fenster', icon: 'kann', t: '{v:Kann} ich das Fenster {t:aufmachen}?', at: 'class' }] }] },
  e08: B.e01,
  e09: { items: [{ strip: 's1', steps: [{ at: 'ich koche', mark: 'koche', label: 'position 2' }] }] },
  e10: B.e02,
  e11: { title: 'The sentence clamp', items: [{ strip: 's2', steps: [{ at: 'takes position two', mark: 'will', label: 'position 2' }, { at: 'very end', mark: 'koche', label: 'end · infinitive' }] }] },
  e12: { title: 'Die Satzklammer', items: [{ strip: 's2', steps: [{ at: 'two verbs', mark: 'will', label: 'position 2' }, { at: 'clamp', mark: 'koche', label: 'end' }, { at: 'clamp', clamp: true }] }, { strip: 'i1', steps: [{ at: 'exactly', mark: 'kann', label: '' }, { at: 'exactly', clamp: true }] }] },
  e13: { title: 'Every modal verb', items: [{ chips: [{ t: 'Ich {v:kann} heute Suppe {t:kochen}.', at: 'Ich kann' }, { t: 'Ich {v:muss} heute Suppe {t:kochen}.', at: 'Ich muss' }, { t: 'Ich {v:möchte} heute Suppe {t:kochen}.', at: 'Ich möchte' }] }] },
  t01: { title: 'Trick: count the verbs', items: [{ chips: [{ t: '1 verb: Ich {v:koche} Suppe.', at: 'count the verbs' }, { t: '2 verbs: Ich {v:will} Suppe {t:kochen}.', at: 'modal verb' }] }, { strip: 's2', steps: [{ at: 'position two', mark: 'will', label: 'position 2' }, { at: 'to the end', mark: 'koche', label: 'end' }, { at: 'to the end', clamp: true }] }] },
  e14: B.e04,
  e15: { title: 'Singular: a new vowel', items: [{ wheels: B.e04.items[0].wheels, at: ['ich kann', 'ich muss', 'ich darf', 'ich will'] }] },
  e16: { title: 'Plural: the vowel comes back', items: [{ rows: [{ c: ['ich', 'k{e:a}nn'] }, { c: ['wir', 'k{e:ö}nnen'], at: 'plural' }, { c: ['ihr', 'k{e:ö}nnt'], at: 'ihr' }, { c: ['sie', 'k{e:ö}nnen'], at: 'sie können' }] }] },
  e17: { title: 'Never changes', items: [{ rows: [{ c: ['ich · wir', 's{e:o}ll · s{e:o}llen'], at: 'ich soll' }, { c: ['ich · wir', 'm{e:ö}chte · m{e:ö}chten'], at: 'ich möchte' }] }] },
  t02: { title: 'To remember', items: [{ chips: [{ t: 'ich k{e:a}nn', at: 'ich kann' }, { t: 'ich m{e:u}ss', at: 'ich muss' }, { t: 'ich d{e:a}rf', at: 'ich darf' }, { t: 'ich w{e:i}ll', at: 'ich will' }] }, { chips: [{ t: '3 × out loud!', at: 'three times' }] }] },
  t03: { title: 'A typical mistake', items: [{ rows: [{ c: ['✗', 'er kann{e:t}'], at: 'er kannt' }, { c: ['✗', 'ich kann{e:e}'], at: 'ich kanne' }, { c: ['✓', 'ich · er · sie · es {v:kann}'], at: 'stays short' }] }] },
  e21b: { title: 'Signs', items: [{ cards: [{ pic: 'parken', icon: 'nicht', t: 'Hier {v:darf} man nicht {t:parken}.', at: 'nicht parken' }, { pic: 'telefonieren', icon: 'nicht', t: 'Hier {v:darf} man nicht {t:telefonieren}.', at: 'telefonieren' }, { pic: 'aufraeumen', icon: 'muss', t: 'Man {v:muss} {t:aufräumen}.', at: 'aufräumen' }] }] },
  m02: { title: 'Die Satzklammer', items: [{ strip: 'w2', steps: [{ at: 'position two', mark: 'will', label: 'position 2' }, { at: 'very end', mark: 'gehen', label: 'end' }, { at: 'middle', mark: 'haus', label: 'middle' }, { at: 'middle', clamp: true }] }] },
  b01: { title: 'Bonus tip: false friends', items: [{ cards: [{ pic: 'putzen', icon: 'muss', t: "{v:muss} nicht = don't have to", at: "don't have to" }, { pic: 'rauchen', icon: 'nicht', t: '{v:darf} nicht = must not', at: 'forbidden' }, { icon: 'will', t: 'ich {v:will} = I want', at: 'always means' }] }] },
  f01: { title: 'Keep practising', items: [{ chips: [{ t: '▶ Play along', at: 'Play along' }, { t: 'Practise · New', at: 'Practise' }, { t: 'Dictionary · Study as a card', at: 'Study as a card' }] }] },
  e18: { title: 'No ending', items: [{ rows: [{ c: ['ich', 'kann {e:–}'], at: 'ich kann' }, { c: ['er · sie · es', 'kann {e:–}'], at: 'er kann' }, { c: ['I · he', 'can · can'], at: 'Just like' }] }] },
  e19: { items: [{ rows: [{ c: ['du', 'kann{e:st}'], at: 'du kannst' }, { c: ['ihr', 'könn{e:t}'], at: 'ihr könnt' }] }] },
  e20: { title: 'können', items: [{ rows: [{ c: ['ich', 'kann'] }, { c: ['du', 'kann{e:st}'] }, { c: ['er · sie · es · man', 'kann'] }, { c: ['wir', 'können'] }, { c: ['ihr', 'könn{e:t}'] }, { c: ['sie · Sie', 'können'] }] }] },
  e21: { title: 'man', items: [{ pic: 'leute' }, { chips: [{ t: 'man {v:darf}', at: 'Man darf' }, { t: 'man {v:muss}', at: 'man muss' }, { t: 'man = people in general', at: 'people' }] }] },
  e22: { title: 'Yes/no question', items: [{ strip: 's9', steps: [{ at: 'very front', mark: 'Soll', label: 'position 1' }, { at: 'at the end', mark: 'aufmachen', label: 'end' }, { at: 'Soll ich', clamp: true }] }] },
  e23: B.e11,
  e24: { title: 'Summary', items: [{ rows: [{ c: ['1', '{v:modal verb} position 2 · {t:infinitive} at the end'], at: 'One' }, { c: ['2', 'ich · er · sie · es: k{e:a}nn, no ending'], at: 'Two' }, { c: ['3', 'yes/no question: {v:modal verb} first'], at: 'Three' }, { c: ['4', "{v:muss} nicht = not necessary · {v:darf} nicht = forbidden"], at: 'four' }] }] },
  e25: { items: [{ cards: [{ icon: 'will', t: 'Ich {v:will} heute …', at: 'want to do' }, { icon: 'muss', t: 'Ich {v:muss} heute …', at: 'have to do' }] }] },
};

// the staging: the English opener happens in the workshop with Liv dancing, not in a day plan
const acts = [
  { name: "Today's topic", cast: ['liv'], beats: [
    { place: { liv: [0.9, { left: false }] }, cam: [0.9, 1.0, 0.1], say: 'e01' },
    { face: { liv: 'happy' }, say: 'e02' },
    { face: { liv: 'laugh' }, trig: { liv: 'cheer' }, line: 'i01', pic: 'tanzen', icon: 'kann', strip: 'i1' },
    { calm: ['liv'], say: 'e03' },
    { say: 'e04' },
    { trig: { liv: 'think' }, say: 'e05' },
    { say: 'e06' },
    { trig: { liv: 'wave' }, say: 'e07' },
  ] },
  { name: 'The clamp', cast: ['anton', 'liv'], beats: [
    { place: { liv: [-2.6, { left: false, show: false }] }, cam: [1.6, 1.0, 2.5], say: 'e08' },
    { trig: { anton: 'wave' }, face: { anton: 'happy' }, run: { liv: 0.8 }, say: 'a01', sayOpt: { frame: false } },
    { face: { liv: 'happy' }, line: 'l01', pic: 'suppe', strip: 's1' },
    { say: 'e09' },
    { say: 'e10' },
    { face: { liv: 'laugh' }, line: 'l02', kind: 'think', pic: 'suppe', icon: 'will', strip: 's2' },
    { calm: ['liv'], face: { anton: 'laugh' }, say: 'a02' },
    { calm: ['anton'], say: 'e11' },
    { say: 'e12' },
    { say: 'e13' },
    { face: { anton: 'happy' }, line: 'a09', pic: 'kaffee', icon: 'moechte', strip: 'k1' },
    { say: 't01' },
    { merk: 'merk', wait: 2.2 },
  ] },
  { name: 'The vowel wheel', cast: ['anton', 'liv'], need: ['lena'], beats: [
    { place: { liv: [0.8, { left: false }] }, cam: [1.6, 1.0, 1.0], say: 'e14' },
    { trig: { anton: 'pull' }, line: 'a03', pic: 'reparieren', icon: 'kann', strip: 's3' },
    { face: { liv: 'sad' }, line: 'l03', kind: 'think', pic: 'aufstehen', icon: 'muss', strip: 's4' },
    { calm: ['liv'], say: 'e15' },
    { place: { lena: ['door+0.5', { d: -0.25, left: false, show: false }] }, cam: [-0.6, 1.0, 1.6], turn: { liv: true }, walk: { lena: -0.2 } },
    { turn: { lena: false }, trig: { lena: 'wave' }, face: { lena: 'happy' }, say: 'n01' },
    { face: { liv: 'laugh' }, line: 'n02', pic: 'zusammen', icon: 'kann', strip: 's5' },
    { calm: ['liv'], cam: [1.5, 1.0, 1.2], say: 'e16' },
    { say: 'e17' },
    { face: { liv: 'laugh', lena: 'laugh' }, say: 't02' },
    { calm: ['liv', 'lena'] },
  ] },
  { name: 'No ending', cast: ['anton', 'liv', 'lena'], beats: [
    { place: { lena: [-0.2, { d: 0.05, left: false }], liv: [0.9, { left: false }] }, cam: [1.5, 1.0, 1.0], say: 'e18' },
    { saw: 3, line: 'a04', pic: 'saegen', icon: 'kann', strip: 's6' },
    { trig: { lena: 'point' }, turn: { liv: true }, face: { liv: 'laugh' }, line: 'n03', pic: 'malen', icon: 'kann', strip: 's6b', sayOpt: { frame: ['lena', 'liv'] } },
    { calm: ['liv'], say: 'e19' },
    { say: 'e20', wait: 2.5 },
    { say: 't03' },
  ] },
  { name: 'man', cast: ['anton', 'liv'], beats: [
    { place: { liv: [-2.9, { left: true }], anton: [-4.2, { left: true }] }, cam: [-4.0, 1.0, 1.2] },
    { trig: { anton: 'point' }, line: 'a05', pic: 'rauchen', icon: 'nicht', strip: 's7', sayOpt: { frame: false } },
    { say: 'e21' },
    { sign: { key: 'aufräumen', pic: 'aufraeumen', glow: true }, trig: { anton: 'point' }, line: 'a06', pic: 'aufraeumen', icon: 'muss', strip: 's8', sayOpt: { frame: false } },
    { sweep: true, face: { liv: 'sad' }, say: 'l05', sayOpt: { frame: false } },
    { calm: ['liv'], say: 'e21b' },
  ] },
  { name: 'Questions', cast: ['anton', 'liv', 'lena'], beats: [
    { place: { anton: [0.3, { d: -0.1, left: true }], liv: [-0.8, { left: false }], lena: [-1.9, { d: 0.05, left: false }] }, cam: [-1.5, 1.0, 1.2] },
    { line: 'n04', pic: 'fenster', icon: 'soll', strip: 's9' },
    { face: { anton: 'laugh' }, say: 'a07' },
    { calm: ['anton'], walk: { lena: 'window+0.35' } },
    { turn: { lena: true }, trig: { lena: 'pull' }, wait: 0.5 },
    { window: true, turn: { lena: false } },
    { say: 'e22' },
    { line: 'l06', kind: 'think', pic: 'essen', icon: 'kann', strip: 's10' },
    { face: { anton: 'laugh' }, say: 'a08' },
    { calm: ['anton'], say: 'e23' },
  ] },
  { name: 'Typical mistakes', cast: ['anton', 'liv'], beats: [
    { place: { liv: [0.9, { left: false }] }, cam: [1.5, 1.0, 1.0], face: { liv: 'happy' }, line: 'l07', strip: 'w1' },
    { face: { liv: 'surprised' }, trig: { liv: 'think' }, say: 'm01' },
    { face: { liv: 'laugh' }, line: 'l08', strip: 'w2' },
    { calm: ['liv'], face: { anton: 'laugh' }, trig: { anton: 'clap' }, say: 'a10' },
    { calm: ['anton'], say: 'm02' },
  ] },
  { name: 'Bonus tip', cast: ['anton', 'liv'], beats: [
    { place: { liv: [0.9, { left: false }] }, cam: [1.5, 1.0, 1.0], face: { anton: 'happy' }, line: 'a11', pic: 'putzen', icon: 'muss', strip: 'b1' },
    { face: { liv: 'laugh' }, trig: { liv: 'cheer' }, say: 'l09' },
    { calm: ['liv'], say: 'b01' },
  ] },
  { name: 'Summary', cast: ['anton', 'liv', 'lena'], beats: [
    { place: { lena: [-0.2, { d: 0.05, left: false }], liv: [0.9, { left: false }] }, cam: [1.5, 1.0, 1.0], say: 'e24' },
    { face: { liv: 'laugh' }, say: 'e25' },
    { face: { anton: 'laugh', liv: 'laugh', lena: 'laugh' }, trig: { anton: 'clap' }, say: 'f01' },
    { calm: ['anton', 'liv', 'lena'] },
  ] },
];

const { lines: _l, boards: _b, strips: _s, acts: _a, ...rest } = short;
const out = { ...rest, title: 'The clamp workshop', start: { title: 'The clamp workshop', text: 'What modal verbs mean, where you meet them, and how they shape a German sentence – explained in English, with German examples, tips, typical mistakes and a bonus. Then you build sentences yourself.' }, lines, strips, boards, acts };
fs.writeFileSync(here + 'lines.json', JSON.stringify(out, null, 1));
const need = Object.entries(lines).filter(([, l]) => !l.audio).map(([k]) => k);
console.log(Object.keys(lines).length, 'lines,', acts.length, 'acts; to record:', need.join(' ') || 'none');
// every German part of a narrator line: two words or more (a single German word risks an English accent)
for (const [id, l] of Object.entries(lines)) if (l.who === N) for (const m of l.text.matchAll(/\{de:([^}]*)\}/g)) if (m[1].trim().split(/\s+/).length < 2) console.log('SHORT GERMAN PART', id, m[1]);

// scene format v1 (docs/scene-format.md): the shortcuts above, compiled into the closed vocabulary every player reads
{ const { compileScene } = await import(new URL('../../../tools/scene-compile.mjs', import.meta.url)); const f = here + 'lines.json';
  fs.writeFileSync(f, JSON.stringify(compileScene(JSON.parse(fs.readFileSync(f, 'utf8')), 'k05'), null, 1) + '\n'); }
