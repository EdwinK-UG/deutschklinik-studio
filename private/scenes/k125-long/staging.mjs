/* k125 · Shared staging for Lena's broken-cup investigation. */
import { SPOTS, STATE } from '../../../grammatik/buehne/sets/lena-kueche.js';

const place = (x, d = 0.94, left = false) => ({ x, d, left, show: true });
const say = (id) => ({ say: id });
const prop = (items) => ({ prop: items });
const move = (items) => ({ move: items });
const set = (items) => ({ set: items });
const sound = (name) => ({ sfx: name });
const wait = (seconds) => ({ wait: seconds });
const cut = (x = 0) => ({ cam: [x, 1, 0.01] });
const when = (...entries) => ({ cues: entries.flatMap(([cue, ...steps]) => steps.map((step) => [cue, step])) });
const change = (id, to) => ({ morph: { [id]: { to, fx: 'flip' } } });
const item = (name, x, y = 0, d = 0, s = 1, extra = {}) => ({ thing: name, x, y, d, s, ...extra });
const picture = (name, x = 0, y = 0.55, s = 0.77, extra = {}) => ({ pic: name, x, y, s, ...extra });
const word = (text, x, y = 0.63, extra = {}) => ({ word: text, x, y, s: 0.8, look: 'paper', ...extra });
const actors = ['lena', 'opa'];
const positions = { lena: place(-1.30), opa: place(1.30, 0.94, true) };
const floorCup = item('tassenscherben', -0.16, 0, 0.79, 1.52);
const tableCup = item('detektivtasse', 0.22, SPOTS.tabletop, SPOTS.tableDepth, 1.26);
const catSill = item('mimikatz', SPOTS.window - 0.11, SPOTS.windowSill + 0.012, 0, 0.87);
const catTable = item('mimikatz', -0.74, SPOTS.tabletop, SPOTS.tableDepth, catSill.s);
const catJump = move({ mimi: { x: catTable.x, y: catTable.y, d: catTable.d, arc: 0.20, dur: 0.68 } });
const catFloor = item('mimikatz', 0.58, 0, 0.66, 0.92, { flip: true });
const catShadow = item('mimischatten', catFloor.x - 0.025, catFloor.y, catFloor.d - 0.003, catFloor.s);
const coffee = item('tasse', -0.12, SPOTS.tabletop, SPOTS.tableDepth, 1.03);
const lens = { thing: 'lupe', on: 'lena', x: -0.33, y: 0.67, d: 0.01, s: 0.37, rot: -1.38 };
const sideClue = item('mimifoto', 1.78, 1.5, -0.77, 1.04);
const evidenceCup = item('tassenfoto', 0.35, 1.46, -0.10, 0.92, { rot: 0.05 });
const openCase = (clues = 0, props = {}) => [
  { place: positions }, { sit: { lena: false, opa: false } }, { calm: actors }, cut(),
  set({ ...STATE, clues }), prop({ cup: floorCup, mimi: catSill, catShadow: props.mimi === catFloor ? catShadow : null, ...props }),
];
const hand = item('habenhand', 0.43, 1.40, 0.02, 1.35, { alpha: 0 });
const bag = item('akkusativpaket', 0.43, 0.68, 0.02, 1.38);
const showObject = (label = '{a:die Tasse}', drop = 0) => [
  prop({ parcel: { ...bag, y: bag.y - drop }, hand: { ...hand, y: hand.y - drop },
    object: word(label, 0.43, 0.52 - drop), auxLabel: word('{v:haben}', 0.43, 1.39 - drop, { alpha: 0 }) }),
  move({ hand: { y: 1.08 - drop, alpha: 1, dur: 0.62 }, auxLabel: { y: 1.42 - drop, alpha: 1, dur: 0.62 } }), sound('click'),
];
const liftedObject = () => move({ hand: { y: 1.39, dur: 0.8 }, parcel: { y: 0.98, dur: 0.8 }, object: { y: 0.82, dur: 0.8 } });
const fallFromTable = (id = 'whole') => move({
  [id]: { x: floorCup.x, y: floorCup.y, d: floorCup.d, rot: -1.32, dur: 0.46 },
});
const breakOnFloor = [prop({ whole: null, cup: floorCup }), sound('plopp')];

