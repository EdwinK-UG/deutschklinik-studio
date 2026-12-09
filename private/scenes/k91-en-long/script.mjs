// k91 · Negating a whole sentence or just one part with nicht (B2 Kapitel 6) · LONG, English.
// Lines come word-for-word from .local/films-b2c1/en/k91.md; staging is shared with ../k91-long/staging.mjs.
// Run: node .local/scenes/k91-en-long/script.mjs            → lines.json (format v1)
//      node .local/scenes/k91-en-long/script.mjs --record   → reuses DE character audio and records missing EN lines
import fs from 'node:fs';
import { film, readScript, STAGING } from '../k91-long/staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';
import { reuse, record, report } from '../en-audio.mjs';

const here = new URL('.', import.meta.url).pathname, DEDIR = here + '../k91-long/';
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const DE = JSON.parse(fs.readFileSync(DEDIR + 'lines.json', 'utf8'));
const md = fs.readFileSync(here + '../../films-b2c1/en/k91.md', 'utf8');

const lines = {
  ...readScript(md, 'narrator'),
  i01: { who: 'huber', text: 'Schauen wir uns den Wochenplan gemeinsam an. Schieben wir jedes nicht an seinen richtigen Platz.',
    gloss: 'Let’s look at the weekly plan together and slide every nicht into its right place.' },
  ok1: { who: 'huber', text: 'Klick – sitzt.', gloss: 'Click – right in place.' },
  ok2: { who: 'huber', text: 'Abgehakt.', gloss: 'Ticked off.' },
  ok3: { who: 'huber', text: 'Genau richtig.', gloss: 'Spot on.' },
  fin: { who: 'huber', text: 'Der Wochenplan stimmt wieder – und den Kuchen essen wir jetzt drüben im Park. Danke fürs Mitspielen!',
    gloss: 'The weekly plan is back in order – and now we’ll eat the cake across the street in the park. Thanks for playing along!' },
};
reuse(lines, old, DE, DEDIR, here);

const strips = {
  s_mitte: [['Ich', 'n'], ['{v:habe}', 'v'], ['{d:Ihnen} die Rechnung', 'x'], ['gestern wegen der Panne', 'x'], ['{e:nicht}', 'x', 'ni'], ['{t:geschickt}.', 't', 't']],
};

