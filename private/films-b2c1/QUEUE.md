# Work queue (coordinator)

Start in this order as helper slots free up (max 20 at once):
1. (started) writer B2 161–166
2. (started) reviewer DE 427, 428, 429, 430, 431, 432 (prefix rev-de-c1c-) — writer notes: 427 genitive endings added, "um des lieben Friedens willen"; 428 "Elf Präpositionen" grid has ten rows (no number said); 429 five areas vs four answer boxes; 430 von Kenia → aus Kenia; 431 Rowdy bonus; 432 sich bedienen/bemächtigen only on board, village hall shared with 472
3. writer B2 167, 169, 170, 176 (prefix w-b2k-)
4. reviewers for each finished writer batch: 449–463, 464–471 (writer notes in its report: 464 dermaßen/noch; 465 auch vs trotzdem; 468 and 471 bonus tips beyond page), 116–125 (116 entlang+Genitiv; 124 stammen aus/von; 125 Plusquamperfekt meaning not taught), 472–484, 86–91, 94–105, 109–114, 116–125, 126–133, 134–140, 141–147, 148–154, 155–160, 161–166, 167–176
5. then en/fr/sw for every chapter (writers per language, then reviewers)

Done: pilots 97, 99, 439, 482 (de/en/fr/sw written; de reviewed; en/fr/sw reviews running);
de written: 401–413, 414–426, 427–432, 437–446, 485–488; de reviewed/reviewing: 485–488, 401–413, 414–426, 437–446.

## Status when the usage limit was reached (2026-11-26)
- de written (not yet reviewed): 94–105, 116–125, 134–140, 449–463?, 464–471, 472–484? (check files), plus batches still running.
- Still running at the cut-off: writers 86–91, 109–114, 126–133, 141–147, 148–154, 155–160, 161–166, 167–176, 449–463,
  472–484; reviewers 485–488, 401–413, 414–426, 437–446, 427–432; en/fr/sw pilot reviewers; the k99 animation build.
- Next: check `ls de/` + `ls review/de/` to see what finished; start reviewers for every de file without a review;
  then en/fr/sw for all chapters; then animations 97, 439, 482 after k99; iOS port of new v1 vocabulary; install on iPhone.
- Final consistency pass (after all reviews): accept natural correct variants flagged by reviewers, e.g. k410 p07
  "dass früher die Straße hätte gesperrt werden müssen"; one shared hut asset for k401 + k429 (animators).
- Final pass decisions (owner-style defaults, 2026-11-26): k464 e22 "Kato" → Opa (in all languages); k467 recast so it
  doesn't echo k437 — statement taken by Frau Adler instead of Herr Berger, p03 uses gehen/gegangen instead of a
  lassen leftover; k465 keeps e20b; k86 keeps e23b.
- k479: narrator names three verbs per group, the rest stay on the board (no read-out lists). k475 "so schnell wie
  irgendwie möglich" stays graded wrong (as the page does).

## Next to start (as slots free up), in order
1. (started) sw: 437–446, 485–488
2. en/fr/sw: 464, 465, 466, 467, 468, 471 (after the final-pass decisions for 464/467 are applied — tell writers)
3. en/fr/sw: 472, 473, 475, 479, 483, 484 (apply the k479 decision)
4. de 449–463 reviewed (all 48 C1 de final); en/fr/sw for 449–463 (k463: add one short line that relaxed speech uses wobei with main-clause order)
5. B2: reviewers running for 109–114, 116–125, 126–133, 134–140; writers for 141–176 running; then their reviews; then en/fr/sw
6. reviewers for en/fr/sw of every batch (one per language per batch)
- B2 final pass (after all B2 reviews): k120 — the learner slips (*Mich tut der Rücken weh*, *den Zähne*) go to Liv,
  not native Opa; k418 Liv id li→lv; hyphen scan; header recount.
