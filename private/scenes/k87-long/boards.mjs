// Which words of the trains does the narrator's board cover? Reads a capture's report.json (the board's box) and the built
// lines.json (where each word is at the end of the line). usage: node boards.mjs <tag> <capture folder>…
import fs from 'node:fs';
import { em } from './staging.mjs';
const [tag, ...dirs] = process.argv.slice(2), L = JSON.parse(fs.readFileSync(`.local/scenes/${tag}/lines.json`));
const at = {}; let cam = L.camStart;
const run = (S, st) => { if (Array.isArray(st)) return st.forEach((x) => run(S, x)); if (!st || typeof st !== 'object') return;
  if (st.cam) cam = st.cam[0];
  if (st.prop) for (const [k, v] of Object.entries(st.prop)) { if (v === null) delete S[k]; else S[k] = { ...(S[k] || {}), ...v }; }
  if (st.move) for (const [k, v] of Object.entries(st.move)) if (S[k]) S[k] = { ...S[k], ...v };
  if (st.morph) for (const [k, v] of Object.entries(st.morph)) if (S[k]) S[k] = { ...S[k], word: v.to };
  if (st.cues) for (const c of st.cues) run(S, c[1]); };
for (const a of L.acts) { const S = {}; for (const b of a.beats) { run(S, b); const s = b.map((x) => x.say || x.line).find(Boolean); at[typeof s === 'string' ? s : s?.id] = { S: JSON.parse(JSON.stringify(S)), cam }; } }
for (const dir of dirs) { const out = [];
  for (const f of JSON.parse(fs.readFileSync(dir + '/report.json'))) {
    const b = f.board, A = at[f.line]; if (!b || !A) continue; const [W, H] = f.stage, z = Math.min(H * 0.8 / 2.75, W / 4.3), gy = H * 0.8, hit = [];
    for (const p of Object.values(A.S)) { if (!p.word || p.look === 'slot' || p.alpha === 0 || p.on) continue;
      const k = 1 + Math.min(0, p.d || 0) * 0.06, px = Math.max(12, 0.15 * z * k) * p.s, w = em(p.word) * px, h = px * 1.9, x = W / 2 + (p.x - A.cam) * z, y = gy - (-(p.d || 0) / 2.6 * 1.05) * z - p.y * z * k;
      const ox = Math.min(b.x + b.w, x + w / 2) - Math.max(b.x, x - w / 2), oy = Math.min(b.y + b.h, y + h / 2) - Math.max(b.y, y - h / 2); if (ox > 2 && oy > 2) hit.push(`${p.word} ${Math.round(100 * ox * oy / (w * h))}%`); }
    if (hit.length) out.push(`  ${f.line} (board ${Math.round(b.w)}×${Math.round(b.h)} at ${Math.round(b.x)},${Math.round(b.y)}): ${hit.join(', ')}`);
  }
  console.log(dir, out.length ? '\n' + out.join('\n') : 'no word covered'); }
