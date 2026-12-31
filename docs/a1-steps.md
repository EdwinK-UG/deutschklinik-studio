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

## The place for a tutor

`grammatik/mit-liv/tutor.js` is the only connection. Without a tutor nothing changes. With `LivTutor.attach({name, ask, listen, onEvent})` the lesson and the reading practice show an "Ask" button, and "Say it" passes the learner's turn to `listen`.

- `LivTutor.here`: chapter, scene, step, sentence, speaker, what the picture shows, rule. Open exercises list their choices without the solution. A listening story stays hidden until it was heard. There is no learner name and there are no saved results.
- `LivTutor.lesson()`: the chapter as `{cards, rows}`, the form the voice call already uses.
- Steering: `show('c2s1')`, `play()`, `slowly()`, `next()`, `back()`, `scene(3)`, `home()`, `hint('…')`.
- Events: `step`, `solved`, `mistake`, `spoken`, `scene`.

Microphone, consent, cost limits and the model itself belong to the tutor, not to the lesson.
