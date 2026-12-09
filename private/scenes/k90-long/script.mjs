// k90 · Enge Begleiter des Verbs und ihre Position (B2 Kapitel 5) · LONG, German.
// Lines come word-for-word from .local/films-b2c1/de/k90.md; staging is shared with k90-en-long via ./staging.mjs.
// Run: node .local/scenes/k90-long/script.mjs → lines.json (format v1)
import fs from 'node:fs';
import { film, readScript, STAGING } from './staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';

const here = new URL('.', import.meta.url).pathname;
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const md = fs.readFileSync(here + '../../films-b2c1/de/k90.md', 'utf8');

const lines = {
  ...readScript(md, 'elisa'),
  i01: { who: 'opa', text: 'Fünf Bretter auf einmal! Setzen wir jeden Verbgefährten auf seinen reservierten Platz.' },
  ok1: { who: 'opa', text: 'Schach! Sitzt.' },
  ok2: { who: 'opa', text: 'Starker Zug.' },
  ok3: { who: 'opa', text: 'Schach! Genau da.' },
  fin: { who: 'berger', text: 'Alle fünf Partien gewonnen, Sepp – hier ist Ihr Pokal! Danke fürs Mitspielen.' },
};
for (const [id, ln] of Object.entries(lines)) {
  const prev = old.lines[id];
  if (prev && prev.text === ln.text && prev.who === ln.who && prev.audio) Object.assign(ln, { audio: prev.audio, hash: prev.hash });
}

const strips = {
  s_opa: [['Letztes Jahr', 'x'], ['{v:haben}', 'v'], ['wir', 'n'], ['hier bis Mitternacht', 'x'], ['{e:Schach}', 'x', 'vg'], ['{t:gespielt}.', 't', 't']],
  s_spielt: [['Opa', 'n'], ['{v:spielt}', 'v'], ['jeden Samstag', 'x'], ['mit den Nachbarn', 'x'], ['{e:Schach}.', 'x', 'vg']],
  s_gespielt: [['Opa', 'n'], ['{v:hat}', 'v'], ['am Samstag', 'x'], ['mit den Nachbarn', 'x'], ['{e:Schach}', 'x', 'vg'], ['{t:gespielt}.', 't', 't']],
  s_entsch: [['Der Vorstand', 'n'], ['{v:hat}', 'v'], ['gestern', 'x'], ['nach langer Diskussion', 'x'], ['{e:eine Entscheidung}', 'x', 'vg'], ['{t:getroffen}.', 't', 't']],
  s_neben: [['…, dass', 'c'], ['du dich', 'n'], ['gestern', 'x'], ['{e:darum}', 'x', 'vg'], ['{t:gekümmert}', 't', 't'], ['{v:hast}.', 'v', 'v']],
};

