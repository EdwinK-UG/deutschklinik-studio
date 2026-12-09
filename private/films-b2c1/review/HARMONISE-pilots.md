# Harmonising the four B2–C1 pilot films (k97, k99, k439, k482) across de / en / fr / sw

Goal: one shared animation and one set of German character recordings for all four versions.
Date: 2026-11-26. Only script files in `.local/films-b2c1/` were changed. Backups of the files as they were before
this pass are in the session scratchpad (`harm-backup/`), not in the project.

## Checked and already consistent (no change needed)
- Line ids: identical order and set in all four versions of every film (e.., character lines, p01–p10).
- Character lines: the German text of every character line is identical in de/en/fr/sw (k97 19, k99 15, k439 22, k482 14 lines).
- Mitspielen: same kinds, options, answers and variants in all versions, except the points fixed below.

## Format fixes (all films)
- fr: the reaction separator ` · rNNb ERZÄHLER:` became ` → rNNb ERZÄHLER:` (27 places), as in en and sw.
- en/fr/sw: single German button names are now marked German, so the German voice says them:
  `{de:Üben}`, `{de:Neu}`, `{de:Prüfen}`, `{de:Sprechen}`, `{de:Im Spiel üben}` (sw k439 had `{de:Im Spiel üben,}` with the comma inside; fixed).
  Board chips (`[Tafel:]`) were left as they were.

## One German reaction line per id
The line is said by the same character in en, fr and sw (only the subtitle differs). In the German film the reaction of
that id is spoken by the same character and now **starts with** this line as its own sentence (k439 r09: it **ends** with it),
so the recording can be shared. "was" = what en / fr / sw had before.

### k97 (Wünsche und irreale Bedingungen)
| id | char | shared German line | was (en / fr / sw) | German film |
|---|---|---|---|---|
| r01 | OPA | Hm, fast. | same in all | "Hm, fast." added at the start |
| r03 | LENA | Oh, die Blase ist geplatzt. | Nanu, keine Blase? / Nanu, keine Blase? / Da passiert ja nichts! | new opening; "da passiert nichts" → "kein Wunsch" |
| r05 | OPA | Ach, Lena … | Ach, Lena … / Ach, Lena … / Mit sein, Lena! | "Ach, Lena …" added at the start |
| r07 | OPA | Langsam, Lena! | Langsam, Lena! / Langsam, Lena! / Langsam! | "Langsam!" → "Langsam, Lena!" |
| r09 | OPA | Erst die Wirklichkeit! | same in all | "Erst kommt die Wirklichkeit, dann …" → "Erst die Wirklichkeit! Dann kommen sonst und der Konjunktiv II." |
| r10 | LENA | Wir sind ja noch unterwegs! | … unterwegs! / … unterwegs! / … unterwegs. | "…, es geht um jetzt" → "! Es geht also um jetzt." |

Why r03 changed: in Mitspielen a wrong answer makes the bubble *pop*, so "keine Blase?" contradicted the picture, and
"Da passiert ja nichts!" does too. The new line also fits both wrong options (scheint / würde scheinen).

### k99 (Passiv)
| id | char | shared German line | was (en / fr / sw) | German film |
|---|---|---|---|---|
| r01 | ANTON | Die Bremsen, das sind mehrere. | Das sind doch mehrere! / same / Die Bremsen, das sind mehrere. | already its opening |
| r02 | ANTON | Halt, du rufst doch nicht an! | same in all | already its opening |
| r04 | ANTON | Am Ende steht worden! | Ohne ge! (all) | "Im Passiv-Perfekt steht am Ende worden." → "Am Ende steht worden! So geht das Passiv-Perfekt." |
| r05 | HUBER | Das Perfekt im Passiv geht mit sein! | Schon erledigt! / Schon erledigt! / Mit sein, bitte! | already its opening (now with "!"; "Und am Ende steht worden.") |
| r07 | ANTON | Der Ball ist kein Täter und kein Werkzeug. | Der Ball ist die Ursache! / same / Der Ball ist kein Täter. | already its opening |
| r09 | LENA | Ist ja nur ein Traum! | same in all | already its opening |
| r10 | HUBER | Hm, fast. | Ah, die Ersatzform! / same / Hm, fast. | "Hm, fast." added at the start |

Why: r04 "Ohne ge!" fits only the *geworden* mistake, not *geölt werden* (the item has two wrong animations; one reaction).
r05 "Schon erledigt!" sounds like praise after a wrong answer. r07: "kein Täter und kein Werkzeug" covers both wrong
options (von / mit). r10 "Ah, die Ersatzform!" sounds like a right answer and only fits one of the two wrong options.

### k439 (Futur II)
| id | char | shared German line | was (en / fr / sw) | German film |
|---|---|---|---|---|
| r01 | HUBER | Denk ans Perfekt! | Denk ans Perfekt! / Er hat ihn doch verpasst! / Denk ans Perfekt! | "Denk ans Perfekt! Da heißt es: …" |
| r03 | LENA | Es geht um jetzt, nicht um vorhin. | Es geht um jetzt! (all) | already its opening |
| r04 | ANTON | Ja, ja, ich geb's zu. | same in all | already its opening |
| r06 | ANTON | Werden auf Platz zwei, haben ganz ans Ende! | Werden auf Platz zwei! / same / Zuerst das Partizip! | "Werden auf Platz zwei, haben ganz ans Ende! Davor kommt das Partizip: aufgebaut haben." |
| r07 | LENA | Im Alltag reicht das Perfekt. | Einfacher, bitte! / same / Im Alltag reicht das Perfekt. | colon → full stop, so the opening is its own sentence |
| r09 | HUBER | Für jeden, jedes Mal! | Für jeden, jedes Mal! / same / Das gilt für jeden! | already its last sentence ("." → "!") |
| r10 | ANTON | Werden ganz ans Ende! | same in all | "Werden ganz ans Ende! Im Nebensatz steht es hinter haben: …" |

