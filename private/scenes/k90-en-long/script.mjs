// k90 · Close partners of the verb and where they go (B2 Kapitel 5) · LONG, English.
// Lines come word-for-word from .local/films-b2c1/en/k90.md; staging is shared with ../k90-long/staging.mjs.
// Run: node .local/scenes/k90-en-long/script.mjs            → lines.json (format v1)
//      node .local/scenes/k90-en-long/script.mjs --record   → reuses DE character audio and records missing EN lines
import fs from 'node:fs';
import { film, readScript, STAGING } from '../k90-long/staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';
import { reuse, record, report } from '../en-audio.mjs';

const here = new URL('.', import.meta.url).pathname, DEDIR = here + '../k90-long/';
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const DE = JSON.parse(fs.readFileSync(DEDIR + 'lines.json', 'utf8'));
const md = fs.readFileSync(here + '../../films-b2c1/en/k90.md', 'utf8');

const lines = {
  ...readScript(md, 'narrator'),
  i01: { who: 'opa', text: 'Fünf Bretter auf einmal! Setzen wir jeden Verbgefährten auf seinen reservierten Platz.',
    gloss: 'Five boards at once! Let’s put every Verbgefährte in its reserved seat.' },
  ok1: { who: 'opa', text: 'Schach! Sitzt.', gloss: 'Check! Right in place.' },
  ok2: { who: 'opa', text: 'Starker Zug.', gloss: 'Strong move.' },
  ok3: { who: 'opa', text: 'Schach! Genau da.', gloss: 'Check! Right there.' },
  fin: { who: 'berger', text: 'Alle fünf Partien gewonnen, Sepp – hier ist Ihr Pokal! Danke fürs Mitspielen.',
    gloss: 'All five games won, Sepp – here’s your cup! Thanks for playing along.' },
};
reuse(lines, old, DE, DEDIR, here);

const strips = {
  s_opa: [['Letztes Jahr', 'x'], ['{v:haben}', 'v'], ['wir', 'n'], ['hier bis Mitternacht', 'x'], ['{e:Schach}', 'x', 'vg'], ['{t:gespielt}.', 't', 't']],
  s_spielt: [['Opa', 'n'], ['{v:spielt}', 'v'], ['jeden Samstag', 'x'], ['mit den Nachbarn', 'x'], ['{e:Schach}.', 'x', 'vg']],
  s_gespielt: [['Opa', 'n'], ['{v:hat}', 'v'], ['am Samstag', 'x'], ['mit den Nachbarn', 'x'], ['{e:Schach}', 'x', 'vg'], ['{t:gespielt}.', 't', 't']],
  s_entsch: [['Der Vorstand', 'n'], ['{v:hat}', 'v'], ['gestern', 'x'], ['nach langer Diskussion', 'x'], ['{e:eine Entscheidung}', 'x', 'vg'], ['{t:getroffen}.', 't', 't']],
  s_neben: [['…, dass', 'c'], ['du dich', 'n'], ['gestern', 'x'], ['{e:darum}', 'x', 'vg'], ['{t:gekümmert}', 't', 't'], ['{v:hast}.', 'v', 'v']],
};

