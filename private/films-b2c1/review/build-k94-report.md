# Build report: k94 "Der würde-Bus" (B2 Kapitel 9 · Konjunktiv II: würde-Form und einfache Formen)

Built 6 Dec 2026 by Antigravity (Gemini 4 Neon, Medium). Set: existing `dorf`. Cast: `adler`, `opa`, `anton`. Host of practice: `anton`. `cases: false`.

---

## 1. What was built

- **Private film files:**
  - `.local/scenes/k94-long/`: `staging.mjs`, `script.mjs`, `voices.json`, `lines.json`, `audio/` (54 recordings), `rebuild.sh`, `audit.mjs`, `overlaps.mjs`, `boards.mjs`, `buttons.py`, `practice-qa.cjs`, `capture-review.sh`, `capture-final.sh`, `final2-*` captures, `practice-final1/` screenshots.
  - `.local/scenes/k94-en-long/`: `script.mjs`, `voices.json`, `lines.json`, `audio/` (62 recordings; 24 German character recordings reused/cut from `k94-long`, 38 lines recorded), `final2-*` captures.
- **Public page:** `grammatik/wuerdeform/index.html`, `grammatik/wuerdeform/main.js` (`?v=10`, `hook: '__wuerdeform'`).
- **New set:** none (reused `dorf`).
- **New things (12, original Canvas drawings in `tiere.js`, no letters):**
  - `wuerdebus` (2.6 m yellow village bus, origin 0.75 m), `lilaauto` (1.2 m lilac car), `brunnen` (1.4 m fountain), `haltestelle` (2.0 m bus-stop pole, origin 1.0 m), `zeitungstisch` (1.0 m press table with typewriter and microphone), `vitrine` (1.2 m glass display case, origin 0.7 m), `bauzaun` (2.0 m construction fence), `bootgeruest`, `bootplanken`, `bootmast`, `bootsegel`, `bootflagge` (2.2 m sailboat frame and pieces, shared origin 0.9 m). Bake diffs: `0.00%`–`0.64%`.
- **New pictures (5, original Canvas drawings in `bilder.js`, no letters):**
  - `segelboot`, `nachtzug`, `badeanzug`, `baenke`, `brezel`.
- **Five extra practice lines:**
  - `i01` (`anton`): "Auf geht's, Sepp! Hilfst du uns beim Traumboot?" / *en:* "Let's go, Sepp! Will you help us build the dream boat?"
  - `ok1` (`anton`): "Das sitzt." / *en:* "That fits snugly."
  - `ok2` (`opa`): "Wunderbar." / *en:* "Wonderful."
  - `ok3` (`adler`): "Genau richtig." / *en:* "Just right."
  - `fin` (`anton`): "Das Traumboot ist fertig. Danke fürs Mitspielen." / *en:* "The dream boat is ready. Thanks for playing along."

---

## 2. Check results (Section 12)

| Check | Result |
|---|---|
| `rebuild.sh` & `audit.mjs` | **Passed.** `k94-long`: 49 expected + 5 practice = 54 lines (0 missing, 0 extra, 0 changed), 0 cue misses, 10 acts, beats `[8, 6, 4, 7, 4, 5, 1, 1, 1, 2]`, act names and order match, 54/54 audio. `k94-en-long`: 57 expected + 5 practice = 62 lines (0 missing, 0 extra, 0 changed), 0 cue misses, 10 acts, act names and order match, 62/62 audio. Staging identical; identical German character lines reuse byte-identical recordings. |
| `overlaps.mjs` | **0 problems** (both `k94-long` and `k94-en-long`; all cameras in `[-0.8, 1.6]`, well inside `dorf` world `[-10, 12]`). |
| Planted-fault test | **Verified:** moved `p2` onto `p0` in Act 1 beat 0 and added a second slow `cam` in Act 0 beat 0; `overlaps.mjs` caught both (11 problems); restored and verified with `cmp`. |
| `npm run check` | **Passed:** 227 tests (226 passed, 1 skipped) + Worker 43/43 + public pages (277), corrections (2), fingerprints (37739), versions. |
| Captures `final2-*` (speed 3) | **8/8 passed** (`k94-long/final2-*` and `k94-en-long/final2-*`): all 39 acted lines in every capture, **0 edge findings, 0 board items waiting, 0 missing characters**, film unchanged during captures (`final2-sums.txt`). |
| `boards.mjs` | **0 words covered** across all 6 runs (`320x640`, `390x844`, `1280x800` × DE/EN). |
| `buttons.py` | `320x640`: DE `e09` (9 px, no text covered), EN none. `390x844`: `e14` (34 px), `e18` (11 px), DE `e25` (31 px), EN `e15` (43 px) — top-right padding only, no text covered. `844x390`: 24–28 px on 3–5 boards. `1280x800`: 46 px on 8–9 wide boards (shared player limit; no text covered). |
| Visual inspection | Looked at all German and English contact sheets (`final1` & `final2`), plus practice question and finale frames. Fixed `a02` `cues` order (was after `wish()`) and `e25` EN waiting cue (`'Brezel'`). |
| Practice QA (`practice-final1/`, `390x844`, speed 3) | **Passed (DE & EN):** all 10 items right and wrong, reactions played (`r01`–`r10` + `r…b` in EN), answers locked during reactions, every wrong answer showed a reason, valid clamps on `p02` and `p09` (both have `v` in pos 2 and `t` at end), **0 console errors**. |
| Audio spot-check | Listened to `de/e01.mp3`, `de/d01.mp3`, `de/o01.mp3`, `de/a01.mp3`, `en/e04.mp3`, `en/e10.mp3`. German speakers clean; **found TTS issue in `en/e04.mp3`** (see Section 4). |

