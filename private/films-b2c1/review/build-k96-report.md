# Build report: k96 "Lenas erster Tag" (B2 Kapitel 11 · Konjunktiv II im Alltag)

Built 6 Dec 2026 by Antigravity (Gemini 4 Neon, Medium). Set: existing `redaktion`. Cast: `adler`, `lena`. Host of practice: `adler`. `cases: false`.

---

## 1. What was built

- **Private film files:**
  - `.local/scenes/k96-long/`: `staging.mjs`, `script.mjs`, `voices.json`, `lines.json`, `audio/` (57 recordings), `rebuild.sh`, `audit.mjs`, `overlaps.mjs`, `boards.mjs`, `buttons.py`, `practice-qa.cjs`, `capture-review.sh`, `capture-final.sh`, `final2-*` captures, `practice-final1/` screenshots.
  - `.local/scenes/k96-en-long/`: `script.mjs`, `voices.json`, `lines.json`, `audio/` (63 recordings; 31 German character recordings reused/cut from `k96-long`, 32 English narrator lines recorded), `final2-*` captures.
- **Public page:** `grammatik/hoeflichkeit/index.html`, `grammatik/hoeflichkeit/main.js` (`?v=10`, `hook: '__hoeflichkeit'`).
- **New set:** none (reused `redaktion`).
- **New things (original Canvas drawings, no letters):**
  - `regler` (`grammatik/buehne/tiere.js` → `assets/scene/tiere/thing-regler.webp`, bake check 0.02 % visibly different): round politeness dial, 0.35 m diameter, grey/lilac arc, pointer turns with `rot`.
  - `zettel` (`grammatik/buehne/tiere.js` → `assets/scene/tiere/thing-zettel.webp`, bake check 0.00 % visibly different): single yellow sticky note, 0.08 m square, curled corner.
- **New pictures:** none (reused `helfen`, `plan`, `karte`, `streit`, `parken`, `sonne`, `regennacht`, `tee`, `kaffee`, `fenster`, `zeitung`, `telefonieren`, `lesen`, `interview`).
- **Five extra practice lines:**
  - `i01` (`adler`): "Lenas zweite Woche fängt an. Hilfst du ihr in der Redaktion?" / *en:* "Lena's second week is starting. Will you help her in the newsroom?"
  - `ok1` (`adler`): "Genau so." / *en:* "Just like that."
  - `ok2` (`lena`): "Das klingt viel freundlicher." / *en:* "That sounds much friendlier."
  - `ok3` (`adler`): "Richtig getroffen." / *en:* "Spot on."
  - `fin` (`adler`): "Die Zeitung ist fertig. Danke fürs Mitspielen." / *en:* "The paper is ready. Thanks for playing along."

---

## 2. Check results (Section 12)

| Check | Result |
|---|---|
| `rebuild.sh` & `audit.mjs` | **Passed.** `k96-long`: 52 expected + 5 practice = 57 lines (0 missing, 0 extra, 0 changed), 0 cue misses, 10 acts, beats `[7, 4, 5, 8, 7, 5, 1, 1, 2, 2]`, act names and line order match script, 57/57 audio. `k96-en-long`: 58 expected + 5 practice = 63 lines (0 missing, 0 extra, 0 changed), 0 cue misses, 10 acts, act names and order match, 63/63 audio. German/English staging identical; identical German character lines reuse byte-identical recordings. |
| `overlaps.mjs` | **0 problems** (both `k96-long` and `k96-en-long`; all cameras inside `redaktion` world `[-9, 12]`). |
| Planted-fault test | **Verified:** backed up `k96-long/lines.json`, planted two faults (moved `n2` onto `n1` in Act 4 beat 0; added a slow second `cam` step in Act 0 beat 0), `overlaps.mjs` caught both (9 reported problems), restored backup and verified with `cmp`. |
| `npm run check` | **Passed:** 227 tests (226 passed, 0 failed, 1 skipped) + Worker 43/43 passed + catalog, public pages (277), dictionary corrections (2), fingerprints (37739), asset versions all verified. |
| Captures `final2-*` (speed 3) | **8/8 passed** (`k96-long/final2-{320x640,390x844,844x390,1280x800}` and `k96-en-long/final2-{320x640,390x844,844x390,1280x800}`): all 42 acted lines in every capture, **0 edge findings, 0 board items waiting, 0 missing characters**, film unchanged during captures (`final2-sums.txt`). |
| `boards.mjs` | **0 words covered** across all 6 runs (`320x640`, `390x844`, `1280x800` × DE/EN). |
| `buttons.py` | Portrait phones (`320x640`, `390x844`) DE & EN: **none** under corner buttons. Desktop (`1280x800`) DE & EN: `e13` top-right green border overlaps CC area by 46 px (no text covered). Sideways phones (`844x390`): `e13`/`e14`/`e19` (DE) and `e08`/`e14`/`e19` (EN) by 18–28 px (no text covered; shared player limit). |
| Visual inspection | Looked at all 8 contact sheets (`final1` and updated `final2-390x844`) plus enlarged single frames (`e05`, `e11`, `e12`). Caught `"Ja"` overlapping Adler's face in `final1` `e05` and `tee` bubble crowding `e19`; moved both onto the screen and verified clean in `final2`. |
| Practice QA (`practice-final1/`, `390x844`, speed 3) | **Passed (DE & EN):** all 10 items right and wrong, reactions played (`r01`–`r10`, plus `r01b/r03b/r04b/r06b/r08b/r09b` in EN), answers locked during reactions, every wrong answer showed a reason, valid clamp only on `p06` (which has both `v` and `t`), **0 console errors**. Inspected question, filled, and finale frames: no spoilers before answers. |
| Audio spot-check | Listened to `de/e01.mp3`, `de/l01.mp3`, `de/d01.mp3`, `en/e05.mp3`, `en/e06.mp3`: no markup (`v`, `t`, `de`) read aloud; German phrases inside English narration sound naturally German. |

