/* Victoria's short German phrases: which way of recording sounds German? Variants per phrase, 2 takes each.
     node .local/scenes/lang/detest.cjs   → .local/scenes/lang/detest/<phrase>-<variant>-<take>.mp3 */
"use strict";
const fs = require("fs"), path = require("path");
const { speak } = require("../../../tools/elevenlabs.cjs");
const V = "O31r762Gb3WFygrEOGh0", S = { stability: 0.55, similarity_boost: 0.75, style: 0, use_speaker_boost: true, speed: 0.95 };
const PH = ["du kannst", "den Ball", "gut tanzen", "ihr könnt", "Man darf, man muss"];
const CTX = { previous_text: "Auf Deutsch sagt man:", next_text: "Das ist Deutsch." };
const VARS = {
  v4: { model: "eleven_v4", extra: { language_code: "de" } },
  v4ctx: { model: "eleven_v4", extra: { language_code: "de", ...CTX } },
  turbo: { model: "eleven_turbo_v2_5", extra: { language_code: "de" } },
  turboctx: { model: "eleven_turbo_v2_5", extra: { language_code: "de", ...CTX } },
  multi: { model: "eleven_multilingual_v2", extra: { ...CTX } },
};
const dir = path.join(__dirname, "detest"); fs.mkdirSync(dir, { recursive: true });
(async () => {
  for (const p of PH) for (const [k, v] of Object.entries(VARS)) for (const t of [0, 1]) {
    const f = path.join(dir, `${p.replace(/[^a-zäöü]+/gi, "_")}-${k}-${t}.mp3`); if (fs.existsSync(f)) continue;
    fs.writeFileSync(f, (await speak(p, V, v.model, { voice_settings: S, ...v.extra })).bytes);
  }
  console.log("DETEST-DONE");
})();
