# Build report: k89 · "Der Abend vor der Prüfung" (B2 Kapitel 4, DE + EN)

Built 29 Nov 2026 (Gemini Carbon).

## 1 · What was built

- **Scene files (German & English):**
  - `.local/scenes/k89-long/staging.mjs` (shared staging for DE and EN: 9 acts, props, Mitspielen staging)
  - `.local/scenes/k89-long/script.mjs`, `.local/scenes/k89-long/voices.json`, `.local/scenes/k89-long/lines.json`, `.local/scenes/k89-long/audio/*.mp3` (56 recordings)
  - `.local/scenes/k89-en-long/script.mjs`, `.local/scenes/k89-en-long/voices.json`, `.local/scenes/k89-en-long/lines.json`, `.local/scenes/k89-en-long/audio/*.mp3` (63 lines: 29 reused/trimmed from DE + 34 English narrator recordings)
- **Page:**
  - `grammatik/angaben/index.html`
  - `grammatik/angaben/main.js` (`base: 'k89'`, `set: 'wohnung'`, `cast: ['lena', 'adler']`, `sets: ['dorf']`, `cases: false`)
- **New things (`grammatik/buehne/tiere.js` → `THINGS`, baked to `assets/scene/tiere/`):**
  - `fachregal` (1.6 m wooden four-compartment shelf on a low cabinet, origin at 0.85 m above floor so the full 1.7 m height bakes unclipped; painted blue clock, red question mark, green open hand, yellow map pin; compartment centres at x offsets −0.6, −0.2, 0.2, 0.6 m, y 1.3 m)
  - `lernkarten` (messy stack of index cards, 0.25 m)
  - `radio` (small retro kitchen radio, 0.3 m)
- **New pictures (`grammatik/buehne/bilder.js` → `BILDER`, baked to `assets/scene/bilder/`):**
  - `glatteis` (icy pavement, stuck car, woman walking carefully; seamless 2 s loop, seam = 0)
  - `pruefung` (young woman writing an exam at a desk under a sloping attic roof; still, used with `tone: 'sepia'`)
  - `schlossberg` (original hilltop castle above an old town with river and bridge; still)
  - `karte` (stylised outline map of Germany with a south-west dot; still)
  - `hafenstadt` (sunny harbour town with four beach houses painted blue, red, green and yellow, symmetrically spaced around x = 80; still, also ready for `k91`)
- **New sets:** none (`wohnung` + `sets: ['dorf']`).

## 2 · Check numbers (Section 9, both versions)

1. **Script fidelity (`lines.json` vs `.local/films-b2c1/{de,en}/k89.md`):**
   - `k89-long` (DE): 51 script lines + 5 practice host lines (`i01`, `ok1`–`ok3`, `fin`) = 56 lines → **0 missing, 0 extra, 0 changed**.
   - `k89-en-long` (EN): 58 script lines + 5 practice host lines (`i01`, `ok1`–`ok3`, `fin`) = 63 lines → **0 missing, 0 extra, 0 changed**.
2. **Format (`tests/scene-format.test.cjs`):**
   - `k89-long` & `k89-en-long` + `grammatik/angaben/main.js`: **4/4 tests pass, 0 problems** (`format: 1`, closed vocabulary, valid set parts for both `wohnung` and `dorf`, all props/pictures/cast verified).
3. **Acts & beats:**
   - `k89-long` (DE): `acts.length = 9`, beats per act = `[8, 8, 8, 7, 6, 1, 1, 1, 2]` (`Der Abend vor der Prüfung`, `Vier Fragen, vier Fächer`, `Was ist beweglich – und was nie?`, `Mehrere Zeiten, mehrere Orte`, `Tipps & typische Fehler`, `Eselsbrücke`, `Zusammenfassung`, `Bonus-Tipp`, `So übst du weiter`).
   - `k89-en-long` (EN): `acts.length = 9`, beats per act = `[8, 8, 8, 7, 6, 1, 1, 1, 2]` (`The evening before the exam`, `Four questions, four compartments`, `What can move, and what never can`, `Several times, several places`, `Tips & typical mistakes`, `Eselsbrücke`, `Summary`, `Bonus tip`, `Keep practising`).
   - Identical staging across both versions (one shared `staging.mjs`).
4. **Every cue word is said:**
   - `k89-long` (DE): **0 misses** across all 23 boards (`chips`, `rows`, `strip` steps, `morph`, `cards`) and all beat `cues`; all chips ≤ 32 chars, all strips ≤ 6 wagons, all boards ≤ 4 items.
   - `k89-en-long` (EN): **0 misses** across all 23 boards and all beat `cues`; all chips ≤ 32 chars, all strips ≤ 6 wagons, all boards ≤ 4 items.
5. **Phone fit and faces (`tools/scene-frames.cjs`, 41 frames per run):**
   - `k89-long` `--phone 320x640`: **0 edge findings** (0 of 41 frames)
   - `k89-long` `--phone 390x844`: **0 edge findings** (0 of 41 frames)
   - `k89-long` `--size 844x390`: **0 edge findings** (0 of 41 frames)
   - `k89-long` `--size 1280x800`: **0 edge findings** (0 of 41 frames)
   - `k89-en-long` `--phone 320x640`: **0 edge findings** (0 of 41 frames)
   - `k89-en-long` `--phone 390x844`: **0 edge findings** (0 of 41 frames)
   - `k89-en-long` `--size 844x390`: **0 edge findings** (0 of 41 frames)
   - `k89-en-long` `--size 1280x800`: **0 edge findings** (0 of 41 frames)
   - Visual inspection of contact sheets confirmed nobody stands outside 320 px and no board covers a speaking character's face.
