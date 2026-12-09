/* Kapitel 20 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 20,
 "level": "A1",
 "group": "Wer, wen, wem? Akkusativ und Dativ",
 "title": "Fragen und zeigen: welcher und dieser",
 "kicker": "Welche Jacke? – Diese!",
 "intro": "Mit <b>welch-</b> fragst du nach einer Sache oder Person aus einer Auswahl. Mit <b>dies-</b> zeigst du auf die richtige. Beide haben die Endung vom bestimmten Artikel: de<b>r</b> → welche<b>r</b>, da<b>s</b> → diese<b>s</b>, de<b>m</b> → welche<b>m</b>.",
 "hero": "{e:Welche} Jacke nimmst du? – {e:Diese} hier!",
 "lemmas": {
  "Welche": "welcher",
  "Welcher": "welcher",
  "Welches": "welcher",
  "Welchen": "welcher",
  "welchem": "welcher",
  "welchen": "welcher",
  "Diese": "dieser",
  "diesen": "dieser",
  "Dieser": "dieser",
  "Dieses": "dieser",
  "diesem": "dieser"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Fragen und zeigen",
   "min": "13rem",
   "items": [
    {
     "t": "welch-?",
     "k": "ac",
     "icon": "circle-help",
     "s": "Interrogativartikel",
     "p": "Du fragst nach <b>einer</b> Sache oder Person aus einer Gruppe: Es gibt mehrere – welche meinst du?",
     "ex": "{e:Welcher} Bus fährt zum Bahnhof? {e:Welches} Zimmer ist frei?"
    },
    {
     "t": "dies-",
     "k": "a",
     "icon": "pointer",
     "s": "Demonstrativartikel",
     "p": "Du zeigst auf die Sache oder Person, die du meinst – oft mit <b>hier</b>, <b>da</b> oder <b>dort</b>.",
     "ex": "{e:Dieser} Bus hier. {e:Dieses} Zimmer da links."
    }
   ],
   "foot": "Typisch im Gespräch: Frage mit welch- – Antwort mit dies-. {e:Welche} Tasse ist deine? – {e:Diese} da."
  },
  {
   "type": "table",
   "title": "Die Formen",
   "head": [
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "sets": {
    "der": [
     [
      "der Rock",
      "das Kleid",
      "die Jacke",
      "die Schuhe"
     ],
     [
      "den Rock",
      "das Kleid",
      "die Jacke",
      "die Schuhe"
     ],
     [
      "dem Rock",
      "dem Kleid",
      "der Jacke",
      "den Schuhe+n"
     ]
    ],
    "welcher": [
     [
      "welcher Rock",
      "welches Kleid",
      "welche Jacke",
      "welche Schuhe"
     ],
     [
      "welchen Rock",
      "welches Kleid",
      "welche Jacke",
      "welche Schuhe"
     ],
     [
      "welchem Rock",
      "welchem Kleid",
      "welcher Jacke",
      "welchen Schuhe+n"
     ]
    ],
    "dieser": [
     [
      "dieser Rock",
      "dieses Kleid",
      "diese Jacke",
      "diese Schuhe"
     ],
     [
      "diesen Rock",
      "dieses Kleid",
      "diese Jacke",
      "diese Schuhe"
     ],
     [
      "diesem Rock",
      "diesem Kleid",
      "dieser Jacke",
      "diesen Schuhe+n"
     ]
    ]
   },
   "foot": "Wechsle zwischen der, welcher und dieser: Die Endung ist immer der letzte Buchstabe vom bestimmten Artikel. Im Akkusativ ändert sich nur maskulin, im Dativ alles – und im Plural bekommt das Nomen -n."
  },
  {
   "type": "grid",
   "title": "Der letzte Buchstabe zählt",
   "head": [
    "Artikel",
    "welch-",
    "dies-",
    "Beispiel"
   ],
   "rows": [
    [
     "der (Nom. m / Dat. f)",
     "welche{e:r}",
     "diese{e:r}",
     "{e:Welcher} Film? – {e:Dieser}. · Mit {e:welcher} Freundin? – Mit {e:dieser}."
    ],
    [
     "das (Nom./Akk. n)",
     "welche{e:s}",
     "diese{e:s}",
     "{e:Welches} Brot? – {e:Dieses}."
    ],
    [
     "die (Nom./Akk. f, Plural)",
     "welch{e:e}",
     "dies{e:e}",
     "{e:Welche} Birnen? – {e:Diese}."
    ],
    [
     "den (Akk. m / Dat. Plural)",
     "welche{e:n}",
     "diese{e:n}",
     "{e:Welchen} Käse? – {e:Diesen}."
    ],
    [
     "dem (Dat. m, n)",
     "welche{e:m}",
     "diese{e:m}",
     "In {e:welchem} Haus? – In {e:diesem}."
    ]
   ],
   "foot": "Die Frage und die Antwort haben also immer dieselbe Endung."
  },
  {
   "type": "merk",
   "text": "Gleiche Frage, gleiche Endung: welche{e:n} Bus? – diese{e:n} hier! In welche{e:m} Haus? – In diese{e:m} da!"
  },
  {
   "type": "note",
   "title": "Auch ohne Nomen",
   "text": "Wenn klar ist, worüber ihr sprecht, kannst du das Nomen weglassen. Die Endung bleibt: {e:Welches} Kleid gefällt dir? – {e:Dieses}. Welchen Kuchen nimmst du? – {e:Diesen} hier. Und {e:welche} ist deine Tasse?"
  },
  {
   "type": "note",
   "title": "dieser oder der hier?",
   "text": "Im Gespräch sagt man oft auch der/das/die + hier/da statt dies-: {e:Den} hier nehme ich. Beide Formen sind richtig. dies- klingt etwas deutlicher, besonders beim Schreiben."
  }
 ],
 "examples": [
  "{e:Welcher} Bus fährt zum Bahnhof?",
  "{e:Welches} Kleid gefällt dir?",
  "{e:Welche} Sprachen sprichst du?",
  "{e:Dieser} Kuchen ist lecker!",
  "Ich nehme {e:diesen} Tisch.",
  "In {e:welchem} Stock wohnst du?",
  "{e:Diese} Schuhe sind zu klein.",
  "Mit {e:dieser} Fahrkarte kannst du den ganzen Tag fahren."
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "match",
   "title": "Welcher? – Dieser!",
   "instr": "Nominativ. Welche Antwort passt? Manche Antworten passen zweimal.",
   "source": {
    "chapter": 20,
    "exercise": "1"
   },
   "items": [
    {
     "l": "Welcher Bus?",
     "r": "Dieser."
    },
    {
     "l": "Welche Brille?",
     "r": "Diese."
    },
    {
     "l": "Welches Fahrrad?",
     "r": "Dieses."
    },
    {
     "l": "Welche Stiefel?",
     "r": "Diese."
    },
    {
     "l": "Welcher Löffel?",
     "r": "Dieser."
    },
    {
     "l": "Welches Glas?",
     "r": "Dieses."
    }
   ]
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Frage und Antwort",
   "instr": "Nominativ. Im Laden sagt Malaika: „Der Topf, die Pfanne, die Teller, das Messer … sind toll!“ Ihr Freund fragt nach. Ergänze dies- in der richtigen Form.",
   "source": {
    "chapter": 20,
    "exercise": "2"
   },
   "items": [
    "(der Topf) Welcher Topf? – [[Dieser]].",
    "(die Pfanne) Welche Pfanne? – [[Diese]].",
    "(die Teller, Pl.) Welche Teller? – [[Diese]].",
    "(das Messer) Welches Messer? – [[Dieses]].",
    "(die Schüssel) Welche Schüssel? – [[Diese]].",
    "(das Sieb) Welches Sieb? – [[Dieses]].",
    "(der Wasserkocher) Welcher Wasserkocher? – [[Dieser]].",
    "(die Gläser, Pl.) Welche Gläser? – [[Diese]].",
    "(der Mixer) Welcher Mixer? – [[Dieser]]."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Im Fundbüro",
   "instr": "Nominativ. Ergänze welch- oder dies- in der richtigen Form.",
   "source": {
    "chapter": 20,
    "exercise": "3"
   },
   "items": [
    "Mitarbeiterin: [[^Welche]] Sachen gehören Ihnen? – Herr Ito: Der schwarze Rucksack und das rote Handy.",
    "Mitarbeiterin: [[^Dieser]] Rucksack hier? – Herr Ito: Ja, genau!",
    "Mitarbeiterin: Und [[^welches]] Handy? Hier liegen drei. – Herr Ito: [[^Dieses]] kleine Handy da links!",
    "Mitarbeiterin: Gut. Und [[^diese]] Mütze? Gehört die auch Ihnen? – Herr Ito: Nein, [[^diese]] Mütze ist nicht von mir."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Welcher Rucksack?",
   "instr": "Nominativ oder Akkusativ? Ergänze welch- oder dies- in der richtigen Form.",
   "source": {
    "chapter": 20,
    "exercise": "4"
   },
   "items": [
    "Selin: [[^Welchen]] Rucksack findest du schöner? [[^Diesen]] hier oder [[^diesen]] da?",
    "Paolo: Ich finde [[^diesen]] schöner. Aber [[^welcher]] ist leichter?",
    "Selin: [[^Dieser]]. Okay, ich nehme [[^diesen]]!"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "order",
   "title": "Sätze bauen",
   "instr": "Tippe die Teile in der richtigen Reihenfolge an.",
   "source": {
    "chapter": 20,
    "exercise": "4"
   },
   "items": [
    {
     "tiles": [
      "Welcher",
      "Bus",
      "fährt",
      "zum Bahnhof"
     ],
     "end": "?",
     "ok": [
      "Welcher Bus fährt zum Bahnhof"
     ]
    },
    {
     "tiles": [
      "Diese Schuhe",
      "sind",
      "zu klein"
     ],
     "end": ".",
     "ok": [
      "Diese Schuhe sind zu klein"
     ]
    },
    {
     "tiles": [
      "Welches Kleid",
      "kaufst",
      "du"
     ],
     "end": "?",
     "ok": [
      "Welches Kleid kaufst du"
     ]
    },
    {
     "tiles": [
      "Ich",
      "nehme",
      "diesen Tisch"
     ],
     "end": ".",
     "ok": [
      "Ich nehme diesen Tisch"
     ]
    },
    {
     "tiles": [
      "In welchem Stock",
      "wohnst",
      "du"
     ],
     "end": "?",
     "ok": [
      "In welchem Stock wohnst du"
     ]
    },
    {
     "tiles": [
      "Welchen Film",
      "sehen",
      "wir",
      "heute"
     ],
     "end": "?",
     "ok": [
      "Welchen Film sehen wir heute"
     ]
    }
   ]
  },
  {
   "id": "u8",
   "type": "fill",
   "title": "Mit welchem …?",
   "instr": "Dativ. Ergänze welch- in der richtigen Form.",
   "source": {
    "chapter": 20,
    "exercise": "5a"
   },
   "items": [
    "Mit [[welcher]] Kollegin fährst du nach Bonn?",
    "Zu [[welchem]] Zahnarzt gehst du?",
    "Aus [[welchem]] Land kommt Sushi?",
    "Bei [[welcher]] Firma arbeitest du?",
    "Von [[welchem]] Onkel ist das Paket?",
    "[[Welchem]] Kind hast du das Buch geschenkt?",
    "In [[welchen]] Städten warst du schon?"
   ],
   "perGap": true
  },
  {
   "id": "u9",
   "type": "match",
   "title": "Frage und Antwort",
   "instr": "Was passt zusammen? Wähle die Antwort.",
   "source": {
    "chapter": 20,
    "exercise": "5b"
   },
   "items": [
    {
     "l": "Mit welcher Kollegin fährst du nach Bonn?",
     "r": "Mit Frau Sommer."
    },
    {
     "l": "Zu welchem Zahnarzt gehst du?",
     "r": "Zu Dr. Yilmaz."
    },
    {
     "l": "Aus welchem Land kommt Sushi?",
     "r": "Aus Japan, glaube ich."
    },
    {
     "l": "Bei welcher Firma arbeitest du?",
     "r": "Bei der kleinen Firma am Hafen."
    },
    {
     "l": "Von welchem Onkel ist das Paket?",
     "r": "Von Onkel Tom."
    },
    {
     "l": "Welchem Kind hast du das Buch geschenkt?",
     "r": "Dem Sohn von Frau Berg."
    },
    {
     "l": "In welchen Städten warst du schon?",
     "r": "In Wien und in Graz."
    }
   ]
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "welcher, welches, welche …?",
   "instr": "Wähle die richtige Form: Nominativ, Akkusativ oder Dativ?",
   "source": {
    "chapter": 20,
    "exercise": "6"
   },
   "items": [
    "((Welcher|Welches|Welche)) Tag ist heute?",
    "((Welches|Welcher|Welche)) Buch liest du?",
    "((Welche|Welcher|Welches)) Farbe magst du?",
    "((Welchen|Welcher|Welchem)) Film sehen wir?",
    "In ((welchem|welchen|welcher)) Haus wohnst du?",
    "((Welche|Welches|Welcher)) Schuhe kaufst du?",
    "Mit ((welcher|welchem|welche)) Linie fährst du?",
    "Bei ((welchem|welchen|welcher)) Arzt warst du?"
   ],
   "perGap": true
  },
  {
   "id": "u10",
   "type": "fill",
   "title": "Am Bahnhof",
   "instr": "Nominativ, Akkusativ oder Dativ? Ergänze welch- oder dies-. Hilfe: der Zug, die Fahrkarten (Pl.), das Gleis, der Wagen, der Platz.",
   "source": {
    "chapter": 20,
    "exercise": "6"
   },
   "items": [
    "Wanjiru: [[^Welchen]] Zug nehmen wir? – Kato: [[^Diesen]] hier, den roten. Er fährt um acht.",
    "Wanjiru: Und [[^welche]] Fahrkarten brauchen wir? – Kato: [[^Diese]] hier, für zwei Personen.",
    "Wanjiru: Von [[^welchem]] Gleis fährt er ab? – Kato: Von Gleis 4.",
    "Wanjiru: Und in [[^welchem]] Wagen sitzen wir? – Kato: In [[^diesem]] hier, Wagen 12.",
    "Wanjiru: [[^Welcher]] Platz ist meiner? – Kato: Der am Fenster."
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "choice",
   "title": "dieser, dieses, diese …",
   "instr": "Wähle die richtige Form.",
   "source": {
    "chapter": 20,
    "exercise": "7"
   },
   "items": [
    "((Dieser|Dieses|Diese)) Mantel ist warm.",
    "Ich nehme ((diese|dieser|dieses)) Tasche.",
    "((Dieses|Dieser|Diese)) Hotel ist teuer.",
    "Kennst du ((diesen|dieser|dieses)) Mann?",
    "((Diese|Dieser|Dieses)) Äpfel sind süß.",
    "Mit ((diesem|diesen|dieser)) Bus fahren wir.",
    "Wir wohnen seit Mai in ((dieser|diesem|diese)) Straße."
   ],
   "perGap": true
  },
  {
   "id": "u11",
   "type": "fill",
   "title": "Welches Café?",
   "instr": "Nominativ, Akkusativ oder Dativ? Ergänze welch- oder dies-. Hilfe: das Café, der Kuchen.",
   "source": {
    "chapter": 20,
    "exercise": "7"
   },
   "items": [
    "Ruth: In [[^welchem]] Café treffen wir uns? – Ben: Vielleicht in [[^diesem]] hier an der Ecke?",
    "Ruth: Ach, ich mag [[^dieses]] Café nicht. Es ist so laut.",
    "Ben: Schade, ich sitze gern in [[^diesem]] Café, der Kaffee ist super. [[^Welches]] Café magst du denn?",
    "Ruth: Das Café am Markt. – Ben: Gut. Und [[^welcher]] Kuchen ist dort am besten? – Ruth: Der Apfelkuchen!"
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Welchen meinst du?",
   "instr": "Jemand lobt etwas. Du weißt nicht genau, was. Frag nach: Welch… meinst du?",
   "source": {
    "chapter": 20,
    "training": "Artikel: interrogativ und demonstrativ"
   },
   "items": [
    {
     "q": "Der Rucksack ist praktisch.",
     "pre": "",
     "end": "?",
     "ok": [
      "Welchen Rucksack meinst du"
     ]
    },
    {
     "q": "Die Lampe ist schön.",
     "pre": "",
     "end": "?",
     "ok": [
      "Welche Lampe meinst du"
     ]
    },
    {
     "q": "Das Sofa ist bequem.",
     "pre": "",
     "end": "?",
     "ok": [
      "Welches Sofa meinst du"
     ]
    },
    {
     "q": "Der Teppich ist weich.",
     "pre": "",
     "end": "?",
     "ok": [
      "Welchen Teppich meinst du"
     ]
    },
    {
     "q": "Die Stiefel sind teuer.",
     "pre": "",
     "end": "?",
     "ok": [
      "Welche Stiefel meinst du"
     ]
    },
    {
     "q": "Die Uhr ist elegant.",
     "pre": "",
     "end": "?",
     "ok": [
      "Welche Uhr meinst du"
     ]
    },
    {
     "q": "Das Regal ist stabil.",
     "pre": "",
     "end": "?",
     "ok": [
      "Welches Regal meinst du"
     ]
    },
    {
     "q": "Der Kalender ist lustig.",
     "pre": "",
     "end": "?",
     "ok": [
      "Welchen Kalender meinst du"
     ]
    },
    {
     "q": "Die Kissen sind weich.",
     "pre": "",
     "end": "?",
     "ok": [
      "Welche Kissen meinst du"
     ]
    },
    {
     "q": "Die Brille ist modern.",
     "pre": "",
     "end": "?",
     "ok": [
      "Welche Brille meinst du"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Welchen meinst du?",
  "intro": "Jemand lobt etwas. Frag mit welch- nach – dann zeig mit dies-.",
  "altLabel": "Zeigen",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-square",
      "Der Pullover ist warm."
     ]
    ],
    "say": "{e:Welchen} Pullover meinst du?",
    "alt": "{e:Diesen} hier?"
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Die Bluse ist hübsch."
     ]
    ],
    "say": "{e:Welche} Bluse meinst du?",
    "alt": "{e:Diese} hier?"
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Das Hemd ist cool."
     ]
    ],
    "say": "{e:Welches} Hemd meinst du?",
    "alt": "{e:Dieses} hier?"
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Der Gürtel ist schick."
     ]
    ],
    "say": "{e:Welchen} Gürtel meinst du?",
    "alt": "{e:Diesen} hier?"
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Die Sandalen sind günstig."
     ]
    ],
    "say": "{e:Welche} Sandalen meinst du?",
    "alt": "{e:Diese} hier?"
   },
   {
    "cue": [
     [
      "x",
      "map-pin",
      "Das Museum ist interessant."
     ]
    ],
    "say": "{e:Welches} Museum meinst du?",
    "alt": "{e:Dieses} da?"
   },
   {
    "cue": [
     [
      "x",
      "map-pin",
      "Der Strand ist toll."
     ]
    ],
    "say": "{e:Welchen} Strand meinst du?",
    "alt": "{e:Diesen} da?"
   },
   {
    "cue": [
     [
      "x",
      "map-pin",
      "Die Brücke ist alt."
     ]
    ],
    "say": "{e:Welche} Brücke meinst du?",
    "alt": "{e:Diese} da?"
   },
   {
    "cue": [
     [
      "x",
      "map-pin",
      "Der Turm ist hoch."
     ]
    ],
    "say": "{e:Welchen} Turm meinst du?",
    "alt": "{e:Diesen} da?"
   },
   {
    "cue": [
     [
      "x",
      "map-pin",
      "Die Häuser sind bunt."
     ]
    ],
    "say": "{e:Welche} Häuser meinst du?",
    "alt": "{e:Diese} da?"
   }
  ]
 },
 "source": {
  "chapter": 20,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room(false) + `<rect x="30" y="104" width="300" height="7" rx="3" fill="var(--metal)"/><rect x="40" y="110" width="6" height="186" fill="var(--metal)"/><rect x="314" y="110" width="6" height="186" fill="var(--metal)"/>` +
    K.jacket(80, 112, 'var(--die)') + K.jacket(150, 112, 'var(--akk)') + K.jacket(220, 112, 'var(--nom)') + K.jacket(286, 112, 'var(--dat)') +
    K.shadow(380) + K.shadow(462, 36) +
    K.person({ x: 380, shirt: 'var(--das)', skin: 4, hair: 'bun', hc: 'var(--hair3)', armL: 'out', face: 'open' }) +
    K.person({ x: 462, s: .92, shirt: 'var(--der)', skin: 1, hair: 'short', armL: 'hip' }) +
    K.bubble(404, 60, '*Welche* Jacke nimmst du?', { tail: 'r' }) + K.bubble(300, 112, '*Diese* hier – die gelbe!', { tail: 'r' }),
    'Im Geschäft: Jacken hängen an einer Stange. Eine Frau zeigt auf eine gelbe Jacke.') }));
