// k96 · Lenas erster Tag (Konjunktiv II im Alltag, B2): one staging for both languages, scene format v1 only.
// Set: redaktion (newsroom). Cast: adler, lena. Host of practice: adler.
// Visual code: hard commands are stone word props; polite Konjunktiv II forms are paper word props (morph flip) with {k:…}
// lilac pills. Imagined scenes use lilac wish bubbles (tone: 'wish'). Sticky notes on the screen flip from advice to reproach.
import { SCREEN, PRESS, DESK } from '../../../grammatik/buehne/sets/redaktion.js';

const say = (id) => ({ say: id }), line = (id, o = {}) => ({ line: { id, ...o } });
const prop = (o) => ({ prop: o }), move = (o) => ({ move: o }), morph = (o) => ({ morph: o }), set = (o) => ({ set: o });
const sfx = (s) => ({ sfx: s }), wait = (s) => ({ wait: s }), r3 = (v) => Math.round(v * 1000) / 1000;
const cut = (x) => ({ cam: [x, 1, 0.01] });
const at = (x, o = {}) => ({ x, d: 0, left: false, show: true, ...o });
const cues = (...list) => ({ cues: list.flatMap(([w, ...steps]) => steps.flat().map((s) => [w, s])) });

/* ---------- places & heights ---------- */
const FOOT = (d) => (d < 0 ? (-d / 2.6) * 1.05 : -d * 0.55), K = (d) => (d < 0 ? 1 + d * 0.06 : 1);
const yAt = (u, d) => r3((u - FOOT(d)) / K(d));
// Cameras (redaktion world is -9 .. 12, allowed cam range -1.2 .. 4.2)
const CM = 0.1, CW = -0.95, CP = 3.1;
const LENA_DESK = at(DESK.seat, { d: 0.02 });
const ADLER_BY_DESK = at(-0.35, { d: 0, left: true });
const LENA_PRESS = at(3.35, { d: 0, left: true });
const ADLER_PRESS = at(2.15, { d: 0, left: false });
const SD = SCREEN.d + 0.01;                         // depth on the big screen (parallax 1)
const DD = DESK.d + 0.02;                           // depth in front of Lena's desk
const ROW_U = 1.08, ROW_Y = yAt(ROW_U, SD);         // word row height on screen (low enough that 320px boards stay clear)
const HIGH_Y = yAt(1.38, SD);                       // second row on screen
const DESK_Y = r3(DESK.top + 0.02);                 // resting on Lena's desk
const HANDY = { handy: { thing: 'handy', on: 'adler', x: 0.18, y: 1.48, d: 0.04, s: 1.25 } };
const FOUR_CUPS = {
  cup1: { thing: 'tasse', x: -1.95, y: DESK_Y, d: DD, s: 0.9 },
  cup2: { thing: 'tasse', x: -1.72, y: DESK_Y, d: DD, s: 0.9 },
  cup3: { thing: 'tasse', x: -1.15, y: DESK_Y, d: DD, s: 0.9 },
  cup4: { thing: 'tasse', x: -0.92, y: DESK_Y, d: DD, s: 0.9 },
};
const START_SET = { clock: 990, page: 0, press: 0, door: 0 };

/* ---------- word layout helper (same real letter widths as k87) ---------- */
const G = { a: .596, b: .646, c: .531, d: .663, e: .572, f: .393, g: .577, h: .68, i: .354, j: .346, k: .632, l: .344, m: 1.016, n: .69, o: .636, p: .658, q: .648, r: .52, s: .513, t: .397, u: .677, v: .567, w: .863, x: .588, y: .562, z: .525, 'ä': .596, 'ö': .636, 'ü': .677, 'ß': .658,
  A: .758, B: .757, C: .715, D: .834, E: .721, F: .671, G: .807, H: .913, I: .446, J: .595, K: .817, L: .686, M: 1.023, N: .839, O: .82, P: .701, Q: .82, R: .797, S: .649, T: .684, U: .833, V: .762, W: 1.126, X: .809, Y: .732, Z: .689, 'Ä': .758, 'Ö': .82, 'Ü': .833, ' ': .254, '.': .328, ',': .328, '?': .548, '!': .376, '…': .942, '–': .6, '✗': .75, '✓': .75 };
