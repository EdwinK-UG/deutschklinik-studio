// One shared blocking and practice stage for both Chapter 37 films.
const CAST = ['opa', 'adler'];
const CAMERA = -2.2;
const PHOTO = { x: -1.02, y: 1.48, d: 0.16 };
const BENCH = {
  opa: { x: -3.72, d: -0.32, left: false, show: true },
  adler: { x: -3.08, d: -0.32, left: true, show: true },
};

const say = (id) => ({ say: id });
const prop = (value) => ({ prop: value });
const move = (value) => ({ move: value });
const wait = (seconds) => ({ wait: seconds });
const sound = (sfx) => ({ sfx });
function cue(...groups) {
  return { cues: groups.map(([word, ...steps]) => {
    // The narration word starts the group. Relative offsets sequence its moves without holding up the voice.
    let offset = 0;
    const sequence = [];
    for (const step of steps.flat()) {
      if (step.wait != null) offset += step.wait;
      else sequence.push([offset, step]);
    }
    return [word, sequence.length === 1 && sequence[0][0] === 0 ? sequence[0][1] : { cues: sequence }];
  }) };
}
const photo = (pic, tone = 'sepia', over = {}) => ({ pic, tone, ...PHOTO, s: 1.45, ...over });
const tile = (word, x, y, over = {}) => ({ word, x, y, d: 0.22, s: 0.88, look: 'wood', rot: 0, ...over });
const matt = (thing, on, x, y, s) => ({ thing, on, x, y, s, d: 0.03 });
const clear = (...ids) => prop(Object.fromEntries(ids.map((id) => [id, null])));
const switchPhoto = (to) => ({ morph: { memory: { to, fx: 'flip' } } });
const showPhoto = (name, tone, over) => prop({ memory: photo(name, tone, over) });
const openPhoto = (name, tone) => [
  showPhoto(name, tone, { x: -3.60, y: 0.67, s: 0.24, d: 0.23 }),
  move({ memory: { ...PHOTO, s: 1.48, dur: 0.8, arc: 0.25 } }),
];
const beat = (id, ...steps) => [...steps.flat(), say(id)];
const setup = () => [
  { place: BENCH }, { sit: { opa: true, adler: true } },
  prop({ notepad: matt('notizbuch', 'adler', 0.14, 0.58, 0.82),
    box: matt('fotoschachtel', 'opa', 0.12, 0.51, 0.92) }),
];

function replaceAuxiliary() {
  const rowHeight = 1.78;
  return [
    prop({ helper: tile('{e:bin}', -2.64, rowHeight), modal: tile('{e:wollen}', -0.69, rowHeight, { glow: 1 }),
      main: tile('bleiben', -1.68, rowHeight) }),
    move({ helper: { y: 2.07, dur: 0.46, arc: 0.10 }, modal: { rot: -0.13, dur: 0.46 } }),
    wait(0.49), sound('slip'),
    move({ helper: { x: -2.29, y: 1.42, rot: 0.5, alpha: 0, dur: 0.48 }, modal: { rot: 0, dur: 0.46 } }),
    wait(0.51), prop({ helper: tile('{v:habe}', -2.25, 1.40, { alpha: 0 }) }),
    move({ helper: { x: -2.64, y: rowHeight, alpha: 1, dur: 0.48, arc: 0.12 } }), sound('click'),
  ];
}

function substituteModal() {
  return [
    move({ outgoing: { x: -1.95, y: 0.95, alpha: 0, rot: -0.22, dur: 0.65, arc: 0.13 } }),
    wait(0.67), prop({ incoming: tile('{e:müssen}', -0.48, 0.98, { glow: 1, alpha: 0 }) }),
    move({ incoming: { x: -0.85, y: 1.38, alpha: 1, dur: 0.64, arc: 0.18 } }), sound('click'),
  ];
}

function dropDots() {
  return [
    prop({ modalOne: tile('gekonnt', -1.72, 1.48), modalTwo: tile('gemusst', -0.65, 1.48),
      modalThree: tile('gedurft', -1.15, 0.98), seeds: { thing: 'umlautpunkte', x: -1.15, y: 1.17, d: 0.25, s: 1.65 } }),
    move({ seeds: { x: -0.36, y: 0.36, rot: 4.8, alpha: 0.4, dur: 0.9, arc: 0.26 } }),
    wait(0.95), clear('seeds'),
    prop({ seeds: { thing: 'umlautpunkte', x: -1.70, y: 1.67, d: 0.25, s: 1.65 },
      moreSeeds: { thing: 'umlautpunkte', x: -0.67, y: 1.67, d: 0.25, s: 1.65 } }),
    move({ seeds: { x: -1.81, y: 0.62, rot: -4.4, alpha: 0.6, dur: 0.88, arc: 0.25 },
      moreSeeds: { x: -0.29, y: 0.45, rot: 5, alpha: 0.4, dur: 0.98, arc: 0.31 } }),
    wait(1), clear('seeds', 'moreSeeds'), sound('tick'),
  ];
}

