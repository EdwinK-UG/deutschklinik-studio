// k91 · Satznegation und Teilnegation mit nicht (B2 Kapitel 6) · LONG, German.
// Lines come word-for-word from .local/films-b2c1/de/k91.md; staging is shared with k91-en-long via ./staging.mjs.
// Run: node .local/scenes/k91-long/script.mjs → lines.json (format v1)
import fs from 'node:fs';
import { film, readScript, STAGING } from './staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';

const here = new URL('.', import.meta.url).pathname;
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const md = fs.readFileSync(here + '../../films-b2c1/de/k91.md', 'utf8');

const lines = {
  ...readScript(md, 'elisa'),
  i01: { who: 'huber', text: 'Schauen wir uns den Wochenplan gemeinsam an. Schieben wir jedes nicht an seinen richtigen Platz.' },
  ok1: { who: 'huber', text: 'Klick – sitzt.' },
  ok2: { who: 'huber', text: 'Abgehakt.' },
  ok3: { who: 'huber', text: 'Genau richtig.' },
  fin: { who: 'huber', text: 'Der Wochenplan stimmt wieder – und den Kuchen essen wir jetzt drüben im Park. Danke fürs Mitspielen!' },
};
for (const [id, ln] of Object.entries(lines)) {
  const prev = old.lines[id];
  if (prev && prev.text === ln.text && prev.who === ln.who && prev.audio) Object.assign(ln, { audio: prev.audio, hash: prev.hash });
}

const strips = {
  s_mitte: [['Ich', 'n'], ['{v:habe}', 'v'], ['{d:Ihnen} die Rechnung', 'x'], ['gestern wegen der Panne', 'x'], ['{e:nicht}', 'x', 'ni'], ['{t:geschickt}.', 't', 't']],
};

