// k439 · Futur II: guessing about the past, and things done by a point in the future (C1) · LONG, English explanations
// with German examples. "Lena's move on the timeline". The lines come from the reviewed English script
// .local/films-b2c1/en/k439.md (readScript, narrator = the shared `narrator` voice, azure:de-DE-KatjaNeural); the
// staging is the German film's (../k439-long/staging.mjs, with its German WORDS on the props and on the time band).
// Character lines are German and the same as in the German film, so their recordings are copied from ../k439-long; a
// reaction whose English version keeps only the German first sentence is cut from the German recording at its sentence
// pause (../en-audio.mjs). r09 keeps the German reaction's LAST sentence ("Für jeden, jedes Mal!", the same line in
// en/fr/sw), so it is cut from the end of the German recording here. Only the narrator's English lines are recorded.
// Run: node .local/scenes/k439-en-long/script.mjs            → lines.json (format v1)
//      node .local/scenes/k439-en-long/script.mjs --record   → also records the lines still without audio (Azure)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync, spawnSync } from 'node:child_process';
import { film, readScript, STAGING } from '../k439-long/staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';
import { reuse, record, report } from '../en-audio.mjs';

const require = createRequire(import.meta.url);
const { hashOf } = require('../../../tools/scene-audio.cjs');
const here = new URL('.', import.meta.url).pathname, DEDIR = here + '../k439-long/';
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const DE = JSON.parse(fs.readFileSync(DEDIR + 'lines.json', 'utf8'));
const md = fs.readFileSync(here + '../../films-b2c1/en/k439.md', 'utf8');

const lines = {
  ...readScript(md, 'narrator'),
  // the practice's own short lines (as in the German film), with their English subtitles
  i01: { who: 'lena', text: 'Dienstag, und noch so viele Kisten! Hilfst du mit? Jede richtige Antwort packt eine aus.', gloss: 'Tuesday, and still so many boxes! Will you help? Every right answer unpacks one.' },
  ok1: { who: 'lena', text: 'Eine Kiste weniger!', gloss: 'One box fewer!' },
  ok2: { who: 'huber', text: 'Genau so.', gloss: 'Exactly.' },
  ok3: { who: 'anton', text: 'Erledigt!', gloss: 'Done!' },
  fin: { who: 'lena', text: 'Geschafft! Alles fertig. Danke fürs Mitspielen!', gloss: 'Done! All finished. Thanks for playing along!' },
};
reuse(lines, old, DE, DEDIR, here);