const boards = {
  e02: { title: 'Three times nicht – three places', items: [
    { rows: [
      { c: ['before place', 'Lena {v:kommt} heute {e:nicht} ins Büro.'], at: 'Three times' },
      { c: ['before verb 2', 'Er {v:hat} ihn gestern {e:nicht} {t:geschickt}.'], at: 'different place' },
      { c: ['at the front', '{e:Nicht} Jonas sollte den Bericht schicken, sondern ich.'], at: 'last time' },
    ] },
  ] },
  e03: { title: 'Why you need nicht', items: [
    { cards: [
      { pic: 'telefonieren', t: 'Ich {v:kann} heute leider {e:nicht} {t:kommen}.\nI’m afraid I can’t come today.', at: 'cancel' },
      { pic: 'email', t: 'Die Rechnung {v:ist} {e:nicht} {t:angekommen}.\nThe invoice hasn’t arrived.', at: 'complain' },
      { pic: 'rede', t: '{e:Nicht} am Montag, sondern am Dienstag.\nNot on Monday, but on Tuesday.', at: 'correct' },
    ] },
  ] },
  e04: { title: 'A question to think about', items: [
    { chips: [{ t: 'Where does {e:nicht} go?', at: 'question' }] },
    { rows: [{ c: ['?', 'Why does the meaning change when nicht moves?'], at: 'right place' }] },
  ] },
  e05: { title: 'Satznegation · whole statement', items: [
    { rows: [
      { c: ['whole', 'Die Kaffeemaschine {v:funktioniert} {e:nicht}.'], at: 'whole statement' },
      { c: ['place', '→ as far {e:right} as possible · otherwise right at the end'], at: 'far right' },
    ] },
  ] },
  e06: { title: 'Before the second verb part', items: [
    { rows: [
      { c: ['1 verb', 'Ich {v:kenne} den neuen Techniker {e:nicht}. · I don’t know him.'], at: 'Techniker' },
      { c: ['verb part 2', 'Ich {v:habe} den Bericht {e:nicht} {t:gelesen}. · I haven’t read it.'], at: 'second verb part' },
    ] },
  ] },
  e07: { title: 'The fixed border in the middle', items: [
    { rows: [
      { c: ['LEFT', 'pronouns · definite objects · time · reason (known)'], at: 'left of nicht' },
      { c: ['border', '| {e:nicht} |'], at: 'border' },
      { c: ['RIGHT', 'manner · place · Verbgefährte'], at: 'Mostly' },
    ] },
  ] },
  e08: { title: 'Known things stay on the left', items: [
    { strip: 's_mitte', steps: [
      { at: 'Everything blue', mark: 'ni', label: 'nicht' },
      { at: 'second verb part', mark: 't', label: 'verb part 2' },
    ] },
    { rows: [{ c: ['left', 'pronoun · definite object · time · reason'], at: 'left' }] },
  ] },
  e10: { title: 'Right of nicht: manner and place', items: [
    { rows: [
      { c: ['place', 'Lena {v:kommt} heute wegen der Erkältung {e:nicht} ins Büro.'], at: 'places' },
      { c: ['manner', 'Sie {v:arbeitet} {e:nicht} gern von zu Hause.'], at: 'gern' },
    ] },
  ] },
  e11: { title: 'Right in the middle of tekamolo', items: [
    { chips: [{ t: 'te – ka – {e:nicht} – mo – lo', at: 'tekamolo' }] },
    { rows: [{ c: ['middle', 'time · reason · {e:nicht} · manner · place'], at: 'middle' }] },
  ] },
  e12: { title: 'Also RIGHT: the Verbgefährte', items: [
    { rows: [
      { c: ['right', 'close partners of the verb stand to the right of {e:nicht}'], at: 'close partners' },
      { c: ['pairs', '{e:nicht} Auto fahren · {e:nicht} müde sein · {e:nicht} auf den Bus warten'], at: 'pairs' },
    ] },
  ] },
  e13: { title: 'Pronoun left – partner right', items: [
    { rows: [
      { c: ['left', '{e:mich} = pronoun → left of nicht'], at: 'mich' },
      { c: ['right', 'Ich {v:kümmere} mich heute {e:nicht} {e:um alte Berichte}. (Verbgefährte)'], at: 'belongs' },
    ] },
  ] },
  e14: { title: 'Teilnegation · just one part', items: [
    { rows: [
      { c: ['rule', '{e:nicht} goes right before the part it negates – wherever it stands'], at: 'Teilnegation' },
    ] },
  ] },
  e15: { title: 'Move nicht, change the meaning', items: [
    { rows: [
      { c: ['Who?', '{e:Nicht ich} bringe den Kuchen, sondern Herr Berger.'], at: 'Nicht ich' },
      { c: ['When?', 'Ich bringe ihn {e:nicht morgen}, sondern übermorgen.'], at: 'nicht morgen' },
      { c: ['What?', 'Ich bringe {e:nicht den Kuchen}, sondern die Torte.'], at: 'nicht den Kuchen' },
    ] },
  ] },
  e16: { title: 'Stress + sondern', items: [
    { chips: [{ t: '{e:NICHT MORGEN}, sondern …', at: 'stress' }] },
    { rows: [{ c: ['correction', 'stressed part + {e:sondern} with the right information'], at: 'sondern' }] },
  ] },
  e17: { title: 'Whole sentence vs. partial negation', items: [
    { rows: [
      { c: ['whole', 'Ich bringe ihn morgen {e:nicht} ins Büro.'], at: 'whole sentence' },
      { c: ['one part', 'Ich bringe ihn {e:nicht} INS BÜRO, sondern zu Lena nach Hause.'], at: 'only the stress' },
    ] },
  ] },
  e18: { title: 'Mistake 1: time to the right', items: [
    { morph: [{ t: '✗ Ich bin {e:nicht} am Wochenende ins Büro gekommen. (sondern …?)', to: '✓ Ich {v:bin} am Wochenende {e:nicht} ins Büro {t:gekommen}.', toAt: 'the time', fx: 'flip' }] },
  ] },
  e19: { title: 'Mistake 2: splitting a pair', items: [
    { morph: [{ t: '✗ Ich konnte am Wochenende Klavier {e:nicht} üben.', to: '✓ Ich {v:konnte} am Wochenende {e:nicht} Klavier {t:üben}.', toAt: 'The place', fx: 'flip' }] },
  ] },
  e20: { title: 'Two classics', items: [
    { morph: [
      { t: '✗ Ich kenne {e:nicht} den neuen Techniker.', to: '✓ Ich {v:kenne} den neuen Techniker {e:nicht}.', toAt: 'definite article', fx: 'flip' },
      { t: '✗ Ich arbeite gern {e:nicht} allein.', to: '✓ Ich {v:arbeite} {e:nicht} gern allein.', toAt: 'And gern', fx: 'flip' },
    ] },
  ] },
  e21: { title: 'Eselsbrücke · memory rule', items: [
    { chips: [{ t: 'te – ka – {e:nicht} – mo – lo', at: 'little rule' }] },
    { rows: [
      { c: ['border', 'known things left · how and where right'], at: 'left' },
      { c: ['1 part', 'Teilnegation: {e:nicht} in front + stress + sondern'], at: 'just one part' },
    ] },
  ] },
  e22: { title: 'Summary', items: [
    { rows: [
      { c: ['1', 'Satznegation: {e:nicht} as far right as possible · otherwise at the end'], at: 'One' },
      { c: ['2', 'left: pronouns · definite objects · time · reason'], at: 'Two' },
      { c: ['3', 'right: manner · place · Verbgefährte'], at: 'Three' },
      { c: ['4', 'Teilnegation: {e:nicht} right before that part · stress · sondern'], at: 'four' },
    ] },
  ] },
  e23: { title: 'Bonus tip: nicht nur … sondern auch', items: [
    { chips: [{ t: '{e:nicht nur} …, {e:sondern auch} …', at: 'not only' }] },
    { rows: [{ c: ['effect', 'not only …, but also … (makes the second part strong)'], at: 'two things' }] },
  ] },
  e24: { title: 'Keep practising', items: [
    { chips: [
      { t: 'Üben · Neu', at: 'Üben' },
      { t: 'Sprechen', at: 'Sprechen' },
    ] },
  ] },
  e25: { items: [{ chips: [{ t: '▶ Play along', at: 'Play along' }] }] },
};

