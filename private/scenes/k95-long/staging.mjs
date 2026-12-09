// k95 · Das Dorffest im Kleinen (Konjunktiv II in der Vergangenheit, B2): shared staging for German & English.
// Set: keller (world -13.5 .. 12, allowed cameras -5.5 .. 4.0). Cast: berger, huber. Host of practice: berger.
// Visual code: lilac what-if copies over the miniature meadow (tone: 'wish'); dark-blue loco (lokblau = hätte) and
// green loco (lokgruen = wäre) on the model railway shelf above people at d = 0.9.
import { TRACK, MODEL } from '../../../grammatik/buehne/sets/keller.js';

const say = (id) => ({ say: id }), prop = (o) => ({ prop: o }), move = (o) => ({ move: o }), morph = (o) => ({ morph: o }), set = (o) => ({ set: o });
const sfx = (s) => ({ sfx: s }), wait = (s) => ({ wait: s }), r3 = (v) => Math.round(v * 1000) / 1000;
const cut = (x) => ({ cam: [x, 1, 0.01] });
const at = (x, o = {}) => ({ x, d: 0.9, left: false, show: true, ...o });
const cues = (...list) => ({ cues: list.flatMap(([w, ...steps]) => steps.flat().map((s) => [w, s])) });

/* ---------- places & rail heights (exact bahnhof geometry) ---------- */
const FOOT = (d) => (d < 0 ? (-d / 2.6) * 1.05 : -d * 0.55), K = (d) => (d < 0 ? 1 + d * 0.06 : 1);
const yAt = (u, d) => r3((u - FOOT(d)) / K(d));
const CT = 1.2, CP = -2.6;                                      // cameras: model shelf middle, control panel
const BERGER_T = at(CT - 0.8), HUBER_T = at(CT + 0.75, { left: true });
const BERGER_P = at(-3.1), HUBER_P = at(-1.95, { left: true });
const TD = TRACK.d, FRONT = yAt(TRACK.u, TD), UP = yAt(TRACK.upper, TD), RAIL = yAt(1.53, TD);
const START_SET = { door: 0, wet: 1, glow: 0, rain: 1 };

/* ---------- word layout helper (same real letter widths as k87) ---------- */
const G = { a: .596, b: .646, c: .531, d: .663, e: .572, f: .393, g: .577, h: .68, i: .354, j: .346, k: .632, l: .344, m: 1.016, n: .69, o: .636, p: .658, q: .648, r: .52, s: .513, t: .397, u: .677, v: .567, w: .863, x: .588, y: .562, z: .525, 'ä': .596, 'ö': .636, 'ü': .677, 'ß': .658,
  A: .758, B: .757, C: .715, D: .834, E: .721, F: .671, G: .807, H: .913, I: .446, J: .595, K: .817, L: .686, M: 1.023, N: .839, O: .82, P: .701, Q: .82, R: .797, S: .649, T: .684, U: .833, V: .762, W: 1.126, X: .809, Y: .732, Z: .689, 'Ä': .758, 'Ö': .82, 'Ü': .833, ' ': .254, '.': .328, ',': .328, '?': .548, '!': .376, '…': .942, '–': .6, '✗': .75, '✓': .75 };
