# Build report: k90 · "Das Schachfest" (B2 Kapitel 5, DE + EN)

Built 29 Nov 2026 (Gemini Carbon).

## 1 · What was built

- **Scene files (German & English):**
  - `.local/scenes/k90-long/staging.mjs` (shared staging for DE and EN: 10 acts, six-chair row with reserved seat, festival props, five-board simultaneous chess Mitspielen)
  - `.local/scenes/k90-long/script.mjs`, `.local/scenes/k90-long/voices.json`, `.local/scenes/k90-long/lines.json`, `.local/scenes/k90-long/audio/*.mp3` (53 recordings)
  - `.local/scenes/k90-en-long/script.mjs`, `.local/scenes/k90-en-long/voices.json`, `.local/scenes/k90-en-long/lines.json`, `.local/scenes/k90-en-long/audio/*.mp3` (59 lines: 24 reused/trimmed from DE + 35 English narrator recordings)
- **Page:**
  - `grammatik/begleiter/index.html`
  - `grammatik/begleiter/main.js` (`base: 'k90'`, `set: 'dorf'`, `cast: ['opa', 'berger', 'huber']`, `cases: false`)
- **New things (`grammatik/buehne/tiere.js` → `THINGS`, baked to `assets/scene/tiere/`):**
  - `klappstuhl` (wooden folding chair, 0.85 m, side view; word props sit at y = 0.56 m)
  - `klapptisch` (folding table with painted chessboard, 0.75 m)
  - `dame`, `dameschwarz` (garden-chess queens, 0.55 m, cream and dark charcoal)
  - `koenig`, `koenigschwarz` (garden-chess kings, 0.58 m, cream and dark charcoal)
  - `bauer`, `bauerschwarz` (garden-chess pawns, 0.35 m, cream and dark charcoal)
  - `geigenkoffer` (vintage brown violin case, 0.72 m)
  - `koffer` (small brown leather suitcase, 0.42 m)
  - `glas` (empty, semi-transparent drinking glass, 0.32 m)
  - `glasvoll` (same glass filled with a bright citrus-amber drink, 0.32 m)
  - `banner` (2.4 m cloth banner stretched between two wooden poles, origin at 0.9 m above floor so the full 1.8 m height bakes unclipped; text shown via a `paper` prop)
- **New pictures (`grammatik/buehne/bilder.js` → `BILDER`, baked to `assets/scene/bilder/`):**
  - `skateboard` (teenager riding a skateboard along a park path; still)
  - `radiohoeren` (man listening to a small table radio; still)
  - `spanisch` (couple chatting at an outdoor coffee stand with two letterless speech bubbles; still)
  - `yoga` (woman stretching in tree pose on a purple yoga mat; still)
- **New sets:** none (`dorf`).

## 2 · Check numbers (Section 9, both versions)

1. **Script fidelity (`lines.json` vs `.local/films-b2c1/{de,en}/k90.md`):**
   - `k90-long` (DE): 48 script lines + 5 practice host lines (`i01`, `ok1`–`ok3`, `fin`) = 53 lines → **0 missing, 0 extra, 0 changed**.
   - `k90-en-long` (EN): 54 script lines + 5 practice host lines (`i01`, `ok1`–`ok3`, `fin`) = 59 lines → **0 missing, 0 extra, 0 changed**.
2. **Format (`tests/scene-format.test.cjs`):**
   - `k90-long` & `k90-en-long` + `grammatik/begleiter/main.js`: **4/4 tests pass, 0 problems** (`format: 1`, closed vocabulary, valid `dorf` set parts, all props/pictures/cast verified).
3. **Acts & beats:**
   - `k90-long` (DE): `acts.length = 10`, beats per act = `[7, 3, 5, 5, 6, 6, 1, 2, 1, 2]` (`Das Schachfest`, `Was ist ein Verbgefährte?`, `Nomen ohne Artikel und Verb + Verb`, `Adjektive und feste Präpositionen`, `Funktionsverbgefüge`, `Tipps & typische Fehler`, `Eselsbrücke`, `Zusammenfassung`, `Bonus-Tipp`, `So übst du weiter`).
   - `k90-en-long` (EN): `acts.length = 10`, beats per act = `[7, 3, 5, 5, 6, 6, 1, 2, 1, 2]` (`The chess festival`, `What is a Verbgefährte?`, `Nouns without an article, and verb + verb`, `Adjectives and fixed prepositions`, `Funktionsverbgefüge`, `Tips & typical mistakes`, `Eselsbrücke`, `Summary`, `Bonus tip`, `Keep practising`).
   - Identical staging across both versions (one shared `staging.mjs`).
4. **Every cue word is said:**
   - `k90-long` (DE): **0 misses** across all 23 boards (`chips`, `rows`, `strip` steps, `morph`, `cards`) and all beat `cues`; all chips ≤ 32 chars, all strips ≤ 6 wagons, all boards ≤ 4 items; 0 waiting board steps at 90% frame capture.
   - `k90-en-long` (EN): **0 misses** across all 23 boards and all beat `cues`; all chips ≤ 32 chars, all strips ≤ 6 wagons, all boards ≤ 4 items; 0 waiting board steps at 90% frame capture.
5. **Phone fit and faces (`tools/scene-frames.cjs`, 39 frames per run):**
   - `k90-long` `--phone 320x640`: **0 edge findings** (0 of 39 frames)
   - `k90-long` `--phone 390x844`: **0 edge findings** (0 of 39 frames)
   - `k90-long` `--size 844x390`: **0 edge findings** (0 of 39 frames)
   - `k90-long` `--size 1280x800`: **0 edge findings** (0 of 39 frames, 0 face overlaps)
   - `k90-en-long` `--phone 320x640`: **0 edge findings** (0 of 39 frames)
   - `k90-en-long` `--phone 390x844`: **0 edge findings** (0 of 39 frames)
   - `k90-en-long` `--size 844x390`: **0 edge findings** (0 of 39 frames)
   - `k90-en-long` `--size 1280x800`: **0 edge findings** (0 of 39 frames, 0 face overlaps)
   - Visual inspection of contact sheets confirmed nobody stands outside 320 px and no board covers a speaking character's face.