const practice = [
  { part: 'type', kind: 'type', src: 'p01', cue: 'Negate the whole sentence: „Die Kaffeemaschine funktioniert.“',
    ok: ['Die Kaffeemaschine funktioniert nicht'], end: '.',
    chips: ['Die Kaffeemaschine', 'funktioniert', 'nicht'],
    bad: {
      'Nicht die Kaffeemaschine funktioniert': 'That would be a partial negation (sondern …). For the whole sentence, {e:nicht} goes right at the end.',
    },
    hint: 'Die Kaffeemaschine {v:funktioniert} {e:nicht}', react: ['r01', 'r01b'], pic: 'kaffee' },
  { part: 'choice', kind: 'choice', src: 'p02', q: 'Negate the whole statement: ___',
    options: ['Lena kommt heute nicht ins Büro.', 'Lena kommt nicht heute ins Büro.', 'Lena kommt heute ins Büro nicht.'], right: 0, end: '',
    why: {
      1: 'The time (heute) goes to the left of {e:nicht} – before heute it sounds like sondern morgen.',
      2: 'The place (ins Büro) goes to the right of {e:nicht}: heute {e:nicht} ins Büro.',
    },
    react: 'r02', pic: 'plan' },
  { part: 'type', kind: 'type', src: 'p03', cue: 'Negate the whole sentence: „Ich habe den Bericht gelesen.“',
    ok: ['Ich habe den Bericht nicht gelesen'], end: '.',
    chips: ['Ich', 'habe', 'den Bericht', 'nicht', 'gelesen'],
    bad: {
      'Ich habe nicht den Bericht gelesen': 'The definite object (den Bericht) goes on the left; {e:nicht} stands right before gelesen.',
      'Ich habe den Bericht gelesen nicht': 'The participle gelesen stays right at the end; {e:nicht} stands before it.',
    },
    hint: 'Ich {v:habe} den Bericht {e:nicht} {t:gelesen}', react: ['r03', 'r03b'], pic: 'bericht' },
  { part: 'act', kind: 'choice', src: 'p04', q: '„Herr Berger arbeitet ___ allein.“',
    options: ['nicht gern', 'gern nicht'], right: 0,
    why: { 1: 'gern is the manner, so it stands to the right of {e:nicht}: {e:nicht} gern.' },
    react: ['r04', 'r04b'], pic: 'zusammen' },
  { part: 'choice', kind: 'choice', src: 'p05', q: 'Negate the whole statement: ___',
    options: [
      'Er hat ihr die Datei gestern nicht geschickt.',
      'Er hat nicht ihr die Datei gestern geschickt.',
      'Er hat ihr nicht die Datei gestern geschickt.',
    ], right: 0, end: '',
    why: {
      1: 'The pronoun (ihr), definite object (die Datei) and time (gestern) all stand to the left of {e:nicht}.',
      2: 'die Datei and gestern also belong on the left of {e:nicht}, right up to geschickt.',
    },
    react: 'r05', pic: 'email' },
  { part: 'type', kind: 'type', src: 'p06', cue: 'Move only the word nicht: „Jonas konnte am Wochenende Klavier nicht üben.“',
    ok: ['Jonas konnte am Wochenende nicht Klavier üben'], end: '.',
    chips: ['Jonas', 'konnte', 'am Wochenende', 'nicht', 'Klavier', 'üben'],
    bad: {
      'Jonas konnte am Wochenende Klavier nicht üben': 'Klavier üben is a pair: {e:nicht} goes in front of the whole pair, never inside it.',
      'Jonas konnte nicht am Wochenende Klavier üben': 'am Wochenende (time) stays to the left of {e:nicht}.',
    },
    hint: 'Jonas {v:konnte} am Wochenende {e:nicht} Klavier {t:üben}', react: ['r06', 'r06b'], pic: 'klavier' },
  { part: 'type', kind: 'type', src: 'p07', cue: 'Move only the word nicht: „Frau Huber hat sich um die Post nicht gekümmert.“',
    ok: ['Frau Huber hat sich nicht um die Post gekümmert'], end: '.',
    chips: ['Frau Huber', 'hat', 'sich', 'nicht', 'um die Post', 'gekümmert'],
    bad: {
      'Frau Huber hat sich um die Post nicht gekümmert': 'um die Post belongs firmly to sich kümmern and goes to the right of {e:nicht}.',
      'Frau Huber hat nicht sich um die Post gekümmert': 'The pronoun sich goes to the left of {e:nicht}.',
    },
    hint: 'Frau Huber {v:hat} sich {e:nicht} um die Post {t:gekümmert}', react: ['r07', 'r07b'], pic: 'post' },
  { part: 'type', kind: 'type', src: 'p08', cue: 'Herr Berger asks: „Sind Sie am Freitag nach Wien gefahren?“ Answer with „Nein, ich“ and negate the whole statement.',
    ok: ['Nein, ich bin am Freitag nicht nach Wien gefahren'], end: '.',
    chips: ['Nein,', 'ich', 'bin', 'am Freitag', 'nicht', 'nach Wien', 'gefahren'],
    bad: {
      'Nein, ich bin nicht am Freitag nach Wien gefahren': 'The time (am Freitag) goes left of {e:nicht}, the place (nach Wien) right.',
      'Nein, ich bin am Freitag nach Wien nicht gefahren': 'The direction nach Wien stands to the right of {e:nicht}: {e:nicht} nach Wien gefahren.',
    },
    hint: 'Nein, ich {v:bin} am Freitag {e:nicht} nach Wien {t:gefahren}', react: 'r08', pic: 'fahrplan' },
  { part: 'choice', kind: 'choice', src: 'p09', q: '„Frau Huber bringt den Kuchen nicht morgen, sondern übermorgen.“ What is being negated here? ___',
    options: ['die Zeit', 'der Kuchen', 'die ganze Aussage'], right: 0, end: '',
    why: {
      1: '{e:nicht} stands right before morgen, not before den Kuchen.',
      2: 'With {e:nicht} morgen, sondern übermorgen, only the time is negated (partial negation).',
    },
    react: ['r09', 'r09b'], pic: 'kuchen' },
  { part: 'type', kind: 'type', src: 'p10', cue: 'Herr Berger says: „Lena fährt am Montag nach Wien.“ But she’s going to Berlin. Correct him with nicht … sondern.',
    ok: [
      'Lena fährt am Montag nicht nach Wien, sondern nach Berlin',
      'Nein, Lena fährt am Montag nicht nach Wien, sondern nach Berlin',
      'Sie fährt am Montag nicht nach Wien, sondern nach Berlin',
      'Nein, sie fährt am Montag nicht nach Wien, sondern nach Berlin',
    ], end: '.',
    chips: ['Lena', 'fährt', 'am Montag', 'nicht', 'nach Wien,', 'sondern', 'nach Berlin'],
    bad: {
      'Lena fährt nicht am Montag nach Wien, sondern nach Berlin': 'You are correcting the city, not the day: {e:nicht} nach Wien, sondern nach Berlin.',
      'Lena fährt am Montag nicht nach Wien sondern nach Berlin': 'Almost! Put a comma before sondern.',
    },
    hint: 'Lena {v:fährt} am Montag {e:nicht} nach Wien, sondern nach Berlin', react: 'r10', pic: 'karte' },
];