export const em = (t) => [...t.replace(/\{[a-z]:([^{}]*)\}/g, '$1')].reduce((n, c) => n + (G[c] ?? 1), 1.2) + 0.36 * (t.match(/\{[a-z]:/g) || []).length;
const SMALL = 54.9, NARROW = 74.4, HALF = 2.15 - 0.13, GAP = 0.07, SLOT = 0.44;
const textOf = (p) => (typeof p === 'string' ? p : p.st || p.word || '');
const widest = (p) => Math.max(...[textOf(p), ...[].concat(p.keep || [])].map(em));
const width = (p, s, z) => (p.slot && !p.keep ? SLOT : Math.max((widest(p) * 12 * s) / z, p.slot ? SLOT : 0));
function layout(parts, cx = CT) {
  for (let s = 0.92; s >= 0.72; s = r3(s - 0.01)) {
    const w = parts.map((p) => width(p, s, SMALL)), total = w.reduce((a, b) => a + b, 0) + GAP * (parts.length - 1);
    let x = -total / 2; const xs = w.map((v) => { const c = x + v / 2; x += v + GAP; return c; });
    let lo = Infinity, hi = -Infinity; parts.forEach((p, i) => { const h = width(p, s, NARROW) / 2; lo = Math.min(lo, xs[i] - h); hi = Math.max(hi, xs[i] + h); });
    const off = -(lo + hi) / 2; if (hi - lo <= 2 * HALF) return { s, xs: xs.map((v) => r3(cx + v + off)) };
  }
  throw Error('row too long: ' + parts.map(textOf).join(' | '));
}

const wp = (word, x, y = FRONT, s = 0.82, o = {}) => ({ word, look: 'paper', x, y, d: TD + 0.02, s, rot: 0, glow: 0, alpha: 1, ...o });
const wd = (word, x, y = FRONT, s = 0.82, o = {}) => ({ word, look: 'wood', x, y, d: TD + 0.01, s, rot: 0, glow: 0, alpha: 1, ...o });
const slotProp = (x, y = FRONT, o = {}) => ({ word: '?', look: 'slot', w: 0.42, x, y, d: TD + 0.01, s: 1, alpha: 1, ...o });
const loco = (kind, x, y = RAIL, o = {}) => ({ thing: kind, x, y, d: TD + 0.005, s: 1.45, alpha: 1, ...o });

const shelf = (extraSet = {}, extraProps = {}) => [
  { place: { berger: BERGER_T, huber: HUBER_T } }, { sit: { berger: false, huber: false } },
  cut(CT), set({ ...START_SET, ...extraSet }), ...(Object.keys(extraProps).length ? [prop(extraProps)] : []),
];

export function film(T) {
  const c = T.cue, act = (i, ...beats) => ({ name: T.acts[i], cast: ['berger', 'huber'], beats });

  const acts = [
    // 1 · Das Dorffest im Kleinen: Huber comes down cellar stairs, lever shows what-if copies
    act(0,
      [{ place: { berger: BERGER_P, huber: at(-5.0, { d: 0.4 }) } }, { sit: { berger: false, huber: false } },
        cut(CP), set(START_SET),
        cues([0.3, sfx('creak'), set({ door: { to: 1, dur: 0.7 } })], [0.9, { walk: { huber: -2.0 } }]), say('e01')],
      [set({ door: { to: 0, dur: 0.5 } }), { turn: { huber: true } }, { face: { berger: 'sad' } }, say('b01')],
      [...shelf(), { trig: { berger: 'pull' } }, sfx('click'),
        cues(['aufgebaut', prop({ w1: { pic: 'dorffest', x: CT + 0.1, y: yAt(2.05, TD), d: TD + 0.03, s: 0.78, tone: 'wish', bob: 0.02 } }), sfx('pop')]), say('h01')],
      [move({ w1: { alpha: 0, dur: 0.4 } }), prop({ aus: wp('Ausfall', CT - 1.1, FRONT, 0.78) }),
        cues(['gefahren', { trig: { berger: 'pull' } }, sfx('click'), prop({ w1: null, w2: { pic: 'band', x: CT + 0.15, y: yAt(2.05, TD), d: TD + 0.03, s: 0.78, tone: 'wish', bob: 0.02 } })]), say('b02')],
      [prop({ aus: null }), move({ w2: { alpha: 0, dur: 0.4 } }), { calm: ['berger'] }, say('e02')],
      [prop({ w2: null }), say('e03')],
      [say('e04')]),

    // 2 · Drei Vergangenheiten, eine Form: three trains one after another morph into ich hätte gekocht
    act(1,
      [...shelf({}, { tr: wd('ich kochte', CT - 0.4, FRONT, 0.84) }),
        cues(
          ['habe gekocht', morph({ tr: { to: 'ich habe gekocht', fx: 'flip' } }), sfx('tick')],
          ['hatte gekocht', morph({ tr: { to: 'ich hatte gekocht', fx: 'flip' } }), sfx('tick')],
        ), say('e05')],
      [cues([c.oneForm, morph({ tr: { to: 'ich {k:hätte} {t:gekocht}', fx: 'flip' } }), move({ tr: { x: CT + 0.1, glow: 1, dur: 0.6 } }), sfx('click')]), say('e06')],
      [prop({ tr: null }), say('e07')],
      [{ trig: { berger: 'pull' } }, sfx('click'),
        prop({ wc: { pic: 'kuchenstand', x: CT + 0.1, y: yAt(2.05, TD), d: TD + 0.03, s: 0.78, tone: 'wish', bob: 0.02 } }), say('h02')],
      [move({ wc: { alpha: 0, dur: 0.4 } }), say('e08')]),

    // 3 · hätte oder wäre?: blue and green locomotives side by side with habe / bin
    act(2,
      [...shelf({}, {
        lb: loco('lokblau', CT - 0.95, RAIL), pb: wp('{k:hätte}', CT - 0.95, FRONT, 0.8),
        lg: loco('lokgruen', CT + 0.95, RAIL), pg: wp('{k:wäre}', CT + 0.95, FRONT, 0.8),
        sh: wp('habe', CT - 0.95, yAt(2.05, TD), 0.78), sb: wp('bin', CT + 0.95, yAt(2.05, TD), 0.78),
      }), say('e09')],
      [say('e10')],
      [prop({ sh: null, sb: null }), say('e11')],
      [prop({ lb: null, pb: null, lg: null, pg: null }), say('b03')],
      [say('h03')],
      [{ trig: { berger: 'pull' } }, sfx('click'),
        prop({ wr: { pic: 'rede', x: CT + 0.1, y: yAt(2.05, TD), d: TD + 0.03, s: 0.78, tone: 'wish', bob: 0.02 } }),
        { face: { huber: 'smile' } }, say('b04')]),

    // 4 · Mit Modalverb: lesen + sollen, gesollt bumped to siding; green fails, blue couples
    act(3,
      [...shelf(), say('b05')],
      [say('h04')],
      [prop({
        m0: wd('lesen + sollen', CT - 0.45, FRONT, 0.8),
        bad: wd('gesollt', CT + 0.85, FRONT, 0.78),
      }),
      cues([c.never, sfx('slip'), move({ bad: { x: CT + 1.0, y: UP, rot: 0.12, dur: 0.7 } })]), say('e12')],
      [prop({ m0: null, bad: null,
        bs: wd('bleiben sollen', CT + 0.4, FRONT, 0.8),
        lg: loco('lokgruen', CT - 0.95, RAIL), lb: loco('lokblau', CT - 0.95, UP, { alpha: 0 }),
      }),
      cues([c.withModal, sfx('slip'), move({ lg: { x: CT - 1.4, alpha: 0, dur: 0.5 }, lb: { y: RAIL, alpha: 1, dur: 0.5 } }), sfx('click')]), say('e13')],
      [prop({ bs: null, lg: null, lb: null }), say('e14')]),

    // 5 · Jetzt oder damals?: split picture (regennacht vs fotoalbum)
    act(4,
      [...shelf({}, {
        nowp: { pic: 'regennacht', x: CT - 0.9, y: yAt(2.05, TD), d: TD + 0.03, s: 0.65 },
        alb: { thing: 'fotoalbum', x: CT + 0.9, y: yAt(2.0, TD), d: TD + 0.03, s: 1.8 },
      }), say('e15')],
      [prop({ w1: { pic: 'gartenstuehle', x: CT - 0.85, y: yAt(2.05, TD), d: TD + 0.04, s: 0.68, tone: 'wish' } }), sfx('pop'), say('h05')],
      [{ pop: ['w1'] }, prop({ w2: { pic: 'dorffest', x: CT + 0.85, y: yAt(2.05, TD), d: TD + 0.04, s: 0.68, tone: 'wish' } }), sfx('pop'), say('b06')],
      [{ pop: ['w2'] }, prop({ nowp: null, alb: null }), say('b07')],
      [say('e16')],
      [say('e17')]),

    // 6 · Tipps & typische Fehler: green loco slips on getanzt, blue takes over
    act(5,
      [...shelf({}, {
        gt: wd('getanzt', CT + 0.35, FRONT, 0.82),
        lg: loco('lokgruen', CT - 0.75, RAIL), lb: loco('lokblau', CT - 0.75, UP, { alpha: 0 }),
      }), say('h06')],
      [cues([c.habeTanz, sfx('slip'), move({ lg: { x: CT - 1.35, alpha: 0, dur: 0.5 }, lb: { y: RAIL, alpha: 1, dur: 0.5 } }), sfx('click')]), say('e18')],
      [prop({ gt: null, lg: null, lb: null }), say('b08')],
      [say('e19')],
      [say('h07')],
      [say('e20')]),

    // 7 · Eselsbrücke: habe -> hätte on blue, bin -> wäre on green; bleiben + sollen -> blue couples
    act(6,
      [...shelf({}, {
        lb: loco('lokblau', CT - 0.95, RAIL), hb: wp('habe', CT - 0.95, FRONT, 0.8),
        lg: loco('lokgruen', CT + 0.95, RAIL), bn: wp('bin', CT + 0.95, FRONT, 0.8),
      }),
      cues(
        [c.haette, morph({ hb: { to: '{k:hätte}', fx: 'flip' }, bn: { to: '{k:wäre}', fx: 'flip' } }), sfx('click')],
        [c.modal, move({ lg: { alpha: 0, dur: 0.4 }, bn: { alpha: 0, dur: 0.4 } }), prop({ bs: wd('bleiben + sollen', CT + 0.35, FRONT, 0.78) }), sfx('click')],
      ), say('e21')]),

    // 8 · Zusammenfassung: barn lights up (glow: 1) + scheune picture
    act(7,
      [...shelf({ wet: 0, glow: 1, rain: 0 }, {
        bp: { pic: 'scheune', x: CT + 0.2, y: yAt(2.05, TD), d: TD + 0.03, s: 0.75 },
      }), { face: { huber: 'smile', berger: 'smile' } }, say('h08')],
      [say('b09')],
      [say('e22')]),

    // 9 · Bonus-Tipp: tiny Frau Huber rolls back and walks to festival; real Huber laughs
    act(8,
      [...shelf({}, {
        mini: wp('Frau Huber', CT - 0.5, FRONT, 0.8),
        umb: { thing: 'schirm', x: CT - 0.5, y: yAt(1.92, TD), d: TD + 0.02, s: 0.65 },
      }),
      cues(['fast', move({ mini: { x: CT - 1.1, dur: 0.5 }, umb: { x: CT - 1.1, dur: 0.5 } }), sfx('slip')]), say('h09')],
      [move({ mini: { x: CT + 0.6, dur: 0.8 }, umb: { x: CT + 0.6, dur: 0.8 } }), sfx('pop'), { face: { huber: 'laugh' } }, say('e23')]),

    // 10 · So übst du weiter: "du" at the switch
    act(9,
      [...shelf({ glow: 1 }), say('e24')],
      [prop({ du: wp('du', CT - 0.4, FRONT, 0.85), sw: { thing: 'weiche', x: CT + 0.45, y: RAIL, d: TD + 0.01, s: 0.9 } }), sfx('pop'), say('e25')]),
  ];

  /* ---------- practice: "Was wäre gewesen?" ----------
     Short train of '?' slot waits at the switch. Right: right loco rolls in, answer fills slot, what-if pic lights up.
     Wrong: train jolts and resets, Huber pulls lever. p06 (act): blue couples (right) / green slips (wrong).
     Finale: both locos together, barn glow 1, wet 0, Berger hands Huber the conductor's cap (mutze) in 3 steps. */
  const PRAC_CFG = {
    p01: { loco: 'lokgruen', ans: '{k:wäre} … {t:gekommen}', pic: 'band' },
    p02: { loco: 'lokblau', ans: '{k:hätten} … {t:verkauft}', pic: 'kuchenstand' },
    p03: { loco: 'lokblau', ans: 'ich {k:hätte} Glück {t:gehabt}', pic: 'dorffest' },
    p04: { loco: 'lokgruen', ans: 'es {k:wäre} nichts {t:passiert}', pic: 'rede' },
    p05: { loco: 'lokblau', ans: '{k:hätten} … {t:aufbauen müssen}', pic: 'dorffest' },
    p06: { loco: 'lokblau', ans: '{k:hätten} … {t:bleiben sollen}', pic: 'scheune', act: true },
    p07: { loco: 'lokblau', ans: '…, {k:hätten} wir … {t:aufgebaut}', pic: 'dorffest' },
    p08: { loco: 'lokblau', ans: '{k:hätten} … {t:gefeiert}', pic: 'feier' },
    p09: { loco: 'lokblau', ans: '{k:würden} … {t:grillen}', pic: 'gartenstuehle' },
    p10: { loco: 'lokgruen', ans: '{k:wäre} ich nicht nass {t:geworden}', pic: 'dorffest' },
  };
  const CLEAR_P = prop({ ploco: null, pslot: null, pans: null, ppic: null, bgl: null });
  const practice = T.practice.map((p) => {
    const cfg = PRAC_CFG[p.src];
    const start = [CLEAR_P, prop({ pslot: slotProp(CT + 0.15, FRONT) })];
    const right = [
      prop({ pslot: null, ploco: loco(cfg.loco, CT - 1.15, RAIL), pans: wd(cfg.ans, CT + 0.25, FRONT, 0.78, { glow: 0.7 }),
        ppic: { pic: cfg.pic, x: CT + 0.1, y: yAt(2.12, TD), d: TD + 0.04, s: 0.62, tone: 'wish' } }),
      sfx('click'), wait(1.2), CLEAR_P,
    ];
    const jolt = [sfx('slip'), move({ pslot: { x: CT + 0.28, dur: 0.15 } }), wait(0.2), move({ pslot: { x: CT + 0.15, dur: 0.2 } }), { trig: { huber: 'pull' } }, wait(0.3)];
    const miss = cfg.act
      ? {
          1: [prop({ bgl: loco('lokgruen', CT - 1.0, RAIL) }), move({ bgl: { x: CT - 0.55, dur: 0.35 } }), wait(0.4), sfx('slip'),
              move({ bgl: { x: CT - 1.2, alpha: 0, dur: 0.4 } }), wait(0.45), prop({ bgl: null })],
          '*': jolt,
        }
      : { '*': jolt };
    return { ...p, stage: { start, right, miss } };
  });

  const practiceStage = {
    cast: ['berger', 'huber'],
    ask: { who: 'berger', frame: ['berger', 'huber'] },
    start: [...shelf({ wet: 1, glow: 0, rain: 0 }, { sw: { thing: 'weiche', x: CT - 1.2, y: RAIL, d: TD + 0.01, s: 0.85 } }), say('i01')],
    right: { '*': { laugh: ['berger', 'huber'], say: ['ok1', 'ok2', 'ok3'], hold: 0.8 } },
    miss: { '*': { who: 'berger', say: [] } },
    afterMiss: 1.8,
    end: [CLEAR_P, prop({ sw: null, flb: loco('lokblau', CT - 0.7, RAIL), flg: loco('lokgruen', CT + 0.7, RAIL),
        cap: { thing: 'mutze', on: 'berger', x: 0.2, y: 0.95, d: 0.04, s: 1.25 } }),
      set({ glow: { to: 1, dur: 0.8 }, wet: { to: 0, dur: 0.8 } }),
      { tint: { tone: 'wish', to: 0.3, dur: 0.6 } }, wait(0.5),
      // 3-step hand-over of mutze from Berger to Huber (Section 9)
      prop({ cap: { on: null } }), move({ cap: { x: r3(HUBER_T.x - 0.18), y: 0.98, arc: 0.18, dur: 0.7 } }), wait(0.75),
      prop({ cap: { thing: 'mutze', on: 'huber', x: 0.18, y: 0.95, d: 0.04, s: 1.25 } }),
      { tint: { tone: null, dur: 0.6 } }, { face: { huber: 'laugh' } }, { trig: { berger: 'cheer' } }, say('fin')],
  };

  return { acts, practice, practiceStage };
}

export const STAGING = {
  set: 'keller', cast: ['berger', 'huber'], cases: false, camStart: CP, setStart: START_SET,
  filmStart: [{ place: { berger: BERGER_P, huber: at(-4.6, { d: 0.4 }) } }],
};

/* ---------- the reviewed script's lines ---------- */
const WHO = { 'ERZÄHLER': null, BERGER: 'berger', HUBER: 'huber' };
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
    i01: { who: 'berger', text: 'Die Lokomotiven stehen bereit. Hilfst du uns an der Weiche?', gloss: 'The engines are ready. Will you help us at the switch?' },
    ok1: { who: 'berger', text: 'Richtig gekuppelt.', gloss: 'Coupled cleanly.' },
    ok2: { who: 'huber', text: 'Wunderbar.', gloss: 'Wonderful.' },
    ok3: { who: 'berger', text: 'Genau so.', gloss: 'Just like that.' },
    fin: { who: 'berger', text: 'Was für ein Fest! Danke fürs Mitspielen.', gloss: 'What a fair! Thanks for playing along.' },
  };
  for (const [id, l] of Object.entries(extra)) lines[id] = en ? l : { who: l.who, text: l.text };

  const strips = {
    kuchen: [['Wir', 'n', 'sub'], ['hätten', 'v', 'verb'], ['viel mehr Kuchen', 'x', 'mid'], ['verkauft.', 't', 'end']],
  };
  const row = (at, ...c) => ({ c, ...(at ? { at } : {}) }), rows = (...list) => ({ rows: list });
  const chip = (text, at) => ({ t: text, ...(at ? { at } : {}) }), chips = (...list) => ({ chips: list });
  const stamp = (wrong, right, toAt, at) => ({ morph: [{ t: wrong, ...(at ? { at } : {}), to: right, toAt, fx: 'stamp', stamp: '✗' }] });

  const boards = {
    e03: { items: [{ cards: [
      { pic: 'zugausfall', t: both('Ich {k:hätte} den Zug fast {t:verpasst}.', 'Almost missed the train.'), at: t('Bahnsteig', 'platform') },
      { pic: 'email', t: both('Ich {k:hätte} früher {t:antworten sollen}.', 'Should have replied sooner.'), at: t('E-Mail', 'email') },
      { pic: 'telefonieren', t: both('Du {k:hättest} mich {t:anrufen können}!', 'Could have called me!'), at: t('Freunden', 'friends') },
    ] }] },
    e04: { items: [chips(chip('Wenn wir das Zelt {t:aufgebaut} {k:hätten}, {k:wären} meine Kuchen nicht nass {t:geworden}.')),
      chips(chip(t('Warum hätten und wären?', 'Why hätten and wären?'), t('einmal', 'once')))] },
    e06: { items: [chips(chip(both('Konjunktiv II Vergangenheit', 'past') + ' = {k:hätte} / {k:wäre} + {t:Partizip II}', t('eine einzige', 'one single form')))] },
    e07: { items: [rows(
      row('fahren', 'fahren', 'ich {k:wäre} {t:gefahren}'),
      row('müde', 'sein', 'ich {k:wäre} müde {t:gewesen}'),
      row('Hunger', 'haben', 'ich {k:hätte} Hunger {t:gehabt}'),
    )] },
    e08: { items: [
      { strip: 'kuchen', steps: [
        { at: t('Position 2', 'position two'), mark: 'verb', label: 'Position 2' },
        { at: t('am Ende', 'at the end'), mark: 'end', label: both('Ende', 'end') },
      ] },
      chips(chip('…, wenn wir das Zelt {t:aufgebaut} {k:hätten} (' + both('ganz hinten', 'at the back') + ')', t('wenn-Satz', 'wenn clause'))),
    ] },
    e10: { items: [rows(
      row('ich habe aufgebaut', 'ich habe …', '→ {k:hätte} + {t:Partizip II}'),
      row('ich bin geworden', 'ich bin …', '→ {k:wäre} + {t:Partizip II}'),
    )] },
    e11: { items: [rows(
      row(t('Ort', 'change place'), 'wäre', both('Ort wechseln', 'change of place') + ': kommen, fahren'),
      row(t('Zustand', 'state changes'), 'wäre', both('Zustand ändert sich', 'change of state') + ': werden, einschlafen'),
      row('bleiben', 'wäre', 'sein · bleiben · passieren'),
    )] },
    e12: { items: [
      chips(chip('ich musste warten → ich {k:hätte} {t:warten müssen}', t('Infinitiv', 'infinitive'))),
      chips(chip('✗ gemusst · gesollt · gekonnt', t('nie', 'never'))),
    ] },
    e13: { items: [rows(
      row(t('Ohne', 'Without'), both('ohne Modalverb', 'without'), 'Wir {k:wären} {t:geblieben}.'),
      row(t('Mit Modalverb', 'With a modal'), both('mit Modalverb', 'with'), 'Wir {k:hätten} länger {t:bleiben sollen}.'),
    )] },
    e14: { items: [chips(chip('Passiv: Die Datei {k:hätte} nicht {t:gelöscht werden dürfen}.', t('Passiv', 'passive')))] },
    e17: { items: [rows(
      row(t('Für jetzt', 'For now'), both('jetzt', 'now'), '{k:würde} + Infinitiv · {k:hätte} · {k:wäre} · {k:könnte}'),
      row(t('Für damals', 'For back then'), both('damals', 'then'), '{k:hätte} / {k:wäre} + {t:Partizip II}'),
      row(t('in einem Satz', 'one sentence'), both('gemischt', 'mixed'), 'Wenn wir … {t:gekauft} {k:hätten}, {k:müssten} wir jetzt …'),
      row('sonst', 'sonst', both('zuerst die Wirklichkeit', 'reality first')),
    )] },
    e18: { items: [stamp('✗ wir {e:wären} getanzt', '✓ wir {k:hätten} {t:getanzt}', 'ich habe getanzt')] },
    e19: { items: [stamp('✗ hätte aufbauen {e:gemusst}', '✓ {k:hätte} {t:aufbauen müssen}', t('Partizip', 'no participle'))] },
    e20: { items: [stamp('✗ Am Samstag hätten wir mehr Glück.', '✓ Am Samstag {k:hätten} wir mehr Glück {t:gehabt}.', t('vorbei', 'over'))] },
    e21: { items: [
      chips(chip('habe → {k:hätte} · bin → {k:wäre}', t('Habe wird hätte', 'One line to remember'))),
      chips(chip(both('Modalverb: immer hätte + 2 Infinitive', 'always hätte + 2 infinitives'), t('Modalverb', 'modal verb'))),
    ] },
    e22: { title: t('Zusammenfassung', 'Summary'), items: [rows(
      row(t('Erstens', 'One'), '1', 'Vergangenheit: {k:hätte} / {k:wäre} + {t:Partizip II}'),
      row(t('Zweitens', 'Two'), '2', 'habe → {k:hätte} · bin → {k:wäre}'),
      row(t('Drittens', 'Three'), '3', 'Modalverb: {k:hätte} … {t:Infinitiv + Modalverb}'),
      row(t('viertens', 'four'), '4', 'jetzt: {k:würde} + Infinitiv · damals: {t:Partizip II}'),
    )] },
    e23: { items: [
      chips(chip('{e:Fast} {k:hätte} sie den Zug {t:verpasst}.', t('Fast', 'Fast hätte'))),
      chips(chip(t('= Sie hat den Zug nicht verpasst. Aber knapp!', '= She caught it. Only just!'), t('bekommen', 'only just'))),
    ] },
    e24: { title: t('So übst du weiter', 'Keep practising'), items: [chips(chip('Üben · Neu', 'Üben'), chip('Sprechen', 'Sprechen'))] },
    e25: { title: t('So übst du weiter', 'Keep practising'), items: [chips(chip('▶ ' + t('Mitspielen', 'Play along'), t('Mitspielen', 'Play along')), chip('Üben · Neu'), chip('Sprechen'))] },
  };

  // p07: main clause with conjugated verb in pos 2 (hätten) AND participle at end (aufgebaut)
  const roles = { p07: ['x', 'v', 'n', 'x', 'x', 't'] };
  const seats = { p07: ['1', '2', '', '', '', ''] };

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
    oneForm: t('eine einzige', 'one single form'),
    never: t('nie', 'never'),
    withModal: t('Mit Modalverb', 'With a modal'),
    habeTanz: 'ich habe getanzt',
    haette: t('Habe wird hätte', 'ich hätte'),
    modal: t('Modalverb', 'modal verb'),
  };
  return { lines, strips, boards, practice, acts, cue };
}
