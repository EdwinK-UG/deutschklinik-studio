# k86 report: Wäschetag (repaired by Claude, 30 Nov 2026)

Agent 86 built this film. The owner then asked Claude to fix it ("You fix it"). Agent 86 must not edit it again.
Agent 86's original report is kept in `build-k86-report-agent86.md`. Its captures, practice results and checksums are **out of date**. Its notes on simplified pictures, script observations and shared-file additions still apply, except where section 1 below says otherwise.

**Status:** the film is built and its picture and practice checks are done.
**Listening: NOT DONE.** No one has listened to either version, and neither has been watched as a continuous video. The owner needs to do both before any release.
Nothing has been committed, pushed, deployed, uploaded or released, and there has been no iOS work.

## 1. What was fixed

**Grammar and practice**
- Practice no longer shows the answer on the clothesline before the question is answered. This affected all ten questions.
- Leftover words no longer make wrong sentences (e27, e28).
- In e20, "Ja," no longer counts as position 1.
- Brackets only close on sentences with a second verb part. The brackets in e09 and e11 start at the first word.
- e08: the "aufhängen" action is in the film. The scissors come straight down between **auf** and **hängen**. They were set to cut through the stem.
- The e08 English title is "What **moves** to the end?". The approved script says "What **goes** to the end?". This is a deliberate change that still needs the owner's OK: on a 320 px phone, the CC button covers "end?" in the approved title (section 3). The narrator's line is unchanged.

**Pictures**
- Word cards on the line are spaced using measured letter widths, so they no longer cover each other on the two tightest screens. Very long middle phrases hang just below the line instead of shrinking.
- Cards placed by hand were moved in e14, l05/e20, e21, l10, e33, and practice questions 3 and 9. Questions 6 and 9 remove the "Ende" sign after a right answer.
- The duvet is in the basket. Lena is fully in the desktop picture while she's at the hedge.
- e15's English title is "Subject next to the verb". The CC button covered part of the old title.
- The garden is now drawn from −14.2 to 16.2 m. Before, the ground stopped inside the picture in l05 and l09 on a sideways phone with the translation line showing. It was first mistaken for a passing cloud.

## 2. Changed files (all uncommitted)

- **Film (private, `.local/scenes/k86-long/` and `k86-en-long/`):** `staging.mjs`, `build-packs.py`, both generated `script.mjs` files and both `lines.json` files. `build-packs.py` writes both `script.mjs` files, so board changes go there.
- **New or rewritten helper scripts in `k86-long/`:**
  - `rebuild.sh`: always use this to rebuild. It stops on errors and refuses an out-of-date `lines.json`.
  - `overlaps.mjs`: checks for overlapping word cards, and that the garden fills the widest picture.
  - `capture-final.sh`, `capture-review.sh` and `capture-e08.sh`: make the captures. They wait for the internet. `capture-final.sh` keeps failed attempts.
- **Garden:** `grammatik/buehne/sets/garten.js`, `assets/scene/sets/garten.json` and the images in `assets/scene/sets/garten/`. No other asset changed in the last re-bake. The sky images are half size.
- **Tools and docs:** `tools/bake-scene-assets.js` (garden size), `docs/scene-assets.md` (garden entry), and `tools/scene-frames.cjs`. A capture now fails if a character didn't load, and it logs failed requests.
- The shared player (`stage.js`, `platz.js`, `practice.js`) was **not** changed in this repair.

## 3. Results

