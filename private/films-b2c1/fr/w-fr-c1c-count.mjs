// scratch (w-fr-c1c-): count spoken words (narrator + characters before "## Mitspielen"; subtitles after " ‖ fr:" not counted;
// Mitspielen reactions counted separately). Lists one-word {de:} runs, long narrator sentences, ids missing vs German,
// character lines that differ from the German script, Tafel triggers not found nearby, hyphens and straight apostrophes.
import fs from 'node:fs';
const buttons = new Set(['Üben', 'Neu', 'Prüfen', 'Sprechen', 'Verstehen', 'Beispiele', 'Mitspielen']);
for (const f of process.argv.slice(2)) {
  const t = fs.readFileSync(f, 'utf8'), de = fs.readFileSync(f.replace('/fr/', '/de/'), 'utf8');
  const [main, play = ''] = t.split(/^## Mitspielen/m);
  const strip = s => s.replace(/ ‖ fr:.*$/, '');
  const clean = s => s.replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '');
  const words = s => clean(strip(s)).split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  let er = 0, fig = 0, react = 0, long = [], short = [], out = [];
  const chk = (id, s) => { for (const x of s.matchAll(/\{de:([^}]*)\}/g)) { const w = x[1].trim().replace(/[.,!?…]+$/, ''); if (w.split(/\s+/).length < 2 && !buttons.has(w)) short.push(id + ':' + x[1]); } };
  for (const line of main.split('\n')) {
    const m = line.match(/^([a-z]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/); if (!m) continue;
    const n = words(m[3]);
    if (m[2] === 'ERZÄHLER') { er += n; chk(m[1], m[3]); for (const s of clean(m[3]).split(/(?<=[.?!])\s+/)) if (words(s) > 28) long.push(m[1] + ':' + words(s)); }
    else fig += n;
  }
  for (const m of play.matchAll(/(r\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*?)(?= → r\d\d|$)/gm)) { react += words(m[3]); if (m[2] === 'ERZÄHLER') chk(m[1], m[3]); }
  const ids = s => new Set([...s.matchAll(/^([a-z]\d\d) /gm)].map(m => m[1]).concat([...s.matchAll(/→ (r\d\d) /g)].map(m => m[1])));
  const a = ids(de), b = ids(t); const missing = [...a].filter(x => !b.has(x)), extra = [...b].filter(x => !a.has(x));
  // character lines
  const map = s => new Map([...s.matchAll(/^([a-z]\d\d) ([A-ZÄÖÜ]+): (.*)$/gm)].filter(m => m[2] !== 'ERZÄHLER').map(m => [m[1], m[2] + ': ' + m[3].split(' ‖ fr:')[0].trim()]));
  const cd = map(de), cf = map(t);
  for (const [id, v] of cd) if (cf.get(id) !== v) out.push('CHAR ' + id + '\n   de: ' + v + '\n   fr: ' + cf.get(id));
  for (const m of t.matchAll(/^([a-z]\d\d) ([A-ZÄÖÜ]+): (.*)$/gm)) if (m[2] !== 'ERZÄHLER' && !m[3].includes(' ‖ fr: ')) out.push('no subtitle ' + m[1]);
  // triggers
  const lines = t.split('\n'), spoken = [];
  lines.forEach((l, i) => { const m = l.match(/^([a-z]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/); if (m) spoken.push({ i, t: clean(m[3]) }); });
  lines.forEach((l, i) => { if (!l.startsWith('[Tafel')) return; const near = spoken.filter(s => Math.abs(s.i - i) <= 6).map(s => s.t).join(' ');
    for (const m of l.matchAll(/\(at "(.+?)"\)/g)) for (const trig of m[1].split(/" \/ "/)) if (!near.includes(trig)) out.push('trigger line ' + (i + 1) + ': ' + trig); });
  lines.forEach(l => { const m = l.match(/^([a-z]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/); if (!m) return; const sp = m[3].split(' ‖ fr:')[0];
    if (/(^|\s)-[a-zäöü]|[a-zäöü]-(\s|[.,]|$)/.test(sp)) out.push('hyphen? ' + m[1]);
    if (/[a-zéèà]'[a-zéèêàâ]/i.test(sp.replace(/\{de:[^}]*\}/g, '')) && m[2] === 'ERZÄHLER') out.push('straight apostrophe ' + m[1]); });
  console.log(f.split('/').pop(), 'total', er + fig, '| narrateur', er, '| personnages', fig, '| réactions', react,
    long.length ? '| long: ' + long.join(', ') : '', short.length ? '| ONE-WORD de: ' + short.join(', ') : '',
    missing.length ? '| MISSING ids: ' + missing.join(' ') : '', extra.length ? '| extra ids: ' + extra.join(' ') : '');
  if (out.length) console.log('  ' + out.join('\n  '));
}
