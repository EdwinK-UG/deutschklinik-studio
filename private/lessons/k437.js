/* Kapitel 37 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 437,
 "level": "C1",
 "group": "Zeiten",
 "title": "Doppelter Infinitiv: sehen, hören, lassen und der Nebensatz",
 "kicker": "…, weil sie den Wagen hat reparieren lassen.",
 "intro": "Auch sehen, hören und lassen bilden mit einem zweiten Verb ein Perfekt mit zwei Infinitiven. Im Nebensatz verlangt diese Form eine besondere Stellung: Das Hilfsverb rückt vor die beiden Infinitive.",
 "hero": "Sie war erleichtert, weil sie den Wagen endlich hat reparieren lassen.",
 "scene": {
  "kind": "verb-cluster",
  "bubble": "…, weil sie den Wagen *hat reparieren lassen*.",
  "label": "Hilfsverb vor zwei Infinitiven",
  "alt": "weil sie den Wagen hat reparieren lassen: das Hilfsverb steht vor den zwei Infinitiven",
  "tokens": [
   "weil",
   "sie",
   "hat",
   "reparieren lassen"
  ]
 },
 "understand": [
  {
   "type": "grid",
   "title": "Kurz wiederholt: Modalverben im Perfekt",
   "head": [
    "mit zweitem Verb",
    "ohne zweites Verb"
   ],
   "rows": [
    [
     "Sie {v:hat} früh aufbrechen {t:müssen}.",
     "Sie {v:hat} es {t:gemusst}."
    ],
    [
     "Wir {v:haben} nicht mitreden {t:dürfen}.",
     "Wir {v:haben} es nicht {t:gedurft}."
    ]
   ],
   "label": false,
   "foot": "Mit zweitem Verb: haben + zwei Infinitive (Ersatzinfinitiv). Ohne zweites Verb: normales Partizip II."
  },
  {
   "type": "grid",
   "title": "Wahrnehmen und veranlassen: sehen, hören, lassen + Infinitiv",
   "head": [
    "Verb",
    "Präsens",
    "Präteritum",
    "Perfekt"
   ],
   "rows": [
    [
     "sehen",
     "Ich {v:sehe} die Füchsin schleichen.",
     "Ich {v:sah} die Füchsin schleichen.",
     "Ich {v:habe} die Füchsin schleichen {t:sehen}."
    ],
    [
     "hören",
     "Wir {v:hören} den Zug pfeifen.",
     "Wir {v:hörten} den Zug pfeifen.",
     "Wir {v:haben} den Zug pfeifen {t:hören}."
    ],
    [
     "lassen",
     "Sie {v:lässt} die Heizung prüfen.",
     "Sie {v:ließ} die Heizung prüfen.",
     "Sie {v:hat} die Heizung prüfen {t:lassen}."
    ]
   ],
   "foot": "Bauplan wie bei den Modalverben: haben (konjugiert) + Infinitiv des zweiten Verbs + sehen / hören / lassen im Infinitiv. Ohne zweites Verb gilt das normale Partizip: Ich habe die Füchsin gesehen.",
   "scene": {
    "kind": "token-path",
    "bubble": "Ich *habe* die Füchsin *schleichen sehen*.",
    "label": "zwei Infinitive am Ende",
    "alt": "Ich habe die Füchsin schleichen sehen.",
    "tokens": [
     "Ich",
     "habe",
     "die Füchsin",
     "schleichen sehen"
    ]
   }
  },
  {
   "type": "note",
   "title": "sehen und hören: auch mit Partizip",
   "text": "Bei sehen und hören ist neben dem Ersatzinfinitiv auch das Partizip II korrekt, kommt aber seltener vor: Wir {v:haben} den Zug pfeifen {t:hören} / pfeifen {t:gehört}. Bei lassen (= veranlassen, erlauben) steht mit zweitem Verb praktisch immer der Infinitiv: Sie {v:hat} die Heizung prüfen {t:lassen}."
  },
  {
   "type": "grid",
   "title": "Achtung, Nebensatz: das Hilfsverb rückt nach vorn",
   "head": [
    "Fall",
    "Nebensatz"
   ],
   "rows": [
    [
     "ein Partizip",
     "…, weil ich lange im Stau {t:gestanden} {v:habe}."
    ],
    [
     "zwei Infinitive",
     "…, weil ich lange im Stau {v:habe} {t:stehen müssen}."
    ],
    [
     "sehen + Infinitiv",
     "…, als ich den Bus {v:habe} {t:abfahren sehen}."
    ],
    [
     "lassen + Infinitiv",
     "…, dass sie ihr Fahrrad {v:hat} {t:reparieren lassen}."
    ],
    [
     "Plusquamperfekt",
     "…, nachdem er {v:hatte} {t:umsteigen müssen}."
    ],
    [
     "Futur I",
     "…, dass wir morgen {v:werden} {t:nachzahlen müssen}."
    ]
   ],
   "foot": "Normalerweise steht das konjugierte Verb am Ende des Nebensatzes. Bei zwei Infinitiven steht es aber direkt vor ihnen: Hilfsverb – Infinitiv – Infinitiv. Falsch wäre: …, weil ich lange im Stau stehen müssen habe.",
   "scene": {
    "kind": "verb-cluster",
    "bubble": "…, weil ich *habe stehen müssen*.",
    "label": "Hilfsverb vor dem Verbblock",
    "alt": "weil ich habe stehen müssen",
    "tokens": [
     "weil",
     "ich",
     "habe",
     "stehen müssen"
    ]
   }
  },
  {
   "type": "note",
   "title": "Wozu man diese Formen wirklich braucht",
   "text": "Im Indikativ erzählt man mit Modalverben meist im Präteritum (weil ich warten musste). Unverzichtbar sind die Formen mit zwei Infinitiven aber im Konjunktiv der Vergangenheit: Du {v:hättest} früher {t:anrufen sollen}. In der indirekten Rede: Er sagt, er {v:habe} nicht {t:kommen können}. Im Nebensatz gilt dieselbe Stellung: …, obwohl du {v:hättest} {t:anrufen sollen}."
  }
 ],
 "examples": [
  "Ich {v:habe} die Nachbarskinder im Hof Fußball spielen {t:hören}.",
  "Er war sauer, weil er {v:hat} {t:nachsitzen müssen}.",
  "Wanjiru {v:hat} sich die Haare kurz schneiden {t:lassen}.",
  "Ich weiß nicht, ob sie {v:hat} {t:mitkommen wollen}.",
  "Wir {v:hätten} das Paket früher abschicken {t:sollen}.",
  "Er erzählt, dass er die Polarlichter {v:hat} {t:leuchten sehen}."
 ],
 "exercises": [
  {
   "id": "ga37-u4",
   "type": "type",
   "title": "Abends im Hinterhof: alles ins Perfekt",
   "instr": "Setze jeden Satz ins Perfekt. Für möchte verwendest du wollen.",
   "source": {
    "chapter": 37,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Vom Balkon aus sehe ich eine Füchsin durch den Hof schleichen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Vom Balkon aus habe ich eine Füchsin durch den Hof schleichen sehen",
      "Vom Balkon aus habe ich eine Füchsin durch den Hof schleichen gesehen"
     ]
    },
    {
     "q": "Kurz darauf höre ich die Mülltonnen scheppern.",
     "pre": "",
     "end": ".",
     "ok": [
      "Kurz darauf habe ich die Mülltonnen scheppern hören",
      "Kurz darauf habe ich die Mülltonnen scheppern gehört"
     ]
    },
    {
     "q": "Am liebsten möchte ich die Füchsin mit dem Handy filmen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am liebsten habe ich die Füchsin mit dem Handy filmen wollen"
     ]
    },
    {
     "q": "Doch der Akku ist leer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Doch der Akku ist leer gewesen"
     ]
    },
    {
     "q": "Also lasse ich sie in Ruhe nach Futter suchen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Also habe ich sie in Ruhe nach Futter suchen lassen"
     ]
    },
    {
     "q": "Am Ende sehe ich sie mit einem Brötchen im Maul verschwinden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Ende habe ich sie mit einem Brötchen im Maul verschwinden sehen",
      "Am Ende habe ich sie mit einem Brötchen im Maul verschwinden gesehen"
     ]
    }
   ]
  },
  {
   "id": "ga37-u5",
   "type": "type",
   "title": "Frau Okafors altes Auto: Nebensätze bauen",
   "instr": "Forme den Hauptsatz in einen Nebensatz um und ergänze den Satz. Achte auf die Stellung des Hilfsverbs.",
   "source": {
    "chapter": 37,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Frau Okafor hat ihr altes Auto endlich reparieren lassen.",
     "pre": "Ihr Mann war erleichtert, dass sie",
     "end": ".",
     "ok": [
      "ihr altes Auto endlich hat reparieren lassen",
      "endlich ihr altes Auto hat reparieren lassen"
     ]
    },
    {
     "q": "In der Werkstatt hat sie den Motor merkwürdig klopfen hören.",
     "pre": "Sie ist erschrocken, als sie in der Werkstatt",
     "end": ".",
     "ok": [
      "den Motor merkwürdig hat klopfen hören",
      "den Motor merkwürdig klopfen gehört hat"
     ]
    },
    {
     "q": "Der Mechaniker hat den Wagen zwei Tage dabehalten müssen.",
     "pre": "Der Meister erklärte, dass der Mechaniker",
     "end": ".",
     "ok": [
      "den Wagen zwei Tage hat dabehalten müssen",
      "zwei Tage den Wagen hat dabehalten müssen"
     ]
    },
    {
     "q": "Frau Okafor hat auf keinen Fall so lange auf ihr Auto verzichten wollen.",
     "pre": "Sie war verärgert, weil sie",
     "end": ".",
     "ok": [
      "auf keinen Fall so lange auf ihr Auto hat verzichten wollen"
     ]
    },
    {
     "q": "Der Mechaniker hat den Schaden schon lange kommen sehen.",
     "pre": "Er blieb ganz ruhig, weil er",
     "end": ".",
     "ok": [
      "den Schaden schon lange hat kommen sehen",
      "den Schaden schon lange kommen gesehen hat"
     ]
    },
    {
     "q": "Der Mechaniker hat Frau Okafor mit einem Leihwagen nach Hause fahren lassen.",
     "pre": "Sie bedankte sich, weil er sie",
     "end": ".",
     "ok": [
      "mit einem Leihwagen nach Hause hat fahren lassen"
     ]
    },
    {
     "q": "Frau Okafor hat danach eine Woche lang mit dem Bus pendeln müssen.",
     "pre": "Trotzdem war es lästig, dass sie danach",
     "end": ".",
     "ok": [
      "eine Woche lang mit dem Bus hat pendeln müssen"
     ]
    },
    {
     "q": "Ihr Sohn hat den Leihwagen nicht fahren dürfen.",
     "pre": "Er war enttäuscht, dass er den Leihwagen",
     "end": ".",
     "ok": [
      "nicht hat fahren dürfen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Warum denn?",
  "intro": "Beantworte die Frage mit weil und dem Perfekt mit zwei Infinitiven.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Warum bist du so spät?"
     ],
     [
      "e",
      "",
      "lange im Stau stehen müssen"
     ]
    ],
    "say": "Weil ich lange im Stau {v:habe} {t:stehen müssen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Warum lacht Amara?"
     ],
     [
      "e",
      "",
      "die Kinder Witze erzählen hören"
     ]
    ],
    "say": "Weil sie die Kinder Witze {v:hat} {t:erzählen hören}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Warum hast du neue Haare?"
     ],
     [
      "e",
      "",
      "sie mir kurz schneiden lassen"
     ]
    ],
    "say": "Weil ich sie mir kurz {v:habe} {t:schneiden lassen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Warum ist Jonas so müde?"
     ],
     [
      "e",
      "",
      "die ganze Nacht lernen müssen"
     ]
    ],
    "say": "Weil er die ganze Nacht {v:hat} {t:lernen müssen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Warum seid ihr nicht mitgekommen?"
     ],
     [
      "e",
      "",
      "nicht mitkommen dürfen"
     ]
    ],
    "say": "Weil wir nicht {v:haben} {t:mitkommen dürfen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Warum ist Selin so aufgeregt?"
     ],
     [
      "e",
      "",
      "einen Wal springen sehen"
     ]
    ],
    "say": "Weil sie einen Wal {v:hat} {t:springen sehen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Warum ist das Paket noch hier?"
     ],
     [
      "e",
      "",
      "es nicht abschicken können"
     ]
    ],
    "say": "Weil ich es nicht {v:habe} {t:abschicken können}."
   }
  ]
 },
 "source": {
  "chapter": 37,
  "partners": []
 },
 "exercisePaging": true
});
