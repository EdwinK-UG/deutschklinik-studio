const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const load = (file) => import(join(__dirname, '..', file));
const win = { navigator: { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0) Safari/604.1' }, screen: { width: 390, height: 844 } };
const spot = (over = {}) => ({ n: 2, number: 2, level: 'A1', chapter: 'Präsens', area: 'lesson', section: 'Step lesson',
  item: 'Scene 1 · step 3', label: 'Ich koche.', text: 'Was kochst du denn?', spot: 'step.1.3', lang: 'en', build: 'x',
  opened: '2027-01-02T10:00:00.000Z', ...over });

test('a report from the page is what the Worker accepts, for every kind of section', async () => {
  const { report, REASONS } = await load('grammatik/feedback.mjs');
  const worker = await load('worker/src/grammar-feedback.js');
  assert.deepEqual(REASONS, worker.REASONS);
  for (const area of worker.AREAS) {
    const over = area === 'course' ? { area, n: 0, number: 0, spot: '' } : { area };
    const sent = report(spot(over), { rating: 4, reasons: ['sound'], note: ' ok ' }, win);
    const kept = worker.readSpot(sent);
    assert.ok(kept, area);
    assert.equal(kept.note, undefined);
    assert.equal(kept.section, 'Step lesson');
  }
  const vocab = report(spot({ n: 201, number: 1, area: 'words' }), { rating: 5 }, win);
  assert.equal(worker.readSpot(vocab).n, 201);
  const film = report(spot({ area: 'preview3d', time: 42.4 }), { rating: 2 }, win);
  assert.equal(film.time, 42400);
  assert.equal(film.device, 'phone · iOS · Safari');
  for (const bad of [{ n: 13 }, { area: 'elsewhere' }, { rating: 6 }, { reasons: ['spam'] }, { spot: 'a b' }, { section: '' }])
    assert.equal(worker.readSpot({ ...vocab, ...bad }), undefined, JSON.stringify(bad));
});

test('the inbox link reopens the spot and never follows free text', async () => {
  const { spotLink } = await load('js/grammar-inbox.mjs');
  const c = (over) => spotLink({ v: 2, n: 2, area: 'exercise', spot: 'ue-u1', ...over });
  assert.equal(c(), '#/g/2/ue-u1');
  assert.equal(c({ area: 'lesson', spot: 'step.1.3' }), '?spot=step.1.3#/g/2/liv');
  assert.equal(c({ area: 'preview3d', spot: 'preview.42' }), '?spot=preview.42#/g/2');
  assert.equal(c({ n: 201, area: 'words', spot: 'grs-l' }), '#/v/201/grs-l');
  assert.equal(c({ area: 'course', n: 0 }), '#/g');
  assert.equal(c({ spot: 'javascript:alert(1)' }), '#/g/2');
  assert.equal(c({ n: '2"><' }), '');
  assert.equal(spotLink({ n: 5 }), '#/g/5/grs-v');
});

test('a feedback link opens the lesson at the reported step', async () => {
  const { spotState } = await load('grammatik/feedback.mjs');
  const saved = { view: 'home', steps: { at: { 1: 4 }, done: { 0: true } } };
  const verbs = spotState('step.1.3', saved, false);
  assert.equal(verbs.view, 'cinema');
  assert.deepEqual([verbs.steps.open, verbs.steps.at[0], verbs.steps.done[0]], [0, 2, false]);
  assert.equal(saved.steps.done[0], true);
  assert.equal(spotState('step.2.2', null, true).current, 'steps');
  assert.equal(spotState('preview.42', {}, false).view, 'preview');
  assert.equal(spotState('"><', {}, false), null);
});

test('the exercise, course and village buttons stay wired', () => {
  const src = readFileSync(join(__dirname, '..', 'grammatik/grammatik.js'), 'utf8');
  for (const call of ['feedbackSpots(c)', 'courseFeedback', 'gameFeedback', 'villageFeedback(d, f, n)']) assert.ok(src.includes(call), call);
});
