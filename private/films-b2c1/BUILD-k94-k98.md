# Build brief: B2 Kapitel 9, 10, 11 and 13 (lessons 94, 95, 96, 98), German + English, for a Gemini agent

Private. Written 6 Dec 2026 by the Claude Code session that built the pilot films, rebuilt films 86 and 87, and released
film 87. **Read this whole file before you touch anything, and read it again before each film.** When this file and your
own idea disagree, this file wins. When this file and `docs/scene-format.md` disagree, the spec wins: say so in your
report.

This brief is complete on its own. You do not need the older briefs (`BUILD-k86-k88.md`, `BUILD-k89-k91.md`), but you may
read them as examples.

---

## 0 · What you build, and what you do not

The site numbers B2 chapters like the textbook it follows. Textbook chapters 7 and 8 are C1 only, so B2 goes 1–6, then
9–13. B2 Kapitel 12 (lesson 97, "Wunschblasen am See") is **already live** (one of the first pilot films): **do not touch
it**. So of the five chapters 9–13 you build four films:

| Order | Site | Lesson | Film | Base | Page folder | Set | Cast (who appears) | Host of the practice |
|---|---|---|---|---|---|---|---|---|
| 1 | Kapitel 11 | 96 · Konjunktiv II im Alltag | "Lenas erster Tag" | `k96` | `grammatik/hoeflichkeit/` | existing `redaktion` | adler, lena | adler |
| 2 | Kapitel 9 | 94 · Konjunktiv II: würde-Form und einfache Formen | "Der würde-Bus" | `k94` | `grammatik/wuerdeform/` | existing `dorf` | adler, opa, anton | anton |
| 3 | Kapitel 10 | 95 · Konjunktiv II in der Vergangenheit | "Das Dorffest im Kleinen" | `k95` | `grammatik/konjvergangenheit/` | **new** `keller` | berger, huber | berger |
| 4 | Kapitel 13 | 98 · Irreale Vergleiche mit als ob, als wenn und als | "Die Generalprobe" | `k98` | `grammatik/alsob/` | **new** `saal` | huber, anton, opa (+ the dog Bello) | opa |

- The film titles above are working titles for the start box. If the script's first section title or the owner says
  otherwise, use that.
- **Build in this order, one film completely before the next** (section 13). The first two reuse sets that already
  exist, so you learn the tools before you draw a new set.
- `cases: false` for all four films.

**You do not release anything.**
- No `git commit`, `git push`, `wrangler`, R2 upload, Supabase, iOS work.
- No change to `grammatik/grammatik.js`, `index.html`, `release.js`, the Worker or the player
  (`grammatik/buehne/stage.js`, `szene.js` except the set lines of section 11, `regie.js`, `requisiten.js`, `tafel.js`,
  `practice.js`, `platz.js`, `satzband.js`, `figuren.js`, `stage.css`).
- When a film passes every check of section 12, you write its report (section 14) and go on. The Claude Code session then
  reviews, integrates, versions, uploads the recordings, wires the lesson pages and the iOS app, and releases.

---

## 1 · Hard rules (breaking one means the film is rejected)

1. **The script is the film.** Every spoken line comes from the reviewed script, word for word, with its id, speaker and
   marks. German version: `.local/films-b2c1/de/k9N.md`. English version: `.local/films-b2c1/en/k9N.md`. No line is
   added, dropped, merged, split, reordered or reworded. The only extra lines are the five practice lines of section 8.4.
   **Never edit a script.** If something in it looks wrong, list it in your report.
2. **Acts = the script's `## n · …` sections**, in order, named exactly as the section title without its number. German
   and English have **the same acts, the same beats and the same staging**: one shared `staging.mjs`. Only words differ.
3. **Boards come from the script's `[Tafel: …]` notes in that language's file** (section 8.2).
4. **The practice comes from the script's `## Mitspielen` section**: all ten items p01–p10, in order, with their kinds,
   options, answers, extra right answers and reactions r01–r10 (+ r01b … in English).
5. **Closed vocabulary.** You use only the steps, board items, prop looks and set parts of `docs/scene-format.md`, plus
   the new sets, things and pictures this brief names. You write no player code. If something cannot be shown, simplify
   the picture, never the words, and list the simplification in your report.
6. **Phone first.** Nothing with text or meaning may leave the picture or be covered, at any size from a 320 px phone to
   a full-screen desktop. Section 9 has the exact rules and section 12 the checks.
7. **Privacy.**
   - Never open, print or copy `.env`, `.env.*` (including `.env.azure`), `worker/.dev.vars` or `config.local.json`.
     The tools read the keys themselves.
   - Never send lesson or script text to any outside service. Azure text-to-speech **through our recording tools** is
     the one exception (section 7).
   - Everything under `.local/` stays there; it is git-ignored on purpose.
8. **Original drawings only.** New sets, things and pictures are drawn in Canvas code in our own flat style. No traced or
   copied art, **no text or letters inside any image**. Words are always word props or boards.
9. **Look at your pictures.** Passing numbers are not enough. Earlier films passed every automatic check and still had
   empty scenes, floating objects and rain indoors. You must open and look at the contact sheets (section 12.6).

---

## 2 · Getting into the project (do this first)

The project is a folder on this Mac: **`/Users/edwin/woerterbuch`** (a git repository: a website plus private working
files). You need an agent that runs on this Mac with file access and a shell. A browser chat cannot do this job.

1. **Open the folder:** Gemini CLI: `cd /Users/edwin/woerterbuch && gemini` (trust the folder). An IDE agent: open the
   folder `/Users/edwin/woerterbuch`.
2. **`.local/` is git-ignored**, and some file tools hide git-ignored files. If a `.local/…` path "does not exist", read
   it through the shell: `cat .local/films-b2c1/de/k96.md`, `sed -n 1,80p .local/scenes/k87-long/staging.mjs`.
3. **Node.** Homebrew's node is broken on this Mac at the moment (`libsimdjson … not loaded`). Use the one in
   `/usr/local/bin`. Start every shell with:

   ```bash
   cd /Users/edwin/woerterbuch && export PATH=/usr/local/bin:$PATH && node --version
   ```

   It must print `v26…` (or `v24…` if Homebrew was repaired). Scripts you copy from `.local/scenes/k87-long/` set
   `PATH=/opt/homebrew/bin:$PATH`: **change that to `/usr/local/bin`** in your copies.
4. **Check the other tools once:** `ffmpeg -version | head -1 && python3 -c "import PIL; print('ok')"`. Google Chrome is
   installed; the capture and bake tools start it headless themselves.
5. **Preview server.** Pages are served on port 8798. Check `curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8798/`.
   If it does not print `200`, start it in the background:

   ```bash
   cd /Users/edwin/woerterbuch && python3 -c "import http.server as h
   class H(h.SimpleHTTPRequestHandler):
       def end_headers(self): self.send_header('Cache-Control','no-store'); super().end_headers()
   class S(h.ThreadingHTTPServer): request_queue_size=256
   S(('127.0.0.1',8798),H).serve_forever()" &
   ```

   The Claude app sometimes stops this server by itself. If a capture says "preview server not running", start it again.
   Your film: `http://127.0.0.1:8798/grammatik/<folder>/index.html?local` and `…?local&lang=en`.
