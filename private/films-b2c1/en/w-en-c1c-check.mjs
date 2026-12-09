// scratch (w-en-c1c-): checks an English film against its German script:
// 1) every board trigger (at "…") occurs in some spoken line of the same act;
// 2) character lines: German part identical to the German script (same id);
// 3) hyphenated endings in spoken lines.
import fs from 'node:fs';
for (const f of process.argv.slice(2)) {
  const t = fs.readFileSync(f, 'utf8'), d = fs.readFileSync(f.replace(/(^|\/)en\//, '$1de/'), 'utf8');
  const main = t.split(/^## Mitspielen/m)[0];
  const strip = s => s.replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '').toLowerCase();
  const out = [];
  for (const act of main.split(/^## /m)) {
    const spoken = act.split('\n').filter(l => /^[a-z]\d\d[a-z]? [A-ZÄÖÜ]+:/.test(l)).map(strip).join(' ');
    for (const m of act.matchAll(/\(at "([^"]+)"/g)) for (const x of m[1].split(' / '))
      if (!spoken.includes(strip(x))) out.push('trigger? "' + x + '"');
  }
  const deLines = Object.fromEntries([...d.matchAll(/^([a-z]\d\d) ([A-ZÄÖÜ]+): (.*)$/gm)].map(m => [m[1], m[3].trim()]));
  for (const m of t.matchAll(/^([a-z]\d\d) ([A-ZÄÖÜ]+): (.*)$/gm)) {
    if (m[2] === 'ERZÄHLER' || m[1][0] === 'p' || m[1][0] === 'r') continue;
    const de = m[3].split(' ‖ en:')[0].trim();
    if (!m[3].includes(' ‖ en:')) out.push(m[1] + ' no subtitle');
    if (deLines[m[1]] !== de) out.push(m[1] + ' DIFFERS: ' + de + ' || de: ' + deLines[m[1]]);
  }
  for (const m of t.matchAll(/^([a-z]\d\d[a-z]?) [A-ZÄÖÜ]+: (.*)$/gm)) { const s = m[2].split(' ‖ en:')[0]; if (/ -[a-zäöü]+|[a-zäöü]+- /.test(s)) out.push(m[1] + ' hyphen'); }
  for (const m of t.matchAll(/→ (r\d\d) ([A-ZÄÖÜ]+): ([^→|]*)/g)) if (m[2] !== 'ERZÄHLER' && !m[3].includes('‖ en:')) out.push(m[1] + ' reaction without subtitle');
  console.log(f.split('/').pop(), out.length ? '\n  ' + out.join('\n  ') : 'ok');
}
