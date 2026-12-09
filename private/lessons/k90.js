/* Kapitel 5 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 90,
 "level": "B2",
 "group": "Wortpositionen im Satz",
 "title": "Enge Begleiter des Verbs und ihre Position",
 "kicker": "Am Samstag haben wir Schach gespielt.",
 "intro": "Manche Wörter hängen so fest an einem Verb, dass sie mit ihm eine Einheit bilden. Diese Verbgefährten rücken ganz nach hinten: ans Satzende oder direkt vor den zweiten Verbteil.",
 "hero": "Wir wollen morgen früh im Park Tennis spielen.",
 "scene": {
  "kind": "tennis",
  "bubble": "Wir wollen morgen früh im Park *Tennis spielen*.",
  "label": "Der Verbgefährte steht direkt vor dem Infinitiv",
  "alt": "Zwei Personen mit Tennisschlägern. Satz: Wir wollen morgen früh im Park Tennis spielen."
 },
 "understand": [
  {
   "type": "slots",
   "title": "Der letzte Platz vor der Klammer",
   "rows": [
    [
     [
      "Amara",
      "n",
      "Subjekt"
     ],
     [
      "spielt",
      "v",
      "Verbteil 1"
     ],
     [
      "samstags",
      "",
      "wann?"
     ],
     [
      "mit ihrem Bruder",
      "",
      "mit wem?"
     ],
     [
      "Schach",
      "q",
      "Verbgefährte"
     ]
    ],
    [
     [
      "Amara",
      "n",
      "Subjekt"
     ],
     [
      "hat",
      "v",
      "Verbteil 1"
     ],
     [
      "am Samstag",
      "",
      "wann?"
     ],
     [
      "mit ihrem Bruder",
      "",
      "mit wem?"
     ],
     [
      "Schach",
      "q",
      "Verbgefährte"
     ],
     [
      "gespielt",
      "vt",
      "Verbteil 2"
     ]
    ]
   ],
   "note": "Ein Verbgefährte ist ein Wort oder eine Wortgruppe, die so eng zum Verb gehört, dass beide zusammen erst die eigentliche Bedeutung ergeben: Schach spielen, müde sein, auf etwas warten. Alle anderen Angaben (wann, warum, wie, wo, mit wem) stehen im Mittelfeld davor. Der Verbgefährte selbst steht ganz hinten: Gibt es nur ein Verb, schließt er den Satz ab. Gibt es einen zweiten Verbteil (Partizip, Infinitiv, Präfix), steht er unmittelbar davor.",
   "scene": {
    "kind": "clause-end",
    "bubble": "Amara hat am Samstag mit ihrem Bruder *Schach gespielt*.",
    "label": "Verbgefährte und zweiter Verbteil bilden das Ende",
    "alt": "Satzklammer mit Verbgefährte direkt vor dem Partizip."
   }
  },
  {
   "type": "grid",
   "title": "Fünf Arten von Verbgefährten",
   "head": [
    "Art",
    "Anfang + Verbteil 1",
    "Angaben im Mittelfeld",
    "Verbgefährte",
    "Verbteil 2"
   ],
   "rows": [
    [
     "Verb + Präpositionalobjekt (warten auf)",
     "Kato {v:wartet}",
     "seit einer halben Stunde am Gleis",
     "{e:auf den Anschlusszug}.",
     ""
    ],
    [
     "… ebenso mit Präpositionalpronomen (darauf)",
     "Kato {v:hat}",
     "seit einer halben Stunde am Gleis",
     "{e:darauf}",
     "{t:gewartet}."
    ],
    [
     "Verb + Adjektiv (nervös sein)",
     "Die Sängerin {v:ist}",
     "vor jedem Auftritt in der Garderobe",
     "{e:nervös}.",
     ""
    ],
    [
     "… ebenso werden, machen, sich fühlen + Adjektiv",
     "Die Sängerin {v:ist}",
     "vor dem letzten Auftritt in der Garderobe",
     "{e:nervös}",
     "{t:geworden}."
    ],
    [
     "Verb-Nomen-Kombination (Schach spielen)",
     "Opa {v:spielt}",
     "jeden Abend mit den Nachbarn",
     "{e:Schach}.",
     ""
    ],
    [
     "… Nomen ohne Artikel",
     "Opa {v:möchte}",
     "heute Abend wieder mit den Nachbarn",
     "{e:Schach}",
     "{t:spielen}."
    ],
    [
     "Funktionsverbgefüge (eine Entscheidung treffen)",
     "Der Vorstand {v:trifft}",
     "am Freitag nach langer Diskussion",
     "{e:eine Entscheidung}.",
     ""
    ],
    [
     "… festes Nomen + Verb",
     "Der Vorstand {v:hat}",
     "am Freitag nach langer Diskussion",
     "{e:eine Entscheidung}",
     "{t:getroffen}."
    ],
    [
     "Verb-Verb-Kombination (schwimmen gehen)",
     "Wir {v:gehen}",
     "in den Ferien fast jeden Morgen",
     "{e:schwimmen}.",
     ""
    ],
    [
     "… Infinitiv + Verb",
     "Wir {v:wollen}",
     "in den Ferien fast jeden Morgen",
     "{e:schwimmen}",
     "{t:gehen}."
    ]
   ],
   "hl": [
    1,
    3,
    5,
    7,
    9
   ],
   "foot": "In jeder Zeile gibt es zwei Fassungen: ohne zweiten Verbteil steht der Verbgefährte am Satzende, mit zweitem Verbteil direkt davor. Die Angaben im Mittelfeld bleiben in beiden Fassungen links vom Verbgefährten."
  },
  {
   "type": "cards",
   "title": "Die fünf Arten genauer",
   "items": [
    {
     "t": "Verb + Präpositionalobjekt",
     "icon": "link",
     "p": "Das Verb verlangt eine bestimmte Präposition: warten auf, sich kümmern um, denken an, sich beschweren über. Die ganze Präpositionalgruppe ist der Verbgefährte. Ersetzt man sie durch ein Präpositionalpronomen (darauf, darum, daran, darüber), bleibt der Platz derselbe.",
     "ex": "Ich habe mich gestern im Büro {e:darum} {t:gekümmert}."
    },
    {
     "t": "Verb + Adjektiv",
     "icon": "thermometer",
     "p": "Ein Adjektiv beschreibt mit sein, werden, machen oder sich fühlen einen Zustand. Das Adjektiv wandert nach hinten, auch wenn es im Komparativ steht.",
     "ex": "Der Regen hat die Wanderer nach ein paar Stunden {e:mürrisch} {t:gemacht}."
    },
    {
     "t": "Verb-Nomen-Kombination",
     "icon": "guitar",
     "p": "Ein Nomen ohne Artikel verschmilzt mit einem häufigen Verb: Gitarre spielen, Auto fahren, Spanisch sprechen, Radio hören, Pause machen.",
     "ex": "Tomasz {v:fährt} seit dem Unfall nur noch selten {e:Auto}."
    },
    {
     "t": "Funktionsverbgefüge",
     "icon": "briefcase",
     "p": "Ein Nomen trägt die Bedeutung, das Verb ist fast leer: eine Frage stellen, eine Rede halten, zur Sprache bringen, zur Verfügung stehen, in Anspruch nehmen, Bescheid geben. Nomen und Verb werden nicht getrennt, nur der zweite Verbteil darf noch folgen.",
     "ex": "Die Ärztin {v:hat} mir am Telefon sofort {e:Auskunft} {t:gegeben}."
    },
    {
     "t": "Verb-Verb-Kombination",
     "icon": "footprints",
     "p": "Ein Infinitiv verbindet sich mit gehen, lernen, bleiben oder lassen: einkaufen gehen, schwimmen lernen, sitzen bleiben. Der Infinitiv ist der Verbgefährte.",
     "ex": "Meine Nichte {v:hat} im letzten Sommer {e:schwimmen} {t:gelernt}."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Ohne Artikel oder mit Artikel?",
   "head": [
    "",
    "Satz",
    "Was ist das Nomen?"
   ],
   "rows": [
    [
     "Verbgefährte",
     "Lena hat gestern im Musikzimmer zwei Stunden {e:Geige} {t:gespielt}.",
     "Geige spielen: Nomen ohne Artikel, fest am Verb, ganz hinten"
    ],
    [
     "Akkusativobjekt",
     "Lena hat {a:die alte Geige} gestern auf dem Flohmarkt {t:verkauft}.",
     "die Geige verkaufen: Nomen mit Artikel, ein normales Objekt, es darf weit vorne stehen"
    ]
   ],
   "foot": "Nur das Nomen ohne Artikel bildet mit dem Verb eine Einheit. Bekommt das Nomen einen Artikel, ist es ein gewöhnliches Akkusativobjekt. Ein bekanntes Objekt mit bestimmtem Artikel steht dann meist früh im Mittelfeld, oft noch vor Zeitangaben."
  },
  {
   "type": "merk",
   "text": "Verbgefährte zuletzt: Hinter ihm darf im Hauptsatz nur noch der zweite Verbteil stehen, im Nebensatz nur noch das konjugierte Verb.",
   "scene": {
    "kind": "presentation",
    "bubble": "Sie hat heute vor dem ganzen Team *einen Vortrag gehalten*.",
    "label": "Funktionsverbgefüge bleiben zusammen",
    "alt": "Eine Frau hält einen Vortrag vor einer Gruppe."
   }
  }
 ],
 "examples": [
  "Selin {v:freut} sich seit Wochen {e:auf das Konzert}.",
  "Die Kinder {v:sind} am Abend nach dem Ausflug {e:unruhig} {t:geworden}.",
  "Opa {v:spielt} jeden Abend mit den Nachbarn {e:Schach}.",
  "Mehdi {v:hat} im Seminar gleich zu Beginn {e:eine Frage} {t:gestellt}.",
  "Wir {v:wollen} morgen früh {e:einkaufen} {t:gehen}.",
  "Ich weiß, dass du dich gestern {e:darum} {t:gekümmert} {v:hast}."
 ],
 "exercises": [
  {
   "id": "ga5-u1",
   "type": "type",
   "title": "Fehler in der Backstube",
   "instr": "Im Satz steht das Adjektiv (oder die Präpositionalgruppe) an der falschen Stelle. Schreibe den Satz richtig. Verschiebe nur diesen Teil, die übrige Reihenfolge bleibt gleich.",
   "source": {
    "chapter": 5,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Wanjiru ist in diesem Herbst müde wegen der vielen Frühschichten ständig gewesen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wanjiru ist in diesem Herbst wegen der vielen Frühschichten ständig müde gewesen"
     ]
    },
    {
     "q": "Der Lärm der Knetmaschine hat ihre Kollegin nervös mit der Zeit gemacht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Lärm der Knetmaschine hat ihre Kollegin mit der Zeit nervös gemacht"
     ]
    },
    {
     "q": "Auch der Chef der Bäckerei ist unzufrieden in den Wochen vor Weihnachten zunehmend geworden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Auch der Chef der Bäckerei ist in den Wochen vor Weihnachten zunehmend unzufrieden geworden"
     ]
    },
    {
     "q": "Die Nachtschichten haben das ganze Team erschöpfter von Woche zu Woche gemacht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Nachtschichten haben das ganze Team von Woche zu Woche erschöpfter gemacht"
     ]
    },
    {
     "q": "Seit dem neuen Schichtplan fühlt sich Wanjiru ausgeschlafener zum Glück wieder morgens in der Backstube.",
     "pre": "",
     "end": ".",
     "ok": [
      "Seit dem neuen Schichtplan fühlt sich Wanjiru zum Glück wieder morgens in der Backstube ausgeschlafener"
     ]
    },
    {
     "q": "Die Stammkunden haben sich über die frischen Brezeln am Samstag sehr gefreut.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Stammkunden haben sich am Samstag sehr über die frischen Brezeln gefreut",
      "Die Stammkunden haben sich am Samstag über die frischen Brezeln sehr gefreut"
     ]
    }
   ]
  },
  {
   "id": "ga5-u2",
   "type": "order",
   "title": "Ein Vormittag im Bürgeramt",
   "instr": "Baue aus allen Bausteinen einen Satz in der üblichen, neutralen Reihenfolge. Der Baustein mit großem Anfangsbuchstaben steht am Anfang.",
   "source": {
    "chapter": 5,
    "exercise": "2"
   },
   "items": [
    {
     "tiles": [
      "muss",
      "Ich",
      "am Schalter",
      "fast eine Stunde",
      "warten",
      "auf meine Nummer"
     ],
     "ok": [
      "Ich muss am Schalter fast eine Stunde auf meine Nummer warten",
      "Ich muss fast eine Stunde am Schalter auf meine Nummer warten"
     ],
     "end": "."
    },
    {
     "tiles": [
      "beschwert",
      "Ich",
      "mich",
      "habe",
      "schon zweimal",
      "darüber"
     ],
     "ok": [
      "Ich habe mich schon zweimal darüber beschwert",
      "Ich habe mich darüber schon zweimal beschwert"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Ich",
      "jedes Mal",
      "ärgere",
      "über die langen Formulare",
      "mich"
     ],
     "ok": [
      "Ich ärgere mich jedes Mal über die langen Formulare"
     ],
     "end": "."
    },
    {
     "tiles": [
      "zum Glück",
      "Heute",
      "war",
      "richtig hilfsbereit",
      "die Sachbearbeiterin"
     ],
     "ok": [
      "Heute war die Sachbearbeiterin zum Glück richtig hilfsbereit",
      "Heute war zum Glück die Sachbearbeiterin richtig hilfsbereit"
     ],
     "end": "."
    },
    {
     "tiles": [
      "hingewiesen",
      "Sie",
      "hat",
      "mich",
      "netterweise",
      "auf einen Fehler im Antrag"
     ],
     "ok": [
      "Sie hat mich netterweise auf einen Fehler im Antrag hingewiesen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "gekümmert",
      "Sie",
      "hat",
      "darum",
      "sofort",
      "sich"
     ],
     "ok": [
      "Sie hat sich sofort darum gekümmert",
      "Sie hat sich darum sofort gekümmert"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "ga5-u3",
   "type": "select",
   "title": "Welches Verb passt zum Nomen ohne Artikel?",
   "instr": "Mit welchen Verben steht das Nomen ohne Artikel in einer üblichen Verbindung? Auch lernen zählt, wenn man das Nomen ohne Artikel damit verbindet (Tennis spielen, Tennis lernen). Wähle alle passenden Verben – manchmal passt nur eines, manchmal passen mehrere.",
   "source": {
    "chapter": 5,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Snowboard",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "fahren"
     ]
    },
    {
     "q": "Auto",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "fahren"
     ]
    },
    {
     "q": "Kanu",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "fahren"
     ]
    },
    {
     "q": "Schlitten",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "fahren"
     ]
    },
    {
     "q": "Gitarre",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "spielen",
      "lernen"
     ]
    },
    {
     "q": "Flöte",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "spielen",
      "lernen"
     ]
    },
    {
     "q": "Schach",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "spielen",
      "lernen"
     ]
    },
    {
     "q": "Lotto",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "spielen"
     ]
    },
    {
     "q": "Italienisch",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "sprechen",
      "lernen"
     ]
    },
    {
     "q": "Polnisch",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "sprechen",
      "lernen"
     ]
    },
    {
     "q": "Japanisch",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "sprechen",
      "lernen"
     ]
    },
    {
     "q": "Verkehrsfunk",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "hören"
     ]
    },
    {
     "q": "Rockmusik",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "spielen",
      "hören",
      "machen"
     ]
    },
    {
     "q": "Sport",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "machen"
     ]
    },
    {
     "q": "Yoga",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "machen",
      "lernen"
     ]
    },
    {
     "q": "Feierabend",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "machen"
     ]
    },
    {
     "q": "Mittagspause",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "machen"
     ]
    },
    {
     "q": "Ferien",
     "options": [
      "fahren",
      "spielen",
      "sprechen",
      "lernen",
      "hören",
      "machen"
     ],
     "ok": [
      "machen"
     ]
    }
   ]
  },
  {
   "id": "ga5-u4",
   "type": "order",
   "title": "Fester Begleiter oder normales Objekt?",
   "instr": "Baue aus allen Bausteinen einen Satz in der neutralen Reihenfolge. Der Baustein mit großem Anfangsbuchstaben steht am Anfang. Achte darauf: Ein Nomen ohne Artikel gehört fest zum Verb, ein Nomen mit Artikel ist ein normales Objekt.",
   "source": {
    "chapter": 5,
    "exercise": "4"
   },
   "items": [
    {
     "tiles": [
      "mache",
      "Heute",
      "ich",
      "Pause",
      "zum Glück",
      "um zwölf"
     ],
     "ok": [
      "Heute mache ich zum Glück um zwölf Pause",
      "Heute mache ich um zwölf zum Glück Pause"
     ],
     "end": "."
    },
    {
     "tiles": [
      "die Reise",
      "Wir",
      "bei einem Reisebüro",
      "buchen",
      "morgen"
     ],
     "ok": [
      "Wir buchen die Reise morgen bei einem Reisebüro",
      "Wir buchen morgen die Reise bei einem Reisebüro",
      "Wir buchen morgen bei einem Reisebüro die Reise"
     ],
     "end": "."
    },
    {
     "tiles": [
      "spielt",
      "am Sonntag",
      "Kato",
      "im Park",
      "Schach",
      "oft"
     ],
     "ok": [
      "Kato spielt am Sonntag oft im Park Schach",
      "Kato spielt oft am Sonntag im Park Schach"
     ],
     "end": "."
    },
    {
     "tiles": [
      "den Fernseher",
      "Er",
      "schaltet",
      "aus",
      "um Mitternacht",
      "im Wohnzimmer"
     ],
     "ok": [
      "Er schaltet den Fernseher um Mitternacht im Wohnzimmer aus",
      "Er schaltet um Mitternacht den Fernseher im Wohnzimmer aus",
      "Er schaltet um Mitternacht im Wohnzimmer den Fernseher aus"
     ],
     "end": "."
    },
    {
     "tiles": [
      "seit vier Jahren",
      "in einer Band",
      "Er",
      "spielt",
      "Schlagzeug"
     ],
     "ok": [
      "Er spielt seit vier Jahren in einer Band Schlagzeug"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Er",
      "das Schlagzeug",
      "verkauft",
      "auf dem Flohmarkt",
      "nächsten Samstag"
     ],
     "ok": [
      "Er verkauft das Schlagzeug nächsten Samstag auf dem Flohmarkt",
      "Er verkauft nächsten Samstag das Schlagzeug auf dem Flohmarkt",
      "Er verkauft nächsten Samstag auf dem Flohmarkt das Schlagzeug"
     ],
     "end": "."
    },
    {
     "tiles": [
      "unbedingt",
      "Ich",
      "will",
      "lernen",
      "im Herbst",
      "Gitarre"
     ],
     "ok": [
      "Ich will im Herbst unbedingt Gitarre lernen",
      "Ich will unbedingt im Herbst Gitarre lernen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "beim Stadtturnier",
      "Sie",
      "hat",
      "Tischtennis",
      "gespielt",
      "schon"
     ],
     "ok": [
      "Sie hat schon beim Stadtturnier Tischtennis gespielt",
      "Sie hat beim Stadtturnier schon Tischtennis gespielt"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Japanisch",
      "spricht",
      "Er",
      "schon mit acht Jahren",
      "fließend"
     ],
     "ok": [
      "Er spricht schon mit acht Jahren fließend Japanisch"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "ga5-u5",
   "type": "type",
   "title": "Tipps für das Vorstellungsgespräch",
   "instr": "Setze den Ausdruck in Klammern an die richtige Stelle und schreibe den ganzen Satz. Alle anderen Wörter bleiben in ihrer Reihenfolge.",
   "commas": true,
   "before": {
    "type": "note",
    "title": "Eine Nachricht von Kato",
    "text": "Kato hat schon viele Bewerbungsgespräche geführt. Seine Freundin Wanjiru hat nächste Woche ihr erstes. Er schreibt ihr sieben Tipps – aber die festen Verbindungen aus Nomen und Verb sind noch auseinandergerissen."
   },
   "items": [
    {
     "q": "Wer zu einem Vorstellungsgespräch geht, sollte gleich in den ersten Minuten machen. (einen guten Eindruck)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wer zu einem Vorstellungsgespräch geht, sollte gleich in den ersten Minuten einen guten Eindruck machen"
     ]
    },
    {
     "q": "Erzähl ruhig, wie du in deinem letzten Job selbstständig getroffen hast. (wichtige Entscheidungen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Erzähl ruhig, wie du in deinem letzten Job selbstständig wichtige Entscheidungen getroffen hast"
     ]
    },
    {
     "q": "Du darfst natürlich auch selbst stellen, zum Beispiel zum Team oder zu den Arbeitszeiten. (Fragen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Du darfst natürlich auch selbst Fragen stellen, zum Beispiel zum Team oder zu den Arbeitszeiten"
     ]
    },
    {
     "q": "Wenn dir das Gehalt wichtig ist, solltest du es am Ende ruhig bringen. (zur Sprache)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn dir das Gehalt wichtig ist, solltest du es am Ende ruhig zur Sprache bringen"
     ]
    },
    {
     "q": "Sag deutlich, ab welchem Monat du der Firma stehen könntest. (zur Verfügung)",
     "pre": "",
     "end": ".",
     "ok": [
      "Sag deutlich, ab welchem Monat du der Firma zur Verfügung stehen könntest"
     ]
    },
    {
     "q": "Frag nach, ob man in den ersten Wochen eine Mentorin nehmen kann. (in Anspruch)",
     "pre": "",
     "end": ".",
     "ok": [
      "Frag nach, ob man in den ersten Wochen eine Mentorin in Anspruch nehmen kann"
     ]
    },
    {
     "q": "Bitte die Firma zum Schluss, dir bis zu einem festen Termin zu geben. (Bescheid)",
     "pre": "",
     "end": ".",
     "ok": [
      "Bitte die Firma zum Schluss, dir bis zu einem festen Termin Bescheid zu geben"
     ]
    }
   ],
   "source": {
    "chapter": 5,
    "exercise": "5"
   }
  },
  {
   "id": "ga5-u6",
   "type": "select",
   "title": "Verb und Begleiter finden",
   "instr": "Markiere alle Teile des Verbs (auch Hilfs- und Modalverben) und seinen Verbgefährten: Adjektiv, Nomen, zweites Verb oder Präpositionalobjekt, das ganz eng zum Verb gehört. Andere Objekte und Angaben markierst du nicht.",
   "source": {
    "chapter": 5,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Im Sommer gehen wir abends oft mit Freunden am See grillen.",
     "options": [
      "Im Sommer",
      "gehen",
      "wir",
      "abends",
      "oft",
      "mit Freunden",
      "am See",
      "grillen"
     ],
     "ok": [
      "gehen",
      "grillen"
     ]
    },
    {
     "q": "Letztes Jahr hat Selin nach ihrem Examen endlich Urlaub gemacht.",
     "options": [
      "Letztes Jahr",
      "hat",
      "Selin",
      "nach ihrem Examen",
      "endlich",
      "Urlaub",
      "gemacht"
     ],
     "ok": [
      "hat",
      "Urlaub",
      "gemacht"
     ]
    },
    {
     "q": "In vielen Großstädten ist es abends gefährlich, wenn man ohne Licht Rad fährt.",
     "options": [
      "In vielen Großstädten",
      "ist",
      "es",
      "abends",
      "gefährlich",
      "wenn",
      "man",
      "ohne Licht",
      "Rad",
      "fährt"
     ],
     "ok": [
      "ist",
      "gefährlich",
      "Rad",
      "fährt"
     ]
    },
    {
     "q": "Mehdi spielt seit Jahren mit seinen Kollegen jeden Dienstag Volleyball.",
     "options": [
      "Mehdi",
      "spielt",
      "seit Jahren",
      "mit seinen Kollegen",
      "jeden Dienstag",
      "Volleyball"
     ],
     "ok": [
      "spielt",
      "Volleyball"
     ]
    },
    {
     "q": "Die Gewerkschaft stellt der Regierung seit Wochen immer neue Forderungen.",
     "options": [
      "Die Gewerkschaft",
      "stellt",
      "der Regierung",
      "seit Wochen",
      "immer neue Forderungen"
     ],
     "ok": [
      "stellt",
      "immer neue Forderungen"
     ]
    },
    {
     "q": "Nach dem langen Flug war Amara den ganzen Tag erschöpft.",
     "options": [
      "Nach dem langen Flug",
      "war",
      "Amara",
      "den ganzen Tag",
      "erschöpft"
     ],
     "ok": [
      "war",
      "erschöpft"
     ]
    },
    {
     "q": "Die Kunden haben der Firma nach dem Ausfall sofort Vorwürfe gemacht.",
     "options": [
      "Die Kunden",
      "haben",
      "der Firma",
      "nach dem Ausfall",
      "sofort",
      "Vorwürfe",
      "gemacht"
     ],
     "ok": [
      "haben",
      "Vorwürfe",
      "gemacht"
     ]
    },
    {
     "q": "Wir müssen bis Freitag auf eine Antwort der Schule warten.",
     "options": [
      "Wir",
      "müssen",
      "bis Freitag",
      "auf eine Antwort der Schule",
      "warten"
     ],
     "ok": [
      "müssen",
      "auf eine Antwort der Schule",
      "warten"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Laut üben: Wer macht was?",
  "intro": "Bilde aus den Karten einen Satz. Der Verbgefährte kommt ganz nach hinten – nur ein zweiter Verbteil darf noch folgen.",
  "items": [
   {
    "cue": [
     [
      "n",
      "user-round",
      "Jonas"
     ],
     [
      "x",
      "calendar",
      "jeden Samstag"
     ],
     [
      "e",
      "trophy",
      "Tischtennis spielen"
     ],
     [
      "x",
      "history",
      "Perfekt"
     ]
    ],
    "say": "Jonas {v:hat} jeden Samstag {e:Tischtennis} {t:gespielt}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "ich"
     ],
     [
      "x",
      "moon",
      "nach der Nachtschicht"
     ],
     [
      "e",
      "bed",
      "müde sein"
     ]
    ],
    "say": "Ich {v:bin} nach der Nachtschicht {e:müde}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Selin"
     ],
     [
      "x",
      "calendar",
      "seit Wochen"
     ],
     [
      "e",
      "music",
      "sich freuen auf das Konzert"
     ]
    ],
    "say": "Selin {v:freut} sich seit Wochen {e:auf das Konzert}."
   },
   {
    "cue": [
     [
      "n",
      "users",
      "wir"
     ],
     [
      "x",
      "sunrise",
      "morgen früh"
     ],
     [
      "e",
      "shopping-cart",
      "einkaufen gehen"
     ],
     [
      "x",
      "circle-help",
      "wollen"
     ]
    ],
    "say": "Wir {v:wollen} morgen früh {e:einkaufen} {t:gehen}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Mehdi"
     ],
     [
      "x",
      "school",
      "im Seminar"
     ],
     [
      "e",
      "message-circle",
      "eine Frage stellen"
     ],
     [
      "x",
      "history",
      "Perfekt"
     ]
    ],
    "say": "Mehdi {v:hat} im Seminar {e:eine Frage} {t:gestellt}."
   },
   {
    "cue": [
     [
      "n",
      "baby",
      "die Kinder"
     ],
     [
      "x",
      "clock",
      "am Abend"
     ],
     [
      "e",
      "zap",
      "unruhig werden"
     ],
     [
      "x",
      "history",
      "Perfekt"
     ]
    ],
    "say": "Die Kinder {v:sind} am Abend {e:unruhig} {t:geworden}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Lena"
     ],
     [
      "x",
      "snowflake",
      "im Winter"
     ],
     [
      "e",
      "mountain-snow",
      "Ski fahren"
     ],
     [
      "x",
      "circle-help",
      "möchten"
     ]
    ],
    "say": "Lena {v:möchte} im Winter {e:Ski} {t:fahren}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "du"
     ],
     [
      "x",
      "calendar",
      "gestern"
     ],
     [
      "e",
      "brain",
      "daran denken"
     ],
     [
      "x",
      "history",
      "Perfekt, Frage"
     ]
    ],
    "say": "{v:Hast} du gestern {e:daran} {t:gedacht}?"
   }
  ]
 },
 "source": {
  "chapter": 5,
  "partners": []
 },
 "exercisePaging": true
});
