# Build brief: B2 films 4–6 (lessons 89, 90, 91), German + English, for Gemini Carbon

Private. Written 29 Nov 2026 by the Claude Code session that built the four pilot films and wrote the brief for lessons 86–88.
This brief adds to `BUILD-k86-k88.md` (same folder). **Read both completely before you start.** `BUILD-k86-k88.md`
sections 1–7, 9, 10 and 11 apply to you **in full**. Where they say "k8N", read your lesson's base (k89, k90, k91). This
file replaces its sections 0 and 8 for your three films and adds section A (access) and section B (order of work).

## A · Getting into the project (do this first)

The project is a folder on this Mac: **`/Users/edwin/woerterbuch`** (a git repository; a website plus private working
files). You need an agent that runs on this Mac with file access and a shell. A browser chat cannot do this job.

1. **Open the folder as your workspace:**
   - **Gemini CLI:** in Terminal run `cd /Users/edwin/woerterbuch && gemini`, and trust the folder when asked.
   - **An IDE agent (Antigravity, VS Code …):** File → Open Folder → `/Users/edwin/woerterbuch`.
2. **The private folder `.local/` is git-ignored on purpose**, and some file tools hide git-ignored files. If your file
   search or read tool says a `.local/…` path does not exist, read it through the shell instead, for example
   `cat .local/films-b2c1/de/k89.md` or `sed -n 1,80p .local/scenes/k482-long/staging.mjs`. Everything you need is
   there; it is not missing.
3. **Check the tools once:**

   ```bash
   cd /Users/edwin/woerterbuch && export PATH=/opt/homebrew/bin:$PATH && node --version && ffmpeg -version | head -1 && python3 --version && ls .local/films-b2c1/de/k89.md .local/films-b2c1/en/k89.md .local/scenes/k482-long/staging.mjs
   ```

   You need node 24 (`/opt/homebrew/bin`), ffmpeg and python3. Google Chrome is installed; `tools/scene-frames.cjs` and
   `tools/bake-scene-assets.cjs` start it headless themselves.
4. **Private keys:** the recording tool reads its Azure key itself from a file you must **never open, print or copy**
   (`.env.azure`, like every `.env*` file, `worker/.dev.vars`, `config.local.json`). If a recording fails with "no
   .env.azure", stop and tell the owner.
5. **Previews:** pages are served by a small local web server on port 8798 (`BUILD-k86-k88.md` section 3 has the
   command; start it only if nothing answers). Open your film at
   `http://127.0.0.1:8798/grammatik/<folder>/index.html?local` and `…?local&lang=en`.

**Other agents are working in this same folder right now**: three agents on lessons 86, 87 and 88. They own
`.local/scenes/k86*`, `k87*`, `k88*`, the pages `grammatik/satzklammer/`, `konnektoren/`, `satzmitte/`, and the new
sets `garten` and `bahnhof`.
- Do not touch their files.
- `git status` already shows their changes; that is expected, so do not revert or "clean" anything.
- Follow the shared-file rules and the Chrome lock (`/tmp/dk-chrome.lock`) of `BUILD-k86-k88.md` section 3 exactly.
- Before you add a thing or a picture, `grep` `grammatik/buehne/tiere.js` and `bilder.js` for the name. If another agent
  already added a thing that fits (for example a laptop), reuse it; if a name is taken by something different, add a
  `2` to yours.

## 0 · Your three films

| Lesson (site: Kapitel) | Film | Base | Page folder | Set | Cast (who appears) | `cases` |
|---|---|---|---|---|---|---|
| 89 · Zeit, Grund, Art und Ort: Angaben in der Satzmitte (Kapitel 4) | "Der Abend vor der Prüfung" | `k89` | `grammatik/angaben/` | existing `wohnung` (+ `sets: ['dorf']` for two acts) | lena, adler | false |
| 90 · Enge Begleiter des Verbs und ihre Position (Kapitel 5) | "Das Schachfest" | `k90` | `grammatik/begleiter/` | existing `dorf` | opa, berger, huber (passes by, silent) | false |
| 91 · Satznegation und Teilnegation mit nicht (Kapitel 6) | "Montagmorgen im Büro" | `k91` | `grammatik/negation/` | existing `redaktion` (here: a planning office) | huber, berger, anton (the technician, silent), lena (finale, silent) | false |

