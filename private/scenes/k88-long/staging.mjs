// k88 · Der Leihladen. Shared staging for German and English.
const at = (x, d = 0, left = false) => ({ x, d, left, show: true });
const say = (id) => ({ say: id });
const line = (id, o = {}) => ({ line: { id, ...o } });
const prop = (o) => ({ prop: o });
const rail = (id, word, x, o = {}) => prop({ [id]: { word, x, y: 1.06, d: -.18, s: .72, look: 'wood', ...o } });
const POS = { anton: at(.4, -.6), opa: at(-1.4), max: at(-.9, .1), huber: at(-2.6, -1.4), lena: at(-1.3), berger: at(-.8), adler: at(-.3) };
const clearWords = () => prop(Object.fromEntries(['n1','n2','n3','p1','p2','time','place','bad1','bad2','abc1','abc2','abc3','abc4','gift','plaster','goggles','subject','verb','tail'].map(id => [id,null])));
const clean = (cast, set = {}) => [{ place: Object.fromEntries(cast.map((p) => [p, POS[p]])) }, { cam: [0, 1, 1] }, { set: { win: 0, sign: '', signPic: null, signGlow: 0, sweep: null, ...set } }, clearWords(), prop({ counter: { thing: 'theke', x: 0, y: 0, d: -.2 }, shelf: { thing: 'leihregal', x: 2.25, y: 0, d: -.55 }, magnet: { thing: 'magnet', x: -1.25, y: 1.08, d: -.17 }, drill: { thing: 'bohrer', x: 2.1, y: 1.4, d: -.5 }, ladder: { thing: 'leiter', x: 2.8, y: 0, d: -.5 }, tent: { thing: 'zelt', x: 2.4, y: .8, d: -.5 }, mower: { thing: 'rasenmaeher', x: 3.2, y: 0, d: -.5 } })];
const A = [
  ['Der Leihladen', ['e01','o01','a01','o02','a02','e02','e03','e04'], ['anton','opa']],
  ['Zwei Nomen: Dativ vor Akkusativ', ['e05','e06','o03','e07'], ['anton','opa','max']],
  ['Pronomen gewinnt', ['e08','e09','a03'], ['anton','opa']],
  ['Zwei Pronomen: Akkusativ vor Dativ', ['e10','e11','o04','a04','e12','e13'], ['anton','opa']],
  ['Pronomen nach links', ['e14','o05','e15','a05','e16'], ['anton','opa']],
  ['Mehr im Satz und unbestimmte Dinge', ['o06','e17','o07','a06','e18'], ['anton','opa']],
  ['Tipps & typische Fehler', ['o08','e19','o09','e20','e21','o10','e22'], ['anton','opa','huber']],
  ['Eselsbrücke', ['e23'], ['anton','opa','max']],
  ['Zusammenfassung', ['o11','e24'], ['anton','opa','max']],
  ['Bonus-Tipp', ['a07','e25'], ['anton','opa','max']],
  ['So übst du weiter', ['e26','e27'], ['anton','opa','lena','berger','adler']],
];
const special = {
  o01: [rail('verb', '{v:leihst}', -1.1), rail('subject', 'du', -.7), rail('n1', '{d:meinem Enkel}', .4), rail('n2', '{a:deine Bohrmaschine}', 2), { move: { n1: { x: -.2, dur: 1.2 }, n2: { x: 1.15, dur: 1.2 } } }],
  a01: [{ morph: { verb: { to: '{v:leihe}', fx: 'flip' }, subject: { to: 'ich', fx: 'flip' } } }],
  e05: [rail('subject', 'Anton', -1.15), rail('n1', '{v:leiht}', -.75), rail('n2', '{d:dem Enkel}', .1), rail('n3', '{a:die Bohrmaschine}', 1.25), { move: { drill: { x: .7, y: 1.12, d: -.18, dur: 1.2, arc: .25 } } }, { dim: .2 }],
  o03: [prop({ drill: { on: 'max', x: .3, y: 1, d: .02 } }), { dim: 0 }],
  e08: [rail('p1', '{d:dem Enkel}', .2), rail('p2', '{a:die Bohrmaschine}', 1.15)],
  a03: [prop({ goggles: { thing: 'schutzbrille', x: 2.1, y: 1.55, d: -.48 } })],
  e10: [rail('p1', '{a:die Bohrmaschine}', .4), rail('p2', '{d:dem Enkel}', 1.15)],
  e14: [rail('verb', '{v:bringt}', -.9), rail('subject', '{n:Opa}', -.55), rail('time', 'Am Montag', 1.1), rail('p1', '{a:sie}', -.15, { look: 'stone' }), rail('p2', '{d:ihm}', .45, { look: 'stone' }), rail('tail', '{t:zurück}', 1.5), { move: { time: { x: -.4, dur: 1.2 } } }, { wait: 1.2 }, { sfx: 'slip' }, { move: { time: { x: -1.4, dur: 1.2, arc: .25 } } }],
  a05: [{ face: { anton: 'surprised' } }, { move: { drill: { x: 1.7, dur: .6 } } }],
  e17: [rail('n1', '{d:dem Jungen}', -.05), rail('n2', '{a:die Bohrmaschine}', 1.1), rail('time', 'morgen', -1.4), rail('place', 'im Hof', 1.8), { move: { time: { x: -.8, dur: 1.2 }, place: { x: .5, dur: 1.2 } } }],
  e18: [rail('p1', '{d:dir}', -.5, { look: 'stone' }), rail('n1', '{a:einen}', 1.4), rail('n2', '{a:welche}', 2), { move: { n1: { x: .2, dur: 1.2 }, n2: { x: .9, dur: 1.2 } } }],
  o08: [{ set: { win: 1 } }, { trig: { huber: 'wave' } }, { wait: .4 }, { trig: { huber: 'point' } }],
  e19: [rail('bad1', '{d:ihr}', -.15, { look: 'stone' }), rail('bad2', '{a:ihn}', .48, { look: 'stone' })],
  e23: [rail('abc1', '{a:A}', -.9, { look: 'paper', y: 1.8, glow: 1 }), rail('abc2', 'B', -.3, { look: 'paper', y: 1.8 }), rail('abc3', 'C', .3, { look: 'paper', y: 1.8 }), rail('abc4', '{d:D}', .9, { look: 'paper', y: 1.8, glow: 1 }), rail('p1', '{a:sie}', -.5, { look: 'stone' }), rail('p2', '{d:ihm}', .2, { look: 'stone' }), prop({ gift: { thing: 'geschenk', x: .9, y: 1.08, d: -.18 } }), { place: { max: at(-1.5, .1) } }],
  a07: [{ place: { max: at(-2.4) } }, { walk: { max: -.9 } }, { move: { drill: { x: -.6, y: 1, d: .1, dur: 1.2, arc: .2 } } }, { wait: 1.2 }, { trig: { anton: 'point' } }, { face: { anton: 'smile' } }, prop({ drill: { on: 'max', x: .3, y: 1, d: .02 }, ladder: { on: 'opa', x: .3, y: .2, d: .02 } })],
  e27: [{ place: { lena: at(-3.4), berger: at(-4.1), adler: at(-4.8) } }, { sfx: 'tick' }, { walk: { lena: -1.2 } }, { wait: .2 }, { sfx: 'tick' }, { walk: { berger: -1.8 } }, { wait: .2 }, { sfx: 'tick' }, { walk: { adler: -2.4 } }],
};
export function film(T) {
  const acts = A.map(([fallback, ids, cast], i) => ({ name: T.acts[i] || fallback, cast, beats: [
    [...clean(cast), ...(i === 6 ? [{ cam: [-1.1, 1, 1] }] : []), ...(i === 0 ? [{ place: { opa: at(-4) } }, { sfx: 'tick' }, { walk: { opa: -1.4 } }, { trig: { opa: 'wave' } }, rail('verb', '{v:leiht}', -1.1)] : [rail('verb', '{v:leiht}', -1.1)])],
    ...ids.map((id) => [ ...(special[id] || []), ...(id === 'a01' ? [{ cues: [['sie', { morph: { n2: { to: '{a:sie}', fx: 'shave' } } }], ['sie', prop({ n2: { look: 'stone' } })], ['sie', { move: { n2: { x: -.55, dur: .35 } } }], ['sie', { sfx: 'click' }], ['ihm', { morph: { n1: { to: '{d:ihm}', fx: 'shave' } } }], ['ihm', prop({ n1: { look: 'stone' } })], ['ihm', { move: { n1: { x: .05, dur: .35 } } }], ['ihm', { sfx: 'click' }]] }] : []), ...(id === 'e06' ? [{ cues: [[T.cue?.e06 || 'Ding', { move: { drill: { x: -.6, y: 1.1, d: .1, dur: 1.2, arc: .2 } } }]] }] : []), ...(id === 'e08' ? [{ cues: [[T.cue?.e08 || 'Pronomen', { morph: { p1: { to: '{d:ihm}', fx: 'shave' } } }], [T.cue?.e08 || 'Pronomen', prop({ p1: { look: 'stone' } })], [T.cue?.e08 || 'Pronomen', { move: { p1: { x: -.55, dur: .35 } } }], [T.cue?.e08 || 'Pronomen', { sfx: 'click' }]] }] : []), ...(id === 'e10' ? [{ cues: [[T.cue?.e10 || 'beide Pronomen', { morph: { p1: { to: '{a:sie}', fx: 'shave' }, p2: { to: '{d:ihm}', fx: 'shave' } } }], [T.cue?.e10 || 'beide Pronomen', prop({ p1: { look: 'stone' }, p2: { look: 'stone' } })], [T.cue?.e10 || 'beide Pronomen', { move: { p1: { x: -.55, dur: .35 } } }], [T.cue?.e10 || 'beide Pronomen', { sfx: 'click' }], ['sie ihm', { move: { p2: { x: .05, dur: .35 } } }], ['sie ihm', { sfx: 'click' }]] }] : []), ...(id === 'e15' ? [prop({ plaster: { pic: 'pflaster', x: .75, y: 1.95, d: -.1, s: .7, tone: 'guess' } })] : []), ...(id === 'e19' ? [{ cues: [[T.cue?.e19 || 'zwei Pronomen', { sfx: 'slip' }], [T.cue?.e19 || 'zwei Pronomen', { move: { bad1: { x: .48, dur: .35 }, bad2: { x: -.15, dur: .35 } } }], [T.cue?.e19 || 'zwei Pronomen', { sfx: 'click' }]] }] : []), ...(id === 'e23' ? [{ cues: [[T.cue?.e23 || 'Mensch', { walk: { max: .1 } }]] }] : []), T.lines[id]?.who === 'elisa' || T.lines[id]?.who === 'narrator' ? say(id) : line(id) ])
  ] }));
  const words = { p01: ['{d:dem Nachbarn}', '{a:den Rasenmäher}'], p02: ['{d:ihm}', '{a:den Rasenmäher}'], p03: ['{a:ihn}', '{d:dem Nachbarn}'], p04: ['{a:sie}', '{d:ihr}'], p05: ['{a:ihn}', '{d:ihm}'], p06: ['{a:sie}', '{d:dir}'], p07: ['{a:sie}', '{d:ihm}'], p08: ['{d:ihr}', 'am Sonntag'], p09: ['{d:dir}', '{a:einen}'], p10: ['{a:es}', '{d:ihnen}'] };
  const things = { p01:'rasenmaeher', p02:'rasenmaeher', p03:'rasenmaeher', p04:'leiter', p06:'bohrer', p07:'bohrer', p08:'kuchen', p10:'fahrrad' };
  const pronoun = (s) => /^\{[ad]:(?:sie|ihm|ihr|ihn|dir|es|ihnen)\}$/.test(s);
  const stage = Object.fromEntries(T.practice.map((p) => { const [one,two] = words[p.src], fast1 = pronoun(one), fast2 = pronoun(two); return [p.src, {
    start: [{ place: { huber: { ...at(-1.1, .1), show: p.src === 'p04' || p.src === 'p10' }, opa: { ...POS.opa, show: p.src !== 'p04' && p.src !== 'p10' } } }, rail('q1', one, .2, { s: .65, look: fast1 ? 'stone' : 'wood' }), rail('q2', two, 1.05, { s: .65, look: fast2 ? 'stone' : 'wood' }), prop({ loan: p.src === 'p05' ? { pic: 'schluessel', x: .8, y: 1.6, d: -.15, s: .6 } : things[p.src] ? { thing: things[p.src], x: .8, y: 1.08, d: -.15, s: .7 } : null })],
    right: [{ move: { q1: { x: -.6, dur: fast1 ? .35 : 1.2 } } }, { sfx: 'click' }, { wait: .15 }, { move: { q2: { x: .05, dur: fast2 ? .35 : 1.2 } } }, { sfx: 'click' }, { move: { loan: { x: -1.1, y: 1.1, d: .1, dur: 1.2, arc: .2 } } }],
    miss: { '*': [{ sfx: 'slip' }, { move: { q1: { y: .75, alpha: .5, dur: .25 }, q2: { y: .75, alpha: .5, dur: .25 } } }, { wait: .3 }, { move: { q1: { y: 1.06, alpha: 1, dur: .3 }, q2: { y: 1.06, alpha: 1, dur: .3 } } }] },
  }]; }));
  stage.p04.miss = { 1: [{ sfx: 'slip' }, { move: { q1: { x: .35, dur: .35 }, q2: { x: -.35, dur: .35 }, loan: { rot: 6.28, dur: .6 } } }, { wait: .6 }, { move: { q1: { x: -.35, dur: .35 }, q2: { x: .35, dur: .35 }, loan: { rot: 0, dur: .2 } } }, { sfx: 'click' }] };
  return { acts, practice: T.practice.map((p) => ({ ...p, part: p.src === 'p04' ? 'act' : p.kind, stage: stage[p.src] })), practiceStage: {
    cast: ['anton','opa','lena','berger','adler','huber'],
    start: [...clean(['anton','opa']), { place: { lena: { ...POS.lena, show: false }, berger: { ...POS.berger, show: false }, adler: { ...POS.adler, show: false }, huber: { ...POS.huber, show: false } } }, say('i01')], ask: { who: 'anton', frame: ['anton','opa'] },
    right: { '*': { laugh: ['anton','opa'], say: ['ok1','ok2','ok3'], bubble: true, hold: 1.6 } }, miss: { '*': { who: 'anton', say: [] } }, afterMiss: 1.8,
    end: [{ pop: ['drill'] }, { wait: .2 }, { pop: ['ladder'] }, { wait: .2 }, { pop: ['tent'] }, { wait: .2 }, { pop: ['mower'] }, { set: { sign: 'verliehen', signGlow: 1 } }, { cam: [-4.7, 1, 1.2] }, { wait: 1.5 }, { cam: [0, 1, 1.2] }, { place: { opa: POS.opa, huber: { ...POS.huber, show: false } } }, prop({ kettle: { thing: 'wasserkocher', x: .7, y: 1.08, d: -.17 }, cup: { thing: 'tasse', x: .2, y: 1.08, d: -.17 } }), { move: { cup: { x: -1.1, y: 1, d: .05, dur: 1.2, arc: .2 } } }, say('fin')],
  } };
}
export const STAGING = { set: 'werkstatt', cast: ['anton','opa','max','huber','lena','berger','adler'], cases: true, camStart: 0, setStart: { win: 0, sign: '', signPic: null, signGlow: 0, sweep: null }, filmStart: clean(['anton','opa']) };
const WHO = { 'ERZÄHLER': null, ANTON: 'anton', OPA: 'opa', HUBER: 'huber', LENA: 'lena', BERGER: 'berger', ADLER: 'adler' };
export function readScript(md, narrator = 'elisa') { const lines = {}; const add = (id, sp, text) => { if (!(sp in WHO)) throw Error(`unknown speaker ${sp}`); const [t, gloss] = text.split(/\s*‖\s*[a-z]{2}:\s*/); const clean = (s) => s.trim().replace(/\s*✗$/, ''); lines[id] = { who: WHO[sp] || narrator, text: clean(t), ...(gloss ? { gloss: clean(gloss) } : {}) }; }; for (const source of md.split('\n')) { const l = source.trim(), m = /^([a-z]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.+)$/.exec(l); if (m) add(m[1], m[2], m[3]); for (const r of l.matchAll(/→ (r\d\d[a-z]?) ([A-ZÄÖÜ]+): ([^|→]+?)(?=\s*(?:\||→ r\d|$))/g)) add(r[1], r[2], r[3]); } return lines; }
