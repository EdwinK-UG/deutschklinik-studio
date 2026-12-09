// k97 · Wünsche und irreale Bedingungen im Konjunktiv II (B2) · LONG, German. "Wunschblasen am See".
// The lines come from the reviewed script .local/films-b2c1/de/k97.md (readScript); this file adds what the screen
// shows (boards synced to words, strips, words on props, the practice texts) and hands everything to the shared
// staging (staging.mjs), which an English version (k97-en-long/script.mjs) can use the same way with its own text pack.
// Keeps the recordings of lines whose text has not changed.
// Run: node .local/scenes/k97-long/script.mjs → lines.json (format v1, compiled with tools/scene-compile.mjs)
import fs from 'node:fs';
import { film, readScript, STAGING } from './staging.mjs';
// the German sentences on the props (planks, cards, stone) come from staging.mjs (WORDS): every version shows them
import { compileScene, staging } from '../../../tools/scene-compile.mjs';

const here = new URL('.', import.meta.url).pathname;
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const md = fs.readFileSync(here + '../../films-b2c1/de/k97.md', 'utf8');

const lines = {
  ...readScript(md, 'elisa'),
  // the practice's own short lines (not in the script): its start, the reactions to a right answer, its end
  i01: { who: 'opa', text: 'Schau mal, Wunschblasen! Wenn du richtig antwortest, leuchten sie.' },
  ok1: { who: 'lena', text: 'Sie leuchtet!' },
  ok2: { who: 'opa', text: 'Genau so.' },
  ok3: { who: 'lena', text: 'Schön!' },
  fin: { who: 'opa', text: 'Schau, wie sie leuchten! Danke fürs Mitspielen.' },
};
for (const [id, ln] of Object.entries(lines)) {
  const prev = old.lines[id];
  if (prev && prev.text === ln.text && prev.who === ln.who && prev.audio) Object.assign(ln, { audio: prev.audio, hash: prev.hash });
}

const strips = {
  wenn1: [['Wenn', 'c', 'wenn'], ['der Regen', 'n'], ['doch', 'x'], ['aufhören', 't'], ['würde', 'v', 'wuerde']],
  v1: [['Würde', 'v', 'v'], ['der Regen', 'n'], ['doch', 'x'], ['aufhören', 't']],
  komma: [['… hätte,', 'c'], ['würde', 'v', 'w'], ['ich', 'n'], ['dich', 'x'], ['rüberrudern', 't']],
};

