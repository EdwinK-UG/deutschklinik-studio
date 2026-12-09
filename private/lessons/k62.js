/* Kapitel 62 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 62,
 "level": "B1",
 "group": "Passiv, Futur und werden",
 "title": "Passiv Präsens: werden + Partizip II",
 "kicker": "Das Brot wird frisch gebacken.",
 "intro": "Im Passiv steht die <b>Handlung</b> im Mittelpunkt, nicht die Person. Du bildest es mit <b>werden</b> und dem <b>Partizip II</b>. Mit einem Modalverb heißt es am Ende: <b>Partizip II + werden</b>.",
 "hero": "Hier {v:wird} ein neues Haus {t:gebaut}.",
 "lemmas": {
  "wird": "werden",
  "werden": "werden",
  "wirst": "werden",
  "gebaut": "bauen",
  "gebacken": "backen",
  "gegossen": "gießen",
  "gesprochen": "sprechen",
  "geöffnet": "öffnen"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Aktiv oder Passiv?",
   "head": [
    "",
    "Satz",
    "Was ist wichtig?"
   ],
   "rows": [
    [
     "Aktiv",
     "{n:Die Bäckerin} backt {a:das Brot}.",
     "die Person: Wer macht etwas?"
    ],
    [
     "Passiv",
     "{n:Das Brot} {v:wird} {t:gebacken}.",
     "die Handlung: Was passiert?"
    ]
   ],
   "hl": [
    1
   ],
   "foot": "Im Passiv ist die <b>Aktion</b> wichtiger als die Person. Oft weiß man nicht, wer etwas macht – oder es ist egal: Die Post wird jeden Morgen gebracht."
  },
  {
   "type": "slots",
   "title": "So ist der Passivsatz gebaut",
   "rows": [
    [
     [
      "Das Brot",
      "n",
      "Subjekt"
     ],
     [
      "wird",
      "v",
      "Position 2: werden"
     ],
     [
      "jeden Morgen frisch",
      "x",
      ""
     ],
     [
      "gebacken.",
      "vt",
      "Ende: Partizip II"
     ]
    ],
    [
     [
      "Jeden Morgen",
      "x",
      "Position 1"
     ],
     [
      "wird",
      "v",
      "Position 2: werden"
     ],
     [
      "das Brot",
      "n",
      "Subjekt"
     ],
     [
      "gebacken.",
      "vt",
      "Ende: Partizip II"
     ]
    ]
   ],
   "note": "Passiv = <b>werden</b> (konjugiert, auf Position 2) + <b>Partizip II</b> (auch: Partizip Perfekt, am Satzende). werden richtet sich nach dem Subjekt."
  },
  {
   "type": "conj",
   "title": "werden im Präsens",
   "intro": "Diese Formen brauchst du für jedes Passiv im Präsens.",
   "verbs": {
    "werden": {
     "f": [
      "werde",
      "w{e:irst}",
      "w{e:ird}",
      "werde{e:n}",
      "werde{e:t}",
      "werde{e:n}"
     ],
     "n": "du wirst, er/sie/es/man wird – mit i und ohne e. Bei du kein d!"
    }
   }
  },
  {
   "type": "grid",
   "title": "Vom Aktivsatz zum Passivsatz",
   "head": [
    "Schritt",
    "Beispiel"
   ],
   "rows": [
    [
     "Aktiv",
     "{n:Der Gärtner} gießt {a:die Rosen}."
    ],
    [
     "1. Das Akkusativ-Objekt wird Subjekt (Nominativ).",
     "{n:Die Rosen} …"
    ],
    [
     "2. werden + Partizip II",
     "{n:Die Rosen} {v:werden} {t:gegossen}."
    ],
    [
     "3. Die Person aus dem Aktiv fällt meistens weg.",
     "(Wer gießt? Das ist hier nicht wichtig.)"
    ],
    [
     "oder: Person mit von + Dativ",
     "{n:Die Rosen} {v:werden} {d:vom Gärtner} {t:gegossen}."
    ]
   ],
   "foot": "Das Verb richtet sich nach dem <b>neuen</b> Subjekt: die Rosen <b>werden</b> (Plural), der Baum <b>wird</b> (Singular). Aus dem Akkusativ wird der Nominativ: man pflückt <b>den</b> Apfel → <b>der</b> Apfel wird gepflückt. Die Person aus dem Aktiv nennt man meistens nicht; wenn sie wichtig ist, steht sie mit <b>von + Dativ</b>: von dem / vom Gärtner, von der Firma, von den Kindern."
  },
  {
   "type": "grid",
   "title": "Passiv mit Modalverb",
   "head": [
    "Position 1",
    "Position 2: Modalverb",
    "Mitte",
    "Ende: Partizip II + werden"
   ],
   "rows": [
    [
     "Die Rosen",
     "{v:müssen}",
     "heute noch",
     "{t:gegossen werden}."
    ],
    [
     "Das Formular",
     "{v:kann}",
     "auch online",
     "{t:ausgefüllt werden}."
    ],
    [
     "Hier",
     "{v:darf}",
     "nicht",
     "{t:geraucht werden}."
    ]
   ],
   "foot": "Das <b>Modalverb</b> steht auf Position 2 und wird konjugiert. <b>werden</b> steht im Infinitiv ganz am Ende, direkt nach dem Partizip II."
  },
  {
   "type": "cards",
   "title": "Passiv im Alltag",
   "min": "14rem",
   "items": [
    {
     "t": "Passiv oder man?",
     "k": "n",
     "icon": "users",
     "p": "Ein Aktivsatz mit <b>man</b> sagt fast dasselbe wie ein Passivsatz. Bei man bleibt das Objekt im Akkusativ.",
     "ex": "Hier spricht man Spanisch. = Hier {v:wird} Spanisch {t:gesprochen}."
    },
    {
     "t": "Passiv im Nebensatz",
     "k": "d",
     "icon": "arrow-right-to-line",
     "p": "Im Nebensatz steht <b>werden</b> (oder das Modalverb) ganz am Ende.",
     "ex": "Ich weiß, dass hier Spanisch {t:gesprochen} {v:wird}."
    },
    {
     "t": "Passiv ohne Subjekt",
     "k": "ac",
     "icon": "circle-slash",
     "p": "Auch Verben ohne Akkusativ haben ein Passiv. Dann gibt es kein Subjekt, und werden steht in der 3. Person Singular.",
     "ex": "Am Sonntag {v:wird} nicht {t:gearbeitet}."
    }
   ]
  },
  {
   "type": "merk",
   "text": "Passiv = {v:werden} + {t:Partizip II} · mit Modalverb: {v:muss} … {t:Partizip II + werden}"
  }
 ],
 "examples": [
  "In Uganda {v:wird} viel Kaffee {t:angebaut}.",
  "Die Briefe {v:werden} jeden Vormittag {t:verteilt}.",
  "Der Patient {v:wird} morgen früh {t:operiert}.",
  "Das Museum {v:wird} {d:von einer Stiftung} {t:bezahlt}.",
  "Die Rechnung {v:muss} bis Freitag {t:bezahlt werden}.",
  "Im Bus {v:darf} nicht {t:gegessen werden}.",
  "{v:Wird} hier auch Englisch {t:gesprochen}?",
  "Ich weiß nicht, ob das Paket heute noch {t:gebracht} {v:wird}."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "choice",
   "title": "Die Form von werden",
   "instr": "Welche Form von werden passt zum Subjekt? Wähle.",
   "source": {
    "chapter": 62,
    "exercise": "1"
   },
   "items": [
    "Der Rasen ((wird|werden|wirst)) jeden Samstag gemäht.",
    "Ich ((werde|wird|werden)) morgen um sieben geweckt.",
    "Du ((wirst|wird|werdest)) am Bahnhof abgeholt.",
    "Die Briefe ((werden|wird|werdet)) um neun verteilt.",
    "Ihr ((werdet|werden|wird)) zum Essen eingeladen.",
    "Wir ((werden|werdet|wird)) vom Hotel abgeholt.",
    "Man ((wird|werden|wirst)) hier sehr freundlich bedient.",
    "Die neue Brücke ((wird|werden|werdet)) im Mai eröffnet.",
    "Frau Okafor, Sie ((werden|wird|werdet)) gleich aufgerufen."
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Das Partizip II",
   "instr": "Ergänze das Partizip II des Verbs in Klammern.",
   "source": {
    "chapter": 62,
    "exercise": "1"
   },
   "items": [
    "(waschen) Die Handtücher werden heute [[gewaschen]].",
    "(reparieren) Meine Brille wird gerade [[repariert]].",
    "(einladen) Alle Nachbarn werden zum Fest [[eingeladen]].",
    "(schreiben) Die Rechnung wird morgen [[geschrieben]].",
    "(verkaufen) Auf dem Flohmarkt werden alte Möbel [[verkauft]].",
    "(abholen) Die Kinder werden um vier [[abgeholt]].",
    "(übersetzen) Der Text wird ins Englische [[übersetzt]].",
    "(tragen) Im Winter werden dicke Jacken [[getragen]].",
    "(anrufen) Du wirst später [[angerufen]]."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Was wird gemacht?",
   "instr": "Schreib einen Satz im Passiv Präsens: Subjekt + werden + Partizip II.",
   "source": {
    "chapter": 62,
    "exercise": "1"
   },
   "items": [
    {
     "q": "der Brief • einwerfen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Brief wird eingeworfen"
     ]
    },
    {
     "q": "ich • impfen",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich werde geimpft"
     ]
    },
    {
     "q": "die Brötchen • backen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Brötchen werden gebacken"
     ]
    },
    {
     "q": "ihr • zum Essen einladen",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihr werdet zum Essen eingeladen"
     ]
    },
    {
     "q": "Sie • gleich aufrufen",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie werden gleich aufgerufen"
     ]
    },
    {
     "q": "du • zum Bahnhof begleiten",
     "pre": "",
     "end": ".",
     "ok": [
      "Du wirst zum Bahnhof begleitet"
     ]
    },
    {
     "q": "der Geburtstag von Oma • feiern",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Geburtstag von Oma wird gefeiert"
     ]
    },
    {
     "q": "das Essen • liefern",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Essen wird geliefert"
     ]
    },
    {
     "q": "wir • von der Lehrerin loben",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir werden von der Lehrerin gelobt"
     ]
    },
    {
     "q": "die Fenster • putzen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Fenster werden geputzt"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Passiv mit Modalverb",
   "instr": "Schreib einen Satz im Passiv mit Modalverb: Modalverb auf Position 2, am Ende Partizip II + werden.",
   "source": {
    "chapter": 62,
    "exercise": "2"
   },
   "items": [
    {
     "q": "das Formular • müssen • unterschreiben",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Formular muss unterschrieben werden"
     ]
    },
    {
     "q": "die Reifen vom Fahrrad • müssen • aufpumpen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Reifen vom Fahrrad müssen aufgepumpt werden"
     ]
    },
    {
     "q": "ich • wollen • von der Ärztin beraten",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich will von der Ärztin beraten werden"
     ]
    },
    {
     "q": "wir • müssen • impfen",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir müssen geimpft werden"
     ]
    },
    {
     "q": "Handys • dürfen • im Kino nicht benutzen",
     "pre": "",
     "end": ".",
     "ok": [
      "Handys dürfen im Kino nicht benutzt werden"
     ]
    },
    {
     "q": "der Text • können • bis morgen übersetzen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Text kann bis morgen übersetzt werden"
     ]
    },
    {
     "q": "du • sollen • um acht abholen",
     "pre": "",
     "end": ".",
     "ok": [
      "Du sollst um acht abgeholt werden"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "order",
   "title": "Vor dem Umzug",
   "instr": "Was wird vor einem Umzug gemacht? Bau Passivsätze. Das Wort mit dem großen Anfangsbuchstaben steht vorne.",
   "source": {
    "chapter": 62,
    "exercise": "3"
   },
   "items": [
    {
     "tiles": [
      "in Kisten",
      "Die Bücher",
      "werden",
      "gepackt"
     ],
     "ok": [
      "Die Bücher werden in Kisten gepackt"
     ],
     "end": "."
    },
    {
     "tiles": [
      "abgebaut",
      "Das Bett",
      "wird",
      "zuerst"
     ],
     "ok": [
      "Das Bett wird zuerst abgebaut"
     ],
     "end": "."
    },
    {
     "tiles": [
      "wird",
      "und geputzt",
      "ausgeräumt",
      "Der Backofen"
     ],
     "ok": [
      "Der Backofen wird ausgeräumt und geputzt"
     ],
     "end": "."
    },
    {
     "tiles": [
      "die Lampen",
      "abgehängt",
      "werden",
      "In allen Zimmern"
     ],
     "ok": [
      "In allen Zimmern werden die Lampen abgehängt"
     ],
     "end": "."
    },
    {
     "tiles": [
      "abgelesen",
      "wird",
      "Der Stromzähler",
      "am letzten Tag"
     ],
     "ok": [
      "Der Stromzähler wird am letzten Tag abgelesen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "getragen",
      "werden",
      "Die Möbel",
      "von Freunden",
      "zum Lkw"
     ],
     "ok": [
      "Die Möbel werden von Freunden zum Lkw getragen",
      "Die Möbel werden zum Lkw von Freunden getragen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "geschickt",
      "wird",
      "an alle Freunde",
      "Die neue Adresse"
     ],
     "ok": [
      "Die neue Adresse wird an alle Freunde geschickt"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Was isst man wo?",
   "instr": "Schreib den Satz im Aktiv mit man. Der Anfang ist schon da.",
   "source": {
    "chapter": 62,
    "exercise": "4"
   },
   "items": [
    {
     "q": "In Japan wird viel Reis gegessen.",
     "pre": "In Japan",
     "end": ".",
     "ok": [
      "isst man viel Reis"
     ]
    },
    {
     "q": "In Äthiopien wird Injera mit den Händen gegessen.",
     "pre": "In Äthiopien",
     "end": ".",
     "ok": [
      "isst man Injera mit den Händen"
     ]
    },
    {
     "q": "In Neapel kann eine echte Pizza probiert werden.",
     "pre": "In Neapel",
     "end": ".",
     "ok": [
      "kann man eine echte Pizza probieren"
     ]
    },
    {
     "q": "In Mexiko werden oft Bohnen gekocht.",
     "pre": "In Mexiko",
     "end": ".",
     "ok": [
      "kocht man oft Bohnen"
     ]
    },
    {
     "q": "In Uganda wird gern Matoke gegessen.",
     "pre": "In Uganda",
     "end": ".",
     "ok": [
      "isst man gern Matoke",
      "isst man gerne Matoke"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Aktiv → Passiv",
   "instr": "Schreib den Satz im Passiv ohne man. Achtung: Aus dem Akkusativ wird der Nominativ.",
   "source": {
    "chapter": 62,
    "exercise": "5a"
   },
   "items": [
    {
     "q": "In England trinkt man viel Tee.",
     "pre": "In England",
     "end": ".",
     "ok": [
      "wird viel Tee getrunken"
     ]
    },
    {
     "q": "In Kenia baut man viel Tee an.",
     "pre": "In Kenia",
     "end": ".",
     "ok": [
      "wird viel Tee angebaut"
     ]
    },
    {
     "q": "In Brasilien kann man frischen Saft an jeder Ecke kaufen.",
     "pre": "In Brasilien",
     "end": ".",
     "ok": [
      "kann frischer Saft an jeder Ecke gekauft werden",
      "kann an jeder Ecke frischer Saft gekauft werden"
     ]
    },
    {
     "q": "In der Türkei trinkt man zum Frühstück schwarzen Tee.",
     "pre": "In der Türkei",
     "end": ".",
     "ok": [
      "wird zum Frühstück schwarzer Tee getrunken",
      "wird schwarzer Tee zum Frühstück getrunken"
     ]
    },
    {
     "q": "In Italien trinkt man den Espresso oft im Stehen.",
     "pre": "In Italien",
     "end": ".",
     "ok": [
      "wird der Espresso oft im Stehen getrunken"
     ]
    }
   ]
  },
  {
   "id": "u8",
   "type": "type",
   "title": "Das wusste ich nicht!",
   "instr": "Schreib den Nebensatz mit dass zu Ende. Im Nebensatz steht werden (oder das Modalverb) ganz am Ende.",
   "source": {
    "chapter": 62,
    "exercise": "5b"
   },
   "items": [
    {
     "q": "In England wird viel Tee getrunken.",
     "pre": "Ich habe nicht gewusst, dass in England",
     "end": ".",
     "ok": [
      "viel Tee getrunken wird"
     ]
    },
    {
     "q": "In Kenia wird viel Tee angebaut.",
     "pre": "Ich habe nicht gewusst, dass in Kenia",
     "end": ".",
     "ok": [
      "viel Tee angebaut wird"
     ]
    },
    {
     "q": "In Brasilien kann frischer Saft an jeder Ecke gekauft werden.",
     "pre": "Ich habe nicht gewusst, dass in Brasilien",
     "end": ".",
     "ok": [
      "frischer Saft an jeder Ecke gekauft werden kann",
      "an jeder Ecke frischer Saft gekauft werden kann"
     ]
    },
    {
     "q": "In der Türkei wird zum Frühstück schwarzer Tee getrunken.",
     "pre": "Ich habe nicht gewusst, dass in der Türkei",
     "end": ".",
     "ok": [
      "zum Frühstück schwarzer Tee getrunken wird",
      "schwarzer Tee zum Frühstück getrunken wird"
     ]
    },
    {
     "q": "In Italien wird der Espresso oft im Stehen getrunken.",
     "pre": "Ich habe nicht gewusst, dass in Italien",
     "end": ".",
     "ok": [
      "der Espresso oft im Stehen getrunken wird"
     ]
    }
   ]
  },
  {
   "id": "u9",
   "type": "type",
   "title": "Verbotsschilder",
   "instr": "Was bedeutet das Schild? Schreib zu jedem Schild zwei Sätze: einmal im Passiv mit dürfen, einmal im Aktiv mit man.",
   "source": {
    "chapter": 62,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Schild: Hunde verboten! (keine Hunde mitbringen) – Passiv mit dürfen",
     "pre": "Hier",
     "end": ".",
     "ok": [
      "dürfen keine Hunde mitgebracht werden",
      "dürfen Hunde nicht mitgebracht werden"
     ]
    },
    {
     "q": "Schild: Hunde verboten! (keine Hunde mitbringen) – Aktiv mit man",
     "pre": "Hier",
     "end": ".",
     "ok": [
      "darf man keine Hunde mitbringen",
      "darf man Hunde nicht mitbringen"
     ]
    },
    {
     "q": "Schild: Fotografieren verboten! (nicht fotografieren) – Passiv mit dürfen",
     "pre": "Hier",
     "end": ".",
     "ok": [
      "darf nicht fotografiert werden"
     ]
    },
    {
     "q": "Schild: Fotografieren verboten! (nicht fotografieren) – Aktiv mit man",
     "pre": "Hier",
     "end": ".",
     "ok": [
      "darf man nicht fotografieren"
     ]
    },
    {
     "q": "Schild: Keine Fahrräder abstellen! – Passiv mit dürfen",
     "pre": "Hier",
     "end": ".",
     "ok": [
      "dürfen keine Fahrräder abgestellt werden",
      "dürfen Fahrräder nicht abgestellt werden"
     ]
    },
    {
     "q": "Schild: Keine Fahrräder abstellen! – Aktiv mit man",
     "pre": "Hier",
     "end": ".",
     "ok": [
      "darf man keine Fahrräder abstellen",
      "darf man Fahrräder nicht abstellen"
     ]
    },
    {
     "q": "Schild: Feuer machen verboten! (kein Feuer machen) – Passiv mit dürfen",
     "pre": "Hier",
     "end": ".",
     "ok": [
      "darf kein Feuer gemacht werden"
     ]
    },
    {
     "q": "Schild: Feuer machen verboten! (kein Feuer machen) – Aktiv mit man",
     "pre": "Hier",
     "end": ".",
     "ok": [
      "darf man kein Feuer machen"
     ]
    },
    {
     "q": "Schild: Rauchen verboten! (nicht rauchen) – Passiv mit dürfen",
     "pre": "Hier",
     "end": ".",
     "ok": [
      "darf nicht geraucht werden"
     ]
    },
    {
     "q": "Schild: Rauchen verboten! (nicht rauchen) – Aktiv mit man",
     "pre": "Hier",
     "end": ".",
     "ok": [
      "darf man nicht rauchen"
     ]
    }
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Die neue Kollegin",
   "instr": "Es geht um die neue Kollegin, also um eine Person. Jemand fragt mit man. Antworte mit Ja und einem Passivsatz. Benutze das Pronomen sie (= die Kollegin, Singular).",
   "source": {
    "chapter": 62,
    "training": "Passiv 1"
   },
   "items": [
    {
     "q": "Begrüßt man sie herzlich?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie wird herzlich begrüßt"
     ]
    },
    {
     "q": "Lädt man sie zum Mittagessen ein?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie wird zum Mittagessen eingeladen"
     ]
    },
    {
     "q": "Stellt man sie dem Team vor?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie wird dem Team vorgestellt"
     ]
    },
    {
     "q": "Unterstützt man sie in der ersten Woche?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie wird in der ersten Woche unterstützt"
     ]
    },
    {
     "q": "Bezahlt man sie gut?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie wird gut bezahlt"
     ]
    },
    {
     "q": "Fragt man sie nach ihrer Meinung?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie wird nach ihrer Meinung gefragt"
     ]
    },
    {
     "q": "Schult man sie am Computer?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie wird am Computer geschult"
     ]
    },
    {
     "q": "Holt man sie am ersten Tag am Empfang ab?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie wird am ersten Tag am Empfang abgeholt"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Bevor das Restaurant öffnet",
   "instr": "Antworte mit Ja und einem Passivsatz mit müssen. Die Sache wird zum Subjekt.",
   "source": {
    "chapter": 62,
    "training": "Passiv 2"
   },
   "items": [
    {
     "q": "Soll ich die Gläser polieren?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "die Gläser müssen poliert werden"
     ]
    },
    {
     "q": "Soll ich den Tisch am Fenster decken?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "der Tisch am Fenster muss gedeckt werden"
     ]
    },
    {
     "q": "Soll ich die Kerzen anzünden?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "die Kerzen müssen angezündet werden"
     ]
    },
    {
     "q": "Soll ich den Boden wischen?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "der Boden muss gewischt werden"
     ]
    },
    {
     "q": "Soll ich das Gemüse schneiden?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "das Gemüse muss geschnitten werden"
     ]
    },
    {
     "q": "Soll ich die Speisekarte drucken?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "die Speisekarte muss gedruckt werden"
     ]
    },
    {
     "q": "Soll ich den Wein bestellen?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "der Wein muss bestellt werden"
     ]
    },
    {
     "q": "Soll ich die Musik anmachen?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "die Musik muss angemacht werden"
     ]
    },
    {
     "q": "Soll ich den Koch anrufen?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "der Koch muss angerufen werden"
     ]
    }
   ]
  },
  {
   "id": "p8-1",
   "type": "type",
   "title": "Bingo A: Im Büro",
   "instr": "Du bist Person A. Im Büro passiert viel. Beschreib jede Aktion mit einem Passivsatz im Präsens (werden + Partizip II). Die Person, die es macht, nennst du nicht.",
   "source": {
    "partner": "P8",
    "exercise": "A1–A9"
   },
   "items": [
    {
     "q": "der Brief · drucken",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Brief wird gedruckt"
     ]
    },
    {
     "q": "die Rechnungen (Pl.) · bezahlen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Rechnungen werden bezahlt"
     ]
    },
    {
     "q": "der Anruf · annehmen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Anruf wird angenommen"
     ]
    },
    {
     "q": "die Besprechung · vorbereiten",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Besprechung wird vorbereitet"
     ]
    },
    {
     "q": "der Termin · verschieben",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Termin wird verschoben"
     ]
    },
    {
     "q": "die Kunden (Pl.) · begrüßen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kunden werden begrüßt"
     ]
    },
    {
     "q": "das Licht · ausschalten",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Licht wird ausgeschaltet"
     ]
    },
    {
     "q": "die Briefmarke · aufkleben",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Briefmarke wird aufgeklebt"
     ]
    },
    {
     "q": "die Datei · speichern",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Datei wird gespeichert"
     ]
    }
   ]
  },
  {
   "id": "p8-2",
   "type": "type",
   "title": "Bingo B: Vor dem Gartenfest",
   "instr": "Du bist Person B. Morgen ist ein Gartenfest. Beschreib jede Aktion mit einem Passivsatz im Präsens. Achte auf wird (Singular) und werden (Plural).",
   "source": {
    "partner": "P8",
    "exercise": "B1–B9"
   },
   "items": [
    {
     "q": "der Rasen · mähen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Rasen wird gemäht"
     ]
    },
    {
     "q": "die Gläser (Pl.) · abtrocknen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Gläser werden abgetrocknet"
     ]
    },
    {
     "q": "das Brot · schneiden",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Brot wird geschnitten"
     ]
    },
    {
     "q": "die Luftballons (Pl.) · aufblasen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Luftballons werden aufgeblasen"
     ]
    },
    {
     "q": "der Kuchen · backen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Kuchen wird gebacken"
     ]
    },
    {
     "q": "die Stühle (Pl.) · in den Garten tragen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Stühle werden in den Garten getragen"
     ]
    },
    {
     "q": "das Fleisch · grillen",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Fleisch wird gegrillt"
     ]
    },
    {
     "q": "die Gäste (Pl.) · einladen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Gäste werden eingeladen"
     ]
    },
    {
     "q": "die Getränke (Pl.) · kalt stellen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Getränke werden kalt gestellt",
      "Die Getränke werden kaltgestellt"
     ]
    }
   ]
  },
  {
   "id": "p8-3",
   "type": "choice",
   "title": "Bingo-Kontrolle: Ist der Satz korrekt?",
   "instr": "Dein Partner sagt einen Passivsatz. Du kontrollierst: Ist er korrekt? Nur dann machst du ein Kreuz.",
   "source": {
    "partner": "P8",
    "exercise": "Kontrolle (Bingo-Feld)"
   },
   "items": [
    "Die Rechnungen werden bezahlt. → ((korrekt|falsch))",
    "Der Kuchen wird gebackt. → ((falsch|korrekt))",
    "Das Licht wird ausgeschaltet. → ((korrekt|falsch))",
    "Die Gäste wird eingeladen. → ((falsch|korrekt))",
    "Der Termin wird verschoben. → ((korrekt|falsch))",
    "Das Brot wird geschneidet. → ((falsch|korrekt))",
    "Die Besprechung wird gevorbereitet. → ((falsch|korrekt))",
    "Die Luftballons werden aufgeblasen. → ((korrekt|falsch))",
    "Der Rasen werden gemäht. → ((falsch|korrekt))"
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Was wird gemacht?",
  "intro": "Antworte laut im Passiv. Bei man-Fragen: Pronomen + werden + Partizip II. Bei Soll ich …?: Modalverb müssen + Partizip II + werden.",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "x",
      "plane",
      "Kontrolliert man den Pass?"
     ]
    ],
    "say": "Ja, er {v:wird} {t:kontrolliert}."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "Wiegt man den Koffer?"
     ]
    ],
    "say": "Ja, er {v:wird} {t:gewogen}."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "Druckt man die Bordkarte aus?"
     ]
    ],
    "say": "Ja, sie {v:wird} {t:ausgedruckt}."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "Ruft man den Flug bald auf?"
     ]
    ],
    "say": "Ja, er {v:wird} bald {t:aufgerufen}."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "Durchsucht man das Handgepäck?"
     ]
    ],
    "say": "Ja, es {v:wird} {t:durchsucht}."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "Begrüßt man die Gäste an Bord?"
     ]
    ],
    "say": "Ja, sie {v:werden} an Bord {t:begrüßt}."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "Serviert man das Essen warm?"
     ]
    ],
    "say": "Ja, es {v:wird} warm {t:serviert}."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "Holt man die Gäste am Flughafen ab?"
     ]
    ],
    "say": "Ja, sie {v:werden} am Flughafen {t:abgeholt}."
   },
   {
    "cue": [
     [
      "x",
      "list-checks",
      "Soll ich die Hecke schneiden?"
     ]
    ],
    "say": "Ja, die Hecke {v:muss} {t:geschnitten werden}."
   },
   {
    "cue": [
     [
      "x",
      "list-checks",
      "Soll ich die Blumen gießen?"
     ]
    ],
    "say": "Ja, die Blumen {v:müssen} {t:gegossen werden}."
   },
   {
    "cue": [
     [
      "x",
      "list-checks",
      "Soll ich das Auto waschen?"
     ]
    ],
    "say": "Ja, das Auto {v:muss} {t:gewaschen werden}."
   },
   {
    "cue": [
     [
      "x",
      "list-checks",
      "Soll ich die Rechnung bezahlen?"
     ]
    ],
    "say": "Ja, die Rechnung {v:muss} {t:bezahlt werden}."
   },
   {
    "cue": [
     [
      "x",
      "list-checks",
      "Soll ich den Handwerker anrufen?"
     ]
    ],
    "say": "Ja, der Handwerker {v:muss} {t:angerufen werden}."
   },
   {
    "cue": [
     [
      "x",
      "list-checks",
      "Soll ich die Fenster öffnen?"
     ]
    ],
    "say": "Ja, die Fenster {v:müssen} {t:geöffnet werden}."
   },
   {
    "cue": [
     [
      "x",
      "list-checks",
      "Soll ich den Hund füttern?"
     ]
    ],
    "say": "Ja, der Hund {v:muss} {t:gefüttert werden}."
   },
   {
    "cue": [
     [
      "x",
      "list-checks",
      "Soll ich die Wäsche aufhängen?"
     ]
    ],
    "say": "Ja, die Wäsche {v:muss} {t:aufgehängt werden}."
   },
   {
    "cue": [
     [
      "x",
      "list-checks",
      "Soll ich das Licht ausmachen?"
     ]
    ],
    "say": "Ja, das Licht {v:muss} {t:ausgemacht werden}."
   }
  ]
 },
 "source": {
  "chapter": 62,
  "partners": [
   "P8"
  ]
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky() +
    `<g stroke="var(--nom)" stroke-width="6" fill="none"><path d="M420 300V60M420 60H240M420 60l40 30M400 300V80"/><path d="M404 90l12 16M404 130l12 16M404 170l12 16M404 210l12 16M404 250l12 16" stroke-width="3"/></g><path d="M300 60v60" stroke="var(--ink)" stroke-width="2"/><rect x="284" y="120" width="32" height="22" fill="var(--wood)"/>
<g><rect x="90" y="170" width="200" height="126" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><path d="M90 170h200M90 212h200M90 254h200M140 170v126M190 170v126M240 170v126" stroke="var(--die)" stroke-width="5"/>
${[[100, 222], [150, 222], [200, 264], [250, 180]].map(([x, y]) => `<rect x="${x}" y="${y}" width="32" height="24" fill="var(--sky1)" stroke="var(--wood)" stroke-width="2"/>`).join('')}</g>` +
    K.person({ x: 250, y: 170, s: .55, shirt: 'var(--nom)', skin: 1, hair: 'short', armR: 'up', extra: '<path d="M-27 -186Q0 -214 27 -186Z" fill="var(--sun)"/>' }) +
    K.tag(190, 330, 'Hier wird gebaut!', 'nom'),
    'Eine Baustelle mit Kran: Hier wird ein Haus gebaut. Ein Bauarbeiter mit Helm steht auf dem Gerüst.') }));
