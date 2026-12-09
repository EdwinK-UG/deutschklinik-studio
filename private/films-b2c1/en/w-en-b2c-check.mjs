// scratch (w-en-b2c-): checks English film scripts against their German scripts.
// Count = narrator lines + the GERMAN part of character lines (subtitle after " ‖ en:" not counted), before "## Mitspielen"
// (the pilots' method: en/k482 = 1,249). Also: board triggers present in the act's spoken lines; character lines identical
// to the German script; ids missing / extra; one-word {de:} runs (buttons allowed); hyphen fragments in spoken text;
// reactions: character reaction = first sentence of the German reaction (flags otherwise); narrator sentences > 30 words.
import fs from 'node:fs';
const words = s => s.replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
const buttons = new Set(['Üben', 'Neu', 'Prüfen', 'Sprechen', 'Verstehen', 'Beispiele']);
for (const f of process.argv.slice(2)) {
  const t = fs.readFileSync(f, 'utf8'), d = fs.readFileSync(f.replace(/(^|\/)en\//, '$1de/'), 'utf8');
  const [main, play = ''] = t.split(/^## Mitspielen/m);
  const [dmain, dplay = ''] = d.split(/^## Mitspielen/m);
  let er = 0, fig = 0, de = 0; const out = [];
  for (const line of main.split('\n')) {
    const m = line.match(/^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$/);
    if (!m) continue;
    if (m[2] === 'ERZÄHLER') {
      er += words(m[3]);
      for (const x of m[3].matchAll(/\{de:([^}]*)\}/g)) { de += words(x[1]); if (x[1].trim().split(/\s+/).length < 2 && !buttons.has(x[1].trim())) out.push('one-word de ' + m[1] + ': ' + x[1]); }
      for (const s of m[3].split(/(?<=[.?!])\s+/)) if (words(s) > 30) out.push('long ' + m[1] + ': ' + words(s));
    } else fig += words(m[3].split(' ‖ en:')[0]);
  }
  for (const m of play.matchAll(/\{de:([^}]*)\}/g)) if (m[1].trim().split(/\s+/).length < 2 && !buttons.has(m[1].trim())) out.push('one-word de play: ' + m[1]);
  // triggers
  const strip = s => s.replace(/\{[a-z]+:/g, '').replace(/[{}]/g, '').toLowerCase();
  for (const act of main.split(/^## /m)) {
    const spoken = act.split('\n').filter(l => /^[a-z]{1,2}\d\d[a-z]? [A-ZÄÖÜ]+:/.test(l)).map(l => strip(l.split(' ‖ en:')[0])).join(' ');
    for (const m of act.matchAll(/\(at "([^"]+)"/g)) for (const x of m[1].split(' / ')) if (!spoken.includes(strip(x))) out.push('trigger? "' + x + '"');
  }
  // character lines identical
  const deLines = Object.fromEntries([...dmain.matchAll(/^([a-z]{1,2}\d\d) ([A-ZÄÖÜ]+): (.*)$/gm)].map(m => [m[1], [m[2], m[3].split(' ‖ ')[0].trim()]]));
  for (const m of main.matchAll(/^([a-z]{1,2}\d\d) ([A-ZÄÖÜ]+): (.*)$/gm)) {
    if (m[2] === 'ERZÄHLER') continue;
    if (!m[3].includes(' ‖ en:')) out.push(m[1] + ' no subtitle');
    const g = m[3].split(' ‖ en:')[0].trim();
    if (!deLines[m[1]] || deLines[m[1]][1] !== g) out.push(m[1] + ' DIFFERS: ' + g + ' || de: ' + (deLines[m[1]] || [])[1]);
  }
  // ids
  const ids = s => new Set([...s.matchAll(/^([a-z]{1,2}\d\d) /gm)].map(m => m[1]).concat([...s.matchAll(/→ (r\d\d) /g)].map(m => m[1])));
  const a = ids(d), b = ids(t);
  const miss = [...a].filter(x => !b.has(x)), extra = [...b].filter(x => !a.has(x));
  if (miss.length) out.push('MISSING ids: ' + miss.join(' '));
  if (extra.length) out.push('EXTRA ids: ' + extra.join(' '));
  // order of ids in main part
  const order = s => [...s.matchAll(/^([a-z]{1,2}\d\d) /gm)].map(m => m[1]).join(' ');
  if (order(main) !== order(dmain)) out.push('ORDER differs:\n    en ' + order(main) + '\n    de ' + order(dmain));
  // hyphen fragments in spoken text
  for (const m of t.matchAll(/^([a-z]{1,2}\d\d[a-z]?) [A-ZÄÖÜ]+: (.*)$/gm)) { const s = m[2].split(' ‖ en:')[0]; if (/(^|\s)-[a-zäöü]+|[a-zäöü]+-(\s|$)/.test(s)) out.push(m[1] + ' hyphen'); }
  // reactions
  const dre = Object.fromEntries([...dplay.matchAll(/→ (r\d\d) ([A-ZÄÖÜ]+): ([^\n]*)/g)].map(m => [m[1], [m[2], m[3].split(' ‖ ')[0]]]));
  const rx = (() => { try { return fs.readFileSync(f.replace(/en\/k(\d+)\.md$/, 'review/REACTIONS-$1.md'), 'utf8'); } catch { return ''; } })();
  for (const m of play.matchAll(/→ (r\d\d) ([A-ZÄÖÜ]+): ([^\n]*?)(?= → r\d\db |$)/gm)) {
    const [id, who, txt] = [m[1], m[2], m[3]];
    const dr = dre[id];
    if (!dr) { out.push(id + ' not in de'); continue; }
    if ((who === 'ERZÄHLER') !== (dr[0] === 'ERZÄHLER')) out.push(id + ' speaker kind differs: en ' + who + ' / de ' + dr[0]);
    if (who !== 'ERZÄHLER') {
      if (!txt.includes(' ‖ en:')) out.push(id + ' reaction without subtitle');
      const g = txt.split(' ‖ en:')[0].trim();
      const first = dr[1].match(/^.*?[.!?…](?=\s|$)/)?.[0]?.trim() ?? dr[1];
      if (who !== dr[0]) out.push(id + ' character differs: ' + who + ' / ' + dr[0]);
      if (g !== first && !rx.includes(g)) out.push(id + ' reaction ≠ first German sentence: "' + g + '" vs "' + first + '" (' + words(first) + ' words)');
    }
  }
  console.log(f.split('/').pop(), 'Wörter', er + fig, '| narrator', er, '(German in it', de + ')', '| characters (German)', fig, out.length ? '\n  ' + out.join('\n  ') : '');
}
