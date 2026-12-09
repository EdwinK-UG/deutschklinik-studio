// k97 · Wünsche und irreale Bedingungen im Konjunktiv II (B2) · "Wunschblasen am See".
// The staging every language version shares: acts and beats (format v1 steps), props, the practice's staging. Only the
// words differ per version: each version's script.mjs passes its text pack T (lines, boards, strips, practice texts,
// tape labels, word props, and the narration words some cues wait for) to film(T).
//   import { film } from '../k97-long/staging.mjs';  const v1 = film(T);
// Visual code: whatever is only wished or imagined shimmers lilac (wish bubbles, props in the tone 'wish', {k:…} on the
// boards) and pops when reality returns; reality keeps its colours. Cues wait for German example words ('Brücke',
// 'Sonst', 'Bedingung' …) that every version says, or for narration words from T.cue (missing: the step fires at once).

const at = (x, o = {}) => ({ x, d: o.d ?? 0, left: o.left ?? false, show: o.show ?? true });
const cam = (x, s = 1.0) => ({ cam: [x, 1, s] });
const say = (id) => ({ say: id });
const line = (id, o = {}) => ({ line: { id, ...o } });
const wish = (id, pic) => line(id, { kind: 'wish', pic });
const think = (id, pic) => line(id, { kind: 'think', pic });
const cues = (...pairs) => ({ cues: pairs });
const prop = (o) => ({ prop: o }), move = (o) => ({ move: o });
const POP = { bubble: 'pop' };
const SW = 1.25;                                                      // the sentence's paper cards: their scale (× 0.62)
// the places (the set `see`, grammatik/buehne/sets/see.js): the boathouse's canopy, the jetty, the lake, the island
const ROOF = -3.0, JETTY = 4.3, BOAT = 6.4, ISLAND = 8.9, BRIDGE = -7.0;
const gift = () => ({ thing: 'geschenk', on: 'lena', x: 0.26, y: 0.95, d: 0.05 });
const boat = (x, o = {}) => ({ thing: 'ruderboot', x, y: 0, d: 0.12, s: 0.95, ...o });
// sitting in the boat: Opa rows (facing back), Lena looks ahead; the boat carries them (ride)
const aboard = (x) => [{ place: { opa: at(x - 0.45, { left: true }), lena: at(x + 0.45) } }, { sit: { opa: true, lena: true } },
  prop({ boat: boat(x), gift: { thing: 'geschenk', on: 'lena', x: 0.3, y: 0.62, d: 0.06 } }), { ride: { opa: 'boat', lena: 'boat' } }];

export const CUE = {                                                  // the German narration words cues wait for
  e01leave: 'fährt gerade ab', e08gern: 'gern lesen', e08lieber: 'lieber lesen', e08liebsten: 'am liebsten', e09cut: 'Hör mal', e09back: 'Mit gern',
  e11big: 'größer', e13away: 'lassen wir', e13front: 'springt', e16past: 'Vergangenheit', e18cond: 'Bedingung', e18res: 'Folge', e19real: 'nicht wirklich',
  e20snap: 'sofort', e21past: 'Vergangenheit', e21now: 'jetzt', e21tomorrow: 'morgen', e24mit: 'das Gegenteil', e29drop: 'fällt ins Loch', e29doch: 'Bloß und nur',
};

// the German sentences shown on props; every version shows these German examples (a version may pass its own T.words)
export const WORDS = {
  gern: '{e:gern}', wenn: '… wenn …?',
  strip: [['Wenn', 0.155], ['der Regen', 0.655], ['doch', 1.155], ['aufhören', 1.63], ['{v:würde}!', 2.18]],
  jump: [[4, 0.21], [1, 0.765], [2, 1.265], [3, 1.765]], morph: [[4, '{v:Würde}'], [3, 'aufhören!']],
  plank1: 'Wenn ich ein Boot {k:hätte},', plank2: '{k:würde} ich dich {t:rüberrudern}.',
  stone: 'Ich {v:hatte} kein Boot.', sonst: '{e:Sonst} {k:wäre} ich zur Insel {t:gerudert}.',
  noDoch: 'Wenn die Sonne scheinen würde!', withDoch: 'Wenn die Sonne {e:doch} scheinen würde!',
};