function practiceFilm(items) {
  const photo = item('tassenfoto', SPOTS.board + 0.82, 1.58, 0.004, 0.80);
  const photoPinY = photo.y + 0.416 * photo.s;
  const start = [...openCase(0, { mimi: catFloor, lens, photo }), say('i01')];
  const clearNotes = Object.fromEntries(items.flatMap(({ src }) => [[src, null], [src + 'thread', null]]));
  return {
    practice: items.map((entry, i) => {
      const special = entry.src === 'p05';
      const card = item('hinweiskarte', SPOTS.board - 0.88 + i % 5 * 0.33, i < 5 ? 1.85 : 1.47, 0.003, 0.88);
      const pinY = card.y + 0.235 * card.s;
      const dx = photo.x - card.x, dy = pinY - photoPinY;
      const thread = item('indizfaden', card.x, pinY, 0, Math.hypot(dx, dy), { rot: Math.atan2(dy, dx) });
      return {
        ...entry,
        stage: {
          start: [cut(), set({ thread: 0 }), prop({ bicycle: null, rider: null, hands: null, evidence: null })],
          right: [
            ...(special ? [
              prop({ bicycle: item('fahrrad', -0.53, 0, 1.02, 0.89) }),
              { place: { opa: place(-0.60, 1.02) } }, { sit: { opa: true } }, wait(0.5),
              { ride: { opa: 'bicycle' } }, move({ bicycle: { x: 0.76, dur: 1.30 } }), sound('tick'),
              wait(1.35), { ride: { opa: null } }, { sit: { opa: false } }, wait(0.58),
              prop({ bicycle: null }), { place: { opa: positions.opa } },
            ] : []),
            prop({ [entry.src + 'thread']: thread, [entry.src]: card }), sound('click'), wait(0.55),
          ],
          miss: { '*': [
            set({ thread: 1 }), sound('slip'),
            ...(special ? [
              prop({ bicycle: item('fahrrad', -0.19, 0, 0.32, 0.64), hands: item('habenhand', -0.19, 1.14, 0.31, 1.3) }),
              move({ hands: { y: 0.74, dur: 0.4 } }), wait(0.42),
              move({ bicycle: { x: 1.48, y: 0.46, alpha: 0, dur: 0.9 }, hands: { x: 1.48, y: 1.20, alpha: 0, dur: 0.9 } }),
              { face: { opa: 'surprised' } }, wait(0.95), prop({ bicycle: null, hands: null }), { calm: ['opa'] },
            ] : [wait(0.40)]),
            set({ thread: 0 }),
          ] },
        },
      };
    }),
    practiceStage: {
      cast: actors, start, ask: { who: 'lena' }, right: { '*': { laugh: [], say: ['ok1', 'ok2', 'ok3'], hold: 0.5 } },
      miss: { '*': { who: 'lena', say: [] } }, afterMiss: 1.3,
      end: [
        prop(clearNotes), set({ clues: 1 }), sound('right'),
        prop({ photo: sideClue, mimi: catFloor, hat: item('detektivhut', catFloor.x - 0.185, 0.333, catFloor.d + 0.01, 0.44),
          present: { thing: 'detektivtasse', on: 'opa', x: -0.09, y: 0.65, d: 0.02, s: 1.21 },
          cup: null, lens: null }), { trig: { lena: 'cheer' } }, say('fin'),
      ],
    },
  };
}

