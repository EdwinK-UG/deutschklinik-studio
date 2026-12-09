// k95 English: reviewed script, English boards and the same cellar staging.
import fs from 'node:fs';
import { film, textPack, STAGING } from '../k95-long/staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';
import { reuse, record, report } from '../en-audio.mjs';
const here = new URL('.', import.meta.url).pathname, deDir = here + '../k95-long/';
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const DE = JSON.parse(fs.readFileSync(deDir + 'lines.json', 'utf8'));
const md = fs.readFileSync(here + '../../films-b2c1/en/k95.md', 'utf8');
const T = textPack(md, 'en'); reuse(T.lines, old, DE, deDir, here);
const F = film(T), title = md.match(/^# (.*?) —/m)[1];
const out = {
  chapter: 95, level: 'B2', lang: 'en', title,
  start: { title: 'The village fair in miniature', text: 'Konjunktiv II in the past: hätte or wäre + Partizip II.' },
  lines: T.lines, strips: T.strips, boards: T.boards,
  parts: { choice: 'Tap the answer that fits.', act: 'Tap one and watch what happens.', order: 'Tap the pieces in the right order.', type: 'Write the sentence.' },
  why: { first: 'Look at the start.', mid: 'Look at the word order.', form: 'Look at the word order.', type: 'Look at the task and your sentence again.', t_end: 'Look at the end of the sentence.', v_1: 'Look at the verb.', v_2: 'Look at the verb.', caps: 'Almost! Check the capital and small letters.' },
  practice: F.practice, acts: F.acts,
};
const v1 = compileScene(out, 'k95', staging({ ...STAGING, practice: F.practiceStage }));
fs.writeFileSync(here + 'lines.json', JSON.stringify(v1, null, 1) + '\n');
if (process.argv.includes('--record')) await record(here, v1); report(v1);
