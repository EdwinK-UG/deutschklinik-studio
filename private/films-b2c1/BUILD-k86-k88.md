# Build brief: the first three B2 films (lessons 86, 87, 88), German + English

Private. Written 29 Nov 2026 by the Claude Code session that built the four pilot films (k99, k97, k439, k482) and took
the first attempt at these three films offline (it broke in English, did not follow the German scripts, and used the ids
of A1 lessons). Read this whole file before you touch anything. When this file and your own idea disagree, this file wins;
when this file and `docs/scene-format.md` disagree, the spec wins and you say so in your report.

## 0 · Who builds what

| Lesson | Film | Agent | Effort | Base | Page folder | Set |
|---|---|---|---|---|---|---|
| 86 · Die Satzklammer im Hauptsatz | "Wäschetag" | **GPT 6.1 Sol** | **medium** | `k86` | `grammatik/satzklammer/` | new set `garten` |
| 87 · Sätze verbinden: Konnektoren | "Sturm am Bahnhof" | **GPT 5.6 Tera** | **high** | `k87` | `grammatik/konnektoren/` | new set `bahnhof` |
| 88 · Dativ und Akkusativ in der Satzmitte | "Der Leihladen" | **GPT 6.1 Tera** | **high** | `k88` | `grammatik/satzmitte/` | existing set `werkstatt` |

Each agent builds **only its own lesson**, in **German and English** (`k8N-long` and `k8N-en-long`). French and Swahili are
paused by the owner: do not make them.

The three agents work **at the same time in the same folder** (`/Users/edwin/woerterbuch`). Section 3 says which files are
yours and how to touch the few shared ones.

**You do not release anything.** No `git commit`, no `git push`, no `wrangler`, no R2 upload, no Supabase, no change to
`grammatik/grammatik.js`, `index.html`, `release.js`, the Worker or the iOS app. When your film passes every check in
section 9, you stop and write the report in section 10. The Claude Code session then integrates all three films, bakes,
versions, uploads the audio, wires the lesson pages and the iOS app, and releases them together.

## 1 · Hard rules (breaking one means the film is rejected)

1. **The script is the film.** Every spoken line comes from the reviewed script, word for word, with its id, speaker and
   marks:
   - German version: `.local/films-b2c1/de/k8N.md`
   - English version: `.local/films-b2c1/en/k8N.md`

   No line is added, dropped, merged, split, reordered or reworded. The only lines not in the script are the few short
   practice lines of section 6.4 (start, right-answer reactions, end), and they must sound like the film.
   **Do not use `.local/archive/…`. Those are the old films removed on 23 Nov.**
2. **Acts = the script's sections.** One act per `## n · …` section, in order, named exactly as the section title without
   its number. The German and English versions have the **same acts, the same beats and the same staging**. Only the
   words differ (one shared `staging.mjs`).
3. **Boards come from the script's `[Tafel: …]` notes in that language's file.**
   - Each board belongs to the narrator line right after the note.
   - Each `(at "…")` word must be said in that line. The German film uses the German file's cue words; the English film
     uses the English file's cue words.
4. **The practice comes from the script's `## Mitspielen` section**: all ten items p01–p10, in order, with their kinds,
   options, answers, extra right answers, and reactions r01–r10 (+ r01b… in English).
5. **Closed vocabulary.** Use only what `docs/scene-format.md` and `docs/scene-assets.md` define, plus the new sets,
   things and pictures this brief assigns to you (section 8). You add no new step, board item, prop look or player code.
   If you truly cannot show something, simplify the picture; never the words.
6. **The two players must play it**: the web player (`grammatik/buehne/`) and the iOS app. The iOS app reads the same data
   and the same baked assets, so this holds automatically as long as rule 5 holds.
7. **Phone first.** Nothing with text or meaning may leave the picture, at any size from a 320 px phone to full-screen
   desktop (the fit rule, `docs/scene-format.md` → "Player behaviour"). Boards never cover a speaking character's face.
8. **Privacy.**
   - Never open, print or copy `.env`, `.env.*` (including `.env.azure`), `worker/.dev.vars` or `config.local.json`; the
     tools read the keys themselves.
   - Never send lesson or script text to any outside service. Azure text-to-speech through `tools/azure-tts.cjs` is the
     one allowed exception.
   - Everything under `.local/` stays there; it is git-ignored on purpose.
9. **Original drawings only.** New sets, things and pictures are drawn in Canvas code in our own flat style (look at
   `grammatik/buehne/sets/redaktion.js`, `tiere.js` THINGS and `bilder.js`). No traced or copied art, no text inside any
   image.

## 2 · Read first, in this order

1. `.local/films-b2c1/GUIDE.md`: the owner's rules for these films.
2. Your two scripts: `.local/films-b2c1/de/k8N.md` and `.local/films-b2c1/en/k8N.md`. Read them completely, twice.
3. The lesson page your film teaches: `.local/grammar-b2c1/chapters/k8N.json`.
4. `docs/scene-format.md` (the whole data format) and `docs/scene-assets.md` (sets, things, pictures, baking).
5. The model to copy, the newest pilot: `.local/scenes/k482-long/staging.mjs`, `.local/scenes/k482-long/script.mjs`,
   `.local/scenes/k482-en-long/script.mjs`, `.local/scenes/k482-long/voices.json`, `.local/scenes/en-audio.mjs`.
   For a film in the workshop, also look at `.local/scenes/k99-long/`.
6. The page to copy: `grammatik/nominalstil/index.html` and `grammatik/nominalstil/main.js`.
7. The new-set model: `grammatik/buehne/sets/redaktion.js` (and how `grammatik/buehne/szene.js` imports it).
8. The checks: `tests/scene-format.test.cjs`, `tools/scene-frames.cjs`, `tools/bake-scene-assets.cjs`.

