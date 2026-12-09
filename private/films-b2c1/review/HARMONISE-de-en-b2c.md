# Harmonising de / en for the B2 films 134–154 (Mitspielen reaction lines)

Date: 2026-11-26. Goal: one German recording per character reaction line serves de and en. French and Swahili are
paused: no fr/ or sw/ file was touched. Only de/, en/ and review/ were changed (backups of the files before this pass
are in the session scratchpad, `harm-b2c-backup/`).
Films: 134, 136, 137, 138, 139, 140, 141, 142, 143, 144, 146, 147, 148, 149, 151, 152, 153, 154.
The shared line per id is in `review/REACTIONS-<id>.md` (all character reactions listed; each file ends with a
"To do later for fr and sw" section). k142 had no REACTIONS file: created (en already matched de everywhere).

## Method
- A character reaction in de now starts with its shared line as its own sentence (<= 8 words). Where the old first
  sentence was longer or ran on after a colon/comma, the colon or comma became a full stop and the rest of the old
  reaction stays after it (small connecting words added where needed: "Das ist ...", "Es ist ...", "Und ...").
- en uses that line unchanged as the spoken German. Where the English writer's shortened line was kept, en is unchanged
  (rNNb untouched). Narrator-only reactions were not touched.
- Header counts: de "Mitspielen-Reaktionen" updated for k134 (141 -> 136), k136 (123 -> 129), k137 (155 -> 159),
  k138 (159 -> 165), k139 (150 -> 154), k140 (141 -> 143). en headers carry no such figure. Films without that figure in the header: nothing to update.

## Checked: de vs en (all 18 films)
Identical line ids and order, identical German character lines (speaker and text), identical Mitspielen kinds, options,
answers and `auch richtig` variants (checked by script). Nothing to fix in en beyond the lines below. de looked right.

## Lines where en changed too (the English writer's line was > 8 words, had hyphens, or read badly)
- k134 r01 OPA: "Hör mal: Der Stamm ist laut, ver ist leise." (9 words) -> "Der Stamm ist laut, ver ist leise." (de and en; subtitle "The stem is loud, ver is quiet.")
- k144 r01 ADLER: "Einen zeigt schon das Signal, mit n: Akkusativ maskulin." (9) -> "Einen zeigt schon das Signal, mit n." Akkusativ maskulin moved to the next sentence in de; en r01b now starts "That's masculine Akkusativ, so the adjective gets the ending en:".
- k148 r01 ADLER: "Bei er, sie, es: immer Konjunktiv I." -> "Bei er, sie und es: immer Konjunktiv I." (spoken more naturally; subtitle adjusted)
- k148 r07 ADLER: "Bei einer Ja-Nein-Frage kommt ob." -> "Eine Frage mit ja oder nein braucht ob." (no hyphens; subtitle "A question with yes or no needs ob."; r07b unchanged and still fits)
- k152 r08 BERGER: "Erst der obwohl-Satz mit hat am Ende." -> "Der Satz mit obwohl endet auf hat." (no hyphen; subtitle "The clause with obwohl ends in hat."; r08b "Then a comma, ..." unchanged)

## What changed per film (de reaction now starts with the line; en line = same unless stated)

### k134 Präfixverben: getrennt oder zusammen?
- r01 OPA: "Der Stamm ist laut, ver ist leise." · de was: "Hör mal: Der Stamm ist laut, ver ist leise. Und ver ist eins von den acht festen Präfixen."
- r02 HUBER: "Das Präfix wandert ans Ende!" · de was: "Im Imperativ steht das Verb vorne, und das Präfix wandert ans Ende: Räum die Gläser aus!"
- r10 OPA: "Im Nebensatz bleibt es zusammen." · de was: "Im Nebensatz mit dass steht das Verb am Ende, und dann bleibt es zusammen: ankommt."

### k136 Das Genus erkennen: Regeln für der, die und das
- r02 ANTON: "Wörter auf ling sind maskulin." · de was: "Wörter auf ling sind maskulin: der Schmetterling, die Schmetterlinge."
- r03 ADLER: "Das Gewitter ist eine Ausnahme." · de was: "Wetter ist oft maskulin, aber das Gewitter ist eine Ausnahme. Und die Wolke auch."
- r05 ADLER: "Mit t am Ende: die Fahrt." · de was: "Fahren ohne Endung, aber mit t am Ende: die Fahrt. Wie die Flucht."
- r06 ANTON: "Im Plural: die Gitarristen." · de was: "Wörter auf ist bekommen im Plural en: die Gitarristen."

### k137 Bestimmt, unbestimmt oder ohne Artikel
- r08 OPA: "Nach mit steht oft kein Artikel." · de was: "Nach mit, ohne und zu steht oft kein Artikel: mit Vergnügen, ohne Angst, zu Fuß."

