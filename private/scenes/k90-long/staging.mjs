// k90 · Enge Begleiter des Verbs und ihre Position (B2 Kapitel 5) · "Das Schachfest".
// Shared staging for German and English: acts and beats (format v1 steps), props, and Mitspielen staging.
// Place: the village meadow (`dorf`). Visual code: a row of six wooden folding chairs (`klappstuhl`, 0.55 m apart) where
// chair 1 holds `{v:…}`, the last chair holds `{t:…}`, and chair 4 carries "reserviert" for the Verbgefährte. Both partners
// glow (`glow: 1`) and move together in one `move` step (replacing the script's gold ribbon).

const at = (x, o = {}) => ({ x, d: o.d ?? 0, left: o.left ?? false, show: o.show ?? true });
const cam = (x, s = 1.0) => ({ cam: [x, 1, s] });
const say = (id) => ({ say: id });
const line = (id, o = {}) => ({ line: { id, ...o } });
const cues = (...pairs) => ({ cues: pairs });
const prop = (o) => ({ prop: o }), move = (o) => ({ move: o }), morph = (o) => ({ morph: o });
const set = (o) => ({ set: o });

// Six folding chairs across [-1.50 … +1.25], 0.55 m apart (fits completely inside 320 px phone when cam = -0.1)
const CHX = [-1.5, -0.95, -0.4, 0.15, 0.7, 1.25], CHD = -0.55;
const CHY = [0.68, 0.56, 0.68, 0.56, 0.68, 0.56];

const chairs = (resGlow = 0) => ({
  ...Object.fromEntries(CHX.map((x, i) => ['ch' + i, { thing: 'klappstuhl', x, y: 0, d: CHD, s: 0.92 }])),
  res: { word: 'reserviert', look: 'paper', x: CHX[4], y: 0.34, d: CHD + 0.02, s: 0.38, glow: resGlow },
});
const seatWord = (word, seat, o = {}) => ({ word, look: 'paper', x: CHX[seat], y: CHY[seat], d: CHD + 0.04, s: 0.43, ...o });

// Festival props on the meadow: two chess tables, giant garden chess pieces, Berger's lectern
const festival = ({ pultX = 3.65, chess = true, ch = true, resGlow = 0 } = {}) => ({
  t1: { thing: 'klapptisch', x: -2.35, y: 0, d: -0.15, s: 0.95 },
  t2: { thing: 'klapptisch', x: -1.15, y: 0, d: -0.95, s: 0.85 },
  pult: { thing: 'pult', x: pultX, y: 0, d: 0.05, s: 0.95 },
  ...(chess ? {
    gw0: { thing: 'koenig', x: 1.75, y: 0, d: -0.85, s: 1 },
    gw1: { thing: 'dame', x: 2.05, y: 0, d: -0.8, s: 1 },
    gw2: { thing: 'bauer', x: 2.3, y: 0, d: -0.75, s: 1 },
    gb0: { thing: 'koenigschwarz', x: 2.65, y: 0, d: -0.85, s: 1 },
    gb1: { thing: 'dameschwarz', x: 2.95, y: 0, d: -0.8, s: 1 },
    gb2: { thing: 'bauerschwarz', x: 3.2, y: 0, d: -0.75, s: 1 },
  } : {}),
  ...(ch ? chairs(resGlow) : {}),
});

const OPA_T = at(-2.0, { d: -0.1, left: false }), BERGER_P = at(3.85, { d: 0.0, left: true });

export const CUE = {
  e01opa: 'Opa Sepp',
  e02pair: 'Paar', e02not: 'Und nicht',
  e05tog: 'zusammen', e05vg: 'Verbgefährten',
  e06one: 'nur ein Verb', e06two: 'zweiten Verbteil',
  e07last: 'letzten Platz', e07v2: 'zweiter Verbteil',
  e10art: 'einen Artikel',
  e11muede: 'müde', e11komp: 'Komparativ',
  e12grp: 'ganze Gruppe',
  e13short: 'kürzer',
  e14mean: 'Bedeutung', e15sep: 'getrennt', e16neb: 'Nebensatz',
  e17adj: 'Adjektiv', e18git: 'Gitarre', e19fvg: 'Funktionsverbgefüge',
  e20back: 'letzte Reihe',
  e24play: 'Mitspielen',
};

