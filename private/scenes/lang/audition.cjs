/* Audition for the Swahili and French narrators: one mixed line per voice and model, each language run spoken alone
   with its language enforced, then joined (as tools/split-voice.cjs does). Output: .local/scenes/lang/aud/<lang>-<voice>-<model>/
     node .local/scenes/lang/audition.cjs */
"use strict";
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const { speak } = require("../../../tools/elevenlabs.cjs");
const S = { stability: 0.55, similarity_boost: 0.75, style: 0, use_speaker_boost: true, speed: 0.95 };
const PLAN = [
  { lang: "sw", text: "Sasa Liv anaongeza kitenzi cha namna: {de:ich will} – yaani, nataka. Sikiliza kinachotokea kwa sentensi yake. {de:Ich will heute Suppe kochen.}",
    voices: { mohammed: "ezWcjzmShLr2IarIA07u" }, models: ["eleven_v4", "eleven_v3"] },
  { lang: "fr", text: "Maintenant, Liv ajoute un verbe de modalité : {de:ich will} – je veux. Écoute bien ce qui arrive à sa phrase. {de:Ich will heute Suppe kochen.}",
    voices: { jeanne: "txtf1EDouKke753vN8SL", marie: "sANWqF1bCMzR6eyZbCGw", victoria: "O31r762Gb3WFygrEOGh0", camille: "hFgOzpmS0CMtL2to8sAl" }, models: ["eleven_turbo_v2_5", "eleven_v4"] },
];
const runs = (text, base) => { const out = []; let m; const re = /\{[a-z]+:([^}]*)\}|([^{]+)/g;
  while ((m = re.exec(text))) { const lang = m[1] != null ? "de" : base, t = m[1] != null ? m[1] : m[2], last = out[out.length - 1];
    if (last && last.lang === lang) last.t += t; else if (!/\p{L}/u.test(t) && last) last.t += t; else out.push({ lang, t }); }
  return out.filter((r) => /\p{L}/u.test(r.t)); };
(async () => {
  for (const p of PLAN) for (const [name, id] of Object.entries(p.voices)) for (const model of p.models) {
    const dir = path.join(__dirname, "aud", `${p.lang}-${name}-${model}`); fs.mkdirSync(dir, { recursive: true });
    const rs = runs(p.text, p.lang); fs.writeFileSync(path.join(dir, "runs.json"), JSON.stringify(rs, null, 1));
    try {
      for (let i = 0; i < rs.length; i++) if (!fs.existsSync(path.join(dir, `p${i}.mp3`))) fs.writeFileSync(path.join(dir, `p${i}.mp3`), (await speak(rs[i].t.trim(), id, model, { voice_settings: S, language_code: rs[i].lang })).bytes);
      const list = rs.map((_, i) => path.join(dir, `p${i}.mp3`));
      execFileSync("ffmpeg", ["-v", "error", "-y", ...list.flatMap((f) => ["-i", f]), "-filter_complex", `${list.map((_, i) => `[${i}:a]`).join("")}concat=n=${list.length}:v=0:a=1`, "-ac", "1", "-b:a", "96k", path.join(dir, "all.mp3")]);
      console.log("ok", p.lang, name, model);
    } catch (e) { console.log("FAILED", p.lang, name, model, String(e.message).slice(0, 200)); }
  }
  console.log("AUDITION-DONE");
})();