## 3 · Your files, and the shared ones

**Yours alone** (create them; nobody else touches them):

- `.local/scenes/k8N-long/`: `staging.mjs`, `script.mjs`, `voices.json`, then generated `lines.json`, `audio/`, frames.
- `.local/scenes/k8N-en-long/`: `script.mjs`, `voices.json`, then generated `lines.json`, `audio/`, frames.
- `grammatik/<your page folder>/index.html` and `main.js`.
- k86 only: `grammatik/buehne/sets/garten.js`. k87 only: `grammatik/buehne/sets/bahnhof.js`.

**Shared files.** Only **add** to them, in **one small edit at a time**:
- re-read the file right before the edit;
- add your entries next to the existing ones of the same kind, with a comment naming your lesson;
- never reformat, reorder or remove anyone else's lines.

| File | What you add |
|---|---|
| `grammatik/buehne/tiere.js` (THINGS) | your new things (section 8), each a complete drawing function in one edit |
| `grammatik/buehne/bilder.js` (BILDER) | your new pictures (section 8), each complete in one edit |
| `grammatik/buehne/szene.js` | k86/k87: one `import` line for your set and its key in `const SETS = { … }` |
| `tests/scene-format.test.cjs` | k86/k87: your set's parts in `PARTS`, and the check that the baked manifest's `state` keys equal them (copy the `redaktion` lines). Everyone: your page in the list of the test "each pilot page names the set and cast …" |
| `tools/bake-scene-assets.js` | k86/k87 only (added 29 Nov): your set's import line (like `liveRedaktion`), one bake function (a copy of `bakeRedaktion` for your layers), your key in the `--set` registry (`{ werkstatt: bakeWerkstatt, …, redaktion: bakeRedaktion }`), your call in the all-sets bake, and your `checkSet(…)` comparison (like the `redaktion` one). The registry and all-sets lines are shared by both set agents: re-read them immediately before editing and add only your own key or call, never retyping the line from memory. Do not change `tools/bake-scene-assets.player.js` or `.html`: your set uses only existing item types; if it seems to need a change there, stop and report |
| `docs/scene-assets.md` | one paragraph each: your set (k86/k87, like the Redaktion paragraph), your new things and pictures |
| `docs/scene-format.md` | your base in the "Tags" paragraph (`k86` (B2 · Satzklammer; page `grammatik/satzklammer/`) …) and your new set name in `set` |

**Locks.** Baking and headless Chrome are shared, and two runs at once break each other.
- Wrap every `tools/bake-scene-assets.cjs` run and every `tools/scene-frames.cjs` run in the lock below.
- Never kill a Chrome or node process you did not start.

```bash
until mkdir /tmp/dk-chrome.lock 2>/dev/null; do sleep 20; done   # take the lock (waits while another agent holds it)
# … your bake or frames run …
rmdir /tmp/dk-chrome.lock                                         # always give it back, also after a failure
```

If the lock is older than 30 minutes (`ls -ld /tmp/dk-chrome.lock`), stop and tell the owner instead of deleting it.

**Node and tools.** Use `export PATH=/opt/homebrew/bin:$PATH` (node 24). There is one local web server for previews. Start
it only if nothing answers on port 8798:

```bash
curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:8798/ || (cd /Users/edwin/woerterbuch && python3 -c "import http.server as h
class H(h.SimpleHTTPRequestHandler):
    def end_headers(self): self.send_header('Cache-Control','no-store'); super().end_headers()
class S(h.ThreadingHTTPServer): request_queue_size=256
S(('127.0.0.1',8798),H).serve_forever()" &)
```

## 4 · Build steps (in this order)

1. **Set or things first.**
   - k86/k87: write your set file (section 8), register it (section 3), then bake only your set:
     `node tools/bake-scene-assets.cjs --only sets,check --set garten` (or `bahnhof`), under the lock.
   - Everyone: add your new things and pictures, then bake them under the lock:
     `node tools/bake-scene-assets.cjs --only bilder,tiere,check`.
   - Look at `.local/scene-assets-check.jpg`: the live and baked drawings must match.
2. **`staging.mjs`** (in `.local/scenes/k8N-long/`, shared by both languages). Copy the structure of
   `k482-long/staging.mjs`: `readScript` (adapt its `WHO` table to your speakers), the helpers (`at`, `say`, `line`,
   `prop`, `move`, `morph`, `cues` …), `film(T)` returning `{ acts, practiceStage, practice … }` from a text pack `T`, and
   `STAGING`. Acts and beats are lists of v1 steps. **Every beat is a list, also the first one**
   (`[{ place: {…} }, { cam: […] }]`).
3. **`script.mjs` (German).**
   - It reads `../../films-b2c1/de/k8N.md` with `readScript(md, 'elisa')`.
   - It adds the boards (from the German `[Tafel]` notes), the strips, the practice texts and your few practice lines.
   - It keeps old recordings whose text did not change, as k482 does.
   - It compiles with `compileScene(…, 'k8N', staging(…))` and writes `lines.json` with:
     - `format: 1`
     - `chapter: 8N`, `level: "B2"`, `lang: "de"`
     - `title`: the script's title before " — "
     - `set` and `cast`
     - `cases`: false for k86 and k87, **true for k88**
     - `setStart` and `start`

   Run: `node .local/scenes/k8N-long/script.mjs`.
4. **`voices.json`** in both folders (section 7). Record German: `node tools/scene-audio.cjs record k8N-long`.
5. **`script.mjs` (English)**, in `.local/scenes/k8N-en-long/`, a copy of `k482-en-long/script.mjs`:
   - lines from `../../films-b2c1/en/k8N.md` with `readScript(md, 'narrator')`;
   - English boards from the English `[Tafel]` notes;
   - English practice texts;
   - the same `film(T)` from `../k8N-long/staging.mjs`;
   - `lang: "en"` and `title`: the English title.

   Character lines are German, identical to the German film, and carry the `‖ en:` text as `gloss`. Their recordings are
   **reused** from the German film by `en-audio.mjs`. Run: `node .local/scenes/k8N-en-long/script.mjs --record`.
