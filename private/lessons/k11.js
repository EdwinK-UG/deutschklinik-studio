/* Kapitel 11 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 11,
 "level": "A1",
 "group": "Fragen stellen, Sätze bauen",
 "title": "Ja/Nein-Fragen: Verb vorn, Antwort mit ja, nein oder doch",
 "kicker": "Kommst du mit? – Ja, gern!",
 "intro": "Bei einer Ja/Nein-Frage steht das <b>konjugierte Verb auf Position 1</b>, das Subjekt direkt dahinter. Die Antwort beginnt mit <b>ja</b> oder <b>nein</b> – und mit <b>doch</b>, wenn die Frage <b>nicht</b> oder <b>kein</b> enthält und du positiv antwortest.",
 "hero": "{v:Lernst} du Deutsch? – Ja, jeden Tag!",
 "lemmas": {
  "Lernst": "lernen",
  "Wohnst": "wohnen",
  "Kommst": "kommen",
  "Sprechen": "sprechen",
  "Hast": "haben",
  "Bist": "sein",
  "Ist": "sein",
  "Spielt": "spielen",
  "spielt": "spielen",
  "Habt": "haben",
  "Kannst": "können",
  "anrufen": "anrufen",
  "Fährt": "fahren",
  "Könnten": "können",
  "Würdest": "werden",
  "Würden": "werden",
  "bringen": "bringen",
  "warten": "warten",
  "Spielst": "spielen",
  "Isst": "essen",
  "esse": "essen",
  "aufhalten": "aufhalten",
  "anmachen": "anmachen"
 },
 "understand": [
  {
   "type": "slots",
   "title": "Aus der Aussage wird eine Frage",
   "rows": [
    [
     [
      "Tariq",
      "n",
      "Subjekt · Position 1"
     ],
     [
      "spielt",
      "v",
      "Verb · Position 2"
     ],
     [
      "Gitarre",
      "x",
      ""
     ]
    ],
    [
     [
      "Spielt",
      "v",
      "Verb · Position 1"
     ],
     [
      "Tariq",
      "n",
      "Subjekt"
     ],
     [
      "Gitarre",
      "x",
      ""
     ]
    ],
    [
     [
      "Kann",
      "v",
      "Verb · Position 1"
     ],
     [
      "Tariq",
      "n",
      "Subjekt"
     ],
     [
      "gut",
      "x",
      ""
     ],
     [
      "singen",
      "vt",
      "Ende"
     ]
    ]
   ],
   "note": "Verb und Subjekt tauschen die Plätze: Das konjugierte Verb springt auf <b>Position 1</b>, das Subjekt folgt <b>direkt dahinter</b>. Alles andere bleibt, wo es war. Am Ende steht ein <b>Fragezeichen</b>."
  },
  {
   "type": "grid",
   "title": "So wird jede Aussage zur Frage",
   "head": [
    "Verb",
    "Aussage",
    "Ja/Nein-Frage"
   ],
   "rows": [
    [
     "normales Verb",
     "Du {v:spielst} Tennis.",
     "{v:Spielst} du Tennis?"
    ],
    [
     "sein",
     "Das {v:ist} Frau Nowak.",
     "{v:Ist} das Frau Nowak?"
    ],
    [
     "haben",
     "Ihr {v:habt} heute Zeit.",
     "{v:Habt} ihr heute Zeit?"
    ],
    [
     "Modalverb",
     "Sie {v:kann} gut {t:kochen}.",
     "{v:Kann} sie gut {t:kochen}?"
    ],
    [
     "trennbares Verb",
     "Der Zug {v:fährt} gleich {t:ab}.",
     "{v:Fährt} der Zug gleich {t:ab}?"
    ]
   ],
   "foot": "Nur das <b>konjugierte</b> Verb wandert nach vorn. Ein Infinitiv oder eine abgetrennte Vorsilbe bleibt am Satzende."
  },
  {
   "type": "grid",
   "title": "Ja, nein oder doch?",
   "head": [
    "Die Frage",
    "Antwort positiv",
    "Antwort negativ"
   ],
   "rows": [
    [
     "ohne nicht/kein: Isst du Fisch?",
     "{e:Ja}, ich esse Fisch.",
     "{e:Nein}, ich esse keinen Fisch."
    ],
    [
     "mit kein: Isst du keinen Fisch?",
     "{e:Doch}, ich esse Fisch.",
     "{e:Nein}, ich esse keinen Fisch."
    ],
    [
     "mit nicht: Hast du heute nicht frei?",
     "{e:Doch}, ich habe heute frei.",
     "{e:Nein}, ich habe heute nicht frei."
    ]
   ],
   "hl": [
    1,
    2
   ],
   "foot": "Auf eine Frage <b>ohne</b> Negation antwortest du mit <b>ja</b> oder <b>nein</b>. Auf eine Frage <b>mit nicht oder kein</b> antwortest du mit <b>doch</b> (positiv) oder <b>nein</b> (negativ)."
  },
  {
   "type": "merk",
   "text": "Die Frage hat {e:nicht} oder {e:kein}, aber deine Antwort ist positiv? Dann sagst du {e:doch} – nicht ja!"
  },
  {
   "type": "note",
   "title": "Vorsicht bei nein",
   "text": "Nach einer negativen Frage heißt {e:nein}: Ja, das stimmt so. Bist du nicht müde? – Nein. (= Ich bin nicht müde.) Und {e:doch} widerspricht: Bist du nicht müde? – Doch! (= Ich bin müde.)"
  },
  {
   "type": "cards",
   "title": "Kurz antworten",
   "min": "12rem",
   "items": [
    {
     "t": "Ja, gern.",
     "k": "ok",
     "s": "positive Frage",
     "ex": "{v:Kommst} du heute mit? – Ja, gern."
    },
    {
     "t": "Nein, leider nicht.",
     "k": "b",
     "s": "positive oder negative Frage",
     "ex": "{v:Hast} du am Montag Zeit? – Nein, leider nicht."
    },
    {
     "t": "Doch, natürlich!",
     "k": "ac",
     "s": "negative Frage",
     "ex": "{v:Hast} du keine Zeit? – Doch, natürlich!"
    }
   ],
   "foot": "In Gesprächen reicht oft eine kurze Antwort. Ein ganzer Satz ist aber nie falsch."
  },
  {
   "type": "slots",
   "title": "Höflich bitten: Könnten Sie …? Würden Sie …?",
   "rows": [
    [
     [
      "Könnten",
      "v",
      "Position 1"
     ],
     [
      "Sie",
      "n",
      "Subjekt"
     ],
     [
      "mir bitte",
      "x",
      ""
     ],
     [
      "die Tür",
      "x",
      ""
     ],
     [
      "aufhalten",
      "vt",
      "Infinitiv am Ende"
     ]
    ],
    [
     [
      "Würden",
      "v",
      "Position 1"
     ],
     [
      "Sie",
      "n",
      "Subjekt"
     ],
     [
      "bitte",
      "x",
      ""
     ],
     [
      "das Licht",
      "x",
      ""
     ],
     [
      "anmachen",
      "vt",
      "Infinitiv am Ende"
     ]
    ]
   ],
   "note": "Eine höfliche Bitte ist auch eine Ja/Nein-Frage: <b>Könnten</b> oder <b>Würden</b> steht auf Position 1, der Infinitiv ganz am Ende. Mit <b>bitte</b> klingt es noch freundlicher. Beide Formen bedeuten dasselbe und sind gleich höflich."
  },
  {
   "type": "cards",
   "title": "Die Bitte für du, ihr und Sie",
   "min": "12rem",
   "items": [
    {
     "t": "du",
     "k": "n",
     "ex": "{v:Könntest} du bitte kurz {t:warten}? · {v:Würdest} du bitte kurz {t:warten}?"
    },
    {
     "t": "ihr",
     "k": "d",
     "ex": "{v:Könntet} ihr bitte leise {t:sein}? · {v:Würdet} ihr bitte leise {t:sein}?"
    },
    {
     "t": "Sie",
     "k": "a",
     "ex": "{v:Könnten} Sie mir bitte {t:helfen}? · {v:Würden} Sie mir bitte {t:helfen}?"
    }
   ],
   "foot": "Typische Antworten: Ja, gern. · Natürlich. · Kein Problem. · Tut mir leid, das geht leider nicht."
  },
  {
   "type": "note",
   "title": "Die Melodie",
   "text": "Bei einer Ja/Nein-Frage geht die Stimme am Ende nach oben ↗: Spielst du Tennis? ↗ Bei einer W-Frage (Kapitel 10) geht sie meistens nach unten ↘: Was spielst du? ↘"
  }
 ],
 "examples": [
  "{v:Wohnst} du schon lange in Kiel? – Ja, seit fünf Jahren.",
  "{v:Spielt} Amara Volleyball? – Nein, sie spielt Basketball.",
  "{v:Habt} ihr keinen Hunger? – {e:Doch}, einen Riesenhunger!",
  "{v:Ist} das nicht dein Schal? – Nein, meiner ist blau.",
  "{v:Kannst} du mich morgen {t:anrufen}? – Ja, klar.",
  "{v:Fährt} der Bus auch am Sonntag? – Ja, aber nur einmal pro Stunde.",
  "{v:Könnten} Sie mir bitte die Speisekarte {t:bringen}? – Natürlich, sofort.",
  "{v:Würdest} du bitte kurz {t:warten}? – Klar, kein Problem."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "type",
   "title": "Fragen aus Bausteinen",
   "instr": "Schreib die Ja/Nein-Frage mit Sie. Das Verb steht als Infinitiv da – konjugiere es und stell es auf Position 1.",
   "source": {
    "chapter": 11,
    "exercise": "1a"
   },
   "items": [
    {
     "q": "Sie · Okafor · heißen · ?",
     "pre": "",
     "end": "?",
     "ok": [
      "Heißen Sie Okafor"
     ]
    },
    {
     "q": "Sie · in Salzburg · wohnen · ?",
     "pre": "",
     "end": "?",
     "ok": [
      "Wohnen Sie in Salzburg"
     ]
    },
    {
     "q": "Sie · Portugiesisch · sprechen · ?",
     "pre": "",
     "end": "?",
     "ok": [
      "Sprechen Sie Portugiesisch"
     ]
    },
    {
     "q": "Sie · Studentin · sind · ?",
     "pre": "",
     "end": "?",
     "ok": [
      "Sind Sie Studentin"
     ]
    },
    {
     "q": "Sie · ein Auto · haben · ?",
     "pre": "",
     "end": "?",
     "ok": [
      "Haben Sie ein Auto"
     ]
    }
   ]
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Antworte im ganzen Satz",
   "instr": "Antworte mit Ja oder Nein und dann im ganzen Satz mit ich. (+) heißt: positive Antwort. (–) heißt: negative Antwort mit nicht oder kein.",
   "source": {
    "chapter": 11,
    "exercise": "1b"
   },
   "items": [
    {
     "q": "Heißen Sie Okafor? (+)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich heiße Okafor"
     ]
    },
    {
     "q": "Wohnen Sie in Salzburg? (–)",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich wohne nicht in Salzburg"
     ]
    },
    {
     "q": "Sprechen Sie Portugiesisch? (–)",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich spreche kein Portugiesisch"
     ]
    },
    {
     "q": "Sind Sie Studentin? (+)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich bin Studentin"
     ]
    },
    {
     "q": "Haben Sie ein Auto? (–)",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich habe kein Auto"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Welche Frage passt zur Antwort?",
   "instr": "Hier siehst du nur die Antwort. Schreib die passende Ja/Nein-Frage. Du kannst du oder Sie benutzen (bei wir auch ihr).",
   "source": {
    "chapter": 11,
    "exercise": "2"
   },
   "items": [
    {
     "q": "… – Nein, ich trinke keinen Kaffee.",
     "pre": "",
     "end": "?",
     "ok": [
      "Trinken Sie Kaffee",
      "Trinkst du Kaffee",
      "Trinken Sie keinen Kaffee",
      "Trinkst du keinen Kaffee"
     ]
    },
    {
     "q": "… – Nein, ich bin kein Österreicher, ich bin Schweizer.",
     "pre": "",
     "end": "?",
     "ok": [
      "Sind Sie Österreicher",
      "Bist du Österreicher",
      "Sind Sie kein Österreicher",
      "Bist du kein Österreicher"
     ]
    },
    {
     "q": "… – Ja, sie ist Ärztin.",
     "pre": "",
     "end": "?",
     "ok": [
      "Ist sie Ärztin"
     ]
    },
    {
     "q": "… – Ja, wir spielen jeden Samstag Fußball.",
     "pre": "",
     "end": "?",
     "ok": [
      "Spielt ihr jeden Samstag Fußball",
      "Spielen Sie jeden Samstag Fußball"
     ]
    },
    {
     "q": "… – Nein, sie haben kein Auto.",
     "pre": "",
     "end": "?",
     "ok": [
      "Haben sie ein Auto",
      "Haben sie kein Auto"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "select",
   "title": "Wo ist das Verb?",
   "instr": "Wähle das konjugierte Verb im Satz.",
   "source": {
    "chapter": 11,
    "exercise": "3a"
   },
   "items": [
    {
     "q": "Das ist dein Fahrrad.",
     "options": [
      "Das",
      "ist",
      "dein",
      "Fahrrad"
     ],
     "ok": [
      "ist"
     ]
    },
    {
     "q": "Der Film beginnt um acht.",
     "options": [
      "Der",
      "Film",
      "beginnt",
      "um",
      "acht"
     ],
     "ok": [
      "beginnt"
     ]
    },
    {
     "q": "Mia lernt Klavier.",
     "options": [
      "Mia",
      "lernt",
      "Klavier"
     ],
     "ok": [
      "lernt"
     ]
    },
    {
     "q": "Ihr seid sehr müde.",
     "options": [
      "Ihr",
      "seid",
      "sehr",
      "müde"
     ],
     "ok": [
      "seid"
     ]
    },
    {
     "q": "Dein Bruder heißt Malik.",
     "options": [
      "Dein",
      "Bruder",
      "heißt",
      "Malik"
     ],
     "ok": [
      "heißt"
     ]
    },
    {
     "q": "Du hast einen Hund.",
     "options": [
      "Du",
      "hast",
      "einen",
      "Hund"
     ],
     "ok": [
      "hast"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Aus der Aussage wird eine Frage",
   "instr": "Schreib die Ja/Nein-Frage. Das Verb kommt auf Position 1.",
   "source": {
    "chapter": 11,
    "exercise": "3b"
   },
   "items": [
    {
     "q": "Das ist dein Fahrrad.",
     "pre": "",
     "end": "?",
     "ok": [
      "Ist das dein Fahrrad"
     ]
    },
    {
     "q": "Der Film beginnt um acht.",
     "pre": "",
     "end": "?",
     "ok": [
      "Beginnt der Film um acht"
     ]
    },
    {
     "q": "Mia lernt Klavier.",
     "pre": "",
     "end": "?",
     "ok": [
      "Lernt Mia Klavier"
     ]
    },
    {
     "q": "Ihr seid sehr müde.",
     "pre": "",
     "end": "?",
     "ok": [
      "Seid ihr sehr müde"
     ]
    },
    {
     "q": "Dein Bruder heißt Malik.",
     "pre": "",
     "end": "?",
     "ok": [
      "Heißt dein Bruder Malik"
     ]
    },
    {
     "q": "Du hast einen Hund.",
     "pre": "",
     "end": "?",
     "ok": [
      "Hast du einen Hund"
     ]
    }
   ]
  },
  {
   "id": "u7",
   "type": "match",
   "title": "Welche Antwort passt?",
   "instr": "Ordne jeder Frage die passende Antwort zu. Achte auf ja, nein und doch.",
   "source": {
    "chapter": 11,
    "exercise": "4"
   },
   "items": [
    {
     "l": "Spielst du Schach?",
     "r": "Ja, aber ich verliere immer gegen meinen Opa."
    },
    {
     "l": "Tanzt du gern?",
     "r": "Na ja, es geht. Ich singe lieber."
    },
    {
     "l": "Hast du ein Haustier?",
     "r": "Nein, meine Wohnung ist zu klein."
    },
    {
     "l": "Arbeitest du nicht bei der Post?",
     "r": "Doch, schon seit fünf Jahren – als Briefträger."
    },
    {
     "l": "Bist du Frau Lindqvist?",
     "r": "Nein, ich heiße Okonkwo."
    },
    {
     "l": "Kommst du nicht mit ins Schwimmbad?",
     "r": "Doch, aber erst um drei."
    }
   ]
  },
  {
   "id": "u2",
   "type": "choice",
   "title": "Ja, nein oder doch?",
   "instr": "Lies den Text. Dann wähle für jede Frage die richtige Antwort: ja, nein oder doch.",
   "source": {
    "chapter": 11,
    "exercise": "5"
   },
   "before": {
    "type": "cards",
    "title": "Neu in Leipzig",
    "items": [
     {
      "t": "Wanjiru Kamau",
      "k": "d",
      "icon": "user-round",
      "p": "Wanjiru ist 29 und kommt aus Nairobi. Seit drei Wochen wohnt sie in Leipzig, in einer kleinen Wohnung im Zentrum. Sie ist Köchin und arbeitet in einem Hotelrestaurant. Sie spricht Englisch, Suaheli und ein bisschen Deutsch. Ein Auto hat sie nicht: Sie fährt jeden Tag mit dem Fahrrad zur Arbeit. Abends geht sie oft im Park joggen. Ihre Eltern und Geschwister leben in Kenia."
     }
    ]
   },
   "items": [
    "Spricht Wanjiru kein Englisch? – ((Doch|Ja|Nein)).",
    "Wohnt sie im Zentrum? – ((Ja|Nein|Doch)).",
    "Fährt sie nicht mit dem Bus zur Arbeit? – ((Nein|Ja|Doch)).",
    "Hat sie keine Arbeit? – ((Doch|Ja|Nein)).",
    "Wohnt ihre Familie in Leipzig? – ((Nein|Ja|Doch)).",
    "Geht sie abends oft joggen? – ((Ja|Nein|Doch)).",
    "Lebt sie schon lange in Leipzig? – ((Nein|Ja|Doch))."
   ],
   "perGap": true
  },
  {
   "id": "u8",
   "type": "type",
   "title": "Höfliche Bitten",
   "instr": "Schreib eine höfliche Bitte mit Sie und bitte. Benutze das Verb in Klammern: würden oder könnten.",
   "source": {
    "chapter": 11,
    "exercise": "6"
   },
   "items": [
    {
     "q": "(mir das Salz reichen) – würden",
     "pre": "",
     "end": "?",
     "ok": [
      "Würden Sie mir bitte das Salz reichen",
      "Würden Sie mir das Salz bitte reichen",
      "Würden Sie mir das Salz reichen, bitte"
     ]
    },
    {
     "q": "(mir das Salz reichen) – könnten",
     "pre": "",
     "end": "?",
     "ok": [
      "Könnten Sie mir bitte das Salz reichen",
      "Könnten Sie mir das Salz bitte reichen",
      "Könnten Sie mir das Salz reichen, bitte"
     ]
    },
    {
     "q": "(die Tür aufmachen) – würden",
     "pre": "",
     "end": "?",
     "ok": [
      "Würden Sie bitte die Tür aufmachen",
      "Würden Sie die Tür bitte aufmachen",
      "Würden Sie die Tür aufmachen, bitte"
     ]
    },
    {
     "q": "(die Tür aufmachen) – könnten",
     "pre": "",
     "end": "?",
     "ok": [
      "Könnten Sie bitte die Tür aufmachen",
      "Könnten Sie die Tür bitte aufmachen",
      "Könnten Sie die Tür aufmachen, bitte"
     ]
    },
    {
     "q": "(mir Ihren Kuli leihen) – würden",
     "pre": "",
     "end": "?",
     "ok": [
      "Würden Sie mir bitte Ihren Kuli leihen",
      "Würden Sie mir Ihren Kuli bitte leihen",
      "Würden Sie mir Ihren Kuli leihen, bitte"
     ]
    },
    {
     "q": "(mir Ihren Kuli leihen) – könnten",
     "pre": "",
     "end": "?",
     "ok": [
      "Könnten Sie mir bitte Ihren Kuli leihen",
      "Könnten Sie mir Ihren Kuli bitte leihen",
      "Könnten Sie mir Ihren Kuli leihen, bitte"
     ]
    },
    {
     "q": "(das Radio leiser stellen) – würden",
     "pre": "",
     "end": "?",
     "ok": [
      "Würden Sie bitte das Radio leiser stellen",
      "Würden Sie das Radio bitte leiser stellen",
      "Würden Sie das Radio leiser stellen, bitte"
     ]
    },
    {
     "q": "(das Radio leiser stellen) – könnten",
     "pre": "",
     "end": "?",
     "ok": [
      "Könnten Sie bitte das Radio leiser stellen",
      "Könnten Sie das Radio bitte leiser stellen",
      "Könnten Sie das Radio leiser stellen, bitte"
     ]
    },
    {
     "q": "(mir den Weg zum Bahnhof zeigen) – würden",
     "pre": "",
     "end": "?",
     "ok": [
      "Würden Sie mir bitte den Weg zum Bahnhof zeigen",
      "Würden Sie mir den Weg zum Bahnhof bitte zeigen",
      "Würden Sie mir den Weg zum Bahnhof zeigen, bitte"
     ]
    },
    {
     "q": "(mir den Weg zum Bahnhof zeigen) – könnten",
     "pre": "",
     "end": "?",
     "ok": [
      "Könnten Sie mir bitte den Weg zum Bahnhof zeigen",
      "Könnten Sie mir den Weg zum Bahnhof bitte zeigen",
      "Könnten Sie mir den Weg zum Bahnhof zeigen, bitte"
     ]
    },
    {
     "q": "(mir Ihren Namen buchstabieren) – würden",
     "pre": "",
     "end": "?",
     "ok": [
      "Würden Sie mir bitte Ihren Namen buchstabieren",
      "Würden Sie mir Ihren Namen bitte buchstabieren",
      "Würden Sie mir Ihren Namen buchstabieren, bitte"
     ]
    },
    {
     "q": "(mir Ihren Namen buchstabieren) – könnten",
     "pre": "",
     "end": "?",
     "ok": [
      "Könnten Sie mir bitte Ihren Namen buchstabieren",
      "Könnten Sie mir Ihren Namen bitte buchstabieren",
      "Könnten Sie mir Ihren Namen buchstabieren, bitte"
     ]
    }
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Echt? Frag nach!",
   "instr": "Jemand erzählt dir etwas über Tomasz. Du kannst es kaum glauben und fragst nach. Schreib die Ja/Nein-Frage.",
   "source": {
    "chapter": 11,
    "training": "Ja-/Nein-Fragen und Antworten"
   },
   "items": [
    {
     "q": "Er hat vier Schwestern.",
     "pre": "Echt?",
     "end": "?",
     "ok": [
      "Hat er vier Schwestern",
      "Hat er wirklich vier Schwestern"
     ]
    },
    {
     "q": "Er fährt jeden Tag dreißig Kilometer Rad.",
     "pre": "Echt?",
     "end": "?",
     "ok": [
      "Fährt er jeden Tag dreißig Kilometer Rad",
      "Fährt er wirklich jeden Tag dreißig Kilometer Rad"
     ]
    },
    {
     "q": "Er wohnt auf einem Schiff.",
     "pre": "Echt?",
     "end": "?",
     "ok": [
      "Wohnt er auf einem Schiff",
      "Wohnt er wirklich auf einem Schiff"
     ]
    },
    {
     "q": "Er spricht Japanisch.",
     "pre": "Echt?",
     "end": "?",
     "ok": [
      "Spricht er Japanisch",
      "Spricht er wirklich Japanisch"
     ]
    },
    {
     "q": "Er ist erst neunzehn.",
     "pre": "Echt?",
     "end": "?",
     "ok": [
      "Ist er erst neunzehn",
      "Ist er wirklich erst neunzehn"
     ]
    },
    {
     "q": "Er isst jeden Morgen Fisch.",
     "pre": "Echt?",
     "end": "?",
     "ok": [
      "Isst er jeden Morgen Fisch",
      "Isst er wirklich jeden Morgen Fisch"
     ]
    },
    {
     "q": "Er schläft nur vier Stunden.",
     "pre": "Echt?",
     "end": "?",
     "ok": [
      "Schläft er nur vier Stunden",
      "Schläft er wirklich nur vier Stunden"
     ]
    },
    {
     "q": "Er arbeitet als Clown.",
     "pre": "Echt?",
     "end": "?",
     "ok": [
      "Arbeitet er als Clown",
      "Arbeitet er wirklich als Clown"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Echt? Frag nach!",
  "intro": "Jemand erzählt dir etwas Unglaubliches über Tomasz. Frag mit einer Ja/Nein-Frage nach – dann hörst du eine mögliche Antwort.",
  "altLabel": "Antwort",
  "items": [
   {
    "cue": [
     [
      "n",
      "user-round",
      "er"
     ],
     [
      "x",
      "users",
      "vier Schwestern haben"
     ]
    ],
    "say": "Echt? {v:Hat} er vier Schwestern?",
    "alt": "Ja, und einen Bruder."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "er"
     ],
     [
      "x",
      "bike",
      "jeden Tag dreißig Kilometer Rad fahren"
     ]
    ],
    "say": "Echt? {v:Fährt} er jeden Tag dreißig Kilometer Rad?",
    "alt": "Ja, zur Arbeit und zurück."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "er"
     ],
     [
      "x",
      "ship",
      "auf einem Schiff wohnen"
     ]
    ],
    "say": "Echt? {v:Wohnt} er auf einem Schiff?",
    "alt": "Ja, auf einem Hausboot."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "er"
     ],
     [
      "x",
      "languages",
      "Japanisch sprechen"
     ]
    ],
    "say": "Echt? {v:Spricht} er Japanisch?",
    "alt": "Ja, ziemlich gut."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "er"
     ],
     [
      "x",
      "cake",
      "erst neunzehn sein"
     ]
    ],
    "say": "Echt? {v:Ist} er erst neunzehn?",
    "alt": "Ja, er sieht nur älter aus."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "er"
     ],
     [
      "x",
      "fish",
      "jeden Morgen Fisch essen"
     ]
    ],
    "say": "Echt? {v:Isst} er jeden Morgen Fisch?",
    "alt": "Ja, mit Reis."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "er"
     ],
     [
      "x",
      "moon",
      "nur vier Stunden schlafen"
     ]
    ],
    "say": "Echt? {v:Schläft} er nur vier Stunden?",
    "alt": "Nein, das stimmt nicht. Er schläft acht Stunden."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "er"
     ],
     [
      "x",
      "party-popper",
      "als Clown arbeiten"
     ]
    ],
    "say": "Echt? {v:Arbeitet} er als Clown?",
    "alt": "Ja, im Zirkus."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "er"
     ],
     [
      "b",
      "car",
      "kein Auto haben"
     ]
    ],
    "say": "{v:Hat} er wirklich kein Auto?",
    "alt": "{e:Doch}, aber er fährt lieber Rad."
   }
  ]
 },
 "source": {
  "chapter": 11,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky() + K.shadow(166) + K.shadow(370) +
    K.person({ x: 166, shirt: 'var(--nom)', skin: 3, hair: 'curly', hc: 'var(--hair2)', armR: 'out', face: 'open',
      extra: '<circle cx="78" cy="-100" r="14" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><path d="M66 -104q12 6 24 0M72 -113q6 10 0 26" stroke="var(--ink)" stroke-width="1.6" fill="none"/>' }) +
    K.person({ x: 370, shirt: 'var(--dat)', skin: 1, hair: 'long', hc: 'var(--hair2)', armL: 'wave', armR: 'up' }) +
    K.tag(212, 44, 'ja', 'das') + K.tag(270, 44, 'nein', 'die') + K.tag(338, 44, 'doch', 'der') +
    K.bubble(150, 102, '*Kommst* du mit?', { tail: 'c' }) + K.bubble(380, 124, 'Ja, gern!', { tail: 'c' }),
    'Ein Junge mit Ball fragt: Kommst du mit? Ein Mädchen antwortet: Ja, gern!') }));
