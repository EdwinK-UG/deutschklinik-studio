// scratch (w-sw-b2b-): expand a Swahili draft sw/w-sw-b2b-k<id>.src into sw/k<id>.md.
// "=B7" copies the 7th [Bild:] line of de/k<id>.md ("=B7 | old => new" replaces text);
// "l01 LENA: = ‖ sw: …" takes the German of de line l01 (must exist, same speaker).
// "{{WORDS}}" in the header becomes "1.234 (Erzähler …, davon … deutsch; Figuren …, deutsch; dazu Mitspielen-Reaktionen …)".
import fs from 'node:fs';
const id = process.argv[2], dir = '/Users/edwin/woerterbuch/.local/films-b2c1/';
const deT = fs.readFileSync(dir + 'de/k' + id + '.md', 'utf8');
const de = deT.split('\n');
const B = de.filter(l => l.startsWith('[Bild:'));
const ch = {}; for (const l of deT.split(/^## Mitspielen/m)[0].split('\n')) { const m = l.match(/^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/); if (m) ch[m[1]] = [m[2], m[3]]; }
const out = fs.readFileSync(dir + 'sw/w-sw-b2b-k' + id + '.src', 'utf8').split('\n').map(l => {
  let m = l.match(/^=B(\d+)\s*(.*)$/);
  if (m) { let s = B[+m[1] - 1]; if (!s) throw new Error('no ' + l);
    for (const r of m[2].split('|').map(x => x.trim()).filter(Boolean)) { const [a, b] = r.split('=>').map(x => x.trim()); if (!s.includes(a)) throw new Error('not found ' + a + ' in ' + l); s = s.replace(a, b); }
    return s; }
  m = l.match(/^([a-z]{1,2}\d\d) ([A-ZÄÖÜ]+): = ‖ sw: (.*)$/);
  if (m) { const d = ch[m[1]]; if (!d || d[0] !== m[2]) throw new Error('no de char line ' + l); return `${m[1]} ${m[2]}: ${d[1]} ‖ sw: ${m[3]}`; }
  return l;
});
let txt = out.join('\n');
const strip = s => s.replace(/\s*‖ sw:.*$/, '');
const plain = s => s.replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '');
const words = s => plain(s).split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
const [main, play = ''] = txt.split(/^## Mitspielen/m);
let er = 0, fig = 0, dw = 0, re = 0;
for (const line of main.split('\n')) { const m = line.match(/^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/); if (!m) continue;
  const t = strip(m[3]); const n = words(t);
  if (m[2] === 'ERZÄHLER') { er += n; for (const d of t.matchAll(/\{de:([^}]*)\}/g)) dw += words(d[1]); } else fig += n; }
for (const m of play.matchAll(/→ r\d\db? [A-ZÄÖÜ]+: (.*?)(?= ‖ sw:| → |$)/gm)) re += words(m[1]);
const f = n => n.toLocaleString('de-DE');
txt = txt.replace('{{WORDS}}', `${f(er + fig)} (Erzähler ${f(er)}, davon ${dw} deutsch; Figuren ${fig}, deutsch; dazu Mitspielen-Reaktionen ${re})`);
fs.writeFileSync(dir + 'sw/k' + id + '.md', txt); console.log('k' + id, er + fig, 'er', er, 'de', dw, 'fig', fig, 're', re);
