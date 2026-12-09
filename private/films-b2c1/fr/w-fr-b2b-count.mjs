// scratch (w-fr-b2b-): count spoken words in a French film script. Narrator + character lines before "## Mitspielen";
// the subtitle after " ‖ fr:" is not spoken and not counted. Mitspielen reactions (r..) counted separately.
// Also lists {de:} runs of one word (except button names), narrator sentences over 28 words, and ids missing vs German.
import fs from 'node:fs';
const buttons = new Set(['Üben', 'Neu', 'Prüfen', 'Sprechen', 'Verstehen', 'Beispiele', 'Mitspielen']);
for (const f of process.argv.slice(2)) {
  const t = fs.readFileSync(f, 'utf8');
  const [main, play = ''] = t.split(/^## Mitspielen/m);
  const strip = s => s.replace(/ ‖ fr:.*$/, '');
  const words = s => strip(s).replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  let er = 0, fig = 0, react = 0, long = [], short = [];
  const chk = (id, s) => { for (const x of s.matchAll(/\{de:([^}]*)\}/g)) { const w = x[1].trim().replace(/[.,!?…]+$/, ''); if (w.split(/\s+/).length < 2 && !buttons.has(w)) short.push(id + ':' + x[1]); } };
  for (const line of main.split('\n')) {
    const m = line.match(/^([a-z]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/);
    if (!m) continue;
    const n = words(m[3]);
    if (m[2] === 'ERZÄHLER') {
      er += n; chk(m[1], m[3]);
      for (const s of m[3].replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '').split(/(?<=[.?!])\s+/)) if (words(s) > 28) long.push(m[1] + ': ' + words(s));
    } else fig += n;
  }
  for (const m of play.matchAll(/(r\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*?)(?= [·→] r\d\d|$)/gm)) { react += words(m[3]); if (m[2] === 'ERZÄHLER') chk(m[1], m[3]); }
  const ids = s => new Set([...s.matchAll(/^([a-z]\d\d) /gm)].map(m => m[1]).concat([...s.matchAll(/→ (r\d\d) /g)].map(m => m[1])));
  const deF = f.replace('/fr/', '/de/');
  let missing = [];
  if (fs.existsSync(deF)) { const a = ids(fs.readFileSync(deF, 'utf8')), b = ids(t); missing = [...a].filter(x => !b.has(x)); }
  console.log(f.split('/').pop(), 'total', er + fig, '| narrateur', er, '| personnages', fig, '| réactions', react,
    long.length ? '| long: ' + long.join(', ') : '', short.length ? '| ONE-WORD de: ' + short.join(', ') : '', missing.length ? '| MISSING ids: ' + missing.join(' ') : '');
}
