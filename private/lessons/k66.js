/* Kapitel 66 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 66,
 "level": "B1",
 "group": "Verben genauer",
 "title": "lassen: nicht mitnehmen, erlauben, machen lassen",
 "kicker": "Ich lasse mein Fahrrad reparieren.",
 "intro": "Das Verb <b>lassen</b> hat drei wichtige Bedeutungen: Man nimmt etwas <b>nicht mit</b>, man <b>erlaubt</b> etwas – oder man macht etwas <b>nicht selbst</b>, sondern ein anderer macht es. Im Perfekt musst du gut aufpassen: <b>gelassen</b> oder <b>lassen</b>?",
 "hero": "Ich {v:lasse} mein Fahrrad {t:reparieren}.",
 "lemmas": {
  "lasse": "lassen",
  "lässt": "lassen",
  "lasst": "lassen",
  "lass": "lassen",
  "Lass": "lassen",
  "ließ": "lassen",
  "ließen": "lassen",
  "gelassen": "lassen"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Drei Bedeutungen von lassen",
   "min": "13rem",
   "items": [
    {
     "t": "nicht mitnehmen",
     "k": "n",
     "icon": "package",
     "s": "lassen + Sache + Ort",
     "p": "Etwas bleibt an einem Ort. Du nimmst es <b>nicht mit</b>.",
     "ex": "Ich {v:lasse} meinen Rucksack im Auto."
    },
    {
     "t": "(nicht) erlauben",
     "k": "ok",
     "icon": "circle-check",
     "s": "lassen + Person + Infinitiv",
     "p": "Du erlaubst einer Person etwas – oder du erlaubst es <b>nicht</b>.",
     "ex": "Wir {v:lassen} die Kinder heute lange {t:aufbleiben}."
    },
    {
     "t": "nicht selbst machen",
     "k": "ac",
     "icon": "wrench",
     "s": "lassen + Sache + Infinitiv",
     "p": "Du machst es <b>nicht selbst</b>. Ein anderer (oft ein Profi) macht es für dich.",
     "ex": "Amara {v:lässt} ihre Brille beim Optiker {t:reparieren}."
    }
   ],
   "foot": "Bei <b>erlauben</b> und <b>nicht selbst machen</b> steht ein zweites Verb im Infinitiv am Satzende – ohne <b>zu</b>. Bei <b>nicht mitnehmen</b> gibt es keinen Infinitiv, nur einen Ort."
  },
  {
   "type": "conj",
   "title": "Die Formen von lassen",
   "intro": "Wie bei <b>fahren</b> und <b>schlafen</b>: <b>a → ä</b> in der 2. und 3. Person Singular (du lässt, sie lässt).",
   "verbs": {
    "Präsens": {
     "f": [
      "lasse",
      "l{e:ä}sst",
      "l{e:ä}sst",
      "lassen",
      "lasst",
      "lassen"
     ],
     "n": "Achtung: du lässt (nicht: du lässst). Imperativ: Lass! – Lasst! – Lassen Sie!"
    },
    "Präteritum": {
     "f": [
      "l{e:ie}ß",
      "l{e:ie}ßt",
      "l{e:ie}ß",
      "l{e:ie}ßen",
      "l{e:ie}ßt",
      "l{e:ie}ßen"
     ],
     "n": "Unregelmäßig: lassen – ließ – hat gelassen."
    }
   }
  },
  {
   "type": "slots",
   "title": "So steht lassen im Satz",
   "rows": [
    [
     [
      "Ich",
      "n",
      "Position 1"
     ],
     [
      "lasse",
      "v",
      "Position 2"
     ],
     [
      "den Schirm",
      "a",
      "Sache"
     ],
     [
      "im Büro",
      "x",
      "Ort"
     ]
    ],
    [
     [
      "Jonas",
      "n",
      "Position 1"
     ],
     [
      "lässt",
      "v",
      "Position 2"
     ],
     [
      "seine Schwester",
      "a",
      "Person (Akk.)"
     ],
     [
      "mitspielen",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Wir",
      "n",
      "Position 1"
     ],
     [
      "müssen",
      "v",
      "Position 2"
     ],
     [
      "das Dach",
      "a",
      "Sache"
     ],
     [
      "reparieren lassen",
      "vt",
      "Ende"
     ]
    ]
   ],
   "note": "lassen steht auf <b>Position 2</b>, der zweite Infinitiv am <b>Ende</b> – wie bei einem Modalverb. Gibt es noch ein Modalverb, stehen am Ende zwei Infinitive: <b>reparieren lassen</b>."
  },
  {
   "type": "grid",
   "title": "Perfekt: gelassen oder lassen?",
   "head": [
    "Bedeutung",
    "Präsens",
    "Perfekt"
   ],
   "rows": [
    [
     "nicht mitnehmen",
     "Kato {v:lässt} sein Handy zu Hause.",
     "Kato {v:hat} sein Handy zu Hause {t:gelassen}."
    ],
    [
     "(nicht) erlauben",
     "Ich {v:lasse} meinen Bruder nicht {t:fahren}.",
     "Ich {v:habe} meinen Bruder nicht {t:fahren lassen}."
    ],
    [
     "nicht selbst machen",
     "Lena {v:lässt} ihr Kleid {t:kürzen}.",
     "Lena {v:hat} ihr Kleid {t:kürzen lassen}."
    ]
   ],
   "hl": [
    1,
    2
   ],
   "foot": "Ohne Infinitiv: <b>hat … gelassen</b>. Mit Infinitiv: <b>hat … + Infinitiv + lassen</b>. Dann stehen zwei Infinitive am Ende und es gibt <b>kein ge-</b>."
  },
  {
   "type": "note",
   "title": "Achtung im Perfekt",
   "text": "Steht ein Infinitiv dabei, heißt es nicht gelassen: Ich {v:habe} mir die Nägel {t:machen lassen}. Falsch: Ich habe mir die Nägel machen gelassen. Nur ohne Infinitiv sagst du {t:gelassen}: Ich {v:habe} die Nagelschere im Bad {t:gelassen}."
  },
  {
   "type": "grid",
   "title": "erlauben oder lassen? Achte auf den Kasus!",
   "head": [
    "Verb",
    "Beispiel",
    "Person"
   ],
   "rows": [
    [
     "erlauben + zu",
     "Ich {v:erlaube} {d:meinem Sohn}, am Computer {t:zu spielen}.",
     "Dativ"
    ],
    [
     "lassen (ohne zu)",
     "Ich {v:lasse} {a:meinen Sohn} am Computer {t:spielen}.",
     "Akkusativ"
    ]
   ],
   "foot": "Nach <b>erlauben</b> steht die Person im Dativ (wem?), nach <b>lassen</b> im Akkusativ (wen?): {d:Ihrem Kind} → {a:Ihr Kind}, {d:meinen Gästen} → {a:meine Gäste}."
  },
  {
   "type": "cards",
   "title": "lassen mit sich",
   "min": "14rem",
   "items": [
    {
     "t": "sich (Akkusativ)",
     "k": "a",
     "icon": "stethoscope",
     "p": "Etwas passiert mit <b>mir selbst</b>, ein anderer macht es.",
     "ex": "Ich {v:lasse} {a:mich} beim Arzt {t:impfen}."
    },
    {
     "t": "sich (Dativ) + Sache",
     "k": "d",
     "icon": "scissors",
     "p": "Ein anderer macht etwas <b>für mich</b> – an meinem Körper oder für mich persönlich.",
     "ex": "Wanjiru {v:lässt} {d:sich} die Haare {t:flechten}."
    }
   ],
   "foot": "Mit Akkusativ: mich, dich, sich, uns, euch, sich. Mit Dativ: mir, dir, sich, uns, euch, sich."
  },
  {
   "type": "cards",
   "title": "Noch zwei feste Ausdrücke",
   "min": "13rem",
   "items": [
    {
     "t": "aufhören",
     "k": "b",
     "icon": "hand",
     "p": "Mit <b>Lass das!</b> sagst du: Hör auf damit!",
     "ex": "{v:Lass} das! Das tut weh!"
    },
    {
     "t": "in Ruhe lassen",
     "k": "f",
     "icon": "moon",
     "p": "Niemand soll dich stören.",
     "ex": "{v:Lass} mich bitte in Ruhe!"
    }
   ]
  },
  {
   "type": "note",
   "title": "Häufige Frage: Was bedeutet lassen?",
   "text": "Frag dich: Gibt es einen zweiten Infinitiv? Nein → Etwas bleibt irgendwo (nicht mitnehmen). Ja → Erlaube ich es einer Person (erlauben)? Oder macht ein anderer die Arbeit für mich (nicht selbst machen)?"
  },
  {
   "type": "merk",
   "text": "{v:lassen} + {t:Infinitiv} ohne zu. Im Perfekt mit Infinitiv: {v:hat} … {t:waschen lassen}, nicht gewaschen gelassen."
  }
 ],
 "examples": [
  "Kannst du die Einkäufe kurz im Flur {t:lassen}?",
  "Wir {v:lassen} unsere Fenster einmal im Jahr {t:putzen}.",
  "Meine Eltern {v:lassen} mich am Samstag bis Mitternacht {t:ausgehen}.",
  "Kofi {v:lässt} sich vom Nachbarn den Weg {t:erklären}.",
  "Ich {v:habe} meinen Ausweis im Hotel {t:gelassen}.",
  "Habt ihr die Torte beim Bäcker {t:backen lassen}?",
  "Du {v:musst} dich vor der Reise noch {t:impfen lassen}.",
  "{v:Lass} den Hund bitte nicht auf das Sofa!"
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "choice",
   "title": "Was bedeutet lassen hier?",
   "instr": "Lies den Satz. Was bedeutet lassen hier? Etwas bleibt an einem Ort (nicht mitnehmen), Erlaubnis ((nicht) erlauben) oder ein anderer macht es (nicht selbst machen)?",
   "source": {
    "chapter": 66,
    "exercise": "4"
   },
   "items": [
    "Ich lasse den Regenschirm im Flur. → ((bleibt an einem Ort|Erlaubnis|ein anderer macht es))",
    "Wir lassen unsere Küche neu streichen. → ((ein anderer macht es|bleibt an einem Ort|Erlaubnis))",
    "Die Lehrerin lässt uns heute früher gehen. → ((Erlaubnis|bleibt an einem Ort|ein anderer macht es))",
    "Darf ich meine Jacke hier an der Garderobe lassen? → ((bleibt an einem Ort|ein anderer macht es|Erlaubnis))",
    "Du solltest dein Handy reparieren lassen. → ((ein anderer macht es|Erlaubnis|bleibt an einem Ort))",
    "Die Eltern haben die Kinder bis Mitternacht aufbleiben lassen. → ((Erlaubnis|ein anderer macht es|bleibt an einem Ort))"
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Das brauchst du nicht",
   "instr": "Antworte mit lassen. Benutze die Wörter in Klammern.",
   "source": {
    "chapter": 66,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Brauche ich im Restaurant eine Jacke? (die Jacke · im Hotel)",
     "pre": "Nein, du kannst",
     "end": ".",
     "ok": [
      "die Jacke im Hotel lassen",
      "deine Jacke im Hotel lassen"
     ]
    },
    {
     "q": "Muss ich am Wochenende den Laptop mitnehmen? (der Laptop · im Büro)",
     "pre": "Nein, du kannst",
     "end": ".",
     "ok": [
      "den Laptop im Büro lassen",
      "deinen Laptop im Büro lassen"
     ]
    },
    {
     "q": "Soll ich das Fahrrad zum Bahnhof mitbringen? (das Fahrrad · im Keller)",
     "pre": "Nein, du kannst",
     "end": ".",
     "ok": [
      "das Fahrrad im Keller lassen",
      "dein Fahrrad im Keller lassen"
     ]
    },
    {
     "q": "Nehme ich die Autoschlüssel mit? (die Schlüssel · am Haken)",
     "pre": "Nein, du kannst",
     "end": ".",
     "ok": [
      "die Schlüssel am Haken lassen",
      "die Autoschlüssel am Haken lassen",
      "deine Schlüssel am Haken lassen",
      "deine Autoschlüssel am Haken lassen"
     ]
    },
    {
     "q": "Kann ich den Kinderwagen mit in den Laden nehmen? (der Kinderwagen · vor dem Laden)",
     "pre": "Nein, du kannst",
     "end": ".",
     "ok": [
      "den Kinderwagen vor dem Laden lassen",
      "deinen Kinderwagen vor dem Laden lassen"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Erlauben Sie das?",
   "instr": "Frag mit lassen statt mit erlauben. Achtung: Nach lassen steht die Person im Akkusativ.",
   "source": {
    "chapter": 66,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Erlauben Sie Ihrem Neffen, Ihr Auto zu fahren?",
     "pre": "",
     "end": "?",
     "ok": [
      "Lassen Sie Ihren Neffen Ihr Auto fahren"
     ]
    },
    {
     "q": "Erlauben Sie Ihrer Katze, auf den Küchentisch zu springen?",
     "pre": "",
     "end": "?",
     "ok": [
      "Lassen Sie Ihre Katze auf den Küchentisch springen"
     ]
    },
    {
     "q": "Erlauben Sie Ihren Schülern, im Unterricht zu essen?",
     "pre": "",
     "end": "?",
     "ok": [
      "Lassen Sie Ihre Schüler im Unterricht essen"
     ]
    },
    {
     "q": "Erlauben Sie Ihrem Mann, am Sonntag lange zu schlafen?",
     "pre": "",
     "end": "?",
     "ok": [
      "Lassen Sie Ihren Mann am Sonntag lange schlafen"
     ]
    },
    {
     "q": "Erlauben Sie Ihrem Kind, allein mit dem Bus zu fahren?",
     "pre": "",
     "end": "?",
     "ok": [
      "Lassen Sie Ihr Kind allein mit dem Bus fahren",
      "Lassen Sie Ihr Kind mit dem Bus allein fahren"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Ein Star macht nichts selbst",
   "instr": "Der Popstar Rico hat für alles Personal. Antworte mit er und lassen. Das Objekt bleibt ein Nomen (kein Pronomen).",
   "source": {
    "chapter": 66,
    "exercise": "3a"
   },
   "items": [
    {
     "q": "Bucht Rico seine Flüge selbst?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "er lässt seine Flüge buchen"
     ]
    },
    {
     "q": "Beantwortet Rico seine Fanpost selbst?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "er lässt seine Fanpost beantworten"
     ]
    },
    {
     "q": "Trägt Rico seinen Koffer selbst?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "er lässt seinen Koffer tragen"
     ]
    },
    {
     "q": "Räumt Rico sein Hotelzimmer selbst auf?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "er lässt sein Hotelzimmer aufräumen"
     ]
    },
    {
     "q": "Lädt Rico seine Gäste selbst ein?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "er lässt seine Gäste einladen"
     ]
    }
   ]
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Rico gestern",
   "instr": "Was hat Rico gestern machen lassen? Schreib die Sätze aus der Übung davor im Perfekt.",
   "source": {
    "chapter": 66,
    "exercise": "3b"
   },
   "items": [
    {
     "q": "Er lässt seine Flüge buchen.",
     "pre": "Er hat",
     "end": ".",
     "ok": [
      "seine Flüge buchen lassen"
     ]
    },
    {
     "q": "Er lässt seine Fanpost beantworten.",
     "pre": "Er hat",
     "end": ".",
     "ok": [
      "seine Fanpost beantworten lassen"
     ]
    },
    {
     "q": "Er lässt seinen Koffer tragen.",
     "pre": "Er hat",
     "end": ".",
     "ok": [
      "seinen Koffer tragen lassen"
     ]
    },
    {
     "q": "Er lässt sein Hotelzimmer aufräumen.",
     "pre": "Er hat",
     "end": ".",
     "ok": [
      "sein Hotelzimmer aufräumen lassen"
     ]
    },
    {
     "q": "Er lässt seine Gäste einladen.",
     "pre": "Er hat",
     "end": ".",
     "ok": [
      "seine Gäste einladen lassen"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "order",
   "title": "Sätze mit lassen bauen",
   "instr": "Bau den Satz. lassen oder das Hilfsverb steht auf Position 2, die Infinitive am Ende.",
   "source": {
    "chapter": 66,
    "exercise": "3b"
   },
   "items": [
    {
     "tiles": [
      "Heute",
      "lässt",
      "Kofi",
      "sein Fahrrad",
      "reparieren"
     ],
     "end": ".",
     "ok": [
      "Heute lässt Kofi sein Fahrrad reparieren"
     ]
    },
    {
     "tiles": [
      "Wir",
      "müssen",
      "das Dach",
      "decken",
      "lassen"
     ],
     "end": ".",
     "ok": [
      "Wir müssen das Dach decken lassen"
     ]
    },
    {
     "tiles": [
      "Ich",
      "habe",
      "mir",
      "die Haare",
      "färben",
      "lassen"
     ],
     "end": ".",
     "ok": [
      "Ich habe mir die Haare färben lassen"
     ]
    },
    {
     "tiles": [
      "Hast",
      "du",
      "die Kinder",
      "allein",
      "spielen",
      "lassen"
     ],
     "end": "?",
     "ok": [
      "Hast du die Kinder allein spielen lassen"
     ]
    },
    {
     "tiles": [
      "Leni",
      "hat",
      "ihre Brille",
      "im Zug",
      "gelassen"
     ],
     "end": ".",
     "ok": [
      "Leni hat ihre Brille im Zug gelassen",
      "Leni hat im Zug ihre Brille gelassen"
     ]
    },
    {
     "tiles": [
      "Lass",
      "mich",
      "doch",
      "mal",
      "ausreden"
     ],
     "end": "!",
     "ok": [
      "Lass mich doch mal ausreden"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Was passt?",
   "instr": "Ergänze die Wörter aus dem Wortkasten in der passenden Form: Konjugiere lassen, wenn nötig. Manchmal stehen die zwei Wörter an verschiedenen Stellen im Satz (zwei Lücken). Wortkasten: reparieren lassen · lassen · entscheiden lassen · backen lassen · helfen lassen · kürzen lassen",
   "source": {
    "chapter": 66,
    "exercise": "5"
   },
   "items": [
    "Deine Kaffeemaschine tropft schon wieder. Du solltest sie endlich [[reparieren lassen]].",
    "Mila, [[lass]] den Hund bitte nicht allein im Garten! Er bellt sonst die ganze Zeit.",
    "Dein Bruder ist doch schon 17. Warum [[lässt]] du ihn nicht selbst [[entscheiden]]?",
    "Zur Hochzeit kommen 120 Gäste. Am besten [[lassen]] wir die Torte beim Konditor [[backen]].",
    "Sie denkt, sie schafft alles allein. Sie [[lässt]] sich von niemandem [[helfen]].",
    "Die neue Hose ist dir viel zu lang. Du könntest sie beim Schneider [[kürzen lassen]]."
   ],
   "perGap": true
  },
  {
   "id": "u8",
   "type": "choice",
   "title": "Noch einmal: Welche Bedeutung?",
   "instr": "Wähle noch einmal die Bedeutung: Etwas bleibt an einem Ort, Erlaubnis oder ein anderer macht es?",
   "source": {
    "chapter": 66,
    "exercise": "6a"
   },
   "items": [
    "Ich lasse meinen Schal im Auto. → ((bleibt an einem Ort|Erlaubnis|ein anderer macht es))",
    "Ich lasse meinen Sohn am Wochenende Videospiele spielen. → ((Erlaubnis|bleibt an einem Ort|ein anderer macht es))",
    "Ich lasse meine Zähne beim Zahnarzt kontrollieren. → ((ein anderer macht es|Erlaubnis|bleibt an einem Ort))",
    "Ich lasse die Einkaufstüten im Kofferraum. → ((bleibt an einem Ort|ein anderer macht es|Erlaubnis))",
    "Ich lasse meinen Computer von einem Fachmann reinigen. → ((ein anderer macht es|bleibt an einem Ort|Erlaubnis))",
    "Ich lasse meine Schwester mein neues Kleid tragen. → ((Erlaubnis|ein anderer macht es|bleibt an einem Ort))",
    "Ich lasse die alten Kinderbücher bei meinen Eltern. → ((bleibt an einem Ort|Erlaubnis|ein anderer macht es))"
   ],
   "perGap": true
  },
  {
   "id": "u9",
   "type": "type",
   "title": "Gelassen oder lassen?",
   "instr": "Schreib die Sätze aus der Übung davor im Perfekt. Achtung: Mit Infinitiv heißt es lassen, ohne Infinitiv gelassen.",
   "source": {
    "chapter": 66,
    "exercise": "6b"
   },
   "items": [
    {
     "q": "Ich lasse meinen Schal im Auto.",
     "pre": "Ich habe",
     "end": ".",
     "ok": [
      "meinen Schal im Auto gelassen",
      "im Auto meinen Schal gelassen"
     ]
    },
    {
     "q": "Ich lasse meinen Sohn am Wochenende Videospiele spielen.",
     "pre": "Ich habe",
     "end": ".",
     "ok": [
      "meinen Sohn am Wochenende Videospiele spielen lassen",
      "am Wochenende meinen Sohn Videospiele spielen lassen"
     ]
    },
    {
     "q": "Ich lasse meine Zähne beim Zahnarzt kontrollieren.",
     "pre": "Ich habe",
     "end": ".",
     "ok": [
      "meine Zähne beim Zahnarzt kontrollieren lassen",
      "beim Zahnarzt meine Zähne kontrollieren lassen"
     ]
    },
    {
     "q": "Ich lasse die Einkaufstüten im Kofferraum.",
     "pre": "Ich habe",
     "end": ".",
     "ok": [
      "die Einkaufstüten im Kofferraum gelassen",
      "im Kofferraum die Einkaufstüten gelassen"
     ]
    },
    {
     "q": "Ich lasse meinen Computer von einem Fachmann reinigen.",
     "pre": "Ich habe",
     "end": ".",
     "ok": [
      "meinen Computer von einem Fachmann reinigen lassen",
      "von einem Fachmann meinen Computer reinigen lassen"
     ]
    },
    {
     "q": "Ich lasse meine Schwester mein neues Kleid tragen.",
     "pre": "Ich habe",
     "end": ".",
     "ok": [
      "meine Schwester mein neues Kleid tragen lassen"
     ]
    },
    {
     "q": "Ich lasse die alten Kinderbücher bei meinen Eltern.",
     "pre": "Ich habe",
     "end": ".",
     "ok": [
      "die alten Kinderbücher bei meinen Eltern gelassen",
      "bei meinen Eltern die alten Kinderbücher gelassen"
     ]
    }
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Ja, ich lasse …",
   "instr": "Antworte mit Ja und lassen. Benutze das Nomen, kein Pronomen. Achtung: dein → mein, Nominativ → Akkusativ.",
   "source": {
    "chapter": 66,
    "training": "lassen 1 (erlauben)"
   },
   "items": [
    {
     "q": "Darf dein Sohn bei Freunden übernachten?",
     "pre": "Ja, ich lasse",
     "end": ".",
     "ok": [
      "meinen Sohn bei Freunden übernachten"
     ]
    },
    {
     "q": "Darf deine Tochter mit dem Roller zur Schule fahren?",
     "pre": "Ja, ich lasse",
     "end": ".",
     "ok": [
      "meine Tochter mit dem Roller zur Schule fahren"
     ]
    },
    {
     "q": "Dürfen deine Kinder bis zehn Uhr aufbleiben?",
     "pre": "Ja, ich lasse",
     "end": ".",
     "ok": [
      "meine Kinder bis zehn Uhr aufbleiben",
      "meine Kinder bis 10 Uhr aufbleiben"
     ]
    },
    {
     "q": "Darf dein Papagei frei in der Wohnung fliegen?",
     "pre": "Ja, ich lasse",
     "end": ".",
     "ok": [
      "meinen Papagei frei in der Wohnung fliegen",
      "meinen Papagei in der Wohnung frei fliegen"
     ]
    },
    {
     "q": "Darf dein Praktikant das Firmenauto benutzen?",
     "pre": "Ja, ich lasse",
     "end": ".",
     "ok": [
      "meinen Praktikanten das Firmenauto benutzen"
     ]
    },
    {
     "q": "Darf deine Nichte dein Handy benutzen?",
     "pre": "Ja, ich lasse",
     "end": ".",
     "ok": [
      "meine Nichte mein Handy benutzen"
     ]
    },
    {
     "q": "Dürfen deine Kollegen im Homeoffice arbeiten?",
     "pre": "Ja, ich lasse",
     "end": ".",
     "ok": [
      "meine Kollegen im Homeoffice arbeiten"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Sprechtraining: Nein, sie lässt …",
   "instr": "Die Schauspielerin Nora macht fast nichts selbst. Antworte mit sie und lassen. Das Objekt bleibt ein Nomen (kein Pronomen).",
   "source": {
    "chapter": 66,
    "training": "lassen 2 (nicht selbst machen)"
   },
   "items": [
    {
     "q": "Wäscht Nora ihre Wäsche selbst?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "sie lässt ihre Wäsche waschen"
     ]
    },
    {
     "q": "Schminkt Nora sich selbst?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "sie lässt sich schminken"
     ]
    },
    {
     "q": "Fährt Nora selbst?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "sie lässt sich fahren"
     ]
    },
    {
     "q": "Kauft Nora ihr Gemüse selbst ein?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "sie lässt ihr Gemüse einkaufen"
     ]
    },
    {
     "q": "Gießt Nora ihre Blumen selbst?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "sie lässt ihre Blumen gießen"
     ]
    },
    {
     "q": "Färbt Nora ihre Haare selbst?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "sie lässt ihre Haare färben",
      "sie lässt sich die Haare färben"
     ]
    },
    {
     "q": "Näht Nora ihre Kleider selbst?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "sie lässt ihre Kleider nähen",
      "sie lässt sich ihre Kleider nähen"
     ]
    },
    {
     "q": "Bringt Nora ihren Hund selbst zum Tierarzt?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "sie lässt ihren Hund zum Tierarzt bringen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "lassen im Alltag",
  "intro": "Lies die Frage und antworte laut mit lassen. Dann deck die Lösung auf.",
  "altLabel": "Perfekt",
  "items": [
   {
    "cue": [
     [
      "x",
      "moon",
      "Darf dein Sohn bei Freunden übernachten?"
     ]
    ],
    "say": "Ja, ich {v:lasse} meinen Sohn bei Freunden {t:übernachten}.",
    "alt": "Ja, ich {v:habe} meinen Sohn bei Freunden {t:übernachten lassen}."
   },
   {
    "cue": [
     [
      "x",
      "bike",
      "Darf deine Tochter mit dem Roller zur Schule fahren?"
     ]
    ],
    "say": "Ja, ich {v:lasse} meine Tochter mit dem Roller zur Schule {t:fahren}.",
    "alt": "Ja, ich {v:habe} meine Tochter mit dem Roller zur Schule {t:fahren lassen}."
   },
   {
    "cue": [
     [
      "x",
      "clock",
      "Dürfen deine Kinder bis zehn Uhr aufbleiben?"
     ]
    ],
    "say": "Ja, ich {v:lasse} meine Kinder bis zehn Uhr {t:aufbleiben}.",
    "alt": "Ja, ich {v:habe} meine Kinder bis zehn Uhr {t:aufbleiben lassen}."
   },
   {
    "cue": [
     [
      "x",
      "bird",
      "Darf dein Papagei frei in der Wohnung fliegen?"
     ]
    ],
    "say": "Ja, ich {v:lasse} meinen Papagei frei in der Wohnung {t:fliegen}.",
    "alt": "Ja, ich {v:habe} meinen Papagei frei in der Wohnung {t:fliegen lassen}."
   },
   {
    "cue": [
     [
      "x",
      "car",
      "Darf dein Praktikant das Firmenauto benutzen?"
     ]
    ],
    "say": "Ja, ich {v:lasse} meinen Praktikanten das Firmenauto {t:benutzen}.",
    "alt": "Ja, ich {v:habe} meinen Praktikanten das Firmenauto {t:benutzen lassen}."
   },
   {
    "cue": [
     [
      "x",
      "smartphone",
      "Darf deine Nichte dein Handy benutzen?"
     ]
    ],
    "say": "Ja, ich {v:lasse} meine Nichte mein Handy {t:benutzen}.",
    "alt": "Ja, ich {v:habe} meine Nichte mein Handy {t:benutzen lassen}."
   },
   {
    "cue": [
     [
      "x",
      "laptop",
      "Dürfen deine Kollegen im Homeoffice arbeiten?"
     ]
    ],
    "say": "Ja, ich {v:lasse} meine Kollegen im Homeoffice {t:arbeiten}.",
    "alt": "Ja, ich {v:habe} meine Kollegen im Homeoffice {t:arbeiten lassen}."
   },
   {
    "cue": [
     [
      "x",
      "shirt",
      "Wäscht Nora ihre Wäsche selbst?"
     ]
    ],
    "say": "Nein, sie {v:lässt} ihre Wäsche {t:waschen}.",
    "alt": "Nein, sie {v:hat} ihre Wäsche {t:waschen lassen}."
   },
   {
    "cue": [
     [
      "x",
      "sparkles",
      "Schminkt Nora sich selbst?"
     ]
    ],
    "say": "Nein, sie {v:lässt} sich {t:schminken}.",
    "alt": "Nein, sie {v:hat} sich {t:schminken lassen}."
   },
   {
    "cue": [
     [
      "x",
      "car-front",
      "Fährt Nora selbst?"
     ]
    ],
    "say": "Nein, sie {v:lässt} sich {t:fahren}.",
    "alt": "Nein, sie {v:hat} sich {t:fahren lassen}."
   },
   {
    "cue": [
     [
      "x",
      "carrot",
      "Kauft Nora ihr Gemüse selbst ein?"
     ]
    ],
    "say": "Nein, sie {v:lässt} ihr Gemüse {t:einkaufen}.",
    "alt": "Nein, sie {v:hat} ihr Gemüse {t:einkaufen lassen}."
   },
   {
    "cue": [
     [
      "x",
      "flower",
      "Gießt Nora ihre Blumen selbst?"
     ]
    ],
    "say": "Nein, sie {v:lässt} ihre Blumen {t:gießen}.",
    "alt": "Nein, sie {v:hat} ihre Blumen {t:gießen lassen}."
   },
   {
    "cue": [
     [
      "x",
      "palette",
      "Färbt Nora ihre Haare selbst?"
     ]
    ],
    "say": "Nein, sie {v:lässt} ihre Haare {t:färben}.",
    "alt": "Nein, sie {v:hat} ihre Haare {t:färben lassen}."
   },
   {
    "cue": [
     [
      "x",
      "scissors",
      "Näht Nora ihre Kleider selbst?"
     ]
    ],
    "say": "Nein, sie {v:lässt} ihre Kleider {t:nähen}.",
    "alt": "Nein, sie {v:hat} ihre Kleider {t:nähen lassen}."
   },
   {
    "cue": [
     [
      "x",
      "dog",
      "Bringt Nora ihren Hund selbst zum Tierarzt?"
     ]
    ],
    "say": "Nein, sie {v:lässt} ihren Hund zum Tierarzt {t:bringen}.",
    "alt": "Nein, sie {v:hat} ihren Hund zum Tierarzt {t:bringen lassen}."
   }
  ]
 },
 "source": {
  "chapter": 66,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room(false) + `<rect x="40" y="70" width="190" height="34" rx="6" fill="var(--ink)"/><text x="135" y="94" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="var(--sun)">FAHRRAD-SERVICE</text>
<g stroke="var(--metal)" stroke-width="5" stroke-linecap="round"><path d="M60 140h130M80 140v30M170 140v30"/></g>` + K.bike(330, 300) +
    K.shadow(140) + K.person({ x: 140, shirt: 'var(--akk)', skin: 1, hair: 'curly', armR: 'chest', face: 'smile' }) +
    K.shadow(440) + K.person({ x: 440, shirt: 'var(--pants)', apron: 'var(--nom)', skin: 4, hair: 'short', hc: 'var(--hair3)', armL: 'front',
      extra: '<path d="M-60 -98l-18 -18M-78 -116l-6 4l8 10l6-4" stroke="var(--metal)" stroke-width="5" stroke-linecap="round" fill="none"/>' }) +
    K.bubble(150, 92, 'Ich *lasse* es *reparieren*.', { tail: 'c' }),
    'In der Fahrradwerkstatt: Ein Mechaniker repariert ein Fahrrad. Der Kunde lässt es reparieren.') }));