const T = {
  narrator: 'narrator', lines, strips, boards, practice,
  cue: {
    e01in: 'Herr Berger',
    e02three: 'Three times', e02diff: 'different place', e02last: 'last time',
    e05slide: 'slider', e05end: 'very end',
    e06v2: 'second verb part', e06bef: 'right before',
    e07border: 'border', e07left: 'left of nicht',
    e08glide: 'glides',
    e10bump: 'bumps',
    e14one: 'single part', e14where: 'wherever',
    e18time: 'the time',
    e22one: 'One', e22two: 'Two', e22three: 'Three',
    e25plan: 'weekly plan', e25play: 'Play along',
  },
  acts: [
    'Monday morning at the office',
    'Negating the whole statement',
    'The border in the middle',
    'The Verbgefährte goes right',
    'Negating just one part',
    'Tips & typical mistakes',
    'Eselsbrücke',
    'Summary',
    'Bonus tip',
    'Keep practising',
  ],
};
const F = film(T);
const out = {
  chapter: 91, level: 'B2', lang: 'en', title: 'Negating a whole sentence or just one part with nicht',
  start: {
    title: 'Monday morning at the office',
    text: 'Where nicht goes in German: the fixed border between left and right in sentence negation (te – ka – nicht – mo – lo), and partial negation with sondern. Then help Frau Huber sort out the weekly plan.',
  },
  lines, strips, boards,
  parts: {
    choice: 'Tap the answer that fits.',
    act: 'Tap an option – and watch what happens.',
    type: 'Write the whole sentence with nicht in the right place.',
  },
  why: {
    form: 'Te – ka – nicht – mo – lo: known things stand left of {e:nicht}; manner, place and Verbgefährte stand right.',
    type: 'Watch the border: pronouns, definite objects, time and reason on the left – manner, place and Verbgefährte on the right.',
    caps: 'Almost! Check your capital and small letters.',
    t_end: 'The second verb part belongs right at the end.',
    v_2: 'The conjugated verb goes in position 2.',
    first: 'Start with the given beginning.',
    mid: 'Slide {e:nicht} between the left and right halves.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k91', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
if (process.argv.includes('--record')) await record(here, v1);
report(v1);
