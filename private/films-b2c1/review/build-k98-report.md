# Build Report — k98 (`grammatik/alsob/`)

## 1. What was built
- **Chapter:** Kapitel 13 — *Die Generalprobe* (Irreale Vergleiche mit als ob, als wenn und als)
- **Page:** `grammatik/alsob/index.html`, `grammatik/alsob/main.js`
- **Scene folders:** `.local/scenes/k98-long/` (German, 56 lines, 10 acts, 41 acted lines) and `.local/scenes/k98-en-long/` (English, 63 lines, 10 acts, 41 acted lines)
- **New set:** `saal` (`grammatik/buehne/sets/saal.js`, world `[-13, 13]`, parts `curtain`, `clouds`; exports `SPOTS`, `STAGE`, `BOX`, `ROW`).
- **Cast, animal & host:** `['huber', 'anton', 'opa']`, animal `{ bello: 'dog' }`, host `opa`.
- **New things (`grammatik/buehne/tiere.js`, no letters):** `pappschloss` (renamed from `schloss2` because `tests/scene-format.test.cjs` matches `THINGS` with `[a-zA-Z]+`), `pappbaum`, `krone`, `blumentopf`, `thron`, `seil`, `haken`, `lampe`, `konfetti`. (`umhang` omitted per Section 15.4.)
- **New pictures (`grammatik/buehne/bilder.js`, no letters):** `schrank`, `stiefel`, `erkaeltet`, `fremder`, `sturmwind`, `marathon`, `muede`, `koenig`, `filmstar`.
- **Five extra practice lines (`i01`, `ok1`, `ok2`, `ok3`, `fin`):**
  - `i01` (`opa`): „Heute ist Premiere! Flüsterst du mir die richtigen Sätze zu?“
  - `ok1` (`opa`): „Wunderbar gespielt!“
  - `ok2` (`huber`): „Bravo, genau so!“
  - `ok3` (`anton`): „Das Publikum applaudiert!“
  - `fin` (`opa`): „Was für eine Premiere! Danke fürs Mitspielen.“

## 2. Checks run & results (Section 12)
- **Set & asset bake (`node tools/bake-scene-assets.cjs --only bilder,tiere,sets,check --set saal`):**
  - `sets/saal` live-vs-baked diff: `0.00 %` across all 3 views (`open curtain`, `closed curtain`, `clouds in window`).
  - New things: `0.00 %` (`pappschloss`, `pappbaum`, `blumentopf`, `thron`, `seil`, `haken`, `lampe`, `konfetti`) and `0.06 %` (`krone`).
- **Rebuild & audit (`.local/scenes/k98-long/rebuild.sh`):** PASS — 56 DE lines, 63 EN lines, 10 acts, `0` missing, `0` extra, `0` changed, `0` cueMisses, German/English staging identical, identical German character recordings reused byte-identically.
- **Overlap & set-width check (`overlaps.mjs`):** PASS — `no word covers another or leaves the picture; the set fills every picture`.
- **Planted-fault overlap verification:** PASS — planted 2 overlapping words (`TestA` × `TestB`) and a slow double `cam` in `k98-long/lines.json`; `overlaps.mjs` reported 3 problems and exited 1 (`FAULT_EXIT=1`); restored original `lines.json` and verified byte-identical (`CMP_OK`).
- **Full test suite (`npm run check`):** PASS — 226/227 tests (1 skipped C1 archive), 43/43 Worker tests, course catalog, 277 public pages, 2 dictionary corrections, 37,739 dictionary fingerprints, and asset versions verified.
- **8-viewport film capture (`capture-final.sh final4 3`, folders `final4-{320x640,390x844,844x390,1280x800}`):**
  - All 8 viewports (`de` & `en`) exited `0`, `41/41` frames each, `0` edge findings, `0` waiting cues, `0` missing characters, `film unchanged during the captures`, `ALL-DONE`.
  - `final4-boards.log`: `no word covered` on all 6 checked captures (`320x640`, `390x844`, `1280x800` × DE/EN).
  - `final4-buttons.log`: `0` under buttons on `1280x800` (DE & EN), `0` faces covered on `390x844` (DE & EN). Minor CC touch on `320x640` (`e17`: 30 px) and `390x844` (`e16`: 46 px) from wide stamp boards.