6. **Practice (`p01`–`p10`, DE & EN in Chrome):**
   - Verified all 10 items in both German and English, including wrong-answer locking (`.busy`), two-option choice behaviour (`p03`, `p04`), typed phrase/sentence grading (`p05`, `p07`, `p08`, `p09`), tile ordering (`p06`, `p10`), version-language UI labels, and the evening certificate finale; 0 console errors in normal play.
7. **Sound:**
   - 56/56 DE lines and 63/63 EN lines have verified `.mp3` files; spot-listened to 5 DE (`e02`, `e06`, `l01`, `d03`, `r01`) and 5 EN (`e03`, `e07`, `e23`, `r01`, `r01b`) recordings — zero markup tags (`v`, `t`, `de`) read aloud.

## 3 · Simplifications of `[Bild]` notes

- **Act 1 (`e01`):** Frau Adler brings a cup (`tasse`) and a `suppe` picture bubble on `d01` rather than carrying a soup pot prop (no soup-pot thing in the closed vocabulary).
- **Act 4 (`e14`, `d08`):** Per brief §8.1, no camera zoom is used; the time zoom is staged with board `rows` plus `kalender` and `wanduhr` props, and the place zoom-out is staged by flipping a picture bubble `pruefung` (`tone: 'sepia'`) → `schlossberg` → `karte`.
- **Act 6 (`e20`):** Per brief §8.1, "TEKAMOLO" is shown as a `paper` prop below the `hafenstadt` picture bubble (no text inside images), and the zoom-in/out icons are shown with a glowing `wanduhr` prop and `karte` picture bubble.
- **Act 7 (`e21`):** Per brief §8.1, Lena rides across the `dorf` set while Frau Adler waves outdoors without an umbrella prop.
- **Act 8 (`e22`):** No radio jingle sound exists in `SFX`, so switching on `radio` uses `sfx: 'click'` plus a warm `glow`.
- **Mitspielen (`p04` & Finale):** Per brief §8.1, Mitspielen plays in `wohnung`: `p04` stages the sunny picnic vs. rainy Tuesday with `feier`/`regenschirm` bubbles, `rain` and `schloss`, and the finale celebrates in the evening flat (`eve: 1`) with `Zertifikat` on Lena, two `tasse` props, and the four question props glowing above like lanterns.

## 4 · Observations in the scripts (not modified)

- **`de/k89.md` (`e03`, `e08`, `e13`, `e14`, `e23`):** Several `[Tafel]` cue annotations name words not spoken in that narrator line (`e03` note says `at "Reisen"` while `e03` says `Reise`; `e08` note says `at "Mittel"` / `at "Begleitung"` while `e08` says `womit` / `mit wem`; `e13` note says `at "davor"` while `e13` says `vor den Angaben`; `e14` note says `at "beginnt"` which is in `l05`; `e23` note includes `"▶ Mitspielen" (at "Mitspielen")` while `"Mitspielen"` is spoken in `e24`). Boards were synced to the actual words spoken in each narrator line.
- **`de/k89.md` & `en/k89.md` (`l03`, `d06`, `d07`, `l06`):** Four `[Tafel]` notes sit adjacent to character lines; per rule 5.2 (never put a board on a character line), their content was placed on the following narrator line (`e09`, `e13`, `e15`/`e16`) and/or `l03`'s `line` strip bubble.
- **`en/k89.md` (`e07`, `e10`, `e13`, `e19`, `e21`, `e23`, `e24`):** Single German words `wegen` (`e07`: *"more than wegen, because of"*) and `Angabe`/`Angaben` (`e10`, `e13`, `e19`, `e21`, `e23`, `e24`) are unmarked inside English narration; because `split-voice.cjs` wraps English runs in `<lang xml:lang="en-US">`, `KatjaNeural` pronounces unmarked `wegen` and `Angaben` with English vowels unless wrapped in `{de:…}`. Script text was kept verbatim as required.

## 5 · Edits to shared files

- `grammatik/buehne/tiere.js`: added `fachregal`, `lernkarten`, `radio` to `THINGS` under a `/* k89 … */` comment.
- `grammatik/buehne/bilder.js`: added `glatteis`, `pruefung`, `schlossberg`, `karte`, `hafenstadt` to `BILDER` under a `// k89 …` comment.
- `tests/scene-format.test.cjs`: added `/* k89 */ ['grammatik/angaben/main.js', 'k89']` to the pilot-page list.
- `docs/scene-assets.md`: added one bullet describing `k89` things and pictures.
- `docs/scene-format.md`: added `k89` (`grammatik/angaben/`) to the `Tags` paragraph.
- Re-baked `assets/scene/bilder*` and `assets/scene/tiere*` via `node tools/bake-scene-assets.cjs --only bilder,tiere,check` under `/tmp/dk-chrome.lock`.

## 6 · Five frame images to inspect first

1. **Opening (`Act 1`, Lena's flat & shelf):** `/Users/edwin/woerterbuch/.local/scenes/k89-long/frames-desktop/frames/001-0-e01.jpg`
2. **Board on a 320 px phone (`Act 2`, four questions):** `/Users/edwin/woerterbuch/.local/scenes/k89-long/frames-phone-320/frames/009-1-e05.jpg`
3. **Animation-only moment (`Act 6`, `hafenstadt` postcard + `TEKAMOLO` + clock/map):** `/Users/edwin/woerterbuch/.local/scenes/k89-long/frames-desktop/frames/037-5-e20.jpg`
4. **Practice item (`p04`, act choice):** `/Users/edwin/woerterbuch/.local/scenes/k89-long/frames-practice/p04.png`
5. **Finale (`end`, evening celebration with `Zertifikat` and glowing lanterns):** `/Users/edwin/woerterbuch/.local/scenes/k89-long/frames-practice/finale.png`
