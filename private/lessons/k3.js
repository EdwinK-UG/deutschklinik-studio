/* Kapitel 3 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 3,
 "level": "A1",
 "group": "Erste Schritte: Personen und Verben",
 "title": "sein, haben und andere besondere Verben",
 "kicker": "Ich bin müde und habe Hunger.",
 "intro": "sein und haben sind die wichtigsten Verben im Deutschen – und sie sind unregelmäßig. Auch möchten, mögen, wissen und tun haben besondere Formen. Lerne sie gut, du brauchst sie jeden Tag.",
 "hero": "Ich {e:bin} müde, ich {e:habe} Hunger und ich {e:möchte} eine Pizza.",
 "lemmas": {
  "bin": "sein",
  "bist": "sein",
  "ist": "sein",
  "seid": "sein",
  "habe": "haben",
  "hast": "haben",
  "hat": "haben",
  "habt": "haben",
  "Habt": "haben",
  "möchte": [
   "möchten",
   "mögen"
  ],
  "möchtest": [
   "möchten",
   "mögen"
  ],
  "mag": "mögen",
  "magst": "mögen",
  "weiß": "wissen",
  "weißt": "wissen",
  "tut": "tun",
  "tue": "tun"
 },
 "understand": [
  {
   "type": "dialog",
   "title": "Ein Abend bei Kato",
   "lines": [
    [
     "Kato",
     "Ich {e:bin} Student und {e:habe} morgen eine Prüfung."
    ],
    [
     "Amara",
     "{e:Magst} du Jazz? Heute Abend {e:ist} ein Konzert im Park."
    ],
    [
     "Kato",
     "Oh, ich {e:mag} Jazz sehr! Ich {e:möchte} gern mitkommen …"
    ],
    [
     "Amara",
     "Aber du {e:weißt}: Die Prüfung {e:ist} um acht Uhr."
    ],
    [
     "Kato",
     "Ja, ich {e:weiß}. Was {e:tue} ich jetzt nur?"
    ]
   ],
   "foot": "<b>sein</b>: wer oder wie jemand ist · <b>haben</b>: Besitz, Termine, Hunger … · <b>mögen</b>: etwas gern haben · <b>möchten</b>: ein Wunsch · <b>wissen</b>: eine Information kennen · <b>tun</b>: machen."
  },
  {
   "type": "conj",
   "title": "Die Formen",
   "intro": "Wähle ein Verb. Die besonderen Formen sind markiert.",
   "verbs": {
    "sein": {
     "f": [
      "{e:bin}",
      "{e:bist}",
      "{e:ist}",
      "{e:sind}",
      "{e:seid}",
      "{e:sind}"
     ],
     "n": "Jede Form ist anders – lerne sie wie ein Lied: bin, bist, ist – sind, seid, sind."
    },
    "haben": {
     "f": [
      "habe",
      "{e:hast}",
      "{e:hat}",
      "haben",
      "habt",
      "haben"
     ],
     "n": "Bei <b>du</b> und <b>er/sie/es</b> fällt das <b>b</b> weg: du ha<b>st</b>, sie ha<b>t</b>."
    },
    "möchten": {
     "f": [
      "möchte",
      "möchtest",
      "möcht{e:e}",
      "möchten",
      "möchtet",
      "möchten"
     ],
     "n": "<b>er/sie/es möchte</b> – ohne -t, genau wie ich möchte. möchten ist eigentlich eine Form von mögen; man benutzt es für Wünsche."
    },
    "mögen": {
     "f": [
      "{e:mag}",
      "{e:magst}",
      "{e:mag}",
      "mögen",
      "mögt",
      "mögen"
     ],
     "n": "Im Singular <b>a</b> statt <b>ö</b>. ich mag = er mag: keine Endung."
    },
    "wissen": {
     "f": [
      "{e:weiß}",
      "{e:weißt}",
      "{e:weiß}",
      "wissen",
      "wisst",
      "wissen"
     ],
     "n": "Im Singular <b>ei</b> statt <b>i</b>. ich weiß = er weiß: keine Endung."
    },
    "tun": {
     "f": [
      "tue",
      "tust",
      "tut",
      "{e:tun}",
      "tut",
      "{e:tun}"
     ],
     "n": "Bei <b>wir</b> und <b>sie/Sie</b> nur <b>-n</b>: wir tun (nicht: tuen)."
    }
   }
  },
  {
   "type": "grid",
   "title": "Alle Formen auf einen Blick",
   "head": [
    "",
    "sein",
    "haben",
    "möchten",
    "mögen",
    "wissen",
    "tun"
   ],
   "rows": [
    [
     "ich",
     "bin",
     "habe",
     "möchte",
     "mag",
     "weiß",
     "tue"
    ],
    [
     "du",
     "bist",
     "hast",
     "möchtest",
     "magst",
     "weißt",
     "tust"
    ],
    [
     "er · sie · es",
     "ist",
     "hat",
     "möchte",
     "mag",
     "weiß",
     "tut"
    ],
    [
     "wir",
     "sind",
     "haben",
     "möchten",
     "mögen",
     "wissen",
     "tun"
    ],
    [
     "ihr",
     "seid",
     "habt",
     "möchtet",
     "mögt",
     "wisst",
     "tut"
    ],
    [
     "sie · Sie",
     "sind",
     "haben",
     "möchten",
     "mögen",
     "wissen",
     "tun"
    ]
   ],
   "hl": [
    0,
    2
   ],
   "foot": "Bei möchten, mögen und wissen sind die Formen für <b>ich</b> und <b>er/sie/es</b> gleich."
  },
  {
   "type": "cards",
   "title": "Wofür brauche ich welches Verb?",
   "min": "13rem",
   "items": [
    {
     "t": "sein",
     "k": "n",
     "icon": "user-round",
     "p": "Name, Herkunft, Beruf, Alter, Familienstand, wie jemand oder etwas ist, wo jemand ist.",
     "ex": "Ich {e:bin} Wanjiru. Ich {e:bin} 28 und verheiratet. Wir {e:sind} im Park."
    },
    {
     "t": "haben",
     "k": "d",
     "icon": "hand",
     "p": "Besitz und Familie, Zeit und Termine, Hunger, Durst, Fieber, Angst.",
     "ex": "Wir {e:haben} drei Kinder. {e:Hast} du heute Zeit?"
    },
    {
     "t": "mögen",
     "k": "b",
     "icon": "heart",
     "p": "Etwas oder jemanden gern haben – meistens mit einem Nomen.",
     "ex": "Ich {e:mag} Mangos. {e:Magst} du Hunde?"
    },
    {
     "t": "möchten",
     "k": "a",
     "icon": "shopping-bag",
     "p": "Einen Wunsch sagen, höflich bestellen – mit Nomen oder mit Infinitiv am Ende.",
     "ex": "Ich {e:möchte} ein Wasser. Wir {e:möchten} Urlaub machen."
    },
    {
     "t": "wissen",
     "k": "ac",
     "icon": "lightbulb",
     "p": "Eine Information kennen – oft mit das, es oder einem Satz mit wo, wann, wer, ob …",
     "ex": "{e:Weißt} du, wo der Bus hält? – Nein, das {e:weiß} ich nicht."
    },
    {
     "t": "tun",
     "k": "ok",
     "icon": "wrench",
     "p": "Etwas machen. Auch in festen Ausdrücken: weh tun, leid tun.",
     "ex": "Was {e:tust} du da? – Mein Arm {e:tut} weh."
    }
   ]
  },
  {
   "type": "merk",
   "text": "Hunger, Durst, Zeit, Angst, Fieber – das {e:hat} man: Ich {e:habe} Hunger. Ein Adjektiv braucht sein: Ich {e:bin} hungrig."
  },
  {
   "type": "note",
   "title": "Das ist … / Das sind …",
   "text": "Mit das zeigst du auf etwas. Das Verb passt zum Nomen danach: Das {e:ist} mein Bruder. Das {e:sind} meine Eltern. Das {e:ist} ein Handy. Das {e:sind} Äpfel."
  },
  {
   "type": "note",
   "title": "mögen oder möchten?",
   "text": "Ich {e:mag} Kaffee. = Ich trinke Kaffee immer gern. – Ich {e:möchte} einen Kaffee. = Ich habe jetzt einen Wunsch. Im Café bestellst du mit möchten, nicht mit mögen."
  }
 ],
 "examples": [
  "Ich {e:bin} Studentin und {e:habe} heute keine Zeit.",
  "{e:Bist} du müde? – Ja, sehr.",
  "Das {e:sind} meine Großeltern. Sie {e:haben} einen Bauernhof.",
  "{e:Habt} ihr Durst?",
  "Was {e:möchten} Sie trinken?",
  "Mein Sohn {e:mag} keine Tomaten.",
  "{e:Wisst} ihr, wann der Kurs beginnt?",
  "Mein Rücken {e:tut} weh."
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "fill",
   "title": "Neue Nachbarn",
   "instr": "Ergänze das Verb sein in der richtigen Form.",
   "source": {
    "chapter": 3,
    "exercise": "1"
   },
   "items": [
    "Herr Kowalski: Guten Abend! Ich [[bin]] Ihr neuer Nachbar aus Wohnung 4.",
    "Frau Adeyemi: Oh, hallo! Woher [[sind]] Sie?",
    "Herr Kowalski: Ich [[bin]] aus Polen, aus Krakau. Und das hier [[ist]] meine Tochter Ola.",
    "Frau Adeyemi: Hallo, Ola! Wie alt [[bist]] du?",
    "Ola: Ich [[bin]] acht.",
    "Frau Adeyemi: Und [[sind]] Sie schon lange in Dortmund, Herr Kowalski?",
    "Herr Kowalski: Nein, wir [[sind]] erst seit Montag hier. Die Wohnung [[ist]] sehr schön!"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Sätze mit sein",
   "instr": "Schreib einen Satz mit sein. Beginne mit dem ersten Wort.",
   "source": {
    "chapter": 3,
    "exercise": "2"
   },
   "items": [
    {
     "q": "ich / 30 Jahre alt",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin 30 Jahre alt"
     ]
    },
    {
     "q": "du / sehr müde",
     "pre": "",
     "end": ".",
     "ok": [
      "Du bist sehr müde"
     ]
    },
    {
     "q": "er / Taxifahrer",
     "pre": "",
     "end": ".",
     "ok": [
      "Er ist Taxifahrer"
     ]
    },
    {
     "q": "sie (= eine Frau) / in Zürich",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie ist in Zürich"
     ]
    },
    {
     "q": "sie (= mehrere Personen) / aus Peru",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie sind aus Peru"
     ]
    },
    {
     "q": "wir / sehr glücklich",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir sind sehr glücklich"
     ]
    },
    {
     "q": "ihr / im Garten",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihr seid im Garten"
     ]
    },
    {
     "q": "Herr Okoro / im Büro",
     "pre": "",
     "end": ".",
     "ok": [
      "Herr Okoro ist im Büro"
     ]
    },
    {
     "q": "mein Name / Diallo",
     "pre": "",
     "end": ".",
     "ok": [
      "Mein Name ist Diallo"
     ]
    },
    {
     "q": "das / ein Kochbuch",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist ein Kochbuch"
     ]
    },
    {
     "q": "das / meine Kinder",
     "pre": "",
     "end": ".",
     "ok": [
      "Das sind meine Kinder"
     ]
    },
    {
     "q": "Sie (höflich) / Herr Brandt – als Ja/Nein-Frage",
     "pre": "",
     "end": "?",
     "ok": [
      "Sind Sie Herr Brandt"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Das Verb haben",
   "instr": "Ergänze haben in der richtigen Form.",
   "source": {
    "chapter": 3,
    "exercise": "3"
   },
   "items": [
    "– [[Hast]] du heute Abend Zeit? – Ja, ich [[habe]] ab sechs frei.",
    "– Du [[hast]] einen tollen Job! – Ja, und ich [[habe]] auch nette Kollegen.",
    "– [[Habt]] ihr Kinder? – Ja, wir [[haben]] zwei Söhne.",
    "Frau Lindqvist [[hat]] Fieber, und sie [[hat]] auch Kopfschmerzen.",
    "Meine Eltern [[haben]] einen Garten. Und [[haben]] Sie auch einen Garten, Herr Ito?"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "fill",
   "title": "sein oder haben?",
   "instr": "Ergänze sein oder haben in der richtigen Form.",
   "source": {
    "chapter": 3,
    "exercise": "4"
   },
   "items": [
    "Noa und Kian [[sind]] Brüder. Sie [[haben]] eine kleine Wohnung in Kiel.",
    "– [[Bist]] du Lehrerin? – Nein, ich [[bin]] Ärztin.",
    "– [[Haben]] Sie Geschwister? – Ja, ich [[habe]] drei Schwestern. Sie [[sind]] alle in Lagos.",
    "– [[Habt]] ihr ein Auto? – Nein, wir [[haben]] nur Fahrräder. Das [[ist]] gut für die Umwelt.",
    "– [[Hast]] du Hunger? – Ja, und ich [[bin]] auch sehr müde.",
    "– Wie [[ist]] deine Adresse? – Ich wohne in der Bahnhofstraße 12. Das Haus [[ist]] gelb."
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "fill",
   "title": "Mein Onkel Moses",
   "instr": "sein oder haben? Ergänze die richtige Form.",
   "source": {
    "chapter": 3,
    "exercise": "5"
   },
   "items": [
    "Das [[ist]] mein Onkel Moses.",
    "Er [[ist]] 62 Jahre alt und [[hat]] einen langen grauen Bart.",
    "Er [[hat]] einen kleinen Laden in Kampala. Der Laden [[ist]] sehr alt.",
    "Moses und seine Frau [[haben]] fünf Kinder. Die Kinder [[sind]] schon erwachsen.",
    "Moses [[ist]] jetzt Opa und [[hat]] sieben Enkel.",
    "Ich [[bin]] sein Neffe. Wir [[haben]] immer viel Spaß zusammen."
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "In der Eisdiele",
   "instr": "Ergänze möchten in der richtigen Form.",
   "source": {
    "chapter": 3,
    "exercise": "6"
   },
   "items": [
    "Verkäuferin: Hallo! Welche Sorte [[möchten]] Sie?",
    "Herr Ali: Wir [[möchten]] drei Kugeln Eis. Ich [[möchte]] Vanille.",
    "Verkäuferin (zu Lina): [[Möchtest]] du Schokolade oder Erdbeere?",
    "Lina: Ich [[möchte]] Erdbeere, bitte! Und mein Bruder Sami [[möchte]] Zitrone.",
    "Herr Ali und seine Kinder [[möchten]] ein Eis. Herr Ali [[möchte]] Vanille und Lina [[möchte]] Erdbeere.",
    "Und ihr? [[Möchtet]] ihr auch ein Eis?"
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Was magst du?",
   "instr": "Schreib Sätze mit mögen. + heißt: Die Person mag das. – heißt: Die Person mag das nicht. Benutze das kein-Wort aus der Aufgabe.",
   "source": {
    "chapter": 3,
    "exercise": "7"
   },
   "items": [
    {
     "q": "ich / + Tee",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich mag Tee"
     ]
    },
    {
     "q": "ich / – keine Milch",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich mag keine Milch",
      "Ich mag Milch nicht"
     ]
    },
    {
     "q": "meine Schwester / + Pizza",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Schwester mag Pizza"
     ]
    },
    {
     "q": "mein Bruder / – keinen Reis",
     "pre": "",
     "end": ".",
     "ok": [
      "Mein Bruder mag keinen Reis",
      "Mein Bruder mag Reis nicht"
     ]
    },
    {
     "q": "meine Großeltern / + Bananen",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Großeltern mögen Bananen"
     ]
    },
    {
     "q": "meine Großeltern / – keinen Kaffee",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Großeltern mögen keinen Kaffee",
      "Meine Großeltern mögen Kaffee nicht"
     ]
    },
    {
     "q": "wir / + Fußball",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir mögen Fußball"
     ]
    },
    {
     "q": "du / + Tomaten",
     "pre": "",
     "end": ".",
     "ok": [
      "Du magst Tomaten"
     ]
    },
    {
     "q": "ihr / – keine Suppe",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihr mögt keine Suppe",
      "Ihr mögt Suppe nicht"
     ]
    },
    {
     "q": "Frau Ito / + Katzen",
     "pre": "",
     "end": ".",
     "ok": [
      "Frau Ito mag Katzen"
     ]
    }
   ]
  },
  {
   "id": "u8",
   "type": "fill",
   "title": "Das Verb wissen",
   "instr": "Ergänze wissen in der richtigen Form.",
   "source": {
    "chapter": 3,
    "exercise": "8"
   },
   "items": [
    "– Wann beginnt der Film? – Ich [[weiß]] es nicht. [[Weißt]] du es, Kato?",
    "Frag Mama! Sie [[weiß]] immer alles.",
    "– [[Wisst]] ihr schon, wo die Party ist? – Ja, wir [[wissen]] es: bei Lena!",
    "Die Ärzte [[wissen]] noch nicht, was Herr Ito hat.",
    "Entschuldigung, [[wissen]] Sie, wie spät es ist?"
   ],
   "perGap": true
  },
  {
   "id": "u9",
   "type": "fill",
   "title": "Das Verb tun",
   "instr": "Ergänze die Endungen von tun.",
   "source": {
    "chapter": 3,
    "exercise": "9"
   },
   "items": [
    "– Mein Knie tu[[t]] weh. – Oh nein! Was tu[[st]] du jetzt?",
    "– Ich tu[[e]] Eis drauf und mache eine Pause.",
    "– Was tu[[t]] ihr am Wochenende? – Wir tu[[n]] gar nichts. Wir schlafen lange.",
    "Meine Füße tu[[n]] weh. Die Schuhe sind zu klein.",
    "Herr und Frau Ito tu[[n]] viel für ihre Nachbarn.",
    "Das tu[[t]] mir sehr leid!"
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Ich auch!",
   "instr": "Antworte mit ich und auch. Beispiel: Sie ist nervös. Und du? → Ich bin auch nervös.",
   "source": {
    "chapter": 3,
    "training": "Besondere Verben"
   },
   "items": [
    {
     "q": "Er hat Hunger. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe auch Hunger",
      "Auch ich habe Hunger"
     ]
    },
    {
     "q": "Wir sind müde. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin auch müde",
      "Auch ich bin müde"
     ]
    },
    {
     "q": "Sie hat ein Fahrrad. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe auch ein Fahrrad",
      "Auch ich habe ein Fahrrad"
     ]
    },
    {
     "q": "Mein Bruder ist Koch. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin auch Koch",
      "Auch ich bin Koch",
      "Ich bin auch Köchin",
      "Auch ich bin Köchin"
     ]
    },
    {
     "q": "Die Kinder haben Durst. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe auch Durst",
      "Auch ich habe Durst"
     ]
    },
    {
     "q": "Lena ist aus Kenia. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin auch aus Kenia",
      "Auch ich bin aus Kenia"
     ]
    },
    {
     "q": "Wir haben zwei Katzen. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe auch zwei Katzen",
      "Auch ich habe zwei Katzen"
     ]
    },
    {
     "q": "Er ist krank. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin auch krank",
      "Auch ich bin krank"
     ]
    },
    {
     "q": "Meine Eltern haben Zeit. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe auch Zeit",
      "Auch ich habe Zeit"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Ich auch!",
  "intro": "Hör den Satz und antworte: Bei mir ist das auch so. Achte auf bin und habe. Sag die Antwort laut, dann prüf dich.",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Er hat Hunger. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich {e:habe} auch Hunger."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir sind müde. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich {e:bin} auch müde."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Sie hat ein Fahrrad. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich {e:habe} auch ein Fahrrad."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Mein Bruder ist Koch. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich {e:bin} auch Koch."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Kinder haben Durst. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich {e:habe} auch Durst."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Lena ist aus Kenia. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich {e:bin} auch aus Kenia."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir haben zwei Katzen. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich {e:habe} auch zwei Katzen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Er ist krank. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich {e:bin} auch krank."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Meine Eltern haben Zeit. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich {e:habe} auch Zeit."
   }
  ]
 },
 "source": {
  "chapter": 3,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room() + K.shadow(150) + K.shadow(392) + K.table(272, 238, 132) + K.cup(246, 238) + K.plate(298, 238) +
    K.person({ x: 150, shirt: 'var(--dat)', skin: 4, hair: 'bun', hc: 'var(--hair4)', armR: 'front', face: 'o' }) +
    K.person({ x: 392, shirt: 'var(--akk)', apron: 'var(--card)', skin: 1, hair: 'short', armL: 'front', glasses: true,
      extra: '<rect x="-80" y="-118" width="24" height="30" rx="3" fill="var(--card)" stroke="var(--line)" stroke-width="1.5" transform="rotate(-8)"/>' }) +
    K.bubble(140, 76, 'Ich *bin* müde …', { tail: 'c' }) + K.bubble(176, 122, '… und ich *habe* Hunger!', { tail: 'l' }) + K.bubble(392, 102, 'Was *möchten* Sie?', { tail: 'c' }),
    'Im Café: Ein Gast ist müde und hat Hunger. Der Kellner fragt: Was möchten Sie?') }));
