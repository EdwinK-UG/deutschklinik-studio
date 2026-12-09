/* k98 · Die Generalprobe: shared staging for the German and English films (format v1).
   Set: saal (world -13 .. 13). Anton on stage (d = -1.2), Opa in the prompter's box (x = 0, d = -0.6),
   Frau Huber in the first row (x = -1.55, d = 0.8) on klappstuhl with Bello (dog) at her feet. */
import { STAGE, BOX } from '../../../grammatik/buehne/sets/saal.js';

export const STAGING = {
  set: 'saal',
  cast: ['huber', 'anton', 'opa'],
  animals: { bello: 'dog' },
  cases: false,
  setStart: { curtain: 0, clouds: 0 },
  camStart: 0,
};

export const em = (w) => {
  const s = w.replace(/\{[a-z]+:([^}]*)\}/g, '$1');
  let n = 0; for (const c of s) n += /[ijlI.,!?:;' ]/.test(c) ? 0.36 : /[mwMW]/.test(c) ? 0.92 : 0.62;
  return Math.max(2.6, n + 1.45);
};
export const layout = (ws, cx, s = 0.82, gap = 0.1) => {
  const Z = 54.9, widths = ws.map((w) => em(w) * 12 * s / Z), tot = widths.reduce((a, b) => a + b, 0) + gap * (ws.length - 1);
  let x = cx - tot / 2; return widths.map((w) => { const p = x + w / 2; x += w + gap; return Math.round(p * 100) / 100; });
};

const D = STAGE.d; // -1.2 (on stage)
const ROW_Y = 1.42; // word props hovering over stage (below boards on 320px)
const wp = (word, x, y = ROW_Y, s = 0.78, o = {}) => ({ word, look: 'paper', x, y, d: D + 0.05, s, ...o });
const prop = (o) => ({ prop: o }), move = (o) => ({ move: o }), morph = (o) => ({ morph: o }), sfx = (k) => ({ sfx: k });
const setS = (o) => ({ set: o }), say = (id) => ({ say: id }), cues = (...xs) => ({ cues: xs });

const BASE_CAST = {
  anton: { x: 0.6, d: D, left: true, show: true },
  opa: { x: BOX.x, d: BOX.d, left: false, show: true },
  huber: { x: -1.55, d: 0.8, left: false, show: true },
  bello: { x: -1.1, d: 0.85, left: false, show: true },
};

const stageScene = (setState = { curtain: 0, clouds: 0 }, extra = {}, castOver = {}) => {
  const pl = { ...BASE_CAST, ...castOver };
  return [
    setS(setState), { cam: [0, 1, 0] },
    { place: pl }, { sit: { huber: true, anton: false, opa: false } }, { calm: ['huber', 'anton', 'opa'] },
    { mood: { bello: 'idle' } },
    prop({
      castle: { thing: 'pappschloss', x: -1.05, y: 0.95, d: -1.65, s: 0.72 },
      treeL: { thing: 'pappbaum', x: -2.15, y: 0.85, d: -1.5, s: 0.82 },
      treeR: { thing: 'pappbaum', x: 2.15, y: 0.85, d: -1.5, s: 0.82 },
      pot: { thing: 'blumentopf', x: -1.55, y: 0.14, d: -1.18, s: 0.82 },
      throne: { thing: 'thron', x: 1.45, y: 0.72, d: -1.38, s: 0.82 },
      chair: { thing: 'klappstuhl', x: -1.55, y: 0, d: 0.78, s: 0.95 },
      crown: { thing: 'krone', on: 'anton', x: 0, y: 1.72, s: 0.95 },
      scriptp: { thing: 'zeitung', on: 'huber', x: 0.25, y: 0.82, s: 0.65 },
      ...extra,
    }),
  ];
};

const clearAll = (ids) => prop(Object.fromEntries(ids.map((k) => [k, null])));

