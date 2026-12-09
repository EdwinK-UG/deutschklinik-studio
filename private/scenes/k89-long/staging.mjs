// k89 · Zeit, Grund, Art und Ort: Angaben in der Satzmitte (B2 Kapitel 4) · "Der Abend vor der Prüfung".
// Shared staging for German and English: acts and beats (format v1 steps), props, and Mitspielen staging.
// Places: Lena's flat (`wohnung`, evening furnished, morning in act 8) and the village street (`dorf`, acts 7 and 9).
// Visual code: the four-compartment wooden shelf (`fachregal`) at x 0.6, d -1.2 (y 0.85 stands its cabinet on the floor;
// compartment centres at x = 0.0, 0.4, 0.8, 1.2 m, y = 1.3 m: blue clock, red ?, green hand, yellow pin).

const at = (x, o = {}) => ({ x, d: o.d ?? 0, left: o.left ?? false, show: o.show ?? true });
const cam = (x, s = 1.0) => ({ cam: [x, 1, s] });
const say = (id) => ({ say: id });
const line = (id, o = {}) => ({ line: { id, ...o } });
const cues = (...pairs) => ({ cues: pairs });
const prop = (o) => ({ prop: o }), move = (o) => ({ move: o }), morph = (o) => ({ morph: o });
const set = (o) => ({ set: o });

// Shelf geometry in world metres when standing at x = 0.6, y = 0.85, d = -1.2
const SX = 0.6, SY = 0.85, SD = -1.2, BD = -1.16;
const CX = [SX - 0.6, SX - 0.2, SX + 0.2, SX + 0.6];       // [0.0, 0.4, 0.8, 1.2]
const CY = [1.35, 1.21, 1.35, 1.21];                       // staggered slightly so wider book cards never overlap
const QY = 1.82;                                           // question labels above the four compartments

const LENA = at(-1.55, { d: 0.02 }), ADLER = at(-0.7, { left: true }), ADLER_R = at(-0.78, { left: false });
const CAM = -0.15, CAMS = 0.25;

const shelf = (o = {}) => ({ thing: 'fachregal', x: SX, y: SY, d: SD, s: 1, ...o });
const cards = (o = {}) => ({ thing: 'lernkarten', x: -1.15, y: 0.72, d: 0.08, s: 1, ...o });
const qProps = (show = true) => Object.fromEntries(['wann?', 'warum?', 'wie?', 'wo?'].map((t, i) => [
  'q' + i, { word: t, look: 'paper', x: CX[i], y: QY, d: BD, s: 0.5, show },
]));
const book = (word, x, y, o = {}) => ({ word, look: 'paper', x, y, d: BD + 0.02, s: 0.46, ...o });
const intoShelf = (id, comp, extra = {}) => move({ [id]: { x: CX[comp], y: CY[comp], d: BD + 0.02, s: 0.44, dur: 0.6, ...extra } });

const flat = ({ eve = 1, c = CAM, sit = true, adler = ADLER, qs = false } = {}) => [
  { place: { lena: LENA, adler } },
  ...(sit ? [{ sit: { lena: true } }] : []),
  cam(c, 0.1),
  set({ eve, done: 1, win: 0, wet: 0, door: 0 }),
  prop({ sh: shelf(), lk: cards(), ...(qs ? qProps(true) : {}) }),
];

export const CUE = {
  e01nb: 'Nachbarin',
  e02t: 'wann', e02k: 'warum', e02m: 'wie', e02l: 'wohin',
  e05t: 'erst die Zeit', e05k: 'dann der Grund', e05m: 'Art und Weise', e05l: 'zuletzt der Ort',
  e07g: 'Grund', e08a: 'Art',
  e09bt: 'beim Training', e09when: 'wann', e09where: 'wo', e09ok: 'kein Problem',
  e10pos1: 'Position 1',
  e12lim: 'Grenze', e12wrong: 'falsch',
  e14zoom: 'Zoom', e14clock: 'die Uhrzeit',
  e15rev: 'umgekehrt',
  e17err: 'Fehler', e17fix: 'Richtig',
  e18front: 'nach vorn',
  e19sich: 'sich',
  e20sea: 'tekamolo', e20zIn: 'zoomst du rein', e20zOut: 'zoomst du raus',
  e24play: 'Mitspielen',
};

