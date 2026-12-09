/* One-off (25 Nov 2026): render the Azure audio again after azure-tts.cjs began setting the clip edges (Azure had
   left ~0.85 s of silence after every clip). Whole narrator lines of the Azure scenes; the German parts of the Swahili
   duet (spoken by Katja) and the rejoined clips. The text, voice and hash stay the same.
     node .local/scenes/lang/azure-rerender.cjs k05-en-long k17-en-long k05-fr-long k17-fr-long k05-sw-long k17-sw-long */
"use strict";
const fs = require("fs"), path = require("path");
const { runs, join } = require("../../../tools/split-voice.cjs"), { isAzure, speakAzure } = require("../../../tools/azure-tts.cjs");
const ROOT = path.join(__dirname, ".."), V = JSON.parse(fs.readFileSync(path.join(ROOT, "voices.json"), "utf8"));
(async () => {
  for (const scene of process.argv.slice(2)) {
    const dir = path.join(ROOT, scene), d = JSON.parse(fs.readFileSync(path.join(dir, "lines.json"), "utf8")), lang = d.lang || "en";
    const voice = V[{ en: "narrator", fr: "narrator-fr", sw: "narrator-sw" }[lang]], deVoice = V.narrator; let n = 0;
    for (const [id, l] of Object.entries(d.lines)) {
      if (l.who !== "narrator" || !l.audio) continue;
      const file = path.join(dir, l.audio);
      if (isAzure(voice)) { await speakAzure(runs(l.text, lang), voice, file, lang); n++; continue; }
      const pd = file + ".parts"; if (!fs.existsSync(pd) || !isAzure(deVoice)) continue;
      const rs = JSON.parse(fs.readFileSync(path.join(pd, "runs.json"), "utf8"));
      for (let i = 0; i < rs.length; i++) if (rs[i].lang === "de") { await speakAzure([rs[i]], deVoice, path.join(pd, `p${i}.mp3`), "de"); n++; }
      join(pd, rs.length, file, true);
    }
    console.log(scene, "rendered", n);
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
