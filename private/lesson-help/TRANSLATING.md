# Translating the A1–B1 grammar explanations

Deutschklinik teaches German grammar. Learners from A1 (beginners) to B1 can now choose to read the **explanations and
exercise instructions** in English, French or Kenyan Swahili. The German examples, the exercises themselves and the
answers stay German: they are what is being learned. Your job is to translate the explanation texts of some chapters
into one language, accurately and naturally, without touching any German that is being taught.

## Your input and output

- Input: `.local/lesson-help/source/k<n>.json`: `{ n, level, title, strings: [...] }`. Each string is one text exactly
  as the page shows it (a title, an explanation, a table cell, an exercise title or instruction), in reading order.
- Output: `.local/lesson-help/<lang>/k<n>.json` (`<lang>` is `en`, `fr` or `sw`):

  ```json
  { "n": 5, "lang": "en", "map": { "<German string, copied exactly>": "<translation>" } }
  ```

- **Keys are copied character for character** from `strings` (same spaces, dashes, quotes, markup). A key that does not
  match exactly is ignored by the page. Write the file with a script (e.g. Python `json.dump(..., ensure_ascii=False,
  indent=1)`) so keys stay exact; never retype a key by hand.
- **Leave out every string that must stay German**, i.e. do not put it in the map. The page then shows the German.
  These are: German words, forms and example sentences being taught (`kann`, `müsst`, `er · sie · es · man`,
  `der Fußballschuh`, `Ich {v:kann} heute nicht {t:kommen}.`), lists of German words, and table cells that are German
  forms. When in doubt whether a short cell is a label (translate) or a German form (keep), look at the neighbouring
  strings: column and row headings like `Bedeutung`, `Beispiel`, `Situation`, `Fähigkeit` are labels.
- Run the checker after each chapter and fix every error:
  `node tools/lesson-help/check.cjs <lang> <n>` (no number: all chapters of that language that exist).

## What must stay exactly as it is

1. **Markup.** `{n:…}`, `{d:…}`, `{a:…}`, `{e:…}`, `{v:…}`, `{t:…}` mark German words in colour (case, ending, verb).
   Copy every such token **unchanged, including the German inside**, and keep each one where it belongs in your
   sentence. The checker requires exactly the same tokens.
2. **HTML tags** (`<b>…</b>`, `<i>`, `<br>`): keep the same tags. If a tag marks part of a German word (`k<b>a</b>nn`),
   copy that word unchanged. If it marks an explanation word (`im <b>Singular</b>`), translate the word inside.
3. **German examples inside explanations**: every German word, phrase or sentence that illustrates the grammar stays
   German, character for character, also when it is not marked: `Ich stehe früh auf. → Ich muss früh aufstehen.`
   Words in German quotation marks „…“ are almost always German examples: keep them, and you may keep the „…“.
4. **German grammar terms** that the course uses as names: Nominativ, Akkusativ, Dativ, Genitiv, Präsens, Präteritum,
   Perfekt, Plusquamperfekt, Futur, Konjunktiv II, Partizip II, Infinitiv, Imperativ, Passiv, Satzklammer, Position 1 /
   Position 2, Hauptsatz, Nebensatz, Mittelfeld, Personalform, Modalverb, Hilfsverb, Relativpronomen, Konnektor.
   Learners see these words in every exercise and table, so they must recognise them. Write the term in German and,
   the first time in a text where it helps, give your language's word once in brackets, e.g. English
   "the Dativ (dative)", French « le Dativ (datif) », Swahili "Dativ (kesi ya dativi)". Do not invent new German.
   Everyday words like Verb, Nomen, Artikel, Adjektiv, Subjekt, Objekt, Singular, Plural, Endung, Vokal may be
   translated normally (verb, noun, article …).
5. **Numbers, chapter references, arrows and symbols**: `Kapitel 6 und 7` → "chapters 6 and 7"; keep →, =, +, …, –,
   ·, /, (…).
6. Names of people and places (Amara, Kato, Wanjiru, Kofi …) stay.

## How to translate

- Translate the **meaning** for a learner, not word by word. The tone is a friendly teacher speaking to one learner:
  English "you"; French « tu » (the German uses du); Swahili addresses one learner (wewe) in clear, natural Kenyan
  Swahili, the kind a good teacher in Nairobi would write, not stiff textbook or Tanzanian bureaucratic style.
- Keep it as short and clear as the German. Do not add explanations, do not leave out conditions or exceptions.
  Accuracy of the grammar statement is the first priority: a rule that becomes wrong or vague in translation is the
  worst possible error.
- Instructions (`Ergänze …`, `Wähle …`, `Ordne …`, `Schreib …`) are commands to the learner: translate them as clear
  commands ("Complete …", « Complète … », "Jaza …").
- Exercise titles often mix a topic with German words: `In der WG: möchten, können, müssen` → "In the shared flat:
  möchten, können, müssen".
- Explanations sometimes describe German spelling or sounds (`ss`, `ß`, umlaut, `-chen`): keep the German letters.
- Where the German explains a meaning by giving an English-like gloss, translate the gloss.
- Use the same words for the same terms throughout your chapters (and across chapters: see the glossary below).

## Glossary (fixed choices; use these)

| German | English | French | Swahili (Kenya) |
|---|---|---|---|
| Verb | verb | verbe | kitenzi |
| Modalverb | Modalverb (modal verb) | Modalverb (verbe de modalité) | Modalverb (kitenzi saidizi) |
| Nomen | noun | nom | nomino |
| Artikel | article | article | kibainishi (Artikel) |
| Pronomen | pronoun | pronom | kiwakilishi |
| Adjektiv | adjective | adjectif | kivumishi |
| Präposition | preposition | préposition | kihusishi |
| Konjunktion | conjunction | conjonction | kiunganishi |
| Subjekt | subject | sujet | kiima |
| Objekt | object | complément (d'objet) | yambwa |
| Singular / Plural | singular / plural | singulier / pluriel | umoja / wingi |
| Endung | ending | terminaison | kiishio |
| Vokal | vowel | voyelle | irabu |
| Silbe | syllable | syllabe | silabi |
| Satz | sentence | phrase | sentensi |
| Frage | question | question | swali |
| trennbares Verb | separable verb | verbe séparable | kitenzi kinachotengana |
| Fall (Kasus) | case | cas | kesi |
| maskulin / feminin / neutral | masculine / feminine / neuter | masculin / féminin / neutre | kiume / kike / kati (wala kiume wala kike) |
| Position 2 | position 2 | position 2 | nafasi ya pili |
| Ende | end | fin | mwisho |

The Swahili and French film narrations of chapters 5 and 17 already use this terminology; for more context you may read
`.local/scenes/lang/texts_k05.py` and `texts_k17.py`.

## When you finish

Report: which chapters you did, how many strings you translated and kept German per chapter, and any string where you
were unsure (quote the German key and your choice). Do not edit anything outside `.local/lesson-help/<lang>/`.