- Final pass (all films, all languages): grep for promises that the flashcard keeps the example sentence ("mit dem
  Beispielsatz", "with the example") and fix them.
- B2 final pass: app pointers that name specific exercise content (k148, k149, k151, k153, k154, k414, k417, k486 …) →
  generic wording per GUIDE.md.
- Reaction-line harmonisation (after en/fr/sw of a batch exist): apply GUIDE rule (first German sentence of the de
  reaction, ≤ 8 words) to en/fr/sw identically; write review/REACTIONS-<id>.md. Known mismatches in C1 401–413 en
  (k407 r05 r06 r07 r09; k408 r01 r02 r05; k410 r08; k412 r09; k413 r01 r03 r04 r06 r08 r09 r10) — tool:
  fr/w-fr-c1a-react.mjs <ids>.

## Update 2026-11-26 (late morning)
- de reviewed and final: 155–160, 167, 169, 170, 176 (reviewer 161–166 still running). Then all 66 B2 de are final.
- Started: fr 134–154. Next as slots free: sw 134–154; then en/fr/sw 155–176; then reaction harmonisation + language reviewers per batch.
- New owner questions from reviewers: k159 page items needing deren (move to k160?); k167 negation exercise accepting keine Konsequenzen; k170/k176/k155 recording stress notes (RECORDING-NOTES.md).
- en 414–432 written (12 files). Note: en writer invented short German reaction lines where the de film gave reactions to the narrator only (e.g. "Immer worden!") — harmonise 414–432 across en/fr/sw after fr/sw land; k418 keeps li01/mx01 ids until the B2/C1 final pass renames li→lv in all languages; pilots k439/k482 en still write buttons without {de:} → harmonise.
- k99 animation built (German, recorded with Azure, local page grammatik/passiv/?local, 8.5 min). Left: en/fr/sw script.mjs for k99 (+ reaction recordings), release steps (grammatik.js scene map, FEEDBACK_SCENES, pack/upload), iOS port of new vocabulary (prop, move, morph, tape, dim, ghost; board morph, drawers; practice react/stage/two-gap), tall e25 board on phone, board morph timers use real time.
- Started: sw 134–154; k97 animation (after k99). Next animation after k97: k439, then k482 (one at a time — they share grammatik/buehne files).

## Model rule (owner, 2026-11-26)
- Routine jobs → model "sonnet" (Sonnet 5.5): reaction-line harmonisation, word counts / header recounts, hyphen scans,
  flashcard-promise grep, id renames (li→lv), format checks, button {de:} harmonising.
- Writing, reviewing (de/en/fr/sw) and animation builds stay on Opus 5.5 (default).
- The C1 401–413 harmonisation already running on Opus is left to finish.
- (late) de k98 p08 fixed: options müsstest/musst/musstest (en writer found the bug). en 86–105 written; harmonise needed:
  new short German reaction lines (k86 r01/r07, k88 r04, k94 r09, k105 r01/r04), "sentence bracket" vs "clamp" (k99 en).
- fr 437–446/485–488 and sw 414–432 written. Started: en 155–176, fr 155–176. Next: sw 155–176 (Opus), harmonisation
  (Sonnet) for 414–432, 437–446/485–488, 86–105; then language reviewers.
- Owner decisions 2026-11-26: k167 negation follows page rule (keine Konsequenzen/Initiative/Verantwortung now wrong —
  done in .local/grammar-b2c1/chapters/k167.json); k159 deren items get a "Zuerst ansehen" link to chapter 160 (shown as
  Kapitel 71): web code done (grammatik.js seeHTML + `see: [160]` field, lesson-help.js labels), still TODO: add
  `"see":[160]` + instr sentence to k159 groups gap8-uAntworten0/…6–10, build.cjs, verify.cjs, iOS rendering, then
  lessons release (owner's go). Note: k159 "Kapitel 71" reference is actually correct (160 is shown as 71).

## OWNER: French and Swahili PAUSED (2026-11-26, afternoon)
- "put a pause to Swahili and French, focus on English and German; I'll tell you when to add them; keep their files intact."
- Do not resume or start any fr/sw writer, reviewer or harmoniser; never delete or edit fr/ sw/ files. Agents whose fr/sw
  work stopped at the usage limit (to resume LATER via SendMessage): fr C1 414–432 (ad1fa13fdd27a1f5b), fr C1 449–484
  (ad98bf24ae1d7bf33), sw C1 449–484 (aa8fb59c05e118fdf), fr B2 109–133 (acfd2c8602d19a1a5), sw B2 109–133
  (a1b37a0823e69d989), fr B2 134–154 (a94f12a3c1d25d78d), sw B2 134–154 (a3661a670c64bb13d), sw B2 86–105
  (a5fa433346952742f), fr B2 155–176 (a2f7da33da6b81353). sw B2 155–176 not started.
- Resumed (en/de): en C1 449–484, en B2 109–133, 134–154, 155–176; k97 film (German); C1 401–413 harmonisation (de/en only).
- Started: de/en reaction harmonisation (Sonnet) for 414–432, 437–446, 485–488, 86–105.
- Next (en/de): en language reviewers per batch after its harmonisation; B2/C1 German final pass items; k439, k482 films.
- en B2 109–133 written. C1 401–413 harmonised (de/en/fr/sw — fr/sw were edited before the pause reached that agent;
  kept, originals in scratchpad harm-c1a-backup/). Started: de/en harmonisation B2 109–133 (+ k120 slips → Liv,
  k133 m→mx), en reviewer C1 401–413. Next: en reviewers for each batch once its harmonisation is done.
- en written: C1 449–484 (18), B2 155–176 (16). de/en harmonised: 414–432, 437–446, 485–488, 86–105 (en reviewers
  running for those three batches). Started de/en harmonisation for C1 449–484 and B2 155–176 (Sonnet).
- Still running: en B2 134–154 writer, harmonise B2 109–133, en reviewer C1 401–413, k97 film.
- Then: en reviewers for 109–133, 134–154, 155–176, 449–484; B2 German final pass (app pointers generic, flashcard
  promise grep, hyphen scan); k439 and k482 films.
- en complete: all 114 films written in English. Harmonised de/en: 401–413, 414–432, 437–446, 485–488, 86–105, 109–133.
  Running: harmonise 449–484, 155–176, 134–154; en reviewers 401–413, 414–432, 437–488 (437–446+485–488), 86–105, 109–133.
- German final pass (Opus, after all harmonisers): app pointers generic in de (148, 149, 151–154, 414, 417, 486 …),
  flashcard-promise grep, hyphen scan in spoken lines, header recount (k111, k124, k131).
- en C1 401–413 reviewed: all ready after fixes. For the German final pass: k401 p05/p09 prompts add "mit dem Verb vorn",
  p05 also accept "Hätte ich doch die Mütze nicht vergessen!"; k410 e29 app pointer generic. Before recording English:
  short Azure test of plain German words in the English voice (nicht, auch, hätte, wäre, würde, worden, beinahe, zu,
  sollte, so) — lines 407 e23, 410 e23, 413 e20, 413 e24; "side clause" → "dependent clause" in all en.
- de/en reaction harmonisation COMPLETE for all 114 films. en reviewers running: 414–432, 437–488, 86–105, 109–133,
  155–176, 449–484, 134–154 (401–413 done). German final pass after reviewers: also hyphen spellings in spoken
  German (k134 r03/r06 "aus-ge-räumt", "n-Deklination", "dass-Satz"), k401 p05/p09, k410 e29.
- en C1 414–432 reviewed: all ready after fixes. German final pass adds: app pointers in de 414 e33, 415 e33, 417 e30,
  426 e30, 418 e29, 428 e26, 429 e26, 430 e25, 431 e27 (suggestions in review/en/k<id>.md); k419 p04 prompt "Welcher der
  sechs weiteren Fälle?"; k414 p04/p05/p10, k415 p07 add „im Konjunktiv I“; k427 p04 more answers; k430 e10 digits;
  k432 p02 replace impossible wrong option *einem Anmeldung* (de+en; fr/sw later). Decisions (default): narrator and
  subtitles say "Opa" (not Grandpa) in en, as the pilots.
- English voice test (all reviewers ask): record ~10 short en lines with plain German words (worden, es, an, um, zu,
  zufolge, nicht, hätte, die) and transcribe with whisper; if misread, use SSML lang tags for single German words.
- Voice-test question settled: en narrator = Katja (German voice), so plain German words are read correctly (GUIDE.md
  note added). No test needed. en B2 109–133 reviewed: all ready after fixes. German final pass adds de app pointers
  k109 e31, k111 e23, k112 e23, k113 e23, k114 e28, k120 e27, k124 e22, k125 e26, k126 e24, k127 e24, k128 e23, k131 e23;
  k122 e14 narration vs board (Anton/Ich). LESSON-ISSUES: k111 Sprechen "gegenüber der Post" marked as Genitiv.
- en B2 86–105 reviewed: all ready after small fixes. German final pass adds: de/k105 spoken hyphenated suffixes
  (e03, e13–e16, e23, e25, p02 "auf -bar" → "die Endung bar"); k100 p03 add auch richtig "Hier dürfen keine Bilder
  berührt werden" (de + en); all de app pointers generic. tekamolo = one word everywhere (GUIDE).
- en C1 437–446/485–488 reviewed: all ready (k441 no changes). German final pass adds: de app pointers k440 e30, k443 e27,
  k486 e28, k487 e33; de/k445 e27 flashcard promise ("am besten mit einem ganzen Satz") → word only; k487 e19 Lena not
  in the film.
- en B2 155–176 reviewed: all ready after fixes. German final pass adds: k169 p05 also accept "Er ist dabei, …".
  en consistency pass (Sonnet, after last reviews): case names → German terms (k160 etc.), "Grandpa" → "Opa"
  (k427 …), tekamolo spelling; k159 e24 cut the "drive on the left" joke (Kenya/UK viewers).
- en C1 449–484 reviewed: all ready. k479 keeps one spoken clause (make vs treffen) — fine. Final pass: de app pointers
  449 e37, 453 e27, 456 e32, 457 e28, 461 e29, 465 e29, 466 e27, 467 e28, 468 e28, 472 e29, 473 e26, 475 e26, 479 e28,
  483 e26 (+ en/k482 e34); k456 e05/e06 board for das Signal; k468 p05 hint; k484 p09 prompt; k483 e18 "von oder durch";
  k449 Prüfen; better shared reaction lines (table in review/en of that batch's report → apply in de+en+REACTIONS):
  456 r01, 461 r01, 463 r08, 464 r08, 465 r04, 468 r08 r10, 472 r04, 473 r03, 479 r07, 483 r05 r10, 484 r09.
- en B2 134–154 reviewed: all ready. Neu only resets (no generator in B2–C1) — GUIDE fixed; final pass fixes all de/en
  lines (incl. pilots). Final pass scope extended to 134–154. Recording notes: k153 capital SO stressed.
- German FINAL PASS done (review/FINAL-PASS-de.md): de + en are final for all 114 films (fr/sw untouched, paused).
  Decisions: Roman numerals (Konjunktiv II, Partizip II, Futur I) stay in the text; the recording step reads them as
  zwei/eins in de and two/one in en (add a normaliser in tools/azure-tts.cjs or the script reader before recording).
  Story names in Sprechen sample sentences are fine. Shared lines not opening the de reaction (k412 r01/r03/r07, k439
  r09, k97 r05, k164 r02) get their own short recordings.
- Next: k439 film (running), then k482 film; then English versions of the pilot films (k99, k97, k439, k482:
  script.mjs per en, record with Katja); iOS port of the new v1 vocabulary; owner decides on recording all films.
- k439 film built (German, ~8 min, grammatik/futur2/?local). New vocabulary "since k439" (sets/act set, wohnung set,
  tone guess, sure, look flag/slot + w, morph cork, tint future, tape band, board timeline, order slots/bad) → iOS port
  (the running iOS port covers k99+k97 only; port k439 after). Started: k482 film (German); English versions of k99, k97.
- English films k99 + k97 built and recorded (Katja narrator, German character recordings reused, short reactions cut
  from German recordings — listen check). Watch: /grammatik/passiv/?local&lang=en, /grammatik/konjunktiv/?local&lang=en.
  Left: pack + upload for lesson page/app; player: typed answers don't wait for two-line reactions (practice.js:132);
  player labels "Ton an", "Vollbild", "Ende" stay German in en. Next: English k439, k482 after its German build.
- iOS port of k99+k97 vocabulary done (uncommitted; 56 tests pass; screenshots in scratchpad/shots/). Needs on release:
  deploy assets/scene/ (404 live today) + pack/upload film audio. Approximations: whole-picture sepia, ghost brightness,
  drawer animation. Doc fixes for web: ghost default dur 0.6 vs doc 0.8; {k:} pill colour; document order bad/slots;
  bridge geometry into manifests. Next iOS port: k439 vocabulary (+ k482 when built).
- ALL 4 PILOT FILMS BUILT IN GERMAN (k99 passiv, k97 konjunktiv, k439 futur2, k482 nominalstil; pages ?local).
  English done: k99, k97. Running: English k439, English k482, iOS port of k439+k482 vocabulary.
  k482 new voices: Frau Adler = Tanja, Herr Berger = Christoph (chosen by measurement, listen check).
  Known player nits: practice slot labels "1, 2, Ende" on p08; three-option choice ends before the second wrong
  option's picture; phone screen text small.
- English k439 built (futur2/?local&lang=en, $0.11). Player nits for the release pass: tab title stays German with
  lang=en; long choice options wrap on phones (p08/p09). Remaining: English k482 (running), iOS port k439+k482 (running).
- English k482 built (nominalstil/index.html?local&lang=en, $0.12). ALL 4 PILOTS IN DE + EN. k482 staging got 3 new CUE
  keys (e31pron, e31not, e23obw). Started: web player polish (labels per language, tab title, typed-answer wait,
  practice layout on phones, slot labels, second wrong option staging, board animations on scene clock, doc fixes).
- iOS port of all 4 pilots done (uncommitted, 62 tests, screenshots in scratchpad/shots/). Release needs:
  assets/scene/ deployed + tools/liv3d/models/cast/2d/a06.riv (Frau Adler) deployed + audio pack/upload + chapter
  scene map + FEEDBACK_SCENES. Then commit iOS (Features/Scenes + see-link) when the owner approves.
  (a06.riv exists locally but tools/liv3d/.gitignore ignores models/*; a01–a05 were force-added — release: `git add -f
  tools/liv3d/models/cast/2d/a06.riv` (+ a06.motion.json if a01 has one tracked).)
- Web player polish done (labels de/en/fr/sw, tab title per version, typed answers wait, phone layout, seats field,
  last wrong choice staged, board on scene clock; docs "Practice behaviour" section). iOS asked to follow it.
  RELEASE CHECKLIST (owner's go): commit v1 player + 4 film pages + assets/scene + a06.riv (git add -f); pack + upload
  audio for k99/k97/k439/k482 (de + en); chapter scene map in grammatik.js; FEEDBACK_SCENES in Worker; deploy Worker;
  iOS commit + build.
