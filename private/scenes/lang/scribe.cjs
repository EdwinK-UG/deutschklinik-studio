/* Checks the narrator's own-language parts (Swahili or French) with ElevenLabs speech-to-text (Scribe), which knows
   Swahili far better than the local Whisper model: each part is transcribed in its language and its words compared
   with the script. Writes <scene>/scribe-check.json and adds the parts that fail to <scene>/failed.json.
     node .local/scenes/lang/scribe.cjs k17-sw k17-sw-long      (key: ELEVENLABS_API_KEY, never printed) */
"use strict";
const fs = require("fs"), path = require("path");
const { call } = require("../../../tools/elevenlabs.cjs");
const ROOT = path.join(__dirname, "..");
const words = (t) => t.toLowerCase().normalize("NFC").replace(/’/g, "'").replace(/[^\p{L}' ]+/gu, " ").split(/\s+/).filter(Boolean);
(async () => {
  for (const scene of process.argv.slice(2)) {
    const dir = path.join(ROOT, scene), d = JSON.parse(fs.readFileSync(path.join(dir, "lines.json"), "utf8")), lang = d.lang;
    const report = [], failed = fs.existsSync(path.join(dir, "failed.json")) ? JSON.parse(fs.readFileSync(path.join(dir, "failed.json"), "utf8")).filter((f) => f.lang === "de") : [];
    for (const [id, l] of Object.entries(d.lines)) {
      if (l.who !== "narrator" || !l.audio) continue;
      const pd = path.join(dir, l.audio + ".parts"), rs = JSON.parse(fs.readFileSync(path.join(pd, "runs.json"), "utf8"));
      for (let i = 0; i < rs.length; i++) {
        if (rs[i].lang !== lang) continue;
        const form = new FormData();
        form.append("model_id", "scribe_v1"); form.append("language_code", lang); form.append("tag_audio_events", "false");
        form.append("file", new Blob([fs.readFileSync(path.join(pd, `p${i}.mp3`))], { type: "audio/mpeg" }), `p${i}.mp3`);
        const r = await (await call("/v1/speech-to-text", { method: "POST", body: form })).json();
        const want = words(rs[i].t), got = words(r.text || ""), pool = [...got];
        let hit = 0; for (const w of want) { const j = pool.findIndex((g) => g === w || (w.length > 4 && g.slice(0, 5) === w.slice(0, 5))); if (j >= 0) { hit++; pool.splice(j, 1); } }
        const share = want.length ? hit / want.length : 1, ok = share >= 0.75 || (want.length <= 2 && hit >= 1);
        report.push({ line: id, part: i, text: rs[i].t.trim(), heard: r.text, lang_detected: r.language_code, share: Math.round(share * 100) / 100, ok });
        if (!ok) failed.push({ clip: l.audio, part: i, lang, text: rs[i].t.trim(), heard: r.text });
      }
    }
    fs.writeFileSync(path.join(dir, "scribe-check.json"), JSON.stringify(report, null, 1));
    fs.writeFileSync(path.join(dir, "failed.json"), JSON.stringify(failed, null, 1));
    const bad = report.filter((x) => !x.ok);
    console.log(`${scene}: ${report.length} ${lang} parts, ${bad.length} not heard as written`);
    for (const b of bad) console.log(`   ${b.line} p${b.part} ${JSON.stringify(b.text)} → ${JSON.stringify(b.heard)}`);
  }
})();
