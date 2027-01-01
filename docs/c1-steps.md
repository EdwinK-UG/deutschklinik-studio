# The guided C1 lesson

`#/g/<chapter>/learn` shows a C1 chapter in the rhythm of A1. Every section of the film is one concept, and every concept
has small steps: **watch** the clip → **remember** the rule with sentences to hear → **say** a sentence → **your turn**
(one question) → the film's own **exercises** → the chapter's graded exercises. "Further practice" collects what is left
over. The full film and the full chapter stay at `#/g/<chapter>`.

| File (`grammatik/c1/`) | What is in it |
|---|---|
| `concepts.js` | per chapter: `[title, question with [right/other], graded exercises, hint after a wrong answer, rule]` |
| `steps.js` | per chapter: which of the film's ten exercises belong to which concept (`r`), the example sentences (`e`) and the sentence to repeat (`s`), only as line names and times |
| `rounds.js` | reads the film's exercises, whatever kind of film they come from, and checks an answer |
| `film.js` | the film's frame: one player for the whole chapter; for the character scenes it also finds the picture of a sentence |
| `guide.js`, `guide.css` | the lesson page: steps, navigation, list of sections, Liv |
| `board.js` | how a sentence is set on the chalkboard |

**The sentences are private.** They come with the chapter's film when somebody opens it. This folder only points to them,
so never copy a sentence or an exercise of a film into these files or into a test.

## Changing something

- **A title, question, hint or rule:** change it in `concepts.js`. In a question the right answer stands first; the page
  mixes the order. The rule stands on its own card, so it must not talk about the question.
- **A film was cut anew:** the times in `steps.js` are seconds of the line (for chapter 413: seconds of the film). A
  sentence is `[line, German part of the line or -1 for the whole line, from, to]`.
- **A new kind of film** has to offer the functions listed at the top of `film.js`.
- Then run `node tools/version-assets.cjs` and `node --test tests/c1-guide.test.cjs`.

## Liv

She gets the rule and the example sentences of every concept as boards, and the step that is open
(`lessonContext` and `here` in `guide.js`). The answer of an open question or exercise never goes to her, and the page
holds back a board that would show it. When the step changes she is told; her window stays open for the whole chapter.
