/* Checks whole narrator lines recorded in ONE request (the Azure narrators since 25 Nov 2026: English Katja, French
   Florian), with ElevenLabs speech-to-text (Scribe) left to detect the languages itself, since a line switches between
   the explaining language and German. For each line: the share of its German words ({de:…} runs) and of its other
   words that were heard. Writes <scene>/scribe-lines.json.
     node .local/scenes/lang/scribe-lines.cjs k05-en-long k05-fr-long …   (key: ELEVENLABS_API_KEY, never printed) */
"use strict";
const fs = require("fs"), path = require("path");
const { call } = require("../../../tools/elevenlabs.cjs");
const ROOT = path.join(__dirname, "..");
const words = (t) => t.toLowerCase().normalize("NFC").replace(/’/g, "'").replace(/[^\p{L}' ]+/gu, " ").split(/\s+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean);
const share = (want, got) => { const pool = [...got]; let hit = 0; for (const w of want) { const j = pool.findIndex((g) => g === w || (w.length > 4 && g.slice(0, 5) === w.slice(0, 5))); if (j >= 0) { hit++; pool.splice(j, 1); } } return want.length ? hit / want.length : 1; };
(async () => {
  // --lang de: Scribe told the language (to hear the German runs of a line as German); --only e11,e16: those lines
  const args = process.argv.slice(2), opt = (n) => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1]; };
  const LANG = opt("--lang"), only = opt("--only"), ONLY = only ? new Set(only.split(",")) : null;
  for (const scene of args) {
    const dir = path.join(ROOT, scene), d = JSON.parse(fs.readFileSync(path.join(dir, "lines.json"), "utf8")), report = [];
    for (const [id, l] of Object.entries(d.lines)) {
      if (l.who !== "narrator" || !l.audio || (ONLY && !ONLY.has(id))) continue;
      const form = new FormData();
      form.append("model_id", "scribe_v1"); form.append("tag_audio_events", "false"); if (LANG) form.append("language_code", LANG);
      form.append("file", new Blob([fs.readFileSync(path.join(dir, l.audio))], { type: "audio/mpeg" }), "line.mp3");
      const r = await (await call("/v1/speech-to-text", { method: "POST", body: form })).json(), got = words(r.text || "");
      const de = [...l.text.matchAll(/\{[a-z]+:([^}]*)\}/g)].flatMap((m) => words(m[1])), own = words(l.text.replace(/\{[a-z]+:[^}]*\}/g, " "));
      const sd = share(de, got), so = share(own, got);
      report.push({ line: id, german: Math.round(sd * 100) / 100, own: Math.round(so * 100) / 100, ok: sd >= 0.75 && so >= 0.75, heard: r.text });
    }
    if (!ONLY) fs.writeFileSync(path.join(dir, "scribe-lines.json"), JSON.stringify(report, null, 1));
    const bad = report.filter((x) => !x.ok), mean = (k) => (report.reduce((s, x) => s + x[k], 0) / report.length).toFixed(2);
    console.log(`${scene}: ${report.length} lines, German heard ${mean("german")}, own language ${mean("own")}; ${bad.length} below 0.75`);
    for (const b of bad) console.log(`   ${b.line} de ${b.german} own ${b.own} → ${JSON.stringify(b.heard)}`);
  }
})();