export function film(T) {
  const c = T.cue;
  const act = (i, ...beats) => ({ name: T.acts[i], cast: ['huber', 'anton', 'opa'], beats });

  // Word rows laid out cleanly for 320 px phone (half-width <= 2.0 m)
  const r2w = ['als ob', 'du', 'Schrank', 'tragen', '{k:würdest}'];
  const r2x = layout(r2w, 0, 0.74, 0.08);
  const r4w = ['als', 'ob', 'er', 'etwas', 'angestellt', '{k:hätte}'];
  const r4x = layout(r4w, 0, 0.68, 0.07);
  const r4xEnd = layout(['als', '{k:hätte}', 'er', 'etwas', 'angestellt'], 0, 0.68, 0.08);
  const r6w = ['als', 'du', '{k:würdest}', 'regieren'];
  const r6x = layout(r6w, 0, 0.76, 0.09);
  const r6xEnd = layout(['als', '{k:würdest}', 'du', 'regieren'], 0, 0.76, 0.09);

  const acts = [
    // 1 · Die Generalprobe
    act(0,
      [...stageScene(), say('e01')],
      [prop({ sc: { pic: 'schrank', x: 0.55, y: 1.38, d: D + 0.06, s: 0.82, tone: 'wish', bob: 0.02 } }), sfx('pop'),
        cues([c.koenig, { trig: { huber: 'clap' } }, { pop: ['sc'] }, sfx('plopp')]), say('h01')],
      [prop({ st: { pic: 'stiefel', x: -0.55, y: 1.25, d: D + 0.06, s: 0.78, tone: 'wish', bob: 0.02 } }), sfx('pop'), say('a01')],
      [{ pop: ['st'] }, say('o01')],
      [say('h02')],
      [{ face: { opa: 'smile' } }, say('o02')],
      [say('e02')],
      [say('e03')],
      [say('e04')]),

    // 2 · als ob und als wenn
    act(1,
      [...stageScene(),
        prop({
          w0: wp('als ob', r2x[0], ROW_Y, 0.74),
          w1: wp('du', r2x[1], ROW_Y, 0.74),
          w2: wp('{k:würdest}', r2x[2], ROW_Y, 0.74),
          w3: wp('Schrank', r2x[3], ROW_Y, 0.74),
          w4: wp('tragen', r2x[4], ROW_Y, 0.74),
        }),
        cues(
          [c.alsob, move({ w0: { glow: 1, dur: 0.3 } })],
          [c.ende, move({ w2: { x: r2x[4], arc: 0.25, dur: 0.7 }, w3: { x: r2x[2], dur: 0.6 }, w4: { x: r2x[3], dur: 0.6 } }), sfx('click')],
        ), say('e05')],
      [clearAll(['w0', 'w1', 'w2', 'w3', 'w4']),
        prop({ erk: { pic: 'erkaeltet', x: 0.55, y: 1.38, d: D + 0.06, s: 0.8, tone: 'wish', bob: 0.02 } }), sfx('pop'), say('h03')],
      [{ pop: ['erk'] }, say('e06')],
      [{ hop: 'bello' }, sfx('bark'),
        prop({ fr: { pic: 'fremder', x: 0.55, y: 1.38, d: D + 0.06, s: 0.8, tone: 'wish', bob: 0.02 } }), sfx('pop'), say('o03')],
      [{ pop: ['fr'] }, say('e07')]),

    // 3 · Jetzt oder vorher?
    act(2,
      [...stageScene(),
        move({ treeL: { rot: 1.35, y: 0.42, dur: 0.45 }, castle: { rot: 0.22, dur: 0.45 }, pot: { x: -0.5, rot: 4.5, dur: 0.6 } }), sfx('slip'),
        prop({ rope: { thing: 'seil', on: 'opa', x: 0.28, y: 1.12, s: 0.9 } }), { face: { opa: 'smile' } }, say('h04')],
      [say('a02')],
      [{ tint: { tone: 'wish', to: 0.35, dur: 0.4 } },
        prop({ sw: { pic: 'sturmwind', x: 0, y: 1.35, d: D + 0.08, s: 0.92, tone: 'wish' } }), sfx('pop'),
        cues([c.vergangen, { pop: ['sw'] }, { tint: { tone: null, dur: 0.4 } }]), say('e08')],
      [say('e09')],
      [move({ treeL: { rot: 0, y: 0.85, dur: 0.5 }, castle: { rot: 0, dur: 0.5 }, pot: { x: -1.25, rot: 0, dur: 0.5 } }),
        prop({ rope: null, mar: { pic: 'marathon', x: 0.55, y: 1.38, d: D + 0.06, s: 0.8, tone: 'wish', bob: 0.02 } }), sfx('pop'), say('o04')],
      [{ pop: ['mar'] }, { place: { bello: { x: 1.35, d: D + 0.04, left: true, show: true } } },
        prop({ mue: { pic: 'muede', x: 1.15, y: 1.15, d: D + 0.08, s: 0.78, tone: 'wish', bob: 0.02 } }), sfx('pop'), say('e10')]),

    // 4 · Nur als: das Verb kommt nach vorn
    act(3,
      [...stageScene({}, {
        hook: { thing: 'haken', on: 'opa', x: 0.35, y: 1.38, s: 1.05 },
        w0: wp('als', r4x[0], 1.12, 0.68),
        w1: wp('ob', r4x[1], 1.12, 0.68),
        w2: wp('er', r4x[2], 1.12, 0.68),
        w3: wp('etwas', r4x[3], 1.12, 0.68),
        w4: wp('angestellt', r4x[4], 1.12, 0.68),
        w5: wp('{k:hätte}', r4x[5], 1.12, 0.68),
      }),
      cues(
        [c.ohneOb, move({ w1: { y: 0.65, alpha: 0, dur: 0.5 } }), sfx('plopp')],
        [c.direkt, move({ w0: { x: r4xEnd[0], dur: 0.6 }, w5: { x: r4xEnd[1], arc: 0.25, dur: 0.7, glow: 1 }, w2: { x: r4xEnd[2], dur: 0.6 }, w3: { x: r4xEnd[3], dur: 0.6 }, w4: { x: r4xEnd[4], dur: 0.6 } }), sfx('click')],
      ), say('e11')],
      [clearAll(['hook', 'w0', 'w1', 'w2', 'w3', 'w4', 'w5']), say('e12')],
      [{ place: { anton: { x: -0.9, d: D, left: false, show: true } } },
        prop({ kg: { pic: 'koenig', x: -0.25, y: 1.42, d: D + 0.06, s: 0.84, tone: 'wish', bob: 0.02 } }), sfx('pop'),
        { walk: { anton: 0.65 } }, move({ kg: { x: 1.15, dur: 1.4 } }), say('a03')],
      [{ pop: ['kg'] }, setS({ clouds: 1 }), { cam: [-4.2, 1, 0.9] },
        prop({ rn: { pic: 'regennacht', x: -4.2, y: 1.45, d: -0.5, s: 0.82, tone: 'wish' } }), sfx('pop'),
        cues([c.regnen, { pop: ['rn'] }, sfx('plopp')]), say('o05')]),

    // 5 · Typische Einleitungen
    act(4,
      [...stageScene(), say('e13')],
      [prop({ frz: { pic: 'leute', x: 0.55, y: 1.38, d: D + 0.06, s: 0.8, tone: 'wish' } }), sfx('pop'), say('h05')],
      [{ pop: ['frz'] }, { sit: { opa: true } }, move({ castle: { rot: 0.25, dur: 0.4 } }), sfx('slip'), say('a04')],
      [{ sit: { opa: false } }, move({ castle: { rot: 0, dur: 0.4 } }), say('o06')],
      [{ face: { opa: 'sad' } }, say('o07')],
      [{ face: { opa: 'smile' } }, say('e14')]),

    // 6 · Tipps & typische Fehler
    act(5,
      [...stageScene({}, {
        kg: { pic: 'koenig', x: 1.1, y: 1.42, d: D + 0.06, s: 0.8, tone: 'wish' },
      }, { anton: { x: 1.35, d: D + 0.04, left: true, show: true } }), { sit: { anton: true, huber: true, opa: false } }, say('a05')],
      [move({ kg: { alpha: 0, dur: 0.6 } }), say('e15')],
      [prop({ kg: null,
        hook: { thing: 'haken', on: 'opa', x: 0.35, y: 1.38, s: 1.05 },
        w0: wp('als', r6x[0], ROW_Y, 0.76),
        w1: wp('du', r6x[1], ROW_Y, 0.76),
        w2: wp('{k:würdest}', r6x[2], ROW_Y, 0.76),
        w3: wp('regieren', r6x[3], ROW_Y, 0.76),
      }), say('h06')],
      [cues([c.swap, move({ w0: { x: r6xEnd[0], dur: 0.6 }, w2: { x: r6xEnd[1], arc: -0.18, dur: 0.6, glow: 1 }, w1: { x: r6xEnd[2], arc: 0.22, dur: 0.6 }, w3: { x: r6xEnd[3], dur: 0.6 } }), sfx('click')]), say('e16')],
      [clearAll(['hook', 'w0', 'w1', 'w2', 'w3']), { sit: { anton: false } }, say('o08')],
      [say('e17')]),

    // 7 · Eselsbrücke (red curtain closes + lilac shimmer)
    act(6,
      [...stageScene({ curtain: 0, clouds: 0 }, {}, { huber: { x: -3.8, d: 0.8, left: false, show: false }, bello: { x: -3.8, d: 0.85, left: false, show: false } }),
        setS({ curtain: { to: 1, dur: 1.4 } }),
        cues(
          [c.schein, { tint: { tone: 'wish', to: 0.42, dur: 0.5 } }],
          [c.sofort, { tint: { tone: null, dur: 0.5 } }],
        ), say('e18')]),

    // 8 · Zusammenfassung (curtain opens, stage tidy)
    act(7,
      [...stageScene({ curtain: 1, clouds: 0 }, {}, {
        anton: { x: 0.5, d: D, left: true, show: true },
        bello: { x: 0.05, d: D + 0.02, left: false, show: true },
      }),
      setS({ curtain: { to: 0, dur: 1.1 } }), { trig: { huber: 'cheer' } }, { face: { anton: 'smile', huber: 'smile', opa: 'smile' } },
      { mood: { bello: 'happy' } }, say('e19')]),

    // 9 · Bonus-Tipp (Sunday morning: Huber reads village newspaper at table)
    act(8,
      [setS({ curtain: 0, clouds: 0 }), { cam: [-3.5, 1, 0] },
        { place: { huber: { x: -3.5, d: 0.4, left: false, show: true }, anton: { x: 3.5, d: D, left: true, show: false }, opa: { x: 0, d: BOX.d, left: false, show: false }, bello: { x: -2.9, d: 0.5, left: true, show: true } } },
        { sit: { huber: true, anton: false, opa: false } },
        prop({
          tbl: { thing: 'klapptisch', x: -3.5, y: 0, d: 0.55, s: 1.0 },
          chr: { thing: 'klappstuhl', x: -3.5, y: 0, d: 0.35, s: 0.95 },
          np: { thing: 'zeitung', on: 'huber', x: 0.25, y: 0.85, s: 0.8 },
          hl: wp('Premiere im Dorfsaal', -3.5, 1.55, 0.78, { d: 0.6 }),
        }), say('e20')]),

    // 10 · So übst du weiter (Saturday evening: hall fills, Opa switches on lamp)
    act(9,
      [...stageScene({ curtain: 0, clouds: 0 }, {
        aud: { pic: 'leute', x: 1.35, y: 0.95, d: 0.9, s: 0.75 },
      }), say('e21')],
      [prop({ lamp: { thing: 'lampe', x: 0.32, y: 0.82, d: BOX.d + 0.05, s: 1.05 } }), sfx('click'), { face: { opa: 'smile' } }, say('e22')]),
  ];

  // Practice stage ("Die Premiere"): host Opa in prompter's box, Anton on stage, Huber in front row
  const pPics = {
    p01: 'koenig', p02: 'koenig', p03: 'schrank', p04: 'feier', p05: 'marathon',
    p06: 'koenig', p07: 'filmstar', p08: 'marathon', p09: 'sturmwind', p10: 'erkaeltet',
  };
  const pStart = () => [
    ...stageScene({ curtain: 0, clouds: 0 }, {
      lamp: { thing: 'lampe', x: 0.32, y: 0.82, d: BOX.d + 0.05, s: 1.0 },
      pslot: { word: '', look: 'slot', x: 0.55, y: 1.65, d: D + 0.06, s: 0.88, w: 1.25 },
    }),
  ];
  const pRight = (src) => [
    prop({ pslot: null, psh: { pic: pPics[src], x: 0.55, y: 1.4, d: D + 0.08, s: 0.85, tone: 'wish', bob: 0.02 } }),
    sfx('pop'), { trig: { huber: 'clap' } }, { face: { opa: 'smile', anton: 'smile' } }, { wait: 0.7 },
    { pop: ['psh'] }, sfx('pop'),
  ];
  const pWrong = () => [
    move({ treeL: { rot: 1.4, y: 0.42, dur: 0.4 } }), sfx('plopp'), { wait: 0.45 },
    move({ treeL: { rot: 0, y: 0.85, dur: 0.45 } }),
  ];

  const practice = T.practice.map((p) => {
    if (p.src === 'p06') {
      return {
        ...p,
        stage: {
          start: pStart(),
          right: [
            prop({ pslot: null, psh: { pic: 'koenig', x: 0.55, y: 1.4, d: D + 0.08, s: 0.9, tone: 'wish', bob: 0.02 } }),
            sfx('pop'), { trig: { huber: 'clap', anton: 'cheer' } }, { wait: 0.7 }, { pop: ['psh'] },
          ],
          miss: {
            1: [move({ crown: { y: 0.12, rot: 1.8, dur: 0.45 } }), sfx('plopp'), { wait: 0.5 }, move({ crown: { y: 1.72, rot: 0, dur: 0.4 } })],
            2: [move({ treeL: { rot: 1.4, y: 0.42, dur: 0.4 } }), sfx('slip'), { wait: 0.5 }, move({ treeL: { rot: 0, y: 0.85, dur: 0.4 } })],
            '*': pWrong(),
          },
        },
      };
    }
    return {
      ...p,
      stage: {
        start: pStart(),
        right: pRight(p.src),
        miss: { '*': pWrong() },
      },
    };
  });

  const practiceStage = {
    cast: ['huber', 'anton', 'opa'],
    ask: { who: 'opa', frame: ['huber', 'anton', 'opa'] },
    start: [...pStart(), say('i01')],
    right: { '*': { laugh: ['opa', 'huber', 'anton'], say: ['ok1', 'ok2', 'ok3'], hold: 0.8 } },
    miss: { '*': { who: 'opa', say: [] } },
    afterMiss: 1.8,
    end: [
      prop({ pslot: null }),
      setS({ curtain: { to: 1, dur: 0.9 } }), { wait: 0.4 },
      setS({ curtain: { to: 0, dur: 0.9 } }),
      { trig: { anton: 'cheer', huber: 'cheer', opa: 'cheer' } },
      { face: { anton: 'laugh', huber: 'laugh', opa: 'laugh' } },
      { hop: 'bello' }, { mood: { bello: 'happy' } }, sfx('bark'),
      prop({
        kf1: { thing: 'konfetti', x: -0.6, y: 2.0, d: D + 0.08, s: 1.1 },
        kf2: { thing: 'konfetti', x: 0.7, y: 2.1, d: D + 0.08, s: 1.1 },
      }),
      move({ kf1: { y: 0.7, dur: 1.2 }, kf2: { y: 0.75, dur: 1.2 } }),
      say('fin'),
    ],
  };

  return { acts, practice, practiceStage };
}

