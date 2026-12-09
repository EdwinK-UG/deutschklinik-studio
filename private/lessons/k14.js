/* Kapitel 14 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 14,
 "level": "A1",
 "group": "Nomen und Artikel",
 "title": "Plural der Nomen",
 "kicker": "Ein Apfel, zwei Äpfel …",
 "intro": "Im Plural ist der Artikel immer <b>die</b> – egal ob der, das oder die im Singular. Das Nomen bekommt eine von <b>fünf Endungen</b>: -(e)n, -e, -er, -s oder keine Endung, oft auch einen <b>Umlaut</b>. Einige Wörter haben gar keinen Plural, andere gar keinen Singular.",
 "hero": "Ein Apfel, zwei {e:Äpfel} und drei {e:Bananen}, bitte!",
 "lemmas": {
  "Äpfel": "Apfel",
  "Bananen": "Banane",
  "Brüder": "Bruder",
  "Kinder": "Kind",
  "Bücher": "Buch",
  "Freundinnen": "Freundin",
  "Autos": "Auto",
  "Hunde": "Hund",
  "Löwen": "Löwe",
  "Häuser": "Haus",
  "Züge": "Zug",
  "Nächte": "Nacht",
  "Wälder": "Wald",
  "Kinos": "Kino",
  "Teams": "Team",
  "Museen": "Museum",
  "Zentren": "Zentrum",
  "Themen": "Thema",
  "Firmen": "Firma",
  "Sängerinnen": "Sängerin",
  "Zeitungen": "Zeitung",
  "Kerzen": "Kerze",
  "Motoren": "Motor",
  "Tage": "Tag",
  "Bilder": "Bild",
  "Koffer": "Koffer",
  "Mädchen": "Mädchen",
  "Handys": "Handy"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Im Plural heißt der Artikel immer die",
   "min": "12rem",
   "items": [
    {
     "t": "der → die",
     "k": "n",
     "ex": "der Löwe – {e:die} Löwen"
    },
    {
     "t": "das → die",
     "k": "d",
     "ex": "das Haus – {e:die} Häuser"
    },
    {
     "t": "die → die",
     "k": "a",
     "ex": "die Kerze – {e:die} Kerzen"
    }
   ],
   "foot": "Mit ein oder eine im Singular (ein Haus) steht im Plural <b>kein Artikel</b>: Häuser. Negativ: <b>keine</b> Häuser."
  },
  {
   "type": "grid",
   "title": "Die fünf Pluralendungen",
   "head": [
    "Endung",
    "Beispiele",
    "Typisch für …"
   ],
   "rows": [
    [
     "-(e)n",
     "die Zeitung – die Zeitung{e:en} · die Kerze – die Kerze{e:n} · der Motor – die Motor{e:en}",
     "alle Nomen auf -ung, -heit, -keit, -ion, -ie, -or · fast alle Nomen auf -e · viele feminine Nomen · die häufigste Endung"
    ],
    [
     "-in → -innen",
     "die Sängerin – die Sängerin{e:nen}",
     "alle weiblichen Personen auf -in"
    ],
    [
     "-e",
     "der Tag – die Tag{e:e} · der Zug – die Z{e:ü}g{e:e} · die Nacht – die N{e:ä}cht{e:e}",
     "viele kurze Nomen, oft maskulin"
    ],
    [
     "-er",
     "das Bild – die Bild{e:er} · das Haus – die H{e:äu}s{e:er} · der Wald – die W{e:ä}ld{e:er}",
     "die meisten kurzen Nomen mit das · manche Nomen mit der · kein Nomen mit die"
    ],
    [
     "– (keine Endung)",
     "der Koffer – die Koffer · der Apfel – die {e:Ä}pfel · das Mädchen – die Mädchen",
     "viele Nomen auf -er, -en, -el · alle Nomen auf -chen und -lein"
    ],
    [
     "-s",
     "das Kino – die Kino{e:s} · das Handy – die Handy{e:s} · der Lkw – die Lkw{e:s} · das Team – die Team{e:s}",
     "Nomen auf -a, -i, -o, -u, -y · alle Abkürzungen · viele Fremdwörter"
    ]
   ],
   "foot": "Das sind Tendenzen, keine festen Regeln für jedes Wort. Darum gilt: Lerne jedes Nomen mit Artikel <b>und</b> Plural."
  },
  {
   "type": "merk",
   "text": "Umlaut: a, o, u, au werden oft zu {e:ä, ö, ü, äu} – bei -e, -er und ohne Endung. Bei -s gibt es nie einen Umlaut, bei -(e)n fast nie."
  },
  {
   "type": "grid",
   "title": "Achtung: Fremdwörter mit besonderem Plural",
   "head": [
    "Muster",
    "Beispiele"
   ],
   "rows": [
    [
     "-um → -en",
     "das Museum – die Muse{e:en} · das Zentrum – die Zentr{e:en} · das Studium – die Studi{e:en}"
    ],
    [
     "-um → -a",
     "das Praktikum – die Praktik{e:a} · das Visum – die Vis{e:a}"
    ],
    [
     "-a → -en",
     "die Firma – die Firm{e:en} · das Thema – die Them{e:en}"
    ],
    [
     "-is → -en",
     "die Praxis – die Prax{e:en}"
    ],
    [
     "-o → -en",
     "das Konto – die Kont{e:en}"
    ],
    [
     "-us → -en",
     "das Virus – die Vir{e:en}"
    ]
   ],
   "foot": "Hier ändert sich nicht nur das Ende: Ein Teil des Wortes fällt weg, dann kommt die neue Endung."
  },
  {
   "type": "note",
   "title": "Kein Plural",
   "text": "Manche Nomen gibt es nur im Singular: Gefühle und Ideen wie die Freude oder die Gesundheit, Stoffe und Materialien wie das Mehl, die Wolle oder das Eisen, Sammelwörter wie das Personal oder das Geschirr und Infinitive als Nomen wie das Lesen oder das Kochen. Brauchst du doch eine Mehrzahl, hilft ein anderes Wort: zwei Sorten Mehl, drei Stück Seife."
  },
  {
   "type": "note",
   "title": "Kein Singular",
   "text": "Andere Nomen gibt es nur im Plural: manche Länder und Gebirge wie die USA, die Niederlande oder die Anden, Sammelwörter wie die Eltern, die Leute oder die Möbel (ein Teil: das Möbelstück) und die Ferien."
  },
  {
   "type": "cards",
   "title": "Wie viele Pluralendungen gibt es?",
   "min": "14rem",
   "items": [
    {
     "t": "Fünf Grundformen",
     "k": "ac",
     "p": "-(e)n, -e, -er, -s und ohne Endung – dazu oft ein Umlaut und ein paar Fremdwörter mit eigenem Plural."
    },
    {
     "t": "So steht es im Wörterbuch",
     "k": "ok",
     "p": "der Tag, <b>-e</b> · das Haus, <b>¨-er</b> · der Koffer, <b>-</b> · das Kino, <b>-s</b> · die Zeitung, <b>-en</b>. Das Zeichen ¨ heißt: mit Umlaut."
    }
   ]
  }
 ],
 "examples": [
  "Ich habe zwei {e:Brüder} und eine Schwester.",
  "Die {e:Kinder} spielen im Garten.",
  "Wie viele {e:Äpfel} möchten Sie?",
  "Im Regal stehen viele {e:Bücher}.",
  "Meine {e:Freundinnen} kommen heute Abend.",
  "In der Stadt gibt es drei {e:Kinos} und zwei {e:Museen}.",
  "Meine Eltern haben zwei {e:Hunde}.",
  "Die {e:Mädchen} tragen rote {e:Koffer}."
 ],
 "exercises": [
  {
   "id": "u2",
   "type": "choice",
   "title": "Mit oder ohne Endung?",
   "instr": "Bekommt das Nomen im Plural eine Endung? Ein Umlaut allein zählt nicht als Endung.",
   "source": {
    "chapter": 14,
    "exercise": "1"
   },
   "items": [
    "der Koffer: ((ohne Endung|mit Endung))",
    "das Messer: ((ohne Endung|mit Endung))",
    "der Teppich: ((mit Endung|ohne Endung))",
    "das Fenster: ((ohne Endung|mit Endung))",
    "die Gabel: ((mit Endung|ohne Endung))",
    "das Kätzchen: ((ohne Endung|mit Endung))",
    "der Sänger: ((ohne Endung|mit Endung))",
    "die Kerze: ((mit Endung|ohne Endung))",
    "der Kuchen: ((ohne Endung|mit Endung))",
    "das Auto: ((mit Endung|ohne Endung))",
    "der Hund: ((mit Endung|ohne Endung))",
    "das Zimmer: ((ohne Endung|mit Endung))",
    "der Apfel: ((ohne Endung|mit Endung))",
    "die Zeitung: ((mit Endung|ohne Endung))",
    "der Onkel: ((ohne Endung|mit Endung))"
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "fill",
   "title": "Welche Endung?",
   "instr": "-(e)n, -nen, -s oder -e? Schreib nur die Buchstaben, die im Plural neu dazukommen (Lehrerin → Lehrerinnen: nen).",
   "source": {
    "chapter": 14,
    "exercise": "2"
   },
   "items": [
    "das Café – die Café[[s]]",
    "der Tag – die Tag[[e]]",
    "die Möglichkeit – die Möglichkeit[[en]]",
    "das Handy – die Handy[[s]]",
    "die Rechnung – die Rechnung[[en]]",
    "die Station – die Station[[en]]",
    "das Jahr – die Jahr[[e]]",
    "die Ärztin – die Ärztin[[nen]]",
    "die Straße – die Straße[[n]]",
    "die Mama – die Mama[[s]]",
    "die Minute – die Minute[[n]]",
    "die Universität – die Universität[[en]]",
    "die Situation – die Situation[[en]]",
    "der Kollege – die Kollege[[n]]",
    "die Brille – die Brille[[n]]",
    "der Opa – die Opa[[s]]",
    "die Freundin – die Freundin[[nen]]",
    "der Neffe – die Neffe[[n]]",
    "das Team – die Team[[s]]",
    "das Problem – die Problem[[e]]",
    "die Bedeutung – die Bedeutung[[en]]",
    "die Schwierigkeit – die Schwierigkeit[[en]]",
    "der Tisch – die Tisch[[e]]",
    "der Chef – die Chef[[s]]"
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Wie heißt der Singular?",
   "instr": "Schreib das Nomen im Singular. Achtung: Nomen schreibt man groß.",
   "strictCase": true,
   "source": {
    "chapter": 14,
    "exercise": "3"
   },
   "items": [
    "die Häuser – das [[Haus]]",
    "die Wälder – der [[Wald]]",
    "die Mädchen – das [[Mädchen]]",
    "die Schiffe – das [[Schiff]]",
    "die Dörfer – das [[Dorf]]",
    "die Studentinnen – die [[Studentin]]",
    "die Hunde – der [[Hund]]",
    "die Autos – das [[Auto]]",
    "die Söhne – der [[Sohn]]",
    "die Züge – der [[Zug]]",
    "die Kameras – die [[Kamera]]",
    "die Prüfungen – die [[Prüfung]]",
    "die Meinungen – die [[Meinung]]",
    "die Töchter – die [[Tochter]]"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "choice",
   "title": "Welches Nomen hat keinen Plural?",
   "instr": "In jedem Paar hat ein Nomen keinen Plural. Wähle es.",
   "source": {
    "chapter": 14,
    "exercise": "4"
   },
   "items": [
    "Kein Plural: ((die Butter|das Brot))",
    "Kein Plural: ((der Schmuck|der Ring))",
    "Kein Plural: ((das Obst|der Apfel))",
    "Kein Plural: ((der Müll|die Mülltonne))",
    "Kein Plural: ((die Kleidung|die Hose))",
    "Kein Plural: ((der Schnee|die Wolke))",
    "Kein Plural: ((der Durst|das Getränk))",
    "Kein Plural: ((das Glück|die Chance))",
    "Kein Plural: ((das Silber|die Münze))",
    "Kein Plural: ((der Lärm|das Geräusch))",
    "Kein Plural: ((das Schwimmen|der Schwimmer))",
    "Kein Plural: ((die Ruhe|die Pause))"
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "choice",
   "title": "Welches Nomen hat keinen Singular?",
   "instr": "In jedem Paar gibt es ein Nomen nur im Plural. Wähle es.",
   "source": {
    "chapter": 14,
    "exercise": "5"
   },
   "items": [
    "Nur Plural: ((die Kosten|die Preise))",
    "Nur Plural: ((die Philippinen|die Inseln))",
    "Nur Plural: ((die Leute|die Menschen))",
    "Nur Plural: ((die Niederlande|die Länder))",
    "Nur Plural: ((die Shorts|die Hosen))",
    "Nur Plural: ((die Flitterwochen|die Wochen))"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "fill",
   "title": "Eine Bestellung für die Sprachschule",
   "instr": "Die Sprachschule bestellt neue Sachen. Schreib das Nomen im Plural – mit Endung und Umlaut, wenn nötig.",
   "strictCase": true,
   "frame": "form",
   "subject": "Bestellung · Sprachschule Lingua",
   "source": {
    "chapter": 14,
    "exercise": "6"
   },
   "items": [
    "15 × Bürostuhl: 15 [[Bürostühle]]",
    "6 × Tafel: 6 [[Tafeln]]",
    "4 × Regal: 4 [[Regale]]",
    "3 × Drucker: 3 [[Drucker]]",
    "2 × Laptop: 2 [[Laptops]]",
    "30 × Heft: 30 [[Hefte]]",
    "20 × Wörterbuch: 20 [[Wörterbücher]]",
    "10 × Schere: 10 [[Scheren]]",
    "4 × Papierkorb: 4 [[Papierkörbe]]",
    "25 × USB-Stick: 25 [[USB-Sticks]]"
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Auf dem Markt",
  "intro": "Sag die Zahl und das Nomen im Plural. Dann bestell im ganzen Satz.",
  "altLabel": "Bestellen",
  "items": [
   {
    "cue": [
     [
      "x",
      "apple",
      "3 × der Apfel"
     ]
    ],
    "say": "drei {e:Äpfel}",
    "alt": "Ich möchte drei {e:Äpfel}, bitte."
   },
   {
    "cue": [
     [
      "x",
      "banana",
      "6 × die Banane"
     ]
    ],
    "say": "sechs {e:Bananen}",
    "alt": "Sechs {e:Bananen}, bitte!"
   },
   {
    "cue": [
     [
      "x",
      "egg",
      "10 × das Ei"
     ]
    ],
    "say": "zehn {e:Eier}",
    "alt": "Ich brauche zehn {e:Eier}."
   },
   {
    "cue": [
     [
      "x",
      "carrot",
      "1 Kilo × die Karotte"
     ]
    ],
    "say": "ein Kilo {e:Karotten}",
    "alt": "Ein Kilo {e:Karotten}, bitte."
   },
   {
    "cue": [
     [
      "x",
      "citrus",
      "4 × die Zitrone"
     ]
    ],
    "say": "vier {e:Zitronen}",
    "alt": "Haben Sie auch {e:Zitronen}?"
   },
   {
    "cue": [
     [
      "x",
      "croissant",
      "5 × das Brötchen"
     ]
    ],
    "say": "fünf {e:Brötchen}",
    "alt": "Fünf {e:Brötchen}, bitte."
   },
   {
    "cue": [
     [
      "x",
      "cherry",
      "500 g × die Kirsche"
     ]
    ],
    "say": "ein Pfund {e:Kirschen}",
    "alt": "Ich nehme ein Pfund {e:Kirschen}."
   },
   {
    "cue": [
     [
      "x",
      "salad",
      "2 × der Salat"
     ]
    ],
    "say": "zwei {e:Salate}",
    "alt": "Zwei {e:Salate}, bitte."
   }
  ]
 },
 "source": {
  "chapter": 14,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room(false) +
    `<g>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${40 + i * 56} 70h56v34q-28 16-56 0z" fill="${i % 2 ? 'var(--card)' : 'var(--die)'}"/>`).join('')}<rect x="40" y="62" width="448" height="10" rx="4" fill="var(--wood)"/><rect x="58" y="72" width="8" height="170" fill="var(--wood)"/><rect x="462" y="72" width="8" height="170" fill="var(--wood)"/></g>` +
    K.shadow(330, 40) + K.person({ x: 330, y: 300, shirt: 'var(--akk)', apron: 'var(--card)', skin: 3, hair: 'short', hc: 'var(--hair2)', armL: 'front', face: 'open' }) +
    K.table(300, 238, 300) + K.apples(196, 238, 5) + K.bananas(286, 238) + K.oranges(370, 238) +
    K.shadow(96) + K.person({ x: 96, shirt: 'var(--dat)', skin: 1, hair: 'long', hc: 'var(--hair2)', armR: 'front' }) +
    K.bubble(120, 132, 'Drei *Bananen*, bitte!', { tail: 'l' }) + K.bubble(352, 108, 'Und zwei *Äpfel*?', { tail: 'c' }),
    'Am Marktstand: Eine Kundin möchte drei Bananen. Der Verkäufer fragt: Und zwei Äpfel?') }));
