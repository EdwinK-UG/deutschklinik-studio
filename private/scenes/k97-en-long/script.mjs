// k97 · Konjunktiv II: Wünsche und irreale Bedingungen (B2) · LONG, English explanations with German examples.
// "Wish bubbles at the lake". The lines come from the reviewed English script .local/films-b2c1/en/k97.md
// (readScript, narrator = the shared `narrator` voice, azure:de-DE-KatjaNeural); the staging is the German film's
// (../k97-long/staging.mjs, with its German WORDS on the props). Character lines are German and the same as in the
// German film, so their recordings are copied from ../k97-long; a reaction whose English version keeps only the German
// first sentence is cut from the German recording at its sentence pause (../en-audio.mjs). Only the narrator's English
// lines are recorded for this version.
// Run: node .local/scenes/k97-en-long/script.mjs            → lines.json (format v1)
//      node .local/scenes/k97-en-long/script.mjs --record   → also records the lines still without audio (Azure)
import fs from 'node:fs';
import { film, readScript, STAGING } from '../k97-long/staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';
import { reuse, record, report } from '../en-audio.mjs';

const here = new URL('.', import.meta.url).pathname, DEDIR = here + '../k97-long/';
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const DE = JSON.parse(fs.readFileSync(DEDIR + 'lines.json', 'utf8'));
const md = fs.readFileSync(here + '../../films-b2c1/en/k97.md', 'utf8');

const lines = {
  ...readScript(md, 'narrator'),
  // the practice's own short lines (as in the German film), with their English subtitles
  i01: { who: 'opa', text: 'Schau mal, Wunschblasen! Wenn du richtig antwortest, leuchten sie.', gloss: 'Look, wish bubbles! If you answer right, they glow.' },
  ok1: { who: 'lena', text: 'Sie leuchtet!', gloss: 'It’s glowing!' },
  ok2: { who: 'opa', text: 'Genau so.', gloss: 'Just like that.' },
  ok3: { who: 'lena', text: 'Schön!', gloss: 'Lovely!' },
  fin: { who: 'opa', text: 'Schau, wie sie leuchten! Danke fürs Mitspielen.', gloss: 'Look how they glow! Thanks for playing along.' },
};
reuse(lines, old, DE, DEDIR, here);

const strips = {
  wenn1: [['Wenn', 'c', 'wenn'], ['der Regen', 'n'], ['doch', 'x'], ['aufhören', 't'], ['würde', 'v', 'wuerde']],
  v1: [['Würde', 'v', 'v'], ['der Regen', 'n'], ['doch', 'x'], ['aufhören', 't']],
  komma: [['… hätte,', 'c'], ['würde', 'v', 'w'], ['ich', 'n'], ['dich', 'x'], ['rüberrudern', 't']],
};

