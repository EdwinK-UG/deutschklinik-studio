'use strict';
// C1 chapter 413 as one film in 3D (grammatik/uhrwerkstatt/): the film in parts, its boards and its ten rounds.
const { test } = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), { pathToFileURL } = require('node:url');
const DIR = path.join(__dirname, '..', 'grammatik', 'uhrwerkstatt'), read = (f) => fs.readFileSync(path.join(DIR, f), 'utf8');

test('the page brings its code only: film, pictures, voices and words come with the private cues', () => {
  assert.deepEqual(fs.readdirSync(DIR).sort(), ['film.js', 'index.html', 'klang.js', 'main.js', 'style.css', 'tafel.js']);
  for (const m of read('main.js').matchAll(/from '\.\/(\w+\.js)\?v=\d+'/g)) assert.ok(fs.existsSync(path.join(DIR, m[1])), m[1]);
  const code = read('main.js') + read('film.js') + read('klang.js') + read('tafel.js');
  assert.match(code, /'k413-film\|'/);
  assert.doesNotMatch(code, /zerbrochen|ausgerutscht|verschlafen|könnte|würde|hätte|wäre/);
});

// Two stand-in video elements: enough to follow which part plays and which one waits.
function player(t) {
  const made = [];
  class Video extends EventTarget {
    constructor() { super(); this.style = {}; this.hidden = false; this.paused = true; this.currentTime = 0; this.readyState = 0; this.ended = false; made.push(this); }
    setAttribute() {} removeAttribute() { this._src = ''; this.readyState = 0; } load() {}
    set src(u) { this._src = u; this.currentTime = 0; this.ended = false; this.readyState = 0; setImmediate(() => { this.readyState = 4; for (const n of ['loadedmetadata', 'loadeddata', 'canplay']) this.dispatchEvent(new Event(n)); }); }
    get src() { return this._src; }
    play() { this.paused = false; setImmediate(() => { if (!this.paused && this._src) this.dispatchEvent(new Event('playing')); }); return Promise.resolve(); }
    pause() { if (!this.paused) { this.paused = true; setImmediate(() => this.dispatchEvent(new Event('pause'))); } }
  }
  const before = global.document; global.document = { createElement: () => new Video() }; t.after(() => { global.document = before; });
  return made;
}
const rest = (n = 12) => Array.from({ length: n }).reduce((p) => p.then(() => new Promise((r) => setImmediate(r))), Promise.resolve());

test('the parts follow each other, a jump finds its part, and the practice can take the sound over', async (t) => {
  const E = player(t), { createFilm } = await import(pathToFileURL(path.join(DIR, 'film.js')));
  const asked = [], parts = [0, 22, 60].map((at, i) => ({ at, file: `film0${i + 1}.mp4` })), seen = [];
  const v = createFilm({ parts, duration: 100, get: async (i) => { asked.push(i); return 'blob:' + i; }, stage: { insertBefore() {} }, before: null, poster: '', wait() {} });
  for (const n of ['play', 'pause', 'ended']) v.addEventListener(n, () => seen.push(n));
  await rest(); assert.deepEqual(E.map((e) => e.src), ['blob:0', 'blob:1']); assert.ok(v.paused);
  v.play(); await rest(); assert.ok(!v.paused && !E[0].paused && E[1].paused);
  E[0].currentTime = 22; E[0].ended = true; E[0].paused = true; E[0].dispatchEvent(new Event('ended')); await rest();
  assert.equal(v.part, 1); assert.ok(E[0].hidden && !E[1].hidden && !E[1].paused); assert.equal(E[0].src, 'blob:2');       // the third part waits already
  v.currentTime = 5; assert.equal(v.currentTime, 5); await rest(); assert.equal(v.part, 0); assert.equal(v.currentTime, 5); assert.ok(!v.paused);
  v.rest(); assert.ok(v.paused); assert.equal(v.currentTime, 5); assert.deepEqual(E.map((e) => e.src), ['', '']);
  v.play(); await rest(); assert.equal(v.part, 0); assert.equal(v.currentTime, 5); assert.ok(!v.paused);
  v.currentTime = 99; await rest(); assert.equal(v.part, 2); const e = E.find((x) => !x.hidden); e.ended = true; e.paused = true; e.dispatchEvent(new Event('ended'));
  assert.ok(v.paused); assert.equal(seen.at(-1), 'ended');
});