export const WORDS = {
  b_lena: ['morgen', 'wegen der Prüfung', 'mit dem Rad', 'zur Uni'],
  b_ice: ['heute früh', 'wegen des Glatteises', 'zu Fuß', 'ins Büro'],
  b_lerne: ['seit Wochen', 'für die Prüfung', 'mit meiner Freundin', 'in der Bibliothek'],
  beim: 'beim Training',
  fahre: '{v:fahre}',
  baustelle: 'wegen der Baustelle',
  freitag: 'am Freitag', imPark: 'im Park',
  dir: '{d:dir}', morgenFrueh: 'morgen früh', sicherheit: 'zur Sicherheit',
  tChain: ['morgen', 'Vormittag', 'um neun Uhr'],
  juniChain: ['im Juni', 'an einem Montag', 'morgens', 'um acht'],
  raumChain: ['in Raum 214', 'im zweiten Stock', 'im Hauptgebäude'],
  mensa: 'in der Mensa', um12: 'um zwölf',
  markt: 'auf dem Markt', jahren: 'seit Jahren',
  mittags: 'mittags', sich: '{e:sich}',
  tekamolo: '{e:TEKAMOLO}',
  newsT: 'Am Sonntagabend', newsL: ['in einem Wohnhaus', 'in der Altstadt', 'von Köln'],
  slots: ['wann?', 'warum?', 'wie?', 'wo?'],
  zertifikat: '{e:Zertifikat}',
};

