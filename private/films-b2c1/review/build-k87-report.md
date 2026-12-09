# k87 report: Sturm am Bahnhof (reviewed and rebuilt by Claude, 1 Dec 2026)

Agent 87 (GPT 5.6 Tera) built the first version. The owner asked: "review and correct any mistake". **Agent 87 must not edit it again.**
Its report is summarised in `build-k87-report-agent87.md` (out of date). Its staging, scripts, built files and set are kept in `.local/scenes/k87-long/agent87/`.

**Status:** rebuilt; picture, practice and project checks are done on the final build.
**Owner, 1 Dec 2026:** was asked how both versions look and sound, and answered "they look good, commit,". The answer did not mention the sound. Asked about it, the owner answered on 4 Dec 2026: "Yes, both sound right." **Film 87 is approved for pictures and sound.** Claude has not listened itself.
**Released 4 Dec 2026:** live on #/g/87 (main 003b88a, Worker 5c46395e, R2 list k87); record with rollback in `.local/release/film-k87-2026-12-04.json`. Not on iOS yet.
**Committed before that** on the branch `films/k87-bahnhof` (now merged and deleted) (from `main` 307bcbc): 503d1c2 (the character-loading fix it plays with), then 8497514 (film 87); released on top of them as 003b88a.
Only film 87's parts of the shared files were committed; films 86 and 88 and `tools/scene-frames.cjs` stay uncommitted. The film's scripts, data and recordings are private in `.local` and not in git. In a clean copy, `npm run check` passed for each commit (226 passed, 1 skipped, and 43 of 43; film 87's data was left out for the first and used for the second; films 86 and 88's data were left out of both). From 8497514, film 87 played in Chrome: all of it in German (390×844) and scenes 1–3 in English (1280×800), at speed 3 and muted, with every character and no edge findings.

## 1. What was wrong, and is fixed

**Pictures**
- Both people were hidden during narrator boards, so carried things floated in the air. Nobody is hidden for a board now.
- The bonus scene was empty at 390 px and on desktop: two camera moves ran at once, and the slower one won. No slow camera move is followed by another now.
- It rained inside the waiting room. The rain is now clipped to the window (no `rain` step).
- Frau Adler sat in mid-air in front of the bench; the laptop and cup stood on the floor; the briefcase hung at face height.
- The word trains stood on the sill, as small as about 8 px, and overlapped. They now ride on the rails at 0.74 to 0.95 of the normal size. Their places are calculated from letter widths, so words don't touch in the tightest picture and stay inside a 320 px phone.
- The set ended inside the picture on a sideways phone, and the departure board was out of the desktop picture. The set is redrawn: world −13.5 to 12 m, two tracks with a siding, a fallen tree at night, a signal, bench, shelf, departure board, coffee machine, taxi, and the real train for the finale (new part `train`). The clock without hands is gone.
- The trains now act out the rules: the verb is shunted to the end, "Deshalb" pushes "ich" back, "habe" couples on in front of the infinitives, "trotzdem" cannot pass "es", and the second "ich habe" leaves. In e19, the empty wagons after "denn" are filled.
- The coupling hook is orange (it was grey on grey rails).

**Boards** (text from the approved notes; differences are in section 4)
- Missing sentences and the missing "deshalb" in the adverb list are back. The meeting card showed a timetable; it now shows people.
- Strips numbered a verb at the end of a Nebensatz ("5", "3"). Only main clauses are strips now.
- Labels covered each other (e04, e09, e14). Some items appeared on a line's last word, too late to read (e08, e10, e23).

**Practice**
- Trains showed all or part of the answer before it was given. Now only what the task says is shown; the rest are "?" wagons, except that p02, p03 and p09 also give away how many there are.
- p05 acts out the wrong answer. The switch changes, and the train leaves after a right answer. Herr Berger is pale because he is on a video call.
- p02 and p09 showed a false bracket, p09 also false numbers ("2" over "dass", "5" over "habe"), and wrong orders had no reason. They now have no `v` role. Every wrong-order type has a reason, and so do mistakes that are only capital letters. Typed items show the rule after the second miss.

