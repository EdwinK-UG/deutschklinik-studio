// k91 · Satznegation und Teilnegation mit nicht (B2 Kapitel 6) · "Montagmorgen im Büro".
// Shared staging for German and English: acts and beats (format v1 steps), props, and Mitspielen staging.
// Place: the planning office (`redaktion`), with `whiteboard` standing in front of `SCREEN` and `kaffeemaschine` at x 4.10.
// Visual code: left-of-nicht cards are `paper`, right-of-nicht cards (manner, place, Verbgefährte) are `wood`, and `{e:nicht}`
// is a glowing `stone` slider that glides into position (`click`) or bumps (`slip`) into a right-hand card.
import { SCREEN, DESK, SPOTS } from '../../../grammatik/buehne/sets/redaktion.js';

const at = (x, o = {}) => ({ x, d: o.d ?? 0, left: o.left ?? false, show: o.show ?? true });
const cam = (x, s = 1.0) => ({ cam: [x, 1, s] });
const say = (id) => ({ say: id });
const line = (id, o = {}) => ({ line: { id, ...o } });
const cues = (...pairs) => ({ cues: pairs });
const prop = (o) => ({ prop: o }), move = (o) => ({ move: o }), morph = (o) => ({ morph: o });
const set = (o) => ({ set: o });

// Whiteboard geometry: stands at SCREEN.x (1.1), covering SCREEN (usable face x in [-0.14 … +2.34], y in [0.55 … 1.85])
const WB = { x: SCREEN.x, y: 0.97, d: SCREEN.d + 0.02, wd: SCREEN.d + 0.035 };
const WK = 1 + WB.wd * 0.06;
const KM = { x: 4.1, y: 0.64, d: -0.95 };

