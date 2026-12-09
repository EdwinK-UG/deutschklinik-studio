// k482 · Nominalstil: turning verbs into nouns (C1) · LONG, English explanations with German examples. "The column is
// too narrow" (the newsroom of the Stadtanzeiger). The lines come from the reviewed English script
// .local/films-b2c1/en/k482.md (readScript, narrator = the shared `narrator` voice, azure:de-DE-KatjaNeural); the staging
// is the German film's (../k482-long/staging.mjs, with its German WORDS on the props and the screen). Character lines are
// German and the same as in the German film, so their recordings are copied from ../k482-long; a reaction whose English
// version keeps only the German first sentence is cut from the German recording at its sentence pause (../en-audio.mjs).
// Only the narrator's English lines are recorded for this version.
// Run: node .local/scenes/k482-en-long/script.mjs            → lines.json (format v1)
//      node .local/scenes/k482-en-long/script.mjs --record   → also records the lines still without audio (Azure)
import fs from 'node:fs';
import { film, readScript, STAGING } from '../k482-long/staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';
import { reuse, record, report } from '../en-audio.mjs';

const here = new URL('.', import.meta.url).pathname, DEDIR = here + '../k482-long/';
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const DE = JSON.parse(fs.readFileSync(DEDIR + 'lines.json', 'utf8'));
const md = fs.readFileSync(here + '../../films-b2c1/en/k482.md', 'utf8');

const lines = {
  ...readScript(md, 'narrator'),
  // the practice's own short lines (as in the German film), with their English subtitles
  i01: { who: 'adler', text: 'Halb sechs, und die Spalte ist noch leer. Zehn Meldungen, alle zu breit. Hilfst du Lena?', gloss: 'Half past five, and the column is still empty. Ten news items, all too wide. Will you help Lena?' },
  ok1: { who: 'adler', text: 'Passt in die Spalte!', gloss: 'It fits in the column!' },
  ok2: { who: 'lena', text: 'Klick! Drin.', gloss: 'Click! It’s in.' },
  ok3: { who: 'adler', text: 'Genau so.', gloss: 'Just like that.' },
  fin: { who: 'adler', text: 'Achtzehn Uhr, Druck! Hier, Lena: dein erstes Exemplar. Danke fürs Mitspielen!', gloss: 'Six o’clock, to print! Here, Lena: your first copy. Thanks for playing along!' },
};
reuse(lines, old, DE, DEDIR, here);