const boards = {
  e02: { title: 'Like a couple right at the back', items: [
    { strip: 's_opa', steps: [
      { at: 'like a couple', mark: 'vg', label: 'reserviert' },
      { at: 'like a couple', mark: 't', label: 'verb part 2' },
    ] },
    { rows: [{ c: ['✗', 'Wir haben Schach hier bis Mitternacht gespielt.'], at: 'does not' }] },
  ] },
  e03: { title: 'Pairs everywhere', items: [
    { cards: [
      { pic: 'gitarre', t: 'Ich {v:spiele} seit zwei Jahren {e:Gitarre}.\nI’ve been playing the guitar for two years.', at: 'hobbies' },
      { pic: 'treffen', t: 'Wir {v:haben} gestern {e:eine Entscheidung} {t:getroffen}.\nWe made a decision yesterday.', at: 'work' },
      { pic: 'bus', t: 'Ich {v:warte} hier {e:auf den Bus}.\nI’m waiting for the bus here.', at: 'everyday' },
    ] },
  ] },
  e04: { title: 'A question to think about', items: [
    { chips: [{ t: 'Why is {e:Schach} so far back?', at: 'question' }] },
    { rows: [{ c: ['?', 'Schach is a noun – just like Mitternacht.'], at: 'Mitternacht' }] },
  ] },
  e05: { title: 'What is a Verbgefährte?', items: [
    { chips: [
      { t: 'Schach + spielen = a pair', at: 'together' },
      { t: '{e:Verbgefährte} · close partner', at: 'Verbgefährte' },
    ] },
    { rows: [{ c: ['meaning', 'Schach spielen · müde sein · auf etwas warten'], at: 'companion' }] },
  ] },
  e06: { title: 'Its fixed seat at the back', items: [
    { strip: 's_spielt', steps: [{ at: 'only one verb', mark: 'vg', label: 'at the end' }] },
    { strip: 's_gespielt', steps: [
      { at: 'second verb part', mark: 'vg', label: 'reserviert' },
      { at: 'second verb part', mark: 't', label: 'verb part 2' },
    ] },
  ] },
  e07: { title: 'The order', items: [
    { rows: [
      { c: ['before it', 'all Angaben: when · why · how · where · with whom'], at: 'Angaben' },
      { c: ['at the back', '{e:Verbgefährte} + {t:second verb part}'], at: 'last seat' },
    ] },
  ] },
  e08: { title: 'Kind 1: noun without an article', items: [
    { rows: [{ c: ['no article', '{e:Schach} spielen · {e:Auto} fahren · {e:Spanisch} sprechen · {e:Radio} hören · {e:Pause} machen'], at: 'without an article' }] },
  ] },
  e09: { title: 'Kind 2: verb + verb', items: [
    { rows: [
      { c: ['verb + verb', '{e:einkaufen} gehen · {e:schwimmen} lernen · {e:sitzen} bleiben'], at: 'Two verbs' },
      { c: ['1 verb', 'Nach dem Turnier {v:gehen} wir alle zusammen {e:essen}.'], at: 'essen' },
      { c: ['Perfekt', 'Meine Enkelin {v:hat} im Sommer {e:schwimmen} {t:gelernt}.'], at: 'Meine Enkelin' },
    ] },
  ] },
  e10: { title: 'No article vs. with an article', items: [
    { rows: [
      { c: ['no article', 'Frau Huber {v:hat} gestern zwei Stunden {e:Geige} {t:gespielt}. (partner at the back)'], at: 'no article' },
      { c: ['with article', 'Sie {v:hat} {a:die alte Geige} gestern auf dem Flohmarkt {t:verkauft}. (ordinary object)'], at: 'gets an article' },
    ] },
  ] },
  e11: { title: 'Kind 3: verb + adjective', items: [
    { rows: [
      { c: ['state', 'sein · werden · machen · sich fühlen + {e:Adjektiv}'], at: 'state' },
      { c: ['example', 'Opa {v:ist} nach drei Partien {e:müde} {t:geworden}. · Opa got tired.'], at: 'müde' },
      { c: ['comparative', 'Der Sieg {v:hat} ihn {e:glücklicher} {t:gemacht}. · made him happier'], at: 'comparative' },
    ] },
  ] },
  e12: { title: 'Kind 4: fixed preposition', items: [
    { rows: [
      { c: ['pairs', 'warten {e:auf} · sich kümmern {e:um} · denken {e:an} · sich beschweren {e:über}'], at: 'fixed preposition' },
      { c: ['group', 'Ich {v:habe} lange genug {e:auf meinen Gegner} {t:gewartet}.'], at: 'whole group' },
    ] },
  ] },
  e13: { title: 'Prepositional pronouns', items: [
    { morph: [{ t: 'auf {e:meinen Gegner}', at: 'shorter', to: '{e:darauf}', toAt: 'darauf', fx: 'flip' }] },
    { rows: [
      { c: ['darauf', 'Ich {v:habe} lange {e:darauf} {t:gewartet}. · waited for it'], at: 'Ich habe' },
      { c: ['darum', 'Herr Berger {v:hat} sich sofort {e:darum} {t:gekümmert}. · took care of it'], at: 'Herr Berger' },
    ] },
  ] },
  e14: { title: 'Kind 5: Funktionsverbgefüge', items: [
    { rows: [
      { c: ['examples', 'eine Frage stellen · eine Rede halten · zur Verfügung stehen · Bescheid geben'], at: 'special kind' },
      { c: ['meaning', 'the {e:noun} carries the meaning · the verb is almost empty'], at: 'almost empty' },
    ] },
  ] },
  e15: { title: 'Never split noun and verb', items: [
    { strip: 's_entsch', steps: [
      { at: 'never split', mark: 'vg', label: 'reserviert' },
      { at: 'never split', mark: 't', label: 'verb part 2' },
    ] },
  ] },
  e16: { title: 'In a dependent clause', items: [
    { strip: 's_neben', steps: [
      { at: 'dependent clause', mark: 'vg', label: 'partner' },
      { at: 'conjugated verb', mark: 't', label: 'participle' },
      { at: 'conjugated verb', mark: 'v', label: 'verb' },
    ] },
  ] },
  e17: { title: 'Mistake 1: adjective too early', items: [
    { morph: [{ t: '✗ Ich bin {e:müde} vom Warten schon fast geworden.', to: '✓ Ich {v:bin} vom Warten schon fast {e:müde} {t:geworden}.', toAt: 'adjective', fx: 'flip' }] },
  ] },
  e18: { title: 'Mistake 2: noun without article early', items: [
    { morph: [{ t: '✗ Ich will {e:Gitarre} im Herbst unbedingt lernen.', to: '✓ Ich {v:will} im Herbst unbedingt {e:Gitarre} {t:lernen}.', toAt: 'First the Angaben', fx: 'flip' }] },
  ] },
  e19: { title: 'Mistake 3: tearing the pair apart', items: [
    { morph: [{ t: '✗ Wir haben {e:eine Entscheidung} nach langer Diskussion getroffen.', to: '✓ … nach langer Diskussion {e:eine Entscheidung} {t:getroffen}.', toAt: 'Funktionsverbgefüge', fx: 'flip' }] },
    { rows: [{ c: ['interview', '✓ … gleich in den ersten Minuten {e:einen guten Eindruck} {t:machen}.'], at: 'job interview' }] },
  ] },
  e20: { title: 'Eselsbrücke · memory rule', items: [
    { chips: [{ t: '{e:Couples sit at the back.}', at: 'sit at the back' }] },
    { rows: [{ c: ['after it', 'only verb part 2 · in a dependent clause, the conjugated verb'], at: 'After it' }] },
  ] },
  e21: { title: 'Summary', items: [
    { rows: [
      { c: ['1', '{e:Verbgefährte}: belongs firmly to the verb · right at the back'], at: 'One' },
      { c: ['2', '5 kinds: no article · verb + verb · adjective · preposition (darauf) · Funktionsverbgefüge'], at: 'Two' },
      { c: ['3', 'all Angaben before it · only verb part 2 after it'], at: 'Three' },
      { c: ['4', 'with an article = ordinary object'], at: 'four' },
    ] },
  ] },
  e22: { title: 'Bonus tip: simple verbs', items: [
    { rows: [
      { c: ['eine Entscheidung treffen', '≈ {e:entscheiden} · to decide'], at: 'simple verb' },
      { c: ['eine Frage stellen', '≈ {e:fragen} · to ask'], at: 'fragen' },
    ] },
  ] },
  e23: { title: 'Keep practising', items: [
    { chips: [
      { t: 'Üben · Neu', at: 'Üben' },
      { t: 'Sprechen', at: 'Sprechen' },
    ] },
  ] },
  e24: { items: [{ chips: [{ t: '▶ Play along', at: 'Play along' }] }] },
};

