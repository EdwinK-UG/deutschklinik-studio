import assert from 'node:assert/strict';
import fs from 'node:fs';
import { readScript, plain } from './source.mjs';
import { WORLD } from '../../../grammatik/buehne/sets/lena-kueche.js';

const de = new URL('.', import.meta.url);
const en = new URL('../k125-en-long/', de);
const read = (file) => fs.readFileSync(file, 'utf8');
function cueCheck(beat, data, where) {
  const line = data.lines[beat.find((step) => step.say)?.say];
  let cameras = 0;
  const visit = (steps) => {
    for (const step of steps) {
      if (step.cam) {
        cameras++;
        assert.ok(step.cam[0] - 8 >= WORLD[0] && step.cam[0] + 8 <= WORLD[1], where + ' camera reaches beyond the kitchen');
      }
      if (step.cues) {
        let from = 0;
        for (const [at, next] of step.cues) {
          if (typeof at === 'string') {
            assert.ok(line, where + ' has a word cue but no line');
            const index = plain(line.text).indexOf(at, from);
            assert.ok(index >= 0, where + ' cue missing or out of order: ' + at);
            from = index;
          }
          visit([next]);
        }
      }
    }
  };
  visit(beat);
  assert.ok(cameras <= 1, where + ' has two camera steps');
}

function inspect(lang, dir) {
  const data = JSON.parse(read(new URL('lines.json', dir)));
  const md = read(new URL(`../../films-b2c1/${lang}/k125.md`, dir));
  const expected = readScript(md, lang);
  const scriptLines = Object.fromEntries(Object.entries(data.lines).filter(([key]) => !/^i01$|^ok[123]$|^fin$/.test(key)));
  const compare = (line) => {
    const { audio, hash, ...rest } = line;
    return rest;
  };
  assert.deepEqual(Object.fromEntries(Object.entries(scriptLines).map(([key, line]) => [key, compare(line)])), expected.lines);
  assert.deepEqual(data.acts.map((act) => ({
    name: act.name, ids: act.beats.flat().filter((step) => step.say).map((step) => step.say),
  })), expected.acts);
  assert.equal(data.practice.length, 10);
  assert.equal(Object.keys(data.boards).length, 27);
  for (const { name, beats } of data.acts) for (const [i, beat] of beats.entries()) cueCheck(beat, data, `${lang} ${name} beat ${i + 1}`);
  for (const item of data.practice) {
    if (item.kind === 'type') assert.ok(item.cue?.trim(), `${lang} ${item.src}: missing visible question`);
    assert.ok(item.react.length && item.react.every((id) => scriptLines[id]), item.src);
    for (const beat of [item.stage.start, item.stage.right, ...Object.values(item.stage.miss)]) cueCheck(beat, data, `${lang} ${item.src}`);
  }
  const linked = Object.values(data.lines).filter((l) => l.audio);
  for (const line of linked) assert.ok(fs.statSync(new URL(line.audio, dir)).size > 0, line.audio);
  console.log(`${lang}: ${data.acts.length} acts, ${Object.keys(scriptLines).length} script lines, 27 boards, 10 exercises, ${linked.length} recordings`);
  return data;
}
const normalize = (beats) => JSON.parse(JSON.stringify(beats, (key, value) => key === 'cues'
  ? value.map(([cue, step]) => [typeof cue === 'number' ? cue : '*', step])
  : value));
const german = inspect('de', de), english = inspect('en', en);
assert.deepEqual(normalize(german.acts.map((a) => a.beats)), normalize(english.acts.map((a) => a.beats)));
assert.deepEqual(german.practice.map((item) => item.stage), english.practice.map((item) => item.stage));
for (const [id, line] of Object.entries(english.lines)) {
  const match = german.lines[id];
  if (line.who !== 'narrator' && match?.text === line.text) {
    assert.equal(match.who, line.who, id);
    if (match.audio && line.audio) {
      assert.ok(fs.readFileSync(new URL(match.audio, de)).equals(fs.readFileSync(new URL(line.audio, en))), id);
    }
  }
}
console.log('Script line text, order, localized cues and shared staging checked.');
