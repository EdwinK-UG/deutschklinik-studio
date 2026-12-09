/* Kapitel 26 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 26,
 "level": "A1",
 "group": "Gestern: die erste Vergangenheit",
 "title": "Vergangenes erzählen: haben + Partizip",
 "kicker": "Ich habe Pizza gemacht.",
 "intro": "Was war gestern, letzte Woche, vor einem Jahr? Beim Erzählen nimmt man meistens das <b>Perfekt</b>. Fast alle Verben bilden es mit <b>haben</b> + <b>Partizip</b>: haben steht auf Position 2, das Partizip ganz am Ende.",
 "hero": "Gestern {v:habe} ich Pizza {t:gemacht}.",
 "lemmas": {
  "gemacht": "machen",
  "gearbeitet": "arbeiten",
  "gegessen": "essen",
  "gesehen": "sehen",
  "gelesen": "lesen",
  "gelernt": "lernen",
  "geschrieben": "schreiben",
  "getrunken": "trinken",
  "gekauft": "kaufen",
  "gekocht": "kochen",
  "gespielt": "spielen",
  "gehört": "hören",
  "bestellt": "bestellen",
  "gefunden": "finden",
  "gemalt": "malen",
  "vergessen": "vergessen",
  "gesucht": "suchen",
  "besucht": "besuchen",
  "getestet": "testen",
  "geredet": "reden",
  "bezahlt": "bezahlen",
  "gesagt": "sagen",
  "benutzt": "benutzen",
  "kennengelernt": "kennenlernen",
  "gebeten": "bitten",
  "getragen": "tragen",
  "erzählt": "erzählen",
  "geschlafen": "schlafen",
  "gesprochen": "sprechen",
  "genommen": "nehmen",
  "geholfen": "helfen",
  "telefoniert": "telefonieren",
  "fotografiert": "fotografieren",
  "getanzt": "tanzen",
  "gelacht": "lachen",
  "geputzt": "putzen",
  "gebacken": "backen",
  "gezeigt": "zeigen",
  "unterschrieben": "unterschreiben",
  "angerufen": "anrufen",
  "gewaschen": "waschen",
  "gesungen": "singen",
  "gebracht": "bringen",
  "gewartet": "warten",
  "geantwortet": "antworten",
  "geöffnet": "öffnen",
  "habe": "haben",
  "hast": "haben",
  "hat": "haben",
  "habt": "haben"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Heute oder schon vorbei?",
   "head": [
    "",
    "Präsens: jetzt, heute",
    "Perfekt: vorbei"
   ],
   "rows": [
    [
     "Frage",
     "Was {v:machst} du heute?",
     "Was {v:hast} du am Samstag {t:gemacht}?"
    ],
    [
     "Arbeit",
     "Heute {v:arbeite} ich zu Hause.",
     "Am Samstag {v:habe} ich im Laden {t:gearbeitet}."
    ],
    [
     "Essen",
     "Ich {v:koche} Bohnen mit Reis.",
     "Mittags {v:habe} ich nur einen Apfel {t:gegessen}."
    ],
    [
     "Freizeit",
     "Am Abend {v:spiele} ich Gitarre.",
     "Am Abend {v:habe} ich eine Serie {t:gesehen}."
    ],
    [
     "Schlaf",
     "Ich {v:schlafe} heute lange.",
     "Danach {v:habe} ich sofort {t:geschlafen}."
    ]
   ],
   "foot": "Links: Das passiert jetzt. Rechts: Das ist schon passiert – Wanjiru erzählt vom Samstag. Zeitwörter helfen: {e:heute}, {e:jetzt} → Präsens; {e:gestern}, {e:vor drei Tagen} → Perfekt."
  },
  {
   "type": "cards",
   "title": "Diese Wörter zeigen die Zeit",
   "min": "13rem",
   "items": [
    {
     "t": "Jetzt → Präsens",
     "k": "n",
     "icon": "clock",
     "p": "jetzt · heute · gerade · im Moment",
     "ex": "Jetzt {v:trinke} ich einen Tee."
    },
    {
     "t": "Vorbei → Perfekt",
     "k": "ac",
     "icon": "history",
     "p": "vor zehn Minuten · vor einer Stunde · gestern · vorgestern · letzte Woche · vor drei Monaten · vor vielen Jahren",
     "ex": "Vor einer Stunde {v:habe} ich Tee {t:getrunken}."
    }
   ]
  },
  {
   "type": "merk",
   "text": "Über Vergangenes spricht man meistens im Perfekt – und die meisten Verben brauchen dafür {v:haben} + {t:Partizip}."
  },
  {
   "type": "conj",
   "title": "haben + Partizip",
   "intro": "Nur <b>haben</b> ändert sich. Das Partizip bleibt immer gleich.",
   "verbs": {
    "kaufen": {
     "f": [
      "habe … {e:gekauft}",
      "hast … {e:gekauft}",
      "hat … {e:gekauft}",
      "haben … {e:gekauft}",
      "habt … {e:gekauft}",
      "haben … {e:gekauft}"
     ],
     "n": "Regelmäßig: ge- + Stamm + -t."
    },
    "essen": {
     "f": [
      "habe … {e:gegessen}",
      "hast … {e:gegessen}",
      "hat … {e:gegessen}",
      "haben … {e:gegessen}",
      "habt … {e:gegessen}",
      "haben … {e:gegessen}"
     ],
     "n": "Unregelmäßig: ge- + Stamm + -en."
    }
   }
  },
  {
   "type": "slots",
   "title": "Die Satzklammer: haben vorn, Partizip am Ende",
   "rows": [
    [
     [
      "Ich",
      "n",
      "Position 1"
     ],
     [
      "habe",
      "v",
      "Position 2 · haben"
     ],
     [
      "drei Stunden",
      "x",
      "Mitte"
     ],
     [
      "gelernt",
      "vt",
      "Ende · Partizip"
     ]
    ],
    [
     [
      "Danach",
      "x",
      "Position 1"
     ],
     [
      "habe",
      "v",
      "Position 2 · haben"
     ],
     [
      "ich eine Pause",
      "x",
      "Subjekt nach dem Verb"
     ],
     [
      "gemacht",
      "vt",
      "Ende · Partizip"
     ]
    ],
    [
     [
      "Wen",
      "q",
      "Position 1 · W-Wort"
     ],
     [
      "hast",
      "v",
      "Position 2 · haben"
     ],
     [
      "du im Bus",
      "x",
      "Mitte"
     ],
     [
      "getroffen",
      "vt",
      "Ende · Partizip"
     ]
    ],
    [
     [
      "Habt",
      "v",
      "Position 1 · haben"
     ],
     [
      "ihr den Brief",
      "x",
      "Mitte"
     ],
     [
      "gelesen",
      "vt",
      "Ende · Partizip"
     ]
    ],
    [
     [
      "Ich",
      "n",
      "Position 1"
     ],
     [
      "habe",
      "v",
      "Position 2"
     ],
     [
      "die Frage nicht",
      "x",
      "nicht vor dem Partizip"
     ],
     [
      "verstanden",
      "vt",
      "Ende · Partizip"
     ]
    ]
   ],
   "note": "In Aussagen und W-Fragen steht <b>haben</b> auf Position 2 – auch wenn ein Zeitwort wie <i>danach</i> vorn steht. Dann kommt das Subjekt direkt nach haben. Nur in Ja/Nein-Fragen steht haben auf Position 1. Das Partizip steht immer am Ende."
  },
  {
   "type": "grid",
   "title": "Wichtige Partizipien aus diesem Kapitel",
   "head": [
    "Typ",
    "Infinitiv → Partizip"
   ],
   "rows": [
    [
     "regelmäßig: ge- … -t",
     "fragen → {e:ge}frag{e:t} · sagen → {e:ge}sag{e:t} · kaufen → {e:ge}kauf{e:t} · spielen → {e:ge}spiel{e:t}"
    ],
    [
     "Stamm auf -t/-d: ge- … -et",
     "arbeiten → {e:ge}arbeit{e:et} · testen → {e:ge}test{e:et} · reden → {e:ge}red{e:et}"
    ],
    [
     "unregelmäßig: ge- … -en",
     "lesen → {e:ge}les{e:en} · essen → {e:ge}gess{e:en} · schlafen → {e:ge}schlaf{e:en} · treffen → {e:ge}troff{e:en} · trinken → {e:ge}trunk{e:en} · schreiben → {e:ge}schrieb{e:en}"
    ],
    [
     "ohne ge-: -ieren, be-, er-, ver-",
     "telefonieren → telefonier{e:t} · bezahlen → bezahl{e:t} · erzählen → erzähl{e:t} · verstehen → verstand{e:en}"
    ],
    [
     "trennbar: ge in der Mitte",
     "kennenlernen → kennen{e:ge}lern{e:t} · wiedersehen → wieder{e:ge}seh{e:en}"
    ]
   ],
   "foot": "Unregelmäßige Partizipien lernst du am besten zusammen mit dem Infinitiv. Alle Regeln zum Partizip findest du in Kapitel 28."
  },
  {
   "type": "note",
   "title": "Nicht alle Verben nehmen haben",
   "text": "Einige Verben bilden das Perfekt mit sein, zum Beispiel fahren, gehen, kommen und einschlafen: Ich {v:bin} nach Hause {t:gegangen}. Mehr dazu in Kapitel 27. Bei sein und haben selbst sagt man in der Vergangenheit meistens war und hatte (Kapitel 25 und 30)."
  }
 ],
 "examples": [
  "Ich {v:habe} gestern drei Stunden {t:gelernt}.",
  "Was {v:hast} du am Wochenende {t:gekocht}?",
  "Danach {v:haben} wir lange {t:geredet}.",
  "{v:Habt} ihr die Nachricht {t:gelesen}?",
  "Kato {v:hat} vor zwei Jahren Deutsch {t:gelernt}.",
  "Ich {v:habe} die Hausaufgabe nicht {t:verstanden}.",
  "Wann {v:haben} Sie das Paket {t:bekommen}?"
 ],
 "exercises": [
  {
   "id": "u2",
   "type": "choice",
   "title": "haben und Partizip",
   "instr": "Wähle die richtige Form von haben – und, wo es eine zweite Lücke gibt, das richtige Partizip.",
   "source": {
    "chapter": 26,
    "exercise": "1"
   },
   "items": [
    "Ich ((habe|hat|hast)) heute Morgen Brot ((gebacken|backen|gebackt)).",
    "((Hast|Habt|Hat)) du die Nachricht von Wanjiru gelesen?",
    "Kato ((hat|habe|haben)) den ganzen Tag im Garten ((gearbeitet|gearbeit|arbeitet)).",
    "Wir ((haben|habt|hat)) am Abend Karten gespielt.",
    "Was ((habt|haben|hast)) ihr im Urlaub ((fotografiert|gefotografiert|fotografieren))?",
    "Frau Okafor, ((haben|hat|habt)) Sie das Formular schon unterschrieben?",
    "Die Kinder ((haben|hat|habt)) im Kino laut ((gelacht|gelachen|lachen)).",
    "Lena ((hat|haben|hast)) gestern ihre Tante angerufen."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "order",
   "title": "Sätze bauen",
   "instr": "Bring die Wörter in die richtige Reihenfolge: haben auf Position 2 (bei Ja/Nein-Fragen auf Position 1), das Partizip ans Ende.",
   "source": {
    "chapter": 26,
    "exercise": "1"
   },
   "items": [
    {
     "tiles": [
      "viel",
      "Jonas",
      "letzte Woche",
      "gearbeitet",
      "hat"
     ],
     "end": ".",
     "ok": [
      "Jonas hat letzte Woche viel gearbeitet"
     ]
    },
    {
     "tiles": [
      "gekauft",
      "Ich",
      "habe",
      "die Fahrkarte",
      "nicht"
     ],
     "end": ".",
     "ok": [
      "Ich habe die Fahrkarte nicht gekauft"
     ]
    },
    {
     "tiles": [
      "Was",
      "ihr",
      "gegessen",
      "im Café",
      "habt"
     ],
     "end": "?",
     "ok": [
      "Was habt ihr im Café gegessen"
     ]
    },
    {
     "tiles": [
      "du",
      "Hast",
      "gehört",
      "schon das neue Lied"
     ],
     "end": "?",
     "ok": [
      "Hast du schon das neue Lied gehört"
     ]
    },
    {
     "tiles": [
      "bestellt",
      "das Taxi",
      "Sie",
      "Haben"
     ],
     "end": "?",
     "ok": [
      "Haben Sie das Taxi bestellt"
     ]
    },
    {
     "tiles": [
      "Die Kinder",
      "gezeigt",
      "haben",
      "uns",
      "ihre Bilder"
     ],
     "end": ".",
     "ok": [
      "Die Kinder haben uns ihre Bilder gezeigt"
     ]
    },
    {
     "tiles": [
      "Dann",
      "wir",
      "haben",
      "getanzt",
      "lange"
     ],
     "end": ".",
     "ok": [
      "Dann haben wir lange getanzt"
     ]
    },
    {
     "tiles": [
      "Wann",
      "Sie",
      "den Brief",
      "haben",
      "geschrieben"
     ],
     "end": "?",
     "ok": [
      "Wann haben Sie den Brief geschrieben"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "fill",
   "title": "Wie heißt der Infinitiv?",
   "instr": "Lies den Satz im Perfekt und schreib den Infinitiv.",
   "source": {
    "chapter": 26,
    "exercise": "2a"
   },
   "items": [
    "Kato hat seiner Mutter eine Karte geschrieben. → [[schreiben]]",
    "Wir haben im Park Fußball gespielt. → [[spielen]]",
    "Hast du meinen Schlüssel gefunden? → [[finden]]",
    "Die Ärztin hat lange mit mir gesprochen. → [[sprechen]]",
    "Ich habe den Bus um acht genommen. → [[nehmen]]",
    "Lena und Tom haben zusammen gekocht und gegessen. → [[kochen]] und [[essen]]",
    "Habt ihr den Nachbarn geholfen? → [[helfen]]",
    "Ich habe Wanjiru im Deutschkurs kennengelernt. → [[kennenlernen]]",
    "Er hat die Rechnung schon bezahlt. → [[bezahlen]]"
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Und heute?",
   "instr": "Das war früher – und heute ist es genauso. Schreib den Satz im Präsens und beginne mit „Heute“.",
   "source": {
    "chapter": 26,
    "exercise": "2b"
   },
   "items": [
    {
     "q": "Kato hat seiner Mutter eine Karte geschrieben.",
     "pre": "Heute",
     "end": ".",
     "ok": [
      "schreibt Kato seiner Mutter eine Karte",
      "Heute schreibt Kato seiner Mutter eine Karte"
     ]
    },
    {
     "q": "Wir haben im Park Fußball gespielt.",
     "pre": "Heute",
     "end": ".",
     "ok": [
      "spielen wir im Park Fußball",
      "Heute spielen wir im Park Fußball"
     ]
    },
    {
     "q": "Die Ärztin hat lange mit mir gesprochen.",
     "pre": "Heute",
     "end": ".",
     "ok": [
      "spricht die Ärztin lange mit mir",
      "Heute spricht die Ärztin lange mit mir"
     ]
    },
    {
     "q": "Ich habe den Bus um acht genommen.",
     "pre": "Heute",
     "end": ".",
     "ok": [
      "nehme ich den Bus um acht",
      "Heute nehme ich den Bus um acht"
     ]
    },
    {
     "q": "Lena und Tom haben zusammen gekocht und gegessen.",
     "pre": "Heute",
     "end": ".",
     "ok": [
      "kochen und essen Lena und Tom zusammen",
      "Heute kochen und essen Lena und Tom zusammen"
     ]
    },
    {
     "q": "Ihr habt den Nachbarn geholfen.",
     "pre": "Heute",
     "end": ".",
     "ok": [
      "helft ihr den Nachbarn",
      "Heute helft ihr den Nachbarn"
     ]
    },
    {
     "q": "Du hast viel Wasser getrunken.",
     "pre": "Heute",
     "end": ".",
     "ok": [
      "trinkst du viel Wasser",
      "Heute trinkst du viel Wasser"
     ]
    },
    {
     "q": "Sie hat einen Roman gelesen.",
     "pre": "Heute",
     "end": ".",
     "ok": [
      "liest sie einen Roman",
      "Heute liest sie einen Roman"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Antworte mit dem Wortkasten",
   "instr": "Antworte im Perfekt mit einem ganzen Satz. Nimm ein Wort aus dem Kasten. Beginne mit „Ich“ oder „Wir“.",
   "source": {
    "chapter": 26,
    "exercise": "3"
   },
   "bank": [
    "eine Suppe",
    "einen Orangensaft",
    "eine E-Mail",
    "eine Jacke",
    "den Schlüssel",
    "Schach",
    "ein Hörbuch",
    "ein Bild"
   ],
   "items": [
    {
     "q": "Was hast du gekocht?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe eine Suppe gekocht"
     ]
    },
    {
     "q": "Was hast du bestellt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe einen Orangensaft bestellt"
     ]
    },
    {
     "q": "Was hast du geschrieben?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe eine E-Mail geschrieben"
     ]
    },
    {
     "q": "Was hast du gekauft?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe eine Jacke gekauft"
     ]
    },
    {
     "q": "Was hast du nicht gefunden?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe den Schlüssel nicht gefunden"
     ]
    },
    {
     "q": "Was habt ihr gespielt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben Schach gespielt"
     ]
    },
    {
     "q": "Was hast du gehört?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe ein Hörbuch gehört"
     ]
    },
    {
     "q": "Was habt ihr gemalt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben ein Bild gemalt"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Amaras Fahrrad",
   "instr": "Erzähl die Geschichte im Perfekt. Beginne jeden Satz mit dem Subjekt. Die Partizipien: gesucht, geschrieben, besucht, getestet, getrunken, geredet, bezahlt, gesagt, benutzt, gekauft.",
   "source": {
    "chapter": 26,
    "exercise": "4"
   },
   "items": [
    {
     "q": "suchen: Amara • ein gebrauchtes Fahrrad",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara hat ein gebrauchtes Fahrrad gesucht"
     ]
    },
    {
     "q": "schreiben: sie • dem Verkäufer eine Nachricht",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie hat dem Verkäufer eine Nachricht geschrieben"
     ]
    },
    {
     "q": "besuchen: sie • am Sonntag • den Verkäufer",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie hat am Sonntag den Verkäufer besucht",
      "Sie hat den Verkäufer am Sonntag besucht"
     ]
    },
    {
     "q": "testen: sie • das Fahrrad im Hof",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie hat das Fahrrad im Hof getestet",
      "Sie hat im Hof das Fahrrad getestet"
     ]
    },
    {
     "q": "trinken: sie (Plural) • zusammen einen Tee",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie haben zusammen einen Tee getrunken",
      "Sie haben einen Tee zusammen getrunken"
     ]
    },
    {
     "q": "reden: sie (Plural) • lange über den Preis",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie haben lange über den Preis geredet",
      "Sie haben über den Preis lange geredet"
     ]
    },
    {
     "q": "bezahlen: Amara • 80 Euro",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara hat 80 Euro bezahlt",
      "Amara hat achtzig Euro bezahlt"
     ]
    },
    {
     "q": "sagen: der Verkäufer • „Viel Spaß!“",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Verkäufer hat „Viel Spaß!“ gesagt",
      "Der Verkäufer hat gesagt: „Viel Spaß!“"
     ]
    },
    {
     "q": "benutzen: Amara • das Fahrrad • jeden Tag",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara hat das Fahrrad jeden Tag benutzt",
      "Amara hat jeden Tag das Fahrrad benutzt"
     ]
    },
    {
     "q": "kaufen: sie • kein Busticket mehr",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie hat kein Busticket mehr gekauft"
     ]
    }
   ]
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Eine Nachricht an Jonas",
   "instr": "Ergänze die Verben im Perfekt: zuerst die Form von haben, dann das Partizip. Die Verben: kennenlernen, bitten (gebeten), tragen (getragen), bestellen, erzählen, machen, schlafen.",
   "source": {
    "chapter": 26,
    "exercise": "5"
   },
   "frame": "mail",
   "subject": "Mein Wochenende",
   "flow": true,
   "items": [
    "Am Samstag [[habe]] ich meine neue Nachbarin [[kennengelernt]].",
    "Sie [[hat]] mich um Hilfe [[gebeten]] – ihr Sofa war sehr schwer!",
    "Wir [[haben]] das Sofa zusammen in den dritten Stock [[getragen]].",
    "Danach [[haben]] wir Pizza [[bestellt]].",
    "Beim Essen [[hat]] sie mir viel über Ghana [[erzählt]].",
    "[[Hast]] du am Wochenende auch etwas Schönes [[gemacht]]?",
    "Ich [[habe]] am Sonntag bis zwölf Uhr [[geschlafen]]! Viele Grüße, Kato"
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Nichts!",
   "instr": "Antworte auf die Frage im Perfekt mit „nichts“. Aus du wird ich, aus ihr wird wir.",
   "source": {
    "chapter": 26,
    "training": "Perfekt mit haben 1"
   },
   "items": [
    {
     "q": "Was hast du gekauft?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe nichts gekauft"
     ]
    },
    {
     "q": "Was habt ihr gekocht?",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben nichts gekocht"
     ]
    },
    {
     "q": "Was hast du gehört?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe nichts gehört"
     ]
    },
    {
     "q": "Was habt ihr bestellt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben nichts bestellt"
     ]
    },
    {
     "q": "Was hast du geschrieben?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe nichts geschrieben"
     ]
    },
    {
     "q": "Was hast du gefunden?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe nichts gefunden"
     ]
    },
    {
     "q": "Was habt ihr gelernt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben nichts gelernt"
     ]
    },
    {
     "q": "Was hast du gemalt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe nichts gemalt"
     ]
    },
    {
     "q": "Was hast du vergessen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe nichts vergessen"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Nein, nie!",
   "instr": "Antworte im Präsens mit „nie“: Nein, ich … nie … Aus du wird ich, aus ihr wird wir.",
   "source": {
    "chapter": 26,
    "training": "Perfekt mit haben 2"
   },
   "items": [
    {
     "q": "Hast du am Wochenende Sport gemacht?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich mache nie Sport",
      "Ich mache nie Sport"
     ]
    },
    {
     "q": "Habt ihr gestern Karten gespielt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, wir spielen nie Karten",
      "Wir spielen nie Karten"
     ]
    },
    {
     "q": "Hast du heute Radio gehört?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich höre nie Radio",
      "Ich höre nie Radio"
     ]
    },
    {
     "q": "Hast du schon mal Fisch gekocht?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich koche nie Fisch",
      "Ich koche nie Fisch"
     ]
    },
    {
     "q": "Hast du deine Oma besucht?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich besuche nie meine Oma",
      "Ich besuche nie meine Oma",
      "Nein, ich besuche meine Oma nie",
      "Ich besuche meine Oma nie"
     ]
    },
    {
     "q": "Habt ihr im Kurs gesungen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, wir singen nie im Kurs",
      "Wir singen nie im Kurs",
      "Nein, wir singen im Kurs nie",
      "Wir singen im Kurs nie"
     ]
    },
    {
     "q": "Hast du das Auto gewaschen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich wasche nie das Auto",
      "Ich wasche nie das Auto",
      "Nein, ich wasche das Auto nie",
      "Ich wasche das Auto nie"
     ]
    },
    {
     "q": "Hast du ein Taxi bestellt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich bestelle nie ein Taxi",
      "Ich bestelle nie ein Taxi"
     ]
    },
    {
     "q": "Hast du heute E-Mails geschrieben?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich schreibe nie E-Mails",
      "Ich schreibe nie E-Mails"
     ]
    },
    {
     "q": "Hast du schon mal im Zug gearbeitet?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich arbeite nie im Zug",
      "Ich arbeite nie im Zug",
      "Nein, ich arbeite im Zug nie",
      "Ich arbeite im Zug nie"
     ]
    }
   ]
  },
  {
   "id": "t3",
   "type": "type",
   "title": "Doch, schon oft!",
   "instr": "Widersprich mit „Doch“ und antworte im Perfekt mit „schon oft“.",
   "source": {
    "chapter": 26,
    "training": "Perfekt mit haben 3"
   },
   "items": [
    {
     "q": "Kochst du nie?",
     "pre": "",
     "end": ".",
     "ok": [
      "Doch, ich habe schon oft gekocht"
     ]
    },
    {
     "q": "Tanzt ihr nie?",
     "pre": "",
     "end": ".",
     "ok": [
      "Doch, wir haben schon oft getanzt"
     ]
    },
    {
     "q": "Spielst du nie Gitarre?",
     "pre": "",
     "end": ".",
     "ok": [
      "Doch, ich habe schon oft Gitarre gespielt"
     ]
    },
    {
     "q": "Malst du nie?",
     "pre": "",
     "end": ".",
     "ok": [
      "Doch, ich habe schon oft gemalt"
     ]
    },
    {
     "q": "Lacht ihr nie?",
     "pre": "",
     "end": ".",
     "ok": [
      "Doch, wir haben schon oft gelacht"
     ]
    },
    {
     "q": "Lernst du nie mit Musik?",
     "pre": "",
     "end": ".",
     "ok": [
      "Doch, ich habe schon oft mit Musik gelernt"
     ]
    },
    {
     "q": "Fotografierst du nie?",
     "pre": "",
     "end": ".",
     "ok": [
      "Doch, ich habe schon oft fotografiert"
     ]
    },
    {
     "q": "Putzt du nie das Bad?",
     "pre": "",
     "end": ".",
     "ok": [
      "Doch, ich habe schon oft das Bad geputzt",
      "Doch, ich habe das Bad schon oft geputzt"
     ]
    },
    {
     "q": "Hilfst du nie deinem Bruder?",
     "pre": "",
     "end": ".",
     "ok": [
      "Doch, ich habe schon oft meinem Bruder geholfen",
      "Doch, ich habe meinem Bruder schon oft geholfen"
     ]
    },
    {
     "q": "Backt ihr nie Brot?",
     "pre": "",
     "end": ".",
     "ok": [
      "Doch, wir haben schon oft Brot gebacken"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Was hast du gemacht?",
  "intro": "Lies die Frage, antworte laut und deck dann die Lösung auf. Drei Runden: nichts – nie – doch, schon oft.",
  "altLabel": "Antwort",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Was hast du gekauft?"
     ],
     [
      "e",
      "",
      "nichts"
     ]
    ],
    "say": "Ich {v:habe} nichts {t:gekauft}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Was habt ihr gekocht?"
     ],
     [
      "e",
      "",
      "nichts"
     ]
    ],
    "say": "Wir {v:haben} nichts {t:gekocht}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Was hast du gehört?"
     ],
     [
      "e",
      "",
      "nichts"
     ]
    ],
    "say": "Ich {v:habe} nichts {t:gehört}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Was habt ihr bestellt?"
     ],
     [
      "e",
      "",
      "nichts"
     ]
    ],
    "say": "Wir {v:haben} nichts {t:bestellt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Was hast du geschrieben?"
     ],
     [
      "e",
      "",
      "nichts"
     ]
    ],
    "say": "Ich {v:habe} nichts {t:geschrieben}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Was hast du gefunden?"
     ],
     [
      "e",
      "",
      "nichts"
     ]
    ],
    "say": "Ich {v:habe} nichts {t:gefunden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Was habt ihr gelernt?"
     ],
     [
      "e",
      "",
      "nichts"
     ]
    ],
    "say": "Wir {v:haben} nichts {t:gelernt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Was hast du gemalt?"
     ],
     [
      "e",
      "",
      "nichts"
     ]
    ],
    "say": "Ich {v:habe} nichts {t:gemalt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Was hast du vergessen?"
     ],
     [
      "e",
      "",
      "nichts"
     ]
    ],
    "say": "Ich {v:habe} nichts {t:vergessen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Hast du am Wochenende Sport gemacht?"
     ],
     [
      "e",
      "",
      "nie"
     ]
    ],
    "say": "Nein, ich {v:mache} nie Sport."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Habt ihr gestern Karten gespielt?"
     ],
     [
      "e",
      "",
      "nie"
     ]
    ],
    "say": "Nein, wir {v:spielen} nie Karten."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Hast du heute Radio gehört?"
     ],
     [
      "e",
      "",
      "nie"
     ]
    ],
    "say": "Nein, ich {v:höre} nie Radio."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Hast du schon mal Fisch gekocht?"
     ],
     [
      "e",
      "",
      "nie"
     ]
    ],
    "say": "Nein, ich {v:koche} nie Fisch."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Hast du deine Oma besucht?"
     ],
     [
      "e",
      "",
      "nie"
     ]
    ],
    "say": "Nein, ich {v:besuche} nie meine Oma."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Habt ihr im Kurs gesungen?"
     ],
     [
      "e",
      "",
      "nie"
     ]
    ],
    "say": "Nein, wir {v:singen} nie im Kurs."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Hast du das Auto gewaschen?"
     ],
     [
      "e",
      "",
      "nie"
     ]
    ],
    "say": "Nein, ich {v:wasche} nie das Auto."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Hast du ein Taxi bestellt?"
     ],
     [
      "e",
      "",
      "nie"
     ]
    ],
    "say": "Nein, ich {v:bestelle} nie ein Taxi."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Hast du heute E-Mails geschrieben?"
     ],
     [
      "e",
      "",
      "nie"
     ]
    ],
    "say": "Nein, ich {v:schreibe} nie E-Mails."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Hast du schon mal im Zug gearbeitet?"
     ],
     [
      "e",
      "",
      "nie"
     ]
    ],
    "say": "Nein, ich {v:arbeite} nie im Zug."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Kochst du nie?"
     ],
     [
      "e",
      "",
      "Doch, schon oft"
     ]
    ],
    "say": "Doch, ich {v:habe} schon oft {t:gekocht}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Tanzt ihr nie?"
     ],
     [
      "e",
      "",
      "Doch, schon oft"
     ]
    ],
    "say": "Doch, wir {v:haben} schon oft {t:getanzt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Spielst du nie Gitarre?"
     ],
     [
      "e",
      "",
      "Doch, schon oft"
     ]
    ],
    "say": "Doch, ich {v:habe} schon oft Gitarre {t:gespielt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Malst du nie?"
     ],
     [
      "e",
      "",
      "Doch, schon oft"
     ]
    ],
    "say": "Doch, ich {v:habe} schon oft {t:gemalt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Lacht ihr nie?"
     ],
     [
      "e",
      "",
      "Doch, schon oft"
     ]
    ],
    "say": "Doch, wir {v:haben} schon oft {t:gelacht}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Lernst du nie mit Musik?"
     ],
     [
      "e",
      "",
      "Doch, schon oft"
     ]
    ],
    "say": "Doch, ich {v:habe} schon oft mit Musik {t:gelernt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Fotografierst du nie?"
     ],
     [
      "e",
      "",
      "Doch, schon oft"
     ]
    ],
    "say": "Doch, ich {v:habe} schon oft {t:fotografiert}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Putzt du nie das Bad?"
     ],
     [
      "e",
      "",
      "Doch, schon oft"
     ]
    ],
    "say": "Doch, ich {v:habe} schon oft das Bad {t:geputzt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Hilfst du nie deinem Bruder?"
     ],
     [
      "e",
      "",
      "Doch, schon oft"
     ]
    ],
    "say": "Doch, ich {v:habe} schon oft meinem Bruder {t:geholfen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Backt ihr nie Brot?"
     ],
     [
      "e",
      "",
      "Doch, schon oft"
     ]
    ],
    "say": "Doch, wir {v:haben} schon oft Brot {t:gebacken}."
   }
  ]
 },
 "source": {
  "chapter": 26,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room() + K.table(270, 236, 150) +
    `<ellipse cx="266" cy="232" rx="44" ry="9" fill="var(--card)" stroke="var(--line)" stroke-width="1.5"/><ellipse cx="266" cy="228" rx="36" ry="7" fill="var(--nom)"/><g fill="var(--die)"><circle cx="252" cy="227" r="3.5"/><circle cx="270" cy="229" r="3.5"/><circle cx="284" cy="226" r="3.5"/></g><g fill="var(--das)"><circle cx="262" cy="225" r="2"/><circle cx="278" cy="230" r="2"/></g><path d="M256 212q4-8 0-14M272 212q4-8 0-14" stroke="var(--mut)" stroke-width="1.6" fill="none" opacity=".6"/>` +
    K.shadow(150) + K.shadow(400) +
    K.person({ x: 150, shirt: 'var(--akk)', apron: 'var(--card)', skin: 3, hair: 'curly', hc: 'var(--hair2)', armR: 'front', face: 'open' }) +
    K.person({ x: 400, shirt: 'var(--die)', skin: 1, hair: 'long', hc: 'var(--hair2)', armL: 'front', armR: 'chest' }) +
    K.bubble(150, 92, 'Ich *habe* Pizza *gemacht*!', { tail: 'c' }) + K.bubble(404, 120, 'Mmh, lecker!', { tail: 'c' }),
    'In der Küche: Ein Mann hat Pizza gemacht. Eine Frau sagt: Mmh, lecker!') }));
