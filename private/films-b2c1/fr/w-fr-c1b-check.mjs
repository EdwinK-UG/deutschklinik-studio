// scratch (w-fr-c1b-): checks for a French film script.
// 1) spoken words (narrator + characters, subtitles excluded), reactions separately (German char lines + narrator)
// 2) one-word {de:} runs (except buttons), narrator sentences > 28 words
// 3) ids missing vs German, character lines whose German differs from the German script
// 4) Tafel/Bild trigger phrases (at "…") not found in the nearby spoken lines (window: previous 3 + next 2 spoken lines)
import fs from 'node:fs';
const buttons = new Set(['Üben', 'Neu', 'Prüfen', 'Sprechen', 'Verstehen', 'Beispiele', 'Mitspielen']);
const clean = s => s.replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '');
const words = s => clean(s.replace(/ ‖ fr:.*$/, '')).split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
for (const f of process.argv.slice(2)) {
  const t = fs.readFileSync(f, 'utf8');
  const [main, play = ''] = t.split(/^## Mitspielen/m);
  let er = 0, fig = 0, react = 0, long = [], short = [], trig = [];
  const chk = (id, s) => { for (const x of s.matchAll(/\{de:([^}]*)\}/g)) { const w = x[1].trim().replace(/[.,!?…:]+$/, ''); if (w.split(/\s+/).length < 2 && !buttons.has(w)) short.push(id + ':' + x[1]); } };
  const lines = main.split('\n');
  const spoken = [];
  lines.forEach((line, i) => {
    const m = line.match(/^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/);
    if (!m) return;
    spoken.push({ i, id: m[1], text: clean(m[3]) });
    const n = words(m[3]);
    if (m[2] === 'ERZÄHLER') {
      er += n; chk(m[1], m[3]);
      for (const s of clean(m[3]).split(/(?<=[.?!])\s+/)) if (words(s) > 28) long.push(m[1] + ': ' + words(s));
    } else fig += n;
  });
  lines.forEach((line, i) => {
    if (!/^\[(Tafel|Bild)/.test(line)) return;
    const before = spoken.filter(s => s.i < i).slice(-3), after = spoken.filter(s => s.i > i).slice(0, 2);
    const ctx = [...before, ...after].map(s => s.text).join(' ').toLowerCase();
    for (const m of line.matchAll(/\(at "([^"]+)"(?: \/ "([^"]+)")*(?: \/ "([^"]+)")?\)/g))
      for (const p of m.slice(1).filter(Boolean)) if (!ctx.includes(clean(p).toLowerCase())) trig.push(`L${i + 1}:"${p}"`);
  });
  for (const line of play.split('\n')) {
    const i = line.indexOf('falsch →'); if (i < 0) continue;
    for (const part of line.slice(i + 8).split(/ (?:·|→) (?=r\d\d)/)) {
      const m = part.trim().match(/^(r\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/); if (!m) continue;
      react += words(m[3]); if (m[2] === 'ERZÄHLER') chk(m[1], m[3]);
    }
  }
  const deF = f.replace(/(^|\/)fr\//, '$1de/');
  let missing = [], diff = [];
  if (fs.existsSync(deF)) {
    const d = fs.readFileSync(deF, 'utf8');
    const ids = s => new Set([...s.matchAll(/^([a-z]{1,2}\d\d) /gm)].map(m => m[1]).concat([...s.matchAll(/→ (r\d\d) /g)].map(m => m[1])));
    const a = ids(d), b = ids(t); missing = [...a].filter(x => !b.has(x));
    const extra = [...b].filter(x => !a.has(x)); if (extra.length) missing.push('EXTRA:' + extra.join(' '));
    const deLines = new Map([...d.matchAll(/^((?:[a-df-oq-z]|[a-z]{2})\d\d) ([A-ZÄÖÜ]+): (.*)$/gm)].map(m => [m[1], m[3].trim()]));
    for (const m of t.matchAll(/^((?:[a-df-oq-z]|[a-z]{2})\d\d) ([A-ZÄÖÜ]+): (.*)$/gm)) {
      if (m[1].startsWith('r')) continue;
      const g = m[3].split(' ‖ fr:')[0].trim();
      if (deLines.has(m[1]) && deLines.get(m[1]) !== g) diff.push(m[1]);
      if (!m[3].includes(' ‖ fr:')) diff.push(m[1] + '(no fr)');
    }
  }
  console.log(f.split('/').pop(), 'total', er + fig, '| narrateur', er, '| personnages', fig, '| réactions', react,
    long.length ? '\n  long: ' + long.join(', ') : '', short.length ? '\n  ONE-WORD de: ' + short.join(', ') : '',
    missing.length ? '\n  MISSING ids: ' + missing.join(' ') : '', diff.length ? '\n  CHAR DIFF: ' + diff.join(' ') : '',
    trig.length ? '\n  TRIGGERS not found: ' + trig.join(' ') : '');
}
