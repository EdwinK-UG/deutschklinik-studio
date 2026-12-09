// scratch (w-en-b2a-): every (at "…") trigger must occur somewhere in the spoken lines of its section
import fs from 'node:fs';
for (const f of process.argv.slice(2)) {
  const main = fs.readFileSync(f, 'utf8').split(/^## Mitspielen/m)[0];
  const bad = [];
  for (const sec of main.split(/^## /m)) {
    const spoken = sec.split('\n').filter(l => /^[a-z]\d\d[a-z]? [A-ZÄÖÜ]+: /.test(l)).map(l => l.replace(/ ‖ en: .*$/, '').replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '')).join(' ').toLowerCase();
    for (const m of sec.matchAll(/\(at "([^"]+)"\)/g)) if (!spoken.includes(m[1].toLowerCase())) bad.push(m[1]);
  }
  console.log(f, bad.length ? 'NOT FOUND: ' + bad.join(' | ') : 'ok');
}