- Scripts: `.local/films-b2c1/de/k89.md`, `en/k89.md`, `de/k90.md`, `en/k90.md`, `de/k91.md`, `en/k91.md`. The film is
  these scripts, word for word.
- Lesson pages: `.local/grammar-b2c1/chapters/k89.json`, `k90.json`, `k91.json`.
- **No new set** for any of the three. You do not edit `tools/bake-scene-assets.js`. Bake only things and pictures:
  `node tools/bake-scene-assets.cjs --only bilder,tiere,check`, under the Chrome lock.
- Voices: `BUILD-k86-k88.md` section 7. All six speakers here (elisa / narrator, lena, adler, opa, berger, huber) are in
  that table. Anton and Lena do not speak in k91.

## B · Order of work

Build **one film completely** (both languages, every check of section 9, its report) before you start the next:

1. **k89** first. It creates the picture `hafenstadt`, which k91 reuses.
2. **k90.**
3. **k91.**

After each film, write its report (`BUILD-k86-k88.md` section 10) as a file
`.local/films-b2c1/review/build-k8N-report.md` and say in the chat that it is done. Then go on. At the end, give one short
summary of all three.

## 8 · The pictures: what to use, scene by scene

The shared visual language of `BUILD-k86-k88.md` section 8 applies (strip on boards, word props, picture bubbles,
weather, sounds). Every name below marked *new* is yours to draw (original Canvas code, real size in metres, origin at
the foot unless said, no text inside the image). Every other name already exists.

### 8.1 · k89 "Der Abend vor der Prüfung": Lena's flat, set `wohnung`

**Set parts:** `win`, `wet`, `eve`, `done`, `door`.
- Use `setStart: { eve: 1, done: 1, win: 0, wet: 0, door: 0 }`: evening, the flat furnished.
- Acts 7 and 9 play outside in `dorf`: `sets: ['dorf']`, with `set: 'dorf'` on those two acts.

**The visual code: the four-compartment shelf** (*new* thing `fachregal`).
- An open wooden shelf, 1.6 m wide, 0.9 m high, with four compartments side by side, each with a painted coloured
  back and a small painted icon, no letters:
  - blue with a clock;
  - red with a question mark shape;
  - green with an open hand;
  - yellow with a map pin.
- Stand it at x 0.6, d −1.2, on a low cabinet: draw the cabinet as part of the thing, so the compartments sit at
  1.0–1.6 m.