// r09: the German reaction ends with the shared line, so the English version takes the recording after its last pause
function tail(id) {
  const ln = lines[id], d = DE.lines[id], dst = path.join(here, 'audio', id + '.mp3');
  if (ln.audio || !d || !d.audio || !d.text.endsWith(ln.text)) return;
  const src = path.join(DEDIR, d.audio), len = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]).toString().trim();
  const log = spawnSync('ffmpeg', ['-hide_banner', '-i', src, '-af', 'silencedetect=noise=-40dB:d=0.45', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const ends = [...log.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map((m) => +m[1]).filter((e) => e > 0.3 && e < len - 0.5);
  const want = len * (1 - ln.text.length / d.text.length);
  if (!ends.length) { console.log(id + ': no pause to cut at'); return; }
  const e = ends.sort((a, b) => Math.abs(a - want) - Math.abs(b - want))[0];
  if (Math.abs(e - want) > Math.max(0.8, want * 0.35)) { console.log(`${id}: no pause near ${want.toFixed(2)} s`); return; }
  const from = Math.max(0, e - 0.12);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', from.toFixed(3), '-i', src, '-af', 'afade=t=in:st=0:d=0.04', '-ac', '1', '-ar', '24000', '-b:a', '96k', dst]);
  const cast = { ...JSON.parse(fs.readFileSync(here + '../voices.json', 'utf8')), ...JSON.parse(fs.readFileSync(here + 'voices.json', 'utf8')) };
  Object.assign(ln, { audio: 'audio/' + id + '.mp3', hash: hashOf(ln, cast) });
  console.log(`${id} ← de ${id}, from ${from.toFixed(2)} s to the end`);
}
tail('r09');

const strips = {
  perf: [['Lena', 'n'], ['hat', 'v', 'hat'], ['den Bus', 'x'], ['verpasst', 't']],
  fut2: [['Lena', 'n'], ['wird', 'v', 'wird'], ['den Bus', 'x'], ['verpasst haben', 't', 'end']],
  neben: [['wenn wir', 'c'], ['das Regal', 'x'], ['aufgebaut haben', 't'], ['werden', 'v', 'werden']],
};

const HEAD = { c: ['', 'Position 2', 'Mitte', 'Ende'], cls: 'head' };
const FI = { c: ['Futur I: Lena', '{v:wird}', 'gleich hier', '{t:sein}.'] };
const PERF = ['Vergangenheit · past', 'Gestern {v:habe} ich Kato {t:getroffen}.'],
  GEG = ['Abgeschlossenheit in der Gegenwart · done, again and again', 'Wer {t:bezahlt} {v:hat}, darf hinein.'],
  ZUK = ['Abgeschlossenheit in der Zukunft · done, but only later', 'Morgen um acht {v:habe} ich den Bericht {t:fertiggestellt}.'];
const FORMAL = 'förmlich · formal', DAILY = 'im Alltag · everyday';
const boards = {
  e02: { title: 'Heute: Futur II', items: [{ chips: [{ t: 'Sie {v:wird} den Bus {t:verpasst haben}. · She’ll have missed the bus.', at: 'verpasst haben' },
    { t: 'Bis Freitag {v:werden} wir alles {t:geschafft haben}. · By Friday we’ll have done it all.', at: 'geschafft haben' }] }] },
  e03: { title: 'Two directions', items: [{ cards: [
    { pic: 'lupe', t: 'zurück: eine Vermutung\nlooking back: a guess', at: 'guesses' },
    { pic: 'zielfahne', t: 'nach vorn: dann ist es erledigt\nlooking ahead: done by then', at: 'everything is done' }] }] },
  e04: { title: 'Where you’ll meet it', items: [{ cards: [
    { pic: 'meeresspiegel', t: 'Bis 2050 {v:wird} der Meeresspiegel {t:gestiegen sein}.', at: 'news' },
    { pic: 'abgabe', t: 'Bis Juni {v:wird} sie ihre Arbeit {t:abgegeben haben}.', at: 'deadlines' },
    { pic: 'schluessel', t: 'Er {v:wird} den Schlüssel {t:verloren haben}.', at: 'conversation' }] }] },
  e05: { title: 'One question', items: [{ chips: [{ t: 'schon passiert … aber {v:wird}? · already happened … but wird?', at: 'why' }] }] },
  e06: { title: 'From the Perfekt …', items: [{ strip: 'perf', steps: [{ at: 'Perfekt sentence', mark: 'hat', label: 'Perfekt' }] }] },
  e07: { title: '… to the Futur II', items: [{ strip: 'fut2', steps: [{ at: 'position two', mark: 'wird', label: 'Position 2' }, { at: 'very end', mark: 'end', label: 'Ende · end' }] }] },
  e08: { title: 'At the end: two words', items: [{ chips: [{ t: 'Ende = {t:Partizip II} + {t:haben / sein}', at: 'two words' }] },
    { chips: [{ t: '= Infinitiv der Vergangenheit · past infinitive', at: 'is called' }] }, { chips: [{ t: 'have missed ⇄ {t:verpasst haben}', at: 'English backwards' }] }] },
  e09: { title: 'Futur I and Futur II', items: [{ rows: [HEAD, { ...FI, at: 'Futur I' }] }] },
  e10: { title: 'Futur I and Futur II', items: [{ rows: [HEAD, FI,
    { c: ['Futur II: Lena', '{v:wird}', 'den Bus', '{t:verpasst haben}.'], at: 'verpasst haben' },
    { c: ['Futur II: Lena', '{v:wird}', 'zu Fuß', '{t:gegangen sein}.'], at: 'gegangen sein' }] }] },
  e11: { title: 'haben or sein?', items: [{ rows: [
    { c: ['{v:hat} verpasst', '→ {v:wird} {t:verpasst haben}'], at: 'decides' }, { c: ['{v:ist} gegangen', '→ {v:wird} {t:gegangen sein}'], at: 'stays sein' }] },
    { chips: [{ t: 'English: always have', at: 'always says have' }] }] },
  e12: { title: 'Also with sein and haben', items: [{ chips: [{ t: 'ist gewesen → {v:wird} {t:gewesen sein}', at: 'gewesen sein' }, { t: 'hat gehabt → {v:wird} {t:gehabt haben}', at: 'gehabt haben' }] }] },
  e13: { title: 'Passive: three words at the end', items: [{ chips: [{ t: 'Das Paket {v:wird} beim Nachbarn …', at: 'three words' }] },
    { chips: [{ t: '{t:abgegeben}', at: 'abgegeben' }, { t: '{t:worden}', at: 'worden' }, { t: '{t:sein}', at: 'sein' }] },
    { chips: [{ t: 'will have been left', at: 'will have been left' }] }] },
  e14: { title: 'Meaning 1: a guess', items: [{ chips: [{ t: 'hier: {v:wird} = ich vermute · here: I’m guessing', at: 'only guessing' }] },
    { chips: [{ t: 'English: she must have missed it', at: 'must have' }] }] },
  e15: { title: 'Meaning 1: a guess', items: [{ chips: [{ t: 'hier: {v:wird} = ich vermute · here: I’m guessing' }] },
    { chips: [{ t: 'saw nothing', at: 'see a thing' }, { t: '→ a conclusion', at: 'conclusion' }] }, { chips: [{ t: 'Vermutung über Vergangenes · a guess about the past', at: 'a guess about the past' }] }] },
  e16: { title: 'Often with it', items: [{ chips: [{ t: '{e:wohl}', at: 'wohl' }, { t: '{e:sicher}', at: 'sicher' }, { t: '{e:bestimmt}', at: 'bestimmt' }] },
    { chips: [{ t: 'probably · surely · no doubt', at: 'Probably' }] }] },
  h04: { items: [{ chips: [{ t: 'Den {v:wirst} du {e:wohl} in der Werkstatt {t:gelassen haben}.', at: 'wohl' }] }] },
  e17: { title: 'Two guesses about Jonas', items: [{ timeline: { now: 0.62, marks: [{ x: 0.62, t: 'jetzt' }], notes: [
    { x: 0.2, t: 'Futur II: {v:wird} … {t:gegangen sein}', at: 'behind us' }, { x: 0.66, t: 'Futur I: {v:wird} … {t:liegen}', at: 'that\'s now', row: 1 }] } }] },
  e18: { title: 'Meaning 2: looking back from the future', items: [{ timeline: { now: 0.12, marks: [{ x: 0.12, t: 'jetzt' }, { x: 0.88, t: 'Freitag', flag: true, at: 'Friday' }],
    arcs: [{ from: 0.88, to: 0.32, t: 'schon erledigt · already done', at: 'look back' }] } }] },
  e19: { title: 'A point in the future', items: [{ chips: [{ t: '{v:werden} points ahead here', at: 'really does point ahead' }, { t: 'by Friday, we will have unpacked', at: 'English has' }] }, { rows: [
    { c: ['bis Freitag', 'Bis Freitag {v:werden} wir alle Kisten {t:ausgepackt haben}.'], at: 'bis Freitag' },
    { c: ['in einem Jahr', 'In einem Jahr {v:wird} Jonas sein Studium {t:beendet haben}. · In a year, Jonas will have finished his degree.'], at: 'in einem Jahr' },
    { c: ['bis Juni', 'Bis Juni {v:wird} Wanjiru ihre Doktorarbeit {t:abgegeben haben}. · By June, Wanjiru will have handed in her thesis.'], at: 'bis Juni' }] }] },
  e20: { title: 'In a Nebensatz', items: [{ strip: 'neben', steps: [{ at: 'right to the end', mark: 'werden', label: 'at the very end' }] }, { chips: [{ t: 'correct, but solemn', at: 'solemn' }] }] },
  e21: { title: 'Everyday German: the Perfekt', items: [{ rows: [
    { c: [FORMAL, 'Wenn die Ministerin ihre Rede {t:gehalten haben} {v:wird}, {v:wird} die Fragerunde {t:beginnen}.'], at: 'sounds formal' },
    { c: [DAILY, 'Wenn die Ministerin ihre Rede {t:gehalten} {v:hat}, {v:beginnt} die Fragerunde.'], at: 'much the same' }] }] },
  e22: { title: 'Perfekt + time phrase', items: [{ rows: [
    { c: [FORMAL, 'Bis Freitag {v:werden} wir alles {t:geschafft haben}.'], at: 'the future here' },
    { c: [DAILY, '{e:Bis Freitag} {v:haben} wir alles {t:geschafft}.'], at: 'time phrase' }] }] },
  e23: { title: 'The Perfekt can do three things', items: [{ rows: [{ c: PERF, at: 'the past' }] }] },
  e24: { title: 'The Perfekt can do three things', items: [{ rows: [{ c: PERF }, { c: GEG, at: 'Abgeschlossenheit in der Gegenwart' }] }] },
  e25: { title: 'The Perfekt can do three things', items: [{ rows: [{ c: [PERF[0], '✓'] }, { c: [GEG[0], '✓'] }, { c: ZUK, at: 'Abgeschlossenheit in der Zukunft' }] }] },
  e26: { title: 'haben or sein?', items: [{ rows: [{ c: ['✗', 'nach Hause gegangen {e:haben}'], at: 'Almost' }, { c: ['{v:ist} gegangen →', '✓ {t:gegangen sein}'], at: 'sein too' }] },
    { chips: [{ t: 'the English trap: she will have gone', at: 'English trap' }] }] },
  e27: { title: 'The order at the end', items: [{ rows: [{ c: ['✗', 'Selin wird Glück {e:haben gehabt}.'], at: 'Not' }, { c: ['✓', 'Selin {v:wird} Glück {t:gehabt haben}.'], at: 'participle comes first' }] },
    { chips: [{ t: 'have had ⇄ {t:gehabt haben}', at: 'remember' }] }] },
  e28: { title: 'Passive: worden', items: [{ morph: [{ t: '✗ abgegeben {e:ge}worden sein', at: 'too many', to: '✓ {t:abgegeben worden sein}', toAt: 'In the passive', fx: 'cork' }] }] },
  e29: { title: 'Memory trick', items: [{ chips: [{ t: 'Perfekt + {v:werden}', at: 'To remember' }] }, { chips: [{ t: 'hat → {t:haben}', at: 'Er hat' }, { t: 'ist → {t:sein}', at: 'er ist' }] },
    { chips: [{ t: 'have missed ⇄ {t:verpasst haben}', at: 'backwards' }] }] },
  e30: { title: 'Two pictures', items: [{ cards: [{ pic: 'lupe', t: 'Lupe · magnifying glass\nVermutung über Vergangenes', at: 'The magnifying glass' },
    { pic: 'zielfahne', t: 'Zielfahne · finish flag\nfertig bis …', at: 'The finish flag' }] }] },
  e31: { title: 'Summary', items: [{ rows: [
    { c: ['1', '{v:werden} in position 2 · end: {t:Partizip II + haben/sein}'], at: 'One' },
    { c: ['2', 'guess about the past: {v:wird} wohl … {t:verpasst haben}'], at: 'Two' },
    { c: ['3', 'done by …: Bis Freitag {v:werden} wir … {t:geschafft haben}'], at: 'Three' },
    { c: ['4', 'everyday: Bis Freitag {v:haben} wir … {t:geschafft}'], at: 'four' }] }] },
  e32: { title: 'Bonus tip', items: [{ cards: [
    { pic: 'plan', t: 'plan: Am Montag {v:fange} ich {t:an}.\nI start on Monday.', at: 'present tense' },
    { pic: 'ankommen', t: 'guess: Sie {v:wird} schon {t:angekommen sein}.\nShe’ll have arrived by now.', at: 'guesses' }] }] },
  e33: { title: 'Keep practising', items: [{ chips: [{ t: 'Üben · practise', at: 'Üben' }, { t: 'Prüfen · check', at: 'Prüfen' }, { t: 'Im Spiel üben · in a game', at: 'Im Spiel' }] }] },
  e34: { items: [{ chips: [{ t: '▶ Play along', at: 'Play along' }] }] },
};

// Mitspielen: the English script's ten items; prompts in English, answers German. react: the character's short German
// line, then the narrator's English explanation (or the narrator alone). The meaning options carry the board's hints.
const PERFEKT3 = ['Vergangenheit · past', 'Abgeschlossenheit in der Gegenwart · done, again and again', 'Abgeschlossenheit in der Zukunft · done, but only later'];
const schraube = ['wohl den Schraubenzieher vergessen haben', 'den Schraubenzieher wohl vergessen haben', 'ihn wohl vergessen haben'];
const practice = [
  { part: 'choice', kind: 'choice', src: 'p01', q: 'Jonas didn’t turn up today. Frau Huber: „Er wird den Bus verpasst ___.“', options: ['haben', 'sein'], right: 0,
    why: { 1: 'In the Perfekt: Er {v:hat} den Bus verpasst. So: {t:verpasst haben}.' }, react: ['r01', 'r01b'], pic: 'bus' },
  { part: 'choice', kind: 'choice', src: 'p02', q: 'The neighbour isn’t on the stairs any more. Lena: „Sie wird schon nach Hause gegangen ___.“', options: ['sein', 'haben'], right: 0,
    why: { 1: 'In the Perfekt: Sie {v:ist} gegangen. So: {t:gegangen sein}.' }, react: 'r02', pic: 'nachbarin' },
  { part: 'choice', kind: 'choice', src: 'p03', q: 'Anton isn’t answering his phone. What’s your guess about right now? „___“', options: ['Er wird jetzt im Auto sein.', 'Er wird jetzt im Auto gewesen sein.'], right: 0,
    why: { 1: 'That would be a guess about earlier. For right now: Futur I, {v:wird} … {t:sein}.' }, react: ['r03', 'r03b'], pic: 'auto' },
  { part: 'type', kind: 'type', src: 'p04', cue: 'Lena: „Hat Anton den Schraubenzieher vergessen?“ Answer with „Ja, er wird wohl …“.',
    ok: schraube.flatMap((x) => [`Ja, er wird ${x}`, `Ja er wird ${x}`]), end: '.',
    chips: ['Ja, er wird wohl', 'den Schraubenzieher', 'vergessen', 'haben', 'sein'],
    bad: { 'Ja, er wird wohl den Schraubenzieher vergessen': 'haben is still missing at the end: {t:vergessen haben}.', 'Ja, er wird wohl den Schraubenzieher vergessen sein': 'In the Perfekt: Er {v:hat} ihn vergessen. So: {t:vergessen haben}.',
      'Ja, er wird wohl den Schraubenzieher haben vergessen': 'First the participle, then haben: {t:vergessen haben}.', 'Ja, er hat wohl den Schraubenzieher vergessen': 'That’s the Perfekt. For the guess: {v:wird} … {t:vergessen haben}.' },
    hint: 'Ja, er {v:wird} wohl den Schraubenzieher {t:vergessen haben}.', react: ['r04', 'r04b'], pic: 'vergessen' },
  { part: 'order', kind: 'order', src: 'p05', cue: 'Build the guess. One tile is left over.', tiles: ['Das Paket', 'wird', 'beim Nachbarn', 'abgegeben', 'worden', 'sein', 'geworden'], roles: ['n', 'v', 'x', 't', 't', 't', 't'], slots: 6,
    ok: ['Das Paket wird beim Nachbarn abgegeben worden sein'], end: '.', bad: { 'Das Paket wird beim Nachbarn abgegeben geworden sein': 'One ge too many: in the passive, it’s {t:worden}.' },
    why: { mid: 'Three words at the end, in this order: {t:abgegeben worden sein}.', t_end: 'Three words at the end, in this order: {t:abgegeben worden sein}.' }, react: 'r05', pic: 'paket' },
  { part: 'order', kind: 'order', src: 'p06', cue: 'Anton plants the flag on Friday. Build his sentence.', tiles: ['Bis Freitag', 'werden', 'wir', 'das Regal', 'aufgebaut', 'haben'], roles: ['x', 'v', 'n', 'x', 't', 't'], first: 0,
    ok: ['Bis Freitag werden wir das Regal aufgebaut haben', 'Wir werden bis Freitag das Regal aufgebaut haben', 'Das Regal werden wir bis Freitag aufgebaut haben'], end: '.',
    bad: { 'Bis Freitag werden wir das Regal haben aufgebaut': 'First the participle, then haben: {t:aufgebaut haben}.' },
    why: { t_end: 'At the very end: {t:aufgebaut haben}.', v_2: '{v:werden} goes in position 2.', mid: 'Look at the middle: who puts up what by Friday?' }, react: ['r06', 'r06b'], pic: 'regal' },
  { part: 'type', kind: 'type', src: 'p07', cue: 'Say it the everyday way, with the Perfekt: „Bis Freitag werden wir alle Lampen aufgehängt haben.“',
    ok: ['Bis Freitag haben wir alle Lampen aufgehängt', 'Wir haben bis Freitag alle Lampen aufgehängt', 'Alle Lampen haben wir bis Freitag aufgehängt'], end: '.',
    chips: ['Bis Freitag', 'haben', 'werden', 'wir', 'alle Lampen', 'aufgehängt'],
    bad: { 'Bis Freitag haben wir alle Lampen aufgehängt haben': 'In the Perfekt, only {t:aufgehängt} goes at the end.', 'Bis Freitag wir haben alle Lampen aufgehängt': '{v:haben} goes in position 2.',
      'Bis Freitag werden wir alle Lampen aufgehängt haben': 'That’s still the Futur II. The everyday way: {v:haben} … {t:aufgehängt}.', 'Bis Freitag hängen wir alle Lampen auf': 'That’s the present tense. The task asks for the Perfekt: {v:haben} … {t:aufgehängt}.' },
    hint: 'Bis Freitag {v:haben} wir alle Lampen {t:aufgehängt}.', react: ['r07', 'r07b'], pic: 'lampen' },
  { part: 'meaning', kind: 'choice', src: 'p08', q: 'Lena: „Sobald ich die Lampe aufgehängt habe, rufe ich dich an.“ Here the Perfekt means: ___', options: PERFEKT3, right: 2,
    why: { 0: 'The lamp isn’t up yet: it’s about later.', 1: 'Not a rule for always: it’s about once, later.' }, react: 'r08' },
  { part: 'meaning', kind: 'choice', src: 'p09', q: 'Frau Huber: „Wer seine Kiste ausgepackt hat, bekommt ein Stück Kuchen.“ Here the Perfekt means: ___', options: PERFEKT3, right: 1,
    why: { 0: 'Not yesterday: it applies every time.', 2: 'Not just once, later: it applies again and again.' }, react: ['r09', 'r09b'] },
  { part: 'order', kind: 'order', src: 'p10', cue: 'Anton, very solemn: „Wir werden erst Pause machen, wenn wir die Küche …“', tiles: ['eingeräumt', 'werden', 'haben'], roles: ['t', 't', 't'],
    ok: ['eingeräumt haben werden'], end: '.', why: { mid: 'In a Nebensatz, {v:werden} goes right at the end: {t:eingeräumt haben werden}.' }, react: ['r10', 'r10b'], pic: 'rede' },
];

const T = {
  narrator: 'narrator', lines, strips, boards, practice,
  // the English narration words the cues wait for, in the order the line says them (German examples work as they are)
  cue: {
    e01late: 'except Lena', e03back: 'looks back', e03fwd: 'jumps ahead', e03done: 'everything is done',
    e06show: 'Perfekt sentence', e07put: 'swaps in', e07drop: 'position two', e07slide: 'make room', e07base: 'basic form', e08two: 'two words',
    e11again: 'You say', e11sein: 'stays sein', e13three: 'three words',
    e14q: 'your question', e14guess: 'only guessing', e15stop: 'bus stop', e15end: 'conclusion',
    e17past: 'behind us', e17now: 'that\'s now',
    e18fwd: 'standing on Friday', e18turn: 'turn around', e18back: 'look back', e18done: 'already done',
    e20end: 'right to the end',
    e21talk: 'speech', e22when: 'time phrase', e22later: 'still to come',
    e23past: 'the past', e24loop: 'again and again', e24a: 'First something', e24b: 'then the next', e24c: 'darf hinein', e24d: 'That\'s called', e25fwd: 'finished, but', e25later: 'only in the future',
    e26fast: 'Almost', e26sein: 'sein too', e27swap: 'participle comes first', e28cork: 'too many',
    e29lupe: 'To remember', e30lupe: 'The magnifying glass', e30flag: 'The finish flag', e34play: 'Play along',
  },
  acts: ['Where’s Lena?', 'From Perfekt to Futur II', 'Guessing what has happened', 'Looking back from the future', 'Perfekt instead of Futur II', 'Typical mistakes', 'Memory trick', 'Summary', 'Bonus tip', 'Keep practising'],
};
const F = film(T);
const out = {
  chapter: 439, level: 'C1', title: 'Lena’s move on the timeline',
  start: { title: 'Lena’s move on the timeline', text: 'Futur II: guessing what has happened – and what will be done by a point in the future. Explained in English with German examples, tips, typical mistakes and a bonus. Then you help Lena with her move.' },
  lines, strips, boards,
  parts: {
    choice: 'Tap the right form.',
    meaning: 'What does the Perfekt mean here? Tap.',
    order: 'Tap the pieces in the right order.',
    type: 'Write the sentence.',
  },
  why: {
    form: 'Ask yourself: what’s the Perfekt? Is it about earlier, now or later?', type: 'Futur II: werden in position 2, at the end the participle and haben or sein.', caps: 'Almost! Check the capital and small letters.',
    t_end: 'At the end: the participle and haben or sein.', v_2: '{v:werden} goes in position 2.', v_1: 'The verb goes in position 1.', first: 'The capital letter shows where the sentence starts.', mid: 'The start and the end are right. Look at the middle again.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k439', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
if (process.argv.includes('--record')) await record(here, v1);
report(v1);
