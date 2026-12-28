const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const load = () =>
  import('data:text/javascript,' + encodeURIComponent(fs.readFileSync('grammatik/c1/pace.js', 'utf8')));
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' is not ' + b);

test('a line without its own pace runs one to one', async () => {
  const { ahead, clipTime, clipLength } = await load();
  const line = { dur: 4 };
  near(clipTime(line, 1.5), 1.5);
  near(ahead(line, 3.9, 0.3), 4.2);
  near(clipLength(line), 4);
});

test('the scene follows a recording with another pace', async () => {
  const { ahead, clipTime, sceneTime, clipLength } = await load();
  // the first half is spoken at half the speed, the second at double speed
  const line = { dur: 4, pace: [[0, 0], [4, 2], [5, 4]] };
  near(clipLength(line), 5);
  near(clipTime(line, 1), 2);
  near(sceneTime(line, 4.5), 3);
  near(ahead(line, 1, 1), 1.5);
  near(ahead(line, 3.9, 0.15), 4.1);
  for (let t = 0; t <= 4; t += 0.25) near(sceneTime(line, clipTime(line, t)), t);
  let scene = 0;
  for (let i = 0; i < 50; i++) scene = ahead(line, scene, 0.1);
  assert.ok(Math.abs(scene - 4) < 1e-6);
});

test('the clock shows the time of the recordings', async () => {
  const { viewingTime } = await load();
  const lines = [{ dur: 4, pace: [[0, 0], [5, 4]] }, { dur: 2 }];
  const at = viewingTime([{ start: 0, end: 4.5 }, { start: 4.5, end: 7 }], lines);
  near(at(0), 0);
  near(at(4), 5);
  near(at(4.25), 5.25);
  near(at(5.5), 6.5);
  near(at(7), 8);
});