| Check | Result |
|---|---|
| `rebuild.sh` (includes the script check) | passed; nothing to record |
| `overlaps.mjs` | no word card covers another; the garden fills every picture |
| Recordings | all 136 unchanged since before the repair (checksums); not listened to |
| `npm run check` | passed: 216 tests (215 passed, 1 skipped because the private archive isn't restored) and 43 of 43. Run after the last change this repair made to a repo file. The film in `.local` is the same as it was then |
| Final captures (`final4-<size>`) | 8 of 8, normal speed, 50 pictures each in order; 0 edge findings, 0 waiting warnings, no missing characters; film unchanged during the run |
| Practice (`practice-final4/`, 390×844, speed 3) | all 10 right and 10 wrong answers passed in German and English; no console errors |

**Pictures looked at:** all 400 `final4` pictures and all 84 practice pictures, on contact sheets, with some enlarged. The middle of e08 (the scissors) was checked separately at three sizes: English sideways, German desktop and German 320 px.

**Title test after `final4`:** the approved e08 title, "What goes to the end?", was tried, and English chapter 2 was recaptured at all four sizes (`final4-e08-<size>-try1` in `k86-en-long`). All 44 pictures passed the automatic checks, but at 320×640 the CC button covered "end?". The approved title is just short enough for the player to put the board beside the buttons, where they overlap. "What moves to the end?" is a little wider, so the board drops below them. "Moves" was therefore put back. After that rebuild, every file matches `final-sums.txt`, and both `lines.json` files are byte-identical to the `final4` build, so **all the `final4` and practice results apply to the current film**. The `final4-e08-*` pictures show the rejected title and don't count. Once the corner buttons are fixed in the player, the approved title can be used.

**Checksums (SHA-1)**

| File | Checksum |
|---|---|
| `staging.mjs` | 648f58e03abbd0f1d34787222312e32c5ec871c3 |
| `build-packs.py` | b33818c35ce4a4f703e3f81a8ef41c4308333f6c |
| German `script.mjs` | 0a03b9b0e5104d7e8f7622d18d1eb372a4418a51 |
| German `lines.json` | a933b6c4b391ac884368d4a6b6207f09fb5b7d2d |
| English `script.mjs` | b80c93fc5aa83f0be8612a98f65dd5aa3629f99f |
| English `lines.json` | bcea92b73d7fbbf91c85f7b2d51d96ee5e1509da |
| `garten.js` | e46f4157eb9a254712e9a5fe3656ae32ea39637d |
| `garten.json` | ef1fcf8012818f1e20bc7d03c6ed217cb37763d9 |

## 4. Captures that don't count

- **`final2`:** tested an out-of-date build. `script.mjs` had crashed and left the old `lines.json` in place, and the script check passed on that old file.
- **`final3`:** passed every automatic check, but all 50 German 390×844 pictures had **no people**. The set also showed the faults above: the missing ground, the covered title and Lena cut off.
- **Missing people:** the player downloads `rive.js` from jsdelivr, and that loads `rive.wasm` from unpkg. If `rive.js` fails while the page is loading, the film plays without characters and doesn't try again. Three later test runs also had no people. Two of them logged `ERR_INTERNET_DISCONNECTED`; the third was before that logging was added. Blocking jsdelivr gives the same picture. A dropped connection is therefore the **likely** cause in `final3`, but that run has no log to prove it. During `final4`, the connection dropped before the German 390×844 capture, and the script waited until it was back.

## 5. Known limits

- On sideways phones, large boards cover much of the picture, including the pumpkin and greenhouse in e12. When the narrator speaks, boards can cover characters who aren't speaking. Live films do this too.
- On phones, Lena is out of the picture for part of e13–l04 while she's at the hedge.
- On English desktop, a thin sliver of the basket shows at the left edge in l08 and h06.
- In question 6, the bracket line can cross the words when they wrap. Bracket lines can also cross the "2" badge or the "Ende"/"End" label. Both come from the shared player.
- The English summary board has an English title and German lines. The approved script has German lines too; here they're shortened to fit.
- The wider garden and its half-size sky images haven't been tested on iOS.

**Shared player bugs found, not fixed here.** Live films use the same code. Two separate sessions have been proposed to fix them:
- A film can play without its characters after a failed download (section 4).
- **Blank background:** it can disappear for one frame when the picture changes height. This was seen once, in `practice-final4/en-p01-2miss.jpg`. The cause comes from reading the code and hasn't been reproduced.
- **Corner buttons:** boards can end up under them. The player keeps 96 px clear, but the buttons need about 140 px.
- **Old praise:** after a wrong answer, praise from the previous question can show above "Passt nicht" until the reaction line starts.

## 6. Before release

1. The owner watches and listens to both versions, and decides whether "moves" is fine in the e08 English title.
2. Release only when the owner asks. The web needs the WERKSTATT entries, the Worker's FEEDBACK_SCENES list, versioning and the audio upload. iOS needs SceneKind, a fallback colour for the garden, and a check of the garden images.