export const WORDS = {
  s_opa: ['Letztes Jahr', '{v:haben}', 'wir', 'hier bis Mitternacht', '{e:Schach}', '{t:gespielt}'],
  spielt1: ['Opa', '{v:spielt}', 'jeden Samstag', 'mit den Nachbarn', '{e:Schach}'],
  spielt2: ['Opa', '{v:hat}', 'am Samstag', 'mit den Nachbarn', '{e:Schach}', '{t:gespielt}'],
  geige1: ['Frau Huber', '{v:hat}', 'gestern', 'zwei Stunden', '{e:Geige}', '{t:gespielt}'],
  geige2: ['Sie', '{v:hat}', '{a:die alte Geige}', 'gestern', 'auf dem Flohmarkt', '{t:verkauft}'],
  muedeW: '{e:müde}', gewordenW: '{t:geworden}',
  gegnerShave: '{e:auf meinen }darauf', daraufW: '{e:darauf}', aufGegner: '{e:auf meinen Gegner}', gewartetW: '{t:gewartet}',
  verein: 'Schachverein – seit 1952', treffenW: 'treffen', entschW: '{e:Entscheidung}',
  eineEntsch: '{e:eine Entscheidung}', getroffenW: '{t:getroffen}',
  darumW: '{e:darum}', gekuemmertW: '{t:gekümmert}', hastW: '{v:hast}',
  gitarreW: '{e:Gitarre}', lernenW: '{t:lernen}',
  couples: ['{e:Schach} {t:spielen}', '{e:müde} {t:werden}', '{e:darauf} {t:warten}', '{e:Rede} {t:halten}', '{e:essen} {t:gehen}'],
  frontAng: ['samstags', 'nach drei Partien', 'im Park', 'mit Freunden'],
  entscheiden: '{e:entscheiden}', fragen: '{e:fragen}',
  redeW: '{e:eine kurze Rede}', haltenW: '{t:halten}',
};

