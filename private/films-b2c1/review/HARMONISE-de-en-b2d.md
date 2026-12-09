# Harmonising 16 B2 films between de and en (Mitspielen reaction lines), batch b2d

Goal: one German recording per character line serves both the German and the English film (fr and sw follow later).
Date: 2026-11-26. Only `de/`, `en/` and `review/` of the listed ids were changed. fr and sw were NOT touched (paused by the
owner); no fr/sw file exists yet for these ids, so each `review/REACTIONS-<id>.md` says "To do later for fr and sw: write them
with the lines above". Backups of the de/en files as they were before this pass are in the session scratchpad
(`harm-b2d-backup/`), not in the project.

Films: B2 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 169, 170, 176.

## Rule applied
As in `HARMONISE-de-en.md`: for each reaction spoken by a character in the German film, the short German line in en is the
first sentence of the German reaction when it has up to 8 words and works alone (already so in most places, nothing to do).
Otherwise one natural line of up to 8 words, and the German reaction now begins with it as its own sentence (the rest of the
old sentence follows, with a full stop where there was a colon or comma). Narrator-only reactions stay one English narrator line
(all were already so). No hyphen or suffix spelling in a shared line (k159 r05 "da-Wort" is a hyphenated compound, allowed).
The en narrator explanation (rNNb) was adapted only where it would repeat the line (k155 r03, k158 r03, k167 r07).

## What changed per film (rNN = Mitspielen reaction; "de" = de film starts with the line now)
- k155: de r01, r03, r07, r08 (en lines kept; r03b reworded)
- k156: de r02, r07, r09; en r09 ("Nach gehen: ohne zu, ohne Komma." became "Nach gehen kein zu und kein Komma.", a real sentence)
- k157: de r03, r05, r07, r10 (en lines kept)
- k158: r03 de + en. Anton's "In ohne steckt schon ein nicht." fitted only the wrong option "ohne nicht herunterzufallen", not
  "ohne herunterfallen" (zu missing). New line for both wrong options: "Nach ohne steht zu, aber kein nicht." The old sentence
  follows it in de; en r03b reworded ("The not is already inside ohne. And with herunterfallen, zu goes into the middle")
- k159: de r08
- k160: de r06, r07, r08
- k161: de r01, r08
- k162: de r07
- k163: nothing to change (the German first sentence of r10 contains "…"; listed in REACTIONS-163 so the checker's split is not read as a mismatch)
- k164: de r01, r08 (r02 "Wann? Das ist eine Zeit." was already in de as start)
- k165: nothing to change
- k166: de r04
- k167: de r04, r07, r09, r10 (r07 and r10 slightly reworded; r07b reworded so it does not repeat the line)
- k169: de r05, r10
- k170: de r07, r10
- k176: de r01, r07, r08, r10
All shared lines, speakers, en subtitles and sources are in `review/REACTIONS-<id>.md` (written new for all 16 ids).

## Checked and consistent (no change needed)
- Line ids and speakers: identical set and order in de and en for all 16 films (film lines and p01–p10; k155 has p01–p09).
- German text of every character line in the film body: identical in de and en.
- Mitspielen: same kinds, options, answers, `auch richtig` variants and reaction ids/speakers in de and en (checked by script).
- Every reaction the German film gives to the narrator is a single narrator line in en; every character reaction in de is the same character in en.

## Left open
- fr/sw: no files exist yet for these ids. When written, they must use the lines in the REACTIONS files.
- Short interjection lines kept as the shared line (first sentence unchanged): k156 r01 "Au!", k167 r02 "Ah, verstehe!", k170 r01 "Stopp, noch mal.", k176 r02 "Autsch!". They are fine by rule but very short recordings.
- Some shared lines contain a colon (k159 r01, k161 r05, k163 r05, k176 r01 "Wenn es regnet: Das ist ein Nebensatz."), left as the German film wrote them.
- Several en subtitles/rNNb for unchanged lines were not re-reviewed beyond repetition checks.
