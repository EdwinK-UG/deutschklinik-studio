/* Kapitel 31 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 431,
 "level": "C1",
 "group": "Ergänzungen",
 "title": "Zwei Akkusative in einem Satz",
 "kicker": "Das geht dich nichts an.",
 "intro": "Eine kleine Gruppe von Verben verbindet zwei Ergänzungen im Akkusativ: eine Person und eine Sache oder Bezeichnung. Wer sie kennt, vermeidet den typischen Fehler, eine der beiden Gruppen in den Dativ zu setzen.",
 "hero": "Der verschossene Elfmeter kostete die Mannschaft den Pokal.",
 "scene": {
  "kind": "forms",
  "bubble": "Die Fans nannten *den Torwart* *einen Helden*.",
  "label": "Person und Bezeichnung im Akkusativ",
  "alt": "Die Fans nannten den Torwart einen Helden: zwei Nomengruppen im Akkusativ."
 },
 "understand": [
  {
   "type": "grid",
   "title": "Die Verben mit zwei Akkusativen",
   "head": [
    "Verb",
    "Beispiel",
    "Was steht im Akkusativ?"
   ],
   "rows": [
    [
     "kosten",
     "Der Umbau kostete {a:die Familie} {a:ihre ganzen Ersparnisse}.",
     "Person + Preis oder Verlust"
    ],
    [
     "lehren",
     "Die Großmutter lehrte {a:mich} {a:das Brotbacken}.",
     "Person + Inhalt"
    ],
    [
     "nennen",
     "Alle nennen {a:ihn} {a:einen Pechvogel}.",
     "Person + Bezeichnung"
    ],
    [
     "schimpfen (gehoben, abwertend)",
     "Der Fahrer schimpfte {a:den Radler} {a:einen Rowdy}.",
     "Person + Schimpfwort"
    ],
    [
     "angehen",
     "Meine Noten gehen {a:dich} {a:nichts} an.",
     "Person + etwas/nichts/viel"
    ],
    [
     "abfragen",
     "Die Lehrerin fragt {a:die Klasse} {a:die Hauptstädte} ab.",
     "Person + Lernstoff (Person auch im Dativ möglich)"
    ],
    [
     "fragen (mit Pronomen)",
     "Darf ich {a:dich} {a:etwas} fragen?",
     "Person + etwas, das, vieles"
    ]
   ],
   "foot": "Eine der beiden Akkusativgruppen ist immer eine Person. Die andere ist eine Sache, ein Inhalt oder eine Bezeichnung.",
   "scene": {
    "kind": "valency",
    "bubble": "Der Umbau kostete *die Familie* *ihre Ersparnisse*.",
    "label": "Zweimal Akkusativ",
    "alt": "Der Umbau kostete die Familie ihre Ersparnisse: Person und Sache im Akkusativ.",
    "verb": "kostete",
    "roles": [
     {
      "case": "N",
      "text": "Der Umbau"
     },
     {
      "case": "A",
      "text": "die Familie"
     },
     {
      "case": "A",
      "text": "ihre Ersparnisse"
     }
    ]
   }
  },
  {
   "type": "cards",
   "title": "Typische Stolpersteine",
   "items": [
    {
     "t": "lehren mit Dativ?",
     "s": "Im Alltag hört man oft: Sie lehrte ihm das Lesen. Standardsprachlich korrekt ist der Akkusativ.",
     "ex": "Sie lehrte {a:ihn} das Lesen.",
     "icon": "triangle-alert"
    },
    {
     "t": "kosten mit Dativ?",
     "s": "Auch bei kosten steht die Person im Akkusativ.",
     "ex": "Das kostet {a:mich} zehn Euro.",
     "icon": "wallet"
    },
    {
     "t": "anhören ist anders",
     "s": "Manche Listen zählen anhören zu dieser Gruppe. Bei jemandem etwas anhören (am Klang erkennen) steht die Person aber im Dativ.",
     "ex": "Man hört {d:ihm} die Erkältung an.",
     "icon": "ear"
    },
    {
     "t": "Bezeichnung im Akkusativ",
     "s": "Bei nennen und schimpfen trägt auch die Bezeichnung die Akkusativendung, bei n-Nomen mit -en.",
     "ex": "Sie nannte ihn {a:einen Helden}.",
     "icon": "tag"
    }
   ],
   "scene": {
    "kind": "conversation",
    "bubble": "Das geht *dich* nichts an.",
    "label": "Nicht dir!",
    "alt": "Das geht dich nichts an: Bei angehen steht die Person im Akkusativ."
   }
  },
  {
   "type": "note",
   "title": "Zum Vergleich: die anderen Baupläne",
   "text": "Die meisten Verben haben höchstens einen Akkusativ: {e:Sie besucht ihn.} Verben wie {e:geben, zeigen, leihen} verbinden einen Dativ (Person) mit einem Akkusativ (Sache): {e:Sie leiht ihm das Rad.} Nur die kleine Gruppe oben setzt beide Ergänzungen in den Akkusativ."
  }
 ],
 "examples": [
  "Der Ausflug {v:kostete} {a:uns} {a:den ganzen Tag}.",
  "Mein Vater {v:lehrte} {a:mich} {a:das Fahrradfahren}.",
  "Das {v:geht} {a:euch} {a:nichts} {t:an}.",
  "Die Kinder {v:nannten} {a:den Hund} {a:einen Helden}."
 ],
 "exercises": [
  {
   "id": "ga31-u5",
   "type": "type",
   "title": "Auf dem Sportplatz: Sätze mit zwei Akkusativen",
   "instr": "Bilde Sätze im Präteritum. Beginne mit dem Subjekt und setze beide Ergänzungen in den Akkusativ.",
   "source": {
    "chapter": 31,
    "exercise": "5"
   },
   "items": [
    {
     "q": "lehren: die Trainerin • die Kinder • das Brustschwimmen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Trainerin lehrte die Kinder das Brustschwimmen"
     ]
    },
    {
     "q": "kosten: der Fehler • die Mannschaft • der Sieg",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Fehler kostete die Mannschaft den Sieg"
     ]
    },
    {
     "q": "abfragen: der Trainer • die Spieler • die Spielregeln",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Trainer fragte die Spieler die Spielregeln ab",
      "Der Trainer fragte den Spielern die Spielregeln ab"
     ]
    },
    {
     "q": "nennen: die Fans • der Torwart • ein Held",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Fans nannten den Torwart einen Helden"
     ]
    },
    {
     "q": "schimpfen: der Kapitän • der Verteidiger • ein Feigling",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Kapitän schimpfte den Verteidiger einen Feigling"
     ]
    },
    {
     "q": "angehen: das Gehalt des Trainers • die Journalisten • nichts",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Gehalt des Trainers ging die Journalisten nichts an"
     ]
    },
    {
     "q": "fragen: die Reporterin • die Spielerin • etwas Persönliches",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Reporterin fragte die Spielerin etwas Persönliches"
     ]
    }
   ]
  },
  {
   "id": "ga31-u6",
   "type": "choice",
   "title": "Akkusativ oder Dativ?",
   "instr": "Wähle die richtige Form. Achte darauf, ob das Verb zwei Akkusative oder einen Dativ verlangt.",
   "source": {
    "chapter": 31,
    "exercise": "5"
   },
   "items": [
    "Das geht ((dich|dir)) wirklich nichts an.",
    "Die Reparatur des Daches kostete ((ihn|ihm)) fast 3000 Euro.",
    "Man hörte ((ihr|sie)) die Müdigkeit nach der Nachtschicht deutlich an.",
    "Wer hat ((dich|dir)) eigentlich das Stricken gelehrt?",
    "Die Kollegen nannten ((ihn|ihm)) ((einen|einem)) Glückspilz.",
    "Der Sturz hätte ((sie|ihr)) beinahe ein Vermögen an Arztkosten gekostet.",
    "Darf ich ((Sie|Ihnen)) etwas Persönliches fragen?",
    "Der Wirt schimpfte ((den Gast|dem Gast)) einen Zechpreller.",
    "Selin lehrte ((ihre Tochter|ihrer Tochter)) ((das|dem)) Schachspielen."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Sag es mit zwei Akkusativen",
  "intro": "Bilde aus den Karten einen Satz im Präteritum.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "n",
      "wrench",
      "die Reparatur"
     ],
     [
      "x",
      "wallet",
      "kosten"
     ],
     [
      "a",
      "user",
      "mein Nachbar"
     ],
     [
      "a",
      "banknote",
      "200 Euro"
     ]
    ],
    "say": "{n:Die Reparatur} {v:kostete} {a:meinen Nachbarn} 200 Euro."
   },
   {
    "cue": [
     [
      "n",
      "user",
      "die Oma"
     ],
     [
      "x",
      "graduation-cap",
      "lehren"
     ],
     [
      "a",
      "users",
      "wir"
     ],
     [
      "a",
      "music",
      "das Singen"
     ]
    ],
    "say": "{n:Die Oma} {v:lehrte} {a:uns} {a:das Singen}."
   },
   {
    "cue": [
     [
      "n",
      "users",
      "die Schüler"
     ],
     [
      "x",
      "tag",
      "nennen"
     ],
     [
      "a",
      "user",
      "der Lehrer"
     ],
     [
      "a",
      "sparkles",
      "ein Zauberer"
     ]
    ],
    "say": "{n:Die Schüler} {v:nannten} {a:den Lehrer} {a:einen Zauberer}."
   },
   {
    "cue": [
     [
      "n",
      "file-text",
      "der Streit"
     ],
     [
      "x",
      "ban",
      "nicht angehen"
     ],
     [
      "a",
      "user",
      "ich"
     ]
    ],
    "say": "{n:Der Streit} {v:ging} {a:mich} nichts {t:an}."
   },
   {
    "cue": [
     [
      "n",
      "user",
      "die Mutter"
     ],
     [
      "x",
      "book-open",
      "abfragen"
     ],
     [
      "a",
      "user",
      "ihr Sohn"
     ],
     [
      "a",
      "languages",
      "die Vokabeln"
     ]
    ],
    "say": "{n:Die Mutter} {v:fragte} {a:ihren Sohn} {a:die Vokabeln} {t:ab}."
   },
   {
    "cue": [
     [
      "n",
      "user",
      "der Taxifahrer"
     ],
     [
      "x",
      "angry",
      "schimpfen"
     ],
     [
      "a",
      "user",
      "der Radfahrer"
     ],
     [
      "a",
      "ghost",
      "ein Rowdy"
     ]
    ],
    "say": "{n:Der Taxifahrer} {v:schimpfte} {a:den Radfahrer} {a:einen Rowdy}."
   }
  ]
 },
 "source": {
  "chapter": 31,
  "partners": []
 },
 "exercisePaging": true
});
