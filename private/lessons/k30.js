/* Kapitel 30 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 30,
 "level": "A2",
 "group": "Perfekt und Präteritum",
 "title": "Präsens, Perfekt, Präteritum: welche Zeit wann?",
 "kicker": "Erzählen über gestern",
 "intro": "Beim Erzählen über Vergangenes mischt man zwei Zeiten: <b>Perfekt</b> für fast alle Verben, <b>Präteritum</b> für sein, haben und die Modalverben (und oft für es gab, ich wusste, wir brauchten). Für jetzt und für die Zukunft nimmt man meistens das <b>Präsens</b>.",
 "hero": "Am Samstag {e:war} es warm und wir {v:sind} an den See {t:gefahren}.",
 "lemmas": {
  "war": "sein",
  "hatten": "haben",
  "gab": "geben",
  "mussten": "müssen",
  "konnte": "können",
  "gefahren": "fahren",
  "gegessen": "essen",
  "geschwommen": "schwimmen",
  "hatte": "haben",
  "musste": "müssen",
  "wollte": "wollen",
  "durfte": "dürfen",
  "sollte": "sollen",
  "wusste": "wissen",
  "brauchten": "brauchen",
  "gekocht": "kochen",
  "angerufen": "anrufen",
  "gearbeitet": "arbeiten",
  "gewesen": "sein",
  "gehabt": "haben",
  "gepflanzt": "pflanzen",
  "gegrillt": "grillen",
  "getrunken": "trinken",
  "gegangen": "gehen",
  "geholt": "holen",
  "eingeschlafen": "einschlafen",
  "besucht": "besuchen",
  "gespielt": "spielen",
  "gesehen": "sehen",
  "gehört": "hören",
  "bekommen": "bekommen",
  "gekündigt": "kündigen",
  "beigebracht": "beibringen"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Welche Form benutzt man?",
   "head": [
    "Verb",
    "Vergangenheit: Präteritum",
    "Vergangenheit: Perfekt",
    "Jetzt und Zukunft: Präsens"
   ],
   "rows": [
    [
     "kochen",
     "(selten: ich kochte)",
     "{e:ich habe gekocht}",
     "ich koche"
    ],
    [
     "gehen",
     "(selten: ich ging)",
     "{e:ich bin gegangen}",
     "ich gehe"
    ],
    [
     "sein",
     "{e:ich war}",
     "(selten: ich bin gewesen)",
     "ich bin"
    ],
    [
     "haben",
     "{e:ich hatte}",
     "(selten: ich habe gehabt)",
     "ich habe"
    ],
    [
     "können",
     "{e:ich konnte}",
     "(selten: ich habe … können)",
     "ich kann"
    ],
    [
     "müssen",
     "{e:ich musste}",
     "(selten: ich habe … müssen)",
     "ich muss"
    ],
    [
     "dürfen · wollen · sollen",
     "{e:ich durfte · wollte · sollte}",
     "(selten)",
     "ich darf · will · soll"
    ],
    [
     "geben · wissen · brauchen",
     "{e:es gab · ich wusste · wir brauchten} (oft)",
     "es hat gegeben · ich habe gewusst · wir haben gebraucht",
     "es gibt · ich weiß · wir brauchen"
    ]
   ],
   "hl": [
    0,
    2,
    4
   ],
   "foot": "Hervorgehoben: die Form, die man beim Sprechen normalerweise benutzt. Zeitwörter für die Vergangenheit: gestern, letzten Sommer, 2019, vor einem Jahr. Für jetzt und später: heute, gerade, morgen, nächstes Jahr."
  },
  {
   "type": "cards",
   "title": "Drei Regeln für die Vergangenheit",
   "min": "14rem",
   "items": [
    {
     "t": "1. Fast alle Verben: Perfekt",
     "k": "ac",
     "icon": "messages-square",
     "p": "Normale Verben benutzt man beim Erzählen im Perfekt (Kapitel 26–28).",
     "ex": "Am Sonntag {v:haben} wir {t:gegrillt}. Dann {v:sind} wir {t:geschwommen}."
    },
    {
     "t": "2. sein, haben, Modalverben: Präteritum",
     "k": "d",
     "icon": "clock-3",
     "p": "Hier ist das Präteritum kürzer und viel häufiger (Kapitel 25 und 29).",
     "ex": "Ich {e:war} müde und {e:hatte} Kopfweh. Ich {v:konnte} nicht {t:schlafen}."
    },
    {
     "t": "3. geben, wissen, brauchen: oft Präteritum",
     "k": "b",
     "icon": "star",
     "p": "Bei diesen drei Verben ist das Präteritum auch beim Sprechen sehr häufig.",
     "ex": "Es {e:gab} keinen Kaffee mehr. Ich {e:wusste} das nicht. Wir {e:brauchten} neue Milch."
    }
   ]
  },
  {
   "type": "merk",
   "text": "sein, haben, Modalverben → Präteritum ({e:war}, {e:hatte}, {v:konnte}). Alle anderen Verben → Perfekt ({v:habe} … {t:gemacht}). Zukunft → meistens Präsens."
  },
  {
   "type": "dialog",
   "title": "So klingt das im Gespräch",
   "lines": [
    [
     "Kato",
     "Wie {e:war} dein Wochenende?"
    ],
    [
     "Lena",
     "Super! Am Samstag {e:hatte} ich frei, also {v:bin} ich an den See {t:gefahren}."
    ],
    [
     "Kato",
     "{v:Bist} du auch {t:geschwommen}?"
    ],
    [
     "Lena",
     "Nein, das Wasser {e:war} zu kalt. Ich {v:konnte} nur die Füße ins Wasser halten. Aber ich {v:habe} ein tolles Buch {t:gelesen}."
    ],
    [
     "Kato",
     "Und am Sonntag?"
    ],
    [
     "Lena",
     "Da {e:gab} es ein Fest im Park. Ich {e:wusste} gar nicht, dass dort so viele Leute wohnen! Und morgen {e:fahre} ich wieder hin."
    ]
   ],
   "foot": "war, hatte, konnte, gab, wusste: Präteritum. gefahren, geschwommen, gelesen: Perfekt. Morgen: Präsens."
  },
  {
   "type": "note",
   "title": "Zukunft? Meistens Präsens!",
   "text": "Mit einem Zeitwort wie morgen, am Freitag oder nächstes Jahr ist klar, dass es um die Zukunft geht. Darum genügt das Präsens: Nächste Woche {v:fliege} ich nach Accra. Die Form mit werden lernst du in Kapitel 64."
  },
  {
   "type": "note",
   "title": "Und die seltenen Formen?",
   "text": "Sie sind nicht falsch, aber beim Sprechen selten. Das Präteritum normaler Verben (ich kochte, ich ging) liest man vor allem in Büchern und Zeitungen (Kapitel 54). Das Perfekt von sein und haben (ich bin gewesen, ich habe gehabt) hört man manchmal, besonders in Süddeutschland, Österreich und der Schweiz. Das Perfekt der Modalverben ist kompliziert, mit zwei Infinitiven am Ende (Ich habe lange warten müssen) – nimm lieber das Präteritum: Ich musste lange warten."
  },
  {
   "type": "cards",
   "title": "Häufige Frage: Wann Präteritum, wann Perfekt?",
   "min": "15rem",
   "items": [
    {
     "t": "Beim Sprechen und in Nachrichten an Freunde",
     "k": "ok",
     "icon": "message-circle",
     "p": "Perfekt für fast alle Verben. Präteritum nur für sein, haben, die Modalverben und oft für es gab, wusste, brauchte.",
     "ex": "Ich {v:habe} dich {t:angerufen}, aber du {e:warst} nicht da."
    },
    {
     "t": "In Geschichten, Büchern und Zeitungen",
     "k": "n",
     "icon": "book-open",
     "p": "Hier steht oft auch bei normalen Verben das Präteritum. Das lernst du später (Kapitel 54).",
     "ex": "Der Prinz {e:ritt} in den Wald und {e:fand} ein Schloss."
    }
   ]
  }
 ],
 "examples": [
  "Am Samstag {e:war} es warm und wir {v:sind} an den See {t:gefahren}.",
  "Ich {e:hatte} keine Zeit, ich {v:musste} {t:arbeiten}.",
  "Wir {v:haben} Fisch {t:gegessen} und Saft {t:getrunken}.",
  "Es {e:gab} leider keine Plätze mehr.",
  "Ich {e:wusste} nicht, dass du in Wien wohnst.",
  "Kato {v:konnte} nicht kommen, er {e:war} krank.",
  "Morgen {e:fahre} ich zu meiner Schwester."
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "choice",
   "title": "Welche Zeit ist das?",
   "instr": "Präsens, Perfekt oder Präteritum? Wähle die Zeit des Satzes.",
   "source": {
    "chapter": 30,
    "exercise": "1"
   },
   "items": [
    "Ich arbeite heute als Krankenpfleger in Graz. → ((Präsens|Perfekt|Präteritum))",
    "Mit 16 hatte ich meinen ersten Job. → ((Präteritum|Präsens|Perfekt))",
    "Ich war Tellerwäscher in einem großen Hotel. → ((Präteritum|Präsens|Perfekt))",
    "Ich habe dort jeden Samstag gearbeitet. → ((Perfekt|Präsens|Präteritum))",
    "Die Arbeit war hart, → ((Präteritum|Präsens|Perfekt))",
    "aber ich wollte unbedingt eigenes Geld verdienen. → ((Präteritum|Präsens|Perfekt))",
    "Oft musste ich bis Mitternacht bleiben. → ((Präteritum|Präsens|Perfekt))",
    "Einmal bin ich im Nachtbus eingeschlafen. → ((Perfekt|Präsens|Präteritum))",
    "Der Koch hat mir viele Tricks beigebracht. → ((Perfekt|Präsens|Präteritum))",
    "Es gab jeden Abend Reste vom Buffet für uns. → ((Präteritum|Präsens|Perfekt))",
    "Nach zwei Jahren habe ich gekündigt. → ((Perfekt|Präsens|Präteritum))",
    "Heute koche ich nur noch für meine Familie. → ((Präsens|Perfekt|Präteritum))",
    "Nächste Woche fange ich in einer neuen Klinik an. → ((Präsens|Perfekt|Präteritum))"
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Was sagt man meistens?",
   "instr": "Beide Sätze sind grammatisch möglich. Welchen Satz hört man beim Sprechen meistens?",
   "source": {
    "chapter": 30,
    "exercise": "2"
   },
   "items": [
    "Am Montag ((war ich beim Arzt|bin ich beim Arzt gewesen)).",
    "Wir ((hatten keine Zeit|haben keine Zeit gehabt)).",
    "Ich ((musste lange warten|habe lange warten müssen)).",
    "Lena ((hat mir eine Nachricht geschrieben|schrieb mir eine Nachricht)).",
    "Am Abend ((sind wir ins Kino gegangen|gingen wir ins Kino)).",
    "Auf dem Fest ((gab es viel Musik|hat es viel Musik gegeben)).",
    "Kato ((konnte nicht kommen|hat nicht kommen können)).",
    "Danach ((haben wir Pizza gegessen|aßen wir Pizza)).",
    "Ich ((wusste die Antwort nicht|habe die Antwort nicht gewusst)).",
    "Morgen ((fahren wir nach Bonn|werden wir nach Bonn fahren))."
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Ein Tag im Gemeinschaftsgarten",
   "instr": "Präteritum oder Perfekt? Ergänze die Verben so, wie man meistens spricht.",
   "source": {
    "chapter": 30,
    "exercise": "2"
   },
   "flow": true,
   "items": [
    "(sein) Am Samstag [[war]] ich mit Freunden im Gemeinschaftsgarten.",
    "(wollen) Wir [[wollten]] neue Beete anlegen.",
    "(haben) Leider [[hatten]] wir nur zwei Schaufeln.",
    "(holen) Also [[haben]] wir beim Nachbarn noch drei Schaufeln [[geholt]].",
    "(müssen) Wir [[mussten]] viele Säcke Erde tragen.",
    "(geben) Mittags [[gab]] es Linsensuppe für alle.",
    "(pflanzen) Am Nachmittag [[haben]] wir Tomaten und Bohnen [[gepflanzt]].",
    "(sein) Um sechs [[waren]] alle müde, aber zufrieden.",
    "(grillen, trinken) Dann [[haben]] wir zusammen [[gegrillt]] und Limonade [[getrunken]].",
    "(fahren) Um neun [[bin]] ich mit dem Rad nach Hause [[gefahren]].",
    "(wissen) Ich [[wusste]] vorher nicht, wie anstrengend Gartenarbeit ist.",
    "(gehen) Zu Hause [[bin]] ich sofort ins Bett [[gegangen]]."
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Ein Regentag",
   "instr": "Schreib den Text in der Vergangenheit – so, wie man meistens spricht: Präteritum für sein, haben, Modalverben und es gibt, Perfekt für alle anderen Verben. Der Satzanfang ist vorgegeben.",
   "source": {
    "chapter": 30,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Heute ist ein Regentag.",
     "pre": "Gestern",
     "ok": [
      "war ein Regentag",
      "Gestern war ein Regentag"
     ],
     "end": "."
    },
    {
     "q": "Ich habe keine Lust auf Sport.",
     "pre": "Ich",
     "ok": [
      "hatte keine Lust auf Sport",
      "Ich hatte keine Lust auf Sport"
     ],
     "end": "."
    },
    {
     "q": "Ich will nur zu Hause bleiben.",
     "pre": "Ich",
     "ok": [
      "wollte nur zu Hause bleiben",
      "Ich wollte nur zu Hause bleiben"
     ],
     "end": "."
    },
    {
     "q": "Ich koche eine Suppe und höre Musik.",
     "pre": "Ich",
     "ok": [
      "habe eine Suppe gekocht und Musik gehört",
      "habe eine Suppe gekocht und habe Musik gehört",
      "Ich habe eine Suppe gekocht und Musik gehört",
      "Ich habe eine Suppe gekocht und habe Musik gehört"
     ],
     "end": "."
    },
    {
     "q": "Mein Bruder ruft an.",
     "pre": "Mein Bruder",
     "ok": [
      "hat angerufen",
      "Mein Bruder hat angerufen"
     ],
     "end": "."
    },
    {
     "q": "Er kann nicht zur Arbeit fahren,",
     "pre": "Er",
     "ok": [
      "konnte nicht zur Arbeit fahren",
      "Er konnte nicht zur Arbeit fahren"
     ],
     "end": "."
    },
    {
     "q": "denn sein Auto ist kaputt.",
     "pre": "denn sein Auto",
     "ok": [
      "war kaputt",
      "denn sein Auto war kaputt"
     ],
     "end": "."
    },
    {
     "q": "Also besucht er mich.",
     "pre": "Also",
     "ok": [
      "hat er mich besucht",
      "Also hat er mich besucht"
     ],
     "end": "."
    },
    {
     "q": "Wir spielen Karten und trinken Tee.",
     "pre": "Wir",
     "ok": [
      "haben Karten gespielt und Tee getrunken",
      "haben Karten gespielt und haben Tee getrunken",
      "Wir haben Karten gespielt und Tee getrunken",
      "Wir haben Karten gespielt und haben Tee getrunken"
     ],
     "end": "."
    },
    {
     "q": "Es gibt noch Kuchen.",
     "pre": "Es",
     "ok": [
      "gab noch Kuchen",
      "Es gab noch Kuchen"
     ],
     "end": "."
    },
    {
     "q": "Am Abend sehen wir zusammen einen Film.",
     "pre": "Am Abend",
     "ok": [
      "haben wir zusammen einen Film gesehen",
      "haben wir einen Film zusammen gesehen",
      "Am Abend haben wir zusammen einen Film gesehen",
      "Am Abend haben wir einen Film zusammen gesehen"
     ],
     "end": "."
    },
    {
     "q": "Dann fährt er mit dem Bus nach Hause.",
     "pre": "Dann",
     "ok": [
      "ist er mit dem Bus nach Hause gefahren",
      "Dann ist er mit dem Bus nach Hause gefahren"
     ],
     "end": "."
    },
    {
     "q": "Ich bin müde und schlafe sofort ein.",
     "pre": "Ich",
     "ok": [
      "war müde und bin sofort eingeschlafen",
      "Ich war müde und bin sofort eingeschlafen"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Sprachkurs in Wien: letztes Jahr und dieses Jahr",
   "instr": "Letztes Jahr war Wanjiru in Wien – dieses Jahr ist sie wieder dort. Schreib die Sätze in der anderen Zeit: Vergangenheit (wie man meistens spricht) oder Präsens. Der Satzanfang ist vorgegeben.",
   "source": {
    "chapter": 30,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Dieses Jahr: Ich möchte einen Deutschkurs in Wien machen. → Letztes Jahr:",
     "pre": "Letztes Jahr",
     "ok": [
      "wollte ich einen Deutschkurs in Wien machen",
      "Letztes Jahr wollte ich einen Deutschkurs in Wien machen"
     ],
     "end": "."
    },
    {
     "q": "Letztes Jahr: Ich bin mit dem Zug nach Wien gefahren und habe vier Wochen bei einer Gastfamilie gewohnt. → Dieses Jahr:",
     "pre": "Ich",
     "ok": [
      "fahre mit dem Zug nach Wien und wohne vier Wochen bei einer Gastfamilie",
      "fahre mit dem Zug nach Wien und ich wohne vier Wochen bei einer Gastfamilie",
      "Ich fahre mit dem Zug nach Wien und wohne vier Wochen bei einer Gastfamilie",
      "Ich fahre mit dem Zug nach Wien und ich wohne vier Wochen bei einer Gastfamilie"
     ],
     "end": "."
    },
    {
     "q": "Dieses Jahr: Die Familie ist sehr nett, und ich habe ein eigenes Zimmer. → Letztes Jahr:",
     "pre": "Die Familie",
     "ok": [
      "war sehr nett, und ich hatte ein eigenes Zimmer",
      "Die Familie war sehr nett, und ich hatte ein eigenes Zimmer"
     ],
     "end": "."
    },
    {
     "q": "Dieses Jahr: Ich kann jeden Tag mit den Kindern Deutsch sprechen und muss nicht viel bezahlen. → Letztes Jahr:",
     "pre": "Ich",
     "ok": [
      "konnte jeden Tag mit den Kindern Deutsch sprechen und musste nicht viel bezahlen",
      "Ich konnte jeden Tag mit den Kindern Deutsch sprechen und musste nicht viel bezahlen"
     ],
     "end": "."
    },
    {
     "q": "Letztes Jahr: Im Kurs durften wir nur Deutsch sprechen. → Dieses Jahr:",
     "pre": "Im Kurs",
     "ok": [
      "dürfen wir nur Deutsch sprechen",
      "Im Kurs dürfen wir nur Deutsch sprechen"
     ],
     "end": "."
    },
    {
     "q": "Dieses Jahr: Nachmittags besuchen wir Museen und gehen ins Café. → Letztes Jahr:",
     "pre": "Nachmittags",
     "ok": [
      "haben wir Museen besucht und sind ins Café gegangen",
      "Nachmittags haben wir Museen besucht und sind ins Café gegangen"
     ],
     "end": "."
    },
    {
     "q": "Letztes Jahr: Meine Lehrerin hat viele Spiele mit uns gemacht, und es gab jeden Freitag einen Test. → Dieses Jahr:",
     "pre": "Meine Lehrerin",
     "ok": [
      "macht viele Spiele mit uns, und es gibt jeden Freitag einen Test",
      "Meine Lehrerin macht viele Spiele mit uns, und es gibt jeden Freitag einen Test"
     ],
     "end": "."
    },
    {
     "q": "Dieses Jahr: Am Wochenende fahre ich nach Salzburg. → Letztes Jahr:",
     "pre": "Am Wochenende",
     "ok": [
      "bin ich nach Salzburg gefahren",
      "Am Wochenende bin ich nach Salzburg gefahren"
     ],
     "end": "."
    },
    {
     "q": "Dieses Jahr: Am Ende bekomme ich ein Zertifikat, aber leider muss ich dann wieder nach Hause fliegen. → Letztes Jahr:",
     "pre": "Am Ende",
     "ok": [
      "habe ich ein Zertifikat bekommen, aber leider musste ich dann wieder nach Hause fliegen",
      "Am Ende habe ich ein Zertifikat bekommen, aber leider musste ich dann wieder nach Hause fliegen"
     ],
     "end": "."
    },
    {
     "q": "Letztes Jahr: Ich wusste am Anfang nicht viel über Österreich. → Dieses Jahr:",
     "pre": "Ich",
     "ok": [
      "weiß am Anfang nicht viel über Österreich",
      "Ich weiß am Anfang nicht viel über Österreich"
     ],
     "end": "."
    }
   ]
  }
 ],
 "speak": {
  "title": "Und gestern?",
  "intro": "Sag den Satz für gestern – so, wie man meistens spricht. Dann deck die Lösung auf.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "calendar",
      "Ich bin krank."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {e:war} ich krank."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Wir haben Hunger."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {e:hatten} wir Hunger."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Ich muss arbeiten."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {v:musste} ich {t:arbeiten}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Er kocht Reis."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {v:hat} er Reis {t:gekocht}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Sie fährt nach Köln."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {v:ist} sie nach Köln {t:gefahren}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Es gibt Fisch."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {e:gab} es Fisch."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Ich weiß die Adresse nicht."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {e:wusste} ich die Adresse nicht."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Wir können nicht kommen."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {v:konnten} wir nicht {t:kommen}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Ich rufe Oma an."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {v:habe} ich Oma {t:angerufen}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Wir brauchen Hilfe."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {e:brauchten} wir Hilfe."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "Wir fliegen nach Accra."
     ],
     [
      "e",
      "",
      "nächste Woche"
     ]
    ],
    "say": "Nächste Woche {e:fliegen} wir nach Accra."
   }
  ]
 },
 "source": {
  "chapter": 30,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room() + K.table(262, 236, 150) + K.cup(232, 236) + K.cup(292, 236) + K.shadow(150) + K.shadow(380) +
    K.person({ x: 150, shirt: 'var(--akk)', skin: 4, hair: 'short', hc: 'var(--hair3)', armR: 'front', face: 'open' }) +
    K.person({ x: 380, shirt: 'var(--die)', skin: 1, hair: 'curly', armL: 'wave', face: 'open' }) +
    K.bubble(150, 84, 'Was *hast* du *gemacht*?', { tail: 'c' }) + K.bubble(372, 106, 'Ich *war* am See!', { tail: 'c' }) + K.bubble(352, 148, 'Wir *sind* *geschwommen*.', { tail: 'r' }),
    'Zwei Freunde im Café erzählen vom Wochenende: Was hast du gemacht? – Ich war am See! Wir sind geschwommen.') }));