- Write the four compartment centres in a comment (x offsets −0.6, −0.2, 0.2, 0.6 m from the thing's centre, y 1.3 m),
  so `staging.mjs` can slide books into them.
- The questions "wann?", "warum?", "wie?", "wo?" are small `paper` word props above the compartments. They appear in
  act 2.
- **Books** are word props with `look: 'paper'` (the Angabe's words). In the German version the question is said aloud,
  not written on the book. A book slides into its compartment with `move` (`dur` 0.6, `ease`) and `sfx: 'tick'` (the
  script's "tock").

**New things:**
- `lernkarten`: a messy stack of index cards, 0.25 m;
- `radio`: a small retro kitchen radio, 0.3 m.

**New pictures:**
- `glatteis`: an icy pavement, a car stuck in a parking space, a woman walking carefully;
- `pruefung`: a young woman writing an exam at a desk under a sloping attic roof (used with `tone: 'sepia'`);
- `schlossberg`: a castle on a wooded hill above an old town with a river and a bridge, original design, no
  recognisable real building;
- `karte`: an outline map of Germany with one dot in the south-west, no letters;
- `hafenstadt`: a sunny little harbour town with four houses along a beach painted blue, red, green and yellow, no
  letters.

**Reuse:**
- things `fahrrad` (Lena rides it with `ride`), `schloss` (the padlock), `kalender`, `wanduhr`, `tasse`, `handy`;
- pictures `studium`, `essen`, `feier`, `sonnig`, `fahrplan`, `telefonieren`.

| Section | Picture → implementation |
|---|---|
| 1 Der Abend vor der Prüfung | Lena at her desk (x −1.6, `sit`), `lernkarten` beside her; Adler comes in through the door (`set { door: 1 }`, `creak`, `walk`). The shelf stands empty. "Animation-only: four books fly out of Lena's speech bubble": after Lena's line, four `paper` props appear at Lena's head (`pop`) and slide into the four compartments one after the other, on the cue words of the next narrator line ("morgen", "wegen der Prüfung", "mit dem Rad", "zur Uni"), each with `tick`. |
| 2 Vier Fragen, vier Fächer | `cam` to the shelf. The four question props `pop` in over the compartments one by one, each on its word. The icy-morning flashback: a `pic: 'glatteis'` bubble beside Adler, then four books slide in ("heute früh", "wegen des Glatteises", "zu Fuß", "ins Büro"). "beim Training": one book hovers between the blue and yellow compartments; two copies (`alpha: 0.45`) `move` to each, then back together (`pop` the copies). |
| 3 Was ist beweglich | Lena takes the book "morgen" (`move` to the desk top, in front of a `{v:…}` prop for the verb). "wegen der Baustelle" slides out and lands right of the shelf (x 1.7) with `glow: 1`. Padlock: the yellow book "im Park" tries to move left past "am Freitag", the `schloss` prop `pop`s in between the compartments with `click`, and the book bounces back (`move` and back, `slip`). |
| 4 Mehrere Zeiten, mehrere Orte | **No zoom (rule: the camera only pans).** The "zoom into the calendar" is a board: `rows` from big to small ("im Jahr …", "im Mai", "am Montag", "morgens", "um neun"), each row on its word, together with the `kalender` prop on the wall, then the `wanduhr` prop. The opposite "zoom out" is a picture sequence: `pic: 'pruefung'` (`tone: 'sepia'`) → `morph` (flip) to `schlossberg` → `karte`, each on its word, beside Adler. |
| 5 Tipps & Fehler | Lena packs her bag (`trig: pull`); her words appear as books. "in der Mensa" sits in front of "morgen" and "um zwölf", `schloss` `click`, and it is pushed back to its place. |
| 6 Eselsbrücke | `pic: 'hafenstadt'` flies in (`move` from off-picture right); a `paper` prop "TEKAMOLO" under it with the four syllables as one word. The board is the script's `[Tafel]` note: four `chips` (Te / ka / mo / lo with their questions). The "zoom on a clock / out on a map": `wanduhr` prop `glow`, then `pic: 'karte'`. |
| 7 Zusammenfassung (set `dorf`) | Morning: `tint` none, Lena rides `fahrrad` across (`ride`, `walk` from x −4 to 3). Adler waves (`trig: wave`) at x −2.5. Boards from `[Tafel]`. |
| 8 Bonus-Tipp | Back in `wohnung`. Adler switches on `radio` (`sfx: 'click'`). The news sentence's books fly into the shelf; the place books end with `pic: 'karte'`. |
| 9 So übst du weiter (set `dorf`) | Lena parks the bike (`ride` null). The shelf appears "in the sky": `fachregal` prop at y 2.2 m with `alpha: 0.7`, `glow: 1`, four empty `slot` props in its compartments. |
| Mitspielen (`wohnung`) | `practiceStage.cast: ['lena', 'adler']`. Lena's exam day is told with one picture bubble per stop, changing per item: `fahrrad` (`pic: 'fahrplan'` for the way), `studium`, `essen`, `feier`. Right: the item's books slide into their compartments (`tick`), the compartment's question prop `glow`s. Wrong: the books wobble (`move` 0.05 m and back) and drop to the floor (`move y 0`, `slip`); `schloss` `click` when the error is order. p04 (act): stage `start`/`right`/`miss` from its "richtig:"/"falsch:" notes with the same steps. Finale (`end`): `set { eve: 1 }`, Lena holds a certificate (`paper` prop "Zertifikat" `on: 'lena'`), two `tasse` props, the four question props `glow: 1` above them like lanterns. |

### 8.2 · k90 "Das Schachfest": the village meadow, set `dorf`

**Set part:** `lambHop` (the lamb hops when Opa wins: `set { lambHop: 1 }`).

**The visual code: a row of folding chairs at the meadow's edge.**
- A sentence sits on them: one `paper` word prop above each *new* `klappstuhl` thing (a wooden folding chair, seat
  0.45 m), chairs 0.55 m apart.
- The conjugated verb `{v:…}` sits on chair 2; the second verb part `{t:…}` on the last chair.
- The chair before the last carries a small `paper` prop "reserviert". The Verbgefährte sits on that chair.
- **The gold ribbon**: there is no ribbon in the vocabulary. Show the couple by `glow: 1` on both the Verbgefährte and
  the end part, and by moving them **together** (one `move` step with both ids, same `dur`). On boards, the pair is a
  strip whose `t` wagon and the wagon before it light at the same cue.
- List the ribbon as a simplification in your report.

**New things:**
- `klappstuhl`;
- `klapptisch`: a folding table with a chess board, 0.75 m high;
- `dame`, `koenig`, `bauer`: knee-high garden chess pieces, 0.55 / 0.6 / 0.35 m, white or black (two versions each:
  `dame`, `dameschwarz` …);
- `geigenkoffer`: an old violin case;
- `koffer`: a small suitcase;
- `glas`: an empty, almost transparent glass;
- `glasvoll`: the same glass full of a colourful drink;
- `banner`: a cloth banner between two poles, 2.4 m wide, empty; its text is a `paper` prop.

**New pictures** (the "short cuts around the festival"):
- `skateboard`: a teenager on a skateboard;
- `radiohoeren`: a man listening to a small radio;
- `spanisch`: a couple talking at a coffee stand, two speech bubbles with no letters;
- `yoga`: a woman stretching on a yoga mat.

**Reuse:** things `pult` (Herr Berger's lectern), `tasse`, `zeitung`; pictures `lampen`, `treffen`.

| Section | Picture → implementation |
|---|---|
| 1 Das Schachfest | `cam` to the meadow. Garden chess: `dame`, `koenig`, `bauer` props in two groups at x 1.5…3.0; two `klapptisch` at x −2.5 and −1.2; `pult` at x 4.2; the row of `klappstuhl` (six chairs) at x −1.5…1.4, d −0.6. Opa at a table (x −2.0), Berger at the lectern. "Opa's last sentence sits down on the chairs": the words `move` onto the chairs one after the other on the cue words of the next narrator line; "Schach" and "gespielt" `glow` together. |
| 2 Was ist ein Verbgefährte? | Berger at the `pult` (`trig: point`). The chairs again; "reserviert" `glow`. Second row: "gespielt" arrives with `koffer` (`move` from the right) and takes the last chair; "Schach" moves one chair left, onto "reserviert", together with its partner. |
| 3 Nomen ohne Artikel, Verb + Verb | Four picture bubbles one after another, each on its word: `skateboard`, `radiohoeren`, `spanisch`, `yoga`. Huber walks past with `geigenkoffer` (`on: 'huber'`), `trig: wave`. First chair row with "Geige" glowing with "gespielt"; then a second row in which "die alte Geige" sits far left with no glow. |
| 4 Adjektive, feste Präpositionen | Berger at the microphone (the `pult`); a `zeitung` prop as his paper, `move` with a small `rot` back and forth (trembling). Opa looks at his watch (`trig: think`) and at an empty chair. "auf meinen Gegner" `morph` (`fx: 'shave'`) → "darauf" on the reserved chair, glow kept. |
| 5 Funktionsverbgefüge | Berger confident (`face: smile`). `banner` behind him with a `paper` prop "Schachverein – seit 1952". The glass: a `glas` prop with a `paper` word "treffen" under it and a `paper` word "Entscheidung" beside it. On the cue, "Entscheidung" `move`s onto the glass, then the `glas` prop is removed (`prop { id: null }`) and a `glasvoll` prop is placed at the same spot with `pop` (a thing cannot `morph`; only words and pictures can). |
| 6 Tipps & Fehler | Berger sits down opposite Opa (`sit`, a `klapptisch` between them). "müde" sits on chair 3; the pull back: `move` "müde" to the reserved chair with `slip` first, then `click`. |
| 7 Eselsbrücke | All the couples from the film sit in a back row (d −1.4, smaller `s: 0.8`), each pair glowing; the front rows fill with `paper` Angaben. |
| 8 Zusammenfassung | Opa raises a `dame` (`move y +0.6`), `trig: cheer`; Berger laughs (`face: laugh`), `trig: clap`. |
| 9 Bonus-Tipp | The `zeitung` prop on the table; small `paper` props (simple verbs) `pop` up beside it one after another on their words. |
| 10 So übst du weiter | Opa sets up five `klapptisch` props in a row (`pop` one by one); five empty `klappstuhl` opposite. |
| Mitspielen | `practiceStage.cast: ['opa', 'berger']`, five tables. Each item is one table: the words sit down on the chair row in front of it. Right: the couple glows on the reserved chair (`click`), Opa says one of `ok1`–`ok3` ("Schach!"), a `bauer` on that table `move`s. Wrong: `slip`, a chess piece on that table falls over (`move { rot: 1.4 }`), then is set up again. p06 (act): its "richtig:"/"falsch:" notes with the same steps. Finale: `tint` none, `dim 0.3` (evening), `pic: 'lampen'`, Berger hands Opa a `tasse`, the garden chess pieces bow (`move { rot: 0.25 }` and back), `set { lambHop: 1 }`. |

### 8.3 · k91 "Montagmorgen im Büro": the planning office, set `redaktion`

**Set parts:** `clock` (minutes after midnight: 510 = 8:30), `page`, `press`, `door`.
- Use `setStart: { clock: 510, page: 0, press: 0, door: 0 }`.
- The press stays off. The big screen is covered by the whiteboard (below).

**The visual code: the whiteboard** (*new* thing `whiteboard`).
- A white board 2.6 × 1.4 m on a stand, the board's lower edge at 0.5 m. Stand it at
  `SCREEN.x`, `d: SCREEN.d + 0.02` (import `SCREEN` from `grammatik/buehne/sets/redaktion.js`), so it covers the screen.
- **Each sentence is a row of word props** on it (`d` = the whiteboard's depth + 0.01, like k482 puts props on the
  screen):
  - left-of-nicht words ("blue cards") are `look: 'paper'`;
  - right-of-nicht words ("orange cards": manner, place, Verbgefährte) are `look: 'wood'`;
  - **nicht** is a word prop `{e:nicht}` with `look: 'stone'`, `glow: 1`: the "red slider". It glides with `move`
    (`dur` 0.8) and stops with `click`, or bumps (`slip`) where the script says "bonk".
- Our props have no free colour, so blue/orange become paper/wood. List that in your report.

**New things:**
- `whiteboard`;
- `kaffeemaschine`: an office coffee machine with a cup slot, 0.5 m, on a counter;
- `kuchenkarton`: a white cake box with a string;
- `blumen`: a bunch of flowers.

**Reuse:**
- things `tasse` (tea), `kuchen`, `handy`;
- pictures `kaffee`, `treffen`, `hafenstadt` (from your k89), `park` (the finale park).

| Section | Picture → implementation |
|---|---|
| 1 Montagmorgen im Büro | `set { clock: 510 }`. Huber at the whiteboard (x 0.2), Berger at his desk area (x −1.6). The three sentences slide onto the board as rows (on the cue words of the next narrator line); in each, the slider stops where the script says; in the last one, "Jonas" gets `glow: 1`. |
| 2 Die ganze Aussage verneinen | `kaffeemaschine` at x 4.2 (instead of the press: the press stays in the picture, unused). Berger presses the button (`trig: point`, `sfx: 'click'` twice, nothing happens, `face: sad`). On the board: "Die Kaffeemaschine · {v:funktioniert}" with no wood cards; the slider glides to the very end (`click`). |
| 3 Die Grenze in der Mitte | The red line and the two headings: two `paper` props "bekannt" (left half) and "wie? wo? Verbgefährte" (right half) above a thin `slot` prop (`w: 0.04`) in the middle of the board. Then the row fills with paper cards and the slider stops before "{t:geschickt}". Second row: the slider bumps into the wood card "ins Büro" (`slip`). |
| 4 Der Verbgefährte steht rechts | Huber reads (`trig: think`). "Auto" (`wood`) and "fahren" glow together at the end; the slider stops right before the pair. Same with "zufrieden" + "waren". |
| 5 Nur einen Teil verneinen | Huber picks up `kuchenkarton` (`on: 'huber'`). Her sentence stays on the board; five times the slider jumps right in front of one card, that card `move { s: 1.25 }` + `glow` (stress), then `morph` (`flip`) to its "sondern …" correction, each on its word. At "Herr Berger": Berger `face: surprised`, a `tasse` prop at his mouth `move`s down quickly. |
| 6 Tipps & Fehler | `set { clock: 750 }` (12:30). Huber and Berger at a table with two `tasse`; the `kaffeemaschine` still off. The slider jumps in front of "am Wochenende", which glows; Huber `face: surprised` and waits (a `wait 1.2` beat before the narrator goes on). |
| 7 Eselsbrücke | `pic: 'hafenstadt'` (the four houses); a `{e:nicht}` stone prop `pop`s up between the second and third house's position (x of the bubble's middle). The board from `[Tafel]`. |
| 8 Zusammenfassung | Anton comes in as the technician (`walk` from the door, `set { door: 1 }`, `creak`) and works at the machine (`trig: pull`). The machine works again: `sfx: 'splash'` and a `pic: 'kaffee'` bubble over it (there is no steam effect). Berger smiles (`face: smile`). |
| 9 Bonus-Tipp | Berger in front of the whiteboard, presenting (`trig: point`); the "video call" is shown by `set { page: 1 }` behind the whiteboard's edge plus `handy` in Huber's hand. No laptop needed. |
| 10 So übst du weiter | `set { clock: 1020 }` (17:00); the whiteboard full of small `paper` notes (`pop`); the `{e:nicht}` slider waits at the board's left edge. |
| Mitspielen | `practiceStage.cast: ['huber', 'berger']`; Berger with a `tasse` (the coffee works now). Each item: a row of cards on the whiteboard. Right: the slider `click`s into place, the row's cards `glow: 1` (the "turns green" moment), Huber `trig: point` (ticks it off). Wrong: `slip`, the cards shake (`move` 0.05 m and back). p04 (act): its "richtig:"/"falsch:" notes with these steps. Finale (`end`): Friday evening (`set { clock: 1080 }`, `dim 0.15`), the whiteboard cleared (`pop` all cards), Lena comes in with `blumen` (`on: 'lena'`), Huber holds `kuchen`; then a `pic: 'park'` bubble (the script's "in the park across the street"). |

## Where this brief simplifies the scripts' picture notes (already approved)

- k89: no camera zoom (boards and pictures instead); the umbrella in Adler's hand is left out.
- k90: no gold ribbon (glow + moving together).
- k91: blue/orange cards are paper/wood; no steam; the video call is shown with the screen behind the board and a phone;
  the park finale is a picture bubble.

Anything else you simplify goes into your report (section 10, point 3).
