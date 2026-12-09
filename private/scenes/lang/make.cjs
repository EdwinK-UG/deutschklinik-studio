/* The Swahili and French versions of the pilots (private: lesson text).
     node .local/scenes/lang/make.cjs            → k05-sw, k05-sw-long, k05-fr, k05-fr-long, k17-sw … (lines.json)
     node .local/scenes/lang/make.cjs --missing  → also lists every text still without a translation
   Each version is built from the English one of the same length, which has the same scenes, staging, boards and
   practice: the narrator's lines come from <lang>/<chapter>.json ("lines", written for that language, not
   translated word for word), every other text from its "strings" (English text → that language), the English
   example strips from "strips". The characters speak German as before (their recordings are copied), with a gloss in
   the new language. A board's timing anchor (`at`) is kept when its German words are in the new line, taken from
   "at" when given, and otherwise placed at the same share of the line as in English (reported). */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), HERE = __dirname, MISSING = process.argv.includes("--missing");
const read = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const plain = (t) => t.replace(/\{[a-z]+:([^}]*)\}/g, "$1");
// keys whose strings are German or ids, never translated
const KEEP_KEY = new Set(["audio", "hash", "who", "pic", "icon", "src", "kind", "part", "mark", "strip", "roles", "tiles", "ok", "end", "options", "chips", "first", "ask",
  "level", "chapter", "q", "sign", "cast", "say", "line", "trig", "face", "calm", "move", "pet", "ring", "hop", "want", "thing", "pre", "lang"]);
function* walk(x, p = []) {
  if (Array.isArray(x)) for (let i = 0; i < x.length; i++) yield* walk(x[i], p.concat(i));
  else if (x && typeof x === "object") for (const k of Object.keys(x)) yield* walk(x[k], p.concat(k));
  else if (typeof x === "string") yield p;
}
const get = (o, p) => p.reduce((a, k) => a[k], o), set = (o, p, v) => { get(o, p.slice(0, -1))[p[p.length - 1]] = v; };
// is this string something a learner reads in the explaining language?
function translatable(d, p) {
  const [top] = p, last = p[p.length - 1];
  if (["strips", "wheels", "signs", "names", "lines", "glosses"].includes(top)) return false;
  if (top === "lamps") return p[2] === 0;                              // [label, article, accusative article]
  if (top === "acts") return last === "name";
  if (top === "parts" || top === "why" || top === "cards" || top === "title" || top === "start") return true;
  if (top === "practice") return !p.some((k) => typeof k === "string" && KEEP_KEY.has(k));
  if (top === "boards") {
    if (last === "at" || p[p.length - 2] === "at") return false;      // anchors: handled apart
    return !["pic", "icon", "mark", "strip", "wheels"].some((k) => p.includes(k)) && !(p.includes("wheels"));
  }
  return false;
}
const report = [];
for (const ch of ["k05", "k17"]) for (const lang of ["sw", "fr"]) {
  const tf = path.join(HERE, lang, ch + ".json"); if (!fs.existsSync(tf)) { report.push(`${lang}/${ch}.json: not written yet`); continue; }
  const T = read(tf), strings = T.strings || {}, same = new Set(T.same || []);
  for (const form of ["-long"]) {            // long versions only (the short ones are archived, 24 Nov 2026)
    const src = `${ch}-en${form}`, dst = `${ch}-${lang}${form}`, key = form ? "long" : "short";
    const S = read(path.join(ROOT, src, "lines.json")), d = JSON.parse(JSON.stringify(S));
    // text that the German version shows too is German: it stays
    const G = read(path.join(ROOT, ch + form, "lines.json")), german = new Set([...walk(G)].map((p) => get(G, p)));
    const out = path.join(ROOT, dst), old = fs.existsSync(path.join(out, "lines.json")) ? read(path.join(out, "lines.json")) : { lines: {} };
    fs.mkdirSync(path.join(out, "audio"), { recursive: true });
    d.lang = lang; const miss = [], approx = [];
    for (const [id, l] of Object.entries(d.lines)) {
      if (l.who === "narrator") {
        const t = (T.lines || {})[`${key}:${id}`];
        if (!t) { miss.push(`line ${key}:${id}  ${S.lines[id].text}`); delete l.audio; delete l.hash; continue; }
        l.text = t; const o = old.lines[id];
        if (o && o.text === t && o.who === l.who && o.audio && fs.existsSync(path.join(out, o.audio))) { l.audio = o.audio; l.hash = o.hash; } else { delete l.audio; delete l.hash; }
      } else {
        if (l.en) { const g = strings[l.en]; if (g == null) miss.push(`gloss ${id}  ${JSON.stringify(l.en)}`); else l.gloss = g; delete l.en; }
        if (l.audio && fs.existsSync(path.join(ROOT, src, l.audio))) fs.copyFileSync(path.join(ROOT, src, l.audio), path.join(out, l.audio));
      }
    }
    for (const p of [...walk(d)]) {
      if (!translatable(d, p)) continue;
      const v = get(d, p); if (!/\p{L}/u.test(v) || same.has(v) || (german.has(v) && strings[v] == null)) continue;
      if (strings[v] != null) set(d, p, strings[v]); else miss.push(`string ${p.join(".")}  ${JSON.stringify(v)}`);
    }
    for (const [id, st] of Object.entries(T.strips || {})) if (d.strips && d.strips[id]) d.strips[id] = st;
    for (const id of Object.keys(d.strips || {})) if (/^en\d/.test(id) && !(T.strips || {})[id]) miss.push(`strip ${id}  ${JSON.stringify(d.strips[id])}`);
    // anchors: boards[<line id>] … at
    for (const [id, b] of Object.entries(d.boards || {})) {
      const nowT = plain(d.lines[id] ? d.lines[id].text : ""), wasT = plain(S.lines[id] ? S.lines[id].text : "");
      for (const p of [...walk(b)]) {
        const isAt = p[p.length - 1] === "at" || p[p.length - 2] === "at"; if (!isAt) continue;
        const a = get(b, p), over = (T.at || {})[`${key}:${id}:${p.join(".")}`] ?? (T.at || {})[`${key}:${id}:${a}`];
        if (over != null) { set(b, p, over); if (typeof over === "string" && !nowT.includes(over)) miss.push(`anchor ${key}:${id} ${JSON.stringify(over)} not in the line`); continue; }
        if (nowT.includes(a)) continue;
        const i = wasT.indexOf(a), share = i < 0 ? 0 : Math.round((i / Math.max(1, wasT.length)) * 100) / 100;
        set(b, p, share); approx.push(`${key}:${id}:${p.join(".")} ${JSON.stringify(a)} → ${share}`);
      }
    }
    fs.writeFileSync(path.join(out, "lines.json"), JSON.stringify(d, null, 1));
    const n = Object.values(d.lines).filter((l) => l.who === "narrator"), todo = n.filter((l) => !l.audio).length;
    report.push(`${dst}: ${n.length} narrator lines (${todo} to record), ${miss.length} missing, ${approx.length} anchors placed by share`);
    if (MISSING) report.push(...miss.map((m) => "   - " + m), ...approx.map((m) => "   ~ " + m));
  }
}
console.log(report.join("\n"));
