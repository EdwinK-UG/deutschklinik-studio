/* Kapitel 29 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 29,
 "level": "A2",
 "group": "Perfekt und Präteritum",
 "title": "Modalverben in der Vergangenheit",
 "kicker": "Wir durften nicht – er wollte nicht.",
 "intro": "Wenn du über früher sprichst, benutzt du die Modalverben fast immer im <b>Präteritum</b>: ich <b>konnte</b>, ich <b>musste</b>, ich <b>durfte</b>, ich <b>wollte</b>, ich <b>sollte</b>. Die Formen sind regelmäßig: Stamm ohne Umlaut + <b>-te</b> + Endung.",
 "hero": "Gestern {v:musste} ich lange {t:arbeiten}.",
 "lemmas": {
  "musste": "müssen",
  "musstest": "müssen",
  "mussten": "müssen",
  "musstet": "müssen",
  "konnte": "können",
  "konntest": "können",
  "konnten": "können",
  "konntet": "können",
  "durfte": "dürfen",
  "durftest": "dürfen",
  "durften": "dürfen",
  "durftet": "dürfen",
  "wollte": "wollen",
  "wolltest": "wollen",
  "wollten": "wollen",
  "wolltet": "wollen",
  "sollte": "sollen",
  "solltest": "sollen",
  "sollten": "sollen",
  "solltet": "sollen",
  "Konntest": "können",
  "Durftest": "dürfen",
  "Mussten": "müssen",
  "Konntet": "können",
  "war": "sein",
  "hatte": "haben",
  "möchte": "möchten"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Amara mit 18 – und heute mit 40",
   "head": [
    "",
    "Früher: Präteritum",
    "Heute: Präsens"
   ],
   "rows": [
    [
     "sein · haben",
     "Ich {e:war} Schülerin und {e:hatte} kein Geld.",
     "Ich {e:bin} Ingenieurin und {e:habe} zwei Kinder."
    ],
    [
     "müssen",
     "Ich {v:musste} nie früh {t:aufstehen}.",
     "Ich {v:muss} jeden Tag um sechs {t:aufstehen}."
    ],
    [
     "können",
     "Ich {v:konnte} jedes Wochenende {t:tanzen gehen}.",
     "Ich {v:kann} nur selten {t:ausgehen}."
    ],
    [
     "dürfen",
     "Ich {v:durfte} nicht allein {t:verreisen}.",
     "Ich {v:darf} {t:machen}, was ich will."
    ],
    [
     "wollen",
     "Ich {v:wollte} Sängerin {t:werden}.",
     "Ich {v:will} meine Arbeit gut {t:machen}."
    ],
    [
     "möchten",
     "Ich {v:wollte} keinen Hund {t:haben}.",
     "Ich {v:möchte} jetzt gern einen Hund {t:haben}."
    ],
    [
     "sollen",
     "Ich {v:sollte} Medizin {t:studieren} (das wollten meine Eltern).",
     "Ich {v:soll} mehr {t:schlafen} (das sagt meine Ärztin)."
    ]
   ],
   "foot": "Zeitwörter für früher: gestern, früher, damals, 2010, mit 18 Jahren, als Kind. Zeitwörter für jetzt: heute, jetzt, mit 40 Jahren."
  },
  {
   "type": "grid",
   "title": "Die Formen im Präteritum",
   "head": [
    "",
    "können",
    "müssen",
    "dürfen",
    "wollen",
    "sollen",
    "Endung"
   ],
   "rows": [
    [
     "ich",
     "konn{e:te}",
     "muss{e:te}",
     "durf{e:te}",
     "woll{e:te}",
     "soll{e:te}",
     "-te"
    ],
    [
     "du",
     "konn{e:test}",
     "muss{e:test}",
     "durf{e:test}",
     "woll{e:test}",
     "soll{e:test}",
     "-test"
    ],
    [
     "er · sie · es · man",
     "konn{e:te}",
     "muss{e:te}",
     "durf{e:te}",
     "woll{e:te}",
     "soll{e:te}",
     "-te"
    ],
    [
     "wir",
     "konn{e:ten}",
     "muss{e:ten}",
     "durf{e:ten}",
     "woll{e:ten}",
     "soll{e:ten}",
     "-ten"
    ],
    [
     "ihr",
     "konn{e:tet}",
     "muss{e:tet}",
     "durf{e:tet}",
     "woll{e:tet}",
     "soll{e:tet}",
     "-tet"
    ],
    [
     "sie · Sie",
     "konn{e:ten}",
     "muss{e:ten}",
     "durf{e:ten}",
     "woll{e:ten}",
     "soll{e:ten}",
     "-ten"
    ]
   ],
   "hl": [
    0,
    2
   ]
  },
  {
   "type": "cards",
   "title": "Zwei Tricks für die Formen",
   "min": "15rem",
   "items": [
    {
     "t": "Kein Umlaut",
     "k": "ac",
     "icon": "eraser",
     "p": "Die Punkte auf ö und ü fallen weg: k<b>ö</b>nnen → k<b>o</b>nnte, m<b>ü</b>ssen → m<b>u</b>sste, d<b>ü</b>rfen → d<b>u</b>rfte.",
     "ex": "Als Kind {v:durfte} ich nie lange {t:fernsehen}."
    },
    {
     "t": "ich = er/sie/es",
     "k": "n",
     "icon": "equal",
     "p": "Die Formen für ich und er/sie/es sind gleich – beide enden auf -te.",
     "ex": "Ich {v:musste} warten. Er {v:musste} auch {t:warten}."
    }
   ]
  },
  {
   "type": "slots",
   "title": "Der Satzbau bleibt gleich",
   "rows": [
    [
     [
      "Gestern",
      "x",
      "Position 1"
     ],
     [
      "konnte",
      "v",
      "Position 2 · Modalverb"
     ],
     [
      "ich nicht",
      "x",
      "Mitte"
     ],
     [
      "kommen",
      "vt",
      "Ende · Infinitiv"
     ]
    ],
    [
     [
      "Warum",
      "q",
      "Position 1"
     ],
     [
      "musstet",
      "v",
      "Position 2"
     ],
     [
      "ihr so lange",
      "x",
      "Mitte"
     ],
     [
      "warten",
      "vt",
      "Ende · Infinitiv"
     ]
    ]
   ],
   "note": "Das Modalverb im Präteritum steht auf Position 2, der Infinitiv am Ende – genau wie im Präsens."
  },
  {
   "type": "note",
   "title": "möchten hat kein Präteritum",
   "text": "Für einen Wunsch in der Vergangenheit nimmst du wollen: Heute {v:möchte} ich ein Eis. Gestern {v:wollte} ich auch ein Eis. Die Form „möchtete“ gibt es nicht."
  },
  {
   "type": "merk",
   "text": "Heute {v:möchte} ich Tee – gestern {v:wollte} ich Kaffee."
  },
  {
   "type": "note",
   "title": "Präteritum statt Perfekt",
   "text": "Bei Modalverben sagt man auch beim Erzählen fast immer das Präteritum: Ich {v:musste} lange {t:arbeiten}. Mehr dazu, wann man Präteritum und wann Perfekt benutzt, in Kapitel 30."
  }
 ],
 "examples": [
  "Gestern {v:musste} ich lange {t:arbeiten}.",
  "Als Kind {v:konnte} Kato schon gut {t:schwimmen}.",
  "{v:Durftest} du früher allein in die Stadt {t:fahren}?",
  "Wir {v:wollten} ins Kino {t:gehen}, aber es war zu spät.",
  "Ihr {v:solltet} doch um acht {t:kommen}!",
  "Die Kinder {v:konnten} nicht {t:einschlafen}.",
  "Heute möchte ich Reis – gestern {v:wollte} ich Nudeln."
 ],
 "exercises": [
  {
   "id": "u2",
   "type": "fill",
   "title": "Das erste Jahr in Deutschland",
   "instr": "Jonas fragt Wanjiru: „Wie war dein erstes Jahr in Deutschland?“ Ergänze die Modalverben im Präteritum.",
   "source": {
    "chapter": 29,
    "exercise": "1"
   },
   "items": [
    "(können) Wanjiru: Ziemlich anstrengend. Ich [[konnte]] am Anfang kaum Deutsch",
    "(müssen) Wanjiru: und [[musste]] jeden Abend Vokabeln lernen.",
    "(dürfen) Jonas: [[Durftest]] du denn schon arbeiten?",
    "(dürfen) Wanjiru: Nein, ich [[durfte]] erst nach sechs Monaten arbeiten.",
    "(wollen) Wanjiru: Dabei [[wollte]] ich so gern Geld verdienen!",
    "(müssen) Jonas: Und deine Kinder? [[Mussten]] sie gleich in die Schule gehen?",
    "(müssen) Wanjiru: Ja, sie [[mussten]] sofort in eine Willkommensklasse.",
    "(können) Wanjiru: Meine Tochter [[konnte]] nach drei Monaten schon gut sprechen,",
    "(wollen) Wanjiru: aber mein Sohn [[wollte]] zuerst gar nichts sagen.",
    "(sollen) Wanjiru: Mein Mann [[sollte]] eigentlich einen Integrationskurs machen,",
    "(können) Wanjiru: aber er [[konnte]] keinen Platz finden.",
    "(müssen) Wanjiru: Also [[mussten]] wir zu Hause zusammen lernen.",
    "(wollen) Jonas: Bei uns war es ähnlich. Wir [[wollten]] eine Wohnung mieten,",
    "(können) Jonas: aber wir [[konnten]] keine finden.",
    "(müssen) Jonas: Wir [[mussten]] ein Jahr bei meinem Onkel wohnen.",
    "(können) Wanjiru: [[Konntet]] ihr dort gut schlafen?",
    "(sollen) Jonas: Nicht wirklich! Wir [[sollten]] immer leise sein,",
    "(dürfen) Jonas: und ich [[durfte]] abends keine Musik hören.",
    "(wollen) Wanjiru: Und was [[wolltest]] du damals werden?",
    "(wollen) Jonas: Ich [[wollte]] Koch werden. Und jetzt bin ich Koch!"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "order",
   "title": "Sätze bauen",
   "instr": "Bau Sätze im Präteritum: Modalverb auf Position 2, Infinitiv ans Ende.",
   "source": {
    "chapter": 29,
    "exercise": "1"
   },
   "items": [
    {
     "tiles": [
      "Als Kind",
      "ich",
      "konnte",
      "schwimmen",
      "nicht"
     ],
     "end": ".",
     "ok": [
      "Als Kind konnte ich nicht schwimmen"
     ]
    },
    {
     "tiles": [
      "Warum",
      "du",
      "gehen",
      "so früh",
      "musstest"
     ],
     "end": "?",
     "ok": [
      "Warum musstest du so früh gehen"
     ]
    },
    {
     "tiles": [
      "Wir",
      "wollten",
      "besuchen",
      "unsere Oma"
     ],
     "end": ".",
     "ok": [
      "Wir wollten unsere Oma besuchen"
     ]
    },
    {
     "tiles": [
      "Durftet",
      "ihr",
      "fernsehen",
      "abends"
     ],
     "end": "?",
     "ok": [
      "Durftet ihr abends fernsehen"
     ]
    },
    {
     "tiles": [
      "Gestern",
      "die Kinder",
      "durften",
      "bleiben",
      "lange",
      "wach"
     ],
     "end": ".",
     "ok": [
      "Gestern durften die Kinder lange wach bleiben"
     ]
    },
    {
     "tiles": [
      "Lena",
      "kommen",
      "sollte",
      "um acht"
     ],
     "end": ".",
     "ok": [
      "Lena sollte um acht kommen",
      "um acht sollte Lena kommen"
     ]
    },
    {
     "tiles": [
      "Ich",
      "konnte",
      "finden",
      "meinen Schlüssel",
      "nicht"
     ],
     "end": ".",
     "ok": [
      "Ich konnte meinen Schlüssel nicht finden"
     ]
    }
   ]
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Katos Führerschein",
   "instr": "Welches Modalverb passt? Schreib es in der richtigen Form im Präteritum.",
   "source": {
    "chapter": 29,
    "exercise": "2"
   },
   "flow": true,
   "items": [
    "(können/wollen) Mit 17 [[wollte]] Kato unbedingt den Führerschein machen,",
    "(dürfen/müssen) aber er [[durfte]] noch nicht: Das Mindestalter war 18.",
    "(müssen/können) Er [[musste]] also ein Jahr warten.",
    "(dürfen/sollen) Mit 18 [[durfte]] er endlich mit den Fahrstunden anfangen.",
    "(dürfen/können) Leider [[konnte]] er nicht viel bezahlen,",
    "(müssen/dürfen) deshalb [[musste]] er nebenbei in einem Café arbeiten.",
    "(sollen/dürfen) Sein Fahrlehrer war streng: Kato [[sollte]] immer pünktlich kommen,",
    "(dürfen/wollen) und er [[durfte]] beim Fahren nie aufs Handy schauen.",
    "(können/müssen) In der ersten Prüfung [[konnte]] er nicht richtig einparken – durchgefallen!",
    "(wollen/sollen) Er [[wollte]] schon aufgeben,",
    "(wollen/dürfen) aber seine Freunde [[wollten]] ihm helfen und haben mit ihm geübt.",
    "(können/sollen) Beim zweiten Mal [[konnte]] er perfekt einparken.",
    "(dürfen/müssen) Danach [[durfte]] er endlich allein fahren."
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Früher war es anders",
   "instr": "Schreib das Gegenteil im Präteritum. Benutze die Wörter in Klammern.",
   "source": {
    "chapter": 29,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Heute kann Amara gut Deutsch sprechen. (noch nicht)",
     "pre": "Vor zwei Jahren",
     "end": ".",
     "ok": [
      "konnte sie noch nicht gut Deutsch sprechen",
      "konnte Amara noch nicht gut Deutsch sprechen",
      "Vor zwei Jahren konnte sie noch nicht gut Deutsch sprechen",
      "Vor zwei Jahren konnte Amara noch nicht gut Deutsch sprechen"
     ]
    },
    {
     "q": "Jetzt muss Jonas nicht mehr früh aufstehen. (noch jeden Tag)",
     "pre": "Aber früher",
     "end": ".",
     "ok": [
      "musste er noch jeden Tag früh aufstehen",
      "musste Jonas noch jeden Tag früh aufstehen",
      "Aber früher musste er noch jeden Tag früh aufstehen",
      "Aber früher musste Jonas noch jeden Tag früh aufstehen"
     ]
    },
    {
     "q": "Seit Mai darf man im Park grillen. (nicht)",
     "pre": "Aber bis April",
     "end": ".",
     "ok": [
      "durfte man im Park nicht grillen",
      "durfte man nicht im Park grillen",
      "durfte man dort nicht grillen",
      "durfte man da nicht grillen",
      "Aber bis April durfte man im Park nicht grillen",
      "Aber bis April durfte man nicht im Park grillen",
      "Aber bis April durfte man dort nicht grillen",
      "Aber bis April durfte man da nicht grillen"
     ]
    },
    {
     "q": "Jetzt will mein Sohn jeden Tag Gemüse essen. (kein)",
     "pre": "Aber früher",
     "end": ".",
     "ok": [
      "wollte er kein Gemüse essen",
      "wollte mein Sohn kein Gemüse essen",
      "Aber früher wollte er kein Gemüse essen",
      "Aber früher wollte mein Sohn kein Gemüse essen"
     ]
    },
    {
     "q": "Heute möchte ich nicht mehr in der Stadt wohnen. (unbedingt)",
     "pre": "Aber früher",
     "end": ".",
     "ok": [
      "wollte ich unbedingt in der Stadt wohnen",
      "Aber früher wollte ich unbedingt in der Stadt wohnen"
     ]
    },
    {
     "q": "Jetzt, mit 16, darf Tim allein in den Urlaub fahren. (noch nicht)",
     "pre": "Aber mit 15",
     "end": ".",
     "ok": [
      "durfte er noch nicht allein in den Urlaub fahren",
      "durfte Tim noch nicht allein in den Urlaub fahren",
      "Aber mit 15 durfte er noch nicht allein in den Urlaub fahren",
      "Aber mit 15 durfte Tim noch nicht allein in den Urlaub fahren"
     ]
    },
    {
     "q": "Ihr könnt jetzt beide Auto fahren. (noch nicht)",
     "pre": "Aber vor einem Jahr",
     "end": ".",
     "ok": [
      "konntet ihr noch nicht Auto fahren",
      "konntet ihr beide noch nicht Auto fahren",
      "Aber vor einem Jahr konntet ihr noch nicht Auto fahren",
      "Aber vor einem Jahr konntet ihr beide noch nicht Auto fahren"
     ]
    },
    {
     "q": "Du willst jetzt jeden Tag joggen. (nie)",
     "pre": "Und früher",
     "end": ".",
     "ok": [
      "wolltest du nie joggen",
      "Und früher wolltest du nie joggen"
     ]
    },
    {
     "q": "Jetzt muss Herr Kaya im Büro eine Krawatte tragen. (keine)",
     "pre": "Aber in seiner alten Firma",
     "end": ".",
     "ok": [
      "musste er keine Krawatte tragen",
      "musste Herr Kaya keine Krawatte tragen",
      "Aber in seiner alten Firma musste er keine Krawatte tragen",
      "Aber in seiner alten Firma musste Herr Kaya keine Krawatte tragen",
      "musste er im Büro keine Krawatte tragen",
      "musste Herr Kaya im Büro keine Krawatte tragen",
      "Aber in seiner alten Firma musste er im Büro keine Krawatte tragen",
      "Aber in seiner alten Firma musste Herr Kaya im Büro keine Krawatte tragen"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Opa und das Smartphone",
   "instr": "Präsens oder Präteritum? Wähle die richtige Form.",
   "source": {
    "chapter": 29,
    "exercise": "4"
   },
   "items": [
    "Mein Opa ist 80 und ((kann|konnte)) seit Kurzem Videos verschicken.",
    "Vor einem Jahr ((konnte|kann)) er nicht einmal eine SMS schreiben.",
    "Damals ((wollte|will)) er auch gar kein Smartphone haben.",
    "Aber jetzt ((will|wollte)) er jeden Tag mit seinen Enkeln chatten.",
    "Letzten Winter ((musste|muss)) meine Schwester ihm alles dreimal erklären.",
    "Heute ((muss|musste)) sie ihm fast nichts mehr zeigen.",
    "Gestern ((wollte|möchte)) er ein Foto von seinem Garten posten, aber das Internet war kaputt.",
    "Morgen ((möchte|wollte)) er es noch einmal versuchen.",
    "Früher ((durfte|darf)) man in seinem Seniorenheim keine Handys benutzen.",
    "Heute ((dürfen|durften)) alle Bewohner das WLAN benutzen."
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Gestern nicht!",
   "instr": "Sag das Gegenteil für gestern: Beginne mit „Gestern“ und benutze das Präteritum mit „nicht“.",
   "source": {
    "chapter": 29,
    "training": "Präteritum: Modalverben"
   },
   "items": [
    {
     "q": "Heute muss Lena putzen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern musste Lena nicht putzen"
     ]
    },
    {
     "q": "Heute können wir draußen essen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern konnten wir nicht draußen essen"
     ]
    },
    {
     "q": "Heute darf man hier parken.",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern durfte man hier nicht parken",
      "Gestern durfte man nicht hier parken"
     ]
    },
    {
     "q": "Heute soll er im Bett bleiben.",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern sollte er nicht im Bett bleiben"
     ]
    },
    {
     "q": "Heute will ich früh schlafen gehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern wollte ich nicht früh schlafen gehen"
     ]
    },
    {
     "q": "Heute möchte sie ins Schwimmbad gehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern wollte sie nicht ins Schwimmbad gehen"
     ]
    },
    {
     "q": "Heute müsst ihr einkaufen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern musstet ihr nicht einkaufen"
     ]
    },
    {
     "q": "Heute möchten die Kinder Fußball spielen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern wollten die Kinder nicht Fußball spielen"
     ]
    },
    {
     "q": "Heute kannst du lange schlafen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern konntest du nicht lange schlafen"
     ]
    },
    {
     "q": "Heute darf Opa spazieren gehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern durfte Opa nicht spazieren gehen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Heute ja – gestern nicht",
  "intro": "Lies den Satz und sag das Gegenteil für gestern im Präteritum. Dann deck die Lösung auf.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "calendar",
      "Heute muss Lena putzen."
     ],
     [
      "e",
      "",
      "gestern · nicht"
     ]
    ],
    "say": "Gestern {v:musste} Lena nicht {t:putzen}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Heute können wir draußen essen."
     ],
     [
      "e",
      "",
      "gestern · nicht"
     ]
    ],
    "say": "Gestern {v:konnten} wir nicht draußen {t:essen}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Heute darf man hier parken."
     ],
     [
      "e",
      "",
      "gestern · nicht"
     ]
    ],
    "say": "Gestern {v:durfte} man hier nicht {t:parken}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Heute soll er im Bett bleiben."
     ],
     [
      "e",
      "",
      "gestern · nicht"
     ]
    ],
    "say": "Gestern {v:sollte} er nicht im Bett {t:bleiben}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Heute will ich früh schlafen gehen."
     ],
     [
      "e",
      "",
      "gestern · nicht"
     ]
    ],
    "say": "Gestern {v:wollte} ich nicht früh schlafen {t:gehen}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Heute möchte sie ins Schwimmbad gehen."
     ],
     [
      "e",
      "",
      "gestern · nicht"
     ]
    ],
    "say": "Gestern {v:wollte} sie nicht ins Schwimmbad {t:gehen}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Heute müsst ihr einkaufen."
     ],
     [
      "e",
      "",
      "gestern · nicht"
     ]
    ],
    "say": "Gestern {v:musstet} ihr nicht {t:einkaufen}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Heute möchten die Kinder Fußball spielen."
     ],
     [
      "e",
      "",
      "gestern · nicht"
     ]
    ],
    "say": "Gestern {v:wollten} die Kinder nicht Fußball {t:spielen}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Heute kannst du lange schlafen."
     ],
     [
      "e",
      "",
      "gestern · nicht"
     ]
    ],
    "say": "Gestern {v:konntest} du nicht lange {t:schlafen}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Heute darf Opa spazieren gehen."
     ],
     [
      "e",
      "",
      "gestern · nicht"
     ]
    ],
    "say": "Gestern {v:durfte} Opa nicht spazieren {t:gehen}."
   }
  ]
 },
 "source": {
  "chapter": 29,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(`<rect width="520" height="360" fill="var(--wall)"/><rect y="296" width="520" height="64" fill="var(--floor)"/><rect y="292" width="520" height="6" fill="var(--wood)" opacity=".55"/>
<rect x="370" y="52" width="114" height="120" rx="8" fill="var(--der)" stroke="var(--wood)" stroke-width="6"/><circle cx="446" cy="88" r="16" fill="var(--sun)"/><circle cx="454" cy="82" r="14" fill="var(--der)"/><g fill="var(--card)"><circle cx="398" cy="78" r="2"/><circle cx="420" cy="140" r="1.6"/><circle cx="470" cy="134" r="2"/></g><path d="M427 52V172M370 112H484" stroke="var(--wood)" stroke-width="4"/>
<circle cx="70" cy="200" r="30" fill="var(--card)" stroke="var(--ink)" stroke-width="4"/><path d="M70 200V180M70 200l16 9" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>` +
    K.shadow(240) + K.person({ x: 240, shirt: 'var(--der)', skin: 1, hair: 'short', glasses: true, armL: 'front', armR: 'hold', face: 'flat' }) +
    K.table(250, 236, 200) + `<rect x="232" y="196" width="68" height="40" rx="4" fill="var(--ink)"/><rect x="237" y="201" width="58" height="30" fill="var(--der)" opacity=".55"/><rect x="224" y="232" width="84" height="5" rx="2" fill="var(--metal)"/>` + K.cup(320, 236) +
    K.bubble(250, 92, 'Ich *musste* lange arbeiten …', { tail: 'c' }),
    'Spät am Abend: Ein müder Mann am Schreibtisch mit Laptop. Draußen ist es dunkel. Ich musste lange arbeiten.') }));