r06: the old lines each covered only one of the two tile mistakes; the new one covers both.

### k482 (Nominalstil)
| id | char | shared German line | was (en / fr / sw) | German film |
|---|---|---|---|---|
| r01 | ADLER | Nicht ganz! | Nicht ganz! / same / Das Schiff sinkt von allein. | "Nicht ganz!" added at the start |
| r03 | LENA | Hoppla, jetzt rettet die Katze den Feuerwehrmann! | Hoppla! Die Katze rettet? / same / (= new line) | already its opening |
| r04 | ADLER | Nach durch steht immer der Akkusativ. | Durch den Gutachter! / same / Hm, nicht ganz. | colon → "… Akkusativ. Also: durch den Gutachter." |
| r06 | BERGER | Gestern kann nicht vor einem Nomen stehen. | Gestrige, bitte! / same / Gestern passt da nicht. | already its opening |
| r07 | ADLER | Vorsicht mit kaum! | Vorsicht mit kaum! / same / Kaum darf nicht verschwinden. | "Vorsicht mit kaum! Es passt nicht vor ein Nomen. …" |
| r09 | BERGER | Das Verbot sagt schon Nein! | Das Verbot sagt schon Nein! / same / Zweimal Nein ist Ja! | "Nein." → "Nein!"; added "Und eine Erlaubnis wäre das Gegenteil." (the third option was not explained in de/sw) |
| r10 | ADLER | Drei Dinge auf einmal! | Drei Dinge auf einmal! / same / … auf einmal. | colon → "! Gründlich wird …" |

Subtitles were rewritten for every changed line. Where a narrator explanation (rNNb) now repeated the new subtitle word
for word, its first sentence was cut or reworded (k99 en/fr r01b, r04b, r05b, r07b; k439 en/fr/sw r03b, r07b, sw r06b, sw r09b;
k482 en/fr/sw r04b, r06b, fr r03b; k97 en/fr r03b now say "not a wish" instead of "nothing happens").

## Other changes
**k97**
- p07 (all four): context that rules out the real condition — de „Lena hat keine Flügel. Sie träumt:", en "Lena has no
  wings. She's dreaming:", fr « Lena n'a pas d'ailes. Elle rêve : », sw "Lena hana mabawa. Anaota tu:" (sw had a similar line).
- p02 (all four): `auch richtig: Am liebsten würde ich noch lange tanzen.`
- p01: the speaker was Opa in en, Lena in sw, unnamed in de/fr. Now Lena in all four ("sagt Lena" / "Lena wants another
  piece" / "Lena dit"); Opa reacts.

**k99**
- p02 (de/fr/sw): added the context en already had, so *anrufen* (a correct Futur I sentence) is ruled out:
  „Anton verspricht Lena:" / « Anton fait une promesse à Lena : » / "Anton anamwahidi Lena:".
- p07: de prompt was an English sentence → „Ein Fußball fliegt durchs Werkstattfenster."; fr: removed the leftover English
  sentence before the French one. The football's own line now uses the same format everywhere:
  `"Ich? Ich bin doch keine Person!" ‖ <lang>: …` (fr had "(subtitle: …)", sw "(sw: …)", en „…“).
- en e32: "Sprechen" got its gloss ("the speaking part"); trimmed "help a friend move house and say out loud" → "help
  someone move and say aloud" to stay at 1,249 words.

**k439**
- p08/p09 (en, sw): the on-screen hints sat inside the `(choice: …)` brackets, so a tool would read them as part of the
  third option. Moved into a `[Bild: …]` note after the brackets; the options now read the same in all four.

**k482**
- p10: the variant is now written in full in all four: `auch richtig: die gründliche Säuberung des Parkes durch Freiwillige`
  (de/fr/sw had only "des Parkes").
- sw e34: added the gloss for Prüfen ("yaani kukagua"), as the other buttons have.

## Word counts (headers updated)
Spoken film words (narration + characters) changed only for en k99 (1,249 → 1,252 → 1,249 after the trim) and sw k482
(1,134 → 1,136). The `{de:}` button marks raise the sw "davon … deutsch" counts (k97 218, k99 202, k439 147, k482 209).
Mitspielen reaction counts in the headers that carry them: de k439 180, de k482 179; fr k97 250, k99 217, k439 225, k482 217;
sw k97 172, k99 173, k439 182, k482 167.

## Left open (not changed)
- fr/sw k482 e34 name the dictionary button "Study as a card" (English UI). Which label French and Swahili users see
  depends on the site language — check (fr review flagged it).
- fr k439 p08/p09 still give French translations (« Dès que j'aurai accroché la lampe … ») which hint at the answer;
  en/sw show short hints instead. Owner's call (fr review).
- The football's subtitle sits in the middle of the p07 line (`‖ xx: …` followed by ` · falsch (mit): …`); if the tools
  split character subtitles at `‖`, they must stop at ` · falsch`.
- The German film's p07 (k99) act line and the `[Bild:]` notes stay English, as the guide wants.
