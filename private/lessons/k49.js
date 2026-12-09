/* Kapitel 49 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 49,
 "level": "A1",
 "group": "Nomen und Artikel",
 "title": "Der, die oder das? Regeln für das Genus",
 "kicker": "Die Endung verrät den Artikel",
 "intro": "Den Artikel musst du nicht immer raten. Oft hilft die <b>Bedeutung</b> (Getränk, Wetter, Wochentag …) oder die <b>Endung</b> (-ung, -chen …). Fast jede Regel hat aber ein paar <b>Ausnahmen</b> – die lernst du extra.",
 "hero": "{e:die} Zeit{e:ung} · {e:das} Mäd{e:chen} · {e:der} Lehr{e:er}",
 "lemmas": {
  "Zeitung": "Zeitung",
  "Mädchen": "Mädchen",
  "Lehrer": "Lehrer"
 },
 "understand": [
  {
   "type": "cards",
   "title": "der – nach der Bedeutung",
   "min": "13rem",
   "items": [
    {
     "t": "Alkohol",
     "k": "n",
     "icon": "wine",
     "ex": "der Wein · der Sekt · der Whisky",
     "p": "Achtung: {e:das} Bier"
    },
    {
     "t": "Automarken",
     "k": "n",
     "icon": "car",
     "ex": "der Audi · der Fiat · der Porsche",
     "p": "Achtung: {e:das} Auto"
    },
    {
     "t": "Wetter",
     "k": "n",
     "icon": "cloud-rain",
     "ex": "der Wind · der Nebel · der Hagel",
     "p": "Achtung: {e:das} Gewitter, {e:die} Sonne"
    },
    {
     "t": "Zeiträume",
     "k": "n",
     "icon": "calendar",
     "ex": "der Tag · der Monat · der Juli · der Freitag · der Winter",
     "p": "Tage, Monate, Wochentage, Jahreszeiten. Achtung: {e:die} Nacht, {e:die} Woche und {e:das} Jahr"
    }
   ]
  },
  {
   "type": "cards",
   "title": "die – nach Endung und Bedeutung",
   "min": "13rem",
   "items": [
    {
     "t": "-heit / -keit",
     "k": "b",
     "ex": "die Wahrheit · die Freundlichkeit"
    },
    {
     "t": "-ung",
     "k": "b",
     "ex": "die Zeitung · die Wohnung · die Übung"
    },
    {
     "t": "-ion",
     "k": "b",
     "ex": "die Lektion · die Station · die Region"
    },
    {
     "t": "-in (Frauen)",
     "k": "b",
     "ex": "die Ärztin · die Köchin · die Kollegin",
     "p": "Weibliche Personen mit -in sind immer feminin."
    },
    {
     "t": "Motorradmarken",
     "k": "b",
     "icon": "bike",
     "ex": "die Ducati · die Vespa · die Harley-Davidson",
     "p": "Autos sind der, Motorräder sind die. Eine Firma, die beides baut, hat beide Artikel: der BMW (Auto), die BMW (Motorrad)."
    },
    {
     "t": "-e (ca. 80 %)",
     "k": "b",
     "ex": "die Lampe · die Straße · die Brille",
     "p": "Achtung: {e:das} Ende, {e:das} Auge, {e:der} Buchstabe, {e:der} Name. Auch Männer und männliche Tiere auf -e sind maskulin: {e:der} Kollege, {e:der} Junge, {e:der} Löwe, {e:der} Hase."
    }
   ]
  },
  {
   "type": "cards",
   "title": "das – nach Endung und Anfang",
   "min": "13rem",
   "items": [
    {
     "t": "-chen",
     "k": "ok",
     "ex": "das Kätzchen · das Brötchen · das Mädchen",
     "p": "Kleine Dinge (Verkleinerung). Oft mit Umlaut: die Tasse → das Tässchen."
    },
    {
     "t": "-lein",
     "k": "ok",
     "ex": "das Tischlein · das Vöglein",
     "p": "Auch eine Verkleinerung, etwas altmodischer als -chen."
    },
    {
     "t": "-o",
     "k": "ok",
     "ex": "das Konto · das Video · das Büro",
     "p": "Achtung: {e:die} Disko (und die Mango)"
    },
    {
     "t": "Ge- (ca. 90 %)",
     "k": "ok",
     "ex": "das Getränk · das Gebäude · das Gemüse",
     "p": "Achtung: {e:die} Geschichte, {e:die} Gesundheit, {e:die} Gebühr (und die Geduld)"
    }
   ]
  },
  {
   "type": "grid",
   "title": "Noch mehr Regeln (zum Nachschlagen)",
   "head": [
    "Artikel",
    "Endung / Bedeutung",
    "Beispiele"
   ],
   "rows": [
    [
     "der",
     "-ling, -ismus, -or; Männer und männliche Tiere",
     "der Frühling · der Tourismus · der Motor · der Vater · der Hahn"
    ],
    [
     "die",
     "-schaft, -tät, -ie, -ik; Frauen und weibliche Tiere",
     "die Freundschaft · die Universität · die Energie · die Musik · die Kuh"
    ],
    [
     "das",
     "-um, -ment, -ma; Verben als Nomen",
     "das Museum · das Dokument · das Thema · das Essen · das Schwimmen"
    ]
   ]
  },
  {
   "type": "note",
   "title": "Woher weiß ich den Artikel?",
   "text": "Erst die Endung prüfen, dann die Bedeutung. Bei zusammengesetzten Wörtern zählt das {e:letzte} Wort (das Haus + {e:die} Tür = {e:die} Haustür, Kapitel 47). Und im Plural ist der Artikel immer {e:die}: die Zeitungen, die Brötchen, die Tage. Für Wörter ohne Regel gilt: Lerne jedes Nomen gleich mit Artikel – und mit Plural."
  },
  {
   "type": "merk",
   "text": "{e:-ung, -heit, -keit, -ion, -in} → die · {e:-chen, -lein} → das · Tage, Monate, Wetter, Alkohol, Automarken → der"
  }
 ],
 "examples": [
  "Hast du {e:die} Zeitung von heute?",
  "{e:Das} Kätzchen schläft auf dem Sofa.",
  "{e:Der} Nebel ist heute Morgen sehr dicht.",
  "{e:Die} Ärztin hat jetzt Zeit für dich.",
  "{e:Das} Getränk ist zu süß.",
  "{e:Der} Junge heißt Kato – nicht die Junge!"
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "choice",
   "title": "Endungen und Bedeutungen",
   "instr": "der, die oder das? Schau auf die Endung oder denk an die Bedeutung.",
   "source": {
    "chapter": 49,
    "exercise": "1"
   },
   "items": [
    "((der|die|das)) Whisky",
    "((die|der|das)) Freundlichkeit",
    "((das|der|die)) Kätzchen",
    "((der|die|das)) Audi",
    "((die|der|das)) Wohnung",
    "((das|der|die)) Studio",
    "((der|die|das)) Nebel",
    "((die|der|das)) Station",
    "((das|der|die)) Getränk",
    "((der|die|das)) Donnerstag",
    "((die|der|das)) Ärztin",
    "((das|der|die)) Tischlein",
    "((der|die|das)) Winter",
    "((die|der|das)) Ducati",
    "((das|der|die)) Gebäude",
    "((der|die|das)) Mai",
    "((die|der|das)) Brille",
    "((die|der|das)) Wahrheit"
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "choice",
   "title": "Vier Wörter, ein Artikel",
   "instr": "Alle vier Wörter haben denselben Artikel. Welchen?",
   "source": {
    "chapter": 49,
    "exercise": "2"
   },
   "items": [
    "((der|die|das)): Dienstag, Mai, Winter, Abend",
    "((das|der|die)): Häschen, Tischchen, Bächlein, Kärtchen",
    "((der|die|das)): Likör, Cognac, Prosecco, Whisky",
    "((die|der|das)): Bewegung, Lektion, Erfahrung, Diskussion",
    "((die|der|das)): Tasse, Lampe, Brücke, Straße",
    "((der|die|das)): Nebel, Frost, Hagel, Donner",
    "((der|die|das)): Fiat, Skoda, Seat, Citroën",
    "((die|der|das)): Ducati, Vespa, Harley-Davidson, KTM",
    "((die|der|das)): Köchin, Sängerin, Polizistin, Kellnerin"
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "choice",
   "title": "Artikel und Regel",
   "instr": "Wähle den Artikel und die Regel, die dir hilft.",
   "source": {
    "chapter": 49,
    "exercise": "3"
   },
   "items": [
    "((das|der|die)) Gewürz – Regel: ((Beginn Ge-|Ende -o|Wetter))",
    "((die|der|das)) Reaktion – Regel: ((Ende -ion|Ende -in|Zeitraum))",
    "((der|die|das)) Blitz – Regel: ((Wetter|Alkohol|Beginn Ge-))",
    "((das|der|die)) Vöglein – Regel: ((Ende -lein|Ende -in|Ende -e))",
    "((die|der|das)) Überraschung – Regel: ((Ende -ung|Ende -ion|Ende -chen))",
    "((der|die|das)) Oktober – Regel: ((Zeitraum|Automarke|Wetter))",
    "((der|die|das)) Porsche – Regel: ((Automarke|Ende -e|Motorradmarke))",
    "((die|der|das)) Kellnerin – Regel: ((Ende -in|Ende -ion|Ende -heit/-keit))",
    "((die|der|das)) Kiste – Regel: ((Ende -e|Ende -o|Beginn Ge-))",
    "((die|der|das)) Sicherheit – Regel: ((Ende -heit/-keit|Ende -ung|Ende -lein))",
    "((das|der|die)) Gläschen – Regel: ((Ende -chen|Ende -e|Alkohol))",
    "((die|der|das)) Harley-Davidson – Regel: ((Motorradmarke|Automarke|Ende -in))",
    "((der|die|das)) Sherry – Regel: ((Alkohol|Wetter|Ende -e))",
    "((das|der|die)) Video – Regel: ((Ende -o|Beginn Ge-|Zeitraum))"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Singular mit Artikel",
   "instr": "Wie heißt das Wort im Singular? Schreib den Artikel und das Nomen. (Im Plural ist der Artikel immer die!)",
   "strictCase": true,
   "source": {
    "chapter": 49,
    "exercise": "4"
   },
   "items": [
    "die Zeitungen → [[die]] [[Zeitung]]",
    "die Hütchen → [[das]] [[Hütchen]]",
    "die Stationen → [[die]] [[Station]]",
    "die Kolleginnen → [[die]] [[Kollegin]]",
    "die Vespas → [[die]] [[Vespa]]",
    "die Gespräche → [[das]] [[Gespräch]]",
    "die Brücken → [[die]] [[Brücke]]",
    "die Autos → [[das]] [[Auto]]",
    "die Bächlein → [[das]] [[Bächlein]]",
    "die Schwierigkeiten → [[die]] [[Schwierigkeit]]",
    "die Fiats → [[der]] [[Fiat]]",
    "die Abende → [[der]] [[Abend]]"
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Vier Wörter – ein Außenseiter",
   "instr": "Ergänze bei jedem Wort den Artikel. In jeder Reihe hat ein Wort einen anderen Artikel als die anderen.",
   "source": {
    "chapter": 49,
    "exercise": "5"
   },
   "items": [
    "[[der]] Whisky · [[das]] Bier · [[der]] Cognac · [[der]] Likör",
    "[[der]] Morgen · [[die]] Woche · [[der]] Dienstag · [[der]] Sommer",
    "[[die]] Lampe · [[der]] Junge · [[die]] Tasche · [[die]] Brücke",
    "[[das]] Gemüse · [[das]] Gesicht · [[die]] Geduld · [[das]] Gebäude",
    "[[der]] Nebel · [[die]] Sonne · [[der]] Frost · [[der]] Regen",
    "[[das]] Konto · [[das]] Video · [[die]] Mango · [[das]] Studio",
    "[[die]] Katze · [[die]] Rose · [[der]] Löwe · [[die]] Tasse",
    "[[die]] Ducati · [[die]] Vespa · [[der]] Fiat · [[die]] Harley-Davidson",
    "[[der]] Monat · [[das]] Jahr · [[der]] Tag · [[der]] Winter"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "choice",
   "title": "Ausnahme oder Regel?",
   "instr": "In jeder Reihe passt ein Wort nicht: Sein Artikel ist anders. Welches ist es?",
   "source": {
    "chapter": 49,
    "exercise": "5"
   },
   "items": [
    "Whisky · Bier · Cognac · Likör → ((Bier|Whisky|Cognac|Likör))",
    "Morgen · Woche · Dienstag · Sommer → ((Woche|Morgen|Dienstag|Sommer))",
    "Lampe · Junge · Tasche · Brücke → ((Junge|Lampe|Tasche|Brücke))",
    "Gemüse · Gesicht · Geduld · Gebäude → ((Geduld|Gemüse|Gesicht|Gebäude))",
    "Nebel · Sonne · Frost · Regen → ((Sonne|Nebel|Frost|Regen))",
    "Konto · Video · Mango · Studio → ((Mango|Konto|Video|Studio))",
    "Katze · Rose · Löwe · Tasse → ((Löwe|Katze|Rose|Tasse))",
    "Ducati · Vespa · Fiat · Harley-Davidson → ((Fiat|Ducati|Vespa|Harley-Davidson))",
    "Monat · Jahr · Tag · Winter → ((Jahr|Monat|Tag|Winter))"
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Rate den Artikel",
  "intro": "Sag das Wort mit Artikel. Dann sag, welche Regel hilft.",
  "altLabel": "Regel",
  "items": [
   {
    "cue": [
     [
      "x",
      "newspaper",
      "Zeitung"
     ]
    ],
    "say": "{e:die} Zeitung",
    "alt": "-ung → die."
   },
   {
    "cue": [
     [
      "x",
      "cat",
      "Kätzchen"
     ]
    ],
    "say": "{e:das} Kätzchen",
    "alt": "-chen → das."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Freitag"
     ]
    ],
    "say": "{e:der} Freitag",
    "alt": "Wochentag → der."
   },
   {
    "cue": [
     [
      "x",
      "wind",
      "Wind"
     ]
    ],
    "say": "{e:der} Wind",
    "alt": "Wetter → der."
   },
   {
    "cue": [
     [
      "x",
      "heart",
      "Freiheit"
     ]
    ],
    "say": "{e:die} Freiheit",
    "alt": "-heit → die."
   },
   {
    "cue": [
     [
      "x",
      "cup-soda",
      "Getränk"
     ]
    ],
    "say": "{e:das} Getränk",
    "alt": "Ge- → meistens das."
   },
   {
    "cue": [
     [
      "x",
      "beer",
      "Bier"
     ]
    ],
    "say": "{e:das} Bier",
    "alt": "Ausnahme! Alkohol ist sonst der."
   },
   {
    "cue": [
     [
      "x",
      "user-round",
      "Junge"
     ]
    ],
    "say": "{e:der} Junge",
    "alt": "Ausnahme! -e ist meistens die, aber männliche Personen sind der."
   }
  ]
 },
 "source": {
  "chapter": 49,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => {
    const box = (x, art, c, words) => `<g><path d="M${x - 70} 180h140l-12 120h-116z" fill="var(--${c}-s)" stroke="var(--${c})" stroke-width="3"/><text x="${x}" y="262" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="34" fill="var(--${c})">${art}</text>
${words.map((w, i) => `<g transform="translate(${x + (i - 1) * 34} ${70 + i * 30}) rotate(${(i - 1) * 9})"><rect x="${-w.length * 5 - 10}" y="-15" width="${w.length * 10 + 20}" height="30" rx="8" fill="var(--card)" stroke="var(--${c})" stroke-width="2"/><text y="6" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="15" fill="var(--${c})">${w}</text></g>`).join('')}</g>`;
    return K.svg(`<rect width="520" height="360" fill="var(--sky1)"/>` + box(95, 'der', 'der', ['-er', '-ling', 'Montag']) + box(260, 'die', 'die', ['-ung', '-heit', '-ion']) + box(425, 'das', 'das', ['-chen', '-um', '-ment']) +
      `<rect y="300" width="520" height="60" fill="var(--floor)"/>`, 'Drei Kisten: der, die, das. Endungen fliegen in die passende Kiste.');
  } }));
