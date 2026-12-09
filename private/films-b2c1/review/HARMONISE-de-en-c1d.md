# Harmonising 18 C1 films between de and en (Mitspielen reaction lines), batch c1d

Goal: one German recording per character line serves both the German and the English film (fr and sw follow later).
Date: 2026-11-26. Only `de/`, `en/` and `review/` in `.local/films-b2c1/` were changed. fr and sw were NOT touched (paused
by the owner); what they will need is listed per id in `review/REACTIONS-<id>.md`, section "To do later for fr and sw"
(for ids whose fr/sw film does not exist yet, the section says so). Backups of the de/en files before this pass are in the
session scratchpad (`harm-c1d-backup/`), not in the project.

Films: C1 449, 453, 456, 457, 461, 463, 464, 465, 466, 467, 468, 471, 472, 473, 475, 479, 483, 484.

## Rule applied
Same as in `HARMONISE-de-en.md`: for every reaction rNN spoken by a character in de, the en short German line is the first
sentence of the German reaction, unchanged, when it has up to 8 words and works alone. Here the English writer had already
shortened the lines of most films without changing de; in nearly all cases his short line was a good one, so the **German
reaction was changed to start with it as its own sentence** (a comma or colon became a full stop, or a clause was split or
reordered) and en kept its line. Only two en lines were replaced (k467 r07, k484 r08). Narrator-only reactions in de are
a single narrator line in en (all were already so). No hyphen or suffix spelling in any shared line.
The en narrator explanations (rNNb) were checked against the lines; none repeated the line, so only k484 r08b was reworded.

## What changed per film (rNN = Mitspielen reaction)
- k449: en reactions changed none; de reactions changed r01, r09, r10
- k453: en reactions changed none; de reactions changed r05, r06, r10
- k456: en reactions changed none; de reactions changed none
- k457: en reactions changed none; de reactions changed r04, r07, r10
- k461: en reactions changed none; de reactions changed r05, r10
- k463: en reactions changed none; de reactions changed r01, r02, r04, r07, r08, r10
- k464: en reactions changed none; de reactions changed r04, r05, r08
- k465: en reactions changed none; de reactions changed r03, r04, r05, r06, r07, r09, r10
- k466: en reactions changed none; de reactions changed r02, r07
- k467: en reactions changed r07; de reactions changed r03, r05, r07, r10
- k468: en reactions changed none; de reactions changed r01, r02
- k471: en reactions changed none; de reactions changed r02, r09
- k472: en reactions changed none; de reactions changed r04, r07
- k473: en reactions changed none; de reactions changed r01, r05, r06
- k475: en reactions changed none; de reactions changed r03, r05
- k479: en reactions changed none; de reactions changed none
- k483: en reactions changed none; de reactions changed r02
- k484: en reactions changed r08; de reactions changed r08, r09
k449, k453, k456, k457, k461, k463, k464, k465, k466, k467, k468, k471, k472, k473, k475, k479, k483, k484: exact line,
speaker, subtitle and source per id are in `review/REACTIONS-<id>.md`.

## The two en changes
- k467 r07 (OPA): "Erst gezüchtet, jetzt stolz." (fragment) -> "Ich habe ihn gezüchtet, jetzt bin ich stolz." (8 words); the German reaction used to open "Erst habe ich ihn gezüchtet, jetzt bin ich stolz." (9 words).
- k484 r08 (BERGER): "Aus seit wird seit oder seitdem." (nonsense: seit becomes seit) -> "Aus der Anmeldung wird wieder ein Verb."; de reaction reordered to start with it ("Und davor steht seit oder seitdem." now last); r08b reworded to match.

## Checked and consistent (no change needed)
- Line ids: identical set and order in de and en for all 18 films.
- German text of every character line in the film body: identical in de and en (checked by script).
- Mitspielen: same kinds, options, answers, `auch richtig` variants, tiles and `falsch` tags in de and en (only the
  English translation of the parenthesised notes differs, e.g. k456 p09, and "one tile is left over").
- Every reaction the German film gives to the narrator is a single narrator line in en.
- de headers: "Mitspielen-Reaktionen N" updated where the German reactions changed (k449 170, k453 151, k457 162, k461 175,
  k463 195, k464 172, k465 172, k466 165, k467 143, k468 166, k471 131, k472 138, k473 154, k475 144, k483 190, k484 172;
  unchanged for k456 174 and k479 161). The count is the words of all reaction texts; the film word counts did not change.

## Notes / left open
- k479: en has an extra board mark "✗ eine Entscheidung machen" (board at e20, plus a spoken "it's treffen, not machen" in e20).
  It is an English-speaker trap that is not on the lesson page and not in the German film. Kept: it only adds one chip to
  the board of the "beweglich" step and does not clash with de's boards (de shows the same board without the chip). The owner
  may drop it if the board should be identical in all versions.
- Several shared lines are fragments in the German film's own style ("Sollte auf Position 1.",
  "Aus so wird zu.", "Im zweiten Teil steht das Zeigewort."). They are correct by the
  rule and short, but the owner may prefer fuller lines when recording.
- fr/sw: see the REACTIONS files; where fr/sw exist (k449, k453, k475, k479, k483, k484 fr; k449, k453, k456, k457, k461, k463 sw)
  they still use the old en-style lines and need the shared ones; the other fr/sw films are not written yet.