const strips = {};
const boards = {
  e02: { title: 'Heute: Nominalstil · the noun style', items: [{ morph: [{ t: 'Die Stadt {v:saniert} die Brücke.', at: 'into a noun', to: 'die {e:Sanierung} {g:der Brücke} {a:durch die Stadt}', toAt: 'became', fx: 'fold' }] },
    { chips: [{ t: 'Satz → Satzteil · sentence → part of a sentence', at: 'part of a sentence' }, { t: '= Nominalstil · the noun style', at: 'This is called' }] }] },
  e03: { title: 'Where you read it', items: [{ cards: [
    { pic: 'zeitung', t: 'Nach Abschluss der Bauarbeiten …\nAfter completion of the building work …', at: 'news reports' },
    { pic: 'fachbuch', t: 'Wegen der starken Erwärmung der Meere kommt es zu häufigeren Stürmen.', at: 'specialist texts' },
    { pic: 'amtsbrief', t: 'die Pflicht, sich anzumelden\nthe duty to register', at: 'authorities' }] }, { chips: [{ t: 'a lot of information, very little space', at: 'very little space' }] }] },
  e04: { title: 'A question', items: [{ chips: [{ t: 'die Sanierung der Brücke durch die Stadt' }] }, { chips: [{ t: 'Wer hat saniert? · Who renovated?', at: 'disappeared' }, { t: 'Was wurde saniert? · What was renovated?', at: 'how do you' }] }] },
  e05: { title: 'Step 1: the verb', items: [{ drawers: [{ t: '-ung', open: 'same ending', items: [{ t: 'sanieren → die {e:Sanierung}', at: 'Sanierung' }] }, { t: 'Infinitiv' }, { t: 'ohne Endung' }] }] },
  e06: { title: 'Step 1: the verb', items: [{ drawers: [{ t: 'Infinitiv', open: 'infinitive', items: [{ t: 'fahren → das {e:F}ahren · driving', at: 'fahren' }] },
    { t: 'ohne Endung · no ending', open: 'no ending', items: [{ t: 'abfahren → die {e:Abfahrt}', at: 'Abfahrt' }, { t: 'ausbrechen → der {e:Ausbruch}', at: 'Ausbrechen' }] }] }] },
  e07: { title: 'The sentence shrinks', items: [{ morph: [{ t: 'Die Meere erwärmen sich stark.', at: 'shrinks', to: 'die {e:starke} {e:Erwärmung} {g:der Meere}', toAt: 'Nominalgruppe', fx: 'fold' }] },
    { chips: [{ t: 'Nominalgruppe = a noun with everything that belongs to it', at: 'everything that belongs' }] }] },
  e08: { title: 'A lot in one sentence', items: [{ chips: [{ t: 'die {e:starke} {e:Erwärmung} {g:der Meere}' }] }, { rows: [
    { c: ['{e:Wegen} der starken Erwärmung der Meere kommt es zu häufigeren Stürmen.'], at: 'Wegen' }, { c: ['Because the seas are warming so much, storms are getting more frequent.'], at: 'Wegen' }] }] },
  e09: { title: 'Step 2: Who does what?', items: [{ chips: [{ t: '{n:Subjekt} · subject', at: 'subject' }, { t: '{a:Objekt} · object', at: 'the object' }] }, { chips: [{ t: 'no Akkusativ object: subject → {g:Genitiv} (of)', at: 'into the Genitiv' }] }] },
  e10: { title: 'Subjekt → Genitiv', items: [{ rows: [{ c: ['Der Vulkan bricht aus.', '→ der Ausbruch {g:des Vulkans} · the eruption of the volcano'] },
    { c: ['Die Kinder erholen {e:sich}.', '→ die Erholung {g:der Kinder} · the children’s recovery'], at: 'word sich' }] }] },
  e11: { title: 'Objekt → Genitiv', items: [{ rows: [{ c: ['Sie analysiert {a:die Daten}.', '→ die Analyse {g:der Daten} · the analysis of the data'], at: 'Akkusativ object' }] }] },
  e12: { title: 'Subject and object', items: [{ chips: [{ t: 'object → {g:Genitiv} (of)', at: 'object gets' }, { t: 'doer → {a:durch + Akkusativ} (by)', at: 'whoever does' }] },
    { chips: [{ t: 'der Test {g:des Impfstoffs} {a:durch das Labor}', at: 'always the Akkusativ' }] }] },
  e13: { title: 'Passiv: von → durch', items: [{ morph: [{ t: '{d:vom Land}', to: '{a:durch das Land}', toAt: 'turns into durch', fx: 'flip' }] }, { chips: [{ t: 'die Sanierung der Brücke {a:durch das Land}', at: 'die Sanierung' }] }] },
  e14: { title: 'No article? Then von.', items: [{ chips: [{ t: 'Die Stadt baut Wohnungen.', at: 'Die Stadt baut' }, { t: 'der Bau {d:von Wohnungen} durch die Stadt', at: 'der Bau' }] }, { chips: [{ t: '{d:von + Dativ}', at: 'von helps' }] }] },
  e15: { title: 'Some nouns want a preposition', items: [{ chips: [{ t: 'Die Presse kritisiert den Plan.', at: 'Die Presse' }, { t: 'die Kritik der Presse {d:an} dem Plan · criticism of the plan', at: 'die Kritik' }] }] },
  e16: { title: 'Preposition stays · pronoun → possessive', items: [{ rows: [
    { c: ['Er wartet auf die Antwort.', '→ das Warten {e:auf die Antwort}'], at: 'Er wartet' }, { c: ['Sie wartet auf die Antwort.', '→ {e:ihr} Warten auf die Antwort · her waiting'], at: 'Sie wartet' }] },
    { chips: [{ t: 'ich → {e:mein} · er → {e:sein} · sie → {e:ihr}', at: 'possessive' }] }] },
  e17: { title: 'Careful, it can be ambiguous', items: [{ chips: [{ t: 'das Porträt {g:der Malerin}' }] }, { cards: [{ pic: 'malerin', t: 'Sie hat gemalt?\nShe painted it?', at: 'old subject' }, { pic: 'portraet', t: 'Sie ist zu sehen?\nShe’s in it?', at: 'old object' }] },
    { chips: [{ t: 'die Befragung {g:der Lehrerin}: Hat sie gefragt? Wurde sie befragt?', at: 'context' }, { t: '{a:durch} = who acts', at: 'Or you show' }] }] },
  e18: { title: 'Step 3: adverb → adjective with an ending', items: [{ rows: [{ c: ['Er antwortete höflich.', '→ seine {e:höfliche} Antwort · his polite answer'], at: 'höflich' }] }] },
  e19: { title: 'Adverb → Adjektiv mit Endung', items: [{ rows: [
    { c: ['höflich', 'seine {e:höfliche} Antwort'] },
    { c: ['gestern · heute · morgen', '{e:gestrig-} · {e:heutig-} · {e:morgig-}'], at: 'words for time' },
    { c: ['gestern gekündigt', 'ihre {e:gestrige} Kündigung'], at: 'resignation' },
    { c: ['oft', '{e:häufig-}: seine häufigen Fragen'], at: 'oft wird' }] }] },
  e20: { title: 'nicht and kaum', items: [{ chips: [{ t: '{e:nicht} · {e:kein} · {e:kaum}', at: 'nicht oder kaum' }, { t: 'don’t drop them!', at: 'get lost' }] }, { chips: [{ t: 'in front of a noun: no room', at: 'no room' }] }] },
  e21: { title: 'Negation in the noun style', items: [{ rows: [
    { c: ['nicht · kein', '{e:fehlend-} · {e:mangelnd-} · {e:das Fehlen} · {e:der Mangel an}: der Mangel an Personal · the lack of staff'], at: 'nicht oder kein' },
    { c: ['kaum', '{e:gering-}: das geringe Interesse · little interest'], at: 'Kaum' },
    { c: ['zu wenig', '{e:unzureichend-}: die unzureichende Planung · insufficient planning'], at: 'zu wenig' }] }] },
  e22: { title: 'Step 4: Nebensatz → preposition', items: [{ chips: [{ t: 'wenn · weil · bevor · obwohl', at: 'wenn oder weil' }, { t: 'connector → {e:Präposition}', at: 'becomes a preposition' }] }] },
  e23: { title: 'Connector → preposition', items: [{ rows: [
    { c: ['wenn → {e:bei}', 'beim Fallen des Vorhangs'], at: 'Wenn der Vorhang' }, { c: ['weil → {e:wegen}', 'wegen des Zugausfalls'], at: 'Weil' },
    { c: ['bevor → {e:vor}', 'vor Beginn der Saison'], at: 'Bevor' }, { c: ['obwohl → {e:trotz}', 'trotz des Regens · despite the rain'], at: 'obwohl' }] }] },
  e24: { title: 'Modalverb → Nomen + , zu …', items: [{ chips: [{ t: 'das {e:Verbot}, hier zu angeln · the ban on fishing here', at: 'matching nouns' }, { t: 'comma + infinitive with zu', at: 'comma' }] }] },
  e25: { title: 'Modalverb → Nomen + , zu …', items: [{ rows: [
    { c: ['müssen', '{e:Pflicht}, Zwang: die Pflicht, sich anzumelden · the duty to register'], at: 'Must' },
    { c: ['wollen / möchten', '{e:Absicht}, Plan, Wunsch, Wille: seine Absicht, umzuziehen · his intention to move'], at: 'Want' },
    { c: ['können', '{e:Fähigkeit}, Möglichkeit, Kenntnis, Berechtigung: ihre Fähigkeit, zu tauchen'], at: 'Can becomes' },
    { c: ['dürfen', '{e:Erlaubnis}, Berechtigung, Möglichkeit'], at: 'May becomes' },
    { c: ['nicht dürfen', 'das {e:Verbot}: das Verbot, hier zu angeln · the ban on fishing here'], at: 'may not' }] }] },
  e26: { title: 'durch, not von', items: [{ morph: [{ t: '✗ die Rettung der Katze {d:von der Feuerwehr}', at: 'Almost', to: '✓ die Rettung der Katze {a:durch die Feuerwehr}', toAt: 'durch die Feuerwehr', fx: 'flip' }] }] },
  e27: { title: 'One nicht too many', items: [{ morph: [{ t: '✗ das Verbot, hier {e:nicht} zu grillen', at: 'too many', to: '✓ das {e:Verbot}, hier zu grillen', toAt: 'So:', fx: 'cork' }] }, { chips: [{ t: 'Verbot = already no', at: 'says no' }] }] },
  e28: { title: 'The adjective needs an ending', items: [{ morph: [{ t: '✗ ihre gestern Ankunft', at: 'Not', to: '✓ ihre {e:gestrige} Ankunft', toAt: 'gestrige', fx: 'flip' }] }] },
  e29: { title: 'Not every verb has -ung', items: [{ rows: [
    { c: ['✗ die Senkung des Schiffs', '✓ das {e:Sinken} des Schiffs · the sinking of the ship'], at: 'Schiff sinkt' }, { c: ['senken', 'to lower something: die Senkung der Kosten'], at: 'to lower' }] }] },
  e30: { title: 'Eselsbrücke · memory trick', items: [{ chips: [{ t: 'Artikel · Possessivartikel · Adjektiv', at: 'In front' }, { t: '{e:NOMEN}', at: 'in the middle' }, { t: 'Genitiv · durch … · Präposition …', at: 'Behind' }] },
    { chips: [{ t: 'ihre · ausführliche · {e:Erklärung} · der Regeln\nher detailed explanation of the rules', at: 'English works' }] }] },
  e31: { title: 'Nothing stays the way it was', items: [{ chips: [{ t: 'sie → {e:ihre}', at: 'a pronoun' }, { t: 'ausführlich → ausführlich{e:e}', at: 'An adverb' },
    { t: 'erklärte → Erkl{e:ärung}', at: 'these places' }, { t: 'die Regeln → {g:der Regeln}', at: 'these places' }] }] },
  e32: { title: 'Summary', items: [{ rows: [
    { c: ['1', 'verb → {e:noun} · sentence → Nominalgruppe'], at: 'One' },
    { c: ['2', 'subject / object → {g:Genitiv} · doer → {a:durch}'], at: 'Two' },
    { c: ['3', 'sie → {e:ihr} · höflich → {e:höfliche} · nicht → {e:fehlende}'], at: 'Three' },
    { c: ['4', 'weil → {e:wegen} · muss → {e:die Pflicht}, … zu'], at: 'four' }] }] },
  e33: { title: 'Bonus tip', items: [{ chips: [{ t: 'too heavy? Unpack it: nouns → verbs', at: 'unpack it' }] }, { rows: [
    { c: ['Nominalstil', 'reading: reports, letters from the authorities'], at: 'much easier' }, { c: ['verbs', 'speaking, messages to friends'], at: 'friends' }] }] },
  e34: { title: 'Keep practising', items: [{ chips: [{ t: 'Üben · practise', at: 'Üben' }, { t: 'Prüfen · check', at: 'Prüfen' }] }, { chips: [{ t: 'Dictionary · Study as a card', at: 'dictionary' }] }] },
  e35: { items: [{ chips: [{ t: '▶ Play along', at: 'Play along' }] }] },
};

