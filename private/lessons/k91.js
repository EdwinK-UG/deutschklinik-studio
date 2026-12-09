/* Kapitel 6 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 91,
 "level": "B2",
 "group": "Wortpositionen im Satz",
 "title": "Satznegation und Teilnegation mit nicht",
 "kicker": "Ich komme morgen nicht ins Büro.",
 "intro": "Wo nicht steht, entscheidet, was verneint wird: die ganze Aussage oder nur ein Teil davon. Bei der Satznegation rückt nicht weit nach rechts, bei der Teilnegation steht es direkt vor dem verneinten Wort.",
 "hero": "Mehdi kann seine Schwester heute leider nicht vom Flughafen abholen.",
 "scene": {
  "kind": "negation",
  "bubble": "Ich kann heute leider *nicht* zum Training kommen.",
  "label": "nicht vor der Richtungsangabe",
  "alt": "Eine Person sagt ab: Ich kann heute leider nicht zum Training kommen."
 },
 "understand": [
  {
   "type": "slots",
   "title": "Die Grenze im Mittelfeld",
   "rows": [
    [
     [
      "Subjekt",
      "n",
      ""
     ],
     [
      "Verb 1",
      "v",
      ""
     ],
     [
      "Pronomen",
      "",
      "links"
     ],
     [
      "Dativ (bestimmt)",
      "",
      "links"
     ],
     [
      "Akkusativ (bestimmt)",
      "",
      "links"
     ],
     [
      "temporal",
      "",
      "links"
     ],
     [
      "kausal",
      "",
      "links"
     ],
     [
      "nicht",
      "q",
      "Grenze"
     ],
     [
      "modal",
      "",
      "rechts"
     ],
     [
      "lokal",
      "",
      "rechts"
     ],
     [
      "Verbgefährte",
      "",
      "rechts"
     ],
     [
      "Verb 2",
      "vt",
      ""
     ]
    ]
   ],
   "note": "Bei der Satznegation verneint nicht die Aussage des ganzen Satzes. Dann gilt eine feste Grenze: Pronomen, bestimmte Objekte sowie Zeit- und Grundangaben stehen links von nicht. Angaben zur Art und Weise, zum Ort und der Verbgefährte stehen rechts davon. Ganz am Ende folgt nur noch der zweite Verbteil.",
   "scene": {
    "kind": "negation",
    "bubble": "Er hat den Brief gestern wegen des Streiks *nicht* pünktlich zur Post gebracht.",
    "label": "Links und rechts von nicht",
    "alt": "Ein Satz mit nicht in der Mitte des Mittelfelds."
   }
  },
  {
   "type": "grid",
   "title": "Zwei Sätze, Glied für Glied",
   "head": [
    "",
    "Subjekt",
    "Verb 1",
    "Objekt / Pronomen",
    "temporal",
    "kausal",
    "",
    "modal",
    "lokal / Verbgefährte",
    "Verb 2"
   ],
   "rows": [
    [
     "Satz 1",
     "Kato",
     "{v:wollte}",
     "die Gäste",
     "am Freitag",
     "wegen des Staus",
     "{e:nicht}",
     "allein",
     "am Flughafen",
     "{t:abholen}."
    ],
    [
     "Satz 2",
     "Ich",
     "{v:kann}",
     "mich",
     "morgen",
     "wegen des Umzugs",
     "{e:nicht}",
     "",
     "um die Pflanzen",
     "{t:kümmern}."
    ]
   ],
   "foot": "In Satz 1 steht nach nicht eine Modalangabe (allein) und eine Ortsangabe (am Flughafen). In Satz 2 folgt auf nicht direkt der Verbgefährte: das Präpositionalobjekt um die Pflanzen, das fest zu sich kümmern gehört."
  },
  {
   "type": "cards",
   "title": "Faustregeln für die Satznegation",
   "items": [
    {
     "t": "Tendenz: nach rechts",
     "icon": "arrow-right",
     "p": "Bei der Satznegation steht nicht möglichst weit hinten im Mittelfeld. Hat der Satz kein Element rechts von nicht, steht nicht ganz am Ende.",
     "ex": "Die Heizung {v:funktioniert} {e:nicht}."
    },
    {
     "t": "Links: Bekanntes",
     "icon": "arrow-left",
     "p": "Pronomen, Objekte mit bestimmtem Artikel, Zeitangaben und Grundangaben stehen vor nicht.",
     "ex": "Ich {v:habe} ihm die Datei gestern wegen der Panne {e:nicht} {t:geschickt}."
    },
    {
     "t": "Rechts: Art und Weise, Ort",
     "icon": "map-pin",
     "p": "Modalangaben (gern, gut, allein, mit Absicht) und Ortsangaben (im Hof, nach Wien, zur Arbeit) stehen hinter nicht.",
     "ex": "Sie {v:singt} {e:nicht} gern auf der Bühne."
    },
    {
     "t": "Rechts: der Verbgefährte",
     "icon": "link",
     "p": "Präpositionalobjekte, Adjektive bei sein/werden, Nomen ohne Artikel, Funktionsverbgefüge und Verb-Verb-Kombinationen stehen direkt hinter nicht. So entstehen Verbindungen wie nicht Schach spielen, nicht müde sein, nicht auf den Bus warten.",
     "ex": "Wir {v:sind} am Abend {e:nicht} tanzen {t:gegangen}."
    }
   ],
   "foot": "Mehr zu den Verbgefährten (Präpositionalobjekt, Adjektiv, Nomen ohne Artikel, Funktionsverbgefüge, Verb + Verb) findest du in der Lektion über die engen Begleiter des Verbs (Kapitel 5)."
  },
  {
   "type": "note",
   "title": "Teilnegation: nur ein Satzteil wird verneint",
   "text": "Man kann auch gezielt nur einen einzigen Satzteil verneinen. Dann steht nicht unmittelbar vor diesem Satzteil – egal, wo er im Satz steht. Beim Sprechen liegt die Betonung auf dem verneinten Satzteil, und oft folgt mit sondern die richtige Information."
  },
  {
   "type": "grid",
   "title": "Ein Satz, fünf Teilnegationen",
   "head": [
    "Verneint wird …",
    "Satz",
    "Korrektur"
   ],
   "rows": [
    [
     "das Subjekt",
     "{e:Nicht meine Schwester} bringt dir morgen den Kuchen ins Büro,",
     "sondern mein Bruder."
    ],
    [
     "das Dativobjekt",
     "Meine Schwester bringt {e:nicht dir} morgen den Kuchen ins Büro,",
     "sondern deiner Kollegin."
    ],
    [
     "die Zeitangabe",
     "Meine Schwester bringt dir {e:nicht morgen} den Kuchen ins Büro,",
     "sondern übermorgen."
    ],
    [
     "das Akkusativobjekt",
     "Meine Schwester bringt dir morgen {e:nicht den Kuchen} ins Büro,",
     "sondern die Torte."
    ],
    [
     "die Richtungsangabe",
     "Meine Schwester bringt dir morgen den Kuchen {e:nicht ins Büro},",
     "sondern nach Hause."
    ]
   ],
   "foot": "Der markierte Satzteil wird betont. Vergleiche: Bei der Satznegation stünde nicht vor ins Büro und ohne sondern – Meine Schwester bringt dir morgen den Kuchen nicht ins Büro. Erst die Betonung und die Korrektur machen daraus eine Teilnegation."
  },
  {
   "type": "merk",
   "text": "Te – Ka – nicht – Mo – Lo: Zeit und Grund stehen vor nicht, Art und Weise und Ort dahinter.",
   "scene": {
    "kind": "tekamolo",
    "bubble": "Wir fahren morgen wegen der Hitze *nicht* mit dem Rad an den See.",
    "label": "te-ka-nicht-mo-lo",
    "alt": "Reihenfolge temporal, kausal, nicht, modal, lokal."
   }
  }
 ],
 "examples": [
  "Ich {v:kann} dir das Buch heute {e:nicht} {t:zurückgeben}.",
  "Die Kinder {v:haben} wegen des Gewitters {e:nicht} im Garten {t:gespielt}.",
  "Er {v:interessiert} sich {e:nicht} für Fußball.",
  "Wir {v:haben} die Nachbarn gestern {e:nicht} {t:gesehen}.",
  "{e:Nicht ich} habe angerufen, sondern meine Mutter.",
  "Sie {v:fährt} {e:nicht} mit dem Bus, sondern mit dem Rad."
 ],
 "exercises": [
  {
   "id": "ga6-u1",
   "type": "select",
   "title": "Vor oder hinter nicht?",
   "instr": "Stell dir vor, nicht verneint den ganzen Satz. Steht der Ausdruck links oder rechts von nicht – und zu welcher Gruppe gehört er? Wähle eine Antwort.",
   "source": {
    "chapter": 6,
    "exercise": "1"
   },
   "items": [
    {
     "q": "uns",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "links – Pronomen"
     ]
    },
    {
     "q": "vorgestern",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "links – temporal"
     ]
    },
    {
     "q": "mit Absicht",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "rechts – modal"
     ]
    },
    {
     "q": "seinem Onkel",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "links – Dativobjekt"
     ]
    },
    {
     "q": "wegen des Streiks",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "links – kausal"
     ]
    },
    {
     "q": "draußen",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "rechts – lokal"
     ]
    },
    {
     "q": "die Rechnung",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "links – Akkusativobjekt (bestimmt)"
     ]
    },
    {
     "q": "auf den Bus (warten)",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "rechts – Verbgefährte"
     ]
    },
    {
     "q": "ihn",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "links – Pronomen"
     ]
    },
    {
     "q": "nächste Woche",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "links – temporal"
     ]
    },
    {
     "q": "schnell",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "rechts – modal"
     ]
    },
    {
     "q": "trotz des Regens",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "links – kausal"
     ]
    },
    {
     "q": "im Keller",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "rechts – lokal"
     ]
    },
    {
     "q": "Gitarre (spielen)",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "rechts – Verbgefährte"
     ]
    },
    {
     "q": "den Schlüssel",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "links – Akkusativobjekt (bestimmt)"
     ]
    },
    {
     "q": "aus Neugier",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "links – kausal"
     ]
    },
    {
     "q": "abends",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "links – temporal"
     ]
    },
    {
     "q": "sorgfältig",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "rechts – modal"
     ]
    },
    {
     "q": "schwimmen (gehen)",
     "options": [
      "links – Pronomen",
      "links – Dativobjekt",
      "links – Akkusativobjekt (bestimmt)",
      "links – temporal",
      "links – kausal",
      "rechts – modal",
      "rechts – lokal",
      "rechts – Verbgefährte"
     ],
     "ok": [
      "rechts – Verbgefährte"
     ]
    }
   ]
  },
  {
   "id": "ga6-u2",
   "type": "type",
   "title": "Ein Ausflug, der nicht stattfand",
   "instr": "Verneine die ganze Aussage. Füge nur nicht ein – alle anderen Wörter bleiben an ihrem Platz.",
   "source": {
    "chapter": 6,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Der Wecker hat um sechs Uhr geklingelt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Wecker hat um sechs Uhr nicht geklingelt"
     ]
    },
    {
     "q": "Wir sind kurz danach zum Bahnhof gefahren.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir sind kurz danach nicht zum Bahnhof gefahren"
     ]
    },
    {
     "q": "Wir haben im Zug gefrühstückt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben nicht im Zug gefrühstückt"
     ]
    },
    {
     "q": "Wir sind um zehn Uhr am See angekommen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir sind um zehn Uhr nicht am See angekommen"
     ]
    },
    {
     "q": "Die Kinder sind mittags im See geschwommen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kinder sind mittags nicht im See geschwommen"
     ]
    },
    {
     "q": "Wir haben am Nachmittag die Wanderkarte gefunden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben am Nachmittag die Wanderkarte nicht gefunden"
     ]
    },
    {
     "q": "Meine Frau hat sich über den Ausflug gefreut.",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Frau hat sich nicht über den Ausflug gefreut"
     ]
    }
   ]
  },
  {
   "id": "ga6-u3",
   "type": "type",
   "title": "Fehler: Amara ist erkältet",
   "instr": "In jedem Satz steht nicht an der falschen Stelle. Schreibe den Satz richtig. Verschiebe nur nicht.",
   "source": {
    "chapter": 6,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Am Wochenende konnte Amara Klavier nicht üben.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Wochenende konnte Amara nicht Klavier üben"
     ]
    },
    {
     "q": "Ihre Mitbewohnerin wollte deshalb tanzen nicht gehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihre Mitbewohnerin wollte deshalb nicht tanzen gehen"
     ]
    },
    {
     "q": "Amara war mit ihrer Stimme zufrieden nicht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara war mit ihrer Stimme nicht zufrieden"
     ]
    },
    {
     "q": "Deshalb hat sie sich um den Haushalt nicht gekümmert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Deshalb hat sie sich nicht um den Haushalt gekümmert"
     ]
    },
    {
     "q": "Sie ist nicht am Montag zur Arbeit gegangen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie ist am Montag nicht zur Arbeit gegangen"
     ]
    },
    {
     "q": "Aber nächsten Freitag will sie zu Hause nicht bleiben.",
     "pre": "",
     "end": ".",
     "ok": [
      "Aber nächsten Freitag will sie nicht zu Hause bleiben"
     ]
    }
   ]
  },
  {
   "id": "ga6-u4",
   "type": "type",
   "title": "Satznegation in vielen Satzmustern",
   "instr": "Verneine die ganze Aussage. Füge nur nicht ein – alle anderen Wörter bleiben an ihrem Platz.",
   "source": {
    "chapter": 6,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Sie besucht uns.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie besucht uns nicht"
     ]
    },
    {
     "q": "Sie hört mich gut.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie hört mich nicht gut"
     ]
    },
    {
     "q": "Wir können morgen früh helfen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir können morgen früh nicht helfen"
     ]
    },
    {
     "q": "Er fährt in die Stadt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er fährt nicht in die Stadt"
     ]
    },
    {
     "q": "Ich tanze gerne auf Hochzeiten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich tanze nicht gerne auf Hochzeiten"
     ]
    },
    {
     "q": "Sie wollte ihrem Neffen das Fahrrad leihen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie wollte ihrem Neffen das Fahrrad nicht leihen"
     ]
    },
    {
     "q": "Er nimmt am Donnerstag an der Sitzung des Vereins teil.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er nimmt am Donnerstag nicht an der Sitzung des Vereins teil"
     ]
    },
    {
     "q": "Sie will in den Ferien am Meer tauchen gehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie will in den Ferien nicht am Meer tauchen gehen"
     ]
    },
    {
     "q": "Sie ruht sich heute im Garten aus.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie ruht sich heute nicht im Garten aus"
     ]
    },
    {
     "q": "Der Vertrag konnte gestern im Rathaus unterschrieben werden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Vertrag konnte gestern nicht im Rathaus unterschrieben werden"
     ]
    },
    {
     "q": "Ich kenne die neue Nachbarin.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich kenne die neue Nachbarin nicht"
     ]
    }
   ]
  },
  {
   "id": "ga6-u5",
   "type": "fill",
   "title": "Das Fest für Opa: nicht …, sondern …",
   "instr": "Hier wird jeweils nur ein Satzteil verneint. Ergänze die Korrektur nach sondern mit einem Ausdruck aus dem Kasten.",
   "bank": [
    "am Sonntag",
    "seine Schwester",
    "ihrem Onkel",
    "wegen der Rede",
    "viel zu schnell",
    "weil wir ihn lieben"
   ],
   "source": {
    "chapter": 6,
    "exercise": "5"
   },
   "items": [
    "Die Feier für Opa fand nicht am Samstag statt, sondern [[am Sonntag]].",
    "Nicht Jonas hat die Torte gebacken, sondern [[seine Schwester]].",
    "Lena hat die Einladung nicht ihrer Tante gegeben, sondern [[ihrem Onkel]].",
    "Opa hat nicht wegen der Torte gelacht, sondern [[wegen der Rede]].",
    "Jonas hat die Rede nicht langsam gehalten, sondern [[viel zu schnell]].",
    "Wir sind nicht gekommen, weil es Essen gab, sondern [[weil wir ihn lieben]]."
   ],
   "perGap": true
  },
  {
   "id": "ga6-uwritten",
   "type": "type",
   "title": "Nein sagen: ganze Sätze verneinen",
   "instr": "Antworte mit Nein und einem ganzen Satz. Verneine die ganze Aussage mit nicht. Wiederhole die Nomen (keine Pronomen) und passe die Person an.",
   "commas": true,
   "source": {
    "chapter": 6,
    "training": 5
   },
   "items": [
    {
     "q": "Tanzt du gern Salsa?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich tanze nicht gern Salsa",
      "Nein, ich tanze nicht gerne Salsa"
     ]
    },
    {
     "q": "Kennst du diesen Film?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich kenne diesen Film nicht"
     ]
    },
    {
     "q": "Ist der Zug heute pünktlich abgefahren?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, der Zug ist heute nicht pünktlich abgefahren"
     ]
    },
    {
     "q": "Hat sie sich gestern im Kurs über den Test beschwert?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, sie hat sich gestern im Kurs nicht über den Test beschwert",
      "Nein, sie hat sich gestern nicht im Kurs über den Test beschwert"
     ]
    },
    {
     "q": "Gehört die Jacke Mehdi?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, die Jacke gehört Mehdi nicht"
     ]
    },
    {
     "q": "Bist du im Sommer nach Wien geflogen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich bin im Sommer nicht nach Wien geflogen"
     ]
    },
    {
     "q": "Hast du gestern Gitarre geübt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich habe gestern nicht Gitarre geübt"
     ]
    },
    {
     "q": "Gehst du morgen ins Theater?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich gehe morgen nicht ins Theater"
     ]
    }
   ]
  },
  {
   "id": "gap1-u1",
   "type": "type",
   "title": "Zu zweit: Eine Rede zur Gartenöffnung",
   "instr": "Die Rede ist in zwei Rollen aufgeteilt (A und B). Bilde aus den Bausteinen den Rest des Satzes. Der Satzanfang steht schon vor dem Feld. Verwende alle Bausteine und setze die Kommas.",
   "commas": true,
   "source": {
    "partner": 1,
    "exercise": "1"
   },
   "before": {
    "type": "note",
    "title": "Die Situation",
    "text": "Die Wohnungsgenossenschaft hat im Hinterhof einen Gemeinschaftsgarten angelegt. Die Vorsitzende hält zur Eröffnung eine kurze Rede. Zwei Personen bereiten sie gemeinsam vor: A übernimmt die Sätze 1, 3, 5 … und B die Sätze 2, 4, 6 …"
   },
   "items": [
    {
     "q": "pflegt · einen Garten · auch die Nachbarschaft · pflegt",
     "pre": "A: Wer",
     "end": ".",
     "ok": [
      "einen Garten pflegt, pflegt auch die Nachbarschaft"
     ]
    },
    {
     "q": "von ihrer Großmutter · hat · gelernt · unsere Gärtnerin Wanjiru",
     "pre": "B: Diesen Satz",
     "end": ".",
     "ok": [
      "hat unsere Gärtnerin Wanjiru von ihrer Großmutter gelernt"
     ]
    },
    {
     "q": "bin · ich · sehr froh · einweihen zu können · heute · unseren Gemeinschaftsgarten",
     "pre": "A: Darum",
     "end": ".",
     "ok": [
      "bin ich sehr froh, heute unseren Gemeinschaftsgarten einweihen zu können",
      "bin ich sehr froh, unseren Gemeinschaftsgarten heute einweihen zu können",
      "bin ich heute sehr froh, unseren Gemeinschaftsgarten einweihen zu können",
      "bin ich sehr froh heute unseren Gemeinschaftsgarten einweihen zu können",
      "bin ich sehr froh unseren Gemeinschaftsgarten heute einweihen zu können",
      "bin ich heute sehr froh unseren Gemeinschaftsgarten einweihen zu können"
     ]
    },
    {
     "q": "können · hier · alle Mieterinnen und Mieter · ihr eigenes Gemüse · anbauen",
     "pre": "B: Ab heute",
     "end": ".",
     "ok": [
      "können alle Mieterinnen und Mieter hier ihr eigenes Gemüse anbauen",
      "können hier alle Mieterinnen und Mieter ihr eigenes Gemüse anbauen"
     ]
    },
    {
     "q": "dass · zusammenbringt · der Garten · Alt und Jung",
     "pre": "A: Und ich hoffe,",
     "end": ".",
     "ok": [
      "dass der Garten Alt und Jung zusammenbringt"
     ]
    },
    {
     "q": "wir · haben · nicht nur die Beete · sondern auch einen kleinen Teich · angelegt",
     "pre": "B: Aber",
     "end": ".",
     "ok": [
      "wir haben nicht nur die Beete, sondern auch einen kleinen Teich angelegt",
      "wir haben nicht nur die Beete angelegt, sondern auch einen kleinen Teich"
     ]
    },
    {
     "q": "haben · selbst · mitgeholfen · beim Bau des Gartenhauses",
     "pre": "A: Viele von Ihnen",
     "end": ".",
     "ok": [
      "haben beim Bau des Gartenhauses selbst mitgeholfen",
      "haben selbst beim Bau des Gartenhauses mitgeholfen"
     ]
    },
    {
     "q": "Sie · haben · sich · einstimmig · einen Kräutergarten · gewünscht",
     "pre": "B: Bei der Versammlung",
     "end": ".",
     "ok": [
      "haben Sie sich einstimmig einen Kräutergarten gewünscht"
     ]
    },
    {
     "q": "ist · gut für die Bienen · und · macht · wenig Arbeit",
     "pre": "A: Ein Kräutergarten",
     "end": ".",
     "ok": [
      "ist gut für die Bienen und macht wenig Arbeit",
      "macht wenig Arbeit und ist gut für die Bienen"
     ]
    },
    {
     "q": "alte Gemüsesorten · pflanzt · aus der Region · am liebsten",
     "pre": "B: Unsere Gärtnerin",
     "end": ".",
     "ok": [
      "pflanzt am liebsten alte Gemüsesorten aus der Region"
     ]
    },
    {
     "q": "hat · von einem Hof in der Nähe · sie · bekommen",
     "pre": "A: Die Samen",
     "end": ".",
     "ok": [
      "hat sie von einem Hof in der Nähe bekommen"
     ]
    },
    {
     "q": "die Tomaten · im August · reif sind · wir · feiern · ein Erntefest",
     "pre": "B: Wenn",
     "end": ".",
     "ok": [
      "die Tomaten im August reif sind, feiern wir ein Erntefest",
      "im August die Tomaten reif sind, feiern wir ein Erntefest"
     ]
    },
    {
     "q": "sind · herzlich · eingeladen · alle Nachbarinnen und Nachbarn",
     "pre": "A: Dazu",
     "end": ".",
     "ok": [
      "sind alle Nachbarinnen und Nachbarn herzlich eingeladen"
     ]
    },
    {
     "q": "wurde · von der Stadt · gefördert · mit einem kleinen Zuschuss",
     "pre": "B: Der Garten",
     "end": ".",
     "ok": [
      "wurde von der Stadt mit einem kleinen Zuschuss gefördert",
      "wurde mit einem kleinen Zuschuss von der Stadt gefördert"
     ]
    },
    {
     "q": "lade · ich · Sie · ein · zu einem Rundgang durch die Beete",
     "pre": "A: Jetzt",
     "end": ".",
     "ok": [
      "lade ich Sie zu einem Rundgang durch die Beete ein"
     ]
    },
    {
     "q": "viel Freude · ich · wünsche · Ihnen · beim Gärtnern",
     "pre": "B: Und nun",
     "end": ".",
     "ok": [
      "wünsche ich Ihnen viel Freude beim Gärtnern",
      "wünsche ich Ihnen beim Gärtnern viel Freude"
     ]
    }
   ]
  },
  {
   "id": "gap1-u3",
   "type": "type",
   "title": "Zu zweit: Garten und Fotos verneinen",
   "instr": "Die 24 Sätze gehören abwechselnd zu Rolle A und Rolle B; die Rolle steht vor dem Feld. Verneine jeden Satz als Ganzes mit nicht und schreibe nur den Satz (ohne A: oder B:). Ändere sonst nichts: Wörter, Reihenfolge und Frageform bleiben.",
   "source": {
    "partner": 1,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Ich gieße.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich gieße nicht"
     ]
    },
    {
     "q": "Ich gieße heute.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich gieße heute nicht"
     ]
    },
    {
     "q": "Ich gieße heute für meine Nachbarin.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich gieße heute nicht für meine Nachbarin",
      "Ich gieße heute für meine Nachbarin nicht"
     ]
    },
    {
     "q": "Ich gieße heute im Hof.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich gieße heute nicht im Hof"
     ]
    },
    {
     "q": "Ich habe auch gestern gegossen.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich habe auch gestern nicht gegossen"
     ]
    },
    {
     "q": "Ich räume jetzt auf.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich räume jetzt nicht auf"
     ]
    },
    {
     "q": "Ich gieße gern.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich gieße nicht gern"
     ]
    },
    {
     "q": "Ich gieße den Kaktus.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich gieße den Kaktus nicht"
     ]
    },
    {
     "q": "Ich schenke meiner Nachbarin den Kaktus.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich schenke meiner Nachbarin den Kaktus nicht"
     ]
    },
    {
     "q": "Ich freue mich auf die Ernte.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich freue mich nicht auf die Ernte"
     ]
    },
    {
     "q": "Ich gieße heute trotz des Regens.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich gieße heute trotz des Regens nicht"
     ]
    },
    {
     "q": "Ich habe den Gärtner angerufen.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich habe den Gärtner nicht angerufen"
     ]
    },
    {
     "q": "Mein Nachbar will Rasen mähen.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Mein Nachbar will nicht Rasen mähen"
     ]
    },
    {
     "q": "Ich habe ihr das erzählt.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich habe ihr das nicht erzählt"
     ]
    },
    {
     "q": "Ich kann auch gut fotografieren.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich kann auch nicht gut fotografieren"
     ]
    },
    {
     "q": "Ich freue mich auf die Ausstellung am Samstag.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich freue mich nicht auf die Ausstellung am Samstag"
     ]
    },
    {
     "q": "Unsere Fotografin kann morgen kommen.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Unsere Fotografin kann morgen nicht kommen"
     ]
    },
    {
     "q": "Ich habe dem Verein wegen der Ferien Bescheid gegeben.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich habe dem Verein wegen der Ferien nicht Bescheid gegeben"
     ]
    },
    {
     "q": "Interessieren Sie sich für Landschaftsfotografie?",
     "pre": "A:",
     "end": "?",
     "ok": [
      "Interessieren Sie sich nicht für Landschaftsfotografie"
     ]
    },
    {
     "q": "Kennen Sie diesen Fotografen?",
     "pre": "B:",
     "end": "?",
     "ok": [
      "Kennen Sie diesen Fotografen nicht"
     ]
    },
    {
     "q": "Ich erinnere mich an seine Ausstellung vor fünf Jahren.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich erinnere mich nicht an seine Ausstellung vor fünf Jahren"
     ]
    },
    {
     "q": "Ich kann Ihnen den Bildband leihen.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich kann Ihnen den Bildband nicht leihen"
     ]
    },
    {
     "q": "Ich habe meinem Bruder den Bildband geschenkt.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich habe meinem Bruder den Bildband nicht geschenkt"
     ]
    },
    {
     "q": "Ich gehe gern in Fotoausstellungen.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich gehe nicht gern in Fotoausstellungen",
      "Ich gehe nicht gerne in Fotoausstellungen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Laut üben: Nein, so war es nicht",
  "intro": "Lies die Frage und antworte laut mit Nein. Verneine die ganze Aussage. Achte darauf, wo nicht steht.",
  "items": [
   {
    "cue": [
     [
      "x",
      "coffee",
      "Trinkst du gern Tee?"
     ],
     [
      "e",
      "ban",
      "Nein + nicht"
     ]
    ],
    "say": "Nein, ich {v:trinke} {e:nicht} gern Tee."
   },
   {
    "cue": [
     [
      "x",
      "book-open",
      "Verstehst du die Aufgabe?"
     ],
     [
      "e",
      "ban",
      "Nein + nicht"
     ]
    ],
    "say": "Nein, ich {v:verstehe} die Aufgabe {e:nicht}."
   },
   {
    "cue": [
     [
      "x",
      "alarm-clock",
      "Ist er gestern früh aufgestanden?"
     ],
     [
      "e",
      "ban",
      "Nein + nicht"
     ]
    ],
    "say": "Nein, er {v:ist} gestern {e:nicht} früh {t:aufgestanden}."
   },
   {
    "cue": [
     [
      "x",
      "volume-2",
      "Hat sie sich am Montag im Büro über den Lärm geärgert?"
     ],
     [
      "e",
      "ban",
      "Nein + nicht"
     ]
    ],
    "say": "Nein, sie {v:hat} sich am Montag im Büro {e:nicht} über den Lärm {t:geärgert}."
   },
   {
    "cue": [
     [
      "x",
      "bike",
      "Gehört das Fahrrad Lena?"
     ],
     [
      "e",
      "ban",
      "Nein + nicht"
     ]
    ],
    "say": "Nein, das Fahrrad {v:gehört} Lena {e:nicht}."
   },
   {
    "cue": [
     [
      "x",
      "sun",
      "Seid ihr am Sonntag an den Strand gefahren?"
     ],
     [
      "e",
      "ban",
      "Nein + nicht"
     ]
    ],
    "say": "Nein, wir {v:sind} am Sonntag {e:nicht} an den Strand {t:gefahren}."
   },
   {
    "cue": [
     [
      "x",
      "heart-pulse",
      "Hast du heute Yoga gemacht?"
     ],
     [
      "e",
      "ban",
      "Nein + nicht"
     ]
    ],
    "say": "Nein, ich {v:habe} heute {e:nicht} Yoga {t:gemacht}."
   },
   {
    "cue": [
     [
      "x",
      "clapperboard",
      "Kommst du morgen ins Kino?"
     ],
     [
      "e",
      "ban",
      "Nein + nicht"
     ]
    ],
    "say": "Nein, ich {v:komme} morgen {e:nicht} ins Kino."
   },
   {
    "cue": [
     [
      "x",
      "car",
      "Kannst du am Wochenende Auto fahren?"
     ],
     [
      "e",
      "ban",
      "Nein + nicht"
     ]
    ],
    "say": "Nein, ich {v:kann} am Wochenende {e:nicht} Auto {t:fahren}."
   },
   {
    "cue": [
     [
      "x",
      "key-round",
      "Hast du dem Vermieter die Schlüssel zurückgegeben?"
     ],
     [
      "e",
      "ban",
      "Nein + nicht"
     ]
    ],
    "say": "Nein, ich {v:habe} dem Vermieter die Schlüssel {e:nicht} {t:zurückgegeben}."
   }
  ]
 },
 "source": {
  "chapter": 6,
  "partners": [
   1
  ]
 },
 "exercisePaging": true
});
