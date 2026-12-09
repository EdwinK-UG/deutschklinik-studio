/* Kapitel 44 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 44,
 "level": "A1",
 "group": "Sätze verbinden",
 "title": "Konjunktionen auf Position 0: und, aber, oder, denn",
 "kicker": "Hauptsatz + und/aber/oder/denn + Hauptsatz",
 "intro": "Mit <b>und, aber, oder, denn</b> verbindest du zwei Hauptsätze. Das Wort steht auf <b>Position 0</b>: Es zählt nicht mit. Danach kommt ein ganz normaler Satz – das Verb steht auf Position 2.",
 "hero": "Ich bin müde, {e:aber} ich komme mit, {e:denn} die Party ist super!",
 "lemmas": {
  "und": "und",
  "aber": "aber",
  "oder": "oder",
  "denn": "denn"
 },
 "understand": [
  {
   "type": "slots",
   "title": "Position 0: zwischen zwei Hauptsätzen",
   "rows": [
    [
     [
      "Ich habe heute Spätdienst,",
      "x",
      "Hauptsatz"
     ],
     [
      "aber",
      "q",
      "Position 0"
     ],
     [
      "morgen",
      "x",
      "Position 1"
     ],
     [
      "habe",
      "v",
      "Position 2"
     ],
     [
      "ich frei.",
      "x",
      ""
     ]
    ],
    [
     [
      "Ich lerne heute Abend,",
      "x",
      "Hauptsatz"
     ],
     [
      "denn",
      "q",
      "Position 0"
     ],
     [
      "morgen",
      "x",
      "Position 1"
     ],
     [
      "schreiben",
      "v",
      "Position 2"
     ],
     [
      "wir einen Test.",
      "x",
      ""
     ]
    ],
    [
     [
      "Ich mache das Frühstück",
      "x",
      "Hauptsatz"
     ],
     [
      "und",
      "q",
      "Position 0"
     ],
     [
      "du",
      "n",
      "Position 1"
     ],
     [
      "kochst",
      "v",
      "Position 2"
     ],
     [
      "den Kaffee.",
      "x",
      ""
     ]
    ],
    [
     [
      "Fahren wir mit dem Bus",
      "x",
      "Hauptsatz"
     ],
     [
      "oder",
      "q",
      "Position 0"
     ],
     [
      "gehen",
      "v",
      "Verb vorn (Frage)"
     ],
     [
      "wir zu Fuß?",
      "x",
      ""
     ]
    ]
   ],
   "note": "Nach Position 0 beginnt ein neuer Hauptsatz mit der normalen Wortstellung: Im Aussagesatz steht das Verb auf Position 2, auf Position 1 steht das Subjekt oder eine andere Angabe (morgen). In einer Ja/Nein-Frage steht das Verb vorn."
  },
  {
   "type": "cards",
   "title": "Was bedeuten die vier Wörter?",
   "min": "12rem",
   "items": [
    {
     "t": "und",
     "k": "ok",
     "s": "Addition: plus, auch noch",
     "ex": "Kofi spielt Gitarre {e:und} seine Schwester singt."
    },
    {
     "t": "aber",
     "k": "b",
     "s": "Kontrast: Gegensatz",
     "ex": "Die Wohnung ist klein, {e:aber} sie hat einen Balkon."
    },
    {
     "t": "oder",
     "k": "ac",
     "s": "Alternative: das eine oder das andere",
     "ex": "Kochen wir heute {e:oder} bestellen wir eine Pizza?"
    },
    {
     "t": "denn",
     "k": "n",
     "s": "Grund: warum?",
     "ex": "Ich nehme den Bus, {e:denn} mein Fahrrad ist kaputt."
    }
   ]
  },
  {
   "type": "cards",
   "title": "Doppelte Teile weglassen",
   "min": "14rem",
   "items": [
    {
     "t": "Bei und, oder, aber",
     "k": "ok",
     "icon": "scissors",
     "p": "Was in beiden Sätzen gleich ist, kannst du im zweiten Satz weglassen.",
     "ex": "Ich kaufe Brot {e:und} (ich kaufe) Käse. → Ich kaufe Brot und Käse."
    },
    {
     "t": "Auch in Fragen",
     "k": "ac",
     "icon": "scissors",
     "p": "",
     "ex": "Trinkst du Tee {e:oder} (trinkst du) Kaffee? → Trinkst du Tee oder Kaffee?"
    },
    {
     "t": "Manchmal geht es nicht",
     "k": "f",
     "icon": "circle-slash",
     "p": "Ist das Subjekt anders und das Verb anders, bleibt alles stehen. Nach <b>denn</b> lässt du nichts weg.",
     "ex": "Ich koche {e:und} mein Mann wäscht ab. · Ich esse nichts, {e:denn} ich habe keinen Hunger."
    }
   ]
  },
  {
   "type": "note",
   "title": "Komma",
   "text": "Vor {e:aber} und {e:denn} steht immer ein Komma. Vor {e:und} und {e:oder} steht zwischen zwei Hauptsätzen meistens kein Komma (du darfst eins setzen)."
  },
  {
   "type": "merk",
   "text": "{e:und – aber – oder – denn}: vier Wörter, immer Position 0. Sie ändern die Wortstellung nicht."
  },
  {
   "type": "note",
   "title": "Extra: sondern",
   "text": "Nach einer Verneinung (nicht, kein) korrigierst du mit {e:sondern}: Ich trinke keinen Kaffee, {e:sondern} Tee. Auch sondern steht auf Position 0."
  }
 ],
 "examples": [
  "Ich lerne Deutsch {e:und} mein Bruder lernt Spanisch.",
  "Das Essen ist lecker, {e:aber} sehr scharf.",
  "Fahren wir mit dem Zug {e:oder} nehmen wir das Auto?",
  "Ich nehme einen Schirm mit, {e:denn} es regnet.",
  "Sie wohnt in Köln, {e:aber} sie arbeitet in Bonn.",
  "Wir kaufen Reis {e:und} Gemüse.",
  "Heute bleibe ich zu Hause, {e:denn} morgen habe ich eine Prüfung."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "choice",
   "title": "Sport und Freizeit",
   "instr": "Welches Wort passt? Wähle und, aber, oder oder denn.",
   "source": {
    "chapter": 44,
    "exercise": "1"
   },
   "items": [
    "Ich gehe jeden Tag joggen, ((denn|aber|und|oder)) ich will fit bleiben.",
    "Ich möchte früh ins Bett gehen, ((aber|denn|oder|und)) das Fußballspiel ist so spannend.",
    "Ich spiele gern Basketball ((und|oder|denn|aber)) ich schwimme auch gern.",
    "Am Wochenende fahre ich Rad ((oder|denn|aber|und)) ich gehe wandern – ich kann mich nie entscheiden.",
    "Ich trinke keinen Alkohol, ((aber|denn|und|oder)) ich trinke gern alkoholfreies Bier.",
    "Sport ist gesund ((und|aber|oder|denn)) außerdem macht er Spaß.",
    "Kommst du mit ins Schwimmbad ((oder|denn|aber|und)) bleibst du zu Hause?",
    "Ich bleibe heute zu Hause, ((denn|aber|oder|und)) mein Knie tut weh."
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "order",
   "title": "Ein Tag am See",
   "instr": "Bau den Satz. Der erste Teil steht schon da.",
   "source": {
    "chapter": 44,
    "exercise": "2"
   },
   "items": [
    {
     "tiles": [
      "Am Samstag fährt Ali an den See",
      "und",
      "er",
      "trifft",
      "dort",
      "seine Kollegen"
     ],
     "ok": [
      "Am Samstag fährt Ali an den See und er trifft dort seine Kollegen",
      "Am Samstag fährt Ali an den See und dort trifft er seine Kollegen",
      "Am Samstag fährt Ali an den See und er trifft seine Kollegen dort",
      "Am Samstag fährt Ali an den See und seine Kollegen trifft er dort"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Sie schwimmen zusammen im See",
      "oder",
      "sie",
      "spielen",
      "am Strand Volleyball"
     ],
     "ok": [
      "Sie schwimmen zusammen im See oder sie spielen am Strand Volleyball"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Am Vormittag ist das Wasser kalt,",
      "aber",
      "am Nachmittag",
      "es",
      "ist",
      "warm"
     ],
     "ok": [
      "Am Vormittag ist das Wasser kalt, aber am Nachmittag ist es warm",
      "Am Vormittag ist das Wasser kalt, aber es ist am Nachmittag warm",
      "Am Vormittag ist das Wasser kalt, aber warm ist es am Nachmittag"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Am Abend grillen sie nicht,",
      "denn",
      "zu stark",
      "ist",
      "der Wind"
     ],
     "ok": [
      "Am Abend grillen sie nicht, denn der Wind ist zu stark",
      "Am Abend grillen sie nicht, denn zu stark ist der Wind"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Der Kaffee im Café ist teuer,",
      "aber",
      "lecker",
      "der Kuchen",
      "schmeckt"
     ],
     "ok": [
      "Der Kaffee im Café ist teuer, aber der Kuchen schmeckt lecker",
      "Der Kaffee im Café ist teuer, aber lecker schmeckt der Kuchen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Um 22 Uhr fahren sie nach Hause,",
      "denn",
      "müde",
      "sie",
      "sind",
      "sehr"
     ],
     "ok": [
      "Um 22 Uhr fahren sie nach Hause, denn sie sind sehr müde",
      "Um 22 Uhr fahren sie nach Hause, denn sehr müde sind sie"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Städte in der Schweiz",
   "instr": "Ergänze: und · denn · aber · oder · und · denn.",
   "source": {
    "chapter": 44,
    "exercise": "3"
   },
   "items": [
    "Bern ist nicht so groß wie Zürich, [[aber]] in Bern sitzt die Regierung.",
    "In Zürich gibt es viele Banken [[und]] viele Versicherungen.",
    "Viele Menschen wohnen gern am Zürichsee [[und]] viele Touristen besuchen die Stadt.",
    "In Genf hört man viel Französisch, [[denn]] Genf liegt in der Westschweiz.",
    "In Luzern kannst du mit dem Schiff fahren [[oder]] du fährst auf den Pilatus.",
    "Ich wohne gern in Basel, [[denn]] die Stadt liegt direkt am Rhein."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Mit und verbinden",
   "instr": "Verbinde die Sätze mit und. Lass alles weg, was doppelt ist. (Manchmal kannst du nichts weglassen!)",
   "source": {
    "chapter": 44,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Ich höre gern Podcasts. Ich höre gern Hörbücher.",
     "pre": "Ich höre gern Podcasts",
     "end": ".",
     "ok": [
      "und Hörbücher"
     ]
    },
    {
     "q": "Sie kocht eine Suppe. Sie backt einen Kuchen.",
     "pre": "Sie kocht eine Suppe",
     "end": ".",
     "ok": [
      "und backt einen Kuchen"
     ]
    },
    {
     "q": "Wir fahren morgen nach Graz. Wir besuchen morgen unsere Tante.",
     "pre": "Wir fahren morgen nach Graz",
     "end": ".",
     "ok": [
      "und besuchen unsere Tante"
     ]
    },
    {
     "q": "Meine Mutter mag gern Reggae. Ich mag gern Hip-Hop.",
     "pre": "Meine Mutter mag gern Reggae",
     "end": ".",
     "ok": [
      "und ich Hip-Hop"
     ]
    },
    {
     "q": "Wir wollen am Wochenende Fahrrad fahren. Wir wollen am Wochenende grillen.",
     "pre": "Wir wollen am Wochenende Fahrrad fahren",
     "end": ".",
     "ok": [
      "und grillen"
     ]
    },
    {
     "q": "Ich koche heute. Mein Mann wäscht ab.",
     "pre": "Ich koche heute",
     "end": ".",
     "ok": [
      "und mein Mann wäscht ab"
     ]
    }
   ]
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Mit oder verbinden",
   "instr": "Verbinde die Fragen mit oder. Lass alles weg, was doppelt ist. (Manchmal kannst du nichts weglassen!)",
   "source": {
    "chapter": 44,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Fährst du am Montag nach Linz? Fährst du am Montag nach Salzburg?",
     "pre": "Fährst du am Montag nach Linz",
     "end": "?",
     "ok": [
      "oder nach Salzburg"
     ]
    },
    {
     "q": "Trinkt ihr gern Saft? Trinkt ihr lieber Wasser?",
     "pre": "Trinkt ihr gern Saft",
     "end": "?",
     "ok": [
      "oder lieber Wasser"
     ]
    },
    {
     "q": "Möchtest du einen Apfel? Möchtest du eine Birne?",
     "pre": "Möchtest du einen Apfel",
     "end": "?",
     "ok": [
      "oder eine Birne"
     ]
    },
    {
     "q": "Nimmst du den Tee mit Milch? Nimmst du den Tee ohne Milch?",
     "pre": "Nimmst du den Tee mit Milch",
     "end": "?",
     "ok": [
      "oder ohne",
      "oder ohne Milch"
     ]
    },
    {
     "q": "Sollen wir das Licht ausmachen? Ist es dir zu dunkel?",
     "pre": "Sollen wir das Licht ausmachen",
     "end": "?",
     "ok": [
      "oder ist es dir zu dunkel"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Im Elektromarkt",
   "instr": "Verbinde die zwei Sätze: Nimm aber, denn, oder oder und. Doppelte Teile darfst du weglassen.",
   "source": {
    "chapter": 44,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Ich fahre in den Elektromarkt. Ich brauche einen neuen Wasserkocher.",
     "pre": "Ich fahre in den Elektromarkt,",
     "end": ".",
     "ok": [
      "denn ich brauche einen neuen Wasserkocher"
     ]
    },
    {
     "q": "Ich möchte einen Wasserkocher kaufen. Ich möchte einen Toaster kaufen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich möchte einen Wasserkocher und einen Toaster kaufen",
      "Ich möchte einen Wasserkocher kaufen und einen Toaster kaufen",
      "Ich möchte einen Wasserkocher kaufen und ich möchte einen Toaster kaufen",
      "Ich möchte einen Wasserkocher kaufen und möchte einen Toaster kaufen",
      "Ich möchte einen Wasserkocher kaufen und einen Toaster"
     ]
    },
    {
     "q": "Der silberne Toaster ist sehr schön. Er ist zu teuer.",
     "pre": "Der silberne Toaster ist sehr schön,",
     "end": ".",
     "ok": [
      "aber er ist zu teuer",
      "aber zu teuer"
     ]
    },
    {
     "q": "Soll ich den weißen nehmen? Soll ich den schwarzen nehmen?",
     "pre": "",
     "end": "?",
     "ok": [
      "Soll ich den weißen oder den schwarzen nehmen",
      "Soll ich den weißen nehmen oder den schwarzen nehmen",
      "Soll ich den weißen nehmen oder soll ich den schwarzen nehmen",
      "Soll ich den weißen nehmen oder den schwarzen"
     ]
    },
    {
     "q": "Mir gefällt der weiße. Mir gefällt der schwarze.",
     "pre": "Mir gefällt der weiße",
     "end": ".",
     "ok": [
      "und der schwarze",
      "und mir gefällt der schwarze"
     ]
    },
    {
     "q": "Ich kann leider nur einen Toaster kaufen. Ich habe nicht genug Geld dabei.",
     "pre": "Ich kann leider nur einen Toaster kaufen,",
     "end": ".",
     "ok": [
      "denn ich habe nicht genug Geld dabei"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "choice",
   "title": "aber oder sondern?",
   "instr": "Wähle aber oder sondern.",
   "source": {
    "chapter": 44,
    "exercise": "extra"
   },
   "items": [
    "Das Hotel ist alt, ((aber|sondern)) sehr gemütlich.",
    "Ich fahre nicht mit dem Auto, ((sondern|aber)) mit dem Rad.",
    "Er ist nicht Koch, ((sondern|aber)) Kellner.",
    "Die Jacke ist billig, ((aber|sondern)) warm.",
    "Wir treffen uns nicht am Freitag, ((sondern|aber)) am Samstag.",
    "Ich kann nicht gut tanzen, ((aber|sondern)) ich tanze gern."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Verbinde!",
  "intro": "Verbinde die zwei Teile mit dem Wort in der Mitte.",
  "altLabel": "Kürzer",
  "items": [
   {
    "cue": [
     [
      "x",
      "moon",
      "müde sein"
     ],
     [
      "e",
      "",
      "aber"
     ],
     [
      "x",
      "music",
      "tanzen gehen"
     ]
    ],
    "say": "Ich bin müde, {e:aber} ich gehe tanzen."
   },
   {
    "cue": [
     [
      "x",
      "house",
      "zu Hause bleiben"
     ],
     [
      "e",
      "",
      "denn"
     ],
     [
      "x",
      "thermometer",
      "krank sein"
     ]
    ],
    "say": "Ich bleibe zu Hause, {e:denn} ich bin krank."
   },
   {
    "cue": [
     [
      "x",
      "coffee",
      "Tee trinken"
     ],
     [
      "e",
      "",
      "oder"
     ],
     [
      "x",
      "cup-soda",
      "Saft trinken"
     ]
    ],
    "say": "Trinkst du Tee {e:oder} trinkst du Saft?",
    "alt": "Trinkst du Tee {e:oder} Saft?"
   },
   {
    "cue": [
     [
      "x",
      "chef-hat",
      "ich koche"
     ],
     [
      "e",
      "",
      "und"
     ],
     [
      "x",
      "utensils",
      "du deckst den Tisch"
     ]
    ],
    "say": "Ich koche {e:und} du deckst den Tisch."
   },
   {
    "cue": [
     [
      "x",
      "shopping-basket",
      "Brot kaufen"
     ],
     [
      "e",
      "",
      "und"
     ],
     [
      "x",
      "shopping-basket",
      "Käse kaufen"
     ]
    ],
    "say": "Ich kaufe Brot {e:und} ich kaufe Käse.",
    "alt": "Ich kaufe Brot {e:und} Käse."
   },
   {
    "cue": [
     [
      "x",
      "house",
      "Wohnung · klein"
     ],
     [
      "e",
      "",
      "aber"
     ],
     [
      "x",
      "sun",
      "hell"
     ]
    ],
    "say": "Die Wohnung ist klein, {e:aber} sie ist hell.",
    "alt": "Die Wohnung ist klein, {e:aber} hell."
   },
   {
    "cue": [
     [
      "x",
      "bus",
      "mit dem Bus fahren"
     ],
     [
      "e",
      "",
      "oder"
     ],
     [
      "x",
      "footprints",
      "zu Fuß gehen"
     ]
    ],
    "say": "Fahren wir mit dem Bus {e:oder} gehen wir zu Fuß?"
   },
   {
    "cue": [
     [
      "x",
      "umbrella",
      "Schirm mitnehmen"
     ],
     [
      "e",
      "",
      "denn"
     ],
     [
      "x",
      "cloud-rain",
      "es regnet"
     ]
    ],
    "say": "Ich nehme einen Schirm mit, {e:denn} es regnet."
   }
  ]
 },
 "source": {
  "chapter": 44,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room() + `<g transform="translate(262 52)"><circle r="26" fill="var(--metal)"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${-22 + (i % 4) * 12}" y="${-20 + Math.floor(i / 4) * 12}" width="9" height="9" fill="var(--card)" opacity="${.4 + (i % 3) * .2}"/>`).join('')}<path d="M0 -26V-52" stroke="var(--ink)" stroke-width="2"/></g>` +
    K.notes(380, 150) + K.notes(110, 140) + K.shadow(170) + K.shadow(370) +
    K.person({ x: 170, shirt: 'var(--das)', skin: 4, hair: 'short', hc: 'var(--hair3)', armR: 'wave', face: 'open' }) +
    K.person({ x: 370, shirt: 'var(--dat)', skin: 1, hair: 'long', hc: 'var(--hair2)', armL: 'chest', face: 'smile' }) +
    K.bubble(170, 104, 'Kommst du mit tanzen?', { tail: 'c' }) + K.bubble(352, 116, 'Ich bin müde, *aber* ich komme!', { tail: 'r' }),
    'Eine Party: Er fragt: Kommst du mit tanzen? Sie sagt: Ich bin müde, aber ich komme!') }));