### k138 Der Genitiv: Formen, Namen und Relativsätze
- r03 LENA: "Der Name steht vorn, mit s." · de was: "Bei Personennamen steht der Name vorn, mit s, ohne Artikel und ohne Apostroph: Lenas Rucksack."
- r08 BERGER: "Für die Herkunft nimmst du er." · de was: "Für die Herkunft nimmst du er, groß und ohne weitere Endung: ein Wiener Kaffee."
- r10 LENA: "Dessen schaut zurück auf den Jungen." · de was: "Die Mutter ist feminin, aber dessen schaut zurück auf den Jungen. Der Junge ist maskulin, also dessen."

### k139 Die n-Deklination: maskuline Nomen mit -(e)n
- r01 HUBER: "Hund ist ein normales Nomen." · de was: "Hund ist ein normales Nomen, es endet nicht auf e. Im Akkusativ: den Hund, ganz ohne n."
- r03 HUBER: "Adler endet nicht auf e." · de was: "Adler endet nicht auf e, das ist ein normales Nomen. Der Affe ist ein männliches Tier auf e."
- r06 HUBER: "Im Genitiv heißt es des Namens." · de was: "Name gehört zu den wenigen, die im Genitiv ns bekommen: des Namens."
- r08 LENA: "In der Anrede steht der Nominativ." · de was: "In der Anrede steht der Nominativ: Sehr geehrter Herr. Das n gehört nur in die Anschrift."

### k140 Normale Nomen, n-Deklination und Adjektive als Nomen
- r07 LENA: "Nach etwas heißt es etwas Neues." · de was: "Nach etwas hat das Nomen die starke Endung: etwas Neues. Und groß, weil es ein Nomen ist."

### k141 Pronomen, die ein Nomen vertreten: einer, welche, keins, meins
- r04 LENA: "Zucker kann man nicht zählen." · de was: "Zucker kann man nicht zählen, da gibt es kein einen. Der Zucker, also: welchen."
- r08 HUBER: "Das Genus kommt von der Gruppe." · de was: "Das Genus kommt von der Gruppe: die Nachbarin, also eine."

### k142 Über Menschen allgemein sprechen: jeder, alle, jemand, niemand
- no change: every character reaction already began with its shared line (<= 8 words).

### k143 Für Menschen und für Dinge: alle und alles, beide und beides
- r02 OPA: "Beide meint hier zwei Tiere." · de was: "Beide meint hier zwei Tiere, und das ist Plural: Beide schlafen."
- r07 OPA: "Nach alles kommt die Endung e." · de was: "Nach alles kommt die Endung e, wie nach dem bestimmten Artikel. Und groß geschrieben: alles Liebe."

### k144 Adjektivendungen: Wer zeigt das Signal – Artikel oder Adjektiv?
- r01 ADLER: "Einen zeigt schon das Signal, mit n." · de was: "Einen zeigt schon das Signal, mit n: Akkusativ maskulin. Dann bekommt das Adjektiv die Endung en."
- r06 ADLER: "Das s steht schon am Nomen." · de was: "Genitiv ohne Artikel, maskulin: Das s steht schon am Nomen Regens. Das Adjektiv bekommt nur die Endung en."
- r07 LENA: "Das Adjektiv steht nach sein." · de was: "Das Adjektiv steht nach sein, nicht vor dem Nomen. Dann bekommt es keine Endung."
- r08 ANTON: "Ein hat kein Signal." · de was: "Ein hat kein Signal, also bekommt das Adjektiv die Endung er. Und bei dunkel fällt das e weg: dunkler."
- r10 ADLER: "Unserem und den zeigen das Signal." · de was: "Unserem zeigt den Dativ mit m, den zeigt ihn mit n. In beiden Fällen: die Endung en."

### k146 Komparativ und Superlativ: steigern und vergleichen
- r01 OPA: "Hier vergleichen wir zwei Kisten." · de was: "Hier vergleichen wir zwei Kisten, also Komparativ: einfach die Endung er anhängen. Schneller."
- r05 LENA: "Ohne Nomen steht der Superlativ mit am." · de was: "Ohne Nomen steht der Superlativ mit am, und am Ende steht sten: am schnellsten."
- r08 BERGER: "Das Genus kommt vom Nomen." · de was: "Das Genus kommt vom Nomen: die Fahrerin, also eine."
- r10 OPA: "Noch viel steht direkt vor schneller." · de was: "Noch viel steht direkt vor dem Komparativ schneller, und danach kommt als."

### k147 Partizip I und II als Adjektiv: wartend oder bestellt?
- r01 HUBER: "Der Löwe tut es selbst, und zwar gerade." · de was: "Der Löwe tut es selbst, und zwar gerade: Partizip I. Nach ein braucht es die Endung er."