const W1 = { c: ['{k:würde} + gern + Infinitiv', 'Ich {k:würde} gern Klavier {t:spielen}.'] }, W2 = { c: ['haben · sein · wissen', '{k:hätte} gern · {k:wäre} gern · {k:wüsste} gern'] };
const boards = {
  e02: { title: 'Die Wirklichkeit', items: [{ chips: [{ t: 'nicht früher losgefahren', at: 'nicht früher' }, { t: 'Der Regen hört nicht auf.', at: 'Der Regen' }, { t: 'kein Boot', at: 'kein Boot' }] }] },
  e03: { title: '{k:Konjunktiv II}', items: [{ cards: [{ pic: 'wunsch', t: 'Wünsche', at: 'Wünsche' }, { pic: 'wasware', t: 'Was wäre, wenn …?', at: 'Gedankenspiele' }] }] },
  e04: { title: 'Im Alltag', items: [{ cards: [
    { pic: 'baecker', t: 'Ich {k:hätte} gern zwei Brötchen.', at: 'Bäcker' },
    { pic: 'interview', t: 'Was {k:würden} Sie {t:tun}, wenn …?', at: 'Vorstellungsgespräch' },
    { pic: 'streit', t: '{k:Hätte} ich bloß nichts {t:gesagt}!', at: 'Streit' }] }] },
  e05: { title: 'Eine Frage', items: [{ chips: [{ t: '{k:Wäre} ich bloß früher {t:losgefahren}!', at: 'Lena sagt' }] }, { morph: [{ t: 'Ein ganzer Satz?', at: 'ganzer Satz' }] }] },
  e06: { title: 'Normale Wünsche', items: [] },
  e07: { title: 'Wünsche', items: [{ rows: [{ ...W1, at: 'würde' }, { ...W2, at: 'kurze Form' }] }] },
  e08: { title: 'gern · lieber · am liebsten', items: [{ chips: [{ t: 'gern', at: 'gern' }, { t: 'lieber', at: 'lieber' }, { t: 'am liebsten', at: 'am liebsten' }] },
    { chips: [{ t: 'Opa {k:würde} am liebsten den ganzen Tag {t:lesen}.', at: 'Und Opa' }] }] },
  e09: { title: 'Ein Wunsch braucht gern', items: [{ rows: [{ c: ['✗', 'Ich {k:würde} Klavier {t:spielen} … (wenn?)'], at: 'Hör mal' }, { c: ['✓', 'Ich {k:würde} {e:gern} Klavier {t:spielen}.'], at: 'Mit gern' }] }] },
  e10: { title: 'Wünsche', items: [{ rows: [W1, W2, { c: ['vorbei', '{k:hätte} / {k:wäre} + gern + Partizip II'], at: 'vorbei' }, { c: ['', 'Ich {k:wäre} so gern pünktlich {t:gekommen}.'], at: 'Partizip' }] }] },
  e11: { title: 'Irreale Wünsche', items: [{ chips: [{ t: 'irreal = nicht wirklich', at: 'nicht wirklich' }] }] },
  e12: { title: 'Mit wenn', items: [{ strip: 'wenn1', steps: [{ at: 'beginnt mit wenn', mark: 'wenn', label: 'wenn' }, { at: 'am Ende', mark: 'wuerde', label: 'Verb am Ende' }] }] },
  e13: { title: 'Ohne wenn', items: [{ strip: 'v1', steps: [{ at: 'Position 1', mark: 'v', label: 'Position 1' }] }, { chips: [{ t: '= dasselbe', at: 'dasselbe' }] }] },
  e14: { items: [{ morph: [{ t: 'Ein ganzer Satz?', to: 'Ein ganzer Satz ✓', toAt: 'Da fehlt nichts', fx: 'flip' }] }, { chips: [{ t: 'ein Nebensatz, der allein steht', at: 'allein' }] }] },
  e15: { title: 'Immer dabei', items: [{ chips: [{ t: '{k:doch}', at: 'doch' }, { t: '{k:bloß}', at: 'bloß' }, { t: '{k:nur}', at: 'nur' }] }, { chips: [{ t: 'ein Seufzer', at: 'Seufzer' }] }] },
  e16: { title: 'Wunsch über die Vergangenheit', items: [{ chips: [{ t: 'ändert nichts mehr', at: 'nichts mehr' }, { t: '= Bedauern', at: 'bedauert' }] }] },
  e17: { title: 'Vergangenheit = Bedauern', items: [{ chips: [{ t: 'wie im Perfekt: {k:hätte} / {k:wäre} + Partizip II', at: 'Perfekt' }] }, { rows: [
    { c: ['ich bin losgefahren →', '{k:Wäre} ich bloß früher {t:losgefahren}!'], at: 'bin losgefahren' },
    { c: ['ich habe getrunken →', '{k:Hätte} ich doch keinen zweiten Kaffee {t:getrunken}!'], at: 'habe getrunken' },
    { c: ['mit wenn:', 'Wenn ich bloß früher {t:losgefahren} {k:wäre}!'], at: 'Mit wenn' }] }] },
  e18: { title: 'Irreale Bedingung', items: [{ rows: [{ c: ['Bedingung', 'Wenn ich ein Boot {k:hätte},'], at: 'Bedingung' }, { c: ['Folge', '{k:würde} ich dich {t:rüberrudern}.'], at: 'Folge' }] }] },
  e19: { title: 'Beide Teile: Konjunktiv II', items: [{ rows: [{ c: ['Bedingung', 'Wenn ich ein Boot {k:hätte},'] }, { c: ['Folge', '{k:würde} ich dich {t:rüberrudern}.'] }] }, { chips: [{ t: 'kein Boot → keine Fahrt', at: 'kein Boot' }] }] },
  e20: { title: 'Komma – Verb', items: [{ strip: 'komma', steps: [{ at: 'sofort', mark: 'w', label: 'Komma – Verb' }] }] },
  e21: { title: 'Jetzt oder Vergangenheit?', items: [{ rows: [
    { c: ['Vergangenheit', 'Wenn ich ein Boot {t:gehabt} {k:hätte}, {k:wäre} ich {t:gerudert}.'], at: 'Vergangenheit' },
    { c: ['jetzt · morgen', 'Wenn das Wetter morgen schön {k:wäre}, {k:könnten} wir {t:rudern}.'], at: 'Für jetzt' }] }] },
  e22: { title: 'Bedingung ohne wenn', items: [{ chips: [{ t: '{e:sonst}', at: 'sonst' }, { t: '{e:ohne}', at: 'ohne' }, { t: '{e:mit}', at: 'mit' }] }] },
  e23: { title: 'sonst', items: [{ rows: [{ c: ['Wirklichkeit', 'Ich {v:hatte} kein Boot.'], at: 'zuerst' }, { c: ['{e:Sonst} + Konjunktiv II', '{k:wäre} ich zur Insel {t:gerudert}.'], at: 'danach' }] }] },
  e24: { title: 'ohne · mit + Nomen', items: [{ rows: [
    { c: ['{e:ohne} die Brücke', '= wenn es die Brücke nicht gegeben {k:hätte}'], at: 'heißt' },
    { c: ['{e:mit} einem Boot', '= wenn er ein Boot {k:hätte}'], at: 'Also' }] },
    { chips: [{ t: '{e:Mit} einem Boot {k:könnte} Opa jeden Tag zur Insel {t:rudern}.', at: 'Mit einem Boot' }] }] },
  e25: { title: 'Wirklich!', items: [{ chips: [{ t: 'Wir {v:haben} ja doch ein Boot.', at: 'wirklich' }, { t: 'kein Konjunktiv', at: 'kein Konjunktiv' }] }] },
  e26: { title: 'Typische Fehler', items: [{ rows: [{ c: ['✗', 'Wenn die Sonne doch {e:scheint}!'], at: 'keine Blase' }, { c: ['', '{e:scheint} = Wirklichkeit'], at: 'Wirklichkeit' }, { c: ['✓', 'Wenn die Sonne doch {t:scheinen} {k:würde}!'], at: 'Konjunktiv II' }] }] },
  e27: { title: 'würde + Verb', items: [{ rows: [{ c: ['✗', 'Ich {k:würde} gern einen Tee.'], at: 'Fast' }, { c: ['✓', 'Ich {k:würde} gern einen Tee {t:trinken}.'], at: 'zweites Verb' }, { c: ['✓', 'Ich {k:hätte} gern einen Tee.'], at: 'kürzer' }] }] },
  e28: { title: 'Noch drei Fehler', items: [{ rows: [
    { c: ['✗ Hätte ich bloß früher losgefahren!', '✓ {k:Wäre} ich bloß früher {t:losgefahren}!'], at: 'mit sein' },
    { c: ['✗ …, ich würde rudern.', '✓ …, {k:würde} ich {t:rudern}.'], at: 'zuerst das Verb' },
    { c: ['✗ hätten … überqueren gekonnt', '✓ {k:hätten} … {t:überqueren können}'], at: 'Modalverb' }] }, { cards: [{ pic: 'bruecke', at: 'Modalverb' }] }] },
  e29: { title: 'Eselsbrücke', items: [{ chips: [{ t: 'Ein Wunsch ohne {k:doch} – der fällt ins Loch.', at: 'Merksatz' }] },
    { chips: [{ t: '{k:bloß} · {k:nur}: genauso', at: 'Bloß und nur' }, { t: 'kein {e:gern} – kein Wunsch', at: 'normalen Wünsche' }] }] },
  e30: { title: 'Zusammenfassung', items: [{ rows: [
    { c: ['1', '{k:würde} / {k:hätte} / {k:wäre} / {k:wüsste} + gern · lieber · am liebsten'], at: 'Erstens' },
    { c: ['2', 'Wenn … {k:doch} …! / {k:Wäre} … {k:bloß} …! · Vergangenheit = Bedauern'], at: 'Zweitens' },
    { c: ['3', 'Bedingung: Konjunktiv II in beiden Teilen · Komma – Verb'], at: 'Drittens' },
    { c: ['4', '{e:sonst} · {e:ohne} · {e:mit}'], at: 'viertens' }] }] },
  e31: { title: 'Bonus-Tipp: höflich', items: [{ cards: [
    { pic: 'cappuccino', t: 'Ich {k:hätte} gern einen Cappuccino.', at: 'Bestellen' },
    { pic: 'email', t: 'Ich {k:wüsste} gern, ob der Termin noch frei ist.', at: 'E-Mails' }] }, { chips: [{ t: 'freundlicher als: Ich will …', at: 'ich will' }] }] },
  e32: { title: 'So übst du weiter', items: [{ chips: [{ t: 'Üben', at: 'Bei Üben' }, { t: 'Neu', at: 'mit Neu' }, { t: 'Sprechen', at: 'Unter Sprechen' }] },
    { chips: [{ t: 'Wenn ich nicht lernen {k:müsste}, {k:würde} ich gern {t:mitkommen}.', at: 'Wenn ich nicht' }] }] },
  e33: { items: [{ chips: [{ t: '▶ Mitspielen', at: 'Mitspielen' }] }] },
};

