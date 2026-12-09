import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { makeScene } from '../k125-long/source.mjs';
import { reuse, record, report } from '../en-audio.mjs';

const dir = new URL('.', import.meta.url);
const file = new URL('lines.json', dir);
const deDir = new URL('../k125-long/', dir);
const data = makeScene('en', dir);
const previous = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { lines: {} };
const de = JSON.parse(fs.readFileSync(new URL('lines.json', deDir), 'utf8'));
reuse(data.lines, previous, de, fileURLToPath(deDir), fileURLToPath(dir));
fs.writeFileSync(file, JSON.stringify(data, null, 1) + '\n');
if (process.argv.includes('--record')) await record(fileURLToPath(dir), data);
report(data);
