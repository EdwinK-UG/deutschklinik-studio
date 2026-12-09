/* Kapitel 19 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 19,
 "level": "A1",
 "group": "Wer, wen, wem? Akkusativ und Dativ",
 "title": "Possessivartikel: Wem gehört was?",
 "kicker": "Ist das dein Hund?",
 "intro": "Possessivartikel zeigen, wem etwas gehört: <b>mein</b> Hund, <b>dein</b> Auto, <b>unsere</b> Stadt. Der Besitzer bestimmt das Wort (sein oder ihr?), das Nomen bestimmt die Endung – und die Endungen sind dieselben wie bei <b>kein</b>.",
 "hero": "Ist das {e:dein} Hund? – Ja, das ist {e:mein} Hund!",
 "lemmas": {
  "meine": "mein",
  "meinen": "mein",
  "meinem": "mein",
  "meiner": "mein",
  "deine": "dein",
  "deinen": "dein",
  "seine": "sein",
  "seinen": "sein",
  "seinem": "sein",
  "seiner": "sein",
  "ihre": "ihr",
  "ihren": "ihr",
  "ihrem": "ihr",
  "ihrer": "ihr",
  "unsere": "unser",
  "unseren": "unser",
  "unserem": "unser",
  "eure": "euer",
  "euren": "euer",
  "eurem": "euer",
  "Ihre": "Ihr",
  "Ihren": "Ihr"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Wer hat es? – Welcher Possessivartikel?",
   "head": [
    "Person",
    "Possessivartikel",
    "Beispiel"
   ],
   "rows": [
    [
     "ich",
     "mein",
     "{e:mein} Schirm"
    ],
    [
     "du",
     "dein",
     "{e:dein} Schirm"
    ],
    [
     "er",
     "sein",
     "{e:sein} Schirm"
    ],
    [
     "es",
     "sein",
     "Das Kind sucht {e:sein} Spielzeug."
    ],
    [
     "sie (eine Frau)",
     "ihr",
     "{e:ihr} Schirm"
    ],
    [
     "wir",
     "unser",
     "{e:unser} Garten"
    ],
    [
     "ihr",
     "euer",
     "{e:euer} Garten"
    ],
    [
     "sie (Plural)",
     "ihr",
     "{e:ihr} Garten"
    ],
    [
     "Sie (höflich)",
     "Ihr",
     "Frau Ito, ist das {e:Ihr} Garten?"
    ]
   ],
   "hl": [
    8
   ],
   "foot": "Die höfliche Form <b>Ihr</b> schreibst du immer groß – auch mitten im Satz: Entschuldigung, ist das <b>Ihr</b> Rucksack?"
  },
  {
   "type": "cards",
   "title": "Die Endung kommt vom Nomen – wie bei kein",
   "min": "13rem",
   "items": [
    {
     "t": "maskulin",
     "k": "b",
     "icon": "user-round",
     "p": "Nominativ ohne Endung, Akkusativ -en, Dativ -em.",
     "ex": "{e:mein} Bruder · {e:meinen} Bruder · mit {e:meinem} Bruder"
    },
    {
     "t": "neutral",
     "k": "b",
     "icon": "house",
     "p": "Nominativ und Akkusativ ohne Endung, Dativ -em.",
     "ex": "{e:unser} Haus · in {e:unserem} Haus"
    },
    {
     "t": "feminin",
     "k": "b",
     "icon": "user-round",
     "p": "Nominativ und Akkusativ -e, Dativ -er.",
     "ex": "{e:seine} Schwester · mit {e:seiner} Schwester"
    },
    {
     "t": "Plural",
     "k": "b",
     "icon": "users",
     "p": "Nominativ und Akkusativ -e, Dativ -en (+ n am Nomen).",
     "ex": "{e:keine} Schuhe · {e:meine} Schuhe · {e:ihre} Schuhe · mit {e:ihren} Freunde{e:n}"
    }
   ],
   "foot": "Merk dir nur einmal die Endungen von kein. Dann kannst du alle Possessivartikel."
  },
  {
   "type": "table",
   "title": "Alle Formen im Überblick",
   "head": [
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "sets": {
    "mein": [
     [
      "mein Bruder",
      "mein Haus",
      "meine Schwester",
      "meine Freunde"
     ],
     [
      "meinen Bruder",
      "mein Haus",
      "meine Schwester",
      "meine Freunde"
     ],
     [
      "meinem Bruder",
      "meinem Haus",
      "meiner Schwester",
      "meinen Freunde+n"
     ]
    ],
    "dein": [
     [
      "dein Bruder",
      "dein Haus",
      "deine Schwester",
      "deine Freunde"
     ],
     [
      "deinen Bruder",
      "dein Haus",
      "deine Schwester",
      "deine Freunde"
     ],
     [
      "deinem Bruder",
      "deinem Haus",
      "deiner Schwester",
      "deinen Freunde+n"
     ]
    ],
    "sein": [
     [
      "sein Bruder",
      "sein Haus",
      "seine Schwester",
      "seine Freunde"
     ],
     [
      "seinen Bruder",
      "sein Haus",
      "seine Schwester",
      "seine Freunde"
     ],
     [
      "seinem Bruder",
      "seinem Haus",
      "seiner Schwester",
      "seinen Freunde+n"
     ]
    ],
    "ihr": [
     [
      "ihr Bruder",
      "ihr Haus",
      "ihre Schwester",
      "ihre Freunde"
     ],
     [
      "ihren Bruder",
      "ihr Haus",
      "ihre Schwester",
      "ihre Freunde"
     ],
     [
      "ihrem Bruder",
      "ihrem Haus",
      "ihrer Schwester",
      "ihren Freunde+n"
     ]
    ],
    "unser": [
     [
      "unser Bruder",
      "unser Haus",
      "unsere Schwester",
      "unsere Freunde"
     ],
     [
      "unseren Bruder",
      "unser Haus",
      "unsere Schwester",
      "unsere Freunde"
     ],
     [
      "unserem Bruder",
      "unserem Haus",
      "unserer Schwester",
      "unseren Freunde+n"
     ]
    ],
    "euer": [
     [
      "euer Bruder",
      "euer Haus",
      "eure Schwester",
      "eure Freunde"
     ],
     [
      "euren Bruder",
      "euer Haus",
      "eure Schwester",
      "eure Freunde"
     ],
     [
      "eurem Bruder",
      "eurem Haus",
      "eurer Schwester",
      "euren Freunde+n"
     ]
    ],
    "Ihr": [
     [
      "Ihr Bruder",
      "Ihr Haus",
      "Ihre Schwester",
      "Ihre Freunde"
     ],
     [
      "Ihren Bruder",
      "Ihr Haus",
      "Ihre Schwester",
      "Ihre Freunde"
     ],
     [
      "Ihrem Bruder",
      "Ihrem Haus",
      "Ihrer Schwester",
      "Ihren Freunde+n"
     ]
    ]
   },
   "foot": "Bei <b>euer</b> fällt das zweite e weg, sobald eine Endung kommt: euer Haus, aber eu<b>re</b> Schwester, eu<b>ren</b> Bruder, eu<b>rem</b> Haus, eu<b>rer</b> Schwester. <b>unser</b> behält sein e: unsere, unseren, unserem."
  },
  {
   "type": "cards",
   "title": "sein oder ihr? Zwei Schritte",
   "min": "13rem",
   "items": [
    {
     "t": "1. Wem gehört es?",
     "k": "ac",
     "icon": "search",
     "p": "Der Besitzer bestimmt das Wort: ein Mann (er) oder es → <b>sein</b>. Eine Frau (sie) oder mehrere (sie) → <b>ihr</b>.",
     "ex": "Paul → {e:sein}… · Lea → {e:ihr}… · die Kinder → {e:ihr}…"
    },
    {
     "t": "2. Welches Nomen kommt?",
     "k": "ac",
     "icon": "tag",
     "p": "Das Nomen bestimmt die Endung – wie bei kein.",
     "ex": "Paul und {e:sein} Vater · Paul und {e:seine} Mutter · Lea und {e:ihr} Vater · Lea und {e:ihre} Mutter"
    }
   ],
   "foot": "Ein männlicher Besitzer hat immer <b>sein-</b>, eine Besitzerin immer <b>ihr-</b> – egal, ob die Sache maskulin oder feminin ist."
  },
  {
   "type": "merk",
   "text": "Der Besitzer wählt das Wort, das Nomen wählt die Endung: Paul und {e:seine} Tante, Lea und {e:ihr} Onkel."
  },
  {
   "type": "note",
   "title": "ihr – ihr – Ihr",
   "text": "ihr + Nomen kann drei Dinge bedeuten: von einer Frau (Lea und {e:ihr} Hund), von mehreren Personen (die Kinder und {e:ihr} Hund) oder höflich (Herr Kato, ist das {e:Ihr} Hund?). Nur die höfliche Form schreibst du groß. Achtung: Zum Pronomen ihr (= du + du) gehört {e:euer}: Ist das {e:euer} Hund?"
  }
 ],
 "examples": [
  "Das ist {e:meine} Schwester Amina.",
  "Wo ist {e:dein} Handy?",
  "Paul besucht {e:seine} Oma.",
  "Lea und {e:ihr} Bruder spielen Tennis.",
  "Wir lieben {e:unsere} Stadt.",
  "Ist das {e:euer} Auto?",
  "Frau Weber, ist das {e:Ihre} Tasche?",
  "Ich fahre mit {e:meinem} Fahrrad zur Arbeit."
 ],
 "exercises": [
  {
   "id": "u3",
   "type": "fill",
   "title": "Fotos aus dem Album",
   "instr": "Ergänze den Possessivartikel im Nominativ. Achte auf groß und klein.",
   "strictCase": true,
   "source": {
    "chapter": 19,
    "exercise": "1"
   },
   "items": [
    "Schau, das bin ich – und das ist [[mein]] Hund Bello.",
    "Das bist du und das ist [[deine]] Gitarre.",
    "Da ist Kemal und [[sein]] Onkel.",
    "Hier sind Amara und [[ihr]] Sohn.",
    "Das sind wir und [[unser]] Garten.",
    "Das seid ihr und [[eure]] Großeltern.",
    "Hier stehen Leon und Mia und [[ihre]] Fahrräder.",
    "Guten Abend, Frau Ito! Ist [[Ihr]] Mann auch da?",
    "Das ist das Baby und [[sein]] Teddy.",
    "Da sind Jonas und [[seine]] Schwestern."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Wem gehört das?",
   "instr": "Schreib, wem es gehört – mit Possessivartikel.",
   "source": {
    "chapter": 19,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Das Handy gehört Lea.",
     "pre": "Das ist",
     "end": ".",
     "ok": [
      "ihr Handy",
      "Leas Handy"
     ]
    },
    {
     "q": "Der Ball gehört Tom.",
     "pre": "Das ist",
     "end": ".",
     "ok": [
      "sein Ball",
      "Toms Ball"
     ]
    },
    {
     "q": "Das Auto gehört uns.",
     "pre": "Das ist",
     "end": ".",
     "ok": [
      "unser Auto"
     ]
    },
    {
     "q": "Die Tasche gehört dir.",
     "pre": "Das ist",
     "end": ".",
     "ok": [
      "deine Tasche"
     ]
    },
    {
     "q": "Die Bücher gehören mir.",
     "pre": "Das sind",
     "end": ".",
     "ok": [
      "meine Bücher"
     ]
    },
    {
     "q": "Der Hund gehört euch.",
     "pre": "Das ist",
     "end": ".",
     "ok": [
      "euer Hund"
     ]
    }
   ]
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Familie Mensah",
   "instr": "Ergänze sein- oder ihr- mit der richtigen Endung.",
   "source": {
    "chapter": 19,
    "exercise": "2"
   },
   "items": [
    "Das ist Kofi. Das ist [[seine]] Frau Abena. Das sind [[seine]] Kinder.",
    "(Kofi) Das ist [[sein]] Motorrad. Das ist [[seine]] Gitarre.",
    "(Kofi) Das ist [[sein]] Computer. Das sind [[seine]] Turnschuhe.",
    "Das ist Abena. Das ist [[ihr]] Mann Kofi. Das sind [[ihre]] Kinder.",
    "(Abena) Das ist [[ihr]] Motorrad. Das ist [[ihre]] Gitarre.",
    "(Abena) Das ist [[ihr]] Computer. Das sind [[ihre]] Turnschuhe.",
    "Das sind Kofi und Abena. Das sind [[ihre]] Kinder. Das ist [[ihre]] Tochter Efua.",
    "(Kofi und Abena) Das ist [[ihr]] Sohn Yaw. Das ist [[ihr]] Garten. Und das ist [[ihr]] Hund Simba."
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "sein oder ihr?",
   "instr": "Wem gehört es? Wähle den richtigen Possessivartikel.",
   "source": {
    "chapter": 19,
    "exercise": "2"
   },
   "items": [
    "Tom sucht ((seinen|ihren)) Schlüssel.",
    "Anna ruft ((ihre|seine)) Mutter an.",
    "Die Kinder spielen mit ((ihrem|seinem)) Hund.",
    "Herr Kato, ist das ((Ihr|ihr|sein)) Koffer?",
    "Max und ((seine|ihre)) Freundin gehen ins Kino.",
    "Das Baby schläft in ((seinem|ihrem)) Bett.",
    "Das Pferd trinkt aus ((seinem|ihrem)) Eimer.",
    "Die Nachbarn verkaufen ((ihr|sein)) Auto."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Onkel Ben fragt",
   "instr": "Onkel Ben besucht Aisha und Tarik. Ergänze euer- oder unser- mit der richtigen Endung.",
   "source": {
    "chapter": 19,
    "exercise": "3"
   },
   "items": [
    "Onkel Ben: Aisha, Tarik, wo ist denn [[euer]] Hund? – Tarik: [[Unser]] Hund ist im Garten.",
    "Onkel Ben: Und wo ist [[eure]] Katze? – Aisha: [[Unsere]] Katze schläft auf dem Sofa.",
    "Onkel Ben: Wie heißt [[eure]] Lehrerin? – Tarik: [[Unsere]] Lehrerin heißt Frau Bauer. Sie ist auch [[unsere]] Nachbarin.",
    "Onkel Ben: Und wo sind [[eure]] Eltern? – Aisha: [[Unsere]] Eltern sind im Kino. [[Unser]] Babysitter heute bist du!"
   ],
   "perGap": true
  },
  {
   "id": "u8",
   "type": "choice",
   "title": "Wer ist gemeint?",
   "instr": "Frau Okoro trifft Herrn Lindner. Lindners Tochter heißt Mia, Frau Okoros Zwillinge heißen Ben und Ada. Wem gehört es? Wähle die Person für das Wort in Anführungszeichen.",
   "source": {
    "chapter": 19,
    "exercise": "4"
   },
   "items": [
    "Frau Okoro: Guten Tag, Herr Lindner. Wie geht es „Ihrer“ Tochter Mia? → ((Herrn Lindners|Frau Okoros|Mias|Bens und Adas))",
    "Herr Lindner: Danke, gut. Sie ist gerade bei „ihren“ Großeltern. → ((Mias|Herrn Lindners|Frau Okoros|Bens und Adas))",
    "Herr Lindner: Und wie war „Ihr“ Urlaub in Italien? → ((Frau Okoros|Herrn Lindners|Mias|Bens und Adas))",
    "Herr Lindner: Wo sind eigentlich „Ihre“ Zwillinge? → ((Frau Okoros|Herrn Lindners|Mias|Bens und Adas))",
    "Frau Okoro: Die spielen mit „ihren“ Freunden im Park. → ((Bens und Adas|Frau Okoros|Herrn Lindners|Mias))",
    "Frau Okoro: Ach, Herr Lindner, „Ihre“ Frau hat vorhin angerufen. → ((Herrn Lindners|Frau Okoros|Mias|Bens und Adas))",
    "Frau Okoro: Sie können „Ihr“ Fahrrad jetzt in der Werkstatt abholen. → ((Herrn Lindners|Frau Okoros|Mias|Bens und Adas))",
    "Frau Okoro: Und Mia kann „ihr“ Fahrrad auch abholen. → ((Mias|Herrn Lindners|Frau Okoros|Bens und Adas))"
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "choice",
   "title": "Die richtige Endung",
   "instr": "Wähle die richtige Form: Nominativ, Akkusativ oder Dativ?",
   "source": {
    "chapter": 19,
    "exercise": "5"
   },
   "items": [
    "Das ist ((mein|meine|meinen)) Vater.",
    "Ich besuche ((meine|mein|meiner)) Oma.",
    "Hast du ((deinen|dein|deine)) Pass?",
    "Wir fahren mit ((unserem|unser|unseren)) Auto.",
    "Wo sind ((eure|euer|euren)) Kinder?",
    "Er spricht mit ((seiner|seine|seinen)) Lehrerin.",
    "Ich liebe ((meine|mein|meinen)) Eltern.",
    "Ist das ((Ihr|Ihre|Ihren)) Platz?",
    "Wir wohnen bei ((unseren|unsere|unserem)) Großeltern.",
    "Kennt ihr ((euren|euer|eurem)) Hausmeister?"
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Ferien in Mombasa",
   "instr": "Ergänze den Possessivartikel mit der richtigen Endung. Wem gehört es – und welcher Fall?",
   "source": {
    "chapter": 19,
    "exercise": "5"
   },
   "items": [
    "In den Sommerferien fliege ich immer nach Mombasa zu [[meiner]] Familie.",
    "[[Meine]] Schwester Neema wohnt dort mit [[ihrem]] Mann Baraka im Haus von [[seinen]] Eltern. Barakas Vater hat das Haus selbst gebaut.",
    "Neema und Baraka haben einen Sohn, Juma. Juma liebt [[seine]] Großeltern, und die Großeltern lieben [[ihren]] Enkel.",
    "Juma zeigt mir immer stolz [[sein]] Fahrrad.",
    "[[Mein]] Bruder Daudi lebt auch in Mombasa. Er wird im August dreißig, und wir feiern [[seinen]] Geburtstag zusammen am Strand.",
    "Daudi kommt immer mit [[seiner]] Freundin Zawadi, und Zawadi kommt mit [[ihrem]] Hund.",
    "[[Unsere|Meine]] Mutter kocht dann [[ihr]] berühmtes Pilau, und am Abend sitzen wir mit [[unseren|ihren]] Nachbarn im Garten.",
    "Ich bringe [[meinen]] Geschwistern immer Schokolade aus Deutschland mit. [[Ihre]] Kinder – also meine Nichten und Neffen – lieben das!",
    "Am Ende fragt Juma: „Wann kommst du wieder mit [[deinem]] Koffer voller Schokolade?“"
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining 1: Nein, das ist meins!",
   "instr": "Jemand will dein Essen. Antworte: Nein, das ist mein … / das sind meine …",
   "source": {
    "chapter": 19,
    "training": "Possessivartikel 1"
   },
   "items": [
    {
     "q": "Kann ich den Apfel haben?",
     "pre": "Nein,",
     "end": "!",
     "ok": [
      "das ist mein Apfel"
     ]
    },
    {
     "q": "Kann ich die Banane haben?",
     "pre": "Nein,",
     "end": "!",
     "ok": [
      "das ist meine Banane"
     ]
    },
    {
     "q": "Kann ich das Croissant haben?",
     "pre": "Nein,",
     "end": "!",
     "ok": [
      "das ist mein Croissant"
     ]
    },
    {
     "q": "Kann ich den Kakao haben?",
     "pre": "Nein,",
     "end": "!",
     "ok": [
      "das ist mein Kakao"
     ]
    },
    {
     "q": "Kann ich das Wasser haben?",
     "pre": "Nein,",
     "end": "!",
     "ok": [
      "das ist mein Wasser"
     ]
    },
    {
     "q": "Kann ich die Limonade haben?",
     "pre": "Nein,",
     "end": "!",
     "ok": [
      "das ist meine Limonade"
     ]
    },
    {
     "q": "Kann ich den Muffin haben?",
     "pre": "Nein,",
     "end": "!",
     "ok": [
      "das ist mein Muffin"
     ]
    },
    {
     "q": "Kann ich das Sandwich haben?",
     "pre": "Nein,",
     "end": "!",
     "ok": [
      "das ist mein Sandwich"
     ]
    },
    {
     "q": "Kann ich die Erdbeeren haben?",
     "pre": "Nein,",
     "end": "!",
     "ok": [
      "das sind meine Erdbeeren"
     ]
    },
    {
     "q": "Kann ich die Kekse haben?",
     "pre": "Nein,",
     "end": "!",
     "ok": [
      "das sind meine Kekse"
     ]
    },
    {
     "q": "Kann ich die Suppe haben?",
     "pre": "Nein,",
     "end": "!",
     "ok": [
      "das ist meine Suppe"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Sprechtraining 2: … und sein/ihr …",
   "instr": "Schreib die beiden Personen mit Artikel und Possessivartikel: der Opa und seine Enkelin.",
   "source": {
    "chapter": 19,
    "training": "Possessivartikel 2"
   },
   "items": [
    {
     "q": "Opa und Enkelin",
     "pre": "",
     "end": "",
     "ok": [
      "der Opa und seine Enkelin"
     ]
    },
    {
     "q": "Oma und Enkel",
     "pre": "",
     "end": "",
     "ok": [
      "die Oma und ihr Enkel"
     ]
    },
    {
     "q": "Onkel und Nichte",
     "pre": "",
     "end": "",
     "ok": [
      "der Onkel und seine Nichte"
     ]
    },
    {
     "q": "Tante und Neffe",
     "pre": "",
     "end": "",
     "ok": [
      "die Tante und ihr Neffe"
     ]
    },
    {
     "q": "Großeltern und Enkel (Plural)",
     "pre": "",
     "end": "",
     "ok": [
      "die Großeltern und ihre Enkel"
     ]
    },
    {
     "q": "Lehrerin und Schüler (Plural)",
     "pre": "",
     "end": "",
     "ok": [
      "die Lehrerin und ihre Schüler"
     ]
    },
    {
     "q": "Chef und Assistentin",
     "pre": "",
     "end": "",
     "ok": [
      "der Chef und seine Assistentin"
     ]
    },
    {
     "q": "Ärztin und Patient",
     "pre": "",
     "end": "",
     "ok": [
      "die Ärztin und ihr Patient"
     ]
    },
    {
     "q": "Kind und Puppe",
     "pre": "",
     "end": "",
     "ok": [
      "das Kind und seine Puppe"
     ]
    },
    {
     "q": "Nachbarn und Garten",
     "pre": "",
     "end": "",
     "ok": [
      "die Nachbarn und ihr Garten"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Meins, seins, ihrs",
  "intro": "Runde 1: Jemand will deine Sachen – sag Nein. Runde 2: Sag die zwei Personen mit sein oder ihr.",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Kann ich die Jacke nehmen?"
     ]
    ],
    "say": "Nein, das ist {e:meine} Jacke!"
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Kann ich den Kuli nehmen?"
     ]
    ],
    "say": "Nein, das ist {e:mein} Kuli!"
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Kann ich das Ladegerät nehmen?"
     ]
    ],
    "say": "Nein, das ist {e:mein} Ladegerät!"
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Kann ich die Mütze nehmen?"
     ]
    ],
    "say": "Nein, das ist {e:meine} Mütze!"
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Kann ich den Kamm nehmen?"
     ]
    ],
    "say": "Nein, das ist {e:mein} Kamm!"
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Kann ich das Handtuch nehmen?"
     ]
    ],
    "say": "Nein, das ist {e:mein} Handtuch!"
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Kann ich die Handschuhe nehmen?"
     ]
    ],
    "say": "Nein, das sind {e:meine} Handschuhe!"
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Kann ich den Schlüssel nehmen?"
     ]
    ],
    "say": "Nein, das ist {e:mein} Schlüssel!"
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Kann ich die Zeitschrift nehmen?"
     ]
    ],
    "say": "Nein, das ist {e:meine} Zeitschrift!"
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Kann ich die Fotos nehmen?"
     ]
    ],
    "say": "Nein, das sind {e:meine} Fotos!"
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Königin und Sohn"
     ]
    ],
    "say": "die Königin und {e:ihr} Sohn"
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Kapitän und Mannschaft"
     ]
    ],
    "say": "der Kapitän und {e:seine} Mannschaft"
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Trainerin und Team"
     ]
    ],
    "say": "die Trainerin und {e:ihr} Team"
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Baby und Mama"
     ]
    ],
    "say": "das Baby und {e:seine} Mama"
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Schwestern und Bruder"
     ]
    ],
    "say": "die Schwestern und {e:ihr} Bruder"
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Hirte und Schafe"
     ]
    ],
    "say": "der Hirte und {e:seine} Schafe"
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Katze und Babys"
     ]
    ],
    "say": "die Katze und {e:ihre} Babys"
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Bäcker und Kunden"
     ]
    ],
    "say": "der Bäcker und {e:seine} Kunden"
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Studentin und Professor"
     ]
    ],
    "say": "die Studentin und {e:ihr} Professor"
   }
  ]
 },
 "source": {
  "chapter": 19,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky() + K.shadow(120) + K.shadow(296, 46) + K.shadow(410) +
    K.person({ x: 120, shirt: 'var(--nom)', skin: 3, hair: 'short', hc: 'var(--hair2)', armR: 'out', face: 'open' }) +
    K.dog(290, 328, { c: 'var(--nom)' }) + `<path d="M341 222Q336 256 328 284" stroke="var(--die)" stroke-width="3" fill="none"/>` +
    K.person({ x: 410, shirt: 'var(--dat)', skin: 1, hair: 'long', hc: 'var(--hair2)', armL: 'out' }) +
    K.bubble(122, 98, 'Ist das *dein* Hund?', { tail: 'c' }) + K.bubble(404, 120, 'Ja, das ist *mein* Hund!', { tail: 'r' }),
    'Ein Junge fragt: Ist das dein Hund? Die Frau mit der Leine sagt: Ja, das ist mein Hund!') }));