// Mitspielen: the script's ten items (src = the script's id; react = the reaction line spoken after a wrong answer)
const schirm = ['meinen Schirm', 'den Schirm', 'meinen Regenschirm', 'den Regenschirm'];
const practice = [
  { part: 'choice', kind: 'choice', src: 'p01', q: 'Auf der Feier, am Kuchenbuffet, sagt Lena: „Ich ___ gern noch ein Stück Kuchen.“', options: ['hätte', 'würde', 'habe'], right: 0,
    why: { 1: '{k:würde} braucht ein Verb am Ende. Ohne zweites Verb: Ich {k:hätte} gern.', 2: '{e:habe} ist die Wirklichkeit. Der Wunsch: Ich {k:hätte} gern.' }, react: 'r01', pic: 'kuchen' },
  { part: 'order', kind: 'order', src: 'p02', cue: 'Lena will nicht nach Hause. Bau ihren Wunsch.', tiles: ['Ich', 'würde', 'am liebsten', 'noch lange', 'tanzen'], roles: ['n', 'v', 'x', 'x', 't'], first: 0,
    ok: ['Ich würde am liebsten noch lange tanzen', 'Am liebsten würde ich noch lange tanzen'], end: '.', react: 'r02', pic: 'tanzen' },
  { part: 'choice', kind: 'choice', src: 'p03', q: '„Wenn die Sonne doch noch ein bisschen ___!“', options: ['scheint', 'scheinen würde', 'würde scheinen'], right: 1,
    why: { 0: '{e:scheint} ist die Wirklichkeit, kein Wunsch.', 2: 'Im wenn-Satz steht {k:würde} ganz am Ende.' }, react: 'r03', pic: 'sonne' },
  { part: 'order', kind: 'order', src: 'p04', q: 'yn', cue: 'Jetzt derselbe Wunsch ohne wenn.', tiles: ['Würde', 'die Sonne', 'doch', 'noch ein bisschen', 'scheinen'], roles: ['v', 'n', 'x', 'x', 't'],
    ok: ['Würde die Sonne doch noch ein bisschen scheinen', 'Würde doch die Sonne noch ein bisschen scheinen'], end: '!', react: 'r04', pic: 'sonne' },
  { part: 'choice', kind: 'choice', src: 'p05', q: 'Lena sieht auf dem Handy: Das Gruppenfoto wurde ohne sie gemacht. „___ ich bloß früher gekommen!“', options: ['Hätte', 'Wäre', 'Würde'], right: 1,
    why: { 0: 'kommen geht im Perfekt mit sein: ich {v:bin} gekommen. Also: {k:Wäre} …', 2: 'Für die Vergangenheit: {k:wäre} + Partizip II.' }, react: 'r05', pic: 'gruppenfoto' },
  { part: 'type', kind: 'type', src: 'p06', cue: 'Lena hat ihren Regenschirm zu Hause vergessen. Schreib ihr Bedauern. (bloß · mitnehmen)',
    ok: schirm.flatMap((o) => [`Hätte ich bloß ${o} mitgenommen`, `Hätte ich ${o} bloß mitgenommen`, `Wenn ich bloß ${o} mitgenommen hätte`, `Wenn ich ${o} bloß mitgenommen hätte`]),
    end: '!', chips: ['Hätte', 'Wäre', 'ich', 'bloß', 'meinen Schirm', 'mitgenommen', 'mitnehmen'],
    bad: { 'Wäre ich bloß meinen Schirm mitgenommen': 'mitnehmen geht mit haben: {k:Hätte} … {t:mitgenommen}.', 'Hätte ich bloß meinen Schirm mitnehmen': 'Am Ende steht das Partizip II: {t:mitgenommen}.',
      'Würde ich bloß meinen Schirm mitnehmen': 'Das ist ein Wunsch für jetzt. Für die Vergangenheit: {k:Hätte} … {t:mitgenommen}.', 'Hätte ich meinen Schirm mitgenommen': 'Fast! Ein irrealer Wunsch braucht {k:bloß}.' },
    hint: '{k:Hätte} ich bloß meinen Schirm {t:mitgenommen}!', react: 'r06', pic: 'regenschirm' },
  { part: 'choice', kind: 'choice', src: 'p07', q: 'Lena hat keine Flügel. Sie träumt: „Wenn ich Flügel ___, ___ ich zum Ufer fliegen.“', options: ['hätte … würde', 'habe … würde', 'habe … werde'], right: 0,
    why: { 1: 'Flügel hat sie nur im Gedankenspiel: auch hier {k:hätte}.', 2: 'Beide Teile sind nicht wirklich: {k:hätte} … {k:würde}.' }, react: 'r07', pic: 'fluegel' },
  { part: 'order', kind: 'order', src: 'p08', cue: 'Lena über die Feier: Bau den Satz.', tiles: ['Wenn ich mehr Zeit hätte,', 'ich', 'würde', 'noch eine Stunde', 'bleiben'], roles: ['c', 'n', 'v', 'x', 't'],
    ok: ['Wenn ich mehr Zeit hätte, würde ich noch eine Stunde bleiben'], end: '.', react: 'r08', pic: 'feier' },
  { part: 'choice', kind: 'choice', src: 'p09', q: '„Wir hatten zum Glück das Boot vom Nachbarn. ___ wären wir nie zur Insel gekommen.“', options: ['Sonst', 'Ohne', 'Mit'], right: 0,
    why: { 1: '{e:ohne} braucht ein Nomen danach.', 2: '{e:mit} braucht ein Nomen danach.' }, react: 'r09', pic: 'boot' },
  { part: 'type', kind: 'type', src: 'p10', cue: 'Zum Glück haben sie das Boot für den Rückweg. (ohne · das Boot · wir · nicht nach Hause kommen)',
    ok: ['das Boot', 'Boot'].flatMap((b) => [`Ohne ${b} würden wir nicht nach Hause kommen`, `Ohne ${b} kämen wir nicht nach Hause`, `Ohne ${b} könnten wir nicht nach Hause kommen`]),
    end: '.', chips: ['Ohne das Boot', 'würden', 'wir', 'nicht nach Hause', 'kommen', 'gekommen', 'wären'],
    bad: { 'Ohne das Boot wir würden nicht nach Hause kommen': 'Nach {e:ohne das Boot} kommt sofort das Verb: {k:würden} wir.', 'Ohne das Boot wären wir nicht nach Hause gekommen': 'Sie sind noch unterwegs: Es geht um jetzt. {k:würden} … {t:kommen}.',
      'Ohne das Boot kommen wir nicht nach Hause': 'Das ist die Wirklichkeit. Für das Gedankenspiel: {k:würden} wir … {t:kommen}.', 'Ohne das Boot würden wir nicht nach Hause': 'Am Ende fehlt der Infinitiv: {t:kommen}.' },
    hint: 'Ohne das Boot {k:würden} wir nicht nach Hause {t:kommen}.', react: 'r10', pic: 'boot' },
];

