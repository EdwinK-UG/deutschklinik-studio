/* Kapitel 24 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 24,
 "level": "A2",
 "group": "Dativ und Akkusativ im Satz",
 "title": "Fragen nach Menschen und Dingen: wer, wen, wem, was",
 "kicker": "Wer? Wen? Wem? Was?",
 "intro": "Mit wer, wen und wem fragst du nach Personen, mit was nach Sachen. Das Fragewort zeigt den Fall: Nominativ, Akkusativ oder Dativ. Mit Präposition heißt es zum Beispiel mit wem oder für wen.",
 "hero": "{d:Wem} schenkst {n:du} {a:das Buch}? – {d:Meiner Schwester}.",
 "lemmas": {
  "Wem": "wer",
  "wem": "wer",
  "Wen": "wer",
  "wen": "wer",
  "Wer": "wer",
  "schenkst": "schenken",
  "gehört": "gehören",
  "triffst": "treffen",
  "hilfst": "helfen"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Welches Fragewort?",
   "head": [
    "Fall",
    "Frage nach Personen",
    "Frage nach Sachen"
   ],
   "rows": [
    [
     "Nominativ (Subjekt)",
     "{n:Wer?}",
     "{n:Was?}"
    ],
    [
     "Akkusativ (Objekt)",
     "{a:Wen?}",
     "{a:Was?}"
    ],
    [
     "Dativ",
     "{d:Wem?}",
     "–"
    ]
   ],
   "foot": "Im Dativ fragst du nur nach Personen: Der Dativ ohne Präposition ist ein Mensch oder ein Tier. Bei Sachen sind Nominativ und Akkusativ gleich: <b>was</b>."
  },
  {
   "type": "cards",
   "title": "Fragen und Antworten",
   "min": "13rem",
   "items": [
    {
     "t": "Wer?",
     "k": "n",
     "icon": "user-round",
     "s": "Person im Nominativ",
     "ex": "{n:Wer} hat angerufen? – {n:Deine Tante}."
    },
    {
     "t": "Wen?",
     "k": "ac",
     "icon": "target",
     "s": "Person im Akkusativ",
     "ex": "{a:Wen} besuchst du? – {a:Meinen Onkel}."
    },
    {
     "t": "Wem?",
     "k": "d",
     "icon": "hand-heart",
     "s": "Person im Dativ",
     "ex": "{d:Wem} hilfst du? – {d:Meiner Nachbarin}."
    },
    {
     "t": "Was?",
     "k": "b",
     "icon": "package",
     "s": "Sache im Nominativ oder Akkusativ",
     "ex": "{n:Was} liegt da? – {n:Ein Brief}. {a:Was} liest du? – {a:Einen Krimi}."
    }
   ]
  },
  {
   "type": "slots",
   "title": "Das Fragewort steht auf Position 1",
   "rows": [
    [
     [
      "Wem",
      "d",
      "Position 1"
     ],
     [
      "leihst",
      "v",
      "Position 2"
     ],
     [
      "du",
      "n",
      "Subjekt"
     ],
     [
      "dein Fahrrad",
      "a",
      "Akkusativ"
     ]
    ],
    [
     [
      "Für wen",
      "a",
      "Position 1"
     ],
     [
      "kochst",
      "v",
      "Position 2"
     ],
     [
      "du",
      "n",
      "Subjekt"
     ],
     [
      "heute",
      "x",
      ""
     ]
    ]
   ],
   "note": "Das Fragewort (auch mit Präposition) steht vorne, das Verb auf Position 2. Fragst du mit <b>wer</b>, ist das Fragewort selbst das Subjekt: Wer {v:kommt} mit? – Das Verb steht dann in der 3. Person Singular."
  },
  {
   "type": "grid",
   "title": "Gleiche Endungen wie Artikel und Pronomen",
   "head": [
    "Fragewort",
    "Artikel",
    "Pronomen"
   ],
   "rows": [
    [
     "we{e:r}",
     "de{e:r}",
     "e{e:r}"
    ],
    [
     "we{e:n}",
     "de{e:n}",
     "ih{e:n}"
    ],
    [
     "wa{e:s}",
     "da{e:s}",
     "e{e:s}"
    ],
    [
     "we{e:m}",
     "de{e:m}",
     "ih{e:m}"
    ]
   ],
   "foot": "Hörst du in der Antwort <b>-n</b> (den, ihn), fragst du mit <b>wen</b>. Hörst du <b>-m</b> (dem, ihm), fragst du mit <b>wem</b>."
  },
  {
   "type": "merk",
   "text": "we{e:r} – de{e:r} – e{e:r} · we{e:n} – de{e:n} – ih{e:n} · we{e:m} – de{e:m} – ih{e:m} · wa{e:s} – da{e:s} – e{e:s}"
  },
  {
   "type": "cards",
   "title": "Präposition + Fragewort (Personen)",
   "min": "15rem",
   "items": [
    {
     "t": "Dativ-Präposition + wem",
     "k": "d",
     "s": "mit, bei, von, zu, aus, nach, seit",
     "ex": "{d:Mit wem} gehst du heute schwimmen? {d:Bei wem} schläfst du heute? {d:Von wem} ist der Brief? {d:Zu wem} fährst du?"
    },
    {
     "t": "Akkusativ-Präposition + wen",
     "k": "ac",
     "s": "für, ohne, gegen, durch, um",
     "ex": "{a:Für wen} sind die Blumen? {a:Ohne wen} fährst du nie weg? {a:Gegen wen} spielt ihr?"
    }
   ],
   "foot": "Die Präposition bestimmt den Fall – genau wie in der Antwort: Mit wem? – Mit meinem Bruder. Für wen? – Für meinen Bruder."
  },
  {
   "type": "note",
   "title": "Tiere sind wie Personen",
   "text": "Auch nach Tieren fragst du mit wer, wen, wem: {n:Wer} bellt da? – {n:Der Hund} von nebenan. {d:Wem} gibst du das Futter? – {d:Der Katze}."
  },
  {
   "type": "note",
   "title": "Und Sachen mit Präposition?",
   "text": "Bei Sachen sagt man nicht „mit was“, sondern womit, wofür, worüber … Das lernst du in Kapitel 58."
  }
 ],
 "examples": [
  "{n:Wer} wohnt in der Wohnung neben dir?",
  "{a:Wen} hast du auf der Party getroffen?",
  "{d:Wem} gehört der rote Schal?",
  "{a:Was} machst du am Wochenende?",
  "{d:Mit wem} fährst du in den Urlaub?",
  "{a:Für wen} ist das Geschenk?",
  "{d:Bei wem} wohnst du in Berlin?"
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "match",
   "title": "Frage und Antwort",
   "instr": "Welche Antwort passt? Achte auf die Form von „mein Cousin“.",
   "source": {
    "chapter": 24,
    "exercise": "1"
   },
   "items": [
    {
     "l": "Wer hat dich gestern angerufen?",
     "r": "Mein Cousin."
    },
    {
     "l": "Wen hast du zur Hochzeit eingeladen?",
     "r": "Meinen Cousin."
    },
    {
     "l": "Wem hast du beim Umzug geholfen?",
     "r": "Meinem Cousin."
    },
    {
     "l": "Mit wem warst du im Stadion?",
     "r": "Mit meinem Cousin."
    },
    {
     "l": "Für wen ist die Torte?",
     "r": "Für meinen Cousin."
    },
    {
     "l": "Bei wem übernachtest du?",
     "r": "Bei meinem Cousin."
    }
   ]
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "wer, was, wen oder wem?",
   "instr": "Ergänze das Fragewort: wer, was, wen oder wem.",
   "source": {
    "chapter": 24,
    "exercise": "2"
   },
   "items": [
    "[[Was]] trinkst du am Morgen?",
    "[[Wem]] schreibst du eine Postkarte?",
    "[[Wen]] rufst du am Sonntag an?",
    "[[Wer]] fährt dich zum Bahnhof?",
    "[[Was]] steht da oben im Regal?",
    "[[Wem]] gehört das grüne Fahrrad?",
    "[[Wen]] besuchst du im Krankenhaus?",
    "[[Was]] liest du gerade?",
    "[[Wer]] hat das Licht in der Küche angelassen?",
    "[[Wem]] dankst du für die Hilfe?",
    "[[Wen]] lädst du zu deiner Party ein?",
    "[[Was]] gefällt dir an Berlin?"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Frag nach dem markierten Teil",
   "instr": "Schreib die W-Frage nach dem markierten Satzteil. Steht im Satz ich, fragst du mit du (mein → dein).",
   "source": {
    "chapter": 24,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Ich bringe [meinem Opa] eine Zeitung.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wem bringst du eine Zeitung"
     ]
    },
    {
     "q": "Ich bringe meinem Opa [eine Zeitung].",
     "pre": "",
     "end": "?",
     "ok": [
      "Was bringst du deinem Opa"
     ]
    },
    {
     "q": "Ich treffe heute [die Trainerin].",
     "pre": "",
     "end": "?",
     "ok": [
      "Wen triffst du heute",
      "Wen triffst du"
     ]
    },
    {
     "q": "[Die Katze] schläft auf dem Sofa.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wer schläft auf dem Sofa"
     ]
    },
    {
     "q": "Lena isst gern [Spinat].",
     "pre": "",
     "end": "?",
     "ok": [
      "Was isst Lena gern",
      "Was isst Lena gerne"
     ]
    },
    {
     "q": "[Lena] isst gern Spinat.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wer isst gern Spinat",
      "Wer isst gerne Spinat"
     ]
    },
    {
     "q": "[Kato] ruft Amara an.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wer ruft Amara an"
     ]
    },
    {
     "q": "Kato ruft [Amara] an.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wen ruft Kato an"
     ]
    },
    {
     "q": "Die Pizza schmeckt [den Kindern].",
     "pre": "",
     "end": "?",
     "ok": [
      "Wem schmeckt die Pizza"
     ]
    },
    {
     "q": "[Die Pizza] schmeckt den Kindern.",
     "pre": "",
     "end": "?",
     "ok": [
      "Was schmeckt den Kindern"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Präposition + wen oder wem",
   "instr": "Ergänze wen oder wem. Die Präposition bestimmt den Fall.",
   "source": {
    "chapter": 24,
    "exercise": "4"
   },
   "items": [
    "Mit [[wem]] spielst du Tennis?",
    "Für [[wen]] backst du den Kuchen?",
    "Bei [[wem]] übernachtest du am Wochenende?",
    "Ohne [[wen]] fährst du nie in den Urlaub?",
    "Von [[wem]] ist der Brief?",
    "Zu [[wem]] gehst du nach der Schule?",
    "Gegen [[wen]] spielt eure Mannschaft am Samstag?",
    "Mit [[wem]] telefonierst du so lange?",
    "Für [[wen]] sind die Blumen?",
    "Von [[wem]] hast du das Fahrrad gekauft?",
    "Bei [[wem]] lernst du Gitarre?",
    "Durch [[wen]] hast du den Job gefunden?"
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "match",
   "title": "Was passt zusammen?",
   "instr": "Welche Antwort passt zu welcher Frage?",
   "source": {
    "chapter": 24,
    "exercise": "5"
   },
   "items": [
    {
     "l": "Wem gehört der Schlüssel?",
     "r": "Meiner Mitbewohnerin. Sie sucht ihn schon den ganzen Tag."
    },
    {
     "l": "Wen hast du im Supermarkt getroffen?",
     "r": "Unseren alten Mathelehrer!"
    },
    {
     "l": "Mit wem gehst du heute schwimmen?",
     "r": "Mit niemandem, die anderen haben keine Zeit."
    },
    {
     "l": "Von wem ist das Paket?",
     "r": "Von meiner Tante aus Kanada."
    },
    {
     "l": "Bei wem übernachtest du in München?",
     "r": "Bei einem Freund aus der Schule."
    },
    {
     "l": "Wer hat dir den Tipp gegeben?",
     "r": "Ein Kollege aus meiner Abteilung."
    },
    {
     "l": "Was hat dir der Arzt gesagt?",
     "r": "Ich soll eine Woche im Bett bleiben."
    },
    {
     "l": "Für wen kaufst du die Blumen?",
     "r": "Für meine Oma, sie hat heute Geburtstag."
    }
   ]
  },
  {
   "id": "u8",
   "type": "fill",
   "title": "Wie bitte?",
   "instr": "Du hast den Namen nicht verstanden. Frag nach: Ergänze das Fragewort für Personen – mit Präposition, wenn nötig.",
   "source": {
    "chapter": 24,
    "exercise": "6"
   },
   "items": [
    "Ich besuche (…). – Wie bitte? [[Wen]] besuchst du?",
    "Er wohnt bei (…). – Wie bitte? [[Bei wem]] wohnt er?",
    "Wir sammeln Geld für (…). – Wie bitte? [[Für wen]] sammelt ihr Geld?",
    "Ich leihe (…) mein Auto. – Wie bitte? [[Wem]] leihst du dein Auto?",
    "(…) hat den ganzen Kuchen gegessen. – Wie bitte? [[Wer]] hat den ganzen Kuchen gegessen?",
    "Morgen rufe ich (…) an. – Wie bitte? [[Wen]] rufst du morgen an?",
    "Sie hat einen Brief von (…) bekommen. – Wie bitte? [[Von wem]] hat sie einen Brief bekommen?"
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Welches Fragewort?",
   "instr": "Wähle das richtige Fragewort.",
   "source": {
    "chapter": 24,
    "exercise": "4"
   },
   "items": [
    "((Wem|Wen|Wer)) gratulierst du zum Geburtstag?",
    "((Wen|Wem|Wer)) fragst du, wenn du nicht weiterweißt?",
    "((Wer|Wen|Wem)) kocht heute bei euch?",
    "Mit ((wem|wen|wer)) fährst du nach Hamburg?",
    "Für ((wen|wem|wer)) ist die Karte?",
    "((Was|Wen|Wem)) hast du zum Frühstück gegessen?",
    "((Wem|Wen|Was)) passt der Termin am Montag nicht?",
    "((Wen|Wem|Was)) hast du am Bahnhof abgeholt?",
    "Zu ((wem|wen|was)) gehst du heute Abend?",
    "((Was|Wer|Wem)) ist in dem Karton?"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "cases",
   "title": "Welcher Fall?",
   "instr": "Tippe auf jedes markierte Wort, bis der richtige Fall erscheint. Frage und Antwort haben den gleichen Fall.",
   "source": {
    "chapter": 24,
    "exercise": "3"
   },
   "items": [
    "{d:Wem} hilfst {n:du}? – {d:Meiner Oma}.",
    "{a:Wen} siehst {n:du}? – {a:Den Briefträger}.",
    "{n:Wer} singt da? – {n:Meine Schwester}.",
    "{a:Was} kaufst {n:du}? – {a:Einen Rucksack}.",
    "Mit {d:wem} tanzt {n:Lena}? – Mit {d:ihrem Freund}.",
    "Für {a:wen} ist {n:der Tee}? – Für {a:den Gast}.",
    "{d:Wem} gefällt {n:das Lied}? – {d:Den Kindern}.",
    "{n:Was} liegt da? – {n:Dein Handy}."
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Wie bitte, wen …?",
   "instr": "Du hast den Namen nicht verstanden. Frag mit dem Fragewort für Personen nach: Wie bitte, wen/wem … du?",
   "source": {
    "chapter": 24,
    "training": "Frage nach Personen"
   },
   "items": [
    {
     "q": "Ich vermisse (Ayla).",
     "pre": "Wie bitte,",
     "end": "?",
     "ok": [
      "wen vermisst du"
     ]
    },
    {
     "q": "Ich spiele mit (Tomás).",
     "pre": "Wie bitte,",
     "end": "?",
     "ok": [
      "mit wem spielst du"
     ]
    },
    {
     "q": "Ich fahre zu (Grace).",
     "pre": "Wie bitte,",
     "end": "?",
     "ok": [
      "zu wem fährst du"
     ]
    },
    {
     "q": "Ich besuche (Ruben).",
     "pre": "Wie bitte,",
     "end": "?",
     "ok": [
      "wen besuchst du"
     ]
    },
    {
     "q": "Ich habe die Blumen von (Yuki).",
     "pre": "Wie bitte,",
     "end": "?",
     "ok": [
      "von wem hast du die Blumen"
     ]
    },
    {
     "q": "Ich backe den Kuchen für (Papa).",
     "pre": "Wie bitte,",
     "end": "?",
     "ok": [
      "für wen backst du den Kuchen"
     ]
    },
    {
     "q": "Ich gehe nicht ohne (Leon).",
     "pre": "Wie bitte,",
     "end": "?",
     "ok": [
      "ohne wen gehst du nicht"
     ]
    },
    {
     "q": "Ich frage (Herrn Wolf).",
     "pre": "Wie bitte,",
     "end": "?",
     "ok": [
      "wen fragst du"
     ]
    },
    {
     "q": "Ich übernachte bei (Aylin).",
     "pre": "Wie bitte,",
     "end": "?",
     "ok": [
      "bei wem übernachtest du"
     ]
    },
    {
     "q": "Ich helfe (Mehmet).",
     "pre": "Wie bitte,",
     "end": "?",
     "ok": [
      "wem hilfst du"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Wie bitte?",
  "intro": "Jemand sagt einen Satz, aber den Namen verstehst du nicht. Frag laut nach.",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich vermisse (Ayla)."
     ]
    ],
    "say": "Wie bitte, wen vermisst du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich spiele mit (Tomás)."
     ]
    ],
    "say": "Wie bitte, mit wem spielst du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich fahre zu (Grace)."
     ]
    ],
    "say": "Wie bitte, zu wem fährst du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich besuche (Ruben)."
     ]
    ],
    "say": "Wie bitte, wen besuchst du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich habe die Blumen von (Yuki)."
     ]
    ],
    "say": "Wie bitte, von wem hast du die Blumen?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich backe den Kuchen für (Papa)."
     ]
    ],
    "say": "Wie bitte, für wen backst du den Kuchen?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich gehe nicht ohne (Leon)."
     ]
    ],
    "say": "Wie bitte, ohne wen gehst du nicht?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich frage (Herrn Wolf)."
     ]
    ],
    "say": "Wie bitte, wen fragst du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich übernachte bei (Aylin)."
     ]
    ],
    "say": "Wie bitte, bei wem übernachtest du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich helfe (Mehmet)."
     ]
    ],
    "say": "Wie bitte, wem hilfst du?"
   }
  ]
 },
 "source": {
  "chapter": 24,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room() + K.shadow(160) + K.shadow(380) +
    K.person({ x: 160, shirt: 'var(--nom)', skin: 3, hair: 'curly', hc: 'var(--hair2)', armR: 'out' }) + K.gift(232, 238, 'var(--akk)', 44) +
    K.person({ x: 380, shirt: 'var(--dat)', skin: 1, hair: 'long', hc: 'var(--hair2)', armL: 'up', armR: 'up', face: 'open' }) +
    K.tag(160, 116, 'Wer?', 'nom') + K.tag(232, 150, 'Was?', 'akk') + K.tag(380, 96, 'Wem?', 'dat') +
    K.bubble(440, 62, 'Für *mich*?', { tail: 'l' }),
    'Ein Mann schenkt einer Frau ein Geschenk. Über ihnen: Wer? Was? Wem? Die Frau fragt: Für mich?') }));