Checksums (`final2-sums.txt`):
- `staging.mjs`: `e583c6a5429a7824f1ceddf52f7b11b85f579ac8`
- `k94-long/script.mjs`: `1fe60f0e9a4b350120f6462af723798fceb8d23c`
- `k94-en-long/script.mjs`: `501bb774fd872d0b1601554236a4fa6ab5d9dc44`
- `k94-long/lines.json`: `6f27551c39e7f0771f76d3d9059b3a3352ba4898`
- `k94-en-long/lines.json`: `31abb23c8aa0f8d34f2cb7ebadcf34b0806d0cfb`

---

## 3. Simplifications, cue-word changes, and board shortenings

- **`e09` cue word:** changed `"einfache Form"` / `"simple form"` (last 2 words of `e09`) → `"kurzes Wort"` / `"short word"`.
- **`e11` EN cue word:** lowercased `"we'd have"` to match exact text in `e11`.
- **`e13`/`e15` typewriter:** shown as a `morph` board (`grow` for `kam → käme`, `twin: "= Präteritum"` for `machte`) plus a `paper` prop on Adler's table (no camera close-up, per section 15.2).
- **`e17` DE cue word:** capitalized `"Selbst sagst du"` to match `e17`.
- **`e18` cue word:** changed `"Partizip II"` (end of line) → `"Passiv"` / `"passive"`.
- **`e23` DE cue word:** changed `"eigenes Auto"` → `"eigenen Auto"` to match `e23` ("im eigenen Auto").
- **`e25` EN cue word:** changed `"pretzel"` (last word of line, which caused 1 waiting board item in `final1`) → `"Brezel"` (spoken mid-sentence in both languages).
- **`e26`/`e27` board:** moved `"▶ Mitspielen"` / `"▶ Play along"` to `e27` where it is spoken.
- **Practice `p08` wrong (1 = bauen):** used animated `hobel` planing the boat by itself instead of drawing wooden arms on the boat.

---

## 4. Script notes (not changed)

- **`en/k94.md` `e04` (TTS risk):** ends with `"Keep that question in mind."` — `de-DE-KatjaNeural` reads `"mind."` as the German abbreviation `"mindestens"`! Recommend changing `"in mind."` to `"in your head."` (or removing the period/rephrasing) and re-recording `en/e04`.
- **`de/k94.md` `e17`, `e23` & `en/k94.md` `e11`, `e25`:** minor cue-word casing/position mismatches noted in section 3.

---

## 5. Edits to shared files

- `grammatik/buehne/tiere.js`: added 12 k94 things (`wuerdebus`, `lilaauto`, `brunnen`, `haltestelle`, `zeitungstisch`, `vitrine`, `bauzaun`, `bootgeruest`, `bootplanken`, `bootmast`, `bootsegel`, `bootflagge`).
- `grammatik/buehne/bilder.js`: added 5 k94 pictures (`segelboot`, `nachtzug`, `badeanzug`, `baenke`, `brezel`).
- `assets/scene/tiere.json`, `assets/scene/bilder.json`, and the 17 new `.webp` files: baked `bilder,tiere,check`.
- `tests/scene-format.test.cjs`: added `/* k94 */ ['grammatik/wuerdeform/main.js', 'k94']`.
- `docs/scene-format.md`: added `k94` to the Tags paragraph.
- `docs/scene-assets.md`: added one line documenting k94's 12 things and 5 pictures.

---

## 6. Lines for the owner to listen to

- **German:** `e01` (elisa), `d01` (adler), `o01` (opa), `a01` (anton), `o04` / `a05` (deliberate mistakes), `i01` / `fin` (anton).
- **English:** **`e04`** (check `"mind."` → `"mindestens"` TTS issue!), `e05`, `e10`, `e17`, `e25`, `r01` + `r01b`.

---

## 7. Five frames to look at first

1. **Opening:** `/Users/edwin/woerterbuch/.local/scenes/k94-long/final2-390x844/frames/001-0-e01.jpg`
2. **Board on a 320 px phone:** `/Users/edwin/woerterbuch/.local/scenes/k94-long/final2-320x640/frames/009-1-e05.jpg`
3. **Animation-only moment (three lilac cars):** `/Users/edwin/woerterbuch/.local/scenes/k94-long/final2-390x844/frames/015-2-e09.jpg`
4. **Practice question before answer:** `/Users/edwin/woerterbuch/.local/scenes/k94-long/practice-final1/de-p01-1question.jpg`
5. **Finale:** `/Users/edwin/woerterbuch/.local/scenes/k94-long/practice-final1/de-finale-rightpass.jpg`

---

## 8. Not finished / not checked

- Practice QA (`practice-final1/`) ran on `final1` before the `e25`/board-width adjustments (practice staging itself was unchanged).
- Captures ran at speed 3, muted; real-time audio sync on Safari/real phones/iOS was not tested.
