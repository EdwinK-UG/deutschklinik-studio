'use strict';
// Willkommen in Seedorf (grammatik/seedorf/): the walk-in world of the vocabulary topic "Person" (201).
const { test } = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const ROOT = path.join(__dirname, '..'), DIR = path.join(ROOT, 'grammatik', 'seedorf'), read = (f) => fs.readFileSync(path.join(DIR, f), 'utf8');
const app = fs.readFileSync(path.join(ROOT, 'grammatik', 'grammatik.js'), 'utf8'), code = fs.readdirSync(DIR).filter((f) => f.endsWith('.js'));

test('dedicated world links open a frame that the ✕, Escape and the browser\'s back close', () => {
  const block = /const WELTEN = \{[\s\S]*?\n\};/.exec(app)[0], W = Function(block + ' return WELTEN;')();
  for (const [n, w] of Object.entries(W)) {
    assert.ok(new RegExp(`\\[${n}, '`).test(app), n + ' is a topic');
    if (w.grantPath) {
      assert.equal(w.src, undefined, 'a signed world has no public entry file');
      assert.equal(w.bild, undefined, 'a signed world has no public lesson image');
      assert.equal(w.preview, 'assets/haus-linde-preview.jpg');
      assert.ok(fs.existsSync(path.join(ROOT, w.preview)));
    } else {
      assert.ok(fs.existsSync(path.join(ROOT, w.src.split('?')[0])));
      assert.ok(fs.existsSync(path.join(ROOT, w.bild)));
      assert.equal(w.note.filter(Boolean).length, 2, 'note in German and English');
    }
    for (const k of ['text', 'btn']) assert.equal(w[k].filter(Boolean).length, 2, k + ' in German and English');
  }
  const card = /const weltCard = [\s\S]*?\n(?=async function openWelt)/.exec(app)[0];
  const renderCard = Function('en', 'H', 'icn', block + card + 'return weltCard;')(() => false, s => s, () => '');
  assert.match(renderCard({ n: 261 }), /data-welt="261">\s*Haus Linde betreten/);
  assert.equal(W[261].entry, 'haus-linde');
  assert.equal(W[201].entry, 'seedorf');
  assert.match(app, /world && new URLSearchParams\(location\.search\).has\(world\.entry\)/);
  assert.match(app, /\$\{weltCard\(c\)\}/); assert.match(app, /closest\('\[data-welt\]'\)/); assert.match(app, /addEventListener\('hashchange', close\)/);
  assert.match(read('start.js'), /werkstatt-close/); assert.match(read('index.html'), /id="zurueck"/);
});
test('one version for the whole world: a page never mixes old and new files', () => {
  const v = /seedorf\/index\.html\?v=(\w+)/.exec(app)[1], seen = new Set([v]);
  for (const f of [...code, 'index.html']) for (const m of read(f).matchAll(/\.(?:js|css)\?(\w+)["']/g)) seen.add(m[1]);
  assert.deepEqual([...seen], [v]); assert.match(read('welt.js'), new RegExp(`const V = '${v}'`));
});
test('every picture, font and player it names is there', () => {
  const A = path.join(ROOT, 'assets', 'seedorf');
  for (const f of ['lib/rive.js', 'lib/three.min.js', 'schrift/fraunces.woff2', 'schrift/inter.woff2', 'schrift/caveat.woff2', 'karte.webp']) assert.ok(fs.existsSync(path.join(A, f)), f);
  const named = new Set(); for (const f of code) for (const m of read(f).matchAll(/\$\{ORT\}((?:bild|spiel)\/\w+\.\w+)/g)) named.add(m[1]);
  for (const f of code) for (const m of read(f).matchAll(/ORT \+ '((?:bild|spiel)\/\w+\.\w+)'/g)) named.add(m[1]);
  for (const f of code) assert.doesNotMatch(read(f), /(?<!ORT \+ )['"](?:bild|spiel|klang|leute|lib|schrift)\/\w+\.(?:webp|png|woff2)/, f + ': a picture without its folder');
  assert.ok(named.size > 1); for (const f of named) assert.ok(fs.existsSync(path.join(A, f)), f);
});
test('no sentence, voice or person of the topic lies in the repository', () => {
  const start = read('start.js'); assert.match(start, /worte\.json/); assert.ok(!fs.existsSync(path.join(DIR, 'woerter.js')));
  for (const f of code) assert.doesNotMatch(read(f), /„|"riv"|base64,/, f);
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [e.name]));
  assert.deepEqual(walk(path.join(ROOT, 'assets', 'seedorf')).filter((f) => !/\.(webp|png|woff2|js)$/.test(f)), []);
});
