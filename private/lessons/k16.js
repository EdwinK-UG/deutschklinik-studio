/* Kapitel 16 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 16,
 "level": "A1",
 "group": "Nomen und Artikel",
 "title": "Verneinung: nicht und kein",
 "kicker": "Das ist kein Tee!",
 "intro": "Mit <b>kein</b> verneinst du ein Nomen – wenn es <b>ein/eine</b> oder gar keinen Artikel hat. Mit <b>nicht</b> verneinst du alles andere: Verben, Adjektive, gern, Orte und Nomen mit der/das/die oder mein.",
 "hero": "Das ist {e:kein} Tee – und er ist {e:nicht} heiß!",
 "lemmas": {
  "keine": "kein",
  "keinen": "kein",
  "keinem": "kein",
  "keiner": "kein"
 },
 "understand": [
  {
   "type": "cards",
   "title": "kein oder nicht?",
   "min": "14rem",
   "items": [
    {
     "t": "kein",
     "k": "b",
     "icon": "circle-slash",
     "s": "ein Artikel – steht vor dem Nomen",
     "p": "Verneint ein <b>Nomen</b> mit <b>ein/eine</b> oder ein Nomen <b>ohne Artikel</b> (Plural, Geld, Zeit, Milch …).",
     "ex": "eine Idee → {e:keine} Idee · Brot → {e:kein} Brot · Gäste → {e:keine} Gäste"
    },
    {
     "t": "nicht",
     "k": "f",
     "icon": "x",
     "s": "verneint alles andere",
     "p": "Verneint das <b>Verb</b>, ein <b>Adjektiv</b>, <b>gern</b>, einen <b>Ort</b>, eine <b>Zeit</b> und Nomen mit <b>der/das/die</b> oder <b>mein, dein …</b>",
     "ex": "Ich schwimme {e:nicht}. Das Zimmer ist {e:nicht} groß. Das ist {e:nicht} der Bus nach Ulm."
    }
   ],
   "foot": "Frag dich: Steht da ein Nomen mit <b>ein/eine</b> oder ganz <b>ohne Artikel</b>? Dann nimm <b>kein</b>. Sonst nimm <b>nicht</b>."
  },
  {
   "type": "grid",
   "title": "Gleiche Situation – nicht oder kein",
   "head": [
    "Was wird verneint?",
    "mit nicht",
    "mit kein"
   ],
   "rows": [
    [
     "Verb ↔ Nomen",
     "Ich arbeite heute {e:nicht}.",
     "Ich habe heute {e:keine} Arbeit."
    ],
    [
     "Adjektiv ↔ Nomen",
     "Ich bin {e:nicht} durstig.",
     "Ich habe {e:keinen} Durst."
    ],
    [
     "gern ↔ Nomen im Plural",
     "Ich lese {e:nicht} gern.",
     "Ich lese {e:keine} Romane."
    ],
    [
     "Ort ↔ Nomen mit ein",
     "Wir gehen {e:nicht} in den Park.",
     "Hier gibt es {e:keinen} Park."
    ],
    [
     "der/die/das ↔ ein",
     "Ich kaufe den Rock {e:nicht}.",
     "Ich kaufe {e:keinen} Rock."
    ],
    [
     "mein ↔ ohne Artikel",
     "Das ist {e:nicht} mein Geld.",
     "Ich habe {e:kein} Geld."
    ]
   ],
   "foot": "Links verneint <b>nicht</b> das Verb, das Adjektiv, gern, den Ort oder ein ganz bestimmtes Ding. Rechts verneint <b>kein</b> ein Nomen mit ein/eine oder ohne Artikel."
  },
  {
   "type": "cards",
   "title": "Wann steht kein?",
   "min": "13rem",
   "items": [
    {
     "t": "ein / eine → kein",
     "k": "b",
     "icon": "replace",
     "p": "Aus dem unbestimmten Artikel wird kein – mit derselben Endung.",
     "ex": "Hast du ein Fahrrad? – Nein, ich habe {e:kein} Fahrrad."
    },
    {
     "t": "Plural ohne Artikel → keine",
     "k": "b",
     "icon": "layers",
     "p": "ein hat keinen Plural. kein hat einen: <b>keine</b>.",
     "ex": "Wir haben Gäste. → Wir haben {e:keine} Gäste."
    },
    {
     "t": "Nomen ohne Artikel → kein",
     "k": "b",
     "icon": "droplet",
     "p": "Dinge, die man nicht zählt: Geld, Zeit, Lust, Milch, Obst, Hunger, Durst, Angst …",
     "ex": "Ich habe {e:keine} Lust. Er hat {e:keinen} Hunger."
    },
    {
     "t": "kein + Adjektiv + Nomen",
     "k": "b",
     "icon": "type",
     "p": "Ein Adjektiv kann zwischen kein und dem Nomen stehen. kein bekommt dieselbe Endung wie ein.",
     "ex": "eine gute Idee → {e:keine} gute Idee · ein neues Handy → {e:kein} neues Handy"
    }
   ],
   "foot": "<b>kein</b> steht immer vor einem Nomen – nie allein vor einem Verb oder Adjektiv. Falsch: <s>Ich bin kein müde.</s> Richtig: Ich bin <b>nicht</b> müde."
  },
  {
   "type": "grid",
   "title": "Die Formen von kein",
   "head": [
    "",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "Nominativ",
     "kein Tisch",
     "kein Bett",
     "keine Lampe",
     "keine Stühle"
    ],
    [
     "Akkusativ",
     "{e:keinen} Tisch",
     "kein Bett",
     "keine Lampe",
     "keine Stühle"
    ],
    [
     "Dativ",
     "{e:keinem} Tisch",
     "{e:keinem} Bett",
     "{e:keiner} Lampe",
     "{e:keinen} Stühlen"
    ]
   ],
   "hl": [
    1
   ],
   "foot": "kein gehört zu den Artikeln. Seine Endungen sind genau wie bei <b>ein/eine</b>: ein Tisch → kein Tisch, einen Tisch → keinen Tisch, eine Lampe → keine Lampe. Im Akkusativ ändert sich nur maskulin (Kapitel 17), der Dativ kommt in Kapitel 18."
  },
  {
   "type": "grid",
   "title": "Wo steht nicht?",
   "head": [
    "Regel",
    "Beispiel"
   ],
   "rows": [
    [
     "Nur das Verb wird verneint: am Satzende",
     "Mein Bruder raucht {e:nicht}."
    ],
    [
     "Nach dem Objekt mit der/das/die oder nach einem Pronomen",
     "Ich finde den Schlüssel {e:nicht}. Ich finde ihn {e:nicht}."
    ],
    [
     "Nach Zeitwörtern wie heute, jetzt, morgen",
     "Wir arbeiten heute {e:nicht}."
    ],
    [
     "Vor dem Adjektiv",
     "Die Suppe ist {e:nicht} warm."
    ],
    [
     "Vor gern, gut, oft, viel …",
     "Er tanzt {e:nicht} gern."
    ],
    [
     "Vor Ort und Richtung (mit Präposition)",
     "Sie wohnt {e:nicht} in Bonn. Ich fahre {e:nicht} nach Hause."
    ],
    [
     "Vor dem Infinitiv am Satzende",
     "Ich kann heute {e:nicht} kommen."
    ],
    [
     "Vor dem Präfix am Satzende",
     "Der Zug kommt {e:nicht} an."
    ],
    [
     "Nach sein: vor dem Nomen mit mein/dein oder der/das/die",
     "Das ist {e:nicht} meine Jacke."
    ]
   ],
   "foot": "Faustregel: <b>nicht</b> steht möglichst weit hinten – aber <b>vor</b> dem Teil, den es verneint: vor dem Adjektiv, vor gern, vor dem Ort, vor dem zweiten Verbteil."
  },
  {
   "type": "merk",
   "text": "{e:nicht} vor Adjektiv, gern und Ort, {e:nicht} hinter dem Verb – {e:kein} nur vor dem Nomen: Ich bin {e:nicht} reich, ich fahre {e:nicht} gern Bus, ich habe {e:kein} Auto und leider {e:keine} Ferien."
  },
  {
   "type": "note",
   "title": "Warum „nicht hungrig“, aber „keinen Hunger“?",
   "text": "hungrig ist ein Adjektiv – also {e:nicht} hungrig. Hunger ist ein Nomen ohne Artikel – also {e:kein}: Ich habe {e:keinen} Hunger (der Hunger, Akkusativ). Genauso: {e:nicht} durstig – {e:keinen} Durst, {e:nicht} ängstlich – {e:keine} Angst."
  },
  {
   "type": "note",
   "title": "Achtung: der, das, die und mein → nicht",
   "text": "Ein Nomen mit der/das/die oder mit mein, dein … verneinst du mit nicht, nie mit kein: Das sind {e:nicht} meine Schuhe. Ich mag den Film {e:nicht}. Falsch: Das sind keine meine Schuhe."
  },
  {
   "type": "note",
   "title": "Nein oder doch?",
   "text": "Antwort auf eine Frage mit nicht oder kein: Ist die Antwort positiv, sagst du {e:doch}. Hast du {e:keinen} Hunger? – {e:Doch}, ich habe großen Hunger! Kommst du {e:nicht}? – {e:Doch}, ich komme. Mehr dazu in Kapitel 11."
  }
 ],
 "examples": [
  "Ich habe heute {e:keine} Zeit.",
  "Das ist {e:nicht} mein Fahrrad.",
  "Wir haben {e:kein} Auto.",
  "Der Film ist {e:nicht} lustig.",
  "Er trinkt {e:keinen} Alkohol.",
  "Ich verstehe die Frage {e:nicht}.",
  "Sie wohnt {e:nicht} in Hamburg.",
  "Das ist {e:keine} schlechte Idee."
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "type",
   "title": "Nein, … nicht",
   "instr": "Antworte mit Nein und schreib den ganzen Satz mit nicht.",
   "source": {
    "chapter": 16,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Bist du müde?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich bin nicht müde"
     ]
    },
    {
     "q": "Studierst du in Graz?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich studiere nicht in Graz"
     ]
    },
    {
     "q": "Arbeitest du bei der Post?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich arbeite nicht bei der Post"
     ]
    },
    {
     "q": "Tanzt du?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich tanze nicht"
     ]
    },
    {
     "q": "Kennst du den Hausmeister?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich kenne den Hausmeister nicht",
      "ich kenne ihn nicht"
     ]
    },
    {
     "q": "Singst du gern?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich singe nicht gern",
      "ich singe nicht gerne"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "order",
   "title": "Wo steht nicht?",
   "instr": "Tippe die Teile in der richtigen Reihenfolge an.",
   "source": {
    "chapter": 16,
    "exercise": "1"
   },
   "items": [
    {
     "tiles": [
      "Ich",
      "verstehe",
      "die Frage",
      "nicht"
     ],
     "end": ".",
     "ok": [
      "Ich verstehe die Frage nicht"
     ]
    },
    {
     "tiles": [
      "Wir",
      "können",
      "heute",
      "nicht",
      "schwimmen"
     ],
     "end": ".",
     "ok": [
      "Wir können heute nicht schwimmen"
     ]
    },
    {
     "tiles": [
      "Der Bus",
      "fährt",
      "nicht",
      "zum Bahnhof"
     ],
     "end": ".",
     "ok": [
      "Der Bus fährt nicht zum Bahnhof"
     ]
    },
    {
     "tiles": [
      "Mira",
      "ruft",
      "ihren Vater",
      "nicht",
      "an"
     ],
     "end": ".",
     "ok": [
      "Mira ruft ihren Vater nicht an"
     ]
    },
    {
     "tiles": [
      "Das Hotel",
      "ist",
      "nicht",
      "billig"
     ],
     "end": ".",
     "ok": [
      "Das Hotel ist nicht billig"
     ]
    },
    {
     "tiles": [
      "Ich",
      "tanze",
      "nicht",
      "gern"
     ],
     "end": ".",
     "ok": [
      "Ich tanze nicht gern"
     ]
    },
    {
     "tiles": [
      "Paul",
      "besucht",
      "uns",
      "morgen",
      "nicht"
     ],
     "end": ".",
     "ok": [
      "Paul besucht uns morgen nicht"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Die richtige Form von kein",
   "instr": "Ergänze kein, keine oder keinen.",
   "source": {
    "chapter": 16,
    "exercise": "2"
   },
   "items": [
    "Brauchst du ein Messer? – Nein, ich brauche [[kein]] Messer.",
    "Hast du eine Mikrowelle? – Nein, ich habe [[keine]] Mikrowelle.",
    "Möchtest du eine Banane? – Nein, ich möchte [[keine]] Banane.",
    "(die Angst) Hast du Angst? – Nein, ich habe [[keine]] Angst.",
    "(Plural) Isst du Nudeln? – Nein, ich esse [[keine]] Nudeln.",
    "Möchtest du einen Apfelsaft? – Nein, ich möchte [[keinen]] Apfelsaft.",
    "(das Fieber) Hast du Fieber? – Nein, ich habe [[kein]] Fieber.",
    "Hast du morgen einen Termin? – Nein, ich habe morgen [[keinen]] Termin.",
    "Kaufst du ein Brot? – Nein, ich kaufe [[kein]] Brot.",
    "(der Schnupfen) Hast du Schnupfen? – Nein, ich habe [[keinen]] Schnupfen."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Antworten mit kein",
   "instr": "Antworte mit Nein und kein. Schreib das Nomen mit.",
   "source": {
    "chapter": 16,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Haben Sie ein Fahrrad?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe kein Fahrrad"
     ]
    },
    {
     "q": "Haben Sie Geschwister?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe keine Geschwister"
     ]
    },
    {
     "q": "Trinken Sie Milch?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich trinke keine Milch"
     ]
    },
    {
     "q": "Haben Sie einen Balkon?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe keinen Balkon"
     ]
    },
    {
     "q": "Essen Sie Käse?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich esse keinen Käse"
     ]
    },
    {
     "q": "Brauchen Sie eine Tüte?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich brauche keine Tüte"
     ]
    },
    {
     "q": "Möchten Sie einen Tee?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich möchte keinen Tee"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Sag das Gegenteil",
   "instr": "Das stimmt nicht! Schreib den Satz mit nicht oder kein.",
   "source": {
    "chapter": 16,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Ich komme aus Ghana.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich komme nicht aus Ghana"
     ]
    },
    {
     "q": "Ich bin 31 Jahre alt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin nicht 31 Jahre alt"
     ]
    },
    {
     "q": "Ich arbeite in Leipzig.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich arbeite nicht in Leipzig"
     ]
    },
    {
     "q": "Ich bin geschieden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin nicht geschieden"
     ]
    },
    {
     "q": "Ich habe Enkel.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe keine Enkel"
     ]
    },
    {
     "q": "Das ist mein Bruder.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist nicht mein Bruder"
     ]
    },
    {
     "q": "Ich habe einen Papagei.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe keinen Papagei"
     ]
    },
    {
     "q": "Ich habe ein Motorrad.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe kein Motorrad"
     ]
    },
    {
     "q": "Ich bin nervös.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin nicht nervös"
     ]
    },
    {
     "q": "Ich habe heute Zeit.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe heute keine Zeit"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Was passt zusammen?",
   "instr": "Wähle für jeden Satz den passenden Anfang und das passende Wort: nicht, kein, keine oder keinen.",
   "source": {
    "chapter": 16,
    "exercise": "5"
   },
   "items": [
    "((Das ist|Mein Opa hat|Leon kann|Wir fahren|Ich esse)) ((kein|keine|keinen|nicht)) Pferd, das ist ein Esel.",
    "((Mein Opa hat|Das ist|Leon kann|Wir fahren|Ich esse)) ((kein|keine|keinen|nicht)) Handy. Er schreibt lieber Briefe.",
    "((Leon kann|Das ist|Mein Opa hat|Wir fahren|Ich esse)) ((nicht|kein|keine|keinen)) schwimmen. Er hat Angst vor dem Wasser.",
    "((Wir fahren|Das ist|Mein Opa hat|Leon kann|Ich esse)) ((nicht|kein|keine|keinen)) nach Hamburg. Wir bleiben zu Hause.",
    "((Ich esse|Das ist|Mein Opa hat|Leon kann|Wir fahren)) ((kein|keine|keinen|nicht)) Fleisch. Ich bin Vegetarierin.",
    "((Mein Opa hat|Das ist|Leon kann|Wir fahren|Ich esse)) ((keine|kein|keinen|nicht)) Brille. Er sieht noch sehr gut.",
    "((Ich esse|Das ist|Mein Opa hat|Leon kann|Wir fahren)) ((keinen|kein|keine|nicht)) Fisch. Ich mag den Geruch nicht."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Ein Wochenende ohne Jonas",
   "instr": "Amara fragt, Jonas sagt immer Nein. Ergänze nicht oder kein in der richtigen Form.",
   "source": {
    "chapter": 16,
    "exercise": "6"
   },
   "items": [
    "Amara: Kommst du am Freitag mit ins Konzert? – Jonas: Tut mir leid, ich kann [[nicht]] mitkommen. Ich habe [[keine]] Karte.",
    "Jonas: Und ich habe im Moment auch [[kein]] Geld. – Amara: Schade! Gehen wir dann am Samstag zusammen joggen?",
    "Jonas: Das geht leider auch [[nicht]]. Am Samstag bin ich [[nicht]] in der Stadt. Ich fahre zu meiner Tante.",
    "Amara: Und dein Bruder? Kommt er vielleicht mit? – Jonas: Ich frage ihn [[nicht]]. Er hat [[keine]] Lust auf Musik.",
    "Amara: Am Sonntag koche ich Linsensuppe. Isst du mit? – Jonas: Ehrlich gesagt, Linsen schmecken mir [[nicht]]. Und ich esse zurzeit auch [[kein]] Brot.",
    "Amara: Hast du am Sonntagabend Zeit für einen Film? – Jonas: Ich sehe [[nicht]] gern Filme. Ich habe auch [[keinen]] Fernseher.",
    "Amara: Hm. Du hast wirklich [[keine]] Zeit für mich! Bist du [[nicht]] gern mit mir zusammen?",
    "Jonas: Doch! Ich bin auch [[nicht]] sauer auf dich. Aber ich arbeite zurzeit viel und habe [[keinen]] freien Tag.",
    "Amara: Du arbeitest am Wochenende? Das ist aber [[nicht]] gesund! – Jonas: Ich weiß. Aber ich habe zurzeit [[keine]] Wahl.",
    "Amara: Und nächste Woche? Wir machen ein Picknick im Park! – Jonas: Das ist [[keine]] schlechte Idee! Aber ich habe [[keine]] Decke.",
    "Amara: Das ist [[kein]] Problem, ich habe zwei. Und du musst [[nicht]] kochen – ich bringe Salat mit."
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Das stimmt nicht!",
   "instr": "Was sagst du? Verneine den Satz mit nicht oder kein.",
   "source": {
    "chapter": 16,
    "training": "Negation"
   },
   "items": [
    {
     "q": "Ich komme aus Peru.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich komme nicht aus Peru"
     ]
    },
    {
     "q": "Ich habe ein Boot.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe kein Boot"
     ]
    },
    {
     "q": "Ich bin 40 Jahre alt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin nicht 40 Jahre alt"
     ]
    },
    {
     "q": "Ich lebe in Zürich.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich lebe nicht in Zürich"
     ]
    },
    {
     "q": "Ich bin ledig.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin nicht ledig"
     ]
    },
    {
     "q": "Ich habe Cousinen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe keine Cousinen"
     ]
    },
    {
     "q": "Das ist mein Auto.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist nicht mein Auto"
     ]
    },
    {
     "q": "Ich habe eine Gitarre.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe keine Gitarre"
     ]
    },
    {
     "q": "Ich arbeite als Koch.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich arbeite nicht als Koch"
     ]
    },
    {
     "q": "Ich habe einen Bart.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe keinen Bart"
     ]
    },
    {
     "q": "Ich bin krank.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin nicht krank"
     ]
    },
    {
     "q": "Das sind meine Schuhe.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das sind nicht meine Schuhe"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Nein, das stimmt nicht!",
  "intro": "Jemand erzählt etwas Falsches über dich. Verneine den Satz laut – mit nicht oder kein.",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-square",
      "Du kommst aus Kanada."
     ]
    ],
    "say": "Ich komme {e:nicht} aus Kanada."
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Du hast einen Hund."
     ]
    ],
    "say": "Ich habe {e:keinen} Hund."
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Du bist 19 Jahre alt."
     ]
    ],
    "say": "Ich bin {e:nicht} 19 Jahre alt."
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Du wohnst in Kassel."
     ]
    ],
    "say": "Ich wohne {e:nicht} in Kassel."
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Du bist verheiratet."
     ]
    ],
    "say": "Ich bin {e:nicht} verheiratet."
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Du hast Kinder."
     ]
    ],
    "say": "Ich habe {e:keine} Kinder."
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Das ist deine Tasche."
     ]
    ],
    "say": "Das ist {e:nicht} meine Tasche."
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Du hast eine Schwester."
     ]
    ],
    "say": "Ich habe {e:keine} Schwester."
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Du arbeitest als Ärztin."
     ]
    ],
    "say": "Ich arbeite {e:nicht} als Ärztin."
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Du hast ein Klavier."
     ]
    ],
    "say": "Ich habe {e:kein} Klavier."
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Du bist traurig."
     ]
    ],
    "say": "Ich bin {e:nicht} traurig."
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Du trinkst Kaffee."
     ]
    ],
    "say": "Ich trinke {e:keinen} Kaffee."
   }
  ]
 },
 "source": {
  "chapter": 16,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room() + K.shadow(200) + K.shadow(390) +
    K.person({ x: 200, shirt: 'var(--die)', skin: 3, hair: 'long', hc: 'var(--hair2)', armR: 'front', face: 'o', extra: K.cup(51, -84) }) +
    K.person({ x: 390, shirt: 'var(--akk)', skin: 1, hair: 'short', armL: 'hip', armR: 'chest', face: 'open' }) +
    K.bubble(170, 76, 'Das ist *kein* Tee!', { tail: 'c' }) + K.bubble(206, 124, 'Und er ist *nicht* heiß!', { tail: 'l' }) + K.bubble(404, 110, 'Oh nein – Kaffee!', { tail: 'c' }),
    'Eine Frau trinkt aus einer Tasse: Das ist kein Tee! Und er ist nicht heiß! Ein Mann sagt: Oh nein – Kaffee!') }));
