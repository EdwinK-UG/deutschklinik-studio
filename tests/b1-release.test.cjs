const test = require('node:test');
const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');

test('B1 maps chapters 51 to 85 to distinct films and ten practice rounds each', async () => {
  const { B1_FILMS } = await import('../grammatik/b1/catalog.js');
  const films = Object.values(B1_FILMS).sort((a, b) => a.chapter - b.chapter);
  assert.deepEqual(films.map(f => f.chapter), Array.from({length:35}, (_, i) => i + 51));
  assert.equal(new Set(films.map(f => f.animation)).size, films.length);
  for (const [id, film] of Object.entries(B1_FILMS)) {
    assert.equal(film.scene, 'k' + id);
    assert.equal(film.rounds, 10);
    const dir = join(__dirname, '..', '.local', 'scenes', film.tag);
    if (!existsSync(join(dir, 'lines.json'))) continue;
    const scene = JSON.parse(readFileSync(join(dir, 'lines.json'), 'utf8'));
    assert.equal(scene.appChapter, film.chapter);
    assert.equal(scene.animationId, film.animation);
    assert.equal(scene.practice.length, film.rounds);
    for (const [cue, line] of Object.entries(scene.lines)) {
      assert.ok(existsSync(join(dir, line.audio)), film.tag + '/' + cue);
      let text = 0, time = 0;
      for (const [x, t] of scene.timing[cue] || []) {
        assert.ok(x > text && x <= 1 && t > time && t <= 1, film.tag + '/' + cue);
        text = x;
        time = t;
      }
    }
  }
});
