// k439 · Futur II: Vermutungen über Vergangenes und Abschlüsse in der Zukunft (C1) · "Lenas Umzug auf dem Zeitband".
// The staging every language version shares: acts and beats (format v1 steps), props, the practice's staging. Only the
// words differ per version: each version's script.mjs passes its text pack T (lines, boards, strips, practice texts, the
// German words on props and on the time band, and the narration words some cues wait for) to film(T).
//   import { film } from '../k439-long/staging.mjs';  const v1 = film(T);
// Two places (an act's `set`): Antons Werkstatt (acts 1–2) and Lena's new flat (the set `wohnung`, the rest and the
// practice). Visual code: what is only supposed is a see-through bubble with a dashed rim and a "?" (tone 'guess');
// when it turns out true it fills in and the "?" flips to a tick (step `sure`). The glowing time band on the floor
// (tape look 'band'): behind "jetzt" the past (sepia), ahead the future (pale); the camera flies along it to Friday
// (tint 'future') and looks back (an arc on the band). Cues wait for German example words that every version says, or
// for narration words from T.cue (missing: the step fires at once).

const at = (x, o = {}) => ({ x, d: o.d ?? 0, left: o.left ?? false, show: o.show ?? true });
const cam = (x, s = 1.0) => ({ cam: [x, 1, s] });
const say = (id) => ({ say: id });
const cues = (...pairs) => ({ cues: pairs });
const prop = (o) => ({ prop: o }), move = (o) => ({ move: o });
const BAND_D = 0.62;                                               // the time band lies in front of everyone's feet
// the workshop (werkstatt): Anton behind his bench
const BENCH = { x: 2.7, d: -0.5, left: true, show: true };
// a moving box on the floor (s scales it), a guess (a picture in a see-through bubble)
const box = (x, o = {}) => ({ thing: 'kiste', x, y: 0, d: -0.9, s: 1, ...o });
const guess = (pic, x, y, o = {}) => ({ pic, tone: 'guess', x, y, d: 0.12, s: 0.8, bob: 0.02, ...o });
const onBand = (x, o = {}) => ({ x, y: 0.62, d: BAND_D + 0.02, s: 0.46, dur: 1.1, arc: 0.35, ...o });
// the flat (wohnung): door −5.6, window −2.2, second window 2.4, stove 5.4, doorway 8.4
const NOW = 0.0;
const band = (T, marks, o = {}) => ({ tape: { look: 'band', from: -6.5, to: 10.5, d: BAND_D, now: NOW, marks, dur: 1.4, ...o } });
// the moving boxes in the flat: a mountain right of the people, a few by the door
const MOUNTAIN = [[2.3, 0, -0.95], [2.9, 0, -0.95], [2.6, 0.45, -0.96], [3.5, 0, -1.0], [-3.6, 0, -0.9], [-4.15, 0, -0.95], [-3.85, 0.45, -0.96]];
const mountain = () => Object.fromEntries(MOUNTAIN.map(([x, y, d], i) => ['m' + i, box(x, { y, d })]));

export const CUE = {                                                // the German narration words cues wait for
  e01late: 'außer Lena', e03back: 'schaut zurück', e03fwd: 'nach vorn', e03done: 'erledigt',
  e06show: 'Perfektsatz', e07put: 'setzt er', e07drop: 'Position 2', e07slide: 'Platz machen', e07base: 'Grundform', e08two: 'zwei Wörter',
  e11again: 'Es heißt', e11sein: 'bleibt es bei sein', e13three: 'drei Wörter',
  e14q: 'deiner Frage', e14guess: 'ich vermute', e15stop: 'Haltestelle', e15end: 'Schluss',
  e17past: 'hinter uns', e17now: 'Das ist jetzt',
  e18fwd: 'Stell dich', e18turn: 'dreh dich um', e18back: 'schau zurück', e18done: 'erledigt',
  e20end: 'ganz ans Ende',
  e21talk: 'Rede', e22when: 'Zeitangabe', e22later: 'erst noch',
  e23past: 'Vergangenes', e24loop: 'immer wieder', e24a: 'Erst ist', e24b: 'dann folgt', e24c: 'darf hinein', e24d: 'Das nennt', e25fwd: 'fertig, aber', e25later: 'erst in der Zukunft',
  e26fast: 'Fast', e26sein: 'auch im Futur II sein', e27swap: 'Zuerst', e28cork: 'zu viel',
  e29lupe: 'Zum Merken', e30lupe: 'Die Lupe', e30flag: 'Die Zielfahne', e34play: 'Mitspielen',
};

// the German words shown on props and on the band; every version shows these (a version may pass its own T.words)
export const WORDS = {
  freitag: 'Freitag', jetzt: 'jetzt', days: ['Dienstag', 'Mittwoch', 'Donnerstag'], morgen: 'morgen, 8 Uhr', erledigt: 'schon erledigt', ziel: 'fertig bis …',
  pos2: 'Position 2', ende: 'Ende',
  s1: ['Lena', '{v:hat}', 'den Bus', '{t:verpasst}'], wird: '{v:wird}', haben: '{t:haben}',
  s2: ['Lena', '{v:ist}', 'zu Fuß', '{t:gegangen}'], sein: '{t:sein}',
  s3: ['Das Paket', '{v:wird}', 'beim Nachbarn'], s3end: ['{t:abgegeben}', '{t:worden}', '{t:sein}'],
  neben: ['wenn', 'wir', '{v:werden}', 'das Regal', '{t:aufgebaut haben}'],
  falsch1: 'gegangen {e:haben}', richtig1: 'gegangen {e:sein}',
  swap: ['{e:haben}', '{e:gehabt}'],
  ge: 'abgegeben {e:ge}worden sein', ohneGe: 'abgegeben worden sein',
};

