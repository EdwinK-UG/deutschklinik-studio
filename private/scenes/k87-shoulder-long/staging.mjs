// k87 · Sturm am Bahnhof: one staging for both languages, scene format v1 only. All words on props are German.
// Every clause is a little train on the tracks behind the window: one wagon per word group, the conjugated verb is the
// dark {v:…} wagon. weil, dass, ob … are a signal box in front of the train, aduso words only a coupling hook, deshalb
// and its friends a grey (stone) wagon. The people stand low in front of the window, so the trains ride over their heads.
// Props are drawn above the people, and carried things stay when a person is hidden: nobody is hidden for a board.
import { TRACK, BOARD, BENCH, SHELF, WINDOW } from '../../../grammatik/buehne/sets/bahnhof.js';

const say = (id) => ({ say: id }), prop = (o) => ({ prop: o }), move = (o) => ({ move: o }), morph = (o) => ({ morph: o }), set = (o) => ({ set: o });
const sfx = (s) => ({ sfx: s }), wait = (s) => ({ wait: s }), r3 = (v) => Math.round(v * 1000) / 1000;
const cut = (x) => ({ cam: [x, 1, 0.01] });                    // one camera step per beat: two at once fight, the slower one wins
const at = (x, o = {}) => ({ x, d: 0.9, left: false, show: true, ...o });
// cues in the order of their words; each entry: [word, step, step …]
const cues = (...list) => ({ cues: list.flatMap(([w, ...steps]) => steps.flat().map((s) => [w, s])) });

/* ---------- places ---------- */
const FOOT = (d) => (d < 0 ? (-d / 2.6) * 1.05 : -d * 0.55), K = (d) => (d < 0 ? 1 + d * 0.06 : 1);
const yAt = (u, d) => r3((u - FOOT(d)) / K(d));                // the prop height y that puts a prop u metres above the ground line
const CW = SPOTS_WINDOW(), CB = -1.9, CM = -1.4, CD = -4.7;     // camera: window, bench, bench + window (morning), door
function SPOTS_WINDOW() { return (WINDOW.x0 + WINDOW.x1) / 2; }
const ADLER = at(CW - 0.8), BERGER = at(CW + 0.75, { left: true });
// Berger turns toward the track from the lower right of the frame.
const BERGER_FRONT = { ...BERGER, view: 'front' };
const BERGER_BACK = at(CW + 1.48, { d: 3.42, view: 'back' });
const BERGER_NORMAL = { ...BERGER, view: '3q' };
const ON_BENCH = { x: -2.95, d: BENCH.d, left: false, show: true };
const FRONT = yAt(TRACK.u, TRACK.d), UP = yAt(TRACK.upper, TRACK.d), RAIL = yAt(1.53, TRACK.d), CARD = yAt(TRACK.u + 0.13, TRACK.d);
// These offsets meet the hands in the idle pose. The bag hangs from its handle,
// and the phone and umbrella occupy Berger's other hand.
const bag = { bag: { thing: 'aktentasche', on: 'berger', x: -0.14, y: 0.53, d: 0.03, s: 0.85 } };
const grip = {
  adler: { x: 0.17, y: 0.85 },
  berger: { x: 0.18, y: 0.93 },
};
const held = (who) => ({
  thing: 'schirm', on: who, ...grip[who], d: 0.016, s: 0.84, rot: r3(Math.PI),
});
const phoneInHand = { thing: 'handy', on: 'berger', x: 0.177, y: 0.93, d: 0.016, s: 1.05 };
const onShelf = { laptop: { thing: 'laptop', on: null, x: CW + 1.5, y: yAt(SHELF.top + 0.02, SHELF.d), d: SHELF.d, s: 1.1 }, tea: { thing: 'pappbecher', x: CW + 1.1, y: yAt(SHELF.top + 0.02, SHELF.d), d: SHELF.d, s: 1.1 } };
const laptopByAdler = { ...onShelf.laptop, x: CW - 0.3 };
const atBench = { laptop: { thing: 'laptop', on: 'adler', x: 0.075, y: 0.49, d: 0.016, s: 0.94 }, tea: { thing: 'pappbecher', x: -3.32, y: yAt(BENCH.seat + 0.01, BENCH.d), d: BENCH.d, s: 1.1 } };
const sign = (word) => ({ sign: { word, x: BOARD.x, y: yAt(BOARD.u, BOARD.d), d: BOARD.d, s: 0.85, look: 'paper' } });
const CANCELLED = 'RE 14 – fällt aus', ONTIME = 'RE 14 – pünktlich';

/* ---------- the word trains ----------
   A word's text is never under 12 px (times s), so in metres the wagons are widest in the smallest picture: a sideways
   phone with a translation line (54.9 px a metre). There they must not touch; on a 320 px phone (74.4 px a metre, 4.3 m
   wide) the whole train must be in the picture. The train takes the largest size that does both. G: letter widths (em). */
const G = { a: .596, b: .646, c: .531, d: .663, e: .572, f: .393, g: .577, h: .68, i: .354, j: .346, k: .632, l: .344, m: 1.016, n: .69, o: .636, p: .658, q: .648, r: .52, s: .513, t: .397, u: .677, v: .567, w: .863, x: .588, y: .562, z: .525, 'ä': .596, 'ö': .636, 'ü': .677, 'ß': .658,
 A: .758, B: .757, C: .715, D: .834, E: .721, F: .671, G: .807, H: .913, I: .446, J: .595, K: .817, L: .686, M: 1.023, N: .839, O: .82, P: .701, Q: .82, R: .797, S: .649, T: .684, U: .833, V: .762, W: 1.126, X: .809, Y: .732, Z: .689, 'Ä': .758, 'Ö': .82, 'Ü': .833, ' ': .254, '.': .328, ',': .328, '?': .548, '!': .376, '…': .942 };
