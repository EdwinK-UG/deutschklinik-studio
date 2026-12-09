/* Kapitel 39 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 439,
 "level": "C1",
 "group": "Zeiten",
 "title": "Futur II: Vermutungen über Vergangenes und Abschlüsse in der Zukunft",
 "kicker": "Bis Freitag werden wir es geschafft haben.",
 "intro": "Das Futur II verbindet werden mit einem Infinitiv der Vergangenheit. Es drückt entweder eine Vermutung über etwas Vergangenes aus oder etwas, das zu einem späteren Zeitpunkt abgeschlossen sein wird. Im Alltag ersetzt oft das Perfekt mit Zeitangabe das Futur II.",
 "hero": "Mehdi ist nicht gekommen. Er wird den letzten Bus verpasst haben.",
 "scene": {
  "kind": "near-miss",
  "bubble": "Er *wird* den letzten Bus *verpasst haben*.",
  "label": "Vermutung über Vergangenes",
  "alt": "Ein Bus fährt gerade ab. Er wird den letzten Bus verpasst haben."
 },
 "understand": [
  {
   "type": "grid",
   "title": "Futur I und Futur II im Vergleich",
   "head": [
    "",
    "Position 2",
    "Mittelfeld",
    "Ende"
   ],
   "label": false,
   "rows": [
    [
     "Futur I: Mehdi",
     "{v:wird}",
     "gleich hier",
     "{t:sein}."
    ],
    [
     "Futur II: Mehdi",
     "{v:wird}",
     "den Bus",
     "{t:verpasst haben}."
    ],
    [
     "Futur II: Mehdi",
     "{v:wird}",
     "zu Fuß",
     "{t:gegangen sein}."
    ]
   ],
   "foot": "Futur II = werden (konjugiert) + Partizip II + haben oder sein im Infinitiv. Welches Hilfsverb im Infinitiv steht, entscheidet das Perfekt des Verbs: hat verpasst → wird verpasst haben; ist gegangen → wird gegangen sein. Im Passiv: wird eingeladen worden sein.",
   "scene": {
    "kind": "token-path",
    "bubble": "Er *wird* den Bus *verpasst haben*.",
    "label": "werden … Partizip II + haben",
    "alt": "Er wird den Bus verpasst haben.",
    "tokens": [
     "Er",
     "wird",
     "den Bus",
     "verpasst haben"
    ]
   }
  },
  {
   "type": "cards",
   "title": "Zwei Bedeutungen des Futur II",
   "items": [
    {
     "t": "Vermutung über Vergangenes",
     "k": "n",
     "icon": "help-circle",
     "p": "Man vermutet, was passiert ist. Oft mit wohl, sicher, bestimmt.",
     "ex": "Die Straße ist nass. Es {v:wird} in der Nacht {t:geregnet haben}."
    },
    {
     "t": "Abgeschlossen zu einem späteren Zeitpunkt",
     "k": "d",
     "icon": "calendar-check",
     "p": "Man blickt von einem Zeitpunkt in der Zukunft zurück: Dann ist es schon erledigt.",
     "ex": "Bis Freitag {v:werden} wir den Umzug {t:geschafft haben}."
    }
   ],
   "foot": "Zur Wiederholung: Das Futur I drückt Vermutungen über Gegenwart oder Zukunft aus (Er wird schon zu Hause sein.)."
  },
  {
   "type": "grid",
   "title": "Abgeschlossenheit in der Zukunft: Futur II oder Perfekt?",
   "head": [
    "förmlich: Futur II",
    "üblich im Alltag: Perfekt + Zeitangabe"
   ],
   "label": false,
   "rows": [
    [
     "Wenn die Ministerin ihre Rede {t:gehalten haben} {v:wird}, {v:wird} die Fragerunde {t:beginnen}.",
     "Wenn die Ministerin ihre Rede gegen elf {t:gehalten} {v:hat}, {v:beginnt} die Fragerunde."
    ],
    [
     "Bis Juni {v:wird} Wanjiru ihre Doktorarbeit {t:abgegeben haben}.",
     "Bis Juni {v:hat} Wanjiru ihre Doktorarbeit {t:abgegeben}."
    ]
   ],
   "foot": "Das Perfekt kann also auch etwas bezeichnen, das erst in der Zukunft abgeschlossen ist. Eine Zeitangabe (bis Juni, morgen, nächstes Jahr) macht das klar. Im Nebensatz steht beim Futur II das konjugierte werden am Ende: …, wenn sie die Rede gehalten haben wird.",
   "scene": {
    "kind": "calendar",
    "bubble": "Bis Juni *hat* sie die Arbeit *abgegeben*.",
    "label": "Perfekt mit Zukunftsbedeutung",
    "alt": "Ein Kalender mit markiertem Juni. Bis Juni hat sie die Arbeit abgegeben."
   }
  },
  {
   "type": "cards",
   "title": "Drei Bedeutungen des Perfekts",
   "items": [
    {
     "t": "Vergangenheit",
     "k": "n",
     "ex": "Gestern {v:habe} ich Kato {t:getroffen}."
    },
    {
     "t": "Abgeschlossenheit in der Gegenwart",
     "k": "d",
     "p": "Allgemeine oder wiederkehrende Bedingung: Erst wenn etwas erledigt ist, folgt das andere.",
     "ex": "Wer {t:bezahlt} {v:hat}, darf hinein."
    },
    {
     "t": "Abgeschlossenheit in der Zukunft",
     "k": "a",
     "p": "Ersatz für das Futur II.",
     "ex": "Morgen um acht {v:habe} ich den Bericht {t:fertiggestellt}."
    }
   ]
  },
  {
   "type": "note",
   "title": "Futur und Präsens im Alltag",
   "text": "Für Pläne mit Zeitangabe genügt im Gespräch das Präsens (Am Montag fange ich an.). Das Futur I und II wirken bei reinen Plänen förmlich; im Gespräch drücken sie vor allem Vermutungen aus: Sie {v:wird} schon {t:angekommen sein}."
  }
 ],
 "examples": [
  "Selin {v:wird} die Nachricht {t:übersehen haben}.",
  "Die Gäste {v:werden} schon {t:gegangen sein}.",
  "In einem Jahr {v:wird} Jonas sein Studium {t:beendet haben}.",
  "Das Paket {v:wird} beim Nachbarn {t:abgegeben worden sein}.",
  "Bis du kommst, {v:habe} ich gekocht.",
  "Du {v:wirst} gestern sehr müde {t:gewesen sein}."
 ],
 "exercises": [
  {
   "id": "ga39-u1b",
   "type": "type",
   "title": "Vermutungen über das, was passiert ist",
   "instr": "Formuliere die Vermutung im Futur II. Lass die Einleitung (Ich vermute …) weg, beginne mit dem Subjekt des dass-Satzes und füge nichts hinzu.",
   "source": {
    "chapter": 39,
    "exercise": "1b"
   },
   "items": [
    {
     "q": "Ich vermute, dass Kato gestern spät aus Hamburg zurückgekommen ist.",
     "pre": "",
     "end": ".",
     "ok": [
      "Kato wird gestern spät aus Hamburg zurückgekommen sein"
     ]
    },
    {
     "q": "Ich nehme an, dass die Prüfung schwer war.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Prüfung wird schwer gewesen sein"
     ]
    },
    {
     "q": "Ich denke, dass Selin viel Glück hatte.",
     "pre": "",
     "end": ".",
     "ok": [
      "Selin wird viel Glück gehabt haben"
     ]
    },
    {
     "q": "Ich vermute, dass das Paket an der falschen Adresse abgegeben worden ist.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Paket wird an der falschen Adresse abgegeben worden sein"
     ]
    },
    {
     "q": "Ich glaube, dass Mehdi den Schlüssel verloren hat.",
     "pre": "",
     "end": ".",
     "ok": [
      "Mehdi wird den Schlüssel verloren haben"
     ]
    }
   ]
  },
  {
   "id": "ga39-u4",
   "type": "fill",
   "title": "Die Küste im Jahr 2050: Futur I oder II?",
   "instr": "Ergänze die richtige Form im Futur I oder Futur II. Im Nebensatz mit (erst) wenn ist statt des Futur II auch das Perfekt richtig – es ist sogar häufiger.",
   "source": {
    "chapter": 39,
    "exercise": "4"
   },
   "items": [
    "Bis 2050 [[wird]] der Meeresspiegel an der Nordsee deutlich [[gestiegen sein|steigen]] (steigen).",
    "Wenn die Stadt die neue Straßenbahnlinie [[gebaut haben wird|gebaut hat]] (bauen), [[werden]] viel weniger Menschen mit dem Auto fahren.",
    "In zehn Jahren [[wird]] man Strom fast nur noch aus Sonne und Wind [[gewinnen können]] (gewinnen können); Fachleute sind überzeugt, bis dahin [[wird|werde]] man auch das Speicherproblem [[gelöst haben]] (lösen).",
    "Erst wenn die Forscherinnen das Verhalten der Gletscher genau [[verstanden haben werden|verstanden haben]] (verstehen), [[werden]] sie zuverlässige Prognosen [[erstellen]] (erstellen).",
    "Bis zum Ende des Jahrhunderts [[werden]] viele Küstenorte neue Deiche [[errichtet haben|errichten]] (errichten)."
   ],
   "perGap": true
  },
  {
   "id": "ga39-u5",
   "type": "fill",
   "title": "Im Alltag: Futur, Präsens oder Perfekt?",
   "instr": "Ergänze die passende Verbform. Vermutungen mit wohl oder vermutlich stehen im Futur. Wo mehrere Formen korrekt sind, wird jede akzeptiert.",
   "source": {
    "chapter": 39,
    "exercise": "5"
   },
   "items": [
    "Ich weiß nicht, warum Jonas nicht ans Telefon geht. Er [[wird]] wohl noch beim Training [[sein]] (sein), und er [[wird]] sein Handy vermutlich in der Kabine [[gelassen haben]] (lassen).",
    "Dein Versprecher bei der Rede ist dir peinlich, das verstehe ich. Aber ich bin sicher, dass ihn in ein paar Tagen alle [[vergessen haben|vergessen haben werden|vergessen werden]] (vergessen).",
    "Euer Umzug nach Leipzig [[wird]] sicher stressig [[sein]] (sein).",
    "Aber wenn ihr erst einmal [[angekommen seid|angekommen sein werdet]] (ankommen), sieht alles schon ganz anders aus.",
    "Ich wette, dass ihr nach einer Woche das Schlimmste [[überstanden habt|überstanden haben werdet]] (überstehen).",
    "Und ihr [[werdet]] bestimmt froh [[sein]] (sein), dass ihr euch getraut habt.",
    "Ich habe gerade gebucht: Morgen früh [[fliegt]] Mehdi nach Lissabon (fliegen).",
    "Versprochen: Ich sorge dafür, dass ich die Wohnung [[geputzt habe|geputzt haben werde]] (putzen), wenn du [[zurückkommst|zurückgekommen bist]] (zurückkommen).",
    "Keine Sorge, die Gäste [[werden]] den Weg schon [[finden]] (finden)."
   ],
   "perGap": true
  },
  {
   "id": "ga39-u6",
   "type": "select",
   "title": "Was bedeutet das Perfekt hier?",
   "instr": "Lies den Satz. Welche Bedeutung hat die markierte Perfektform?",
   "source": {
    "chapter": 39,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Erst wenn sie ihren Schreibtisch [aufgeräumt hat], macht sie Feierabend. Das macht sie jeden Tag so.",
     "options": [
      "Vergangenheit",
      "Abgeschlossenheit in der Gegenwart",
      "Abgeschlossenheit in der Zukunft"
     ],
     "ok": [
      "Abgeschlossenheit in der Gegenwart"
     ]
    },
    {
     "q": "[Hast] du gestern die Dokumentation über Wale [gesehen]?",
     "options": [
      "Vergangenheit",
      "Abgeschlossenheit in der Gegenwart",
      "Abgeschlossenheit in der Zukunft"
     ],
     "ok": [
      "Vergangenheit"
     ]
    },
    {
     "q": "Die Sprecherin [hat] sehr anschaulich [erklärt], wie die Tiere sich verständigen.",
     "options": [
      "Vergangenheit",
      "Abgeschlossenheit in der Gegenwart",
      "Abgeschlossenheit in der Zukunft"
     ],
     "ok": [
      "Vergangenheit"
     ]
    },
    {
     "q": "Sobald ich die Folge in der Mediathek [nachgeholt habe], rufe ich dich an.",
     "options": [
      "Vergangenheit",
      "Abgeschlossenheit in der Gegenwart",
      "Abgeschlossenheit in der Zukunft"
     ],
     "ok": [
      "Abgeschlossenheit in der Zukunft"
     ]
    },
    {
     "q": "Ich bezweifle, dass die Handwerker das Bad bis Freitag [gefliest haben].",
     "options": [
      "Vergangenheit",
      "Abgeschlossenheit in der Gegenwart",
      "Abgeschlossenheit in der Zukunft"
     ],
     "ok": [
      "Abgeschlossenheit in der Zukunft"
     ]
    },
    {
     "q": "Sie [haben] letzte Woche auf einer anderen Baustelle [gearbeitet].",
     "options": [
      "Vergangenheit",
      "Abgeschlossenheit in der Gegenwart",
      "Abgeschlossenheit in der Zukunft"
     ],
     "ok": [
      "Vergangenheit"
     ]
    },
    {
     "q": "Deshalb [sind] sie bei uns kaum [vorangekommen].",
     "options": [
      "Vergangenheit",
      "Abgeschlossenheit in der Gegenwart",
      "Abgeschlossenheit in der Zukunft"
     ],
     "ok": [
      "Vergangenheit"
     ]
    },
    {
     "q": "Wer seine Aufgaben [erledigt hat], darf in die Pause gehen.",
     "options": [
      "Vergangenheit",
      "Abgeschlossenheit in der Gegenwart",
      "Abgeschlossenheit in der Zukunft"
     ],
     "ok": [
      "Abgeschlossenheit in der Gegenwart"
     ]
    }
   ]
  },
  {
   "id": "ga39-uwritten21-past",
   "type": "type",
   "title": "Ja, wahrscheinlich: Vermutungen über Vergangenes",
   "instr": "Beantworte die Frage als Vermutung im Futur II: Beginne mit Ja, sie wird wohl … . Setze wohl direkt hinter wird und behalte alle anderen Angaben bei.",
   "commas": true,
   "source": {
    "chapter": 39,
    "training": 20
   },
   "items": [
    {
     "q": "Hat Lena den Bus verpasst?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie wird wohl den Bus verpasst haben"
     ]
    },
    {
     "q": "Ist Lena schon nach Hause gegangen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie wird wohl schon nach Hause gegangen sein"
     ]
    },
    {
     "q": "Hat Lena die Nachricht gelesen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie wird wohl die Nachricht gelesen haben"
     ]
    },
    {
     "q": "War Lena beim Arzt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie wird wohl beim Arzt gewesen sein"
     ]
    },
    {
     "q": "Ist Lena gestern in Köln angekommen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie wird wohl gestern in Köln angekommen sein"
     ]
    },
    {
     "q": "Hat Lena das Formular vergessen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie wird wohl das Formular vergessen haben"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Was wird passiert sein?",
  "intro": "Antworte mit einer Vermutung über Vergangenes. Die letzten Karten fragen, was bis zu einem Zeitpunkt erledigt sein wird.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hat Kato den Termin vergessen?"
     ]
    ],
    "say": "Ja, er {v:wird} wohl den Termin {t:vergessen haben}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist Selin früher gegangen?"
     ]
    ],
    "say": "Ja, sie {v:wird} wohl früher {t:gegangen sein}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hat Amara den Kuchen gebacken?"
     ]
    ],
    "say": "Ja, sie {v:wird} wohl den Kuchen {t:gebacken haben}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Waren die Kinder im Schwimmbad?"
     ]
    ],
    "say": "Ja, sie {v:werden} wohl im Schwimmbad {t:gewesen sein}."
   },
   {
    "cue": [
     [
      "x",
      "calendar-check",
      "bis Montag: die Steuererklärung abschicken"
     ],
     [
      "e",
      "",
      "ich"
     ]
    ],
    "say": "Bis Montag {v:werde} ich die Steuererklärung {t:abgeschickt haben}."
   },
   {
    "cue": [
     [
      "x",
      "calendar-check",
      "bis Mitternacht: das Buch auslesen"
     ],
     [
      "e",
      "",
      "Jonas"
     ]
    ],
    "say": "Bis Mitternacht {v:wird} Jonas das Buch {t:ausgelesen haben}."
   },
   {
    "cue": [
     [
      "x",
      "calendar-check",
      "bis zum Sommer: nach Wien ziehen"
     ],
     [
      "e",
      "",
      "wir"
     ]
    ],
    "say": "Bis zum Sommer {v:werden} wir nach Wien {t:gezogen sein}."
   }
  ]
 },
 "source": {
  "chapter": 39,
  "partners": []
 },
 "exercisePaging": true
});
