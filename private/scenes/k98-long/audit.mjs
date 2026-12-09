import fs from 'node:fs';
const WHO = { 'ERZÄHLER': null, HUBER: 'huber', ANTON: 'anton', OPA: 'opa' };
const plain = (t) => { let p; do { p = t; t = t.replace(/\{[a-z]+:([^{}]*)\}/g, '$1'); } while (t !== p); return t; };
let failed = false;
for (const lang of ['de', 'en']) {
  const tag = lang === 'de' ? 'k98-long' : 'k98-en-long', d = JSON.parse(fs.readFileSync(`.local/scenes/${tag}/lines.json`));
  const md = fs.readFileSync(`.local/films-b2c1/${lang}/k98.md`, 'utf8'), expected = {};
  const add = (id, who, raw) => { const [text, gloss] = raw.replace(/\s*✗\s*$/, '').split(/\s*‖\s*en:\s*/); expected[id] = { who: WHO[who] || (lang === 'de' ? 'elisa' : 'narrator'), text: text.trim().replace(/\s*✗\s*$/, ''), ...(gloss ? { gloss: gloss.trim().replace(/\s*✗\s*$/, '') } : {}) }; };
  for (const l of md.split('\n')) { const m = /^([a-z]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.+)$/.exec(l); if (m) add(...m.slice(1)); for (const r of l.matchAll(/→ (r\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*?)(?= → r\d\d|$)/g)) add(...r.slice(1)); }
  const missing = Object.keys(expected).filter((k) => !d.lines[k]);
  const extra = Object.keys(d.lines).filter((k) => !expected[k] && !['i01', 'ok1', 'ok2', 'ok3', 'fin'].includes(k));
  const changed = Object.keys(expected).filter((k) => d.lines[k] && ['who', 'text', 'gloss'].some((f) => d.lines[k][f] !== expected[k][f]));
  const misses = [];
  const check = (word, id, path) => { if (typeof word === 'string' && !plain(d.lines[id]?.text || '').includes(word)) misses.push(`${id} ${path}: ${word}`); };
  const boardWalk = (o, id, path = 'board') => { if (!o || typeof o !== 'object') return; for (const [k, v] of Object.entries(o)) { if (['at', 'toAt', 'twinAt', 'open'].includes(k)) check(v, id, path + '.' + k); else boardWalk(v, id, path + '.' + k); } };
  for (const [id, b] of Object.entries(d.boards)) boardWalk(b, id);
  const steps = (ss) => { const spoken = ss.map((s) => s.say || s.line).find(Boolean), id = typeof spoken === 'string' ? spoken : spoken?.id; for (const s of ss) { if (s.cues) for (const [word, step] of s.cues) { check(word, id, 'cues'); steps([step]); } } };
  for (const a of d.acts) for (const b of a.beats) steps(b);
  const actNames = [...md.matchAll(/^## \d+ · (.+)$/gm)].map((m) => m[1]);
  const order = d.acts.flatMap((a) => a.beats.flatMap((b) => b.flatMap((s) => (s.say ? [typeof s.say === 'string' ? s.say : s.say.id] : s.line ? [s.line.id] : []))));
  const expectedOrder = Object.keys(expected).filter((k) => !k.startsWith('r'));
  console.log(tag, JSON.stringify({ fidelity: { expected: Object.keys(expected).length, missing: missing.length, extra: extra.length, changed: changed.length }, missing, extra, changed, cueMisses: misses, acts: d.acts.length, beats: d.acts.map((a) => a.beats.length), namesMatch: JSON.stringify(actNames) === JSON.stringify(d.acts.map((a) => a.name)), orderMatch: JSON.stringify(order) === JSON.stringify(expectedOrder), audio: Object.values(d.lines).filter((l) => l.audio && fs.existsSync(`.local/scenes/${tag}/${l.audio}`)).length, total: Object.keys(d.lines).length }, null, 2));
  if (missing.length || extra.length || changed.length || misses.length || JSON.stringify(order) !== JSON.stringify(expectedOrder) || JSON.stringify(actNames) !== JSON.stringify(d.acts.map((a) => a.name))) failed = true;
}
process.exitCode = failed ? 1 : 0;
const de = JSON.parse(fs.readFileSync('.local/scenes/k98-long/lines.json')), en = JSON.parse(fs.readFileSync('.local/scenes/k98-en-long/lines.json'));
const canonical = (x) => { if (Array.isArray(x)) return x.map(canonical); if (!x || typeof x !== 'object') return x; return Object.fromEntries(Object.entries(x).filter(([k]) => k !== 'name').map(([k, v]) => [k, k === 'cues' ? v.map(([w, s]) => [typeof w === 'string' ? 'LANGUAGE_CUE' : w, canonical(s)]) : canonical(v)])); };
if (JSON.stringify(canonical(de.acts)) !== JSON.stringify(canonical(en.acts))) throw Error('staging differs');
console.log('German/English staging identical after act names and cue words are normalized.');
for (const [id, l] of Object.entries(en.lines)) if (!['narrator', 'elisa'].includes(l.who) && de.lines[id]?.text === l.text && l.audio && de.lines[id]?.audio) { if (!fs.readFileSync('.local/scenes/k98-long/' + de.lines[id].audio).equals(fs.readFileSync('.local/scenes/k98-en-long/' + l.audio))) throw Error('character audio differs ' + id); }
console.log('Identical German character lines reuse byte-identical recordings.');
