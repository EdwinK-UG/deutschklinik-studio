// scratch (w-fr-b2b-): every (at "x") trigger in [Tafel:]/[Bild:] must occur in one of the next 4 spoken lines or the previous 2.
import fs from 'node:fs';
for (const f of process.argv.slice(2)) {
  const L = fs.readFileSync(f, 'utf8').split(/^## Mitspielen/m)[0].split('\n');
  const spoken = L.map((l, i) => [i, l.match(/^[a-z]{1,2}\d\d[a-z]? [A-ZÄÖÜ]+: (.*)$/)]).filter(x => x[1]).map(([i, m]) => [i, m[1].replace(/ ‖ fr:/, ' ').replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '').toLowerCase()]);
  const bad = [];
  L.forEach((l, i) => { if (!/^\[(Tafel|Bild):/.test(l)) return;
    const near = spoken.filter(([j]) => j > i).slice(0, 4).concat(spoken.filter(([j]) => j < i).slice(-2)).map(x => x[1]).join(' ');
    for (const m of l.matchAll(/\(at „?"?([^")“]+)"?“?\)/g)) if (!near.includes(m[1].toLowerCase().replace(/[{}]/g, '').replace(/\{[a-z]+:/g, ''))) bad.push((i + 1) + ': ' + m[1]);
  });
  console.log(f.split('/').pop(), bad.length ? 'BAD triggers: ' + bad.join(' | ') : 'triggers ok');
}
