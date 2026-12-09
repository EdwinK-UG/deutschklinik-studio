# B2–C1 grammar films: the script guide

Private (lesson content). Every writer and reviewer reads this whole file first. It collects everything the owner has
asked for since the first pilots (Kap 18 Modalverben = id 5, Kap 13 Akkusativ = id 17), so the new films feel like the
latest ones, only for B2 and C1.

## What we are making
One **long film (about 7 minutes)** per teaching chapter: 66 B2 chapters and 48 C1 chapters (ids in `INDEX.md`). There is
no short version any more. Four versions per chapter, each **written for its language, not translated**:

| version | narrator explains in | German examples | file |
|---|---|---|---|
| de | German | German | `de/k<id>.md` |
| en | English | German, marked `{de:…}` | `en/k<id>.md` |
| fr | French | German, marked `{de:…}` | `fr/k<id>.md` |
| sw | Kenyan Swahili | German, marked `{de:…}` (spoken by a native German voice) | `sw/k<id>.md` |

Write German first. The other languages are written from the **lesson** and the German film's plan (acts, examples,
pictures, practice), in their own natural words — not sentence by sentence from the German narration.

## Read before you write a chapter
1. The lesson: `.local/grammar-b2c1/chapters/k<id>.json` — `title`, `kicker`, `intro`, `understand` (the explanation
   blocks: grids, cards, notes, merk), `examples`, `exercises` (with their items), `speak`. **The film teaches exactly
   what this page teaches**: every rule, form and exception the page explains, in the page's order or a better one for a
   film. Do not add rules the page doesn't have; do not contradict it (course decisions: e.g. only *deren*, never
   *derer*, as relative pronoun). Reuse the page's own examples where they fit; new examples must be correct, natural
   and in the course's level. Never copy wording from any textbook.
2. The two pilot films for tone and structure:
   - German: `.local/scenes/k05-long/script.mjs` (Modalverben) and `.local/scenes/k17-long/script.mjs`.
   - English / French / Swahili: `.local/scenes/k05-en-long/`, `.local/scenes/lang/texts_k05.py`, `texts_k17.py`.
   B2–C1 is more advanced, but the voice is the same: a calm, friendly teacher.
3. Interface names (exact, per language): `js/lesson-help.js` (the `UI` tables: Verstehen, Beispiele, Üben, Prüfen,
   Lösung zeigen, Neu, Im Spiel üben …) and `grammatik/buehne/stage.js` (`UI.play`: Mitspielen / Play along / Jouer /
   Cheza pamoja).

## The voice (the owner's words: "casual, calm, natural, yet professional — not robotic, not too official")
- Talk like a good teacher sitting with one learner: warm, relaxed, clear. Calm, never hyped.
- Short sentences, one idea each (German narration: mostly under 20 words). Plain words. A grammar term appears only
  after the idea is clear, and is explained in everyday words the first time ("Das nennt man …").
- Speak to the learner: German **du**, French **tu**, English *you*, Swahili *wewe*.
- **Easy to follow is more important than complete.** A B2 or C1 learner must understand the German narration on first
  listening. A C1 topic is explained in B1-level German; only the examples show C1 German.
- No officialese ("Im Folgenden werden wir …", "Gemäß der Regel …", "Lektion 97 behandelt …"), no robotic lists read
  out ("Erstens, zweitens, drittens" only once, in the summary), no exclamation marks in every line, no "Super!",
  no "Herzlich willkommen zu Kapitel …" — no chapter numbers at all (the site shows other numbers than the ids).
- Vary sentence openings. Read every line aloud in your head: if it sounds like a form or a textbook, rewrite it.
- Little touches of humour are welcome when they come from the story, never forced.

## The structure of every film (about 7 minutes)
Target length: German narration + character lines **900–1,150 spoken words** (about 6,000–7,500 characters).
English, French and Swahili: the same length in time (they may need a few more words).

1. **Einstieg / Opening (≈ 45 s).** A short story from daily or working life, acted by the cast, in which the
   grammar shows up naturally. Then: today's topic in one sentence, why it matters in real life (where you meet it:
   at work, in the news, in emails, in conversation), and **a question that makes the learner think** before the
   explanation ("Warum sagt sie *hätte* und nicht *hat*?").
2. **The rule in steps (≈ 4 min).** 3–5 steps. Each step: the idea in plain words → a board that shows it, synced to the
   narration → 3–5 examples, acted by the characters or shown with pictures, every example's meaning visible on
   screen. Go to the depth of the page: forms, word order, exceptions, the contrasts the page makes.