const GARLAND = [
  ['archiveA', 'fotowerktag', -3.50, 2.06, -0.16],
  ['archiveB', 'fotobackstube', -2.64, 1.92, -0.08],
  ['archiveC', 'fototorwart', -1.78, 1.92, 0.08],
  ['archiveD', 'fototanz', -0.92, 2.06, 0.16],
];

function garland() {
  return [
    prop({ line: { thing: 'fotoschnur', x: -2.2, y: 2.14, d: 0.04 },
      ...Object.fromEntries(GARLAND.map(([id, name]) => [id, photo(name, null, { x: -2.36, y: 0.72, s: 0.22, alpha: 0 })])) }),
    move(Object.fromEntries(GARLAND.map(([id, , x, y, rot]) => [id, { x, y, rot, s: 0.58, alpha: 1, dur: 1.14, arc: 0.37 }]))),
  ];
}

const orderMemories = [
  'fotobackstube', 'fotoenglisch', 'fotosonntag', 'fototanz', 'fototorwart',
  'fotorezept', 'fotokunden', 'fotofernsehen', 'fotowerktag', 'fotosonntag',
];

function practiceStage(T) {
  const practice = T.practice.map((item, i) => {
    const name = orderMemories[i], original = photo(name, 'gray', { s: 1.28 });
    const isDance = item.src === 'p04';
    const miss = [
      sound('slip'),
      move({ memory: { rot: -0.16, dur: 0.18 } }), wait(0.19),
      move({ memory: { rot: 0.13, dur: 0.19 } }), wait(0.20),
      move({ memory: { rot: 0, dur: 0.19 } }), wait(0.20),
      ...(isDance ? [
        showPhoto('fototuer', 'gray', { s: 1.28 }),
        prop({ missWord: tile('{e:bin}', -1.19, 0.64), gate: tile('{e:wollen}', -0.49, 0.64, { glow: 1 }) }),
        move({ missWord: { x: -1.47, y: 1.57, rot: -0.58, alpha: 0.65, dur: 0.58, arc: 0.25 } }), wait(0.68),
        clear('missWord', 'gate'),
      ] : []),
      prop({ memory: original }),
    ];
    return { ...item, stage: {
      start: [clear('memory'), prop({ memory: original, gap: tile('?', -1.01, 0.59, { look: 'slot', w: 0.41 }) })],
      right: [clear('memory', 'gap'), showPhoto(isDance ? 'fototanzschluss' : name, null, { s: 1.28 }), sound('click'),
        move({ memory: { y: 1.63, s: 1.47, dur: 0.5 } }), wait(1)],
      miss: { '*': miss },
    } };
  });
  return {
    practice,
    practiceStage: { cast: CAST, start: [...setup(), { cam: [CAMERA, 1, 0.01] }, say('i01')],
      ask: { who: 'opa', frame: false },
      right: { '*': { laugh: CAST, say: ['ok1', 'ok2', 'ok3'], hold: 0.8 } },
      miss: { '*': { who: 'opa', say: [] } }, afterMiss: 1.4,
      end: [clear('memory', 'gap'), ...garland(), wait(1.2), { trig: { opa: 'wave', adler: 'wave' } }, say('fin')],
    },
  };
}