6. **Practice (`p01`–`p10`, DE & EN in Chrome):**
   - Verified all 10 items in both German and English, including wrong-answer locking (`.busy`) and chess-piece tipping on wrong answers (`p01`, `p06`), choice staging (`p02`, `p05`, `p06`, `p09`), tile ordering (`p01`, `p03`, `p07`, `p08`), typed sentence grading (`p04`, `p10`), version-language UI labels, and the evening Simultaneous Chess finale (`dim 0.3`, `lampen` bubble, Berger handing Opa `tasse`, bowing garden chess pieces, `lambHop`); 0 console errors across all practice items and finale.
7. **Sound:**
   - 53/53 DE lines and 59/59 EN lines have verified `.mp3` files; spot-listened to 5 DE (`e02`, `o02`, `b03`, `e14`, `r01`) and 5 EN (`e05`, `e14`, `e23`, `r01`, `r01b`) recordings — zero markup tags (`v`, `t`, `e`, `de`) read aloud.

## 3 · Simplifications of `[Bild]` notes

- **Throughout (`e02`, `e05`, `e06`, `e10`, `e15`, `e20`):** Per brief §8.2, no gold ribbon connects the Verbgefährte and its verb; instead, both props `glow` together and `move` synchronously onto the reserved fifth chair and sixth chair.
- **Act 5 (`e14`, `e15`):** Per brief §8.2, since a thing cannot `morph`, filling the empty verb glass removes `glas` (`prop({ gl: null })`) and pops `glasvoll` in at the exact same coordinates when `"Entscheidung"` moves onto `"treffen"`.
- **Finale (`end`):** Per brief §8.2, the tournament trophy is staged with Herr Berger handing Opa a glowing `tasse` cup under the `lampen` fairy-lights picture bubble while the garden chess pieces bow (`rot: ±0.25`) and the meadow lamb hops (`lambHop: 1`).

## 4 · Observations in the scripts (not modified)

- **`de/k90.md` (`e10`, `e14`, `e15`, `e20`, `e23`):** Five `[Tafel]` cue annotations name words that differ slightly from the narrator line (`e10` note says `at "mit Artikel"` while `e10` says `"einen Artikel"`; `e14` note says `at "feste Verbindungen"` while `e14` says `"Funktionsverbgefüge"`; `e15` note says `at "trennen"` while `e15` says `"getrennt"`; `e20` note says `at "danach"` lowercase while `e20` says `"Danach"` capitalized; `e23` note lists `"▶ Mitspielen" (at "Mitspielen")` while `"Mitspielen"` is spoken in `e24`). Board cues were matched to the exact spoken words in each narrator line.
- **`en/k90.md` (`e05`, `e14`, `r01b`):** Single German words appear unmarked inside English runs (`Spielen` in `e05`: *"In German, Schach and Spielen belong together..."*, `Herr Berger` in `e14`: *"Herr Berger loves..."* where `split-voice.cjs` groups `"Herr Berger loves"` so `"loves"` leans German, and unmarked `Schach` in `r01b`). Script text was kept word-for-word as required.

## 5 · Edits to shared files

- `grammatik/buehne/tiere.js`: added `klappstuhl`, `klapptisch`, `dame`, `dameschwarz`, `koenig`, `koenigschwarz`, `bauer`, `bauerschwarz`, `geigenkoffer`, `koffer`, `glas`, `glasvoll`, `banner` to `THINGS` under a `/* k90 … */` comment.
- `grammatik/buehne/bilder.js`: added `skateboard`, `radiohoeren`, `spanisch`, `yoga` to `BILDER` under a `// k90 …` comment.
- `tests/scene-format.test.cjs`: added `/* k90 */ ['grammatik/begleiter/main.js', 'k90']` to the pilot-page list.
- `docs/scene-assets.md`: added one bullet describing `k90` things and pictures.
- `docs/scene-format.md`: added `k90` (`grammatik/begleiter/`) to the `Tags` paragraph.
- Re-baked `assets/scene/bilder*` and `assets/scene/tiere*` via `node tools/bake-scene-assets.cjs --only bilder,tiere,check` under `/tmp/dk-chrome.lock`.

## 6 · Five frame images to inspect first

1. **Opening (`Act 1`, village chess festival & reserved chair row):** `/Users/edwin/woerterbuch/.local/scenes/k90-long/frames-desktop/frames/001-0-e01.jpg`
2. **Board + 4 festival bubbles on a 320 px phone (`Act 3`, `e08`):** `/Users/edwin/woerterbuch/.local/scenes/k90-long/frames-phone-320/frames/011-2-e08.jpg`
3. **Animation-only + board moment (`Act 5`, `glasvoll` + banner + `eine Entscheidung` on reserved chair):** `/Users/edwin/woerterbuch/.local/scenes/k90-long/frames-desktop/frames/026-4-e15.jpg`
4. **Practice item (`p06`, act choice at the microphone):** `/Users/edwin/woerterbuch/.local/scenes/k90-long/frames-practice/p06.png`
5. **Finale (`end`, evening meadow with `lampen`, trophy cup & bowing chess pieces):** `/Users/edwin/woerterbuch/.local/scenes/k90-long/frames-practice/finale.png`
