// scratch: count spoken words in a film script (narrator + characters before "## Mitspielen", reactions after)
import fs from 'node:fs';
for (const f of process.argv.slice(2)) {
  const t = fs.readFileSync(f, 'utf8');
  const [main, play = ''] = t.split(/^## Mitspielen/m);
  const words = s => s.replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  let er = 0, fig = 0, long = [];
  for (const line of main.split('\n')) {
    const m = line.match(/^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/);
    if (!m) continue;
    const n = words(m[3]);
    if (m[2] === 'ERZÄHLER') er += n; else fig += n;
    for (const s of m[3].split(/(?<=[.?!])\s+/)) if (words(s) > 20) long.push(m[1] + ': ' + words(s));
  }
  let re = 0;
  for (const m of play.matchAll(/→ r\d\d [A-ZÄÖÜ]+: (.*)$/gm)) re += words(m[1]);
  console.log(f.split('/').pop(), 'total', er + fig, 'Erzähler', er, 'Figuren', fig, 'Reaktionen', re, long.length ? 'long: ' + long.join(', ') : '');
}
