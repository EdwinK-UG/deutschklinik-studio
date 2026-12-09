// k99 · Passiv: Formen, Gebrauch und der Handelnde (B2) · "Die Werkstatt der unsichtbaren Hände".
// The staging every language version shares: acts and beats (format v1 steps), props, the practice's staging. Only the
// words differ per version: each version's script.mjs passes its text pack T (lines, boards, strips, practice texts,
// tape labels, and the narration words some cues wait for) to film(T).
//   import { film } from '../k99-long/staging.mjs';  const v1 = film(T);
// Cues on German example words ('von Anton', 'Reifen', 'hobeln') work in every version, because every version says
// the German examples; cues on narration words come from T.cue (a version without that word: the step fires at once).

const BENCH = { x: 3.2, d: -0.5, left: true, show: true };          // Meister Anton behind his workbench
const at = (x, o = {}) => ({ x, d: o.d ?? 0, left: o.left ?? false, show: o.show ?? true });
const cam = (x, s = 1.0) => ({ cam: [x, 1, s] });
const say = (id) => ({ say: id });
const line = (id, o = {}) => ({ line: { id, ...o } });
const cues = (...pairs) => ({ cues: pairs });
const prop = (o) => ({ prop: o }), move = (o) => ({ move: o });
const glove = (x, y, o = {}) => ({ thing: 'handschuh', x, y, d: 0.25, s: 1.35, glow: 1, bob: 0.025, ...o });
const CAM = 1.6;                                                     // the wide shot: Lena, the bicycle, Anton
// the bicycle stands in front of the bench; its rear wheel at x − 0.52, the handlebar at x + 0.4 (tiere.js fahrrad)
const BIKE = 1.95, REAR = BIKE - 0.52, BAR = BIKE + 0.42;
const bike = (o = {}) => ({ thing: 'fahrrad', x: BIKE, y: 0, d: 0.2, on: null, ...o });
const flat = () => ({ thing: 'reifen', x: REAR, y: 0.34, d: 0.21 });
const mug = () => ({ thing: 'tasse', on: 'anton', x: 0.3, y: 1.12, d: 0.05 });
const WS = { lena: at(1.0), anton: BENCH };                           // the workshop: who stands where

export const CUE = {                                                  // the German narration words cues wait for
  e06ghost: 'verschwindet', e06work: 'Nur die Arbeit', e08chain: 'Die Kette', e08brake: 'Die Bremsen',
  e11post: 'Die Post', e15now: 'Präsens', e15may: 'Präteritum', e18soon: 'Zukunft', e25dark: 'Stromausfall',
};