export function film(T) {
  const w = (k) => (T.cue && T.cue[k]) || CUE[k];
  const W = T.words || WORDS;

  const acts = [
    // 1 · Der Abend vor der Prüfung
    { name: T.acts[0], cast: ['lena', 'adler'], beats: [
      [{ place: { lena: LENA, adler: at(-5.1) } }, { sit: { lena: true } }, cam(-2.1, 0.1),
        set({ eve: 1, done: 1, win: 0, wet: 0, door: 0 }), prop({ sh: shelf(), lk: cards() }),
        set({ door: { to: 1, dur: 0.5 } }), { sfx: 'creak' }, { walk: { adler: ADLER.x } }, cam(CAM, 1.8),
        cues([w('e01nb'), set({ door: { to: 0, dur: 0.5 } })], [w('e01nb'), prop({ cup: { thing: 'tasse', x: -0.95, y: 0.72, d: 0.09 } })]),
        say('e01')],
      [{ turn: { adler: true } }, { face: { adler: 'smile' } }, line('d01', { pic: 'suppe' })],
      [{ trig: { lena: 'point' } }, line('l01', { pic: 'studium' })],
      [{ face: { adler: 'surprised' } }, line('d02', { pic: 'regenschirm' })],
      [{ face: { lena: 'smile' } }, say('l02')],
      // Animation-only: four books pop out at Lena's speech height and slide into the four compartments on e02's cue words
      [cam(0.15, 0.8), { turn: { adler: false } },
        prop(Object.fromEntries(W.b_lena.map((t, i) => ['b' + i, book(t, -1.05 + i * 0.12, 1.55 - i * 0.08, { d: 0.05 })]))),
        { sfx: 'pop' },
        cues(
          [w('e02t'), intoShelf('b0', 0)], [w('e02t'), { sfx: 'tick' }],
          [w('e02k'), intoShelf('b1', 1)], [w('e02k'), { sfx: 'tick' }],
          [w('e02m'), intoShelf('b2', 2)], [w('e02m'), { sfx: 'tick' }],
          [w('e02l'), intoShelf('b3', 3)], [w('e02l'), { sfx: 'tick' }],
        ),
        say('e02')],
      [say('e03')],
      [{ trig: { lena: 'think' } }, say('e04')],
    ] },

    // 2 · Vier Fragen, vier Fächer
    { name: T.acts[1], cast: ['lena', 'adler'], beats: [
      [...flat({ c: CAMS, adler: ADLER_R }), prop(qProps(false)),
        cues(
          [w('e05t'), prop({ q0: { show: true, glow: 1 } })], [w('e05t'), { sfx: 'pop' }],
          [w('e05k'), prop({ q0: { glow: 0 }, q1: { show: true, glow: 1 } })], [w('e05k'), { sfx: 'pop' }],
          [w('e05m'), prop({ q1: { glow: 0 }, q2: { show: true, glow: 1 } })], [w('e05m'), { sfx: 'pop' }],
          [w('e05l'), prop({ q2: { glow: 0 }, q3: { show: true, glow: 1 } })], [w('e05l'), { sfx: 'pop' }],
        ),
        say('e05')],
      [prop({ q3: { glow: 0 } }),
        cues(
          ['temporal', prop({ q0: { glow: 1 } })],
          ['kausal', prop({ q0: { glow: 0 }, q1: { glow: 1 } })],
          ['modal', prop({ q1: { glow: 0 }, q2: { glow: 1 } })],
          ['lokal', prop({ q2: { glow: 0 }, q3: { glow: 1 } })],
          ['tekamolo', prop({ q0: { glow: 1 }, q1: { glow: 1 }, q2: { glow: 1 }, q3: { glow: 1 } })],
        ),
        say('e06')],
      // Icy-morning flashback beside Adler + four books sliding into the shelf
      [prop({ q0: { glow: 0 }, q1: { glow: 0 }, q2: { glow: 0 }, q3: { glow: 0 }, gl: { pic: 'glatteis', x: -0.35, y: 1.9, d: 0.06, s: 0.78 } }),
        cues(
          ['heute früh', prop({ i0: book(W.b_ice[0], -0.45, 1.35) })], ['heute früh', intoShelf('i0', 0)], ['heute früh', { sfx: 'tick' }],
          ['wegen des Glatteises', prop({ i1: book(W.b_ice[1], -0.45, 1.25) })], ['wegen des Glatteises', intoShelf('i1', 1)], ['wegen des Glatteises', { sfx: 'tick' }],
          ['zu Fuß', prop({ i2: book(W.b_ice[2], -0.45, 1.35) })], ['zu Fuß', intoShelf('i2', 2)], ['zu Fuß', { sfx: 'tick' }],
          ['ins Büro', prop({ i3: book(W.b_ice[3], -0.45, 1.25) })], ['ins Büro', intoShelf('i3', 3)], ['ins Büro', { sfx: 'tick' }],
        ),
        say('d03')],
      [prop({ gl: null }), cues([w('e07g'), prop({ q1: { glow: 1 } })]), say('e07')],
      [prop({ q1: { glow: 0 } }), cues([w('e08a'), prop({ q2: { glow: 1 } })]), say('e08')],
      [prop({ q2: { glow: 0 }, i0: null, i1: null, i2: null, i3: null }),
        cues(
          ['seit Wochen', prop({ s0: book(W.b_lerne[0], -1.0, 1.4) })], ['seit Wochen', intoShelf('s0', 0)], ['seit Wochen', { sfx: 'tick' }],
          ['für die Prüfung', prop({ s1: book(W.b_lerne[1], -1.0, 1.3) })], ['für die Prüfung', intoShelf('s1', 1)], ['für die Prüfung', { sfx: 'tick' }],
          ['mit meiner Freundin', prop({ s2: book(W.b_lerne[2], -1.0, 1.4) })], ['mit meiner Freundin', intoShelf('s2', 2)], ['mit meiner Freundin', { sfx: 'tick' }],
          ['in der Bibliothek', prop({ s3: book(W.b_lerne[3], -1.0, 1.3) })], ['in der Bibliothek', intoShelf('s3', 3)], ['in der Bibliothek', { sfx: 'tick' }],
        ),
        line('l03', { pic: 'studium', strip: 's_lerne' })],
      // Animation-only: "beim Training" hovers between blue and yellow, splits into two alpha: 0.45 copies, then merges
      [prop({ s0: null, s1: null, s2: null, s3: null }),
        cues(
          [w('e09bt'), prop({ bt: book(W.beim, SX, 1.38, { s: 0.52 }), bt0: book(W.beim, SX, 1.38, { s: 0.48, alpha: 0.45, show: false }), bt3: book(W.beim, SX, 1.38, { s: 0.48, alpha: 0.45, show: false }) })],
          [w('e09when'), prop({ bt0: { show: true }, q0: { glow: 1 } })], [w('e09when'), move({ bt0: { x: CX[0], y: 1.3, dur: 0.55 } })],
          [w('e09where'), prop({ bt3: { show: true }, q3: { glow: 1 } })], [w('e09where'), move({ bt3: { x: CX[3], y: 1.3, dur: 0.55 } })],
          [w('e09ok'), move({ bt0: { x: SX, y: 1.38, dur: 0.45 }, bt3: { x: SX, y: 1.38, dur: 0.45 } })],
        ),
        say('e09')],
      [{ pop: ['bt0', 'bt3'] }, prop({ q0: { glow: 0 }, q3: { glow: 0 }, bt: { glow: 0.8 } }), { wait: 0.5 }],
    ] },

    // 3 · Was ist beweglich – und was nie?
    { name: T.acts[2], cast: ['lena', 'adler'], beats: [
      [...flat({ c: 0.15, adler: ADLER_R, qs: true }),
        prop({
          ...Object.fromEntries(W.b_lena.map((t, i) => ['b' + i, book(t, CX[i], CY[i], { s: 0.44 })])),
          vb: { word: W.fahre, look: 'paper', x: -0.58, y: 0.88, d: 0.06, s: 0.56 },
        }),
        cues(
          [w('e10pos1'), { trig: { lena: 'pull' } }],
          [w('e10pos1'), move({ b0: { x: -1.08, y: 0.88, d: 0.06, s: 0.56, dur: 0.65, arc: 0.25 } })],
          [w('e10pos1'), { sfx: 'click' }],
        ),
        say('e10')],
      [{ turn: { adler: true } }, line('d04', { pic: 'bus' })],
      [{ turn: { adler: false } }, cam(0.35, 0.7),
        prop({ vb: null, b0: book(W.b_lena[0], CX[0], CY[0], { s: 0.44 }), b1: book(W.baustelle, CX[1], CY[1], { s: 0.44 }) }),
        cues(
          ['Baustelle', move({ b1: { x: 1.7, y: 1.28, s: 0.48, glow: 1, dur: 0.65, arc: 0.2 } })],
          ['Baustelle', { sfx: 'tick' }],
        ),
        say('l04')],
      [say('e11')],
      [cam(CAMS, 0.6), prop({ b0: null, b1: null, b2: null, b3: null }),
        cues(
          ['am Freitag', prop({ f0: book(W.freitag, CX[0], CY[0], { s: 0.48 }) })], ['am Freitag', { sfx: 'tick' }],
          ['im Park', prop({ f3: book(W.imPark, CX[3], CY[3], { s: 0.48 }) })], ['im Park', { sfx: 'tick' }],
        ),
        line('d05', { pic: 'feier' })],
      // Animation-only padlock: "im Park" tries to push left past "am Freitag", padlock clicks, bounces back
      [move({ f3: { x: 0.18, y: 1.32, dur: 0.5 } }), { wait: 0.45 },
        prop({ lock: { thing: 'schloss', x: 0.2, y: 1.42, d: BD + 0.05, s: 1.15, glow: 0.9 } }), { sfx: 'click' },
        move({ f3: { x: CX[3], y: CY[3], dur: 0.55, arc: 0.22 } }), { sfx: 'slip' }, { wait: 0.55 },
        cues([w('e12lim'), prop({ lock: { glow: 1 } })], [w('e12wrong'), move({ f3: { rot: 0.08, dur: 0.15 } })], [w('e12wrong'), move({ f3: { rot: 0, dur: 0.2 } })]),
        say('e12')],
      [{ pop: ['lock'] }, prop({ f0: null, f3: null }),
        cues(
          ['dir', prop({ pr: book(W.dir, -0.35, 1.3, { s: 0.54, glow: 0.9 }) })], ['dir', { sfx: 'click' }],
          ['morgen früh', prop({ d0: book(W.morgenFrueh, CX[0], CY[0], { s: 0.44 }) })], ['morgen früh', { sfx: 'tick' }],
          ['zur Sicherheit', prop({ d1: book(W.sicherheit, CX[1], CY[1], { s: 0.44 }) })], ['zur Sicherheit', { sfx: 'tick' }],
        ),
        line('d06', { pic: 'regenschirm' })],
      [cues(['dir', prop({ pr: { glow: 1 } })]), say('e13')],
    ] },

    // 4 · Mehrere Zeiten, mehrere Orte (no camera zoom: board rows + kalender/wanduhr + picture flip pruefung → schlossberg → karte)
    { name: T.acts[3], cast: ['lena', 'adler'], beats: [
      [...flat({ c: -0.1, adler: ADLER }),
        prop({ sh: null, kal: { thing: 'kalender', x: 0.2, y: 1.95, d: -1.4, s: 1.15 } }),
        cues(
          ['morgen', prop({ t0: book(W.tChain[0], 0.15, 1.42, { d: 0.05, s: 0.72 }) })], ['morgen', { sfx: 'tick' }],
          ['Vormittag', prop({ t1: book(W.tChain[1], 0.68, 1.42, { d: 0.05, s: 0.6 }) })], ['Vormittag', { sfx: 'tick' }],
          ['um neun Uhr', prop({ t2: book(W.tChain[2], 1.22, 1.42, { d: 0.05, s: 0.48 }) })], ['um neun Uhr', { sfx: 'tick' }],
        ),
        say('l05')],
      [cues(
        [w('e14zoom'), prop({ kal: { glow: 0.9 } })],
        [w('e14clock'), prop({ kal: { glow: 0 }, uhr: { thing: 'wanduhr', x: 0.85, y: 1.95, d: -1.4, s: 0.9, glow: 0.9 } })],
        [w('e14clock'), { sfx: 'tick' }],
      ), say('e14')],
      [prop({ t0: null, t1: null, t2: null, uhr: { glow: 0 } }),
        cues(
          ['im Juni', prop({ j0: book(W.juniChain[0], 0.0, 1.38, { d: 0.05, s: 0.72 }) })],
          ['an einem Montag', prop({ j1: book(W.juniChain[1], 0.58, 1.38, { d: 0.05, s: 0.6 }) })],
          ['morgens', prop({ j2: book(W.juniChain[2], 1.15, 1.38, { d: 0.05, s: 0.52 }) })],
          ['um acht', prop({ j3: book(W.juniChain[3], 1.55, 1.38, { d: 0.05, s: 0.44 }), uhr: { glow: 1 } })],
        ),
        say('d07')],
      // Opposite "zoom out" picture sequence beside Adler: sepia attic exam → castle on hill → Germany map
      [prop({ j0: null, j1: null, j2: null, j3: null, kal: null, uhr: null,
        zp: { pic: 'pruefung', tone: 'sepia', x: 0.45, y: 1.55, d: 0.08, s: 0.98 } }),
        cues(
          ['alten Schloss', prop({ zp: { tone: null } })], ['alten Schloss', morph({ zp: { to: 'schlossberg' } })],
          ['Heidelberg', morph({ zp: { to: 'karte' } })],
        ),
        say('d08')],
      [cues([w('e15rev'), prop({ zp: { glow: 0.8 } })]), say('e15')],
      [prop({ zp: null }),
        cues(
          ['Raum 214', prop({ r0: book(W.raumChain[0], 0.0, 1.35, { d: 0.05, s: 0.48 }) })], ['Raum 214', { sfx: 'tick' }],
          ['zweiten Stock', prop({ r1: book(W.raumChain[1], 0.58, 1.35, { d: 0.05, s: 0.6 }) })], ['zweiten Stock', { sfx: 'tick' }],
          ['Hauptgebäude', prop({ r2: book(W.raumChain[2], 1.25, 1.35, { d: 0.05, s: 0.72 }) })], ['Hauptgebäude', { sfx: 'tick' }],
        ),
        say('l06')],
      [say('e16')],
    ] },

    // 5 · Tipps & typische Fehler
    { name: T.acts[4], cast: ['lena', 'adler'], beats: [
      [...flat({ c: 0.2, sit: false, adler: ADLER_R, qs: true }), { face: { lena: 'sad' } }, { trig: { lena: 'pull' } },
        cues(
          ['in der Mensa', prop({ e_lo: book(W.mensa, CX[0], 1.32, { s: 0.48 }) })],
          ['morgen', prop({ e_t1: book(W.b_lena[0], 0.55, 1.36, { s: 0.45 }) })],
          ['um zwölf', prop({ e_t2: book(W.um12, 0.98, 1.22, { s: 0.45 }) })],
        ),
        say('l07')],
      // Padlock clicks, pushes "in der Mensa" back to the yellow compartment
      [prop({ lk2: { thing: 'schloss', x: 0.25, y: 1.45, d: BD + 0.05, s: 1.1, glow: 0.9 } }), { sfx: 'click' },
        cues(
          [w('e17err'), move({ e_lo: { rot: 0.09, dur: 0.15 } })], [w('e17err'), { sfx: 'slip' }],
          [w('e17fix'), move({
            e_t1: { x: CX[0], y: 1.38, dur: 0.6 },
            e_t2: { x: CX[0], y: 1.18, dur: 0.6 },
            e_lo: { x: CX[3], y: CY[3], rot: 0, dur: 0.65, arc: 0.26 },
          })],
          [w('e17fix'), { sfx: 'tick' }],
        ),
        say('e17')],
      [{ pop: ['lk2'] }, { face: { lena: 'smile' } }, line('l08', { pic: 'essen' })],
      [prop({ e_t1: null, e_t2: null, e_lo: null }), { trig: { lena: 'pull' } },
        cues(
          ['auf dem Markt', prop({ m_lo: book(W.markt, CX[3], CY[3], { s: 0.46 }) })],
          ['seit Jahren', prop({ m_te: book(W.jahren, 1.62, 1.28, { s: 0.46 }) })], ['seit Jahren', { sfx: 'slip' }],
        ),
        say('l09')],
      [cues(
        [w('e18front'), move({ m_te: { x: CX[0], y: CY[0], dur: 0.65, arc: 0.26 } })],
        [w('e18front'), { sfx: 'tick' }],
      ), say('e18')],
      [prop({ m_lo: null, m_te: null, s_t: book(W.mittags, CX[0], CY[0], { s: 0.46 }), s_p: book(W.sich, 0.55, 1.3, { s: 0.5 }) }),
        cues(
          [w('e19sich'), move({ s_p: { x: -0.36, y: 1.3, glow: 1, dur: 0.55, arc: 0.2 } })],
          [w('e19sich'), { sfx: 'click' }],
        ),
        say('e19')],
    ] },

    // 6 · Eselsbrücke
    { name: T.acts[5], cast: ['lena', 'adler'], beats: [
      [{ place: { lena: LENA, adler: ADLER } }, { sit: { lena: true } }, cam(0.15, 0.1),
        set({ eve: 1, done: 1, win: 0, wet: 0, door: 0 }),
        prop({ lk: cards(), pc: { pic: 'hafenstadt', x: 3.6, y: 1.48, d: 0.1, s: 1.02 } }),
        cues(
          [w('e20sea'), move({ pc: { x: 0.25, y: 1.48, dur: 0.75 } })],
          [w('e20sea'), prop({ tk: { word: W.tekamolo, look: 'paper', x: 0.25, y: 0.86, d: 0.12, s: 0.78 } })],
          [w('e20zIn'), prop({ zc: { thing: 'wanduhr', x: 1.28, y: 1.56, d: 0.1, s: 0.82, glow: 1 } })], [w('e20zIn'), { sfx: 'tick' }],
          [w('e20zOut'), prop({ zc: { glow: 0 }, zm: { pic: 'karte', x: 1.28, y: 0.88, d: 0.1, s: 0.62 } })],
        ),
        say('e20')],
    ] },

    // 7 · Zusammenfassung (set `dorf`: morning, Lena rides her bike across, Adler waves)
    { name: T.acts[6], set: 'dorf', cast: ['lena', 'adler'], beats: [
      [{ place: { adler: at(-2.1, { d: -0.15, left: false }), lena: at(-3.8, { d: 0.08, left: false }) } },
        { tint: { tone: 'none', dur: 0.1 } }, cam(-0.5, 0.1),
        prop({ bike: { thing: 'fahrrad', x: -3.8, y: 0, d: 0.1 } }),
        { ride: { lena: 'bike' } },
        { face: { adler: 'smile', lena: 'happy' } }, { trig: { adler: 'wave' } },
        move({ bike: { x: 2.8, dur: 9.5 } }),
        say('e21')],
    ] },

    // 8 · Bonus-Tipp (back in `wohnung`: Adler switches on the radio, news books fly into shelf + karte)
    { name: T.acts[7], cast: ['adler'], beats: [
      [{ place: { adler: at(-1.05, { left: false }) } }, cam(0.15, 0.1),
        set({ eve: 0, done: 1, win: 0, wet: 0, door: 0 }),
        prop({ sh: shelf(), ...qProps(true), rad: { thing: 'radio', x: -0.5, y: 0.75, d: 0.06, s: 1.1 } }),
        { trig: { adler: 'point' } }, { sfx: 'click' }, prop({ rad: { glow: 0.85 } }),
        cues(
          ['Am Sonntagabend', prop({ n0: book(W.newsT, -0.4, 1.1) })], ['Am Sonntagabend', intoShelf('n0', 0)], ['Am Sonntagabend', { sfx: 'tick' }],
          ['Wohnhaus', prop({ nl0: book(W.newsL[0], -0.4, 1.1) })], ['Wohnhaus', move({ nl0: { x: CX[3], y: 1.42, d: BD + 0.02, s: 0.42, dur: 0.55 } })], ['Wohnhaus', { sfx: 'tick' }],
          ['Altstadt', prop({ nl1: book(W.newsL[1], -0.4, 1.1) })], ['Altstadt', move({ nl1: { x: CX[3], y: 1.24, d: BD + 0.02, s: 0.42, dur: 0.55 } })],
          ['Köln', prop({ nl2: book(W.newsL[2], -0.4, 1.1), nk: { pic: 'karte', x: 1.38, y: 1.98, d: -0.9, s: 0.62 } })],
          ['Köln', move({ nl2: { x: CX[3], y: 1.08, d: BD + 0.02, s: 0.42, dur: 0.55 } })], ['Köln', { sfx: 'tick' }],
        ),
        say('e22')],
    ] },

    // 9 · So übst du weiter (set `dorf`: Lena parks her bike, glowing shelf with four empty slots appears in the sky)
    { name: T.acts[8], set: 'dorf', cast: ['lena'], beats: [
      [{ place: { lena: at(-2.2, { d: 0.08, left: false }) } }, cam(-0.35, 0.1),
        prop({ bike: { thing: 'fahrrad', x: -2.2, y: 0, d: 0.1 } }),
        { ride: { lena: 'bike' } }, move({ bike: { x: -0.75, dur: 1.6 } }),
        cues([1.65, { ride: { lena: null } }], [1.7, { walk: { lena: -1.35 } }]),
        say('e23')],
      [{ face: { lena: 'laugh' } },
        prop({
          sky: { thing: 'fachregal', x: 0.35, y: 1.52, d: -0.9, s: 0.66, alpha: 0.7, glow: 1 },
          ...Object.fromEntries(W.slots.map((t, i) => [
            'sl' + i,
            { word: t, look: 'slot', x: +(0.35 + (-0.6 + i * 0.4) * 0.66).toFixed(3), y: 1.82, d: -0.88, w: 0.22, s: 0.7 },
          ])),
        }),
        cues([w('e24play'), { trig: { lena: 'wave' } }]),
        say('e24')],
    ] },
  ];

  // Mitspielen ("Lenas Prüfungstag"): set `wohnung` (morning → evening celebration at the end).
  // One picture bubble per stop (`fahrplan`, `studium`, `essen`, `feier`); books slide into compartments with `tick`,
  // wrong picks wobble and drop (`slip`), with `schloss` `click` when the error is order.
  const ALL_IDS = ['stop', 'lockP', 'b0', 'b1', 'b2', 'b3'];
  const clean = [
    prop(Object.fromEntries([
      ...ALL_IDS.map((k) => [k, null]),
      ...[0, 1, 2, 3].map((i) => ['q' + i, { glow: 0 }]),
    ])),
    { rain: { to: 0, dur: 0.2 } },
  ];
  const stopPic = (name) => prop({ stop: { pic: name, x: -1.15, y: 1.88, d: 0.08, s: 0.74 } });
  const floatBooks = (list) => prop(Object.fromEntries(list.map(([t], i) => [
    'b' + i, book(t, -0.35 + (i % 2) * 0.22, 0.85 - Math.floor(i / 2) * 0.16, { d: 0.06, s: 0.44 }),
  ])));
  const fileBooks = (list) => [
    move(Object.fromEntries(list.map(([, comp, dy = 0], i) => [
      'b' + i, { x: CX[comp], y: 1.28 + dy, d: BD + 0.02, s: 0.42, dur: 0.55 },
    ]))),
    prop(Object.fromEntries([...new Set(list.map(([, c]) => c))].map((c) => ['q' + c, { glow: 1 }]))),
    { sfx: 'tick' },
    { wait: 0.55 },
  ];
  const dropBooks = (n, orderErr = true) => [
    ...(orderErr ? [prop({ lockP: { thing: 'schloss', x: 0.4, y: 1.42, d: BD + 0.06, s: 1.05, glow: 0.9 } }), { sfx: 'click' }] : []),
    move(Object.fromEntries(Array.from({ length: n }, (_, i) => ['b' + i, { x: -0.3 + i * 0.18, dur: 0.14 }]))),
    { wait: 0.14 },
    move(Object.fromEntries(Array.from({ length: n }, (_, i) => ['b' + i, { x: -0.4 + i * 0.18, dur: 0.14 }]))),
    { wait: 0.14 },
    { sfx: 'slip' },
    move(Object.fromEntries(Array.from({ length: n }, (_, i) => ['b' + i, { y: 0.12, rot: (i % 2 ? 1 : -1) * 0.14, dur: 0.45 }]))),
    { wait: 0.45 },
    ...(orderErr ? [prop({ lockP: null })] : []),
    move(Object.fromEntries(Array.from({ length: n }, (_, i) => [
      'b' + i, { x: -0.35 + (i % 2) * 0.22, y: 0.85 - Math.floor(i / 2) * 0.16, rot: 0, dur: 0.35 },
    ]))),
  ];

  const ITEMS = {
    p01: { stop: 'fahrplan', list: [['trotz des Regens', 1]], orderErr: false },
    p02: { stop: 'fahrplan', list: [['mit dem Rad', 2]], orderErr: false },
    p03: { stop: 'fahrplan', list: [['heute', 0], ['mit dem Bus', 2]], orderErr: true },
    p05: { stop: 'studium', list: [['heute Nachmittag', 0], ['in die Bibliothek', 3]], orderErr: true },
    p06: { stop: 'studium', list: [['morgen', 0, 0.06], ['wegen der Prüfung', 1, -0.06], ['mit dem Rad', 2, 0.06], ['zur Uni', 3, -0.06]], orderErr: true },
    p07: { stop: 'essen', list: [['nächste Woche', 0, 0.14], ['am Freitag', 0, 0], ['um zwölf Uhr', 0, -0.14]], orderErr: true },
    p08: { stop: 'studium', list: [['in Raum 214', 3, 0.14], ['im zweiten Stock', 3, 0], ['im Hauptgebäude', 3, -0.14]], orderErr: true },
    p09: { stop: 'essen', list: [['nach der Prüfung', 0], ['mit ihrer Freundin', 2], ['ins Café', 3]], orderErr: true },
    p10: { stop: 'feier', list: [['am Abend', 0, 0.06], ['aus Freude', 1, -0.06], ['mit Frau Adler', 2, 0.06], ['im Garten', 3, -0.06]], orderErr: true },
  };

  const stage = Object.fromEntries(Object.entries(ITEMS).map(([k, cfg]) => [
    k,
    {
      start: [...clean, stopPic(cfg.stop), floatBooks(cfg.list)],
      right: fileBooks(cfg.list),
      miss: { '*': dropBooks(cfg.list.length, cfg.orderErr) },
    },
  ]));

  // p04 (act; choice: am Freitag im Park / im Park am Freitag): staged from its richtig / falsch notes
  const p04List = [['am Freitag', 0], ['im Park', 3]];
  stage.p04 = {
    start: [...clean, stopPic('sonnig'), floatBooks(p04List)],
    right: [prop({ stop: { pic: 'feier' } }), ...fileBooks(p04List)],
    miss: {
      1: [
        move({ b1: { x: -0.08, y: 1.32, dur: 0.4 } }), { wait: 0.38 },
        prop({ lockP: { thing: 'schloss', x: 0.22, y: 1.44, d: BD + 0.06, s: 1.1, glow: 1 }, stop: { pic: 'regenschirm' } }),
        { sfx: 'click' }, { rain: { to: 0.65, dur: 0.4 } }, { face: { lena: 'sad' } }, { wait: 0.5 },
        ...dropBooks(2, false),
        { rain: { to: 0, dur: 0.5 } }, prop({ lockP: null, stop: { pic: 'sonnig' } }), { calm: ['lena'] },
      ],
      '*': dropBooks(2, true),
    },
  };

  const practice = T.practice.map((p) => {
    const s = stage[p.src] || {};
    return { ...p, stage: { start: s.start || [], right: s.right || [], miss: s.miss || { '*': [] } } };
  });

  const practiceStage = {
    cast: ['lena', 'adler'],
    start: [
      { place: { lena: at(-1.55), adler: ADLER_R } }, cam(0.15, 0.8),
      set({ eve: 0, done: 1, win: 0, wet: 0, door: 0 }),
      prop({ sh: shelf(), ...qProps(true) }),
      { face: { adler: 'smile', lena: 'happy' } }, say('i01'),
    ],
    parts: {},
    ask: { who: 'adler', frame: ['lena', 'adler'] },
    right: { '*': { laugh: ['lena'], say: ['ok1', 'ok2', 'ok3'], bubble: true, hold: 1.6 } },
    miss: { '*': { who: 'adler', say: [] } },
    afterMiss: 1.8,
    end: [
      ...clean,
      set({ eve: { to: 1, dur: 0.9 } }), { turn: { adler: true } }, cam(-0.1, 1.0),
      prop({
        cert: { word: W.zertifikat, look: 'paper', on: 'lena', x: 0.32, y: 1.05, d: 0.05, s: 0.68, glow: 0.8 },
        c1: { thing: 'tasse', on: 'lena', x: 0.22, y: 0.92, d: 0.06, s: 1.1 },
        c2: { thing: 'tasse', on: 'adler', x: 0.26, y: 0.96, d: 0.06, s: 1.1 },
        q0: { y: 2.02, glow: 1, bob: 0.03 },
        q1: { y: 2.08, glow: 1, bob: 0.03 },
        q2: { y: 2.02, glow: 1, bob: 0.03 },
        q3: { y: 2.08, glow: 1, bob: 0.03 },
      }),
      { face: { lena: 'laugh', adler: 'laugh' } }, { trig: { lena: 'cheer' } },
      say('fin'),
    ],
  };

  return { acts, practice, practiceStage };
}

export const STAGING = {
  set: 'wohnung', sets: ['dorf'], cast: ['lena', 'adler'], cases: false, camStart: CAM,
  setStart: { eve: 1, done: 1, win: 0, wet: 0, door: 0 },
  filmStart: [{ place: { lena: LENA, adler: ADLER } }, { sit: { lena: true } }, { prop: { sh: shelf(), lk: cards() } }],
};

const WHO = { 'ERZÄHLER': null, NARRATOR: null, LENA: 'lena', ADLER: 'adler' };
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
