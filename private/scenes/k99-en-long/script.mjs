// k99 · Passiv (B2) · LONG, English explanations with German examples. "The workshop of invisible hands".
// The lines come from the reviewed English script .local/films-b2c1/en/k99.md (readScript, narrator = the shared
// `narrator` voice, azure:de-DE-KatjaNeural); the staging is the German film's (../k99-long/staging.mjs), shared by
// every version. Character lines are German and the same as in the German film, so their recordings are copied from
// ../k99-long; a reaction whose English version keeps only the German first sentence is cut from the German recording
// at its sentence pause. Only the narrator's English lines are recorded for this version.
// Run: node .local/scenes/k99-en-long/script.mjs            → lines.json (format v1)
//      node .local/scenes/k99-en-long/script.mjs --record   → also records the lines still without audio (Azure)
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { film, readScript, STAGING } from '../k99-long/staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';

const require = createRequire(import.meta.url);
const here = new URL('.', import.meta.url).pathname, DEDIR = here + '../k99-long/';
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const DE = JSON.parse(fs.readFileSync(DEDIR + 'lines.json', 'utf8'));
const md = fs.readFileSync(here + '../../films-b2c1/en/k99.md', 'utf8');

const lines = {
  ...readScript(md, 'narrator'),
  // the practice's own short lines (as in the German film), with their English subtitles
  i01: { who: 'anton', text: 'Jetzt bist du dran. Sag mir, was in der Werkstatt gemacht wird. Im Passiv, natürlich.', gloss: 'Your turn now. Tell me what gets done in the workshop. In the passive, of course.' },
  ok1: { who: 'anton', text: 'Genau so wird es gemacht.', gloss: "That's exactly how it's done." },
  ok2: { who: 'lena', text: 'Stimmt!', gloss: 'Right!' },
  ok3: { who: 'huber', text: 'Sehr schön.', gloss: 'Very nice.' },
  fin: { who: 'anton', text: 'Alles erledigt. Danke für deine Hilfe!', gloss: 'All done. Thanks for your help!' },
};
const { reuse } = await import('../en-audio.mjs');
reuse(lines, old, DE, DEDIR, here);

const strips = {
  anton: [['Anton', 'n'], ['flickt', 'v'], ['den Reifen', 'a', 'reifen']],
  reifen: [['Der Reifen', 'n', 'reifen'], ['wird', 'v'], ['geflickt', 't']],
  von: [['Der Reifen', 'n', 'reifen'], ['wird', 'v'], ['(von Anton)', 'd', 'von'], ['geflickt', 't']],
  dach: [['Das Dach', 'n'], ['wird', 'v'], ['morgen', 'x'], ['repariert', 't']],
  perf: [['Das Dach', 'n'], ['ist', 'v'], ['im Mai', 'x'], ['repariert', 't', 'rep'], ['worden', 't', 'worden']],
  fut: [['Das Dach', 'n'], ['wird', 'v'], ['bald', 'x'], ['repariert', 't', 'rep'], ['werden', 't', 'werden']],
  l03: [['Mein altes Fahrrad', 'n'], ['wurde', 'v'], ['letztes Jahr', 'x'], ['gestohlen', 't']],
  a04: [['Das', 'n'], ['wird', 'v'], ['wahrscheinlich erst nächste Woche', 'x'], ['repariert werden', 't']],
  l04: [['In einer besseren Welt', 'x'], ['würde', 'v'], ['der Müll', 'n'], ['jeden Tag', 'x'], ['abgeholt', 't']],
  h02: [['er', 'n'], ['werde', 'v'], ['im Ferienlager gut', 'x'], ['betreut', 't']],
  h03: [['die Kinder', 'n'], ['würden', 'v'], ['dort gut', 'x'], ['betreut', 't']],
  l05: [['Sind', 'v'], ['die', 'n'], ['schon', 'x'], ['geprüft geworden', 't']],
  a06: [['Sobald es fertig ist,', 'x'], ['wirst', 'v'], ['du', 'n'], ['angerufen', 't']],
  l06: [['Dann', 'x'], ['werde', 'v'], ['ich', 'n'], ['dich', 'x'], ['anrufen', 't']],
};