// Mitspielen: the English script's ten items (the German film's option order, which its staging uses); prompts in
// English, answers German. react: the character's short German line, then the narrator's English explanation (or the
// narrator alone)
const cap = (s) => [s, s.charAt(0).toUpperCase() + s.slice(1)];
const practice = [
  { part: 'choice', kind: 'choice', src: 'p01', q: 'News item: „Das Schiff sinkt.“ ___', options: ['die Senkung des Schiffs', 'das Sinken des Schiffs', 'das Sinken das Schiff'], right: 1,
    why: { 0: 'Senkung comes from senken: someone lowers something. The ship sinks on its own: das {e:Sinken}.', 2: 'The ship goes into the Genitiv: {g:des Schiffs}.' }, react: ['r01', 'r01b'], pic: 'schiff' },
  { part: 'type', kind: 'type', src: 'p02', cue: 'News item: „Der Vulkan bricht aus.“ Write the noun phrase, with the article.', ok: cap('der Ausbruch des Vulkans'), end: '',
    chips: ['der', 'Ausbruch', 'des Vulkans', 'von dem Vulkan'],
    bad: { 'der Ausbruch von dem Vulkan': 'No Akkusativ object: the subject goes into the Genitiv, {g:des Vulkans}.', 'der Ausbruch vom Vulkan': 'No Akkusativ object: the subject goes into the Genitiv, {g:des Vulkans}.',
      'der Ausbruch der Vulkan': 'This needs the Genitiv: {g:des Vulkans}.', 'der Ausbruch des Vulkan': 'In the Genitiv, Vulkan gets an s: {g:des Vulkans}.', 'die Ausbruch des Vulkans': 'Ausbruch is masculine: {e:der} Ausbruch.' },
    hint: 'der {e:Ausbruch} {g:des Vulkans}', react: 'r02', pic: 'vulkan' },
  { part: 'act', kind: 'choice', src: 'p03', q: 'News item: „Die Feuerwehr rettet die Katze.“ ___', options: ['die Rettung der Feuerwehr durch die Katze', 'die Rettung der Katze durch die Feuerwehr'], right: 1,
    why: { 0: 'It’s the cat that gets rescued: the object goes into the Genitiv. Whoever acts comes with {a:durch}.' }, react: ['r03', 'r03b'], pic: 'katzerettung' },
  { part: 'gap', kind: 'choice', src: 'p04', q: 'News item: „Der Gutachter prüft den Antrag.“ Noun phrase: „die Prüfung des Antrags durch ___ Gutachter“', options: ['den', 'dem', 'des'], right: 0, end: '',
    why: { 1: 'After {a:durch}, it’s always the Akkusativ: {a:den} Gutachter.', 2: 'The Genitiv is already there: des Antrags. After {a:durch} comes the Akkusativ.' }, react: ['r04', 'r04b'], pic: 'vertrag' },
  { part: 'type', kind: 'type', src: 'p05', cue: 'News item: „Er entschuldigt sich für den Fehler.“ Write the noun phrase, with the possessive.', ok: cap('seine Entschuldigung für den Fehler'), end: '',
    chips: ['seine', 'die', 'Entschuldigung', 'sich', 'für den Fehler', 'des Fehlers'],
    bad: { 'die Entschuldigung für den Fehler': 'The pronoun er becomes a possessive: {e:seine}.', 'seine Entschuldigung des Fehlers': 'The preposition {e:für} just stays.',
      'sein Entschuldigung für den Fehler': 'Entschuldigung is feminine: {e:seine} Entschuldigung.', 'seine Entschuldigung sich für den Fehler': 'The word sich drops out.',
      'ihre Entschuldigung für den Fehler': 'Er entschuldigt sich: er becomes {e:sein}.' },
    hint: '{e:seine} Entschuldigung für den Fehler', react: 'r05', pic: 'entschuldigung' },
  { part: 'type', kind: 'type', src: 'p06', cue: 'News item about the mayor: „Sie kam gestern an.“ Write the noun phrase.', ok: cap('ihre gestrige Ankunft'), end: '',
    chips: ['ihre', 'seine', 'gestern', 'gestrige', 'Ankunft'],
    bad: { 'ihre gestern Ankunft': 'gestern can’t go in front of a noun. It becomes {e:gestrige}.', 'die gestrige Ankunft': 'sie becomes a possessive: {e:ihre}.',
      'ihre gestrig Ankunft': 'The adjective needs an ending: gestrig{e:e}.', 'seine gestrige Ankunft': 'Sie kam an: sie becomes {e:ihre}.' },
    hint: 'ihre {e:gestrige} Ankunft', react: ['r06', 'r06b'], pic: 'ankommen' },
  { part: 'choice', kind: 'choice', src: 'p07', q: 'News item: „Die Gäste waren kaum interessiert.“ ___', options: ['das kaum Interesse der Gäste', 'das Interesse der Gäste', 'das geringe Interesse der Gäste'], right: 2,
    why: { 0: 'kaum can’t stand in front of a noun. Kaum becomes {e:gering}.', 1: 'Without kaum, the guests were suddenly thrilled! Kaum becomes {e:gering}.' }, react: ['r07', 'r07b'], pic: 'gaehnen' },
  { part: 'order', kind: 'order', src: 'p08', cue: 'Turn the clause into a phrase with a preposition: „Weil die Gewerkschaft streikt, fallen viele Züge aus.“ One tile is left over.',
    tiles: ['Wegen', 'des Streiks', 'der Gewerkschaft', 'fallen', 'viele Züge', 'aus', 'Weil'], roles: ['x', 'x', 'x', 'x', 'x', 't', 'x'], slots: 6, first: 0,
    ok: ['Wegen des Streiks der Gewerkschaft fallen viele Züge aus'], end: '.',
    bad: { 'Weil des Streiks der Gewerkschaft fallen viele Züge aus': 'weil is a connector. The preposition is {e:wegen}.' },
    why: { first: 'First the preposition: {e:Wegen} …', mid: 'After wegen comes the Genitiv: {g:des Streiks} {g:der Gewerkschaft}. Then the verb: fallen.', t_end: 'aus goes right at the end.' }, react: 'r08', pic: 'streik' },
  { part: 'act', kind: 'choice', src: 'p09', q: 'News item: „Im Stadtpark darf man nicht grillen.“ ___', options: ['das Verbot, im Stadtpark nicht zu grillen', 'das Verbot, im Stadtpark zu grillen', 'die Erlaubnis, im Stadtpark zu grillen'], right: 1,
    why: { 0: 'The ban already says no. A second nicht turns it back into a yes.', 2: 'Erlaubnis means permission: the opposite. Here you mustn’t have a barbecue.' }, react: ['r09', 'r09b'], pic: 'grillverbot' },
  { part: 'type', kind: 'type', src: 'p10', cue: 'Last item, everything at once: „Der Park wurde von Freiwilligen gründlich gesäubert.“ Write the noun phrase.',
    ok: [...cap('die gründliche Säuberung des Parks durch Freiwillige'), ...cap('die gründliche Säuberung des Parkes durch Freiwillige')], end: '',
    chips: ['die', 'gründliche', 'gründlich', 'Säuberung', 'des Parks', 'durch Freiwillige', 'von Freiwilligen'],
    bad: { 'die gründliche Säuberung des Parks von Freiwilligen': 'In a noun phrase it’s {a:durch}, not von: {a:durch Freiwillige}.', 'die gründlich Säuberung des Parks durch Freiwillige': 'gründlich needs an ending: gründlich{e:e}.',
      'die gründliche Säuberung der Park durch Freiwillige': 'The park goes into the Genitiv: {g:des Parks}.', 'die Säuberung des Parks durch Freiwillige': 'Almost! The adverb is still missing: die {e:gründliche} Säuberung.',
      'die gründliche Säuberung des Parks durch Freiwilligen': 'After durch, the Akkusativ: {a:durch Freiwillige}.' },
    hint: 'die {e:gründliche} Säuberung {g:des Parks} {a:durch Freiwillige}', react: ['r10', 'r10b'], pic: 'park' },
];

