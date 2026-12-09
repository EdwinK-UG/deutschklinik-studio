/* Kapitel 12 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 12,
 "level": "A1",
 "group": "Fragen stellen, Sätze bauen",
 "title": "Das Verb auf Position 2",
 "kicker": "Heute gehen wir ins Kino.",
 "intro": "Im Aussagesatz und in der W-Frage steht das konjugierte Verb <b>immer auf Position 2</b>. Auf Position 1 steht das Subjekt, ein Fragewort, eine Zeit oder ein anderer Satzteil – dann steht das <b>Subjekt direkt nach dem Verb</b>. Nur in der Ja/Nein-Frage und im Imperativ steht das Verb ganz vorn.",
 "hero": "{e:Heute} {v:gehen} wir ins Kino.",
 "lemmas": {
  "gehen": "gehen",
  "besuche": "besuchen",
  "trinkt": "trinken",
  "kenne": "kennen",
  "beginnt": "beginnen",
  "habe": "haben",
  "koche": "kochen",
  "kochen": "kochen",
  "spielt": "spielen",
  "Spielt": "spielen",
  "Spiel": "spielen",
  "Spielen": "spielen",
  "arbeite": "arbeiten",
  "fährt": "fahren",
  "Fährt": "fahren",
  "bleibt": "bleiben",
  "trainiert": "trainieren",
  "Trink": "trinken",
  "Nehmen": "nehmen",
  "Möchtest": "mögen",
  "lernt": "lernen",
  "frühstücken": "frühstücken",
  "wohnt": "wohnen"
 },
 "understand": [
  {
   "type": "slots",
   "title": "Das Verb ist die Nummer 2",
   "rows": [
    [
     [
      "Ich",
      "n",
      "Position 1"
     ],
     [
      "koche",
      "v",
      "Position 2"
     ],
     [
      "heute",
      "x",
      ""
     ],
     [
      "Suppe",
      "x",
      ""
     ]
    ],
    [
     [
      "Meine Schwester und ich",
      "n",
      "Position 1"
     ],
     [
      "kochen",
      "v",
      "Position 2"
     ],
     [
      "heute",
      "x",
      ""
     ],
     [
      "Suppe",
      "x",
      ""
     ]
    ],
    [
     [
      "Heute",
      "q",
      "Position 1"
     ],
     [
      "koche",
      "v",
      "Position 2"
     ],
     [
      "ich",
      "n",
      "Subjekt"
     ],
     [
      "Suppe",
      "x",
      ""
     ]
    ]
   ],
   "note": "Position 1 ist ein <b>Satzteil</b>, nicht ein einzelnes Wort: „Meine Schwester und ich“ ist zusammen Position 1. Egal wie lang Position 1 ist – danach kommt sofort das Verb."
  },
  {
   "type": "grid",
   "title": "Verb auf Position 2",
   "head": [
    "Satzart",
    "Position 1",
    "Position 2",
    "danach"
   ],
   "rows": [
    [
     "Aussagesatz",
     "Mein Bruder",
     "{v:spielt}",
     "am Samstag Handball."
    ],
    [
     "Aussagesatz (Inversion)",
     "Am Samstag",
     "{v:spielt}",
     "{n:mein Bruder} Handball."
    ],
    [
     "W-Frage",
     "Wann",
     "{v:spielt}",
     "{n:dein Bruder} Handball?"
    ],
    [
     "W-Frage",
     "Was",
     "{v:spielt}",
     "{n:er} am Samstag?"
    ]
   ],
   "foot": "In der W-Frage steht das <b>Fragewort auf Position 1</b>, das Verb auf Position 2 und das <b>Subjekt auf Position 3</b>."
  },
  {
   "type": "grid",
   "title": "Verb auf Position 1",
   "head": [
    "Satzart",
    "Position 1",
    "danach"
   ],
   "rows": [
    [
     "Ja/Nein-Frage",
     "{v:Spielt}",
     "{n:dein Bruder} Handball?"
    ],
    [
     "Ja/Nein-Frage mit Modalverb",
     "{v:Möchtest}",
     "{n:du} Handball {t:spielen}?"
    ],
    [
     "Imperativ (Sie)",
     "{v:Nehmen}",
     "{n:Sie} doch den Bus!"
    ],
    [
     "Imperativ (du)",
     "{v:Trink}",
     "noch ein Glas Wasser!"
    ]
   ],
   "foot": "Bei der Ja/Nein-Frage steht das Subjekt <b>rechts vom Verb</b> (Kapitel 11). Beim Imperativ steht das Verb vorn; bei Sie folgt das Subjekt, bei du gibt es kein Subjekt (Kapitel 9)."
  },
  {
   "type": "cards",
   "title": "Wo steht das Subjekt?",
   "min": "13rem",
   "items": [
    {
     "t": "links vom Verb",
     "k": "n",
     "s": "Subjekt auf Position 1",
     "ex": "{n:Wir} {v:frühstücken} um sieben."
    },
    {
     "t": "rechts vom Verb",
     "k": "ac",
     "s": "etwas anderes auf Position 1",
     "ex": "Um sieben {v:frühstücken} {n:wir}."
    }
   ],
   "foot": "Das Subjekt steht also <b>direkt vor</b> oder <b>direkt nach</b> dem Verb. Diesen Wechsel nennt man <b>Inversion</b>. Das Verb selbst bewegt sich nicht."
  },
  {
   "type": "cards",
   "title": "Was kann auf Position 1 stehen?",
   "min": "11rem",
   "items": [
    {
     "t": "Subjekt",
     "k": "n",
     "ex": "{e:Lina} {v:arbeitet} heute."
    },
    {
     "t": "Zeit",
     "k": "ac",
     "ex": "{e:Heute} {v:arbeitet} Lina."
    },
    {
     "t": "Ort",
     "k": "d",
     "ex": "{e:In Bremen} {v:wohnt} meine Tante."
    },
    {
     "t": "Objekt",
     "k": "a",
     "ex": "{e:Diesen Film} {v:kenne} ich schon."
    },
    {
     "t": "Fragewort",
     "k": "b",
     "ex": "{e:Wo} {v:wohnt} deine Tante?"
    }
   ]
  },
  {
   "type": "slots",
   "title": "Zeit und Ort im Satz (A2)",
   "rows": [
    [
     [
      "Ich",
      "n",
      "Position 1"
     ],
     [
      "arbeite",
      "v",
      "Position 2"
     ],
     [
      "seit März",
      "q",
      "Zeit"
     ],
     [
      "in einem Hotel",
      "x",
      "Ort"
     ]
    ],
    [
     [
      "Seit März",
      "q",
      "Zeit · Position 1"
     ],
     [
      "arbeite",
      "v",
      "Position 2"
     ],
     [
      "ich",
      "n",
      "Subjekt"
     ],
     [
      "in einem Hotel",
      "x",
      "Ort"
     ]
    ]
   ],
   "note": "Die <b>Zeit</b> (Wann? Wie lange? Wie oft?) steht <b>links</b> im Satz – oft sogar auf Position 1. Der <b>Ort</b> (Wo? Wohin? Woher?) steht meistens <b>rechts</b>, weiter hinten. Also: erst die Zeit, dann der Ort."
  },
  {
   "type": "merk",
   "text": "Egal was vorne steht – das Verb ist die Nummer 2: {e:Am Freitag} {v:fährt} Jonas nach Graz. Ganz vorn steht es nur in der Ja/Nein-Frage und im Imperativ."
  },
  {
   "type": "note",
   "title": "Diese Wörter zählen nicht",
   "text": "{e:und, aber, oder, denn} stehen vor Position 1 – auf „Position 0“: Ich bin müde, aber ich {v:gehe} noch einkaufen."
  },
  {
   "type": "note",
   "title": "Welcher Satzteil kommt wohin?",
   "text": "Das konjugierte Verb hat einen festen Platz: Position 2 (oder Position 1 in Ja/Nein-Frage und Imperativ). Ein zweiter Verbteil – Infinitiv, Partizip oder Vorsilbe – steht am Satzende. Mehr dazu in Kapitel 13."
  }
 ],
 "examples": [
  "{e:Heute} {v:gehen} wir ins Kino.",
  "{e:Mein Bruder und ich} {v:spielen} Handball.",
  "{e:Am Wochenende} {v:besuche} ich meine Oma.",
  "{e:Wann} {v:beginnt} der Kurs?",
  "{e:In Kampala} {v:ist} es oft warm.",
  "{e:Jeden Morgen} {v:trinkt} Paul einen Tee.",
  "Ich {v:wohne} {e:seit zwei Jahren} {e:in Leipzig}.",
  "{v:Nehmen} Sie doch den Bus!"
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "order",
   "title": "Sätze bauen",
   "instr": "Bau den Satz. Der großgeschriebene Teil steht am Anfang. Das Verb steht auf Position 2.",
   "source": {
    "chapter": 12,
    "exercise": "1"
   },
   "items": [
    {
     "tiles": [
      "Ich",
      "Kwame",
      "heiße"
     ],
     "end": ".",
     "ok": [
      "Ich heiße Kwame"
     ]
    },
    {
     "tiles": [
      "Lina",
      "und",
      "ihr Bruder",
      "in Bremen",
      "wohnen",
      "jetzt"
     ],
     "end": ".",
     "ok": [
      "Lina und ihr Bruder wohnen jetzt in Bremen"
     ]
    },
    {
     "tiles": [
      "Sein Lieblingsessen",
      "Fufu",
      "ist"
     ],
     "end": ".",
     "ok": [
      "Sein Lieblingsessen ist Fufu"
     ]
    },
    {
     "tiles": [
      "Lina",
      "in einer Klinik",
      "als Krankenpflegerin",
      "arbeitet"
     ],
     "end": ".",
     "ok": [
      "Lina arbeitet als Krankenpflegerin in einer Klinik",
      "Lina arbeitet in einer Klinik als Krankenpflegerin"
     ]
    },
    {
     "tiles": [
      "Ihr Bruder",
      "Informatik",
      "studiert",
      "in Hamburg"
     ],
     "end": ".",
     "ok": [
      "Ihr Bruder studiert Informatik in Hamburg",
      "Ihr Bruder studiert in Hamburg Informatik"
     ]
    }
   ]
  },
  {
   "id": "u5",
   "type": "type",
   "title": "W-Fragen bauen",
   "instr": "Schreib die W-Frage. Fragewort auf Position 1, Verb auf Position 2.",
   "source": {
    "chapter": 12,
    "exercise": "2"
   },
   "items": [
    {
     "q": "woher · Amir und Dana · kommen",
     "pre": "",
     "end": "?",
     "ok": [
      "Woher kommen Amir und Dana"
     ]
    },
    {
     "q": "wie alt · sind · sie",
     "pre": "",
     "end": "?",
     "ok": [
      "Wie alt sind sie"
     ]
    },
    {
     "q": "wo · arbeitet · Dana · jetzt",
     "pre": "",
     "end": "?",
     "ok": [
      "Wo arbeitet Dana jetzt",
      "Wo arbeitet jetzt Dana"
     ]
    },
    {
     "q": "was · am Wochenende · sie · kochen",
     "pre": "",
     "end": "?",
     "ok": [
      "Was kochen sie am Wochenende"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Fragewort oder Verb?",
   "instr": "Steht vorn ein Fragewort oder das Verb? Schau auf die Antwort und ergänze das fehlende Wort.",
   "source": {
    "chapter": 12,
    "exercise": "3"
   },
   "items": [
    "[[Wo]] arbeitet Dana? – In einer Apotheke.",
    "[[Arbeitet]] Dana in einer Bank? – Nein, in einer Apotheke.",
    "[[Wie]] alt ist Amir? – 31.",
    "[[Ist]] Amir 31? – Ja, seit März.",
    "[[Spricht|Kann]] Dana Türkisch? – Ja, sehr gut.",
    "[[Was]] ist Amir von Beruf? – Busfahrer."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Fragen mit Sie",
   "instr": "Schreib die Frage mit Sie. Achte auf die Position des Verbs: Ja/Nein-Frage oder W-Frage?",
   "source": {
    "chapter": 12,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Sie · am Wochenende · arbeiten",
     "pre": "",
     "end": "?",
     "ok": [
      "Arbeiten Sie am Wochenende"
     ]
    },
    {
     "q": "wie oft · Sie · Sport · machen",
     "pre": "",
     "end": "?",
     "ok": [
      "Wie oft machen Sie Sport"
     ]
    },
    {
     "q": "Sie · abends · meistens · Musik oder Podcasts · hören",
     "pre": "",
     "end": "?",
     "ok": [
      "Hören Sie abends meistens Musik oder Podcasts",
      "Hören Sie meistens abends Musik oder Podcasts"
     ]
    },
    {
     "q": "was · zum Frühstück · Sie · essen",
     "pre": "",
     "end": "?",
     "ok": [
      "Was essen Sie zum Frühstück"
     ]
    },
    {
     "q": "Sie · gern · Fahrrad · fahren",
     "pre": "",
     "end": "?",
     "ok": [
      "Fahren Sie gern Fahrrad"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "choice",
   "title": "Welcher Satz ist richtig?",
   "instr": "Wähle den Satz mit dem Verb auf Position 2.",
   "source": {
    "chapter": 12,
    "exercise": "5a"
   },
   "items": [
    "((Am Abend lese ich ein Buch.|Am Abend ich lese ein Buch.))",
    "((Jetzt habe ich Hunger.|Jetzt ich habe Hunger.))",
    "((In Berlin gibt es viele Museen.|In Berlin es gibt viele Museen.))",
    "((Leider ist das Café geschlossen.|Leider das Café ist geschlossen.))",
    "((Meine Eltern wohnen auf dem Land.|Meine Eltern auf dem Land wohnen.))",
    "((Samstags kauft Tim auf dem Markt ein.|Samstags Tim kauft auf dem Markt ein.))"
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Fehler in der Wortstellung",
   "instr": "Das Verb steht falsch. Korrigiere den Satz. Lass Position 1 so, wie sie ist.",
   "source": {
    "chapter": 12,
    "exercise": "5b"
   },
   "items": [
    {
     "q": "Ich jeden Tag fahre mit dem Bus.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich fahre jeden Tag mit dem Bus"
     ]
    },
    {
     "q": "Im Bus ich lese meistens Nachrichten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Bus lese ich meistens Nachrichten"
     ]
    },
    {
     "q": "Meine Kollegen oft trinken grünen Tee.",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Kollegen trinken oft grünen Tee"
     ]
    },
    {
     "q": "Um zwölf wir machen Mittagspause.",
     "pre": "",
     "end": ".",
     "ok": [
      "Um zwölf machen wir Mittagspause"
     ]
    },
    {
     "q": "Nach der Arbeit ich gehe in den Park.",
     "pre": "",
     "end": ".",
     "ok": [
      "Nach der Arbeit gehe ich in den Park"
     ]
    },
    {
     "q": "Ihr am Freitag spielt Volleyball.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihr spielt am Freitag Volleyball"
     ]
    }
   ]
  },
  {
   "id": "u8",
   "type": "type",
   "title": "Imperativ mit Sie",
   "instr": "Schreib eine Aufforderung mit Sie. Das Verb steht ganz vorn.",
   "source": {
    "chapter": 12,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Sie · warten",
     "pre": "",
     "end": "!",
     "ok": [
      "Warten Sie"
     ]
    },
    {
     "q": "Sie · hier · unterschreiben",
     "pre": "",
     "end": "!",
     "ok": [
      "Unterschreiben Sie hier"
     ]
    },
    {
     "q": "das Formular · ausfüllen · Sie",
     "pre": "",
     "end": "!",
     "ok": [
      "Füllen Sie das Formular aus"
     ]
    },
    {
     "q": "jetzt · Sie · tief · atmen",
     "pre": "",
     "end": "!",
     "ok": [
      "Atmen Sie jetzt tief"
     ]
    },
    {
     "q": "Sie · der Ärztin · Ihre Karte · geben",
     "pre": "",
     "end": "!",
     "ok": [
      "Geben Sie der Ärztin Ihre Karte"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Zeit und Ort",
   "instr": "Schreib den Satz. Beginne so, wie es in Klammern steht. Denk daran: erst die Zeit, dann der Ort.",
   "source": {
    "chapter": 12,
    "exercise": "7"
   },
   "items": [
    {
     "q": "seit Oktober · ich · studiere · in Wien (Beginne mit ich.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich studiere seit Oktober in Wien"
     ]
    },
    {
     "q": "wohne · im Studentenwohnheim · ich · seit drei Monaten (Beginne mit der Zeit.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Seit drei Monaten wohne ich im Studentenwohnheim"
     ]
    },
    {
     "q": "ich · jeden Morgen · in die Uni · fahre (Beginne mit ich.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich fahre jeden Morgen in die Uni"
     ]
    },
    {
     "q": "am Dienstag und Donnerstag · ich · arbeite · in einem Café (Beginne mit der Zeit.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Dienstag und Donnerstag arbeite ich in einem Café"
     ]
    },
    {
     "q": "esse · in der Mensa · ich · mittags (Beginne mit ich.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich esse mittags in der Mensa"
     ]
    },
    {
     "q": "lerne · ich · in der Bibliothek · am Nachmittag (Beginne mit der Zeit.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Nachmittag lerne ich in der Bibliothek"
     ]
    },
    {
     "q": "ich · zum Schwimmen · gehe · einmal pro Woche (Beginne mit ich.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich gehe einmal pro Woche zum Schwimmen"
     ]
    },
    {
     "q": "nach Linz · fahre · ich · am Freitagabend (Beginne mit der Zeit.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Freitagabend fahre ich nach Linz"
     ]
    },
    {
     "q": "bin · ich · bei meinen Eltern · bis Sonntag (Beginne mit ich.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin bis Sonntag bei meinen Eltern"
     ]
    }
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Nadias Woche",
   "instr": "Hier ist Nadias Kalender. Erzähl von ihrer Woche: Beginne mit dem Tag (am …). Das Verb kommt sofort danach.",
   "source": {
    "chapter": 12,
    "training": "Position 2 im Satz"
   },
   "items": [
    {
     "q": "Montag: Sie hat Deutschkurs.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Montag hat sie Deutschkurs"
     ]
    },
    {
     "q": "Dienstag: Sie geht schwimmen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Dienstag geht sie schwimmen"
     ]
    },
    {
     "q": "Mittwoch: Sie besucht ihre Oma.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Mittwoch besucht sie ihre Oma"
     ]
    },
    {
     "q": "Donnerstag: Sie kocht für Freunde.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Donnerstag kocht sie für Freunde"
     ]
    },
    {
     "q": "Freitag: Sie tanzt Salsa.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Freitag tanzt sie Salsa"
     ]
    },
    {
     "q": "Wochenende: Sie fährt zu ihrer Schwester.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Wochenende fährt sie zu ihrer Schwester"
     ]
    },
    {
     "q": "Samstag: Sie muss putzen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Samstag muss sie putzen"
     ]
    },
    {
     "q": "Sonntag: Sie will lange frühstücken.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Sonntag will sie lange frühstücken"
     ]
    }
   ]
  },
  {
   "id": "p2-1",
   "type": "type",
   "title": "Partnerspiel 1: Fragen mit Sie",
   "instr": "Lucía und Daniel lernen sich im Deutschkurs kennen und sagen noch Sie. Du hörst nur die Antwort. Wie heißt die Frage? Schreib sie mit Sie.",
   "source": {
    "partner": "P2",
    "exercise": "A1–A9 / B1–B9"
   },
   "items": [
    {
     "q": "… – Ich komme aus Accra.",
     "pre": "",
     "end": "?",
     "ok": [
      "Woher kommen Sie"
     ]
    },
    {
     "q": "… – Ich bin 34 Jahre alt.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wie alt sind Sie"
     ]
    },
    {
     "q": "… – Ich wohne in Kassel.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wo wohnen Sie"
     ]
    },
    {
     "q": "… – Ich bin Physiotherapeutin von Beruf.",
     "pre": "",
     "end": "?",
     "ok": [
      "Was sind Sie von Beruf",
      "Was machen Sie beruflich"
     ]
    },
    {
     "q": "… – Mein Familienname ist Asante.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wie ist Ihr Familienname",
      "Was ist Ihr Familienname"
     ]
    },
    {
     "q": "… – Ich spreche Spanisch, Katalanisch und etwas Deutsch.",
     "pre": "",
     "end": "?",
     "ok": [
      "Welche Sprachen sprechen Sie",
      "Was für Sprachen sprechen Sie",
      "Welche Sprachen können Sie"
     ]
    },
    {
     "q": "… – Meine Hobbys sind Fußball und Fotografieren.",
     "pre": "",
     "end": "?",
     "ok": [
      "Was sind Ihre Hobbys",
      "Welche Hobbys haben Sie"
     ]
    },
    {
     "q": "… – Ja, ich habe zwei Kinder.",
     "pre": "",
     "end": "?",
     "ok": [
      "Haben Sie Kinder"
     ]
    },
    {
     "q": "… – Nein, ich bin nicht verheiratet.",
     "pre": "",
     "end": "?",
     "ok": [
      "Sind Sie verheiratet",
      "Sind Sie nicht verheiratet"
     ]
    }
   ]
  },
  {
   "id": "p2-2",
   "type": "type",
   "title": "Partnerspiel 2: Fragen mit du",
   "instr": "„Wollen wir du sagen?“ – „Ja, gern!“ Jetzt duzen sich Lucía und Daniel. Wie heißt die Frage zur Antwort? Schreib sie mit du.",
   "source": {
    "partner": "P2",
    "exercise": "A10–A20 / B10–B20"
   },
   "items": [
    {
     "q": "… – Doch, ich habe heute Zeit.",
     "pre": "",
     "end": "?",
     "ok": [
      "Hast du heute keine Zeit"
     ]
    },
    {
     "q": "… – Ja, ich mache einen Deutschkurs.",
     "pre": "",
     "end": "?",
     "ok": [
      "Machst du einen Deutschkurs"
     ]
    },
    {
     "q": "… – Ich lerne seit acht Monaten Deutsch.",
     "pre": "",
     "end": "?",
     "ok": [
      "Seit wann lernst du Deutsch",
      "Wie lange lernst du schon Deutsch",
      "Wie lange lernst du Deutsch"
     ]
    },
    {
     "q": "… – Ja, ich gehe sehr gern ins Theater.",
     "pre": "",
     "end": "?",
     "ok": [
      "Gehst du gern ins Theater",
      "Gehst du gerne ins Theater"
     ]
    },
    {
     "q": "… – Es ist Viertel nach drei.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wie spät ist es",
      "Wie viel Uhr ist es"
     ]
    },
    {
     "q": "… – Ich möchte gern nach Island fahren.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wohin möchtest du gern fahren",
      "Wohin möchtest du gerne fahren",
      "Wohin möchtest du fahren",
      "Wo möchtest du gern hinfahren",
      "Wo möchtest du hinfahren"
     ]
    },
    {
     "q": "… – Ich mache um sechs Uhr Feierabend.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wann machst du Feierabend",
      "Um wie viel Uhr machst du Feierabend"
     ]
    },
    {
     "q": "… – Ein Tee kostet zwei Euro.",
     "pre": "",
     "end": "?",
     "ok": [
      "Was kostet ein Tee",
      "Wie viel kostet ein Tee"
     ]
    },
    {
     "q": "… – Nein, ich kaufe nicht gern ein.",
     "pre": "",
     "end": "?",
     "ok": [
      "Kaufst du gern ein",
      "Kaufst du gerne ein",
      "Kaufst du nicht gern ein",
      "Kaufst du nicht gerne ein"
     ]
    },
    {
     "q": "… – Die Lehrerin ist in der Cafeteria.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wo ist die Lehrerin"
     ]
    },
    {
     "q": "… – Danke, es geht mir sehr gut.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wie geht es dir",
      "Wie geht's dir",
      "Wie geht's"
     ]
    }
   ]
  },
  {
   "id": "p2-3",
   "type": "type",
   "title": "Partnerspiel 3: Du bist Lucía",
   "instr": "Du bist Lucía. Daniel fragt dich. Antworte im ganzen Satz mit den Informationen auf der Karte. Bei Ja/Nein-Fragen beginnst du mit Ja, Nein oder Doch, sonst mit dem Subjekt (ich, es …).",
   "source": {
    "partner": "P2",
    "exercise": "A2–A20 (answers)"
   },
   "before": {
    "type": "cards",
    "title": "Deine Karte",
    "items": [
     {
      "t": "Lucía Ortega",
      "k": "n",
      "icon": "user-round",
      "p": "34 Jahre · Physiotherapeutin · zwei Kinder · Sprachen: Spanisch, Katalanisch, etwas Deutsch · lernt seit acht Monaten Deutsch · hat heute Zeit · jetzt: 15.15 Uhr · Feierabend: 18 Uhr · Einkaufen? nicht gern · Stimmung: sehr gut"
     }
    ]
   },
   "items": [
    {
     "q": "Wie alt sind Sie?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin 34 Jahre alt",
      "Ich bin 34",
      "Ich bin vierunddreißig Jahre alt",
      "Ich bin vierunddreißig"
     ]
    },
    {
     "q": "Was sind Sie von Beruf?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin Physiotherapeutin",
      "Ich bin Physiotherapeutin von Beruf",
      "Ich arbeite als Physiotherapeutin"
     ]
    },
    {
     "q": "Welche Sprachen sprechen Sie?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich spreche Spanisch, Katalanisch und etwas Deutsch",
      "Ich spreche Spanisch, Katalanisch und ein bisschen Deutsch"
     ]
    },
    {
     "q": "Haben Sie Kinder?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich habe zwei Kinder"
     ]
    },
    {
     "q": "Hast du heute keine Zeit?",
     "pre": "",
     "end": ".",
     "ok": [
      "Doch, ich habe heute Zeit"
     ]
    },
    {
     "q": "Seit wann lernst du Deutsch?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich lerne seit acht Monaten Deutsch",
      "Ich lerne Deutsch seit acht Monaten"
     ]
    },
    {
     "q": "Wie spät ist es?",
     "pre": "",
     "end": ".",
     "ok": [
      "Es ist Viertel nach drei",
      "Es ist fünfzehn Uhr fünfzehn",
      "Es ist 15.15 Uhr",
      "Es ist Viertel nach 3"
     ]
    },
    {
     "q": "Wann machst du Feierabend?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich mache um sechs Uhr Feierabend",
      "Ich mache um 18 Uhr Feierabend",
      "Ich mache um achtzehn Uhr Feierabend",
      "Ich mache um sechs Feierabend"
     ]
    },
    {
     "q": "Kaufst du gern ein?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich kaufe nicht gern ein",
      "Nein, ich kaufe nicht gerne ein"
     ]
    },
    {
     "q": "Wie geht es dir?",
     "pre": "",
     "end": ".",
     "ok": [
      "Es geht mir sehr gut",
      "Mir geht es sehr gut",
      "Danke, es geht mir sehr gut",
      "Danke, mir geht es sehr gut"
     ]
    }
   ]
  },
  {
   "id": "p2-4",
   "type": "type",
   "title": "Partnerspiel 4: Du bist Daniel",
   "instr": "Jetzt bist du Daniel. Lucía fragt dich. Antworte im ganzen Satz mit den Informationen auf der Karte. Bei Ja/Nein-Fragen beginnst du mit Ja, Nein oder Doch, sonst mit dem Subjekt.",
   "source": {
    "partner": "P2",
    "exercise": "B1–B19 (answers)"
   },
   "before": {
    "type": "cards",
    "title": "Deine Karte",
    "items": [
     {
      "t": "Daniel Asante",
      "k": "d",
      "icon": "user-round",
      "p": "aus Accra (Ghana) · wohnt in Kassel · nicht verheiratet · Hobbys: Fußball, Fotografieren · macht einen Deutschkurs · Theater: sehr gern · Traumreise: Island · Tee in der Cafeteria: 2 Euro · die Lehrerin: in der Cafeteria"
     }
    ]
   },
   "items": [
    {
     "q": "Woher kommen Sie?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich komme aus Accra",
      "Ich komme aus Ghana",
      "Ich komme aus Accra in Ghana"
     ]
    },
    {
     "q": "Wo wohnen Sie?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich wohne in Kassel"
     ]
    },
    {
     "q": "Wie ist Ihr Familienname?",
     "pre": "",
     "end": ".",
     "ok": [
      "Mein Familienname ist Asante",
      "Mein Nachname ist Asante"
     ]
    },
    {
     "q": "Was sind Ihre Hobbys?",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Hobbys sind Fußball und Fotografieren",
      "Meine Hobbys sind Fotografieren und Fußball"
     ]
    },
    {
     "q": "Sind Sie verheiratet?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich bin nicht verheiratet",
      "Nein, ich bin ledig"
     ]
    },
    {
     "q": "Machst du einen Deutschkurs?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich mache einen Deutschkurs"
     ]
    },
    {
     "q": "Gehst du gern ins Theater?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich gehe sehr gern ins Theater",
      "Ja, ich gehe sehr gerne ins Theater",
      "Ja, ich gehe gern ins Theater",
      "Ja, ich gehe gerne ins Theater"
     ]
    },
    {
     "q": "Wohin möchtest du gern fahren?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich möchte gern nach Island fahren",
      "Ich möchte gerne nach Island fahren",
      "Ich möchte nach Island fahren"
     ]
    },
    {
     "q": "Was kostet ein Tee in der Cafeteria?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein Tee kostet zwei Euro",
      "Ein Tee kostet 2 Euro",
      "Er kostet zwei Euro",
      "Er kostet 2 Euro",
      "Das kostet zwei Euro"
     ]
    },
    {
     "q": "Wo ist die Lehrerin?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Lehrerin ist in der Cafeteria",
      "Sie ist in der Cafeteria"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Nadias Woche",
  "intro": "Beginne mit dem Tag. Das Verb kommt sofort danach – dann das Subjekt.",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "e",
      "calendar",
      "Montag"
     ],
     [
      "n",
      "user-round",
      "sie"
     ],
     [
      "x",
      "book-open",
      "Deutschkurs haben"
     ]
    ],
    "say": "{e:Am Montag} {v:hat} sie Deutschkurs."
   },
   {
    "cue": [
     [
      "e",
      "calendar",
      "Dienstag"
     ],
     [
      "n",
      "user-round",
      "sie"
     ],
     [
      "x",
      "waves",
      "schwimmen gehen"
     ]
    ],
    "say": "{e:Am Dienstag} {v:geht} sie schwimmen."
   },
   {
    "cue": [
     [
      "e",
      "calendar",
      "Mittwoch"
     ],
     [
      "n",
      "user-round",
      "sie"
     ],
     [
      "x",
      "heart",
      "ihre Oma besuchen"
     ]
    ],
    "say": "{e:Am Mittwoch} {v:besucht} sie ihre Oma."
   },
   {
    "cue": [
     [
      "e",
      "calendar",
      "Donnerstag"
     ],
     [
      "n",
      "user-round",
      "sie"
     ],
     [
      "x",
      "chef-hat",
      "für Freunde kochen"
     ]
    ],
    "say": "{e:Am Donnerstag} {v:kocht} sie für Freunde."
   },
   {
    "cue": [
     [
      "e",
      "calendar",
      "Freitag"
     ],
     [
      "n",
      "user-round",
      "sie"
     ],
     [
      "x",
      "music",
      "Salsa tanzen"
     ]
    ],
    "say": "{e:Am Freitag} {v:tanzt} sie Salsa."
   },
   {
    "cue": [
     [
      "e",
      "calendar",
      "Wochenende"
     ],
     [
      "n",
      "user-round",
      "sie"
     ],
     [
      "x",
      "train-front",
      "zu ihrer Schwester fahren"
     ]
    ],
    "say": "{e:Am Wochenende} {v:fährt} sie zu ihrer Schwester."
   },
   {
    "cue": [
     [
      "e",
      "calendar",
      "Samstag"
     ],
     [
      "n",
      "user-round",
      "sie"
     ],
     [
      "x",
      "sparkles",
      "putzen müssen"
     ]
    ],
    "say": "{e:Am Samstag} {v:muss} sie {t:putzen}."
   },
   {
    "cue": [
     [
      "e",
      "calendar",
      "Sonntag"
     ],
     [
      "n",
      "user-round",
      "sie"
     ],
     [
      "x",
      "coffee",
      "lange frühstücken wollen"
     ]
    ],
    "say": "{e:Am Sonntag} {v:will} sie lange {t:frühstücken}."
   },
   {
    "cue": [
     [
      "e",
      "sunrise",
      "Jeden Morgen"
     ],
     [
      "n",
      "user-round",
      "sie"
     ],
     [
      "x",
      "footprints",
      "joggen"
     ]
    ],
    "say": "{e:Jeden Morgen} {v:joggt} sie."
   }
  ]
 },
 "source": {
  "chapter": 12,
  "partners": [
   "P2"
  ]
 },
 "exercisePaging": true
}, { art: K => {
    const words = [['Heute', 'q', '1'], ['gehen', 'v', '2'], ['wir', 'n', ''], ['ins Kino', 'x', '']];
    const sty = { q: ['var(--ac-salt)', 'var(--ac)', 'var(--ac)'], v: ['var(--fg)', 'var(--fg)', 'var(--bg)'], n: ['var(--nom-s)', 'var(--nom)', 'var(--nom)'], x: ['var(--card)', 'var(--line)', 'var(--ink)'] };
    let x = 18, g = '';
    for (const [w, k, num] of words) {
      const wd = Math.round(w.length * 11.5 + 30), [bg, st, tc] = sty[k];
      g += `<rect x="${x}" y="196" width="${wd}" height="64" rx="10" fill="${bg}" stroke="${st}" stroke-width="2.5"/>
<text x="${x + wd / 2}" y="236" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="21" fill="${tc}">${w}</text>
<circle cx="${x + 18}" cy="270" r="9" fill="var(--ink)"/><circle cx="${x + wd - 18}" cy="270" r="9" fill="var(--ink)"/>` +
        (num ? `<circle cx="${x + wd / 2}" cy="170" r="15" fill="${k === 'v' ? 'var(--fg)' : 'var(--ac)'}"/><text x="${x + wd / 2}" y="176" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="16" fill="var(--card)">${num}</text>` : '');
      x += wd + 4; g += `<rect x="${x - 6}" y="240" width="8" height="5" fill="var(--ink)"/>`; x += 6;
    }
    const lx = x + 2;
    g += `<path d="M${lx} 260V188q0-8 8-8h40v-26h22v26h8q10 0 10 10v70z" fill="var(--die)"/><rect x="${lx + 52}" y="130" width="14" height="26" rx="3" fill="var(--ink)"/>
<rect x="${lx + 10}" y="192" width="30" height="26" rx="4" fill="var(--sky1)"/><circle cx="${lx + 16}" cy="270" r="11" fill="var(--ink)"/><circle cx="${lx + 62}" cy="270" r="11" fill="var(--ink)"/>
<g fill="var(--cloud)" opacity=".95"><circle cx="${lx + 62}" cy="114" r="11"/><circle cx="${lx + 78}" cy="96" r="14"/><circle cx="${lx + 98}" cy="78" r="17"/></g>`;
    return K.svg(K.sky() + `<path d="M0 284H520" stroke="var(--ink)" stroke-width="4"/><g stroke="var(--wood)" stroke-width="6">${Array.from({ length: 18 }, (_, i) => `<path d="M${i * 30 + 6} 286v10"/>`).join('')}</g>` + g,
      'Ein Zug mit Wagen: Heute (Position 1), gehen (Position 2), wir, ins Kino.');
  } }));