### k148 Indirekte Rede in der Gegenwart: Konjunktiv I und Ersatzformen
- r01 ADLER: "Bei er, sie und es: immer Konjunktiv I." · de was: "Bei er, sie und es geht der Konjunktiv I immer. Öffnet ist die normale Form, und würde brauchst du hier nicht."
- r03 HUBER: "Sein hat eigene Formen." · de was: "Sein hat eigene Formen: im Singular sei, im Plural seien. Ist ist die normale Form, und es passt nicht zum Plural."
- r07 ADLER: "Eine Frage mit ja oder nein braucht ob." · de was: "Bei einer Ja-Nein-Frage kommt ob, und das Verb steht am Ende. Aus Sie wird sie, also: ob sie morgen Zeit habe."

### k149 Indirekte Rede in der Vergangenheit
- r04 ANTON: "Mit Modalverb stehen am Ende zwei Infinitive." · de was: "Mit Modalverb stehen am Ende zwei Infinitive: ausweichen müssen. Kein Partizip."
- r05 LENA: "Im Passiv heißt es am Ende worden." · de was: "Im Passiv heißt es am Ende worden, ohne ge. Werden passt hier gar nicht."
- r09 BERGER: "Das Fragewort bleibt vorn." · de was: "Das Fragewort bleibt vorn, und habe rückt ganz ans Ende. Aus Sie wird er."

### k151 Wann passiert was? Nebensätze der Zeit
- r02 LENA: "Das erste Mal gibt es nur einmal." · de was: "Das erste Mal gibt es nur einmal, und es ist vorbei. Also als."

### k152 Begründen und einräumen: weil, da und obwohl
- r08 BERGER: "Der Satz mit obwohl endet auf hat." · de was: "Erst der obwohl-Satz mit hat am Ende, dann ein Komma, und danach sofort das Verb: hat Kato verschlafen."

### k153 Folgen ausdrücken: sodass und so …, dass
- r01 LENA: "Nach sodass steht das Verb ganz am Ende." · de was: "Nach sodass steht das Verb ganz am Ende: gehen musste."
- r02 HUBER: "Vor dem Adjektiv steht so." · de was: "Vor dem Adjektiv steht so, und dann kommt dass. Sehr nennt keine Folge, und sodass steht nie vor dem Adjektiv."
- r06 ANTON: "Derartig bekommt eine Endung wie ein Adjektiv." · de was: "Derartig bekommt eine Endung wie ein Adjektiv: einen großen Applaus, einen derartigen Applaus."

### k154 Bedingung oder Gegensatz: falls, nur wenn, außer wenn, während
- r01 BERGER: "Das ist eine Bedingung." · de was: "Das ist eine Bedingung, und vielleicht regnet es gar nicht. Dafür ist falls da. Mit während wäre der Regen sicher, und wohingegen stellt nur Dinge gegenüber."
- r08 OPA: "Da geht's nicht um die Uhrzeit." · de was: "Da geht's nicht um die Uhrzeit, sondern um uns zwei. Das ist ein Gegensatz."
- r09 BERGER: "Wohingegen steht nur hinten." · de was: "Wohingegen steht nur hinten, und im Nebensatz geht schläft ans Ende."

## fr / sw follow-ups (when French and Swahili are resumed)
Existing fr files among these ids: k142, k152, k153. Existing sw files: k134, k136. Lines that now differ:
- sw k134 r01 OPA: new shared line "Der Stamm ist laut, ver ist leise." (now in sw: "Hör mal: Der Stamm ist laut, ver ist leise.")
- sw k136 r02 ANTON: new shared line "Wörter auf ling sind maskulin." (now in sw: "Wörter auf ling sind maskulin: der Schmetterling, die Schmetterlinge.")
- fr k152 r08 BERGER: new shared line "Der Satz mit obwohl endet auf hat." (now in fr: "Erst der obwohl-Satz, dann das Verb!")
- fr k142 and fr k153: all character reaction lines already match.
For all other ids no fr/sw film exists yet: they take the shared line from `REACTIONS-<id>.md`.
Re-read each rNNb narrator line after a line change.

## Left open
- Hyphenated compounds still in character lines (untouched; allowed by the guide as compounds): "n-Deklination" (k139 r05,
  k140 r03), "dass-Satz" (k153 r07), and in de only "aus-ge-räumt" / "aus-zu-schalten" spelled out in k134 r03 / r06
  (after the shared first sentence, spoken as a spelling aid; Opa/Lena could say "ausgeräumt" instead).
- Some shortened lines depend on the narrator line after them (e.g. k148 r03 "Sein hat eigene Formen.", k154 r01 "Das ist
  eine Bedingung."); the rNNb carries the rule.
- k154 r09 en subtitle "Wohingegen only comes second." is a loose rendering of "steht nur hinten" (not changed).
- Header "Wörter" totals in de/en were not recounted beyond the Mitspielen-Reaktionen figure.