export const em = (t) => [...t.replace(/\{[a-z]:([^{}]*)\}/g, '$1')].reduce((n, c) => n + (G[c] ?? 1), 1.2) + 0.36 * (t.match(/\{[a-z]:/g) || []).length;
const SMALL = 54.9, NARROW = 74.4, HALF = 2.15 - 0.13, GAP = 0.08, SLOT = 0.44;
const textOf = (p) => (typeof p === 'string' ? p : p.st || p.word || '');
const widest = (p) => Math.max(...[textOf(p), ...[].concat(p.keep || [])].map(em));
const width = (p, s, z) => (p.slot && !p.keep ? SLOT : Math.max((widest(p) * 12 * s) / z, p.slot ? SLOT : 0));
function layout(parts, cx = CM) {
  for (let s = 0.92; s >= 0.72; s = r3(s - 0.01)) {
    const w = parts.map((p) => width(p, s, SMALL)), total = w.reduce((a, b) => a + b, 0) + GAP * (parts.length - 1);
    let x = -total / 2; const xs = w.map((v) => { const c = x + v / 2; x += v + GAP; return c; });
    let lo = Infinity, hi = -Infinity; parts.forEach((p, i) => { const h = width(p, s, NARROW) / 2; lo = Math.min(lo, xs[i] - h); hi = Math.max(hi, xs[i] + h); });
    const off = -(lo + hi) / 2; if (hi - lo <= 2 * HALF) return { s, xs: xs.map((v) => r3(cx + v + off)) };
  }
  throw Error('row too long: ' + parts.map(textOf).join(' | '));
}

const wp = (word, x, y, s = 0.85, o = {}) => ({ word, look: 'paper', x, y, d: SD, s, rot: 0, glow: 0, alpha: 1, ...o });
const sp = (word, x, y, s = 0.85, o = {}) => ({ word, look: 'stone', x, y, d: SD, s, rot: 0, glow: 0, alpha: 1, ...o });
const slotProp = (x, y, o = {}) => ({ word: '?', look: 'slot', w: 0.42, x, y, d: SD, s: 1, alpha: 1, ...o });

const deskScene = (clock = 990, extraSet = {}, extraProps = {}) => [
  { place: { lena: LENA_DESK, adler: ADLER_BY_DESK } }, { sit: { lena: true, adler: false } },
  cut(CM), set({ ...START_SET, clock, ...extraSet }), ...(Object.keys(extraProps).length ? [prop(extraProps)] : []),
];
const pressScene = (clock = 990, extraSet = {}, extraProps = {}) => [
  { place: { adler: ADLER_PRESS, lena: LENA_PRESS } }, { sit: { lena: false, adler: false } },
  cut(CP), set({ ...START_SET, clock, ...extraSet }), ...(Object.keys(extraProps).length ? [prop(extraProps)] : []),
];

export function film(T) {
  const c = T.cue, act = (i, ...beats) => ({ name: T.acts[i], cast: ['adler', 'lena'], beats });

  // Act 5 (Tipps & Fehler): Adler's sentence tiles on screen
  const errParts = ['An deiner Stelle', 'ich', '{k:würde}', '… {t:gehen}'];
  const err0 = layout(errParts, CM);
  const fixParts = ['An deiner Stelle', '{k:würde}', 'ich', '… {t:gehen}'];
  const fixL = layout(fixParts, CM);

  const acts = [
    // 1 · Der erste Tag in der Redaktion (16:30)
    act(0,
      [...pressScene(990, {}, HANDY), { trig: { adler: 'think' } }, say('e01')],
      [{ trig: { lena: 'point' } }, say('l01')],
      [{ face: { adler: 'smile' } }, say('d01')],
      [{ face: { lena: 'surprised' } }, say('l02')],
      [{ calm: ['lena', 'adler'] }, say('e02')],
      [say('e03')],
      [say('e04')]),

    // 2 · Höflich bitten: politeness dial, stone -> paper, Ja/Nein, bike in yard
    act(1,
      [...deskScene(995, {}, {
        dial: { thing: 'regler', x: -0.95, y: 1.55, d: 0.15, s: 1.15, rot: -0.9 },
        cmd: sp('Zeigen Sie mir den Drucker!', CM + 0.35, ROW_Y, 0.8),
      }),
      cues(
        [c.question, move({ dial: { rot: 0.9, dur: 0.8 } }), morph({ cmd: { to: '{k:Könnten} Sie mir den Drucker {t:zeigen}?', fx: 'flip' } }), prop({ cmd: { look: 'paper', glow: 0.6 } }), sfx('click')],
        [c.choice, prop({ ja: wp('Ja', 0.45, yAt(1.42, SD), 0.82), nein: wp('Nein', 1.05, yAt(1.42, SD), 0.82) }), sfx('pop')],
      ), say('e05')],
      [prop({ cmd: null, ja: null, nein: null }), move({ dial: { alpha: 0, dur: 0.4 } }), say('e06')],
      [prop({ dial: null }), cut(CW), { place: { lena: LENA_DESK, adler: ADLER_BY_DESK } }, { sit: { lena: true } },
        { turn: { lena: true } }, line('l03', { pic: 'parken' })],
      [{ bubble: false }, { turn: { lena: false } }, { face: { adler: 'smile' } }, say('d02')]),

    // 3 · Feste Wendungen: printer jams, "zu" buckle pushed out / clicks in
    act(2,
      [...pressScene(1010, { press: 0.4 }, { ...HANDY, jam: wp('Papierstau', PRESS.x - 0.55, yAt(1.32, PRESS.d + 0.02), 0.82, { d: PRESS.d + 0.02 }) }),
        sfx('slip'), { face: { lena: 'surprised' } }, say('d03')],
      [set({ press: 0 }), prop({ jam: null, handy: null }), ...deskScene(1012, {}, {
        phr: wp('Gefallen tun {e:und} …', CM + 0.2, ROW_Y, 0.82),
        zu: wp('zu', CM + 1.35, yAt(1.38, SD), 0.82, { alpha: 0 }),
      }),
      cues(
        [c.noZu, move({ zu: { x: CM + 0.72, y: ROW_Y, alpha: 1, dur: 0.45 } })],
        [c.noZu, wait(0.5), sfx('slip'), move({ zu: { x: CM + 1.45, y: yAt(1.42, SD), rot: 0.5, alpha: 0, dur: 0.5 } })],
      ), say('e07')],
      [prop({ phr: null, zu: null, dial: { thing: 'regler', x: -0.95, y: 1.55, d: 0.15, s: 1.0, rot: 0.9 },
        rib1: wp('{k:Wären} Sie so nett, … {e:zu} …?', CM + 0.35, ROW_Y, 0.82) }), sfx('click'), say('l04')],
      [prop({ rib1: null, rib2: wp('{k:Würde} es Ihnen {t:ausmachen}, … {e:zu} …?', CM + 0.35, ROW_Y, 0.78) }), sfx('click'), say('d04')],
      [prop({ rib2: null, dial: null }), say('e08')]),

    // 4 · Vorschläge und Ratschläge (17:15): 4 coffee cups, Adler steps into Lena's outline (ghost)
    act(3,
      [...deskScene(1035, {}, FOUR_CUPS), { place: { adler: at(0.6, { left: true }) } }, { walk: { adler: -0.35 } }, { face: { adler: 'smile' } }, say('d05')],
      [{ face: { lena: 'happy' } }, say('l05')],
      [{ trig: { adler: 'point' } }, say('d06')],
      [say('e09')],
      [{ trig: { adler: 'point' } }, say('d07')],
      [say('e10')],
      // Animation-only: Adler steps into Lena's outline (ghost 0.6) and back
      [{ walk: { adler: DESK.seat + 0.15 } }, { ghost: { adler: { to: 0.6, dur: 0.5 } } }, { sit: { adler: true } },
        cues(['Pause', { sit: { adler: false } }, { ghost: { adler: { to: 0, dur: 0.5 } } }, { walk: { adler: -0.35 } }]), say('d08')],
      [{ sit: { adler: false } }, { ghost: { adler: { to: 0, dur: 0.2 } } }, { place: { adler: ADLER_BY_DESK } }, say('e11')]),

    // 5 · Zu spät: Bedauern und Vorwurf (17:55 -> 18:00), sticky notes flip at once, restored text
    act(4,
      [...deskScene(1075, {}, {
        crash: wp('Das Programm wurde beendet.', CM + 0.25, yAt(1.56, SD), 0.76),
        n1: wp('Speichern!', CM + 0.35, yAt(1.22, SD), 0.76),
        n2: wp('Pause machen', CM + 0.35, yAt(0.88, SD), 0.76),
        n3: wp('Früher anfangen', CM + 0.35, yAt(0.54, SD), 0.76),
      }), { face: { lena: 'sad' } }, sfx('slip'), say('l06')],
      [{ face: { adler: 'sad' } }, say('d09')],
      [say('l07')],
      // Animation-only: clock strikes 6, all three sticky notes flip at once
      [prop({ crash: null }), set({ clock: { to: 1080, dur: 0.8 } }), sfx('tick'),
        morph({
          n1: { to: '{k:hättest} {t:speichern sollen}', fx: 'flip' },
          n2: { to: '{k:hättest} Pause {t:machen sollen}', fx: 'flip' },
          n3: { to: '{k:hätten} früher {t:anfangen können}', fx: 'flip' },
        }), say('e12')],
      [prop({ n1: null, n2: null, n3: null }), { calm: ['adler'] }, say('e13')],
      [say('d10')],
      [cues([c.restored, prop({ okmsg: wp('Text wiederhergestellt', CM + 0.35, ROW_Y, 0.82, { glow: 0.8 }) }), sfx('pop'), { face: { lena: 'laugh', adler: 'laugh' } }, { trig: { lena: 'cheer' } }]), say('e14')]),

    // 6 · Tipps & typische Fehler (18:20): tiles on desk/screen, "würde" hops over "ich"
    act(5,
      [...deskScene(1100), { face: { lena: 'happy', adler: 'smile' } }, say('l08')],
      [say('e15')],
      [prop({
        t0: wp(errParts[0], err0.xs[0], ROW_Y, err0.s),
        t1: wp(errParts[1], err0.xs[1], ROW_Y, err0.s),
        t2: wp(errParts[2], err0.xs[2], ROW_Y, err0.s),
        t3: wp(errParts[3], err0.xs[3], ROW_Y, err0.s),
      }), say('d11')],
      [cues([c.verbFirst, sfx('pop'), move({ t2: { x: fixL.xs[1], dur: 0.7, arc: 0.35, glow: 1 }, t1: { x: fixL.xs[2], dur: 0.7 } })]), say('e16')],
      [prop({ t0: null, t1: null, t2: null, t3: null }), say('e17')]),

    // 7 · Eselsbrücke: sticky note + sun -> flips to past + evening
    act(6,
      [...deskScene(1105, {}, {
        esel: wp('Du {k:solltest} speichern', CM + 0.1, yAt(0.95, SD), 0.8),
        epic: { pic: 'sonne', x: CM + 1.15, y: yAt(1.42, SD), d: SD, s: 0.62 },
      }),
      cues([c.back, morph({ esel: { to: 'Du {k:hättest} {t:speichern sollen}', fx: 'flip' }, epic: { to: 'regennacht', fx: 'flip' } }), sfx('click')]), say('e18')]),

    // 8 · Zusammenfassung (next morning, 09:00): newspaper on desk, Adler puts tea cup there
    act(7,
      [...deskScene(540, { page: 1 }, {
        paper: { thing: 'zeitung', x: -1.65, y: DESK_Y, d: DD, s: 1.0 },
        tea: { thing: 'tasse', x: -1.0, y: DESK_Y, d: DD, s: 1.0 },
        teapic: { pic: 'tee', x: 1.0, y: yAt(1.0, SD), d: SD, s: 0.58 },
      }), { face: { lena: 'smile', adler: 'smile' } }, say('e19')]),

    // 9 · Bonus-Tipp: morning meeting, whiteboard in front of screen, Adler points
    act(8,
      [...deskScene(555, { page: 1 }, {
        wb: { thing: 'whiteboard', x: SCREEN.x, y: 0.97, d: SD + 0.08, s: 0.88 },
      }), { place: { adler: at(-0.15, { left: false }) } }, { trig: { adler: 'point' } }, say('d12')],
      [say('e20')]),

    // 10 · So übst du weiter: fresh empty sticky note on screen
    act(9,
      [...deskScene(560, { page: 1 }), say('e21')],
      [prop({ note: { thing: 'zettel', x: SCREEN.x - 0.35, y: ROW_Y, d: SD, s: 2.2 }, sl: slotProp(SCREEN.x + 0.25, ROW_Y) }), sfx('pop'), say('e22')]),
  ];

  /* ---------- practice: "Lenas zweite Woche" ----------
     Before the answer: only the situation picture bubble and empty '?' slots (or what the task says). Never the answer.
     Right answer: the sentence appears as a paper prop (click), press prints (press 1 -> 0).
     Wrong answer: slip, crumpled '✗' paper pops out at the press area, then picture is restored.
     p08 (act): right flips sticky note; wrong 1 (solltest) spins clock and droops note; wrong 2 (wärst) printer coughs '✗'. */
  const PRAC_CFG = {
    p01: { pic: 'kaffee', ans: '{k:Könntest} du mir die Kaffeemaschine {t:zeigen}?' },
    p02: { pic: 'fenster', ans: '…, das Fenster {t:zu schließen}?' },
    p03: { pic: 'zeitung', ans: '… und mir eine Zeitung {t:holen}?' },
    p04: { pic: 'telefonieren', ans: '{k:Dürfte} ich {e:Sie} bitten, kurz zu warten?' },
    p05: { pic: 'lesen', ans: 'Du {k:könntest} in die Stadtbibliothek {t:gehen}.' },
    p06: { pic: 'plan', ans: 'An deiner Stelle {k:würde} ich das Angebot {t:annehmen}.' },
    p07: { pic: 'interview', ans: 'Du {k:solltest} dich gut {t:vorbereiten}.' },
    p08: { pic: 'interview', ans: 'Du {k:hättest} dich besser {t:vorbereiten sollen}.', act: true },
    p09: { pic: 'karte', ans: 'An deiner Stelle {k:würde} ich den Termin {t:absagen}.' },
    p10: { pic: 'telefonieren', ans: 'Wir {k:hätten} früher {t:anfangen können}.' },
  };
  const CLEAR_P = prop({ sitpic: null, pslot: null, pans: null, pnote: null, zimg: null, badx: null });
  const practice = T.practice.map((p) => {
    const cfg = PRAC_CFG[p.src];
    const start = cfg.act
      ? [CLEAR_P, set({ clock: 600, press: 0 }), prop({
          sitpic: { pic: cfg.pic, x: SCREEN.x - 0.6, y: yAt(1.38, SD), d: SD, s: 0.62 },
          zimg: { thing: 'zettel', x: SCREEN.x + 0.55, y: yAt(1.38, SD), d: SD, s: 2.2 },
          pnote: wp('Vorbereiten!', SCREEN.x + 0.05, ROW_Y, 0.8),
        })]
      : [CLEAR_P, set({ press: 0 }), prop({
          sitpic: { pic: cfg.pic, x: SCREEN.x - 0.45, y: yAt(1.38, SD), d: SD, s: 0.62 },
          pslot: slotProp(SCREEN.x + 0.1, ROW_Y),
        })];

    const right = cfg.act
      ? [morph({ pnote: { to: cfg.ans, fx: 'flip' } }), prop({ pnote: { glow: 0.7 } }), sfx('click'),
          set({ press: { to: 1, dur: 0.3 } }), wait(0.9), set({ press: { to: 0, dur: 0.2 } }), wait(0.5), CLEAR_P]
      : [prop({ pslot: null, pans: wp(cfg.ans, SCREEN.x, ROW_Y, 0.76, { glow: 0.6 }) }), sfx('click'),
          set({ press: { to: 1, dur: 0.3 } }), wait(1.0), set({ press: { to: 0, dur: 0.2 } }), wait(0.5), CLEAR_P];

    const cough = [sfx('slip'), prop({ badx: wp('✗', SCREEN.x + 0.9, yAt(1.05, SD), 0.85, { rot: 0.25 }) }),
      move({ badx: { y: yAt(0.75, SD), rot: 0.6, dur: 0.5 } }), wait(0.55), { pop: ['badx'] }, wait(0.25)];

    const miss = cfg.act
      ? {
          1: [sfx('slip'), set({ clock: { to: 1110, dur: 0.7 } }), move({ pnote: { rot: 0.22, y: r3(ROW_Y - 0.08), dur: 0.6 } }), wait(0.9),
              move({ pnote: { rot: 0, y: ROW_Y, dur: 0.3 } }), set({ clock: 600 })],
          2: cough,
          '*': cough,
        }
      : { '*': cough };

    return { ...p, stage: { start, right, miss } };
  });

  const practiceStage = {
    cast: ['adler', 'lena'],
    ask: { who: 'adler', frame: ['adler', 'lena'] },
    start: [...deskScene(600, { page: 0.2, press: 0 }), prop({ zimg: { thing: 'zettel', x: SCREEN.x, y: ROW_Y, d: SD, s: 2.0 } }), say('i01')],
    right: { '*': { laugh: ['adler', 'lena'], say: ['ok1', 'ok2', 'ok3'], hold: 0.8 } },
    miss: { '*': { who: 'adler', say: [] } },
    afterMiss: 1.8,
    end: [CLEAR_P, set({ page: 1, press: { to: 1, dur: 0.4 } }),
      prop({ finalpaper: { thing: 'zeitung', x: SCREEN.x + 0.8, y: yAt(1.0, SD), d: 0.05, s: 1.0 } }),
      move({ finalpaper: { x: LENA_DESK.x + 0.25, y: 0.95, dur: 0.9, arc: 0.2 } }), wait(0.95),
      prop({ finalpaper: { thing: 'zeitung', on: 'lena', x: 0.22, y: 0.95, d: 0.05, s: 1.0 },
        adlercup: { thing: 'tasse', on: 'adler', x: 0.22, y: 0.98, d: 0.05, s: 1.0 } }),
      set({ press: { to: 0, dur: 0.3 } }), { trig: { lena: 'cheer', adler: 'wave' } }, say('fin')],
  };

  return { acts, practice, practiceStage };
}

export const STAGING = {
  set: 'redaktion', cast: ['adler', 'lena'], cases: false, camStart: CP, setStart: START_SET,
  filmStart: [{ place: { adler: ADLER_PRESS, lena: LENA_PRESS } }, { sit: { lena: false, adler: false } }, prop(HANDY)],
};

/* ---------- the reviewed script's lines ---------- */
const WHO = { 'ERZÄHLER': null, ADLER: 'adler', LENA: 'lena' };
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

/* ---------- each version's words (German film & English film) ---------- */
export function textPack(md, lang) {
  const en = lang === 'en', t = (de, eng) => (en ? eng : de), both = (de, eng) => (en ? `${de} · ${eng}` : de);
  const lines = readScript(md, en ? 'narrator' : 'elisa');
  const extra = {
    i01: { who: 'adler', text: 'Lenas zweite Woche fängt an. Hilfst du ihr in der Redaktion?', gloss: 'Lena\'s second week is starting. Will you help her in the newsroom?' },
    ok1: { who: 'adler', text: 'Genau so.', gloss: 'Just like that.' },
    ok2: { who: 'lena', text: 'Das klingt viel freundlicher.', gloss: 'That sounds much friendlier.' },
    ok3: { who: 'adler', text: 'Richtig getroffen.', gloss: 'Spot on.' },
    fin: { who: 'adler', text: 'Die Zeitung ist fertig. Danke fürs Mitspielen.', gloss: 'The paper is ready. Thanks for playing along.' },
  };
  for (const [id, l] of Object.entries(extra)) lines[id] = en ? l : { who: l.who, text: l.text };

  // Main clause strip for e11 ("An deiner Stelle | würde | ich")
  const strips = {
    stelle: [['An deiner Stelle', 'x', 'pos1'], ['würde', 'v', 'verb'], ['ich', 'n', 'sub']],
  };
  const row = (at, ...c) => ({ c, ...(at ? { at } : {}) }), rows = (...list) => ({ rows: list });
  const chip = (text, at) => ({ t: text, ...(at ? { at } : {}) }), chips = (...list) => ({ chips: list });
  const flip = (wrong, right, toAt, at) => ({ morph: [{ t: wrong, ...(at ? { at } : {}), to: right, toAt, fx: 'flip' }] });
  const stamp = (wrong, right, toAt, at) => ({ morph: [{ t: wrong, ...(at ? { at } : {}), to: right, toAt, fx: 'stamp', stamp: '✗' }] });

  const boards = {
    e02: { items: [{ cards: [
      { pic: 'helfen', t: both('bitten', 'ask'), at: t('bittest', 'ask nicely') },
      { pic: 'plan', t: both('vorschlagen', 'suggest'), at: t('Vorschläge', 'suggestions') },
      { pic: 'karte', t: both('raten', 'advise'), at: t('Ratschläge', 'advice') },
      { pic: 'streit', t: both('kritisieren', 'criticise'), at: t('besser', 'should have') },
    ] }] },
    e04: { items: [chips(chip('{k:Könnten} Sie mir den Drucker {t:zeigen}?')), chips(chip(t('Kein Traum – warum Konjunktiv II?', 'Not dreaming – why Konjunktiv II?'), t('träumt', 'dreaming')))] },
    e06: { items: [rows(
      row('können', 'können', t('{k:Könnten} Sie mir den Drucker {t:zeigen}?', '{k:Könnten} Sie …? · Could you …?')),
      row('werden', 'werden', t('{k:Würden} Sie bitte langsamer {t:sprechen}?', '{k:Würden} Sie …? · Would you …?')),
      row('dürfen', 'dürfen', t('{k:Dürfte} ich hier {t:parken}?', '{k:Dürfte} ich …? · Might I …?')),
      row('sein', 'sein', t('{k:Wären} Sie so nett, …?', '{k:Wären} Sie so nett …?')),
      row('haben', 'haben', t('{k:Hätten} Sie zehn Minuten?', '{k:Hätten} Sie zehn Minuten?')),
    )] },
    e07: { items: [chips(chip(both('einen Gefallen tun {e:und} + Infinitiv', 'no zu'), t('Gefallen', 'favour')), chip(both('ohne zu', 'without zu'), t('ohne zu', 'without zu')))] },
    e08: { items: [rows(
      row('so nett', '{k:Wären} Sie so freundlich / nett, … {e:zu} …?'),
      row('ausmachen', '{k:Würde} es Ihnen etwas {t:ausmachen}, … {e:zu} …?', t('= Problem?', '= Would you mind?')),
      row('Dürfte ich', '{k:Dürfte} ich Sie bitten, … {e:zu} …?', both('sehr formell', 'very formal')),
    )] },
    e09: { items: [rows(
      row(t('Vorschlag', 'suggestion'), both('Vorschlag', 'suggestion'), '{k:könnte} + Infinitiv'),
      row(t('Vorschlag', 'suggestion'), '', 'Wir {k:könnten} den Anfang {t:kürzen}.'),
    )] },
    e10: { items: [rows(
      row(t('Rat', 'Advice'), both('Rat', 'advice'), '{k:sollte} + Infinitiv'),
      row(t('Rat', 'Advice'), '', 'Du {k:solltest} weniger Kaffee {t:trinken}.'),
    )] },
    e11: { items: [
      chips(chip('An deiner Stelle {k:würde} ich … · Ich {k:würde} …, wenn ich du {k:wäre}.')),
      { strip: 'stelle', steps: [{ at: t('Position 2', 'position two'), mark: 'verb', label: 'Position 2' }] },
    ] },
    e13: { items: [rows(
      row(null, both('noch möglich', 'still possible'), both('schon vorbei', 'already over')),
      row(t('Vorwurf', 'reproach'), 'Du {k:solltest} {t:speichern}.', 'Du {k:hättest} {t:speichern sollen}. (' + both('Vorwurf', 'reproach') + ')'),
      row(t('schade', 'what a shame'), 'Wir {k:könnten} {t:anfangen}.', 'Wir {k:hätten} {t:anfangen können}. (' + both('Bedauern', 'regret') + ')'),
      row(t('an deiner Stelle', 'becomes'), 'An deiner Stelle {k:würde} ich …', '… {k:hätte} ich {t:angerufen} / {k:wäre} ich {t:rausgegangen}.'),
    )] },
    e14: { items: [chips(chip('Du {k:hättest} dich {t:ausruhen sollen},'), chip('dann {k:wärst} du jetzt nicht krank. (' + both('heute', 'today') + ')', t('Folge für heute', 'result for today')))] },
    e15: { items: [stamp('✗ … einen Gefallen tun und … {e:zu} geben', '✓ … und mir deine Notizen {t:geben}', t('Nach und', 'After und'))] },
    e16: { items: [stamp('✗ An deiner Stelle {e:ich würde} …', '✓ An deiner Stelle {k:würde} ich {t:gehen}.', t('Verb', 'the verb comes first'))] },
    e17: { items: [
      flip('würden Sie so freundlich sein', '✓ {k:Wären} Sie so freundlich, …', t('kurze Form', 'short form')),
      stamp('✗ Dürfte ich {e:Ihnen} bitten …', '✓ {k:Dürfte} ich {e:Sie} bitten …', 'Akkusativ', t('bitten', 'bitten')),
      stamp('✗ Du hättest speichern {e:gesollt}', '✓ Du {k:hättest} {t:speichern sollen}.', t('zwei Infinitive', 'two infinitives'), t('Vorwurf', 'reproach')),
    ] },
    e18: { items: [
      chips(chip(t('Ein Rat schaut nach vorn: {k:sollte} …', 'Rat: {k:sollte} … · Advice looks ahead'), t('nach vorn', 'looks ahead'))),
      chips(chip(t('Ein Vorwurf schaut zurück: {k:hätte} … {t:sollen}', 'Vorwurf: {k:hätte} … {t:sollen} · Looks back'), t('schaut zurück', 'looks back'))),
    ] },
    e19: { title: t('Zusammenfassung', 'Summary'), items: [rows(
      row(t('Erstens', 'One'), '1', 'Bitte: {k:Könnten} / {k:Würden} Sie …? {k:Dürfte} ich …?'),
      row(t('Zweitens', 'Two'), '2', 'Gefallen tun und … · so nett, … zu · ausmachen, … zu'),
      row(t('Drittens', 'Three'), '3', 'Vorschlag: {k:könnte} · Rat: {k:sollte} · An deiner Stelle {k:würde} ich …'),
      row(t('viertens', 'four'), '4', 'vorbei: {k:hätte} … {t:können / sollen}'),
    )] },
    e20: { items: [
      flip('Wir fangen an!', 'Ich {k:würde} sagen, wir fangen an.', t('würde sagen', 'I\'d say')),
      chips(chip(both('Ich {k:hätte} da eine Frage.', 'I\'d have a question.'), t('Frage', 'question'))),
    ] },
    e21: { title: t('So übst du weiter', 'Keep practising'), items: [chips(chip('Üben · Neu', 'Üben'), chip('Sprechen', 'Sprechen'))] },
    e22: { title: t('So übst du weiter', 'Keep practising'), items: [chips(chip('▶ ' + t('Mitspielen', 'Play along'), t('Mitspielen', 'Play along')), chip('Üben · Neu'), chip('Sprechen'))] },
  };

  // p06 is a main clause with conjugated verb in pos 2 (würde) AND second verb part at end (annehmen) -> v and t roles are valid!
  const roles = { p06: ['x', 'v', 'n', 'x', 't'] };
  const seats = { p06: ['1', '2', '', '', ''] };
  const extraOk = {
    p01: [
      'Könntest du mir die neue Kaffeemaschine zeigen',
      'Könntest du mir bitte die neue Kaffeemaschine zeigen',
      'Könntest du mir die neue Kaffeemaschine bitte zeigen',
      'Könntest du mir mal die neue Kaffeemaschine zeigen',
      'Könntest du mir die neue Kaffeemaschine mal zeigen',
      'Könntest du mir kurz die neue Kaffeemaschine zeigen',
      'Könntest du mir die neue Kaffeemaschine kurz zeigen',
    ],
  };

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
      return { ...common, part: 'order', kind: 'order', cue, tiles, roles: roles[src], seats: seats[src], first: 0, ok: [answer.replace(/[.!?]$/, '')], end: answer.slice(-1), why: Object.fromEntries(['first', 'mid', 't_end', 'v_1', 'v_2'].map((k) => [k, explanation])) };
    }
    const hasEnd = /[.!?]$/.test(answer);
    const okList = extraOk[src] || [answer, ...(other ? other.split(' · ') : [])].map((x) => x.replace(/[.!?]$/, ''));
    return { ...common, part: 'type', kind: 'type', cue, ok: okList, end: hasEnd ? answer.slice(-1) : '', hint: explanation, why: { type: explanation } };
  });

  const acts = [...md.matchAll(/^## \d+ · (.+)$/gm)].map((m) => m[1]);
  const cue = {
    question: t('eine Frage', 'a question'),
    choice: t('die Wahl', 'a choice'),
    noZu: t('ohne zu', 'without zu'),
    restored: 'nicht krank',
    verbFirst: t('zuerst das Verb', 'the verb comes first'),
    back: t('schaut zurück', 'looks back'),
  };
  return { lines, strips, boards, practice, acts, cue };
}