## 2. Files (the repo files are committed, see the top; the film itself is private)

- **Film (private):** `staging.mjs` (shared staging, boards and practice), both `script.mjs` files (only the general reasons changed), both generated `lines.json` files.
- **Checks in `k87-long/`:** `rebuild.sh` (always use it: it stops on errors and refuses old files), `audit.mjs`, `overlaps.mjs`, `boards.mjs` (train words behind a board), `buttons.py`, `practice-qa.cjs`, `capture-review.sh`, `capture-final.sh`.
  - `overlaps.mjs` checks overlaps, words outside 320 px, cancelled moves, slow camera moves followed by another, leftovers after an answer, and the set's width. An early version was tested on four planted faults and caught all four. The cancelled-move check was added later, after that bug was seen in e05, and has no planted test.
- **Set:** `grammatik/buehne/sets/bahnhof.js`, `assets/scene/sets/bahnhof.json` and `bahnhof/`. Baked against live: at most 0.03 % visibly different.
- **Shared files:**
  - `tiere.js`: only the `kupplung` drawing. When `tiere` was baked again, only `thing-kupplung.webp` and `tiere.json` changed.
  - `tools/bake-scene-assets.js`: `bakeBahnhof` and its check.
  - `tests/scene-format.test.cjs`: the part `train`.
  - `docs/scene-assets.md` and `docs/scene-format.md`: the station, and the parts of `garten` and `bahnhof`.
- **Page:** `grammatik/konnektoren/` uses `?v=10`, with a better picture description.
- **Player:** not changed in this repair.

## 3. Results

| Check | Result |
|---|---|
| `rebuild.sh` | passed. Lines: 0 missing, 0 extra, 0 changed (51 German, 58 English; the 5 allowed practice lines not counted). Cue words: 0 missing. Act names and order match the scripts. Staging is the same in both languages except for act names and cue words. Beats: 5, 8, 7, 5, 3, 6, 1, 1, 3, 2 |
| `overlaps.mjs` | 0 problems |
| Recordings | all 119 files unchanged (checksums). 56 German and 63 English lines all have one; nothing was recorded |
| `npm run check` | passed on the final build and the mixed working folder: 227 tests (226 passed, 1 skipped) and 43 of 43 |
| Captures `final5-<size>` | 8 of 8 at speed 3: all 41 lines, 43 pictures each (2 extra at scene changes); 0 edge findings, 0 board items waiting, 0 missing characters; film unchanged during the run |
| `boards.mjs` (320, 390 and 1280 px) | one hit: English e18 at 320 px (section 5). It does not count the `?` wagons, and sideways phones were not measured |
| Practice `practice-final5/` (390×844, speed 3) | all 10 items right and wrong in both languages; reactions played, answers locked, every wrong answer had a reason, no bracket, no console errors. Only one wrong answer per item, plus the second wrong option where there were three. Typed misses were tested once, so the rule shown after a second miss was not seen |

**Pictures looked at:**
- Final build (`final5`): all 43 pictures at 844×390 and 1280×800 in both languages, and at 390×844 in English, on small contact sheets. Six pictures each, larger: German 320 and 390 px, English 320 px. Twelve English desktop pictures, larger.
- Earlier builds, whole sheets: 320 px in both languages and 390 px in German. The later changes there are the ones in the larger pictures, except for e11, e12 and e23. German e23 at 320 px, English e23 at 390 px and the others on the desktop sheets were seen after their changes, but German e11, e12 and e23 at 390 px were not.
- Practice: all the German question pictures of an early run (cropped) and all the English ones of a later run, plus enlarged p02, p09 and the English finale. After that, only typed-answer texts, e09's label and board text changed. The last run's pictures were not looked at.
- One extra 320 px picture (`014-2-d03`, `final3`) shows an empty room: from the code, the capture paused between moving the people and cutting the camera. Not seen in the same picture at 390 px or on desktop.

**Checksums (SHA-1)**