6. **Page**: `grammatik/<folder>/index.html` (copy of `grammatik/nominalstil/index.html`, own `<title>`) and `main.js`:

   ```js
   import { playScene } from '../buehne/szene.js?v=9';
   playScene({ base: 'k8N', set: '<set>', cast: [ …exactly the file's cast… ], cases: <bool>, feedback: 'k8N', langs: ['de', 'en'], hook: '__<folder>' });
   ```

   For a film that uses `sets`, add `sets` too, as `futur2/main.js` does.
7. **Watch it** in the browser: `http://127.0.0.1:8798/grammatik/<folder>/index.html?local` and `…?local&lang=en`.
   Watch every act, then play along through all ten items with right and wrong answers.
8. **Check it** (section 9) and fix until everything passes.
9. **Report** (section 10).

## 5 · From the script to the data

### 5.1 Lines

- Ids and speakers exactly as written (`e05`, `l02`, `h03`, `b01`, `d04`, `a02`, `o03`, `r04`, `r04b` …).
- Speakers:
  - `ERZÄHLER` is `elisa` in German and `narrator` in English;
  - `LENA` → `lena`, `HUBER` → `huber`, `ANTON` → `anton`, `OPA` → `opa`, `BERGER` → `berger`, `ADLER` → `adler`.
- Keep every mark exactly: `{v:} {t:} {e:} {n:} {a:} {d:} {g:} {de:}`. The players draw them, and the recording tool
  strips them. **Never** send marked text to Azure yourself: only `tools/scene-audio.cjs record` and
  `.local/scenes/en-audio.mjs` record (they cut `{de:}` runs and remove the marks).
- A line that ends with ` ✗` in the script (a deliberate learner mistake) is spoken as written. The ✗ is not part of
  the text. Show it as a mistake on its board.

### 5.2 Boards

One board per `[Tafel: …]` note, keyed by the id of the narrator line that follows it. A note that sits before a
character line belongs to the next narrator line.

Item choice:

| The note shows | Board item |
|---|---|
| a sentence split with `\|` into slots, or a sentence whose verb parts light up | `strip` (define it in `strips` with roles `n v t x c` and cases `n a d g` for k88), `steps` lighting `v` and `t`, `clamp: true` at the cue |
| "A → B" (a wrong sentence becoming the right one, a word changing) | `morph` (`fx: 'flip'`; `stamp` for ✗ → ✓) |
| a list of short labelled examples, "card …", a chip row | `chips` (short) or `rows` (two columns: label · example) |
| "three cards – an email / a station sign / a phone …" | `cards` with an existing picture (`email`, `fahrplan`, `telefonieren`, `paket`, `kaffee` …; see `assets/scene/bilder.json`) |
| a title ("Summary", "Was wandert ans Ende?") | the board's `title` |
| a grid with column heads | `rows`, first row the heads |

- Text: the German film shows the German side only. The English film shows "Deutsch · English" exactly as the English
  note has it, or a shorter form if it does not fit (German first).
- Every cue word is a word actually said in that line, in that language: German cue words for German, the English
  note's `(at "…")` for English. The test checks morph words; check chips, rows and strip steps yourself.
- Short: a chip holds **at most 32 characters**, a board **at most 4 items**, a strip **at most 6 wagons**. A longer note
  becomes two boards on two consecutive narrator lines, or loses its least important part.
- Never put a board on a character line. A board closes when a character speaks; that is how the player works.

### 5.3 Practice (`## Mitspielen`)

| Script | v1 item |
|---|---|
| `(order: A · B · C)` | `kind: 'order'`, `tiles` in the script's order, `roles`, `ok: [answer, …also right]`, `end: '.'` or `'?'` or `'!'`; `q: 'yn'` for a yes/no question or request (verb at seat 1) |
| `(choice: X / Y / Z)` | `kind: 'choice'`, `q` with `___`, `options` in the script's order, `right` = the index of the Antwort, `why` |
| `(act; choice: …)` | as `choice`, plus `stage`: `start` (the setup), `right` (the "richtig:" picture), `miss: { "<index of each wrong option>": [steps] }` (the "falsch:" picture) |
| `(type)` | `kind: 'type'`, `q`, `ok: [answer, …every "auch richtig"]`, `end` |

- The task text the learner reads (`cue`) is the item's script text, in the version's language: German in `de`, English
  in `en`. The German sentences inside it stay German.
- Every item has `react`:
  - German: `['r0N']`;
  - English: `['r0N', 'r0Nb']` when the script has both, else `['r0N']`.
- `stage.right` is a **list** of steps. `stage.miss` is `{ "<option index>": [steps], "*": [steps] }`.
- `practiceStage`: copy k482's shape. Use `cast` (who stands there), `start` (one beat placing them, plus your intro
  line), `ask` (who holds the question bubble), `right` (`{ '*': { laugh: […], say: ['ok1', 'ok2', 'ok3'], bubble: true, hold: 1.6 } }`),
  `miss` (`{ '*': { who: …, say: [] } }`, since items have `react`), `afterMiss: 1.8`, `end` (finale steps + your
  end line).
- Your own practice lines (only these, German, with `gloss` in English):
  - `i01`: the intro, one or two sentences in the story, said by the film's host character;
  - `ok1`–`ok3`: two to four words each ("Genau!", "Klick! Passt.");
  - `fin`: the finale, thanks and the end picture.

  Write them in the film's voice: calm, friendly, no exclamation in every line.

### 5.4 Acts and staging

