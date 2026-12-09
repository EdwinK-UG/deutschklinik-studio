// k94 · Der würde-Bus (Konjunktiv II: würde-Form und einfache Formen, B2): shared staging for German & English.
// Set: dorf (world -10 .. 12, cameras kept inside -2.0 .. 4.0). Cast: adler, opa, anton. Host of practice: anton.
// Visual code: lilac for imagined scenes (tone: 'wish', kind: 'wish', {k:…} pills); reality keeps its colours.
// Running picture: the yellow würde-Bus with its {k:würde} plate, and small lilac cars for simple forms.

const say = (id) => ({ say: id }), line = (id, o = {}) => ({ line: { id, ...o } });
const wish = (id, pic) => line(id, { kind: 'wish', pic });
const prop = (o) => ({ prop: o }), move = (o) => ({ move: o }), morph = (o) => ({ morph: o }), set = (o) => ({ set: o });
const sfx = (s) => ({ sfx: s }), wait = (s) => ({ wait: s }), r3 = (v) => Math.round(v * 1000) / 1000;
const cut = (x) => ({ cam: [x, 1, 0.01] });
const at = (x, o = {}) => ({ x, d: 0, left: false, show: true, ...o });
const cues = (...list) => ({ cues: list.flatMap(([w, ...steps]) => steps.flat().map((s) => [w, s])) });

/* ---------- places & heights (dorf world -10 .. 12; cameras -2.0 .. 4.0) ---------- */
const CSQ = -0.8, CBR = 1.6, CMKT = 0.0;
const OPA_SQ = at(-1.85, { d: 0.05 });
const ANTON_SQ = at(-1.15, { d: 0.05 });
const ADLER_SQ = at(0.25, { d: 0.05, left: true });
const SQ_PROPS = {
  stop: { thing: 'haltestelle', x: -2.45, y: 1.0, d: -0.35, s: 1.0 },
  fount: { thing: 'brunnen', x: -0.85, y: 0, d: -0.85, s: 0.95 },
  table: { thing: 'zeitungstisch', x: 0.55, y: 0, d: 0.25, s: 0.95 },
};
const START_SET = { lambHop: 0 };

/* ---------- word layout helper (same real letter widths as k87) ---------- */
const G = { a: .596, b: .646, c: .531, d: .663, e: .572, f: .393, g: .577, h: .68, i: .354, j: .346, k: .632, l: .344, m: 1.016, n: .69, o: .636, p: .658, q: .648, r: .52, s: .513, t: .397, u: .677, v: .567, w: .863, x: .588, y: .562, z: .525, 'ä': .596, 'ö': .636, 'ü': .677, 'ß': .658,
  A: .758, B: .757, C: .715, D: .834, E: .721, F: .671, G: .807, H: .913, I: .446, J: .595, K: .817, L: .686, M: 1.023, N: .839, O: .82, P: .701, Q: .82, R: .797, S: .649, T: .684, U: .833, V: .762, W: 1.126, X: .809, Y: .732, Z: .689, 'Ä': .758, 'Ö': .82, 'Ü': .833, ' ': .254, '.': .328, ',': .328, '?': .548, '!': .376, '…': .942, '–': .6, '✗': .75, '✓': .75 };