export function film(acts, practice, en) {
  const t = (de, english) => en ? english : de;
  const scenes = [
    [
      [...openCase(0), { place: { ...positions, opa: place(1.72, 0.94, true) } },
        when([t('Opa Sepp', 'Opa Sepp'), { walk: { opa: 1.30 } }]), say('e01')],
      [{ face: { lena: 'surprised' } }, { trig: { lena: 'point' } }, say('l01')],
      [say('o01')],
      [prop({ lens }), { calm: ['lena'] }, say('l02')],
      [prop({ proof: evidenceCup }), set({ clues: 0.1 }), sound('click'), say('e02')],
      [say('e03')],
      [prop({ question: word('?', 0.18, 0.81, { glow: 0.7 }) }), say('e04')],
    ],
    [
      [...openCase(0.1, { lens, proof: evidenceCup }),
        prop({ auxiliary: word('{v:hat}', -0.62), participle: word('{t:geschlafen}', 0.57) }),
        when(['Plusquamperfekt', change('auxiliary', '{v:hatte}')]), say('e05')],
      [prop({ auxiliary: { word: '{v:bin}' }, participle: { word: '{t:gelandet}' } }),
        when(['du bist', change('auxiliary', '{v:bist}')],
        ['wir waren', change('auxiliary', '{v:waren}')],
        [t('Plusquamperfekt', 'Plusquamperfekt'), prop({ auxiliary: { word: '{v:ist}' } }), change('auxiliary', '{v:war}'), sound('click')]), say('e06')],
      [prop({ auxiliary: null, participle: null, front: word('Opa', -0.99, 0.30), verb: word('{v:ist}', -0.40, 0.30),
        middle: word('gestern', 0.18, 0.30), end: word('{t:eingeschlafen}', 0.94, 0.30) }),
        when([t('gestern', 'comes first'), move({ front: { x: 0.18, arc: 0.18, dur: 0.65 }, middle: { x: -0.99, dur: 0.65 } }), sound('click')]), say('e07')],
    ],
    [
      [...openCase(0.2, { lens, proof: evidenceCup }),
        prop({ question: word('sein oder haben?', 0, 0.59) }), say('e08')],
      [prop({ question: null }),
        when([t('Bewegung', 'movement'), set({ night: { to: 1, dur: 0.65 }, clock: { to: 0.48, dur: 1.1 } }),
          prop({ cup: null, whole: tableCup })],
          [t('verlässt', 'leaves'), catJump, sound('tick')]),
        say('e09')],
      [prop({ clip: picture('opawach', -0.30, 0.60, 0.85), whole: tableCup, cup: null }),
        when([t('im Schlaf', 'then asleep'), change('clip', 'opaschlaeft')],
          [t('erst ganz', 'first whole'), prop({ clip: null }), fallFromTable()],
          [t('dann kaputt', 'then broken'), ...breakOnFloor]), say('e10')],
      [prop({ clip: null, event: word('✦', 0.13, 0.77, { alpha: 0, glow: 0.8 }) }),
        when(['passiert', move({ event: { alpha: 1, y: 0.93, dur: 0.38 } }), sound('pop')]), say('e11')],
      [prop({ event: null }), set({ night: 0, clock: 1 }), say('o02')],
      [prop({ clip: picture('opaschlaeft', -0.29, 0.59, 0.76) }), say('e12')],
      [prop({ clip: null }),
        when([t('Akkusativobjekt', 'Akkusativ object'), ...showObject()],
          ['Wer hat', liftedObject()],
          ['geschlafen', prop({ hand: null, auxLabel: null, object: null, parcel: null, clip: picture('opaschlaeft', 0.16, 0.59, 0.76) })]),
        say('e13')],
      [prop({ clip: null, lens: null, mimi: item('mimischwanz', -1.77, 0.72, 0, 0.94) }),
        { place: { lena: place(-1.30, 0.94, true) } },
        { trig: { lena: 'point' } }, say('l03')],
      [prop({ clip: picture('vorhang', 0.08, 0.54, 0.69) }), say('e14')],
    ],
    [
      [...openCase(0.3, { cup: null, whole: tableCup, mimi: catTable, lens }),
        when(['Die Tasse ist', fallFromTable()],
          [t('Wechsel', 'change'), ...breakOnFloor],
          ['Wer hat', prop({ whole: tableCup, cup: null }), move({ mimi: { x: tableCup.x - 0.23, dur: 0.48 } })],
          ['zerbrochen?', fallFromTable()],
          [t('Jetzt ist', 'Now the cup'), ...breakOnFloor, ...showObject('{a:die Tasse}', 0.39)],
          ['schmelzen', prop({ parcel: null, hand: null, auxLabel: null, object: null,
            butter: item('butterstueck', -0.24, SPOTS.tabletop, SPOTS.tableDepth, 1.03),
            melted: item('butterpfuetze', -0.24, SPOTS.tabletop, SPOTS.tableDepth, 1.03, { alpha: 0 }) }),
            move({ butter: { alpha: 0, dur: 0.75 }, melted: { alpha: 1, dur: 0.75 } })],
          ['fliegen', prop({ butter: null, melted: null, plane: item('detektivflugzeug', -0.56, 0.63, 0, 1.03) }),
            move({ plane: { x: 0.62, y: 1.04, arc: 0.11, dur: 0.60 } })],
          ['ziehen', prop({ plane: null, clip: picture('vorhang', 0.27, 0.58, 0.64) })]), say('e15')],
      [prop({ clip: null, bike: item('fahrrad', 0.06, 0, 0.22, 0.63) }), say('o03')],
      [when([t('fest zum Verb', 'glued to the verb'), prop({ form: word('Rad fahren', 0.18, 0.78), handle: { ...hand, x: 0.40 } }),
          move({ handle: { alpha: 1, y: 1.06, dur: 0.55 } })],
        ['Keller', prop({ form: null, handle: null, bike: null }), ...showObject('{a:das Rad}')]), say('e16')],
    ],
    [
      [...openCase(0.4, { cup: null, tableCoffee: coffee, mimi: catFloor }),
        { sit: { opa: true } }, { tint: { tone: 'sepia', to: 0.25, dur: 0.6 } }, prop({ memory: picture('frueher', 0.02, 0.71) }),
        when(['Kakao', prop({ memory: picture('kaffee', 0.02, 0.71) })],
          ['flog', prop({ memory: null, flashcup: tableCup }), move({ flashcup: { x: 0.46, y: 0.07, rot: 1.24, dur: 0.62 } }), sound('plopp')]), say('o04')],
      [prop({ flashcup: null, memory: picture('frueher', 0.02, 0.60, 0.68) }), say('e17')],
      [prop({ memory: null }), { tint: { tone: null, to: 0, dur: 0.5 } }, say('e18')],
      [prop({ form: word('bringen', 0.06, 0.58, { glow: 0.4 }) }),
        when([t('ändert den Vokal', 'changes the vowel'), change('form', 'brach')],
          [t('hängt aber te an', 'adds te'), change('form', 'brach{e:te}'), sound('click')]), say('e19')],
      [prop({ form: null, stone: picture('park', 0.06, 0.60, 0.66) }), say('e20')],
    ],
    [
      [...openCase(0.6, { lens, mimi: catFloor }), { trig: { lena: 'point' } }, say('l04')],
      [when([t('Akkusativobjekt', 'Akkusativ object'), ...showObject()]), say('e21')],
      [prop({ hand: null, parcel: null, object: null, auxLabel: null }), { face: { opa: 'surprised' } }, say('o05')],
      [prop({ clip: picture('aufstehen', 0.04, 0.56, 0.65) }), { calm: ['opa'] }, say('e22')],
    ],
    [
      [...openCase(0.7, { mimi: catFloor }),
        when([t('Anfassen', 'grab'), ...showObject()],
          [t('greift die Hand', 'the hand grabs'), liftedObject()],
          [t('Weg', 'movement'), prop({ hand: null, parcel: null, auxLabel: null, object: null,
            way: word('→', -0.64, 0.73, { glow: 0.7 }), shift: word('↻', 0, 0.73, { glow: 0.7 }), event: word('✦', 0.64, 0.73, { glow: 0.7 }) })]),
        say('e23')],
    ],
    [
      [...openCase(0.9, { lens, mimi: item('mimikatz', 1.29, 0.54, 0.97, 0.68, { flip: true }), photo: sideClue }),
        { sit: { opa: true } }, { trig: { lena: 'point' } }, sound('click'), say('e24')],
    ],
    [
      [...openCase(0.9, { mimi: catFloor, photo: sideClue }),
        prop({ alpine: item('alpenblick', -0.08, 0.36, 0.27, 1.03) }), say('e25')],
      [prop({ phone: { thing: 'handy', on: 'opa', x: 0.17, y: 0.82, d: 0.01, s: 0.82 } }), say('o06'), prop({ phone: null })],
    ],
    [
      [...openCase(0.9, { lens, mimi: catFloor, photo: sideClue }), say('e26')],
      [set({ clues: 0, clock: 0 }), prop({ photo: null, cup: null }), { trig: { lena: 'wave' } }, say('e27')],
    ],
  ];
  if (acts.length !== scenes.length) throw new Error('The scripts and staging have different numbers of acts');
  for (const [i, beats] of scenes.entries()) {
    const ids = beats.flat().filter((step) => step.say).map((step) => step.say);
    if (ids.join() !== acts[i].ids.join()) throw new Error('Script line order differs in act ' + (i + 1));
  }
  return { acts: scenes.map((beats, i) => ({ name: acts[i].name, cast: actors, beats })), ...practiceFilm(practice) };
}

export const STAGING = { set: 'lenaKueche', cast: actors, camStart: 0, setStart: STATE, filmStart: openCase() };