const boards = {
  e02: { title: 'Das Paar ganz hinten', items: [
    { strip: 's_opa', steps: [
      { at: 'Paar', mark: 'vg', label: 'reserviert' },
      { at: 'Paar', mark: 't', label: 'Verbteil 2' },
    ] },
    { rows: [{ c: ['✗', 'Wir haben Schach hier bis Mitternacht gespielt.'], at: 'Und nicht' }] },
  ] },
  e03: { title: 'Überall im Alltag', items: [
    { cards: [
      { pic: 'gitarre', t: 'Ich {v:spiele} seit zwei Jahren {e:Gitarre}.', at: 'Hobbys' },
      { pic: 'treffen', t: 'Wir {v:haben} gestern {e:eine Entscheidung} {t:getroffen}.', at: 'Arbeit' },
      { pic: 'bus', t: 'Ich {v:warte} hier {e:auf den Bus}.', at: 'Alltag' },
    ] },
  ] },
  e04: { title: 'Eine Frage zum Nachdenken', items: [
    { chips: [{ t: 'Warum steht {e:Schach} hinten?', at: 'Frage' }] },
    { rows: [{ c: ['?', 'Schach ist ein Nomen – genau wie Mitternacht.'], at: 'Mitternacht' }] },
  ] },
  e05: { title: 'Was ist ein Verbgefährte?', items: [
    { chips: [
      { t: 'Schach + spielen = ein Paar', at: 'zusammen' },
      { t: '{e:Verbgefährte}', at: 'Verbgefährten' },
    ] },
    { rows: [{ c: ['Bedeutung', 'enger Begleiter des Verbs: Schach spielen · müde sein · auf etwas warten'], at: 'Begleiter' }] },
  ] },
  e06: { title: 'Sein fester Platz hinten', items: [
    { strip: 's_spielt', steps: [{ at: 'nur ein Verb', mark: 'vg', label: 'ganz hinten' }] },
    { strip: 's_gespielt', steps: [
      { at: 'zweiten Verbteil', mark: 'vg', label: 'reserviert' },
      { at: 'zweiten Verbteil', mark: 't', label: 'Verbteil 2' },
    ] },
  ] },
  e07: { title: 'Die Reihenfolge', items: [
    { rows: [
      { c: ['davor', 'alle Angaben: wann · warum · wie · wo · mit wem'], at: 'Angaben' },
      { c: ['hinten', '{e:Verbgefährte} + {t:Verbteil 2}'], at: 'letzten Platz' },
    ] },
  ] },
  e08: { title: 'Art 1: Nomen ohne Artikel', items: [
    { rows: [{ c: ['ohne Artikel', '{e:Schach} spielen · {e:Auto} fahren · {e:Spanisch} sprechen · {e:Radio} hören · {e:Pause} machen'], at: 'ohne Artikel' }] },
  ] },
  e09: { title: 'Art 2: Verb + Verb', items: [
    { rows: [
      { c: ['Verb + Verb', '{e:einkaufen} gehen · {e:schwimmen} lernen · {e:sitzen} bleiben'], at: 'zwei Verben' },
      { c: ['1 Verb', 'Nach dem Turnier {v:gehen} wir alle zusammen {e:essen}.'], at: 'essen' },
      { c: ['Perfekt', 'Meine Enkelin {v:hat} im Sommer {e:schwimmen} {t:gelernt}.'], at: 'Meine Enkelin' },
    ] },
  ] },
  e10: { title: 'Ohne Artikel vs. mit Artikel', items: [
    { rows: [
      { c: ['ohne Artikel', 'Frau Huber {v:hat} gestern zwei Stunden {e:Geige} {t:gespielt}. (ganz hinten)'], at: 'ohne Artikel' },
      { c: ['mit Artikel', 'Sie {v:hat} {a:die alte Geige} gestern auf dem Flohmarkt {t:verkauft}. (normales Objekt)'], at: 'einen Artikel' },
    ] },
  ] },
  e11: { title: 'Art 3: Verb + Adjektiv', items: [
    { rows: [
      { c: ['Zustand', 'sein · werden · machen · sich fühlen + {e:Adjektiv}'], at: 'Zustand' },
      { c: ['Beispiel', 'Opa {v:ist} nach drei Partien {e:müde} {t:geworden}.'], at: 'müde' },
      { c: ['Komparativ', 'Der Sieg {v:hat} ihn {e:glücklicher} {t:gemacht}.'], at: 'Komparativ' },
    ] },
  ] },
  e12: { title: 'Art 4: feste Präposition', items: [
    { rows: [
      { c: ['Paare', 'warten {e:auf} · sich kümmern {e:um} · denken {e:an} · sich beschweren {e:über}'], at: 'Präposition' },
      { c: ['Gruppe', 'Ich {v:habe} lange genug {e:auf meinen Gegner} {t:gewartet}.'], at: 'ganze Gruppe' },
    ] },
  ] },
  e13: { title: 'Präpositionalpronomen', items: [
    { morph: [{ t: 'auf {e:meinen Gegner}', at: 'kürzer', to: '{e:darauf}', toAt: 'darauf', fx: 'flip' }] },
    { rows: [
      { c: ['darauf', 'Ich {v:habe} lange {e:darauf} {t:gewartet}.'], at: 'Ich habe' },
      { c: ['darum', 'Herr Berger {v:hat} sich sofort {e:darum} {t:gekümmert}.'], at: 'Herr Berger' },
    ] },
  ] },
  e14: { title: 'Art 5: Funktionsverbgefüge', items: [
    { rows: [
      { c: ['Beispiele', 'eine Frage stellen · eine Rede halten · zur Verfügung stehen · Bescheid geben'], at: 'Funktionsverbgefüge' },
      { c: ['Bedeutung', 'das {e:Nomen} trägt die Bedeutung · das Verb ist fast leer'], at: 'fast leer' },
    ] },
  ] },
  e15: { title: 'Nomen und Verb bleiben zusammen', items: [
    { strip: 's_entsch', steps: [
      { at: 'getrennt', mark: 'vg', label: 'reserviert' },
      { at: 'getrennt', mark: 't', label: 'Verbteil 2' },
    ] },
  ] },
  e16: { title: 'Im Nebensatz', items: [
    { strip: 's_neben', steps: [
      { at: 'Nebensatz', mark: 'vg', label: 'Gefährte' },
      { at: 'konjugierte Verb', mark: 't', label: 'Partizip' },
      { at: 'konjugierte Verb', mark: 'v', label: 'Verb' },
    ] },
  ] },
  e17: { title: 'Typischer Fehler 1: Adjektiv zu früh', items: [
    { morph: [{ t: '✗ Ich bin {e:müde} vom Warten schon fast geworden.', to: '✓ Ich {v:bin} vom Warten schon fast {e:müde} {t:geworden}.', toAt: 'Adjektiv', fx: 'flip' }] },
  ] },
  e18: { title: 'Typischer Fehler 2: Nomen ohne Artikel vorn', items: [
    { morph: [{ t: '✗ Ich will {e:Gitarre} im Herbst unbedingt lernen.', to: '✓ Ich {v:will} im Herbst unbedingt {e:Gitarre} {t:lernen}.', toAt: 'Erst die Angaben', fx: 'flip' }] },
  ] },
  e19: { title: 'Typischer Fehler 3: Paar getrennt', items: [
    { morph: [{ t: '✗ Wir haben {e:eine Entscheidung} nach langer Diskussion getroffen.', to: '✓ … nach langer Diskussion {e:eine Entscheidung} {t:getroffen}.', toAt: 'Funktionsverbgefüge', fx: 'flip' }] },
    { rows: [{ c: ['Bewerbung', '✓ … gleich in den ersten Minuten {e:einen guten Eindruck} {t:machen}.'], at: 'Vorstellungsgespräch' }] },
  ] },
  e20: { title: 'Eselsbrücke', items: [
    { chips: [{ t: '{e:Paare sitzen hinten.}', at: 'Merksatz' }] },
    { rows: [{ c: ['danach nur', 'Verbteil 2 · im Nebensatz das konjugierte Verb'], at: 'Danach' }] },
  ] },
  e21: { title: 'Zusammenfassung', items: [
    { rows: [
      { c: ['1', '{e:Verbgefährte}: gehört fest zum Verb · ganz hinten'], at: 'Erstens' },
      { c: ['2', '5 Arten: ohne Artikel · Verb + Verb · Adjektiv · Präposition (darauf) · Funktionsverbgefüge'], at: 'Zweitens' },
      { c: ['3', 'Angaben davor · danach nur Verbteil 2 (im Nebensatz das Verb)'], at: 'Drittens' },
      { c: ['4', 'mit Artikel = normales Objekt'], at: 'viertens' },
    ] },
  ] },
  e22: { title: 'Bonus-Tipp: einfaches Verb', items: [
    { rows: [
      { c: ['eine Entscheidung treffen', '≈ {e:entscheiden}'], at: 'einfaches Verb' },
      { c: ['eine Frage stellen', '≈ {e:fragen}'], at: 'fragen' },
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

const practice = [
  { part: 'order', kind: 'order', src: 'p01', cue: 'Bau den Satz, mit Opa vorn.',
    tiles: ['Opa', 'spielt', 'jeden Samstag', 'mit den Nachbarn', 'Schach'],
    roles: ['n', 'v', 'x', 'x', 'x'], first: 0,
    ok: ['Opa spielt jeden Samstag mit den Nachbarn Schach', 'Opa spielt mit den Nachbarn jeden Samstag Schach'], end: '.',
    why: { first: 'Beginne mit Opa vorn.', v_2: 'spielt steht auf Position 2.', mid: 'Schach spielen ist ein Paar: {e:Schach} steht ganz am Ende.' },
    react: 'r01', pic: 'feier' },
  { part: 'choice', kind: 'choice', src: 'p02', q: '„Wir haben ___ gespielt.“',
    options: ['am Samstag zwei Stunden Schach', 'Schach am Samstag zwei Stunden'], right: 0,
    why: { 1: 'Erst die Angaben, dann der Verbgefährte: {e:Schach} steht direkt vor gespielt.' },
    react: 'r02', pic: 'feier' },
  { part: 'order', kind: 'order', src: 'p03', cue: 'Bau den Satz, mit Herrn Berger vorn.',
    tiles: ['Herr Berger', 'ist', 'vor seiner Rede', 'ziemlich', 'nervös', 'gewesen'],
    roles: ['n', 'v', 'x', 'x', 'x', 't'], first: 0,
    ok: ['Herr Berger ist vor seiner Rede ziemlich nervös gewesen'], end: '.',
    why: { first: 'Beginne mit Herrn Berger vorn.', v_2: 'ist steht auf Position 2.', t_end: 'gewesen steht ganz am Ende.', mid: 'Das Adjektiv {e:nervös} gehört direkt vor gewesen.' },
    react: 'r03', pic: 'rede' },
  { part: 'type', kind: 'type', src: 'p04', cue: 'Opa bleibt vorn. Verschieb nur einen Teil: „Opa hat auf seinen Gegner seit einer Stunde gewartet.“',
    ok: ['Opa hat seit einer Stunde auf seinen Gegner gewartet'], end: '.',
    chips: ['Opa', 'hat', 'seit einer Stunde', 'auf seinen Gegner', 'gewartet'],
    bad: {
      'Opa hat auf seinen Gegner seit einer Stunde gewartet': 'Die ganze Gruppe {e:auf seinen Gegner} gehört nach hinten, direkt vor gewartet.',
    },
    hint: 'Opa {v:hat} seit einer Stunde {e:auf seinen Gegner} {t:gewartet}', react: 'r04', pic: 'warten' },
  { part: 'choice', kind: 'choice', src: 'p05', q: 'Herr Berger fragt: „Haben Sie an die Schachuhren gedacht?“ ___',
    options: ['Ja, ich habe heute Morgen daran gedacht.', 'Ja, ich habe heute Morgen gedacht daran.', 'Ja, daran ich habe heute Morgen gedacht.'], right: 0, end: '',
    why: {
      1: 'gedacht ist das Partizip am Satzende; {e:daran} steht direkt davor.',
      2: 'Nach „Ja,“ folgt ich und auf Position 2 das Verb {v:habe}; {e:daran} steht hinten vor gedacht.',
    },
    react: 'r05', pic: 'plan' },
  { part: 'act', kind: 'choice', src: 'p06', q: 'Herr Berger tritt noch einmal ans Mikrofon: „Ich möchte zum Schluss ___.“',
    options: ['eine kurze Rede halten', 'halten eine kurze Rede'], right: 0,
    why: { 1: '{e:eine kurze Rede} steht auf dem reservierten Platz direkt vor dem Infinitiv {t:halten}.' },
    react: 'r06', pic: 'rede' },
  { part: 'order', kind: 'order', src: 'p07', cue: 'Wer bekommt den Pokal? Bau den Satz.',
    tiles: ['Die Jury', 'hat', 'nach langer Diskussion', 'eine Entscheidung', 'getroffen'],
    roles: ['n', 'v', 'x', 'x', 't'], first: 0,
    ok: ['Die Jury hat nach langer Diskussion eine Entscheidung getroffen'], end: '.',
    why: { first: 'Beginne mit Die Jury.', v_2: 'hat steht auf Position 2.', t_end: 'getroffen steht ganz am Ende.', mid: 'Erst nach langer Diskussion, dann {e:eine Entscheidung} {t:getroffen}.' },
    react: 'r07', pic: 'treffen' },
  { part: 'order', kind: 'order', src: 'p08', cue: 'Opa hat einen neuen Plan. Bau den Satz, mit Opa vorn.',
    tiles: ['Opa', 'will', 'im Herbst', 'unbedingt', 'Gitarre', 'lernen'],
    roles: ['n', 'v', 'x', 'x', 'x', 't'], first: 0,
    ok: ['Opa will im Herbst unbedingt Gitarre lernen', 'Opa will unbedingt im Herbst Gitarre lernen'], end: '.',
    why: { first: 'Beginne mit Opa vorn.', v_2: 'will steht auf Position 2.', t_end: 'lernen steht ganz am Ende.', mid: '{e:Gitarre} ohne Artikel steht direkt vor lernen.' },
    react: 'r08', pic: 'gitarre' },
  { part: 'choice', kind: 'choice', src: 'p09', q: 'In welchem Satz ist das Nomen ein Verbgefährte? ___',
    options: ['Klavier in „Sie spielt jeden Abend Klavier.“', 'das Klavier in „Sie verkauft morgen das Klavier.“'], right: 0, end: '',
    why: { 1: 'Mit Artikel (das Klavier) ist das Nomen ein normales Objekt; ohne Artikel ({e:Klavier} spielen) ist es ein Verbgefährte.' },
    react: 'r09', pic: 'klavier' },
  { part: 'type', kind: 'type', src: 'p10', cue: 'Schreib den Nebensatz zu Ende, im Perfekt: „Ich weiß, dass du dich gestern ___.“ (darum · sich kümmern)',
    ok: ['Ich weiß, dass du dich gestern darum gekümmert hast'], end: '.',
    chips: ['Ich weiß,', 'dass', 'du dich', 'gestern', 'darum', 'gekümmert', 'hast'],
    bad: {
      'Ich weiß, dass du dich darum gestern gekümmert hast': 'Hier zuerst gestern, dann das Paar am Ende: {e:darum} {t:gekümmert} {v:hast}.',
      'Ich weiß, dass du hast dich gestern darum gekümmert': 'Im Nebensatz mit dass steht das konjugierte Verb {v:hast} ganz am Ende.',
      'Ich weiß, dass du dich gestern gekümmert darum hast': 'Der Verbgefährte {e:darum} steht vor dem Partizip gekümmert.',
    },
    hint: 'Ich weiß, dass du dich gestern {e:darum} {t:gekümmert} {v:hast}', react: 'r10', pic: 'treffen' },
];

const T = {
  narrator: 'elisa', lines, strips, boards, practice,
  acts: [
    'Das Schachfest',
    'Was ist ein Verbgefährte?',
    'Nomen ohne Artikel und Verb + Verb',
    'Adjektive und feste Präpositionen',
    'Funktionsverbgefüge',
    'Tipps & typische Fehler',
    'Eselsbrücke',
    'Zusammenfassung',
    'Bonus-Tipp',
    'So übst du weiter',
  ],
};
const F = film(T);
const out = {
  chapter: 90, level: 'B2', lang: 'de', title: 'Enge Begleiter des Verbs und ihre Position',
  start: {
    title: 'Das Schachfest',
    text: 'Enge Begleiter des Verbs (Verbgefährten) und ihr reservierter Platz ganz hinten im Satz: Nomen ohne Artikel, Verb + Verb, Adjektive, feste Präpositionen und Funktionsverbgefüge. Danach spielst du Simultanschach mit Opa.',
  },
  lines, strips, boards,
  parts: {
    choice: 'Tippe die passende Antwort an.',
    act: 'Tippe an – und schau, was passiert.',
    type: 'Schreib den ganzen Satz in der richtigen Reihenfolge.',
    order: 'Tippe die Teile in der richtigen Reihenfolge an.',
  },
  why: {
    form: 'Paare sitzen hinten: Der Verbgefährte steht am Satzende oder direkt vor dem zweiten Verbteil.',
    type: 'Erst die Angaben, dann der Verbgefährte direkt vor dem Verbteil am Ende.',
    caps: 'Fast! Schau auf die großen und kleinen Buchstaben.',
    t_end: 'Der zweite Verbteil gehört ganz ans Ende.',
    v_2: 'Das konjugierte Verb steht auf Position 2.',
    first: 'Beginne mit dem genannten Subjekt auf Position 1.',
    mid: 'Der Verbgefährte sitzt ganz hinten, direkt vor dem letzten Verbteil.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k90', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
const need = Object.entries(lines).filter(([, l]) => !l.audio).map(([k]) => k);
const chars = Object.values(lines).reduce((n, l) => n + l.text.replace(/\{[a-z]+:([^}]*)\}/g, '$1').length, 0);
console.log(Object.keys(lines).length, 'lines,', F.acts.length, 'acts,', chars, 'characters; to record:', need.join(' ') || 'none');