/* ---------- the reviewed script's lines ---------- */
const WHO = { 'ERZÄHLER': null, HUBER: 'huber', ANTON: 'anton', OPA: 'opa' };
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
    i01: { who: 'opa', text: 'Heute ist Premiere! Flüsterst du mir die richtigen Sätze zu?', gloss: "It's opening night! Will you whisper the right lines to me?" },
    ok1: { who: 'opa', text: 'Wunderbar gespielt!', gloss: 'Wonderfully played!' },
    ok2: { who: 'huber', text: 'Bravo, genau so!', gloss: 'Bravo, just like that!' },
    ok3: { who: 'anton', text: 'Das Publikum applaudiert!', gloss: 'The audience is clapping!' },
    fin: { who: 'opa', text: 'Was für eine Premiere! Danke fürs Mitspielen.', gloss: 'What an opening night! Thanks for playing along.' },
  };
  for (const [id, l] of Object.entries(extra)) lines[id] = en ? l : { who: l.who, text: l.text };

  // Only main-clause word order (nur als: Position 1 = als, Position 2 = Verb) uses a strip
  const strips = {
    nurals: [['als', 'c', 'als'], ['hätte', 'v', 'verb'], ['er etwas', 'x', 'mid'], ['angestellt', 't', 'end']],
  };
  const row = (at, ...c) => ({ c, ...(at ? { at } : {}) }), rows = (...list) => ({ rows: list });
  const chip = (text, at) => ({ t: text, ...(at ? { at } : {}) }), chips = (...list) => ({ chips: list });
  const stamp = (wrong, right, toAt, at) => ({ morph: [{ t: wrong, ...(at ? { at } : {}), to: right, toAt, fx: 'stamp', stamp: '✗' }] });

  const boards = {
    e02: { items: [
      chips(chip('als ob · als wenn · als + {k:Konjunktiv II}', t('Eindruck', 'impression'))),
      chips(chip(both('nur Schein', 'only an impression'), t('nicht stimmt', "isn't true"))),
    ] },
    e03: { items: [{ cards: [
      { pic: 'treffen', t: both('Du siehst aus, als {k:hättest} du nicht {t:geschlafen}.', "You look as if you hadn't slept."), at: t('Freunden', 'friends') },
      { pic: 'lesen', t: both('Sie lächelte, als {k:wüsste} sie alles.', 'She smiled as if she knew everything.'), at: t('Geschichten', 'stories') },
      { pic: 'zeitung', t: both('Der Minister tut so, als {k:wäre} nichts {t:passiert}.', 'The minister acts as if nothing had happened.'), at: t('Nachrichten', 'news') },
    ] }] },
    e04: { items: [rows(
      row(t('Frau Huber', 'Frau Huber'), 'als ob', '…, als ob du einen Schrank {t:tragen} {k:würdest}.'),
      row(t('Opa', 'Opa'), 'als', '…, als {k:hätte} er ein Gespenst {t:gesehen}.'),
    )] },
    e05: { items: [
      chips(chip('Du stehst da, als ob du einen Schrank {t:tragen} {k:würdest}.', 'als ob')),
      chips(chip(both('Nebensatz: Verb am Ende', 'verb at the end'), t('Ende', 'end')), chip('{k:Konjunktiv II}', 'Konjunktiv')),
    ] },
    e06: { items: [
      chips(chip('als ob = als wenn', t('dasselbe', 'exactly the same'))),
      chips(chip('Du klingst, als wenn du erkältet {k:wärst}.', t('frei wählen', 'choose freely'))),
    ] },
    e07: { items: [rows(
      row(t('normalen Verben', 'normal verbs'), both('normale Verben', 'normal'), '{t:sehen} {k:würde} · {t:tragen} {k:würdest}'),
      row(t('sein, haben', 'sein, haben'), 'sein · haben · Modal', '{k:wäre} · {k:hätte} · {k:könnte}'),
    )] },
    e09: { items: [rows(
      row(t('gleichzeitig', 'same time'), both('jetzt', 'now'), '…, als ob er einen Fremden {t:sehen} {k:würde}.'),
      row(t('davor', 'before it'), both('vorher', 'earlier'), '…, als ob ein Sturm {t:durchgezogen} {k:wäre}.'),
    )] },
    e10: { items: [rows(
      row(t('Eindruck ist jetzt', 'impression is now'), both('jetzt', 'now'), 'Bello schläft,'),
      row(t('davor', 'lies before'), both('vorher', 'before'), 'als ob er seit Tagen nicht {t:geschlafen} {k:hätte}.'),
    )] },
    e11: { items: [
      chips(chip('…, als ob er etwas {t:angestellt} {k:hätte}', t('Ohne ob', 'without ob'))),
      { strip: 'nurals', steps: [
        { at: t('Position 1', 'position one'), mark: 'als', label: 'Position 1' },
        { at: t('Position 2', 'position two'), mark: 'verb', label: 'Position 2' },
      ] },
    ] },
    e13: { items: [
      chips(chip(both('aussehen', 'look'), 'aussehen'), chip(both('so tun', 'pretend'), 'so tun')),
      chips(chip(both('wirken · den Eindruck machen', 'seem'), 'wirken'), chip(both('es scheint · klingen', 'sound'), 'klingen'), chip(both('sich fühlen', 'feel'), 'fühlen')),
    ] },
    e14: { items: [rows(
      row(t('spielt etwas vor', 'putting on an act'), 'so tun, als …', both('etwas vorspielen', 'put on an act')),
      row(t('eigenes Gefühl', 'own feeling'), 'sich fühlen, als …', both('mein Gefühl', 'my feeling')),
      row(t('vor als ob', 'before'), ', als ob / als', both('immer ein Komma', 'always a comma')),
    )] },
    e15: { items: [stamp('✗ als ob ich ein echter König {e:bin}', '✓ als ob ich ein echter König {k:wäre}', t('nur Schein', 'only an impression'))] },
    e16: { items: [stamp('✗ als {e:du würdest} regieren', '✓ als {k:würdest} du {t:regieren}', t('direkt nach als', 'straight after als'))] },
    e17: { items: [stamp('✗ gefeiert {e:wärst}', '✓ gefeiert {k:hättest}', 'ich habe gefeiert')] },
    e18: { items: [
      chips(chip(t('Ist es nur Schein, muss Konjunktiv II hinein.', 'Ist es nur Schein, muss Konjunktiv II hinein.'), 'Schein')),
      chips(chip('als ob · als wenn → Verb am Ende', t('Ende', 'end')), chip('nur als → Verb sofort danach', t('sofort', 'just als'))),
    ] },
    e19: { title: t('Zusammenfassung', 'Summary'), items: [rows(
      row(t('Erstens', 'One'), '1', 'als ob / als wenn + {k:Konjunktiv II}, Verb am Ende'),
      row(t('Zweitens', 'Two'), '2', 'jetzt: {k:würde · wäre · hätte} · vorher: {k:hätte / wäre} + {t:Partizip II}'),
      row(t('Drittens', 'Three'), '3', 'nur als: als {k:wäre} ich …'),
      row(t('viertens', 'four'), '4', 'aussehen · so tun · wirken · klingen · sich fühlen'),
    )] },
    e20: { items: [rows(
      row(t('Zeitungen', 'newspapers'), both('Texte', 'writing'), 'Anton spielte, als {k:sei} er ein echter König. (Konj. I)'),
      row(t('Im Gespräch', 'In conversation'), both('Gespräch', 'spoken'), '…, als {k:wäre} er ein echter König. (Konj. II)'),
    )] },
    e21: { title: t('So übst du weiter', 'Keep practising'), items: [chips(chip('Üben · Neu', 'Üben'), chip('Sprechen', 'Sprechen'))] },
    e22: { title: t('So übst du weiter', 'Keep practising'), items: [chips(chip('▶ ' + t('Mitspielen', 'Play along'), t('Mitspielen', 'Play along')), chip('Üben · Neu'), chip('Sprechen'))] },
  };

  // p02: Er geht an uns vorbei, | als (Pos 1) | würde (Pos 2) | er | uns | nicht | sehen (End)
  const roles = { p02: ['x', 'c', 'v', 'n', 'x', 'x', 't'] };
  const seats = { p02: ['', '1', '2', '', '', '', ''] };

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
    koenig: 'König',
    alsob: 'als ob',
    ende: t('Ende', 'end'),
    vergangen: t('Vergangenheit', 'past'),
    ohneOb: t('Ohne ob', 'without ob'),
    direkt: t('direkt nach als', 'straight after als'),
    regnen: 'gleich',
    swap: t('direkt nach als', 'straight after als'),
    schein: 'Schein',
    sofort: t('sofort', 'just als'),
  };
  return { lines, strips, boards, practice, acts, cue };
}
