// scratch (w-en-): every (at "…") trigger in a [Tafel:]/[Bild:] line must occur in a spoken line after it (within the 2 spoken lines before it or the 3 after it)
import fs from 'node:fs';
for (const f of process.argv.slice(2)) {
  const L = fs.readFileSync(f, 'utf8').split(/^## Mitspielen/m)[0].split('\n');
  const bad = [];
  L.forEach((line, i) => {
    if (!/^\[(Tafel|Bild):/.test(line)) return;
    const ats = [...line.matchAll(/\(at "([^"]+)"\)/g)].map(m => m[1]);
    if (!ats.length) return;
    const isS = x => /^[a-z]\d\d[a-z]? [A-ZÄÖÜ]+: /.test(x), cl = x => x.replace(/\(en: [^)]*\)/g, '').replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '');
    const spoken = []; for (let j = i + 1; j < L.length && spoken.length < 3; j++) if (isS(L[j])) spoken.push(cl(L[j]));
    for (let j = i - 1, k = 0; j >= 0 && k < 2; j--) if (isS(L[j])) { spoken.push(cl(L[j])); k++; }
    const s = spoken.join(' ').toLowerCase();
    for (const a of ats) if (a !== 'each at its word' && !s.includes(a.toLowerCase())) bad.push(`line ${i + 1}: "${a}"`);
  });
  console.log(f, bad.length ? 'MISSING TRIGGERS:\n  ' + bad.join('\n  ') : 'all triggers found');
}