const WANN = 'Wann Passiv? · When passive?';
const handlung = { pic: 'rauchen', t: 'Die Handlung zählt\nthe action counts' }, unbekannt = { pic: 'gestohlen', t: 'Täter unbekannt\ndoer unknown' }, klar = { pic: 'post', t: 'Täter selbstverständlich\ndoer obvious' };
const boards = {
  e02: { title: 'Das Passiv · the passive', items: [{ chips: [{ t: 'What happens? ✓', at: 'what happens' }, { t: 'Who does it? –', at: 'who does it' }] }] },
  e03: { title: 'Passiv im Alltag · everyday passive', items: [{ cards: [
    { pic: 'rauchen', t: 'Hier {v:wird} nicht {t:geraucht}.\nNo smoking here.', at: 'signs' },
    { pic: 'zeitung', t: 'Die Bürgermeisterin {v:ist} {t:wiedergewählt worden}.\nThe mayor has been re-elected.', at: 'news' },
    { pic: 'paket', t: 'Ihr Paket {v:wird} morgen {t:zugestellt}.\nYour parcel will be delivered tomorrow.', at: 'delivery' }] }] },
  e04: { items: [{ cards: [{ pic: 'wer', t: 'Wer flickt den Reifen?\nWho patches the tyre?', at: 'Who actually' }] }, { chips: [{ t: 'without the person?', at: 'without the person' }, { t: 'bring them back?', at: 'bring that person back' }] }] },
  e05: { title: 'Aktiv · active', items: [{ strip: 'anton', steps: [{ at: 'subject', mark: 'Anton', label: 'Subjekt · subject' }, { at: 'Akkusativ', mark: 'reifen', label: 'Akkusativ · object' }] }] },
  e06: { title: 'Passiv · passive', items: [{ morph: [{ t: '{a:den Reifen}', to: '{n:der Reifen}', toAt: 'turns into', fx: 'flip' }] }, { strip: 'reifen', steps: [{ at: 'becomes the subject', mark: 'reifen', label: 'Subjekt · subject' }] }] },
  e07: { title: 'Der Täter · the doer', items: [{ strip: 'von', steps: [{ at: 'drop out', mark: 'von', label: 'can drop out' }, { at: 'bring him back', mark: 'von', label: 'von + Dativ' }] }] },
  e08: { items: [{ chips: [{ t: 'Passiv = {v:werden} + Partizip II', at: 'always the same' }] }, { rows: [
    { c: ['die Kette', '{v:wird} {t:geölt}'], at: 'Kette' }, { c: ['die Bremsen', '{v:werden} {t:geprüft}'], at: 'Bremsen' }, { c: ['du', '{v:wirst} {t:angerufen}'], at: 'And you' }] }] },
  e09: { title: WANN, items: [{ cards: [{ ...handlung, at: 'action counts' }] }] },
  e10: { title: WANN, items: [{ cards: [handlung, { ...unbekannt, at: "don't know" }] }] },
  e11: { title: WANN, items: [{ cards: [handlung, unbekannt, { ...klar, at: 'everybody knows' }] }] },
  e12: { title: 'Better active: ich · wir', items: [{ rows: [
    { c: ['✗', 'Dieser Kuchen {v:wurde} {d:von mir} {t:gebacken}.'], at: 'stiff' }, { c: ['✓', 'Ich {v:habe} den Kuchen selbst {t:gebacken}.'], at: 'More natural' }] },
    { chips: [{ t: 'person matters → active', at: 'person matters' }] }] },
  e13: { title: 'The passive bracket', items: [{ strip: 'dach', steps: [{ at: 'position two', mark: 'wird', label: 'Position 2' }, { at: 'at the end', mark: 'repariert', label: 'Ende · end' }, { at: 'In between', mark: 'morgen', label: 'Mittelfeld · middle' }, { at: 'everything else', clamp: true }] }] },
  e14: { title: "Anton's timeline", items: [{ chips: [{ t: 'always the same sentence: Das Dach … {t:repariert}', at: 'same sentence' }] }] },
  e15: { title: 'The tenses in the passive', items: [{ rows: [{ c: ['Präsens · present', 'Das Dach {v:wird} heute {t:repariert}.'], at: 'present' }, { c: ['Präteritum · simple past', 'Das Dach {v:wurde} im Mai {t:repariert}.'], at: 'simple past' }] }] },
  e16: { title: 'Perfekt', items: [{ strip: 'perf', steps: [{ at: 'always sein', mark: 'ist', label: 'always sein, never haben' }, { at: 'very end', mark: 'worden', label: 'worden' }] }] },
  e17: { title: 'worden or geworden?', items: [{ morph: [{ t: '{e:ge}worden', to: 'worden', toAt: 'ohne ge', fx: 'shave' }] }, { cards: [
    { pic: 'vertrag', t: 'Passiv: Der Vertrag {v:ist} {t:unterschrieben} {e:worden}.\nThe contract has been signed.', at: 'contract' }, { pic: 'aerztin', t: 'werden alone: Sie {v:ist} Ärztin {e:geworden}.\nShe became a doctor.', at: 'stands alone' }] }] },
  e18: { title: 'Futur I', items: [{ strip: 'fut', steps: [{ at: 'front', mark: 'wird', label: 'Zukunft · future' }, { at: 'back', mark: 'werden', label: 'Passiv · passive' }] }] },
  e19: { items: [{ chips: [{ t: 'Vermutung · a guess: wahrscheinlich · bestimmt', at: 'guess' }] }] },
  e20: { title: 'Konjunktiv II in the passive', items: [{ rows: [{ c: ['wish · what if', '{v:würde} + Partizip II'], at: 'wishes' }, { c: ['in speech also', '{v:würde} … {t:abgeholt werden}'], at: 'When people speak' }] }] },
  e21: { title: 'Indirekte Rede · reported speech', items: [{ rows: [{ c: ['Konjunktiv I', '{v:werde} + Partizip II'], at: 'Konjunktiv I' }] }, { chips: [{ t: 'Er sagt, er {v:werde} gut {t:betreut}.', at: 'er werde' }] }] },
  e22: { title: 'Konjunktiv I of werden', items: [{ chips: [{ t: 'du {e:werdest}', at: 'du werdest' }, { t: 'er · sie · es {e:werde}', at: 'er werde' }] },
    { morph: [['ich werde', 'ich {v:würde}'], ['wir werden', 'wir {v:würden}'], ['ihr werdet', 'ihr {v:würdet}'], ['sie werden', 'sie {v:würden}']].map(([t, to]) => ({ t, at: 'All the others', twin: '= normal form', twinAt: 'the same', to, toAt: 'würde form', fx: 'stamp', stamp: 'gleich!' })) }] },
  e23: { title: 'By whom? Through what? With what?', items: [{ drawers: [{ t: 'von', c: 'd', at: 'von,' }, { t: 'durch', c: 'a', at: 'durch und' }, { t: 'mit', c: 'd', at: 'und mit' }] }] },
  e24: { items: [{ drawers: [
    { t: 'von', c: 'd', open: 'people', items: ['+ Dativ: people, institutions', { t: '{d:von unserer Nachbarin}', at: 'von unserer' }, { t: '{d:vom Stadtrat}', at: 'vom Stadtrat' }] },
    { t: 'durch', c: 'a' },
    { t: 'mit', c: 'd', open: 'tools', items: ['+ Dativ: tools, aids', { t: '{d:mit einem Bohrer}', at: 'mit einem Bohrer' }, { t: '{d:mit einer App}', at: 'mit einer App' }] }] },
    { chips: [{ t: 'Das Loch {v:wird} {d:von Anton} {d:mit einem Bohrer} {t:gebohrt}.', at: 'Das Loch' }] }] },
  e25: { items: [{ drawers: [{ t: 'von', c: 'd' },
    { t: 'durch', c: 'a', open: 'causes', items: ['+ Akkusativ: causes, processes, go-betweens', { t: '{a:durch die Bauarbeiten}', at: 'durch die Bauarbeiten' }, { t: '{a:durch einen Kurier}', at: 'durch einen Kurier' }] },
    { t: 'mit', c: 'd' }] },
    { cards: [{ pic: 'stromausfall', t: 'Der Stromausfall {v:wurde} {a:durch die Bauarbeiten} {t:verursacht}.', at: 'Der Stromausfall' }, { pic: 'kurier', t: 'Die Ersatzteile {v:werden} {a:durch einen Kurier} {t:geliefert}.', at: 'Die Ersatzteile' }] }] },
  e26: { title: 'Combined', items: [{ chips: [{ t: 'Die Mieter {v:wurden} {d:von der Verwaltung} {a:durch einen Aushang} über die Bauarbeiten {t:informiert}.', at: 'Die Mieter' }] },
    { rows: [{ c: ['{d:von der Verwaltung}', 'by whom?'], at: 'von der Verwaltung' }, { c: ['{a:durch einen Aushang}', 'through what?'], at: 'durch einen Aushang' }] },
    { cards: [{ pic: 'aushang', t: 'Aushang = a notice on the door', at: 'notice on the door' }] }] },
  e27: { title: 'Two classics', items: [{ rows: [
    { c: ['✗', 'geprüft {e:geworden}'], at: 'Geprüft geworden' }, { c: ['✓', 'geprüft {e:worden}'], at: 'just heard' },
    { c: ['✗', 'Der Tisch {e:hat} gedeckt worden.'], at: 'Tisch hat' }, { c: ['✓', 'Der Tisch {v:ist} {t:gedeckt worden}.'], at: 'Tisch ist' }] }] },
  e28: { title: 'Listen carefully', items: [{ cards: [
    { pic: 'angerufen', t: 'Du {v:wirst} {t:angerufen}.\n= passive: someone calls you', at: 'participle' }, { pic: 'anrufen', t: "Ich {v:werde} dich {t:anrufen}.\n= future: I'll call you", at: 'Ich werde dich' }] }] },
  e29: { title: 'To remember', items: [{ morph: [{ t: '{e:ge}worden', to: 'worden', toAt: 'planes off', fx: 'shave' }] },
    { drawers: [{ t: 'Von wem?', c: 'd', at: 'Von wem', open: 'Person', items: ['person'] }, { t: 'Wodurch?', c: 'a', at: 'Wodurch', open: 'cause', items: ['cause'] }, { t: 'Womit?', c: 'd', at: 'Womit', open: 'tool', items: ['tool'] }] }] },
  e30: { title: 'Summary', items: [{ rows: [
    { c: ['1', 'the action counts: object → subject · doer with {d:von} or gone · ich / wir: better active'], at: 'One' },
    { c: ['2', '{v:werden} … Partizip II · Perfekt: {v:ist} … {t:worden}'], at: 'Two' },
    { c: ['3', '{v:würde} … Partizip II · reported: {v:werde} … Partizip II'], at: 'Three' },
    { c: ['4', '{d:von} person · {a:durch} cause · {d:mit} tool'], at: 'four' }] }] },
  e31: { title: 'Bonus tip: headlines', items: [{ cards: [{ pic: 'zeitung', t: 'Bürgermeisterin wiedergewählt', at: 'Headlines' }] },
    { morph: [{ t: 'Bürgermeisterin wiedergewählt', to: '{e:Die} Bürgermeisterin {e:ist} wiedergewählt {e:worden}.', at: 'Bürgermeisterin wiedergewählt', toAt: 'means', fx: 'grow' }] },
    { chips: [{ t: 'like English: Mayor re-elected', at: 'Mayor' }] }] },
  e32: { title: 'Keep practising', items: [{ chips: [{ t: 'Üben · practise', at: 'Üben' }, { t: 'Neu · new', at: 'Neu' }, { t: 'Sprechen · speak', at: 'Sprechen' }] },
    { chips: [{ t: 'Lass nur, die Kisten {v:sind} schon {t:gepackt worden}.', at: 'Lass nur' }] }] },
  e33: { items: [{ chips: [{ t: '▶ Play along', at: 'Play along' }] }] },
};