- Every act starts clean:
  - its first beat **places everyone** in the act (a list: `[{ place: {…} }, { cam: [x, 1, 1] }, { set: {…} }]`);
  - it sets every set part the act needs;
  - it re-creates every prop the act needs.

  An act must look right when a learner taps its number button cold.
- The act's `cast` lists only who appears; `need` lists who walks in later.
- Characters stand where a 360 px phone shows them: camera `x` within ±1.2 m of the speaker, people between `cam.x − 1.6`
  and `cam.x + 1.6`. Keep the board's corner free: the player opens the board in the top-left, middle or top-right
  spot that covers the fewest figures, so do not put a speaker in all three.
- Use the cast's gestures (`trig`: `wave`, `point`, `cheer`, `think`, `pull`, `clap`) and faces (`face`) where the script
  describes them (sighs → `sad`, grins → `smile`, raises an eyebrow → `surprised`).
- Every `[Bild: …]` note becomes staging, mapped in section 8. "Animation-only" notes are props, `move`, `morph`, `pop`,
  `sure` and set parts, timed with `cues` to words of the next line.

## 6 · German and English differences (only these)

| | German `k8N-long` | English `k8N-en-long` |
|---|---|---|
| narrator | `elisa` (`azure:de-DE-SeraphinaMultilingualNeural`) | `narrator` (`azure:de-DE-KatjaNeural`, shared voices file) |
| narrator lines | from `de/k8N.md` | from `en/k8N.md` (English with `{de:…}` German) |
| character lines | German | the same German lines + `gloss` (the `‖ en:` text) |
| reactions | `r01` … `r10` | `r01` … `r10` and the English narrator's `r01b` … |
| boards, practice task texts, `start` box | German | English (German examples inside stay German) |
| acts, beats, props, set parts, practice staging | **identical** (one `staging.mjs`) | **identical** |
| cue words in `cues` and board steps | German words said in the German line | words said in the English line (`T.cue` in the text pack, as k482) |

## 7 · Voices (Azure only)

`voices.json`:
- German folder: the narrator and the characters;
- English folder: only the characters. The English narrator comes from `.local/scenes/voices.json` → `narrator`.

| Speaker | Voice |
|---|---|
| `elisa` (German narrator) | `azure:de-DE-SeraphinaMultilingualNeural` |
| `narrator` (English narrator) | `azure:de-DE-KatjaNeural` (already in the shared file; do not add it) |
| `lena` | `azure:de-DE-AmalaNeural` |
| `anton` | `azure:de-DE-ConradNeural` |
| `huber` | `azure:de-DE-ElkeNeural` |
| `opa` | `azure:de-DE-KlausNeural` |
| `adler` | `azure:de-DE-TanjaNeural` |
| `berger` | `azure:de-DE-ChristophNeural` |

- **No Liv, no Gisela, no ElevenLabs.** Max (k88) appears but never speaks.
- Record only with `node tools/scene-audio.cjs record k8N-long` and `node .local/scenes/k8N-en-long/script.mjs --record`.
- Listen to at least five recordings per version (one per speaker, and two English lines with `{de:}` parts): no "v",
  "t" or "de" read aloud, and the German words pronounced in German.

## 8 · The pictures: what to use, scene by scene

Shared visual language for all three films:
- **Sentence strip** (`strips` + board `strip`): the analysis of a sentence. Its engine wagon is the conjugated verb
  (`v`), the dashed last wagon the verb part at the end (`t`), seat 0 a connector (`c`), the clamp the sentence
  bracket.
- **Word props in the picture**: what the script's "Animation-only" notes show.
  - Looks: `wood`, `paper`, `stone`, `flag`, `slot`.
  - The verb is always written `{v:…}` (dark pill), the end part `{t:…}`, a case `{d:…}` / `{a:…}` / `{n:…}`.
  - `glow` lights a word; `pop` bursts one; `move` with `arc` makes it hop.
- **Pictures in a bubble** (`prop` with `pic`): a meaning the learner must see. Use `tone: 'wish'` for a wish,
  `tone: 'guess'` for a guess.
- **Weather and light**: `rain`, `dim`, `tint`.
- **Sounds**: `click` (a word snaps into place), `pop`, `slip` (wrong), `plopp`, `creak` (door, gate), `splash`,
  `tick`.

### 8.1 · k86 "Wäschetag" (GPT 6.1 Sol, medium): Frau Huber's garden

**New set `garten`** (`grammatik/buehne/sets/garten.js`, original design, same interface as `redaktion.js`; world −9 …
12 m; only the item types `image`, `states`, `loop` and the field `fade`):

| Layer | Parallax | Content |
|---|---|---|
| `sky` (+ `skyEve`, fade `eve`) | 0.04 | morning blue sky with two soft clouds; `skyEve`: late-afternoon gold |
| `hedge` | 0.6 | a dense green hedge across the back, the roof of Frau Huber's house at x −7 |
| `fence` | 0.93 | a low wooden garden fence across the whole back; at x −6.5 a garden gate |
| `gate` | 0.93 | states sheet, 11 frames, `gate` 0 shut … 1 open |
| `ground` | 1.0, extends down | lawn; vegetable beds: tomatoes on stakes at x 3.0, an empty pumpkin bed at x 4.4, potatoes at x 5.4; a path of stepping stones |
| `line` | 1.0 | two wooden posts with a taut clothesline between them, left post at x −2.4, right post at x 1.8, line 1.75 m high, depth −0.6, a few empty pegs; a metal hook on the outer side of the right post at 1.5 m |
| `tree` | 1.0 | an apple tree with red apples at x 6.4, depth −1.0 |
| `bench` | 1.0 | a wooden garden bench at x 8.2 |
| `gust` (loop 2 s, fade `wind`) | 1.0 | a few leaves blowing across, the line swaying slightly |
| `front` | 1.0 | a low flower border at the very front, left and right (never in the middle) |