const practice = [
  { part: 'order', kind: 'order', src: 'p01', cue: 'Build the sentence, with Opa at the front.',
    tiles: ['Opa', 'spielt', 'jeden Samstag', 'mit den Nachbarn', 'Schach'],
    roles: ['n', 'v', 'x', 'x', 'x'], first: 0,
    ok: ['Opa spielt jeden Samstag mit den Nachbarn Schach', 'Opa spielt mit den Nachbarn jeden Samstag Schach'], end: '.',
    why: { first: 'Start with Opa at the front.', v_2: 'spielt goes in position 2.', mid: 'Schach spielen is a pair: {e:Schach} goes right at the end.' },
    react: ['r01', 'r01b'], pic: 'feier' },
  { part: 'choice', kind: 'choice', src: 'p02', q: '„Wir haben ___ gespielt.“',
    options: ['am Samstag zwei Stunden Schach', 'Schach am Samstag zwei Stunden'], right: 0,
    why: { 1: 'First the Angaben, then the partner: {e:Schach} stands right before gespielt.' },
    react: 'r02', pic: 'feier' },
  { part: 'order', kind: 'order', src: 'p03', cue: 'Build the sentence, with Herr Berger at the front.',
    tiles: ['Herr Berger', 'ist', 'vor seiner Rede', 'ziemlich', 'nervös', 'gewesen'],
    roles: ['n', 'v', 'x', 'x', 'x', 't'], first: 0,
    ok: ['Herr Berger ist vor seiner Rede ziemlich nervös gewesen'], end: '.',
    why: { first: 'Start with Herr Berger at the front.', v_2: 'ist goes in position 2.', t_end: 'gewesen goes right at the end.', mid: 'The adjective {e:nervös} belongs right before gewesen.' },
    react: ['r03', 'r03b'], pic: 'rede' },
  { part: 'type', kind: 'type', src: 'p04', cue: 'Opa stays at the front. Move just one part: „Opa hat auf seinen Gegner seit einer Stunde gewartet.“',
    ok: ['Opa hat seit einer Stunde auf seinen Gegner gewartet'], end: '.',
    chips: ['Opa', 'hat', 'seit einer Stunde', 'auf seinen Gegner', 'gewartet'],
    bad: {
      'Opa hat auf seinen Gegner seit einer Stunde gewartet': 'The whole group {e:auf seinen Gegner} goes to the back, right before gewartet.',
    },
    hint: 'Opa {v:hat} seit einer Stunde {e:auf seinen Gegner} {t:gewartet}', react: ['r04', 'r04b'], pic: 'warten' },
  { part: 'choice', kind: 'choice', src: 'p05', q: 'Herr Berger asks: „Haben Sie an die Schachuhren gedacht?“ ___',
    options: ['Ja, ich habe heute Morgen daran gedacht.', 'Ja, ich habe heute Morgen gedacht daran.', 'Ja, daran ich habe heute Morgen gedacht.'], right: 0, end: '',
    why: {
      1: 'gedacht is the participle at the end; {e:daran} stands right before it.',
      2: 'After „Ja,“ comes ich and in position 2 the verb {v:habe}; {e:daran} sits at the back before gedacht.',
    },
    react: 'r05', pic: 'plan' },
  { part: 'act', kind: 'choice', src: 'p06', q: 'Herr Berger steps up to the microphone once more: „Ich möchte zum Schluss ___.“',
    options: ['eine kurze Rede halten', 'halten eine kurze Rede'], right: 0,
    why: { 1: '{e:eine kurze Rede} takes the reserved seat right before the infinitive {t:halten}.' },
    react: ['r06', 'r06b'], pic: 'rede' },
  { part: 'order', kind: 'order', src: 'p07', cue: 'Who gets the cup? Build the sentence.',
    tiles: ['Die Jury', 'hat', 'nach langer Diskussion', 'eine Entscheidung', 'getroffen'],
    roles: ['n', 'v', 'x', 'x', 't'], first: 0,
    ok: ['Die Jury hat nach langer Diskussion eine Entscheidung getroffen'], end: '.',
    why: { first: 'Start with Die Jury.', v_2: 'hat goes in position 2.', t_end: 'getroffen goes right at the end.', mid: 'First nach langer Diskussion, then {e:eine Entscheidung} {t:getroffen}.' },
    react: 'r07', pic: 'treffen' },
  { part: 'order', kind: 'order', src: 'p08', cue: 'Opa has a new plan. Build the sentence, with Opa at the front.',
    tiles: ['Opa', 'will', 'im Herbst', 'unbedingt', 'Gitarre', 'lernen'],
    roles: ['n', 'v', 'x', 'x', 'x', 't'], first: 0,
    ok: ['Opa will im Herbst unbedingt Gitarre lernen', 'Opa will unbedingt im Herbst Gitarre lernen'], end: '.',
    why: { first: 'Start with Opa at the front.', v_2: 'will goes in position 2.', t_end: 'lernen goes right at the end.', mid: '{e:Gitarre} without an article goes right before lernen.' },
    react: ['r08', 'r08b'], pic: 'gitarre' },
  { part: 'choice', kind: 'choice', src: 'p09', q: 'In which sentence is the noun a Verbgefährte? ___',
    options: ['Klavier in „Sie spielt jeden Abend Klavier.“', 'das Klavier in „Sie verkauft morgen das Klavier.“'], right: 0, end: '',
    why: { 1: 'With an article (das Klavier), the noun is an ordinary object; without an article ({e:Klavier} spielen), it is a Verbgefährte.' },
    react: 'r09', pic: 'klavier' },
  { part: 'type', kind: 'type', src: 'p10', cue: 'Finish the dependent clause in the Perfekt: „Ich weiß, dass du dich gestern ___.“ (darum · sich kümmern)',
    ok: ['Ich weiß, dass du dich gestern darum gekümmert hast'], end: '.',
    chips: ['Ich weiß,', 'dass', 'du dich', 'gestern', 'darum', 'gekümmert', 'hast'],
    bad: {
      'Ich weiß, dass du dich darum gestern gekümmert hast': 'First gestern, then the pair at the end: {e:darum} {t:gekümmert} {v:hast}.',
      'Ich weiß, dass du hast dich gestern darum gekümmert': 'In a dependent clause with dass, the conjugated verb {v:hast} goes right at the end.',
      'Ich weiß, dass du dich gestern gekümmert darum hast': 'The partner {e:darum} stands before the participle gekümmert.',
    },
    hint: 'Ich weiß, dass du dich gestern {e:darum} {t:gekümmert} {v:hast}', react: ['r10', 'r10b'], pic: 'treffen' },
];

