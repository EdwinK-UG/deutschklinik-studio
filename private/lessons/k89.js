/* Kapitel 4 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 89,
 "level": "B2",
 "group": "Wortpositionen im Satz",
 "title": "Zeit, Grund, Art und Ort: Angaben in der Satzmitte",
 "kicker": "Morgen wegen der Prüfung mit dem Rad zur Uni",
 "intro": "Angaben sagen, wann, warum, wie und wo etwas passiert. Stehen mehrere davon in der Satzmitte, folgen sie meist einer festen Reihenfolge. Hier lernst du sie – und was passiert, wenn mehrere Zeit- oder Ortsangaben zusammenkommen.",
 "hero": "Selin fährt morgen wegen der Prüfung mit dem Rad zur Uni.",
 "scene": {
  "kind": "tekamolo",
  "bubble": "Selin fährt *morgen wegen der Prüfung mit dem Rad zur Uni*.",
  "label": "wann – warum – wie – wo",
  "alt": "Selin fährt morgen wegen der Prüfung mit dem Rad zur Uni."
 },
 "understand": [
  {
   "type": "grid",
   "title": "Die vier Fragen in der Satzmitte",
   "head": [
    "Subjekt",
    "Verb 1",
    "temporal",
    "kausal",
    "modal",
    "lokal",
    "Verb 2"
   ],
   "rows": [
    [
     "Mehdi",
     "{v:ist}",
     "heute früh",
     "wegen des Glatteises",
     "zu Fuß",
     "ins Büro",
     "{t:gegangen}."
    ],
    [
     "",
     "",
     "wann? wie oft? wie lange?",
     "warum? wozu? trotz was?",
     "wie? womit? mit wem?",
     "wo? wohin? woher?",
     ""
    ]
   ],
   "foot": "In der Satzmitte gilt normalerweise: <b>te</b>mporal – <b>ka</b>usal – <b>mo</b>dal – <b>lo</b>kal, kurz <b>tekamolo</b>. Zu kausal zählen hier auch Zweck (zum Schutz, für die Prüfung) und Gegengrund (trotz des Regens); zu modal auch Mittel und Begleitung (mit dem Bus, mit Freunden).",
   "scene": {
    "kind": "tekamolo",
    "bubble": "Mehdi ist heute früh wegen des Glatteises zu Fuß ins Büro gegangen.",
    "label": "te – ka – mo – lo",
    "alt": "Mehdi ist heute früh wegen des Glatteises zu Fuß ins Büro gegangen."
   }
  },
  {
   "type": "cards",
   "title": "Was darf nach vorn – und was nie?",
   "items": [
    {
     "t": "Position 1",
     "icon": "arrow-left",
     "p": "Jede Angabe kann vor das Verb rücken. Am häufigsten ist es die Zeitangabe.",
     "ex": "Heute früh {v:ist} Mehdi wegen des Glatteises zu Fuß ins Büro {t:gegangen}."
    },
    {
     "t": "Betonung verschiebt",
     "icon": "focus",
     "p": "Wer etwas hervorheben will, darf die Reihenfolge ändern: Die neue Information rückt eher nach hinten.",
     "ex": "Mehdi ist heute früh zu Fuß ins Büro gegangen – {e:wegen des Glatteises}."
    },
    {
     "t": "Die eine feste Grenze",
     "k": "a",
     "icon": "ban",
     "p": "In der Satzmitte steht der Ort nie vor der Zeit.",
     "ex": "richtig: Wir treffen uns {e:am Freitag} {e:im Park}. – falsch: Wir treffen uns im Park am Freitag."
    }
   ],
   "scene": {
    "kind": "calendar",
    "bubble": "Wir treffen uns *am Freitag im Park*.",
    "label": "Erst die Zeit, dann der Ort.",
    "alt": "Wir treffen uns am Freitag im Park."
   }
  },
  {
   "type": "grid",
   "title": "Mehrere Zeitangaben: vom Großen zum Kleinen",
   "head": [
    "",
    "Jahr / Monat",
    "Tag",
    "Tageszeit",
    "Uhrzeit",
    ""
   ],
   "rows": [
    [
     "Das Konzert findet",
     "im nächsten Frühjahr",
     "an einem Samstag",
     "abends",
     "um acht Uhr",
     "statt."
    ],
    [
     "Ich bin",
     "letztes Jahr im Oktober",
     "am Ersten",
     "morgens",
     "gegen fünf",
     "aufgewacht."
    ]
   ],
   "foot": "Mehrere Zeitangaben bilden eine Kette wie ein Zoom: vom großen Zeitraum zum genauen Zeitpunkt.",
   "scene": {
    "kind": "calendar",
    "bubble": "im Frühjahr – an einem Samstag – abends – um acht",
    "label": "Zoom auf den Zeitpunkt.",
    "alt": "Das Konzert findet im nächsten Frühjahr an einem Samstag abends um acht Uhr statt."
   }
  },
  {
   "type": "grid",
   "title": "Mehrere Ortsangaben: vom Kleinen zum Großen",
   "head": [
    "",
    "Person / Gebäude",
    "Ort",
    "Gegend",
    "Land",
    ""
   ],
   "rows": [
    [
     "Wanjiru zieht",
     "zu ihrer Tante",
     "in eine Kleinstadt",
     "am Bodensee",
     "in Österreich",
     "."
    ],
    [
     "Der Schlüssel liegt",
     "unter der Matte",
     "vor der Tür",
     "im zweiten Stock",
     "",
     "."
    ]
   ],
   "foot": "Bei Ortsangaben ist es umgekehrt: Man beginnt beim genauen Punkt und geht nach außen, wie auf einer Adresse von unten nach oben gelesen.",
   "scene": {
    "kind": "location",
    "bubble": "zu ihrer Tante – in eine Kleinstadt – am Bodensee",
    "label": "Vom Punkt zur Landkarte.",
    "alt": "Wanjiru zieht zu ihrer Tante in eine Kleinstadt am Bodensee in Österreich."
   }
  },
  {
   "type": "note",
   "title": "Eselsbrücke: tekamolo",
   "text": "Sprich das Wort laut: {e:te-ka-mo-lo}. Es klingt wie ein Ort am Meer und hilft dir, die vier Angaben zu sortieren: erst die Zeit, dann der Grund, dann die Art und Weise, zuletzt der Ort. Pronomen und bekannte Objekte stehen meist schon davor, direkt hinter dem Verb."
  },
  {
   "type": "merk",
   "text": "Satzmitte: {e:temporal – kausal – modal – lokal}. Nie Ort vor Zeit. Mehrere Zeitangaben: groß → klein. Mehrere Ortsangaben: klein → groß."
  }
 ],
 "examples": [
  "Ich arbeite seit Mai wegen des Projekts oft im Homeoffice.",
  "Wir fahren am Freitag aus Spaß mit dem Nachtzug nach Wien.",
  "Am Freitag fahren wir aus Spaß mit dem Nachtzug nach Wien.",
  "Kato wohnt bei einem Freund in einer WG in Leipzig.",
  "Der Kurs beginnt nächste Woche am Dienstag um neun Uhr."
 ],
 "exercises": [
  {
   "id": "ga4-u1",
   "type": "select",
   "title": "Welche Art von Angabe?",
   "instr": "Ordne jede Angabe zu. Manchmal passen zwei Kategorien – dann wähle beide.",
   "source": {
    "chapter": 4,
    "exercise": "1"
   },
   "items": [
    {
     "q": "im Herbst",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "temporal (wann? wie lange?)"
     ]
    },
    {
     "q": "wegen des Staus",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "kausal (warum? trotz was?)"
     ]
    },
    {
     "q": "mit dem Fahrrad",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "modal (wie? womit?)"
     ]
    },
    {
     "q": "nach Kanada",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "lokal (wo? wohin? woher?)"
     ]
    },
    {
     "q": "jeden Morgen",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "temporal (wann? wie lange?)"
     ]
    },
    {
     "q": "aus Neugier",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "kausal (warum? trotz was?)"
     ]
    },
    {
     "q": "ganz leise",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "modal (wie? womit?)"
     ]
    },
    {
     "q": "aus Wien",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "lokal (wo? wohin? woher?)"
     ]
    },
    {
     "q": "drei Wochen lang",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "temporal (wann? wie lange?)"
     ]
    },
    {
     "q": "vor Kälte",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "kausal (warum? trotz was?)"
     ]
    },
    {
     "q": "mit großer Mühe",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "modal (wie? womit?)"
     ]
    },
    {
     "q": "im Keller",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "lokal (wo? wohin? woher?)"
     ]
    },
    {
     "q": "beim Training",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "temporal (wann? wie lange?)",
      "lokal (wo? wohin? woher?)"
     ]
    },
    {
     "q": "seit Montag",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "temporal (wann? wie lange?)"
     ]
    },
    {
     "q": "trotz der Hitze",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "kausal (warum? trotz was?)"
     ]
    },
    {
     "q": "ungern",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "modal (wie? womit?)"
     ]
    },
    {
     "q": "hinter dem Haus",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "lokal (wo? wohin? woher?)"
     ]
    },
    {
     "q": "dank deiner Hilfe",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "kausal (warum? trotz was?)"
     ]
    },
    {
     "q": "zu Fuß",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "modal (wie? womit?)"
     ]
    },
    {
     "q": "nach dem Frühstück",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "temporal (wann? wie lange?)"
     ]
    },
    {
     "q": "auf dem Konzert",
     "options": [
      "temporal (wann? wie lange?)",
      "kausal (warum? trotz was?)",
      "modal (wie? womit?)",
      "lokal (wo? wohin? woher?)"
     ],
     "ok": [
      "temporal (wann? wie lange?)",
      "lokal (wo? wohin? woher?)"
     ]
    }
   ]
  },
  {
   "id": "ga4-uwritten",
   "type": "type",
   "title": "Ja – Zeit vor Ort",
   "instr": "Deine Antwort startet mit „Ja,“ und danach mit dem Subjekt. Baue die Angabe aus der Rückfrage ein: Zeit vor Ort.",
   "commas": true,
   "source": {
    "chapter": 4,
    "training": 4
   },
   "items": [
    {
     "q": "Wann fährst du zu deiner Oma? Am Wochenende?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich fahre am Wochenende zu meiner Oma"
     ]
    },
    {
     "q": "Wann besuchst du Amara in Köln? Im Dezember?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich besuche Amara im Dezember in Köln",
      "Ja, ich besuche im Dezember Amara in Köln"
     ]
    },
    {
     "q": "Wo spielst du heute Tennis? Im Verein?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich spiele heute im Verein Tennis"
     ]
    },
    {
     "q": "Wo hast du letzte Nacht übernachtet? In der Jugendherberge?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich habe letzte Nacht in der Jugendherberge übernachtet"
     ]
    },
    {
     "q": "Wie lange sitzt du noch in der Bibliothek? Eine Stunde?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich sitze noch eine Stunde in der Bibliothek"
     ]
    },
    {
     "q": "Wie lange fliegt man von Frankfurt nach Nairobi? Etwa acht Stunden?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, man fliegt etwa acht Stunden von Frankfurt nach Nairobi"
     ]
    },
    {
     "q": "Wohin fährst du in den Ferien? An die Ostsee?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich fahre in den Ferien an die Ostsee"
     ]
    },
    {
     "q": "Wohin geht deine Schwester gerade? Zum Bäcker?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie geht gerade zum Bäcker",
      "Ja, meine Schwester geht gerade zum Bäcker"
     ]
    }
   ]
  },
  {
   "id": "ga4-u2",
   "type": "type",
   "title": "Lenas Kuchen: Angaben einfügen",
   "instr": "Schreibe die Angaben aus der Klammer in der neutralen Reihenfolge in die Lücke.",
   "source": {
    "chapter": 4,
    "exercise": "2"
   },
   "items": [
    {
     "q": "(mit viel Liebe · am Samstagmorgen)",
     "pre": "Lena hat",
     "end": "einen Kuchen gebacken.",
     "ok": [
      "am Samstagmorgen mit viel Liebe"
     ]
    },
    {
     "q": "(zum Abkühlen · gegen Mittag)",
     "pre": "Sie hat ihn",
     "end": "auf den Balkon gestellt.",
     "ok": [
      "gegen Mittag zum Abkühlen"
     ]
    },
    {
     "q": "(auf dem Nachbardach · wenige Minuten später)",
     "pre": "Eine Katze hat ihn",
     "end": "entdeckt.",
     "ok": [
      "wenige Minuten später auf dem Nachbardach"
     ]
    },
    {
     "q": "(durch das Küchenfenster · erst nach einer Stunde · wegen des lauten Miauens)",
     "pre": "Lena hat den Schaden",
     "end": "bemerkt.",
     "ok": [
      "erst nach einer Stunde wegen des lauten Miauens durch das Küchenfenster"
     ]
    },
    {
     "q": "(wegen ihrer Unachtsamkeit · den ganzen Nachmittag)",
     "pre": "Sie hat sich",
     "end": "geärgert.",
     "ok": [
      "den ganzen Nachmittag wegen ihrer Unachtsamkeit"
     ]
    },
    {
     "q": "(zu Fuß · am Abend · ziemlich frustriert)",
     "pre": "Sie ist",
     "end": "zum Bäcker gegangen.",
     "ok": [
      "am Abend ziemlich frustriert zu Fuß",
      "am Abend zu Fuß ziemlich frustriert"
     ]
    },
    {
     "q": "(in der Bäckerei am Markt · ohne langes Überlegen)",
     "pre": "Sie hat",
     "end": "einen fertigen Kuchen gekauft.",
     "ok": [
      "ohne langes Überlegen in der Bäckerei am Markt"
     ]
    },
    {
     "q": "(mit dem letzten Bus · gegen Mitternacht · gut gelaunt)",
     "pre": "Die Gäste sind",
     "end": "nach Hause gefahren.",
     "ok": [
      "gegen Mitternacht gut gelaunt mit dem letzten Bus",
      "gegen Mitternacht mit dem letzten Bus gut gelaunt"
     ]
    }
   ]
  },
  {
   "id": "ga4-u3",
   "type": "order",
   "title": "Kato klettert: Sätze bauen",
   "instr": "Bilde Sätze aus allen Teilen. Das Subjekt steht vorn; die Angaben folgen in der neutralen Reihenfolge.",
   "source": {
    "chapter": 4,
    "exercise": "3"
   },
   "items": [
    {
     "tiles": [
      "Kato",
      "jeden Freitag",
      "mit seiner Kollegin",
      "klettern",
      "geht",
      "gern"
     ],
     "ok": [
      "Kato geht jeden Freitag gern mit seiner Kollegin klettern",
      "Kato geht jeden Freitag mit seiner Kollegin gern klettern"
     ],
     "end": "."
    },
    {
     "tiles": [
      "gestern",
      "Sie",
      "in die Kletterhalle",
      "wie jede Woche",
      "gefahren",
      "sind"
     ],
     "ok": [
      "Sie sind gestern wie jede Woche in die Kletterhalle gefahren"
     ],
     "end": "."
    },
    {
     "tiles": [
      "ist",
      "an der höchsten Wand",
      "Kato",
      "geklettert",
      "am Abend",
      "zwei Stunden lang",
      "mit großer Konzentration"
     ],
     "ok": [
      "Kato ist am Abend zwei Stunden lang mit großer Konzentration an der höchsten Wand geklettert"
     ],
     "end": "."
    },
    {
     "tiles": [
      "im Sommer",
      "will",
      "es",
      "in den Alpen",
      "Kato",
      "ausprobieren"
     ],
     "ok": [
      "Kato will es im Sommer in den Alpen ausprobieren"
     ],
     "end": "."
    },
    {
     "tiles": [
      "am Ende",
      "mitgekommen",
      "Seine Kollegin",
      "ist",
      "trotz ihrer Höhenangst"
     ],
     "ok": [
      "Seine Kollegin ist am Ende trotz ihrer Höhenangst mitgekommen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "in die Berge",
      "Sie",
      "zusammen",
      "wollen",
      "am Sonntag",
      "fahren"
     ],
     "ok": [
      "Sie wollen am Sonntag zusammen in die Berge fahren"
     ],
     "end": "."
    },
    {
     "tiles": [
      "seiner Kollegin",
      "Er",
      "hat",
      "ein Seil",
      "geschenkt",
      "aus Dankbarkeit",
      "nach dem Training"
     ],
     "ok": [
      "Er hat seiner Kollegin nach dem Training aus Dankbarkeit ein Seil geschenkt",
      "Er hat nach dem Training aus Dankbarkeit seiner Kollegin ein Seil geschenkt"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "ga4-u4",
   "type": "type",
   "title": "Viele Zeit- und Ortsangaben",
   "instr": "Ordne die Angaben aus der Klammer und schreibe sie in die Lücke: Zeit groß → klein, Ort klein → groß, insgesamt te-ka-mo-lo.",
   "source": {
    "chapter": 4,
    "exercise": "4"
   },
   "items": [
    {
     "q": "(um 15 Uhr · morgen · am Nachmittag)",
     "pre": "Wir treffen uns",
     "end": "zum Lernen.",
     "ok": [
      "morgen am Nachmittag um 15 Uhr"
     ]
    },
    {
     "q": "(in Bayern · in einem kleinen Dorf · in einem alten Bauernhaus)",
     "pre": "Meine Eltern wohnen",
     "end": ".",
     "ok": [
      "in einem alten Bauernhaus in einem kleinen Dorf in Bayern"
     ]
    },
    {
     "q": "(in der Altstadt · in einem Café · unter dem Tisch)",
     "pre": "Ich habe gestern meinen Schlüssel",
     "end": "verloren.",
     "ok": [
      "unter dem Tisch in einem Café in der Altstadt"
     ]
    },
    {
     "q": "(in ein Haus · in Portugal · in einigen Jahren · mit den Kindern · an der Küste)",
     "pre": "Wir wollen",
     "end": "ziehen.",
     "ok": [
      "in einigen Jahren mit den Kindern in ein Haus an der Küste in Portugal"
     ]
    },
    {
     "q": "(an einem See · im kommenden Jahr · für zwei Wochen · im August · in Schweden · mit dem Zug · zu einer Hütte)",
     "pre": "Wir fahren",
     "end": ".",
     "ok": [
      "im kommenden Jahr im August für zwei Wochen mit dem Zug zu einer Hütte an einem See in Schweden"
     ]
    }
   ]
  },
  {
   "id": "ga4-u5",
   "type": "type",
   "title": "Auf dem Wochenmarkt: Fehler korrigieren",
   "instr": "In jedem Satz steht genau ein Satzteil an der falschen Stelle. Verschiebe nur diesen Teil und schreibe den Satz neu.",
   "source": {
    "chapter": 4,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Wir kaufen aus Gewohnheit auf dem Markt Gemüse seit Jahren.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir kaufen seit Jahren aus Gewohnheit auf dem Markt Gemüse"
     ]
    },
    {
     "q": "Der Bauer hat wegen des Frosts im Gewächshaus Tomaten letztes Jahr anbauen müssen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Bauer hat letztes Jahr wegen des Frosts im Gewächshaus Tomaten anbauen müssen"
     ]
    },
    {
     "q": "Man kann oft sich wegen des Andrangs kaum bewegen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Man kann sich oft wegen des Andrangs kaum bewegen"
     ]
    },
    {
     "q": "Die Händler sind freundlich meistens trotz der Kälte.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Händler sind meistens trotz der Kälte freundlich"
     ]
    },
    {
     "q": "Ich treffe meine Nachbarin auf dem Markt am Samstag.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich treffe meine Nachbarin am Samstag auf dem Markt"
     ]
    }
   ]
  },
  {
   "id": "ga4-u6",
   "type": "order",
   "title": "Eine Rede beim Vereinsfest",
   "instr": "Bilde Sätze aus allen Teilen. Beginne immer mit dem Subjekt; ordne Pronomen und Angaben neutral.",
   "source": {
    "chapter": 4,
    "exercise": "6"
   },
   "items": [
    {
     "tiles": [
      "möchte",
      "Ich",
      "Sie",
      "heute",
      "herzlich",
      "im Namen des Vorstands",
      "zu unserem Sommerfest",
      "begrüßen"
     ],
     "ok": [
      "Ich möchte Sie heute im Namen des Vorstands herzlich zu unserem Sommerfest begrüßen",
      "Ich möchte Sie heute herzlich im Namen des Vorstands zu unserem Sommerfest begrüßen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "beginne",
      "Ich",
      "mit einem kurzen Rückblick",
      "zuerst",
      "zur Orientierung",
      "anhand einiger Fotos"
     ],
     "ok": [
      "Ich beginne zuerst zur Orientierung anhand einiger Fotos mit einem kurzen Rückblick",
      "Ich beginne zuerst zur Orientierung mit einem kurzen Rückblick anhand einiger Fotos"
     ],
     "end": "."
    },
    {
     "tiles": [
      "uns",
      "wird",
      "Unsere Kassenwartin",
      "anschließend",
      "aus aktuellem Anlass",
      "mithilfe einer Grafik",
      "einige Zahlen",
      "erklären"
     ],
     "ok": [
      "Unsere Kassenwartin wird uns anschließend aus aktuellem Anlass mithilfe einer Grafik einige Zahlen erklären"
     ],
     "end": "."
    },
    {
     "tiles": [
      "zeige",
      "Ich",
      "zum Schluss",
      "auf der Leinwand",
      "zur Abwechslung",
      "ganz kurz",
      "ein paar lustige Momente aus dem letzten Jahr"
     ],
     "ok": [
      "Ich zeige zum Schluss zur Abwechslung ganz kurz auf der Leinwand ein paar lustige Momente aus dem letzten Jahr"
     ],
     "end": "."
    },
    {
     "tiles": [
      "danke",
      "Ich",
      "allen Helfern",
      "im Voraus",
      "von ganzem Herzen",
      "für ihre Hilfe beim Aufräumen"
     ],
     "ok": [
      "Ich danke allen Helfern im Voraus von ganzem Herzen für ihre Hilfe beim Aufräumen"
     ],
     "end": "."
    }
   ]
  }
 ],
 "speak": {
  "title": "Zeit vor Ort",
  "intro": "Antworte laut mit „Ja“ und baue die Angabe ein. Die Zeit kommt vor den Ort.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wann gehst du ins Kino? Heute Abend?"
     ],
     [
      "e",
      "clock",
      "temporal"
     ]
    ],
    "say": "Ja, ich gehe heute Abend ins Kino."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wo frühstückst du morgen? Im Café?"
     ],
     [
      "e",
      "map-pin",
      "lokal"
     ]
    ],
    "say": "Ja, ich frühstücke morgen im Café."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wohin fliegt ihr im Juli? Nach Ghana?"
     ],
     [
      "e",
      "map-pin",
      "lokal"
     ]
    ],
    "say": "Ja, wir fliegen im Juli nach Ghana."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wie lange wartest du schon an der Haltestelle? Zehn Minuten?"
     ],
     [
      "e",
      "clock",
      "temporal"
     ]
    ],
    "say": "Ja, ich warte schon zehn Minuten an der Haltestelle."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wann triffst du Jonas in der Mensa? Um zwölf?"
     ],
     [
      "e",
      "clock",
      "temporal"
     ]
    ],
    "say": "Ja, ich treffe Jonas um zwölf in der Mensa."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wo lernst du morgen? In der Bibliothek?"
     ],
     [
      "e",
      "map-pin",
      "lokal"
     ]
    ],
    "say": "Ja, ich lerne morgen in der Bibliothek."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wie kommst du heute zur Arbeit? Mit der S-Bahn?"
     ],
     [
      "e",
      "heart",
      "modal"
     ]
    ],
    "say": "Ja, ich komme heute mit der S-Bahn zur Arbeit."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Warum bleibst du am Sonntag zu Hause? Wegen des Regens?"
     ],
     [
      "e",
      "help-circle",
      "kausal"
     ]
    ],
    "say": "Ja, ich bleibe am Sonntag wegen des Regens zu Hause."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wann fährt dein Bruder nach Hamburg? Übermorgen?"
     ],
     [
      "e",
      "clock",
      "temporal"
     ]
    ],
    "say": "Ja, er fährt übermorgen nach Hamburg."
   }
  ]
 },
 "source": {
  "chapter": 4,
  "partners": []
 },
 "exercisePaging": true
});