const W1 = { c: ['{k:würde} + gern + infinitive', 'Ich {k:würde} gern Klavier {t:spielen}.'] }, W2 = { c: ['have · be · know', '{k:hätte} gern · {k:wäre} gern · {k:wüsste} gern'] };
const boards = {
  e02: { title: 'Reality', items: [{ chips: [{ t: 'didn’t leave earlier', at: "didn't leave earlier" }, { t: 'The rain isn’t stopping.', at: 'rain' }, { t: 'no boat', at: 'have a boat' }] }] },
  e03: { title: '{k:Konjunktiv II}', items: [{ cards: [{ pic: 'wunsch', t: 'Wünsche\nwishes', at: 'wishes' }, { pic: 'wasware', t: 'Was wäre, wenn …?\nWhat if …?', at: 'what if' }] }] },
  e04: { title: 'In everyday life', items: [{ cards: [
    { pic: 'baecker', t: 'Ich {k:hätte} gern zwei Brötchen.\nI’d like two rolls.', at: 'bakery' },
    { pic: 'interview', t: 'Was {k:würden} Sie {t:tun}, wenn …?\nWhat would you do if …?', at: 'interview' },
    { pic: 'streit', t: '{k:Hätte} ich bloß nichts {t:gesagt}!\nIf only I hadn’t said anything!', at: 'argument' }] }] },
  e05: { title: 'One question', items: [{ chips: [{ t: '{k:Wäre} ich bloß früher {t:losgefahren}!', at: 'Lena said' }] }, { morph: [{ t: 'A complete sentence?', at: 'complete sentence' }] }] },
  e06: { title: 'Everyday wishes', items: [] },
  e07: { title: 'Wünsche · wishes', items: [{ rows: [{ ...W1, at: 'Most of the time' }, { ...W2, at: 'short form' }] }] },
  e08: { title: 'gern · lieber · am liebsten', items: [{ chips: [{ t: 'gern', at: 'gern' }, { t: 'lieber', at: 'lieber' }, { t: 'am liebsten', at: 'am liebsten' }] },
    { chips: [{ t: 'Opa {k:würde} am liebsten den ganzen Tag {t:lesen}.', at: 'And Opa' }] }] },
  e09: { title: 'An everyday wish needs gern', items: [{ rows: [{ c: ['✗', 'Ich {k:würde} Klavier {t:spielen} … (wenn? · if?)'], at: 'Listen' }, { c: ['✓', 'Ich {k:würde} {e:gern} Klavier {t:spielen}.'], at: 'With the little word' }] }] },
  e10: { title: 'Wünsche · wishes', items: [{ rows: [W1, W2, { c: ['past', '{k:hätte} / {k:wäre} + gern + Partizip II'], at: 'already over' }, { c: ['', 'Ich {k:wäre} so gern pünktlich {t:gekommen}.'], at: 'Partizip' }] }] },
  e11: { title: 'Irreale Wünsche · unreal wishes', items: [{ chips: [{ t: 'irreal = not real', at: "isn't real" }] }] },
  e12: { title: 'With wenn', items: [{ strip: 'wenn1', steps: [{ at: 'starts with', mark: 'wenn', label: 'wenn' }, { at: 'very end', mark: 'wuerde', label: 'verb at the end' }] }] },
  e13: { title: 'Without wenn', items: [{ strip: 'v1', steps: [{ at: 'to the front', mark: 'v', label: 'Position 1' }] }, { chips: [{ t: '= the same', at: 'mean the same' }] }] },
  e14: { items: [{ morph: [{ t: 'A complete sentence?', to: 'A complete sentence ✓', toAt: 'Nothing is missing', fx: 'flip' }] }, { chips: [{ t: 'ein Nebensatz, der allein steht · a clause that stands alone', at: 'on its own' }] }] },
  e15: { title: 'Always there', items: [{ chips: [{ t: '{k:doch}', at: 'doch' }, { t: '{k:bloß}', at: 'bloß' }, { t: '{k:nur}', at: 'nur' }] }, { chips: [{ t: 'like the only in if only', at: 'if only' }, { t: 'a sigh', at: 'sigh' }] }] },
  e16: { title: 'A wish about the past', items: [{ chips: [{ t: 'can’t change anything', at: "can't change" }, { t: '= regret', at: 'regret' }] }] },
  e17: { title: 'Past = regret', items: [{ chips: [{ t: 'like the Perfekt: {k:hätte} / {k:wäre} + Partizip II', at: 'Perfekt' }] }, { rows: [
    { c: ['ich bin losgefahren →', '{k:Wäre} ich bloß früher {t:losgefahren}!'], at: 'bin losgefahren' },
    { c: ['ich habe getrunken →', '{k:Hätte} ich doch keinen zweiten Kaffee {t:getrunken}!'], at: 'habe getrunken' },
    { c: ['with wenn:', 'Wenn ich bloß früher {t:losgefahren} {k:wäre}!'], at: 'with wenn' }] }] },
  e18: { title: 'Unreal condition', items: [{ rows: [{ c: ['Bedingung · condition', 'Wenn ich ein Boot {k:hätte},'], at: 'condition' }, { c: ['Folge · result', '{k:würde} ich dich {t:rüberrudern}.'], at: 'result' }] }] },
  e19: { title: 'Both parts: Konjunktiv II', items: [{ rows: [{ c: ['Bedingung · condition', 'Wenn ich ein Boot {k:hätte},'] }, { c: ['Folge · result', '{k:würde} ich dich {t:rüberrudern}.'] }] }, { chips: [{ t: 'no boat → no trip', at: 'no boat' }] }] },
  e20: { title: 'comma – verb', items: [{ strip: 'komma', steps: [{ at: 'straight after', mark: 'w', label: 'comma – verb' }] }] },
  e21: { title: 'Now or past?', items: [{ rows: [
    { c: ['now', 'Wenn ich ein Boot {k:hätte}, {k:würde} ich {t:rudern}.'], at: 'about now' },
    { c: ['past', 'Wenn ich ein Boot {t:gehabt} {k:hätte}, {k:wäre} ich {t:gerudert}.'], at: 'about the past' }] },
    { chips: [{ t: 'tomorrow = like now: Wenn das Wetter morgen schön {k:wäre}, {k:könnten} wir {t:rudern}.', at: 'tomorrow' }] }] },
  e22: { title: 'A condition without wenn', items: [{ chips: [{ t: '{e:sonst} · otherwise', at: 'Otherwise' }, { t: '{e:ohne} · without', at: 'without' }, { t: '{e:mit} · with', at: 'with' }] }] },
  e23: { title: 'sonst', items: [{ rows: [{ c: ['reality', 'Ich {v:hatte} kein Boot.'], at: "what's real" }, { c: ['{e:Sonst} + Konjunktiv II', '{k:wäre} ich zur Insel {t:gerudert}.'], at: 'imagined part' }] }] },
  e24: { title: 'ohne · mit + noun', items: [{ rows: [
    { c: ['{e:ohne} die Brücke', '= wenn es die Brücke nicht gegeben {k:hätte} · if there hadn’t been a bridge'], at: 'means' },
    { c: ['{e:mit} einem Boot', '= wenn er ein Boot {k:hätte} · if he had a boat'], at: 'So: if' }] },
    { chips: [{ t: '{e:Mit} einem Boot {k:könnte} Opa jeden Tag zur Insel {t:rudern}.', at: 'Mit einem Boot' }] }] },
  e25: { title: 'Real!', items: [{ chips: [{ t: 'Wir {v:haben} ja doch ein Boot.', at: "it's real" }, { t: 'no Konjunktiv', at: 'Goodbye' }] }] },
  e26: { title: 'Typical mistakes', items: [{ rows: [{ c: ['✗', 'Wenn die Sonne doch {e:scheint}!'], at: 'No bubble' }, { c: ['', '{e:scheint} = reality'], at: 'plain fact' }, { c: ['✓', 'Wenn die Sonne doch {t:scheinen} {k:würde}!'], at: 'Konjunktiv II' }] }] },
  e27: { title: 'würde + verb', items: [{ rows: [{ c: ['✗', 'Ich {k:würde} gern einen Tee.'], at: 'Almost' }, { c: ['✓', 'Ich {k:würde} gern einen Tee {t:trinken}.'], at: 'second verb' }, { c: ['✓', 'Ich {k:hätte} gern einen Tee.'], at: 'shorter' }] }] },
  e28: { title: 'Three more slips', items: [{ rows: [
    { c: ['✗ Hätte ich bloß früher losgefahren!', '✓ {k:Wäre} ich bloß früher {t:losgefahren}!'], at: 'with sein' },
    { c: ['✗ …, ich würde rudern.', '✓ …, {k:würde} ich {t:rudern}.'], at: 'verb comes first' },
    { c: ['✗ hätten … überqueren gekonnt', '✓ {k:hätten} … {t:überqueren können}'], at: 'modal verb' }] }, { cards: [{ pic: 'bruecke', at: 'modal verb' }] }] },
  e29: { title: 'Memory trick', items: [{ chips: [{ t: 'Ein Wunsch ohne {k:doch} – der fällt ins Loch.', at: 'little rhyme' }] },
    { chips: [{ t: '{k:bloß} · {k:nur}: just the same', at: 'Bloß und nur' }, { t: 'kein {e:gern} – kein Wunsch', at: 'everyday wishes' }] }] },
  e30: { title: 'Summary', items: [{ rows: [
    { c: ['1', '{k:würde} / {k:hätte} / {k:wäre} / {k:wüsste} + gern · lieber · am liebsten'], at: 'One' },
    { c: ['2', 'Wenn … {k:doch} …! / {k:Wäre} … {k:bloß} …! · past = regret'], at: 'Two' },
    { c: ['3', 'condition: Konjunktiv II in both parts · comma – verb'], at: 'Three' },
    { c: ['4', '{e:sonst} · {e:ohne} · {e:mit}'], at: 'four' }] }] },
  e31: { title: 'Bonus tip: polite', items: [{ cards: [
    { pic: 'cappuccino', t: 'Ich {k:hätte} gern einen Cappuccino.', at: 'order' },
    { pic: 'email', t: 'Ich {k:wüsste} gern, ob der Termin noch frei ist.\nI’d like to know if the appointment is still free.', at: 'emails' }] }, { chips: [{ t: 'friendlier than: Ich will …', at: 'ich will' }] }] },
  e32: { title: 'Keep practising', items: [{ chips: [{ t: 'Üben · practise', at: 'Üben' }, { t: 'Neu · new', at: 'Neu' }, { t: 'Sprechen · speak', at: 'Sprechen' }] },
    { chips: [{ t: 'Wenn ich nicht lernen {k:müsste}, {k:würde} ich gern {t:mitkommen}.', at: 'Wenn ich nicht' }] }] },
  e33: { items: [{ chips: [{ t: '▶ Play along', at: 'Play along' }] }] },
};