export const em = (t) => [...t.replace(/\{[a-z]:([^{}]*)\}/g, '$1')].reduce((n, c) => n + (G[c] ?? 1), 1.2) + 0.36 * (t.match(/\{[a-z]:/g) || []).length;
const SMALL = 54.9, NARROW = 74.4, HALF = 2.15 - 0.13, GAP = 0.07, SLOT = 0.46, HOOK = 0.4, HOUSE = 0.6;
// a part: 'word' (wood) · { st: 'word' } (a grey wagon) · { hook: 'aber' } · { box: 'weil' } · { slot: true }; `keep`: the widest text this place will show
const textOf = (p) => (typeof p === 'string' ? p : p.st || p.hook || p.box || '');
const widest = (p) => Math.max(...[textOf(p), ...[].concat(p.keep || [])].map(em));
const width = (p, s, z) => (p.slot && !p.keep ? SLOT : p.hook ? Math.max(HOOK, (widest(p) * 12 * s) / z) : p.box ? Math.max(HOUSE, (widest(p) * 12 * s) / z) : Math.max((widest(p) * 12 * s) / z, p.slot ? SLOT : 0));
function layout(parts, cx = CW) {
  for (let s = 0.95; s >= 0.7; s = r3(s - 0.01)) {
    const w = parts.map((p) => width(p, s, SMALL)), total = w.reduce((a, b) => a + b, 0) + GAP * (parts.length - 1);
    let x = -total / 2; const xs = w.map((v) => { const c = x + v / 2; x += v + GAP; return c; });
    let lo = Infinity, hi = -Infinity; parts.forEach((p, i) => { const h = width(p, s, NARROW) / 2; lo = Math.min(lo, xs[i] - h); hi = Math.max(hi, xs[i] + h); });
    const off = -(lo + hi) / 2; if (hi - lo <= 2 * HALF) return { s, xs: xs.map((v) => r3(cx + v + off)) };
  }
  throw Error('this train is too long: ' + parts.map(textOf).join(' | '));
}
const N = 7, IDS = [...Array(N).keys()].flatMap((i) => ['w' + i, 'n' + i]);
const clear = prop(Object.fromEntries(IDS.map((id) => [id, null])));
const wagon = (p, x, s, o = {}) => (p.hook ? { thing: 'kupplung', x, y: yAt(1.56, TRACK.d), d: TRACK.d, s: 1.7, alpha: 1, ...o }
  : p.box ? { thing: 'stellwerk', x, y: RAIL, d: TRACK.d + 0.005, s: 0.85, alpha: 1, ...o }
  : p.slot ? { word: '?', look: 'slot', w: 0.42, x, y: FRONT, d: TRACK.d, s: 1, alpha: 1, ...o }
  : { word: textOf(p), look: p.st ? 'stone' : 'wood', x, y: FRONT, d: TRACK.d, s, rot: 0, glow: 0, alpha: 1, ...o });
const label = (p, x, s, o = {}) => ({ word: textOf(p), look: 'paper', x, y: p.hook ? CARD : FRONT, d: TRACK.d + 0.01, s, glow: 0, alpha: 1, ...o });
const hasLabel = (p) => !!(p.hook || p.box);
const only = (pairs) => Object.fromEntries(pairs.filter(Boolean));
const propsOf = (parts, L, o = {}, dx = 0) => only(parts.flatMap((p, i) => (p.gone ? [] : [['w' + i, wagon(p, r3(L.xs[i] + dx), L.s, o)], hasLabel(p) && !p.bare && ['n' + i, label(p, r3(L.xs[i] + dx), L.s, o)]])));
// a train rolls in from the left (it fades in: off the picture a word would stick to the picture's edge)
// (lit: wagons that glow; a later move of the same prop would replace the roll-in, so the glow is part of it)
const train = (parts, L = layout(parts), lit = []) => {
  const ids = Object.keys(propsOf(parts, L));
  return [clear, prop(propsOf(parts, L, { alpha: 0 }, -0.45)), move(Object.fromEntries(ids.map((id) => [id, { x: L.xs[+id[1]], alpha: 1, dur: 0.6, ...(lit.includes(id) ? { glow: 1 } : {}) }])))];
};
const still = (parts, L = layout(parts)) => [clear, prop(propsOf(parts, L))];
const leave = (n, dur = 0.8) => [sfx('roll'), move(Object.fromEntries(IDS.slice(0, n * 2).map((id) => [id, { alpha: 0, dur }])))];
const shine = (...ids) => move(Object.fromEntries(ids.map((id) => [id, { glow: 1, dur: 0.4 }])));
const st = (w, keep) => ({ st: w, ...(keep ? { keep } : {}) }), hook = (w) => ({ hook: w }), house = (w, keep) => ({ box: w, ...(keep ? { keep } : {}) }), slot = { slot: true };

/* ---------- every act starts clean ---------- */
const NIGHT = { door: 0, storm: 1, morning: 0, taxi: 0, train: 0 };
const window_ = (parts = {}, props = {}) => [{ place: { adler: ADLER, berger: BERGER } }, { sit: { adler: false, berger: false } }, cut(CW), set({ ...NIGHT, ...parts }), prop({ ...bag, ...onShelf, ...props })];
const toWindow = [{ place: { adler: ADLER, berger: BERGER } }, { sit: { adler: false } }, cut(CW), prop({ sign: null, ...bag, ...onShelf })];
// At the window the two front hands meet at the same height. Swap the
// attachment there, so the umbrella never travels between them on its own.
const PASS = { adler: at(CW - 0.19, { d: 0.75 }), berger: at(CW + 0.19, { left: true }) };
const approach = [
  { place: { adler: { ...ADLER, d: PASS.adler.d }, berger: BERGER } },
  { walk: { adler: PASS.adler.x, berger: PASS.berger.x } }, wait(0.75),
];
const DOOR = { berger: at(-5.3, { left: true, d: 0.5 }), adler: at(-3.5, { left: true, d: 0.5 }) };

export function film(T) {
  const c = T.cue, act = (i, ...beats) => ({ name: T.acts[i], cast: i === 9 ? ['adler'] : ['adler', 'berger'], beats });
  const BREAK = { umb: { ...held('berger'), thing: 'schirmkaputt', x: 0.16, y: 0.96, s: 0.86, rot: 0.16 } };

  // act 2: "Es stürmt draußen" becomes a Nebensatz
  const weilL = layout([house('weil'), 'es', 'draußen', '{v:stürmt}']);
  const es0 = layout(['Es', '{v:stürmt}', 'draußen']);
  const habeParts = [house('dass'), '…', '{v:habe}', '{t:verschieben}', '{t:können}'], habeL = layout(habeParts);
  const front = ['Weil es stürmt,', '{v:bleibe}', 'ich drinnen'], frontL = layout(front);
  // act 3
  const ADV = ['Trotzdem', 'Darum', 'Zuerst', 'Dann', 'Danach', 'Sonst', 'Außerdem'];
  const deshalbL = layout([st('Deshalb', ADV), '{v:nehme}', 'ich', 'ein Taxi']), ich0 = layout(['Ich', '{v:nehme}', 'ein Taxi']);
  const esL = layout(['Er', '{v:nimmt}', '{a:es}', st('trotzdem')]);
  // act 5
  const twice = ['Ich', '{v:habe}', '…', hook('und'), 'ich', '{v:habe}', '…'];
  const twiceL = layout(twice);
  const stop = ['Ich bleibe hier,', hook('denn'), { slot: true, keep: 'ich' }, { slot: true, keep: '{v:bin}' }, 'müde'], stopL = layout(stop);
  // act 6
  const errL = layout(['Weil die Straßen frei sind,', '{v:nehme}', 'ich']), err0 = layout(['Weil die Straßen frei sind,', 'ich', '{v:nehme}']);
  const pendL = layout([st('deshalb'), '{v:müssen}', 'die Pendler', '{t:warten}']), pend0 = layout([st('deshalb'), 'die Pendler', '{v:müssen}', '{t:warten}']);
  const istL = layout([house('dass'), 'der Zug', 'schon', '{t:abgefahren}', '{v:ist}']), ist0 = layout([house('dass'), 'der Zug', 'schon', '{v:ist}', '{t:abgefahren}']);
  const aduso = ['aber', 'denn', 'und', 'sondern', 'oder'], five = aduso.map((w) => ({ hook: w })), fiveL = spread(aduso);

  const acts = [
    // 1 · the bench: Frau Adler writes, Herr Berger paces under the departure board
    act(0,
      [{ place: { adler: ON_BENCH, berger: at(-1.7, { d: 0.35 }) } }, { sit: { adler: true } }, cut(CB), set(NIGHT), prop({ ...bag, ...atBench, ...sign(CANCELLED) }),
        { cues: [[0.2, { walk: { berger: -0.7 } }], [2, { walk: { berger: -1.8 } }], [4, { walk: { berger: -0.7 } }], [6, { walk: { berger: -1.8 } }], [7.6, { turn: { berger: true } }]] }, say('e01')],
      [{ face: { berger: 'sad' } }, say('b01')],
      [{ calm: ['berger'] }, say('d01')],
      // the three sentences roll past, one after the other; the verb is in a different place each time
      [...toWindow, ...train([hook('denn'), 'ein Baum', '{v:liegt}', 'auf den Gleisen']), sfx('roll'), wait(0.7), shine('w2'), wait(1.1),
        ...train([st('Trotzdem'), '{v:gehe}', 'ich', 'jetzt los']), sfx('roll'), wait(0.7), shine('w1'), wait(1.1),
        ...train([house('weil'), 'es', '{v:stürmt}']), sfx('roll'), wait(0.7), shine('w2'), wait(0.5), say('e02')],
      [...leave(N, 0.5).slice(1), say('e03')]),
    // 2 · weil, dass, ob: the signal box sends the verb to the end
    act(1,
      [{ sit: { adler: false } }, wait(0.7)],
      [...window_({}, { bag: null, laptop: null, tea: null }), { place: { berger: BERGER_FRONT } },
        clear, prop({ w1: wagon('Es', es0.xs[0], es0.s), w3: wagon('{v:stürmt}', es0.xs[1], es0.s), w2: wagon('draußen', es0.xs[2], es0.s) })],
      [cues([c.first, { place: { berger: BERGER_BACK } }, cut(CW + 0.08), prop({ w0: wagon(house('weil'), weilL.xs[0], 1), n0: label(house('weil'), weilL.xs[0], weilL.s) }), sfx('pop'), morph({ w1: { to: 'es', fx: 'flip' } }),
          move({ w1: { x: weilL.xs[1], dur: 0.6 }, w2: { x: weilL.xs[3], dur: 0.6 }, w3: { x: weilL.xs[2], dur: 0.6 } })],
        [c.end, sfx('roll'), move({ w3: { x: weilL.xs[3], arc: 0.4, dur: 1, glow: 1 }, w2: { x: weilL.xs[2], dur: 0.9 } })]), say('e04')],
      [wait(1.1)],
      [{ place: { berger: BERGER_NORMAL } }, cut(CW), prop({ ...bag, ...onShelf }), ...train([house('dass', ['nachdem', 'während']), 'Subjekt', '…', '{v:Verb}'], undefined, ['w3']),
        cues(...['ob', 'nachdem', 'bis', 'obwohl', 'wenn', 'als', 'während'].map((w) => [w, prop({ n0: { word: w } }), sfx('tick')])), say('e05')],
      [cues(['ob', ...train([house('ob'), 'der Kiosk', 'morgen früh', '{v:aufmacht}'])]), say('d02')],
      [shine('w3'), cues(['nachdem', ...train([house('nachdem'), '…', '{t:gesperrt}', '{v:hatte}'])]), say('e06')],
      [{ face: { berger: 'sad' } }, prop({ phone: phoneInHand }), cues(['dass', clear]), say('b02')],
      // the red wagon cannot pass the two infinitives: it bumps into them and couples on in front
      [{ calm: ['berger'] }, prop({ phone: null }), ...train(habeParts.map((p, i) => (i === 2 ? { gone: true } : p)), habeL),
        cues([c.two, shine('w3', 'w4'), prop({ w2: wagon('{v:habe}', habeL.xs[1], habeL.s, { y: UP, alpha: 0 }) }), move({ w2: { alpha: 1, dur: 0.3 } })],
          [c.before, move({ w2: { x: habeL.xs[2], y: FRONT, arc: 0.1, dur: 0.6, glow: 1 } }), sfx('click')]), say('e07')],
      [clear, prop({ w0: wagon(front[0], frontL.xs[0], frontL.s), w1: wagon(front[1], r3(frontL.xs[1] + 0.2), frontL.s), w2: wagon(front[2], r3(frontL.xs[2] + 0.2), frontL.s) }),
        cues([c.verb, move({ w1: { x: frontL.xs[1], dur: 0.35, glow: 1 }, w2: { x: frontL.xs[2], dur: 0.35 } }), sfx('click')]), say('e08')],
      [cues(['sobald', ...train(['Sobald …,', '{v:schicke}', 'ich …', '{t:ab}'])]), say('d03')]),
    // 3 · deshalb, trotzdem: the grey wagon
    act(2,
      [{ place: DOOR }, { sit: { adler: false } }, cut(CD), set(NIGHT), prop({ ...bag, umb: held('berger') }), wait(0.4), sfx('creak'), set({ door: { to: 1, dur: 0.7 } }), wait(0.8),
        cues(['stürmt', prop(BREAK), sfx('slip'), { face: { berger: 'surprised' } }], ['Deshalb', set({ door: { to: 0, dur: 0.6 } }), sfx('creak'), { calm: ['berger'] }, { turn: { berger: false } }]), say('b03')],
      [...toWindow, clear, prop({ w2: wagon('Ich', ich0.xs[0], ich0.s), w1: wagon('{v:nehme}', ich0.xs[1], ich0.s), w3: wagon('ein Taxi', ich0.xs[2], ich0.s) }),
        cues([c.pos1, prop({ w0: wagon(st('Deshalb'), r3(deshalbL.xs[0] - 0.4), deshalbL.s, { alpha: 0 }) }), sfx('roll'), morph({ w2: { to: 'ich', fx: 'flip' } }),
          move({ w0: { x: deshalbL.xs[0], alpha: 1, dur: 0.7 }, w1: { x: deshalbL.xs[1], s: deshalbL.s, dur: 0.7 }, w2: { x: deshalbL.xs[2], s: deshalbL.s, arc: 0.4, dur: 0.9 }, w3: { x: deshalbL.xs[3], s: deshalbL.s, dur: 0.7 } })],
        [c.now, shine('w1'), sfx('click')]), say('e09')],
      [cues(...ADV.map((w) => [w.toLowerCase(), prop({ w0: { word: w } }), sfx('tick')])), say('e10')],
      // Frau Adler hands over her umbrella
      [clear, ...approach, prop({ umb: null, schirm: held('adler') }),
        cues(['Schirm', prop({ schirm: held('berger') })],
          ['sonst', ...train([st('sonst'), '{v:werden}', 'Sie', '{t:nass}'])],
          ['Zuerst', ...train([st('Zuerst'), '{v:trinke}', 'ich', 'meinen Tee'])],
          ['danach', ...train([st('danach'), '{v:schreibe}', 'ich', 'weiter'])],
          ['Außerdem', ...train([st('Außerdem'), '{v:gibt}', 'es', 'hier …'])]), say('d04')],
      // he opens the door a second time, looks out, and closes it again
      [clear, { place: DOOR }, cut(CD), prop({ laptop: null, tea: null }), sfx('creak'), set({ door: { to: 1, dur: 0.8 } }), cues([c.later, set({ door: { to: 0, dur: 0.7 } }), sfx('creak'), { turn: { berger: false } }]), say('e11')],
      // "es" always rides right behind the verb: "trotzdem" cannot squeeze in
      [...toWindow, ...train(['Er', '{v:nimmt}', '{a:es}', { gone: true }], esL), prop({ w3: wagon(st('trotzdem'), esL.xs[3], esL.s, { y: UP }) }),
        cues(['nehme', move({ w3: { x: r3((esL.xs[1] + esL.xs[2]) / 2), y: yAt(TRACK.upper - 0.02, TRACK.d), dur: 0.5 } })], ['es', sfx('slip'), move({ w3: { rot: 0.12, dur: 0.15 } })],
          ['trotzdem', move({ w3: { x: esL.xs[3], y: FRONT, rot: 0, arc: 0.15, dur: 0.7 } }), sfx('click')]), say('b04')],
      [shine('w2'), say('e12')]),
    // 4 · aduso: only hooks between two trains
    act(3,
      [...window_({}, { schirm: held('berger') }), clear, cues(...aduso.map((w, i) => [w, prop({ ['w' + i]: wagon(five[i], fiveL.xs[i], 1), ['n' + i]: label(five[i], fiveL.xs[i], fiveL.s) }), sfx('pop')]),
        ['aduso', prop(Object.fromEntries(aduso.map((w, i) => ['n' + i, { word: `{e:${w[0]}}${w.slice(1)}` }]))), sfx('click')]), say('e13')],
      [cues(['Der Zug', ...train(['Der Zug fällt aus,', hook('denn'), 'ein Baum', '{v:liegt}'])]), say('e14')],
      [cues(['aber', ...train([hook('aber'), 'morgen um sechs', '{v:fährt}', 'ein Bus'])], ['sondern', ...train(['… kein Taxi,', hook('sondern'), 'ich', '{v:warte}'])]), say('d05')],
      [clear, cues(['Ich wollte', ...train(['… anrufen,', hook('doch'), 'mein Akku', '{v:war}', 'leer'])]), say('e15')],
      // side by side, the same words: the verb at the end, and in second place
      [clear, cues([c.weil, prop(sideBySide(0)), sfx('pop')], [c.denn, prop(sideBySide(1)), sfx('pop')]), say('e16')]),
    // 5 · what is said twice may go: the second "ich habe" leaves the train
    act(4,
      [...window_({}, { schirm: held('berger'), laptop: laptopByAdler }), ...still(twice, twiceL),
        cues([c.subject, move({ w4: { x: r3(twiceL.xs[4] + 0.5), y: UP, alpha: 0, arc: 0.1, dur: 0.9 } }), sfx('slip')],
          [c.helper, move({ w5: { x: r3(twiceL.xs[5] + 0.4), y: UP, alpha: 0, arc: 0.1, dur: 0.9 } }), sfx('slip')],
          ['Ich habe', move({ w6: { x: twiceL.xs[4], dur: 0.7 } }), sfx('click')]), say('e17')],
      [cues(['Wir treffen', ...train(['… am Gleis', hook('oder'), 'im Café'])], ['Der Warteraum', ...train(['… ist klein,', hook('aber'), 'warm'])], ['Er nimmt', ...train(['… den Zug,', hook('sondern'), 'ein Taxi'])]), say('e18')],
      // after denn two wagons are missing: the subject and the verb
      [...still(stop.map((p) => (p.slot ? slot : p)), stopL), sfx('slip'),
        cues([c.needS, prop({ w2: wagon('ich', stopL.xs[2], stopL.s) }), sfx('click')], [c.needV, prop({ w3: wagon('{v:bin}', stopL.xs[3], stopL.s) }), sfx('click'), shine('w3')]), say('e19')]),
    // 6 · typical mistakes
    act(5,
      [{ place: { ...DOOR, adler: at(-3.45, { d: 0.2 }) } }, { sit: { adler: false } }, cut(CD), set(NIGHT), prop({ ...bag, schirm: held('berger') }), say('b05')],
      [...toWindow, clear, prop({ w0: wagon('Weil die Straßen frei sind,', err0.xs[0], err0.s), w1: wagon('ich', err0.xs[1], err0.s), w2: wagon('{v:nehme}', err0.xs[2], err0.s) }), sfx('slip'),
        cues([c.straight, sfx('tick'), move({ w2: { x: errL.xs[1], dur: 0.6, glow: 1 }, w1: { x: errL.xs[2], arc: 0.4, dur: 0.8 } })], ['nehme ich', sfx('click')]), say('e20')],
      [say('b06')],
      [clear, cues(['deshalb', ...train([st('deshalb'), 'die Pendler', '{v:müssen}', '{t:warten}'], pend0)]), say('d06')],
      [cues(['deshalb müssen', move({ w2: { x: pendL.xs[1], dur: 0.6, glow: 1 }, w1: { x: pendL.xs[2], arc: 0.4, dur: 0.8 } }), sfx('click')], [c.other, clear], ['aber der Bus', ...train([hook('aber'), 'der Bus', '{v:ist}', 'pünktlich'])]), say('e21')],
      [...still([house('dass'), 'der Zug', 'schon', '{v:ist}', '{t:abgefahren}'], ist0),
        cues([c.back, sfx('roll'), move({ w3: { x: istL.xs[4], arc: 0.4, dur: 0.9, glow: 1 }, w4: { x: istL.xs[3], dur: 0.8 } })]), say('e22')]),
    // 7 · the memory aid: a hook, a grey wagon at the front, a red wagon with its tail light
    act(6,
      [...window_({}, { schirm: held('berger') }), clear, cues([c.hook, prop({ w0: wagon(hook('aduso'), CW - 1.35, 1), n0: label(hook('aduso'), CW - 1.35, 1) }), sfx('pop')],
        [c.wagon, prop({ w1: wagon(st('deshalb'), CW - 0.05, 1) }), sfx('pop')], [c.withWeil, prop({ w2: wagon('{v:stürmt}', CW + 1.35, 1) }), sfx('pop')], [c.tail, shine('w2')]), say('e23')]),
    // 8 · the storm dies down, the taxi comes, the umbrella goes back
    act(7,
      [...window_({}, { schirm: held('berger') }), set({ storm: { to: 0, dur: 2 }, taxi: { to: 1, dur: 2 } }), ...approach, { face: { adler: 'smile' } },
        prop({ schirm: held('adler') }), say('e24')]),
    // 9 · the door: he leaves, she asks why
    act(8,
      [{ place: { berger: at(-4.75, { d: 0.5, left: true }), adler: DOOR.adler } }, { sit: { adler: false } }, cut(CD), set({ ...NIGHT, storm: 0, taxi: 1 }), prop({ ...bag, schirm: held('adler') }),
        { walk: { berger: -5.45 } }, { cues: [[0.9, set({ door: { to: 1, dur: 0.7 } })], [0.9, sfx('creak')]] }, say('d07')],
      [{ turn: { berger: false } }, { face: { berger: 'smile' } }, say('b07')],
      [{ calm: ['berger'] }, say('e25')]),
    // 10 · the next morning
    act(9,
      [{ place: { adler: ON_BENCH } }, { sit: { adler: true } }, cut(CM), set({ ...NIGHT, storm: 0 }), prop({ ...atBench, ...sign(CANCELLED) }), say('e26')],
      [set({ morning: { to: 1, dur: 1.6 } }), morph({ sign: { to: ONTIME, fx: 'flip' } }), sfx('click'), { face: { adler: 'smile' } },
        cues([c.tracks, prop(Object.fromEntries([0, 1, 2].flatMap((i) => [['s' + i, wagon(slot, r3(CM + 1.0 + i * 0.36), 1, { s: 0.65, y: r3(FRONT - 0.04) })], ['t' + i, wagon(slot, r3(CM + 1.0 + i * 0.36), 1, { s: 0.65, y: r3(UP + 0.02) })]]))), sfx('pop')]), say('e27')]),
  ];

  /* ---------- practice ----------
     Before the answer the track shows only what the task itself already says; every other place is an empty wagon of the
     same size. The right answer fills them, the switch clicks and the train leaves; after a wrong one it jolts. */
  const Q = {
    p01: [[house('weil'), 'es', 'draußen', '{v:stürmt}'], [1, 2, 3]],
    p02: [['Weil der Zug ausfällt,', '{v:nehmen}', 'wir', '…'], [1, 2, 3]],
    p03: [['… nervös,', hook('denn'), 'er', '{v:hat}', '…'], [1]],
    p04: [[hook('denn'), 'sie', '{v:muss}', '…', '{t:beenden}'], [1, 2, 3, 4]],
    p05: [['Es stürmt,', st('deshalb'), '{v:fährt}', 'kein Zug'], [2, 3]],
    p06: [['Ich', '{v:nehme}', '{a:es}', st('trotzdem')], [2, 3]],
    p07: [[hook('aber'), 'morgen früh', '{v:fährt}', 'ein Bus'], [1, 2, 3]],
    p08: [['… getrunken', hook('und'), 'sie', '{v:hat}', 'einen …'], []],
    p09: [[house('dass'), '…', '{v:habe}', '{t:verschieben}', '{t:können}'], [1, 2, 3, 4]],
    p10: [[house('sobald'), 'die Gleise', 'frei', '{v:sind}'], [1, 2, 3]],
  };
  const PSW = { x: CW + 1.75, y: yAt(1.87, TRACK.d), d: TRACK.d, s: 0.9 };
  const practice = T.practice.map((p) => {
    const [parts, hidden] = Q[p.src], open = parts.map((q, i) => (hidden.includes(i) ? slot : q));
    const L = layout(open.map((q, i) => (q.slot ? { slot: true, keep: textOf(parts[i]) } : q)));
    const n = parts.length, ids = Object.keys(propsOf(open, L)), xOf = (id) => L.xs[+id[1]];
    const start = [clear, prop({ switch: { thing: 'weiche', flip: false, ...PSW } }), ...train(open, L)];
    const jolt = [sfx('slip'), move(Object.fromEntries(ids.map((id) => [id, { x: r3(xOf(id) + 0.09), dur: 0.14 }]))), wait(0.2), move(Object.fromEntries(ids.map((id) => [id, { x: xOf(id), dur: 0.2 }]))), wait(0.3)];
    const verbs = parts.flatMap((q, i) => (/\{v:/.test(textOf(q)) ? ['w' + i] : []));
    const go = [wait(1.5), ...leave(n), wait(0.9), clear];
    let right = [prop({ switch: { flip: true } }), ...still(parts, L), sfx('click'), shine(...verbs), ...go], miss = { '*': jolt };
    if (p.src === 'p08') right = [prop({ switch: { flip: true } }), move({ w2: { y: UP, x: r3(L.xs[2] + 0.5), alpha: 0, arc: 0.1, dur: 0.9 }, w3: { y: UP, x: r3(L.xs[3] + 0.5), alpha: 0, arc: 0.1, dur: 0.9 } }), wait(0.8), move({ w4: { x: r3(L.xs[2] + (width(parts[4], L.s, SMALL) - width(parts[2], L.s, SMALL)) / 2), dur: 0.6 } }), wait(0.5), sfx('click'), ...go];
    if (p.src === 'p05') {              // "kein Zug" pushes in front of the verb: the train sets off the wrong way and has to come back
      const wrong = { w2: wagon('kein Zug', L.xs[2], L.s), w3: wagon('{v:fährt}', L.xs[3], L.s) }, shift = (dx) => Object.fromEntries(['w0', 'w1', 'w2', 'w3'].map((id) => [id, { x: r3(xOf(id) + dx), dur: 0.7 }]));
      miss = { '*': jolt, 1: [prop({ w2: null, w3: null }), prop(wrong), wait(0.5), sfx('roll'), move(shift(-0.16)), wait(0.8), sfx('slip'), wait(0.3), move(shift(0)), wait(0.8), prop({ w2: null, w3: null }), prop({ w2: wagon(slot, L.xs[2], 1), w3: wagon(slot, L.xs[3], 1) })] };
    }
    return { ...p, stage: { start, right, miss } };
  });
  const last = ['Der Zug', '{v:fährt}', 'wieder'];
  const practiceStage = {
    cast: ['adler', 'berger'], ask: { who: 'adler', frame: ['adler', 'berger'] },
    // Herr Berger is in the city: he joins by video call, a pale picture beside her laptop
    start: [{ place: { adler: ADLER, berger: at(CW + 0.55, { left: true }) } }, { sit: { adler: false, berger: false } }, cut(CW), set({ door: 0, storm: 0, morning: 1, taxi: 0, train: 0 }), { ghost: { berger: { to: 0.4, dur: 0.01 } } },
      prop({ ...onShelf, laptop: laptopByAdler, switch: { thing: 'weiche', flip: false, ...PSW } }), say('i01')],
    right: { '*': { laugh: ['adler', 'berger'], say: ['ok1', 'ok2', 'ok3'], hold: 0.8 } }, miss: { '*': { who: 'adler', say: [] } }, afterMiss: 1.8,
    end: [clear, prop({ switch: null }), set({ train: { to: 1, dur: 1.6 } }), sfx('roll'), wait(1.2), ...train(last), wait(0.8), shine('w1'), { trig: { berger: 'cheer', adler: 'wave' } }, say('fin')],
  };
  return { acts, practice, practiceStage };
}
// the five hooks hang with their labels side by side (the labels are wider than the hooks)
function spread(words) {
  for (let s = 0.95; s >= 0.7; s = r3(s - 0.01)) {
    const w = words.map((t) => (em(t) * 12 * s) / SMALL), total = w.reduce((a, b) => a + b, 0) + 0.08 * (w.length - 1), wl = (em(words[0]) * 12 * s) / NARROW, wr = (em(words[words.length - 1]) * 12 * s) / NARROW;
    let x = -total / 2; const xs = w.map((v) => { const m = x + v / 2; x += v + 0.08; return m; });
    if (xs[0] - wl / 2 >= -HALF && xs[xs.length - 1] + wr / 2 <= HALF) return { s, xs: xs.map((v) => r3(CW + v)) };
  }
  throw Error('the hooks do not fit');
}
function sideBySide(k) {
  const parts = [house('weil'), 'es', '{v:stürmt}', hook('denn'), 'es', '{v:stürmt}'], L = layout(parts), pick = k ? [3, 4, 5] : [0, 1, 2];
  return Object.fromEntries(pick.flatMap((i) => [['w' + i, wagon(parts[i], L.xs[i], L.s, i === 2 ? { glow: 1 } : {})], ...(hasLabel(parts[i]) ? [['n' + i, label(parts[i], L.xs[i], L.s)]] : [])]));
}
export const STAGING = { set: 'bahnhof', cast: ['adler', 'berger'], cases: false, camStart: CB, setStart: NIGHT,
  filmStart: [{ place: { adler: ON_BENCH, berger: at(-1.7, { d: 0.35 }) } }, { sit: { adler: true } }, prop({ ...bag, ...atBench, ...sign(CANCELLED) })] };

/* ---------- the reviewed script's lines ---------- */
const WHO = { 'ERZÄHLER': null, ADLER: 'adler', BERGER: 'berger' };
export function readScript(md, narrator = 'elisa') {
  const out = {};
  const add = (id, who, text) => { if (!(who in WHO)) throw Error('unknown speaker ' + who); const [t, gloss] = text.split(/\s*‖\s*[a-z]{2}:\s*/); out[id] = { who: WHO[who] || narrator, text: t.trim().replace(/\s*✗$/, ''), ...(gloss ? { gloss: gloss.trim().replace(/\s*✗$/, '') } : {}) }; };
  for (const raw of md.split('\n')) {
    const m = /^([a-z]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.+)$/.exec(raw.trim()); if (m) { add(m[1], m[2], m[3]); continue; }
    for (const r of raw.matchAll(/→ (r\d\d[a-z]?) ([A-ZÄÖÜ]+): ([^|→]+?)(?=\s*(?:\||→ r\d|$))/g)) add(r[1], r[2], r[3]);
  }
  return out;
}

/* ---------- each version's words (the German ones are the film's, the English ones explain) ---------- */
export function textPack(md, lang) {
  const en = lang === 'en', t = (de, eng) => (en ? eng : de), both = (de, eng) => (en ? `${de} · ${eng}` : de);
  const lines = readScript(md, en ? 'narrator' : 'elisa');
  const extra = {
    i01: { who: 'adler', text: 'Die Weichen müssen wieder stimmen. Hilfst du uns bei den Zügen?', gloss: 'The switches need setting again. Will you help us with the trains?' },
    ok1: { who: 'adler', text: 'Genau so.', gloss: 'Just like that.' }, ok2: { who: 'berger', text: 'Das passt.', gloss: 'That fits.' }, ok3: { who: 'adler', text: 'Richtig gestellt.', gloss: 'Set correctly.' },
    fin: { who: 'adler', text: 'Der Zug fährt wieder. Danke fürs Mitspielen.', gloss: 'The train is running again. Thanks for playing along.' },
  };
  for (const [id, l] of Object.entries(extra)) lines[id] = en ? l : { who: l.who, text: l.text };
  // Only main clauses are strips: a strip numbers its verb wagon, and a verb at the end of a Nebensatz has no such number.
  const strips = {
    deshalb: [['Deshalb', 'x', 'con'], ['nehme', 'v', 'verb'], ['ich', 'n', 'sub'], ['ein Taxi.', 'x', 'taxi']],
    denn: [['denn', 'c', 'con'], ['ein Baum', 'x', 'sub'], ['liegt', 'v', 'verb'], ['auf den Gleisen.', 'x', 'ort']],
  };
  const row = (at, ...c) => ({ c, ...(at ? { at } : {}) }), rows = (...list) => ({ rows: list }), chip = (text, at) => ({ t: text, ...(at ? { at } : {}) }), chips = (...list) => ({ chips: list });
  const flip = (wrong, right, toAt, at) => ({ morph: [{ t: wrong, ...(at ? { at } : {}), to: right, toAt, fx: 'flip' }] });
  // Short boards: on a 320 px phone and on a wide screen the train below them stays visible (boards.mjs checks it), so
  // only boards whose note has a title, or that have room, carry one.
  const boards = {
    e02: { title: t('Drei kleine Wörter', 'Three little words'), items: [rows(row('denn', '1', '…, {e:denn} ein Baum {v:liegt} auf den Gleisen.'), row('trotzdem', '2', '{e:Trotzdem} {v:gehe} ich jetzt los.'), row('weil', '3', '…, {e:weil} es {v:stürmt}.'))] },
    e03: { title: t('Konnektoren', 'Connectors · Konnektoren'), items: [{ cards: [
      { pic: 'email', t: both('…, {e:weil} ich krank bin.', '… because I\'m ill.'), at: t('Entschuldigung', 'apology') },
      { pic: 'abstimmung', t: both('Das Projekt ist teuer, {e:trotzdem} lohnt es sich.', 'The project is expensive, but it\'s still worth it.'), at: t('Besprechung', 'meeting') },
      { pic: 'pruefung', t: both('Prüfung', 'exam'), at: t('Prüfung', 'exam') }] }] },
    e04: { items: [chips(chip('Ich bleibe drinnen, {e:weil} {n:es} draußen {v:stürmt}.')),
      chips(chip('{e:weil}: Konnektor', t('Zuerst', 'First')), chip('{n:es}: Subjekt', t('Subjekt', 'the Subjekt')), chip('{v:stürmt}: ' + t('Verb am Ende', 'am Ende · at the end'), t('ganz am Ende', 'very end')))] },
    e06: { items: [rows(row(t('zusammen', 'stays together'), '…, {e:ob} der Kiosk morgen früh {v:aufmacht}.', both('bleibt zusammen', 'stays together')),
      row(t('Partizip', 'Partizip'), '…, {e:nachdem} die Bahn die Strecke {t:gesperrt} {v:hatte}.', t('Partizip + Verb', 'after the railway had closed the line')))] },
    e07: { items: [chips(chip('…, {e:dass} ich den Termin nicht {v:habe} {t:verschieben können}.')),
      chips(chip('zwei Infinitive: Verb davor', t('zwei Infinitive', 'zwei Infinitive')), ...(en ? [chip('two infinitives: verb in front', 'zwei Infinitive')] : []))] },
    e08: { title: t('Nebensatz vorn', 'Nebensatz first'), items: [chips(chip('{e:Weil} es {v:stürmt}, {v:bleibe} ich drinnen.', t('vorne', 'comes first')), chip('{e:Sobald} der Sturm {v:nachlässt}, {v:schicke} ich meinen Artikel {t:ab}.', 'Frau Adler'))] },
    e09: { title: 'deshalb', items: [{ strip: 'deshalb', steps: [{ at: t('Position 1', 'position one'), mark: 'con', label: 'Position 1' }, { at: t('sofort', 'straight away'), mark: 'verb', label: 'Verb' }, { at: t('dann', 'then the Subjekt'), mark: 'sub', label: 'Subjekt' }] }] },
    e10: { items: [chips(chip('trotzdem · deshalb · darum · zuerst · dann · danach · sonst · außerdem', t('Genauso', 'same way')), chip(both('zwischen den Sätzen: Komma oder Punkt', 'between the sentences: comma or full stop'), t('Zwischen', 'Between')))] },
    e11: { items: [rows(row(t('Vorn', 'At the front'), 'Position 1', 'Es ist teuer, {e:trotzdem} {v:nimmt} er ein Taxi.'),
      row(t('direkt nach dem Verb', 'right after the Verb'), both('direkt nach dem Verb', 'right after the verb'), 'Er {v:nimmt} {e:trotzdem} ein Taxi.'),
      row(t('weiter hinten', 'further back'), both('weiter hinten', 'further back'), 'Er {v:nimmt} nach fünf Minuten {e:trotzdem} ein Taxi.'))] },
    e12: { title: t('Immer hinter den kleinen Pronomen', 'Always after the small pronouns'), items: [rows(row(t('unbetonten Pronomen', 'Pronomen'), '✓', 'Ich {v:nehme} {a:es} {e:trotzdem}.'), row(t('Nicht:', 'other order'), '✗', 'Ich nehme {e:trotzdem} es.'))] },
    e13: { title: 'aduso', items: [chips(chip('{e:a}ber · {e:d}enn · {e:u}nd · {e:s}ondern · {e:o}der = aduso', 'aduso')), chips(chip('Position 0', t('Position 0', 'position zero')))] },
    e14: { title: t('Nach aduso', 'After aduso'), items: [{ strip: 'denn', steps: [{ at: t('normaler Hauptsatz', 'normal Hauptsatz'), mark: 'con' }, { at: t('Position 1', 'position one'), mark: 'sub' }, { at: t('Position 2', 'position two'), mark: 'verb' }] }] },
    e15: { items: [chips(chip(t('doch = Gegensatz: wie aduso', 'doch = Gegensatz · contrast'), 'doch'), chip(both('Ich wollte anrufen, {e:doch} mein Akku {v:war} leer.', 'I wanted to call, but my battery was dead.'), 'Ich wollte'))] },
    e16: { title: 'weil · denn', items: [rows(row(t('Weil schickt', 'Weil sends'), '{e:weil} es {v:stürmt}', both('→ Verb am Ende', 'verb at the end')), row(t('Denn steht', 'Denn stands'), '{e:denn} es {v:stürmt}', '→ Position 2'))] },
    e17: { title: t('Doppeltes darf weg', 'Drop what\'s repeated'), items: [flip('Ich {v:habe} einen Tee {t:getrunken} und {e:ich habe} einen Artikel {t:geschrieben}.', 'Ich {v:habe} einen Tee {t:getrunken} und einen Artikel {t:geschrieben}.', t('gleiche Hilfsverb', 'the same Hilfsverb'))] },
    e18: { items: [rows(row('Wir treffen', 'Wir treffen uns am Gleis {e:oder} im Café.'), row('Der Warteraum', 'Der Warteraum ist klein, {e:aber} warm.'), row('Er nimmt', 'Er nimmt nicht den Zug, {e:sondern} ein Taxi.'))] },
    e19: { title: t('Nach denn: nie', 'After denn: never'), items: [flip('✗ Ich bleibe hier, denn müde.', '✓ Ich bleibe hier, {e:denn} {n:ich} {v:bin} müde.', t('mit Subjekt', 'with a Subjekt'))] },
    e20: { title: t('Komma, dann das Verb', 'Comma, then the verb'), items: [flip('✗ Weil …, {e:ich nehme} …', '✓ Weil die Straßen frei {v:sind}, {v:nehme} ich jetzt ein Taxi.', t('direkt', 'straight after'))] },
    e21: { title: t('Die Wortstellung', 'Word order'), items: [flip('✗ deshalb {e:die Pendler müssen}', '✓ {e:deshalb} {v:müssen} die Pendler {t:warten}', 'deshalb müssen'), flip('✗ aber {e:ist} der Bus pünktlich', '✓ {e:aber} der Bus {v:ist} pünktlich', 'aber der Bus', t('umgekehrte', 'opposite'))] },
    e22: { title: t('Perfekt im Nebensatz', 'Perfekt in the Nebensatz'), items: [flip('✗ …, dass der Zug schon {e:ist} abgefahren.', '✓ …, dass der Zug schon {t:abgefahren} {v:ist}.', t('ganz hinten', 'right at the back'))] },
    e23: { items: [rows(row(t('Aduso', 'hook'), 'aduso', both('zählt nicht – Position 0', 'doesn\'t count')), row(t('Wagen', 'wagon'), 'deshalb & Co.', 'Position 1 – Verb – Subjekt'), row(t('bei weil', 'with weil'), 'weil & Co.', both('Verb mit Schlusslicht', 'verb with the tail light')))] },
    e24: { title: t('Zusammenfassung', 'Summary'), items: [rows(row(t('Erstens', 'One'), '1', 'Nebensatz: Konnektor – Subjekt – … – Verb am Ende · zwei Infinitive: Verb davor'), row(t('Zweitens', 'Two'), '2', 'Nebensatz vorn → Hauptsatz beginnt mit dem Verb'),
      row(t('Drittens', 'Three'), '3', 'deshalb, trotzdem …: Position 1 – Verb – Subjekt · auch in der Mitte, nach Pronomen'), row(t('viertens', 'four'), '4', 'aduso: Position 0 · Doppeltes darf weg, nur nicht nach denn'))] },
    e25: { title: t('Bonus-Tipp', 'Bonus tip'), items: [rows(row(t('antwortest', 'answer'), '✓', 'Warum? – {e:Weil} der Wind schwächer {v:wird}.'), row(t('Mit denn', 'With denn'), '✗', 'Warum? – Denn der Wind wird schwächer.'))] },
    // "Mitspielen" is only said in e27: that chip comes with it
    e26: { title: t('So übst du weiter', 'Keep practising'), items: [chips(chip('Üben · Neu', 'Üben'), chip('Sprechen', 'Sprechen'))] },
    e27: { title: t('So übst du weiter', 'Keep practising'), items: [chips(chip('▶ ' + t('Mitspielen', 'Play along'), t('Mitspielen', 'Play along')), chip('Üben · Neu'), chip('Sprechen'))] },
  };
  // The player numbers a 'v' wagon by its seat and draws the bracket from it to the last wagon. Neither is true here: p02 has
  // no second verb part, and in p09 habe stands in a Nebensatz. So no 'v' role; p09's infinitives keep 't' (the hint places them).
  const roles = { p02: ['x', 'x', 'n', 'x'], p09: ['x', 'x', 'n', 'x', 'x', 't', 't'] }, seats = { p02: ['1', '2', '', ''], p09: Array(7).fill('') };
  const practice = md.split('\n').filter((l) => /^p\d\d /.test(l)).map((raw) => {
    const m = /^(p\d\d) \(([^)]+)\) (.*?) → Antwort: (.*?)(?: \(auch richtig: (.*?)\))? \|/.exec(raw); if (!m) throw Error('cannot parse practice: ' + raw.slice(0, 50));
    const [, src, form, cue, answer, other] = m, ids = [`r${src.slice(1)}`]; if (lines[ids[0] + 'b']) ids.push(ids[0] + 'b');
    const common = { src, react: ids }, explanation = en && lines[ids[0] + 'b'] ? lines[ids[0] + 'b'].text : lines[ids[0]].text;
    if (form.includes('choice:')) { const options = form.split('choice: ')[1].split(' / '), right = options.indexOf(answer); if (right < 0) throw Error('missing choice ' + src); return { ...common, part: form.startsWith('act') ? 'act' : 'choice', kind: 'choice', cue, q: cue.includes('___') ? cue : cue + ' ___', options, right, why: Object.fromEntries(options.map((_, i) => [i, explanation])) }; }
    if (form.startsWith('order:')) { const tiles = form.slice(7).split(' · '); return { ...common, part: 'order', kind: 'order', cue, tiles, roles: roles[src], seats: seats[src], first: 0, ok: [answer.replace(/[.!?]$/, '')], end: answer.slice(-1), why: Object.fromEntries(['first', 'mid', 't_end', 'v_1', 'v_2'].map((k) => [k, explanation])) }; }
    return { ...common, part: 'type', kind: 'type', cue, ok: [answer, ...(other ? [other] : [])].map((x) => x.replace(/[.!?]$/, '')), end: answer.slice(-1), hint: explanation, why: { type: explanation } };
  });
  const acts = [...md.matchAll(/^## \d+ · (.+)$/gm)].map((m) => m[1]);
  const cue = {                                              // narration words the pictures wait for
    first: t('Zuerst kommt', 'First comes'), end: t('ganz am Ende', 'very end'), two: t('zwei Infinitive', 'zwei Infinitive'), before: t('rückt', 'moves in front'), verb: t('direkt mit dem Verb', 'straight with the Verb'),
    pos1: t('Position 1', 'position one'), now: t('sofort', 'straight away'), later: t('weiter hinten', 'further back'), weil: t('Weil schickt', 'Weil sends'), denn: t('Denn steht', 'Denn stands'),
    subject: t('gleiche Subjekt', 'same Subjekt'), helper: t('gleiche Hilfsverb', 'the same Hilfsverb'), needS: t('mit Subjekt', 'with a Subjekt'), needV: t('und Verb', 'and a Verb'),
    straight: t('direkt', 'straight after'), other: t('umgekehrte', 'opposite'), back: t('ganz hinten', 'right at the back'),
    withWeil: t('bei weil', 'with weil'), hook: t('Haken', 'hook'), wagon: t('Wagen', 'wagon'), tail: t('Schlusslicht', 'tail light'), tracks: t('Gleisen', 'tracks'),
  };
  return { lines, strips, boards, practice, acts, cue };
}
