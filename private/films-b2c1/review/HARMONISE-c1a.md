# Harmonising six C1 films (k401, k407, k408, k410, k412, k413) across de / en / fr / sw

Goal: one shared animation and one German recording per character line for all versions, as in the pilots
(`review/HARMONISE-pilots.md`). Date: 2026-11-26. Only script files in `.local/films-b2c1/` were changed (plus the new
`review/REACTIONS-<id>.md` files). Backups of the 24 files as they were before this pass are in the session scratchpad
(`harm-c1a-backup/`), not in the project.

## Checked and already consistent (no change needed)
- Line ids: identical set and order in all four versions of every film (k401 51 film lines, k407 46, k408 42, k410 46,
  k412 38, k413 43; p01–p10, k410 and k412 p01–p09).
- Character lines in the film: the German text is identical in de/en/fr/sw (k401 19, k407 17, k408 13, k410 16,
  k412 14, k413 17 lines), each with its `‖ xx:` subtitle.
- Mitspielen: same kinds, answers, `auch richtig` variants and tiles in all four, except the option labels fixed below.
- Every reaction the German film gives to the narrator is a single narrator line in en/fr/sw, except k407 r03 in fr (fixed).
- Outside `## Mitspielen` only header line 2 (reaction counts) changed.

## Format fixes
- fr (all six): the reaction separator ` · rNNb ERZÄHLER:` became ` → rNNb ERZÄHLER:` (39 places), as in en and sw.
- Option hints: in en and sw the translated hints sat inside the `(choice: …)` / `(act: …)` brackets, so a tool would read
  them as part of the last option. Moved into a `[Bild: …]` note right after the brackets (k401 p04; k407 p03, p04;
  k412 p01, p06).
- fr options were French (k401 p04 « une question / une condition / un souhait », answer « une condition »; k412 p01
  « oui / non », answer « non »; k412 p06 « seulement la première / … / les deux », answer « les deux »). Now German, as in
  de/en/sw (`Frage / Bedingung / Wunsch` → Bedingung; `Ja / Nein` → Nein; `Nur der erste / Nur der zweite / Beide` → Beide),
  with the French hints in a `[Bild: …]` note.
- fr k407 r03: was a character line (ANTON „Hoppla, die Bank kippt!“ + r03b); the German reaction is the narrator's, so it
  is now one narrator line (the old r03b text).

## One German reaction line per id
Full table with subtitles: `review/REACTIONS-<id>.md`. "was" = what en/fr/sw had (identical in all three before, except
where noted). "German film" = change made to `de/` so that its reaction starts with the shared line.

### k401 (Verb-Erst-Sätze)
| id | char | shared line | was | German film |
|---|---|---|---|---|
| r01 | OPA | Fast, Lena. | same | added at the start |
| r03 | LENA | Hoppla. | Hoppla! | – |
| r04 | OPA | Schau aufs Komma! | same | added at the start; „Nach dem Komma kommt“ → „Danach kommt“ |
| r06 | OPA | Sollte kommt ganz nach vorn! | Sollte nach vorn! | „…nach vorn, sein bleibt am Ende.“ → „…nach vorn! Und sein bleibt am Ende.“ |
| r08 | OPA | Verb vorn, Komma, Verb vorn. | … Verb vorn! | – |
| r10 | LENA | Ohne wenn springt das Verb nach vorn! | Das Verb springt nach vorn! | colon → „!“ |

### k407 (Fokuspartikeln)
| id | char | shared line | was | German film |
|---|---|---|---|---|
| r01 | HUBER | Auch setzt sich direkt vor nicht. | Auch vor nicht! | colon → „. Also:“ |
| r02 | ADLER | Mit kein ist es wie mit nicht. | Wie bei nicht! | „…: auch steht direkt davor, auch keine Zeit.“ → „. Auch steht direkt davor: auch keine Zeit.“ |
| r05 | ADLER | Hervorheben willst du am Sonntag. | Der Sonntag zählt! | – |
| r06 | ANTON | Es geht um mich, nicht um den Aufbau. | Es geht um mich! | – |
| r07 | HUBER | Nur dieser eine Stand, alle anderen nicht. | Nur dieser eine! | – |
| r08 | ANTON | Genau bei diesem einen Moment! | Ausgerechnet dann! | „…Moment, und das ist ärgerlich.“ → „…Moment! Und das ist ärgerlich.“ |
| r09 | ADLER | Sogar kann nicht allein auf Position 1 stehen. | Sogar braucht Begleitung. | – |
| r10 | HUBER | Sogar und der Pfarrer gehören zusammen. | Sogar der Pfarrer! | „…zusammen auf Position 1.“ → „…zusammen. Beide stehen auf Position 1.“ |

r08/r10: the old lines gave the answer word away (*ausgerechnet*, *Sogar der Pfarrer*) before the narrator explained it.

### k408 (Wortstellung: bekannt/neu, Position 1)
| id | char | shared line | was | German film |
|---|---|---|---|---|
| r01 | LENA | Davon hören wir zum ersten Mal. | Das ist neu! | – |
| r02 | OPA | Mein Hörgerät kennt ihr jetzt schon. | Das kennt ihr doch schon! | – |
| r04 | HUBER | Die Torte kennt ihr schon. | … schon! | „…schon, die Nachbarin ist neu.“ → „…schon. Die Nachbarin ist neu.“ |
| r05 | LENA | Das Rezept ist neu und wichtig. | Das Rezept ist neu! | – |
| r06 | HUBER | Stell die Gerda nach vorn! | Die Gerda nach vorn! | comma → „! Dann kommt …“ |
| r08 | OPA | Den Film nach vorn! | Erst der Film, dann das Verb! | comma → „! Dann gleich …“ |
| r10 | HUBER | Das nimmt den Nebensatz noch einmal auf. | Erst das, dann das Verb! | „…auf und steht auf Position 1. Dann kommt…“ → „…auf. Es steht auf Position 1, dann kommt…“ |

