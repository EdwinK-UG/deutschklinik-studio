/* Kapitel 42 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 131,
 "level": "B2",
 "group": "Modalverben und Verbpräfixe",
 "title": "Vermutungen über die Gegenwart mit Modalverben",
 "kicker": "Das müsste der Paketbote sein.",
 "intro": "Mit muss, müsste, dürfte, kann und könnte zeigst du, wie sicher du dir bei einer Vermutung bist. Dasselbe Modalverb kann aber auch seine Grundbedeutung haben – der Zusammenhang entscheidet.",
 "hero": "Es klingelt um acht: Das müsste der Paketbote sein.",
 "scene": {
  "kind": "certainty",
  "bubble": "Sie *dürfte* noch im Zug *sitzen*.",
  "label": "Ziemlich sicher, aber nicht ganz",
  "alt": "Sie dürfte noch im Zug sitzen. Ziemlich sicher, aber nicht ganz"
 },
 "understand": [
  {
   "type": "dialog",
   "title": "Zwei Einschätzungen, eine Lage",
   "lines": [
    [
     "Wanjiru",
     "Wo bleibt denn Jonas? Der Film fängt gleich an."
    ],
    [
     "Mehdi",
     "Keine Sorge, er hat vor zehn Minuten geschrieben. Er {v:muss} jeden Moment {t:auftauchen}."
    ],
    [
     "Wanjiru",
     "Hm. Um diese Zeit {v:könnte} er aber auch noch einen Parkplatz {t:suchen}."
    ]
   ],
   "foot": "Mehdi ist sich fast sicher, Wanjiru hält nur etwas für möglich. Beide sprechen über die Gegenwart; das Modalverb zeigt, wie sicher sie sich sind."
  },
  {
   "type": "grid",
   "title": "Die Skala der Sicherheit",
   "head": [
    "Modalverb",
    "ungefähr",
    "gleichbedeutendes Adverb",
    "Beispiel"
   ],
   "rows": [
    [
     "muss",
     "99 %",
     "bestimmt, sicher",
     "Das Licht brennt. Sie {v:muss} zu Hause {t:sein}."
    ],
    [
     "müsste",
     "85 %",
     "sehr wahrscheinlich",
     "Der Kuchen {v:müsste} jetzt fertig {t:sein}."
    ],
    [
     "dürfte",
     "75 %",
     "wahrscheinlich, vermutlich",
     "Das Konzert {v:dürfte} ausverkauft {t:sein}."
    ],
    [
     "kann / könnte / mag",
     "50–30 %",
     "vielleicht, möglicherweise",
     "Der Akku {v:könnte} leer {t:sein}."
    ]
   ],
   "foot": "Je weiter oben, desto sicherer ist sich die sprechende Person; ganz unten ist sie unsicher. Die Prozentzahlen sind nur eine Orientierung, keine Messung.",
   "scene": {
    "kind": "certainty",
    "bubble": "Der Kuchen *müsste* fertig *sein*.",
    "label": "Sehr wahrscheinlich",
    "alt": "Der Kuchen müsste fertig sein. Sehr wahrscheinlich"
   }
  },
  {
   "type": "grid",
   "title": "So bildest du die Vermutung",
   "head": [
    "Form",
    "Beispiel"
   ],
   "rows": [
    [
     "Modalverb im Präsens + Infinitiv (muss, kann)",
     "Es {v:kann} {t:schneien}."
    ],
    [
     "Modalverb im Konjunktiv II Gegenwart + Infinitiv (müsste, dürfte, könnte)",
     "Es {v:dürfte} bald {t:schneien}."
    ],
    [
     "Zustand schon eingetreten: Infinitiv Perfekt",
     "Die Sicherung {v:muss} {t:herausgesprungen sein}."
    ],
    [
     "Zum Vergleich: werden + Infinitiv (oft mit wohl)",
     "Er {v:wird} wohl im Stau {t:stehen}."
    ]
   ],
   "foot": "dürfen drückt eine Vermutung nur im Konjunktiv II aus: Sie dürfte recht haben – nicht: Sie darf recht haben. mögen als Vermutung klingt gehoben und wird oft eingeräumt: Das mag sein, aber …",
   "scene": {
    "kind": "token-path",
    "bubble": "Es *dürfte* bald *schneien*.",
    "label": "Modalverb und Infinitiv",
    "alt": "Es dürfte bald schneien. Modalverb und Infinitiv",
    "tokens": [
     "Es",
     "dürfte",
     "bald",
     "schneien"
    ]
   }
  },
  {
   "type": "grid",
   "title": "Grundbedeutung oder Vermutung?",
   "head": [
    "Satz mit Zusammenhang",
    "Bedeutung"
   ],
   "rows": [
    [
     "Du {v:musst} die Rechnung heute {t:bezahlen}. Morgen ist die Frist vorbei.",
     "Notwendigkeit"
    ],
    [
     "Draußen {v:muss} es eiskalt {t:sein}. Alle tragen dicke Mützen.",
     "Vermutung (sehr sicher)"
    ],
    [
     "Selin {v:kann} sehr gut {t:zeichnen}. Sie hat Grafik studiert.",
     "Fähigkeit"
    ],
    [
     "Selin {v:könnte} noch im Atelier {t:sein}. Dort arbeitet sie oft bis spät.",
     "Vermutung (möglich)"
    ]
   ],
   "foot": "Frag dich: Spricht die Person über eine Pflicht, eine Fähigkeit oder eine Erlaubnis – oder schätzt sie ein, ob etwas wahr ist? Oft hilft der Begründungssatz: Er nennt bei der Vermutung ein Indiz (Alle tragen Mützen).",
   "scene": {
    "kind": "impression",
    "bubble": "Draußen *muss* es eiskalt *sein*.",
    "label": "Ein Schluss aus einem Indiz",
    "alt": "Draußen muss es eiskalt sein. Ein Schluss aus einem Indiz"
   }
  },
  {
   "type": "note",
   "title": "Achtung bei der Verneinung",
   "text": "Er {v:muss} nicht zu Hause {t:sein}. heißt: Es ist nicht sicher, dass er da ist. Willst du ausdrücken, dass etwas fast sicher nicht stimmt, nimm können + nicht: Das {v:kann} nicht {t:stimmen}! Für eine vorsichtige negative Vermutung passt dürfte + nicht: Das {v:dürfte} nicht so einfach {t:sein}."
  },
  {
   "type": "note",
   "title": "Ausblick: sollen und wollen",
   "text": "Daneben kennen sollen und wollen noch eine weitere Verwendung: Mit ihnen gibt man wieder, was andere behaupten oder was jemand über sich selbst sagt, und zeigt zugleich Distanz dazu (Der Schauspieler {v:soll} sehr reich {t:sein}.). Das lernst du in der C1-Lektion zur Wiedergabe von Behauptungen und Gerüchten."
  }
 ],
 "examples": [
  "Die Bäckerei {v:müsste} schon {t:geöffnet haben}.",
  "Das Spiel {v:dürfte} spannend {t:werden}.",
  "Die Schlüssel {v:können} im Auto {t:liegen}.",
  "So viele Leute vor dem Laden – da {v:muss} es etwas umsonst {t:geben}.",
  "Das Paket {v:könnte} beim Nachbarn {t:sein}."
 ],
 "exercises": [
  {
   "id": "ga42-u1a",
   "type": "select",
   "title": "Wie sicher ist die Aussage?",
   "instr": "Welches Adverb drückt dasselbe aus wie das Modalverb? Kreuze alle passenden Adverbien an.",
   "source": {
    "chapter": 42,
    "exercise": "1a"
   },
   "items": [
    {
     "q": "Das Paket müsste morgen ankommen.",
     "options": [
      "bestimmt",
      "sehr wahrscheinlich",
      "wahrscheinlich",
      "vielleicht",
      "möglicherweise"
     ],
     "ok": [
      "sehr wahrscheinlich"
     ]
    },
    {
     "q": "Im Moment scheint die Sonne, aber am Nachmittag könnte es ein Gewitter geben.",
     "options": [
      "bestimmt",
      "sehr wahrscheinlich",
      "wahrscheinlich",
      "vielleicht",
      "möglicherweise"
     ],
     "ok": [
      "vielleicht",
      "möglicherweise"
     ]
    },
    {
     "q": "Er hat die ganze Nacht am Projekt gesessen. Er dürfte jetzt ziemlich erschöpft sein.",
     "options": [
      "bestimmt",
      "sehr wahrscheinlich",
      "wahrscheinlich",
      "vielleicht",
      "möglicherweise"
     ],
     "ok": [
      "wahrscheinlich"
     ]
    },
    {
     "q": "Ich weiß nicht, wo Tomasz ist. Er kann noch in der Mensa sein.",
     "options": [
      "bestimmt",
      "sehr wahrscheinlich",
      "wahrscheinlich",
      "vielleicht",
      "möglicherweise"
     ],
     "ok": [
      "vielleicht",
      "möglicherweise"
     ]
    },
    {
     "q": "Überall liegt dicker Schnee. Draußen muss es eiskalt sein.",
     "options": [
      "bestimmt",
      "sehr wahrscheinlich",
      "wahrscheinlich",
      "vielleicht",
      "möglicherweise"
     ],
     "ok": [
      "bestimmt"
     ]
    }
   ]
  },
  {
   "id": "ga42-u1b",
   "type": "type",
   "title": "Vom Adverb zum Modalverb",
   "instr": "Schreib den Satz mit einem Modalverb statt des Adverbs. vielleicht → kann/könnte, vermutlich → dürfte, bestimmt → muss.",
   "commas": true,
   "source": {
    "chapter": 42,
    "exercise": "1b"
   },
   "items": [
    {
     "q": "Sie ist vielleicht noch beim Arzt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie könnte noch beim Arzt sein",
      "Sie kann noch beim Arzt sein",
      "Sie mag noch beim Arzt sein"
     ]
    },
    {
     "q": "Die Reparatur dauert vermutlich zwei Stunden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Reparatur dürfte zwei Stunden dauern"
     ]
    },
    {
     "q": "Die Brille liegt bestimmt im Auto.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Brille muss im Auto liegen"
     ]
    },
    {
     "q": "Pass auf! Du verbrennst dich vielleicht an der Kanne.",
     "pre": "Pass auf!",
     "end": ".",
     "ok": [
      "Du könntest dich an der Kanne verbrennen",
      "Du kannst dich an der Kanne verbrennen"
     ]
    }
   ]
  },
  {
   "id": "ga42-u2",
   "type": "type",
   "title": "Prognosen für Bus und Bahn",
   "instr": "Ein Bericht über den Nahverkehr der Zukunft. Ersetze die Wahrscheinlichkeitsangabe durch ein Modalverb: sehr wahrscheinlich → müsste, wahrscheinlich oder vermutlich → dürfte, vielleicht → kann/könnte. Ergänze den Satz.",
   "commas": true,
   "source": {
    "chapter": 42,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Bis zum Ende des Jahrzehnts nutzen vermutlich immer mehr Menschen Bus und Bahn.",
     "pre": "Bis zum Ende des Jahrzehnts",
     "end": ".",
     "ok": [
      "dürften immer mehr Menschen Bus und Bahn nutzen"
     ]
    },
    {
     "q": "Die Ticketpreise bleiben wahrscheinlich stabil.",
     "pre": "Die Ticketpreise",
     "end": ".",
     "ok": [
      "dürften stabil bleiben"
     ]
    },
    {
     "q": "Kleinere Gemeinden haben vielleicht Schwierigkeiten, genug Personal für die Busse zu finden.",
     "pre": "Kleinere Gemeinden",
     "end": ".",
     "ok": [
      "könnten Schwierigkeiten haben, genug Personal für die Busse zu finden",
      "können Schwierigkeiten haben, genug Personal für die Busse zu finden"
     ]
    },
    {
     "q": "Der Anteil der Elektrobusse wird wahrscheinlich deutlich zunehmen.",
     "pre": "Der Anteil der Elektrobusse",
     "end": ".",
     "ok": [
      "dürfte deutlich zunehmen"
     ]
    },
    {
     "q": "Laut den Verkehrsplanern sinkt die Zahl der Staus in der Innenstadt bis 2030 sehr wahrscheinlich.",
     "pre": "Laut den Verkehrsplanern",
     "end": ".",
     "ok": [
      "müsste die Zahl der Staus in der Innenstadt bis 2030 sinken",
      "müsste bis 2030 die Zahl der Staus in der Innenstadt sinken"
     ]
    },
    {
     "q": "Pendler auf dem Land brauchen wahrscheinlich weiterhin ein Auto.",
     "pre": "Pendler auf dem Land",
     "end": ".",
     "ok": [
      "dürften weiterhin ein Auto brauchen"
     ]
    }
   ]
  },
  {
   "id": "ga42-u3",
   "type": "type",
   "title": "Ganz sicher oder nur möglich?",
   "instr": "Wie sicher ist sich die Person? Schreib die Vermutung (den letzten Teil) als Satz mit kann oder muss.",
   "commas": true,
   "source": {
    "chapter": 42,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Der Hund bellt wie verrückt. Ich bin mir sicher: Da steht jemand vor der Tür.",
     "pre": "",
     "end": ".",
     "ok": [
      "Da muss jemand vor der Tür stehen",
      "Jemand muss vor der Tür stehen",
      "Es muss jemand vor der Tür stehen"
     ]
    },
    {
     "q": "Ganz sicher bin ich mir nicht, aber ich glaube, dass das Konzert bis Mitternacht dauert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Konzert kann bis Mitternacht dauern"
     ]
    },
    {
     "q": "Bei Lisa geht niemand ans Telefon. Sie ist bestimmt schon beim Training.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie muss schon beim Training sein"
     ]
    },
    {
     "q": "Es ist möglich, dass die Batterie leer ist.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Batterie kann leer sein"
     ]
    },
    {
     "q": "Im ganzen Haus ist es dunkel. Ich bin sicher, die Sicherung ist herausgesprungen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Sicherung muss herausgesprungen sein"
     ]
    },
    {
     "q": "Die Baustelle bleibt möglicherweise bis zum Sommer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Baustelle kann bis zum Sommer bleiben"
     ]
    }
   ]
  },
  {
   "id": "ga42-u4",
   "type": "select",
   "title": "müssen: Notwendigkeit oder Vermutung?",
   "instr": "Lies beide Sätze. Welche Bedeutung hat müssen hier?",
   "source": {
    "chapter": 42,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Das muss der Postbote sein. Ich habe gerade die Klingel gehört.",
     "options": [
      "Notwendigkeit",
      "Vermutung"
     ],
     "ok": [
      "Vermutung"
     ]
    },
    {
     "q": "Du musst sofort zurückrufen. Der Kunde wartet auf deine Antwort.",
     "options": [
      "Notwendigkeit",
      "Vermutung"
     ],
     "ok": [
      "Notwendigkeit"
     ]
    },
    {
     "q": "Wenn ich jeden Tag zwei Stunden pendeln müsste, würde ich umziehen.",
     "options": [
      "Notwendigkeit",
      "Vermutung"
     ],
     "ok": [
      "Notwendigkeit"
     ]
    },
    {
     "q": "Er müsste jetzt schon in Rom sein. Sein Flug ist vor drei Stunden gestartet.",
     "options": [
      "Notwendigkeit",
      "Vermutung"
     ],
     "ok": [
      "Vermutung"
     ]
    },
    {
     "q": "Die Unterlagen müssen spätestens am Freitag beim Amt sein, sonst verfällt der Antrag.",
     "options": [
      "Notwendigkeit",
      "Vermutung"
     ],
     "ok": [
      "Notwendigkeit"
     ]
    },
    {
     "q": "Draußen muss es sehr stürmisch sein. Die Bäume biegen sich.",
     "options": [
      "Notwendigkeit",
      "Vermutung"
     ],
     "ok": [
      "Vermutung"
     ]
    }
   ]
  },
  {
   "id": "ga42-u5",
   "type": "select",
   "title": "können: Fähigkeit oder Vermutung?",
   "instr": "Lies beide Sätze. Bezeichnet können eine Fähigkeit oder Möglichkeit (Grundbedeutung) oder eine Vermutung?",
   "source": {
    "chapter": 42,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Sie kann uns morgen zum Flughafen fahren. Sie hat jetzt einen Führerschein.",
     "options": [
      "Fähigkeit / Möglichkeit",
      "Vermutung"
     ],
     "ok": [
      "Fähigkeit / Möglichkeit"
     ]
    },
    {
     "q": "Sie kann schon zu Hause sein. In ihrer Wohnung brennt Licht.",
     "options": [
      "Fähigkeit / Möglichkeit",
      "Vermutung"
     ],
     "ok": [
      "Vermutung"
     ]
    },
    {
     "q": "Er könnte gerade in einer Besprechung sein. Er geht nicht ans Telefon.",
     "options": [
      "Fähigkeit / Möglichkeit",
      "Vermutung"
     ],
     "ok": [
      "Vermutung"
     ]
    },
    {
     "q": "Sie könnte das Regal selbst aufbauen, aber ihr fehlt das Werkzeug.",
     "options": [
      "Fähigkeit / Möglichkeit",
      "Vermutung"
     ],
     "ok": [
      "Fähigkeit / Möglichkeit"
     ]
    },
    {
     "q": "Wenn sie mehr üben würde, könnte sie im Orchester mitspielen. Sie hat großes Talent.",
     "options": [
      "Fähigkeit / Möglichkeit",
      "Vermutung"
     ],
     "ok": [
      "Fähigkeit / Möglichkeit"
     ]
    },
    {
     "q": "Sie könnte Musikerin sein. Schau mal, wie vorsichtig sie den Geigenkasten trägt.",
     "options": [
      "Fähigkeit / Möglichkeit",
      "Vermutung"
     ],
     "ok": [
      "Vermutung"
     ]
    }
   ]
  },
  {
   "id": "ga42-u6",
   "type": "type",
   "title": "Künstliche Intelligenz im Beruf: Einschätzungen",
   "instr": "Mach aus jeder Aussage eine Vermutung – entweder mit dürfte oder mit könnte. Wo jemand etwas erwartet (davon ausgehen, annehmen, damit rechnen), nimm dürfte; wo nur eine Möglichkeit genannt wird, nimm könnte. Beginne wie in Klammern.",
   "commas": true,
   "source": {
    "chapter": 42,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Fachleute gehen davon aus, dass künstliche Intelligenz in den nächsten Jahren viele Büroabläufe verändert. (Künstliche Intelligenz …)",
     "pre": "",
     "end": ".",
     "ok": [
      "Künstliche Intelligenz dürfte in den nächsten Jahren viele Büroabläufe verändern",
      "Künstliche Intelligenz dürfte viele Büroabläufe in den nächsten Jahren verändern"
     ]
    },
    {
     "q": "Denkbar ist, dass Computerprogramme bald auch Verträge prüfen. (Bald …)",
     "pre": "",
     "end": ".",
     "ok": [
      "Bald könnten Computerprogramme auch Verträge prüfen",
      "Bald könnten auch Computerprogramme Verträge prüfen"
     ]
    },
    {
     "q": "Viele Beobachter nehmen an, dass man diese Entwicklung kaum noch bremsen kann. (Diese Entwicklung …)",
     "pre": "",
     "end": ".",
     "ok": [
      "Diese Entwicklung dürfte kaum noch zu bremsen sein",
      "Diese Entwicklung dürfte sich kaum noch bremsen lassen",
      "Diese Entwicklung dürfte kaum noch gebremst werden können",
      "Diese Entwicklung dürfte man kaum noch bremsen können"
     ]
    },
    {
     "q": "Man rechnet damit, dass durch die Automatisierung einige Berufe verschwinden. (Durch die Automatisierung …)",
     "pre": "",
     "end": ".",
     "ok": [
      "Durch die Automatisierung dürften einige Berufe verschwinden"
     ]
    },
    {
     "q": "Möglicherweise hat die neue Technik auch große Folgen für die Ausbildung junger Menschen. (Die neue Technik …)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die neue Technik könnte auch große Folgen für die Ausbildung junger Menschen haben",
      "Die neue Technik könnte auch für die Ausbildung junger Menschen große Folgen haben"
     ]
    },
    {
     "q": "Es besteht die Möglichkeit, die Risiken durch strenge Gesetze zu begrenzen. (Passiv: Die Risiken …)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Risiken könnten durch strenge Gesetze begrenzt werden"
     ]
    },
    {
     "q": "Einige Fachleute halten es für denkbar, dass Firmen bestimmte Aufgaben komplett an Maschinen abgeben. (Passiv: Bestimmte Aufgaben …)",
     "pre": "",
     "end": ".",
     "ok": [
      "Bestimmte Aufgaben könnten komplett an Maschinen abgegeben werden",
      "Bestimmte Aufgaben könnten von Firmen komplett an Maschinen abgegeben werden"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprechen: Wie sicher bist du?",
  "intro": "Lies die Situation und das Stichwort. Formuliere die Vermutung mit dem passenden Modalverb.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wo ist Amara? (bestimmt: in der Bibliothek)"
     ],
     [
      "e",
      "",
      "muss"
     ]
    ],
    "say": "Sie {v:muss} in der Bibliothek {t:sein}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wann kommt der Zug? (sehr wahrscheinlich: gleich)"
     ],
     [
      "e",
      "",
      "müsste"
     ]
    ],
    "say": "Er {v:müsste} gleich {t:kommen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wie teuer ist die Wohnung? (vermutlich: sehr teuer)"
     ],
     [
      "e",
      "",
      "dürfte"
     ]
    ],
    "say": "Sie {v:dürfte} sehr teuer {t:sein}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Warum antwortet Kato nicht? (vielleicht: schlafen)"
     ],
     [
      "e",
      "",
      "könnte"
     ]
    ],
    "say": "Er {v:könnte} {t:schlafen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Alle haben nasse Jacken. (sicher: es regnet)"
     ],
     [
      "e",
      "",
      "muss"
     ]
    ],
    "say": "Es {v:muss} {t:regnen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Der Laptop startet nicht. (möglicherweise: Akku leer)"
     ],
     [
      "e",
      "",
      "kann"
     ]
    ],
    "say": "Der Akku {v:kann} leer {t:sein}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wird das Spiel spannend? (wahrscheinlich ja)"
     ],
     [
      "e",
      "",
      "dürfte"
     ]
    ],
    "say": "Das Spiel {v:dürfte} spannend {t:werden}."
   }
  ]
 },
 "source": {
  "chapter": 42,
  "partners": []
 },
 "exercisePaging": true
});
