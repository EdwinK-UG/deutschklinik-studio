// scratch (w-sw-b2a-, copy of w-sw-count.mjs that also reads ids like e23b, lv01): count spoken words in a sw film script (glosses are subtitles, not counted),
// list lone {de:word} runs, long sentences, and (at "…") triggers not found in the next spoken lines.
import fs from 'node:fs';
const strip = s => s.replace(/\s*‖ sw:.*$/, '');
const plain = s => s.replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '');
const words = s => plain(s).split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
for (const f of process.argv.slice(2)) {
  const t = fs.readFileSync(f, 'utf8');
  const [main, play = ''] = t.split(/^## Mitspielen/m);
  let er = 0, fig = 0, de = 0, long = [], lone = [], miss = [];
  const lines = main.split('\n');
  lines.forEach((line, i) => {
    const m = line.match(/^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/);
    if (m) {
      const txt = strip(m[3]);
      const n = words(txt);
      if (m[2] === 'ERZÄHLER') er += n; else fig += n;
      if (m[2] === 'ERZÄHLER') for (const d of txt.matchAll(/\{de:([^}]*)\}/g)) de += words(d[1]);
      for (const d of txt.matchAll(/\{de:([^}]*)\}/g)) if (words(d[1]) < 2) lone.push(m[1] + ':' + d[1]);
      for (const s of plain(txt).split(/(?<=[.?!])\s+/)) if (words(s) > 22) long.push(m[1] + ':' + words(s));
      return;
    }
    if (/^\[(Tafel|Bild)/.test(line)) {
      // the next spoken lines until the next board/picture line that has its own triggers or the act ends
      let next = '';
      for (let j = i - 1, k = 0; j >= 0 && k < 3 && !/^## /.test(lines[j]); j--) {
        const mm = lines[j].match(/^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/);
        if (mm) { next += ' ' + plain(strip(mm[3])); k++; }
      }
      for (let j = i + 1, k = 0; j < lines.length && k < 4 && !/^## /.test(lines[j]); j++) {
        const mm = lines[j].match(/^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/);
        if (mm) { next += ' ' + plain(strip(mm[3])); k++; }
      }
      for (const a of line.matchAll(/\(at "([^"]+)"/g)) {
        for (const alt of a[1].split(' / ')) if (!next.toLowerCase().includes(alt.toLowerCase())) miss.push(alt);
      }
    }
  });
  let re = 0;
  for (const m of play.matchAll(/→ r\d\db? [A-ZÄÖÜ]+: (.*?)(?= ‖ sw:| → |$)/gm)) re += words(m[1]);
  console.log(f.split('/').pop(), 'total', er + fig, 'Erzähler', er, '(davon Deutsch', de + ')', 'Figuren', fig, 'Reaktionen', re);
  if (long.length) console.log('  long:', long.join(', '));
  if (lone.length) console.log('  lone de:', lone.join(' | '));
  if (miss.length) console.log('  triggers not found:', miss.join(' | '));
}