- **Practice QA (`practice-qa.cjs 390x844 .local/scenes/k98-long/practice-final2 3`):**
  - PASS — 10/10 DE right & wrong, 10/10 EN right & wrong, `errors: []`, every reaction played, answers locked during reactions, reasons shown on every wrong answer, `p02` order seats `['', '1', '2', '', '', '', '']` verified.

## 3. Simplifications, cue changes & board adjustments
- Omitted `umhang` cloak prop per Section 15.4; represented the king's velvet cloak via the `koenig` lilac Schein picture.
- Omitted the humming radiator visual in Act 5 (`o06`) per Section 15.4.
- Used `pappschloss` instead of `schloss2` so `tests/scene-format.test.cjs` (`[a-zA-Z]+` thing-name regex) accepts it without changing the test's regex.
- `e14` board row 1 cue changed from `vorspielen` to `spielt etwas vor` (matching German `e14`'s exact text), and row 3 cue changed from `Komma` (last word of `e14`) to `vor als ob` so the row appears before the line ends.
- `e18` English chip 3 cue changed from `straight` (second-to-last word) to `just als` so 0 board steps wait.
- Lowered `e11` word row to `y: 1.12` so `boards.mjs` reports 0 word props covered on all viewports including 320×640 and 1280×800.
- Moved `pappschloss` to `x: -1.05` (`s: 0.72`) because `requisiten.js` renders props on `fg` in front of `#people`, keeping Opa and Anton 100% unobstructed.

## 4. Script & audio findings (not edited)
- **Audio recorded:** German (`k98-long`): 56 lines (6,268 chars); English (`k98-en-long`): 31 German character/practice lines reused (7 reaction lines cut cleanly), 32 English narrator lines recorded (5,327 chars).
- **TTS pronunciation quirks in English (`de-DE-KatjaNeural`):**
  - `en/e02.mp3` and `en/e18.mp3`: un-tagged `"just als"` is spelled out as `"A-L-S"`.
  - `en/e11.mp3`: un-tagged `"without ob"` is spelled out as `"O-B"`.
  - Reviewed scripts were not edited per Section 5.

## 5. Edits to shared files
- `grammatik/buehne/szene.js`: imported `createSaal` and added `saal` to `SETS`.
- `grammatik/buehne/tiere.js`: added 9 k98 things (`pappschloss`, `pappbaum`, `krone`, `blumentopf`, `thron`, `seil`, `haken`, `lampe`, `konfetti`).
- `grammatik/buehne/bilder.js`: added 9 k98 Schein pictures (`schrank`, `stiefel`, `erkaeltet`, `fremder`, `sturmwind`, `marathon`, `muede`, `koenig`, `filmstar`).
- `tools/bake-scene-assets.js`: imported `saal.js`, added `bakeSaal()`, registered `saal` in `--set` / all-sets / `checkSet`.
- `tests/scene-format.test.cjs`: added `PARTS.saal`, `saal.json` manifest state check, and `grammatik/alsob/main.js` pilot page entry.
- `docs/scene-format.md`, `docs/scene-assets.md`: documented `k98`, `saal` set, and new things/pictures.

## 6. Lines the owner should listen to
- German: `k98-long/audio/e01.mp3` (elisa), `h01.mp3` (huber), `a01.mp3` (anton), `o01.mp3` (opa).
- English (`{de:…}` & TTS quirks noted above): `k98-en-long/audio/e02.mp3`, `e11.mp3`, `e18.mp3`, `e20.mp3`.

## 7. Five frames to look at first
1. **Opening:** `/Users/edwin/woerterbuch/.local/scenes/k98-long/final4-1280x800/frames/001-0-e01.jpg`
2. **Board on 320 px phone:** `/Users/edwin/woerterbuch/.local/scenes/k98-long/final4-320x640/frames/010-1-e05.jpg`
3. **Animation-only moment (curtain closes & lilac shimmer):** `/Users/edwin/woerterbuch/.local/scenes/k98-long/final4-1280x800/frames/037-6-e18.jpg`
4. **Practice question before answer:** `/Users/edwin/woerterbuch/.local/scenes/k98-long/practice-final2/de-p01-1question.jpg`
5. **Finale:** `/Users/edwin/woerterbuch/.local/scenes/k98-long/practice-final2/de-finale-rightpass.jpg`

## 8. Open items
- None. All four films (`k96`, `k94`, `k95`, `k98`) are built, verified, and reported.