export function film(T) {
  const w = (k) => (T.cue && T.cue[k]) || CUE[k];
  const W = T.words || WORDS;

  const acts = [
    // 1 · Das Schachfest
    { name: T.acts[0], cast: ['opa', 'berger'], beats: [
      [{ place: { opa: OPA_T, berger: BERGER_P } }, { sit: { opa: true } }, cam(2.9, 0.1),
        prop(festival()), { trig: { berger: 'point' } },
        cues([w('e01opa'), cam(-1.2, 1.4)]),
        say('e01')],
      [{ trig: { opa: 'think' } }, line('o01', { pic: 'warten' })],
      [cam(3.1, 1.1), { face: { berger: 'smile' } }, line('b01', { pic: 'rede' })],
      [cam(-1.1, 1.1), { face: { opa: 'sad' } }, say('o02')],
      // Animation-only: Opa's sentence sits down on the six chairs; "Schach" and "gespielt" glow together as a couple
      [cam(-0.1, 0.9),
        prop(Object.fromEntries(W.s_opa.map((t, i) => ['w' + i, { word: t, look: 'paper', x: -1.6 + i * 0.25, y: 1.55, d: 0.05, s: 0.43 }]))),
        ...W.s_opa.slice(0, 4).map((_, i) => move({ ['w' + i]: { x: CHX[i], y: CHY[i], d: CHD + 0.04, dur: 0.45 + i * 0.08 } })),
        // couple moves together onto chair 4 ("reserviert") and chair 5
        move({
          w4: { x: CHX[4], y: CHY[4], d: CHD + 0.04, glow: 1, dur: 0.7 },
          w5: { x: CHX[5], y: CHY[5], d: CHD + 0.04, glow: 1, dur: 0.7 },
        }),
        cues([w('e02pair'), prop({ res: { glow: 1 } })], [w('e02pair'), { sfx: 'click' }]),
        say('e02')],
      [say('e03')],
      [cues(['Schach', prop({ w4: { glow: 1 }, w5: { glow: 1 } })]), say('e04')],
    ] },

    // 2 · Was ist ein Verbgefährte?
    { name: T.acts[1], cast: ['opa', 'berger'], beats: [
      [{ place: { opa: OPA_T, berger: BERGER_P } }, { sit: { opa: true } }, cam(3.1, 0.1),
        prop(festival({ resGlow: 1 })), { trig: { berger: 'point' } },
        cues([w('e05tog'), cam(-0.1, 1.2)], [w('e05vg'), prop({ res: { glow: 1 } })]),
        say('e05')],
      [cues(
        [w('e06one'), prop(Object.fromEntries(W.spielt1.map((t, i) => ['s' + i, seatWord(t, i === 4 ? 5 : i, i === 4 ? { glow: 1 } : {})])))],
        [w('e06one'), { sfx: 'click' }],
        [w('e06two'), prop({ kf: { thing: 'koffer', x: 2.05, y: 0, d: CHD + 0.06, s: 0.85 }, s5: { word: W.spielt2[5], look: 'paper', x: 2.05, y: 0.62, d: CHD + 0.04, s: 0.43, glow: 1 } })],
        [w('e06two'), move({
          kf: { x: CHX[5], dur: 0.65 },
          s5: { x: CHX[5], y: CHY[5], dur: 0.65 },
          s4: { x: CHX[4], y: CHY[4], glow: 1, dur: 0.65 },
        })],
        [w('e06two'), { sfx: 'click' }],
      ), say('e06')],
      [cues([w('e07last'), prop({ res: { glow: 1 }, s4: { glow: 1 }, s5: { glow: 1 } })]), say('e07')],
    ] },

    // 3 · Nomen ohne Artikel und Verb + Verb
    { name: T.acts[2], cast: ['opa', 'huber'], beats: [
      [{ place: { opa: OPA_T, huber: at(-3.6, { d: 0.1, left: false, show: false }) } }, { sit: { opa: true } }, cam(-0.2, 0.1),
        prop(festival({ pultX: 4.5, chess: false })),
        cues(
          ['Auto fahren', prop({ fv0: { pic: 'skateboard', x: -1.1, y: 1.65, d: 0.1, s: 0.72 } })],
          ['Spanisch sprechen', prop({ fv1: { pic: 'spanisch', x: -0.25, y: 1.85, d: 0.1, s: 0.72 } })],
          ['Radio hören', prop({ fv2: { pic: 'radiohoeren', x: 0.6, y: 1.65, d: 0.1, s: 0.72 } })],
          ['Pause machen', prop({ fv3: { pic: 'yoga', x: 1.35, y: 1.85, d: 0.1, s: 0.72 } })],
        ),
        say('e08')],
      [prop({ fv0: null, fv1: null, fv3: null }), cam(-1.1, 0.8), { face: { opa: 'smile' } }, say('o03')],
      [prop({ fv2: null }), cam(-0.2, 0.8), say('e09')],
      [cam(-1.1, 0.7), { face: { opa: 'laugh' } }, say('o04')],
      // Animation-only: Frau Huber walks past with her old violin case and waves; Geige (glowing back) vs die alte Geige (left, no glow)
      [cam(-0.1, 0.8), { place: { huber: at(-2.5, { d: 0.12, left: false, show: true }) } },
        prop({ gk: { thing: 'geigenkoffer', on: 'huber', x: 0.24, y: 0.68, d: 0.05, s: 0.95 } }),
        { walk: { huber: 2.3 } }, { trig: { huber: 'wave' } }, { wait: 1.2 },
        prop(Object.fromEntries(W.geige1.map((t, i) => ['g' + i, seatWord(t, i, i >= 4 ? { glow: 1 } : {})]))),
        { sfx: 'click' },
        cues(
          [w('e10art'), prop({
            ...Object.fromEntries(W.geige2.map((t, i) => ['g' + i, seatWord(t, i, { glow: 0 })])),
            res: { glow: 0 },
          })],
          [w('e10art'), { sfx: 'tick' }],
        ),
        say('e10')],
    ] },

    // 4 · Adjektive und feste Präpositionen
    { name: T.acts[3], cast: ['opa', 'berger'], beats: [
      [{ place: { opa: OPA_T, berger: BERGER_P } }, { sit: { opa: true } }, cam(3.1, 0.1),
        prop({ ...festival(), pp: { thing: 'zeitung', on: 'berger', x: 0.28, y: 1.02, d: 0.05, s: 0.75 } }),
        { face: { berger: 'surprised' } },
        move({ pp: { rot: 0.08, dur: 0.14 } }), { wait: 0.14 }, move({ pp: { rot: -0.08, dur: 0.16 } }), { wait: 0.16 }, move({ pp: { rot: 0, dur: 0.14 } }),
        say('b02')],
      [cam(-0.1, 1.0),
        cues(
          [w('e11muede'), prop({ a4: seatWord(W.muedeW, 4, { glow: 1 }), a5: seatWord(W.gewordenW, 5, { glow: 1 }), res: { glow: 1 } })],
          [w('e11muede'), { sfx: 'click' }],
        ),
        say('e11')],
      [prop({ a4: null, a5: null, res: { glow: 0 }, opp: { thing: 'klappstuhl', x: -1.1, y: 0, d: -0.1, s: 0.95, flip: true } }),
        cam(-1.1, 0.8), { trig: { opa: 'think' } }, { face: { opa: 'sad' } },
        cues(
          ['auf meinen Gegner', prop({ p4: seatWord(W.aufGegner, 4, { glow: 1 }), p5: seatWord(W.gewartetW, 5, { glow: 1 }) })],
          ['auf meinen Gegner', cam(-0.1, 0.8)],
        ),
        say('o05')],
      [cues([w('e12grp'), prop({ res: { glow: 1 }, p4: { glow: 1 }, p5: { glow: 1 } })]), say('e12')],
      // Animation-only: "auf meinen Gegner" shrinks (`shave`) into "darauf" on the reserved chair, glow kept
      [prop({ p4: seatWord(W.gegnerShave, 4, { glow: 1 }) }),
        cues(
          [w('e13short'), morph({ p4: { to: W.daraufW, fx: 'shave' } })],
          [w('e13short'), { sfx: 'click' }],
        ),
        say('e13')],
    ] },

    // 5 · Funktionsverbgefüge
    { name: T.acts[4], cast: ['opa', 'berger'], beats: [
      [{ place: { opa: OPA_T, berger: BERGER_P } }, { sit: { opa: true } }, cam(3.0, 0.1),
        prop({
          ...festival({ chess: false }),
          bn: { thing: 'banner', x: 2.95, y: 0.9, d: -1.15, s: 0.85 },
          bnt: { word: W.verein, look: 'paper', x: 2.95, y: 1.42, d: -1.12, s: 0.52 },
          pp: { thing: 'zeitung', on: 'berger', x: 0.28, y: 1.02, d: 0.05, s: 0.75 },
        }),
        { face: { berger: 'smile' } }, { trig: { berger: 'point' } },
        say('b03')],
      [cam(-1.1, 0.9), { trig: { opa: 'wave' } }, say('o06')],
      [cam(3.0, 0.9), { face: { berger: 'happy' } }, say('b04')],
      // Animation-only: empty glass "treffen" + "Entscheidung" → full colourful glass `glasvoll`
      [cam(2.4, 0.8),
        prop({
          gl: { thing: 'glas', x: 2.25, y: 0.78, d: 0.1, s: 1.35 },
          glw: { word: W.treffenW, look: 'paper', x: 2.25, y: 0.56, d: 0.12, s: 0.48 },
          ent: { word: W.entschW, look: 'paper', x: 1.55, y: 1.02, d: 0.12, s: 0.5 },
        }),
        cues(
          [w('e14mean'), move({ ent: { x: 2.25, y: 0.9, alpha: 0, dur: 0.5 } })],
          ['fast leer' in T ? 'fast leer' : w('e14mean'), { wait: 0 }],
        ),
        say('e14')],
      [prop({ gl: null, ent: null, glv: { thing: 'glasvoll', x: 2.25, y: 0.78, d: 0.1, s: 1.35, glow: 0.9 } }), { sfx: 'pop' },
        cam(-0.1, 0.9),
        prop({ f4: seatWord(W.eineEntsch, 4, { glow: 1 }), f5: seatWord(W.getroffenW, 5, { glow: 1 }), res: { glow: 1 } }),
        cues([w('e15sep'), move({ f4: { x: CHX[4], dur: 0.4 }, f5: { x: CHX[5], dur: 0.4 } })], [w('e15sep'), { sfx: 'click' }]),
        say('e15')],
      [prop({
        f4: null, f5: null,
        n3: seatWord(W.darumW, 3, { glow: 1 }),
        n4: seatWord(W.gekuemmertW, 4, { glow: 1 }),
        n5: seatWord(W.hastW, 5, { glow: 1 }),
      }), say('e16')],
    ] },

    // 6 · Tipps & typische Fehler (Berger sits opposite Opa at the chess table)
    { name: T.acts[5], cast: ['opa', 'berger'], beats: [
      [{ place: { opa: at(-1.4, { d: 0.05, left: false }), berger: at(-0.15, { d: 0.05, left: true }) } },
        { sit: { opa: true, berger: true } }, cam(-0.15, 0.1),
        prop({ match: { thing: 'klapptisch', x: -0.78, y: 0, d: 0.1, s: 0.92 }, ...chairs(0) }),
        cues(
          ['müde', prop({ m2: seatWord(W.muedeW, 2), m5: seatWord(W.gewordenW, 5) })],
        ),
        say('o07')],
      // "müde" sits on chair 3 (index 2); pulled back onto the reserved chair with `slip` then `click`
      [{ sfx: 'slip' }, move({ m2: { x: CHX[2] - 0.08, dur: 0.16 } }), { wait: 0.16 },
        cues(
          [w('e17adj'), move({ m2: { x: CHX[4], y: CHY[4], glow: 1, dur: 0.6, arc: 0.22 }, m5: { x: CHX[5], glow: 1, dur: 0.6 } })],
          [w('e17adj'), prop({ res: { glow: 1 } })],
          [w('e17adj'), { sfx: 'click' }],
        ),
        say('e17')],
      [prop({ m2: null, m5: null, res: { glow: 0 } }),
        cues(['Gitarre', prop({ b2: seatWord(W.gitarreW, 2), b5: seatWord(W.lernenW, 5) })]),
        say('b05')],
      [{ sfx: 'slip' },
        cues(
          [w('e18git'), move({ b2: { x: CHX[4], y: CHY[4], glow: 1, dur: 0.6, arc: 0.22 }, b5: { x: CHX[5], glow: 1, dur: 0.6 } })],
          [w('e18git'), prop({ res: { glow: 1 } })],
          [w('e18git'), { sfx: 'click' }],
        ),
        say('e18')],
      [{ face: { berger: 'laugh', opa: 'smile' } }, line('b06', { pic: 'gitarre' })],
      [prop({ b2: null, b5: null, e4: seatWord(W.eineEntsch, 4, { glow: 1 }), e5: seatWord(W.getroffenW, 5, { glow: 1 }) }),
        cues([w('e19fvg'), { sfx: 'click' }]),
        say('e19')],
    ] },

    // 7 · Eselsbrücke (all couples glowing in a back row d -1.4, front rows fill with Angaben)
    { name: T.acts[6], cast: ['opa', 'berger'], beats: [
      [{ place: { opa: at(-1.65, { d: 0.05, left: false }), berger: at(1.55, { d: 0.05, left: true }) } }, cam(-0.05, 0.1),
        prop({
          ...Object.fromEntries(W.couples.map((t, i) => [
            'cp' + i, { word: t, look: 'paper', x: -1.2 + i * 0.6, y: 1.36 + (i % 2) * 0.14, d: -1.4, s: 0.42, glow: 1 },
          ])),
          ...Object.fromEntries(W.frontAng.map((t, i) => [
            'fa' + i, { word: t, look: 'paper', x: -1.05 + i * 0.7, y: 0.74, d: -0.4, s: 0.46, show: false },
          ])),
        }),
        cues(
          [w('e20back'), prop({ fa0: { show: true }, fa1: { show: true }, fa2: { show: true }, fa3: { show: true } })],
          [w('e20back'), { sfx: 'pop' }],
        ),
        say('e20')],
    ] },

    // 8 · Zusammenfassung (Opa raises his queen, checkmate; Berger laughs and claps)
    { name: T.acts[7], cast: ['opa', 'berger'], beats: [
      [{ place: { opa: at(0.35, { d: 0.05, left: false }), berger: at(1.45, { d: 0.05, left: true }) } }, cam(0.15, 0.1),
        prop({
          match: { thing: 'klapptisch', x: 0.9, y: 0, d: 0.1, s: 0.95 },
          qn: { thing: 'dame', x: 0.62, y: 0.76, d: 0.12, s: 0.65, glow: 0.9 },
          gw0: { thing: 'koenig', x: -1.45, y: 0, d: -1.1, s: 0.85 },
          gb0: { thing: 'koenigschwarz', x: -1.05, y: 0, d: -1.1, s: 0.85 },
        }),
        move({ qn: { y: 1.36, dur: 0.6 } }), { trig: { opa: 'cheer' } },
        { face: { opa: 'laugh', berger: 'laugh' } }, { trig: { berger: 'clap' } }, set({ lambHop: 1 }),
        say('o08')],
      [say('e21')],
    ] },

    // 9 · Bonus-Tipp (speech paper on the table, simple verbs pop up beside it)
    { name: T.acts[8], cast: ['opa', 'berger'], beats: [
      [{ place: { opa: at(-1.25, { left: false }), berger: at(0.95, { left: true }) } }, cam(-0.15, 0.1),
        prop({
          match: { thing: 'klapptisch', x: -0.15, y: 0, d: 0.05, s: 1 },
          pp: { thing: 'zeitung', x: -0.15, y: 0.84, d: 0.08, s: 0.95 },
        }),
        cues(
          ['entscheiden', prop({ sv0: { word: W.entscheiden, look: 'paper', x: -0.55, y: 1.28, d: 0.1, s: 0.56, glow: 0.9 } })],
          ['entscheiden', { sfx: 'pop' }],
          ['fragen', prop({ sv1: { word: W.fragen, look: 'paper', x: 0.35, y: 1.28, d: 0.1, s: 0.56, glow: 0.9 } })],
          ['fragen', { sfx: 'pop' }],
        ),
        say('e22')],
    ] },

    // 10 · So übst du weiter (Opa sets up five chess tables and five empty chairs)
    { name: T.acts[9], cast: ['opa'], beats: [
      [{ place: { opa: at(-1.6, { left: false }) } }, cam(-0.1, 0.1), say('e23')],
      [prop(Object.fromEntries([0, 1, 2, 3, 4].flatMap((i) => [
        ['tb' + i, { thing: 'klapptisch', x: -1.35 + i * 0.68, y: 0, d: -0.25, s: 0.65, show: false }],
        ['sc' + i, { thing: 'klappstuhl', x: -1.35 + i * 0.68, y: 0, d: -0.65, s: 0.65, show: false }],
      ]))),
        cues(
          ...[0, 1, 2, 3, 4].flatMap((i) => [
            [0.25 * (i + 1), prop({ ['tb' + i]: { show: true }, ['sc' + i]: { show: true } })],
            [0.25 * (i + 1), { sfx: 'pop' }],
          ]),
          [w('e24play'), { trig: { opa: 'wave' } }],
        ),
        say('e24')],
    ] },
  ];

  // Mitspielen ("Simultanschach mit Opa"): five tables, chair row in front, garden chess pieces at the back.
  const TX = [-1.35, -0.68, 0.0, 0.68, 1.35];
  const baseTables = () => Object.fromEntries(TX.flatMap((x, i) => [
    ['tb' + i, { thing: 'klapptisch', x, y: 0, d: -0.85, s: 0.62 }],
    ['pw' + i, { thing: i % 2 ? 'bauerschwarz' : 'bauer', x, y: 0.48, d: -0.82, s: 0.68, rot: 0 }],
  ]));

  const clean = prop({
    pultM: null, ppM: null, cA: null, cB: null, lamp: null, res: { glow: 0 },
    ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => ['pw' + i, { rot: 0 }])),
  });

  const setupPair = (tIdx, a, b) => [
    clean,
    prop({
      cA: { word: a, look: 'paper', x: -0.45, y: 1.22, d: 0.06, s: 0.46 },
      ...(b ? { cB: { word: b, look: 'paper', x: 0.25, y: 1.22, d: 0.06, s: 0.46 } } : {}),
    }),
  ];
  const winPair = (tIdx, hasB = true) => [
    move({
      cA: { x: hasB ? CHX[4] : CHX[5], y: hasB ? CHY[4] : CHY[5], d: CHD + 0.04, glow: 1, dur: 0.55 },
      ...(hasB ? { cB: { x: CHX[5], y: CHY[5], d: CHD + 0.04, glow: 1, dur: 0.55 } } : {}),
      ['pw' + tIdx]: { x: TX[tIdx] + 0.08, y: 0.52, dur: 0.45, arc: 0.12 },
    }),
    prop({ res: { glow: 1 } }),
    { sfx: 'click' },
    { wait: 0.55 },
  ];
  const missTable = (tIdx) => [
    { sfx: 'slip' },
    move({ ['pw' + tIdx]: { rot: 1.4, dur: 0.3 }, cA: { x: -0.65, dur: 0.25 } }),
    { wait: 0.45 },
    move({ ['pw' + tIdx]: { rot: 0, dur: 0.35 }, cA: { x: -0.45, dur: 0.25 } }),
    { wait: 0.35 },
  ];

  const PAIRS = {
    p01: [0, '{e:Schach}', null],
    p02: [1, '{e:Schach}', '{t:gespielt}'],
    p03: [2, '{e:nervös}', '{t:gewesen}'],
    p04: [3, '{e:auf seinen Gegner}', '{t:gewartet}'],
    p05: [4, '{e:daran}', '{t:gedacht}'],
    p07: [1, '{e:eine Entscheidung}', '{t:getroffen}'],
    p08: [2, '{e:Gitarre}', '{t:lernen}'],
    p09: [3, '{e:Klavier}', null],
    p10: [4, '{e:darum}', '{t:gekümmert} {v:hast}'],
  };

  const stage = Object.fromEntries(Object.entries(PAIRS).map(([k, [ti, a, b]]) => [
    k,
    { start: setupPair(ti, a, b), right: winPair(ti, !!b), miss: { '*': missTable(ti) } },
  ]));

  // p06 (act; choice: eine kurze Rede halten / halten eine kurze Rede)
  stage.p06 = {
    start: [
      clean,
      prop({
        pultM: { thing: 'pult', x: 1.35, y: 0, d: 0.02, s: 0.85 },
        ppM: { thing: 'zeitung', x: 1.35, y: 0.92, d: 0.05, s: 0.72 },
        cA: { word: W.redeW, look: 'paper', x: -0.45, y: 1.22, d: 0.06, s: 0.45 },
        cB: { word: W.haltenW, look: 'paper', x: 0.25, y: 1.22, d: 0.06, s: 0.45 },
      }),
    ],
    right: [
      ...winPair(0, true),
      { trig: { berger: 'point', opa: 'clap' } },
      move({ gkM: { rot: 0.26, dur: 0.35 } }), { wait: 0.35 }, move({ gkM: { rot: 0, dur: 0.35 } }),
    ],
    miss: {
      1: [
        { sfx: 'slip' }, { face: { berger: 'surprised' } },
        move({ ppM: { x: 2.6, y: 2.05, rot: 1.8, alpha: 0, dur: 0.65 }, pw0: { rot: 1.4, dur: 0.3 } }),
        { wait: 0.65 },
        prop({ ppM: { x: 1.35, y: 0.92, rot: 0, alpha: 1 } }),
        move({ pw0: { rot: 0, dur: 0.35 } }), { calm: ['berger'] },
      ],
      '*': missTable(0),
    },
  };

  const practice = T.practice.map((p) => {
    const s = stage[p.src] || {};
    return { ...p, stage: { start: s.start || [], right: s.right || [], miss: s.miss || { '*': [] } } };
  });

  const practiceStage = {
    cast: ['opa', 'berger'],
    start: [
      { place: { opa: at(-1.65, { d: 0.06, left: false }), berger: at(1.55, { d: 0.06, left: true }) } },
      cam(-0.05, 0.8),
      prop({
        ...baseTables(),
        ...chairs(0),
        gkM: { thing: 'koenig', x: 1.05, y: 0, d: -1.15, s: 0.9 },
        gdM: { thing: 'dameschwarz', x: -1.05, y: 0, d: -1.15, s: 0.9 },
      }),
      { face: { opa: 'smile', berger: 'happy' } }, say('i01'),
    ],
    parts: {},
    ask: { who: 'opa', frame: ['opa', 'berger'] },
    right: { '*': { laugh: ['opa'], say: ['ok1', 'ok2', 'ok3'], bubble: true, hold: 1.6 } },
    miss: { '*': { who: 'berger', say: [] } },
    afterMiss: 1.8,
    end: [
      clean,
      { tint: { tone: 'none', dur: 0.2 } }, { dim: 0.3 },
      { walk: { berger: -0.75 } }, { wait: 0.8 },
      prop({
        lamp: { pic: 'lampen', x: 0.1, y: 1.92, d: 0.08, s: 0.85 },
        cup: { thing: 'tasse', on: 'opa', x: 0.26, y: 0.95, d: 0.06, s: 1.15, glow: 0.8 },
      }),
      move({ gkM: { rot: 0.25, dur: 0.4 }, gdM: { rot: -0.25, dur: 0.4 } }), { wait: 0.4 },
      move({ gkM: { rot: 0, dur: 0.4 }, gdM: { rot: 0, dur: 0.4 } }),
      set({ lambHop: 1 }),
      { face: { opa: 'laugh', berger: 'laugh' } }, { trig: { opa: 'cheer', berger: 'clap' } },
      say('fin'),
    ],
  };

  return { acts, practice, practiceStage };
}

export const STAGING = {
  set: 'dorf', cast: ['opa', 'berger', 'huber'], cases: false, camStart: -0.1,
  setStart: { lambHop: 0 },
  filmStart: [
    { place: { opa: at(-1.6, { d: 0.05, left: false }), berger: at(1.45, { d: 0.05, left: true }), huber: at(-5, { show: false }) } },
    { prop: { t1: { thing: 'klapptisch', x: -1.0, y: 0, d: -0.2, s: 0.9 }, ...chairs(1) } },
  ],
};

const WHO = { 'ERZÄHLER': null, NARRATOR: null, OPA: 'opa', BERGER: 'berger', HUBER: 'huber' };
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
