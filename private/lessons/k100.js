/* Kapitel 15 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 100,
 "level": "B2",
 "group": "Passiv",
 "title": "Passiv mit Modalverben: Gebote, Verbote, Möglichkeiten",
 "kicker": "Die Kasse muss gezählt werden.",
 "intro": "Mit einem Modalverb sagst du im Passiv, was nötig, verboten, geplant oder möglich ist – ohne den Handelnden zu nennen. Du übst Präsens, Präteritum und den Konjunktiv II Gegenwart.",
 "hero": "Die Kasse muss vor Ladenschluss noch gezählt werden.",
 "scene": {
  "kind": "obligation",
  "bubble": "Die Kasse *muss* noch *gezählt werden*.",
  "label": "Was ist nötig?",
  "alt": "Die Kasse muss noch gezählt werden. Was ist nötig?"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Vom Aktiv zum Passiv mit Modalverb",
   "head": [
    "Perspektive",
    "Satz"
   ],
   "rows": [
    [
     "Aktiv",
     "{n:Jemand aus dem Team} {v:muss} {a:die Kasse} heute noch {t:zählen}."
    ],
    [
     "Passiv",
     "{n:Die Kasse} {v:muss} heute noch {t:gezählt werden}."
    ]
   ],
   "foot": "Wie im einfachen Passiv steht die Handlung im Mittelpunkt, der Handelnde kann wegfallen. Das Modalverb wird konjugiert und steht auf Position 2. Am Satzende steht der Infinitiv Passiv: Partizip II + *werden*.",
   "scene": {
    "kind": "obligation",
    "bubble": "Die Kasse *muss* heute noch *gezählt werden*.",
    "label": "Notwendigkeit im Passiv",
    "alt": "Die Kasse muss heute noch gezählt werden. Notwendigkeit im Passiv"
   }
  },
  {
   "type": "slots",
   "title": "Die Satzklammer mit Modalverb",
   "rows": [
    [
     [
      "Die Kasse",
      "n",
      "Position 1"
     ],
     [
      "muss",
      "v",
      "Position 2"
     ],
     [
      "heute noch",
      "x",
      "Mittelfeld"
     ],
     [
      "gezählt werden",
      "v",
      "Ende"
     ]
    ],
    [
     [
      "Hier",
      "x",
      "Position 1"
     ],
     [
      "darf",
      "v",
      "Position 2"
     ],
     [
      "nicht",
      "x",
      "Mittelfeld"
     ],
     [
      "geparkt werden",
      "v",
      "Ende"
     ]
    ]
   ],
   "note": "Im Nebensatz rückt das Modalverb ans Ende: …, dass die Kasse heute noch {t:gezählt werden} {v:muss}."
  },
  {
   "type": "grid",
   "title": "Die Formen auf B2-Niveau",
   "head": [
    "Form",
    "Position 2",
    "Mittelfeld",
    "Satzende"
   ],
   "rows": [
    [
     "Präsens",
     "Die Kasse {v:muss}",
     "heute",
     "{t:gezählt werden}."
    ],
    [
     "Präteritum",
     "Die Kasse {v:musste}",
     "gestern",
     "{t:gezählt werden}."
    ],
    [
     "Perfekt (selten)",
     "Die Kasse {v:hat}",
     "gestern",
     "{t:gezählt werden müssen}."
    ],
    [
     "Konjunktiv II Gegenwart",
     "Die Kasse {v:müsste}",
     "eigentlich öfter",
     "{t:gezählt werden}."
    ],
    [
     "Konjunktiv I Gegenwart",
     "Sie sagt, die Kasse {v:müsse}",
     "heute",
     "{t:gezählt werden}."
    ]
   ],
   "foot": "Im Perfekt steht *haben* und am Ende der Infinitiv des Modalverbs (*müssen*, nicht *gemusst*). Diese Form klingt schwer; für Vergangenes nimmt man fast immer das Präteritum: Die Kasse musste gezählt werden. Mehr zu Modalverben in den Vergangenheitszeiten findest du in der Lektion zu Buchkapitel 37.",
   "scene": {
    "kind": "timeline",
    "bubble": "Die Kasse *musste* gestern *gezählt werden*.",
    "label": "Präteritum statt Perfekt",
    "alt": "Die Kasse musste gestern gezählt werden. Präteritum statt Perfekt"
   }
  },
  {
   "type": "cards",
   "title": "Was die Modalverben im Passiv ausdrücken",
   "items": [
    {
     "t": "müssen",
     "p": "Notwendigkeit, Gebot",
     "ex": "Der Antrag {v:muss} bis Freitag {t:abgegeben werden}."
    },
    {
     "t": "nicht dürfen",
     "p": "Verbot (auch: kein …)",
     "ex": "Hier {v:darf} {e:kein} Sperrmüll {t:abgestellt werden}."
    },
    {
     "t": "sollen",
     "p": "Auftrag, Plan, Empfehlung",
     "ex": "Die Gäste {v:sollen} um acht {t:begrüßt werden}."
    },
    {
     "t": "können",
     "p": "Möglichkeit",
     "ex": "Das Fahrrad {v:kann} morgen {t:abgeholt werden}."
    },
    {
     "t": "möchten / wollen",
     "p": "Wunsch der Person, die Subjekt ist",
     "ex": "Ich {v:möchte} nicht {t:gestört werden}."
    },
    {
     "t": "Konjunktiv II",
     "p": "*eigentlich* – so wäre es richtig",
     "ex": "Eigentlich {v:müsste} das Dach {t:repariert werden}."
    }
   ]
  },
  {
   "type": "note",
   "title": "Achtung: nicht müssen ≠ nicht dürfen",
   "text": "Hier {v:darf} nicht {t:geraucht werden} = Verbot. Hier {v:muss} nicht {t:geraucht werden} = Es ist nicht nötig. Für Verbote auf Schildern nimmt man deshalb *nicht dürfen* oder *kein … dürfen*."
  },
  {
   "type": "note",
   "title": "Konjunktiv I und die Ersatzform",
   "text": "In der indirekten Rede: Der Chef sagt, der Bericht {v:müsse} heute {t:geschrieben werden}. Im Plural sieht *müssen* wie der Indikativ aus, deshalb: …, die Berichte {v:müssten} heute {t:geschrieben werden}."
  },
  {
   "type": "merk",
   "text": "Modalverb auf {v:Position 2} – am Ende {t:Partizip II + werden}. Vergangenheit: meist {v:Präteritum} (musste, konnte, durfte …)."
  }
 ],
 "examples": [
  "Die Fenster {v:müssen} vor dem Sturm {t:geschlossen werden}.",
  "Im Kino {v:darf} nicht {t:telefoniert werden}.",
  "Der Fehler {v:konnte} schnell {t:behoben werden}.",
  "Eigentlich {v:sollten} die Pflanzen täglich {t:gegossen werden}.",
  "Ich wusste nicht, dass das Formular {t:unterschrieben werden} {v:musste}."
 ],
 "exercises": [
  {
   "id": "ga15-u1",
   "type": "type",
   "title": "Modalverb + Passiv im Präsens",
   "instr": "Bilde Sätze oder Fragen im Passiv Präsens mit dem Modalverb. Behalte die Reihenfolge der Angaben bei.",
   "source": {
    "chapter": 15,
    "exercise": 1
   },
   "items": [
    {
     "q": "die Pakete · müssen · abholen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Pakete müssen abgeholt werden"
     ]
    },
    {
     "q": "ich · möchten · zurückrufen",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich möchte zurückgerufen werden"
     ]
    },
    {
     "q": "die Heizung · sollen · entlüften",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Heizung soll entlüftet werden"
     ]
    },
    {
     "q": "ihr · müssen · impfen",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihr müsst geimpft werden"
     ]
    },
    {
     "q": "wir · sollen · an der Planung beteiligen",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir sollen an der Planung beteiligt werden"
     ]
    },
    {
     "q": "wann · können · die Fahrräder · abholen · ?",
     "pre": "",
     "end": "?",
     "ok": [
      "Wann können die Fahrräder abgeholt werden"
     ]
    },
    {
     "q": "du · können · von hier aus sehen",
     "pre": "",
     "end": ".",
     "ok": [
      "Du kannst von hier aus gesehen werden"
     ]
    }
   ]
  },
  {
   "id": "ga15-u2",
   "type": "type",
   "title": "Was steht auf dem Schild?",
   "instr": "Formuliere jedes Schild als Satz im Passiv. Beginne mit *Hier*. Verwende für Gebote *müssen* oder *sollen*, für Verbote *nicht dürfen* bzw. *kein … dürfen*.",
   "source": {
    "chapter": 15,
    "exercise": 2
   },
   "items": [
    {
     "q": "Schild am Spielplatz: keine Hunde mitbringen (Verbot)",
     "pre": "",
     "end": ".",
     "ok": [
      "Hier dürfen keine Hunde mitgebracht werden"
     ]
    },
    {
     "q": "Schild im Krankenhaus: die Hände desinfizieren (Gebot)",
     "pre": "",
     "end": ".",
     "ok": [
      "Hier müssen die Hände desinfiziert werden",
      "Hier sollen die Hände desinfiziert werden"
     ]
    },
    {
     "q": "Schild im Museum: die Bilder nicht berühren (Verbot)",
     "pre": "",
     "end": ".",
     "ok": [
      "Hier dürfen die Bilder nicht berührt werden"
     ]
    },
    {
     "q": "Schild im Schwimmbad: vor dem Baden duschen (Gebot)",
     "pre": "",
     "end": ".",
     "ok": [
      "Hier muss vor dem Baden geduscht werden",
      "Hier soll vor dem Baden geduscht werden"
     ]
    },
    {
     "q": "Schild an der Einfahrt: nicht parken (Verbot)",
     "pre": "",
     "end": ".",
     "ok": [
      "Hier darf nicht geparkt werden"
     ]
    },
    {
     "q": "Schild in der Bibliothek: leise sprechen (Gebot)",
     "pre": "",
     "end": ".",
     "ok": [
      "Hier muss leise gesprochen werden",
      "Hier soll leise gesprochen werden"
     ]
    },
    {
     "q": "Schild im Wald: kein Feuer machen (Verbot)",
     "pre": "",
     "end": ".",
     "ok": [
      "Hier darf kein Feuer gemacht werden"
     ]
    }
   ]
  },
  {
   "id": "ga15-u3a-order",
   "type": "order",
   "title": "Ein Brot backen: In welcher Reihenfolge?",
   "instr": "Bring die Arbeitsschritte des Rezepts in die richtige Reihenfolge. Der erste Schritt ist das Auflösen der Hefe.",
   "source": {
    "chapter": 15,
    "exercise": "3a"
   },
   "items": [
    {
     "tiles": [
      "die Hefe in warmem Wasser auflösen",
      "Mehl und Salz dazugeben",
      "den Teig zehn Minuten kneten",
      "den Teig zu einem Laib formen",
      "den Laib mit Wasser bestreichen",
      "das Brot 40 Minuten backen"
     ],
     "ok": [
      "die Hefe in warmem Wasser auflösen Mehl und Salz dazugeben den Teig zehn Minuten kneten den Teig zu einem Laib formen den Laib mit Wasser bestreichen das Brot 40 Minuten backen"
     ],
     "end": ""
    }
   ]
  },
  {
   "id": "ga15-u3a",
   "type": "type",
   "title": "Was muss gemacht werden?",
   "instr": "Schreibe jeden Arbeitsschritt als Satz im Passiv mit *müssen* (Präsens). Beginne mit dem Akkusativobjekt; es wird zum Subjekt.",
   "source": {
    "chapter": 15,
    "exercise": "3a"
   },
   "items": [
    {
     "q": "Schritt 1: die Hefe in warmem Wasser auflösen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Hefe muss in warmem Wasser aufgelöst werden"
     ]
    },
    {
     "q": "Schritt 2: Mehl und Salz dazugeben",
     "pre": "",
     "end": ".",
     "ok": [
      "Mehl und Salz müssen dazugegeben werden"
     ]
    },
    {
     "q": "Schritt 3: den Teig zehn Minuten kneten",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Teig muss zehn Minuten geknetet werden"
     ]
    },
    {
     "q": "Schritt 4: den Teig zu einem Laib formen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Teig muss zu einem Laib geformt werden"
     ]
    },
    {
     "q": "Schritt 5: den Laib mit Wasser bestreichen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Laib muss mit Wasser bestrichen werden"
     ]
    },
    {
     "q": "Schritt 6: das Brot 40 Minuten backen",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Brot muss 40 Minuten gebacken werden"
     ]
    }
   ]
  },
  {
   "id": "ga15-u3b",
   "type": "type",
   "title": "Beim Backen ging alles schief",
   "instr": "Ergänze den dass-Satz mit den Schritten aus 3a im Präteritum Passiv mit *müssen*. Das Modalverb steht am Ende.",
   "source": {
    "chapter": 15,
    "exercise": "3b"
   },
   "items": [
    {
     "q": "Das Brot ist nichts geworden, weil ich nicht wusste, dass … (Schritt 1)",
     "pre": "Das Brot ist nichts geworden, weil ich nicht wusste, dass ",
     "end": ".",
     "ok": [
      "die Hefe in warmem Wasser aufgelöst werden musste"
     ]
    },
    {
     "q": "Der Teig war zu flüssig, weil ich vergessen hatte, dass … (Schritt 2)",
     "pre": "Der Teig war zu flüssig, weil ich vergessen hatte, dass ",
     "end": ".",
     "ok": [
      "Mehl und Salz dazugegeben werden mussten"
     ]
    },
    {
     "q": "Mir war nicht klar, dass … (Schritt 3)",
     "pre": "Mir war nicht klar, dass ",
     "end": ".",
     "ok": [
      "der Teig zehn Minuten geknetet werden musste"
     ]
    },
    {
     "q": "Niemand hatte mir gesagt, dass … (Schritt 4)",
     "pre": "Niemand hatte mir gesagt, dass ",
     "end": ".",
     "ok": [
      "der Teig zu einem Laib geformt werden musste"
     ]
    },
    {
     "q": "Die Kruste glänzte nicht, weil ich überlesen hatte, dass … (Schritt 5)",
     "pre": "Die Kruste glänzte nicht, weil ich überlesen hatte, dass ",
     "end": ".",
     "ok": [
      "der Laib mit Wasser bestrichen werden musste"
     ]
    },
    {
     "q": "Das Brot war innen roh, denn ich hatte nicht bemerkt, dass … (Schritt 6)",
     "pre": "Das Brot war innen roh, denn ich hatte nicht bemerkt, dass ",
     "end": ".",
     "ok": [
      "das Brot 40 Minuten gebacken werden musste"
     ]
    }
   ]
  },
  {
   "id": "ga15-u7",
   "type": "type",
   "title": "Eigentlich müsste das anders sein",
   "instr": "Sag, wie es eigentlich sein sollte. Beginne mit *Eigentlich* und verwende das Modalverb aus der Klammer im Konjunktiv II Gegenwart Passiv.",
   "source": {
    "chapter": 15,
    "exercise": 7
   },
   "items": [
    {
     "q": "Der Fahrradkeller wird kaum genutzt. (können · häufiger)",
     "pre": "",
     "end": ".",
     "ok": [
      "Eigentlich könnte er häufiger genutzt werden",
      "Eigentlich könnte der Fahrradkeller häufiger genutzt werden"
     ]
    },
    {
     "q": "Die Bücher werden nicht pünktlich zurückgegeben. (sollen · pünktlich)",
     "pre": "",
     "end": ".",
     "ok": [
      "Eigentlich sollten sie pünktlich zurückgegeben werden",
      "Eigentlich sollten die Bücher pünktlich zurückgegeben werden"
     ]
    },
    {
     "q": "Ich werde nicht eingearbeitet. (müssen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Eigentlich müsste ich eingearbeitet werden"
     ]
    },
    {
     "q": "Die Beete werden heute nicht mehr gegossen. (sollen · heute noch)",
     "pre": "",
     "end": ".",
     "ok": [
      "Eigentlich sollten sie heute noch gegossen werden",
      "Eigentlich sollten die Beete heute noch gegossen werden"
     ]
    },
    {
     "q": "Der Antrag wird erst nächste Woche geprüft. (müssen · sofort)",
     "pre": "",
     "end": ".",
     "ok": [
      "Eigentlich müsste er sofort geprüft werden",
      "Eigentlich müsste der Antrag sofort geprüft werden"
     ]
    },
    {
     "q": "Die Solarzellen auf dem Dach werden nicht genutzt. (können · für den Strom im Haus)",
     "pre": "",
     "end": ".",
     "ok": [
      "Eigentlich könnten sie für den Strom im Haus genutzt werden",
      "Eigentlich könnten die Solarzellen für den Strom im Haus genutzt werden",
      "Eigentlich könnten die Solarzellen auf dem Dach für den Strom im Haus genutzt werden"
     ]
    }
   ]
  },
  {
   "id": "ga15-uwritten13",
   "type": "type",
   "title": "Nach der Campingtour",
   "instr": "Beantworte die Fragen mit *Ja* im Präteritum Passiv mit *müssen*.",
   "source": {
    "chapter": 15,
    "training": 12
   },
   "items": [
    {
     "q": "Musstet ihr das Zelt trocknen?",
     "pre": "Ja, ",
     "end": ".",
     "ok": [
      "das Zelt musste getrocknet werden"
     ]
    },
    {
     "q": "Musstet ihr die Schlafsäcke waschen?",
     "pre": "Ja, ",
     "end": ".",
     "ok": [
      "die Schlafsäcke mussten gewaschen werden"
     ]
    },
    {
     "q": "Musstet ihr den Gaskocher reinigen?",
     "pre": "Ja, ",
     "end": ".",
     "ok": [
      "der Gaskocher musste gereinigt werden"
     ]
    },
    {
     "q": "Musstet ihr die Isomatten flicken?",
     "pre": "Ja, ",
     "end": ".",
     "ok": [
      "die Isomatten mussten geflickt werden"
     ]
    },
    {
     "q": "Musstet ihr das Auto ausräumen?",
     "pre": "Ja, ",
     "end": ".",
     "ok": [
      "das Auto musste ausgeräumt werden"
     ]
    },
    {
     "q": "Musstet ihr die Stirnlampen aufladen?",
     "pre": "Ja, ",
     "end": ".",
     "ok": [
      "die Stirnlampen mussten aufgeladen werden"
     ]
    },
    {
     "q": "Musstet ihr den Stellplatz bezahlen?",
     "pre": "Ja, ",
     "end": ".",
     "ok": [
      "der Stellplatz musste bezahlt werden"
     ]
    },
    {
     "q": "Musstet ihr die Fotos sortieren?",
     "pre": "Ja, ",
     "end": ".",
     "ok": [
      "die Fotos mussten sortiert werden"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Renovierung: Was ging?",
  "intro": "Antworte mit Ja und dem Modalverb aus der Frage – im Präteritum Passiv.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Konntet ihr das Fenster abdichten?"
     ],
     [
      "e",
      "",
      "Präteritum Passiv"
     ]
    ],
    "say": "Ja, das Fenster {v:konnte} {t:abgedichtet werden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Konntet ihr die Fliesen verlegen?"
     ],
     [
      "e",
      "",
      "Präteritum Passiv"
     ]
    ],
    "say": "Ja, die Fliesen {v:konnten} {t:verlegt werden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Konntet ihr den Wasserhahn austauschen?"
     ],
     [
      "e",
      "",
      "Präteritum Passiv"
     ]
    ],
    "say": "Ja, der Wasserhahn {v:konnte} {t:ausgetauscht werden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Konntet ihr die Tür abschleifen?"
     ],
     [
      "e",
      "",
      "Präteritum Passiv"
     ]
    ],
    "say": "Ja, die Tür {v:konnte} {t:abgeschliffen werden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Konntet ihr die Steckdosen anschließen?"
     ],
     [
      "e",
      "",
      "Präteritum Passiv"
     ]
    ],
    "say": "Ja, die Steckdosen {v:konnten} {t:angeschlossen werden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Konntet ihr das Regal aufbauen?"
     ],
     [
      "e",
      "",
      "Präteritum Passiv"
     ]
    ],
    "say": "Ja, das Regal {v:konnte} {t:aufgebaut werden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Konntet ihr den Boden versiegeln?"
     ],
     [
      "e",
      "",
      "Präteritum Passiv"
     ]
    ],
    "say": "Ja, der Boden {v:konnte} {t:versiegelt werden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Konntet ihr die Wände tapezieren?"
     ],
     [
      "e",
      "",
      "Präteritum Passiv"
     ]
    ],
    "say": "Ja, die Wände {v:konnten} {t:tapeziert werden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Musstet ihr den Keller entrümpeln?"
     ],
     [
      "e",
      "",
      "Präteritum Passiv"
     ]
    ],
    "say": "Ja, der Keller {v:musste} {t:entrümpelt werden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Durftet ihr die Wand durchbrechen?"
     ],
     [
      "e",
      "",
      "Präteritum Passiv"
     ]
    ],
    "say": "Ja, die Wand {v:durfte} {t:durchbrochen werden}."
   }
  ]
 },
 "source": {
  "chapter": 15,
  "partners": []
 },
 "exercisePaging": true
});