export function film(T) {
  const w = (k) => (T.cue && T.cue[k]) || CUE[k];
  const W = T.words || WORDS;
  const jetzt = { x: NOW, t: W.jetzt };
  const fri = (x) => ({ x, t: W.freitag, flag: true });
  // the sentence machine on Anton's bench: tiles in a row, two glowing slots (Position 2, Ende)
  const ROW = 1.32, TD = 0.3;
  const tile = (word, x, o = {}) => ({ word, x, y: ROW, d: TD, s: 1, ...o });
  const slots = (endX, endW) => prop({ s2: { word: W.pos2, look: 'slot', x: 1.05, y: ROW, d: TD - 0.01, w: 0.72 }, sE: { word: W.ende, look: 'slot', x: endX, y: ROW, d: TD - 0.01, w: endW } });
  const X4 = [0.45, 1.05, 1.82, 2.78];
  const sentence = (words, ids = ['t0', 't1', 't2', 't3']) => prop(Object.fromEntries(words.map((t, i) => [ids[i], tile(t, X4[i])])));
  // a guess finds its place on the band: behind "jetzt" (the past) or on it
  const acts = [
    // 1 · Einstieg: Wo bleibt Lena? (the workshop, Saturday 8:15; boxes, a thermos)
    { name: T.acts[0], set: 'werkstatt', cast: ['anton', 'huber', 'lena'], beats: [
      [{ place: { anton: BENCH, huber: at(1.15, { d: 0.12 }), lena: at(-3.4, { show: false }) } }, cam(2.0, 0.1), { sit: { huber: true } },
        prop({ clock: { thing: 'wanduhr', x: 0.4, y: 2.2, d: -1.6, s: 1.4 }, seat: box(1.15, { d: 0.2, s: 0.9 }), th: { thing: 'thermos', x: 1.6, y: 0.55, d: 0.21 },
          b1: box(-0.8, { d: -0.6 }), b2: box(-0.2, { d: -0.7 }), b3: box(-0.5, { y: 0.45, d: -0.65 }), b4: box(0.0, { y: 0.45, d: -0.72, s: 0.85 }) }),
        cues([w('e01late'), { face: { anton: 'surprised' } }]), say('e01')],
      [cues(['Viertel nach acht', prop({ clock: { glow: 1 } })], ['Wo bleibt', prop({ clock: { glow: 0 } })]), say('a01')],
      [{ calm: ['anton'] }, { face: { huber: 'smile' } }, cues(['verpasst haben', prop({ g1: guess('bus', 1.15, 2.2) })]), say('h01')],
      // the door flies open: Lena rushes in with a plant
      [{ place: { lena: at(-3.4) } }, prop({ plant: { thing: 'pflanze', on: 'lena', x: 0.3, y: 0.78, d: 0.05, s: 0.9 } }), { run: { lena: 0.3 } }, { sfx: 'creak' }, { wait: 0.3 }, { face: { lena: 'surprised' } }],
      [cues(['verpasst', { sure: ['g1'] }]), say('l01')],
      [{ calm: ['lena'] }, { face: { huber: 'laugh' } }, say('h02')],
      [{ calm: ['huber'] }, { turn: { lena: true } }, { face: { lena: 'sad' } }, say('l02')],
      // Anton's flag: Friday; behind it a glimpse of the finished flat (only ahead yet: a ghost)
      [{ face: { anton: 'happy' } }, cues(['Bis Freitag', prop({ flag: { word: W.freitag, look: 'flag', x: 3.35, y: 0.95, d: -0.2, s: 1 } })], ['geschafft haben', prop({ glimpse: { pic: 'fertig', tone: 'ghost', x: 3.85, y: 2.3, d: 0.1, s: 0.7, bob: 0.02 } })]), say('a02')],
      [{ turn: { lena: false } }, { calm: ['lena'] }, say('e02')],
      // the time band unrolls across the floor: Frau Huber's guess goes back behind "jetzt", Anton's flag forward
      [{ tape: { look: 'band', from: -1.6, to: 5.2, d: BAND_D, now: 0.75, marks: [{ x: 0.75, t: W.jetzt }], dur: 1.4 } },
        cues([w('e03back'), move({ g1: onBand(-0.55) })], [w('e03fwd'), move({ flag: { x: 3.85, y: 0, d: BAND_D + 0.02, dur: 1.0, arc: 0.4 }, glimpse: { x: 3.85, y: 1.55, s: 0.55, dur: 1.0 } })],
          [w('e03done'), prop({ flag: { glow: 1 } })]), say('e03')],
      [prop({ flag: { glow: 0 } }), say('e04')],
      [{ trig: { huber: 'think' } }, say('e05')],
    ] },
    // 2 · Die Form: the sentence machine on Anton's bench
    { name: T.acts[1], set: 'werkstatt', cast: ['anton'], beats: [
      [{ place: { anton: { ...BENCH, x: 3.85 } } }, cam(1.9, 0.1), cues([w('e06show'), sentence(W.s1)], [w('e06show'), { sfx: 'pop' }]), say('e06')],
      [slots(X4[3], 1.0), cues(
        [w('e07put'), prop({ wd: tile(W.wird, X4[1], { y: 2.45, glow: 1 }) })], [w('e07put'), { trig: { anton: 'pull' } }],
        [w('e07drop'), move({ t1: { y: ROW + 0.48, dur: 0.35 }, wd: { y: ROW, dur: 0.5 } })], [w('e07drop'), { sfx: 'click' }],
        [w('e07slide'), move({ t1: { x: 3.62, y: ROW, s: 0.85, dur: 1.3, arc: 0.3 }, sE: { x: 3.18, w: 1.9, dur: 1.0 } })],
        [w('e07base'), { morph: { t1: { to: W.haben, fx: 'flip' } } }], [w('e07base'), { sfx: 'click' }],
      ), say('e07')],
      [prop({ wd: { glow: 0 } }), cues([w('e08two'), prop({ t3: { glow: 1 }, t1: { glow: 1 } })]), say('e08')],
      [prop({ t3: { glow: 0 }, t1: { glow: 0 } }), say('e09')],
      [say('e10')],
      // a second sentence lands on the bench: sein stays sein
      [prop({ t0: null, t1: null, t2: null, t3: null, wd: null }), slots(X4[3], 1.0), sentence(W.s2), { sfx: 'pop' }, cues(
        [w('e11again'), prop({ wd: tile(W.wird, X4[1], { y: 2.45, glow: 1 }) })],
        [w('e11again'), move({ t1: { y: ROW + 0.48, dur: 0.35 }, wd: { y: ROW, dur: 0.5 } })], [w('e11again'), { sfx: 'click' }],
        [w('e11sein'), move({ t1: { x: 3.55, y: ROW, s: 0.85, dur: 1.1, arc: 0.3 }, sE: { x: 3.15, w: 1.85, dur: 0.9 } })], [w('e11sein'), { morph: { t1: { to: W.sein, fx: 'flip' } } }],
      ), say('e11')],
      [prop({ wd: { glow: 0 } }), say('e12')],
      // Passiv: the end slot stretches, three tiles click in one after the other
      [prop({ t0: null, t1: null, t2: null, t3: null, wd: null, s2: null }), { walk: { anton: 4.35 } },
        prop({ p0: tile(W.s3.join(' '), 0.95, { s: 0.8 }), sE: { word: W.ende, look: 'slot', x: 2.4, y: ROW, d: TD - 0.01, w: 0.5 } }),
        cues([w('e13three'), move({ sE: { x: 2.98, w: 1.72, dur: 0.8 } })],
          ...W.s3end.flatMap((t, i) => { const word = t.replace(/\{[a-z]+:|\}/g, ''), id = 'q' + i, x = [2.45, 3.06, 3.55][i];
            return [[word, prop({ [id]: tile(t, x, { s: 0.8, y: 2.3 }) })], [word, move({ [id]: { y: ROW, dur: 0.35 } })], [word, { sfx: 'click' }]]; })),
        say('e13')],
    ] },
    // 3 · Bedeutung 1: guesses about the past (Lena's flat, later that morning; the street is wet)
    { name: T.acts[2], cast: ['lena', 'huber', 'anton'], beats: [
      [{ place: { lena: at(-1.55), huber: at(0.75), anton: at(1.75, { left: true }) } }, cam(-0.2, 0.1), { set: { wet: 1 } }, prop(mountain()), band(T, [jetzt]),
        cues([w('e14q'), prop({ g1: guess('bus', 0.75, 2.3) })], [w('e14guess'), prop({ g1: { glow: 1 } })]), say('e14')],
      [prop({ g1: { glow: 0 } }), cues([w('e15stop'), move({ g1: { x: 0.0, y: 2.45, dur: 0.6 } })], [w('e15end'), { trig: { huber: 'think' } }]), say('e15')],
      // Lena opens the window: the street shines wet
      [{ sure: ['g1'] }, move({ g1: onBand(-3.1) }), { turn: { lena: true } }, { set: { win: { to: 1, dur: 1.0 } } }, { sfx: 'roll' }, { wait: 0.8 }, { face: { lena: 'surprised' } }, say('l03')],
      // Frau Huber's guess plays on the window pane: a night of rain; then it lands behind "jetzt"
      [{ calm: ['lena'] }, cues(['geregnet haben', prop({ g2: guess('regennacht', -2.2, 1.85, { d: -1.4, s: 0.75 }) })]), say('h03')],
      [move({ g2: onBand(-2.4) }), { turn: { lena: false } }, { wait: 1.2 }, say('e16')],
      // Anton digs through the boxes for his drill
      [{ turn: { anton: false } }, { walk: { anton: 2.0 } }, cues([0.3, move({ m0: { rot: 0.12, dur: 0.2 } })], [0.5, move({ m0: { rot: -0.1, dur: 0.2 } })], [0.7, move({ m0: { rot: 0, dur: 0.2 } })],
        [0.9, move({ m1: { rot: -0.12, dur: 0.2 } })], [1.1, move({ m1: { rot: 0.1, dur: 0.2 } })], [1.3, move({ m1: { rot: 0, dur: 0.2 } })]), { trig: { anton: 'pull' } }, say('a03')],
      [{ turn: { anton: true } }, cues(['gelassen haben', prop({ g3: guess('vergessen', 0.75, 2.3) })]), say('h04')],
      [{ face: { anton: 'surprised' } }, { trig: { anton: 'think' } }, { sure: ['g3'] }, { wait: 0.9 }, { face: { anton: 'laugh' } }, { wait: 0.6 }],
      [{ calm: ['anton'] }, move({ g3: onBand(-3.7) }), say('l04')],
      [cues(['gegangen sein', prop({ g4: guess('heimweg', 0.75, 2.3) })]), say('h05')],
      [cues(['liegen', prop({ g5: guess('sofachips', 1.95, 2.45) })]), say('a04')],
      [cues([w('e17past'), move({ g4: onBand(-1.0, { y: 0.66, s: 0.5 }) })], [w('e17now'), move({ g5: onBand(NOW, { y: 1.1, s: 0.5 }) })], [w('e17now'), { tape: { lit: 0 } }]), say('e17')],
    ] },
    // 4 · Bedeutung 2: a look back from the future (evening; Lena on a box, tired)
    { name: T.acts[3], cast: ['lena', 'huber', 'anton'], beats: [
      [{ place: { lena: at(-0.85, { d: 0.05 }), huber: at(-2.35), anton: at(0.95, { left: true }) } }, cam(-0.2, 0.1), { set: { eve: 1 } }, { dim: { to: 0.12, dur: 0.1 } }, { sit: { lena: true } },
        prop({ ...mountain(), seat: box(-0.85, { d: 0.18, s: 0.9 }), cup: { thing: 'tasse', on: 'huber', x: 0.25, y: 1.12, d: 0.05 }, shelf: { thing: 'regalhalb', x: 4.1, y: 0, d: -1.1 } }), band(T, [jetzt], { dur: 0.001 }),
        { face: { lena: 'sad' } }, say('l05')],
      [{ calm: ['lena'] }, cues(['Bis Freitag', { tape: { marks: [jetzt, fri(8.6)] } }], ['Bis Freitag', { trig: { anton: 'point' } }]), say('a05')],
      // the flight: along the band, past Tuesday, Wednesday, Thursday; boxes empty themselves; at the flag it is done
      [{ tape: { marks: [jetzt, ...W.days.map((t, i) => ({ x: 2.6 + 2 * i, t })), fri(8.6)] } },
        prop({ d0: box(2.6, { d: 0.3, s: 0.8 }), d1: box(4.6, { d: 0.3, s: 0.8 }), d2: box(6.6, { d: 0.3, s: 0.8 }) }),
        { tint: { tone: 'future', to: 0.8, dur: 0.8 } }, { sfx: 'roll' }, cam(7.4, 4.4), { set: { done: { from: 0, to: 1, dur: 4.4 } } }, { dim: { to: 0, dur: 2.0 } },
        cues([1.0, { pop: ['m0', 'm1', 'm2', 'm3'] }], [1.5, prop({ d0: { thing: 'kisteauf' } })], [1.5, { sfx: 'pop' }], [1.9, { pop: ['d0'] }], [1.6, prop({ shelf: { thing: 'regal' } })],
          [2.3, prop({ d1: { thing: 'kisteauf' } })], [2.3, { sfx: 'pop' }], [2.7, { pop: ['d1'] }],
          [3.0, prop({ d2: { thing: 'kisteauf' } })], [3.0, { sfx: 'pop' }], [3.4, { pop: ['d2'] }], [3.3, prop({ flat: { thing: 'kartons', x: 7.6, y: 0, d: -1.0 } })],
          [3.6, prop({ lamp: { thing: 'stehlampe', x: 9.6, y: 0, d: -0.6, glow: 0.8 } })]),
        { wait: 4.6 }],
      [cues([w('e18fwd'), { tape: { now: 8.6 } }], [w('e18turn'), cam(6.2, 2.6)], [w('e18back'), { tape: { arc: { from: 8.6, to: 3.6, t: W.erledigt } } }], [w('e18done'), { tape: { lit: 4 } }]), say('e18')],
      [say('e19')],
      // back to now: Anton reads the instructions like a news anchor
      [{ tint: { tone: null, dur: 0.8 } }, { tape: { arc: null, lit: null, now: NOW, marks: [jetzt, fri(8.6)] } }, prop(mountain()), { set: { done: { to: 0, dur: 1.2 } } }, { dim: { to: 0.12, dur: 1.2 } },
        prop({ shelf: { thing: 'regalhalb' }, flat: null, lamp: null }), cam(-0.2, 2.2), { wait: 2.3 }],
      [prop({ paper: { thing: 'anleitung', on: 'anton', x: 0.3, y: 1.3, d: 0.06 }, pult: { thing: 'pult', x: 0.65, y: 0, d: 0.3 } }), { sfx: 'pop' }, { face: { anton: 'happy' } }, { trig: { anton: 'point' } }, say('a06')],
      [{ face: { lena: 'laugh', huber: 'smile' } }, move({ cup: { y: 1.62, x: 0.12, dur: 0.5 } }), { wait: 1.4 }, move({ cup: { y: 1.12, x: 0.25, dur: 0.5 } })],
      // the subordinate clause: "werden" slides past everything to the very end
      [prop({ pult: null, paper: null }), { calm: ['lena', 'huber'] },
        prop(Object.fromEntries(W.neben.map((t, i) => ['n' + i, { word: t, x: [-1.75, -1.25, -0.65, 0.05, 1.15][i], y: 0.3, d: 0.95, s: 0.7, look: 'paper' }]))),
        cues([w('e20end'), move({ n2: { x: 1.5, dur: 1.4, arc: 0.45 }, n3: { x: -0.6, dur: 1.2 }, n4: { x: 0.5, dur: 1.2 } })], [w('e20end'), { sfx: 'slip' }]), say('e20')],
    ] },
    // 5 · Im Alltag: Perfekt statt Futur II; the Perfekt's three meanings (a glowing marble on the band)
    { name: T.acts[4], cast: ['lena', 'huber', 'anton'], beats: [
      [{ place: { lena: at(-2.0), huber: at(-1.25), anton: at(2.0, { left: true }) } }, cam(-0.2, 0.1), prop(mountain()), band(T, [jetzt, fri(1.15)], { dur: 0.001 }), { face: { lena: 'laugh' } }, say('l06')],
      [{ calm: ['lena'] }, cues([w('e21talk'), prop({ tv: { pic: 'rede', x: 0.45, y: 1.55, d: 0.1, s: 0.75 } })]), say('e21')],
      [{ pop: ['tv'] }, cues([w('e22when'), { tape: { lit: 1 } }]), say('e22')],
      // the Perfekt as a marble: back into the past …
      [{ tape: { lit: null } }, prop({ ball: { thing: 'murmel', x: NOW, y: 0.08, d: BAND_D + 0.03, s: 1.6, glow: 0.8 } }),
        cues([w('e23past'), move({ ball: { x: -3.4, rot: -30, dur: 2.4 } })]), say('e23')],
      // … round and round on "jetzt" (a rule that holds again and again: the turnstile) …
      [move({ ball: { x: NOW, rot: 0, dur: 1.2 } }), cues(
        [w('e24loop'), move({ ball: { x: NOW + 0.35, d: BAND_D + 0.2, rot: 3, dur: 0.6 } })], [w('e24a'), move({ ball: { x: NOW, d: BAND_D + 0.35, rot: 6, dur: 0.6 } })],
        [w('e24b'), move({ ball: { x: NOW - 0.35, d: BAND_D + 0.2, rot: 9, dur: 0.6 } })], ['Wer', move({ ball: { x: NOW, d: BAND_D + 0.03, rot: 12, dur: 0.6 } })],
        ['Wer', prop({ gate: { pic: 'drehkreuz', x: 0.55, y: 1.5, d: 0.1, s: 0.75 } })],
        [w('e24c'), move({ ball: { x: NOW + 0.35, d: BAND_D + 0.2, rot: 15, dur: 0.6 } })], [w('e24d'), move({ ball: { x: NOW, d: BAND_D + 0.03, rot: 18, dur: 0.6 } })]),
        say('e24')],
      // … and forward to a little flag: done, but only tomorrow at eight
      [{ pop: ['gate'] }, cues(['Morgen um acht', { tape: { marks: [jetzt, { x: 1.15, t: W.morgen, flag: true }] } }], [w('e25fwd'), move({ ball: { x: 1.15, rot: 40, dur: 1.4 } })],
        [w('e25later'), prop({ rep: { pic: 'bericht', x: 0.6, y: 1.6, d: 0.1, s: 0.7 } })], [w('e25later'), { tape: { lit: 1 } }]), say('e25')],
    ] },
    // 6 · Tipps & typische Fehler (late afternoon: Frau Huber's seat is empty, her cup still there)
    { name: T.acts[5], cast: ['lena', 'anton'], beats: [
      [{ place: { lena: at(-1.4), anton: at(3.6, { show: false }) } }, cam(-0.4, 0.1), prop({ ...mountain(), seat: box(0.55, { d: 0.1, s: 0.9 }), cup: { thing: 'tasse', x: 0.62, y: 0.45, d: 0.11 } }),
        { turn: { lena: true } }, { wait: 0.6 }, { turn: { lena: false } }, { wait: 0.6 }, { face: { lena: 'surprised' } }],
      [cues(['gegangen haben', prop({ gH: guess('festgeklebt', 0.05, 2.25, { s: 0.75 }), wH: { word: W.falsch1, look: 'paper', x: 0.05, y: 1.5, d: 0.14, s: 0.9 } })]), say('l07')],
      [{ calm: ['lena'] }, cues([w('e26fast'), move({ wH: { rot: 0.12, dur: 0.15 } })], [w('e26fast'), move({ wH: { rot: 0, dur: 0.3 } })],
        [w('e26sein'), { morph: { wH: { to: W.richtig1, fx: 'flip' } } }], [w('e26sein'), prop({ gH: { pic: 'nachbarin' } })]), say('e26')],
      [cues(['gegangen sein', prop({ wH: { glow: 1 } })]), say('l08')],
      // the two words at the end swap places
      [{ pop: ['gH'] }, prop({ wH: null, sw0: { word: W.swap[0], look: 'paper', x: -0.5, y: 0.3, d: 0.95, s: 0.9 }, sw1: { word: W.swap[1], look: 'paper', x: 0.35, y: 0.3, d: 0.95, s: 0.9 } }),
        cues([w('e27swap'), move({ sw0: { x: 0.45, dur: 0.9, arc: 0.4 }, sw1: { x: -0.55, dur: 0.9, arc: -0.25 } })], [w('e27swap'), { sfx: 'click' }]), say('e27')],
      // at the front door: the parcel
      [prop({ sw0: null, sw1: null }), { walk: { lena: -3.0 } }, cam(-3.3, 2.0), { place: { anton: at(-0.2, { left: true }) } }, { walk: { anton: -1.85 } }, { wait: 0.4 }, say('l09')],
      [{ turn: { lena: false } }, { face: { anton: 'happy' } }, cues(['geworden', prop({ wA: { word: W.ge, look: 'paper', x: -2.45, y: 2.45, d: 0.2, s: 0.8 } })]), say('a07')],
      [cues([w('e28cork'), { morph: { wA: { to: W.ohneGe, fx: 'cork' } } }], ['Das Paket', { set: { door: { to: 1, dur: 0.9 } } }], ['Das Paket', { sfx: 'creak' }],
        ['abgegeben worden', prop({ par: { thing: 'paket', x: -5.3, y: 1.15, d: -1.2 } })], ['abgegeben worden', move({ par: { x: -1.6, y: 1.12, d: 0.12, dur: 1.4, arc: 0.6 } })]), say('e28')],
      [{ face: { anton: 'laugh', lena: 'laugh' } }, prop({ wA: { show: false } }), { wait: 1.2 }],
    ] },
    // 7 · Eselsbrücke: the magnifier behind "jetzt", the finish flag ahead
    { name: T.acts[6], cast: [], beats: [
      [cam(-0.2, 0.1), band(T, [jetzt], { dur: 0.001 }), prop({ lupe: { thing: 'lupe', x: -2.1, y: 0.4, d: 0.3, s: 2.4, alpha: 0 }, ziel: { word: W.ziel, look: 'flag', x: 1.4, y: 0, d: BAND_D + 0.02, s: 1.2, alpha: 0 } }),
        move({ lupe: { y: 1.5, alpha: 1, dur: 1.4 }, ziel: { alpha: 1, dur: 1.0 } }), say('e29')],
      [cues([w('e30lupe'), prop({ lupe: { glow: 1 } })], [w('e30flag'), prop({ lupe: { glow: 0 }, ziel: { glow: 1 } })]), say('e30')],
    ] },
    // 8 · Zusammenfassung: Friday evening, the flat finished; all three on the new sofa
    { name: T.acts[7], cast: ['lena', 'huber', 'anton'], beats: [
      [{ place: { lena: at(-0.95, { d: 0.02 }), huber: at(-0.2, { d: 0.02 }), anton: at(0.6, { d: 0.02, left: true }) } }, cam(-0.2, 0.1), { set: { done: 1, eve: 1 } }, { sit: { lena: true, huber: true, anton: true } },
        prop({ sofa: { thing: 'sofa', x: -0.2, y: 0, d: -0.25 }, flat: { thing: 'kartons', x: -3.6, y: 0, d: -1.0 }, shelf: { thing: 'regal', x: 2.5, y: 0, d: -1.1 }, lamp: { thing: 'stehlampe', x: 1.7, y: 0, d: -0.6, glow: 0.8 } }),
        { face: { lena: 'laugh', huber: 'laugh', anton: 'laugh' } }, { wait: 1.2 }],
      [{ calm: ['lena', 'huber', 'anton'] }, say('e31')],
    ] },
    // 9 · Bonus-Tipp: Lena on the phone, happy
    { name: T.acts[8], cast: ['lena'], beats: [
      [{ place: { lena: at(-0.6, { d: 0.02 }) } }, cam(-0.2, 0.1), { set: { done: 1, eve: 1 } }, { sit: { lena: true } },
        prop({ sofa: { thing: 'sofa', x: -0.2, y: 0, d: -0.25 }, phone: { thing: 'handy', on: 'lena', x: 0.17, y: 1.18, d: 0.05 }, shelf: { thing: 'regal', x: 2.5, y: 0, d: -1.1 }, lamp: { thing: 'stehlampe', x: 1.7, y: 0, d: -0.6, glow: 0.8 } }),
        { face: { lena: 'laugh' } }, say('l10')],
      [{ calm: ['lena'] }, prop({ phone: null }), say('e32')],
    ] },
    // 10 · So übst du weiter
    { name: T.acts[9], cast: ['lena', 'huber', 'anton'], beats: [
      [{ place: { lena: at(-1.3), huber: at(-0.4), anton: at(0.9, { left: true }) } }, cam(-0.2, 0.1), { set: { done: 1 } },
        prop({ shelf: { thing: 'regal', x: 2.5, y: 0, d: -1.1 }, lamp: { thing: 'stehlampe', x: 1.75, y: 0, d: -0.6, glow: 0.8 } }), say('e33')],
      [cues([w('e34play'), { trig: { lena: 'wave' } }]), { face: { lena: 'laugh' } }, say('e34')],
      [{ calm: ['lena'] }],
    ] },
  ];

  // Mitspielen: Tuesday in the flat, boxes everywhere, the flag "Freitag" ahead on the band. A right answer empties a box
  // and the flat gets a little more finished (done); guesses about the past turn from "?" to a tick (sure); the marble
  // shows the Perfekt's meaning. After the last item the camera flies to Friday and looks back: everything is done.
  // (the practice picture can be square: everything fits in about 4.2 m around the camera at 0.1)
  const PN = -0.65, PFRI = 1.5, BOXES = [[0, 0.69], [-0.15, 0.46], [0.15, 0.46], [-0.3, 0.23], [0, 0.23], [0.3, 0.23], [-0.45, 0], [-0.15, 0], [0.15, 0], [0.45, 0]];   // the top first
  const pbox = (i) => ({ thing: 'kiste', x: BOXES[i][0], y: BOXES[i][1], d: 0.16 - i * 0.003, s: 0.5 });   // in front of the sofa that the finished flat brings
  const head = { lena: -1.75, huber: -1.1, anton: 1.0 };
  const past = (i) => ({ x: [-1.43, -2.1, -0.9][i % 3], y: 0.3, d: BAND_D + 0.04, s: 0.3, dur: 1.0, arc: 0.3 });
  let pastN = 0;
  const done = (i) => [prop({ ['k' + i]: { thing: 'kisteauf' } }), { sfx: 'pop' }, { wait: 0.35 }, { pop: ['k' + i] }, { set: { done: { to: Math.min(0.85, (i + 1) * 0.085), dur: 0.8 } } }];
  const wiggle = (id) => [move({ [id]: { rot: 0.15, dur: 0.15 } }), { wait: 0.15 }, move({ [id]: { rot: -0.15, dur: 0.2 } }), { wait: 0.2 }, move({ [id]: { rot: 0, dur: 0.15 } })];
  const stage = {
    p01: { start: [prop({ q1: guess('bus', head.huber, 2.35, { s: 0.7 }) })], right: [{ sure: ['q1'] }, { wait: 0.6 }, move({ q1: past(pastN++) })], miss: { '*': wiggle('q1') } },
    p02: { start: [prop({ q2: guess('nachbarin', head.lena + 0.4, 2.3, { s: 0.7 }) })],
      right: [prop({ q2: { pic: 'nachbarin' } }), { sure: ['q2'] }, { wait: 0.6 }, move({ q2: past(pastN++) })],
      miss: { 1: [prop({ q2: { pic: 'festgeklebt' } }), { sfx: 'slip' }, ...wiggle('q2'), { wait: 0.4 }] } },
    p03: { start: [prop({ phone: { thing: 'handy', on: 'lena', x: 0.22, y: 1.42, d: 0.05 }, q3: guess('auto', head.anton, 2.5, { s: 0.7 }) })],
      right: [prop({ phone: null }), move({ q3: { x: PN, y: 1.1, d: BAND_D + 0.02, s: 0.42, dur: 1.0, arc: 0.3 } }), { tape: { lit: 0 } }],
      miss: { 1: [move({ q3: { x: -1.43, y: 0.75, d: BAND_D + 0.02, s: 0.42, dur: 0.9, arc: 0.3 } }), { wait: 0.6 }, move({ q3: { x: head.anton, y: 2.5, d: 0.12, s: 0.7, dur: 0.8 } })] } },
    p04: { start: [prop({ q3: { show: false }, q4: guess('vergessen', head.anton, 2.5, { s: 0.7 }) }), { tape: { lit: null } }],
      right: [{ face: { anton: 'surprised' } }, { sure: ['q4'] }, { wait: 0.6 }, { face: { anton: 'laugh' } }, move({ q4: past(pastN++) })], miss: { '*': wiggle('q4') } },
    p05: { right: [{ sfx: 'creak' }, prop({ par: { thing: 'paket', x: -3.4, y: 1.3, d: 0.1 } }), move({ par: { x: -1.45, y: 1.12, d: 0.1, dur: 1.2, arc: 0.5 } }), { wait: 1.2 }, prop({ par: { on: 'lena', x: 0.3, y: 1.12, d: 0.06 } })],
      miss: { '*': [prop({ ge: { word: '{e:ge}worden', look: 'paper', x: head.huber + 0.4, y: 2.35, d: 0.2, s: 0.9 } }), { wait: 0.3 }, { morph: { ge: { to: 'worden', fx: 'cork' } } }, { wait: 0.6 }, prop({ ge: { show: false } })] } },
    p06: { start: [prop({ par: null })],
      right: [{ tint: { tone: 'future', to: 0.7, dur: 0.6 } }, cam(3.0, 1.6), { sfx: 'roll' }, { wait: 1.2 }, { pop: ['shelf'] }, prop({ shelf2: { thing: 'regal', x: 4.6, y: 0, d: -1.1 } }), { sfx: 'pop' },
        { tape: { now: PFRI } }, { tape: { arc: { from: PFRI, to: PN + 0.4, t: W.erledigt } } }, { wait: 1.6 }, { tint: { tone: null, dur: 0.6 } }, { tape: { arc: null, now: PN } }, cam(0.1, 1.4), { wait: 1.4 }] },
    p07: { right: [{ set: { done: { to: 0.75, dur: 1.0 } } }, { wait: 0.6 }] },
    p08: { start: [prop({ ball: { thing: 'murmel', x: PN, y: 0.08, d: BAND_D + 0.03, s: 1.6, glow: 0.8 } })],
      right: [move({ ball: { x: PFRI, rot: 25, dur: 1.3 } }), { wait: 1.3 }, { tape: { lit: 1 } }],
      miss: { 0: [move({ ball: { x: -2.1, rot: -25, dur: 1.1 } }), { wait: 1.2 }, move({ ball: { x: PN, rot: 0, dur: 0.9 } })],
        1: [move({ ball: { x: PN + 0.35, d: BAND_D + 0.25, dur: 0.4 } }), { wait: 0.4 }, move({ ball: { x: PN - 0.35, d: BAND_D + 0.25, dur: 0.5 } }), { wait: 0.5 }, move({ ball: { x: PN, d: BAND_D + 0.03, dur: 0.4 } })] } },
    p09: { start: [{ tape: { lit: null } }, move({ ball: { x: PN, rot: 0, dur: 1.0 } }), prop({ cake: { thing: 'kuchen', on: 'huber', x: 0.3, y: 1.1, d: 0.05 } })],
      right: [prop({ gate: { pic: 'drehkreuz', x: -0.15, y: 1.6, d: 0.1, s: 0.55 } }),
        move({ ball: { x: PN + 0.35, d: BAND_D + 0.25, rot: 3, dur: 0.45 } }), { wait: 0.45 }, move({ ball: { x: PN, d: BAND_D + 0.4, rot: 6, dur: 0.45 } }), { wait: 0.45 },
        move({ ball: { x: PN - 0.35, d: BAND_D + 0.25, rot: 9, dur: 0.45 } }), { wait: 0.45 }, move({ ball: { x: PN, d: BAND_D + 0.03, rot: 12, dur: 0.45 } }), { wait: 0.6 }, { pop: ['gate'] }],
      miss: { 0: [move({ ball: { x: -2.1, rot: -25, dur: 1.1 } }), { wait: 1.2 }, move({ ball: { x: PN, rot: 0, dur: 0.9 } })],
        2: [move({ ball: { x: PFRI, rot: 25, dur: 1.1 } }), { wait: 1.2 }, move({ ball: { x: PN, rot: 0, dur: 0.9 } })] } },
    p10: { start: [prop({ ball: null, cake: null })],
      right: [prop({ pult: { thing: 'pult', x: head.anton + 0.1, y: 0, d: 0.3 } }), { sfx: 'pop' }, { trig: { anton: 'point' } }, { face: { lena: 'laugh', huber: 'smile' } }, { wait: 1.2 }, prop({ pult: { show: false } })] },
  };
  const practice = T.practice.map((p, i) => {
    const s = stage[p.src] || {};
    return { ...p, stage: { start: s.start || [], right: [...(s.right || []), ...done(i)], miss: s.miss || { '*': [] } } };
  });
  const practiceStage = {
    cast: ['lena', 'huber', 'anton'],
    start: [{ place: { lena: at(head.lena), huber: at(head.huber), anton: at(head.anton, { left: true }) } }, cam(0.1, 0.8),
      { tape: { look: 'band', from: -6.5, to: 10.5, d: BAND_D, now: PN, marks: [{ x: PN, t: W.jetzt }, fri(PFRI)], dur: 1.2 } },
      prop({ ...Object.fromEntries(BOXES.map((_, i) => ['k' + i, pbox(i)])), shelf: { thing: 'regalhalb', x: 4.6, y: 0, d: -1.1 } }), { face: { lena: 'happy' } }, say('i01')],
    parts: {},
    right: { '*': { laugh: ['lena'], say: ['ok1', 'ok2', 'ok3'], bubble: true, hold: 1.6 } },
    afterMiss: 2.0,
    end: [{ pop: BOXES.map((_, i) => 'k' + i) }, { tint: { tone: 'future', to: 0.7, dur: 0.6 } }, cam(1.6, 1.4), { set: { done: { to: 1, dur: 1.4 } } }, { wait: 1.4 },
      { tape: { now: PFRI } }, { tape: { arc: { from: PFRI, to: PN, t: W.erledigt }, lit: 1 } }, { tint: { tone: null, dur: 1.0 } }, cam(0.1, 1.2), { wait: 1.2 },
      { face: { lena: 'laugh', anton: 'laugh', huber: 'laugh' } }, { trig: { lena: 'cheer' } }, say('fin')],
  };
  return { acts, practice, practiceStage };
}

// the compiler's staging (tools/scene-compile.mjs): the flat (and the workshop for the first two acts)
export const STAGING = {
  set: 'wohnung', sets: ['werkstatt'], cast: ['lena', 'huber', 'anton'], cases: false, camStart: -0.2,
  setStart: { win: 0, wet: 0, eve: 0, done: 0, door: 0 },
  filmStart: [{ place: { lena: at(-1.55), huber: at(0.75), anton: at(1.75, { left: true }) } }, { prop: Object.fromEntries(MOUNTAIN.map(([x, y, d], i) => ['m' + i, box(x, { y, d })])) }],
};

// the lines of a version's script (.local/films-b2c1/<lang>/k439.md): "e01 ERZÄHLER: …", "l01 LENA: … ‖ en: …" and the
// reactions at the end of the Mitspielen items ("→ r01 HUBER: …"); `‖ <lang>: …` is a character line's subtitle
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