export function film(T) {
  const w = (k) => (T.cue && T.cue[k]) || CUE[k];
  const N = T.narrator || 'elisa';
  const acts = [
    { name: T.acts[0], cast: ['anton', 'lena'], beats: [
      [{ place: { anton: BENCH, lena: at(-2.6) } }, cam(CAM, 0.1), prop({ bike: bike({ on: 'lena', x: 0.95, d: 0.2 }), mug: mug() }), { walk: { lena: 1.0 } }, say('e01')],
      [prop({ bike: bike(), tyre: flat() }), { face: { lena: 'happy' } }, { turn: { lena: false } }, say('l01')],
      // Anton's passive sentences: glowing gloves do every job by themselves; he only drinks his coffee
      [{ face: { anton: 'happy' } }, cues(
        ['Kein Problem', move({ mug: { y: 1.55, x: 0.18, dur: 0.6 } })],
        ['Reifen', prop({ gl: glove(REAR - 0.3, 0.75, { show: true }), gr: glove(REAR + 0.32, 0.8, { flip: true }) })],
        ['Reifen', move({ tyre: { y: 0.95, rot: 0.25, dur: 0.7 } })],
        ['geflickt', prop({ patch: { thing: 'flicken', x: 3.0, y: 1.7, d: 0.3 } })],
        ['geflickt', move({ patch: { x: REAR, y: 1.27, dur: 0.6, arc: 0.3 }, mug: { y: 1.12, x: 0.3, dur: 0.6 } })],
        ['Kette', move({ tyre: { y: 0.34, rot: 0, dur: 0.5 }, patch: { y: 0.65, dur: 0.5 } })],
        ['Kette', prop({ oil: { thing: 'oelkanne', x: BIKE - 0.1, y: 0.85, d: 0.3 } })],
        ['Kette', move({ oil: { rot: 0.75, x: BIKE - 0.25, y: 0.62, dur: 0.6 }, gl: { x: BIKE - 0.45, y: 0.7, dur: 0.6 } })],
        ['Bremsen', move({ oil: { alpha: 0, dur: 0.4 }, gr: { x: BAR + 0.08, y: 1.08, dur: 0.6 }, gl: { x: BAR - 0.22, y: 1.1, dur: 0.6 }, mug: { y: 1.55, x: 0.18, dur: 0.6 } })],
        ['geprüft', move({ gr: { y: 1.0, dur: 0.18 } })],
        ['geprüft', { wait: 0.25 }], ['geprüft', move({ gr: { y: 1.08, dur: 0.18 } })],
      ), say('a01')],
      [move({ mug: { y: 1.12, x: 0.3, dur: 0.5 } }), { face: { lena: 'surprised' } }, { trig: { lena: 'think' } }, say('l02')],
      [{ calm: ['lena'] }, { face: { anton: 'laugh' } }, say('a02')],
      [{ calm: ['anton'] }, say('e02')],
      [say('e03')],
      [move({ gl: { x: REAR - 0.25, y: 0.7, dur: 0.8 }, gr: { x: REAR + 0.3, y: 0.75, dur: 0.8 } }), say('e04')],
    ] },
    { name: T.acts[1], cast: ['anton', 'lena'], beats: [
      // the active sentence: Anton does it himself (the patch in his hand); then he fades out of the sentence
      [{ place: WS }, cam(CAM, 0.1), prop({ bike: bike(), tyre: flat(), mug: { thing: 'tasse', x: 2.55, y: 1.1, d: -0.3 }, patch: { thing: 'flicken', on: 'anton', x: 0.42, y: 1.12, d: 0.06 } }), say('e05')],
      [cues(
        [w('e06ghost'), { ghost: { anton: 1 } }],
        [w('e06work'), prop({ gl: glove(REAR - 0.3, 0.75), gr: glove(REAR + 0.32, 0.8, { flip: true }), patch: { on: null } })],
        [w('e06work'), move({ patch: { x: REAR, y: 0.67, dur: 0.8, arc: 0.25 } })],
      ), say('e06')],
      [cues(['von Anton', { ghost: { anton: { to: 0, dur: 0.6 } } }], ['von Anton', { trig: { anton: 'wave' } }], ['von Anton', { face: { anton: 'laugh' } }]), say('e07')],
      [{ calm: ['anton'] }, cues(
        [w('e08chain'), prop({ oil: { thing: 'oelkanne', x: BIKE - 0.1, y: 0.85, d: 0.3 } })],
        [w('e08chain'), move({ oil: { rot: 0.75, x: BIKE - 0.25, y: 0.62, dur: 0.6 } })],
        [w('e08brake'), move({ oil: { alpha: 0, dur: 0.4 }, gr: { x: BAR + 0.08, y: 1.08, dur: 0.6 }, gl: { x: BAR - 0.22, y: 1.1, dur: 0.6 } })],
      ), say('e08')],
    ] },
    { name: T.acts[2], cast: ['anton', 'lena', 'huber'], need: ['huber'], beats: [
      // the sign by the door, hung by the gloves
      [{ place: { lena: at(-3.1, { left: true }), anton: { ...BENCH, show: false } } }, cam(-4.3, 0.1), { set: { sign: 'geraucht', signPic: 'rauchen', signGlow: { from: 1, to: 0, dur: 1.6 } } },
        prop({ gl: glove(-5.75, 1.55, { d: -1.2 }), gr: glove(-4.25, 1.6, { d: -1.2, flip: true }) }), { sfx: 'pop' }, say('e09')],
      [{ place: { lena: at(1.0), anton: BENCH } }, cam(CAM, 0.1), prop({ bike: bike(), mug: { thing: 'tasse', x: 2.55, y: 1.1, d: -0.3 } }),
        { face: { lena: 'sad' } }, line('l03', { kind: 'think', pic: 'gestohlen', strip: 'l03' })],
      [{ calm: ['lena'] }, say('e10')],
      // ten o'clock: the post comes through the door by itself (whoever brings it, everyone knows)
      [{ sfx: 'tick' }, cues(
        [w('e11post'), prop({ b1: { thing: 'brief', x: -1.6, y: 1.3, d: 0.1 }, b2: { thing: 'brief', x: -1.9, y: 1.5, d: 0.1 }, b3: { thing: 'brief', x: -2.2, y: 1.2, d: 0.1 } })],
        [w('e11post'), move({ b1: { x: 2.35, y: 1.1, d: -0.3, rot: 0.2, dur: 1.4, arc: 0.5 } })],
        [w('e11post'), move({ b2: { x: 2.5, y: 1.12, d: -0.3, rot: -0.15, dur: 1.7, arc: 0.6 } })],
        [w('e11post'), move({ b3: { x: 2.62, y: 1.14, d: -0.3, rot: 0.1, dur: 2.0, arc: 0.4 } })],
      ), say('e11')],
      // Frau Huber and her cake: "von mir" makes it sound like a press conference
      [{ place: { huber: at(-2.4) } }, prop({ cake: { thing: 'kuchen', on: 'huber', x: 0.34, y: 1.05, d: 0.05 } }), { walk: { huber: -0.1 } }, { turn: { lena: true } }],
      [{ face: { huber: 'happy' } }, cues(
        ['von mir', prop({ pult: { thing: 'pult', x: 0.05, y: 0, d: 0.3 } })], ['von mir', { sfx: 'pop' }],
        ['selbst', prop({ f1: { thing: 'blitz', x: -0.9, y: 1.9, d: 0.4 } })], ['selbst', { sfx: 'click' }],
        ['gebacken', prop({ f1: { show: false }, f2: { thing: 'blitz', x: 1.0, y: 2.0, d: 0.4 } })], ['gebacken', { sfx: 'click' }],
      ), say('h01')],
      [prop({ f2: { show: false } }), { face: { lena: 'surprised', anton: 'surprised' } }, { turn: { lena: false } }, { wait: 0.8 }, prop({ pult: { show: false } }), { turn: { lena: true } }],
      [{ calm: ['lena', 'anton', 'huber'] }, say('e12')],
    ] },
    { name: T.acts[3], cast: ['anton'], beats: [
      [{ place: { anton: BENCH } }, cam(CAM, 0.1), say('e13')],
      // a measuring tape unrolls into a timeline; the same roof in May (sepia), today, and soon (only a ghost yet)
      [cam(0.6, 2.0), { tape: { from: -3.4, to: 6.0, d: 0.55, marks: [{ x: -2.1, t: T.tape[0] }, { x: 0.8, t: T.tape[1] }, { x: 4.75, t: T.tape[2] }], dur: 2.2 } },
        prop({ r0: { thing: 'dach', x: -2.1, y: 0, d: 0.05, s: 0.85, tone: 'sepia' }, r1: { thing: 'dach', x: 0.8, y: 0, d: 0.05, s: 0.85 }, r2: { thing: 'dach', x: 4.75, y: 0, d: 0.05, s: 0.85, tone: 'ghost', alpha: 0.85 },
          g0: glove(-1.55, 0.95, { tone: 'sepia', glow: 0 }), g1: glove(1.35, 0.95, { flip: true }), g2: glove(5.3, 0.95, { flip: true, tone: 'ghost' }) }), say('e14')],
      [cues([w('e15now'), cam(0.8, 1.0)], [w('e15now'), { tape: { lit: 1 } }], [w('e15may'), cam(-1.7, 1.4)], [w('e15may'), { tape: { lit: 0 } }]), say('e15')],
      [say('e16')],
      // Anton's plane shaves the "ge" off "geworden"
      [cam(2.2, 0.1), { tape: false }, prop({ gw: { word: '{e:ge}worden', x: 2.45, y: 1.2, d: -0.3 }, plane: { thing: 'hobel', x: 1.75, y: 1.25, d: -0.29 } }), { wait: 0.4 },
        cues(['hobeln', move({ plane: { x: 3.0, dur: 1.0 } })], ['hobeln', { morph: { gw: { to: 'worden', fx: 'shave' } } }], ['hobeln', { sfx: 'slip' }],
          ['ge weg', prop({ curl: { thing: 'span', x: 2.2, y: 1.35, d: -0.28 } })], ['ge weg', move({ curl: { x: 1.9, y: 1.9, rot: 2, alpha: 0, dur: 1.2 } })]),
        { trig: { anton: 'pull' } }, say('a03')],
      [say('e17')],
      [cam(3.9, 1.6), { tape: { from: -3.4, to: 6.0, d: 0.55, marks: [{ x: -2.1, t: T.tape[0] }, { x: 0.8, t: T.tape[1] }, { x: 4.75, t: T.tape[2] }], lit: 2, dur: 0.001 } },
        prop({ gw: { show: false }, plane: { show: false }, r1: { thing: 'dach', x: 0.8, y: 0, d: 0.05, s: 0.85 }, r2: { thing: 'dach', x: 4.75, y: 0, d: 0.05, s: 0.85, tone: 'ghost', alpha: 0.85 }, g2: glove(5.3, 0.95, { flip: true, tone: 'ghost' }) }),
        cues([w('e18soon'), prop({ cloud: { thing: 'wolke', x: 4.9, y: 1.55, d: 0.04, bob: 0.03 } })]), say('e18')],
      [{ turn: { anton: false } }, { face: { anton: 'surprised' } }, line('a04', { kind: 'think', pic: 'dach', strip: 'a04' })],
      [{ calm: ['anton'] }, say('e19')],
    ] },
    { name: T.acts[4], cast: ['lena', 'huber'], need: ['huber'], beats: [
      // Lena at the window: a dream of a clean street
      [{ place: { lena: at(-2.75, { left: true }), huber: at(-0.6, { left: true }) } }, cam(-2.2, 0.1), { set: { win: { to: 1, dur: 1.0 } } }, { sfx: 'roll' }, { wait: 0.6 },
        line('l04', { kind: 'think', pic: 'muell', strip: 'l04' })],
      [{ turn: { lena: false } }, say('e20')],
      // Frau Huber passes on her grandson's words: they fly across the workshop as a paper plane
      [prop({ phone: { thing: 'handy', on: 'huber', x: 0.2, y: 1.45, d: 0.05 } }), { face: { huber: 'happy' } },
        cues(['Er sagt', prop({ plane: { thing: 'papierflieger', x: -0.9, y: 1.75, d: 0.3, flip: true } })], ['Er sagt', move({ plane: { x: -4.4, y: 2.3, dur: 2.4, arc: 0.35, rot: -0.1 } })]),
        line('h02', { pic: 'ferienlager', strip: 'h02' })],
      [prop({ plane: { show: false } }), say('e21')],
      [say('e22')],
      [line('h03', { pic: 'ferienlager', strip: 'h03' })],
    ] },
    { name: T.acts[5], cast: ['anton'], beats: [
      // the gloves drill; Anton is only an outline until the sentence names him (von Anton)
      [{ place: { anton: BENCH } }, { ghost: { anton: { to: 1, dur: 0.001 } } }, cam(CAM, 0.1),
        prop({ board: { thing: 'brett', x: 2.6, y: 1.12, d: -0.3 }, drill: { thing: 'bohrer', x: 2.62, y: 1.5, d: -0.28, rot: Math.PI / 2 }, gl: glove(2.35, 1.45, { d: -0.27 }), gr: glove(2.9, 1.5, { d: -0.27, flip: true }) }), say('e23')],
      [cues(['Das Loch', move({ drill: { y: 1.38, dur: 0.5 } })], ['von Anton', { ghost: { anton: { to: 0, dur: 0.6 } } }], ['von Anton', { trig: { anton: 'point' } }],
        ['mit einem Bohrer', prop({ drill: { glow: 1 } })]), say('e24')],
      // the power cut: the lights go out (the board stays readable)
      [prop({ drill: { glow: 0 } }), cues([w('e25dark'), { dim: { to: 0.72, dur: 0.25 } }], [w('e25dark'), { sfx: 'slip' }]), say('e25')],
      [{ dim: { to: 0, dur: 0.5 } }, { sfx: 'click' }, say('e26')],
    ] },
    { name: T.acts[6], cast: ['anton', 'lena'], beats: [
      [{ place: WS }, cam(CAM, 0.1), prop({ bike: bike({ y: 0.45 }), gl: glove(BIKE - 0.5, 1.3), gr: glove(BIKE + 0.5, 1.35, { flip: true }) }), move({ bike: { y: 0, dur: 0.7 } }), { wait: 0.4 },
        { face: { lena: 'happy' } }, line('l05', { strip: 'l05' })],
      // the plane comes flying and shaves the "ge" off Lena's word
      [prop({ gw: { word: 'geprüft {e:ge}worden', x: 1.9, y: 2.3, d: 0.3, look: 'paper' }, plane: { thing: 'hobel', x: 3.4, y: 2.45, d: 0.31, flip: true } }), { face: { anton: 'laugh' } },
        cues(['Ohne ge', move({ plane: { x: 0.6, dur: 1.0 } })], ['Ohne ge', { morph: { gw: { to: 'geprüft worden', fx: 'shave' } } }], ['Ohne ge', { sfx: 'slip' }]), say('a05')],
      [{ calm: ['anton'] }, prop({ plane: { show: false } }), say('e27')],
      [prop({ gw: { show: false } }), line('a06', { pic: 'angerufen', strip: 'a06' })],
      [prop({ phone: { thing: 'handy', on: 'lena', x: 0.25, y: 1.42, d: 0.05 } }), { face: { lena: 'happy' } }, line('l06', { pic: 'anrufen', strip: 'l06' })],
      [{ trig: { anton: 'wave' } }, { face: { anton: 'surprised', lena: 'surprised' } }, { wait: 0.9 }, say('e28')],
      [prop({ phone: { show: false } }), { face: { lena: 'laugh', anton: 'laugh' } }, { wait: 1.0 }],
    ] },
    { name: T.acts[7], cast: ['anton'], beats: [
      [{ place: { anton: BENCH } }, cam(CAM, 0.1), prop({ plane: { thing: 'hobel', x: 2.5, y: 1.17, d: -0.3 }, gl: glove(2.0, 1.45, { d: -0.25 }) }), say('e29')],
    ] },
    { name: T.acts[8], cast: ['anton', 'lena', 'huber'], beats: [
      // the bicycle is finished and shines; the gloves hand out the cake
      [{ place: { ...WS, huber: at(-0.1) } }, cam(CAM, 0.1), prop({ bike: bike({ glow: 0.8 }), cake: { thing: 'kuchen', x: 2.5, y: 1.15, d: -0.3 }, gl: glove(2.75, 1.4, { d: -0.25 }) }),
        prop({ t1: { thing: 'teller', x: 2.75, y: 1.3, d: -0.25 }, t2: { thing: 'teller', x: 2.85, y: 1.32, d: -0.25 } }),
        cues([1.2, move({ t1: { x: 1.3, y: 1.05, d: 0.06, dur: 1.4, arc: 0.4 } })], [2.4, move({ t2: { x: 0.2, y: 1.05, d: 0.06, dur: 1.6, arc: 0.5 } })]), say('e30')],
      [{ face: { lena: 'laugh', huber: 'laugh', anton: 'laugh' } }, { wait: 0.8 }],
    ] },
    { name: T.acts[9], cast: ['anton'], beats: [
      [{ place: { anton: BENCH } }, cam(CAM, 0.1), prop({ paper: { thing: 'zeitung', x: 2.55, y: 2.6, d: -0.28, rot: -0.4 } }), move({ paper: { y: 1.17, rot: 0.06, dur: 0.8 } }), { sfx: 'pop' }, say('e31')],
    ] },
    { name: T.acts[10], cast: ['anton', 'lena'], beats: [
      [{ place: WS }, cam(CAM, 0.1), prop({ bike: bike(), gl: glove(2.35, 1.3, { d: -0.25, bob: 0.04 }), gr: glove(2.7, 1.32, { d: -0.25, flip: true, bob: 0.04 }) }), say('e32')],
      [{ trig: { lena: 'wave' } }, { face: { lena: 'laugh', anton: 'happy' } }, say('e33')],
      [{ calm: ['lena'] }],
    ] },
  ];

  // Mitspielen: the invisible workshop. A right answer: the gloves do the job; a wrong one is acted out, then explained.
  const home = [{ place: { anton: BENCH, lena: at(1.0), huber: at(-0.2) } }, cam(1.3, 0.8),
    prop({ bike: bike(), mug: { thing: 'tasse', x: 2.55, y: 1.1, d: -0.3 }, gl: glove(2.35, 1.5, { d: -0.25 }), gr: glove(2.75, 1.55, { d: -0.25, flip: true }) })];
  const shrug = [move({ gl: { y: 1.7, dur: 0.22 }, gr: { y: 1.75, dur: 0.22 } }), { wait: 0.25 }, move({ gl: { y: 1.5, dur: 0.22 }, gr: { y: 1.55, dur: 0.22 } })];
  const stage = {
    p02: { start: [prop({ phone: { thing: 'handy', on: 'lena', x: 0.25, y: 1.42, d: 0.05, show: false } })],
      right: [prop({ phone: { show: true, on: null, x: 2.55, y: 1.3, d: 0.2, bob: 0.015 } }), { sfx: 'tick' }, move({ gr: { x: 1.55, y: 1.3, dur: 0.6 }, phone: { x: 1.4, y: 1.32, dur: 0.6 } }), { wait: 0.5 }, prop({ phone: { show: false } }), move({ gr: { x: 2.75, y: 1.55, dur: 0.5 } })],
      miss: { 0: [prop({ phone: { show: true } }), { trig: { lena: 'point' } }, ...shrug, { wait: 0.3 }, prop({ phone: { show: false } })] } },
    p04: { start: [prop({ oil: { thing: 'oelkanne', x: 1.95, y: 0.95, d: 0.3, rot: 0 } })],
      right: [move({ oil: { rot: 0.75, x: 1.7, y: 0.62, dur: 0.5 } }), { wait: 0.5 }, move({ oil: { rot: 0, x: 1.95, y: 0.95, dur: 0.4 } })],
      miss: {
        0: [prop({ w4: { word: 'geölt {e:ge}worden', x: 1.6, y: 2.25, d: 0.3, look: 'paper' }, plane: { thing: 'hobel', x: 3.0, y: 2.4, d: 0.31, flip: true } }), { wait: 0.3 },
          move({ plane: { x: 0.4, dur: 1.0 } }), { morph: { w4: { to: 'geölt worden', fx: 'shave' } } }, { sfx: 'slip' }, { wait: 0.3 }, prop({ w4: { show: false }, plane: { show: false } })],
        2: [move({ oil: { rot: 0.4, y: 1.35, dur: 0.3 }, gl: { x: 1.8, y: 1.3, dur: 0.3 } }), prop({ gl: { bob: 0 }, gr: { bob: 0 } }), { wait: 1.2 }, prop({ gl: { bob: 0.025 }, gr: { bob: 0.025 } }), move({ oil: { rot: 0, y: 0.95, dur: 0.4 }, gl: { x: 2.35, y: 1.5, dur: 0.4 } })],
      } },
    p07: { start: [prop({ ball: { thing: 'fussball', x: -1.3, y: 1.9, d: 0.35 } }), move({ ball: { x: 0.35, y: 0.11, rot: 6, dur: 0.9, arc: 0.4 } }), { sfx: 'pop' }],
      right: [move({ ball: { y: 0.6, dur: 0.25 } }), move({ ball: { y: 0.11, dur: 0.25 } })],
      miss: {
        0: [move({ ball: { rot: 6.6, dur: 0.2 } }), { wait: 0.2 }, move({ ball: { rot: 5.9, dur: 0.2 } }), { wait: 0.2 }, move({ ball: { rot: 6, dur: 0.2 } })],
        2: [move({ gr: { x: 0.55, y: 0.35, dur: 0.6 } }), { wait: 0.6 }, prop({ ball: { on: null } }), move({ ball: { x: 0.5, y: 0.75, rot: 4, dur: 0.4 }, gr: { y: 0.95, dur: 0.4 } }), { wait: 0.6 },
          move({ ball: { x: 0.35, y: 0.11, dur: 0.4 }, gr: { x: 2.75, y: 1.55, dur: 0.6 } })],
      } },
    p08: { right: [prop({ board: { thing: 'brett', x: 2.6, y: 1.12, d: -0.3 }, drill: { thing: 'bohrer', x: 2.62, y: 1.5, d: -0.28, rot: Math.PI / 2, glow: 1 } }), move({ drill: { y: 1.38, dur: 0.4 } }), move({ drill: { y: 1.5, dur: 0.3 } })] },
  };
  const practice = T.practice.map((p) => ({ ...p, ...(stage[p.src] ? { stage: stage[p.src] } : {}) }));
  const practiceStage = {
    cast: ['anton', 'lena', 'huber'], start: [...home, say('i01')], parts: {},
    right: { '*': { laugh: ['anton'], say: ['ok1', 'ok2', 'ok3'], bubble: true, hold: 1.6 } },
    afterMiss: 2.0,
    end: [{ trig: { anton: 'clap' } }, { face: { anton: 'laugh', lena: 'laugh', huber: 'laugh' } }, say('fin')],
  };
  return { acts, practice, practiceStage, narrator: N };
}