3. **Tipps & typische Fehler (≈ 45 s).** The mistakes learners really make with this structure (take them from the
   page's notes and exercises), shown as a character's slip that the narrator gently fixes.
4. **Eselsbrücke / memory aid (≈ 20 s).** At least one real way to remember it: a picture, a rhythm, a short rule,
   a contrast pair. Say it so it sticks.
5. **Zusammenfassung (≈ 30 s).** A summary board: the 3–4 things to keep.
6. **Bonus-Tipp (≈ 20 s), only when a real one exists:** something useful beyond the core (a register difference,
   a false friend, a set phrase, how it sounds in speech vs. writing). Never invent one to fill the slot.
7. **Wie du weiterübst / pointers to the app (≈ 20 s).** Name only features every platform has, with their exact
   names:
   - **Mitspielen** right after the film (the interactive part);
   - in the chapter, **Üben**: the exercises, **Prüfen**, **Lösung zeigen**, and **Neu**, which resets an exercise so you can try it again (B2–C1 exercises have no generator: Neu does NOT bring new sentences);
   - **Im Spiel üben** (Allein spielen / Live mit Gruppe);
   - the dictionary: tap a word, **Als Karte lernen** (flashcards) and word lists;
   - **Mein Fortschritt** (progress);
   - the chapter's own **Sprechen** section (say the examples aloud) — this is part of every chapter page.
   Never the speaking trainer "Mit Liv sprechen" (code holders only). Point to one or two that fit this chapter best, naturally, as a
   teacher would ("Bei Üben findest du … Mit Neu setzt du eine Übung zurück und versuchst es noch einmal."), not as an ad.
8. Close with an invitation to **Mitspielen**.

## Make it illustrative (the owner: "use the freedom of animation — realities a teacher in a class can't create")
Every explanation has something to SEE, synced to the words. Plan it in `[Bild: …]` lines. Think like an animator:
- **Magic and transformations:** a wand that turns an action into a noun (Nominalstil); a wish that appears in a
  bubble and dissolves when reality returns (Konjunktiv II); a sentence that rearranges itself like furniture.
- **Time:** rewind and fast-forward; a timeline the camera travels along; a ghost of the past next to the present;
  a "nearly happened" event frozen in mid-air and rolled back (Beinahe-Ereignisse).
- **X-ray and machinery:** look inside a sentence — fields light up (Vorfeld, Mittelfeld, Nachfeld), the verb parts
  lock like a clamp, endings click into place like puzzle pieces, the doer fades out in the passive.
- **Scale and space:** objects move *into* / sit *in* a box (wo/wohin), arrows and paths for prepositions.
- **Characters act** the examples (writes, bakes, drives, argues); objects behave (a letter that gets written by an
  invisible hand = Passiv).
Rules the owner set (keep them): every example shows its meaning on screen (a bubble with a picture or icon);
every narrator explanation has a **board** in the picture synced to the voice — never subtitles alone; boards are BIG
and placed where they don't cover the characters; **no camera zoom on speakers and no round face/portrait windows**
(a soft spotlight on the speaker is fine); gestures only with a reason.

## Cast and places
Adults fit B2–C1 best: **Lena** (young professional), **Frau Huber** (older, warm, practical), **Herr Berger**
(office type, formal), **Frau Adler** (journalist/teacher type), **Meister Anton** (craftsman, workshop),
**Opa Sepp** (grandfather, stories from the past). The children (Liv, Max, Mia, Finn) only where a family scene needs
them. One to three characters per film is enough. The narrator has no figure.
Places available now: Antons **Werkstatt** and the **Dorf** (village meadow). You may plan a new place when the topic
needs one (office, kitchen, train station, newsroom, a magician's studio, a time machine…); describe it in one line
in the film's header — the animation team draws it.

## Mitspielen (the interactive part) — fun AND it must reinforce the lesson
6–10 items that practise exactly what the film taught, in a little game that continues the film's story (the
characters ask, react, celebrate). Kinds the players support:
- `order` — build the sentence from tiles (word order, clamps, fields);
- `choice` — pick the right form (2–4 options, wrong ones = the real typical mistakes);
- `type` — type a form or a short sentence (accept the natural variants; say which);
- `act` — the learner's answer is acted out on stage (e.g. the wrong preposition puts the cup *on* the box instead of
  *in* it, then the right one fixes it).
