// k482 · Nominalstil: Verben werden zu Nomen (C1) · "Die Spalte ist zu schmal" (the newsroom of the Stadtanzeiger).
// The staging every language version shares: acts and beats (format v1 steps), props, the practice's staging. Only the
// words differ per version: each version's script.mjs passes its text pack T (lines, boards, practice texts, the narration
// words some cues wait for) to film(T); the German words on props come from WORDS (every version shows them).
//   import { film } from '../k482-long/staging.mjs';  const v1 = film(T);
// One place: the newsroom (set `redaktion`): Lena at her desk, Frau Adler with her red pen, Herr Berger bringing press
// releases; the big screen with tomorrow's front page and its narrow empty column; the old press at the back; the clock
// running toward "Druck: 18 Uhr". Visual code: a verb folds into a noun like a paper fan (morph fx 'fold', the red pen as
// a wand); the case badges flip ({g:…} genitive, {a:…} durch + accusative, {d:…} von/an + dative); a sentence that is too
// wide hangs over the column, the right noun phrase drops into it with a click and the column fills with print (`page`).
// Cues wait for German example words that every version says, or for narration words from T.cue (missing: at once).
import { SCREEN, PRESS, DESK } from '../../../grammatik/buehne/sets/redaktion.js';

const at = (x, o = {}) => ({ x, d: o.d ?? 0, left: o.left ?? false, show: o.show ?? true });
const cam = (x, s = 1.0) => ({ cam: [x, 1, s] });
const say = (id) => ({ say: id });
const line = (id, o = {}) => ({ line: { id, ...o } });
const cues = (...pairs) => ({ cues: pairs });
const prop = (o) => ({ prop: o }), move = (o) => ({ move: o }), morph = (o) => ({ morph: o });
const set = (o) => ({ set: o });

