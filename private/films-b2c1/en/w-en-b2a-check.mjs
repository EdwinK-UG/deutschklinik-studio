// scratch (w-en-b2a-): checks for an English film script against its German script.
// spoken words (narrator + characters before "## Mitspielen"; the " ‖ en: …" subtitle not counted), one-word {de:} runs
// (button names allowed), long narrator sentences, hyphens in spoken lines, ids and character lines vs de, board triggers.
import fs from 'node:fs';
const BTN = new Set(['Üben', 'Neu', 'Prüfen', 'Sprechen', 'Verstehen', 'Beispiele', 'Mitspielen']);
for (const f of process.argv.slice(2)) {
  const t = fs.readFileSync(f, 'utf8');
  const [main, play = ''] = t.split(/^## Mitspielen/m);
  const strip = s => s.replace(/ ‖ en: .*$/, '');
  const words = s => strip(s).replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  let er = 0, fig = 0, de = 0; const long = [], short = [], hy = [], nosub = [];
  for (const line of main.split('\n')) {
    const m = line.match(/^([a-z]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/);
    if (!m) continue;
    const n = words(m[3]);
    if (/(^|\s)-\w|\w-(\s|[.,!?]|$)/.test(strip(m[3]))) hy.push(m[1]);
    if (m[2] === 'ERZÄHLER') {
      er += n;
      for (const x of m[3].matchAll(/\{de:([^}]*)\}/g)) { de += words(x[1]); if (x[1].trim().split(/\s+/).length < 2 && !BTN.has(x[1].trim())) short.push(m[1] + ':' + x[1]); }
      for (const s of strip(m[3]).split(/(?<=[.?!])\s+/)) if (words(s) > 25) long.push(m[1] + ': ' + words(s));
    } else { fig += n; if (!/ ‖ en: /.test(m[3])) nosub.push(m[1]); }
  }
  for (const line of play.split('\n')) {
    for (const x of line.matchAll(/\{de:([^}]*)\}/g)) if (x[1].trim().split(/\s+/).length < 2 && !BTN.has(x[1].trim())) short.push('play:' + x[1]);
    for (const x of line.matchAll(/→ (r\d\d) ([A-ZÄÖÜ]+): ([^→|]*)/g)) if (x[2] !== 'ERZÄHLER' && !/ ‖ en: /.test(x[3])) nosub.push(x[1]);
  }
  const ids = s => [...new Set([...s.matchAll(/^([a-z]\d\d[a-z]?) /gm)].map(m => m[1]).concat([...s.matchAll(/→ (r\d\d) /g)].map(m => m[1])))];
  const chars = s => [...s.split(/^## Mitspielen/m)[0].matchAll(/^([a-oq]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/gm)].filter(m => m[2] !== 'ERZÄHLER').map(m => m[1] + ' ' + m[2] + ': ' + strip(m[3]).trim());
  const deF = f.replace('/en/', '/de/'); let missing = [], extra = [], cdiff = [];
  if (fs.existsSync(deF)) {
    const d = fs.readFileSync(deF, 'utf8'); const a = ids(d), b = ids(t);
    missing = a.filter(x => !b.includes(x)); extra = b.filter(x => !a.includes(x) && !/^r\d\db$/.test(x));
    const ca = chars(d), cb = chars(t);
    for (let i = 0; i < Math.max(ca.length, cb.length); i++) if (ca[i] !== cb[i]) cdiff.push(`\n   de: ${ca[i]}\n   en: ${cb[i]}`);
  }
  // board triggers
  const L = main.split('\n'); const bad = [];
  const isS = x => /^[a-z]\d\d[a-z]? [A-ZÄÖÜ]+: /.test(x), cl = x => strip(x).replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '');
  L.forEach((line, i) => {
    if (!/^\[(Tafel|Bild):/.test(line)) return;
    const ats = [...line.matchAll(/\(at "([^"]+)"\)/g)].map(m => m[1]); if (!ats.length) return;
    const sp = []; for (let j = i + 1; j < L.length && sp.length < 3; j++) if (isS(L[j])) sp.push(cl(L[j]));
    for (let j = i - 1, k = 0; j >= 0 && k < 1; j--) if (isS(L[j])) { sp.push(cl(L[j])); k++; }
    const s = sp.join(' ').toLowerCase();
    for (const a of ats) if (!/each at its/.test(a) && !s.includes(a.toLowerCase())) bad.push(`l${i + 1} "${a}"`);
  });
  console.log(f.split('/').pop(), 'TOTAL', er + fig, '| narrator', er, '(German', de + ') | characters', fig,
    long.length ? '\n LONG: ' + long.join(', ') : '', short.length ? '\n ONE-WORD de: ' + short.join(', ') : '',
    hy.length ? '\n HYPHEN: ' + hy.join(' ') : '', nosub.length ? '\n NO SUBTITLE: ' + nosub.join(' ') : '',
    missing.length ? '\n MISSING ids: ' + missing.join(' ') : '', extra.length ? '\n EXTRA ids: ' + extra.join(' ') : '',
    cdiff.length ? '\n CHAR LINES DIFFER:' + cdiff.join('') : '', bad.length ? '\n TRIGGERS: ' + bad.join(', ') : '');
}