const boards = {
  e02: { title: 'Dreimal nicht – drei Plätze', items: [
    { rows: [
      { c: ['vor Ort', 'Lena {v:kommt} heute {e:nicht} ins Büro.'], at: 'Dreimal' },
      { c: ['vor Verb 2', 'Er {v:hat} ihn gestern {e:nicht} {t:geschickt}.'], at: 'anderen Stelle' },
      { c: ['vorn', '{e:Nicht} Jonas sollte den Bericht schicken, sondern ich.'], at: 'letzten Mal' },
    ] },
  ] },
  e03: { title: 'Wozu du nicht brauchst', items: [
    { cards: [
      { pic: 'telefonieren', t: 'Ich {v:kann} heute leider {e:nicht} {t:kommen}.', at: 'sagst du ab' },
      { pic: 'email', t: 'Die Rechnung {v:ist} {e:nicht} {t:angekommen}.', at: 'beschwerst' },
      { pic: 'rede', t: '{e:Nicht} am Montag, sondern am Dienstag.', at: 'korrigierst' },
    ] },
  ] },
  e04: { title: 'Eine Frage zum Nachdenken', items: [
    { chips: [{ t: 'Wo steht {e:nicht}?', at: 'Frage' }] },
    { rows: [{ c: ['?', 'Warum ändert ein anderer Platz die ganze Bedeutung?'], at: 'Bedeutung' }] },
  ] },
  e05: { title: 'Satznegation: die ganze Aussage', items: [
    { rows: [
      { c: ['ganz', 'Die Kaffeemaschine {v:funktioniert} {e:nicht}.'], at: 'ganze Aussage' },
      { c: ['Platz', '→ möglichst weit nach {e:rechts} · ohne Weiteres ganz am Ende'], at: 'rechts' },
    ] },
  ] },
  e06: { title: 'Vor dem zweiten Verbteil', items: [
    { rows: [
      { c: ['1 Verb', 'Ich {v:kenne} den neuen Techniker {e:nicht}.'], at: 'zweiten Verbteil' },
      { c: ['Verbteil 2', 'Ich {v:habe} den Bericht {e:nicht} {t:gelesen}.'], at: 'direkt davor' },
    ] },
  ] },
  e07: { title: 'Die feste Grenze in der Mitte', items: [
    { rows: [
      { c: ['LINKS', 'Pronomen · bestimmte Objekte · Zeit · Grund (bekannt)'], at: 'Links' },
      { c: ['Grenze', '| {e:nicht} |'], at: 'Grenze' },
      { c: ['RECHTS', 'Art und Weise · Ort · Verbgefährte'], at: 'Dinge' },
    ] },
  ] },
  e08: { title: 'Alles Bekannte steht links', items: [
    { strip: 's_mitte', steps: [
      { at: 'Alles Blaue', mark: 'ni', label: 'nicht' },
      { at: 'zweiten Verbteil', mark: 't', label: 'Verbteil 2' },
    ] },
    { rows: [{ c: ['links', 'Pronomen · Objekt · Zeit · Grund'], at: 'links' }] },
  ] },
  e10: { title: 'Rechts von nicht: Art und Ort', items: [
    { rows: [
      { c: ['Ort', 'Lena {v:kommt} heute wegen der Erkältung {e:nicht} ins Büro.'], at: 'Ort' },
      { c: ['Art & Weise', 'Sie {v:arbeitet} {e:nicht} gern von zu Hause.'], at: 'gern' },
    ] },
  ] },
  e11: { title: 'Mitten in tekamolo', items: [
    { chips: [{ t: 'te – ka – {e:nicht} – mo – lo', at: 'tekamolo' }] },
    { rows: [{ c: ['Mitte', 'Zeit · Grund · {e:nicht} · Art · Ort'], at: 'Mitte' }] },
  ] },
  e12: { title: 'RECHTS auch: der Verbgefährte', items: [
    { rows: [
      { c: ['rechts', 'enge Begleiter des Verbs stehen rechts von {e:nicht}'], at: 'Verbgefährten' },
      { c: ['Paare', '{e:nicht} Auto fahren · {e:nicht} müde sein · {e:nicht} auf den Bus warten'], at: 'Paare' },
    ] },
  ] },
  e13: { title: 'Links Pronomen – rechts Gefährte', items: [
    { rows: [
      { c: ['links', '{e:mich} = Pronomen → links von nicht'], at: 'mich' },
      { c: ['rechts', 'Ich {v:kümmere} mich heute {e:nicht} {e:um alte Berichte}. (Verbgefährte)'], at: 'um alte Berichte' },
    ] },
  ] },
  e14: { title: 'Teilnegation: nur ein Teil', items: [
    { rows: [
      { c: ['Regel', '{e:nicht} steht direkt vor dem verneinten Teil – egal wo im Satz'], at: 'Teilnegation' },
    ] },
  ] },
  e15: { title: 'Je nach Platz ein anderer Sinn', items: [
    { rows: [
      { c: ['Wer?', '{e:Nicht ich} bringe den Kuchen, sondern Herr Berger.'], at: 'Nicht ich' },
      { c: ['Wann?', 'Ich bringe ihn {e:nicht morgen}, sondern übermorgen.'], at: 'nicht morgen' },
      { c: ['Was?', 'Ich bringe {e:nicht den Kuchen}, sondern die Torte.'], at: 'nicht den Kuchen' },
    ] },
  ] },
  e16: { title: 'Betonung + sondern', items: [
    { chips: [{ t: '{e:NICHT MORGEN}, sondern …', at: 'betonst' }] },
    { rows: [{ c: ['Korrektur', 'betonter Teil + oft {e:sondern} mit der richtigen Information'], at: 'sondern' }] },
  ] },
  e17: { title: 'Satznegation vs. Teilnegation', items: [
    { rows: [
      { c: ['ganzer Satz', 'Ich bringe ihn morgen {e:nicht} ins Büro.'], at: 'Satznegation' },
      { c: ['nur der Ort', 'Ich bringe ihn {e:nicht} INS BÜRO, sondern zu Lena nach Hause.'], at: 'Betonung' },
    ] },
  ] },
  e18: { title: 'Typischer Fehler 1: Zeit rechts', items: [
    { morph: [{ t: '✗ Ich bin {e:nicht} am Wochenende ins Büro gekommen. (sondern …?)', to: '✓ Ich {v:bin} am Wochenende {e:nicht} ins Büro {t:gekommen}.', toAt: 'die Zeit', fx: 'flip' }] },
  ] },
  e19: { title: 'Typischer Fehler 2: Paar getrennt', items: [
    { morph: [{ t: '✗ Ich konnte am Wochenende Klavier {e:nicht} üben.', to: '✓ Ich {v:konnte} am Wochenende {e:nicht} Klavier {t:üben}.', toAt: 'Der Platz', fx: 'flip' }] },
  ] },
  e20: { title: 'Zwei Klassiker', items: [
    { morph: [
      { t: '✗ Ich kenne {e:nicht} den neuen Techniker.', to: '✓ Ich {v:kenne} den neuen Techniker {e:nicht}.', toAt: 'bestimmtem Artikel', fx: 'flip' },
      { t: '✗ Ich arbeite gern {e:nicht} allein.', to: '✓ Ich {v:arbeite} {e:nicht} gern allein.', toAt: 'Und gern', fx: 'flip' },
    ] },
  ] },
  e21: { title: 'Eselsbrücke', items: [
    { chips: [{ t: 'te – ka – {e:nicht} – mo – lo', at: 'Merksatz' }] },
    { rows: [
      { c: ['Grenze', 'Bekanntes links · wie und wo rechts'], at: 'links' },
      { c: ['1 Teil', 'Teilnegation: {e:nicht} davor + Betonung + sondern'], at: 'nur einen Teil' },
    ] },
  ] },
  e22: { title: 'Zusammenfassung', items: [
    { rows: [
      { c: ['1', 'Satznegation: {e:nicht} möglichst weit rechts · sonst ganz am Ende'], at: 'Erstens' },
      { c: ['2', 'links: Pronomen · bestimmte Objekte · Zeit · Grund'], at: 'Zweitens' },
      { c: ['3', 'rechts: Art und Weise · Ort · Verbgefährte'], at: 'Drittens' },
      { c: ['4', 'Teilnegation: {e:nicht} direkt davor · Betonung · sondern'], at: 'viertens' },
    ] },
  ] },
  e23: { title: 'Bonus-Tipp: nicht nur … sondern auch', items: [
    { chips: [{ t: '{e:nicht nur} …, {e:sondern auch} …', at: 'nicht nur' }] },
    { rows: [{ c: ['Wirkung', 'zwei Dinge aufzählen und das zweite stark machen'], at: 'zwei Dinge' }] },
  ] },
  e24: { title: 'So übst du weiter', items: [
    { chips: [
      { t: 'Üben · Neu', at: 'Üben' },
      { t: 'Sprechen', at: 'Sprechen' },
    ] },
  ] },
  e25: { items: [{ chips: [{ t: '▶ Mitspielen', at: 'Mitspielen' }] }] },
};

