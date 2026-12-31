# The step lessons of A1

Each of the 30 guided A1 chapters opens with a lesson in small steps: `grammatik/mit-liv/schritte/<chapter>.js`. The learner decides when to go on. The films, games and exercises remain available behind it.

## A chapter

`LivSteps[n] = {title, lead, reading, shots, clips}` with seven clips. A clip is one idea: `{de, en, art, steps}`, and its last step is `keep`.

| Step | What the learner does |
|---|---|
| `say` | sees the picture, hears the sentence, says it |
| `ear` | hears a sentence and picks the matching picture or text |
| `gap` | picks the missing word |
| `build` | puts the sentence together |
| `you` | says something true about themselves |
| `keep` | sees what stays: a few forms, one short rule, optional `more` |

Every wrong choice in `ear` and `gap` has its own hint in `fb`. `build` has one hint. `tests/a1-steps.test.cjs` checks this for all chapters.

## Sound and pictures

Sound is a cut `[recording, from, to]` in seconds from the existing narration, so no new recordings are needed. The server must support byte ranges. "Slowly" plays at 0.72 speed.

A picture is one line: `place+weather | person movement@x | thing@x,y,height | !tag@person`. `steps-scenes.js` draws it, `steps-props.js` holds the things and `spiel/` the rendered movements of the cast. Things held in a hand sit at y 440 to 450. Water covers `see` and the left part of `fest`, so nobody stands there.

## Help: "Ask Liv" and "How does this work?"

`help.js` works without a tutor, a key or an account. It reads the open exercise from the page each time, so a changed sentence, another order or a new chapter needs no change in the help.

- **How does this work?** says what to do and shows a made-up example of the same kind. The example never uses the learner's own answer.
- **Explain it with pictures** shows the scene of the lesson that practises the same thing. **All scenes** opens any part of the chapter. **Look up** finds a word in the lesson.
- Chapter 1 has its own examples in `schritte/hilfe-1.js`. The other chapters take theirs from another scene of the same lesson. Matching and case-marking exercises have theirs in `schritte/hilfe-mehr.js`: they name a sentence of the lesson and borrow its picture and its sound. An example that repeats a question, an answer or a marked group of the open exercise is left out.
- An example: `{id, form, sort, de, en, au, shot, opts, clue, why}`. `*word*` is the missing word. `au` names a recording by its id and plays it whole. `in` says who is talking when the exercise shows that in brackets. `sort(line, right)` finds out from the sentence itself what an exercise teaches.
- `guard.js` decides whether a text gives the answer away. `tests/a1-help.test.cjs` checks every step exercise of every chapter, and that the help follows a lesson that was changed.

## The place for a tutor

`grammatik/mit-liv/tutor.js` is the only connection. `LivTutor.attach({name, ask, talk, listen, onEvent})` adds the tutor to the same "Ask Liv" board.

- `LivTutor.here`: chapter, scene, step, sentence, speaker, what the picture shows, rule. `here.exercise` is the open exercise with its choices and a safe example, never with the solution. A listening story stays hidden until it was heard.
- `LivTutor.lesson()`: the chapter as `{cards, rows}`, read from the lesson when it is asked for.
- `LivTutor.board([...])` shows slides with picture and sound. `show('c2s1')`, `play()`, `slowly()`, `next()`, `back()`, `scene(3)`, `hint('…')` steer the lesson.
- `LivTutor.leaks(text)` tells whether a reply would solve the open exercise. `LivTutor.secret` is only for that check and never belongs in a prompt.

## The voice call (Chapter 1, invited adult testers only)

`live-context.mjs` turns the open lesson into what the call may know: one line about the screen (at most 235 characters) and an index of all scenes, then the film clips. Scene 3 and clip 3 mean the same topic. A reply that would solve the open exercise is stopped before it is heard, and the example appears on the board instead. While a lesson recording plays, the microphone sends nothing.

Microphone, consent, cost limits and the model itself belong to the tutor, not to the lesson.
