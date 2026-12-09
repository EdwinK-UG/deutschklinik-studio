/* Kapitel 10 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 410,
 "level": "C1",
 "group": "Konjunktiv II",
 "title": "Irreale Vergangenheit im Passiv und mit Modalverben",
 "kicker": "Die Brücke hätte längst saniert werden müssen.",
 "intro": "Auf C1 drückst du auch im Passiv aus, was hätte geschehen sollen oder können. Hier lernst du die Formen wäre … worden und hätte … werden müssen und ihre Stellung im Nebensatz.",
 "hero": "Die alte Brücke hätte längst saniert werden müssen.",
 "scene": {
  "kind": "parcel",
  "bubble": "Die Lieferung *hätte* gestern *gebracht werden sollen*.",
  "label": "Passiv mit Modalverb",
  "alt": "Die Lieferung hätte gestern gebracht werden sollen. Passiv mit Modalverb"
 },
 "understand": [
  {
   "type": "note",
   "title": "Kurz wiederholt",
   "text": "Der Konjunktiv II hat nur eine Vergangenheitsform: {v:hätte} oder {v:wäre} + Partizip II. Aus ich las, ich habe gelesen und ich hatte gelesen wird immer ich {v:hätte} {t:gelesen}."
  },
  {
   "type": "grid",
   "title": "Passiv: wäre + Partizip II + worden",
   "head": [
    "Indikativ",
    "Konjunktiv II Vergangenheit"
   ],
   "rows": [
    [
     "Der Brief wurde geöffnet. · Der Brief ist geöffnet worden. · Der Brief war geöffnet worden.",
     "Der Brief {v:wäre} {t:geöffnet worden}."
    ],
    [
     "Die Gäste wurden abgeholt. · Die Gäste sind abgeholt worden.",
     "Die Gäste {v:wären} {t:abgeholt worden}."
    ]
   ],
   "foot": "Das Passiv bildet seine Vergangenheit mit sein, deshalb steht im Konjunktiv wäre. Achtung: worden, nicht geworden.",
   "scene": {
    "kind": "parcel",
    "bubble": "Der Brief *wäre geöffnet worden*.",
    "label": "wäre … worden",
    "alt": "Der Brief wäre geöffnet worden. wäre … worden"
   }
  },
  {
   "type": "grid",
   "title": "Passiv mit Modalverb: hätte + Partizip II + werden + Modalverb",
   "head": [
    "Indikativ",
    "Konjunktiv II Vergangenheit"
   ],
   "rows": [
    [
     "Die Straße musste gesperrt werden. · Die Straße hat gesperrt werden müssen. · Die Straße hatte gesperrt werden müssen.",
     "Die Straße {v:hätte} {t:gesperrt werden müssen}."
    ],
    [
     "Das Konzert konnte verschoben werden. · Das Konzert hat verschoben werden können.",
     "Das Konzert {v:hätte} {t:verschoben werden können}."
    ]
   ],
   "foot": "Sobald ein Modalverb dabei ist, steht hätte. Am Ende kommen drei Verbteile: Partizip II, werden und der Infinitiv des Modalverbs.",
   "scene": {
    "kind": "verb-cluster",
    "bubble": "Die Straße *hätte gesperrt werden müssen*.",
    "label": "Drei Verbteile am Ende",
    "alt": "Die Straße hätte gesperrt werden müssen. Drei Verbteile am Ende"
   }
  },
  {
   "type": "slots",
   "title": "Im Nebensatz: hätte vor den Infinitiven",
   "rows": [
    [
     [
      "Alle ärgern sich,",
      "x",
      "Hauptsatz"
     ],
     [
      "weil",
      "x",
      "Konnektor"
     ],
     [
      "sie",
      "n",
      "Subjekt"
     ],
     [
      "hätte",
      "v",
      "konjugiertes Verb"
     ],
     [
      "anrufen sollen",
      "v",
      "Infinitive"
     ]
    ],
    [
     [
      "Ich glaube,",
      "x",
      "Hauptsatz"
     ],
     [
      "dass",
      "x",
      "Konnektor"
     ],
     [
      "die Straße",
      "n",
      "Subjekt"
     ],
     [
      "hätte",
      "v",
      "konjugiertes Verb"
     ],
     [
      "gesperrt werden müssen",
      "v",
      "Verbkomplex"
     ]
    ]
   ],
   "note": "Normalerweise steht das konjugierte Verb im Nebensatz am Ende. Bei zwei oder mehr Infinitiven (Modalverb im Infinitiv) springt hätte vor den ganzen Verbkomplex. Andere Satzglieder wie Adverbien bleiben davor: …, dass die Straße früher {v:hätte} {t:gesperrt werden müssen}. Ohne Modalverb bleibt alles normal: …, dass der Brief geöffnet worden {v:wäre}.",
   "scene": {
    "kind": "verb-cluster",
    "bubble": "…, weil sie *hätte anrufen sollen*.",
    "label": "hätte vor dem Verbkomplex",
    "alt": "…, weil sie hätte anrufen sollen. hätte vor dem Verbkomplex"
   }
  },
  {
   "type": "merk",
   "text": "Passiv: {v:wäre} + {t:Partizip II + worden}. Passiv mit Modalverb: {v:hätte} + {t:Partizip II + werden + Modalverb}. Im Nebensatz mit Modalverb: …, dass es {v:hätte} {t:gemacht werden müssen}."
  }
 ],
 "examples": [
  "Ohne den Stromausfall {v:wäre} das Spiel nicht {t:abgebrochen worden}.",
  "Der Antrag {v:hätte} früher {t:gestellt werden müssen}.",
  "Schade, dass die Ausstellung nicht {v:hätte} {t:verlängert werden können}.",
  "Es ist ärgerlich, dass niemand {v:hätte} {t:helfen wollen}.",
  "Wenn der Fehler bemerkt worden {v:wäre}, {v:hätte} er {t:korrigiert werden können}."
 ],
 "exercises": [
  {
   "id": "ga10-u1-c1",
   "type": "fill",
   "title": "Passiv: jetzt und damals",
   "instr": "Ergänze zuerst den Konjunktiv II der Gegenwart, dann den der Vergangenheit, jeweils im Passiv. Im Passiv der Gegenwart ist werden am Ende freiwillig.",
   "source": {
    "chapter": 10,
    "exercise": "1-c1"
   },
   "items": [
    "(repariert werden · es) Gegenwart: es [[würde repariert|würde repariert werden]] – Vergangenheit: es [[wäre repariert worden]]",
    "(eingeladen werden müssen · sie, Plural) Gegenwart: sie [[müssten eingeladen werden]] – Vergangenheit: sie [[hätten eingeladen werden müssen]]",
    "(gelobt werden · du) Gegenwart: du [[würdest gelobt|würdest gelobt werden]] – Vergangenheit: du [[wärst gelobt worden|wärest gelobt worden]]",
    "(gelöscht werden dürfen · die Datei) Gegenwart: sie [[dürfte gelöscht werden]] – Vergangenheit: sie [[hätte gelöscht werden dürfen]]"
   ],
   "perGap": true
  },
  {
   "id": "ga10-u5a",
   "type": "type",
   "title": "Was beim Stadtlauf hätte anders laufen können",
   "instr": "Beim Stadtlauf ging vieles schief. Bilde Sätze im Passiv, Konjunktiv II der Vergangenheit. Beginne mit dem Ausdruck in Klammern.",
   "source": {
    "chapter": 10,
    "exercise": "5a"
   },
   "items": [
    {
     "q": "1 · pünktlich gestartet werden können (der Lauf)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Lauf hätte pünktlich gestartet werden können"
     ]
    },
    {
     "q": "2 · schneller behandelt werden können (die verletzte Läuferin)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die verletzte Läuferin hätte schneller behandelt werden können"
     ]
    },
    {
     "q": "3 · nicht umgeleitet werden (der Busverkehr)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Busverkehr wäre nicht umgeleitet worden"
     ]
    },
    {
     "q": "A · rechtzeitig gerufen werden (der Krankenwagen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Krankenwagen wäre rechtzeitig gerufen worden"
     ]
    },
    {
     "q": "B · besser geplant werden (die Strecke)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Strecke wäre besser geplant worden"
     ]
    },
    {
     "q": "C · nicht so lange diskutiert werden (am Start)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Start wäre nicht so lange diskutiert worden"
     ]
    },
    {
     "q": "D · früher informiert werden müssen (die Anwohner)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Anwohner hätten früher informiert werden müssen"
     ]
    }
   ]
  },
  {
   "id": "ga10-u5b-map",
   "type": "match",
   "title": "Ergebnis und Bedingung",
   "instr": "Welche Bedingung aus 5a passt zu welchem Ergebnis?",
   "source": {
    "chapter": 10,
    "exercise": "5b"
   },
   "items": [
    {
     "l": "Der Lauf hätte pünktlich gestartet werden können, …",
     "r": "… wenn am Start nicht so lange diskutiert worden wäre."
    },
    {
     "l": "Die verletzte Läuferin hätte schneller behandelt werden können, …",
     "r": "… wenn der Krankenwagen rechtzeitig gerufen worden wäre."
    },
    {
     "l": "Der Busverkehr wäre nicht umgeleitet worden, …",
     "r": "… wenn die Strecke besser geplant worden wäre."
    }
   ]
  },
  {
   "id": "ga10-u5b",
   "type": "type",
   "title": "Ich denke, dass …",
   "instr": "Verbinde Ergebnis und Bedingung zu einem Satz. Beginne mit Ich denke, dass und stelle den wenn-Satz ans Ende. Achte im dass-Satz auf die Stellung von hätte.",
   "commas": true,
   "source": {
    "chapter": 10,
    "exercise": "5b"
   },
   "items": [
    {
     "q": "Lauf · pünktlich gestartet werden können / am Start · nicht so lange diskutiert werden",
     "pre": "Ich denke, dass",
     "end": ".",
     "ok": [
      "der Lauf pünktlich hätte gestartet werden können, wenn am Start nicht so lange diskutiert worden wäre"
     ]
    },
    {
     "q": "verletzte Läuferin · schneller behandelt werden können / Krankenwagen · rechtzeitig gerufen werden",
     "pre": "Ich denke, dass",
     "end": ".",
     "ok": [
      "die verletzte Läuferin schneller hätte behandelt werden können, wenn der Krankenwagen rechtzeitig gerufen worden wäre"
     ]
    },
    {
     "q": "Busverkehr · nicht umgeleitet werden / Strecke · besser geplant werden",
     "pre": "Ich denke, dass",
     "end": ".",
     "ok": [
      "der Busverkehr nicht umgeleitet worden wäre, wenn die Strecke besser geplant worden wäre"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Was hätte passieren müssen?",
  "intro": "Sprich einen Satz im Passiv, Konjunktiv II der Vergangenheit. Vergleiche dann.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "file-text",
      "der Vertrag"
     ],
     [
      "e",
      "",
      "früher unterschrieben werden müssen"
     ]
    ],
    "say": "Der Vertrag {v:hätte} früher {t:unterschrieben werden müssen}."
   },
   {
    "cue": [
     [
      "x",
      "car",
      "das Auto"
     ],
     [
      "e",
      "",
      "rechtzeitig repariert werden"
     ]
    ],
    "say": "Das Auto {v:wäre} rechtzeitig {t:repariert worden}."
   },
   {
    "cue": [
     [
      "x",
      "megaphone",
      "die Fahrgäste"
     ],
     [
      "e",
      "",
      "informiert werden sollen"
     ]
    ],
    "say": "Die Fahrgäste {v:hätten} {t:informiert werden sollen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich finde,"
     ],
     [
      "e",
      "",
      "dass · die Mail · beantwortet werden müssen"
     ]
    ],
    "say": "Ich finde, dass die Mail {v:hätte} {t:beantwortet werden müssen}."
   },
   {
    "cue": [
     [
      "x",
      "trees",
      "der Park"
     ],
     [
      "e",
      "",
      "ohne Protest · bebaut werden"
     ]
    ],
    "say": "Ohne Protest {v:wäre} der Park {t:bebaut worden}."
   },
   {
    "cue": [
     [
      "x",
      "landmark",
      "Schade,"
     ],
     [
      "e",
      "",
      "dass · das Museum · nicht gerettet werden können"
     ]
    ],
    "say": "Schade, dass das Museum nicht {v:hätte} {t:gerettet werden können}."
   }
  ]
 },
 "source": {
  "chapter": 10,
  "partners": []
 },
 "exercisePaging": true
});
