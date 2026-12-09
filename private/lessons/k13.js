/* Kapitel 13 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 13,
 "level": "A2",
 "group": "Satzbau und Nebensätze",
 "title": "Die Satzklammer: Verb auf Position 2, Teil 2 am Ende",
 "kicker": "Ich muss heute noch Brot kaufen.",
 "intro": "Viele Sätze haben <b>zwei feste Plätze</b>: Das konjugierte Verb steht auf <b>Position 2</b>, der zweite Teil – Infinitiv, Vorsilbe, Partizip, Adjektiv oder Nomen – steht <b>ganz am Ende</b>. Alles andere steht dazwischen. Man nennt das die <b>Satzklammer</b>.",
 "hero": "Am Samstag {v:gehen} wir {t:schwimmen}.",
 "lemmas": {
  "gehen": "gehen",
  "muss": "müssen",
  "backen": "backen",
  "steht": "stehen",
  "hat": "haben",
  "gearbeitet": "arbeiten",
  "ist": "sein",
  "spielt": "spielen",
  "gespielt": "spielen",
  "möchte": "mögen",
  "kaufe": "kaufen",
  "ruft": "rufen",
  "gelesen": "lesen",
  "geht": "gehen",
  "lernt": "lernen",
  "bin": "sein",
  "gekommen": "kommen",
  "will": "wollen",
  "räumen": "räumen",
  "Kannst": "können",
  "Ruf": "rufen",
  "fährt": "fahren",
  "fahren": "fahren"
 },
 "understand": [
  {
   "type": "slots",
   "title": "Zwei feste Plätze",
   "rows": [
    [
     [
      "Ich",
      "n",
      "Position 1"
     ],
     [
      "muss",
      "v",
      "Verb · Position 2"
     ],
     [
      "heute noch",
      "x",
      "Mitte"
     ],
     [
      "Brot",
      "x",
      ""
     ],
     [
      "kaufen",
      "vt",
      "Teil 2 · Ende"
     ]
    ],
    [
     [
      "Heute",
      "q",
      "Position 1"
     ],
     [
      "muss",
      "v",
      "Verb · Position 2"
     ],
     [
      "ich",
      "n",
      "Subjekt"
     ],
     [
      "noch Brot",
      "x",
      "Mitte"
     ],
     [
      "kaufen",
      "vt",
      "Teil 2 · Ende"
     ]
    ]
   ],
   "note": "Das konjugierte Verb und Teil 2 bilden eine <b>Klammer</b>. Position 1 kann wechseln (Kapitel 12), die Mitte kann lang oder kurz sein – aber die zwei Klammer-Teile bleiben immer an ihrem Platz."
  },
  {
   "type": "grid",
   "title": "Welche Verben bilden eine Klammer?",
   "head": [
    "Typ",
    "Position 1",
    "Position 2",
    "Mitte",
    "Teil 2 · Ende"
   ],
   "rows": [
    [
     "Modalverb",
     "Lena",
     "{v:muss}",
     "morgen früh",
     "{t:arbeiten}."
    ],
    [
     "trennbares Verb",
     "Lena",
     "{v:steht}",
     "morgen um fünf",
     "{t:auf}."
    ],
    [
     "Perfekt",
     "Lena",
     "{v:hat}",
     "gestern lange",
     "{t:gearbeitet}."
    ],
    [
     "sein + Adjektiv",
     "Der Kaffee",
     "{v:ist}",
     "heute leider",
     "{t:kalt}."
    ],
    [
     "Verb + Verb",
     "Wir",
     "{v:gehen}",
     "am Samstag",
     "{t:tanzen}."
    ],
    [
     "Nomen + Verb",
     "Am Sonntag",
     "{v:spielt}",
     "Jonas mit seinem Vater",
     "{t:Schach}."
    ],
    [
     "Nomen + Verb im Perfekt",
     "Letzte Woche",
     "{v:hat}",
     "Jonas mit seinem Vater",
     "{t:Schach gespielt}."
    ]
   ],
   "foot": "Steht nicht das Subjekt auf Position 1, kommt es direkt nach dem Verb in die Mitte (Am Sonntag spielt <b>Jonas</b> …). Im Perfekt mit Nomen + Verb stehen <b>Nomen und Partizip zusammen</b> am Ende."
  },
  {
   "type": "cards",
   "title": "Fast wie trennbare Verben",
   "min": "14rem",
   "items": [
    {
     "t": "sein + Adjektiv",
     "k": "n",
     "ex": "Die Suppe {v:ist} leider schon {t:kalt}.",
     "ws": [
      "müde sein",
      "krank sein",
      "fertig sein",
      "kalt sein"
     ]
    },
    {
     "t": "Verb + Verb",
     "k": "ac",
     "ex": "Ich {v:gehe} nach der Arbeit {t:joggen}.",
     "ws": [
      "spazieren gehen",
      "essen gehen",
      "joggen gehen",
      "schwimmen lernen"
     ]
    },
    {
     "t": "Nomen + Verb",
     "k": "d",
     "ex": "Mein Opa {v:liest} jeden Morgen {t:Zeitung}.",
     "ws": [
      "Zeitung lesen",
      "Klavier spielen",
      "Ski fahren",
      "Tee trinken",
      "Fotos machen"
     ]
    }
   ],
   "foot": "Diese Verbindungen sind keine echten trennbaren Verben, aber sie <b>verhalten sich so</b>: Der Verbteil steht auf Position 2, das Adjektiv, der Infinitiv oder das Nomen geht ans Ende."
  },
  {
   "type": "merk",
   "text": "Zwei feste Plätze: das konjugierte {v:Verb} auf Position 2 und {t:Teil 2} ganz am Schluss. Das ist im Deutschen Pflicht – alles andere steht dazwischen."
  },
  {
   "type": "grid",
   "title": "Die Klammer in Fragen und Aufforderungen",
   "head": [
    "Satzart",
    "Beispiel"
   ],
   "rows": [
    [
     "W-Frage",
     "Wann {v:kommst} du morgen {t:zurück}?"
    ],
    [
     "Ja/Nein-Frage",
     "{v:Kannst} du mich heute Abend {t:abholen}?"
    ],
    [
     "Imperativ",
     "{v:Ruf} mich bitte morgen früh {t:an}!"
    ]
   ],
   "foot": "In Ja/Nein-Fragen und im Imperativ steht das konjugierte Verb auf Position 1 – Teil 2 bleibt trotzdem am Ende."
  },
  {
   "type": "grid",
   "title": "Drei Verben im Satz",
   "head": [
    "",
    "Satz"
   ],
   "rows": [
    [
     "ohne Modalverb",
     "Ich {v:gehe} heute Abend {t:essen}."
    ],
    [
     "mit Modalverb",
     "Ich {v:möchte} heute Abend {t:essen gehen}."
    ],
    [
     "im Perfekt",
     "Ich {v:bin} gestern Abend {t:essen gegangen}."
    ]
   ],
   "foot": "Kommt noch ein Modalverb oder das Perfekt dazu, stehen beide Teile am Ende. Ganz am Schluss steht das Verb, das zum konjugierten Verb gehört (gehen, gegangen)."
  },
  {
   "type": "note",
   "title": "Kein „zu“!",
   "text": "Nach gehen, fahren, kommen, lernen und bleiben steht der Infinitiv ohne zu: Ich gehe {t:schwimmen}. (Nicht: Ich gehe zu schwimmen.)"
  },
  {
   "type": "note",
   "title": "Die Plätze im Satz auf einen Blick",
   "text": "Position 1: ein Satzteil (Subjekt, Zeit, Ort, Fragewort …). Position 2: das konjugierte Verb. Mitte: Subjekt (wenn nicht auf Position 1), Zeit, Ort, Objekte. Ende: Teil 2. Mehr zu Position 1 und 2 in Kapitel 12, zu den trennbaren Verben in Kapitel 8."
  }
 ],
 "examples": [
  "Am Samstag {v:gehen} wir {t:schwimmen}.",
  "Ich {v:will} heute endlich mein Zimmer {t:aufräumen}.",
  "Der Zug {v:kommt} um halb neun in Hamburg {t:an}.",
  "Wir {v:haben} gestern den ganzen Abend {t:gelesen}.",
  "Die Pizza {v:ist} heute wirklich {t:lecker}.",
  "Mein kleiner Bruder {v:lernt} gerade {t:schwimmen}.",
  "Im Winter {v:fährt} meine Tante gern {t:Ski}.",
  "Ich {v:möchte} heute Abend {t:essen gehen}."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "order",
   "title": "Modalverben: Sätze bauen",
   "instr": "Wir planen ein Fest. Bau die Sätze: Modalverb auf Position 2, Infinitiv ans Ende. Der großgeschriebene Teil steht am Anfang.",
   "source": {
    "chapter": 13,
    "exercise": "1"
   },
   "items": [
    {
     "tiles": [
      "Wir",
      "ein Sommerfest",
      "wollen",
      "feiern"
     ],
     "end": ".",
     "ok": [
      "Wir wollen ein Sommerfest feiern"
     ]
    },
    {
     "tiles": [
      "Getränke besorgen",
      "und",
      "Musik aussuchen",
      "Wir",
      "müssen"
     ],
     "end": ".",
     "ok": [
      "Wir müssen Getränke besorgen und Musik aussuchen",
      "Wir müssen Musik aussuchen und Getränke besorgen"
     ]
    },
    {
     "tiles": [
      "sollen",
      "anfangen",
      "wir",
      "Wann"
     ],
     "end": "?",
     "ok": [
      "Wann sollen wir anfangen"
     ]
    },
    {
     "tiles": [
      "Wir",
      "feiern",
      "am Samstag",
      "möchten"
     ],
     "end": ".",
     "ok": [
      "Wir möchten am Samstag feiern"
     ]
    },
    {
     "tiles": [
      "Jeder",
      "mitbringen",
      "kann",
      "einen Salat"
     ],
     "end": ".",
     "ok": [
      "Jeder kann einen Salat mitbringen"
     ]
    },
    {
     "tiles": [
      "Danach",
      "aufräumen",
      "müssen",
      "alle",
      "zusammen"
     ],
     "end": ".",
     "ok": [
      "Danach müssen alle zusammen aufräumen"
     ]
    }
   ]
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Trennbare Verben: Sätze schreiben",
   "instr": "Schreib den Satz. Der Verbstamm steht auf Position 2, die Vorsilbe am Ende.",
   "source": {
    "chapter": 13,
    "exercise": "2"
   },
   "items": [
    {
     "q": "auf|stehen: Ich · um sechs",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich stehe um sechs auf"
     ]
    },
    {
     "q": "an|ziehen: Dann · ich · meine Jacke",
     "pre": "",
     "end": ".",
     "ok": [
      "Dann ziehe ich meine Jacke an"
     ]
    },
    {
     "q": "ab|holen: Mein Vater · meinen Bruder · vom Kindergarten",
     "pre": "",
     "end": ".",
     "ok": [
      "Mein Vater holt meinen Bruder vom Kindergarten ab"
     ]
    },
    {
     "q": "an|rufen: Wer · die Ärztin · ?",
     "pre": "",
     "end": "?",
     "ok": [
      "Wer ruft die Ärztin an"
     ]
    },
    {
     "q": "ein|steigen: Um halb acht · wir · in den Bus",
     "pre": "",
     "end": ".",
     "ok": [
      "Um halb acht steigen wir in den Bus ein"
     ]
    },
    {
     "q": "mit|nehmen: Heute · ich · einen Regenschirm",
     "pre": "",
     "end": ".",
     "ok": [
      "Heute nehme ich einen Regenschirm mit"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "order",
   "title": "Perfekt: Sätze bauen",
   "instr": "Kemal erzählt von seinem Urlaub. Bau die Sätze im Perfekt: haben/sein auf Position 2, Partizip ans Ende.",
   "source": {
    "chapter": 13,
    "exercise": "3"
   },
   "items": [
    {
     "tiles": [
      "Letzten Sommer",
      "nach Portugal",
      "Kemal",
      "ist",
      "geflogen"
     ],
     "end": ".",
     "ok": [
      "Letzten Sommer ist Kemal nach Portugal geflogen"
     ]
    },
    {
     "tiles": [
      "Er",
      "viele Fotos",
      "gemacht",
      "hat"
     ],
     "end": ".",
     "ok": [
      "Er hat viele Fotos gemacht"
     ]
    },
    {
     "tiles": [
      "geschwommen",
      "er",
      "ist",
      "im Meer",
      "Jeden Morgen"
     ],
     "end": ".",
     "ok": [
      "Jeden Morgen ist er im Meer geschwommen"
     ]
    },
    {
     "tiles": [
      "Am Abend",
      "in einer kleinen Bar",
      "er",
      "Fisch",
      "gegessen",
      "hat"
     ],
     "end": ".",
     "ok": [
      "Am Abend hat er in einer kleinen Bar Fisch gegessen",
      "Am Abend hat er Fisch in einer kleinen Bar gegessen"
     ]
    },
    {
     "tiles": [
      "viele nette Leute",
      "Er",
      "kennengelernt",
      "hat"
     ],
     "end": ".",
     "ok": [
      "Er hat viele nette Leute kennengelernt"
     ]
    },
    {
     "tiles": [
      "erst am Sonntag",
      "Er",
      "zurückgekommen",
      "ist"
     ],
     "end": ".",
     "ok": [
      "Er ist erst am Sonntag zurückgekommen"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "sein + Adjektiv und Verb + Verb",
   "instr": "Schreib den Satz. Beginne mit dem markierten Teil. Das Adjektiv oder der zweite Infinitiv steht am Ende.",
   "source": {
    "chapter": 13,
    "exercise": "4"
   },
   "items": [
    {
     "q": "[Die neue Wohnung] · sehr hell · ist",
     "pre": "",
     "end": ".",
     "ok": [
      "Die neue Wohnung ist sehr hell"
     ]
    },
    {
     "q": "[Gestern] · die Nachbarn · laut · waren",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern waren die Nachbarn laut"
     ]
    },
    {
     "q": "[Zum Glück] · ruhig · heute · es · ist",
     "pre": "",
     "end": ".",
     "ok": [
      "Zum Glück ist es heute ruhig"
     ]
    },
    {
     "q": "[Am Freitag] · wir · in der Altstadt · essen · gehen",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Freitag gehen wir in der Altstadt essen"
     ]
    },
    {
     "q": "[Wann] · tanzen · ihr · geht",
     "pre": "",
     "end": "?",
     "ok": [
      "Wann geht ihr tanzen"
     ]
    },
    {
     "q": "[Meine Tochter] · Fahrrad fahren · lernt · gerade",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Tochter lernt gerade Fahrrad fahren"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "type": "choice",
   "title": "Was ist richtig?",
   "instr": "Mit oder ohne zu? Welche Reihenfolge am Ende?",
   "source": {
    "chapter": 13,
    "exercise": "4b"
   },
   "items": [
    "Ich gehe heute Nachmittag ((joggen|zu joggen)).",
    "Kommst du mit uns ((frühstücken|zu frühstücken))?",
    "Unser Sohn lernt gerade ((lesen|zu lesen)).",
    "Wir möchten am Freitag ((tanzen gehen|gehen tanzen)).",
    "Bitte bleiben Sie noch kurz ((sitzen|zu sitzen)).",
    "Ich bin gestern ((essen gegangen|gegangen essen))."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "order",
   "title": "Nomen + Verb: Sätze bauen",
   "instr": "Familie Yilmaz und ihre Hobbys. Bau die Sätze: Das Nomen gehört zum Verb und steht am Ende.",
   "source": {
    "chapter": 13,
    "exercise": "5"
   },
   "items": [
    {
     "tiles": [
      "Herr Yilmaz",
      "jeden Morgen",
      "Zeitung",
      "liest"
     ],
     "end": ".",
     "ok": [
      "Herr Yilmaz liest jeden Morgen Zeitung"
     ]
    },
    {
     "tiles": [
      "Seine Frau",
      "Klavier",
      "spielt",
      "sehr gut"
     ],
     "end": ".",
     "ok": [
      "Seine Frau spielt sehr gut Klavier"
     ]
    },
    {
     "tiles": [
      "Am Wochenende",
      "Ski",
      "sie",
      "fahren",
      "gern"
     ],
     "end": ".",
     "ok": [
      "Am Wochenende fahren sie gern Ski"
     ]
    },
    {
     "tiles": [
      "Ihr Sohn",
      "Yoga",
      "machen",
      "möchte",
      "im Sommer"
     ],
     "end": ".",
     "ok": [
      "Ihr Sohn möchte im Sommer Yoga machen"
     ]
    },
    {
     "tiles": [
      "Abends",
      "Tee",
      "sie",
      "trinken",
      "oft"
     ],
     "end": ".",
     "ok": [
      "Abends trinken sie oft Tee"
     ]
    },
    {
     "tiles": [
      "Im Urlaub",
      "hat",
      "Herr Yilmaz",
      "viele Fotos",
      "gemacht"
     ],
     "end": ".",
     "ok": [
      "Im Urlaub hat Herr Yilmaz viele Fotos gemacht"
     ]
    }
   ]
  },
  {
   "id": "u8",
   "type": "match",
   "title": "Was passt zusammen?",
   "instr": "Was macht Leyla heute? Ordne jedem Satzanfang den passenden Teil 2 zu.",
   "source": {
    "chapter": 13,
    "exercise": "6"
   },
   "items": [
    {
     "l": "Leyla hat heute …",
     "r": "… lange gearbeitet."
    },
    {
     "l": "Leyla ist heute …",
     "r": "… sehr müde."
    },
    {
     "l": "Leyla muss heute …",
     "r": "… früh aufstehen."
    },
    {
     "l": "Leyla lernt heute …",
     "r": "… Chinesisch."
    },
    {
     "l": "Leyla ruft heute …",
     "r": "… ihre Oma an."
    },
    {
     "l": "Leyla geht heute …",
     "r": "… spazieren."
    },
    {
     "l": "Leyla trinkt heute …",
     "r": "… keinen Kaffee."
    }
   ]
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Ein Satz – viele Anfänge",
   "instr": "Schreib den Satz mit dem Anfang in Klammern. Das konjugierte Verb bleibt auf Position 2, Teil 2 bleibt am Ende.",
   "source": {
    "chapter": 13,
    "exercise": "7"
   },
   "items": [
    {
     "q": "gestern · ich · habe · geliehen · meiner Nachbarin · eine Leiter (Beginne mit: Ich)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe meiner Nachbarin gestern eine Leiter geliehen",
      "Ich habe gestern meiner Nachbarin eine Leiter geliehen"
     ]
    },
    {
     "q": "gestern · ich · habe · geliehen · meiner Nachbarin · eine Leiter (Beginne mit: Gestern)",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern habe ich meiner Nachbarin eine Leiter geliehen"
     ]
    },
    {
     "q": "gestern · ich · habe · geliehen · meiner Nachbarin · eine Leiter (Beginne mit: Meiner Nachbarin)",
     "pre": "",
     "end": ".",
     "ok": [
      "Meiner Nachbarin habe ich gestern eine Leiter geliehen"
     ]
    },
    {
     "q": "gestern · ich · habe · geliehen · meiner Nachbarin · eine Leiter (Beginne mit: Eine Leiter)",
     "pre": "",
     "end": ".",
     "ok": [
      "Eine Leiter habe ich gestern meiner Nachbarin geliehen",
      "Eine Leiter habe ich meiner Nachbarin gestern geliehen"
     ]
    },
    {
     "q": "im Hof · hat · am Sonntag · ein Kinderchor · gesungen (Beginne mit: Ein Kinderchor)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein Kinderchor hat am Sonntag im Hof gesungen",
      "Ein Kinderchor hat im Hof am Sonntag gesungen"
     ]
    },
    {
     "q": "im Hof · hat · am Sonntag · ein Kinderchor · gesungen (Beginne mit: Am Sonntag)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Sonntag hat ein Kinderchor im Hof gesungen",
      "Am Sonntag hat im Hof ein Kinderchor gesungen"
     ]
    },
    {
     "q": "im Hof · hat · am Sonntag · ein Kinderchor · gesungen (Beginne mit: Im Hof)",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Hof hat am Sonntag ein Kinderchor gesungen",
      "Im Hof hat ein Kinderchor am Sonntag gesungen"
     ]
    },
    {
     "q": "in der Bibliothek · wollen · Studenten · eine Lesung organisieren · morgen (Beginne mit: Studenten)",
     "pre": "",
     "end": ".",
     "ok": [
      "Studenten wollen morgen in der Bibliothek eine Lesung organisieren",
      "Studenten wollen in der Bibliothek morgen eine Lesung organisieren"
     ]
    },
    {
     "q": "in der Bibliothek · wollen · Studenten · eine Lesung organisieren · morgen (Beginne mit: Morgen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Morgen wollen Studenten in der Bibliothek eine Lesung organisieren",
      "Morgen wollen in der Bibliothek Studenten eine Lesung organisieren"
     ]
    },
    {
     "q": "in der Bibliothek · wollen · Studenten · eine Lesung organisieren · morgen (Beginne mit: In der Bibliothek)",
     "pre": "",
     "end": ".",
     "ok": [
      "In der Bibliothek wollen Studenten morgen eine Lesung organisieren",
      "In der Bibliothek wollen morgen Studenten eine Lesung organisieren"
     ]
    },
    {
     "q": "ich · bringe · zur Party · heute Abend · einen Salat · mit (Beginne mit: Ich)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bringe heute Abend einen Salat zur Party mit",
      "Ich bringe heute Abend zur Party einen Salat mit"
     ]
    },
    {
     "q": "ich · bringe · zur Party · heute Abend · einen Salat · mit (Beginne mit: Heute Abend)",
     "pre": "",
     "end": ".",
     "ok": [
      "Heute Abend bringe ich einen Salat zur Party mit",
      "Heute Abend bringe ich zur Party einen Salat mit"
     ]
    },
    {
     "q": "ich · bringe · zur Party · heute Abend · einen Salat · mit (Beginne mit: Zur Party)",
     "pre": "",
     "end": ".",
     "ok": [
      "Zur Party bringe ich heute Abend einen Salat mit"
     ]
    },
    {
     "q": "ich · bringe · zur Party · heute Abend · einen Salat · mit (Beginne mit: Einen Salat)",
     "pre": "",
     "end": ".",
     "ok": [
      "Einen Salat bringe ich heute Abend zur Party mit"
     ]
    }
   ]
  },
  {
   "id": "u9",
   "type": "type",
   "title": "Fehler in der Wortstellung",
   "instr": "Amira streicht ihr neues Zimmer. In jedem Satz ist ein Fehler in der Wortstellung. Korrigiere ihn. Position 1 bleibt, wie sie ist.",
   "source": {
    "chapter": 13,
    "exercise": "8"
   },
   "items": [
    {
     "q": "Ich aufräume heute mein Zimmer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich räume heute mein Zimmer auf"
     ]
    },
    {
     "q": "Ich will streichen die Wände hellgrün.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich will die Wände hellgrün streichen"
     ]
    },
    {
     "q": "Am Vormittag ich habe schon die Möbel weggestellt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Vormittag habe ich schon die Möbel weggestellt"
     ]
    },
    {
     "q": "Die Farbe ist trocken noch nicht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Farbe ist noch nicht trocken"
     ]
    },
    {
     "q": "Später gehe ich einkaufen im Baumarkt Farbe.",
     "pre": "",
     "end": ".",
     "ok": [
      "Später gehe ich im Baumarkt Farbe einkaufen"
     ]
    },
    {
     "q": "Am Abend anrufe ich meinen Bruder.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Abend rufe ich meinen Bruder an"
     ]
    },
    {
     "q": "Danach spiele ich Gitarre noch ein bisschen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Danach spiele ich noch ein bisschen Gitarre"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Was machst du heute?",
  "intro": "Bilde einen Satz mit Klammer: konjugiertes Verb auf Position 2, Teil 2 ans Ende.",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "n",
      "user-round",
      "ich"
     ],
     [
      "v",
      "",
      "müssen"
     ],
     [
      "x",
      "shopping-cart",
      "heute noch Brot kaufen"
     ]
    ],
    "say": "Ich {v:muss} heute noch Brot {t:kaufen}."
   },
   {
    "cue": [
     [
      "e",
      "alarm-clock",
      "morgen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ],
     [
      "x",
      "sunrise",
      "um fünf aufstehen"
     ]
    ],
    "say": "Morgen {v:stehe} ich um fünf {t:auf}."
   },
   {
    "cue": [
     [
      "n",
      "users",
      "wir"
     ],
     [
      "v",
      "",
      "Perfekt"
     ],
     [
      "x",
      "book-open",
      "gestern lange lesen"
     ]
    ],
    "say": "Wir {v:haben} gestern lange {t:gelesen}."
   },
   {
    "cue": [
     [
      "n",
      "coffee",
      "der Kaffee"
     ],
     [
      "v",
      "",
      "sein"
     ],
     [
      "x",
      "snowflake",
      "leider kalt"
     ]
    ],
    "say": "Der Kaffee {v:ist} leider {t:kalt}."
   },
   {
    "cue": [
     [
      "e",
      "calendar",
      "am Samstag"
     ],
     [
      "n",
      "users",
      "wir"
     ],
     [
      "x",
      "music",
      "tanzen gehen"
     ]
    ],
    "say": "Am Samstag {v:gehen} wir {t:tanzen}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "meine Tante"
     ],
     [
      "x",
      "mountain-snow",
      "im Winter gern Ski fahren"
     ]
    ],
    "say": "Meine Tante {v:fährt} im Winter gern {t:Ski}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "du"
     ],
     [
      "v",
      "",
      "können"
     ],
     [
      "x",
      "car",
      "mich heute abholen?"
     ]
    ],
    "say": "{v:Kannst} du mich heute {t:abholen}?",
    "alt": "Ja, klar. Um wie viel Uhr?"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "ich"
     ],
     [
      "v",
      "",
      "Perfekt"
     ],
     [
      "x",
      "utensils",
      "gestern essen gehen"
     ]
    ],
    "say": "Ich {v:bin} gestern {t:essen gegangen}."
   }
  ]
 },
 "source": {
  "chapter": 13,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky() + K.shadow(150) +
    K.person({ x: 150, shirt: 'var(--akk)', skin: 1, hair: 'short', armL: 'down', armR: 'wave', face: 'open',
      under: '<path d="M-27 -128L-6 -134L-2 -66L-20 -62Z" fill="var(--die)"/><path d="M-24 -112l18-3M-22 -96l17-2" stroke="var(--card)" stroke-width="3" opacity=".7"/>' }) +
    K.person({ x: 404, y: 384, s: .8, shirt: 'var(--nom)', skin: 4, hair: 'long', hc: 'var(--hair4)', armL: 'up', armR: 'wave', face: 'open' }) +
    `<path d="M236 360Q244 262 320 260H520V360Z" style="fill:color-mix(in srgb,var(--der) 55%,var(--sky2))"/><g fill="none" stroke="var(--card)" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M300 290q12-8 24 0t24 0"/><path d="M430 312q12-8 24 0t24 0"/><path d="M330 330q12-8 24 0t24 0"/><path d="M366 268q10-6 20 0t20 0"/><path d="M422 268q10-6 20 0t20 0"/></g>` +
    K.bubble(150, 92, 'Ich *gehe* *schwimmen*!', { tail: 'c' }) + K.bubble(396, 120, 'Komm, das Wasser ist super!', { tail: 'c' }),
    'Am See: Ein Mann mit Handtuch sagt: Ich gehe schwimmen! Eine Frau im Wasser ruft: Komm, das Wasser ist super!') }));