// the screen: props on it stand at its depth (so they stay on it whatever the camera does); heights in metres
const SD = SCREEN.d + 0.01, SK = 1 + SD * 0.06, COL = SCREEN.col;
// heights on the screen are written as if its picture ran from 0.95 to 2.35 m; Y() puts them on the screen as it stands
const Y = (y) => +(SCREEN.y0 + ((y - 0.95) * SCREEN.h) / 1.4).toFixed(3);
const plainLen = (t) => t.replace(/\{[a-z]+:([^}]*)\}/g, '$1').length;
// a word prop's width in metres (Fraunces 600 at 0.15 m × s, the paper's padding; checked against the frames)
const est = (t, s = 0.8, k = SK) => (0.085 * plainLen(t) + 0.17 + 0.05 * (t.match(/\{/g) || []).length) * s * k;
const rowAt = (texts, cx, s, gap = 0.06) => { const ws = texts.map((t) => est(t, s)), tot = ws.reduce((a, b) => a + b, 0) + gap * (texts.length - 1); let x = cx - tot / 2; return ws.map((w) => { const c = x + w / 2; x += w + gap; return +c.toFixed(3); }); };
const paper = (t, x, y, o = {}) => ({ word: t, x, y: Y(y), d: SD, s: 0.8, look: 'paper', ...o });
const onScreen = (pic, x = SCREEN.x, y = 1.62, s = 1.05, o = {}) => ({ pic, x, y: Y(y), d: SD - 0.005, s, ...o });
const wiggle = (id, a = 0.06) => [move({ [id]: { rot: a, dur: 0.12 } }), { wait: 0.12 }, move({ [id]: { rot: -a, dur: 0.16 } }), { wait: 0.16 }, move({ [id]: { rot: 0, dur: 0.12 } })];

// the people: Lena on her chair behind her desk, Frau Adler beside it (facing her), Herr Berger at the desk's other end
const LENA = at(DESK.seat, { d: 0.02 }), ADLER = at(-0.45, { left: true }), BERGER = at(-2.75);
const CAM = 0.1, CAMB = -0.6, CAMP = 3.5;
const HAND = { x: 0.3, y: 1.06, d: 0.04 };                                  // Frau Adler's red pen, in her hand
const pen = (o = {}) => ({ thing: 'rotstift', on: 'adler', ...HAND, s: 1.7, ...o });
const office = ({ clock, page = 0, press = 0, berger = false, c = berger ? CAMB : CAM } = {}) => [
  { place: { lena: LENA, adler: ADLER, ...(berger ? { berger: BERGER } : {}) } }, { sit: { lena: true } }, cam(c, 0.1), set({ clock, page, press }), prop({ pen: pen() })];
// the red pen as a wand: it leaves her hand (she turns to the screen), flies to (x, y) on the screen, and comes back
const wand = (x, y) => [{ turn: { adler: false } }, prop({ pen: { on: null } }), move({ pen: { x, y: Y(y) + 0.18, d: SD + 0.03, rot: -0.5, dur: 0.55, arc: 0.35 } })];
const wandBack = () => [move({ pen: { x: ADLER.x + HAND.x, y: HAND.y, d: HAND.d, rot: 0, dur: 0.5, arc: 0.25 } }), { wait: 0.5 }, prop({ pen: pen() })];

export const CUE = {                                                     // the German narration words cues wait for
  e01: 'Druckschluss', e02noun: 'die Sanierung', e02part: 'Satzteil', e04q: 'Woher',
  e05step: 'Schritt eins', e05ung: 'Endung ung', e06inf: 'Infinitiv', e06cap: 'schreibt ihn groß', e06none: 'keine Endung',
  e07shrink: 'schrumpft', e07group: 'Nominalgruppe', e07part: 'nur noch ein Teil', e08many: 'So passt',
  e09q: 'deiner Frage', e09s: 'Subjekt', e09o: 'Objekt', e09gen: 'zum Genitiv', e10sich: 'Wort sich', e11obj: 'Akkusativobjekt',
  e12both: 'beide da', e12obj: 'bekommt das Objekt', e12who: 'wer handelt', e13: 'Aus von wird durch', e14: 'zeigt den Genitiv nicht', e15: 'Präposition',
  e16keep: 'bleibt einfach', e16pron: 'Possessivartikel', e17subj: 'alte Subjekt', e17obj: 'alte Objekt', e17durch: 'mit durch',
  e18adj: 'zum Adjektiv', e19time: 'Wörtern für die Zeit', e20lost: 'verloren', e20room: 'keinen Platz',
  e22shrink: 'so schrumpfen', e22prep: 'eine Präposition', e23obw: 'Obwohl es regnet', e24: 'Komma', e26: 'Fast', e27: 'zu viel', e27no: 'Nein', e28: 'Sondern', e29: 'Nicht jedes Verb', e29low: 'niedriger',
  e30: 'in der Mitte', e30front: 'Davor', e30back: 'Dahinter', e31all: 'Alles aus dem alten Satz', e31spot: 'dieser Plätze', e31adv: 'Ein Adverb', e31pron: 'ein Pronomen', e31not: 'ein nicht',
  e32a: 'Erstens', e32b: 'Zweitens', e32c: 'Drittens', e32d: 'viertens', e33unpack: 'pack ihn aus', e35play: 'Mitspielen',
};

// the German words shown on props and on the screen; every version shows these (a version may pass its own T.words)
export const WORDS = {
  s1: 'Die Stadt {v:hat} die Brücke {t:saniert}.', s1t: ['Die Stadt', '{v:hat}', 'die Brücke', '{t:saniert}.'], s2t: ['Darum', 'rollt der Verkehr wieder.'],
  sanierung: 'die {e:Sanierung}', gBruecke: '{g:der Brücke}', aStadt: '{a:durch die Stadt}', nach: 'Nach', block: 'der {e:Sanierung} {g:der Brücke} {a:durch die Stadt}',
  verbs: [['sanieren', 'die {e:Sanierung}'], ['fahren', 'das {e:F}ahren'], ['abfahren', 'die {e:Abfahrt}'], ['ausbrechen', 'der {e:Ausbruch}']],
  meere: 'Die Meere erwärmen sich stark.', meereN: 'die {e:starke Erwärmung} {g:der Meere}',
  vulkan: '{n:der Vulkan}', ausbruch: 'der {e:Ausbruch}', gVulkan: '{g:des Vulkans}',
  kinder: '{n:Die Kinder} erholen {e:sich}', kinder2: '{n:Die Kinder} erholen', erholung: 'die {e:Erholung} {g:der Kinder}',
  daten: 'Sie analysiert {a:die Daten}', analyse: 'die {e:Analyse} {g:der Daten}',
  labor: ['{n:Das Labor}', 'testet', '{a:den Impfstoff}'], test: 'der {e:Test}', gImpf: '{g:des Impfstoffs}', aLabor: '{a:durch das Labor}',
  vomLand: '{d:vom Land}', durchLand: '{a:durch das Land}', wohnungen: 'der Bau {d:von Wohnungen}', kritik: 'die Kritik der Presse {d:an dem Plan}',
  warten: 'Er wartet {e:auf die Antwort}', warten2: 'das {e:Warten} auf die Antwort', ihr: 'Sie wartet …', ihr2: '{e:ihr} Warten auf die Antwort', portrait: 'das Porträt {g:der Malerin}',
  antwort: ['Er {v:antwortete}', 'höflich'], antwort2: ['seine {e:Antwort}', 'höflich{e:e}'],
  gestern: 'gestern', gestrig: 'gestrig{e:e}', oft: 'oft', haeufig: 'häufig{e:en}', kuendigung: 'ihre {e:gestrige} Kündigung', fragen: 'seine {e:häufigen} Fragen',
  nicht: 'nicht', fehlende: '{e:fehlende}', zustimmung: 'Zustimmung', gAbg: '{g:der Abgeordneten}',
  konn: [['Wenn', '{e:Beim}'], ['Weil', '{e:Wegen}'], ['Bevor', '{e:Vor}'], ['Obwohl', '{e:Trotz}']],
  angeln: 'Hier darf man nicht angeln.', angelverbot: 'das {e:Angelverbot}',
  feuerwehrFalsch: '{d:von der Feuerwehr}', feuerwehrRichtig: '{a:durch die Feuerwehr}',
  grillen: 'das Verbot, hier {e:nicht} zu grillen', grillen2: 'das {e:Verbot}, hier zu grillen',
  ankunft: 'ihre {e:gestern} Ankunft', ankunft2: 'ihre {e:gestrige} Ankunft', senkung: 'die Senkung des Schiffs', sinken: 'das {e:Sinken} des Schiffs',
  slots: ['Artikel · Possessivartikel', 'Adjektiv', 'Nomen', 'Genitiv · durch …', 'Präposition …'], nomen: 'Antwort',
  alt: ['sie', 'ausführlich', 'erklärte', 'die Regeln'], neu: ['{e:ihre}', 'ausführlich{e:e}', 'Erkl{e:ärung}', '{g:der Regeln}'],
  weights: ['{e:Beleuchtung}', '{e:Nutzung}', '{e:Einbruch}', '{e:Dunkelheit}'],
  // the practice: the news item that is too wide, and the noun phrase that fits the column (by item)
  meld: { p01: 'Das Schiff sinkt.', p02: 'Der Vulkan bricht aus.', p03: 'Die Feuerwehr rettet die Katze.', p04: 'Der Gutachter prüft den Antrag.', p05: 'Er entschuldigt sich für den Fehler.',
    p06: 'Sie kam gestern an.', p07: 'Die Gäste waren kaum interessiert.', p08: 'Weil die Gewerkschaft streikt …', p09: 'Im Stadtpark darf man nicht grillen.', p10: 'Der Park wurde von Freiwilligen gründlich gesäubert.' },
  ans: { p01: 'das {e:Sinken} {g:des Schiffs}', p02: 'der {e:Ausbruch} {g:des Vulkans}', p03: 'die {e:Rettung} {g:der Katze} {a:durch die Feuerwehr}', p04: '{a:durch den Gutachter}',
    p05: '{e:seine} Entschuldigung für den Fehler', p06: 'ihre {e:gestrige} Ankunft', p07: 'das {e:geringe} Interesse {g:der Gäste}', p08: '{e:Wegen} {g:des Streiks} {g:der Gewerkschaft} …',
    p09: 'das {e:Verbot}, im Stadtpark zu grillen', p10: 'die {e:gründliche Säuberung} {g:des Parks} {a:durch Freiwillige}' },
  grillverbot: '{e:Grillverbot}',
};

export function film(T) {
  const w = (k) => (T.cue && T.cue[k]) || CUE[k];
  const W = T.words || WORDS;
  // act 1's two sentences: as strips, then as tiles (the first sentence comes apart)
  const L1 = 1.82, L2 = 1.42;
  const t1x = rowAt(W.s1t, 1.25, 0.8, 0.07), t2x = rowAt(W.s2t, 1.3, 0.8, 0.07);
  const blockX = rowAt([W.sanierung, W.gBruecke, W.aStadt], 1.3, 0.7, 0.05);
  const l2x = rowAt([W.nach, W.block, W.s2t[1]], 1.25, 0.42, 0.04);
  // act 2: the screen as a board of verbs folding into nouns, two by two
  const VX = [0.55, 1.65], VY = [1.85, 1.45];
  const acts = [
    // 1 · Einstieg: Die Spalte ist zu schmal (17:20)
    { name: T.acts[0], cast: ['lena', 'adler'], beats: [
      [...office({ clock: 1040 }), cues([w('e01'), set({ clock: { to: 1041, dur: 0.4 } })], [w('e01'), { sfx: 'tick' }]), say('e01')],
      [{ trig: { lena: 'point' } }, cues(['Die Stadt', prop({ s1: paper(W.s1, 1.25, L1) })], ['Die Stadt', { sfx: 'pop' }], ['Darum', prop({ s2: paper(W.s2t.join(' '), 1.3, L2) })], ['Darum', { sfx: 'pop' }],
        ['wieder', move({ s1: { x: 1.4, dur: 0.5 }, s2: { x: 1.45, dur: 0.5 } })]), line('l01', { pic: 'sanierung' })],
      // they jam at the column's edge and wobble; then the first sentence comes apart into its words
      [...wiggle('s1'), ...wiggle('s2', 0.05), cues(['Spalte', { trig: { adler: 'point' } }],
        ['Mach einen Satz', prop({ s1: null, s2: null, ...Object.fromEntries(W.s1t.map((t, i) => ['a' + i, paper(t, t1x[i], L1)])), ...Object.fromEntries(W.s2t.map((t, i) => ['b' + i, paper(t, t2x[i], L2)])) })],
        ...W.s1t.map((_, i) => ['Mach einen Satz', move({ ['a' + i]: { y: Y(L1), dur: 0.4, arc: 0.12 } })])), say('d01')],
      // the animation-only moment: the red pen as a wand. saniert folds into die Sanierung, hat bursts, the Brücke and
      // the Stadt swing round behind it and their badges flip; the block shrinks, slides into the second sentence (Darum
      // turns into Nach), and the new sentence drops into the column with a click
      [{ face: { adler: 'smile' } }, ...wand(t1x[3], L1), { wait: 0.45 }, morph({ a3: { to: W.sanierung, fx: 'fold' } }), { wait: 0.6 }, { pop: ['a1'] }, { wait: 0.35 },
        move({ a3: { x: blockX[0], s: 0.7, dur: 0.6 }, a2: { x: blockX[1], s: 0.7, dur: 0.8, arc: 0.45 } }), { wait: 0.5 }, morph({ a2: { to: W.gBruecke, fx: 'flip' } }), { wait: 0.4 },
        move({ a0: { x: blockX[2], s: 0.7, dur: 0.9, arc: 0.55 } }), { wait: 0.6 }, morph({ a0: { to: W.aStadt, fx: 'flip' } }), { wait: 0.8 },
        move({ a0: { x: 1.3, s: 0.3, alpha: 0, dur: 0.45 }, a2: { x: 1.3, s: 0.3, alpha: 0, dur: 0.45 }, a3: { x: 1.3, s: 0.3, alpha: 0, dur: 0.45 } }), { wait: 0.35 },
        prop({ a0: null, a2: null, a3: null, blk: paper(W.block, 1.3, L1, { s: 0.42 }) }), { sfx: 'click' }, { wait: 0.4 },
        morph({ b0: { to: W.nach, fx: 'flip' } }), move({ b0: { x: l2x[0], s: 0.42, dur: 0.5 }, b1: { x: l2x[2], s: 0.42, dur: 0.6 } }), { wait: 0.5 },
        move({ blk: { x: l2x[1], y: Y(L2), dur: 0.6, arc: 0.15 } }), { sfx: 'slip' }, { wait: 0.9 },
        ...wandBack(), { turn: { adler: true } },
        move({ ...Object.fromEntries(['b0', 'blk', 'b1'].map((id) => [id, { x: COL.x, y: COL.y1 - 0.15, s: 0.1, alpha: 0, dur: 0.7 }])) }), set({ page: { to: 0.12, dur: 0.7 } }), { wait: 0.7 }, { sfx: 'click' },
        prop({ b0: null, b1: null, blk: null })],
      [{ calm: ['adler'] }, line('d02', { pic: 'sanierung' })],
      [{ face: { lena: 'happy' } }, say('e02')],
      [say('e03')],
      [{ trig: { lena: 'think' } }, prop({ q1: onScreen('wer', 0.6, 1.6, 0.85, { tone: 'guess' }), q2: onScreen('sanierung', 1.65, 1.6, 0.85, { tone: 'guess', show: false }) }), cues([w('e04q'), prop({ q2: { show: true } })]), say('e04')],
    ] },
    // 2 · Aus dem Verb wird ein Nomen (17:26): verbs fold into nouns on the screen; the press shrinks a sentence
    { name: T.acts[1], cast: ['lena', 'adler'], beats: [
      [...office({ clock: 1046, page: 0.12 }), { trig: { adler: 'pull' } },
        cues([w('e05ung'), prop({ v0: paper(W.verbs[0][0], VX[0], VY[0]) })], ['Sanierung', morph({ v0: { to: W.verbs[0][1], fx: 'fold' } })]), say('e05')],
      [cues([w('e06inf'), prop({ v1: paper(W.verbs[1][0], VX[1], VY[0]) })], [w('e06cap'), morph({ v1: { to: W.verbs[1][1], fx: 'grow' } })],
        ['abfahren', prop({ v2: paper(W.verbs[2][0], VX[0], VY[1]) })], ['Abfahrt', morph({ v2: { to: W.verbs[2][1], fx: 'fold' } })],
        ['Ausbrechen', prop({ v3: paper(W.verbs[3][0], VX[1], VY[1]) })], ['Ausbruch', morph({ v3: { to: W.verbs[3][1], fx: 'fold' } })]), say('e06')],
      // the old press rattles: a whole sentence goes in, a small dense block comes out and slides onto the screen
      [prop({ v0: null, v1: null, v2: null, v3: null }), cam(CAMP, 1.4), set({ press: { to: 1, dur: 0.4 } }), { sfx: 'roll' },
        prop({ m1: { word: W.meere, x: 2.35, y: 1.25, d: PRESS.d + 0.05, s: 0.6, look: 'paper' } }),
        cues([w('e07shrink'), move({ m1: { x: PRESS.in.x + 0.1, s: 0.25, alpha: 0, dur: 1.1 } })], [w('e07group'), prop({ m1: null, m2: { word: W.meereN, x: PRESS.out.x - 0.15, y: PRESS.out.y + 0.05, d: PRESS.d + 0.05, s: 0.3, look: 'paper' } })],
          [w('e07group'), move({ m2: { x: PRESS.out.x + 0.3, y: 1.35, s: 0.6, dur: 0.9, arc: 0.2 } })], [w('e07group'), { sfx: 'pop' }],
          [w('e07part'), set({ press: { to: 0, dur: 0.6 } })], [w('e07part'), move({ m2: { x: 1.1, y: Y(1.75), d: SD, dur: 1.6, arc: 0.4 } })], [w('e07part'), cam(CAM, 1.6)]), say('e07')],
      [cues([w('e08many'), prop({ st: onScreen('sturm', 1.1, 1.3, 0.75) })]), say('e08')],
    ] },
    // 3 · Wer macht was? Genitiv und durch (17:31): Herr Berger brings press releases; the badges flip on the screen
    { name: T.acts[2], cast: ['lena', 'adler', 'berger'], beats: [
      [...office({ clock: 1051, page: 0.25, c: CAMB }), { place: { berger: at(-5.3) } }, set({ door: { to: 1, dur: 0.6 } }), { sfx: 'creak' },
        prop({ stack: { thing: 'meldungen', on: 'berger', x: 0.3, y: 1.0, d: 0.05, s: 1.4 } }), { walk: { berger: BERGER.x } }, { wait: 1.2 }, set({ door: { to: 0, dur: 0.6 } }), { wait: 1.4 },
        prop({ stack: { on: null } }), move({ stack: { x: -1.95, y: DESK.top + 0.02, d: DESK.d + 0.02, dur: 0.6, arc: 0.2 } }), { sfx: 'pop' }, { wait: 0.4 }],
      [cam(CAM, 1.0), cues([w('e09s'), prop({ bn: paper('{n:Subjekt}', 0.6, 1.85) })], [w('e09o'), prop({ ba: paper('{a:Objekt}', 1.6, 1.85) })]), say('e09')],
      [prop({ bn: null, ba: null, vk: onScreen('vulkan', 0.5, 1.75, 0.75), vv: paper(W.vulkan, 1.65, 1.85) }),
        cues(['Ausbruch', prop({ vb: paper(W.ausbruch, 1.15, 1.35) })], ['Ausbruch', move({ vv: { x: 1.8, y: Y(1.05), dur: 0.8, arc: 0.3 } })], ['Ausbruch', move({ vb: { x: 0.85, y: Y(1.05), dur: 0.5 } })],
          ['des Vulkans', morph({ vv: { to: W.gVulkan, fx: 'flip' } })]), line('l02', { pic: 'vulkan' })],
      [prop({ vk: null, vv: null, vb: null, ki: paper(W.kinder, 1.15, 1.85), ep: onScreen('erholung', 1.1, 1.3, 0.7) }),
        cues([w('e10sich'), morph({ ki: { to: W.kinder2, fx: 'cork' } })], ['Erholung', morph({ ki: { to: W.erholung, fx: 'fold' } })]), say('e10')],
      [prop({ ki: null, ep: null, da: paper(W.daten, 1.15, 1.85), an: onScreen('analyse', 1.1, 1.3, 0.7) }), cues(['Analyse', morph({ da: { to: W.analyse, fx: 'fold' } })]), say('e11')],
      [prop({ da: null, an: null }), { turn: { adler: false } }, { trig: { adler: 'point' } }, say('e12')],
      // the lab and its vaccine: the verb folds, the object turns genitive, the doer gets durch
      [...W.labor.map((t, i) => prop({ ['lb' + i]: paper(t, rowAt(W.labor, 1.25, 0.75)[i], 1.85, { s: 0.75 }) })), prop({ im: onScreen('impfstoff', 1.15, 1.15, 0.6) }),
        cues(['Daraus wird', morph({ lb1: { to: W.test, fx: 'fold' } })], ['Daraus wird', move({ lb1: { x: 0.5, dur: 0.5 } })],
          ['des Impfstoffs', morph({ lb2: { to: W.gImpf, fx: 'flip' } })], ['des Impfstoffs', move({ lb2: { x: 1.2, dur: 0.6 } })],
          ['durch das Labor', morph({ lb0: { to: W.aLabor, fx: 'flip' } })], ['durch das Labor', move({ lb0: { x: 2.1, dur: 0.8, arc: 0.3 } })]), say('d03')],
      [prop({ lb0: null, lb1: null, lb2: null, im: null, vl: paper(W.vomLand, 1.1, 1.75, { s: 1 }) }), cues([w('e13'), morph({ vl: { to: W.durchLand, fx: 'flip' } })]), say('e13')],
      [prop({ vl: null, wb: onScreen('wohnungsbau', 0.6, 1.5, 0.8), wo: paper(W.wohnungen, 1.55, 1.9, { s: 0.65 }) }), cues(['von Wohnungen', prop({ wo: { glow: 1 } })]), say('e14')],
      [prop({ wb: null, wo: null, kr: onScreen('kritik', 0.6, 1.5, 0.8), kt: paper(W.kritik, 1.4, 1.95, { s: 0.6 }) }), cues(['an dem Plan', prop({ kt: { glow: 1 } })]), say('e15')],
      [prop({ kr: null, kt: null, wt: paper(W.warten, 0.95, 1.9, { s: 0.7 }), wp: onScreen('warten', 1.85, 1.3, 0.55) }),
        cues(['das Warten', morph({ wt: { to: W.warten2, fx: 'fold' } })], ['Sie wartet', prop({ ih: paper(W.ihr, 0.85, 1.1, { s: 0.7 }) })], ['ihr Warten', morph({ ih: { to: W.ihr2, fx: 'fold' } })]), say('e16')],
      // the portrait: it flips between the painter at work and the painter in the frame
      [prop({ wt: null, wp: null, ih: null, pt: onScreen('malerin', 1.1, 1.62, 1.1), pc: paper(W.portrait, 1.1, 1.06, { s: 0.65 }) }),
        cues(['Malerin', morph({ pt: { to: 'portraet' } })], ['gemalt', morph({ pt: { to: 'malerin' } })], ['zu sehen', morph({ pt: { to: 'portraet' } })]), say('l03')],
      // Frau Adler goes to check the press at the back (the big boards stand over the screen and her place)
      [prop({ pt: { show: false }, pc: { show: false } }), { turn: { adler: false } }, { walk: { adler: 4.5 } }, say('e17')],
    ] },
    // 4 · Adverbien und Verneinung (17:37)
    { name: T.acts[3], cast: ['lena', 'adler', 'berger'], beats: [
      [...office({ clock: 1057, page: 0.4, berger: true }), prop({ rel: { thing: 'meldungen', on: 'berger', x: 0.3, y: 1.0, d: 0.05, s: 1.1 } }), { wait: 0.4 },
        prop({ rel: { on: null } }), move({ rel: { x: -1.95, y: DESK.top + 0.02, d: DESK.d + 0.02, dur: 0.6, arc: 0.2 } }), { wait: 0.9 }, cam(CAM, 0.9)],
      [prop({ h0: paper(W.antwort[0], 0.6, 1.8), h1: paper(W.antwort[1], 1.75, 1.8) }), cues([w('e18adj'), prop({ h1: { glow: 1 } })],
        ['höfliche Antwort', morph({ h0: { to: W.antwort2[0], fx: 'fold' } })], ['höfliche Antwort', move({ h0: { x: 1.55, dur: 0.7 }, h1: { x: 0.45, y: Y(1.8), dur: 0.9, arc: 0.35 } })],
        ['höfliche Antwort', morph({ h1: { to: W.antwort2[1], fx: 'grow' } })], ['höfliche Antwort', { sfx: 'click' }]), say('e18')],
      [prop({ h0: null, h1: null, g0: paper(W.gestern, 0.55, 1.85), g1: paper(W.oft, 1.65, 1.85) }), cues(['gestrig', morph({ g0: { to: W.gestrig, fx: 'grow' } })], ['Kündigung', prop({ k1: paper(W.kuendigung, 1.1, 1.35, { s: 0.7 }) })],
        ['oft wird', morph({ g1: { to: W.haeufig, fx: 'flip' } })], ['häufigen Fragen', prop({ k2: paper(W.fragen, 1.1, 1.05, { s: 0.7 }) })]), say('e19')],
      [prop({ g0: null, g1: null, k1: null, k2: null, nz: paper(W.zustimmung, 1.5, 1.6) }), cues([w('e20room'), prop({ nn: paper(W.nicht, 0.3, 1.6) })]), say('e20')],
      [line('b01', { pic: 'abstimmung' })],
      // "nicht" tries to squeeze in front of the noun and bounces off; the red pen folds it into "fehlende"
      [move({ nn: { x: 0.95, dur: 0.35 } }), { wait: 0.35 }, { sfx: 'pop' }, move({ nn: { x: 0.2, y: Y(1.85), dur: 0.45, arc: 0.25 } }), { wait: 0.5 },
        move({ nn: { x: 0.9, y: Y(1.6), dur: 0.35 } }), { wait: 0.35 }, { sfx: 'pop' }, move({ nn: { x: 0.35, dur: 0.4, arc: 0.2 } }), { wait: 0.5 },
        ...wand(0.35, 1.6), { wait: 0.4 }, morph({ nn: { to: W.fehlende, fx: 'fold' } }), { wait: 0.9 }, move({ nn: { x: rowAt([W.fehlende, W.zustimmung], 1.1, 0.8)[0], dur: 0.4 }, nz: { x: rowAt([W.fehlende, W.zustimmung], 1.1, 0.8)[1], dur: 0.4 } }), { wait: 0.4 }, { sfx: 'click' }, ...wandBack(), { turn: { adler: true } }],
      [cues(['der Abgeordneten', prop({ ga: paper(W.gAbg, 1.1, 1.25) })]), line('l04', { pic: 'abstimmung' })],
      [prop({ nn: null, nz: null, ga: null }), say('e21')],
    ] },
    // 5 · Nebensätze und Modalverben (17:41)
    { name: T.acts[4], cast: ['lena', 'adler', 'berger'], beats: [
      [...office({ clock: 1061, page: 0.55 }), prop({ vh: onScreen('vorhang', 1.4, 1.6, 1.0), kw: paper(W.konn[0][0], 0.35, 1.85, { s: 1 }) }), cues([w('e22prep'), morph({ kw: { to: W.konn[0][1], fx: 'flip' } })]), say('e22')],
      [prop({ kw: { word: W.konn[0][0] } }),
        cues(['beim Fallen', morph({ kw: { to: W.konn[0][1], fx: 'flip' } })],
          ['Weil der Zug', morph({ vh: { to: 'zugausfall' } })], ['Weil der Zug', prop({ kw: { word: W.konn[1][0] } })], ['wegen des', morph({ kw: { to: W.konn[1][1], fx: 'flip' } })],
          ['Bevor die Saison', morph({ vh: { to: 'sonnig' } })], ['Bevor die Saison', prop({ kw: { word: W.konn[2][0] } })], ['vor Beginn', morph({ kw: { to: W.konn[2][1], fx: 'flip' } })],
          [w('e23obw'), morph({ vh: { to: 'regenschirm' } })], [w('e23obw'), prop({ kw: { word: W.konn[3][0] } })], ['trotz des Regens', morph({ kw: { to: W.konn[3][1], fx: 'flip' } })]), say('e23')],
      [prop({ vh: null, kw: null }), { place: { berger: BERGER } }, cam(CAMB, 0.8), line('b02', { pic: 'angelverbot' })],
      // the lake's sign fills the screen; a tap of the red pen and it folds into one word
      [cam(CAM, 0.8), prop({ ap: onScreen('angelverbot', 0.55, 1.55, 0.8), sg: paper(W.angeln, 1.45, 1.85, { s: 0.7 }) }), { wait: 0.6 }, ...wand(1.45, 1.85), { wait: 0.4 },
        morph({ sg: { to: W.angelverbot, fx: 'fold' } }), { wait: 1.0 }, ...wandBack(), { turn: { adler: true } }],
      [cues(['Angelverbot', prop({ sg: { glow: 1 } })]), line('d04', { pic: 'angelverbot' })],
      [prop({ sg: { glow: 0 } }), { turn: { adler: false } }, { walk: { adler: 4.5 } }, cues([w('e24'), prop({ ap: null, sg: null })]), say('e24')],
      [say('e25')],
    ] },
    // 6 · Tipps & typische Fehler (17:45; the press at the back is warming up)
    { name: T.acts[5], cast: ['lena', 'adler'], beats: [
      [...office({ clock: 1065, page: 0.7, press: 0.3 }), { face: { lena: 'happy' } }, prop({ kp: onScreen('katzerettung', 0.55, 1.55, 0.8) }),
        cues(['von der Feuerwehr', prop({ fw: paper(W.feuerwehrFalsch, 1.65, 1.85) })]), say('l05')],
      [cues([w('e26'), move({ fw: { rot: 0.08, dur: 0.12 } })], [w('e26'), move({ fw: { rot: 0, dur: 0.2 } })],
        ['durch die Feuerwehr', morph({ fw: { to: W.feuerwehrRichtig, fx: 'flip' } })], ['durch die Feuerwehr', prop({ fw: { glow: 1 } })]), say('e26')],
      [prop({ kp: null, fw: null, gp: onScreen('grillen', 0.55, 1.55, 0.8), gr: paper(W.grillen, 1.4, 1.9, { s: 0.7 }) }), cues(['nicht zu grillen', move({ gr: { rot: 0.06, dur: 0.2 } })]), say('l06')],
      [move({ gr: { rot: 0, dur: 0.2 } }), cues([w('e27'), morph({ gr: { to: W.grillen2, fx: 'cork' } })], [w('e27no'), morph({ gp: { to: 'grillverbot' } })]), say('e27')],
      [prop({ gp: null, gr: null, an: paper(W.ankunft, 1.1, 1.8) }), cues([w('e28'), morph({ an: { to: W.ankunft2, fx: 'flip' } })]), say('e28')],
      [prop({ an: null, sp: onScreen('schiff', 0.55, 1.55, 0.8), sk: paper(W.senkung, 1.6, 1.9, { s: 0.7 }) }),
        cues([w('e29'), move({ sk: { rot: 0.06, dur: 0.2 } })], ['das Sinken', morph({ sk: { to: W.sinken, fx: 'fold' } })], ['das Sinken', move({ sk: { rot: 0, dur: 0.2 } })]), say('e29')],
    ] },
    // 7 · Eselsbrücke: the noun in the middle, two places before it and two after it (in front of the screen)
    { name: T.acts[6], cast: [], beats: [
      [cam(1.08, 0.1), set({ clock: 1070, page: 0.8 }), prop(Object.fromEntries(W.slots.map((t, i) => ['sl' + i, { word: t, look: 'slot', x: [-0.75, 0.2, 1.1, 2.0, 2.92][i], y: 1.05, d: 0.35, w: [0.9, 0.9, 0.85, 0.85, 0.85][i], s: 1 }]))),
        prop({ no: { word: W.nomen, x: 1.1, y: 1.05, d: 0.36, s: 1, look: 'paper', glow: 0.6 } }),
        cues([w('e30front'), prop({ sl0: { glow: 1 }, sl1: { glow: 1 } })], [w('e30back'), prop({ sl0: { glow: 0 }, sl1: { glow: 0 }, sl3: { glow: 1 }, sl4: { glow: 1 } })]), say('e30')],
      [prop({ sl3: { glow: 0 }, sl4: { glow: 0 } }), cues([w('e31all'), { pop: ['no'] }], ...W.alt.map((t, i) => [w('e31all'), prop({ ['al' + i]: { word: t, x: [0.2, 1.4, 0.8, 2.0][i], y: 2.05, d: 0.36, s: 0.9, look: 'paper' } })]),
        ...W.alt.flatMap((_, i) => [[w('e31spot'), move({ ['al' + i]: { x: [-0.75, 0.2, 1.1, 2.0][i], y: 1.05, dur: 0.9 + i * 0.15, arc: 0.3 } })], [w('e31spot'), morph({ ['al' + i]: { to: W.neu[i], fx: i === 2 ? 'fold' : 'flip' } })]]),
        [w('e31adv'), prop({ al1: { glow: 1 } })], [w('e31pron'), prop({ al0: { glow: 1 }, al1: { glow: 0 } })], [w('e31not'), prop({ al0: { glow: 0 } })]), say('e31')],
    ] },
    // 8 · Zusammenfassung (17:59): every column fits; at six the press starts
    { name: T.acts[7], cast: ['lena', 'adler', 'berger'], beats: [
      [...office({ clock: 1078, page: 0.85, berger: true, c: CAMB + 0.4 }), set({ page: { to: 1, dur: 1.2 } }), { face: { lena: 'laugh', adler: 'smile' } }, { wait: 1.2 }],
      [{ calm: ['lena'] }, cues([w('e32d'), set({ clock: { to: 1079, dur: 0.5 } })]), say('e32')],
      [set({ clock: { to: 1080, dur: 0.6 } }), { wait: 0.6 }, set({ press: { to: 1, dur: 0.4 } }), { sfx: 'roll' }, cam(2.4, 1.4), { face: { lena: 'laugh', adler: 'laugh', berger: 'smile' } }, { trig: { lena: 'cheer' } }, { wait: 1.8 }],
    ] },
    // 9 · Bonus-Tipp: the heavy letter from the town hall (18:10)
    { name: T.acts[8], cast: ['lena', 'berger'], beats: [
      [{ place: { lena: LENA, berger: BERGER } }, { sit: { lena: true } }, cam(-0.9, 0.1), set({ clock: 1090, page: 1 }),
        prop({ lt: { thing: 'amtsbrief', on: 'berger', x: 0.32, y: 1.05, d: 0.05 } }), { wait: 0.5 }, prop({ lt: { on: null } }), move({ lt: { x: -1.05, y: 1.05, d: 0.08, dur: 0.6, arc: 0.15 } }), { wait: 0.7 },
        prop({ lt: { on: 'lena', x: 0.38, y: 1.05, d: 0.06 } }), { face: { lena: 'surprised' } }],
      // as she reads, noun after noun hangs from it like a weight; it sinks and lands on the desk
      [cues(...W.weights.flatMap((t, i) => [[['Beleuchtung', 'Nutzung', 'Einbruch', 'Dunkelheit'][i], prop({ ['wt' + i]: { word: t, on: 'lena', x: 0.38 + (i % 2 ? 0.16 : -0.16), y: 0.66 - i * 0.15, d: 0.07, s: 0.72, look: 'stone' } })],
        [['Beleuchtung', 'Nutzung', 'Einbruch', 'Dunkelheit'][i], move({ lt: { y: 1.05 - (i + 1) * 0.05, dur: 0.3 } })]]), ['untersagt', move({ lt: { y: 0.82, dur: 0.25 } })], ['untersagt', { sfx: 'pop' }]), say('l07')],
      // she unpacks it: with every verb that comes back a weight drops off; at the end it floats up, light as a feather
      [{ face: { lena: 'smile' } }, prop({ rw: { pic: 'radweg', x: -0.2, y: 2.05, d: 0.1, s: 0.75 } }),
        cues(['beleuchtet', move({ wt0: { y: -0.3, alpha: 0, dur: 0.5 } })], ['benutzen', move({ wt1: { y: -0.3, alpha: 0, dur: 0.5 } })], ['dunkel', move({ wt2: { y: -0.3, alpha: 0, dur: 0.5 } })], ['dunkel', move({ wt3: { y: -0.3, alpha: 0, dur: 0.6 } })],
          ['wird', move({ lt: { y: 1.35, dur: 1.2 } })], ['wird', prop({ lt: { bob: 0.04 } })]), say('l08')],
      [prop({ wt0: null, wt1: null, wt2: null, wt3: null }), { face: { lena: 'happy' } }, say('e33')],
    ] },
    // 10 · So übst du weiter
    { name: T.acts[9], cast: ['lena', 'adler', 'berger'], beats: [
      [...office({ clock: 1095, page: 1, berger: true, c: CAMB + 0.4 }), say('e34')],
      [cues([w('e35play'), { trig: { lena: 'wave' } }]), { face: { lena: 'laugh' } }, say('e35')],
      [{ calm: ['lena'] }],
    ] },
  ];

  // Mitspielen: the next day, 17:30, an empty column on tomorrow's page. Each item: the news item lies on the screen, too
  // wide; a right answer folds it into the noun phrase, which drops into the column with a click (the column fills);
  // a wrong one jams at the column's edge and wobbles. After the last item the press prints the page and Frau Adler
  // hands Lena the first copy. (Everything fits in about 4.2 m around the camera at 0.3.)
  const MY = 1.82, MX = 1.0;
  const jam = (id) => [move({ [id]: { x: MX + 0.35, dur: 0.25 } }), { wait: 0.25 }, ...wiggle(id, 0.07), { wait: 0.15 }, move({ [id]: { x: MX, dur: 0.3 } })];
  let filled = 0;
  const drop = (id) => { filled++; return [{ wait: 0.5 }, move({ [id]: { x: COL.x, y: COL.y1 - 0.1 - filled * 0.08, s: 0.12, alpha: 0, dur: 0.7 } }), set({ page: { to: Math.min(1, 0.1 * filled), dur: 0.7 } }), { wait: 0.7 }, { sfx: 'click' }, prop({ [id]: null })]; };
  const meld = (src) => prop({ ['m' + src]: paper(W.meld[src], MX, MY, { s: 0.7 }) });
  const fits = (src, extra = []) => [...extra, morph({ ['m' + src]: { to: W.ans[src], fx: 'fold' } }), { wait: 1.1 }, ...drop('m' + src)];
  const pic = (id, name, o = {}) => prop({ [id]: onScreen(name, 1.2, 1.25, 0.95, o) });
  // every item starts with a clean screen (an item that ended after three misses leaves its news item there)
  const clean = prop(Object.fromEntries(['pp', ...Object.keys(W.meld).map((k) => 'm' + k)].map((id) => [id, null])));
  const stage = {
    p01: { start: [clean, meld('p01')], right: fits('p01', [pic('pp', 'schiff')]), miss: { '*': jam('mp01') } },
    p02: { start: [clean, meld('p02')], right: fits('p02', [pic('pp', 'vulkan')]), miss: { '*': jam('mp02') } },
    p03: { start: [clean, meld('p03')], right: fits('p03', [pic('pp', 'katzerettung')]),
      miss: { 0: [pic('pp', 'katzeheld'), { wait: 1.6 }, ...jam('mp03')], '*': jam('mp03') } },
    p04: { start: [clean, meld('p04')], right: fits('p04', [pic('pp', 'vertrag')]), miss: { '*': jam('mp04') } },
    p05: { start: [clean, meld('p05')], right: fits('p05', [pic('pp', 'entschuldigung')]), miss: { '*': jam('mp05') } },
    p06: { start: [clean, meld('p06')], right: fits('p06', [pic('pp', 'ankommen')]), miss: { '*': jam('mp06') } },
    p07: { start: [clean, meld('p07')], right: fits('p07', [pic('pp', 'gaehnen')]),
      miss: { 1: [pic('pp', 'begeistert'), { wait: 1.6 }, ...jam('mp07')], '*': jam('mp07') } },
    p08: { start: [clean, meld('p08')], right: fits('p08', [pic('pp', 'streik')]), miss: { '*': jam('mp08') } },
    p09: { start: [clean, meld('p09')], right: fits('p09', [pic('pp', 'grillverbot')]),
      miss: { 0: [pic('pp', 'grillen'), { wait: 1.6 }, ...jam('mp09')], 2: [pic('pp', 'grillmenge'), { wait: 1.6 }, ...jam('mp09')], '*': jam('mp09') } },
    p10: { start: [clean, meld('p10')], right: fits('p10', [pic('pp', 'park')]), miss: { '*': jam('mp10') } },
  };
  const practice = T.practice.map((p) => {
    const s = stage[p.src] || {};
    return { ...p, stage: { start: s.start || [], right: s.right || [], miss: s.miss || { '*': [] } } };
  });
  const practiceStage = {
    cast: ['lena', 'adler'],
    start: [{ place: { lena: LENA, adler: ADLER } }, { sit: { lena: true } }, cam(0.1, 0.8), set({ clock: 1050, page: 0, press: 0 }), prop({ pen: pen() }), { face: { adler: 'happy' } }, say('i01')],
    parts: {},
    right: { '*': { laugh: ['lena'], say: ['ok1', 'ok2', 'ok3'], bubble: true, hold: 1.6 } },
    afterMiss: 2.0,
    end: [clean, set({ clock: { to: 1080, dur: 1.0 } }), { wait: 1.0 }, set({ press: { to: 1, dur: 0.4 } }), { sfx: 'roll' }, cam(2.6, 1.4), { wait: 1.6 },
      prop({ np: { thing: 'zeitung', x: PRESS.out.x - 0.2, y: PRESS.out.y + 0.1, d: PRESS.d + 0.05, s: 1.2 } }), { sfx: 'pop' }, move({ np: { x: 0.3, y: 1.1, d: 0.06, dur: 1.4, arc: 0.5 } }), cam(0.1, 1.4), { wait: 1.4 },
      prop({ np: { on: 'lena', x: 0.32, y: 0.95, d: 0.06 } }), set({ press: { to: 0, dur: 0.8 } }),
      { face: { lena: 'laugh', adler: 'laugh' } }, { trig: { lena: 'cheer' } }, say('fin')],
  };
  return { acts, practice, practiceStage };
}

// the compiler's staging (tools/scene-compile.mjs): the newsroom
export const STAGING = {
  set: 'redaktion', cast: ['lena', 'adler', 'berger'], cases: false, camStart: CAM,
  setStart: { clock: 1040, page: 0, press: 0, door: 0 },
  filmStart: [{ place: { lena: LENA, adler: ADLER } }, { sit: { lena: true } }, { prop: { pen: { thing: 'rotstift', on: 'adler', ...HAND, s: 1.7 } } }],
};

// the lines of a version's script (.local/films-b2c1/<lang>/k482.md): "e01 ERZÄHLER: …", "l01 LENA: … ‖ en: …" and the
// reactions at the end of the Mitspielen items ("→ r01 ADLER: …"); `‖ <lang>: …` is a character line's subtitle
const WHO = { 'ERZÄHLER': null, NARRATOR: null, LENA: 'lena', ADLER: 'adler', BERGER: 'berger' };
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