// Mitspielen: the English script's ten items; prompts in English, answers German. react: the character's short German
// line, then the narrator's English explanation (or the narrator alone)
const schirm = ['meinen Schirm', 'den Schirm', 'meinen Regenschirm', 'den Regenschirm'];
const practice = [
  { part: 'choice', kind: 'choice', src: 'p01', q: 'At the party, by the cake table, Lena wants another piece: „Ich ___ gern noch ein Stück Kuchen.“', options: ['hätte', 'würde', 'habe'], right: 0,
    why: { 1: '{k:würde} needs a verb at the end. With no second verb: Ich {k:hätte} gern.', 2: '{e:habe} is plain reality. The wish: Ich {k:hätte} gern.' }, react: ['r01', 'r01b'], pic: 'kuchen' },
  { part: 'order', kind: 'order', src: 'p02', cue: 'Lena doesn’t want to go home. Build her wish: what she’d like most is to keep dancing.', tiles: ['Ich', 'würde', 'am liebsten', 'noch lange', 'tanzen'], roles: ['n', 'v', 'x', 'x', 't'], first: 0,
    ok: ['Ich würde am liebsten noch lange tanzen', 'Am liebsten würde ich noch lange tanzen'], end: '.', react: 'r02', pic: 'tanzen' },
  { part: 'choice', kind: 'choice', src: 'p03', q: 'Lena’s wish: „Wenn die Sonne doch noch ein bisschen ___!“', options: ['scheint', 'scheinen würde', 'würde scheinen'], right: 1,
    why: { 0: '{e:scheint} is reality, not a wish.', 2: 'In a wenn sentence, {k:würde} goes at the very end.' }, react: ['r03', 'r03b'], pic: 'sonne' },
  { part: 'order', kind: 'order', src: 'p04', q: 'yn', cue: 'Now the same wish without wenn.', tiles: ['Würde', 'die Sonne', 'doch', 'noch ein bisschen', 'scheinen'], roles: ['v', 'n', 'x', 'x', 't'],
    ok: ['Würde die Sonne doch noch ein bisschen scheinen', 'Würde doch die Sonne noch ein bisschen scheinen'], end: '!', react: 'r04', pic: 'sonne' },
  { part: 'choice', kind: 'choice', src: 'p05', q: 'Lena sees on her phone that the group photo was taken without her. If only she’d come earlier! „___ ich bloß früher gekommen!“', options: ['Hätte', 'Wäre', 'Würde'], right: 1,
    why: { 0: 'kommen takes sein in the Perfekt: ich {v:bin} gekommen. So: {k:Wäre} …', 2: 'For the past: {k:wäre} + Partizip II.' }, react: ['r05', 'r05b'], pic: 'gruppenfoto' },
  { part: 'type', kind: 'type', src: 'p06', cue: 'Lena left her umbrella at home. Write her regret in German, with bloß and mitnehmen.',
    ok: schirm.flatMap((o) => [`Hätte ich bloß ${o} mitgenommen`, `Hätte ich ${o} bloß mitgenommen`, `Wenn ich bloß ${o} mitgenommen hätte`, `Wenn ich ${o} bloß mitgenommen hätte`]),
    end: '!', chips: ['Hätte', 'Wäre', 'ich', 'bloß', 'meinen Schirm', 'mitgenommen', 'mitnehmen'],
    bad: { 'Wäre ich bloß meinen Schirm mitgenommen': 'mitnehmen takes haben: {k:Hätte} … {t:mitgenommen}.', 'Hätte ich bloß meinen Schirm mitnehmen': 'The Partizip II goes at the end: {t:mitgenommen}.',
      'Würde ich bloß meinen Schirm mitnehmen': 'That’s a wish for now. For the past: {k:Hätte} … {t:mitgenommen}.', 'Hätte ich meinen Schirm mitgenommen': 'Almost! An unreal wish needs {k:bloß}.' },
    hint: '{k:Hätte} ich bloß meinen Schirm {t:mitgenommen}!', react: 'r06', pic: 'regenschirm' },
  { part: 'choice', kind: 'choice', src: 'p07', q: 'Lena has no wings. She’s dreaming: „Wenn ich Flügel ___, ___ ich zum Ufer fliegen.“', options: ['hätte … würde', 'habe … würde', 'habe … werde'], right: 0,
    why: { 1: 'She only has wings in the what-if world: here too, {k:hätte}.', 2: 'Neither part is real: {k:hätte} … {k:würde}.' }, react: ['r07', 'r07b'], pic: 'fluegel' },
  { part: 'order', kind: 'order', src: 'p08', cue: 'Lena about the party: if she had more time, she’d stay another hour. Build the sentence.', tiles: ['Wenn ich mehr Zeit hätte,', 'ich', 'würde', 'noch eine Stunde', 'bleiben'], roles: ['c', 'n', 'v', 'x', 't'],
    ok: ['Wenn ich mehr Zeit hätte, würde ich noch eine Stunde bleiben'], end: '.', react: 'r08', pic: 'feier' },
  { part: 'choice', kind: 'choice', src: 'p09', q: 'Luckily they had the neighbour’s boat: „Wir hatten zum Glück das Boot vom Nachbarn. ___ wären wir nie zur Insel gekommen.“', options: ['Sonst', 'Ohne', 'Mit'], right: 0,
    why: { 1: '{e:ohne} needs a noun after it.', 2: '{e:mit} needs a noun after it.' }, react: ['r09', 'r09b'], pic: 'boot' },
  { part: 'type', kind: 'type', src: 'p10', cue: 'Luckily they have the boat for the way back. Write in German: without the boat, they wouldn’t get home. (ohne · das Boot · wir · nicht nach Hause kommen)',
    ok: ['das Boot', 'Boot'].flatMap((b) => [`Ohne ${b} würden wir nicht nach Hause kommen`, `Ohne ${b} kämen wir nicht nach Hause`, `Ohne ${b} könnten wir nicht nach Hause kommen`]),
    end: '.', chips: ['Ohne das Boot', 'würden', 'wir', 'nicht nach Hause', 'kommen', 'gekommen', 'wären'],
    bad: { 'Ohne das Boot wir würden nicht nach Hause kommen': 'After {e:ohne das Boot}, the verb comes straight away: {k:würden} wir.', 'Ohne das Boot wären wir nicht nach Hause gekommen': 'They’re still on their way: it’s about now. {k:würden} … {t:kommen}.',
      'Ohne das Boot kommen wir nicht nach Hause': 'That’s reality. For the what-if: {k:würden} wir … {t:kommen}.', 'Ohne das Boot würden wir nicht nach Hause': 'The infinitive is missing at the end: {t:kommen}.' },
    hint: 'Ohne das Boot {k:würden} wir nicht nach Hause {t:kommen}.', react: ['r10', 'r10b'], pic: 'boot' },
];