- **Parts:** `gate` (0 … 1), `eve` (0 … 1), `wind` (0 … 1).
- **Exports:** `SPOTS` (gate, basket, post2, line, post3, tomatoes, pumpkins, tree, bench) and
  `LINE = { x0: -2.4, x1: 1.8, y: 1.75, d: -0.6, hook: { x: 2.05, y: 1.5 } }`, `BASKET = { x: -3.1, d: -0.3 }`, so
  `staging.mjs` hangs words on the line and drops them into the basket.

**New things** (`tiere.js` THINGS; real size in metres; origin at the foot unless said):
- `waeschekorb`: a round wicker laundry basket, 0.6 m wide;
- `waeschekorbkipp`: the same, tipped over;
- `socke`: a striped sock, 0.22 m, floating origin;
- `sockealt`: a faded, holey old sock;
- `kuerbis`: an orange pumpkin, 0.45 m. It grows with `move { s }`;
- `giesskanne`: a green watering can;
- `bettdecke`: a rolled-up duvet tied with a ribbon, 0.8 m long;
- `apfelkorb`: a basket half full of apples, 0.45 m;
- `apfelkorbvoll`: the same basket, heaped;
- `huhn`: a brown hen, side view, 0.35 m;
- `regenwurm`: a pink worm shaped like a comma, 0.14 m.

**New picture** (`bilder.js`): `gewaechshaus`, a small greenhouse with tomato plants (still).

**Reuse:** things `handy`, `schere`, `kuchen`, `tasse`; pictures `telefonieren`, `email`, `kuchen`; sounds `click`, `slip`,
`plopp`, `creak`.

| Section | Picture → implementation |
|---|---|
| 1 Wäschetag | `place` Huber at the line (x −0.6), Lena beside the basket (x −2.9); the basket prop at `BASKET`; `set { wind: 0.3 }`. Phone rings: Lena `trig: point` to her ear, bubble picture `telefonieren`. The sock: `socke` prop on the line, `move` with `arc` over the fence to x −8 and out (`alpha: 0`) on Huber's "weggeweht". "Lena's sentence flies onto the line": word props `paper` — "Nachher" drops into the basket, `{v:rufe}` clips to the left post, "ich dich" on the line, `{t:zurück}` to the right post (cues on the words in e02); then Huber's sentence the same way. Boards from the `[Tafel]` notes. |
| 2 Zwei Pfosten | Two word props `flag` on the posts: `{v:Position 2}` at x −2.4, `{t:Ende}` at x 1.8 (`glow` at the cue). Huber waters: `giesskanne` prop in her hand (`on: 'huber'`). "aufhängen" cut in two: a `paper` prop `aufhängen`, `schere` prop moves across it, then `morph` (`flip`) into two props `{v:hänge}` (to the left post) and `{t:auf}` (to the right post). Pumpkin: `kuerbis` at x 4.4 with `move { s: 1.6 }` over the line's length. Greenhouse: `pic: 'gewaechshaus'`, `tone: 'wish'` near Huber. |
| 3 Der Korb | The basket holds one word prop at a time. "Heute" hops in (`move` with `arc`), "Lena" hops out over the left post and lands right of `{v:schneidet}`. The duvet: `bettdecke` prop dropped into the basket with a `paper` word "Wie fast jeden Samstag" on it. Lena climbs into the hedge (walk to x −6, `ghost` 0.6) and comes back with `sockealt` held up (`on: 'lena'`). The worm comma: `regenwurm` between basket and left post; Huber picks it up (`move` to her hand, then into the bed). |
| 4 Gartentor | Lena walks to the gate, `set { gate: 1 }` with `creak`; "Ja," and "Nein," as `paper` props outside the gate (x −7.3), the rest of her sentence on the line inside. |
| 5 sich | On the line: "der Bus" as a big `paper` prop (`s: 1.4`), "sich" a small `wood` peg prop slipping in front of it; then "der Bus" `morph` → "er" (`s: 0.8`), which moves next to the verb, and "sich" moves one place right. |
| 6 Vergleiche | Camera to the apple tree. `apfelkorb` next to Huber, `apfelkorbvoll` next to Lena. The long tablecloth: a long `paper` prop with the "als …" phrase hung on the line; `move { y: -0.35 }` sags it; it moves to `LINE.hook` behind the right post, and the line is tight again. |
| 7 Verb vorn | The basket prop `move`s aside (x −3.9); the `{v:…}` flag moves to the front of the line. Hens: three `huhn` props walk toward the gate. |
| 8 Fehler | "Morgen" and "ich" both drop into the basket, `morph` the basket to `waeschekorbkipp` with `slip`, then back. "gegessen" slides along the line to the right post (`click`). |
| 9 Eselsbrücke | Four pegs `click` in rhythm: `pop` a small `wood` prop at the basket, left post, middle, right post, one per word of "Eins – Verb – Mitte – Ende". |
| 10 Zusammenfassung | `set { eve: 1, wind: 0 }`; `kuchen` prop on the bench; Huber and Lena sit (`sit`). |
| 11 Bonus-Tipp | Lena on the bench with `handy` (`on: 'lena'`). Her email draft is the board: a `strip` whose `v` and `t` wagons light one after the other at the narrator's three questions. (No laptop: k87 owns that thing.) |
| 12 So übst du weiter | `set { wind: 1 }`; word props fly off the line (`move` with `arc`, then `pop`); Huber holds up the empty basket. |
| Mitspielen | `practiceStage.cast: ['huber', 'lena']`, basket at `BASKET`. Right: `click`, the line's words `glow` 1, a small `sonne` picture prop over the item. Wrong: `slip`, the line sags (`move` the item's word props down 0.25 m and back). p03 (act): rain with `rain { to: 1 }` and `dim 0.3`; right = Huber and Lena walk the sheets in; wrong = "wir" squeezes between comma and post, `waeschekorbkipp`, a `tropfen` prop on the line. p08 (act): right = Lena walks to the gate, `set { gate: 0 }`, the three `huhn` turn around; wrong = the hens walk out through the open gate. Finale: `set { eve: 1 }`, plum cake on the bench, `socke` back on the line. |

