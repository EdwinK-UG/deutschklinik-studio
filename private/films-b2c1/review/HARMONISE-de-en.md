# Harmonising 34 B2–C1 films between de and en (Mitspielen reaction lines)

Goal: one German recording per character line serves both the German and the English film (fr and sw follow later).
Date: 2026-11-26. Only `de/`, `en/` and `review/` in `.local/films-b2c1/` were changed. fr and sw were NOT touched (paused
by the owner); what they will need is listed per id in `review/REACTIONS-<id>.md`, section "To do later for fr and sw".
Backups of the changed de/en files as they were before this pass are in the session scratchpad
(`harm-de-en-backup/`; k418 de backup was overwritten by a later copy), not in the project.

Films: C1 414, 415, 417, 418, 419, 426, 427, 428, 429, 430, 431, 432, 437, 440, 441, 443, 445, 446, 485, 486, 487, 488;
B2 86, 87, 88, 89, 90, 91, 94, 95, 96, 98, 100, 105. (Not touched on purpose: B2 109–176 and C1 449–484, being written
by other agents.)

## Rule applied
For every reaction rNN spoken by a character in the German film, the short German line in en is the first sentence of the
German reaction, unchanged, when it has up to 8 words and works alone. Otherwise one natural short line (up to 8 words) was
chosen, the German reaction was changed to start with it as its own sentence (usually a comma or colon became a full stop,
or a clause was split), and en uses it identically. Where the German reaction is the narrator's, en has one narrator
line (all were already so). The invented en lines (e.g. "Immer worden!", "Zufolge folgt!", "Ganz ohne sich!", k86 r01/r07,
k88 r04, k94 r09, k105 r01/r04) are gone. No hyphen or suffix spelling in a shared character line (k94 r09 "wenn-Satz"
became "Nach dem Komma …"; k105 r03/r04 "-lich", "-ieren" became "die Endung lich", "die Endung ieren" in de too).
The en narrator explanation (rNNb) was shortened or reworded wherever it repeated the new line (subtitle) or the first
sentence.

## What changed per film (rNN = Mitspielen reaction)
- k414: en reactions changed r01, r03, r04, r05, r07, r08, r09, r10; de reactions changed r07, r09
- k415: en reactions changed r05, r09; de reactions changed r01, r03
- k417: en reactions changed r01, r02, r03, r05, r06, r08, r09, r10; de reactions changed r10
- k418: en reactions changed r03, r04, r08, r10; de reactions changed r03, r07
- k419: en reactions changed r03, r06, r07, r09; de reactions changed r04
- k426: en reactions changed r01, r02, r04, r06, r07, r09; de reactions changed r06, r07, r10
- k427: en reactions changed r03, r04, r06, r07, r08, r10; de reactions changed r01, r04, r06, r08, r10
- k428: en reactions changed r03, r04, r06, r09, r10; de reactions changed r03, r09
- k429: en reactions changed r02, r03, r05, r06, r08, r09, r10; de reactions changed r02, r06, r09, r10
- k430: en reactions changed r02, r04, r10; de reactions changed r05, r07, r08, r10
- k431: en reactions changed r01, r04, r09, r10; de reactions changed r03, r06, r10
- k432: en reactions changed r01, r02, r05, r06, r07, r08, r10; de reactions changed r02, r05, r08
- k437: en reactions changed r01, r03, r04, r07, r09, r10; de reactions changed r04, r06, r09, r10
- k440: en reactions changed r06, r08, r09, r10; de reactions changed r08, r09, r10
- k441: en reactions changed r01, r02, r03, r07, r10; de reactions changed r02, r04, r06
- k443: en reactions changed r02, r03; de reactions changed r04, r07, r09
- k445: en reactions changed r01, r03, r05, r06; de reactions changed r01, r05, r06
- k446: en reactions changed r03, r05, r09, r10; de reactions changed r01, r06, r07
- k485: en reactions changed r01, r03, r05, r06, r08, r10; de reactions changed r01, r02, r08, r10
- k486: en reactions changed r01, r07, r08; de reactions changed r05
- k487: en reactions changed r04, r05, r07, r08; de reactions changed r02, r04, r05, r06, r08, r10
- k488: en reactions changed r03, r06, r07, r08, r09, r10; de reactions changed r08, r09, r10
- k86: en reactions changed r01, r07; de reactions changed r01, r07, r10
- k87: en reactions changed r09; de reactions changed none
- k88: en reactions changed r04; de reactions changed r03, r04, r09
- k89: en reactions changed r04, r10; de reactions changed r04, r05, r07, r08
- k90: en reactions changed none; de reactions changed r06
- k91: en reactions changed none; de reactions changed r09
- k94: en reactions changed r01, r07; de reactions changed r03, r04, r07, r09, r10
- k95: en reactions changed r04, r08; de reactions changed r01, r10
- k96: en reactions changed r08; de reactions changed r03, r06, r09
- k98: en reactions changed r08, r09; de reactions changed r03, r05, r06
- k100: en reactions changed none; de reactions changed r02, r06, r09
- k105: en reactions changed r01, r08; de reactions changed r01, r03, r04, r06, r08
The exact line, speaker, subtitle and the source of each line (first sentence / chosen) are in `review/REACTIONS-<id>.md`.
Subtitles were rewritten for every changed line; "en was" there shows the old line.

## Checked and consistent (no change needed)
- Line ids: identical set and order in de and en for all 34 films (film lines and p01–p10).
- German text of every character line in the film body: identical in de and en.
- Mitspielen: same kinds, options, answers, `auch richtig` variants and `falsch` tags in de and en. (Checked by script: no difference found.)
- Every reaction the German film gives to the narrator is a single narrator line in en.

## Other changes
- k418 (de + en): Liv's line id `li01` is now `lv01` (the note in the en header was adapted); `mx01`/`mx02` kept. fr and sw
  still say `li01`: rename there later.
- en/k99: "clamp" (5 places: Kern, act title, board note, narration e13, summary e30) changed to "sentence bracket" / "bracket".
  Left as is because not on the list: en/k134 has "sentence clamp" in a board note (and maybe fr/sw terms).
- de headers: "Mitspielen-Reaktionen N" updated where the German reactions changed (k414 177, k415 153, k418 149, k426 155,
  k427 172, k428 149, k429 159, k430 163, k431 170, k437 140, k441 158, k443 132, k445 143, k446 142, k485 220, k486 194,
  k487 167, k488 173). B2 de headers carry no reaction count. en headers carry only film words, which did not change.

## Left open
- fr/sw: see the REACTIONS files. Most fr/sw reactions still use the old en-style short lines.
- k446 r06 keeps "wieder-Verb" in the German reaction text after the shared line (only the shared line must be hyphen free).
- k414 r03 and a few other shared lines are the German film's own technical first sentence (e.g. "Das Frühere steht im Plusquamperfekt: gesichert worden waren."): correct by the rule, but a little long to say as a character; the owner may prefer shorter ones.
