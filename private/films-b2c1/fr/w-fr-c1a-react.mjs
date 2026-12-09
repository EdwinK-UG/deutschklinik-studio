// scratch (w-fr-c1a-): per reaction id: German speaker + first sentence (word count), en German line, fr German line.
import fs from 'node:fs';
const get = (f, re) => { const m = new Map(); if (!fs.existsSync(f)) return m; for (const x of fs.readFileSync(f, 'utf8').matchAll(re)) m.set(x[1], [x[2], x[3]]); return m; };
for (const id of process.argv.slice(2)) {
  const de = get(`de/k${id}.md`, /→ (r\d\d) ([A-ZÄÖÜ]+): (.*?)$/gm);
  const en = get(`en/k${id}.md`, /(r\d\d) ([A-ZÄÖÜ]+): (.*?) ‖ en:/gm);
  const fr = get(`fr/k${id}.md`, /(r\d\d) ([A-ZÄÖÜ]+): (.*?) ‖ fr:/gm);
  console.log('== k' + id);
  for (const [r, [sp, txt]] of de) {
    const first = txt.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? txt;
    const n = first.split(/\s+/).length;
    console.log(r, sp, sp === 'ERZÄHLER' ? '(narrator)' : `| de1: ${first} (${n}) | en: ${en.get(r)?.[1] ?? '-'} | fr: ${fr.get(r)?.[1] ?? '-'}`);
  }
}
