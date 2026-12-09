// scratch (w-en-): count spoken words in an English film script. Narrator + character lines before "## Mitspielen";
// the on-screen gloss "(en: …)" after a character line is not spoken and not counted. Also lists {de:} runs of one word,
// narrator sentences over 25 words, and line ids missing compared with the German script.
import fs from 'node:fs';
for (const f of process.argv.slice(2)) {
  const t = fs.readFileSync(f, 'utf8');
  const [main, play = ''] = t.split(/^## Mitspielen/m);
  const strip = s => s.replace(/\(en: [^)]*\)/g, '').replace(/ ‖ en: .*$/, '');
  const words = s => strip(s).replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  let er = 0, fig = 0, de = 0, long = [], short = [];
  for (const line of main.split('\n')) {
    const m = line.match(/^([a-z]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/);
    if (!m) continue;
    const n = words(m[3]);
    if (m[2] === 'ERZÄHLER') {
      er += n;
      for (const x of m[3].matchAll(/\{de:([^}]*)\}/g)) { de += words(x[1]); if (x[1].trim().split(/\s+/).length < 2) short.push(m[1] + ':' + x[1]); }
      for (const s of strip(m[3]).split(/(?<=[.?!])\s+/)) if (words(s) > 25) long.push(m[1] + ': ' + words(s));
    } else fig += n;
  }
  for (const m of play.matchAll(/\{de:([^}]*)\}/g)) if (m[1].trim().split(/\s+/).length < 2) short.push('play:' + m[1]);
  const ids = s => new Set([...s.matchAll(/^([a-z]\d\d)[a-z]? /gm)].map(m => m[1]).concat([...s.matchAll(/→ (r\d\d) /g)].map(m => m[1])));
  const deF = f.replace('/en/', '/de/');
  let missing = [];
  if (fs.existsSync(deF)) { const a = ids(fs.readFileSync(deF, 'utf8')), b = ids(t); missing = [...a].filter(x => !b.has(x)); }
  console.log(f.split('/').pop(), 'total', er + fig, '| narrator', er, '(of it German', de + ')', '| characters', fig,
    long.length ? '| long: ' + long.join(', ') : '', short.length ? '| ONE-WORD de: ' + short.join(', ') : '', missing.length ? '| MISSING ids: ' + missing.join(' ') : '');
}
