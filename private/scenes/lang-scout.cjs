/* Finding the Swahili and French narrators (private helper). Read only, except preview downloads:
     node .local/scenes/lang-scout.cjs     → .local/scenes/lang/info.json and preview clips in .local/scenes/lang/
   The key comes only from ELEVENLABS_API_KEY and is never printed. */
"use strict";
const fs = require("fs"), path = require("path");
const { call } = require("../../tools/elevenlabs.cjs");
const DIR = path.join(__dirname, "lang"); fs.mkdirSync(DIR, { recursive: true });
const pick = (v) => ({ name: v.name, id: v.voice_id, owner: v.public_owner_id, category: v.category, labels: v.labels, gender: v.gender || (v.labels || {}).gender,
  age: v.age || (v.labels || {}).age, accent: v.accent || (v.labels || {}).accent, language: v.language || (v.labels || {}).language, locale: v.locale,
  verified: (v.verified_languages || []).map((l) => [l.language, l.locale, l.accent, l.model_id].filter(Boolean).join("/")),
  desc: (v.description || "").replace(/\s+/g, " ").slice(0, 220), use: v.use_case, descriptive: v.descriptive, uses: v.cloned_by_count, chars1y: v.usage_character_count_1y, preview: v.preview_url });
async function grab(v, pre) {
  const f = `${pre}-${v.id}.mp3`; if (!v.preview || fs.existsSync(path.join(DIR, f))) return f;
  try { const a = await fetch(v.preview); if (a.ok) fs.writeFileSync(path.join(DIR, f), Buffer.from(await a.arrayBuffer())); } catch (e) { return null; }
  return f;
}
(async () => {
  const out = {};
  const models = await (await call("/v1/models")).json();
  out.models = models.filter((m) => m.can_do_text_to_speech).map((m) => ({ id: m.model_id, langs: (m.languages || []).map((l) => l.language_id) }));
  const mine = (await (await call("/v1/voices")).json()).voices.map(pick);
  out.mine = mine;
  for (const v of mine) if (/sw|swahili|kisw|kenya/i.test(JSON.stringify([v.labels, v.verified, v.name, v.desc, v.accent, v.language]))) v.file = await grab(v, "mine");
  const fr = new Map();
  for (const gender of ["female", "male"]) for (const sort of ["cloned_by_count", "usage_character_count_1y"]) {
    try { const r = await call(`/v1/shared-voices?page_size=30&language=fr&gender=${gender}&sort=${sort}`, {}, true); for (const v of (await r.json()).voices || []) fr.set(v.voice_id, pick(v)); } catch (e) { console.log("fr search failed", e.message); }
  }
  out.fr = [...fr.values()];
  for (const v of out.fr) v.file = await grab(v, "fr");
  const sw = new Map();
  try { const r = await call(`/v1/shared-voices?page_size=30&language=sw&sort=cloned_by_count`, {}, true); for (const v of (await r.json()).voices || []) sw.set(v.voice_id, pick(v)); } catch (e) { console.log("sw search failed", e.message); }
  out.sw = [...sw.values()];
  for (const v of out.sw) v.file = await grab(v, "sw");
  fs.writeFileSync(path.join(DIR, "info.json"), JSON.stringify(out, null, 1));
  console.log("models:", out.models.length, "· my voices:", mine.length, "· French library:", out.fr.length, "· Swahili library:", out.sw.length, "→ .local/scenes/lang/info.json");
})();