export function film(T) {
  const w = (k) => (T.cue && T.cue[k]) || CUE[k];
  const W = T.words || WORDS;                                                  // the version's words on props (sentences on planks …)
  const acts = [
    // 1 · Die Fähre ist weg
    { name: T.acts[0], cast: ['lena', 'opa'], beats: [
      [{ place: { lena: at(-1.6), opa: at(-2.6) } }, cam(2.6, 0.1), { set: { clock: 870 } }, prop({ ferry: { thing: 'faehre', x: 6.7, y: 0, d: -0.35 }, gift: gift() }),
        { run: { lena: 4.2 } }, { walk: { opa: 3.4 } }, cues([w('e01leave'), move({ ferry: { x: 13.5, dur: 9, ease: 'linear' } })], [w('e01leave'), cam(4.2, 2.5)]), say('e01')],
      [cam(2.6, 1.0), { turn: { lena: false } }, { face: { lena: 'sad' } }, wish('l01', 'frueher')],
      [POP, { rain: { to: 0.35, dur: 2.5 } }, { face: { lena: 'surprised' } }, { wait: 0.5 }, wish('l02', 'sonnig')],
      [POP, { calm: ['lena'] }, { turn: { lena: true } }, { face: { opa: 'smile' } }, wish('o01', 'rudern')],
      [POP, { trig: { opa: 'think' } }, { wait: 0.4 }, say('e02')],
      [{ calm: ['opa'] }, say('e03')],
      [say('e04')],
      [{ trig: { lena: 'think' } }, say('e05')],
    ] },
    // 2 · Ich hätte gern …: normale Wünsche (under the boathouse's canopy, rain drumming)
    { name: T.acts[1], cast: ['lena', 'opa'], beats: [
      [{ place: { opa: at(ROOF + 0.15), lena: at(ROOF + 0.8, { left: true }) } }, cam(ROOF - 0.8, 0.1), { set: { clock: 878 } }, { rain: { to: 0.5, dur: 0.1 } }, prop({ gift: gift() }), say('e06')],
      [{ face: { opa: 'smile' } }, think('o02', 'tee')],
      [think('l03', 'fahrplan')],
      [{ face: { opa: 'happy' } }, think('o03', 'nickerchen')],
      [{ bubble: false }, { calm: ['opa'] }, say('e07')],
      // three wishes about a book, each bubble bigger: gern, lieber, am liebsten
      [cues(
        [w('e08gern'), prop({ b1: { pic: 'lesen', x: ROOF - 0.15, y: 2.2, d: 0, s: 0.42, bob: 0.02 } })],
        [w('e08lieber'), prop({ b2: { pic: 'lesen', x: ROOF + 0.45, y: 2.25, d: 0, s: 0.6, bob: 0.02 } })],
        [w('e08liebsten'), { pop: ['b1', 'b2'] }], [w('e08liebsten'), prop({ b3: { pic: 'haengematte', x: ROOF + 0.2, y: 2.2, d: 0, s: 1.0, bob: 0.02, glow: 0.4 } })],
      ), say('e08')],
      // the wish floats like a balloon with "gern" as its string: cut it, and it sinks into an "if?"
      [prop({ b3: null, kl: { pic: 'klavier', x: ROOF + 0.25, y: 2.38, d: 0, s: 0.6, bob: 0.02 }, gern: { word: W.gern, look: 'paper', x: ROOF + 0.25, y: 1.98, d: 0.01, s: 0.55 } }),
        cues(
          [w('e09cut'), prop({ cut: { thing: 'schere', x: ROOF + 1.1, y: 2.0, d: 0.02, s: 1.4 } })], [w('e09cut'), move({ cut: { x: ROOF + 0.45, dur: 0.5 } })],
          [w('e09cut'), { sfx: 'click' }], [w('e09cut'), move({ gern: { y: 0.2, alpha: 0, rot: 0.6, dur: 0.9 }, cut: { alpha: 0, dur: 0.4 } })],
          [w('e09cut'), move({ kl: { y: 1.95, dur: 1.2 } })], [w('e09cut'), prop({ wenn: { word: W.wenn, look: 'paper', x: ROOF + 0.25, y: 1.48, d: 0.02, s: 0.5, rot: 0.08 } })],
          [w('e09back'), prop({ wenn: null, gern: { y: 1.98, rot: 0, alpha: 1 }, cut: null })], [w('e09back'), move({ kl: { y: 2.38, dur: 0.8 } })], [w('e09back'), { sfx: 'pop' }],
        ), say('e09')],
      [prop({ kl: null, gern: null, phone: { thing: 'handy', on: 'lena', x: 0.22, y: 1.35, d: 0.05 } }), { sfx: 'tick' }, { wait: 0.3 }, { sfx: 'tick' }, { face: { lena: 'sad' } }, think('l04', 'feier')],
      [prop({ phone: null }), { bubble: false }, { calm: ['lena'] }, say('e10')],
    ] },
    // 3 · Wenn … doch!: irreale Wünsche (the rain gets heavier; the lilac comes back, stronger)
    { name: T.acts[2], cast: ['lena', 'opa'], beats: [
      [{ place: { opa: at(ROOF - 2.0), lena: at(ROOF - 1.35) } }, cam(ROOF, 0.1), { set: { clock: 885 } }, { rain: { to: 0.85, dur: 0.1 } }, prop({ gift: gift() }),
        cues([w('e11big'), prop({ g1: { pic: 'sonnig', x: ROOF + 0.9, y: 1.55, d: 0, s: 0.75, tone: 'wish', bob: 0.04 } })]), say('e11')],
      [{ pop: ['g1'] }, say('e12')],
      // the sentence on paper cards: "wenn" flies off like a bird, the verb jumps to the front
      [prop(Object.fromEntries(W.strip.map(([t, x], i) => ['s' + i, { word: t, look: 'paper', x: ROOF - 0.7 + x * SW, y: 0.55, d: 0.3, s: 0.62 * SW }]))),
        cues(
          [w('e13away'), move({ s0: { x: ROOF + 1.4, y: 2.5, rot: -0.5, alpha: 0, dur: 1.3, arc: 0.4 } })], [w('e13away'), { birds: { on: true, x: ROOF + 0.5, y: 1.9 } }],
          [w('e13front'), move(Object.fromEntries(W.jump.map(([i, x]) => ['s' + i, { x: ROOF - 0.7 + x * SW, dur: 0.8, ...(i === W.strip.length - 1 ? { arc: 0.6 } : {}) }])))], [w('e13front'), { sfx: 'pop' }], [w('e13front'), { morph: Object.fromEntries(W.morph.map(([i, t]) => ['s' + i, { to: t, fx: 'flip' }])) }],
        ), say('e13')],
      [{ birds: { on: false } }, say('e14')],
      [prop(Object.fromEntries(W.strip.map((_, i) => ['s' + i, null]))), say('e15')],
      [{ face: { opa: 'happy' } }, wish('o04', 'jung')],
      [POP, { face: { opa: 'laugh' } }, { wait: 0.6 }, { calm: ['opa'] }, { face: { lena: 'sad' } }, wish('l05', 'umkehren')],
      // time runs backwards: the rain rises, the clock turns back
      [POP, { calm: ['lena'] }, cues([w('e16past'), { rain: { to: 0.85, back: true, dur: 0.1 } }], [w('e16past'), { set: { clock: { from: 885, to: 830, dur: 3.0 } } }], [w('e16past'), { sfx: 'roll' }]), say('e16')],
      [{ face: { lena: 'sad' } }, wish('l06', 'sofa')],
      // and forward again: the bubble cracks, a padlock clicks shut on the clock
      [{ set: { clock: { from: 830, to: 887, dur: 0.7 } } }, { rain: { to: 0.85, back: false, dur: 0.1 } }, { wait: 0.6 }, POP,
        prop({ lock: { thing: 'schloss', x: -3.8, y: 2.55, d: -0.85, s: 1.6 } }), { sfx: 'click' }, { calm: ['lena'] }, { wait: 0.8 }, say('e17')],
    ] },
    // 4 · Was wäre, wenn …?: irreale Bedingungen (on the jetty: Opa's sentence lies on the water as planks)
    { name: T.acts[3], cast: ['lena', 'opa'], beats: [
      [{ place: { opa: at(JETTY - 1.6), lena: at(JETTY - 1.0, { left: true }) } }, cam(JETTY, 0.1), { set: { clock: 892 } }, { rain: { to: 0.4, dur: 0.1 } }, prop({ gift: gift() }),
        prop({ p1: { word: W.plank1, x: JETTY + 0.75, y: 0.05, d: 0.25, s: 0.7, tone: 'wish' }, p2: { word: W.plank2, x: JETTY + 1.5, y: 0.05, d: -1.3, s: 0.7, tone: 'wish' } }),
        { turn: { lena: false } },
        cues([w('e18cond'), prop({ p1: { glow: 1 } })], [w('e18cond'), prop({ dream: { ...boat(JETTY + 0.8, { d: 0.55, s: 0.7 }), tone: 'wish', bob: 0.02 } })],
          [w('e18res'), prop({ p2: { glow: 1 } })], [w('e18res'), move({ dream: { x: JETTY + 2.1, d: -0.9, dur: 2.5 } })]), say('e18')],
      [cues([w('e19real'), { pop: ['dream'] }]), say('e19')],
      [prop({ p1: { glow: 0 }, p2: { glow: 0 } }), cues([w('e20snap'), move({ p2: { x: JETTY + 1.3, d: 0.25, dur: 0.35 }, p1: { x: JETTY - 0.35, dur: 0.35 } })], [w('e20snap'), { sfx: 'click' }]), say('e20')],
      // last summer, in sepia and sunshine: Opa alone on the jetty
      [prop({ p1: null, p2: null, gift: null }), { place: { lena: at(JETTY - 1.0, { show: false }), opa: at(JETTY - 0.6) } }, { rain: { to: 0, dur: 0.3 } }, { set: { sun: 1 } }, { tint: { tone: 'sepia', dur: 0.6 } },
        prop({ cal: { thing: 'kalender', x: JETTY - 2.6, y: 2.3, d: 0.3, s: 1.3, rot: -0.3 } }), move({ cal: { x: JETTY + 2.8, y: 1.1, rot: 0.6, dur: 2.4, arc: 0.4 } }), { wait: 1.2 }, wish('o05', 'boot')],
      [POP, prop({ cal: null }), { tint: { tone: null, dur: 0.6 } }, { set: { sun: { to: 0, dur: 0.6 } } }, { rain: { to: 0.4, dur: 0.6 } }, { place: { lena: at(JETTY - 1.0, { left: true }), opa: at(JETTY - 1.6) } }, prop({ gift: gift() }),
        { tape: { from: JETTY - 2.1, to: JETTY + 2.1, d: 0.6, marks: [{ x: JETTY - 1.35, t: T.tape[0] }, { x: JETTY + 0.25, t: T.tape[1] }, { x: JETTY + 1.6, t: T.tape[2] }], dur: 1.6 } },
        cues([w('e21past'), { tape: { lit: 0 } }], [w('e21now'), { tape: { lit: 1 } }], [w('e21tomorrow'), { tape: { lit: 2 } }]), say('e21')],
    ] },
    // 5 · Ohne wenn: sonst, ohne, mit
    { name: T.acts[4], cast: ['lena', 'opa'], beats: [
      [{ place: { opa: at(JETTY - 1.6), lena: at(JETTY - 1.0, { left: true }) } }, cam(JETTY, 0.1), { rain: { to: 0.4, dur: 0.1 } }, { tint: { tone: 'wish', to: 0.25, dur: 0.8 } }, prop({ gift: gift() }), say('e22')],
      // reality carved in stone; out of it, after "sonst", floats the imagined part
      [{ turn: { lena: false } }, prop({ stone: { word: W.stone, look: 'stone', x: JETTY + 1.2, y: 0.42, d: 0.2, s: 0.9 } }),
        cues(['Sonst', prop({ rest: { word: W.sonst, look: 'paper', tone: 'wish', x: JETTY + 1.2, y: 0.45, d: 0.21, s: 0.75 } })], ['Sonst', move({ rest: { x: JETTY + 1.3, y: 1.3, dur: 1.1, arc: 0.2 } })], ['Sonst', { sfx: 'creak' }]),
        say('o06')],
      [say('e23')],
      // what if there were no bridge? An eraser rubs it out, and they stand on the wrong bank
      [prop({ stone: null, rest: null, gift: null }), { place: { opa: at(BRIDGE - 2.0), lena: at(BRIDGE - 1.4) } }, cam(BRIDGE, 0.1), { tint: { tone: 'wish', to: 1, dur: 0.6 } },
        prop({ er: { thing: 'radierer', x: BRIDGE + 0.9, y: 1.4, d: 0.1, s: 2.4 } }), { wait: 0.5 },
        move({ er: { x: BRIDGE + 0.15, y: 0.75, dur: 0.6 } }), { set: { bridge: { from: 1, to: 0, dur: 2.2, ease: 'linear' } } }, { sfx: 'roll' },
        cues([0.6, move({ er: { x: BRIDGE - 0.35, y: 0.6, dur: 0.5 } })], [1.1, move({ er: { x: BRIDGE - 0.05, y: 0.7, dur: 0.5 } })], [1.6, move({ er: { x: BRIDGE - 0.6, y: 0.55, dur: 0.5 } })], [2.2, move({ er: { x: BRIDGE + 1.1, y: 1.5, dur: 0.6 } })]),
        { face: { lena: 'surprised', opa: 'surprised' } }],
      [say('l07')],
      [{ calm: ['lena', 'opa'] }, cues([w('e24mit'), prop({ mb: { pic: 'boot', x: BRIDGE - 1.7, y: 2.3, d: 0, s: 0.55, tone: 'wish', bob: 0.03 } })]), say('e24')],
      [{ pop: ['mb'] }, move({ er: { x: BRIDGE - 0.1, y: 0.7, dur: 0.5 } }), { set: { bridge: { from: 0, to: 1, dur: 1.6, ease: 'linear' } } }, { wait: 1.6 }, move({ er: { x: BRIDGE + 2.5, y: 2.2, alpha: 0, dur: 0.6 } }), { tint: { tone: 'wish', to: 0.25, dur: 0.6 } }],
      // the boathouse: the door creaks open, an old red rowing boat; the lilac drains away, everything is real
      [prop({ er: null }), { place: { opa: at(ROOF - 2.0), lena: at(ROOF - 1.35) } }, cam(ROOF, 0.1), { face: { opa: 'surprised' } }, { wait: 0.8 },
        { set: { door: { from: 0, to: 1, dur: 1.4 } } }, { sfx: 'creak' }, prop({ red: { thing: 'ruderboot', x: -3.8, y: 0.05, d: -0.8, s: 0.62 } }), { tint: { tone: null, dur: 2.5 } }, { wait: 1.2 }],
      [{ trig: { opa: 'point' } }, { face: { opa: 'laugh', lena: 'surprised' } }, say('o07')],
      [{ calm: ['opa'] }, { face: { lena: 'laugh' } }, say('e25')],
    ] },
    // 6 · Tipps & typische Fehler (on the lake, in the boat; still drizzling)
    { name: T.acts[5], cast: ['lena', 'opa'], beats: [
      [...aboard(BOAT - 0.6), cam(BOAT - 1.9, 0.1), { rain: { to: 0.3, dur: 0.1 } }, move({ boat: { x: BOAT, dur: 3.0 } }), cam(BOAT - 1.3, 3.0), { wait: 0.4 }],
      [say('l08')],
      [prop({ drop: { thing: 'tropfen', x: BOAT + 0.5, y: 2.6, d: 0.2, s: 1.6 } }), move({ drop: { y: 1.28, dur: 0.7, ease: 'linear' } }), { wait: 0.7 }, { sfx: 'plopp' }, prop({ drop: { show: false } }), { face: { lena: 'sad' } }, { wait: 0.6 }, say('e26')],
      [prop({ drop: null }), { face: { lena: 'happy' } }, cues(['scheinen', { set: { sun: { to: 0.4, dur: 2.5 } } }], ['scheinen', { rain: { to: 0.1, dur: 2 } }]), wish('l09', 'sonne')],
      [{ face: { lena: 'laugh' } }, { wait: 0.4 }, POP, { calm: ['lena'] }, think('o08', 'tee')],
      [{ bubble: false }, { face: { lena: 'surprised' } }, say('e27')],
      [{ calm: ['lena'] }, say('e28')],
    ] },
    // 7 · Eselsbrücke: a wish without "doch" falls through the jetty; with it, it floats
    { name: T.acts[6], cast: [], beats: [
      [cam(JETTY - 1.2, 0.1), { rain: { to: 0.15, dur: 0.1 } }, { set: { sun: 0.4 } },
        prop({ w1: { word: W.noDoch, look: 'paper', tone: 'wish', x: JETTY - 0.9, y: 1.3, d: 0.1, s: 0.8, bob: 0.03 } }),
        cues([w('e29drop'), move({ w1: { y: 0.15, rot: 0.25, dur: 0.9 } })], [0.9, { pop: ['w1'] }], [0.9, { sfx: 'splash' }],
          [0.9, prop({ w2: { word: W.withDoch, look: 'paper', tone: 'wish', x: JETTY - 0.9, y: 0.6, d: 0.1, s: 0.8, glow: 1, bob: 0.03 } })], [0.9, move({ w2: { y: 1.55, dur: 1.6 } })]),
        say('e29')],
    ] },
    // 8 · Zusammenfassung: the island; the sun really comes out
    { name: T.acts[7], cast: ['lena', 'opa'], beats: [
      [{ place: { opa: at(ISLAND + 0.75), lena: at(ISLAND + 1.3, { left: true }) } }, cam(ISLAND, 0.1), { rain: { to: 0, dur: 0.1 } }, { set: { sun: { from: 0.4, to: 1, dur: 2.5 } } },
        prop({ boat: boat(ISLAND - 1.1, { d: 0.3 }), gift: gift() }), { face: { lena: 'laugh', opa: 'laugh' } }, { trig: { lena: 'cheer' } }, { wait: 1.2 }],
      [{ calm: ['opa'] }, { face: { lena: 'happy' } }, say('l10')],
      [{ face: { opa: 'smile' } }, wish('o09', 'motorboot')],
      [POP, { face: { opa: 'laugh', lena: 'laugh' } }, { wait: 0.5 }, { calm: ['opa', 'lena'] }, say('e30')],
    ] },
    // 9 · Bonus-Tipp
    { name: T.acts[8], cast: ['lena'], beats: [
      [{ place: { lena: at(ISLAND + 1.2, { left: true }) } }, cam(ISLAND, 0.1), { set: { sun: 1 } }, say('e31')],
    ] },
    // 10 · So übst du weiter: sunset; empty wish bubbles float over the lake
    { name: T.acts[9], cast: ['lena', 'opa'], beats: [
      [{ place: { opa: at(ISLAND + 0.6, { left: true }), lena: at(ISLAND + 1.2, { left: true }) } }, cam(ISLAND, 0.1), { set: { sun: 1 } }, { dim: { to: 0.28, dur: 1.2 } },
        prop({ boat: boat(ISLAND - 0.6, { d: 0.3 }) }), { trig: { opa: 'pull' } }, move({ boat: { x: ISLAND - 0.9, dur: 1.2 } }), say('e32')],
      [prop(Object.fromEntries([[7.2, 1.9, 0.38], [7.8, 2.3, 0.3], [8.4, 1.75, 0.34], [6.9, 2.4, 0.26]].map(([x, y, s], i) => ['e' + i, { pic: '', x, y, d: -0.6, s, tone: 'wish', bob: 0.04 }]))),
        { trig: { lena: 'point' } }, say('e33')],
    ] },
  ];

  // Mitspielen "Wunschblasen über dem See": Opa rows Lena back at sunset. For each item a wish bubble rises from the
  // boat; a right answer makes it glow and drift up into the sky (it stays there); a wrong one pops it, and a new one
  // rises for the next try. At the end all of them burst into a lilac firework.
  const X = BOAT + 0.6, sky = (i) => ({ x: X - 2.3 + (i % 5) * 0.62 + (i >= 5 ? 0.31 : 0), y: i >= 5 ? 2.72 : 2.3 });   // two rows of glowing wishes
  const rise = (id) => [prop({ [id]: { pic: '', x: X + 0.2, y: 1.25, d: 0.05, s: 0.32, tone: 'wish', alpha: 1, glow: 0, bob: 0.03 } }), move({ [id]: { y: 1.95, s: 0.42, dur: 1.0 } })];
  const glow = (id, i, pic) => [prop({ [id]: { pic: pic || '', glow: 1 } }), { sfx: 'pop' }, move({ [id]: { ...sky(i), s: 0.36, dur: 1.4 } })];
  const burst = (id) => [{ pop: [id] }, { wait: 0.5 }, ...rise(id)];
  const custom = {
    // the wings: right, a dream (the picture in the bubble); wrong, Lena flaps her arms for real and the boat rocks
    p07: { miss: { '*': [{ pop: ['b6'] }, { trig: { lena: 'cheer' } }, move({ boat: { rot: 0.07, dur: 0.25 } }), { wait: 0.25 }, move({ boat: { rot: -0.07, dur: 0.3 } }),
      prop({ splash: { thing: 'spritzer', x: X + 0.9, y: 0.1, d: 0.3, s: 1.4 } }), { sfx: 'splash' }, { face: { opa: 'surprised' } }, move({ boat: { rot: 0, dur: 0.3 } }),
      { wait: 0.5 }, prop({ splash: null }), ...rise('b6')] } },
  };
  const practice = T.practice.map((p, i) => {
    const id = 'b' + i, c = custom[p.src] || {};
    return { ...p, stage: { start: rise(id), right: glow(id, i, p.pic), miss: c.miss || { '*': burst(id) } } };
  });
  const practiceStage = {
    cast: ['lena', 'opa'],
    start: [...aboard(X), cam(X - 1.3, 0.8), { set: { sun: 1 } }, { dim: { to: 0.28, dur: 0.1 } }, { rain: { to: 0, dur: 0.1 } }, { face: { opa: 'smile' } }, say('i01')],
    parts: {},
    right: { '*': { laugh: ['lena'], say: ['ok1', 'ok2', 'ok3'], bubble: 'wish', hold: 1.6 } },
    afterMiss: 2.0,
    end: [{ face: { opa: 'laugh', lena: 'laugh' } }, ...T.practice.map((_, i) => ({ cues: [[0.25 * i, { pop: ['b' + i] }]] })), { trig: { lena: 'cheer' } }, say('fin')],
  };
  return { acts, practice, practiceStage };
}

// the compiler's staging (tools/scene-compile.mjs): the lake, its cast and starting state
export const STAGING = {
  set: 'see', cast: ['lena', 'opa'], cases: false, camStart: 2.6,
  setStart: { sun: 0, clock: 870, door: 0, bridge: 1 },
  filmStart: [{ place: { lena: at(3.6), opa: at(2.8) } }, { prop: { ferry: { thing: 'faehre', x: 6.7, y: 0, d: -0.35 } } }],
};

// the lines of a version's script (.local/films-b2c1/<lang>/k97.md): "e01 ERZÄHLER: …", "l01 LENA: … ‖ en: …" and the
// reactions at the end of the Mitspielen items ("→ r01 OPA: …"); `‖ <lang>: …` is a character line's subtitle
const WHO = { 'ERZÄHLER': null, NARRATOR: null, LENA: 'lena', OPA: 'opa' };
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
