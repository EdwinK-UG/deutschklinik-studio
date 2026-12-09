# Build Report — k95 (`grammatik/konjvergangenheit/`)

## 1. Film built
- **Chapter:** Kapitel 10 — *Das Dorffest im Kleinen* (Konjunktiv II Vergangenheit)
- **Page:** `grammatik/konjvergangenheit/index.html`, `grammatik/konjvergangenheit/main.js`
- **Scene folders:** `.local/scenes/k95-long/` (German, 58 lines, 10 acts, 43 acted lines) and `.local/scenes/k95-en-long/` (English, 65 lines, 10 acts, 43 acted lines)
- **Set:** New set `keller` (`grammatik/buehne/sets/keller.js`), world `[-13.5, 12]`, parts `door`, `wet`, `glow`, `rain`.
- **Cast & host:** `['berger', 'huber']`, host `berger`.

## 2. Files created or changed
- **New set & baked assets:**
  - `grammatik/buehne/sets/keller.js` (new)
  - `grammatik/buehne/szene.js` (registered `keller`)
  - `tools/bake-scene-assets.js` (added `bakeKeller`, `--set keller`, `checkSet` views)
  - `assets/scene/sets/keller.json` and `assets/scene/sets/keller/*.webp` (baked)
- **New props & pictures:**
  - `grammatik/buehne/tiere.js`: `lokblau`, `lokgruen`, `fotoalbum`, `mutze` (no letters/text drawn)
  - `grammatik/buehne/bilder.js`: `dorffest`, `kuchenstand`, `band`, `scheune`, `gartenstuehle` (no letters/text drawn)
  - `assets/scene/bilder.json`, `assets/scene/bilder/*.webp`, `assets/scene/tiere.json`, `assets/scene/tiere/*.webp` (baked)
- **Film page:**
  - `grammatik/konjvergangenheit/index.html`, `grammatik/konjvergangenheit/main.js`
- **Scene authoring & tooling:**
  - `.local/scenes/k95-long/{voices.json,staging.mjs,script.mjs,rebuild.sh,audit.mjs,overlaps.mjs,boards.mjs,buttons.py,practice-qa.cjs,capture-review.sh,capture-final.sh}`
  - `.local/scenes/k95-en-long/{voices.json,script.mjs}`
  - Generated `lines.json`, `manifest.json`, `audio/*.mp3`, `audio/*.words.json` in both scene folders.
- **Tests & docs:**
  - `tests/scene-format.test.cjs` (added `PARTS.keller`, manifest state check for `keller`, and `grammatik/konjvergangenheit/main.js` pilot page)
  - `docs/scene-format.md`, `docs/scene-assets.md` (registered `keller`, `konjvergangenheit`, new things & pictures)

## 3. Set & asset baking check
- Baked via `node tools/bake-scene-assets.js --only bilder,tiere,sets,check --set keller` under `/tmp/dk-chrome.lock`.
- Live-vs-baked pixel diffs:
  - `keller` set: `0.01%` across all 3 checked views (well under `0.1%`).
  - `lokblau`: `0.03%`, `lokgruen`: `0.04%`, `fotoalbum`: `0.00%`, `mutze`: `0.02%`.
- Visually verified `assets/scene/sets/keller/modell.webp` and `assets/scene/tiere/thing-lokblau.webp`.

## 4. Script & audio notes
- **Reviewed scripts untouched:** `.local/films-b2c1/de/k95.md` and `.local/films-b2c1/en/k95.md` were not edited.
- **Audio recorded:**
  - German (`k95-long`): 58 lines recorded via ElevenLabs (`elisa`, `berger`, `huber`), 6,595 characters.
  - English (`k95-en-long`): 30 German character/practice lines reused from `k95-long` (with 7 reaction lines `r01, r02, r04, r05, r08, r09, r10` cut cleanly before the German explanation); 35 English narrator lines recorded via Azure `de-DE-KatjaNeural` (5,690 characters).
- **Audio spot-check (`de/e01`, `de/b01`, `de/h01`, `en/e04`, `en/e06`, `en/e12`):**
  - German voices (`elisa`, `berger`, `huber`) are clear and well-paced.
  - **TTS quirk logged (`en/e04.mp3`):** Same Azure `de-DE-KatjaNeural` quirk seen in k94 — the phrase `"Keep that question in mind."` is read as `"Keep that question in mindestens."` (because `"mind."` is expanded as the German abbreviation for *mindestens*). Left script untouched per Section 5.

## 5. Checks run & results
- **Rebuild & audit (`.local/scenes/k95-long/rebuild.sh`):** PASS — 58 DE lines, 65 EN lines, 10 acts, 0 missing/extra/changed/cueMisses, staging identical between DE and EN.
- **Overlap & set-width check (`overlaps.mjs`):** PASS — `no word covers another or leaves the picture; the set fills every picture`.
- **Planted-fault overlap verification:** PASS — planted 2 overlapping words (`TestA` × `TestB`) and a slow double `cam` in `k95-long/lines.json`; `overlaps.mjs` caught 3 problems and exited 1 (`FAULT_EXIT=1`); restored original `lines.json` and verified byte-identical (`CMP_OK`).
- **Full test suite (`npm run check`):** PASS — all unit tests, 43/43 Worker tests, course catalog, 277 public pages, 2 dictionary corrections, 37,739 dictionary fingerprints, and asset versions verified.

## 6. Captures & visual inspection
- **8-viewport film capture (`capture-final.sh final1 3`):**
  - `de` & `en` × `320x640`, `390x844`, `844x390`, `1280x800`: all 8 exited `0`, 43/43 frames each, `0` edge findings, `0` waiting cues, `film unchanged during the captures`, `ALL-DONE`.
  - `final1-boards.log`: `no word covered` on all 6 checked captures (`320x640`, `390x844`, `1280x800` × DE/EN).
  - `final1-buttons.log`: `none` under buttons on `320x640` and `1280x800` (DE & EN); `0` faces covered on `390x844` and `1280x800` (DE & EN). Minor `CC` button touch (39–44 px) on `390x844` for 3 top-left boards (`e07`, `e10`, `e19`) where boards expand mid-beat or use large stamp font.
  - Opened all 8 contact sheets (`sheet.jpg`) and enlarged single frames (`006-0-e03.jpg`, `010-1-e07.jpg`, `014-2-e10.jpg`, `033-5-e19.jpg`, `036-6-e21.jpg`).
- **Practice QA (`practice-qa.cjs 390x844 .local/scenes/k95-long/practice-final1 3`):**
  - PASS — 10/10 DE right & wrong, 10/10 EN right & wrong, `errors: []`, every reaction played, `p07` order seats `['1', '2', '', '', '', '']` verified.
  - Opened `de-p01-1question.jpg`, `de-p07-1question.jpg`, `de-finale-rightpass.jpg`, and `en-p01-1question.jpg`.

## 7. Spec vs docs notes
- Followed `BUILD-k94-k98.md` strictly: used `{k:…}` (lilac) on Konjunktiv II boards/word props while keeping `{v:…}` in spoken lines, and kept `practice-qa.cjs` order-clamp assertion conditional on `!p.roles.includes('t')` (since `p07` has a `t` role at the end).

## 8. Open items / next
- Film 3 (`k95`) is complete. Proceeding to Film 4 (`k98` — *Die Generalprobe*, `grammatik/alsob/`, new set `saal`).