### 8.2 · k87 "Sturm am Bahnhof" (GPT 5.6 Tera, high): a small station at night

**New set `bahnhof`** (`grammatik/buehne/sets/bahnhof.js`, original design; world −9 … 12 m; only `image`, `states`,
`loop`, `fade`):

| Layer | Parallax | Content |
|---|---|---|
| `wall` | 0.93, extends up | the waiting room: grey-green tiled wall, a wooden bench along it (x −4 … −2), a coffee machine at x 6.6, a wall clock at x 0.9 (no hands needed), a timetable frame with no text |
| `outside` | 0.93 | through a big window (x −1.4 … 3.8, sill at 0.85 m, top at 2.45 m): night platform, two tracks with a switch at x 1.0 and a siding curving off to the right, two platform lamps, rain-dark sky |
| `outsideDay` (fade `morning`) | 0.93 | the same view at a clear dawn |
| `streaks` (loop 2 s, fade `storm`) | 0.93 | rain running down the window glass |
| `taxi` (fade `taxi`) | 0.93 | two headlights and a "taxi" roof light with no letters, at the window's lower left |
| `door` | 0.93 | states, 11 frames: the station door at x −5.8, 0 shut … 1 open (wind and rain beyond) |
| `board` | 0.93 | the departure board above the window at x 4.9: a dark panel with an amber frame, empty (its text is a word prop) |
| `floor` | 1.0, extends down | grey station tiles |
| `front` | 1.0 | a waste bin at the far left front, a pillar at the far right front |

- **Parts:** `door`, `storm`, `morning`, `taxi`.
- **Exports:** `SPOTS` (door, bench, window, board, coffee), `TRACK = { y: 0.98, d: -1.6, x0: -1.2, x1: 3.6, switchX: 1.0 }`
  (word wagons ride along it, seen through the window), `BOARD = { x: 4.9, y: 2.35, w: 1.5, d: -1.6 }`.

**New things:**
- `schirm`: a closed black umbrella, 0.9 m;
- `schirmkaputt`: the same umbrella, inside out;
- `aktentasche`: a brown briefcase;
- `laptop`: an open laptop, 0.35 m, screen with lines but no letters;
- `pappbecher`: a paper cup of tea with a lid;
- `stellwerk`: a small signal box with a lever, 0.7 m, standing on the track;
- `kupplung`: a coupling hook, 0.2 m, floating;
- `weiche`: a lever-operated track switch, 0.5 m.

**New picture:** `taxi`, a taxi at night with its lights on (still, no letters).

**Reuse:** pictures `zugausfall`, `sturm`, `fahrplan`, `email`, `tee`, `regennacht`, `bus`; things `handy`, `tasse`.

The "trains" (script: "every clause is a little train"):
- **In the picture:** word props `look: 'wood'` in a row on `TRACK` (one prop per word group, 0.06 m apart), moved
  together with `move`.
  - The conjugated verb is its prop written `{v:…}`; its tail light is `glow: 1` when it is last.
  - A connector of position 1 (deshalb, trotzdem, dann …) is `look: 'stone'` (the grey wagon).
  - aduso words are `kupplung` props between two trains, each with a small `paper` word above it.
  - weil, dass, ob … are the `stellwerk` with a `paper` word on it.
- **On the board:** the analysis is always a `strip` with role `c` at seat 0 for aduso, `x` + `v` for deshalb, and the
  `v` engine wagon at the end for weil.

| Section | Picture → implementation |
|---|---|
| 1 Sturm am Bahnhof | `set { storm: 1, door: 0, morning: 0, taxi: 0 }`, `dim 0.25`, `rain { to: 0.6 }`. Berger paces (`walk` between x −1 and 1.5) with `aktentasche` (`on: 'berger'`); Adler sits on the bench (`sit`) with `laptop` and `pappbecher` beside her. Departure board: `paper` prop "RE 14 – fällt aus" at `BOARD`. The three example sentences roll past the window as three trains (left to right, one per sentence, on the cue words of the following narrator line), each built as described above. |
| 2 weil, dass, ob | Camera on the window. `stellwerk` with "weil" at the start of a train; on the cue the `{v:stürmt}` wagon `move`s with `arc` (shunted) to the end of its train and gets `glow: 1`. Berger stares at `handy`, `face: sad`. Two `wood` wagons "verschieben" "können" stand at the end; `{v:habe}` arrives and stops in front of them (`click`). |
| 3 deshalb, trotzdem | `set { door: 1 }` with `creak`; `schirm` → `schirmkaputt` (`prop` swap) on Berger's line, `set { door: 0 }`. A `stone` wagon "Deshalb" rolls to the front; "ich" moves behind `{v:nehme}`. Berger takes the umbrella again, `set { door: 1 }`. Train "Er · {v:nimmt} · es · trotzdem": "trotzdem" bumps (`move` back 0.1 m, `slip`) and couples on behind "es". |
| 4 aduso | Five `kupplung` props in a row between two trains, labels aber · denn · und · sondern · oder (`pop` in one by one on their words). The split screen is a board with two `strip`s (top weil, bottom denn), not two pictures. |
| 5 Doppeltes darf weg | Adler types (`trig: think`); her sentence is a train; the second "ich" and "habe" uncouple and `move` along the siding (`arc` to TRACK.x1 + 1, `alpha: 0`). |
| 6 Fehler | Berger at the door with the umbrella. "ich" pushes between comma and verb, `{v:…}` blows (`sfx: 'tick'`, `glow`) and moves to the front. |
| 7 Eselsbrücke | In the picture: a `kupplung`, a `stone` wagon and a `{v:…}` wagon with `glow: 1` in a row on `TRACK`, each `pop`ping in on its word. The board: the script's `[Tafel]` note as `chips` (boards cannot show things, only pictures and text). |
| 8 Zusammenfassung | `set { storm: 0, taxi: 1 }`, `rain { to: 0 }`, `dim 0`; the `taxi` picture bubble; Berger hands the umbrella back (`move` the prop to Adler). |
| 9 Bonus-Tipp | Berger walks to the door (`set { door: 1 }`); Adler calls after him (`trig: wave`). |
| 10 So übst du weiter | `set { morning: 1, storm: 0, taxi: 0, door: 0 }`; the board prop `morph`s to "RE 14 – pünktlich"; three empty trains wait on the track, each a row of three `slot` props (empty glowing frames, `w: 0.35`). |
| Mitspielen | `practiceStage.cast: ['adler', 'berger']`, `set { morning: 1 }`. Berger takes part "on a video call": a `laptop` prop on the bench and Berger standing at the far right (x 3.0); no new vocabulary for video. Each item: a train waits at the `weiche` prop. Right: `click`, the train `move`s off to the right with `glow`. Wrong: `slip`, the wagons jolt (`move` 0.08 m and back). p05 (act): right = the `stone` "deshalb" leads, `{v:fährt}` follows; wrong = "kein Zug" pushes in front of the verb and the train stops at the `weiche` (`slip`). Finale: a long train of `slot` props leaves to the right; Adler gets on (walks out right); Berger `trig: cheer`. |