const T = {
  narrator: 'elisa', lines, strips, boards, practice, tape: ['letzten Sommer', 'jetzt', 'morgen'],
  acts: ['Die Fähre ist weg', 'Ich hätte gern …', 'Wenn … doch!', 'Was wäre, wenn …?', 'Ohne wenn: sonst, ohne, mit', 'Typische Fehler', 'Eselsbrücke', 'Zusammenfassung', 'Bonus-Tipp', 'So übst du weiter'],
};
const F = film(T);
const out = {
  chapter: 97, level: 'B2', title: 'Wunschblasen am See',
  start: { title: 'Wunschblasen am See', text: 'Konjunktiv II: Wünsche, Bedauern und Gedankenspiele – was wäre, wenn …? Mit Tipps, typischen Fehlern und einem Bonus. Danach bringst du die Wunschblasen zum Leuchten.' },
  lines, strips, boards,
  parts: {
    choice: 'Tippe die richtige Form an.',
    order: 'Tippe die Teile in der richtigen Reihenfolge an.',
    type: 'Schreib den Satz.',
  },
  why: {
    form: 'Schau: Wunsch oder Wirklichkeit? Jetzt oder Vergangenheit?', type: 'Wunsch und Gedankenspiel: Konjunktiv II.', caps: 'Fast! Schau auf die großen und kleinen Buchstaben.',
    t_end: 'Der Infinitiv steht am Ende.', v_2: 'Das Verb steht auf Position 2.', v_1: 'Ohne wenn steht das Verb auf Position 1.', first: 'Der große Anfangsbuchstabe zeigt den Satzanfang.', mid: 'Anfang und Ende stimmen. Schau noch einmal auf die Mitte.',
  },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k97', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
const need = Object.entries(lines).filter(([, l]) => !l.audio).map(([k]) => k);
const chars = Object.values(lines).reduce((n, l) => n + l.text.replace(/\{[a-z]+:([^}]*)\}/g, '$1').length, 0);
console.log(Object.keys(lines).length, 'lines,', F.acts.length, 'acts,', chars, 'characters; to record:', need.join(' ') || 'none');