// Mitspielen: the English script's ten items; prompts in English, answers German. react: the character's short German
// line, then the narrator's English explanation (or the narrator alone)
const practice = [
  { part: 'choice', kind: 'choice', src: 'p01', q: 'Lena’s bike: „Die Bremsen ___ gerade geprüft.“', options: ['wird', 'werden', 'werdet'], right: 1,
    why: { 0: 'Die Bremsen is plural. So: {v:werden}.', 2: '{e:werdet} only goes with ihr (you all).' }, react: ['r01', 'r01b'] },
  { part: 'choice', kind: 'choice', src: 'p02', q: 'Anton makes Lena a promise: „Du wirst nach der Reparatur ___.“', options: ['anrufen', 'angerufen'], right: 1,
    why: { 0: '{v:werden} + infinitive is the future: then you make the call yourself.' }, react: ['r02', 'r02b'], pic: 'angerufen' },
  { part: 'type', kind: 'type', src: 'p03', cue: 'Before and after: „Die Gitarre klang schief. Jetzt klingt sie sauber.“ What was done? Answer in the passive, in the simple past (Präteritum), with stimmen.',
    ok: ['Die Gitarre wurde gestimmt', 'Sie wurde gestimmt'], end: '.', chips: ['Die Gitarre', 'wurde', 'wird', 'ist', 'gestimmt', 'worden'],
    bad: { 'Die Gitarre wird gestimmt': 'That’s the present. The task asks for the simple past: {v:wurde}.', 'Die Gitarre ist gestimmt worden': 'That’s the Perfekt. The task asks for the simple past: {v:wurde} … {t:gestimmt}.',
      'Die Gitarre wurde gestimmt worden': 'No worden in the simple past: {v:wurde} … {t:gestimmt}.', 'Die Gitarre wurde stimmt': 'The Partizip II goes at the end: {t:gestimmt}.' },
    hint: 'Die Gitarre + {v:wurde} + {t:gestimmt}.', react: 'r03', pic: 'gitarre' },
  { part: 'choice', kind: 'choice', src: 'p04', q: '„Die Kette ist schon ___.“', options: ['geölt geworden', 'geölt worden', 'geölt werden'], right: 1,
    why: { 0: 'The passive Perfekt has no ge: {e:worden}.', 2: 'After {v:ist}, the Perfekt needs {e:worden}, not werden.' }, react: ['r04', 'r04b'] },
  { part: 'type', kind: 'type', src: 'p05', cue: 'Frau Huber is getting a party ready. Lena asks: „Soll ich die Kerzen anzünden?“ Answer in the passive Perfekt, start with „Lass nur, …“ and use schon.', pre: 'Lass nur,',
    ok: ['die Kerzen sind schon angezündet worden', 'sie sind schon angezündet worden', 'die sind schon angezündet worden',
      'Lass nur, die Kerzen sind schon angezündet worden', 'Lass nur, sie sind schon angezündet worden', 'Lass nur, die sind schon angezündet worden'],
    end: '.', chips: ['die Kerzen', 'sind', 'haben', 'schon', 'angezündet', 'worden', 'geworden'],
    bad: { 'die Kerzen sind schon angezündet geworden': 'The passive Perfekt says {e:worden}, without ge.', 'die Kerzen haben schon angezündet worden': 'The passive Perfekt takes sein: {v:sind} … {t:worden}.',
      'die Kerzen wurden schon angezündet': 'That’s the simple past. The task asks for the Perfekt: {v:sind} … {t:angezündet worden}.', 'die Kerzen sind schon angezündet': 'The passive Perfekt still needs {e:worden} at the end.' },
    hint: 'die Kerzen + {v:sind} + schon + {t:angezündet worden}.', react: ['r05', 'r05b'], pic: 'kerzen' },
  { part: 'choice', kind: 'choice', src: 'p06', q: 'Frau Huber asks: „Wird das Dach bis Freitag repariert?“ Anton makes a guess, in Futur I: „Ja, es wird bestimmt bis Freitag ___.“',
    options: ['repariert', 'repariert werden', 'repariert worden'], right: 1,
    why: { 0: 'The task asks for Futur I: {v:wird} at the front, {t:repariert werden} at the back.', 2: '{e:worden} belongs to the Perfekt. In Futur I: {t:repariert werden}.' }, react: 'r06', pic: 'dach' },
  { part: 'choice', kind: 'choice', src: 'p07', q: 'A football crashes through the workshop window. „Das Fenster ist ___ zerbrochen worden.“', options: ['von einem Fußball', 'durch einen Fußball', 'mit einem Fußball'], right: 1,
    why: { 0: '{d:von} is for people. The ball isn’t a person.', 2: '{d:mit} is for tools. Nobody used the ball as a tool.' }, react: ['r07', 'r07b'], pic: 'scheibe' },
  { part: 'order', kind: 'order', src: 'p08', cue: 'Build the sentence: the hole was drilled by Anton with a drill.', tiles: ['mit einem Bohrer', 'gebohrt', 'Das Loch', 'von Anton', 'wurde'], roles: ['d', 't', 'n', 'd', 'v'], first: 2,
    ok: ['Das Loch wurde von Anton mit einem Bohrer gebohrt', 'Das Loch wurde mit einem Bohrer von Anton gebohrt'], end: '.', react: 'r08', pic: 'bohren' },
  { part: 'choice', kind: 'choice', src: 'p09', q: 'Lena dreams: „In einer besseren Welt ___ Fahrräder nie gestohlen.“', options: ['würden', 'wurden', 'werden'], right: 0,
    why: { 1: '{e:wurden} is the past. For a dream: {v:würden}.', 2: '{e:werden} is reality. For a dream: {v:würden}.' }, react: ['r09', 'r09b'] },
  { part: 'choice', kind: 'choice', src: 'p10', q: 'Frau Huber passes on Anton’s words in reported speech, with Konjunktiv I: „Anton sagt, der Reifen ___ heute noch geflickt, und die Bremsen ___ auch geprüft.“',
    options: ['werde … würden', 'wird … werden', 'werde … werden'], right: 0,
    why: { 1: '{e:wird} and {e:werden} are the normal forms. In reported speech: der Reifen {v:werde}.', 2: 'die Bremsen {e:werden} looks just like the normal form. So: {v:würden}.' }, react: ['r10', 'r10b'] },
];