export function film(T) {
  const c = T.cue;
  const act = (i, first, ...rest) => ({ name: T.acts[i], cast: CAST, beats: [[...setup(), ...first], ...rest] });
  const acts = [
    act(0,
      beat('e01', prop({ recorder: matt('aufnahmegeraet', 'adler', -0.12, 0.55, 0.78) })),
      beat('d01', { turn: { adler: true, opa: false } }),
      beat('o01', openPhoto('fotowerktag'), sound('tick')),
      beat('d02', { face: { adler: 'surprised' } }),
      beat('o02', switchPhoto('fotosonntag')),
      beat('e02'), beat('e03', clear('memory')), beat('e04')),
    act(1,
      beat('e05', showPhoto('fotowerktag', 'sepia', { y: 1.04, s: 1.26 })),
      beat('e06'),
      beat('e07', showPhoto('fotospielfeld', 'sepia', { y: 1.40 }),
        prop({ outgoing: tile('{e:gemusst}', -0.85, 1.38) }), cue([c.replacement, substituteModal()])),
      beat('o03', clear('outgoing', 'incoming'), openPhoto('fototorwart'), wait(0.83),
        prop({ year: tile('1968', -1.02, 0.75, { look: 'paper' }) })),
      beat('d03', switchPhoto('fotoparade')),
      beat('o04', switchPhoto('fotoendspiel')),
      beat('e08', clear('year'), move({ memory: { y: 1.04, s: 1.26, dur: 0.45 } }), cue([c.shop, switchPhoto('fotokunden')])),
      beat('e09', cue([c.modal, move({ memory: { y: 1.52, dur: 0.4 } })]))),
    act(2,
      beat('o05', openPhoto('fototanz')),
      beat('e10', move({ memory: { y: 1.04, s: 1.26, dur: 0.45 } })),
      beat('e11', clear('memory'), cue([c.helper, replaceAuxiliary()])),
      beat('d04', clear('helper', 'main', 'modal'), { turn: { adler: true } }),
      beat('o06', prop({ cake: { thing: 'kuchen', x: -1.03, y: 0.86, d: 0.20, s: 1.30 } }),
        cue(['Damals', clear('cake'), showPhoto('fotoreise', 'sepia')])),
      beat('e12')),
    act(3,
      beat('e13', showPhoto('fotosonntag')),
      beat('d05', switchPhoto('fototanz')),
      beat('o07', { face: { opa: 'smile' } }),
      beat('e14', clear('memory'), cue([c.dots, dropDots()])),
      beat('o08', clear('modalOne', 'modalTwo', 'modalThree'), openPhoto('fototanzschluss'), cue(['heute', switchPhoto('fotohut'), wait(0.65), prop({ memory: { tone: null } })])),
      beat('e15', cue(['gesehen', showPhoto('fotofernsehen')],
        ['gehört', showPhoto('fotoband')], ['gelassen', showPhoto('fotohut', null)]))),
    act(4,
      beat('d06', prop({ notepad: null, laptop: matt('laptop', 'adler', 0.13, 0.54, 0.79) }),
        showPhoto('fotowerktag'), cue(['Sonntag', switchPhoto('fotosonntag')])),
      beat('e16', cue([c.notes, clear('memory'), prop({ press: { thing: 'zeitung', x: -1.09, y: 1.12, d: 0.20, s: 1.55 } })])),
      beat('o09', { face: { opa: 'surprised' } }),
      beat('e17', clear('press'), showPhoto('fotosueden', null)),
      beat('e18', clear('memory'), cue([c.clause, prop({ clauseVerb: tile('{v:habe}', -0.42, 1.18, { alpha: 0 }),
        clauseTail: tile('{t:aufstehen} {e:müssen}', -1.19, 0.82) }),
      move({ clauseVerb: { x: -2.68, y: 0.82, dur: 0.8, arc: 0.34, alpha: 1 } }), sound('click')]))),
    act(5,
      beat('d07', showPhoto('fototanz')),
      beat('o10', clear('memory'), prop({ outgoing: tile('{e:gemusst}', -0.85, 1.38) }),
        substituteModal(), wait(0.72), clear('outgoing', 'incoming'), replaceAuxiliary(), wait(0.55)),
      beat('e19', clear('helper', 'main', 'modal')),
      beat('e20', showPhoto('fotobackstube'))),
    act(6,
      beat('e21', showPhoto('fotospielfeld'), cue([c.dayOff,
        prop({ ge: tile('ge', -1.10, 0.84), tea: { thing: 'tasse', x: -0.78, y: 0.73, d: 0.23, s: 0.63 },
          main: tile('aufstehen', -1.94, 1.61), modal: tile('{e:müssen}', -0.75, 1.61, { glow: 1 }) }),
        move({ ge: { y: 0.68, dur: 0.40, arc: 0.17 } }), sound('click')]))),
    act(7,
      beat('e22', showPhoto('fotobackstube', null, { s: 0.86, y: 1.13, x: -0.66, rot: 0.12 }),
        prop({ color: photo('fototorwart', null, { s: 0.81, x: -1.43, y: 0.92, rot: -0.18 }) }),
        { face: { opa: 'happy', adler: 'smile' } })),
    act(8,
      beat('o11', openPhoto('fotoelfmeter'), { face: { opa: 'surprised' } }),
      beat('e23', { face: { opa: 'sad' } })),
    act(9,
      beat('e24', showPhoto('fotobus', null)),
      beat('e25', clear('memory'), { trig: { opa: 'point' } }, showPhoto('fotovorrat', 'gray'))),
  ];
  return { acts, ...practiceStage(T) };
}

export const STAGING = { set: 'dorf', cast: CAST, cases: false, camStart: CAMERA, filmStart: setup() };