### 8.3 · k88 "Der Leihladen" (GPT 6.1 Tera, high): Anton's workshop

**Set `werkstatt` (existing)**. Its parts are `win` (window open, Frau Huber waves through it), `sign` (`signs: { verliehen: 'Alles verliehen!' }` in the finale), `signPic`, `signGlow`, `sweep`. `cases: true`: the strip and every word prop with `{d:}` / `{a:}` / `{n:}` are coloured by case.

**New things:**
- `theke`: a long wooden counter, 3.0 m × 1.0 m, with a metal rail along the front of its top. Write its rail height
  (1.02 m) in a comment next to the drawing. In the film it stands at x 0, d −0.2, and the word blocks lie at y 1.06.
- `magnet`: a red horseshoe magnet, 0.25 m, lying on the rail's left end;
- `leihregal`: an open wooden shelf, 2.0 × 1.9 m, empty;
- `leiter`: a wooden step ladder, 1.6 m;
- `rasenmaeher`: a push lawnmower, 0.9 m;
- `schutzbrille`: safety goggles, 0.18 m;
- `wasserkocher`: an electric kettle, 0.25 m.

**New picture:** `pflaster`, a thumb with a big plaster (still).

**Reuse:** things `bohrer`, `zelt`, `geschenk`, `kuchen`, `tasse`, `paket`; pictures `paket`, `kuchen`, `schluessel`, `post`,
`fenster`; cast `max` (Opa's grandson: appears, never speaks), `huber` (window), neighbours `lena`, `berger`, `adler`
(Mitspielen queue).

The visual code (script: the middle field is a metal rail; the verb is a magnet; nouns are heavy wooden blocks; pronouns
light iron blocks that snap to the magnet):
- the rail is the top of `theke`;
- the verb is a word prop `{v:leiht}` lying on the `magnet` at the rail's left end;
- nouns are `look: 'wood'` props written with their case (`{d:dem Enkel}`, `{a:die Bohrmaschine}`), moving slowly
  (`dur` 1.2 s);
- pronouns are `look: 'stone'` props (`{a:sie}`, `{d:ihm}`), moving fast (`dur` 0.35 s) with `click` when they reach
  the magnet;
- a noun turning into a pronoun is `morph` (`fx: 'shave'`) plus a fast `move` to the magnet.

| Section | Picture → implementation |
|---|---|
| 1 Der Leihladen | `theke` at x 0, `leihregal` behind it at x 2.2 with `bohrer`, `leiter`, `zelt`, `rasenmaeher` props on and beside it; Anton behind the counter (x 0.4, d −0.6), Opa comes in from the door side (`walk` from x −4 to −1.4, `sfx: 'tick'` for the bell), cap in hand: `trig: wave`. Opa's sentence lies on the rail as `wood` blocks; on Anton's answer the two blocks `morph` to `stone` "sie" and "ihm" and snap to the magnet (`click`, `click`). |
| 2 Zwei Nomen | Anton puts `bohrer` on the counter (`move` from the shelf). Rail: "Anton · {v:leiht} · {d:dem Enkel} · {a:die Bohrmaschine}". "Little Max" on the "dem Enkel" block: a figure cannot sit on a block, so Max himself stands in front of the counter (`place` max at x −0.9, `show`), the picture dims slightly (`dim 0.2`, back to 0 at the end of the line), and with the `[Bild]` note's handing over (cue it to the word of the next line that names the drill) the drill moves into his hands (`move` `bohrer`, then `prop { on: 'max' }`). |
| 3 Pronomen gewinnt | "{d:dem Enkel}" `morph` → "{d:ihm}" (`stone`), fast `move` to the magnet; "{a:die Bohrmaschine}" stays. |
| 4 Zwei Pronomen | `schutzbrille` on top of `bohrer`. Then both blocks `morph` to `stone`, race to the magnet: "{a:sie}" first, "{d:ihm}" right behind (two `move`s, the second 0.15 s later). |
| 5 Pronomen nach links | A longer rail sentence; "Am Montag" (`wood`) tries to slide between magnet and pronouns, bumps (`slip`), moves to the front. Opa holds up his thumb: `pic: 'pflaster'` bubble; Anton `face: surprised` and moves the drill 0.4 m away from Opa. |
| 6 Mehr im Satz | The rail grows: `wood` "morgen" and "im Hof" props slide in around the two objects, which stay side by side. "einen" and "welche" as `wood` props slide in calmly behind "{d:dir}". |
| 7 Fehler | `set { win: 1 }`, Huber at the window (`place` huber x −2.6, d −1.4), `trig: wave`, `point` at the lawnmower. "{d:ihr}" and "{a:ihn}" snap in the wrong order, `slip`, then swap (`move` both, `click`). |
| 8 Eselsbrücke | Letters "A", "B", "C", "D" as `paper` props floating over the counter, "A" and "D" `glow`; the two `stone` blocks line up under them; then a small person (Max) steps in front of the `geschenk` prop. |
| 9 Zusammenfassung | Calm: Anton and Opa at the counter, everything in place. |
| 10 Bonus-Tipp | Max comes in (`walk`), takes the drill (`move` `bohrer` `on: 'max'`), Opa holds `leiter` (`on: 'opa'`), Anton `trig: point` at Max, `face: smile`. |
| 11 So übst du weiter | The door bell again and again (`sfx: 'tick'` × 3); Lena, Berger and Adler come in and queue (`place` from the left, `walk`). |
| Mitspielen | `practiceStage.cast: ['anton', 'opa', 'lena', 'berger', 'adler', 'huber']` (only those in your items; keep the page's cast equal). Each item: the words lie on the rail. Right: the `stone` blocks snap in the right order (`click`, `click`), Anton hands the item over the counter (`move` the item's thing to the asker). Wrong: `slip` (the magnet buzzes), the blocks fall off the rail (`move y −0.3`, `alpha 0.5`), then reset. p04 (act; Frau Huber's ladder): right = "{a:sie}" then "{d:ihr}" snap on, `leiter` moves to Huber; wrong = "{d:ihr}" first, `slip`, they swap. Finale: the shelf props `pop` away one by one (all lent), `set { sign: 'verliehen', signGlow: 1 }`, `wasserkocher` on the counter, `tasse` moves to Opa. |

## 9 · Checks (all must pass before you report)

Run each check for both versions (`k8N-long` and `k8N-en-long`).

1. **Script fidelity**: a small script compares every line of `lines.json` with the script, by id: same ids, same
   speakers, same text (marks included), same gloss.
   - German: every `^[a-z]\d\d[a-z]? NAME: ` line and every `→ rNN NAME:` reaction of `de/k8N.md`.
   - English: the same from `en/k8N.md`.

   Result: **0 missing, 0 extra (except `i01`, `ok1`–`ok3`, `fin`), 0 changed.** Paste the numbers into the report.
2. **Format**: `npm run check` passes (it runs `tests/scene-format.test.cjs`, which reads your `lines.json`). Zero
   problems for your two scenes.
3. **Acts**: German and English have the same number of acts (= the script's sections), the same act names (in each
   version's language) and identical beats apart from line ids and cue words. Print `acts.length` and each act's
   number of beats for both.
4. **Every cue word is said**: for every board item (`chips`, `rows`, `steps`, `morph`, `cards`) and every `cues` pair,
   the word is in its line's text, marks removed. 0 misses, both versions.
5. **Phone fit and faces**, under the Chrome lock:
   - `node tools/scene-frames.cjs "http://127.0.0.1:8798/grammatik/<folder>/index.html?local" .local/scenes/k8N-long/frames-phone --phone 320x640`
   - the same with `--phone 390x844`;
   - the same with `--size 844x390` (a phone sideways);
   - the same with `--size 1280x800`;
   - and all four with `&lang=en` into the `k8N-en-long` folder.

   Every run's "edge findings" line must say **0**. Open the frames and check by eye that no board covers a speaking
   face and nobody stands outside the picture on 320 px.
6. **Practice**: play all ten items in both languages in the browser.
   - **Right answer:** the item plays its reaction.
   - **Wrong answer:** answers are locked until the reaction ends. A choice's last wrong pick is staged before "Richtig
     ist …". All labels are in the version's language.
   - No errors in the console (`read_console_messages` or the browser's console).
7. **Sound**: every line has a recording (`lines.json` → `audio` on every line, except lines with no letters). Listen as
   section 7 says.
8. **No leftovers**: no file of yours outside the folders of section 3. `git status` shows only your page folder, your
   set file and your additions to the shared files.

## 10 · Report (your last message)

1. What you built: files, new set (k86/k87), new things and pictures, by name.
2. The numbers of checks 1–5, for both versions.
3. Every place where you simplified a `[Bild]` note, and why (one line each).
4. Anything in the scripts that looked wrong to you. **Do not fix the script**; list it with its line id.
5. Your edits to shared files (file, what you added).
6. Five frame images to look at first: the opening, a board on a phone, an animation-only moment, a practice item,
   the finale.

## 11 · After you (the Claude Code session does this, not you)

The Claude Code session then:
- reviews the three reports and the films;
- bakes everything once;
- runs `tools/version-assets.cjs` and `npm run check`;
- packs and uploads the audio as chapters 86, 87 and 88 (`tools/scene-audio.cjs pack k8N-long k8N-en-long`, then
  `upload-film-audio.cjs --remote --only 8N`);
- adds the three films to `WERKSTATT` in `grammatik/grammatik.js` and the scenes to the Worker's feedback list;
- maps `SceneKind` 86, 87 and 88 in the iOS app (with the new sets' fallback colours);
- releases, then checks on the live site and the iPhone.

If your film needs anything from this list, say so in your report instead of doing it.
