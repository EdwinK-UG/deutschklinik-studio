/* Kapitel 4 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 4,
 "level": "A1",
 "group": "Erste Schritte: Personen und Verben",
 "title": "Präsens: Verben mit Vokalwechsel",
 "kicker": "Ich helfe gern – und du hilfst auch?",
 "intro": "Manche Verben ändern im Präsens ihren Vokal – aber nur in zwei Formen, nämlich für du und für er/sie/es: ich fahre, du fährst, er fährt. Die Endungen bleiben ganz normal.",
 "hero": "{e:Fährst} du Rad? – Ja, ich {e:fahre} jeden Tag.",
 "lemmas": {
  "Fährst": "fahren",
  "fahre": "fahren",
  "fährt": "fahren",
  "hilfst": "helfen",
  "hilft": "helfen",
  "isst": "essen",
  "liest": "lesen",
  "nimmt": "nehmen",
  "nimmst": "nehmen",
  "schläft": "schlafen",
  "läuft": "laufen",
  "sieht": "sehen",
  "spricht": "sprechen",
  "trägt": "tragen",
  "gibt": "geben"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Zwei Muster",
   "head": [
    "",
    "e → i: helfen",
    "a → ä: fahren"
   ],
   "rows": [
    [
     "ich",
     "helfe",
     "fahre"
    ],
    [
     "du",
     "h{e:i}lfst",
     "f{e:ä}hrst"
    ],
    [
     "er · sie · es",
     "h{e:i}lft",
     "f{e:ä}hrt"
    ],
    [
     "wir",
     "helfen",
     "fahren"
    ],
    [
     "ihr",
     "helft",
     "fahrt"
    ],
    [
     "sie · Sie",
     "helfen",
     "fahren"
    ]
   ],
   "hl": [
    1,
    2
   ],
   "foot": "Die Endungen sind dieselben wie bei regelmäßigen Verben (-e, -st, -t, -en, -t, -en). Nur der Vokal im Stamm ist bei <b>du</b> und <b>er/sie/es</b> anders."
  },
  {
   "type": "merk",
   "text": "Neuer Vokal nur für {e:du} und für {e:er · sie · es}. Bei ich, wir, ihr und sie/Sie bleibt der Vokal wie im Infinitiv: ich fahre, ihr fahrt."
  },
  {
   "type": "cards",
   "title": "Wichtige Verben mit Vokalwechsel",
   "min": "13rem",
   "items": [
    {
     "t": "e → i",
     "k": "n",
     "p": "du g<b>i</b>bst, er g<b>i</b>bt",
     "ws": [
      "essen – isst",
      "geben – gibt",
      "helfen – hilft",
      "nehmen – nimmt",
      "sprechen – spricht",
      "treffen – trifft",
      "vergessen – vergisst",
      "werden – wird",
      "mitnehmen – nimmt mit"
     ]
    },
    {
     "t": "e → ie",
     "k": "d",
     "p": "du l<b>ie</b>st, sie s<b>ie</b>ht",
     "ws": [
      "lesen – liest",
      "sehen – sieht",
      "fernsehen – sieht fern",
      "empfehlen – empfiehlt"
     ]
    },
    {
     "t": "a → ä",
     "k": "a",
     "p": "du tr<b>ä</b>gst, er tr<b>ä</b>gt",
     "ws": [
      "fahren – fährt",
      "schlafen – schläft",
      "tragen – trägt",
      "waschen – wäscht",
      "gefallen – gefällt",
      "halten – hält",
      "einladen – lädt ein",
      "anfangen – fängt an",
      "abfahren – fährt ab",
      "einschlafen – schläft ein"
     ]
    },
    {
     "t": "au → äu",
     "k": "b",
     "p": "du l<b>äu</b>fst, er l<b>äu</b>ft",
     "ws": [
      "laufen – läuft"
     ]
    }
   ],
   "foot": "Im Wörterbuch steht oft die er-Form neben dem Infinitiv: <b>fahren (fährt)</b>. Lerne sie gleich mit."
  },
  {
   "type": "conj",
   "title": "Besondere Fälle",
   "intro": "Bei diesen Verben passiert noch etwas mehr. Wähle ein Verb.",
   "verbs": {
    "essen": {
     "f": [
      "esse",
      "{e:isst}",
      "{e:isst}",
      "essen",
      "esst",
      "essen"
     ],
     "n": "Stamm auf -ss: bei du nur <b>-t</b>. Darum sind du isst und er isst gleich."
    },
    "lesen": {
     "f": [
      "lese",
      "l{e:ie}st",
      "l{e:ie}st",
      "lesen",
      "lest",
      "lesen"
     ],
     "n": "Stamm auf -s: du liest = er liest."
    },
    "nehmen": {
     "f": [
      "nehme",
      "n{e:imm}st",
      "n{e:imm}t",
      "nehmen",
      "nehmt",
      "nehmen"
     ],
     "n": "Hier ändert sich mehr: <b>h</b> fällt weg und das <b>m</b> wird doppelt: du n<b>imm</b>st."
    },
    "werden": {
     "f": [
      "werde",
      "w{e:i}rst",
      "w{e:i}rd",
      "werden",
      "werdet",
      "werden"
     ],
     "n": "du wirst, er wird – ohne d bei du und ohne -et bei er. Aber: ihr werdet."
    },
    "halten": {
     "f": [
      "halte",
      "h{e:ä}ltst",
      "h{e:ä}lt",
      "halten",
      "haltet",
      "halten"
     ],
     "n": "Stamm auf -t: er h<b>ä</b>lt – hier kein zusätzliches -e- und kein zweites t. Aber: ihr haltet."
    },
    "einladen": {
     "f": [
      "lade … ein",
      "l{e:ä}dst … ein",
      "l{e:ä}dt … ein",
      "laden … ein",
      "ladet … ein",
      "laden … ein"
     ],
     "n": "Trennbares Verb: Der Vokal wechselt auch hier, das <b>ein</b> steht am Ende: Sie lädt mich zum Essen ein."
    },
    "laufen": {
     "f": [
      "laufe",
      "l{e:äu}fst",
      "l{e:äu}ft",
      "laufen",
      "lauft",
      "laufen"
     ],
     "n": "au wird äu."
    }
   }
  },
  {
   "type": "note",
   "title": "Nicht jedes Verb mit e oder a!",
   "text": "Viele Verben mit e oder a sind ganz regelmäßig: ich gehe – du gehst, ich mache – du machst, ich kaufe – er kauft, ich stehe – sie steht, ich bezahle – er bezahlt. Man sieht es dem Infinitiv nicht an."
  },
  {
   "type": "note",
   "title": "ich schlafe – er schläft: Warum?",
   "text": "Das ist eine alte Eigenschaft von vielen starken Verben. Die Regel ist aber einfach: Nur du und er/sie/es haben den neuen Vokal. Für ich, wir, ihr und sie/Sie nimmst du den Vokal vom Infinitiv: ich schlafe, wir schlafen, ihr schlaft."
  },
  {
   "type": "note",
   "title": "Auch bei trennbaren Verben",
   "text": "Der Vokal wechselt auch, wenn das Verb einen trennbaren Teil hat: abfahren → Der Zug {e:fährt} um acht ab. anfangen → Wann {e:fängt} der Kurs an? fernsehen → Er {e:sieht} abends fern."
  }
 ],
 "examples": [
  "Was {e:isst} du gern zum Frühstück?",
  "Mein Kollege {e:spricht} vier Sprachen.",
  "{e:Nimmst} du den Bus oder das Fahrrad?",
  "Amara {e:liest} jeden Abend im Bett.",
  "Das Baby {e:schläft} schon.",
  "Mein Vater {e:fährt} jeden Tag mit dem Rad zur Arbeit.",
  "Ich esse wenig Fleisch, aber mein Bruder {e:isst} viel.",
  "Der Film {e:fängt} um acht an."
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "fill",
   "title": "Wie heißt der Infinitiv?",
   "instr": "Schreib den Infinitiv. Achtung: Bei trennbaren Verben gehört der kleine Teil wieder vorne an das Verb.",
   "source": {
    "chapter": 4,
    "exercise": "1"
   },
   "items": [
    "du triffst → [[treffen]]",
    "sie hält → [[halten]]",
    "er wirft → [[werfen]]",
    "es gefällt → [[gefallen]]",
    "du lädst ein → [[einladen]]",
    "sie liest → [[lesen]]",
    "du siehst fern → [[fernsehen]]",
    "er schläft ein → [[einschlafen]]",
    "du wirst → [[werden]]",
    "sie trägt → [[tragen]]",
    "er fängt an → [[anfangen]]",
    "du isst → [[essen]]",
    "er empfiehlt → [[empfehlen]]",
    "sie vergisst → [[vergessen]]",
    "ihr fahrt → [[fahren]]",
    "wir sprechen → [[sprechen]]"
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Welche Form ist richtig?",
   "instr": "Vokalwechsel oder nicht? Wähle die richtige Form.",
   "source": {
    "chapter": 4,
    "exercise": "4"
   },
   "items": [
    "Mein Opa ((sieht|seht|siehst)) nicht mehr gut.",
    "Ihr ((sprecht|sprichst|spricht)) sehr schnell!",
    "Wann ((fängt|fangt|fängst)) der Kurs an?",
    "Wir ((laufen|läufen|läuft)) jeden Morgen im Park.",
    "Das Kleid ((gefällt|gefallt|gefällst)) mir sehr.",
    "Du ((vergisst|vergesst|vergisstst)) immer deinen Schlüssel.",
    "Ich ((helfe|hilfe|hilft)) dir gern.",
    "Sie ((trägt|tragt|trägst)) heute einen Hut.",
    "Was ((empfiehlt|empfehlt|empfiehlst)) der Koch heute?"
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Fünf kurze Gespräche",
   "instr": "Ergänze das Verb in der Klammer in der richtigen Form.",
   "source": {
    "chapter": 4,
    "exercise": "2"
   },
   "items": [
    "(essen) Kato: Was [[esst]] ihr heute Mittag in der Kantine?",
    "(essen) Amara: Wir [[essen]] heute Fisch. Aber Jonas [[isst]] keinen Fisch, er [[isst]] lieber Nudeln.",
    "(essen) Kato: Und du, Lena? [[Isst]] du auch Fisch? – Lena: Nein, ich [[esse]] nur einen Salat.",
    "(lesen) Oma: Was [[liest]] du da, Femi? – Femi: Ich [[lese]] einen Comic.",
    "(lesen) Oma: Und deine Schwester? [[Liest]] sie auch Comics? – Femi: Nein, Ada [[liest]] nur Bücher über Tiere.",
    "(lesen) Oma: [[Lest]] ihr auch manchmal zusammen? – Femi: Ja, wir [[lesen]] abends im Bett.",
    "(nehmen) Verkäufer: Guten Morgen! Was [[nehmen]] Sie?",
    "(nehmen) Frau Ito: Ich [[nehme]] vier Brötchen. Kinder, was [[nehmt]] ihr?",
    "(nehmen) Kenji: Ich [[nehme]] ein Croissant. – Yumi: Du [[nimmst]] immer ein Croissant! Ich [[nehme]] heute eine Brezel.",
    "(schlafen) Ärztin: Wie viele Stunden [[schlafen]] Sie pro Nacht, Herr Diallo?",
    "(schlafen) Herr Diallo: Ich [[schlafe]] nur fünf Stunden. Meine Frau [[schläft]] auch schlecht.",
    "(schlafen) Ärztin: Und Ihre Kinder? [[Schlafen]] sie gut? – Herr Diallo: Ja, sie [[schlafen]] sehr gut.",
    "(fahren) Lehrerin: Wie kommt ihr zur Schule? [[Fahrt]] ihr mit dem Bus?",
    "(fahren) Malik: Ich [[fahre]] mit dem Fahrrad. Aber Yusuf [[fährt]] mit der Straßenbahn.",
    "(fahren) Yusuf: Und Sie, Frau Weber? [[Fahren]] Sie mit dem Auto? – Frau Weber: Nein, ich [[fahre]] mit dem Zug.",
    "(fahren) Malik: [[Fährst]] du morgen mit mir zusammen, Yusuf?"
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Kofis Samstag",
   "instr": "Ergänze die Verben in der Klammer in der richtigen Form.",
   "source": {
    "chapter": 4,
    "exercise": "3"
   },
   "items": [
    "(essen / lesen) Kofi steht am Samstag spät auf. Zuerst [[isst]] er ein Müsli und [[liest]] die Nachrichten auf dem Handy.",
    "(fahren) Dann [[fahren]] Kofi und seine Freundin Abena mit der S-Bahn zum Markt.",
    "(tragen / laufen) Abena kauft Obst und Gemüse und Kofi [[trägt]] die Taschen. Danach [[läuft]] Abena noch schnell zur Post.",
    "(fahren / nehmen) Kofi [[fährt]] mit den Taschen nach Hause. Abena [[nimmt]] später den Bus.",
    "(waschen / helfen) Am Nachmittag [[wäscht]] Kofi sein Fahrrad und [[hilft]] dem Nachbarn im Garten.",
    "(geben / sprechen) Am Abend [[gibt]] Abena einen Gitarrenkurs. Sie [[spricht]] mit den Schülern Englisch und Deutsch.",
    "(lesen / vergessen) Die Schüler [[lesen]] Noten. Ein Schüler [[vergisst]] wie immer seine Gitarre.",
    "(sehen / schlafen) Und Kofi? Er [[sieht]] einen Film und [[schläft]] auf dem Sofa ein."
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Mit oder ohne Vokalwechsel?",
   "instr": "Schreib die er-Form. Nicht jedes Verb ändert den Vokal!",
   "source": {
    "chapter": 4,
    "exercise": "4"
   },
   "items": [
    "(kochen) er [[kocht]]",
    "(tragen) er [[trägt]]",
    "(gehen) er [[geht]]",
    "(sprechen) er [[spricht]]",
    "(kaufen) er [[kauft]]",
    "(sehen) er [[sieht]]",
    "(stehen) er [[steht]]",
    "(halten) er [[hält]]",
    "(bezahlen) er [[bezahlt]]",
    "(treffen) er [[trifft]]",
    "(bekommen) er [[bekommt]]",
    "(lachen) er [[lacht]]",
    "(backen) er [[backt|bäckt]]"
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Eine Einladung",
   "instr": "Jonas schreibt Kato eine Nachricht. Ergänze die Verben. Bei trennbaren Verben gibt es zwei Lücken. Diese Verben brauchst du: einladen · anfangen · abfahren · ankommen · schlafen · mitnehmen · gefallen · fernsehen · laufen",
   "source": {
    "chapter": 4,
    "exercise": "5"
   },
   "items": [
    "Hallo Kato, mein Bruder Tim [[lädt]] uns am Samstag zum Grillen [[ein]].",
    "Das Fest [[fängt]] um vier Uhr [[an]].",
    "Mein Zug [[fährt]] um zwei in Hamburg [[ab]], dann bin ich um drei in Lübeck.",
    "Und du? Wann [[kommst]] du in Lübeck [[an]]? Ich hole dich dann am Bahnhof ab.",
    "Du [[schläfst]] dann bei mir, okay? Mein Sofa ist sehr bequem.",
    "[[Nimmst]] du bitte deine Gitarre [[mit]]? Tim singt so gern.",
    "Der Garten von Tim [[gefällt]] dir bestimmt!",
    "Am Sonntag [[sehen]] wir zusammen [[fern]], denn im Fernsehen kommt das Endspiel.",
    "Und dein Hund? [[Läuft]] er gern am Strand? Dann bring ihn mit!"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "order",
   "title": "Sätze mit trennbaren Verben",
   "instr": "Tippe die Teile in der richtigen Reihenfolge an. Der kleine Teil vom Verb steht am Ende.",
   "source": {
    "chapter": 4,
    "exercise": "5"
   },
   "items": [
    {
     "tiles": [
      "Der Zug",
      "fährt",
      "um acht",
      "ab"
     ],
     "ok": [
      "Der Zug fährt um acht ab"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Wann",
      "fängt",
      "der Film",
      "an"
     ],
     "ok": [
      "Wann fängt der Film an"
     ],
     "end": "?"
    },
    {
     "tiles": [
      "Lena",
      "lädt",
      "uns",
      "zum Essen",
      "ein"
     ],
     "ok": [
      "Lena lädt uns zum Essen ein"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Nimmst",
      "du",
      "einen Regenschirm",
      "mit"
     ],
     "ok": [
      "Nimmst du einen Regenschirm mit"
     ],
     "end": "?"
    },
    {
     "tiles": [
      "Das Baby",
      "schläft",
      "sofort",
      "ein"
     ],
     "ok": [
      "Das Baby schläft sofort ein"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Abends",
      "sieht",
      "mein Vater",
      "oft",
      "fern"
     ],
     "ok": [
      "Abends sieht mein Vater oft fern"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Er auch!",
   "instr": "Antworte: Er macht das auch. Beginne mit Er. Beispiel: Ich wasche das Auto. → Er wäscht auch das Auto.",
   "source": {
    "chapter": 4,
    "training": "Verben mit Vokalwechsel"
   },
   "items": [
    {
     "q": "Ich fahre nach Graz.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er fährt auch nach Graz",
      "Auch er fährt nach Graz"
     ]
    },
    {
     "q": "Ich schlafe lange.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er schläft auch lange",
      "Auch er schläft lange"
     ]
    },
    {
     "q": "Ich laufe jeden Morgen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er läuft auch jeden Morgen",
      "Auch er läuft jeden Morgen"
     ]
    },
    {
     "q": "Ich helfe im Garten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er hilft auch im Garten",
      "Auch er hilft im Garten"
     ]
    },
    {
     "q": "Ich nehme den Bus.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er nimmt auch den Bus",
      "Auch er nimmt den Bus"
     ]
    },
    {
     "q": "Ich esse viel Obst.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er isst auch viel Obst",
      "Auch er isst viel Obst"
     ]
    },
    {
     "q": "Ich lese Krimis.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er liest auch Krimis",
      "Auch er liest Krimis"
     ]
    },
    {
     "q": "Ich spreche Französisch.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er spricht auch Französisch",
      "Auch er spricht Französisch"
     ]
    },
    {
     "q": "Ich trage eine Brille.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er trägt auch eine Brille",
      "Auch er trägt eine Brille"
     ]
    },
    {
     "q": "Ich sehe gern Serien.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er sieht auch gern Serien",
      "Auch er sieht gern Serien",
      "Er sieht auch gerne Serien",
      "Auch er sieht gerne Serien"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Er auch!",
  "intro": "Hör den Satz mit ich und sag: Er macht das auch. Achte auf den Vokal. Sag die Antwort laut, dann prüf dich.",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich fahre nach Graz."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … auch"
     ]
    ],
    "say": "Er {e:fährt} auch nach Graz."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich schlafe lange."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … auch"
     ]
    ],
    "say": "Er {e:schläft} auch lange."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich laufe jeden Morgen."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … auch"
     ]
    ],
    "say": "Er {e:läuft} auch jeden Morgen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich helfe im Garten."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … auch"
     ]
    ],
    "say": "Er {e:hilft} auch im Garten."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich nehme den Bus."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … auch"
     ]
    ],
    "say": "Er {e:nimmt} auch den Bus."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich esse viel Obst."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … auch"
     ]
    ],
    "say": "Er {e:isst} auch viel Obst."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich lese Krimis."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … auch"
     ]
    ],
    "say": "Er {e:liest} auch Krimis."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich spreche Französisch."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … auch"
     ]
    ],
    "say": "Er {e:spricht} auch Französisch."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich trage eine Brille."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … auch"
     ]
    ],
    "say": "Er {e:trägt} auch eine Brille."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich sehe gern Serien."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … auch"
     ]
    ],
    "say": "Er {e:sieht} auch gern Serien."
   }
  ]
 },
 "source": {
  "chapter": 4,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.street() + K.bus(124, 322) + K.stop(250, 288) + K.shadow(298, 40, 330) + K.shadow(440, 70, 330) +
    K.person({ x: 298, shirt: 'var(--der)', skin: 3, hair: 'long', hc: 'var(--hair2)', armL: 'hip', face: 'open' }) +
    K.person({ x: 470, shirt: 'var(--dat)', skin: 1, hair: 'curly', armL: 'out' }) + K.bike(404, 330) +
    K.bubble(290, 100, '*Fährst* du Rad?', { tail: 'c' }) + K.bubble(420, 140, 'Ja, ich *fahre* Rad!', { tail: 'r' }),
    'An der Bushaltestelle: Eine Frau fragt: Fährst du Rad? Ein Mann mit Fahrrad sagt: Ja, ich fahre Rad!') }));