const T = {
  narrator: 'narrator', lines, strips, boards, practice, tape: ['last summer', 'now', 'tomorrow'],
  // the English narration words the cues wait for, in the order the line says them (German examples work as they are)
  cue: {
    e01leave: 'just leaving', e09cut: 'Listen', e09back: 'With the little word', e11big: 'bigger', e13away: 'leave out', e13front: 'jumps',
    e16past: 'the past', e18cond: 'condition', e18res: 'result', e19real: 'no boat', e20snap: 'straight after',
    e21past: 'about the past', e21now: 'present form', e21tomorrow: 'morgen', e24mit: 'the opposite',
  },
  acts: ['The ferry has gone', 'I’d like …', 'If only …!', 'What if …?', 'Without wenn: sonst, ohne, mit', 'Typical mistakes', 'Memory trick', 'Summary', 'Bonus tip', 'Keep practising'],
};
const F = film(T);
const out = {
  chapter: 97, level: 'B2', title: 'Wish bubbles at the lake',
  start: { title: 'Wish bubbles at the lake', text: 'Konjunktiv II: wishes, regrets and what-ifs – what would happen if …? Explained in English with German examples, tips, typical mistakes and a bonus. Then you make the wish bubbles glow.' },
  lines, strips, boards,
  parts: {
    choice: 'Tap the right form.',
    order: 'Tap the pieces in the right order.',
    type: 'Write the sentence.',
  },
  why: {
    form: 'Look: wish or reality? Now or the past?', type: 'Wishes and what-ifs: Konjunktiv II.', caps: 'Almost! Check the capital and small letters.',
    t_end: 'The infinitive goes at the end.', v_2: 'The verb goes in position 2.', v_1: 'Without wenn, the verb goes in position 1.', first: 'The capital letter shows where the sentence starts.', mid: 'The start and the end are right. Look at the middle again.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k97', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
if (process.argv.includes('--record')) await record(here, v1);
report(v1);