| File | Checksum |
|---|---|
| `staging.mjs` | ed1030404c5de0c91421658e8391b0c6f9d894fa |
| German `script.mjs` | 514d3bc2e6d547985509c13c8ab1925349a7c49f |
| English `script.mjs` | 6da94250f67b34547c1d590166167d76aadfc10d |
| German `lines.json` | c05e0ecba9e09c167249d1815569ea13d9679871 |
| English `lines.json` | 875d4d011093cb843b5cb0d14c04962d47016cfd |
| `bahnhof.js` | 9cba350b4d759d5e7c1f2d5f3d6a17e6cf28d021 |
| `bahnhof.json` | cef82b51f0b616d819d5f6a1c860a48b7c2330d2 |
| `thing-kupplung.webp` | 784a97e9b95e12b88711eabfea742e8ac6f835cb |

All input checksums (player and baked files too) are in `.local/scenes/k87-long/final5-sums.txt`. `try1`–`try4`, `final1`–`final4` and agent 87's `frames-*` are older or stopped runs and don't count.

## 4. Differences from the approved notes and the brief

- **Cue words.** Not said in their line: German e08 "sobald", e17 "weglassen", e26 "Mitspielen"; English e26 "Play along". The first two use another word of the line; "Mitspielen"/"Play along" appears in e27, in a board the notes don't have. Others were moved so the text can be read: e02, e10, e12, e14, e16, e18, e19, e21, e22, e23, e25; German e08; English e17.
- **Not strips:** e04 and e08 are sentences in chips. e14 leaves out "…," and shows positions 0, 1 and 2 as numbers. e16's two trains are in the picture.
- **Shortened so the train stays visible at 320 px:** English e04 (Konnektor, Subjekt, "am Ende · at the end"), e09 ("Subjekt") and e15 ("doch = Gegensatz · contrast"). e18 has no struck-out words; the connector is marked in the sentence. e17 flips to the short sentence. e19 has no stop sign.
- **Added:** short titles on some boards, and "Partizip + Verb" on German e06.
- **Trains:** long groups are shortened with "…". In e11 there is no train; Herr Berger is at the door, as in the script. b04's train says "Er nimmt es trotzdem", as in the script, while he says "ich nehme".
- **Brief not followed on purpose:** no `rain` or `dim` (the room is dry and lit), no clock, no `taxi` picture bubble (the taxi is in the set), so the new picture `taxi` is not used in the film. The finale has the real train and "Der Zug fährt wieder"; Frau Adler waves instead of getting on. A wrong answer has no red signal.

## 5. Known limits

- English e18, 320 px: the board covers 64 % of the "sondern" card and 20 % of two other wagons. "sondern" is marked on the board.
- Sideways phones: boards cover much of the trains and the silent people, and the summary hides the taxi (from the board's place, also at 320 px). At 320 px, boards cover silent faces in e03, e24 and English e11. No speaking character is covered; live films have the same limit.
- Train words are small: at 0.74, about 9 px on phones.
- Desktop e27: the board covers part of the upper "?" wagons.
- p02 and p09 get no "verb in place" hint after the second miss (p09's two infinitives are still placed). After an answer, the player still puts "1" over the first tile, and "Ende"/"End" over the last one in p09.
- Pictures were taken at speed 3, muted. Real-time sound against the moves was not checked. Safari, real phones and iOS are untested.
- **Shared player bugs, not fixed here (one session is proposed for them):** the background can be blank for one frame when the picture changes height (seen again in `practice-try/de-p03-2miss.jpg`); boards can end up under the corner buttons (desktop e27 by 46 px and seven boards on sideways phones by 28 px; no text is covered); old praise can show above a new wrong answer.

## 6. Before release

1. Done: the owner approved pictures and sound (1 and 4 Dec 2026). The places listed for listening were: e01, b01, d01, e04 and e13 in German, and e01, b01, d01, e04 and e06 in English.
2. Release only when the owner asks. Web: WERKSTATT entry, the Worker's FEEDBACK_SCENES, versions, audio upload. The page is already on `?v=10`. iOS: SceneKind, a fallback colour, the set parts `door`, `storm`, `morning`, `taxi` and `train`, and a check of the 9,985 px wide wall and floor images.