const T = {
  narrator: 'narrator', lines, strips, boards, practice, tape: ['Mai', 'heute', 'bald'],
  // the English narration words the cues wait for (the German examples, 'von Anton', 'Die Kette' …, work as they are)
  cue: { e06ghost: 'disappears', e06work: 'Only the work', e08chain: 'Die Kette', e08brake: 'Die Bremsen', e11post: 'Die Post', e15now: 'present', e15may: 'simple past', e18soon: 'future', e25dark: 'Stromausfall' },
  acts: ['The invisible hands', 'Who acts?', 'When passive?', 'Bracket and tenses', 'Konjunktiv in the passive', 'By whom? Through what? With what?', 'Typical mistakes', 'Memory trick', 'Summary', 'Bonus tip', 'Keep practising'],
};
const F = film(T);
const out = {
  chapter: 99, level: 'B2', title: 'The workshop of invisible hands',
  start: { title: 'The workshop of invisible hands', text: 'The passive: who does something – and when doesn’t it matter? Forms, use and the doer, explained in English with German examples, tips, typical mistakes and a bonus. Then you let the invisible hands do the work.' },
  lines, strips, boards,
  signs: { geraucht: 'Hier {v:wird} nicht {t:geraucht}.' },
  cards: { merkTitle: 'Remember', merk: 'Passive = {v:werden} + Partizip II · Perfekt: {v:ist} … {t:worden}' },
  parts: {
    choice: 'Tap the right form.',
    type: 'Write the sentence in the passive.',
    order: 'Tap the pieces in the right order: the form of werden in position 2, the participle at the end.',
  },
  why: {
    form: 'Look at the subject and at the tense.', type: 'Passive: a form of werden, and the Partizip II at the end.', caps: 'Almost! Check the capital and small letters.',
    t_end: 'The participle goes at the end.', v_2: 'The form of werden goes in position 2.', first: 'The capital letter shows where the sentence starts.', mid: 'The start and the end are right. Look at the middle again.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k99', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
const { record, report } = await import('../en-audio.mjs');
if (process.argv.includes('--record')) await record(here, v1);
report(v1);
