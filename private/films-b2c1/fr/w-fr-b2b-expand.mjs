// scratch (w-fr-b2b-): expand a French draft fr/w-fr-b2b-k<id>.src into fr/k<id>.md.
// "=ORT"  -> line 2 of de/k<id>.md (Ort … Dauer), with its "Wörter: …" replaced by the French count.
// "=B7"   -> 7th [Bild:] line of de/k<id>.md; "=T3" -> 3rd [Tafel:] line; optional "| old => new | …" replacements.
// "@l01 subtitle" -> the German character line l01 from de/k<id>.md + " ‖ fr: subtitle".
import fs from 'node:fs';
const dir = '/Users/edwin/woerterbuch/.local/films-b2c1/';
for (const id of process.argv.slice(2)) {
  const de = fs.readFileSync(dir + 'de/k' + id + '.md', 'utf8').split('\n');
  const B = de.filter(l => l.startsWith('[Bild:')), T = de.filter(l => l.startsWith('[Tafel:'));
  const chars = new Map(de.map(l => l.match(/^([a-z]{1,2}\d\d) ([A-ZÄÖÜ]+): (.*)$/)).filter(Boolean).filter(m => m[2] !== 'ERZÄHLER').map(m => [m[1], m[0]]));
  const rep = (s, spec, l) => { for (const r of spec.split('|').map(x => x.trim()).filter(Boolean)) { const [a, b] = r.split('=>').map(x => x.trim()); if (!s.includes(a)) throw new Error('not found "' + a + '" in ' + l); s = s.replace(a, b); } return s; };
  const used = new Set();
  const out = fs.readFileSync(dir + 'fr/w-fr-b2b-k' + id + '.src', 'utf8').split('\n').map(l => {
    if (l.trim() === '=ORT') return de[1].replace(/Wörter: .*$/, 'Wörter: {{WORDS}}');
    let m = l.match(/^=([BT])(\d+)\s*(.*)$/);
    if (m) { const s = (m[1] === 'B' ? B : T)[+m[2] - 1]; if (!s) throw new Error('no ' + l); return rep(s, m[3], l); }
    m = l.match(/^@([a-z]{1,2}\d\d) (.*)$/);
    if (m) { const s = chars.get(m[1]); if (!s) throw new Error('no char line ' + m[1]); used.add(m[1]); return s + ' ‖ fr: ' + m[2].trim(); }
    return l;
  });
  let txt = out.join('\n');
  const [main, play = ''] = txt.split(/^## Mitspielen/m);
  const words = s => s.replace(/ ‖ fr:.*$/, '').replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  let er = 0, fig = 0, react = 0;
  for (const line of main.split('\n')) { const m = line.match(/^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/); if (!m) continue; if (m[2] === 'ERZÄHLER') er += words(m[3]); else fig += words(m[3]); }
  for (const m of play.matchAll(/(r\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*?)(?= [·→] r\d\d|$)/gm)) react += words(m[3]);
  const f = n => n.toLocaleString('de-DE');
  txt = txt.replace('{{WORDS}}', `${f(er + fig)} (narrateur ${f(er)}, personnages ${f(fig)}, sans les sous-titres ; réactions du Mitspielen ${f(react)})`);
  const missingChars = [...chars.keys()].filter(k => !used.has(k) && !new RegExp('^' + k + ' ', 'm').test(txt));
  const unusedB = B.map((b, i) => i + 1).filter(i => !txt.includes(B[i - 1]));
  fs.writeFileSync(dir + 'fr/k' + id + '.md', txt);
  console.log('k' + id, 'total', er + fig, 'narr', er, 'pers', fig, 'react', react, missingChars.length ? 'MISSING chars ' + missingChars : '', unusedB.length ? 'unused Bild ' + unusedB : '');
}