const plainLen = (t) => t.replace(/\{[a-z]+:([^}]*)\}/g, '$1').length;
const estW = (t, s) => (0.084 * plainLen(t) + 0.165 + 0.045 * (t.match(/\{/g) || []).length) * s * WK;

// Lay out a row of card specs [{ id, w, look?, glow?, show? }, ...] centered at cx, auto-scaling s if wider than maxW
function wbLayout(specs, y, s = 0.44, cx = WB.x, gap = 0.035, maxW = 2.22) {
  let sc = s;
  const calc = (scale) => {
    const ws = specs.map((sp) => estW(sp.w, scale));
    const tot = ws.reduce((a, b) => a + b, 0) + gap * Math.max(0, specs.length - 1);
    return { ws, tot };
  };
  let { ws, tot } = calc(sc);
  if (tot > maxW) { sc = +(sc * (maxW / tot)).toFixed(3); ({ ws, tot } = calc(sc)); }
  let x = cx - tot / 2;
  const xs = ws.map((w) => { const c = +(x + w / 2).toFixed(3); x += w + gap; return c; });
  const props = {};
  specs.forEach((sp, i) => {
    props[sp.id] = {
      word: sp.w, look: sp.look || 'paper', x: sp.x0 ?? xs[i], y, d: WB.wd + (sp.dz || 0),
      s: sc, glow: sp.glow ?? 0, ...(sp.show === false ? { show: false } : {}),
    };
  });
  return { props, xs, s: sc };
}

const wbBase = (extra = {}) => ({
  wb: { thing: 'whiteboard', x: WB.x, y: WB.y, d: WB.d, s: 1 },
  km: { thing: 'kaffeemaschine', x: KM.x, y: KM.y, d: KM.d, s: 0.96 },
  ...extra,
});

const HUBER = at(-0.35, { d: 0.05, left: false });
const BERGER = at(-1.22, { d: 0.06, left: false });
const CAM_WB = 0.48;

export const CUE = {
  e01in: 'Herr Berger',
  e02three: 'Dreimal', e02diff: 'anderen Stelle', e02last: 'letzten Mal',
  e05slide: 'Schieber', e05end: 'ganz am Ende',
  e06v2: 'zweiten Verbteil', e06bef: 'direkt davor',
  e07border: 'Grenze', e07left: 'Links',
  e08glide: 'gleitet',
  e10bump: 'stößt',
  e14one: 'einzigen Teil', e14where: 'egal wo',
  e18time: 'die Zeit',
  e22one: 'Erstens', e22two: 'Zweitens', e22three: 'Drittens',
  e25plan: 'Wochenplan', e25play: 'Mitspielen',
};

export function film(T) {
  const w = (k) => (T.cue && T.cue[k]) || CUE[k];

  // Act 1 three-row overview
  const r1 = wbLayout([
    { id: 'r1a', w: 'Lena {v:kommt}' }, { id: 'r1b', w: 'heute' },
    { id: 'r1n', w: '{e:nicht}', look: 'stone', glow: 1, x0: 0.08, dz: 0.01 },
    { id: 'r1c', w: 'ins Büro', look: 'wood' },
  ], 1.38, 0.43);
  const r2 = wbLayout([
    { id: 'r2a', w: 'Er {v:hat}' }, { id: 'r2b', w: 'ihn gestern' },
    { id: 'r2n', w: '{e:nicht}', look: 'stone', glow: 1, x0: 0.08, dz: 0.01 },
    { id: 'r2c', w: '{t:geschickt}' },
  ], 1.1, 0.43);
  const r3 = wbLayout([
    { id: 'r3n', w: '{e:nicht}', look: 'stone', glow: 1, x0: 0.08, dz: 0.01 },
    { id: 'r3a', w: 'Jonas' }, { id: 'r3b', w: '{v:sollte} schicken,' }, { id: 'r3c', w: 'sondern ich' },
  ], 0.82, 0.41);

  // Act 2 rows
  const a2r1 = wbLayout([
    { id: 'k0', w: 'Die Kaffeemaschine' }, { id: 'k1', w: '{v:funktioniert}' },
    { id: 'kn', w: '{e:nicht}', look: 'stone', glow: 1, x0: 0.1, dz: 0.01 },
  ], 1.24, 0.46);
  const a2r2 = wbLayout([
    { id: 'b0', w: 'Ich {v:habe}' }, { id: 'b1', w: 'den Bericht' },
    { id: 'bn', w: '{e:nicht}', look: 'stone', glow: 1, x0: 0.1, dz: 0.01 },
    { id: 'b2', w: '{t:gelesen}' },
  ], 0.9, 0.45);

  // Act 3 rows
  const a3r1 = wbLayout([
    { id: 'm0', w: 'Ich {v:habe}' }, { id: 'm1', w: '{d:Ihnen}' }, { id: 'm2', w: 'die Rechnung' },
    { id: 'm3', w: 'gestern' }, { id: 'm4', w: 'wegen der Panne' },
    { id: 'mn', w: '{e:nicht}', look: 'stone', glow: 1, x0: 0.08, dz: 0.01 },
    { id: 'm5', w: '{t:geschickt}' },
  ], 1.12, 0.36);
  const a3j = wbLayout([
    { id: 'j0', w: 'Die Jacke' }, { id: 'j1', w: '{v:gehört}' }, { id: 'j2', w: '{d:Jonas}' },
    { id: 'jn', w: '{e:nicht}', look: 'stone', glow: 1, dz: 0.01 },
  ], 1.12, 0.45);
  const a3r2 = wbLayout([
    { id: 'l0', w: 'Lena {v:kommt}' }, { id: 'l1', w: 'heute' }, { id: 'l2', w: 'wegen der Erkältung' },
    { id: 'ln', w: '{e:nicht}', look: 'stone', glow: 1, x0: 0.08, dz: 0.01 },
    { id: 'l3', w: 'ins Büro', look: 'wood' },
  ], 0.8, 0.38);
  const a3tk = wbLayout([
    { id: 'tk0', w: 'te' }, { id: 'tk1', w: 'ka' },
    { id: 'tkn', w: '{e:nicht}', look: 'stone', glow: 1, dz: 0.01 },
    { id: 'tk2', w: 'mo', look: 'wood' }, { id: 'tk3', w: 'lo', look: 'wood' },
  ], 1.12, 0.5);

  // Act 4 rows
  const a4r1 = wbLayout([
    { id: 'v0', w: 'Herr Weber {v:kann}' }, { id: 'v1', w: 'wegen seines Arms' },
    { id: 'vn', w: '{e:nicht}', look: 'stone', glow: 1, x0: 0.08, dz: 0.01 },
    { id: 'v2', w: 'Auto', look: 'wood', glow: 1 }, { id: 'v3', w: '{t:fahren}', glow: 1 },
  ], 1.24, 0.39);
  const a4r2 = wbLayout([
    { id: 'z0', w: 'Sie {v:waren}' }, { id: 'z1', w: 'mit dem Bericht' },
    { id: 'zn', w: '{e:nicht}', look: 'stone', glow: 1, x0: 0.08, dz: 0.01 },
    { id: 'z2', w: '{t:zufrieden}', look: 'wood', glow: 1 },
  ], 0.88, 0.41);
  const a4r3 = wbLayout([
    { id: 'u0', w: 'Ich {v:kümmere}' }, { id: 'u1', w: 'mich', glow: 0.8 }, { id: 'u2', w: 'heute' },
    { id: 'un', w: '{e:nicht}', look: 'stone', glow: 1, dz: 0.01 },
    { id: 'u3', w: 'um alte Berichte', look: 'wood', glow: 1 },
  ], 1.08, 0.39);

  // Act 5 cake-sentence cards (changed 5 times across e14 + e15)
  const a5 = wbLayout([
    { id: 'c0', w: 'Ich' }, { id: 'c1', w: '{v:bringe} Ihnen' }, { id: 'c2', w: 'morgen' },
    { id: 'c3', w: 'den Kuchen' }, { id: 'c4', w: 'ins Büro', look: 'wood' },
  ], 1.05, 0.4);

  // Act 6 mistake rows
  const a6r1 = wbLayout([
    { id: 'w0', w: 'Ich {v:bin}' },
    { id: 'wn', w: '{e:nicht}', look: 'stone', glow: 1, dz: 0.01 },
    { id: 'w1', w: 'am Wochenende', glow: 1 },
    { id: 'w2', w: 'ins Büro', look: 'wood' }, { id: 'w3', w: '{t:gekommen}' },
  ], 1.16, 0.38);
  const a6r1ok = wbLayout([
    { id: 'w0', w: 'Ich {v:bin}' }, { id: 'w1', w: 'am Wochenende' },
    { id: 'wn', w: '{e:nicht}', look: 'stone', glow: 1, dz: 0.01 },
    { id: 'w2', w: 'ins Büro', look: 'wood' }, { id: 'w3', w: '{t:gekommen}' },
  ], 1.16, 0.38);
  const a6r2 = wbLayout([
    { id: 'p0', w: 'am Wochenende' }, { id: 'p1', w: 'Klavier', look: 'wood' },
    { id: 'pn', w: '{e:nicht}', look: 'stone', glow: 1, dz: 0.01 }, { id: 'p2', w: '{t:üben}' },
  ], 1.14, 0.42);
  const a6r2ok = wbLayout([
    { id: 'p0', w: 'am Wochenende' },
    { id: 'pn', w: '{e:nicht}', look: 'stone', glow: 1, dz: 0.01 },
    { id: 'p1', w: 'Klavier', look: 'wood', glow: 1 }, { id: 'p2', w: '{t:üben}', glow: 1 },
  ], 1.14, 0.42);

  // Act 9 bonus-tip row (board shifted slightly left to reveal SCREEN.col behind right edge)
  const WB9X = SCREEN.x - 0.42;
  const a9 = wbLayout([
    { id: 'n0', w: '{e:nicht nur}', look: 'stone', glow: 1 }, { id: 'n1', w: 'den Bericht,' },
    { id: 'n2', w: '{e:sondern auch}', look: 'stone', glow: 1 }, { id: 'n3', w: 'die Präsentation' },
  ], 1.12, 0.38, WB9X, 0.03, 2.0);

  const acts = [
    // 1 · Montagmorgen im Büro
    { name: T.acts[0], cast: ['huber', 'berger'], beats: [
      [{ place: { huber: HUBER, berger: at(-2.25, { d: 0.06, left: false }) } },
        set({ clock: 510, page: 0, press: 0, door: 0 }), cam(CAM_WB, 0.1),
        prop(wbBase({
          ph: { thing: 'handy', on: 'huber', x: -0.08, y: 1.42, d: 0.04, s: 1.05 },
          cup: { thing: 'tasse', on: 'berger', x: 0.22, y: 0.98, d: 0.05, s: 1.05 },
          hdr: { word: 'Wochenplan', look: 'paper', x: WB.x, y: 1.66, d: WB.wd, s: 0.46 },
        })),
        cues([w('e01in'), { walk: { berger: BERGER.x } }]),
        say('e01')],
      [{ trig: { berger: 'wave' } }, say('b01')],
      [prop({ ph: null }), { face: { huber: 'sad' } }, say('h01')],
      [{ trig: { berger: 'think' } }, say('b02')],
      [say('h02')],
      [{ face: { berger: 'surprised' } }, { trig: { berger: 'point' } }, say('b03')],
      [prop({ hdr: null, ...r1.props, ...r2.props, ...r3.props }),
        cues(
          [w('e02three'), move({ r1n: { x: r1.xs[2], dur: 0.7 } })],
          [w('e02three'), { sfx: 'click' }],
          [w('e02diff'), move({ r2n: { x: r2.xs[2], dur: 0.7 } })],
          [w('e02diff'), { sfx: 'click' }],
          [w('e02last'), move({ r3n: { x: r3.xs[0], dur: 0.55 } })],
          [w('e02last'), prop({ r3a: { glow: 1 } })],
          [w('e02last'), { sfx: 'click' }],
        ),
        say('e02')],
      [say('e03')],
      [say('e04')],
    ] },

    // 2 · Die ganze Aussage verneinen
    { name: T.acts[1], cast: ['huber', 'berger'], beats: [
      [{ place: { huber: HUBER, berger: at(3.55, { d: 0.02, left: false }) } },
        set({ clock: 525, page: 0, press: 0, door: 0 }), cam(3.65, 0.1),
        prop(wbBase()),
        { trig: { berger: 'point' } }, { sfx: 'click' }, { wait: 0.25 },
        { trig: { berger: 'point' } }, { sfx: 'click' }, { face: { berger: 'sad' } },
        say('b04')],
      [{ place: { berger: BERGER } }, cam(CAM_WB, 0.6),
        prop(a2r1.props),
        cues(
          [w('e05slide'), move({ kn: { x: a2r1.xs[2], dur: 0.8 } })],
          [w('e05end'), { sfx: 'click' }],
        ),
        say('e05')],
      [prop({ ph: { thing: 'handy', on: 'huber', x: 0.2, y: 1.05, d: 0.04, s: 1.05 } }),
        { trig: { huber: 'point' } }, say('h03')],
      [prop({ ph: null, ...a2r2.props }),
        cues(
          [w('e06v2'), move({ bn: { x: a2r2.xs[2], dur: 0.75 } })],
          [w('e06bef'), { sfx: 'click' }],
        ),
        say('e06')],
    ] },

    // 3 · Die Grenze in der Mitte
    { name: T.acts[2], cast: ['huber', 'berger'], beats: [
      [{ place: { huber: HUBER, berger: BERGER } },
        set({ clock: 545, page: 0, press: 0, door: 0 }), cam(CAM_WB, 0.1),
        prop(wbBase({
          midLine: { word: '', look: 'slot', w: 0.04, x: WB.x, y: 1.42, d: WB.wd, s: 0.9, glow: 1, show: false },
          hdL: { word: 'bekannt', look: 'paper', x: WB.x - 0.56, y: 1.62, d: WB.wd, s: 0.44, show: false },
          hdR: { word: 'wie? wo? Verbgefährte', look: 'wood', x: WB.x + 0.56, y: 1.62, d: WB.wd, s: 0.4, show: false },
        })),
        { trig: { huber: 'point' } },
        cues(
          [w('e07border'), prop({ midLine: { show: true } })],
          [w('e07left'), prop({ hdL: { show: true }, hdR: { show: true } })],
          [w('e07left'), { sfx: 'pop' }],
        ),
        say('e07')],
      [say('h04')],
      [prop(a3r1.props),
        cues(
          [w('e08glide'), move({ mn: { x: a3r1.xs[5], dur: 0.8 } })],
          [w('e08glide'), { sfx: 'click' }],
        ),
        say('e08')],
      [{ trig: { berger: 'point' } }, say('b05')],
      [say('h05')],
      [prop({ m0: null, m1: null, m2: null, m3: null, m4: null, mn: null, m5: null, ...a3j.props }),
        { sfx: 'click' }, say('e09')],
      [prop({ j0: null, j1: null, j2: null, jn: null }), say('b06')],
      [prop(a3r2.props),
        cues(
          [w('e10bump'), move({ ln: { x: +(a3r2.xs[3] + 0.06).toFixed(3), dur: 0.65 } })],
          [w('e10bump'), { sfx: 'slip' }],
          [w('e10bump'), move({ ln: { x: a3r2.xs[3], dur: 0.22 } })],
        ),
        say('e10')],
      [prop({ l0: null, l1: null, l2: null, ln: null, l3: null, ...a3tk.props }),
        cues(['tekamolo', { sfx: 'click' }]),
        say('e11')],
    ] },

    // 4 · Der Verbgefährte steht rechts
    { name: T.acts[3], cast: ['huber', 'berger'], beats: [
      [{ place: { huber: HUBER, berger: BERGER } },
        set({ clock: 575, page: 0, press: 0, door: 0 }), cam(CAM_WB, 0.1),
        prop(wbBase()), { trig: { huber: 'think' } },
        say('e12')],
      [prop({ ...a4r1.props, ...a4r2.props }),
        cues(
          ['Auto', move({ vn: { x: a4r1.xs[2], dur: 0.7 } })],
          ['Auto', { sfx: 'click' }],
          ['zufrieden', move({ zn: { x: a4r2.xs[2], dur: 0.7 } })],
          ['zufrieden', { sfx: 'click' }],
        ),
        say('h06')],
      [say('b07')],
      [prop({ v0: null, v1: null, vn: null, v2: null, v3: null, z0: null, z1: null, zn: null, z2: null, ...a4r3.props }),
        cues(['mich', { sfx: 'click' }]),
        say('e13')],
    ] },

    // 5 · Nur einen Teil verneinen
    { name: T.acts[4], cast: ['huber', 'berger'], beats: [
      [{ place: { huber: HUBER, berger: BERGER } },
        set({ clock: 615, page: 0, press: 0, door: 0 }), cam(CAM_WB, 0.1),
        prop(wbBase({
          box: { thing: 'kuchenkarton', on: 'huber', x: 0.24, y: 0.96, d: 0.05, s: 1 },
          cup: { thing: 'tasse', on: 'berger', x: 0.2, y: 1.32, d: 0.05, s: 1.05 },
          ...a5.props,
          cn: { word: '{e:nicht}', look: 'stone', glow: 1, x: 0.08, y: 1.38, d: WB.wd + 0.015, s: 0.42 },
        })),
        { face: { huber: 'smile' } },
        say('h07')],
      [cues(
          [w('e14one'), move({ cn: { x: a5.xs[1], y: 1.36, dur: 0.35 }, c1: { s: +(a5.s * 1.22).toFixed(3), glow: 1, dur: 0.3 } })],
          [w('e14one'), morph({ c1: { to: 'sondern dem Team', fx: 'flip' } })],
          [w('e14where'), move({ cn: { x: a5.xs[4], y: 1.36, dur: 0.4 }, c1: { s: a5.s, glow: 0, dur: 0.25 }, c4: { s: +(a5.s * 1.22).toFixed(3), glow: 1, dur: 0.3 } })],
          [w('e14where'), morph({ c4: { to: 'sondern nach Hause', fx: 'flip' } })],
        ),
        say('e14')],
      [prop({ ...a5.props, cn: { word: '{e:nicht}', look: 'stone', glow: 1, x: a5.xs[0], y: 1.36, d: WB.wd + 0.015, s: 0.42 } }),
        cues(
          ['Nicht ich', move({ c0: { s: +(a5.s * 1.25).toFixed(3), glow: 1, dur: 0.28 } })],
          ['Herr Berger', morph({ c0: { to: 'sondern Herr Berger', fx: 'flip' } })],
          ['Herr Berger', { face: { berger: 'surprised' } }],
          ['Herr Berger', move({ cup: { y: 0.94, dur: 0.2 } })],
          ['nicht morgen', move({ cn: { x: a5.xs[2], y: 1.36, dur: 0.35 }, c0: { s: a5.s, glow: 0, dur: 0.2 }, c2: { s: +(a5.s * 1.25).toFixed(3), glow: 1, dur: 0.28 } })],
          ['übermorgen', morph({ c2: { to: 'sondern übermorgen', fx: 'flip' } })],
          ['nicht den Kuchen', move({ cn: { x: a5.xs[3], y: 1.36, dur: 0.35 }, c2: { s: a5.s, glow: 0, dur: 0.2 }, c3: { s: +(a5.s * 1.25).toFixed(3), glow: 1, dur: 0.28 } })],
          ['Torte', morph({ c3: { to: 'sondern die Torte', fx: 'flip' } })],
        ),
        say('e15')],
      [{ face: { berger: 'smile' } }, say('e16')],
      [prop({ ...a5.props, cn: { word: '{e:nicht}', look: 'stone', glow: 1, x: a5.xs[4], y: 1.36, d: WB.wd + 0.015, s: 0.42 } }),
        move({ c4: { s: +(a5.s * 1.22).toFixed(3), glow: 1, dur: 0.3 } }),
        morph({ c4: { to: 'sondern zu Lena', fx: 'flip' } }),
        say('h08')],
      [say('e17')],
    ] },

    // 6 · Tipps & typische Fehler
    { name: T.acts[5], cast: ['huber', 'berger'], beats: [
      [{ place: { huber: at(DESK.seat, { d: 0.02, left: false }), berger: at(-0.55, { d: 0.05, left: true }) } },
        { sit: { huber: true } }, set({ clock: 750, page: 0, press: 0, door: 0 }), cam(0.35, 0.1),
        prop(wbBase({
          tea1: { thing: 'tasse', x: -1.62, y: DESK.top + 0.02, d: DESK.d + 0.02, s: 1 },
          tea2: { thing: 'tasse', x: -0.95, y: DESK.top + 0.02, d: DESK.d + 0.02, s: 1 },
          ...a6r1.props,
        })),
        { sfx: 'slip' },
        say('b08')],
      [{ face: { huber: 'surprised' } }, { sfx: 'tick' }, { wait: 1.2 }],
      [cues(
          [w('e18time'), move({
            w1: { x: a6r1ok.xs[1], glow: 0, dur: 0.55 },
            wn: { x: a6r1ok.xs[2], dur: 0.55 },
          })],
          [w('e18time'), { sfx: 'click' }],
        ),
        { face: { huber: 'smile' } },
        say('e18')],
      [{ face: { berger: 'smile' } }, say('b09')],
      [prop({ w0: null, wn: null, w1: null, w2: null, w3: null, ...a6r2.props }),
        { sfx: 'slip' }, line('h09', { pic: 'klavier' })],
      [cues(
          ['Klavier', move({
            pn: { x: a6r2ok.xs[1], dur: 0.55 },
            p1: { x: a6r2ok.xs[2], glow: 1, dur: 0.55 },
            p2: { x: a6r2ok.xs[3], glow: 1, dur: 0.55 },
          })],
          ['Klavier', { sfx: 'click' }],
        ),
        say('e19')],
      [say('e20')],
    ] },

    // 7 · Eselsbrücke
    { name: T.acts[6], cast: ['huber', 'berger'], beats: [
      [{ place: { huber: HUBER, berger: BERGER } }, { sit: { huber: false } },
        set({ clock: 780, page: 0, press: 0, door: 0 }), cam(CAM_WB, 0.1),
        prop(wbBase({
          hs: { pic: 'hafenstadt', x: WB.x, y: 1.16, d: WB.wd, s: 1.12 },
          post: { word: '{e:nicht}', look: 'stone', x: WB.x, y: 1.0, d: WB.wd + 0.02, s: 0.5, glow: 1, show: false },
        })),
        cues(
          ['nicht', prop({ post: { show: true } })],
          ['nicht', { sfx: 'pop' }],
        ),
        say('e21')],
    ] },

    // 8 · Zusammenfassung
    { name: T.acts[7], cast: ['huber', 'berger'], need: ['anton'], beats: [
      [{ place: { huber: at(2.25, { d: 0.05, left: false }), berger: at(2.95, { d: 0.04, left: false }), anton: at(SPOTS.door + 0.2, { d: -0.25, left: false }) } },
        set({ clock: 870, page: 0, press: 0, door: 1 }), { sfx: 'creak' }, cam(2.65, 0.1),
        prop(wbBase({
          kaf: { pic: 'kaffee', x: 4.02, y: 1.52, d: -0.88, s: 0.72, show: false },
        })),
        { walk: { anton: 3.68 } },
        cues(
          [w('e22two'), set({ door: 0 })],
          [w('e22two'), { trig: { anton: 'pull' } }],
          [w('e22three'), { sfx: 'splash' }],
          [w('e22three'), prop({ kaf: { show: true } })],
          [w('e22three'), { face: { berger: 'smile', huber: 'smile', anton: 'smile' } }],
        ),
        say('e22')],
    ] },

    // 9 · Bonus-Tipp
    { name: T.acts[8], cast: ['huber', 'berger'], beats: [
      [{ place: { huber: BERGER, berger: HUBER } },
        set({ clock: 960, page: 1, press: 0, door: 0 }), cam(0.42, 0.1),
        prop({
          wb: { thing: 'whiteboard', x: WB9X, y: WB.y, d: WB.d, s: 0.92 },
          km: { thing: 'kaffeemaschine', x: KM.x, y: KM.y, d: KM.d, s: 0.96 },
          ph: { thing: 'handy', on: 'huber', x: 0.22, y: 1.06, d: 0.05, s: 1.08 },
          ...a9.props,
        }),
        { trig: { berger: 'point' } }, { face: { berger: 'smile', huber: 'smile' } },
        say('b10')],
      [say('e23')],
    ] },

    // 10 · So übst du weiter
    { name: T.acts[9], cast: ['huber', 'berger'], beats: [
      [{ place: { huber: HUBER, berger: BERGER } },
        set({ clock: 1020, page: 0, press: 0, door: 0 }), cam(CAM_WB, 0.1),
        prop(wbBase({
          cup: { thing: 'tasse', on: 'berger', x: 0.22, y: 0.98, d: 0.05, s: 1.05 },
        })),
        say('e24')],
      [prop({
          nt0: { word: 'Mo: Bericht', look: 'paper', x: 0.42, y: 1.44, d: WB.wd, s: 0.38 },
          nt1: { word: 'Di: Rechnung', look: 'paper', x: 1.1, y: 1.46, d: WB.wd, s: 0.38 },
          nt2: { word: 'Mi: Klavier', look: 'wood', x: 1.78, y: 1.43, d: WB.wd, s: 0.38 },
          nt3: { word: 'Do: Post', look: 'wood', x: 0.65, y: 1.12, d: WB.wd, s: 0.38 },
          nt4: { word: 'Fr: Wien?', look: 'wood', x: 1.48, y: 1.12, d: WB.wd, s: 0.38 },
          nsl: { word: '{e:nicht}', look: 'stone', x: 0.08, y: 0.84, d: WB.wd + 0.02, s: 0.46, glow: 1 },
        }),
        { sfx: 'pop' },
        say('e25')],
    ] },
  ];

  /* ---------- Mitspielen ("Der Wochenplan": 10 items on the whiteboard) ---------- */
  const P_IDS = ['pc0', 'pc1', 'pc2', 'pc3', 'pc4', 'psl', 'plant', 'pk'];
  const clean = prop(Object.fromEntries(P_IDS.map((id) => [id, null])));

  // Build one practice item's stage (`cards` in final order including `{ id: 'psl', w: '{e:nicht}', look: 'stone' }`)
  function itemStage(specs) {
    const lay = wbLayout(specs, 1.16, 0.41);
    const slIdx = specs.findIndex((s) => s.id === 'psl');
    const startProps = { ...lay.props };
    if (slIdx >= 0) startProps.psl = { ...startProps.psl, x: 0.06, y: 1.46, glow: 1, d: +(startProps.psl.d + 0.02).toFixed(3) };
    const glowAll = Object.fromEntries(specs.map((s) => [s.id, { glow: 1 }]));
    const shakeL = Object.fromEntries(specs.filter((s) => s.id !== 'psl').map((s, i) => [s.id, { x: +(lay.xs[specs.indexOf(s)] - 0.05).toFixed(3), dur: 0.1 }]));
    const shakeR = Object.fromEntries(specs.filter((s) => s.id !== 'psl').map((s) => [s.id, { x: +(lay.xs[specs.indexOf(s)] + 0.05).toFixed(3), dur: 0.12 }]));
    const shake0 = Object.fromEntries(specs.filter((s) => s.id !== 'psl').map((s) => [s.id, { x: lay.xs[specs.indexOf(s)], dur: 0.1 }]));
    return {
      lay,
      start: [
        clean,
        { place: { huber: HUBER, berger: BERGER, lena: at(-5.5, { show: false }) } },
        { sit: { huber: false, berger: false } }, { dim: 0 }, set({ door: 0 }), cam(CAM_WB, 0.25),
        prop(startProps),
      ],
      right: [
        ...(slIdx >= 0 ? [move({ psl: { x: lay.xs[slIdx], y: 1.16, dur: 0.45 } })] : []),
        { sfx: 'click' }, prop(glowAll), { trig: { huber: 'point' } }, { face: { huber: 'smile', berger: 'smile' } },
      ],
      miss: {
        '*': [
          { sfx: 'slip' }, move(shakeL), { wait: 0.11 }, move(shakeR), { wait: 0.13 }, move(shake0),
        ],
      },
    };
  }

  const p04Base = itemStage([
    { id: 'pc0', w: 'Herr Berger {v:arbeitet}' },
    { id: 'psl', w: '{e:nicht}', look: 'stone' },
    { id: 'pc1', w: 'gern allein', look: 'wood' },
  ]);

  const pStages = {
    p01: itemStage([
      { id: 'pc0', w: 'Die Kaffeemaschine' }, { id: 'pc1', w: '{v:funktioniert}' },
      { id: 'psl', w: '{e:nicht}', look: 'stone' },
    ]),
    p02: itemStage([
      { id: 'pc0', w: 'Lena {v:kommt}' }, { id: 'pc1', w: 'heute' },
      { id: 'psl', w: '{e:nicht}', look: 'stone' }, { id: 'pc2', w: 'ins Büro', look: 'wood' },
    ]),
    p03: itemStage([
      { id: 'pc0', w: 'Ich {v:habe}' }, { id: 'pc1', w: 'den Bericht' },
      { id: 'psl', w: '{e:nicht}', look: 'stone' }, { id: 'pc2', w: '{t:gelesen}' },
    ]),
    p04: {
      start: p04Base.start,
      right: [
        prop({ plant: null }), { dim: 0 }, { sit: { berger: false } }, { place: { huber: HUBER } },
        ...p04Base.right,
        { walk: { berger: -0.78 } }, { trig: { huber: 'wave' } }, { face: { berger: 'laugh', huber: 'smile' } },
      ],
      miss: {
        1: [
          { sfx: 'slip' }, set({ door: 1 }), { wait: 0.2 }, set({ door: 0 }), { sfx: 'creak' },
          { place: { huber: at(2.05, { d: 0.05, left: true }) } }, { sit: { berger: true } }, { dim: 0.22 },
          prop({
            psl: { x: p04Base.lay.xs[2], y: 1.16 },
            pc1: { x: p04Base.lay.xs[1] },
            plant: { thing: 'pflanze', x: -0.68, y: 0, d: 0.1, s: 1.08 },
          }),
          { face: { berger: 'sad' } }, { wait: 0.5 },
        ],
      },
    },
    p05: itemStage([
      { id: 'pc0', w: 'Er {v:hat} ihr' }, { id: 'pc1', w: 'die Datei gestern' },
      { id: 'psl', w: '{e:nicht}', look: 'stone' }, { id: 'pc2', w: '{t:geschickt}' },
    ]),
    p06: itemStage([
      { id: 'pc0', w: 'Jonas {v:konnte}' }, { id: 'pc1', w: 'am Wochenende' },
      { id: 'psl', w: '{e:nicht}', look: 'stone' }, { id: 'pc2', w: 'Klavier', look: 'wood' }, { id: 'pc3', w: '{t:üben}' },
    ]),
    p07: itemStage([
      { id: 'pc0', w: 'Frau Huber {v:hat} sich' },
      { id: 'psl', w: '{e:nicht}', look: 'stone' },
      { id: 'pc1', w: 'um die Post', look: 'wood' }, { id: 'pc2', w: '{t:gekümmert}' },
    ]),
    p08: itemStage([
      { id: 'pc0', w: 'Nein, ich {v:bin}' }, { id: 'pc1', w: 'am Freitag' },
      { id: 'psl', w: '{e:nicht}', look: 'stone' }, { id: 'pc2', w: 'nach Wien', look: 'wood' }, { id: 'pc3', w: '{t:gefahren}' },
    ]),
    p09: itemStage([
      { id: 'pc0', w: 'den Kuchen' }, { id: 'psl', w: '{e:nicht}', look: 'stone' },
      { id: 'pc1', w: 'morgen,' }, { id: 'pc2', w: 'sondern übermorgen' },
    ]),
    p10: itemStage([
      { id: 'pc0', w: 'Lena {v:fährt} am Montag' }, { id: 'psl', w: '{e:nicht}', look: 'stone' },
      { id: 'pc1', w: 'nach Wien,', look: 'wood' }, { id: 'pc2', w: 'sondern nach Berlin', look: 'wood' },
    ]),
  };

  const practice = (T.practice || []).map((p) => { const { lay, ...stage } = pStages[p.src] || {}; return { ...p, stage }; });

  const practiceStage = {
    cast: ['huber', 'berger', 'lena'],
    start: [
      { place: { huber: HUBER, berger: BERGER, lena: at(-5.5, { show: false }) } },
      set({ clock: 1020, page: 0, press: 0, door: 0 }), cam(CAM_WB, 0.1),
      prop(wbBase({
        cupM: { thing: 'tasse', on: 'berger', x: 0.22, y: 0.98, d: 0.05, s: 1.05 },
      })),
    ],
    parts: {
      type: { intro: 'i01', start: [] },
      choice: { start: [] },
      act: { start: [] },
    },
    right: { '*': { who: 'huber', say: ['ok1', 'ok2', 'ok3'] } },
    miss: { '*': { who: 'huber', say: ['r01'] } },
    end: [
      { pop: ['pc0', 'pc1', 'pc2', 'pc3', 'psl'] }, clean,
      set({ clock: 1080, door: 1 }), { dim: 0.15 }, { sfx: 'creak' },
      { place: { lena: at(-2.25, { d: 0.08, left: false, show: true }), berger: at(-1.42, { d: 0.06, left: false }), huber: at(-0.22, { d: 0.05, left: false }) } },
      prop({
        flw: { thing: 'blumen', on: 'lena', x: 0.22, y: 0.98, d: 0.06, s: 1.08 },
        ck: { thing: 'kuchen', on: 'huber', x: 0.24, y: 0.96, d: 0.06, s: 1.05 },
        pk: { pic: 'park', x: WB.x, y: 1.24, d: WB.wd + 0.02, s: 1.15 },
      }),
      { walk: { lena: -0.82 } }, { wait: 0.7 }, set({ door: 0 }),
      { face: { lena: 'laugh', huber: 'laugh', berger: 'smile' } },
      { trig: { lena: 'wave', berger: 'clap' } },
      say('fin'),
    ],
  };

  return { acts, practice, practiceStage };
}

export const STAGING = {
  set: 'redaktion', cast: ['huber', 'berger', 'anton', 'lena'], cases: false, camStart: CAM_WB,
  setStart: { clock: 510, page: 0, press: 0, door: 0 },
  filmStart: [
    { place: { huber: HUBER, berger: BERGER, anton: at(-5.5, { show: false }), lena: at(-5.5, { show: false }) } },
    { prop: wbBase({
      hdr: { word: 'Wochenplan', look: 'paper', x: WB.x, y: 1.56, d: WB.wd, s: 0.48 },
      nsl: { word: '{e:nicht}', look: 'stone', x: WB.x, y: 1.14, d: WB.wd + 0.01, s: 0.5, glow: 1 },
    }) },
  ],
};

const WHO = { 'ERZÄHLER': null, NARRATOR: null, HUBER: 'huber', BERGER: 'berger' };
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
