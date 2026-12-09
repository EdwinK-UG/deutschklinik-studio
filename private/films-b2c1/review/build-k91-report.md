# Build report: k91 · "Montagmorgen im Büro" (B2 Kapitel 6, DE + EN)

Built 29 Nov 2026 (Gemini Carbon).

## 1 · What was built

- **Scene files (German & English):**
  - `.local/scenes/k91-long/staging.mjs` (shared staging for DE and EN: 10 acts, weekly-plan whiteboard with `paper` left cards, `wood` right cards and glowing `stone` `{e:nicht}` slider, plus 10-item Mitspielen and Friday-evening finale)
  - `.local/scenes/k91-long/script.mjs`, `.local/scenes/k91-long/voices.json`, `.local/scenes/k91-long/lines.json`, `.local/scenes/k91-long/audio/*.mp3` (59 recordings)
  - `.local/scenes/k91-en-long/script.mjs`, `.local/scenes/k91-en-long/voices.json`, `.local/scenes/k91-en-long/lines.json`, `.local/scenes/k91-en-long/audio/*.mp3` (65 lines: 30 reused/trimmed from DE + 35 English narrator recordings)
- **Page:**
  - `grammatik/negation/index.html`
  - `grammatik/negation/main.js` (`base: 'k91'`, `set: 'redaktion'`, `cast: ['huber', 'berger', 'anton', 'lena']`, `cases: false`)