const T = {
  narrator: 'narrator', lines, strips, boards, practice,
  // the English narration words the cues wait for, in the order the line says them (German examples work as they are)
  cue: {
    e01: 'print deadline', e02noun: 'into a noun', e02part: 'part of a sentence', e04q: 'how do you',
    e05step: 'Step one', e05ung: 'same ending', e06inf: 'infinitive', e06cap: 'capital letter', e06none: 'no ending',
    e07shrink: 'shrinks', e07group: 'noun phrase', e07part: 'one part', e08many: 'so much fits',
    e09q: 'your question', e09s: 'subject', e09o: 'object', e09gen: 'into the Genitiv', e10sich: 'word sich', e11obj: 'Akkusativ object',
    e12both: 'both are there', e12obj: 'object gets', e12who: 'whoever does', e13: 'turns into durch', e14: "can't show the Genitiv", e15: 'preposition',
    e16keep: 'just stays', e16pron: 'possessive', e17subj: 'old subject', e17obj: 'old object', e17durch: 'with durch',
    e18adj: 'becomes an adjective', e19time: 'words for time', e20lost: 'get lost', e20room: 'no room',
    e22shrink: 'shrink like this', e22prep: 'becomes a preposition', e23obw: 'obwohl es regnet', e24: 'comma', e26: 'Almost', e27: 'too many', e27no: 'says no', e28: 'gestrige', e29: 'not every verb', e29low: 'to lower',
    e30: 'in the middle', e30front: 'In front', e30back: 'Behind', e31all: 'Everything from', e31spot: 'these places', e31adv: 'An adverb', e31pron: 'a pronoun', e31not: 'a nicht',
    e32a: 'One', e32b: 'Two', e32c: 'Three', e32d: 'four', e33unpack: 'unpack it', e35play: 'Play along',
  },
  acts: ['The column is too narrow', 'The verb becomes a noun', 'Who does what?', 'Adverbs and negation', 'Clauses and modal verbs', 'Typical mistakes', 'Memory trick', 'Summary', 'Bonus tip', 'Keep practising'],
};
const F = film(T);
const out = {
  chapter: 482, level: 'C1', title: 'The column is too narrow',
  start: { title: 'The column is too narrow', text: 'Nominalstil: verbs become nouns, and whole sentences become parts of sentences. Explained in English with German examples, tips, typical mistakes and a bonus. Then you help Lena get her news items into the column.' },
  lines, strips, boards,
  parts: {
    choice: 'Which noun phrase fits? Tap it.',
    act: 'Tap one – and watch what happens.',
    gap: 'Tap the right form.',
    type: 'Write the noun phrase.',
    order: 'Tap the pieces in the right order.',
  },
  why: {
    form: 'Ask yourself: what happens to the subject, and to the object? Who acts?', type: 'Verb → noun. Subject or object → Genitiv. Whoever acts → durch.', caps: 'Almost! Check the capital and small letters.',
    t_end: 'The last word goes right at the end.', v_2: 'The verb goes in position 2.', first: 'Look at the start.', mid: 'The start and the end are right. Look at the middle again.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k482', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
if (process.argv.includes('--record')) await record(here, v1);
report(v1);
