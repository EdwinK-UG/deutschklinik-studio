/* Kapitel 18 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 418,
 "level": "C1",
 "group": "Passiv",
 "title": "Das unpersönliche Passiv",
 "kicker": "Bei uns wird viel gesungen!",
 "intro": "Auch Verben ohne Akkusativobjekt haben ein Passiv – nur hat der Satz dann kein Subjekt. Du lernst, wann dieses unpersönliche Passiv vorkommt, wie es mit es und dem Vorfeld funktioniert und warum manche Formen wie ein strenger Befehl klingen.",
 "hero": "Im Chorraum wird zweimal pro Woche bis spät abends gesungen.",
 "scene": {
  "kind": "party",
  "bubble": "Bei uns *wird* viel *gesungen*!",
  "label": "Passiv ohne Subjekt",
  "alt": "Bei uns wird viel gesungen! Passiv ohne Subjekt"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Mit Akkusativobjekt oder ohne?",
   "head": [
    "Verb",
    "Aktiv",
    "Passiv"
   ],
   "rows": [
    [
     "mit Akkusativobjekt",
     "{n:Die Gärtnerin} schneidet {a:die Hecke}.",
     "{n:Die Hecke} {v:wird} (von der Gärtnerin) {t:geschnitten}."
    ],
    [
     "ohne Akkusativobjekt",
     "Am Sonntag schlafen {n:wir} lange.",
     "Am Sonntag {v:wird} lange {t:geschlafen}."
    ]
   ],
   "foot": "Im gewöhnlichen Passiv wird das Akkusativobjekt zum Subjekt; der Handelnde kann mit von folgen. Gibt es kein Akkusativobjekt, bekommt der Passivsatz auch kein Subjekt: Das nennt man unpersönliches Passiv. Es bedeutet dasselbe wie ein Aktivsatz mit man: Am Sonntag schläft man lange.",
   "scene": {
    "kind": "passive",
    "bubble": "Am Sonntag *wird* lange *geschlafen*.",
    "label": "Kein Akkusativ → kein Subjekt",
    "alt": "Am Sonntag wird lange geschlafen. Kein Akkusativ → kein Subjekt"
   }
  },
  {
   "type": "cards",
   "title": "Vier Regeln für den Satzbau",
   "items": [
    {
     "t": "Immer 3. Person Singular",
     "icon": "hash",
     "p": "Weil es kein Subjekt gibt, steht das konjugierte Verb immer im Singular – auch wenn viele Menschen beteiligt sind.",
     "ex": "Die Gäste tanzten. → Auf dem Fest {v:wurde} bis zum Morgen {t:getanzt}."
    },
    {
     "t": "es als Platzhalter",
     "icon": "circle-dot",
     "p": "Steht kein anderes Satzglied vor dem Verb, füllt es die Position 1. Mehr dazu im Kapitel über es.",
     "ex": "{n:Es} {v:wird} hier nicht {t:geraucht}."
    },
    {
     "t": "Kein es im Nebensatz",
     "icon": "scissors",
     "p": "Im Nebensatz mit Einleitewort gibt es keine Position 1 zu füllen; es fällt weg.",
     "ex": "Ich hoffe, dass morgen nicht {t:gestreikt} {v:wird}."
    },
    {
     "t": "Stil: lieber ohne es",
     "icon": "sparkles",
     "p": "Kann eine Angabe auf Position 1 stehen, klingt der Satz ohne es meist besser.",
     "ex": "Hier {v:wird} nicht {t:geraucht}. (besser als: Es wird hier nicht geraucht.)"
    }
   ],
   "scene": {
    "kind": "clause-zero",
    "bubble": "*Es* wird hier nicht geraucht.",
    "label": "es nur auf Position 1",
    "alt": "Es wird hier nicht geraucht. es nur auf Position 1"
   }
  },
  {
   "type": "cards",
   "title": "Wann kommt das unpersönliche Passiv vor?",
   "items": [
    {
     "t": "1 Verben mit Dativobjekt",
     "icon": "gift",
     "p": "Bei Verben wie helfen, danken, folgen, widersprechen, vertrauen (siehe Kapitel über Verben mit Dativ) bleibt das Dativobjekt im Dativ. Dasselbe gilt für Präpositionalobjekte.",
     "ex": "{d:Den Kindern} {v:wurde} sofort {t:geholfen}. Über die Kosten {v:wird} {t:gestritten}."
    },
    {
     "t": "2 Verben ohne Akkusativobjekt",
     "icon": "footprints",
     "p": "Intransitive Verben wie arbeiten, schlafen, tanzen, lachen, streiken bilden nur dieses Passiv.",
     "ex": "Am Feiertag {v:wird} nicht {t:gearbeitet}."
    },
    {
     "t": "3 Reflexive Verben",
     "icon": "megaphone",
     "p": "Das Reflexivpronomen sich bleibt stehen. Solche Sätze sind umgangssprachlich und unhöflich; sie wirken wie ein Befehl, oft mit aber oder aber mal.",
     "ex": "Jetzt {v:wird} {e:sich} aber {t:beeilt}!"
    }
   ],
   "scene": {
    "kind": "command",
    "bubble": "Jetzt wird *sich* aber beeilt!",
    "label": "Aufforderung mit sich",
    "alt": "Jetzt wird sich aber beeilt! Aufforderung mit sich"
   }
  },
  {
   "type": "note",
   "title": "Wo hört man es, wo liest man es?",
   "text": "Das unpersönliche Passiv ist vor allem in der gesprochenen Sprache zu Hause; in sehr formellen oder schriftlichen Texten wählt man oft andere Formulierungen. Ganz sachliche Mitteilungen kommen aber auch in Nachrichten vor: Über den Antrag {v:wird} morgen {t:entschieden}. Die Befehlsform mit sich (Jetzt wird sich aber hingesetzt!) bleibt immer umgangssprachlich."
  },
  {
   "type": "merk",
   "text": "Kein Akkusativ – kein Subjekt – Verb im Singular. Position 1 leer? Dann {n:es}. Nebensatz? Dann kein {n:es}."
  }
 ],
 "examples": [
  "In der Werkstatt {v:wird} samstags nicht {t:gearbeitet}.",
  "{d:Der Nachbarin} {v:wurde} beim Umzug {t:geholfen}.",
  "Es {v:wurde} die ganze Nacht {t:diskutiert}.",
  "Ich glaube, dass dort viel {t:gelacht} {v:wird}.",
  "Jetzt {v:wird} sich aber {t:angezogen}!"
 ],
 "exercises": [
  {
   "id": "ga18-u1",
   "type": "type",
   "title": "Was wird wo gemacht? Sätze bauen",
   "instr": "Bilde einen Satz im Passiv ohne Subjekt (Präsens). Beginne mit der ersten Angabe und behalte die Reihenfolge der Angaben.",
   "source": {
    "chapter": 18,
    "exercise": "1"
   },
   "items": [
    {
     "q": "in den Niederlanden · bei jedem Wetter · Rad fahren",
     "pre": "",
     "end": ".",
     "ok": [
      "In den Niederlanden wird bei jedem Wetter Rad gefahren"
     ]
    },
    {
     "q": "in Spanien · abends · spät · essen",
     "pre": "",
     "end": ".",
     "ok": [
      "In Spanien wird abends spät gegessen"
     ]
    },
    {
     "q": "in vielen Familien · beim Abendessen · über den Tag · sprechen",
     "pre": "",
     "end": ".",
     "ok": [
      "In vielen Familien wird beim Abendessen über den Tag gesprochen"
     ]
    },
    {
     "q": "auf Geburtstagsfeiern · meistens · laut · singen",
     "pre": "",
     "end": ".",
     "ok": [
      "Auf Geburtstagsfeiern wird meistens laut gesungen"
     ]
    },
    {
     "q": "im Chor · zweimal pro Woche · proben",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Chor wird zweimal pro Woche geprobt"
     ]
    },
    {
     "q": "in der Nachbarschaft · am Samstag · gemeinsam · grillen",
     "pre": "",
     "end": ".",
     "ok": [
      "In der Nachbarschaft wird am Samstag gemeinsam gegrillt"
     ]
    }
   ]
  },
  {
   "id": "ga18-u2",
   "type": "type",
   "title": "Markt, Fitnessstudio oder Bibliothek?",
   "instr": "Wo passt die Tätigkeit: auf dem Wochenmarkt, im Fitnessstudio oder in der Bibliothek? Schreibe einen Satz im Passiv ohne Subjekt (Präsens) und beginne mit dem Ort. Manchmal passen zwei Orte.",
   "source": {
    "chapter": 18,
    "exercise": "2"
   },
   "items": [
    {
     "q": "um den Preis feilschen",
     "pre": "",
     "end": ".",
     "ok": [
      "Auf dem Wochenmarkt wird um den Preis gefeilscht"
     ]
    },
    {
     "q": "an Geräten trainieren",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Fitnessstudio wird an Geräten trainiert"
     ]
    },
    {
     "q": "leise flüstern",
     "pre": "",
     "end": ".",
     "ok": [
      "In der Bibliothek wird leise geflüstert"
     ]
    },
    {
     "q": "viel schwitzen",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Fitnessstudio wird viel geschwitzt"
     ]
    },
    {
     "q": "im Internet recherchieren",
     "pre": "",
     "end": ".",
     "ok": [
      "In der Bibliothek wird im Internet recherchiert"
     ]
    },
    {
     "q": "an den Ständen probieren",
     "pre": "",
     "end": ".",
     "ok": [
      "Auf dem Wochenmarkt wird an den Ständen probiert"
     ]
    },
    {
     "q": "auf dem Laufband rennen",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Fitnessstudio wird auf dem Laufband gerannt"
     ]
    },
    {
     "q": "in Ruhe lesen",
     "pre": "",
     "end": ".",
     "ok": [
      "In der Bibliothek wird in Ruhe gelesen"
     ]
    },
    {
     "q": "laut für das Gemüse werben",
     "pre": "",
     "end": ".",
     "ok": [
      "Auf dem Wochenmarkt wird laut für das Gemüse geworben"
     ]
    },
    {
     "q": "für Prüfungen lernen",
     "pre": "",
     "end": ".",
     "ok": [
      "In der Bibliothek wird für Prüfungen gelernt"
     ]
    },
    {
     "q": "viel plaudern",
     "pre": "",
     "end": ".",
     "ok": [
      "Auf dem Wochenmarkt wird viel geplaudert",
      "Im Fitnessstudio wird viel geplaudert"
     ]
    },
    {
     "q": "nach dem Training duschen",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Fitnessstudio wird nach dem Training geduscht"
     ]
    },
    {
     "q": "mit Bargeld bezahlen",
     "pre": "",
     "end": ".",
     "ok": [
      "Auf dem Wochenmarkt wird mit Bargeld bezahlt"
     ]
    },
    {
     "q": "nicht laut sprechen",
     "pre": "",
     "end": ".",
     "ok": [
      "In der Bibliothek wird nicht laut gesprochen"
     ]
    },
    {
     "q": "zu lauter Musik tanzen",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Fitnessstudio wird zu lauter Musik getanzt"
     ]
    },
    {
     "q": "in Lexika nachschlagen",
     "pre": "",
     "end": ".",
     "ok": [
      "In der Bibliothek wird in Lexika nachgeschlagen"
     ]
    }
   ]
  },
  {
   "id": "ga18-u3",
   "type": "type",
   "title": "Dativ und Präposition bleiben",
   "instr": "Forme den Satz mit man ins Passiv um. Beginne mit dem Dativobjekt oder dem Präpositionalobjekt.",
   "source": {
    "chapter": 18,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Man widerspricht der Chefin selten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Chefin wird selten widersprochen"
     ]
    },
    {
     "q": "Man applaudiert den Musikern lange.",
     "pre": "",
     "end": ".",
     "ok": [
      "Den Musikern wird lange applaudiert"
     ]
    },
    {
     "q": "Man vertraut dem neuen Kollegen noch nicht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Dem neuen Kollegen wird noch nicht vertraut"
     ]
    },
    {
     "q": "Man folgt den Anweisungen des Personals.",
     "pre": "",
     "end": ".",
     "ok": [
      "Den Anweisungen des Personals wird gefolgt"
     ]
    },
    {
     "q": "Man streitet oft über die Kosten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Über die Kosten wird oft gestritten"
     ]
    },
    {
     "q": "Man wartet schon lange auf eine Antwort der Behörde.",
     "pre": "",
     "end": ".",
     "ok": [
      "Auf eine Antwort der Behörde wird schon lange gewartet"
     ]
    }
   ]
  },
  {
   "id": "ga18-u4",
   "type": "type",
   "title": "Jetzt wird aber …! Weniger höfliche Aufforderungen",
   "instr": "Mach aus der Bitte eine strenge Aufforderung im Passiv ohne Subjekt. Beginne mit Jetzt und verwende die Partikel aber (oder aber mal). Solche Befehle gehören zur gesprochenen Sprache.",
   "source": {
    "chapter": 18,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Bitte räumt jetzt auf.",
     "pre": "",
     "end": "!",
     "ok": [
      "Jetzt wird aber aufgeräumt",
      "Jetzt wird aber mal aufgeräumt"
     ]
    },
    {
     "q": "Bitte hört jetzt zu.",
     "pre": "",
     "end": "!",
     "ok": [
      "Jetzt wird aber zugehört",
      "Jetzt wird aber mal zugehört"
     ]
    },
    {
     "q": "Ihr müsst sofort ins Bett gehen.",
     "pre": "",
     "end": "!",
     "ok": [
      "Jetzt wird aber sofort ins Bett gegangen",
      "Jetzt wird aber mal sofort ins Bett gegangen",
      "Jetzt wird aber ins Bett gegangen",
      "Jetzt wird aber mal ins Bett gegangen"
     ]
    },
    {
     "q": "Bitte lernt jetzt.",
     "pre": "",
     "end": "!",
     "ok": [
      "Jetzt wird aber gelernt",
      "Jetzt wird aber mal gelernt"
     ]
    },
    {
     "q": "Ihr müsst euch jetzt beeilen.",
     "pre": "",
     "end": "!",
     "ok": [
      "Jetzt wird sich aber beeilt",
      "Jetzt wird sich aber mal beeilt"
     ]
    },
    {
     "q": "Bitte setzt euch jetzt hin.",
     "pre": "",
     "end": "!",
     "ok": [
      "Jetzt wird sich aber hingesetzt",
      "Jetzt wird sich aber mal hingesetzt"
     ]
    }
   ]
  },
  {
   "id": "ga18-u5",
   "type": "type",
   "title": "Zeitform und Subjekt prüfen",
   "instr": "Forme ins Passiv um und behalte die Zeitform. Beginne mit den Wörtern nach dem Pfeil. Achtung: Wenn ein Akkusativobjekt da ist, wird es Subjekt.",
   "source": {
    "chapter": 18,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Man dankt den Freiwilligen für ihren Einsatz. → Den Freiwilligen …",
     "pre": "",
     "end": ".",
     "ok": [
      "Den Freiwilligen wird für ihren Einsatz gedankt"
     ]
    },
    {
     "q": "Man hat den Mietern eine Entschädigung angeboten. → Den Mietern …",
     "pre": "",
     "end": ".",
     "ok": [
      "Den Mietern ist eine Entschädigung angeboten worden"
     ]
    },
    {
     "q": "Man hatte dem Antrag bereits zugestimmt. → Dem Antrag …",
     "pre": "",
     "end": ".",
     "ok": [
      "Dem Antrag war bereits zugestimmt worden"
     ]
    },
    {
     "q": "Man hat bei der Planung nicht an die Radfahrer gedacht. → Bei der Planung …",
     "pre": "",
     "end": ".",
     "ok": [
      "Bei der Planung ist nicht an die Radfahrer gedacht worden"
     ]
    },
    {
     "q": "Man kündigte an, die Preise zu senken. → Es …",
     "pre": "",
     "end": ".",
     "ok": [
      "Es wurde angekündigt, die Preise zu senken"
     ]
    },
    {
     "q": "Man wird morgen über den Haushalt abstimmen. → Über den Haushalt …",
     "pre": "",
     "end": ".",
     "ok": [
      "Über den Haushalt wird morgen abgestimmt werden"
     ]
    }
   ],
   "commas": true
  },
  {
   "id": "ga18-u6a",
   "type": "type",
   "title": "Ohne es: das Vorfeld anders besetzen",
   "instr": "Stelle ein anderes Satzglied auf Position 1, sodass es wegfällt. Jedes Satzglied auf Position 1 ist richtig.",
   "source": {
    "chapter": 18,
    "exercise": "6a"
   },
   "items": [
    {
     "q": "Es wurde bis spät in die Nacht gefeiert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Bis spät in die Nacht wurde gefeiert"
     ]
    },
    {
     "q": "Es wird am Montag über die neuen Dienstpläne informiert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Montag wird über die neuen Dienstpläne informiert",
      "Über die neuen Dienstpläne wird am Montag informiert"
     ]
    },
    {
     "q": "Es ist in diesem Haus nie laut gestritten worden.",
     "pre": "",
     "end": ".",
     "ok": [
      "In diesem Haus ist nie laut gestritten worden",
      "Nie ist in diesem Haus laut gestritten worden"
     ]
    },
    {
     "q": "Es wurde lange über die Farbe der Wände diskutiert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Über die Farbe der Wände wurde lange diskutiert",
      "Lange wurde über die Farbe der Wände diskutiert"
     ]
    },
    {
     "q": "Es wird in der Kantine nicht geraucht.",
     "pre": "",
     "end": ".",
     "ok": [
      "In der Kantine wird nicht geraucht"
     ]
    },
    {
     "q": "Es wurde den Opfern sofort geholfen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Den Opfern wurde sofort geholfen",
      "Sofort wurde den Opfern geholfen"
     ]
    }
   ]
  },
  {
   "id": "ga18-u6b",
   "type": "type",
   "title": "Dieselben Sätze im Aktiv mit man",
   "instr": "Forme die Sätze aus der vorigen Übung in Aktivsätze mit man um. Behalte die Zeitform.",
   "source": {
    "chapter": 18,
    "exercise": "6b"
   },
   "items": [
    {
     "q": "Es wurde bis spät in die Nacht gefeiert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Man feierte bis spät in die Nacht",
      "Bis spät in die Nacht feierte man"
     ]
    },
    {
     "q": "Es wird am Montag über die neuen Dienstpläne informiert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Man informiert am Montag über die neuen Dienstpläne",
      "Am Montag informiert man über die neuen Dienstpläne",
      "Über die neuen Dienstpläne informiert man am Montag"
     ]
    },
    {
     "q": "Es ist in diesem Haus nie laut gestritten worden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Man hat in diesem Haus nie laut gestritten",
      "In diesem Haus hat man nie laut gestritten",
      "Nie hat man in diesem Haus laut gestritten"
     ]
    },
    {
     "q": "Es wurde lange über die Farbe der Wände diskutiert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Man diskutierte lange über die Farbe der Wände",
      "Lange diskutierte man über die Farbe der Wände",
      "Über die Farbe der Wände diskutierte man lange"
     ]
    },
    {
     "q": "Es wird in der Kantine nicht geraucht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Man raucht in der Kantine nicht",
      "In der Kantine raucht man nicht"
     ]
    },
    {
     "q": "Es wurde den Opfern sofort geholfen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Man half den Opfern sofort",
      "Den Opfern half man sofort",
      "Sofort half man den Opfern"
     ]
    }
   ]
  },
  {
   "id": "ga18-u7",
   "type": "choice",
   "title": "es oder nichts?",
   "instr": "Braucht der Satz ein es? Wähle es oder — (kein Wort).",
   "source": {
    "chapter": 18,
    "exercise": "7"
   },
   "items": [
    "Ich vermute, dass ((—|es)) gestern noch lange über den Fahrplan gestritten wurde.",
    "((Es|—)) wird in diesem Viertel zurzeit viel gebaut.",
    "Meinst du, ((es|—)) wird bald über eine Lösung verhandelt?",
    "Falls ((—|es)) morgen gestreikt wird, bleibe ich zu Hause.",
    "((Es|—)) wird seit Monaten darüber gesprochen, die Brücke zu sanieren.",
    "Hier wird ((—|es)) nicht geraucht.",
    "Ob ((—|es)) heute noch gearbeitet wird, weiß ich nicht."
   ],
   "perGap": true
  },
  {
   "id": "ga18-uwritten15",
   "type": "type",
   "title": "Wie läuft es bei dir? Sprechtraining schriftlich",
   "commas": true,
   "instr": "Antworte mit Ja und dem Passiv ohne Subjekt. Beginne mit Ja, in meinem/meiner … und ersetze dein durch mein.",
   "source": {
    "chapter": 18,
    "training": 14
   },
   "items": [
    {
     "q": "Kocht man in deinem Wohnheim oft zusammen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, in meinem Wohnheim wird oft zusammen gekocht"
     ]
    },
    {
     "q": "Feiert man in deinem Wohnheim viel?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, in meinem Wohnheim wird viel gefeiert"
     ]
    },
    {
     "q": "Putzt man in deinem Wohnheim regelmäßig?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, in meinem Wohnheim wird regelmäßig geputzt"
     ]
    },
    {
     "q": "Streitet man in deinem Verein oft über Geld?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, in meinem Verein wird oft über Geld gestritten"
     ]
    },
    {
     "q": "Trainiert man in deinem Verein auch im Winter draußen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, in meinem Verein wird auch im Winter draußen trainiert"
     ]
    },
    {
     "q": "Hilft man in deinem Verein den neuen Mitgliedern?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, in meinem Verein wird den neuen Mitgliedern geholfen"
     ]
    },
    {
     "q": "Lacht man in deinem Kurs viel?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, in meinem Kurs wird viel gelacht"
     ]
    },
    {
     "q": "Telefoniert man in deinem Büro sehr laut?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, in meinem Büro wird sehr laut telefoniert"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprich ohne Subjekt",
  "intro": "Antworte mit Ja und dem unpersönlichen Passiv.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Tanzt man in deinem Tanzkurs auch Tango?"
     ],
     [
      "e",
      "",
      "Passiv ohne Subjekt"
     ]
    ],
    "say": "Ja, in meinem Tanzkurs {v:wird} auch Tango {t:getanzt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Arbeitet man in deinem Team oft nachts?"
     ],
     [
      "e",
      "",
      "Passiv ohne Subjekt"
     ]
    ],
    "say": "Ja, in meinem Team {v:wird} oft nachts {t:gearbeitet}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wandert man in deiner Gegend viel?"
     ],
     [
      "e",
      "",
      "Passiv ohne Subjekt"
     ]
    ],
    "say": "Ja, in meiner Gegend {v:wird} viel {t:gewandert}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Diskutiert man in deiner Familie viel über Politik?"
     ],
     [
      "e",
      "",
      "Passiv ohne Subjekt"
     ]
    ],
    "say": "Ja, in meiner Familie {v:wird} viel über Politik {t:diskutiert}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hilft man in deiner Straße den älteren Leuten?"
     ],
     [
      "d",
      "",
      "den älteren Leuten"
     ]
    ],
    "say": "Ja, in meiner Straße {v:wird} den älteren Leuten {t:geholfen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Frühstückt man in deiner WG zusammen?"
     ],
     [
      "e",
      "",
      "Passiv ohne Subjekt"
     ]
    ],
    "say": "Ja, in meiner WG {v:wird} zusammen {t:gefrühstückt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wartet man in deiner Praxis lange?"
     ],
     [
      "e",
      "",
      "Passiv ohne Subjekt"
     ]
    ],
    "say": "Ja, in meiner Praxis {v:wird} lange {t:gewartet}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Bitte zieht euch jetzt an!"
     ],
     [
      "e",
      "",
      "Jetzt … aber"
     ]
    ],
    "say": "Jetzt {v:wird} sich aber {t:angezogen}!"
   }
  ]
 },
 "source": {
  "chapter": 18,
  "partners": []
 },
 "exercisePaging": true
});
