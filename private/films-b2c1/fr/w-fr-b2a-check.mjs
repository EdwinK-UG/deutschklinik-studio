// scratch (w-fr-b2a-): character lines in fr must equal the German script's lines (German part before " ‖ fr:").
import fs from 'node:fs';
for (const f of process.argv.slice(2)) {
  const de = fs.readFileSync(f.replace('/fr/', '/de/'), 'utf8'), fr = fs.readFileSync(f, 'utf8');
  const map = s => new Map([...s.matchAll(/^([a-z]\d\d) ([A-ZÄÖÜ]+): (.*)$/gm)].filter(m => m[2] !== 'ERZÄHLER').map(m => [m[1], m[2] + ': ' + m[3].split(' ‖ fr:')[0].trim()]));
  const a = map(de), b = map(fr); let bad = 0;
  for (const [id, v] of a) if (b.get(id) !== v) { bad++; console.log(f.split('/').pop(), id, '\n  de:', v, '\n  fr:', b.get(id)); }
  for (const m of fr.matchAll(/^([a-z]\d\d) ([A-ZÄÖÜ]+): (.*)$/gm)) if (m[2] !== 'ERZÄHLER' && !m[3].includes(' ‖ fr: ')) { bad++; console.log('no subtitle', m[1]); }
  console.log(f.split('/').pop(), bad ? bad + ' problems' : 'character lines OK');
}
