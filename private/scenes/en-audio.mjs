// The audio of the English versions of the newer films (k99-en-long, k97-en-long). Private helper.
// reuse(): a line keeps its own recording while its text is unchanged; a character line (German, as in the German
//   film) takes the German film's recording; a character reaction whose English version keeps only the German
//   first sentence is cut from the German recording at the sentence pause.
// record(): records the lines still without audio with Azure (tools/azure-tts.cjs reads its key itself). The English
//   narrator (the shared `narrator`, azure:de-DE-KatjaNeural) speaks the English runs with Roman numerals spelled out
//   ("Konjunktiv II" → "Konjunktiv two"): only the text sent to TTS changes, not the line. The hash is the one
//   tools/scene-audio.cjs computes, so its `record` keeps these recordings.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync, spawnSync } from 'node:child_process';

const require = createRequire(import.meta.url);
const ROOT = path.dirname(new URL(import.meta.url).pathname);
const { hashOf, spoken } = require('../../tools/scene-audio.cjs');
const { runs } = require('../../tools/split-voice.cjs');
const { speakAzure, isAzure } = require('../../tools/azure-tts.cjs');
const read = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const castOf = (dir) => ({ ...read(path.join(ROOT, 'voices.json'), {}), ...read(path.join(dir, 'voices.json'), {}) });
const secs = (f) => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim();

// the sentence pauses of a recording: [[start, end], …] (Azure leaves about 1 s between sentences)
function pauses(f) {
  const log = spawnSync('ffmpeg', ['-hide_banner', '-i', f, '-af', 'silencedetect=noise=-40dB:d=0.45', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  return [...log.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map((m) => [+m[1] - +m[2], +m[1]]);
}
// cut the German recording after its first sentence(s): at the pause nearest to where the shorter text ends
function trim(src, dst, shortText, longText) {
  const len = secs(src), want = len * spoken(shortText).length / spoken(longText).length;
  const cands = pauses(src).filter(([s, e]) => s > 0.3 && e < len - 0.05);
  if (!cands.length) return false;
  const [s] = cands.sort((a, b) => Math.abs(a[0] - want) - Math.abs(b[0] - want))[0];
  if (Math.abs(s - want) > Math.max(0.8, want * 0.35)) return false;          // no pause where the sentence should end
  const cut = s + 0.15;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', src, '-t', cut.toFixed(3), '-af', `afade=t=out:st=${(cut - 0.06).toFixed(3)}:d=0.06`, '-ac', '1', '-ar', '24000', '-b:a', '96k', dst]);
  return cut;
}

export function reuse(lines, old, DE, deDir, here) {
  const cast = castOf(here), audio = path.join(here, 'audio'); fs.mkdirSync(audio, { recursive: true });
  const byText = new Map(Object.entries(DE.lines).filter(([, l]) => l.audio).map(([id, l]) => [l.who + '|' + l.text, id]));
  const log = [];
  for (const [id, ln] of Object.entries(lines)) {
    const prev = old.lines[id], rel = 'audio/' + id + '.mp3';
    if (prev && prev.text === ln.text && prev.who === ln.who && prev.audio && fs.existsSync(path.join(here, prev.audio))) { Object.assign(ln, { audio: prev.audio, hash: prev.hash }); continue; }
    if (ln.who === 'narrator') continue;
    const d = DE.lines[id] && DE.lines[id].who === ln.who ? DE.lines[id] : null;
    const same = d && d.text === ln.text && d.audio ? id : byText.get(ln.who + '|' + ln.text);
    if (same) { fs.copyFileSync(path.join(deDir, DE.lines[same].audio), path.join(here, rel)); Object.assign(ln, { audio: rel, hash: DE.lines[same].hash }); log.push(id + ' ← de ' + same); continue; }
    if (d && d.audio && d.text.startsWith(ln.text) && d.text.length > ln.text.length) {
      const cut = trim(path.join(deDir, d.audio), path.join(here, rel), ln.text, d.text);
      if (cut) { Object.assign(ln, { audio: rel, hash: hashOf(ln, cast) }); log.push(`${id} ← de ${id}, cut at ${cut.toFixed(2)} s`); continue; }
    }
    log.push(id + ': no German recording to reuse');
  }
  if (log.length) console.log('reused:', log.join(' · '));
}

// the text the narrator's voice gets: Roman numerals after a grammar term spelled out in English
const ROMAN = (t) => t.replace(/\b(Partizip|Konjunktiv|Futur)\s+II\b/g, '$1 two').replace(/\b(Partizip|Konjunktiv|Futur)\s+I\b/g, '$1 one');
export const ttsRuns = (text) => runs(text, 'en').map((r) => (r.lang === 'de' ? r : { ...r, t: ROMAN(r.t) }));

export async function record(here, v1) {
  const cast = castOf(here), file = path.join(here, 'lines.json'); let chars = 0, made = 0;
  for (const [id, ln] of Object.entries(v1.lines)) {
    if (ln.audio && fs.existsSync(path.join(here, ln.audio))) continue;
    const voice = cast[ln.who], rel = 'audio/' + id + '.mp3';
    if (!isAzure(voice)) { console.log('not recorded (no Azure voice):', id, ln.who); continue; }
    const rs = ln.who === 'narrator' ? ttsRuns(ln.text) : [{ lang: 'de', t: spoken(ln.text) }];
    chars += await speakAzure(rs, voice, path.join(here, rel), ln.who === 'narrator' ? 'en' : 'de');
    Object.assign(ln, { audio: rel, hash: hashOf(ln, cast) }); made++;
    fs.writeFileSync(file, JSON.stringify(v1, null, 1) + '\n');           // after every line, so a stop loses nothing
  }
  console.log(`recorded ${made} lines, ${chars} characters (Azure neural ≈ $${(chars * 16 / 1e6).toFixed(3)})`);
}

export function report(v1) {
  const need = Object.entries(v1.lines).filter(([, l]) => !l.audio);
  const chars = need.reduce((n, [, l]) => n + spoken(l.text).length, 0);
  console.log(Object.keys(v1.lines).length, 'lines,', v1.acts.length, 'acts; to record:', need.map(([k]) => k).join(' ') || 'none', `(${chars} characters)`);
}
