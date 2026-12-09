import fs from 'node:fs';
import { em } from './staging.mjs';
const rest = (S) => { for (const k of Object.keys(S)) delete S[k].pend; };
let bad = 0; const say = (x) => { bad++; console.log(x); };
for (const tag of ['k95-long', 'k95-en-long']) {
  const L = JSON.parse(fs.readFileSync(`.local/scenes/${tag}/lines.json`)); let cam = L.camStart, word0 = null;
  const look = (S, where) => { for (const [z, edge] of [[54.9, 99], [74.4, 2.15 - 8 / 74.4]]) {
    const c = Object.entries(S).filter(([, p]) => (p.word != null) && p.alpha !== 0 && !p.on).map(([id, p]) => { const s = p.s ?? 1, slot = p.look === 'slot', k = 1 + Math.min(0, p.d || 0) * 0.06; return { id, word: p.word || '[slot]', x: p.x, y: p.y * k, w: slot ? p.w * s * k : em(p.word) * 12 * s / z, h: slot ? 0.36 * s * k : 22.8 * s / z }; });
    for (const a of c) if (Math.abs(a.x - cam) + a.w / 2 > edge + 0.01) say(`${tag} ${where}: "${a.word}" leaves a 320 px phone by ${(Math.abs(a.x - cam) + a.w / 2 - edge).toFixed(2)} m`);
    for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) { const a = c[i], b = c[j], ox = (a.w + b.w) / 2 - Math.abs(a.x - b.x), oy = (a.h + b.h) / 2 - Math.abs(a.y - b.y);
      if (ox * z > 1 && oy * z > 3) say(`${tag} ${where} ${z}px/m: "${a.word}" × "${b.word}" ${(ox * z).toFixed(1)} px wide, ${(oy * z).toFixed(1)} px high`); } } };
  const run = (S, st, where) => { if (Array.isArray(st)) return st.forEach((x) => run(S, x, where)); if (!st || typeof st !== 'object') return;
    if (st.cam) cam = st.cam[0];
    if (st.prop) for (const [k, v] of Object.entries(st.prop)) { if (v === null) delete S[k]; else S[k] = { ...(S[k] || {}), ...v }; }
    if (st.pop) for (const k of st.pop) delete S[k];
    if (st.say || st.line) rest(S); if (st.wait) for (const k of Object.keys(S)) if (S[k].pend && (S[k].pend.dur -= st.wait) <= 0.001) delete S[k].pend;
    if (st.move) for (const [k, v] of Object.entries(st.move)) if (S[k]) {
      const p = S[k].pend; if (p && p.word === word0) for (const f of ['x', 'y', 'alpha']) if (f in p.v && !(f in v)) say(`${tag} ${where}: the second move of ${k} cancels the first one's ${f}`);
      S[k] = { ...S[k], ...v, pend: { v, word: word0, dur: v.dur ?? 0.8 } };
    }
    if (st.morph) for (const [k, v] of Object.entries(st.morph)) if (S[k] && S[k].word != null) S[k] = { ...S[k], word: v.to };
    if (st.cues) { let word = null; for (const [w, s] of st.cues) { if (word !== null && w !== word) look(S, where + ' before "' + w + '"'); word = w; word0 = w; run(S, s, where); word0 = null; } } };
  L.acts.forEach((a) => { const S = {}; a.beats.forEach((b) => { const s = b.map((x) => x.say || x.line).find(Boolean), id = typeof s === 'string' ? s : s?.id; run(S, b, id); look(S, id);
    const cams = b.filter((x) => x.cam).map((x) => x.cam); if (cams.some((c, i) => i < cams.length - 1 && c[2] > 0.02)) say(`${tag} ${id}: a slow camera move is followed by another one`); }); });
  cam = L.practiceStage.start.find((x) => x.cam).cam[0];
  for (const p of L.practice) {
    const S = {}; run(S, p.stage.start, p.src); look(S, p.src + ' start'); rest(S);
    const steps = p.stage.right, R = JSON.parse(JSON.stringify(S)); run(R, steps, p.src); look(R, p.src + ' right');
    const E = {}; run(E, steps, p.src); if (Object.entries(E).some(([, v]) => v.word && v.alpha !== 0)) say(`${tag} ${p.src}: words stay after the answer`);
    for (const [k, m] of Object.entries(p.stage.miss || {})) { const M = JSON.parse(JSON.stringify(S)); run(M, m, p.src); look(M, p.src + ' miss ' + k);
      const a = JSON.stringify(Object.entries(S).map(([i, v]) => [i, v.word]).sort()), b = JSON.stringify(Object.entries(M).map(([i, v]) => [i, v.word]).sort()); if (a !== b) say(`${tag} ${p.src} miss ${k}: the picture is not the question's again`); }
  }
  const F = {}; run(F, L.practiceStage.end, 'end'); look(F, 'end');
}
const man = JSON.parse(fs.readFileSync('assets/scene/sets/keller.json')), half = 844 / 54.9 / 2 + 0.3;
for (const m of new Set(fs.readFileSync('.local/scenes/k95-long/lines.json', 'utf8').match(/"cam": ?\[\s*-?[\d.]+/g))) {
  const x = +m.split('[')[1]; if (x - half < man.world[0] || x + half > man.world[1]) say(`camera ${x}: the set ends inside the picture (${man.world})`);
}
if (fs.statSync('assets/scene/sets/keller.json').mtimeMs < fs.statSync('grammatik/buehne/sets/keller.js').mtimeMs) say('keller.js is newer than its baked assets');
console.log(bad ? bad + ' problems' : 'no word covers another or leaves the picture; the set fills every picture'); process.exitCode = bad ? 1 : 0;