6. **Other work in this folder.** `git status` shows changes that are not yours (films 86 and 88, a capture tool). That is
   expected: never revert, reformat or "clean" anything. Never touch `.local/scenes/k86*`, `k87*`, `k88*` (except to
   **read** and copy k87's files, section 5), `grammatik/satzklammer/`, `konnektoren/`, `satzmitte/`, or the sets
   `garten`, `bahnhof`. Another agent may work here at the same time: follow the shared-file rules (section 11) and the
   Chrome lock (section 10) exactly.

---

## 3 · Read first, in this order

1. `.local/films-b2c1/GUIDE.md`: the owner's rules for these films (tone, structure, Mitspielen).
2. Your two scripts for the film you are building, completely, twice. Then the lesson page
   `.local/grammar-b2c1/chapters/k9N.json`.
3. `docs/scene-format.md` (the whole data format: steps, props, boards, practice, player behaviour) and
   `docs/scene-assets.md` (sets, things, pictures, baking).
4. **The Konjunktiv II model film:** `.local/scenes/k97-long/staging.mjs` and `script.mjs`. All four of your films
   belong to the same Konjunktiv II family and use its visual language (section 6).
5. **The newest film, your code model:** `.local/scenes/k87-long/` (`staging.mjs`, `script.mjs`, `rebuild.sh`,
   `audit.mjs`, `overlaps.mjs`, `boards.mjs`, `buttons.py`, `practice-qa.cjs`, `capture-review.sh`,
   `capture-final.sh`) and `.local/scenes/k87-en-long/script.mjs`. Its report is
   `.local/films-b2c1/review/build-k87-report.md`: read section 1 ("What was wrong, and is fixed"). Those are the
   mistakes you must not repeat.
6. The page to copy: `grammatik/konnektoren/index.html` and `main.js`.
7. For the two new sets: `grammatik/buehne/sets/bahnhof.js` (the newest set) and its bake function `bakeBahnhof` in
   `tools/bake-scene-assets.js`.

---

## 4 · Your files

**Yours alone** (create them; nobody else touches them), for each film `k9N` (N = 4, 5, 6, 8):

- `.local/scenes/k9N-long/`: `staging.mjs`, `script.mjs`, `voices.json`, your check scripts (section 5), then the
  generated `lines.json`, `audio/` and capture folders.
- `.local/scenes/k9N-en-long/`: `script.mjs`, `voices.json`, then the generated `lines.json`, `audio/` and captures.
- `grammatik/<page folder>/index.html` and `main.js` (table in section 0).
- k95 only: `grammatik/buehne/sets/keller.js`. k98 only: `grammatik/buehne/sets/saal.js`.
- Reports: `.local/films-b2c1/review/build-k9N-report.md`.

**Shared files** (only add to them, section 11): `grammatik/buehne/tiere.js`, `grammatik/buehne/bilder.js`,
`grammatik/buehne/szene.js`, `tests/scene-format.test.cjs`, `tools/bake-scene-assets.js`, `docs/scene-assets.md`,
`docs/scene-format.md`, and the baked files under `assets/scene/` that the bake tool writes.

---

## 5 · Build steps for one film (in this order)

1. **Copy the k87 skeleton** into your two folders, then adapt it:

   ```bash
   N=96   # then 94, 95, 98
   mkdir -p .local/scenes/k$N-long .local/scenes/k$N-en-long
   for f in staging.mjs script.mjs rebuild.sh audit.mjs overlaps.mjs boards.mjs buttons.py practice-qa.cjs capture-review.sh capture-final.sh; do cp .local/scenes/k87-long/$f .local/scenes/k$N-long/; done
   cp .local/scenes/k87-en-long/script.mjs .local/scenes/k$N-en-long/
   ```

   - In every copied file: replace `k87` by `k9N`, `konnektoren` by your page folder, `bahnhof` by your set,
     `/opt/homebrew/bin` by `/usr/local/bin`.
   - **`staging.mjs`**: keep its structure (`readScript`, `textPack`, `film(T)` returning `{ acts, practice,
     practiceStage }`, `STAGING`) and its word-layout helpers (`G`, `em`, `layout`, `train`, `propsOf` …). Throw away
     its station staging and boards and write yours. Adapt `WHO` to your speakers. Keep the five extra lines' pattern
     (`i01`, `ok1`–`ok3`, `fin`).
   - **`overlaps.mjs`**: its last part checks the `bahnhof` set's world (`assets/scene/sets/bahnhof.json`) and that the
     baked set is newer than `grammatik/buehne/sets/bahnhof.js`: point both at your set (`redaktion`/`dorf`: the
     manifest only, drop the file-time line). Its practice part reads the camera from `practiceStage.start`, so that
     beat must contain a `cam` step. The line that prints each practice question's wagons (`if (tag === 'k87-long')
     console.log(…)`) is for the station; delete it or adapt it. Keep everything else.
   - **`rebuild.sh`** and **`capture-final.sh`**: their file-time loop and `sums()` list the station files
     (`bahnhof.js`, `bahnhof.json`, `thing-kupplung.webp`): list your set file (k95/k98) and your new baked things
     instead, or drop the set for k96/k94. **`capture-final.sh` expects 41 different lines per capture** (`[[ $n == 41 ]]`):
     put your film's number of acted lines (all ids said in the acts: `e…`, character lines; not `r…`, `i01`, `ok…`, `fin`).
   - **`staging.mjs` helpers:** `G`, `em` and `layout()` are general. `wagon()`, `label()`, `train()` and the constants
     `FRONT`, `UP`, `RAIL`, `CARD` use the station's `TRACK` (rails behind a window). For k95 give your set the same kind
     of `TRACK`; for the other films write your own row helpers with your own `y` and `d` (paving stones on the square,
     sticky notes on the screen, words above the stage), and keep using `layout()` to place them.
   - **`practice-qa.cjs`**: adapt the page path, the tag, and the two `lang` loops. Keep its checks (reasons after a
     wrong answer, no false bracket).
2. **Sets, things and pictures first** (section 11): draw, register, bake, and look at `.local/scene-assets-check.jpg`.
3. **`script.mjs` (German)** reads `.local/films-b2c1/de/k9N.md` with `readScript(md, 'elisa')`, adds boards, strips,
   practice texts and the five extra lines, keeps old recordings whose text did not change (as k87 does), compiles with
   `compileScene(…, 'k9N', staging(…))` and writes `lines.json` with `format: 1`, `chapter: 9N`, `level: "B2"`,
   `lang: "de"`, `title` (the script's title before " — "), `set`, `cast`, `animals` (k98 only), `cases: false`,
   `setStart`, `start`, `parts`, `why`.
4. **`voices.json`** in both folders (section 7). Record German: `node tools/scene-audio.cjs record k9N-long`.
5. **`script.mjs` (English)** reads `.local/films-b2c1/en/k9N.md` with `readScript(md, 'narrator')`, uses the same
   `film(T)` from `../k9N-long/staging.mjs`, `lang: "en"`, English boards and practice texts. Character lines are the
   German lines with the `‖ en:` text as `gloss`; their recordings are **reused** from the German film. Run:
   `node .local/scenes/k9N-en-long/script.mjs --record`.
6. **Page:** copy `grammatik/konnektoren/index.html` and `main.js` into your page folder. Change the `<title>`, the
   `aria-label` of `#stage` (a plain German description of the picture), the start box's `<h2>` and `<p>`, and
   `main.js`:

   ```js
   import { playScene } from '../buehne/szene.js?v=10';
   playScene({ base: 'k9N', set: '<set>', cast: [ …exactly the lines.json cast… ], cases: false, feedback: 'k9N', langs: ['de', 'en'], hook: '__<folder>' });
   ```

   Keep every `?v=10` exactly as in the k87 page.
7. **From now on, rebuild only with `rebuild.sh`.** It stops at the first error and refuses a `lines.json` that is older
   than its sources. (In film 86 a crashed `script.mjs` left an old `lines.json` behind, and every check "passed" on the
   old film.)
8. Watch the film in the browser, then run every check of section 12, fix, rebuild, and check again.
9. Write the report (section 14). Then the next film.

---

## 6 · The shared visual language of these four films

All four are Konjunktiv II films, like the live film k97. Use its language everywhere:

- **What is only imagined, wished or seems so is lilac; reality keeps its colours.**
  - A picture of an imagined scene: a `pic` prop with `tone: 'wish'`, or a character's `line` with `kind: 'wish'` and a
    `pic` (a lilac wish bubble).
  - The whole picture can turn dreamy for a moment: `tint: { tone: 'wish', to: 0.25 … 1, dur }`, back with
    `tint: { tone: null, dur }`.
  - When reality returns, a wish bubble bursts: `bubble: 'pop'`, or `pop: [id, …]` for props (the script's "Plopp").
- **Konjunktiv II forms on boards and on word props** are written `{k:…}` (lilac pill), not `{v:…}`: for example
  `{k:hätte}`, `{k:würde}`, `{k:wäre}`. The **spoken lines keep their `{v:…}`** exactly as in the script. The `{t:…}` end
  part stays `{t:…}`. Write normal (Indikativ) verbs with `{v:…}`. This is what k97 does (62 `{k:}` on its boards).
- **Word props** (`look: 'paper'`, `'wood'`, `'stone'`, `'flag'`, `'slot'`) are the sentences in the picture. They move
  with `move`, change with `morph` (`fx: 'flip'`, `'grow'`, `'stamp'`, `'shave'`, `'cork'`, `'fold'`), glow with
  `glow: 1`, burst with `pop`.
- **Sounds:** `click` (a word snaps into place), `pop`, `plopp`, `slip` (wrong), `tick`, `roll`, `creak` (a door),
  `splash`, `bark` (Bello), `right`, `wrong`.

---

## 7 · Voices (Azure only, through our tools)

The owner chose Azure voices. You record **only** with:
- German: `node tools/scene-audio.cjs record k9N-long`;
- English: `node .local/scenes/k9N-en-long/script.mjs --record` (it reuses the German character recordings and records
  only the English narrator lines and `r…b` lines).

Both tools strip the marks and cut `{de:…}` runs themselves. **Never send text to Azure any other way.** If a recording
fails with "no .env.azure" or an Azure error, stop and tell the owner.

`voices.json`, German folder: the narrator `elisa` plus every character who speaks in the film. English folder: only the
characters (the English narrator comes from `.local/scenes/voices.json` → `narrator`; do not add it).

| Speaker in the script | Key | Voice |
|---|---|---|
| ERZÄHLER (German) | `elisa` | `azure:de-DE-SeraphinaMultilingualNeural` |
| ERZÄHLER (English) | `narrator` | `azure:de-DE-KatjaNeural` (already in the shared file) |
| ADLER | `adler` | `azure:de-DE-TanjaNeural` |
| OPA | `opa` | `azure:de-DE-KlausNeural` |
| ANTON | `anton` | `azure:de-DE-ConradNeural` |
| BERGER | `berger` | `azure:de-DE-ChristophNeural` |
| HUBER | `huber` | `azure:de-DE-ElkeNeural` |
| LENA | `lena` | `azure:de-DE-AmalaNeural` |

- Speakers per film: k96 elisa, adler, lena · k94 elisa, adler, opa, anton · k95 elisa, berger, huber · k98 elisa, huber,
  anton, opa. Bello never speaks (`sfx: 'bark'`).
- Record once, after the script and the five extra lines are final. A rebuild keeps unchanged recordings.
- A line ending in ` ✗` in the script is a deliberate learner mistake: spoken as written; the ✗ is not part of the text.

---

## 8 · From the script to the data

### 8.1 · Lines

- Ids and speakers exactly as written. `ERZÄHLER` is `elisa` in German and `narrator` in English; `ADLER` → `adler`,
  `OPA` → `opa`, `ANTON` → `anton`, `BERGER` → `berger`, `HUBER` → `huber`, `LENA` → `lena`.
- Keep every mark exactly (`{v:} {t:} {e:} {n:} {a:} {d:} {g:} {de:}`). The players draw them.

### 8.2 · Boards

- **One board per `[Tafel: …]` note**, keyed by the id of the **narrator** line right after the note. A note before a
  character line belongs to the next narrator line. **Never put a board on a character line**: a board closes when a
  character speaks.
- **Which board item:**

  | The note shows | Board item |
  |---|---|
  | a **main clause** split with `\|`, with Position 1 / Position 2 / Ende labels | `strip` (roles `x n v t c`) with `steps` |
  | "A → B", ✗ → ✓ | `morph` (`fx: 'flip'`, `'stamp'` for ✗ → ✓) |
  | short labelled examples, cards, a chip row | `chips` (short) or `rows` (label · example) |
  | "three cards – an email / two friends …" | `cards` with an **existing** picture |
  | a title ("Zusammenfassung", "So übst du weiter") | the board's `title` |
  | a grid with column heads | `rows`, first row the heads |

- **Strips number their verb.** The player writes the seat number over a `v` wagon ("2", "5" …) and draws a bracket from
  the `v` wagon to the last wagon. So:
  - use a `strip` **only for main clauses** where the `v` wagon really is in position 1 or 2;
  - a verb at the end of a Nebensatz (`als ob … würdest`, `wenn … hätten`) is **never** a `v` wagon. Show such a sentence
    as a `chips` sentence or a `rows` row, with the verb marked `{k:…}`.
  - In k97, the strip `wenn1` numbers its final "würde" as "5". That is a known mistake; do not copy it.
- **Cue words (`at`, `toAt`).** Each must be a word actually said in that line, in that language. German film: German
  cue words; English film: the English note's `(at "…")` words.
  - **Never put a cue on the line's last word or two.** The item would appear when the board is about to close, and
    nobody could read it. Choose an earlier word of the same sentence, and list the change in your report.
  - If the note's cue word is not in the line, pick the closest word that is, and list it.
- **Text.** The German film shows the German side only. The English film shows "Deutsch · English" as the English note
  has it, or a shorter form when it does not fit (German first).
- **Size.** A chip at most ~32 characters, a board at most 4 items, a strip at most 6 wagons. **On a 320 px phone a
  board must not cover the word props of the picture** (`boards.mjs`, section 12): remove titles the note does not ask
  for, shorten English, or split a long note over two narrator lines.
- **Corner buttons.** The three buttons at the top right need about 140 px, but the player keeps only 96 px clear. A
  board between about W−148 and W−104 px wide (W = picture width) ends up under the CC button. `buttons.py` finds this;
  fix it by making that board a little narrower or wider (a shorter or longer title).

### 8.3 · Practice (`## Mitspielen`)

| Script | v1 item |
|---|---|
| `(order: A · B · C)` | `kind: 'order'`, `tiles` in the script's order, `roles`, `ok: [answer, …also right]`, `end: '.'`/`'?'`/`'!'`, `first` (the tile index that must stand first, when the sentence starts with a given part), `seats` (the labels over the empty wagons) |
| `(choice: X / Y / Z)` | `kind: 'choice'`, `q` with `___` (two gaps: `… ___ … ___ …`, options split with ` … `), `options` in the script's order, `right` = the index of the Antwort |
| `(act; choice: …)` | as `choice`, plus the staging of its "richtig:" and "falsch:" notes |
| `(type)` | `kind: 'type'`, `q`, `ok: [answer, …every "auch richtig"]`, `end` |

- **Reasons.** Every item has `why` for **every** key the player can ask for: order items `first`, `mid`, `t_end`, `v_1`,
  `v_2`; choice items each wrong option's index; type items `type`. Use the item's reaction text (German: `r0N`;
  English: `r0Nb` if it exists, else `r0N`). Type items also get `hint` (the same text, shown after the second miss).
  The file's global `why` must have `first`, `mid`, `t_end`, `v_1`, `v_2`, `form`, `type` **and `caps`** ("Fast! Schau
  auf die großen und kleinen Buchstaben." / "Almost! Check the capital and small letters."). Without them, the
  learner sees only "Noch nicht." with no reason.
- **Order items and the bracket.** As on boards, the player numbers the `v` tile and draws a bracket from it to the last
  tile. Give a tile the role `v` only if it is the conjugated verb in position 1 or 2 of a main clause **and** the
  sentence ends with a second verb part (role `t`). Otherwise use `x`/`n`, and give `seats` labels (for example
  `['1', '2', '', '', '']`, or all `''`).
- `react`: German `['r0N']`; English `['r0N', 'r0Nb']` when the script has both, else `['r0N']`.
- `stage` per item: `start` (before the question), `right` (after a right answer, a list of steps), `miss`
  (`{ "<option index>": [steps], "*": [steps] }`).
- **Before the answer, the picture never shows the answer, not even part of it.** Show only what the task text itself
  already says. Every place the learner must fill is an empty `slot` prop with the word `'?'` (never `''`: an empty
  slot word draws an empty gold tag), all the same size. The right answer fills them; a wrong answer is acted out, then
  the picture returns to exactly the question's state.
- `practiceStage`: `cast`, `start` (one beat: places, camera, set parts, props, then `say('i01')`), `ask` (`{ who: <host> }`),
  `right` (`{ '*': { laugh: [...], say: ['ok1', 'ok2', 'ok3'], hold: 0.8 } }`), `miss` (`{ '*': { who: <host>, say: [] } }`),
  `afterMiss: 1.8`, `end` (the finale steps, then `say('fin')`).

### 8.4 · Your five extra lines (German, with `gloss` in English)

`i01` (the intro, one or two sentences in the story, said by the host), `ok1`–`ok3` (two to four words each), `fin`
(thanks, the end picture). Calm and friendly, in the film's voice, no exclamation in every line, and correct German.
Write them once, before recording.

---

## 9 · Rules for the picture (learned the hard way: every one of these was a real mistake)

**People**
- **Never hide a person for a board, and never to make room.** Nobody may be hidden while their scene runs. (Film 87
  hid both people under every board: empty scenes, and their carried things floated in the air.)
- **Things carried with `on: '<who>'` stay where the person is** even if the person is hidden: only carry things while
  the person shows, and place them **at the hand**: for a person facing right, the hands are at about x −0.14 and x +0.17,
  y 0.9 (people at depth 0). A bag hangs from the hand (its handle at the hand), an umbrella hangs tip down (`rot` π). Look
  at it in a frame.
- A person sits on furniture only at the furniture's depth (`sit` at the bench's `d`), never in front of it in the air.
- **One camera step per beat.** Two `cam` steps in one beat run at once and the **slower one wins** (film 87's bonus
  scene ended up looking at an empty room). A cut is `{ cam: [x, 1, 0.01] }`. `overlaps.mjs` checks this.
- Characters stand where a 360 px phone shows them: people between `cam.x − 1.6` and `cam.x + 1.6`.

**Props**
- **Props are drawn above people.** A big prop must not stand where a face is.
- **A new `move` of a prop replaces the running one.** If you fade a prop in with `move` (alpha 0 → 1) and in the same
  instant `move` it again to make it glow, the fade is lost and the prop stays invisible. Put both into one `move`, or
  wait until the first is done. `overlaps.mjs` checks this.
- **Setting `on` while a `move` of that prop runs** throws it off (the move keeps writing x as an offset). Hand a thing
  over in three steps: `prop { on: null }` → `move` to the new hand → **after** the move, `prop { on: '<who>', x, y }`
  (a cue at a later word, or a `wait`).
- **Word props are readable.** Text is drawn at max(12 px, 0.15 m) × `s`. Choose `s` 0.8–1.0 for sentences in the
  picture, never below 0.72. Place word rows with the k87 `layout()` helper: it measures the words with real letter
  widths and checks the two tightest pictures (a sideways phone at 54.9 px per metre, where words are widest in metres,
  and a 320 px phone, which shows only 4.3 m). If it throws "too long", shorten the row (use "…", leave a part out),
  never shrink below 0.72.
- **Never put a word prop where it is off the picture on a phone**: off-picture words within 3.1 m of the camera are
  pushed into the picture and pile up at the edge. Fade words in and out where they stand (`alpha`), as k87's `train()`
  does, instead of sliding them in from outside.
- No `rain` step indoors (it rains over the whole picture, people included). Rain outside a window is part of a set.

**Sets and cameras**
- **The set must reach past both edges of the widest picture** for every camera you use. A sideways phone shows about
  **15.4 m** (±7.7 m around the camera). Allowed camera range:
  - `dorf` (world −10 … 12): cameras from **−2.2 to 4.2** only;
  - `redaktion` (world −9 … 12): cameras from **−1.2 to 4.2** only;
  - your new sets: give them a world wide enough for every camera ± 8 m.
  `overlaps.mjs` checks every camera against the set's manifest.
- **Everything important stays below 2.6 m** above the ground line: desktop and sideways pictures show only 2.75 m
  above it (a departure board at 3 m was invisible in film 87).
- Furniture that props stand or sit on must be drawn with **parallax 1** (in a layer like `furniture`), so props on it
  stay on it while the camera moves. Walls and views may use parallax 0.93.

**Practice**
- Before the answer: no part of the answer in the picture (section 8.3).
- After a right answer, nothing of the old item stays (clear it, or let the next `start` clear it). After a wrong
  answer, the question's picture is back exactly.

**Timing**
- `cues` wait for words of the **next line that starts**, in its own language. Use German example words that both versions
  say, or narration words from `T.cue` (German and English). A word missing from that line fires at once: `audit.mjs`
  reports it, fix it.

---

## 10 · The Chrome lock (shared with other agents)

Every run of `tools/bake-scene-assets.cjs`, `tools/scene-frames.cjs` and `practice-qa.cjs` uses headless Chrome. Two at
once break each other. Wrap every such run like this (the copied `capture-review.sh` already does):

```bash
( until mkdir /tmp/dk-chrome.lock 2>/dev/null; do sleep 10; done
  trap 'rmdir /tmp/dk-chrome.lock' EXIT; trap 'exit 1' INT TERM HUP
  node tools/bake-scene-assets.cjs --only bilder,tiere,check )
```

- Never remove a lock you did not take. If the lock is older than 30 minutes (`ls -ld /tmp/dk-chrome.lock`), stop and
  tell the owner.
- Never kill a Chrome or node process you did not start. Leave the Chrome that uses `.local/gemini-images/chrome-profile`
  alone.

---

## 11 · Shared files: how to add to them

- Re-read the file right before each edit. Add your entries next to the existing ones of the same kind, with a comment
  naming your lesson (`// k96 · …`). Never reformat, reorder or remove anyone else's lines. One small edit at a time.
- **Before you add a thing or a picture**, `grep -n "  <name>(" grammatik/buehne/tiere.js grammatik/buehne/bilder.js`.
  Reuse what fits. If the name is taken by something different, choose another name.

| File | What you add |
|---|---|
| `grammatik/buehne/tiere.js` (THINGS) | your new things, each a complete drawing function: real size in metres, origin at the foot unless said, no letters |
| `grammatik/buehne/bilder.js` (BILDER) | your new pictures, each complete (160 × 100 canvas units, like the others), no letters |
| `grammatik/buehne/szene.js` | k95/k98 only: one `import` line for your set and its key in `const SETS = { … }` |
| `tests/scene-format.test.cjs` | k95/k98: your set's parts in `PARTS` and the check that the baked manifest's `state` keys equal them (copy the `bahnhof` lines). Every film: your page in the list of the test "each pilot page names the set and cast …" |
| `tools/bake-scene-assets.js` | k95/k98 only: the set's import line, one bake function (copy `bakeBahnhof`), your key in the `--set` registry, your call in the all-sets bake, and a `checkSet(…)` comparison. Do not change `tools/bake-scene-assets.player.js` or `.html` |
| `docs/scene-assets.md` | one paragraph for each new set (world, layers, parts, manifest keys) and one line listing your new things and pictures |
| `docs/scene-format.md` | your base in the "Tags" paragraph; k95/k98: your set name in `set` and its parts in "The set's parts" |

**Baking:**
- Things and pictures: `node tools/bake-scene-assets.cjs --only bilder,tiere,check` (under the lock).
- One set: `node tools/bake-scene-assets.cjs --only sets,check --set keller` (or `saal`) (under the lock).
- Then open `.local/scene-assets-check.jpg` and compare your live and baked drawings. In the bake report, your set's
  "visible" difference should stay under about 0.1 %.

**A new set (k95 `keller`, k98 `saal`)**
- Copy the structure of `grammatik/buehne/sets/bahnhof.js`: `createX(bg, fg)` returning
  `{ V, size, setCam, draw, foot, toWorld }`. Use `U(u) = V.gy − m(u)` for heights above the ground line, and the same
  depth function `Yd(d)` and `foot()`, so people and props stand where you draw.
- Item types: `image`, `states` (11 frames, 0 … 1), `loop` (16 frames over 2 s) and the field `fade`. Nothing else.
- Export the places `staging.mjs` needs (`SPOTS` and named constants, as `bahnhof.js` exports `TRACK`, `WINDOW`,
  `BENCH`, `SHELF`) and put them in the manifest.
- World: see section 9. A wider world means a wider baked image (about 391 px per metre): stay under 12,000 px.

---

## 12 · Checks (all must pass before you report)

Run each for both versions (`k9N-long` and `k9N-en-long`). Write the numbers into the report.

1. **`rebuild.sh`**: passes. It runs `audit.mjs` (every line exactly as in the script by id, speaker, text and gloss:
   **0 missing, 0 extra except the five practice lines, 0 changed**; every cue word said in its line: **0 misses**; act
   names and line order equal to the script; German and English staging identical except act names and cue words;
   identical German character recordings in English) and `overlaps.mjs` (**0 problems**: no word prop covers another,
   none leaves a 320 px phone, no cancelled move, no camera move followed by another in one beat, nothing left after a
   practice answer, the practice picture restored after a miss, every camera inside the set's world).
2. **Prove the checker works once per film.** Copy `lines.json` aside, plant two faults in it (move one word prop onto
   another; add a second camera step to a beat), run `overlaps.mjs`, see it report both, put the file back
   (`cmp` it). Say in the report that you did.
3. **`npm run check`** passes (it runs `tests/scene-format.test.cjs` on your files). Report the totals.
4. **Captures** with `capture-final.sh <name> 3`: eight captures (de and en × 320×640, 390×844, 844×390, 1280×800).
   Each must show every line, report **0 edge findings, 0 board items waiting, 0 missing characters**, and the film must
   be unchanged during the run (the script says so).
5. **`boards.mjs`** for 320×640, 390×844 and 1280×800 in **both** languages: **no word prop covered by a board**. (English
   boards are longer; checking only German missed this in film 87.) **`buttons.py`**: no board under the corner buttons
   on phones (desktop: list any, with whether text is covered).
6. **Look at every picture.** Open each capture's `sheet.jpg` (all eight), and open single frames larger wherever
   something is small. Look for: a missing or half-hidden person, a thing floating in the air or in a face, a word cut off
   or covered, a board over a speaking face, empty set edges, anything above 2.6 m cut off on desktop, wrong grammar on a
   prop. Fix, rebuild, capture again.
   Check whether a learner can identify the objects that carry the story at 320 px with the sound off. For a change of
   state, keep identifying details across the two views and make the states visually distinct. A broken mug can retain its
   handle and glaze pattern, with a jagged rim and fragments on the floor. Check paws, feet and held objects at their
   points of contact. For a jump or fall, check the preparation, the movement and the landing in order.
7. **Practice** with `practice-qa.cjs 390x844 <folder> 3`: all ten items right and wrong in both languages, reactions
   played, answers locked until the reaction ends, every wrong answer shows a reason, no bracket where there is no second
   verb part, **no console errors**. Look at the practice pictures: before each answer only `?` slots and what the task
   says.
8. **Sound.** Every line has a recording. Listen to at least: one line per speaker, and two English lines with `{de:…}`
   parts. No "v", "t" or "de" may be read aloud, and German words must sound German. (You cannot judge pronunciation
   well: list the lines the owner should listen to.)
9. **No leftovers.** `git status` shows only your page folder, your set file, your new baked files, and your additions
   to the shared files (plus the other agents' existing changes).

---

## 13 · Order of work

1. **k96** (set `redaktion`): it has no new set.
2. **k94** (set `dorf`).
3. **k95** (new set `keller`).
4. **k98** (new set `saal`).

**Two check-ins with the owner** (the owner chose this on 6 Dec 2026):

- **Check-in 1, after k96.** When k96 passes every check, write its report and tell the owner in the chat, in one line:
  "k96 is done: please send `.local/films-b2c1/review/build-k96-report.md` to Claude for review." Then **go on with
  k94 without waiting.**
- **Corrections.** The owner will paste the review's corrections into this chat. Apply each one to **every** film:
  k96 and every film you have already built or started (rebuild, re-check). Treat them as rules for the rest of the job.
- **Check-in 2, after k98.** Write the reports of k94, k95 and k98 (one file each), then tell the owner once that all
  three are done, with their three paths, and a short summary of all four films.

Before you start each film, read this brief's section 9 again and any corrections the owner has pasted.

---

## 14 · Report (one file per film: `.local/films-b2c1/review/build-k9N-report.md`)

1. What you built: files, new set (k95/k98), new things and pictures by name, and the five extra lines.
2. The numbers of every check in section 12, for both versions, with the capture and practice folder names.
3. Every place where you simplified a `[Bild]` note, changed a board's cue word or shortened a board, and why (one line
   each).
4. Anything in the scripts that looked wrong (by line id). You did not change it.
5. Your edits to shared files (file, what you added).
6. The lines the owner should listen to.
7. Five frames to look at first (full paths): the opening, a board on a 320 px phone, an animation-only moment, a
   practice question before its answer, the finale.
8. What you did not finish or could not check.

---

## 15 · The four films, scene by scene

Every name marked **new** is yours to draw (section 11). Every other name already exists: check it in
`assets/scene/tiere.json` (things) or `assets/scene/bilder.json` (pictures) before you use it. Where the table says
"word prop", the words come from the script's note and are German in both versions. Positions are suggestions:
measure them in your frames and adjust.

### 15.1 · k96 "Lenas erster Tag" (Kapitel 11): the newsroom, set `redaktion` — build first

**Set:** `redaktion` (`grammatik/buehne/sets/redaktion.js`: read its `SPOTS`, `SCREEN`, `PRESS`, `DESK`, `CLOCK`). Parts:
`clock` (minutes after midnight: 990 = 16:30), `page`, `press` (the printer running), `door`. `setStart:
{ clock: 990, page: 0, press: 0, door: 0 }`. Cameras between −1.2 and 4.2.

- **Lena** sits at her desk (`DESK.seat`, `d: 0.02`, `sit`), as Lena in k482 does. **Frau Adler** stands or sits nearby.
  The big screen is Lena's screen; the press is the "big old printer".
- **The visual code: hard and soft sentences.** A command is a `look: 'stone'` word prop (hard, grey). Its polite form is
  a `look: 'paper'` word prop (soft). The change is a `morph` (`fx: 'flip'`). There is no other bubble shape.
- **Sticky notes** are small `paper` word props on the edge of the screen (at the screen's depth, as k482 puts props on
  the screen). "All notes flip over at once" (section 5) is one `morph` step with all their ids.
- **New things:** `regler` (a round "politeness dial", 0.35 m, a pointer that turns with `rot`; no letters), `zettel`
  (a single yellow sticky note, 0.08 m, for the practice), `drucker` only if the press does not read as a printer in your
  frames.
- **Reuse:** things `kaffeemaschine`, `tasse`, `handy`, `zeitung`, `whiteboard`, `wanduhr`, `laptop`; pictures `parken`
  (the bike in the yard), `tee`, `kaffee`, `zeitung`, `helfen`, `plan`, `karte`, `streit`, `wunsch`, `interview`.

| Section | Picture → implementation |
|---|---|
| 1 Der erste Tag in der Redaktion | `set { clock: 990 }`. Adler types (`trig: think`), `handy` at her ear (`on: 'adler'`). Lena stands beside the press. The four icons of the first board are `chips`, or `cards` with existing pictures (bitten: `helfen`, vorschlagen: `plan`, raten: `karte`, kritisieren: `streit`). "Lena's eyes go round": `face: { lena: 'surprised' }`. |
| 2 Höflich bitten | The `regler` prop beside Lena. A `stone` prop "Zeigen Sie mir den Drucker!" turns into the `paper` prop "{k:Könnten} Sie mir den Drucker zeigen?" on its cue (`morph flip`), while the dial turns (`move { rot }`). Two small `paper` props "Ja" and "Nein" `pop` in near Adler. Lena looks out of the window: `pic: 'parken'`. |
| 3 Feste Wendungen | The printer jams: a `paper` prop "Papierstau" at the press, `slip`. The "zu" buckle: a small `paper` "zu" that tries to squeeze in (`move`, `slip`) and is pushed out; on the ribbons it clicks in (`click`). |
| 4 Vorschläge und Ratschläge | `set { clock: 1035 }` (17:15). Four `tasse` props on Lena's desk. Adler rolls over (walk). "Adler steps into Lena's outline": Adler walks to Lena's chair and `ghost: { adler: 0.6 }`, then back (`ghost 0`). |
| 5 Zu spät | `set { clock: 1075 }`. The screen: a `paper` prop "Das Programm wurde beendet." Lena freezes (`face sad`). The sticky notes "Speichern!", "Pause machen", "Früher anfangen" flip at once (one `morph`) to their `hättest … sollen` backs as the clock strikes (`set { clock: { to: 1080 } }`, `sfx: 'tick'`). Restored text: `paper` "Text wiederhergestellt", Lena `trig: cheer`. |
| 6 Tipps & Fehler | `set { clock: 1100 }`. The tiles of Adler's sentence lie on the desk as word props; "{k:würde}" hops over "ich" (`move` with `arc`) into second place. |
| 7 Eselsbrücke | One sticky note `paper` "Du {k:solltest} speichern" with a `pic: 'sonne'` beside it; it flips (`morph`) to "Du {k:hättest} speichern sollen" while the picture flips (`morph` on the pic) to `regennacht` or another evening picture. |
| 8 Zusammenfassung | Next morning: `set { clock: 540 }`. A `zeitung` prop on Lena's desk; Adler puts a `tasse` there (`tee`). |
| 9 Bonus-Tipp | The morning meeting: the `whiteboard` in front of the screen; Adler at its side (`trig: point`). |
| 10 So übst du weiter | Lena's screen with one empty `zettel` / `slot` prop. |
| Mitspielen | `cast: ['adler', 'lena']`, host `adler`. Each item: its situation as a small `pic` bubble (choose from the reuse list), Lena at her desk. Right: the item's sentence appears as a `paper` prop (`click`), the press prints (`set { press: { to: 1, dur: 0.3 } }` then back to 0). Wrong: `slip`, a crumpled `paper` "✗" `pop`s out at the press, then the picture is restored. p08 (act): its "richtig:" (the sticky note flips to the right sentence) and "falsch:" notes with these steps. Finale: the press prints (`press 1`), a `zeitung` prop slides out, Lena holds it (`on: 'lena'`, after the move), Adler raises her `tasse`. |

### 15.2 · k94 "Der würde-Bus" (Kapitel 9): the village square, set `dorf`

**Set:** `dorf` (`grammatik/dorf/village.js`; places: house −5.4, bench −3.4, pen −7.4, the footbridge over the stream
at 1.55, the bakery stall at 7.2). Part: `lambHop`. **Cameras only between −2.2 and 4.2** (the bakery at 7.2 is
therefore only partly in the phone picture: bring the market to the square with props instead).

- **The square** is the stretch between the bench (−3.4) and the bridge (1.55). Put the new props there: the fountain at
  about −1.0, the bus stop at about −3.0 (next to the set's bench), Adler's table at about 0.0.
- **The würde-bus** is the film's running picture: a **new** thing `wuerdebus` (a small yellow village bus, 2.6 m long,
  side view, windows, two doors, **no letters**). The word "würde" on its side is a `paper` word prop `{k:würde}` riding
  with it (same `move`). It drives with `move` (`dur` 2–3 s). Words get on and off as word props.
- **The small lilac cars**: a **new** thing `lilaauto` (a small lilac car, 1.2 m, no letters), placed several times
  with different ids. Their name plates ("{k:wäre}", "{k:hätte}", "{k:könnte}" …) are `paper` word props riding with them.
- **New things:** `wuerdebus`, `lilaauto`, `brunnen` (a village fountain, 1.4 m wide), `haltestelle` (a bus-stop pole
  with a round sign, **no letters**, 2.2 m), `zeitungstisch` (a small table with a microphone and an old typewriter,
  1.0 m), `vitrine` (a small glass display case on legs, 1.2 m, empty: the vintage cars inside are `lilaauto` props with
  `alpha: 0.6` and their name plates), `bauzaun` (a construction fence section, 2 m), `bootgeruest` (a boat's building
  frame with only the keel, 2.2 m), `bootplanken`, `bootmast`, `bootsegel`, `bootflagge` (the pieces that complete it:
  each drawn so that, placed at the same x and y as the frame, it adds its part).
- **New pictures:** `segelboot` (a man at the helm of a small sailboat, a dolphin jumping), `nachtzug` (a woman in a
  sleeper compartment, a city skyline at sunrise outside; no recognisable real building), `badeanzug` (an old man in an
  old-fashioned striped swimsuit diving from a boat), `baenke` (park benches painting themselves green, brushes in the
  air), `brezel` (a pretzel on a market stall).
- **Reuse:** things `brett` (planks), `hobel` (Anton's tool), `klapptisch`, `kuchen`, `tasse`, `zeitung`, `lupe`;
  pictures `bruecke`, `baecker`, `schwimmen`, `schiff`, `wunsch`.

| Section | Picture → implementation |
|---|---|
| 1 Was wäre, wenn …? | Adler at the `zeitungstisch` (a `paper` prop "Dorfzeitung: Was wäre, wenn …?" on it). Opa and Anton at the `haltestelle`. Opa's dream: `line { kind: 'wish', pic: 'segelboot' }`. Anton's dream: a second wish bubble with `bootgeruest` as a `tone: 'wish'` thing prop above him, then both glow (`move { glow: 1 }`). The first boards from the notes (`{k:…}` on the forms). |
| 2 Der Normalfall: würde + Infinitiv | "Opa's sentence lies on the square like paving stones": a row of `wood` word props on the ground (y 0.15, `d` 0.4) laid out with `layout()`. The `wuerdebus` drives along (`move`), stops at the second stone: "{k:würde}" moves from the bus onto it (`click`); then at the end "segeln" (`{t:segeln}`). Adler's and Opa's bubbles: `nachtzug`, `badeanzug` (wish bubbles); real Opa shivers (`trig: think`, `face: sad`). |
| 3 wäre, hätte, könnte | The bus stops at the `haltestelle`. Three `paper` word figures "sein", "haben", "können" wave it on (`move` a little up and down); three `lilaauto` props roll in (`move`) with their plates "{k:wäre}", "{k:hätte}", "{k:könnte}"; each word moves into its car. |
| 4 So entsteht die einfache Form | **No close-up (the camera only pans).** The typewriter is a board: `morph` "kam" → "{k:käme}" with `fx: 'grow'` on the cue, then "machte" → "machte" with a `twin` "= Präteritum". In the picture: a `paper` prop on Adler's table changes the same way. The bus honks (`sfx: 'pop'`) and "machen" (a `paper` prop) hops in (`move` with `arc`). The museum: the `vitrine` prop with `lilaauto` props inside (alpha 0.6) and plates "flöge", "sänge", "hülfe", "zöge"; Adler looks with `lupe` (`on: 'adler'`). |
| 5 Passiv: würde + Partizip II | Camera to the bridge (cam ≈ 1.6). `bauzaun` in front of it with a `paper` prop "Baustelle – Geld fehlt"; a stack of `brett` props. The wish bubble: `pic: 'bruecke'` with `tone: 'wish'`, planks (`brett`, `tone: 'wish'`) float in (`move` with `arc`); `pop` back. The benches: wish bubble `baenke`, then `pop`. |
| 6 Tipps & Fehler | Back at the stop, Opa looks at his wrist (`trig: think`). "haben" waits; the `wuerdebus` comes, but a `lilaauto` with "{k:hätte}" overtakes (`move` faster) and parks in front. Adler's wrong headline: a `paper` prop "Die Brücke würde schneller bauen" flips (`morph fx: 'stamp'`, stamp "✗") and is corrected on the board. |
| 7 Eselsbrücke | The bus (word props on it) fills with infinitives ("spielen", "kaufen", "machen", "segeln" `pop` onto it); the lilac cars with "wäre", "hätte", "könnte", "müsste" drive off (`move` + `alpha 0`); "machte" tries a car, then hops into the bus (`arc`). |
| 8 Zusammenfassung | The bus arrives and stops at the `haltestelle`; Opa and Anton walk to its door and stay there (people never vanish mid-scene). Adler waves with her notepad (`trig: wave`). |
| 9 Bonus-Tipp | A `pic: 'brezel'` (or `baecker`) bubble beside Adler at the square; she points (`trig: point`). |
| 10 So übst du weiter | Anton's wish bubble: `bootgeruest` with `tone: 'wish'`, and empty `slot` props (`'?'`) where planks, mast and sail will go. |
| Mitspielen | "Das Traumboot". `cast: ['adler', 'opa', 'anton']`, host `anton`. A big `bootgeruest` prop with `tone: 'wish'` above the square. Each right answer adds one piece (`bootplanken`, `bootmast`, `bootsegel`, `bootflagge` …) with `pop`, Opa `trig: cheer`. Wrong: the new piece wobbles (`move { rot }`) and falls into the `brunnen` (`move` with `arc`, `sfx: 'splash'`), then is removed. p08 (act): planks float in (right) / the boat sinks a little (wrong), from its notes. Finale: the boat complete, `tint: { tone: 'wish', to: 0.4 }`, Opa waves, Anton raises a tool (`trig: cheer`), Adler `trig: point` (taking a photo). |

### 15.3 · k95 "Das Dorffest im Kleinen" (Kapitel 10): Herr Berger's hobby cellar, **new set `keller`**

**The set, `keller`** (`grammatik/buehne/sets/keller.js`, original design, world about −13.5 … 12). Copy the geometry
idea of `bahnhof.js`: there, word "wagons" ride on rails just above a window sill, over the heads of people standing at
depth 0.9. Here, the rails run along a **long wall shelf with a model railway** (a "Regalbahn"):

| Layer | Parallax | Content |
|---|---|---|
| `wall` | 0.93, extends up | a whitewashed cellar wall with a few pipes, a small high window at x −4.5 (dark blue evening, rain streaks are a `loop` part) |
| `modell` | 1.0 | the model railway on a long shelf from x −2.0 to 4.4: the shelf's front edge at u 1.40 m, the painted miniature village behind it from u 1.45 to 2.5 m: station, village square, festival meadow with a trailer and a folded tent, an old barn; two tracks in front (rails at u ≈ 1.53/1.60 and 1.87/1.94, like `bahnhof`), a tunnel at the left end, a switch at x 0.8 |
| `nass` (fade `wet`) | 1.0 | puddles of blue resin on the miniature meadow, tiny umbrellas |
| `licht` (fade `glow`) | 1.0 | warm light from the miniature barn door (the finale) |
| `regen` (loop, fade `rain`) | 0.93 | rain on the small high window |
| `door` | 0.93 | states: the cellar door / stair at x −6.0, 0 shut … 1 open |
| `floor` | 1.0, extends down | concrete floor with a rag rug |
| `furniture` | 1.0 | the control panel (a desk with levers and buttons, no letters) at x −3.2, top at u 0.95; a garden chair or stool |
| `front` | 1.0 | a crate at the far left front, a shelf post at the far right front |

- **Parts:** `door`, `wet`, `glow`, `rain`. `setStart: { door: 0, wet: 1, glow: 0, rain: 1 }`.
- **Exports:** `SPOTS`, `TRACK` (as in bahnhof: `{ d: -1.6, u: 1.66, upper: 2.03, x0, x1 }`), `PANEL`, `MODEL`
  (`{ x0: -2.0, x1: 4.4, meadow: <x>, station: <x>, barn: <x> }`).
- **Cameras:** the shelf's middle (≈ 1.2) for train scenes; the panel (≈ −2.6) for people. Every camera ± 8 m inside
  the world.
- **People** stand at depth 0.9 below the shelf (Berger at the panel, Huber beside him), so the trains are seen over
  their heads, exactly as in k87.

**The visual code**
- **Trains** are rows of `wood` word props on the rails, made with k87's `train()` / `layout()` helpers.
- **The two locomotives:** **new** things `lokblau` (a dark-blue model locomotive, 0.35 m, side view, no letters) and
  `lokgruen` (the same in green). Their name plates "{k:hätte}" and "{k:wäre}" are `paper` word props riding with them.
- **The lever's "what-if copy"** over the meadow: a `pic` prop with `tone: 'wish'` over the miniature meadow (the dry
  festival, the dancing guests …) that appears when Berger pulls the lever (`trig: { berger: 'pull' }`, `sfx: 'click'`)
  and fades (`move { alpha: 0 }`) when reality returns.
- **New things:** `lokblau`, `lokgruen`, `hebel` (a small lever with a red knob, 0.25 m) if the `weiche` thing does not
  fit, `fotoalbum` (an open photo album, 0.4 m), `mutze` (a tiny conductor's cap, for the finale).
- **New pictures:** `dorffest` (a village festival in sunshine: a tent, a long cake table, people dancing), `kuchenstand`
  (a long queue at a cake stand), `band` (four musicians getting off a bus with instruments), `scheune` (people dancing
  among hay bales in an old barn, warm light), `gartenstuehle` (two people on garden chairs in the sun).
- **Reuse:** things `weiche`, `kupplung`, `stellwerk`, `zelt`, `kuchen`, `tasse`, `schirm`, `handy`; pictures `feier`,
  `tanzen`, `sonnig`, `regennacht`, `zugausfall`, `email`, `treffen`, `telefonieren`, `rede`, `fahrplan`.

| Section | Picture → implementation |
|---|---|
| 1 Das Dorffest im Kleinen | `set { wet: 1, rain: 1 }`. Berger at the panel; Huber comes down the stairs (`set { door: 1 }`, `creak`, `walk`). Lever: what-if `dorffest` over the meadow, fades. The bus "Ausfall": a `paper` prop "Ausfall" at the miniature station; lever: `band` what-if, fades. Boards: the three cards use `fahrplan`/`zugausfall`, `email`, `telefonieren`. |
| 2 Drei Vergangenheiten, eine Form | Three trains (word props "ich kochte", "ich habe gekocht", "ich hatte gekocht") one after the other on the front rail, each rolls to the switch and turns (`morph flip`) into the same "ich {k:hätte} {t:gekocht}" with `glow`. Do them **one after the other** (fade in, flip, fade out) so they never overlap. The cake-stand what-if: `kuchenstand`. |
| 3 hätte oder wäre? | `lokblau` and `lokgruen` side by side on the two rails with their plates; a `paper` "habe" and "bin" between them. The microphone what-if: `pic: 'rede'` (`tone: 'wish'`), fades. |
| 4 Mit Modalverb | Berger holds a tiny figure (a `paper` prop "Berger" in his hand, or skip). The coupling: a train "lesen + sollen" (two `wood` props close together); a `wood` "gesollt" rolls up, bumps (`slip`), and moves to a siding (the upper rail) next to "gemusst" and "gekonnt". The green loco backs up to "bleiben sollen": `slip`; the blue one couples (`click`) and pulls it away (`move`). |
| 5 Jetzt oder damals? | `set { rain: 1 }`. The split picture is two picture props side by side: left `regennacht` (now), right `fotoalbum` with a `pic` "Samstag"; the what-ifs `gartenstuehle` and `dorffest` with `tone: 'wish'`, each `pop`. |
| 6 Tipps & Fehler | Berger moves tiny guests (small `paper` props) towards the barn. The green loco tries "getanzt": `slip`; the blue one takes it. |
| 7 Eselsbrücke | "habe" hops onto the blue loco and flips into "{k:hätte}"; "bin" onto the green one → "{k:wäre}"; a train "bleiben + sollen": only the blue loco couples (`click`). |
| 8 Zusammenfassung | `set { glow: 1 }`: the barn lights up; the `scheune` picture beside it. |
| 9 Bonus-Tipp | A tiny Frau Huber: a `paper` prop "Frau Huber" with `schirm`; it stops, then "rolls back" (`move` back with `ease`), then walks to the festival. Real Huber laughs (`face: { huber: 'laugh' }`). |
| 10 So übst du weiter | A small `paper` prop "du" with a tiny backpack (or just "du") at the switch with three tracks. |
| Mitspielen | "Was wäre gewesen?". `cast: ['berger', 'huber']`, host `berger`. Each item: a short train of `?` slots waits at the switch. Right: the right loco with its plate rolls onto the front rail, the slots fill with the answer, a small what-if picture (`tone: 'wish'`) lights up over the meadow, then all fade. Wrong: the train jolts (`move` 0.09 m and back, `slip`), Huber `trig: pull` (sets it back). p06 (act): the blue loco couples (right) / the green one cannot (wrong). Finale: both locos roll out together, `set { glow: 1, wet: 0 }`, `tint: { tone: 'wish', to: 0.3 }` then `null`, Berger hands Huber the `mutze` (three-step hand-over, section 9). |

### 15.4 · k98 "Die Generalprobe" (Kapitel 13): the village hall, **new set `saal`**, with the dog Bello

**The set, `saal`** (`grammatik/buehne/sets/saal.js`, original design, world about −13 … 13):

| Layer | Parallax | Content |
|---|---|---|
| `wall` | 0.93, extends up | the hall's wooden wall, two tall windows (x −6.5 and 6.5) with an evening sky |
| `wolken` (fade `clouds`) | 0.93 | dark clouds in the windows |
| `buehne` | 1.0 | **the stage**: a wooden platform from x −3.5 to 3.5. Its **top surface is the floor at depth −1.2**: draw its front face from the ground line up to `Yd(-1.2)` (≈ 0.48 m), so that people placed at `d: -1.2` stand **on** the stage. Behind it, the back wall of the stage and the curtain's frame |
| `vorhang` | 1.0 | states, 11 frames: the red curtain, 0 open … 1 closed |
| `floor` | 1.0, extends down | the hall floor in front of the stage |
| `front` | 1.0 | **the prompter's box** at the stage's front edge, x 0, drawn in front of people (so Opa, standing at `d: -0.6` behind it, shows only from the chest up), and the backs of two chair rows at the far left and right front |

- **Parts:** `curtain` (0 open … 1 closed), `clouds`. `setStart: { curtain: 0, clouds: 0 }`.
- **Exports:** `SPOTS`, `STAGE` (`{ x0: -3.5, x1: 3.5, d: -1.2, top: <u> }`), `BOX` (the prompter's box: `{ x: 0, d: -0.6 }`),
  `ROW` (the first audience row: `{ x: …, d: 0.8 }`).
- **People:** Anton on stage (`d: -1.2`), Frau Huber in the first row (`d: 0.8`, `sit` on the existing `klappstuhl` thing
  at the same place), Opa in the prompter's box (`d: -0.6`, x 0).
- **Bello** is the existing dog animal: in `STAGING` add `animals: { bello: 'dog' }`. Place him with `place`
  (`bello: { x, d, left, show }`), make him hop (`hop: 'bello'`), set his mood (`mood: { bello: 'happy' }`), bark with
  `sfx: 'bark'`. He can sit on Huber's lap only as "beside her": place him at her feet.

**The visual code: the "Schein" layer.** A false impression is a lilac picture bubble (`pic`, `tone: 'wish'`) placed
over or right beside the person it is about (for a speaker, use `line { kind: 'wish', pic }`). When the truth comes back,
it bursts (`pop`, or `bubble: 'pop'`). Never cover a **speaking** face.

- **New things:** `schloss2` (a cardboard castle, 2 m, on the stage; the name `schloss` is already the padlock),
  `pappbaum` (a cardboard tree, 1.8 m; it falls over with `move { rot: 1.4 }`), `krone` (a golden cardboard crown, worn
  with `on: 'anton'` at head height), `umhang` only if it reads well (else leave the cloak out and list it), `blumentopf` (a flower pot that rolls), `thron` (a cardboard throne), `seil` (a coiled rope), `haken` (a long theatre hook, 1.2 m), `lampe` (Opa's small reading lamp),
  `konfetti` (a few golden paper pieces, for the finale).
- **New pictures (the Schein pictures):** `schrank` (a man bending under a huge wardrobe on his back), `stiefel` (two left
  boots), `erkaeltet` (a man with a scarf and a thermometer in his mouth), `fremder` (a stranger in a dark coat),
  `sturmwind` (a storm wind blowing through a hall), `marathon` (a runner crossing a finish line), `muede` (a tired dog
  with red eyes beside a calendar with crossed-out days), `koenig` (a king in a long velvet cloak), `filmstar` (someone
  with sunglasses on a red carpet).
- **Reuse:** things `klappstuhl`, `leiter`, `zeitung`, `kalender`, `pult`; pictures `treffen`, `lesen`, `zeitung`, `vorhang`,
  `regennacht`, `sturm` (check it fits), `leute`, `feier`.

| Section | Picture → implementation |
|---|---|
| 1 Die Generalprobe | Anton on stage with the `krone`; `schloss2` and two `pappbaum` on stage; Huber in the first row with the script (`zeitung` or a `paper` prop) and Bello at her feet; Opa in the box. Schein: `schrank` over Anton, Huber `trig: clap`, `pop`. Then `stiefel`. Boards: the three cards use `treffen`, `lesen`, `zeitung`. |
| 2 als ob und als wenn | Huber's sentence hangs above the stage: a row of `paper` word props at about 2.2 m (below 2.6 m!), laid out with `layout()`; no rope is drawn; "als ob" glows, "{k:würdest}" slides to the end (`move`). Anton hoarse: Schein `erkaeltet`. Bello barks (`sfx: 'bark'`, `hop`), Schein `fremder`. |
| 3 Jetzt oder vorher? | The crash: a `pappbaum` falls onto the castle (`move { rot }`), `schloss2` tips, `blumentopf` rolls (`move` with `rot`), `sfx: 'slip'`; Opa hides the `seil` (`on: 'opa'`, after the fall), `face: smile`. The rewind: `tint: { tone: 'wish' }` + `pic: 'sturmwind'`, then `tint null`. Anton out of breath: Schein `marathon`. Bello on the `thron`: Schein `muede`. |
| 4 Nur als: das Verb kommt nach vorn | Opa's `haken` (`on: 'opa'`) reaches out; on the rope row, "{k:hätte}" moves from the end to right after "als" (`move` with `arc`), "ob" drops into the box (`move` down, `alpha 0`). The proud king: Schein `koenig` walking with Anton (`move` together). The clouds: `set { clouds: 1 }`; raindrops are not shown (no rain indoors): a `pic: 'regennacht'` Schein that pops. |
| 5 Typische Einleitungen | The five cards are the board. The short scenes: small Schein pictures one after another (shivering stage hands: `leute`; Opa asleep: Opa `sit`, `face`; a humming radiator: skip and list it). |
| 6 Tipps & Fehler | Anton on the `thron` (`sit`); the Schein `koenig` slides off (`move { alpha: 0 }`). Opa's hook swaps "du" and "{k:würdest}" on the rope (two `move`s at once, `arc`). |
| 7 Eselsbrücke | `set { curtain: { to: 1, dur: 1.5 } }`; the rhyme is the board (not on the curtain: no text in images). A lilac shimmer: `tint: { tone: 'wish', to: 0.5 }` then `null`. |
| 8 Zusammenfassung | `set { curtain: 0 }`: the stage tidy (trees and castle upright), Anton calm, Bello at his feet, Huber `trig: cheer`. |
| 9 Bonus-Tipp | Sunday morning: Huber with the `zeitung` prop at a table (`klapptisch`), the headline as a `paper` prop. |
| 10 So übst du weiter | The hall fills: `pic: 'leute'` in the audience area; Opa switches on his `lampe` (`sfx: 'click'`). |
| Mitspielen | "Die Premiere". `cast: ['huber', 'anton', 'opa']`, host `opa`. Each item: the situation as a small picture or word prop on stage. Right: the item's Schein picture appears perfectly over the actor (`tone: 'wish'`), applause (`sfx: 'pop'` twice), Huber `trig: clap`. Wrong: a `pappbaum` wobbles and falls (`move { rot: 1.4 }`, `sfx: 'plopp'`), Huber puts it back (`move { rot: 0 }`). p06 (act): the Schein king appears (right) / does not fit (wrong). Finale: `set { curtain: { to: 1, dur: 1 } }`, `wait`, `set { curtain: { to: 0, dur: 1 } }`, all three bow (`trig: cheer`), Bello `hop` + `sfx: 'bark'`, `konfetti` props `pop` in and fall (`move` down). |

---

## 16 · Before you start, confirm in the chat

Write one short message before you begin the first film: which agent and model you are, that you can read `.local/`,
that `node --version` prints v26 (or v24), and that `curl http://127.0.0.1:8798/` answers. Then start with k96.
