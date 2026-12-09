// Which words in the picture cover each other, or leave a 320 px phone, once each beat has run? Checks every act and
// practice state in the built lines.json (not staging.mjs) in the two tightest pictures (cues and moves at their ends),
// that no word is left hanging over the answer before a practice answer, that each beat moves the camera at most to one
// place, and that the set reaches past both edges of the widest picture.
import fs from 'node:fs';
const G = { a: .596, b: .646, c: .531, d: .663, e: .572, f: .393, g: .577, h: .68, i: .354, j: .346, k: .632, l: .344, m: 1.016, n: .69, o: .636, p: .658, q: .648, r: .52, s: .513, t: .397, u: .677, v: .567, w: .863, x: .588, y: .562, z: .525, 'ä': .596, 'ö': .636, 'ü': .677, 'ß': .658,
 A: .758, B: .757, C: .715, D: .834, E: .721, F: .671, G: .807, H: .913, I: .446, J: .595, K: .817, L: .686, M: 1.023, N: .839, O: .82, P: .701, Q: .82, R: .797, S: .649, T: .684, U: .833, V: .762, W: 1.126, X: .809, Y: .732, Z: .689, 'Ä': .758, 'Ö': .82, 'Ü': .833, ' ': .254, '.': .328, ',': .328, '?': .548, '!': .376, '…': .942 };
const em = (t) => [...t.replace(/\{[a-z]:([^{}]*)\}/g, '$1')].reduce((n, c) => n + (G[c] ?? 1), 1.2) + 0.36 * (t.match(/\{[a-z]:/g) || []).length;

const rest = (S) => { for (const k of Object.keys(S)) delete S[k].pend; };      // all moves are done (a line was said; the learner thought)
let bad = 0; const say = (x) => { bad++; console.log(x); };
for (const tag of ['k126-long', 'k126-en-long']) {
  const L = JSON.parse(fs.readFileSync(`.local/scenes/${tag}/lines.json`)); let cam = L.camStart, word0 = null;
  const look = (S, where) => { for (const [z, edge] of [[54.9, 99], [74.4, 2.15 - 8 / 74.4]]) {
    const c = Object.entries(S).filter(([, p]) => (p.word != null) && p.alpha !== 0 && !p.on).map(([id, p]) => { const s = p.s ?? 1, slot = p.look === 'slot', k = 1 + Math.min(0, p.d || 0) * 0.06; return { id, word: p.word || '[slot]', x: p.x, y: p.y * k, w: slot ? p.w * s * k : em(p.word) * 12 * s / z, h: slot ? 0.36 * s * k : 22.8 * s / z }; });
    for (const a of c) if (Math.abs(a.x - cam) + a.w / 2 > edge + 0.01) say(`${tag} ${where}: "${a.word}" leaves a 320 px phone by ${(Math.abs(a.x - cam) + a.w / 2 - edge).toFixed(2)} m`);
    for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) { const a = c[i], b = c[j], ox = (a.w + b.w) / 2 - Math.abs(a.x - b.x), oy = (a.h + b.h) / 2 - Math.abs(a.y - b.y);
      if (ox * z > 1 && oy * z > 3) say(`${tag} ${where} ${z}px/m: "${a.word}" × "${b.word}" ${(ox * z).toFixed(1)} px wide, ${(oy * z).toFixed(1)} px high`); } } };
  const run = (S, st, where) => { if (Array.isArray(st)) return st.forEach((x) => run(S, x, where)); if (!st || typeof st !== 'object') return;
    if (st.cam) cam = st.cam[0];
    if (st.prop) for (const [k, v] of Object.entries(st.prop)) { if (v === null) delete S[k]; else S[k] = { ...(S[k] || {}), ...v }; }
    // a new move of a prop replaces the running one: whatever only the first one wanted (fading in, a new place) is lost
    if (st.say || st.line) rest(S); if (st.wait) for (const k of Object.keys(S)) if (S[k].pend && (S[k].pend.dur -= st.wait) <= 0.001) delete S[k].pend;
    if (st.move) for (const [k, v] of Object.entries(st.move)) if (S[k]) {
      const p = S[k].pend; if (p && p.word === word0) for (const f of ['x', 'y', 'alpha']) if (f in p.v && !(f in v)) say(`${tag} ${where}: the second move of ${k} cancels the first one's ${f}`);
      S[k] = { ...S[k], ...v, pend: { v, word: word0, dur: v.dur ?? 0.8 } };
    }
    if (st.morph) for (const [k, v] of Object.entries(st.morph)) if (S[k]) { const key = S[k].pic ? 'pic' : 'word'; S[k][key] = v.to; }
    if (st.cues) { let word = null; for (const [w, s] of st.cues) { if (word !== null && w !== word) look(S, where + ' before "' + w + '"'); word = w; word0 = w; run(S, s, where); word0 = null; } } };
  L.acts.forEach((a) => { const S = {}; a.beats.forEach((b) => { const s = b.map((x) => x.say || x.line).find(Boolean), id = typeof s === 'string' ? s : s?.id; run(S, b, id); look(S, id);
    const cams = b.filter((x) => x.cam).map((x) => x.cam); if (cams.length > 1) say(`${tag} ${id}: a slow camera move is followed by another one`); }); });
  cam = L.practiceStage.start.find((x) => x.cam).cam[0];
  for (const p of L.practice) {
    const S = {}; run(S, p.stage.start, p.src); look(S, p.src + ' start'); rest(S);
    const steps = p.stage.right, stop = steps.findIndex((x) => x.sfx === 'roll'), R = JSON.parse(JSON.stringify(S)); run(R, steps.slice(0, stop < 0 ? undefined : stop), p.src); look(R, p.src + ' right');
    const E = {}; run(E, steps, p.src); if (Object.entries(E).some(([, v]) => v.word && v.alpha !== 0)) say(`${tag} ${p.src}: words stay after the answer`);
    for (const [k, m] of Object.entries(p.stage.miss || {})) { const M = JSON.parse(JSON.stringify(S)); run(M, m, p.src); look(M, p.src + ' miss ' + k);
      const a = JSON.stringify(Object.entries(S).map(([i, v]) => [i, v.word, v.pic, v.tone]).sort()), b = JSON.stringify(Object.entries(M).map(([i, v]) => [i, v.word, v.pic, v.tone]).sort()); if (a !== b) say(`${tag} ${p.src} miss ${k}: the picture is not the question's again`); }
  }
  const F = {}; run(F, L.practiceStage.end, 'end'); look(F, 'end');
}
const man = JSON.parse(fs.readFileSync('assets/scene/sets/dorf.json')), half = 844 / 54.9 / 2 + 0.10;
for (const m of new Set(fs.readFileSync('.local/scenes/k126-long/lines.json', 'utf8').match(/"cam": ?\[\s*-?[\d.]+/g))) {
  const x = +m.split('[')[1]; if (x - half < man.world[0] || x + half > man.world[1]) say(`camera ${x}: the village ends inside the picture (${man.world})`);
}
console.log(bad ? bad + ' problems' : 'no word covers another or leaves the picture; the village fills every picture'); process.exitCode = bad ? 1 : 0;