### k410 (Passiv im Konjunktiv II der Vergangenheit)
| id | char | shared line | was | German film |
|---|---|---|---|---|
| r01 | BERGER | Kein Modalverb, also sein! | same | „Ohne Modalverb bildet das Passiv die Vergangenheit mit sein. Also: wäre aufgebaut worden.“ → „Kein Modalverb, also sein! So bildet das Passiv hier die Vergangenheit: wäre aufgebaut worden.“ |
| r03 | ANTON | Drei Wagen, immer in dieser Reihenfolge! | Drei Wagen, feste Reihenfolge! | colon → „!“ |
| r05 | BERGER | Für gestern: wäre und worden! | same | „Für gestern im Passiv: wäre, das Partizip und worden.“ → „Für gestern: wäre und worden! Dazwischen steht das Partizip:“ |
| r07 | ANTON | Mit Modalverb fährt hätte vor die drei Verbteile. | Hätte fährt nach vorn! | – (8 words, so the rule takes it as it is) |
| r08 | BERGER | Zwei Infinitive am Ende, anrufen und sollen. | Hätte vor anrufen! | – |

### k412 (selbst wenn / auch wenn)
| id | char | shared line | was | German film |
|---|---|---|---|---|
| r01 | HUBER | Der Bus wäre trotzdem weg gewesen. | same | unchanged: it is the reaction's **last** sentence |
| r03 | HUBER | Mehr Kohle würde nichts ändern. | Mehr Kohle ändert nichts! | unchanged: it is the part after the colon of the first sentence (Konjunktiv II as in de) |
| r04 | HUBER | Es geht um jetzt! | same | „…um jetzt, und im Hauptsatz…“ → „…um jetzt! Und im Hauptsatz…“ |
| r07 | LENA | Ich könnte trotzdem nicht gewinnen! | same | unchanged; the line is **not** in the German reaction (see Left open) |
| r09 | HUBER | Aus ich wird Sie, aus Sie wird ich. | Mein Geheimnis bleibt in meinem Kopf. | – (the old line was not even the German film's wording: „bleibt nämlich in meinem Kopf“) |

### k413 (als dass, Beinahe-Ereignisse, irreale Vergleiche)
No change to the German film: every first sentence has ≤ 8 words.
| id | char | shared line | was |
|---|---|---|---|
| r01 | ANTON | Ich trage sie ja nicht allein. | … allein! |
| r03 | ANTON | Sie ist ja nicht zerbrochen, also Konjunktiv II. | Sie ist ja nicht zerbrochen! |
| r04 | OPA | Im Perfekt heißt es: Ich bin ausgerutscht. | Denk ans Perfekt! |
| r06 | OPA | Zwei Infinitive am Ende, umkehren und können. | Hätten nach vorn! |
| r08 | ANTON | Heute zeigt dir: Die Folge ist jetzt. | Heute heißt jetzt! |
| r09 | OPA | Gestern ist vorbei. | … vorbei! |
| r10 | OPA | Es war ja kein Bär, nur eine Kuh. | Es war ja nur eine Kuh! |

Subtitles were rewritten for every changed line (punctuation-only changes kept their subtitle). Where the narrator
explanation (rNNb) now repeated the new line, its repeated part was cut or reworded, in each language:
- k401 r06b (en/fr/sw: start „And sein stays at the end“), r10b (en/sw: „So: / Kwa hiyo: {de:Wären wir doch schon oben!}“).
- k407 r01b, r02b, r05b, r07b, r09b (all three), r06b (en/sw; fr talks about the torch, kept), r08b (all three: now
  „It rained just then, and that's annoying“ / « Et c'est agaçant » / „Na hilo linakera“), r10b (en „makes up position
  one, as one block“; sw „Zote mbili zinakaa …“).
- k408 r01b, r02b, r04b, r05b, r06b, r08b, r10b (all three; fr r01b was already without the repeat).
- k410 r03b, r05b („the participle goes in between“), r07b („Früher stays in front of hätte“), r08b (all three; sw „mbele yao“).
- k412 r03b (all three), r04b (en/fr), r09b (all three: now ends with the German answer and the secret joke, e.g. „Her
  secret stays in her head.“ — sw r09b also gained the German answer {de:Sie könnten die Soße nicht nachkochen.}).
- k413 r03b, r04b, r06b, r08b (all three).

## Header counts
Film word counts are unchanged (no film line changed). Mitspielen reaction counts updated where the header carries them:
de k401 192, k407 151, k410 123 (k408 159, k412 158, k413 171 unchanged); fr k401 251, k407 202, k408 210, k410 167,
k412 179, k413 203; sw k401 191, k407 163, k408 167, k410 132, k412 162 (was off by one before), k413 178.
en headers carry no reaction count.

## Left open (not changed)
- **k412 r07 (LENA)**: „Ich könnte trotzdem nicht gewinnen!“ is not part of the German reaction („Aus Sie wird ich, und die
  Folge wird verneint: Selbst wenn …, könnte ich nicht gewinnen.“). Putting it in front would repeat the example at the
  end, so the German film was left alone; the en/fr/sw line needs its own short recording (or the owner shortens the
  German reaction).
- **k412 r01 and r03**: the shared line is inside the German reaction (r01 its last sentence, r03 after the colon), not at
  its start; the recording must be cut there.
- Subtitles of lines whose German changed only in punctuation keep their own punctuation (e.g. „Hoppla.“ ‖ en: Oops!).
- fr options are now German with French hints, like en/sw and the pilots; if the owner prefers French option labels for
  fr, the answers must then differ per version again.
