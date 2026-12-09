# Recording notes (check these when recording with Azure)

- **k446 (C1):** d02 "Ich sagte umfahren, betont auf fahren" → umFAHren. e22: first "Umfahren" ÚMfahren, second
  umFÁHren. h01 "Umfahren. Alles klar!" → ÚMfahren or neutral (the joke depends on it). Use SSML phoneme/emphasis if
  the voice gets it wrong.
- **k445 (C1):** e17 "missverstehen … auf miss" → MISSverstehen; "miss" must not sound English.
- **k488 (C1):** Anton's casual forms (ma, is, is'n, hamse, vonner, haste, kommste, wennste) — short voice test first;
  write "mal" if "ma" comes out long.
- **k439 (C1):** "Ein ge zu viel" — the voice must say "ge" as a syllable, not spell it.
- **en/fr/sw:** button names are `{de:…}` so the German voice says them (Üben, Neu, Prüfen, Sprechen).
- **All films:** before recording, scan spoken lines for hyphenated endings/prefixes ("-bar", "ge-", "-en") left over
  from scripts reviewed before this rule; rewrite as "die Endung bar" etc. (`grep -nE "^[a-z]+[0-9]+[a-z]? [A-ZÄÖÜ]+:.* -[a-zäöü]+|[a-zäöü]+- " */k*.md`).
- **k147 (B2):** "Partizip I" / "Partizip II" (Roman numerals, many times) must be read "Partizip eins" / "Partizip
  zwei", never "Partizip i". The same applies to any "Futur I / II", "Konjunktiv I / II" in other films.
- **k155 (B2):** d05, l05 and l09 use capitals for stress, as the lesson page does: "DEN SCHLÜSSEL", "GEFUNDEN",
  "SO SCHNELL". Read them as normal words with clear sentence stress (SSML emphasis), never spelled out ("D-E-N"); the
  whole point of the scene is where the stress falls.
- **k170 (B2, Modalpartikeln):** warnings must carry stress on the particle (the film says so in e15): b04 "Fass BLOSS
  die Pfanne nicht an!", h07 "Vergiss JA nicht …", p04's right answer "Fahr BLOSS nicht …" (SSML emphasis). All other
  particles unstressed – check h02 "Setz dich doch", h03 "Hast du auch …", e05 "Der Laden hat doch zu!" (a stressed
  *doch/auch* changes the meaning).
- **k176 (B2, Komma):** the opening joke depends on pauses: a01 pause only after "sagt"; h02 pauses after "Anton" and
  after "Huber". e16's deliberately wrong examples ("Nach der Tour, gehen wir essen") and h08 also need audible pauses
  at the commas.