const practice = [
  { part: 'type', kind: 'type', src: 'p01', cue: 'Verneine den ganzen Satz: „Die Kaffeemaschine funktioniert.“',
    ok: ['Die Kaffeemaschine funktioniert nicht'], end: '.',
    chips: ['Die Kaffeemaschine', 'funktioniert', 'nicht'],
    bad: {
      'Nicht die Kaffeemaschine funktioniert': 'Das wäre eine Teilnegation (sondern …). Bei der Satznegation steht {e:nicht} ganz am Ende.',
    },
    hint: 'Die Kaffeemaschine {v:funktioniert} {e:nicht}', react: 'r01', pic: 'kaffee' },
  { part: 'choice', kind: 'choice', src: 'p02', q: 'Verneine die ganze Aussage: ___',
    options: ['Lena kommt heute nicht ins Büro.', 'Lena kommt nicht heute ins Büro.', 'Lena kommt heute ins Büro nicht.'], right: 0, end: '',
    why: {
      1: 'Die Zeit (heute) steht links von {e:nicht} – vor heute klänge es nach sondern morgen.',
      2: 'Der Ort (ins Büro) steht rechts von {e:nicht}: heute {e:nicht} ins Büro.',
    },
    react: 'r02', pic: 'plan' },
  { part: 'type', kind: 'type', src: 'p03', cue: 'Verneine den ganzen Satz: „Ich habe den Bericht gelesen.“',
    ok: ['Ich habe den Bericht nicht gelesen'], end: '.',
    chips: ['Ich', 'habe', 'den Bericht', 'nicht', 'gelesen'],
    bad: {
      'Ich habe nicht den Bericht gelesen': 'Das bestimmte Objekt (den Bericht) steht links; {e:nicht} steht direkt vor gelesen.',
      'Ich habe den Bericht gelesen nicht': 'Das Partizip gelesen bleibt ganz am Ende; {e:nicht} steht direkt davor.',
    },
    hint: 'Ich {v:habe} den Bericht {e:nicht} {t:gelesen}', react: 'r03', pic: 'bericht' },
  { part: 'act', kind: 'choice', src: 'p04', q: '„Herr Berger arbeitet ___ allein.“',
    options: ['nicht gern', 'gern nicht'], right: 0,
    why: { 1: 'gern ist die Art und Weise und steht rechts von {e:nicht}: {e:nicht} gern.' },
    react: 'r04', pic: 'zusammen' },
  { part: 'choice', kind: 'choice', src: 'p05', q: 'Verneine die ganze Aussage: ___',
    options: [
      'Er hat ihr die Datei gestern nicht geschickt.',
      'Er hat nicht ihr die Datei gestern geschickt.',
      'Er hat ihr nicht die Datei gestern geschickt.',
    ], right: 0, end: '',
    why: {
      1: 'Das Pronomen (ihr), das bestimmte Objekt (die Datei) und die Zeit (gestern) stehen alle links von {e:nicht}.',
      2: 'Auch die Datei und gestern stehen links von {e:nicht}, direkt vor geschickt folgt erst {e:nicht}.',
    },
    react: 'r05', pic: 'email' },
  { part: 'type', kind: 'type', src: 'p06', cue: 'Verschieb nur das Wort nicht: „Jonas konnte am Wochenende Klavier nicht üben.“',
    ok: ['Jonas konnte am Wochenende nicht Klavier üben'], end: '.',
    chips: ['Jonas', 'konnte', 'am Wochenende', 'nicht', 'Klavier', 'üben'],
    bad: {
      'Jonas konnte am Wochenende Klavier nicht üben': 'Klavier üben ist ein Paar: {e:nicht} steht vor dem ganzen Paar, nicht dazwischen.',
      'Jonas konnte nicht am Wochenende Klavier üben': 'am Wochenende (Zeit) bleibt links von {e:nicht}.',
    },
    hint: 'Jonas {v:konnte} am Wochenende {e:nicht} Klavier {t:üben}', react: 'r06', pic: 'klavier' },
  { part: 'type', kind: 'type', src: 'p07', cue: 'Verschieb nur das Wort nicht: „Frau Huber hat sich um die Post nicht gekümmert.“',
    ok: ['Frau Huber hat sich nicht um die Post gekümmert'], end: '.',
    chips: ['Frau Huber', 'hat', 'sich', 'nicht', 'um die Post', 'gekümmert'],
    bad: {
      'Frau Huber hat sich um die Post nicht gekümmert': 'um die Post gehört fest zu sich kümmern und steht rechts von {e:nicht}.',
      'Frau Huber hat nicht sich um die Post gekümmert': 'Das Pronomen sich steht links von {e:nicht}.',
    },
    hint: 'Frau Huber {v:hat} sich {e:nicht} um die Post {t:gekümmert}', react: 'r07', pic: 'post' },
  { part: 'type', kind: 'type', src: 'p08', cue: 'Herr Berger fragt: „Sind Sie am Freitag nach Wien gefahren?“ Antworte mit „Nein, ich“ und verneine die ganze Aussage.',
    ok: ['Nein, ich bin am Freitag nicht nach Wien gefahren'], end: '.',
    chips: ['Nein,', 'ich', 'bin', 'am Freitag', 'nicht', 'nach Wien', 'gefahren'],
    bad: {
      'Nein, ich bin nicht am Freitag nach Wien gefahren': 'Die Zeit (am Freitag) steht links von {e:nicht}, der Ort (nach Wien) rechts.',
      'Nein, ich bin am Freitag nach Wien nicht gefahren': 'Die Richtung nach Wien steht rechts von {e:nicht}: {e:nicht} nach Wien gefahren.',
    },
    hint: 'Nein, ich {v:bin} am Freitag {e:nicht} nach Wien {t:gefahren}', react: 'r08', pic: 'fahrplan' },
  { part: 'choice', kind: 'choice', src: 'p09', q: '„Frau Huber bringt den Kuchen nicht morgen, sondern übermorgen.“ Was wird hier verneint? ___',
    options: ['die Zeit', 'der Kuchen', 'die ganze Aussage'], right: 0, end: '',
    why: {
      1: '{e:nicht} steht vor morgen, nicht vor den Kuchen.',
      2: 'Mit {e:nicht} morgen, sondern übermorgen wird nur die Zeit korrigiert (Teilnegation).',
    },
    react: 'r09', pic: 'kuchen' },
  { part: 'type', kind: 'type', src: 'p10', cue: 'Herr Berger sagt: „Lena fährt am Montag nach Wien.“ Aber sie fährt nach Berlin. Korrigiere ihn mit nicht … sondern.',
    ok: [
      'Lena fährt am Montag nicht nach Wien, sondern nach Berlin',
      'Nein, Lena fährt am Montag nicht nach Wien, sondern nach Berlin',
      'Sie fährt am Montag nicht nach Wien, sondern nach Berlin',
      'Nein, sie fährt am Montag nicht nach Wien, sondern nach Berlin',
    ], end: '.',
    chips: ['Lena', 'fährt', 'am Montag', 'nicht', 'nach Wien,', 'sondern', 'nach Berlin'],
    bad: {
      'Lena fährt nicht am Montag nach Wien, sondern nach Berlin': 'Korrigiert wird die Stadt, nicht der Tag: {e:nicht} nach Wien, sondern nach Berlin.',
      'Lena fährt am Montag nicht nach Wien sondern nach Berlin': 'Fast! Setz noch ein Komma vor sondern.',
    },
    hint: 'Lena {v:fährt} am Montag {e:nicht} nach Wien, sondern nach Berlin', react: 'r10', pic: 'karte' },
];