export const em = (t) => [...t.replace(/\{[a-z]:([^{}]*)\}/g, '$1')].reduce((n, c) => n + (G[c] ?? 1), 1.2) + 0.36 * (t.match(/\{[a-z]:/g) || []).length;
const SMALL = 54.9, NARROW = 74.4, HALF = 2.15 - 0.13, GAP = 0.08, SLOT = 0.44;
const textOf = (p) => (typeof p === 'string' ? p : p.st || p.word || '');
const widest = (p) => Math.max(...[textOf(p), ...[].concat(p.keep || [])].map(em));
const width = (p, s, z) => (p.slot && !p.keep ? SLOT : Math.max((widest(p) * 12 * s) / z, p.slot ? SLOT : 0));
function layout(parts, cx = CSQ) {
  for (let s = 0.9; s >= 0.72; s = r3(s - 0.01)) {
    const w = parts.map((p) => width(p, s, SMALL)), total = w.reduce((a, b) => a + b, 0) + GAP * (parts.length - 1);
    let x = -total / 2; const xs = w.map((v) => { const c = x + v / 2; x += v + GAP; return c; });
    let lo = Infinity, hi = -Infinity; parts.forEach((p, i) => { const h = width(p, s, NARROW) / 2; lo = Math.min(lo, xs[i] - h); hi = Math.max(hi, xs[i] + h); });
    const off = -(lo + hi) / 2; if (hi - lo <= 2 * HALF) return { s, xs: xs.map((v) => r3(cx + v + off)) };
  }
  throw Error('row too long: ' + parts.map(textOf).join(' | '));
}

const wp = (word, x, y, s = 0.82, o = {}) => ({ word, look: 'paper', x, y, d: 0.45, s, rot: 0, glow: 0, alpha: 1, ...o });
const wd = (word, x, y, s = 0.82, o = {}) => ({ word, look: 'wood', x, y, d: 0.45, s, rot: 0, glow: 0, alpha: 1, ...o });
const slotProp = (x, y, o = {}) => ({ word: '?', look: 'slot', w: 0.42, x, y, d: 0.45, s: 1, alpha: 1, ...o });
const busAt = (x, o = {}) => ({ thing: 'wuerdebus', x, y: 0.65, d: -0.5, s: 0.85, alpha: 1, ...o });
const carAt = (x, o = {}) => ({ thing: 'lilaauto', x, y: 0, d: -0.35, s: 0.82, alpha: 1, ...o });

const square = (extraProps = {}) => [
  { place: { opa: OPA_SQ, anton: ANTON_SQ, adler: ADLER_SQ } }, { sit: { opa: false, anton: false, adler: false } },
  cut(CSQ), set(START_SET), prop({ ...SQ_PROPS, ...extraProps }),
];

export function film(T) {
  const c = T.cue, act = (i, ...beats) => ({ name: T.acts[i], cast: ['adler', 'opa', 'anton'], beats });

  // Act 1 (e05): Opa's paving stones on the square
  const stones = ['Ich', '{k:würde}', '… um die Welt', '{t:segeln}.'];
  const stL = layout(stones, CSQ);

  // Act 2 (e09): three lilac cars with name plates
  const carXs = [CSQ - 1.25, CSQ, CSQ + 1.25];

  // Act 3 (e17): museum vintage plates
  const musL = layout(['flöge', 'sänge', 'hülfe', 'zöge'], CSQ);

  // Act 6 (e23): Eselsbrücke infinitives + lilac cars
  const busInf = layout(['spielen', 'kaufen', 'machen', 'segeln'], CSQ);

  const acts = [
    // 1 · Was wäre, wenn …?: village square, survey, Opa's & Anton's dream bubbles
    act(0,
      [...square({ sign: wp('Dorfzeitung: Was wäre, wenn …?', CSQ + 0.35, 0.25, 0.78) }), say('e01')],
      [{ trig: { adler: 'point' } }, say('d01')],
      [prop({ sign: null }), { face: { opa: 'smile' } }, wish('o01', 'segelboot')],
      [prop({ bframe: { thing: 'bootgeruest', x: ANTON_SQ.x + 0.3, y: 1.95, d: 0.05, s: 0.55, tone: 'wish', bob: 0.03 } }),
        cues(['bauen', move({ bframe: { glow: 1, dur: 0.6 } })]), say('a01')],
      [{ face: { opa: 'laugh' } }, say('o02')],
      [{ bubble: 'pop' }, { pop: ['bframe'] }, { calm: ['opa'] }, say('e02')],
      [say('e03')],
      [say('e04')]),

    // 2 · Der Normalfall: würde + Infinitiv: paving stones + würde-Bus
    act(1,
      [...square({
        p0: wd(stones[0], stL.xs[0], 0.16, stL.s),
        p1: wd(stones[1], stL.xs[1], 0.16, stL.s, { alpha: 0 }),
        p2: wd(stones[2], stL.xs[2], 0.16, stL.s),
        p3: wd(stones[3], stL.xs[3], 0.16, stL.s, { alpha: 0 }),
        bus: busAt(CSQ - 1.5),
        bplate: wp('{k:würde}', CSQ - 1.5, 0.72, 0.78, { d: -0.45 }),
      }),
      cues(
        [c.pos2, move({ bus: { x: stL.xs[1], dur: 0.8 }, bplate: { x: stL.xs[1], dur: 0.8 }, p1: { alpha: 1, glow: 0.8, dur: 0.4 } }), sfx('click')],
        [c.end, move({ bus: { x: stL.xs[3], dur: 0.8 }, bplate: { x: stL.xs[3], dur: 0.8 }, p3: { alpha: 1, glow: 0.8, dur: 0.4 } }), sfx('click')],
      ), say('e05')],
      [prop({ p0: null, p1: null, p2: null, p3: null, bus: null, bplate: null }), say('e06')],
      [{ face: { adler: 'smile' } }, wish('d02', 'nachtzug')],
      [{ bubble: 'pop' }, { calm: ['adler'] },
        cues(['schwimmen', { trig: { opa: 'think' } }, { face: { opa: 'sad' } }]), wish('a02', 'badeanzug')],
      [{ bubble: 'pop' }, { calm: ['opa'] }, say('e07')],
      [say('e08')]),

    // 3 · wäre, hätte, könnte: bus passes, three lilac cars roll in
    act(2,
      [...square({
        bus: busAt(CSQ - 1.6),
        bplate: wp('{k:würde}', CSQ - 1.6, 0.72, 0.78, { d: -0.45 }),
        v0: wp('sein', carXs[0], 0.92, 0.78),
        v1: wp('haben', carXs[1], 0.92, 0.78),
        v2: wp('können', carXs[2], 0.92, 0.78),
      }),
      cues(
        [c.simple, move({ bus: { x: CSQ + 3.2, alpha: 0, dur: 1.0 }, bplate: { x: CSQ + 3.2, alpha: 0, dur: 1.0 } }),
          prop({
            c0: carAt(carXs[0], { alpha: 0 }), c1: carAt(carXs[1], { alpha: 0 }), c2: carAt(carXs[2], { alpha: 0 }),
            cp0: wp('{k:wäre}', carXs[0], 0.22, 0.78, { alpha: 0 }),
            cp1: wp('{k:hätte}', carXs[1], 0.22, 0.78, { alpha: 0 }),
            cp2: wp('{k:könnte}', carXs[2], 0.22, 0.78, { alpha: 0 }),
          }),
          move({
            c0: { alpha: 1, dur: 0.5 }, c1: { alpha: 1, dur: 0.5 }, c2: { alpha: 1, dur: 0.5 },
            cp0: { alpha: 1, dur: 0.5 }, cp1: { alpha: 1, dur: 0.5 }, cp2: { alpha: 1, dur: 0.5 },
            v0: { y: 0.52, alpha: 0, dur: 0.6 }, v1: { y: 0.52, alpha: 0, dur: 0.6 }, v2: { y: 0.52, alpha: 0, dur: 0.6 },
          }), sfx('pop')],
      ), say('e09')],
      [prop({ bus: null, bplate: null, v0: null, v1: null, v2: null }), say('e10')],
      [prop({ c0: null, c1: null, c2: null, cp0: null, cp1: null, cp2: null }), say('e11')],
      [say('e12')]),

    // 4 · So entsteht die einfache Form: typewriter morph, regular verb -> bus, museum case
    act(3,
      [...square({ tw: wp('kam', 0.45, 1.02, 0.85) }),
        cues([c.umlaut, morph({ tw: { to: '{k:käme}', fx: 'grow' } }), sfx('click')]), say('e13')],
      [prop({ tw: null }), say('e14')],
      [prop({ tw: wp('machte', 0.45, 1.02, 0.82), bus: busAt(CSQ - 1.3), bplate: wp('{k:würde}', CSQ - 1.3, 0.72, 0.78, { d: -0.45 }) }),
        cues([c.whyBus, sfx('pop'), morph({ tw: { to: 'machen', fx: 'flip' } }), move({ tw: { x: CSQ - 0.35, y: 0.72, arc: 0.35, dur: 0.8 } })]), say('e15')],
      [prop({ tw: null, bus: null, bplate: null }), { trig: { anton: 'point' } }, say('a03')],
      [{ face: { opa: 'smile' } }, say('o03')],
      [{ calm: ['opa'] }, say('e16')],
      [prop({
        vit: { thing: 'vitrine', x: CSQ, y: 0.7, d: -0.45, s: 1.05 },
        mc0: carAt(CSQ - 0.35, { y: 0.56, d: -0.44, s: 0.45, alpha: 0.6 }),
        mc1: carAt(CSQ + 0.35, { y: 0.56, d: -0.44, s: 0.45, alpha: 0.6 }),
        m0: wp('flöge', musL.xs[0], 0.25, musL.s), m1: wp('sänge', musL.xs[1], 0.25, musL.s),
        m2: wp('hülfe', musL.xs[2], 0.25, musL.s), m3: wp('zöge', musL.xs[3], 0.25, musL.s),
        lupe: { thing: 'lupe', on: 'adler', x: 0.24, y: 1.15, d: 0.05, s: 1.2 },
      }), say('e17')]),

    // 5 · Passiv: würde + Partizip II (camera at bridge 1.6)
    act(4,
      [{ place: { adler: at(0.65), anton: at(2.45, { left: true }), opa: at(0.05) } }, { sit: { adler: false, anton: false, opa: false } },
        cut(CBR), set(START_SET), prop({
          fence: { thing: 'bauzaun', x: 1.55, y: 0, d: 0.2, s: 0.95 },
          bsign: wp('Baustelle – Geld fehlt', 1.55, 0.22, 0.78),
          plk: { thing: 'brett', x: 2.35, y: 0.12, d: 0.3, s: 0.9 },
        }),
        cues(['gebaut', prop({ bwish: { pic: 'bruecke', x: 1.55, y: 1.55, d: 0.1, s: 0.78, tone: 'wish', bob: 0.02 },
          flt: { thing: 'brett', x: 0.85, y: 1.35, d: 0.15, s: 0.8, tone: 'wish' } }),
          move({ flt: { x: 1.55, y: 1.48, arc: 0.25, dur: 0.9 } }), sfx('pop')]), say('d03')],
      [{ pop: ['bwish', 'flt'] }, say('e18')],
      [say('e19')],
      [prop({ bsign: null }), wish('a04', 'baenke')]),

    // 6 · Tipps & typische Fehler: lilac car overtakes bus; headline morph stamp
    act(5,
      [...square({
        bus: busAt(CSQ - 1.5), bplate: wp('{k:würde}', CSQ - 1.5, 0.72, 0.78, { d: -0.45 }),
        car: carAt(CSQ - 2.3, { alpha: 0 }), cplate: wp('{k:hätte}', CSQ - 2.3, 0.28, 0.8, { alpha: 0 }),
      }), { trig: { opa: 'think' } },
        cues(['haben würde', move({ bus: { x: CSQ - 0.5, dur: 0.8 }, bplate: { x: CSQ - 0.5, dur: 0.8 } })]), say('o04')],
      [cues([c.ownCar, move({ car: { x: CSQ + 0.55, alpha: 1, dur: 0.6 }, cplate: { x: CSQ + 0.55, alpha: 1, dur: 0.6 } }), sfx('pop')]), say('e20')],
      [prop({ bus: null, bplate: null, car: null, cplate: null }), say('a05')],
      [say('e21')],
      [prop({ head: wp('Die Brücke würde schneller bauen', CSQ + 0.1, 0.35, 0.76) }),
        cues([c.participle, morph({ head: { to: 'Die Brücke {k:würde} schneller {t:gebaut}.', fx: 'stamp', stamp: '✗' } }), sfx('click')]), say('e22')]),

    // 7 · Eselsbrücke: bus fills with infinitives, lilac cars drive off, "machte" hops into bus
    act(6,
      [...square({
        bus: busAt(CSQ - 0.3), bplate: wp('{k:würde}', CSQ - 0.3, 0.72, 0.78, { d: -0.45 }),
        i0: wp('spielen', busInf.xs[0], 0.2, busInf.s, { alpha: 0 }),
        i1: wp('kaufen', busInf.xs[1], 0.2, busInf.s, { alpha: 0 }),
        i2: wp('machen', busInf.xs[2], 0.2, busInf.s, { alpha: 0 }),
        i3: wp('segeln', busInf.xs[3], 0.2, busInf.s, { alpha: 0 }),
        c0: carAt(CSQ + 0.8), cp0: wp('{k:wäre}', CSQ + 0.8, 0.25, 0.76, { alpha: 0 }),
      }),
      cues(
        [c.bus, move({ i0: { alpha: 1, dur: 0.4 }, i1: { alpha: 1, dur: 0.4 }, i2: { alpha: 1, dur: 0.4 }, i3: { alpha: 1, dur: 0.4 } }), sfx('pop')],
        [c.carOwn, move({ c0: { x: CSQ + 2.4, alpha: 0, dur: 0.8 } }), sfx('roll')],
        [c.past, move({ i2: { y: 1.05, arc: 0.3, dur: 0.7, glow: 1 } }), sfx('click')],
      ), say('e23')]),

    // 8 · Zusammenfassung: bus arrives, Opa & Anton walk to its door, Adler waves
    act(7,
      [...square({ bus: busAt(CSQ - 2.6), bplate: wp('{k:würde}', CSQ - 2.6, 0.72, 0.78, { d: -0.45 }) }),
        move({ bus: { x: CSQ - 0.35, dur: 1.4 }, bplate: { x: CSQ - 0.35, dur: 1.4 } }),
        cues([c.summary, { walk: { opa: CSQ - 0.85, anton: CSQ - 0.1 } }, { trig: { adler: 'wave' } }]), say('e24')]),

    // 9 · Bonus-Tipp: market stall with pretzel
    act(8,
      [{ place: { adler: at(-0.4), opa: at(-1.6), anton: at(0.9, { left: true }) } }, { sit: { adler: false, opa: false, anton: false } },
        cut(CMKT), set(START_SET), prop({
          stall: { thing: 'klapptisch', x: 0.25, y: 0, d: 0.15, s: 1.0 },
          prpic: { pic: 'brezel', x: 0.35, y: 1.48, d: 0.1, s: 0.65 },
        }), { trig: { adler: 'point' } }, say('e25')]),

    // 10 · So übst du weiter: Anton's dream boat frame + empty slots
    act(9,
      [...square(), say('e26')],
      [prop({
        frame: { thing: 'bootgeruest', x: CSQ + 0.1, y: 1.42, d: 0.05, s: 0.78, tone: 'wish', bob: 0.02 },
        s0: slotProp(CSQ - 0.75, 0.35), s1: slotProp(CSQ, 0.35), s2: slotProp(CSQ + 0.75, 0.35),
      }), sfx('pop'), say('e27')]),
  ];

  /* ---------- practice: "Das Traumboot" ----------
     A big bootgeruest (tone: 'wish') floats above the square. Each right answer adds a piece of the boat (planks, mast,
     sail, flag, glow, etc.) and Opa cheers. Wrong: a plank wobbles and splashes into the fountain, then clears.
     p08 (act): right floats planks in; wrong 1 (bauen) hobel works by itself; wrong 2 (wurde gebaut) sepia calendar. */
  const BX = CSQ + 0.15, BY = 1.48, BS = 0.8;
  const BOAT_BASE = { bframe: { thing: 'bootgeruest', x: BX, y: BY, d: -0.1, s: BS, tone: 'wish' } };
  const BOAT_PIECES = [
    { bplanks: { thing: 'bootplanken', x: BX, y: BY, d: -0.09, s: BS, tone: 'wish' } },
    { bmast: { thing: 'bootmast', x: BX, y: BY, d: -0.08, s: BS, tone: 'wish' } },
    { bsail: { thing: 'bootsegel', x: BX, y: BY, d: -0.07, s: BS, tone: 'wish' } },
    { bflag: { thing: 'bootflagge', x: BX, y: BY, d: -0.06, s: BS, tone: 'wish' } },
  ];
  const CLEAR_TEMP = prop({ pslot: null, pans: null, badp: null, flt: null, selfh: null, cal: null });
  const practice = T.practice.map((p, idx) => {
    // Accumulate completed boat pieces based on item index
    const built = {};
    if (idx >= 2) Object.assign(built, BOAT_PIECES[0]);
    if (idx >= 5) Object.assign(built, BOAT_PIECES[1]);
    if (idx >= 7) Object.assign(built, BOAT_PIECES[2]);
    if (idx >= 9) Object.assign(built, BOAT_PIECES[3]);

    const start = [CLEAR_TEMP, prop({ ...BOAT_BASE, ...built, pslot: slotProp(CSQ + 0.15, 0.32) })];

    const addPiece = idx === 1 ? BOAT_PIECES[0] : idx === 4 ? BOAT_PIECES[1] : idx === 6 ? BOAT_PIECES[2] : idx === 8 ? BOAT_PIECES[3] : {};
    const right = p.src === 'p08'
      ? [prop({ pslot: null, flt: { thing: 'brett', x: CSQ - 1.1, y: 1.25, d: 0.1, s: 0.75, tone: 'wish' } }),
          move({ flt: { x: BX, y: BY - 0.1, arc: 0.25, dur: 0.7 } }), wait(0.75), { pop: ['flt'] },
          prop({ ...BOAT_PIECES[0], ...BOAT_PIECES[1], ...BOAT_PIECES[2] }), sfx('click'), { trig: { opa: 'cheer' } }, wait(0.6), CLEAR_TEMP]
      : [prop({ pslot: null, ...addPiece }), sfx('pop'), { trig: { opa: 'cheer' } }, wait(0.7), CLEAR_TEMP];

    const splash = [sfx('slip'), prop({ badp: { thing: 'brett', x: BX, y: 1.25, d: 0.2, s: 0.65, rot: 0.2 } }),
      move({ badp: { x: -0.85, y: 0.38, rot: 1.2, arc: 0.2, dur: 0.65 } }), wait(0.7), sfx('splash'), prop({ badp: null }), wait(0.25)];

    const miss = p.src === 'p08'
      ? {
          1: [sfx('slip'), prop({ selfh: { thing: 'hobel', x: BX - 0.35, y: BY - 0.1, d: 0.15, s: 1.2 } }),
              move({ selfh: { x: BX + 0.35, rot: 0.25, dur: 0.45 } }), wait(0.5),
              move({ selfh: { x: BX - 0.35, rot: -0.25, dur: 0.45 } }), wait(0.5), { trig: { anton: 'think' } }, prop({ selfh: null })],
          2: [sfx('slip'), prop({ cal: { thing: 'kalender', x: BX, y: BY, d: 0.15, s: 1.2, tone: 'sepia' } }),
              move({ cal: { rot: -0.35, dur: 0.5 } }), wait(0.7), prop({ cal: null })],
          '*': splash,
        }
      : { '*': splash };

    return { ...p, stage: { start, right, miss } };
  });

  const practiceStage = {
    cast: ['adler', 'opa', 'anton'],
    ask: { who: 'anton', frame: ['adler', 'opa', 'anton'] },
    start: [...square({ ...BOAT_BASE }), say('i01')],
    right: { '*': { laugh: ['opa', 'anton'], say: ['ok1', 'ok2', 'ok3'], hold: 0.8 } },
    miss: { '*': { who: 'anton', say: [] } },
    afterMiss: 1.8,
    end: [CLEAR_TEMP, prop({ ...BOAT_BASE, ...BOAT_PIECES[0], ...BOAT_PIECES[1], ...BOAT_PIECES[2], ...BOAT_PIECES[3] }),
      { tint: { tone: 'wish', to: 0.38, dur: 0.8 } },
      { trig: { opa: 'wave', anton: 'cheer', adler: 'point' } }, say('fin')],
  };

  return { acts, practice, practiceStage };
}

export const STAGING = {
  set: 'dorf', cast: ['adler', 'opa', 'anton'], cases: false, camStart: CSQ, setStart: START_SET,
  filmStart: [{ place: { opa: OPA_SQ, anton: ANTON_SQ, adler: ADLER_SQ } }, prop({ ...SQ_PROPS, sign: wp('Dorfzeitung: Was wäre, wenn …?', CSQ + 0.35, 0.25, 0.78) })],
};

/* ---------- the reviewed script's lines ---------- */
const WHO = { 'ERZÄHLER': null, ADLER: 'adler', OPA: 'opa', ANTON: 'anton' };
export function readScript(md, narrator = 'elisa') {
  const out = {};
  const add = (id, who, text) => {
    if (!(who in WHO)) throw Error('unknown speaker ' + who);
    const [t, gloss] = text.split(/\s*‖\s*[a-z]{2}:\s*/);
    out[id] = { who: WHO[who] || narrator, text: t.trim().replace(/\s*✗$/, ''), ...(gloss ? { gloss: gloss.trim().replace(/\s*✗$/, '') } : {}) };
  };
  for (const raw of md.split('\n')) {
    const m = /^([a-z]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.+)$/.exec(raw.trim()); if (m) { add(m[1], m[2], m[3]); continue; }
    for (const r of raw.matchAll(/→ (r\d\d[a-z]?) ([A-ZÄÖÜ]+): ([^|→]+?)(?=\s*(?:\||→ r\d|$))/g)) add(r[1], r[2], r[3]);
  }
  return out;
}

/* ---------- each version's words ---------- */
export function textPack(md, lang) {
  const en = lang === 'en', t = (de, eng) => (en ? eng : de), both = (de, eng) => (en ? `${de} · ${eng}` : de);
  const lines = readScript(md, en ? 'narrator' : 'elisa');
  const extra = {
    i01: { who: 'anton', text: 'Auf geht\'s, Sepp! Hilfst du uns beim Traumboot?', gloss: 'Let\'s go, Sepp! Will you help us build the dream boat?' },
    ok1: { who: 'anton', text: 'Das sitzt.', gloss: 'That fits snugly.' },
    ok2: { who: 'opa', text: 'Wunderbar.', gloss: 'Wonderful.' },
    ok3: { who: 'adler', text: 'Genau richtig.', gloss: 'Just right.' },
    fin: { who: 'anton', text: 'Das Traumboot ist fertig. Danke fürs Mitspielen.', gloss: 'The dream boat is ready. Thanks for playing along.' },
  };
  for (const [id, l] of Object.entries(extra)) lines[id] = en ? l : { who: l.who, text: l.text };

  const strips = {
    segeln: [['Ich', 'n', 'sub'], ['würde', 'v', 'verb'], ['mit einem Segelboot …', 'x', 'mid'], ['segeln.', 't', 'end']],
  };
  const row = (at, ...c) => ({ c, ...(at ? { at } : {}) }), rows = (...list) => ({ rows: list });
  const chip = (text, at) => ({ t: text, ...(at ? { at } : {}) }), chips = (...list) => ({ chips: list });
  const stamp = (wrong, right, toAt, at) => ({ morph: [{ t: wrong, ...(at ? { at } : {}), to: right, toAt, fx: 'stamp', stamp: '✗' }] });

  const boards = {
    e03: { title: 'Konjunktiv II', items: [chips(
      chip(both('Träume', 'dreams'), t('Träume', 'dreams')),
      chip(both('Was wäre, wenn …?', 'What if …?'), t('Gedankenspiele', 'what if')),
      chip(both('höflich', 'polite'), t('höflich', 'polite')),
    )] },
    e04: { items: [rows(
      row(null, 'Opa', 'Ich {k:würde} … {t:segeln}.'),
      row(null, 'Anton', 'Ich {k:hätte} Zeit.'),
      row(t('Warum', 'Why'), '?', t('Warum zwei verschiedene Formen?', 'Why two different forms here?')),
    )] },
    e05: { items: [{ strip: 'segeln', steps: [
      { at: t('Position 2', 'position two'), mark: 'verb', label: 'Position 2' },
      { at: t('ganz am Ende', 'very end'), mark: 'end', label: both('Ende', 'end') },
      { at: t('Klammer', 'bracket'), clamp: true },
    ] }] },
    e06: { items: [
      chips(chip(both('{k:würde} = Konjunktiv II von werden', 'of werden'), 'werden')),
      chips(chip('ich {k:würde} · du {k:würdest} · er/sie/es {k:würde} · wir {k:würden} · ihr {k:würdet}', t('Formen', 'forms'))),
    ] },
    e08: { items: [
      chips(chip('Wenn ich ein Jahr frei {k:hätte}, {k:würde} ich {t:segeln}.')),
      chips(chip(both('beide Teile: Konjunktiv II', 'both parts'), t('Beide Teile', 'Both parts')), chip('Komma – Verb', t('Komma', 'comma'))),
    ] },
    e09: { title: 'Konjunktiv II', items: [chips(chip(both('die einfache Form', 'the simple form'), t('kurzes Wort', 'short word')))] },
    e10: { items: [rows(
      row(t('sein und haben', 'sein and haben'), 'sein / haben', '{k:wäre} · {k:hätte}'),
      row(t('Modalverben', 'modal verbs'), 'Modalverben', '{k:könnte} · {k:müsste} · {k:dürfte}'),
      row('wollen', 'wollen / sollen', '{k:wollte} · {k:sollte} (' + both('wie Präteritum', 'like past') + ')'),
    )] },
    e11: { items: [rows(
      row(t('umständlich', 'clumsy'), '✗', 'wir würden mehr Platz haben (' + both('umständlich', 'clumsy') + ')'),
      row(t('Wir hätten', 'we\'d have'), '✓', 'Wir {k:hätten} mehr Platz.'),
      row('mitkommen', '✓', 'Du {k:könntest} mitkommen. · Ich {k:wäre} gern am Meer.'),
      row('gerne', 'Info', 'Ich {k:würde} gerne am Meer sein.'),
    )] },
    e12: { items: [rows(
      row(t('Antwort', 'answer'), 'Ich {k:hätte} Zeit.', both('haben → eigene Form', 'its own form')),
      row(t('das e', 'the e'), 'wäre', 'du {k:wär(e)st} · ihr {k:wär(e)t}'),
    )] },
    e13: { items: [{ morph: [{ t: 'kam', to: '{k:käme}', toAt: t('Umlaut', 'umlaut'), fx: 'grow' }] }] },
    e14: { title: t('So entsteht die einfache Form', 'How the simple form is made'), items: [rows(
      row(null, 'Infinitiv', 'Präteritum', 'Konjunktiv II'),
      row('war', 'sein', 'war', '{k:wäre}'),
      row('hatte', 'haben', 'hatte', '{k:hätte}'),
      row('ging', 'gehen', 'ging', '{k:ginge}'),
    ), chips(chip('-e · -est · -e · -en · -et · -en', t('Endungen', 'endings')))] },
    e15: { title: t('Regelmäßige Verben: gleich wie Präteritum', 'Regular verbs: same as the past'), items: [
      { morph: [{ t: 'machte', to: 'machte', toAt: t('regelmäßigen', 'regular'), twin: '= Präteritum', twinAt: t('Präteritum', 'the past'), fx: 'flip' }] },
      chips(chip('→ Ich {k:würde} das {t:machen}.', t('Darum', 'That\'s why'))),
    ] },
    e16: { items: [
      chips(chip('gehen → {k:ginge} · kommen → {k:käme} · finden → {k:fände} · brauchen → {k:bräuchte} · bleiben → {k:bliebe}', 'ginge')),
      chips(chip('es gibt → {k:gäbe} · wissen → {k:wüsste} (' + both('fast immer kurz', 'almost always short') + ')', 'es gibt')),
    ] },
    e17: { items: [chips(chip('flöge → {k:würde} fliegen · sänge → {k:würde} singen · hülfe → {k:würde} helfen', t('Selbst sagst du', 'yourself')))] },
    e18: { title: t('Passiv im Konjunktiv II', 'Passive in Konjunktiv II'), items: [chips(chip('Passiv: {k:würde} + {t:Partizip II}', t('Passiv', 'passive')))] },
    e19: { items: [rows(
      row(t('Aktiv', 'active'), 'Aktiv', 'Die Gemeinde {k:würde} die Brücke {t:bauen}.'),
      row(t('Passiv', 'passive'), 'Passiv', 'Die Brücke {k:würde} {t:gebaut}.'),
      row(t('längere Form', 'longer form'), 'auch', 'Die Brücke {k:würde} schneller {t:gebaut werden}.'),
    )] },
    e20: { items: [stamp('✗ Wenn ich ein Boot {e:haben würde} …', '✓ Wenn ich ein Boot {k:hätte} …', t('eigenes Auto', 'own car'))] },
    e21: { items: [stamp('✗ … würde ich schneller {e:kommen an}', '✓ … {k:würde} ich schneller {t:ankommen}', t('trennbares', 'separable'))] },
    e22: { items: [stamp('✗ Die Brücke würde schneller {e:bauen}.', '✓ Die Brücke {k:würde} schneller {t:gebaut}.', t('Partizip', 'participle'))] },
    e23: { items: [rows(
      row(t('Bus', 'würde bus'), 'Bus', both('Der würde-Bus nimmt fast alle mit.', 'Takes almost everyone')),
      row(t('eigenen Auto', 'own car'), 'Auto', 'sein · haben · Modalverben: {k:wäre}, {k:hätte}, {k:könnte}'),
      row(t('Präteritum', 'the past'), 'Tipp', both('sieht aus wie Präteritum? → Bus!', 'Looks like past? → Bus!')),
    )] },
    e24: { title: t('Zusammenfassung', 'Summary'), items: [rows(
      row(t('Erstens', 'One'), '1', 'Normalfall: {k:würde} … {t:Infinitiv} – Klammer'),
      row(t('Zweitens', 'Two'), '2', 'sein, haben, Modalverben: {k:wäre} · {k:hätte} · {k:könnte}'),
      row(t('Drittens', 'Three'), '3', 'Präteritum + e + Umlaut · regelmäßig → {k:würde}'),
      row(t('viertens', 'four'), '4', 'Passiv: {k:würde} … {t:Partizip II}'),
    )] },
    e25: { title: t('Bonus-Tipp: mögen → möchte', 'Bonus tip: mögen → möchte'), items: [
      { morph: [{ t: 'mögen → mochte', to: '{k:möchte}', toAt: t('Umlaut', 'umlaut'), fx: 'grow' }] },
      chips(chip(both('Ich {k:möchte} eine Brezel, bitte.', 'I\'d like a pretzel.'), 'Brezel')),
    ] },
    e26: { title: t('So übst du weiter', 'Keep practising'), items: [chips(chip('Üben · Neu', 'Üben'), chip('Sprechen', 'Sprechen'))] },
    e27: { title: t('So übst du weiter', 'Keep practising'), items: [chips(chip('▶ ' + t('Mitspielen', 'Play along'), t('Mitspielen', 'Play along')), chip('Üben · Neu'), chip('Sprechen'))] },
  };

  // Both p02 and p09 are main clauses with conjugated verb in pos 2 (würde) AND second verb part at end (segeln / gebaut)
  const roles = { p02: ['n', 'v', 'x', 'x', 't'], p09: ['x', 'v', 'n', 'x', 't'] };
  const seats = { p02: ['1', '2', '', '', ''], p09: ['1', '2', '', '', ''] };

  const practice = md.split('\n').filter((l) => /^p\d\d /.test(l)).map((raw) => {
    const m = /^(p\d\d) \(([^)]+)\) (.*?) → Antwort: (.*?)(?: \(auch richtig: (.*?)\))? \|/.exec(raw);
    if (!m) throw Error('cannot parse practice: ' + raw.slice(0, 60));
    const [, src, form, cue, answer, other] = m, ids = [`r${src.slice(1)}`];
    if (lines[ids[0] + 'b']) ids.push(ids[0] + 'b');
    const common = { src, react: ids };
    const explanation = en && lines[ids[0] + 'b'] ? lines[ids[0] + 'b'].text : lines[ids[0]].text;
    if (form.includes('choice:')) {
      const options = form.split('choice: ')[1].split(' / '), right = options.indexOf(answer);
      if (right < 0) throw Error('missing choice ' + src);
      return { ...common, part: form.startsWith('act') ? 'act' : 'choice', kind: 'choice', cue, q: cue.includes('___') ? cue : cue + ' ___', options, right, why: Object.fromEntries(options.map((_, i) => [i, explanation])) };
    }
    if (form.startsWith('order:')) {
      const tiles = form.slice(7).split(' · ');
      const okList = [answer, ...(other ? other.split(' · ') : [])].map((x) => x.replace(/[.!?]$/, ''));
      return { ...common, part: 'order', kind: 'order', cue, tiles, roles: roles[src], seats: seats[src], first: 0, ok: okList, end: answer.slice(-1), why: Object.fromEntries(['first', 'mid', 't_end', 'v_1', 'v_2'].map((k) => [k, explanation])) };
    }
    const hasEnd = /[.!?]$/.test(answer);
    const okList = [answer, ...(other ? other.split(' · ') : [])].map((x) => x.replace(/[.!?]$/, ''));
    return { ...common, part: 'type', kind: 'type', cue, ok: okList, end: hasEnd ? answer.slice(-1) : '', hint: explanation, why: { type: explanation } };
  });

  const acts = [...md.matchAll(/^## \d+ · (.+)$/gm)].map((m) => m[1]);
  const cue = {
    pos2: t('Position 2', 'position two'),
    end: t('ganz am Ende', 'very end'),
    simple: t('kurzes Wort', 'short word'),
    umlaut: t('Umlaut', 'umlaut'),
    whyBus: t('Darum', 'That\'s why'),
    ownCar: t('eigenes Auto', 'own car'),
    carOwn: t('eigenen Auto', 'own car'),
    participle: t('Partizip', 'participle'),
    bus: t('Bus', 'würde bus'),
    past: t('Präteritum', 'the past'),
    summary: t('Erstens', 'One'),
  };
  return { lines, strips, boards, practice, acts, cue };
}
