// scratch (w-en-b2b-): expand an English draft (w-en-b2b-k<id>.src) into en/k<id>.md.
// A line "=B7" copies the 7th [Bild:] line of de/k<id>.md; "=T3" the 3rd [Tafel:] line;
// optional replacements: "=B7 | old => new | old2 => new2". "{{WORDS}}" in the header becomes the spoken-word count.
import fs from 'node:fs';
const id = process.argv[2], dir = '/Users/edwin/woerterbuch/.local/films-b2c1/';
const de = fs.readFileSync(dir + 'de/k' + id + '.md', 'utf8').split('\n');
const B = de.filter(l => l.startsWith('[Bild:')), T = de.filter(l => l.startsWith('[Tafel:'));
const out = fs.readFileSync(dir + 'en/w-en-b2b-k' + id + '.src', 'utf8').split('\n').map(l => {
  const m = l.match(/^=([BT])(\d+)\s*(.*)$/); if (!m) return l;
  let s = (m[1] === 'B' ? B : T)[+m[2] - 1]; if (!s) throw new Error('no ' + l);
  for (const r of m[3].split('|').map(x => x.trim()).filter(Boolean)) { const [a, b] = r.split('=>').map(x => x.trim()); if (!s.includes(a)) throw new Error('not found ' + a + ' in ' + l); s = s.replace(a, b); }
  return s;
});
let txt = out.join('\n');
const main = txt.split(/^## Mitspielen/m)[0]; let n = 0;
for (const line of main.split('\n')) { const m = line.match(/^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/); if (!m) continue;
  n += m[3].replace(/ ‖ en: .*$/, '').replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length; }
txt = txt.replace('{{WORDS}}', n.toLocaleString('en-US'));
fs.writeFileSync(dir + 'en/k' + id + '.md', txt); console.log('k' + id, n);