Checksums (`final2-sums.txt`):
- `staging.mjs`: `bbffafd05e7f4f17173dd0e236ade8c2f52b4268`
- `k96-long/script.mjs`: `3dd6d75ca786d819a2674c9ab5c94668f7249a36`
- `k96-en-long/script.mjs`: `4d3d96efc9611111261ff08beafc1dc96bfcd7ab`
- `k96-long/lines.json`: `38699c9d4823032aa262af8b22ae36e799e2ab22`
- `k96-en-long/lines.json`: `0c0aca60a157861d45801fe2ce540a959466e291`

---

## 3. Simplifications, cue-word changes, and board shortenings

- **`e02` cue word:** changed `"anders gemacht"` (DE) → `"besser"` and `"differently"` (EN, last word of line) → `"should have"` so the 4th card (`kritisieren`) appears early enough to read.
- **`e05` hard/soft visual:** used `stone` → `paper` `morph flip` + `regler` rotation instead of custom square/round bubble shapes (closed vocabulary, section 15.1).
- **`e06`, `e08`, `e13` boards:** omitted redundant titles and slightly shortened English glosses on `e06`/`e13` so all rows fit cleanly on a 320 px phone without covering word props.
- **`e12` sticky notes:** stacked the 3 notes vertically on the screen and shortened `"hättest eine Pause machen sollen"` → `"{k:hättest} Pause {t:machen sollen}"` so they fit cleanly inside a 320 px phone with zero overlap; omitted separate finger/sigh-cloud pop-out icons (shown on `e13` board text).
- **`e14` restored text:** anchored `"Text wiederhergestellt"` on `"nicht krank"` (present in both DE and EN lines) so the cue works identically in both languages.
- **`e15` cue word:** capitalized `"Nach und"` in DE to match the exact sentence-start casing in `e15`.
- **`e18` Eselsbrücke:** used `pic: 'sonne'` morphing to `regennacht` beside the flipping sticky note instead of drawn forward/backward arrows.
- **`e21`/`e22` board:** `"Mitspielen"` / `"Play along"` is only spoken in `e22`, so `e21` shows `Üben · Neu` and `Sprechen`, and `e22` adds `▶ Mitspielen` / `▶ Play along`.

---

## 4. Script notes (not changed)

- In `de/k96.md` and `en/k96.md`, the first `[Tafel:]` note is placed after `e02` rather than before it, though its cue words belong to `e02` (keyed to `e02` as intended).
- In `de/k96.md` `e15`, the `[Tafel:]` note writes `(at "nach und")` lowercase while the line begins `"Fast. Nach und …"`.
- In `de/k96.md` / `en/k96.md` `e21`, the `[Tafel:]` note puts `"▶ Mitspielen"` on `e21` though the word is only spoken in `e22`.

---

## 5. Edits to shared files

- `grammatik/buehne/tiere.js`: added `regler` and `zettel` under `/* ---------- k96 "Lenas erster Tag" ---------- */`.
- `assets/scene/tiere.json`, `assets/scene/tiere/thing-regler.webp`, `assets/scene/tiere/thing-zettel.webp`: baked `tiere`.
- `tests/scene-format.test.cjs`: added `/* k96 */ ['grammatik/hoeflichkeit/main.js', 'k96']` to the pilot pages test.
- `docs/scene-format.md`: added `k96` to the Tags paragraph.
- `docs/scene-assets.md`: added one line documenting `regler` and `zettel`.

---

## 6. Lines for the owner to listen to

- **German:** `e01` (elisa), `l01` (lena), `d01` (adler), `l08` (lena, deliberate learner mistake), `d11` (adler, deliberate learner mistake), `i01` / `fin` (adler, practice framing).
- **English:** `e05`, `e06`, `e08`, `e13`, `e21` (narrator with `{de:…}` phrases and German button names), `r01` + `r01b` (cut German character line followed by English explanation).

---

## 7. Five frames to look at first

1. **Opening:** `/Users/edwin/woerterbuch/.local/scenes/k96-long/final2-390x844/frames/001-0-e01.jpg`
2. **Board on a 320 px phone:** `/Users/edwin/woerterbuch/.local/scenes/k96-long/final2-320x640/frames/024-3-e11.jpg`
3. **Animation-only moment (politeness dial + stone→paper):** `/Users/edwin/woerterbuch/.local/scenes/k96-long/final2-390x844/frames/008-1-e05.jpg` (and sticky-note flip: `/Users/edwin/woerterbuch/.local/scenes/k96-long/final2-390x844/frames/028-4-e12.jpg`)
4. **Practice question before answer:** `/Users/edwin/woerterbuch/.local/scenes/k96-long/practice-final1/de-p08-1question.jpg`
5. **Finale:** `/Users/edwin/woerterbuch/.local/scenes/k96-long/practice-final1/de-finale-rightpass.jpg`

---

## 8. Not finished / not checked

- Practice QA (`practice-final1/`) was run on `final1` before moving `Ja`/`Nein` in `e05` and `teapic` in `e19` (practice staging itself was unchanged between `final1` and `final2`).
- Captures ran at speed 3, muted; real-time audio sync against animations on Safari/real phones/iOS was not tested.