For every item: the prompt, the correct answer(s), and a **reaction on a wrong answer that explains why** (one line,
in the version's language, spoken by a character or the narrator). Build up from easy to harder; the last 1–2 items
combine steps. Make wrong answers visible and funny where the topic allows (the act kind), never mocking.

## Text marks (inside lines)
`{v:…}` the conjugated verb · `{t:…}` the verb part at the end (infinitive, participle, prefix) · `{e:…}` an important
small part (ending, vowel, umlaut) · `{n:…} {a:…} {d:…} {g:…}` the four cases · `{de:…}` German inside an
English/French/Swahili line. In en/fr/sw versions, **German comes as phrases of two words or more** (`{de:ich hätte}`,
not a lone `{de:hätte}`), so the German voice can say it naturally; a single German word may stay plain if it reads
naturally (e.g. *Konjunktiv*).

## File format (one Markdown file per chapter and language)
```
# <title of the lesson> — <B2|C1> · id <id> · <de|en|fr|sw>
Ort: <place(s)> · Figuren: <names> · Dauer: ~7 min · Wörter: <count of spoken words>
Kern: <the 3–4 points the film teaches, one line each>

## 1 · <act name>
[Bild: what we see; how it moves; what the board shows]
e01 ERZÄHLER: Line text with {v:marks} …
l01 LENA: Ich {v:hätte} gern mehr Zeit.
[Tafel: the board's content, step by step, and the word in the narration that triggers each step]
…
## 2 · …
…
## Mitspielen
p01 (order) Prompt … → Antwort: … | falsch → r01 HUBER: reaction line explaining why
p02 (choice: A / B / C) … → Antwort: B | falsch → r02 ERZÄHLER: …
…
```
Line ids: `e..` narrator, two letters + number for characters (`l01` Lena, `h01` Frau Huber, `b01` Herr Berger,
`d01` Frau Adler, `a01` Anton, `o01` Opa), `p..` practice items, `r..` reactions. Speaker names in capitals. Keep the
same ids across the four languages for the same moment where possible (the animation is shared; only the words change).
The `[Bild:]` and `[Tafel:]` lines are written in English in every version (they are for the animators).

## Review (every chapter gets an independent reviewer)
The reviewer checks, writes `review/<lang>/k<id>.md`, and fixes the script directly where the fix is clear:
1. **Correct:** every rule, form and example is right and agrees with the lesson page; nothing the page teaches is
   missing; nothing contradicts it.
2. **Understandable:** a B2 learner gets the German narration on first listening; en/fr/sw read as natural, calm
   native speech (not translated-sounding); every grammar term explained.
3. **Tone:** casual, calm, warm, professional; no officialese, no robotic lists.
4. **Structure:** opening with story, why it matters and a question; steps with examples; tips & mistakes; memory aid;
   summary; real bonus tip or none; app pointers with exact names; invitation to Mitspielen.
5. **Illustrative:** every explanation has a picture/board; at least one idea that only animation can do.
6. **Mitspielen:** practises the film's content, fun, reactions explain why.
7. **Length:** 900–1,150 spoken words (German); other languages similar in time.
8. **Marks** correct; `{de:}` runs of two words or more.

## Working notes for agents
- Scratch files: give them a name unique to you (e.g. `wr-<your chapter ids>-count.mjs`); several writers share the
  scratch folder.
- Speaker names in capitals may be short: ERZÄHLER, LENA, HUBER, BERGER, ADLER, ANTON, OPA, LIV …

## Lessons from the pilot reviews (apply to every film)
- **Use the page's own terms** where its exercises ask for them (e.g. "Abgeschlossenheit in der Zukunft"): if a
  Mitspielen item or a chapter exercise expects a term, the film must have said it, in plain words first.
- **Grammar words that mean something else:** *Zeitwort* = verb (say "Wörter für die Zeit"); check every term.
- **Heard, not read:** avoid lines that mis-parse when spoken ("fällt sich weg" → "fällt das Wort sich weg"); say "ge"
  as a syllable, not spelled.
- **Count consistently:** if you number steps (Schritt eins, zwei …), number all of them. Never say how many exercises
  the page has (it can change).
- **Every explanation has a board** — check each narrator line that explains something.
- **Pairs and contrasts exactly as on the page** (e.g. *nicht → kaum*, not *gering*).
- **Mitspielen:** every accepted answer correct, every correct natural variant accepted, every prompt consistent with
  its answer (same place words, same subject); reactions use the page's rule, word for word where possible.
- **One meaning per line:** when a word works differently in two parts of the film (werden = Vermutung here,
  Zukunft there), say so at the second place so learners don't generalise.
- Avoid repeating the same example phrase three times; vary.
- **Mitspielen prompts must pin down the form** when several forms are correct German: name the tense/mood
  ("im Passiv Perfekt", "im Futur I", "in indirekter Rede"), or use words like "gerade" that rule the others out.
  A wrong option must really be wrong (e.g. a state passive *ist geprüft* is correct German — not a wrong option).
- **Typical mistakes can come from the exercises** (what the items test), not only from the explanation blocks.
- **en/fr/sw formats (as the French pilots set them):** character lines keep their German text followed by
  ` ‖ fr: …` / ` ‖ en: …` / ` ‖ sw: …` (the subtitle); markers in Mitspielen (`Antwort`, `falsch`, `richtig`,
  `auch richtig`) and the header labels stay German so the tools read every version the same way. Mitspielen reactions in
  en/fr/sw: the character says a short German line with its subtitle (`r01 OPA: Hm, fast. ‖ en: Hm, almost.`), and the
  explanation follows as a narrator line in the version's language (`r01b ERZÄHLER: …`), so character voices only ever
  speak German.
- **Button names on B2–C1 pages are always German** (the explanation-language switch covers only A1–B1, so a B2–C1
  chapter shows Verstehen, Beispiele, Üben, Prüfen, Lösung zeigen, Neu, Sprechen, Im Spiel üben). In en/fr/sw films name
  them exactly as on screen, each with a short explanation in the version's language ("tap **Neu** — that's *new* —
  to clear an exercise and try again"). The film's own button is translated by the player (Play along / Jouer / Cheza pamoja), and the
  dictionary/flashcard button shows "Study as a card" or "Als Karte lernen" depending on the site language.
- **Button names in en/fr/sw** are marked as German even when they are one word (`{de:Üben}`, `{de:Neu}`,
  `{de:Prüfen}`, `{de:Sprechen}`), so the German voice says them — the two-word rule doesn't apply to button names.
- **No hyphens in spoken lines:** say "die Endung bar", "die Vorsilbe ge" — never "-bar", "ge-", "-en" in narration or
  character lines (a voice may read the hyphen as "minus"). Hyphens stay on boards only.
- **Line-id letters:** e narrator · l Lena · h Huber · b Berger · d Adler · a Anton · o Opa · **lv Liv** · mx Max ·
  mi Mia · fi Finn · p practice · r reaction (+ b for the narrator's explanation in en/fr/sw).
- **What the app really does:** "Als Karte lernen" adds the WORD as a flashcard (not the example sentence); never
  promise more than the feature does. If unsure what a button does, check index.html / grammatik.js.
- **Which short German reaction line (en/fr/sw):** take the FIRST SENTENCE of the German film's reaction for that id
  (`de/k<id>.md`, same rNN), unchanged, when the German reaction is spoken by a character. Only if that first sentence
  is long (> 8 words) or doesn't work alone, shorten it to a natural short German line — and then write that choice into
  `review/REACTIONS-<id>.md` so the other languages use the identical line. If the German reaction is the narrator's,
  the en/fr/sw reaction is a single narrator line in the version's language.
- Te-ka-mo-lo is spoken "te ka mo lo"; boards keep the hyphens.
- **Hyphenated compound words are fine to speak** (W-Frage, E-Mails, wenn-Satz, ich-Form) — the no-hyphen rule is only
  for loose endings and prefixes ("-bar", "ge-").
- **App pointers name the kind of exercise, not its content** ("Übungen, in denen du Meldungen umformst" — not
  "die Übung mit der Sängerin und dem Mietauto"), so the line stays right when the exercises change.

### Voices: single German words in English narration (settled 2026-11-26)
The English narrator is a German Azure voice (de-DE-KatjaNeural, "a German teaching German"; .local/scenes/voices.json
`narrator`). A single German word in plain English narration (worden, zu, über, nicht, hätte, Dativ …) is therefore
read correctly in German; it does not need a {de:} run and is not a TTS risk. Still use {de:} for phrases of two words
or more (they get the German-language tag) and for button names. The opposite risk is the one to check: English words
that a German voice may read the German way (e.g. "die" as English verb, "also", "will", "Rat", "Gift") — avoid such
words where a German reading changes the meaning. The French narrator is also German (Florian Multilingual, tagged).
- Spelling: write **tekamolo** as one word in every language (a German voice reads it naturally).
- Case names in English narration: use the German terms the pages use (Nominativ, Akkusativ, Dativ, Genitiv), not
  "accusative/dative". Characters are named as in German (Opa, Frau Huber), also in English subtitles.
