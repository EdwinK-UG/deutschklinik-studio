'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const folder = path.join(__dirname, '../grammatik/a2');
const direct = async scene => (await import('../grammatik/a2/direction.js')).directA2(scene);

test('A2 subtitles share the video surface in both playback modes', () => {
  const { document } = new JSDOM(fs.readFileSync(path.join(folder, 'index.html'), 'utf8')).window;
  assert.equal(document.querySelectorAll('#cap').length, 1);
  assert.ok(document.querySelector('#stage > #cap[aria-live]'));
  assert.ok(document.querySelector('#panel #ctl #dots'));
});

test('A2 changes just the intended performer and preserves blocking and speech', async () => {
  const beat = [{ trig:{ finn:'pull', lena:'wave' } }, { say:'fi03' }];
  const scene = { chapter:36, lines:{ fi03:{ who:'finn' } }, acts:[{ beats:[beat] }] };
  await direct(scene);
  assert.deepEqual(beat[0], { trig:{ lena:'wave' } });
  assert.deepEqual(beat[1].cues[0][1], { trig:{ finn:'think' } });
  assert.deepEqual(beat[2], { say:'fi03' });
});

test('A2 leaves the blank on screen until the answer and preserves existing markup', async () => {
  const rows = [{ c:['___'] }, { c:['{d:uns}'] }];
  const scene = { chapter:36, acts:[], boards:{ e16:{ items:[{ rows }] } } };
  await direct(scene);
  assert.deepEqual(rows, [{ c:['___'] }]);
  assert.deepEqual(scene.boards.fi12.items[0].rows, [{ c:['{d:uns}'] }]);
});

test('A2 board emphasis respects German word boundaries and timing', async () => {
  const rows = [{ c:['Wieviel · wie · als · damals'], at:.42 }];
  await direct({ chapter:49, acts:[], boards:{ e01:{ items:[{ rows }] } } });
  assert.deepEqual(rows, [{ c:['Wieviel · {de:wie} · {de:als} · damals'], at:.42 }]);
});

test('A2 direction preserves the order of dialogue and every exercise in available films', async t => {
  const { A2_FILMS } = await import('../grammatik/a2/catalog.js');
  assert.equal(Object.keys(A2_FILMS).length, 20);
  const cues = scene => scene.acts.flatMap(a => a.beats.flat().filter(s => s.say).map(s => s.say));
  let checked = 0;
  for (const { tag } of Object.values(A2_FILMS)) {
    const file = path.join(folder, '../../.local/scenes', tag, 'lines.json');
    if (!fs.existsSync(file)) continue;
    const scene = JSON.parse(fs.readFileSync(file, 'utf8'));
    const before = structuredClone(scene);
    await direct(scene);
    assert.deepEqual(cues(scene), cues(before));
    assert.deepEqual(scene.practice, before.practice);
    assert.deepEqual(scene.lines, before.lines);
    for (const act of scene.acts) {
      for (const step of act.beats.flat()) {
        assert.notEqual(step.trig?.mia, 'pull');
        assert.notEqual(step.trig?.finn, 'pull');
      }
    }
    checked++;
  }
  if (!checked) t.skip('No local A2 recordings');
});

test('A2 prompts keep both verbs hidden and introduce just one column at a time', async () => {
  const prompt = [{ c:['Warum | musstet | ihr … | spielen?'] }];
  await direct({ chapter:41, acts:[], boards:{ e09b:{ items:[{ rows:prompt }] } } });
  assert.equal(prompt[0].c[0], 'Warum | ___ | ihr … | ___?');
  const rows = Array.from({ length:3 }, () => ({ c:['case · one · two · three · four'] }));
  rows.push({ c:['example'] });
  await direct({ chapter:48, acts:[], boards:{ e03:{ items:[{ rows }] } } });
  assert.equal(rows[0].c[0], 'case · {de:three}');
  assert.equal(rows[3].c[0], 'example');
});
