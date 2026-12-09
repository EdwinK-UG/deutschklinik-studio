/* Kapitel 5 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 5,
 "level": "A1",
 "group": "Können, müssen, dürfen: Modalverben",
 "title": "Modalverben: Formen und Satzklammer",
 "kicker": "Ich kann heute nicht kommen.",
 "intro": "Modalverben wie können, müssen oder wollen verändern die Bedeutung von einem anderen Verb. Das Modalverb steht auf Position 2 und hat die Personalform. Das zweite Verb steht im Infinitiv am Ende vom Satz.",
 "hero": "Ich {v:kann} gut {t:schwimmen}.",
 "lemmas": {
  "kann": "können",
  "kannst": "können",
  "Kannst": "können",
  "könnt": "können",
  "Könnt": "können",
  "muss": "müssen",
  "musst": "müssen",
  "Musst": "müssen",
  "darf": "dürfen",
  "darfst": "dürfen",
  "will": "wollen",
  "willst": "wollen",
  "soll": "sollen",
  "sollst": "sollen",
  "möchte": [
   "möchten",
   "mögen"
  ],
  "möchtest": [
   "möchten",
   "mögen"
  ]
 },
 "understand": [
  {
   "type": "grid",
   "title": "Alle Formen im Präsens",
   "head": [
    "",
    "können",
    "müssen",
    "dürfen",
    "wollen",
    "sollen",
    "möchten"
   ],
   "rows": [
    [
     "ich",
     "k{e:a}nn",
     "m{e:u}ss",
     "d{e:a}rf",
     "w{e:i}ll",
     "soll",
     "möchte"
    ],
    [
     "du",
     "k{e:a}nnst",
     "m{e:u}sst",
     "d{e:a}rfst",
     "w{e:i}llst",
     "sollst",
     "möchtest"
    ],
    [
     "er · sie · es · man",
     "k{e:a}nn",
     "m{e:u}ss",
     "d{e:a}rf",
     "w{e:i}ll",
     "soll",
     "möchte"
    ],
    [
     "wir",
     "können",
     "müssen",
     "dürfen",
     "wollen",
     "sollen",
     "möchten"
    ],
    [
     "ihr",
     "könnt",
     "müsst",
     "dürft",
     "wollt",
     "sollt",
     "möchtet"
    ],
    [
     "sie · Sie",
     "können",
     "müssen",
     "dürfen",
     "wollen",
     "sollen",
     "möchten"
    ]
   ],
   "hl": [
    0,
    2
   ],
   "foot": "Im <b>Singular</b> haben können, müssen, dürfen und wollen einen anderen Vokal als im Infinitiv: k<b>a</b>nn, m<b>u</b>ss, d<b>a</b>rf, w<b>i</b>ll. sollen und möchten behalten ihren Vokal."
  },
  {
   "type": "merk",
   "text": "ich und er/sie/es/man sind gleich – ohne Endung: ich {e:kann}, sie {e:kann}, man {e:kann}. Auch: ich {e:möchte} = er {e:möchte} (kein -t)."
  },
  {
   "type": "cards",
   "title": "Was bedeuten die Modalverben?",
   "min": "11rem",
   "items": [
    {
     "t": "können",
     "k": "n",
     "icon": "dumbbell",
     "p": "Fähigkeit oder Möglichkeit",
     "ex": "Kato {v:kann} gut {t:kochen}."
    },
    {
     "t": "müssen",
     "k": "d",
     "icon": "alarm-clock",
     "p": "Es ist nötig, es gibt keine andere Möglichkeit.",
     "ex": "Ich {v:muss} um sechs {t:aufstehen}."
    },
    {
     "t": "dürfen",
     "k": "ok",
     "icon": "circle-check",
     "p": "Erlaubnis – oder mit nicht: Verbot",
     "ex": "Hier {v:darf} man nicht {t:parken}."
    },
    {
     "t": "wollen",
     "k": "a",
     "icon": "target",
     "p": "Ein starker Wunsch, ein Plan",
     "ex": "Wir {v:wollen} ein Haus {t:kaufen}."
    },
    {
     "t": "sollen",
     "k": "b",
     "icon": "message-square",
     "p": "Eine andere Person sagt, was ich tun soll.",
     "ex": "Die Ärztin sagt, ich {v:soll} viel {t:trinken}."
    },
    {
     "t": "möchten",
     "k": "f",
     "icon": "heart",
     "p": "Ein höflicher Wunsch",
     "ex": "{v:Möchtest} du etwas {t:trinken}?"
    }
   ],
   "foot": "Mehr zur Bedeutung findest du in den Kapiteln 6 und 7. Hier geht es um die Formen und um die Position im Satz."
  },
  {
   "type": "slots",
   "title": "Die Satzklammer",
   "rows": [
    [
     [
      "Wir",
      "n",
      "Position 1"
     ],
     [
      "wollen",
      "v",
      "Position 2"
     ],
     [
      "morgen",
      "x",
      ""
     ],
     [
      "ans Meer",
      "x",
      ""
     ],
     [
      "fahren",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Am Abend",
      "x",
      "Position 1"
     ],
     [
      "muss",
      "v",
      "Position 2"
     ],
     [
      "Lena",
      "n",
      ""
     ],
     [
      "noch",
      "x",
      ""
     ],
     [
      "lernen",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Heute",
      "x",
      "Position 1"
     ],
     [
      "kann",
      "v",
      "Position 2"
     ],
     [
      "ich",
      "n",
      ""
     ],
     [
      "leider nicht",
      "x",
      ""
     ],
     [
      "kommen",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Wann",
      "x",
      "Position 1"
     ],
     [
      "darfst",
      "v",
      "Position 2"
     ],
     [
      "du",
      "n",
      ""
     ],
     [
      "Auto",
      "x",
      ""
     ],
     [
      "fahren",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Soll",
      "v",
      "Position 1"
     ],
     [
      "ich",
      "n",
      ""
     ],
     [
      "das Fenster",
      "x",
      ""
     ],
     [
      "aufmachen",
      "vt",
      "Ende"
     ]
    ]
   ],
   "note": "Das Modalverb hat die Personalform und steht auf <b>Position 2</b>. Auf Position 1 kann das Subjekt, eine Zeitangabe oder ein Fragewort stehen. Der <b>Infinitiv</b> steht immer am <b>Ende</b>. Alles andere (auch <b>nicht</b>) steht in der Mitte. Bei Ja/Nein-Fragen steht das Modalverb auf Position 1."
  },
  {
   "type": "merk",
   "text": "{v:Modalverb} auf Position 2 – {t:Infinitiv} ans Ende: Ich {v:kann} heute nicht {t:kommen}."
  },
  {
   "type": "note",
   "title": "Trennbare Verben am Ende",
   "text": "Ein trennbares Verb steht nach dem Modalverb am Ende wieder zusammen: Ich stehe früh auf. → Ich {v:muss} früh {t:aufstehen}. Er ruft an. → Er {v:will} {t:anrufen}."
  },
  {
   "type": "note",
   "title": "man",
   "text": "man bedeutet: alle Leute, jede Person. Das Verb hat die gleiche Form wie bei er/sie/es: Hier {v:darf} man nicht {t:rauchen}. Im Museum {v:muss} man leise {t:sein}."
  },
  {
   "type": "note",
   "title": "Manchmal ohne Infinitiv",
   "text": "Wenn klar ist, welches Verb gemeint ist, kann der Infinitiv fehlen: Ich {v:muss} jetzt nach Hause. (= gehen) {v:Kannst} du Spanisch? (= sprechen) Ich {v:möchte} einen Tee. (= haben) Wir {v:wollen} ans Meer. (= fahren)"
  }
 ],
 "examples": [
  "Ich {v:kann} heute nicht {t:kommen}.",
  "{v:Musst} du morgen {t:arbeiten}?",
  "Hier {v:darf} man nicht {t:parken}.",
  "Im Sommer {v:wollen} wir nach Italien {t:fahren}.",
  "Du {v:sollst} deine Mutter {t:anrufen}.",
  "Was {v:möchtest} du {t:trinken}?",
  "{v:Könnt} ihr mir {t:helfen}?",
  "Mein Bruder {v:will} jetzt ins Kino."
 ],
 "exercises": [
  {
   "id": "u3",
   "type": "fill",
   "title": "In der WG: möchten, können, müssen",
   "instr": "Amara, Jonas, Lena und Kato wohnen zusammen. Ergänze das Modalverb aus der Klammer in der richtigen Form.",
   "source": {
    "chapter": 5,
    "exercise": "1"
   },
   "items": [
    "(möchten) Amara: Was [[möchtet]] ihr heute Abend kochen?",
    "(möchten) Jonas: Ich [[möchte]] ein Curry. Aber Lena [[möchte]] lieber eine Suppe.",
    "(möchten) Lena: Ja, ich [[möchte]] Kürbissuppe. Und du, Kato? Was [[möchtest]] du?",
    "(möchten) Kato: Wir [[möchten]] alle etwas anderes. Bestellen wir doch Pizza!",
    "(möchten) Amara: Typisch! Meine Mitbewohner [[möchten]] nie dasselbe.",
    "(können) Jonas: Ich [[kann]] super Pfannkuchen machen!",
    "(können) Lena: Du [[kannst]] Pfannkuchen machen, aber ich [[kann]] Brot backen.",
    "(können) Amara: [[Könnt]] ihr auch einen Kuchen für Samstag backen?",
    "(können) Lena: Klar, wir [[können]] zusammen einen Schokoladenkuchen backen. Und Kato [[kann]] ihn dekorieren.",
    "(können) Amara: Toll! Meine Mitbewohner [[können]] einfach alles.",
    "(müssen) Amara: Am Samstag kommen Gäste. Wir [[müssen]] alle putzen.",
    "(müssen) Amara: Kato, du [[musst]] das Bad sauber machen. Jonas und Lena, ihr [[müsst]] die Küche putzen.",
    "(müssen) Lena: [[Müssen]] wir auch die Fenster putzen?",
    "(müssen) Jonas: Und was [[muss]] Amara machen? – Amara: Ich [[muss]] einkaufen und das Essen vorbereiten."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Pläne, Regeln, Ratschläge: wollen, dürfen, sollen",
   "instr": "Ergänze das Modalverb aus der Klammer in der richtigen Form.",
   "source": {
    "chapter": 5,
    "exercise": "1"
   },
   "items": [
    "(wollen) Kato: Wohin [[wollt]] ihr im Sommer fahren?",
    "(wollen) Jonas und Lena: Wir [[wollen]] in die Berge fahren und wandern.",
    "(wollen) Kato: Lena, [[willst]] du wirklich wandern? Du bist doch immer so müde!",
    "(wollen) Lena: Doch, ich [[will]] fit werden! Aber Jonas [[will]] nur in der Hütte schlafen.",
    "(wollen) Kato: Meine Freunde [[wollen]] immer etwas Neues ausprobieren.",
    "(dürfen) Bademeister: Hallo, du [[darfst]] hier nicht vom Rand springen!",
    "(dürfen) Femi: Warum [[darf]] ich das nicht?",
    "(dürfen) Bademeister: Das Wasser ist hier nicht tief genug. – Femi: Und [[darf]] meine kleine Schwester hier schwimmen?",
    "(dürfen) Bademeister: Ja, aber ihr [[dürft]] nicht rennen und ihr [[dürft]] keine Flaschen aus Glas mitnehmen.",
    "(dürfen) Femi: Und wo [[dürfen]] wir springen? – Bademeister: Dort drüben. Da [[dürfen]] alle Kinder springen.",
    "(sollen) Herr Ito: Die Ärztin sagt, ich [[soll]] mehr Wasser trinken.",
    "(sollen) Frau Ito: Und du [[sollst]] weniger Kaffee trinken, oder?",
    "(sollen) Herr Ito: Ja. Und was [[soll]] ich jetzt mit dem ganzen Kaffee machen? [[Sollen]] wir ihn den Nachbarn schenken?"
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "select",
   "title": "Welche Person passt?",
   "instr": "Welche Pronomen passen zur Form vom Modalverb? Wähle alle passenden Pronomen.",
   "source": {
    "chapter": 5,
    "exercise": "2"
   },
   "items": [
    {
     "q": "… möchte im Juli Urlaub machen.",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "ich",
      "er / sie / es / man"
     ]
    },
    {
     "q": "… kann am Wochenende kommen.",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "ich",
      "er / sie / es / man"
     ]
    },
    {
     "q": "… wollen ein Auto kaufen.",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "wir",
      "sie / Sie"
     ]
    },
    {
     "q": "… dürft heute länger bleiben.",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "ihr"
     ]
    },
    {
     "q": "… müsst die Hausaufgaben machen.",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "ihr"
     ]
    },
    {
     "q": "… können gut Englisch.",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "wir",
      "sie / Sie"
     ]
    },
    {
     "q": "… muss morgen früh zum Arzt.",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "ich",
      "er / sie / es / man"
     ]
    },
    {
     "q": "… darfst hier nicht rauchen.",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "du"
     ]
    },
    {
     "q": "… will Pilotin werden.",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "ich",
      "er / sie / es / man"
     ]
    },
    {
     "q": "… sollt um acht Uhr da sein.",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "ihr"
     ]
    },
    {
     "q": "… möchtest einen Kaffee, oder?",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "du"
     ]
    },
    {
     "q": "… soll die Medizin nehmen.",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "ich",
      "er / sie / es / man"
     ]
    },
    {
     "q": "… dürfen im Garten spielen.",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "wir",
      "sie / Sie"
     ]
    },
    {
     "q": "… könnt mir bestimmt helfen.",
     "options": [
      "ich",
      "du",
      "er / sie / es / man",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "ihr"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "type": "order",
   "title": "Die Satzklammer bauen",
   "instr": "Tippe die Teile in der richtigen Reihenfolge an. Der große Anfangsbuchstabe zeigt den Satzanfang. Modalverb auf Position 2, Infinitiv ans Ende!",
   "source": {
    "chapter": 5,
    "exercise": "3"
   },
   "items": [
    {
     "tiles": [
      "Am Samstag",
      "wir",
      "früh",
      "müssen",
      "aufstehen"
     ],
     "ok": [
      "Am Samstag müssen wir früh aufstehen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "ein Fahrrad",
      "Mein Sohn",
      "kaufen",
      "will"
     ],
     "ok": [
      "Mein Sohn will ein Fahrrad kaufen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "tanzen",
      "Meine Oma",
      "kann",
      "sehr gut"
     ],
     "ok": [
      "Meine Oma kann sehr gut tanzen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "ich",
      "lange",
      "Heute",
      "fernsehen",
      "darf"
     ],
     "ok": [
      "Heute darf ich lange fernsehen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "möchte",
      "ein Buch",
      "Am Abend",
      "lesen",
      "ich"
     ],
     "ok": [
      "Am Abend möchte ich ein Buch lesen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "den Arzt",
      "Du",
      "anrufen",
      "sollst"
     ],
     "ok": [
      "Du sollst den Arzt anrufen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "muss",
      "am Wochenende",
      "Leider",
      "arbeiten",
      "ich"
     ],
     "ok": [
      "Leider muss ich am Wochenende arbeiten"
     ],
     "end": "."
    },
    {
     "tiles": [
      "helfen",
      "du",
      "mir",
      "Kannst"
     ],
     "ok": [
      "Kannst du mir helfen"
     ],
     "end": "?"
    }
   ]
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Mit Modalverb, bitte!",
   "instr": "Schreib den Satz mit dem Modalverb aus der Klammer. Der Anfang vom Satz bleibt gleich. Das Verb aus dem Satz kommt im Infinitiv ans Ende.",
   "source": {
    "chapter": 5,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Ich schwimme jeden Tag. (wollen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich will jeden Tag schwimmen"
     ]
    },
    {
     "q": "Wir tanzen heute. (können)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir können heute tanzen"
     ]
    },
    {
     "q": "Du rauchst hier nicht. (dürfen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Du darfst hier nicht rauchen"
     ]
    },
    {
     "q": "Er arbeitet am Sonntag. (müssen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Er muss am Sonntag arbeiten"
     ]
    },
    {
     "q": "Ihr ruft die Oma an. (sollen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihr sollt die Oma anrufen"
     ]
    },
    {
     "q": "Lernst du Gitarre? (möchten)",
     "pre": "",
     "end": "?",
     "ok": [
      "Möchtest du Gitarre lernen"
     ]
    },
    {
     "q": "Heute kocht Papa. (müssen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Heute muss Papa kochen"
     ]
    },
    {
     "q": "Man parkt hier nicht. (dürfen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Man darf hier nicht parken"
     ]
    },
    {
     "q": "Wann kommt ihr? (können)",
     "pre": "",
     "end": "?",
     "ok": [
      "Wann könnt ihr kommen"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "type",
   "title": "In der Stadtbibliothek",
   "instr": "Frau Okafor möchte Bücher ausleihen. Schreib Sätze mit dem Modalverb in der richtigen Form. Beginne mit dem ersten Wort aus der Liste. Bei einer Ja/Nein-Frage steht das Modalverb am Anfang.",
   "source": {
    "chapter": 5,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Frau Okafor – möchten: ich • einen Bibliotheksausweis • machen",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich möchte einen Bibliotheksausweis machen"
     ]
    },
    {
     "q": "Bibliothekar – müssen: Sie • dieses Formular • ausfüllen",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie müssen dieses Formular ausfüllen"
     ]
    },
    {
     "q": "Frau Okafor – können: ich • das Formular • zu Hause • ausfüllen • ? (Ja/Nein-Frage)",
     "pre": "",
     "end": "?",
     "ok": [
      "Kann ich das Formular zu Hause ausfüllen",
      "Kann ich zu Hause das Formular ausfüllen"
     ]
    },
    {
     "q": "Bibliothekar – dürfen: man • hier • nicht • telefonieren",
     "pre": "",
     "end": ".",
     "ok": [
      "Man darf hier nicht telefonieren"
     ]
    },
    {
     "q": "Frau Okafor – sollen: wann • ich • die Bücher • zurückbringen • ?",
     "pre": "",
     "end": "?",
     "ok": [
      "Wann soll ich die Bücher zurückbringen"
     ]
    },
    {
     "q": "Bibliothekar – wollen: Sie • auch • Filme • ausleihen • ? (Ja/Nein-Frage)",
     "pre": "",
     "end": "?",
     "ok": [
      "Wollen Sie auch Filme ausleihen"
     ]
    },
    {
     "q": "Frau Okafor – können: meine Kinder • auch • einen Ausweis • bekommen • ? (Ja/Nein-Frage)",
     "pre": "",
     "end": "?",
     "ok": [
      "Können meine Kinder auch einen Ausweis bekommen",
      "Können auch meine Kinder einen Ausweis bekommen"
     ]
    }
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Ich aber schon!",
   "instr": "Antworte positiv, ohne nicht. Beginne mit Ich. Beispiel: Wir können nicht singen. Und du? → Ich kann singen.",
   "source": {
    "chapter": 5,
    "training": "Modalverben: Konjugation"
   },
   "items": [
    {
     "q": "Wir können nicht kochen. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich kann kochen",
      "Ich kann aber kochen"
     ]
    },
    {
     "q": "Wir müssen heute nicht lernen. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich muss heute lernen",
      "Ich muss aber heute lernen"
     ]
    },
    {
     "q": "Wir wollen nicht schwimmen. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich will schwimmen",
      "Ich will aber schwimmen"
     ]
    },
    {
     "q": "Wir dürfen nicht lange aufbleiben. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich darf lange aufbleiben",
      "Ich darf aber lange aufbleiben"
     ]
    },
    {
     "q": "Wir sollen heute nicht arbeiten. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich soll heute arbeiten",
      "Ich soll aber heute arbeiten"
     ]
    },
    {
     "q": "Wir möchten nicht tanzen. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich möchte tanzen",
      "Ich möchte aber tanzen"
     ]
    },
    {
     "q": "Wir können nicht Ski fahren. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich kann Ski fahren",
      "Ich kann aber Ski fahren"
     ]
    },
    {
     "q": "Wir müssen nicht putzen. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich muss putzen",
      "Ich muss aber putzen"
     ]
    },
    {
     "q": "Wir wollen heute nicht ausgehen. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich will heute ausgehen",
      "Ich will aber heute ausgehen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Ich aber schon!",
  "intro": "Die anderen können oder müssen etwas nicht. Bei dir ist es anders. Antworte schnell mit ich und dem Modalverb. Sag die Antwort laut, dann prüf dich.",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir können nicht kochen. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich …"
     ]
    ],
    "say": "Ich {v:kann} {t:kochen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir müssen heute nicht lernen. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich …"
     ]
    ],
    "say": "Ich {v:muss} heute {t:lernen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir wollen nicht schwimmen. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich …"
     ]
    ],
    "say": "Ich {v:will} {t:schwimmen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir dürfen nicht lange aufbleiben. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich …"
     ]
    ],
    "say": "Ich {v:darf} lange {t:aufbleiben}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir sollen heute nicht arbeiten. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich …"
     ]
    ],
    "say": "Ich {v:soll} heute {t:arbeiten}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir möchten nicht tanzen. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich …"
     ]
    ],
    "say": "Ich {v:möchte} {t:tanzen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir können nicht Ski fahren. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich …"
     ]
    ],
    "say": "Ich {v:kann} Ski {t:fahren}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir müssen nicht putzen. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich …"
     ]
    ],
    "say": "Ich {v:muss} {t:putzen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir wollen heute nicht ausgehen. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich …"
     ]
    ],
    "say": "Ich {v:will} heute {t:ausgehen}."
   }
  ]
 },
 "source": {
  "chapter": 5,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => {
    const dot = (x, y, t, c) => { const r = Math.max(26, t.length * 5.2 + 9); return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="var(--${c}-s)" stroke="var(--${c})" stroke-width="2"/><text y="6" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="17" fill="var(--${c})">${t}</text></g>`; };
    const line = (x, y) => K.arrow(`M260 150L${x} ${y}`, 'var(--faint)');
    return K.svg(K.room(false) + `<circle cx="260" cy="170" r="128" fill="var(--sun)" opacity=".12"/>` +
      line(108, 84) + line(84, 186) + line(122, 270) + line(412, 84) + line(436, 186) + line(398, 270) + K.shadow(260) +
      K.person({ x: 260, shirt: 'var(--ac)', skin: 3, hair: 'curly', hc: 'var(--hair3)', armL: 'hip', armR: 'up', face: 'open' }) +
      dot(108, 84, 'kann', 'nom') + dot(84, 186, 'muss', 'dat') + dot(122, 270, 'darf', 'der') + dot(412, 84, 'will', 'akk') + dot(436, 186, 'soll', 'die') + dot(398, 270, 'möchte', 'das'),
      'Eine Person in der Mitte, um sie herum die Modalverben kann, muss, darf, will, soll und möchte.');
  } }));
