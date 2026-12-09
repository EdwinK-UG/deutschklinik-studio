import fs from 'node:fs';
import { makeScene } from './source.mjs';

const dir = new URL('.', import.meta.url);
const file = new URL('lines.json', dir);
const data = makeScene('de', dir);
const previous = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')).lines : {};
for (const [id, line] of Object.entries(data.lines)) {
  const old = previous[id];
  if (old?.who === line.who && old.text === line.text && old.audio && fs.existsSync(new URL(old.audio, dir))) {
    Object.assign(line, { audio: old.audio, hash: old.hash });
  }
}
fs.writeFileSync(file, JSON.stringify(data, null, 1) + '\n');
console.log(`${data.acts.length} acts, ${Object.keys(data.lines).length} lines`);