const T = {
  narrator: 'elisa', lines, strips, boards, practice,
  acts: [
    'Montagmorgen im Büro',
    'Die ganze Aussage verneinen',
    'Die Grenze in der Mitte',
    'Der Verbgefährte steht rechts',
    'Nur einen Teil verneinen',
    'Tipps & typische Fehler',
    'Eselsbrücke',
    'Zusammenfassung',
    'Bonus-Tipp',
    'So übst du weiter',
  ],
};
const F = film(T);
const out = {
  chapter: 91, level: 'B2', lang: 'de', title: 'Satznegation und Teilnegation mit nicht',
  start: {
    title: 'Montagmorgen im Büro',
    text: 'Wo nicht im deutschen Satz steht: die feste Grenze zwischen links und rechts bei der Satznegation (te – ka – nicht – mo – lo) und die Teilnegation mit sondern. Danach bringst du mit Frau Huber den Wochenplan in Ordnung.',
  },
  lines, strips, boards,
  parts: {
    choice: 'Tippe die passende Antwort an.',
    act: 'Tippe an – und schau, was passiert.',
    type: 'Schreib den ganzen Satz mit nicht am richtigen Platz.',
  },
  why: {
    form: 'Te – ka – nicht – mo – lo: Bekanntes steht links von {e:nicht}, Art, Ort und Verbgefährte stehen rechts.',
    type: 'Schau auf die Grenze: Pronomen, bestimmte Objekte, Zeit und Grund links – Art, Ort und Verbgefährte rechts.',
    caps: 'Fast! Schau auf die großen und kleinen Buchstaben.',
    t_end: 'Der zweite Verbteil gehört ganz ans Ende.',
    v_2: 'Das konjugierte Verb steht auf Position 2.',
    first: 'Beginne mit dem genannten Satzanfang.',
    mid: 'Schieb {e:nicht} zwischen die linke und die rechte Hälfte.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k91', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
const need = Object.entries(lines).filter(([, l]) => !l.audio).map(([k]) => k);
const chars = Object.values(lines).reduce((n, l) => n + l.text.replace(/\{[a-z]+:([^}]*)\}/g, '$1').length, 0);
console.log(Object.keys(lines).length, 'lines,', F.acts.length, 'acts,', chars, 'characters; to record:', need.join(' ') || 'none');