// the compiler's staging (tools/scene-compile.mjs): the werkstatt, its cast and starting state
export const STAGING = {
  set: 'werkstatt', cast: ['anton', 'lena', 'huber'], cases: true, camStart: CAM,
  setStart: { win: 0, sign: null, signPic: null, signGlow: 0, sweep: null },
  filmStart: [{ place: { anton: BENCH, lena: at(1.0) } }, { prop: { bike: { thing: 'fahrrad', x: BIKE, y: 0, d: 0.2 }, tyre: { thing: 'reifen', x: REAR, y: 0.34, d: 0.21 } } }],
};

// the lines of a version's script (.local/films-b2c1/<lang>/k99.md): "e01 ERZÄHLER: …", "a01 ANTON: … ‖ en: …" and the
// reactions at the end of the Mitspielen items ("→ r01 ANTON: …"); `‖ <lang>: …` is a character line's subtitle
const WHO = { 'ERZÄHLER': null, NARRATOR: null, LENA: 'lena', ANTON: 'anton', HUBER: 'huber' };
export function readScript(md, narrator = 'elisa') {
  const lines = {};
  const add = (id, sp, text) => {
    if (!(sp in WHO)) throw Error('unknown speaker ' + sp + ' in ' + id);
    const [t, gloss] = text.split(/\s*‖\s*[a-z]{2}:\s*/);
    lines[id] = { who: WHO[sp] || narrator, text: t.trim(), ...(gloss ? { gloss: gloss.trim() } : {}) };
  };
  for (const l of md.split('\n')) {
    const m = /^([a-z]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.+)$/.exec(l.trim());
    if (m) { add(m[1], m[2], m[3]); continue; }
    for (const r of l.matchAll(/→ (r\d\d[a-z]?) ([A-ZÄÖÜ]+): ([^|→]+?)(?=\s*(?:\||→ r\d|$))/g)) add(r[1], r[2], r[3]);
  }
  return lines;
}