const T = {
  narrator: 'narrator', lines, strips, boards, practice,
  cue: {
    e01opa: 'Opa Sepp',
    e02pair: 'like a couple', e02not: 'does not',
    e05tog: 'together', e05vg: 'Verbgefährte',
    e06one: 'only one verb', e06two: 'second verb part',
    e07last: 'last seat', e07v2: 'second verb part',
    e10art: 'gets an article',
    e11muede: 'müde', e11komp: 'comparative',
    e12grp: 'whole group',
    e13short: 'shorter',
    e14mean: 'meaning', e15sep: 'never split', e16neb: 'dependent clause',
    e17adj: 'adjective', e18git: 'Gitarre', e19fvg: 'Funktionsverbgefüge',
    e20back: 'last row',
    e24play: 'Play along',
  },
  acts: [
    'The chess festival',
    'What is a Verbgefährte?',
    'Nouns without an article, and verb + verb',
    'Adjectives and fixed prepositions',
    'Funktionsverbgefüge',
    'Tips & typical mistakes',
    'Eselsbrücke',
    'Summary',
    'Bonus tip',
    'Keep practising',
  ],
};
const F = film(T);
const out = {
  chapter: 90, level: 'B2', lang: 'en', title: 'Close partners of the verb and where they go',
  start: {
    title: 'The chess festival',
    text: 'Close partners of the verb (Verbgefährten) and their reserved seat right at the back of the sentence: nouns without an article, verb + verb, adjectives, fixed prepositions and Funktionsverbgefüge. Explained in English – then play simultaneous chess with Opa.',
  },
  lines, strips, boards,
  parts: {
    choice: 'Tap the right answer.',
    act: 'Tap one – and watch what happens.',
    type: 'Write the whole sentence in the right order.',
    order: 'Tap the pieces in the right order.',
  },
  why: {
    form: 'Couples sit at the back: the Verbgefährte stands at the end or right before the second verb part.',
    type: 'First the Angaben, then the Verbgefährte right before the verb part at the end.',
    caps: 'Almost! Check the capital and small letters.',
    t_end: 'The second verb part goes right at the end.',
    v_2: 'The conjugated verb goes in position 2.',
    first: 'Start with the named subject in position 1.',
    mid: 'The Verbgefährte sits right at the back, just before the last verb part.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k90', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
if (process.argv.includes('--record')) await record(here, v1);
report(v1);
