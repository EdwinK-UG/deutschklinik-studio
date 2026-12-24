// In the Liv demo console: await (await import('./check-liv.js')).checkLiv()
import { ACTION_NAMES, ACTIONS } from '../actions.js';
import { slideTest } from './testkit.js';

export function checkLiv() {
  const a = window.__actor, v = (x, y, z) => new window.__THREE.Vector3(x, y, z);
  const check = (ok, what) => { if (!ok) throw new Error(what); };
  const report = {};
  window.__step(0, 0);
  a.reset();
  const em = a.vrm.expressionManager;
  a.setExpression('smile');
  a.update(.6);
  const brow = em.getValue('Fcl_BRW_Joy');
  check(brow > .6, 'Expected the detailed Liv VRM');
  for (const vowel of ['aa', 'ih', 'ou', 'ee', 'oh']) {
    a.setViseme(vowel);
    a.update(.2);
    check(em.getValue(vowel) > .99, vowel);
    a.setViseme('closed');
    a.update(.2);
    check(em.getValue('Fcl_MTH_Close') > .99 && em.getValue(vowel) < .01, 'Close after ' + vowel);
    check(Math.abs(em.getValue('Fcl_BRW_Joy') - brow) < .001, 'Lost expression during speech');
  }
  a.setViseme(null);
  a.update(.5);
  check(em.getValue('Fcl_MTH_Joy') > .37, 'Smile did not resume');
  a.setExpression('wink');
  a.update(.5);
  a.blink();
  a.update(.085);
  check(em.getValue('blink') > .99 && em.getValue('blinkLeft') < .01, 'Double lid closure');

  for (const name of ACTION_NAMES) {
    const test = slideTest((actor, t) => { if (!t) actor.play(name); }, ACTIONS[name].dur + .2);
    report[name] = test.maxStepDeg;
    check(test.maxStepDeg < 20, name + ' joint jump at ' + test.worst);
  }
  const look = slideTest((actor, t) => {
    if (t === 0) actor.lookAt(v(2, 1, 1));
    if (t === 1) actor.lookAt(v(-2, .4, 1));
    if (t === 2) actor.lookAt(null);
  }, 3);
  check(look.maxStepDeg < 5, 'Head snapped during gaze change');
  report.look = look.maxStepDeg;
  const gait = slideTest((actor, t) => {
    if (t === 0) actor.walk();
    if (t === 2) actor.run();
    if (t === 4) actor.stop();
  }, 7);
  check(!gait.bad.length && gait.end.standing && gait.segments > 10, 'Foot drift or failure to settle');
  report.driftMM = gait.driftMM;
  const script = [{ t: 0, do: (actor) => actor.lookAt(v(.7, 1, 1)) },
    { t: .2, do: (actor) => actor.play('wave') }, { t: .25, do: (actor) => actor.setViseme('aa') }];
  const sample = () => {
    a.replay(script, .4);
    return [...a.rig.names.flatMap((n) => a.rig.node[n].quaternion.toArray()), ...a.gaze.position.toArray(), em.getValue('aa')];
  };
  const first = sample();
  a.run(1);
  a.update(1);
  const second = sample();
  check(first.every((x, i) => Math.abs(x - second[i]) < 1e-6), 'Replay changed after running');
  a.reset();
  const target = v(-.17, .65, .12);
  a.setHandTarget('R', target);
  a.update(.1);
  check(a.handFrame('R').wrist.distanceTo(target) < .001, 'Pinned hand drift');
  a.reset();
  return report;
}
