/* Kapitel 15 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 415,
 "level": "C1",
 "group": "Passiv",
 "title": "Modalpassiv: doppelter Infinitiv, Redewiedergabe und sollen statt wollen",
 "kicker": "Der Zaun hätte gestrichen werden müssen.",
 "intro": "Auf C1 kommen die schweren Formen dazu: Plusquamperfekt, Futur und Konjunktiv II Vergangenheit mit doppeltem Infinitiv, die Stellung im Nebensatz, die indirekte Rede und *sollen* als Passiv zu *wollen*.",
 "hero": "Der Zaun hätte schon im Frühling gestrichen werden müssen.",
 "scene": {
  "kind": "verb-cluster",
  "bubble": "Der Zaun *hätte gestrichen werden müssen*.",
  "label": "Die Verbgruppe Schicht für Schicht",
  "alt": "Der Zaun hätte gestrichen werden müssen. Die Verbgruppe Schicht für Schicht",
  "tokens": [
   "hätte",
   "gestrichen",
   "werden",
   "müssen"
  ]
 },
 "understand": [
  {
   "type": "grid",
   "title": "Modalpassiv in allen Zeiten",
   "head": [
    "Form",
    "Position 2",
    "Mittelfeld",
    "Satzende"
   ],
   "rows": [
    [
     "Präsens",
     "Der Zaun {v:muss}",
     "heute",
     "{t:gestrichen werden}."
    ],
    [
     "Präteritum",
     "Der Zaun {v:musste}",
     "im April",
     "{t:gestrichen werden}."
    ],
    [
     "Perfekt",
     "Der Zaun {v:hat}",
     "im April",
     "{t:gestrichen werden müssen}."
    ],
    [
     "Plusquamperfekt",
     "Der Zaun {v:hatte}",
     "schon im April",
     "{t:gestrichen werden müssen}."
    ],
    [
     "Futur I",
     "Der Zaun {v:wird}",
     "nächstes Jahr wieder",
     "{t:gestrichen werden müssen}."
    ],
    [
     "Konjunktiv II Gegenwart",
     "Der Zaun {v:müsste}",
     "bald",
     "{t:gestrichen werden}."
    ],
    [
     "Konjunktiv II Vergangenheit",
     "Der Zaun {v:hätte}",
     "längst",
     "{t:gestrichen werden müssen}."
    ],
    [
     "Konjunktiv I Gegenwart",
     "…, der Zaun {v:müsse}",
     "bald",
     "{t:gestrichen werden}."
    ],
    [
     "Konjunktiv I Vergangenheit",
     "…, der Zaun {v:habe}",
     "im April",
     "{t:gestrichen werden müssen}."
    ]
   ],
   "hl": [
    3,
    4,
    6,
    8
   ],
   "foot": "In den zusammengesetzten Zeiten steht am Ende ein „doppelter Infinitiv“: Partizip II + *werden* + Infinitiv des Modalverbs (Ersatzinfinitiv, nicht *gemusst*). Perfekt und Plusquamperfekt sind schwerfällig; meist sagt man einfach: Der Zaun musste gestrichen werden.",
   "scene": {
    "kind": "verb-cluster",
    "bubble": "Der Zaun *hätte gestrichen werden müssen*.",
    "label": "Die Verbgruppe von hinten lesen",
    "alt": "Der Zaun hätte gestrichen werden müssen. Die Verbgruppe von hinten lesen",
    "tokens": [
     "hätte",
     "gestrichen",
     "werden",
     "müssen"
    ]
   }
  },
  {
   "type": "note",
   "title": "Futur II? Fast nie",
   "text": "Das echte Futur II des Modalpassivs (Der Zaun {v:wird} {t:haben gestrichen werden müssen}) benutzt praktisch niemand. Man begegnet eher einer Vermutung über Vergangenes mit *müssen*: Der Zaun {v:wird} schon {t:gestrichen worden sein müssen} – auch das ist sehr selten. Sag lieber: Der Zaun musste wohl gestrichen werden."
  },
  {
   "type": "grid",
   "title": "Im Nebensatz: das Hilfsverb vor die Verbgruppe",
   "head": [
    "Zeit",
    "Nebensatz"
   ],
   "rows": [
    [
     "Präteritum",
     "…, dass der Zaun gestrichen werden {v:musste}."
    ],
    [
     "Perfekt / Plusquamperfekt",
     "…, nachdem der Zaun {v:hatte} gestrichen werden müssen."
    ],
    [
     "Konjunktiv II Vergangenheit",
     "…, dass der Zaun längst {v:hätte} gestrichen werden müssen."
    ],
    [
     "Konjunktiv I Vergangenheit",
     "…, dass der Zaun {v:habe} gestrichen werden müssen."
    ],
    [
     "Futur I",
     "…, dass der Zaun {v:wird} gestrichen werden müssen. / … gestrichen werden müssen {v:wird}."
    ]
   ],
   "foot": "Bei drei Infinitiven am Ende steht die konjugierte Form von *haben* direkt vor der Verbgruppe, nicht am Satzende. Bei *werden* (Futur) ist auch die Endstellung möglich.",
   "scene": {
    "kind": "clause-end",
    "bubble": "…, dass er längst *hätte* gestrichen werden müssen.",
    "label": "Hilfsverb vor drei Infinitiven",
    "alt": "…, dass er längst hätte gestrichen werden müssen. Hilfsverb vor drei Infinitiven"
   }
  },
  {
   "type": "note",
   "title": "Erst das eine, dann das andere: nachdem und bevor",
   "text": "Im nachdem-Satz steht der frühere Vorgang im Plusquamperfekt: Nachdem der Saal {v:hatte} {t:gereinigt werden können}, {v:konnten} die Stühle {t:aufgestellt werden}. Nach *bevor* steht der spätere Vorgang im Präteritum; der Hauptsatz kann im Plusquamperfekt oder im Präteritum stehen."
  },
  {
   "type": "grid",
   "title": "Modalpassiv in der indirekten Rede",
   "head": [
    "Direkte Rede",
    "Indirekte Rede"
   ],
   "rows": [
    [
     "„Das Formular muss unterschrieben werden.“",
     "…, das Formular {v:müsse} unterschrieben werden."
    ],
    [
     "„Die Formulare müssen unterschrieben werden.“",
     "…, die Formulare {v:müssten} unterschrieben werden. (Ersatzform)"
    ],
    [
     "„Der Termin konnte nicht gehalten werden.“",
     "…, der Termin {v:habe} nicht gehalten werden können."
    ],
    [
     "„Die Termine konnten nicht gehalten werden.“",
     "…, die Termine {v:hätten} nicht gehalten werden können. (Ersatzform)"
    ]
   ],
   "scene": {
    "kind": "reported-speech",
    "bubble": "Sie sagt, das Formular *müsse unterschrieben werden*.",
    "label": "Konjunktiv I mit Modalverb",
    "alt": "Sie sagt, das Formular müsse unterschrieben werden. Konjunktiv I mit Modalverb"
   }
  },
  {
   "type": "grid",
   "title": "wollen im Aktiv – sollen im Passiv",
   "head": [
    "Aktiv",
    "Passiv"
   ],
   "rows": [
    [
     "Die Stadt {v:will} am Fluss einen Radweg {t:anlegen}.",
     "Am Fluss {v:soll} ein Radweg {t:angelegt werden}."
    ],
    [
     "Man {v:will} die Mieten nicht {t:erhöhen}.",
     "Die Mieten {v:sollen} nicht {t:erhöht werden}."
    ]
   ],
   "foot": "*wollen* drückt den Willen des Subjekts aus. Im Passiv ist der Wollende nicht mehr Subjekt – deshalb steht hier *sollen* (Plan, Absicht von jemand anderem). Die übrigen Modalverben bleiben gleich.",
   "scene": {
    "kind": "construction",
    "bubble": "Am Fluss *soll* ein Radweg *angelegt werden*.",
    "label": "Absicht im Passiv",
    "alt": "Am Fluss soll ein Radweg angelegt werden. Absicht im Passiv"
   }
  },
  {
   "type": "merk",
   "text": "Doppelter Infinitiv: Partizip II + {t:werden} + {t:Modalverb}. Im Nebensatz steht {v:hatte / hätte / habe / wird} davor. *wollen* → im Passiv {v:sollen}."
  }
 ],
 "examples": [
  "Die Brücke {v:hatte} schon lange {t:saniert werden müssen}.",
  "Die Warnung {v:hätte} früher {t:ausgesprochen werden müssen}.",
  "Die Ergebnisse {v:werden} erst im Mai {t:veröffentlicht werden können}.",
  "Die Firma teilte mit, die Lieferung {v:habe} nicht {t:verschickt werden können}.",
  "Im Zentrum {v:soll} ein neues Kino {t:gebaut werden}."
 ],
 "exercises": [
  {
   "id": "ga15-u4",
   "type": "type",
   "title": "Die Zeitform beibehalten",
   "instr": "Forme ins Passiv um und behalte die Zeitform. Beginne mit dem Akkusativobjekt des Aktivsatzes.",
   "source": {
    "chapter": 15,
    "exercise": 4
   },
   "items": [
    {
     "q": "Man konnte die Gäste pünktlich abholen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Gäste konnten pünktlich abgeholt werden"
     ]
    },
    {
     "q": "Man hatte den Antrag neu stellen müssen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Antrag hatte neu gestellt werden müssen"
     ]
    },
    {
     "q": "Man hat die Rechnung bis Freitag bezahlen sollen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Rechnung hat bis Freitag bezahlt werden sollen"
     ]
    },
    {
     "q": "Man hatte die Wohnung bis Monatsende räumen müssen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Wohnung hatte bis Monatsende geräumt werden müssen"
     ]
    },
    {
     "q": "Man musste das Spiel wegen Gewitters abbrechen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Spiel musste wegen des Gewitters abgebrochen werden",
      "Das Spiel musste wegen Gewitters abgebrochen werden"
     ]
    },
    {
     "q": "Man hat das Schloss bis 22 Uhr besichtigen dürfen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Schloss hat bis 22 Uhr besichtigt werden dürfen"
     ]
    },
    {
     "q": "Man wird die Straße im Winter sperren müssen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Straße wird im Winter gesperrt werden müssen"
     ]
    }
   ]
  },
  {
   "id": "ga15-u5",
   "type": "fill",
   "title": "Plusquamperfekt oder Präteritum?",
   "instr": "Ergänze das Modalpassiv. Im *nachdem*-Satz steht das Plusquamperfekt, im *bevor*-Satz und im Hauptsatz nach *nachdem* das Präteritum. Das Modalverb steht in Klammern.",
   "source": {
    "chapter": 15,
    "exercise": 5
   },
   "items": [
    "Nachdem die Halle [[hatte gereinigt werden können]] (reinigen · können), [[konnten]] die Stände [[aufgebaut werden]] (aufbauen · können).",
    "Nachdem der Vertrag [[hatte unterschrieben werden müssen]] (unterschreiben · müssen), [[durfte]] mit den Arbeiten [[begonnen werden]] (beginnen · dürfen).",
    "Nachdem alle Stimmen [[hatten ausgezählt werden können]] (auszählen · können), [[sollte]] das Ergebnis sofort [[verkündet werden]] (verkünden · sollen).",
    "Nachdem die Patientinnen [[hatten untersucht werden müssen]] (untersuchen · müssen), [[konnten]] die Ergebnisse [[besprochen werden]] (besprechen · können).",
    "Bevor die Gäste [[empfangen werden konnten]] (empfangen · können), hatte der Saal noch [[geschmückt werden müssen]] (schmücken · müssen).",
    "Bevor das neue System [[eingeführt werden durfte]] (einführen · dürfen), hatte das Personal [[geschult werden müssen]] (schulen · müssen).",
    "Bevor die Straße wieder [[freigegeben werden konnte]] (freigeben · können), hatte der Belag [[erneuert werden müssen]] (erneuern · müssen)."
   ],
   "perGap": true
  },
  {
   "id": "ga15-u6",
   "type": "type",
   "title": "Prognosen zum Bahnhofsumbau",
   "instr": "Ergänze die Prognosen im Futur I Passiv mit Modalverb. Behalte die Reihenfolge der Angaben bei.",
   "source": {
    "chapter": 15,
    "exercise": 6
   },
   "items": [
    {
     "q": "Ich gehe davon aus, dass … (der Umstieg · durch die neuen Aufzüge · deutlich erleichtern · können)",
     "pre": "Ich gehe davon aus, dass ",
     "end": ".",
     "ok": [
      "der Umstieg durch die neuen Aufzüge deutlich wird erleichtert werden können",
      "der Umstieg durch die neuen Aufzüge deutlich erleichtert werden können wird"
     ]
    },
    {
     "q": "Ich befürchte, dass … (der Fahrplan · ändern · müssen)",
     "pre": "Ich befürchte, dass ",
     "end": ".",
     "ok": [
      "der Fahrplan wird geändert werden müssen",
      "der Fahrplan geändert werden müssen wird"
     ]
    },
    {
     "q": "Es ist wahrscheinlich, dass … (die alten Gleise · ohne Probleme · abbauen · können)",
     "pre": "Es ist wahrscheinlich, dass ",
     "end": ".",
     "ok": [
      "die alten Gleise ohne Probleme werden abgebaut werden können",
      "die alten Gleise ohne Probleme abgebaut werden können werden"
     ]
    },
    {
     "q": "Einige Bahnsteige … (verlängern · müssen)",
     "pre": "Einige Bahnsteige ",
     "end": ".",
     "ok": [
      "werden verlängert werden müssen"
     ]
    },
    {
     "q": "Die neuen Anzeigetafeln … (schon im Frühjahr · in Betrieb nehmen · können)",
     "pre": "Die neuen Anzeigetafeln ",
     "end": ".",
     "ok": [
      "werden schon im Frühjahr in Betrieb genommen werden können"
     ]
    },
    {
     "q": "Während der Bauzeit … die Reisenden … (über Umleitungen · informieren · müssen)",
     "pre": "Während der Bauzeit ",
     "end": ".",
     "ok": [
      "werden die Reisenden über Umleitungen informiert werden müssen"
     ]
    },
    {
     "q": "Die Kosten … (bestimmt nicht genau · vorhersagen · können)",
     "pre": "Die Kosten ",
     "end": ".",
     "ok": [
      "werden bestimmt nicht genau vorhergesagt werden können"
     ]
    }
   ]
  },
  {
   "id": "ga15-u8a",
   "type": "type",
   "title": "Minidialog 1: Vorschlagen",
   "instr": "Mach einen vorsichtigen Vorschlag im Konjunktiv II Gegenwart Passiv mit *können*.",
   "source": {
    "chapter": 15,
    "exercise": "8a"
   },
   "items": [
    {
     "q": "der Rasen · am Wochenende · mähen · können",
     "pre": "Ich denke, ",
     "end": ".",
     "ok": [
      "der Rasen könnte am Wochenende gemäht werden",
      "am Wochenende könnte der Rasen gemäht werden"
     ]
    },
    {
     "q": "die Stromrechnung · Ende des Monats · bezahlen · können",
     "pre": "Ich denke, ",
     "end": ".",
     "ok": [
      "die Stromrechnung könnte Ende des Monats bezahlt werden",
      "Ende des Monats könnte die Stromrechnung bezahlt werden"
     ]
    },
    {
     "q": "über den Streit · bei der nächsten Sitzung · reden · können",
     "pre": "Ich denke, ",
     "end": ".",
     "ok": [
      "über den Streit könnte bei der nächsten Sitzung geredet werden",
      "bei der nächsten Sitzung könnte über den Streit geredet werden"
     ]
    },
    {
     "q": "dieser Bericht · nach den Ferien · abschließen · können",
     "pre": "Ich denke, ",
     "end": ".",
     "ok": [
      "dieser Bericht könnte nach den Ferien abgeschlossen werden",
      "nach den Ferien könnte dieser Bericht abgeschlossen werden"
     ]
    },
    {
     "q": "die Winterreifen · im Dezember · montieren · können",
     "pre": "Ich denke, ",
     "end": ".",
     "ok": [
      "die Winterreifen könnten im Dezember montiert werden",
      "im Dezember könnten die Winterreifen montiert werden"
     ]
    }
   ]
  },
  {
   "id": "ga15-u8b",
   "type": "type",
   "title": "Minidialog 2: Widersprechen",
   "instr": "Widersprich dem Vorschlag: Das ist schon zu spät! Verwende *schon längst* und den Konjunktiv II Vergangenheit Passiv mit *müssen*.",
   "source": {
    "chapter": 15,
    "exercise": "8b"
   },
   "items": [
    {
     "q": "der Rasen · am Wochenende · mähen – das ist doch längst überfällig!",
     "pre": "Nein, ",
     "end": ".",
     "ok": [
      "der Rasen hätte schon längst gemäht werden müssen",
      "er hätte schon längst gemäht werden müssen",
      "schon längst hätte der Rasen gemäht werden müssen",
      "schon längst hätte er gemäht werden müssen",
      "der hätte schon längst gemäht werden müssen"
     ]
    },
    {
     "q": "die Stromrechnung · Ende des Monats · bezahlen – das ist doch längst überfällig!",
     "pre": "Nein, ",
     "end": ".",
     "ok": [
      "die Stromrechnung hätte schon längst bezahlt werden müssen",
      "sie hätte schon längst bezahlt werden müssen",
      "schon längst hätte die Stromrechnung bezahlt werden müssen",
      "schon längst hätte sie bezahlt werden müssen",
      "die hätte schon längst bezahlt werden müssen"
     ]
    },
    {
     "q": "über den Streit · bei der nächsten Sitzung · reden – das ist doch längst überfällig!",
     "pre": "Nein, ",
     "end": ".",
     "ok": [
      "über den Streit hätte schon längst geredet werden müssen",
      "darüber hätte schon längst geredet werden müssen",
      "schon längst hätte über den Streit geredet werden müssen",
      "schon längst hätte darüber geredet werden müssen"
     ]
    },
    {
     "q": "dieser Bericht · nach den Ferien · abschließen – das ist doch längst überfällig!",
     "pre": "Nein, ",
     "end": ".",
     "ok": [
      "dieser Bericht hätte schon längst abgeschlossen werden müssen",
      "er hätte schon längst abgeschlossen werden müssen",
      "schon längst hätte dieser Bericht abgeschlossen werden müssen",
      "schon längst hätte er abgeschlossen werden müssen",
      "der Bericht hätte schon längst abgeschlossen werden müssen",
      "schon längst hätte der Bericht abgeschlossen werden müssen",
      "der hätte schon längst abgeschlossen werden müssen"
     ]
    },
    {
     "q": "die Winterreifen · im Dezember · montieren – das ist doch längst überfällig!",
     "pre": "Nein, ",
     "end": ".",
     "ok": [
      "die Winterreifen hätten schon längst montiert werden müssen",
      "sie hätten schon längst montiert werden müssen",
      "schon längst hätten die Winterreifen montiert werden müssen",
      "schon längst hätten sie montiert werden müssen",
      "die hätten schon längst montiert werden müssen"
     ]
    }
   ]
  },
  {
   "id": "ga15-u8c",
   "type": "type",
   "title": "Minidialog 3: Sofort handeln",
   "instr": "Sag, dass es jetzt sofort passieren muss: Präsens Passiv mit *müssen* (auch *müsste* ist möglich). Du kannst das Nomen oder ein Pronomen verwenden.",
   "source": {
    "chapter": 15,
    "exercise": "8c"
   },
   "items": [
    {
     "q": "Der Rasen … sofort (müssen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Rasen muss sofort gemäht werden",
      "Der Rasen müsste sofort gemäht werden",
      "Er muss sofort gemäht werden",
      "Er müsste sofort gemäht werden"
     ]
    },
    {
     "q": "Die Stromrechnung … sofort (müssen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Stromrechnung muss sofort bezahlt werden",
      "Die Stromrechnung müsste sofort bezahlt werden",
      "Sie muss sofort bezahlt werden",
      "Sie müsste sofort bezahlt werden"
     ]
    },
    {
     "q": "Über den Streit … sofort (müssen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Über den Streit muss sofort geredet werden",
      "Über den Streit müsste sofort geredet werden",
      "Darüber muss sofort geredet werden",
      "Darüber müsste sofort geredet werden"
     ]
    },
    {
     "q": "Dieser Bericht … sofort (müssen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Dieser Bericht muss sofort abgeschlossen werden",
      "Dieser Bericht müsste sofort abgeschlossen werden",
      "Er muss sofort abgeschlossen werden",
      "Er müsste sofort abgeschlossen werden"
     ]
    },
    {
     "q": "Die Winterreifen … sofort (müssen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Winterreifen müssen sofort montiert werden",
      "Die Winterreifen müssten sofort montiert werden",
      "Sie müssen sofort montiert werden",
      "Sie müssten sofort montiert werden"
     ]
    }
   ]
  },
  {
   "id": "ga15-u9",
   "type": "type",
   "title": "Widersprechen im dass-Satz",
   "instr": "Widersprich im Nebensatz mit *schon längst* und dem Konjunktiv II Vergangenheit Passiv mit *müssen*. Achte auf die Stellung des Hilfsverbs.",
   "source": {
    "chapter": 15,
    "exercise": 9
   },
   "items": [
    {
     "q": "„Die Fahrräder können morgen repariert werden.“",
     "pre": "Nein, ich finde, dass ",
     "end": ".",
     "ok": [
      "sie schon längst hätten repariert werden müssen",
      "die Fahrräder schon längst hätten repariert werden müssen"
     ]
    },
    {
     "q": "„Ich denke, dass der Keller am Samstag aufgeräumt werden kann.“",
     "pre": "Nein, ich finde, dass ",
     "end": ".",
     "ok": [
      "er schon längst hätte aufgeräumt werden müssen",
      "der Keller schon längst hätte aufgeräumt werden müssen"
     ]
    },
    {
     "q": "„Vielleicht könnten die Formulare nächste Woche ausgefüllt werden.“",
     "pre": "Nein, ich finde, dass ",
     "end": ".",
     "ok": [
      "sie schon längst hätten ausgefüllt werden müssen",
      "die Formulare schon längst hätten ausgefüllt werden müssen"
     ]
    },
    {
     "q": "„Die Bewerbung kann doch auch nächste Woche abgeschickt werden.“",
     "pre": "Nein, ich finde, dass ",
     "end": ".",
     "ok": [
      "sie schon längst hätte abgeschickt werden müssen",
      "die Bewerbung schon längst hätte abgeschickt werden müssen"
     ]
    },
    {
     "q": "„Das Dach könnte im Frühling ausgebessert werden.“",
     "pre": "Nein, ich finde, dass ",
     "end": ".",
     "ok": [
      "es schon längst hätte ausgebessert werden müssen",
      "das Dach schon längst hätte ausgebessert werden müssen"
     ]
    }
   ]
  },
  {
   "id": "ga15-u10",
   "type": "type",
   "title": "Aussagen wiedergeben",
   "instr": "Gib die Aussagen als dass-Satz in indirekter Rede wieder: Konjunktiv I oder, wenn er wie der Indikativ aussieht, die Ersatzform im Konjunktiv II.",
   "source": {
    "chapter": 15,
    "exercise": 10
   },
   "items": [
    {
     "q": "Die Ärztin betonte, dass … (die Tabletten · regelmäßig · einnehmen müssen)",
     "pre": "Die Ärztin betonte, dass ",
     "end": ".",
     "ok": [
      "die Tabletten regelmäßig eingenommen werden müssten"
     ]
    },
    {
     "q": "Der Schulleiter versprach, dass … (der Sportplatz · auch am Wochenende · benutzen dürfen)",
     "pre": "Der Schulleiter versprach, dass ",
     "end": ".",
     "ok": [
      "der Sportplatz auch am Wochenende benutzt werden dürfe"
     ]
    },
    {
     "q": "Der Förster erklärte, dass … (Wildtiere im Winter · nicht · füttern sollen)",
     "pre": "Der Förster erklärte, dass ",
     "end": ".",
     "ok": [
      "Wildtiere im Winter nicht gefüttert werden sollten"
     ]
    },
    {
     "q": "Die Bauministerin kündigte an, dass … (die neue Brücke · noch vor dem Winter · freigeben können)",
     "pre": "Die Bauministerin kündigte an, dass ",
     "end": ".",
     "ok": [
      "die neue Brücke noch vor dem Winter freigegeben werden könne"
     ]
    },
    {
     "q": "Der Stadionsprecher bedauerte, dass … (das Spiel gestern · wegen Nebels · abbrechen müssen)",
     "pre": "Der Stadionsprecher bedauerte, dass ",
     "end": ".",
     "ok": [
      "das Spiel gestern wegen des Nebels habe abgebrochen werden müssen",
      "das Spiel gestern wegen Nebels habe abgebrochen werden müssen"
     ]
    },
    {
     "q": "Die Direktorin räumte ein, dass … (die Prüfungen letzte Woche · nicht · korrigieren können)",
     "pre": "Die Direktorin räumte ein, dass ",
     "end": ".",
     "ok": [
      "die Prüfungen letzte Woche nicht hätten korrigiert werden können"
     ]
    },
    {
     "q": "Der Hausverwalter erklärte, dass … (die Heizung · erst nächste Woche · reparieren können)",
     "pre": "Der Hausverwalter erklärte, dass ",
     "end": ".",
     "ok": [
      "die Heizung erst nächste Woche repariert werden könne"
     ]
    }
   ]
  },
  {
   "id": "ga15-u11",
   "type": "type",
   "title": "Pläne für den Stadtpark",
   "instr": "Forme ins Passiv um. Achte auf das Modalverb: Aus *wollen* wird im Passiv *sollen*.",
   "source": {
    "chapter": 15,
    "exercise": 11
   },
   "items": [
    {
     "q": "Man will im Park einen neuen Spielplatz bauen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Park soll ein neuer Spielplatz gebaut werden",
      "Ein neuer Spielplatz soll im Park gebaut werden"
     ]
    },
    {
     "q": "Man kann die alten Geräte spenden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die alten Geräte können gespendet werden"
     ]
    },
    {
     "q": "Zusätzlich will man mehr Bänke aufstellen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Zusätzlich sollen mehr Bänke aufgestellt werden",
      "Mehr Bänke sollen zusätzlich aufgestellt werden"
     ]
    },
    {
     "q": "Man will die Wege mit Laternen beleuchten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Wege sollen mit Laternen beleuchtet werden",
      "Mit Laternen sollen die Wege beleuchtet werden"
     ]
    },
    {
     "q": "Man muss die Bäume regelmäßig kontrollieren.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Bäume müssen regelmäßig kontrolliert werden"
     ]
    },
    {
     "q": "Man will den Teich auf keinen Fall zuschütten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Teich soll auf keinen Fall zugeschüttet werden",
      "Auf keinen Fall soll der Teich zugeschüttet werden"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Planen, bedauern, widersprechen",
  "intro": "Bilde aus den Stichwörtern einen Satz im Modalpassiv. Sag ihn laut, dann vergleiche.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Fenster · längst putzen · müssen (Konj. II Verg.)"
     ],
     [
      "e",
      "",
      "Modalpassiv"
     ]
    ],
    "say": "Die Fenster {v:hätten} längst {t:geputzt werden müssen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Stadt will eine Brücke bauen."
     ],
     [
      "e",
      "",
      "Modalpassiv"
     ]
    ],
    "say": "Hier {v:soll} eine Brücke {t:gebaut werden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Prognose: Strecke · bald · freigeben · können"
     ],
     [
      "e",
      "",
      "Modalpassiv"
     ]
    ],
    "say": "Die Strecke {v:wird} bald {t:freigegeben werden können}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Firma: Lieferung · nicht · zustellen · können (indirekt, Vergangenheit)"
     ],
     [
      "e",
      "",
      "Modalpassiv"
     ]
    ],
    "say": "Die Firma sagt, die Lieferung {v:habe} nicht {t:zugestellt werden können}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "nachdem: Saal · reinigen können → Stühle aufstellen"
     ],
     [
      "e",
      "",
      "Modalpassiv"
     ]
    ],
    "say": "Nachdem der Saal {v:hatte} {t:gereinigt werden können}, {v:wurden} die Stühle {t:aufgestellt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Vorschlag: Bericht · morgen · schreiben · können"
     ],
     [
      "e",
      "",
      "Modalpassiv"
     ]
    ],
    "say": "Ich denke, der Bericht {v:könnte} morgen {t:geschrieben werden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Widerspruch: Bericht · längst · fertigstellen · müssen"
     ],
     [
      "e",
      "",
      "Modalpassiv"
     ]
    ],
    "say": "Nein, der Bericht {v:hätte} längst {t:fertiggestellt werden müssen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Man will die Mieten senken."
     ],
     [
      "e",
      "",
      "Modalpassiv"
     ]
    ],
    "say": "Die Mieten {v:sollen} {t:gesenkt werden}."
   }
  ]
 },
 "source": {
  "chapter": 15,
  "partners": []
 },
 "exercisePaging": true
});
