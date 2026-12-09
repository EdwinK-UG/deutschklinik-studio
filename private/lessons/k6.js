/* Kapitel 6 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 6,
 "level": "A1",
 "group": "Können, müssen, dürfen: Modalverben",
 "title": "Modalverben: können, wollen, möchten",
 "kicker": "Was kannst du – und was willst du?",
 "intro": "<b>können</b> hat drei Bedeutungen: Man hat etwas gelernt, es ist möglich oder es ist erlaubt. <b>wollen</b> und <b>möchten</b> sagen beide, was man sich wünscht – <b>möchten</b> ist aber höflicher.",
 "hero": "Ich {v:kann} Gitarre {t:spielen} und ich {v:will} in einer Band {t:spielen}.",
 "lemmas": {
  "kann": "können",
  "Kannst": "können",
  "kannst": "können",
  "können": "können",
  "will": "wollen",
  "willst": "wollen",
  "wollen": "wollen",
  "möchte": [
   "möchten",
   "mögen"
  ],
  "Möchten": [
   "möchten",
   "mögen"
  ],
  "möchten": [
   "möchten",
   "mögen"
  ]
 },
 "understand": [
  {
   "type": "grid",
   "title": "können: drei Bedeutungen",
   "head": [
    "Bedeutung",
    "Frag dich",
    "Beispiel"
   ],
   "rows": [
    [
     "1 · Fähigkeit",
     "Habe ich das gelernt?",
     "Amara {v:kann} sehr gut {t:schwimmen}. · {v:Kannst} du Türkisch?"
    ],
    [
     "2 · Möglichkeit",
     "Gibt es die Chance? Passt es (Zeit, Geld, Ort)?",
     "Im Hotel {v:kann} man Fahrräder {t:leihen}. · Heute {v:kann} ich nicht, ich habe keine Zeit."
    ],
    [
     "3 · Erlaubnis",
     "Ist es erlaubt, nicht verboten?",
     "Am Sonntag {v:kann} man hier kostenlos {t:parken}. (= man {v:darf} hier parken)"
    ]
   ],
   "foot": "Bedeutung 3 ist dasselbe wie <b>dürfen</b>: „Am Sonntag kann man hier parken“ = „… darf man hier parken“. Mehr zu dürfen in Kapitel 7. Auch mit <b>nicht</b> bleibt die Bedeutung: Ich kann nicht schwimmen (nicht gelernt) · Heute kann ich nicht (keine Zeit) · Hier kann man nicht rauchen (verboten)."
  },
  {
   "type": "cards",
   "title": "wollen und möchten: zwei Arten, einen Wunsch zu sagen",
   "min": "15rem",
   "items": [
    {
     "t": "wollen",
     "k": "d",
     "icon": "target",
     "s": "Wunsch · Plan – direkt",
     "p": "Man sagt klar und direkt, was man will oder was man vorhat. Gut für Pläne und für Sätze über andere Personen.",
     "ex": "Nächstes Jahr {v:will} ich den Führerschein {t:machen}. · Mein Sohn {v:will} Pilot {t:werden}."
    },
    {
     "t": "„möchten“",
     "k": "a",
     "icon": "heart",
     "s": "Wunsch – höflich",
     "p": "Man sagt den Wunsch freundlich. „möchten“ passt <b>immer</b>: im Café, im Geschäft, im Büro, bei fremden Personen.",
     "ex": "Ich {v:möchte} eine Apfelschorle, bitte. · {v:Möchten} Sie {t:bestellen}?"
    }
   ],
   "foot": "„möchten“ steht oft in Anführungszeichen, weil es eigentlich eine Form von <b>mögen</b> ist und kein normaler Infinitiv. Es hat auch kein eigenes Präteritum: In der Vergangenheit sagt man <b>wollte</b> (Gestern wollte ich ins Kino gehen)."
  },
  {
   "type": "note",
   "title": "Achtung: wollen kann unhöflich klingen",
   "text": "Willst du etwas direkt von einer Person haben – vom Kellner, von der Verkäuferin, von einer Kollegin –, dann sag {v:möchte}. „Ich will die Rechnung!“ klingt wie ein Befehl. Besser: „Ich {v:möchte} bitte {t:zahlen}.“"
  },
  {
   "type": "grid",
   "title": "Wann passt wollen, wann nur möchten?",
   "head": [
    "Situation",
    "wollen",
    "„möchten“"
   ],
   "rows": [
    [
     "Plan, Ziel",
     "Im Sommer {v:will} ich Portugiesisch {t:lernen}. ✓",
     "Im Sommer {v:möchte} ich Portugiesisch {t:lernen}. ✓"
    ],
    [
     "über andere Personen",
     "Lina {v:will} heute nicht {t:aufräumen}. ✓",
     "Lina {v:möchte} heute nicht {t:aufräumen}. ✓"
    ],
    [
     "wie du willst / wie Sie wollen",
     "Komm um sieben oder um acht, wie du {v:willst}. ✓",
     "… wie du {v:möchtest}. ✓"
    ],
    [
     "Bestellung, Bitte an eine Person",
     "Ich will ein Wasser! ✗ (unhöflich)",
     "Ich {v:möchte} ein Wasser, bitte. ✓"
    ],
    [
     "Frage an Gäste, Kunden",
     "Was wollen Sie? ✗ (unhöflich)",
     "Was {v:möchten} Sie {t:trinken}? ✓"
    ]
   ],
   "hl": [
    3,
    4
   ]
  },
  {
   "type": "merk",
   "text": "{v:möchte} geht immer. {v:will} nur, wenn du nicht direkt jemanden um etwas bittest."
  },
  {
   "type": "note",
   "title": "Ohne zweites Verb",
   "text": "Ist klar, welches Verb gemeint ist, dann fehlt der Infinitiv oft: Ich {v:kann} Französisch (sprechen). · Ich {v:möchte} einen Tee (trinken). · Wir {v:wollen} nach Hause (gehen)."
  },
  {
   "type": "slots",
   "title": "So steht das Modalverb im Satz",
   "rows": [
    [
     [
      "Wanjiru",
      "n",
      "Position 1"
     ],
     [
      "kann",
      "v",
      "Position 2"
     ],
     [
      "sehr gut",
      "x",
      ""
     ],
     [
      "tanzen",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Morgen",
      "x",
      "Position 1"
     ],
     [
      "wollen",
      "v",
      "Position 2"
     ],
     [
      "wir",
      "n",
      ""
     ],
     [
      "ins Museum",
      "x",
      ""
     ],
     [
      "gehen",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Möchten",
      "v",
      "Position 1"
     ],
     [
      "Sie",
      "n",
      ""
     ],
     [
      "einen Platz am Fenster",
      "x",
      ""
     ],
     [
      "reservieren",
      "vt",
      "Ende"
     ]
    ]
   ],
   "note": "Das Modalverb ist konjugiert und steht auf <b>Position 2</b> (in Ja/Nein-Fragen auf Position 1). Das zweite Verb steht im <b>Infinitiv am Ende</b> – ohne „zu“. Die Formen übst du in Kapitel 5."
  },
  {
   "type": "conj",
   "title": "Die Formen zum Nachschlagen",
   "intro": "ich und er/sie/es haben die gleiche Form – ohne Endung.",
   "verbs": {
    "können": [
     "kann",
     "kannst",
     "kann",
     "können",
     "könnt",
     "können"
    ],
    "wollen": [
     "will",
     "willst",
     "will",
     "wollen",
     "wollt",
     "wollen"
    ],
    "möchten": [
     "möchte",
     "möchtest",
     "möchte",
     "möchten",
     "möchtet",
     "möchten"
    ]
   }
  }
 ],
 "examples": [
  "Mein Neffe {v:kann} schon bis hundert {t:zählen}.",
  "In der Mensa {v:kann} man auch vegetarisch {t:essen}.",
  "Hier {v:kann} man sein Fahrrad kostenlos {t:abstellen}.",
  "Nach dem Abitur {v:will} Jonas ein Jahr in Ghana {t:arbeiten}.",
  "Wir {v:möchten} bitte zwei Kugeln Vanilleeis.",
  "{v:Möchten} Sie noch etwas {t:trinken}?",
  "{v:Kannst} du Italienisch? – Nur ein bisschen.",
  "Mach es so, wie du {v:willst}."
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "choice",
   "title": "Was bedeutet können hier?",
   "instr": "Lies den Satzteil vor der Lücke. Ist das eine Fähigkeit (gelernt), eine Möglichkeit (Chance) oder eine Erlaubnis (nicht verboten)? Sätze mit nicht zählen genauso: nicht gelernt, keine Chance, verboten.",
   "source": {
    "chapter": 6,
    "exercise": "1"
   },
   "items": [
    "Wanjiru kann sehr gut tauchen ((Fähigkeit|Möglichkeit|Erlaubnis)), aber im Winter kann man hier nicht tauchen – das Wasser ist viel zu kalt. ((Möglichkeit|Fähigkeit|Erlaubnis))",
    "Kannst du Französisch? ((Fähigkeit|Möglichkeit|Erlaubnis)) Super, dann kannst du im Sommer bei unserer Firma in Lyon arbeiten. ((Möglichkeit|Fähigkeit|Erlaubnis))",
    "Kannst du Deutsch lesen? ((Fähigkeit|Möglichkeit|Erlaubnis)) Auf dem Schild steht: Hier ist Grillen verboten. Dort drüben am See ist es aber erlaubt, da kann man grillen. ((Erlaubnis|Fähigkeit|Möglichkeit))",
    "Selin kann die Reise nach Kanada nicht buchen. ((Möglichkeit|Fähigkeit|Erlaubnis)) Sie hat zu wenig Geld und kann den Flug nicht bezahlen ((Möglichkeit|Fähigkeit|Erlaubnis)) – und sie kann auch noch kein Englisch. ((Fähigkeit|Möglichkeit|Erlaubnis))",
    "Nadia kann toll Volleyball spielen. ((Fähigkeit|Möglichkeit|Erlaubnis)) Im Winter kann sie nur selten draußen trainieren, denn der Platz ist oft voller Schnee. ((Möglichkeit|Fähigkeit|Erlaubnis)) Der Hausmeister sagt: „Mit Erlaubnis von der Schule kann sie in der Turnhalle trainieren.“ ((Erlaubnis|Fähigkeit|Möglichkeit))"
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "fill",
   "title": "wollen oder möchten?",
   "instr": "„möchten“ passt immer – aber wann geht auch wollen? Schreib wollen, wo es passt. Nimm möchten nur, wenn wollen unhöflich ist (direkte Bitte, Bestellung, Frage an Kunden).",
   "source": {
    "chapter": 6,
    "exercise": "2"
   },
   "items": [
    "(wollen/möchten) Die Kellnerin fragt: „Was darf ich Ihnen bringen?“ – „Ich [[möchte]] bitte eine Gemüsesuppe.“",
    "(wollen/möchten) Kato ist heute sehr müde. Er [[will]] nicht ins Fitnessstudio gehen.",
    "(wollen/möchten) In der Bäckerei: „Guten Morgen, was [[möchten]] Sie?“ – „Ich [[möchte]] zwei Roggenbrötchen, bitte.“",
    "(wollen/möchten) Meine Schwester ist fünfzehn und [[will]] allein mit dem Zug nach Paris fahren. Aber unsere Eltern [[wollen]] das nicht.",
    "(wollen/möchten) An der Hotelrezeption: „Das Frühstück bringen wir Ihnen ins Zimmer oder Sie essen im Restaurant – ganz wie Sie [[wollen|möchten]].“",
    "(wollen/möchten) Im Kino: „Entschuldigung, ich [[möchte]] gern hier sitzen. Ist der Platz noch frei?“"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "order",
   "title": "Sätze bauen",
   "instr": "Tippe die Teile in der richtigen Reihenfolge an. Das Modalverb steht auf Position 2 (bei Ja/Nein-Fragen auf Position 1), der Infinitiv am Ende.",
   "source": {
    "chapter": 6,
    "exercise": "2"
   },
   "items": [
    {
     "tiles": [
      "Ich",
      "möchte",
      "einen Tisch für vier Personen",
      "reservieren"
     ],
     "end": ".",
     "ok": [
      "Ich möchte einen Tisch für vier Personen reservieren"
     ]
    },
    {
     "tiles": [
      "Kannst",
      "du",
      "Akkordeon",
      "spielen"
     ],
     "end": "?",
     "ok": [
      "Kannst du Akkordeon spielen"
     ]
    },
    {
     "tiles": [
      "Mein Cousin",
      "will",
      "Tierarzt",
      "werden"
     ],
     "end": ".",
     "ok": [
      "Mein Cousin will Tierarzt werden"
     ]
    },
    {
     "tiles": [
      "Im Stadtpark",
      "kann",
      "man",
      "Boot",
      "fahren"
     ],
     "end": ".",
     "ok": [
      "Im Stadtpark kann man Boot fahren"
     ]
    },
    {
     "tiles": [
      "Was",
      "möchten",
      "Sie",
      "bestellen"
     ],
     "end": "?",
     "ok": [
      "Was möchten Sie bestellen"
     ]
    },
    {
     "tiles": [
      "Am Wochenende",
      "wollen",
      "wir",
      "unsere Großeltern",
      "besuchen"
     ],
     "end": ".",
     "ok": [
      "Am Wochenende wollen wir unsere Großeltern besuchen"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "wollen oder können?",
   "instr": "Ergänze wollen oder können in der richtigen Form. Achte auf den Sinn: Wunsch/Plan oder Fähigkeit/Möglichkeit?",
   "source": {
    "chapter": 6,
    "exercise": "3"
   },
   "items": [
    "Tariq [[kann]] schon ziemlich gut kochen, das hat er von seiner Oma gelernt. Er [[will]] unbedingt auch Sushi machen lernen. Das ist sein Plan: Er [[will]] im Herbst einen Kochkurs besuchen. Leider [[kann]] er nur samstags zum Kurs gehen, denn unter der Woche hat er keine Zeit.",
    "„[[Kannst]] du eigentlich Schach spielen?“ – „Nein, das habe ich nie gelernt. Ich [[kann]] es leider nicht. Aber ich [[will]] es jetzt lernen, ich gehe ab Montag in einen Schachclub.“",
    "Viele Touristen [[wollen]] im Sommer nach Venedig. Aber die Stadt ist klein und die Hotels [[können]] nicht so viele Gäste aufnehmen. Und viele Menschen in Venedig [[wollen]] auch nicht so viele Touristen in ihrer Stadt – sie sagen, es ist zu voll."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "möchten oder können?",
   "instr": "Lies den Text über Familie Mensah. Ergänze möchten oder können in der richtigen Form.",
   "source": {
    "chapter": 6,
    "exercise": "4"
   },
   "items": [
    "Kwame ist neu in Leipzig. Er [[kann]] schon ein bisschen Deutsch,",
    "… aber er [[möchte]] gern noch mehr lernen.",
    "Leider [[kann]] er tagsüber keinen Kurs machen, denn er arbeitet in einer Bäckerei.",
    "Seine Frau Efua [[kann]] sehr gut nähen.",
    "Sie [[möchte]] gern einen kleinen Laden aufmachen.",
    "Aber ohne Geld [[kann]] sie noch keinen Laden mieten.",
    "Ihr Sohn Kofi ist sechs. Er [[kann]] noch nicht Fahrrad fahren,",
    "… aber er [[möchte]] es unbedingt lernen.",
    "Im Park [[kann]] man gut üben, dort fahren keine Autos.",
    "Am Sonntag [[möchte]] die Familie gern an den See fahren.",
    "Wenn das Wetter schön ist, [[können|kann]] sie dort auch baden."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "In der Werkstatt",
   "instr": "Ergänze die Modalverben in der richtigen Form. Die Wörter in Klammern helfen dir. Wo wollen und möchten beide passen, ist beides richtig.",
   "source": {
    "chapter": 6,
    "exercise": "5"
   },
   "items": [
    "(können 3x · wollen/möchten 2x) Chef: „Lena, [[kannst]] du heute länger bleiben? Wir haben so viele Aufträge.“ – Lena: „Heute [[kann]] ich leider nicht, ich hole um fünf mein Kind von der Kita ab. Aber morgen [[kann]] ich bis sieben bleiben.“ – Chef: „Danke! Und Paul [[will|möchte]] im Mai drei Wochen Urlaub machen, richtig?“ – Lena: „Ja. Und ich [[möchte]] auch gern einen Tag im Mai freinehmen, wenn das geht.“",
    "(können 2x · wollen/möchten 3x) Amara: „Wir [[wollen|möchten]] gleich zusammen Pizza bestellen. [[Möchtest|Willst]] du auch eine?“ – Kato: „Gern! Ich [[möchte]] eine mit Pilzen, bitte. Aber [[können]] wir erst um halb eins bestellen? Ich muss noch eine E-Mail schreiben.“ – Amara: „Klar, das [[können]] wir so machen.“"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Was sagst du?",
   "instr": "Schreib den Satz mit können, wollen oder möchten. Benutze die Wörter in Klammern.",
   "source": {
    "chapter": 6,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Das hast du gelernt. (Spanisch sprechen)",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "kann Spanisch sprechen",
      "kann Spanisch"
     ]
    },
    {
     "q": "Beim Bäcker bittest du höflich um drei Brezeln.",
     "pre": "Ich",
     "end": ", bitte.",
     "ok": [
      "möchte drei Brezeln",
      "möchte gern drei Brezeln",
      "möchte gerne drei Brezeln",
      "möchte drei Brezeln haben",
      "möchte gern drei Brezeln haben",
      "möchte gerne drei Brezeln haben"
     ]
    },
    {
     "q": "Das ist dein Plan für nächstes Jahr. (in Kanada arbeiten) Beginne mit „Nächstes Jahr“.",
     "pre": "Nächstes Jahr",
     "end": ".",
     "ok": [
      "will ich in Kanada arbeiten",
      "möchte ich in Kanada arbeiten"
     ]
    },
    {
     "q": "Im Park gibt es Tische und Grills. (man – grillen)",
     "pre": "Im Park",
     "end": ".",
     "ok": [
      "kann man grillen",
      "kann man gut grillen"
     ]
    },
    {
     "q": "Auf dem Schild steht: „Hunde willkommen“. (man – den Hund mitnehmen)",
     "pre": "Hier",
     "end": ".",
     "ok": [
      "kann man den Hund mitnehmen",
      "darf man den Hund mitnehmen"
     ]
    },
    {
     "q": "Du fragst eine Freundin: Hat sie das gelernt? (Gitarre spielen)",
     "pre": "",
     "end": "?",
     "ok": [
      "Kannst du Gitarre spielen",
      "Kannst du Gitarre"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sag es!",
  "intro": "Bilde einen Satz mit dem Modalverb. Dann prüf dich mit der Lösung.",
  "altLabel": "Antwort",
  "items": [
   {
    "cue": [
     [
      "n",
      "user-round",
      "du"
     ],
     [
      "v",
      "",
      "können"
     ],
     [
      "x",
      "chef-hat",
      "kochen?"
     ]
    ],
    "say": "{v:Kannst} du {t:kochen}?",
    "alt": "Ja, ich {v:kann} gut {t:kochen}."
   },
   {
    "cue": [
     [
      "n",
      "coffee",
      "im Café"
     ],
     [
      "v",
      "",
      "möchten"
     ],
     [
      "x",
      "cup-soda",
      "ein Tee"
     ]
    ],
    "say": "Ich {v:möchte} einen Tee, bitte."
   },
   {
    "cue": [
     [
      "n",
      "target",
      "Plan"
     ],
     [
      "v",
      "",
      "wollen"
     ],
     [
      "x",
      "graduation-cap",
      "in Deutschland studieren"
     ]
    ],
    "say": "Ich {v:will} in Deutschland {t:studieren}."
   },
   {
    "cue": [
     [
      "n",
      "trees",
      "im Park"
     ],
     [
      "v",
      "",
      "können"
     ],
     [
      "x",
      "flame",
      "grillen"
     ]
    ],
    "say": "Im Park {v:kann} man {t:grillen}."
   },
   {
    "cue": [
     [
      "n",
      "square-parking",
      "Schild: P"
     ],
     [
      "v",
      "",
      "können"
     ],
     [
      "x",
      "car",
      "hier parken"
     ]
    ],
    "say": "Hier {v:kann} man {t:parken}.",
    "alt": "= Hier {v:darf} man {t:parken}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "möchten"
     ],
     [
      "x",
      "utensils",
      "bestellen?"
     ]
    ],
    "say": "{v:Möchten} Sie {t:bestellen}?",
    "alt": "Ja, ich {v:möchte} die Linsensuppe, bitte."
   },
   {
    "cue": [
     [
      "n",
      "users-round",
      "meine Eltern"
     ],
     [
      "v",
      "",
      "wollen"
     ],
     [
      "x",
      "house",
      "ein Haus kaufen"
     ]
    ],
    "say": "Meine Eltern {v:wollen} ein Haus {t:kaufen}."
   },
   {
    "cue": [
     [
      "n",
      "clock",
      "keine Zeit"
     ],
     [
      "v",
      "",
      "können"
     ],
     [
      "x",
      "ban",
      "heute nicht kommen"
     ]
    ],
    "say": "Ich {v:kann} heute leider nicht {t:kommen}."
   }
  ]
 },
 "source": {
  "chapter": 6,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room() + K.shadow(214) + K.shadow(420, 30) +
    K.person({ x: 214, shirt: 'var(--akk)', skin: 2, hair: 'bun', hc: 'var(--hair2)', armL: 'hold', armR: 'hold', face: 'open' }) + K.guitar(212, 236, -58) +
    K.person({ x: 420, s: .7, shirt: 'var(--nom)', skin: 4, hair: 'curly', hc: 'var(--hair4)', armL: 'up', armR: 'up', face: 'open' }) +
    K.notes(300, 150) + K.notes(110, 120) + K.bubble(318, 70, 'Ich *kann* Gitarre spielen!', { tail: 'l' }),
    'Eine Frau spielt Gitarre. Ein Kind hört zu und freut sich.') }));
