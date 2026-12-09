/* Kapitel 65 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 65,
 "level": "B1",
 "group": "Passiv, Futur und werden",
 "title": "Die vielen Gesichter von werden",
 "kicker": "Prozess, Passiv oder Futur?",
 "intro": "werden ist ein Verb mit drei Aufgaben: Allein bedeutet es eine <b>Veränderung</b> (Sie wird Ärztin.). Mit dem <b>Partizip II</b> bildet es das <b>Passiv</b>, mit dem <b>Infinitiv</b> das <b>Futur</b> (Zukunft oder Vermutung). Der Trick: Schau ans Satzende!",
 "hero": "Sie {v:wird} Ärztin. – Sie {v:wird} {t:studieren}. – Sie {v:wird} {t:gefragt}.",
 "lemmas": {
  "wird": "werden",
  "würde": "werden",
  "geworden": "werden",
  "worden": "werden",
  "wirst": "werden"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Drei Funktionen – drei Baupläne",
   "head": [
    "Funktion",
    "Bauplan",
    "Präsens",
    "Perfekt"
   ],
   "rows": [
    [
     "Prozess (werden als normales Verb)",
     "werden + Nomen / Adjektiv",
     "Kato {v:wird} Koch. Es {v:wird} warm.",
     "Kato {v:ist} Koch {t:geworden}. Es {v:ist} warm {t:geworden}."
    ],
    [
     "Passiv",
     "werden + Partizip II",
     "Das Brot {v:wird} {t:gebacken}.",
     "Das Brot {v:ist} {t:gebacken worden}."
    ],
    [
     "Zukunft / Vermutung (Futur I)",
     "werden + Infinitiv",
     "Es {v:wird} morgen {t:schneien}. Er {v:wird} wohl {t:schlafen}.",
     "–"
    ]
   ],
   "foot": "Mehr zum Passiv in den Kapiteln 62 und 63, mehr zum Futur in Kapitel 64."
  },
  {
   "type": "cards",
   "title": "Was passiert hier?",
   "min": "14rem",
   "items": [
    {
     "t": "Prozess",
     "k": "n",
     "icon": "trending-up",
     "p": "Etwas oder jemand <b>verändert sich</b>: einen Beruf bekommen, älter, größer, krank, dunkel … Danach steht ein Nomen oder ein Adjektiv.",
     "ex": "Im Herbst {v:werden} die Blätter gelb."
    },
    {
     "t": "Passiv",
     "k": "d",
     "icon": "hammer",
     "p": "Mit jemandem oder etwas <b>wird etwas gemacht</b>. Am Ende steht das Partizip II.",
     "ex": "Die Blätter {v:werden} {t:zusammengefegt}."
    },
    {
     "t": "Zukunft",
     "k": "ac",
     "icon": "calendar",
     "p": "Etwas <b>passiert später</b> – typisch für Nachrichten und Prognosen. Am Ende steht der Infinitiv.",
     "ex": "Morgen {v:wird} es {t:regnen}."
    },
    {
     "t": "Vermutung",
     "k": "ok",
     "icon": "circle-help",
     "p": "Du <b>vermutest</b> etwas, oft mit wohl oder wahrscheinlich. Am Ende steht der Infinitiv.",
     "ex": "Sie {v:wird} wohl müde {t:sein}."
    }
   ],
   "foot": "Und <b>würde</b>? Das ist der Konjunktiv II von werden (Ich würde gern kommen.) – siehe Kapitel 60 und 61."
  },
  {
   "type": "grid",
   "title": "Im Perfekt: geworden oder worden?",
   "head": [
    "Funktion",
    "Partizip von werden",
    "Beispiel"
   ],
   "rows": [
    [
     "Prozess",
     "{e:geworden}",
     "Mein Bruder {v:ist} Lehrer {t:geworden}."
    ],
    [
     "Passiv",
     "{e:worden} (ohne ge-)",
     "Mein Bruder {v:ist} {t:befördert worden}."
    ]
   ],
   "foot": "Beide Perfekt-Formen bilden das Perfekt mit <b>sein</b>. <b>worden</b> steht immer direkt nach einem anderen Partizip II (befördert worden). <b>geworden</b> steht nach einem Nomen oder Adjektiv (Lehrer geworden, alt geworden)."
  },
  {
   "type": "slots",
   "title": "Ich werde alt, operiert, operiert werden …?",
   "rows": [
    [
     [
      "Ich",
      "n",
      "Subjekt"
     ],
     [
      "werde",
      "v",
      "Prozess"
     ],
     [
      "langsam",
      "x",
      ""
     ],
     [
      "alt.",
      "x",
      "Adjektiv"
     ]
    ],
    [
     [
      "Ich",
      "n",
      "Subjekt"
     ],
     [
      "werde",
      "v",
      "Passiv"
     ],
     [
      "morgen",
      "x",
      ""
     ],
     [
      "operiert.",
      "vt",
      "Partizip II"
     ]
    ],
    [
     [
      "Ich",
      "n",
      "Subjekt"
     ],
     [
      "werde",
      "v",
      "Futur"
     ],
     [
      "morgen",
      "x",
      ""
     ],
     [
      "operiert werden.",
      "vt",
      "Partizip II + werden"
     ]
    ]
   ],
   "note": "Im dritten Satz steht werden zweimal: Das erste <b>werde</b> macht das Futur, am Ende steht der Passiv-Infinitiv <b>operiert werden</b>. Das ist Futur im Passiv – sehr formell. Im Alltag sagt man meistens einfach: Ich werde morgen operiert."
  },
  {
   "type": "merk",
   "text": "Schau ans Satzende: Nomen / Adjektiv → Prozess · {t:Partizip II} → Passiv · {t:Infinitiv} → Zukunft / Vermutung"
  }
 ],
 "examples": [
  "Im Herbst {v:werden} die Blätter gelb.",
  "Mein Bruder {v:wird} Koch.",
  "Wir {v:werden} im Sommer {t:heiraten}.",
  "Die Post {v:wird} um neun Uhr {t:gebracht}.",
  "Das {v:wird} wohl Mama {t:sein}.",
  "Er {v:ist} sehr müde {t:geworden}.",
  "Der Dieb {v:ist} gestern {t:gefasst worden}.",
  "Die Straße {v:wird} nächstes Jahr {t:erneuert werden}."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "choice",
   "title": "Welche Funktion?",
   "instr": "Welche Funktion hat werden in diesem Satz? Wähle.",
   "source": {
    "chapter": 65,
    "exercise": "1"
   },
   "items": [
    "Meine Tochter möchte Tierärztin werden. – ((Prozess|Passiv|Futur I: Zukunft oder Vermutung))",
    "Heute Abend wird es wohl ein Gewitter geben. – ((Futur I: Zukunft oder Vermutung|Prozess|Passiv))",
    "Wenn du so weitermachst, wirst du noch krank. – ((Prozess|Passiv|Futur I: Zukunft oder Vermutung))",
    "Die Konferenz wird nächste Woche in Genf stattfinden. – ((Futur I: Zukunft oder Vermutung|Prozess|Passiv))",
    "Die Kartoffeln werden geschält. – ((Passiv|Prozess|Futur I: Zukunft oder Vermutung))",
    "Die Pflanzen müssen gegossen werden. – ((Passiv|Prozess|Futur I: Zukunft oder Vermutung))",
    "Im Herbst werden die Tage kürzer. – ((Prozess|Passiv|Futur I: Zukunft oder Vermutung))",
    "Es klingelt. Das wird wohl der Postbote sein. – ((Futur I: Zukunft oder Vermutung|Prozess|Passiv))",
    "Der Patient wird gerade operiert. – ((Passiv|Prozess|Futur I: Zukunft oder Vermutung))"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Ergänze werden",
   "instr": "Ergänze die Verben aus der Klammer in der richtigen Form.",
   "source": {
    "chapter": 65,
    "exercise": "2a"
   },
   "items": [
    "(werden • besuchen) Die Ministerin [[wird]] im Mai Kenia [[besuchen]].",
    "(werden) Wenn ich jeden Abend so lange am Handy sitze, [[werde]] ich bestimmt kurzsichtig.",
    "(wollen • werden) Mein Bruder macht ein Praktikum im Hotel, denn er [[will]] Koch [[werden]].",
    "(werden • herstellen) In dieser Fabrik [[werden]] jeden Tag 5000 Flaschen [[hergestellt]].",
    "(werden) Wenn es dunkel [[wird]], gehen die Straßenlampen an.",
    "(werden • schneiden) Die Zwiebeln [[werden]] klein [[geschnitten]].",
    "(werden) Warum [[wirst]] du plötzlich so blass?",
    "(werden • abstimmen) Am Freitag [[wird]] der Stadtrat über den neuen Radweg [[abstimmen]].",
    "(werden • reparieren) Die Heizung [[wird]] gerade [[repariert]].",
    "(werden • abfahren) Der Bus nach Kampala [[wird]] heute eine halbe Stunde später [[abfahren]].",
    "(werden • sein) Ist Jonas schon zu Hause? – Ja, er [[wird]] wohl schon zu Hause [[sein]].",
    "(werden) Meine Oma [[wird]] nächste Woche 90 Jahre alt."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "choice",
   "title": "Und welche Funktion?",
   "instr": "Hier sind die Sätze aus der Übung davor. Welche Funktion hat werden?",
   "source": {
    "chapter": 65,
    "exercise": "2b"
   },
   "items": [
    "Die Ministerin wird im Mai Kenia besuchen. – ((Futur I: Zukunft oder Vermutung|Prozess|Passiv))",
    "Wenn ich jeden Abend so lange am Handy sitze, werde ich bestimmt kurzsichtig. – ((Prozess|Passiv|Futur I: Zukunft oder Vermutung))",
    "Mein Bruder macht ein Praktikum im Hotel, denn er will Koch werden. – ((Prozess|Passiv|Futur I: Zukunft oder Vermutung))",
    "In dieser Fabrik werden jeden Tag 5000 Flaschen hergestellt. – ((Passiv|Prozess|Futur I: Zukunft oder Vermutung))",
    "Wenn es dunkel wird, gehen die Straßenlampen an. – ((Prozess|Passiv|Futur I: Zukunft oder Vermutung))",
    "Die Zwiebeln werden klein geschnitten. – ((Passiv|Prozess|Futur I: Zukunft oder Vermutung))",
    "Warum wirst du plötzlich so blass? – ((Prozess|Passiv|Futur I: Zukunft oder Vermutung))",
    "Am Freitag wird der Stadtrat über den neuen Radweg abstimmen. – ((Futur I: Zukunft oder Vermutung|Prozess|Passiv))",
    "Die Heizung wird gerade repariert. – ((Passiv|Prozess|Futur I: Zukunft oder Vermutung))",
    "Der Bus nach Kampala wird heute eine halbe Stunde später abfahren. – ((Futur I: Zukunft oder Vermutung|Prozess|Passiv))",
    "Ist Jonas schon zu Hause? – Ja, er wird wohl schon zu Hause sein. – ((Futur I: Zukunft oder Vermutung|Prozess|Passiv))",
    "Meine Oma wird nächste Woche 90 Jahre alt. – ((Prozess|Passiv|Futur I: Zukunft oder Vermutung))"
   ],
   "perGap": true
  },
  {
   "id": "u9",
   "type": "type",
   "title": "Zweimal werden: Futur im Passiv",
   "instr": "Schreib den Satz im Passiv. Die Zukunft bleibt: werden + Partizip II + werden.",
   "source": {
    "chapter": 65,
    "exercise": "2a"
   },
   "items": [
    {
     "q": "Man wird die Straße nächstes Jahr erneuern.",
     "pre": "Die Straße",
     "end": ".",
     "ok": [
      "wird nächstes Jahr erneuert werden"
     ]
    },
    {
     "q": "Man wird mich morgen operieren.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "werde morgen operiert werden"
     ]
    },
    {
     "q": "Man wird die Gewinner am Abend bekannt geben.",
     "pre": "Die Gewinner",
     "end": ".",
     "ok": [
      "werden am Abend bekannt gegeben werden",
      "werden am Abend bekanntgegeben werden"
     ]
    },
    {
     "q": "Man wird dich bestimmt vermissen.",
     "pre": "Du",
     "end": ".",
     "ok": [
      "wirst bestimmt vermisst werden"
     ]
    },
    {
     "q": "Man wird das alte Kino abreißen.",
     "pre": "Das alte Kino",
     "end": ".",
     "ok": [
      "wird abgerissen werden"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "choice",
   "title": "Prozess oder Passiv?",
   "instr": "Jede Zeile hat zwei Sätze. Welche Funktion hat werden – Prozess oder Passiv?",
   "source": {
    "chapter": 65,
    "exercise": "3a"
   },
   "items": [
    "Die Milch wird sauer. ((Prozess|Passiv)) – Die Milch wird weggeschüttet. ((Passiv|Prozess))",
    "Das Wasser wird heiß. ((Prozess|Passiv)) – Der Tee wird gekocht. ((Passiv|Prozess))",
    "Die Kinder werden müde. ((Prozess|Passiv)) – Die Kinder werden ins Bett gebracht. ((Passiv|Prozess))",
    "Es wird windig. ((Prozess|Passiv)) – Die Fenster werden geschlossen. ((Passiv|Prozess))",
    "Der Hund wird alt. ((Prozess|Passiv)) – Er wird nur noch kurz ausgeführt. ((Passiv|Prozess))",
    "Ein Fehler wird gefunden. ((Passiv|Prozess)) – Der Chef wird wütend. ((Prozess|Passiv))",
    "Der Kuchen wird gebacken. ((Passiv|Prozess)) – Die Küche wird warm. ((Prozess|Passiv))",
    "Lena wird Lehrerin. ((Prozess|Passiv)) – Sie wird an einer Schule in Graz eingestellt. ((Passiv|Prozess))"
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Jetzt im Perfekt",
   "instr": "Schreib die Sätze aus der Übung davor im Perfekt. Achtung: Prozess → geworden, Passiv → worden.",
   "source": {
    "chapter": 65,
    "exercise": "3b"
   },
   "items": [
    {
     "q": "Die Milch wird sauer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Milch ist sauer geworden"
     ]
    },
    {
     "q": "Die Milch wird weggeschüttet.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Milch ist weggeschüttet worden"
     ]
    },
    {
     "q": "Das Wasser wird heiß.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Wasser ist heiß geworden"
     ]
    },
    {
     "q": "Der Tee wird gekocht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Tee ist gekocht worden"
     ]
    },
    {
     "q": "Die Kinder werden müde.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kinder sind müde geworden"
     ]
    },
    {
     "q": "Die Kinder werden ins Bett gebracht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kinder sind ins Bett gebracht worden"
     ]
    },
    {
     "q": "Es wird windig.",
     "pre": "",
     "end": ".",
     "ok": [
      "Es ist windig geworden"
     ]
    },
    {
     "q": "Die Fenster werden geschlossen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Fenster sind geschlossen worden"
     ]
    },
    {
     "q": "Der Hund wird alt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Hund ist alt geworden"
     ]
    },
    {
     "q": "Er wird nur noch kurz ausgeführt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er ist nur noch kurz ausgeführt worden"
     ]
    },
    {
     "q": "Ein Fehler wird gefunden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein Fehler ist gefunden worden"
     ]
    },
    {
     "q": "Der Chef wird wütend.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Chef ist wütend geworden"
     ]
    },
    {
     "q": "Der Kuchen wird gebacken.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Kuchen ist gebacken worden"
     ]
    },
    {
     "q": "Die Küche wird warm.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Küche ist warm geworden"
     ]
    },
    {
     "q": "Lena wird Lehrerin.",
     "pre": "",
     "end": ".",
     "ok": [
      "Lena ist Lehrerin geworden"
     ]
    },
    {
     "q": "Sie wird an einer Schule in Graz eingestellt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie ist an einer Schule in Graz eingestellt worden"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "type": "choice",
   "title": "geworden oder worden?",
   "instr": "Wähle worden oder geworden. Wähle dann die Funktion von werden.",
   "source": {
    "chapter": 65,
    "exercise": "4"
   },
   "items": [
    "Letzte Woche ist unser Auto abgeschleppt ((worden|geworden)). – ((Passiv|Prozess))",
    "Gestern hatte Oma Geburtstag. Sie ist 85 ((geworden|worden))! – ((Prozess|Passiv))",
    "Leider bin ich zu der Feier nicht eingeladen ((worden|geworden)). – ((Passiv|Prozess))",
    "In den letzten Jahren sind immer weniger Briefe geschrieben ((worden|geworden)). – ((Passiv|Prozess))",
    "Ihre Tochter ist Pilotin ((geworden|worden)). – ((Prozess|Passiv))",
    "Das Wetter ist plötzlich schlecht ((geworden|worden)). – ((Prozess|Passiv))",
    "1994 ist Nelson Mandela Präsident von Südafrika ((geworden|worden)). – ((Prozess|Passiv))",
    "Vier Jahre vorher war er aus dem Gefängnis entlassen ((worden|geworden)). – ((Passiv|Prozess))",
    "Der Kuchen ist leider ziemlich trocken ((geworden|worden)). – ((Prozess|Passiv))"
   ],
   "perGap": true
  },
  {
   "id": "u8",
   "type": "fill",
   "title": "Amaras Weg zum Traumberuf",
   "instr": "Ergänze werden in der richtigen Form: werden, wird, worden oder geworden.",
   "source": {
    "chapter": 65,
    "exercise": "5"
   },
   "items": [
    "Als Kind wollte Amara unbedingt Tierärztin [[werden]].",
    "Doch in der Oberstufe ist Biologie für sie immer schwerer [[geworden]].",
    "Ihre Noten sind von den Lehrern oft kritisiert [[worden]].",
    "Sie ist darüber immer stiller [[geworden]].",
    "Dann hat sie ein Praktikum in einer Bäckerei gemacht. Nach der Ausbildung ist sie von einem bekannten Café übernommen [[worden]].",
    "Heute [[wird]] sie von allen Gästen gelobt.",
    "Und bald [[wird]] sie ihre eigene Bäckerei eröffnen.",
    "Amara ist doch noch sehr glücklich [[geworden]] – und ihre Eltern sind stolz auf sie."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Viermal werden",
  "intro": "Lies die Funktion und die Wörter und sag den ganzen Satz mit werden.",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "e",
      "",
      "Prozess"
     ],
     [
      "x",
      "baby",
      "das Baby · groß"
     ]
    ],
    "say": "Das Baby {v:wird} groß."
   },
   {
    "cue": [
     [
      "e",
      "",
      "Prozess"
     ],
     [
      "x",
      "graduation-cap",
      "Wanjiru · Ingenieurin (Perfekt)"
     ]
    ],
    "say": "Wanjiru {v:ist} Ingenieurin {t:geworden}."
   },
   {
    "cue": [
     [
      "e",
      "",
      "Passiv"
     ],
     [
      "x",
      "pizza",
      "die Pizza · liefern"
     ]
    ],
    "say": "Die Pizza {v:wird} {t:geliefert}."
   },
   {
    "cue": [
     [
      "e",
      "",
      "Passiv"
     ],
     [
      "x",
      "mail",
      "der Brief · schon · abschicken (Perfekt)"
     ]
    ],
    "say": "Der Brief {v:ist} schon {t:abgeschickt worden}."
   },
   {
    "cue": [
     [
      "e",
      "",
      "Zukunft"
     ],
     [
      "x",
      "plane",
      "wir · im Juli · nach Mombasa fliegen"
     ]
    ],
    "say": "Wir {v:werden} im Juli nach Mombasa {t:fliegen}."
   },
   {
    "cue": [
     [
      "e",
      "",
      "Vermutung"
     ],
     [
      "x",
      "circle-help",
      "Kato · wohl · im Stau stehen"
     ]
    ],
    "say": "Kato {v:wird} wohl im Stau {t:stehen}."
   },
   {
    "cue": [
     [
      "e",
      "",
      "Futur + Passiv"
     ],
     [
      "x",
      "hammer",
      "die Brücke · bald · reparieren"
     ]
    ],
    "say": "Die Brücke {v:wird} bald {t:repariert werden}."
   },
   {
    "cue": [
     [
      "e",
      "",
      "Prozess"
     ],
     [
      "x",
      "thermometer",
      "es · heute · sehr heiß"
     ]
    ],
    "say": "Es {v:wird} heute sehr heiß."
   }
  ]
 },
 "source": {
  "chapter": 65,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => {
    const box = (x, y, t, s, c) => `<g><rect x="${x - 95}" y="${y - 32}" width="190" height="64" rx="14" fill="var(--${c}-s)" stroke="var(--${c})" stroke-width="2.5"/><text x="${x}" y="${y - 5}" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="19" fill="var(--${c})">${t}</text><text x="${x}" y="${y + 18}" text-anchor="middle" font-family="Inter,sans-serif" font-size="12.5" fill="var(--ink)">${s}</text></g>`;
    return K.svg(`<rect width="520" height="360" fill="var(--sky1)"/>` + K.arrow('M230 160L150 100', 'var(--faint)') + K.arrow('M290 160L370 100', 'var(--faint)') + K.arrow('M230 200L150 260', 'var(--faint)') + K.arrow('M290 200L370 260', 'var(--faint)') +
      `<circle cx="260" cy="180" r="58" fill="var(--fg)"/><text x="260" y="188" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="28" fill="var(--bg)">werden</text>` +
      box(120, 70, 'Vollverb', 'Sie wird Ärztin.', 'nom') + box(400, 70, 'Futur', 'Es wird regnen.', 'akk') + box(120, 290, 'Passiv', 'Es wird gebaut.', 'dat') + box(400, 290, 'Konjunktiv II', 'Ich würde gehen.', 'die'),
      'werden in der Mitte, mit vier Pfeilen: Vollverb, Futur, Passiv, Konjunktiv II.');
  } }));