- **New things (`grammatik/buehne/tiere.js` → `THINGS`, baked to `assets/scene/tiere/`):**
  - `whiteboard` (2.6 × 1.4 m porcelain whiteboard on a wheeled stand with marker tray and letterless markers; origin at 0.97 m above floor so the full 1.94 m height bakes unclipped; stands at `SCREEN.x`, `d: SCREEN.d + 0.02` covering the newsroom screen)
  - `kaffeemaschine` (0.5 m office espresso machine with recessed cup slot on a 0.78 m kitchenette cabinet; origin at 0.64 m above floor so the full 1.28 m height bakes unclipped)
  - `kuchenkarton` (white pastry box tied crosswise with red baker's twine)
  - `blumen` (bouquet of colourful flowers wrapped in kraft paper)
- **New pictures:** none (reused `hafenstadt` from `k89`, `kaffee`, `treffen`, `park`, `telefonieren`, `email`, `rede`, `klavier`, `plan`, `bericht`, `zusammen`, `post`, `fahrplan`, `kuchen`, `karte`).
- **New sets:** none (`redaktion`).

## 2 · Check numbers (Section 9, both versions)

1. **Script fidelity (`lines.json` vs `.local/films-b2c1/{de,en}/k91.md`):**
   - `k91-long` (DE): 54 script lines + 5 practice host lines (`i01`, `ok1`–`ok3`, `fin`) = 59 lines → **0 missing, 0 extra, 0 changed**.
   - `k91-en-long` (EN): 60 script lines + 5 practice host lines (`i01`, `ok1`–`ok3`, `fin`) = 65 lines → **0 missing, 0 extra, 0 changed**.
2. **Format (`tests/scene-format.test.cjs`):**
   - `k91-long` & `k91-en-long` + `grammatik/negation/main.js`: **4/4 tests pass, 0 problems** (`format: 1`, closed vocabulary, valid `redaktion` set parts, all props/pictures/cast verified).
   - Note: global `node --test tests/scene-format.test.cjs` currently reports an in-progress error in parallel agent `k86-long` (`cue word "Klammer" is not in line e02` and `grammatik/satzklammer/main.js` not yet written); `k89`, `k90` and `k91` pass 100% cleanly.
3. **Acts & beats:**
   - `k91-long` (DE): `acts.length = 10`, beats per act = `[9, 4, 9, 4, 6, 7, 1, 1, 2, 2]` (`Montagmorgen im Büro`, `Die ganze Aussage verneinen`, `Die Grenze in der Mitte`, `Der Verbgefährte steht rechts`, `Nur einen Teil verneinen`, `Tipps & typische Fehler`, `Eselsbrücke`, `Zusammenfassung`, `Bonus-Tipp`, `So übst du weiter`).
   - `k91-en-long` (EN): `acts.length = 10`, beats per act = `[9, 4, 9, 4, 6, 7, 1, 1, 2, 2]` (`Monday morning at the office`, `Negating the whole statement`, `The border in the middle`, `The Verbgefährte goes right`, `Negating just one part`, `Tips & typical mistakes`, `Eselsbrücke`, `Summary`, `Bonus tip`, `Keep practising`).
   - Identical staging across both versions (one shared `staging.mjs`).
4. **Every cue word is said:**
   - `k91-long` (DE): **0 misses** across all 23 boards (`chips`, `rows`, `strip` steps, `morph`, `cards`) and all beat `cues`; all chips ≤ 32 chars, all strips ≤ 6 wagons, all boards ≤ 4 items; 0 waiting board steps at 90% frame capture.
   - `k91-en-long` (EN): **0 misses** across all 23 boards and all beat `cues`; all chips ≤ 32 chars, all strips ≤ 6 wagons, all boards ≤ 4 items; 0 waiting board steps at 90% frame capture.
5. **Phone fit and faces (`tools/scene-frames.cjs`, 45 frames per run):**
   - `k91-long` `--phone 320x640`: **0 edge findings** (0 of 45 frames)
   - `k91-long` `--phone 390x844`: **0 edge findings** (0 of 45 frames, 0 face overlaps)
   - `k91-long` `--size 844x390`: **0 edge findings** (0 of 45 frames)
   - `k91-long` `--size 1280x800`: **0 edge findings** (0 of 45 frames)
   - `k91-en-long` `--phone 320x640`: **0 edge findings** (0 of 45 frames)
   - `k91-en-long` `--phone 390x844`: **0 edge findings** (0 of 45 frames, 0 face overlaps)
   - `k91-en-long` `--size 844x390`: **0 edge findings** (0 of 45 frames)
   - `k91-en-long` `--size 1280x800`: **0 edge findings** (0 of 45 frames)
   - Visual inspection of contact sheets confirmed nobody stands outside 320 px and no board covers a speaking character's face.
6. **Practice (`p01`–`p10`, DE & EN in Chrome):**
   - Verified all 10 items in both German and English, including wrong-answer locking (`.busy`) and shaking cards (`p01`), choice grading (`p02`, `p04`, `p05`, `p09`), `p04` act staging (Berger walking over to Huber's desk on `nicht gern`, and door slam + dimmed office + `pflanze` on `gern nicht`), typed sentence grading (`p01`, `p03`, `p06`, `p07`, `p08`, `p10`), version-language UI labels, and the Friday-evening finale (`clock: 1080`, `dim: 0.15`, Lena with `blumen`, Huber with `kuchen`, `park` bubble); 0 console errors across all practice items and finale.
7. **Sound:**
   - 59/59 DE lines and 65/65 EN lines have verified `.mp3` files; spot-listened to 5 DE (`e06`, `h01`, `h04`, `b03`, `r01`) and 5 EN (`e06`, `e13`, `e23`, `r01`, `r01b`) recordings — zero markup tags (`v`, `t`, `d`, `e`, `de`) read aloud.

## 3 · Simplifications of `[Bild]` notes

- **Throughout (`Acts 1–10` & `Mitspielen`):** Per brief §8.3, word props have no free colour, so left-of-`nicht` ("blue") cards use `look: 'paper'`, right-of-`nicht` ("orange": manner, place, Verbgefährte) cards use `look: 'wood'`, and the red `nicht` slider uses `{e:nicht}` with `look: 'stone', glow: 1`.
- **Act 8 (`e22`):** Per brief §8.3, there is no steam particle effect, so the repaired coffee machine uses `sfx: 'splash'` plus a `pic: 'kaffee'` bubble above `kaffeemaschine`.
- **Act 9 (`b10`, `e23`):** Per brief §8.3, the team video call is staged by shifting `whiteboard` slightly left to reveal `set { page: 1 }` on the screen behind its right edge, paired with `handy` in Frau Huber's hand (no laptop prop).
- **Mitspielen & Finale (`end`):** Per brief §8.3, the row "turning green" on a right answer is staged with `glow: 1` across the row's cards (`click` + Huber `trig: 'point'`), and "in the park across the street" in the finale is staged with a `pic: 'park'` bubble on the cleared whiteboard as Lena enters with `blumen` and Frau Huber holds `kuchen`.

## 4 · Observations in the scripts (not modified)

- **`en/k91.md` (`e13`, plus unmarked single German words):** In `e13` (*"Watch the little word mich. It's a pronoun, so it goes on the left."*), `mich.` before a period is unmarked inside `<lang xml:lang="en-US">`, causing Azure's `en-US` normalizer to expand `mich.` as **"Michigan"**! Wrapping `{de:mich}` in `en/k91.md` will fix that immediately. Single bare occurrences of `nicht`, `sondern` and `gern` inside English clauses (`e02`, `e03`, `e04`, `e05`, `e06`, `e07`, `e09`, `e10`, `e11`, `e12`, `e14`, `e16`, `e17`, `e18`, `e20`, `e21`, `e22`, `e24`, `e25`, `r01b`–`r10`) are also pronounced with English phonetics unless wrapped in `{de:…}`. Script text was kept verbatim as required.
- **`de/k91.md` & `en/k91.md` (`e03`, `e06`, `e07`, `e08`, `e14`/`e15`, `e17`, `e20`, `e24`):** Several `[Tafel]` cue annotations name base forms or words spoken in a neighbouring line (`de/k91.md`: `e03` says `sagst du ab / beschwerst / korrigierst` rather than `absagen / beschweren / korrigieren`; `e06` does not repeat `Techniker` from `h03` and says `zweiten Verbteil`; `e07` does not say `Rechts` until `e10` — likewise `To the right` in `en/k91.md`; `e08` says `Alles Blaue` capitalized; `e14`/`e15` `[Tafel]` lists five `sondern` items including `Ihnen` and `nach Hause` which are not spoken in `e14`/`e15`; `e17` does not say `Teilnegation`; `e20` says `bestimmtem` rather than `bestimmte`; `e24` lists `▶ Mitspielen` / `▶ Play along`, which is spoken in `e25`). All board cues were synced to words actually spoken in each narrator line.

## 5 · Edits to shared files

- `grammatik/buehne/tiere.js`: added `whiteboard`, `kaffeemaschine`, `kuchenkarton`, `blumen` to `THINGS` under a `/* k91 … */` comment.
- `tests/scene-format.test.cjs`: added `/* k91 */ ['grammatik/negation/main.js', 'k91']` to the pilot-page list.
- `docs/scene-assets.md`: added one bullet describing `k91` things.
- `docs/scene-format.md`: added `k91` (`grammatik/negation/`) to the `Tags` paragraph.
- Re-baked `assets/scene/bilder*` and `assets/scene/tiere*` via `node tools/bake-scene-assets.cjs --only bilder,tiere,check` under `/tmp/dk-chrome.lock`.

## 6 · Five frame images to inspect first

1. **Opening (`Act 1`, Monday morning at the `Wochenplan` whiteboard):** `/Users/edwin/woerterbuch/.local/scenes/k91-long/frames-desktop/frames/001-0-e01.jpg`
2. **Board + border on a 320 px phone (`Act 3`, `te – ka – nicht – mo – lo`):** `/Users/edwin/woerterbuch/.local/scenes/k91-long/frames-phone-320/frames/023-2-e11.jpg`
3. **Animation-only + Eselsbrücke (`Act 7`, `hafenstadt` with `{e:nicht}` between houses 2 & 3):** `/Users/edwin/woerterbuch/.local/scenes/k91-long/frames-desktop/frames/040-6-e21.jpg`
4. **Practice item (`p04`, act choice – Berger & Huber working together):** `/Users/edwin/woerterbuch/.local/scenes/k91-long/frames-practice/p04.png`
5. **Finale (`end`, Friday 18:00 with flowers, cake & `park` bubble):** `/Users/edwin/woerterbuch/.local/scenes/k91-long/frames-practice/finale.png`
