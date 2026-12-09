/* Kapitel 18 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 18,
 "level": "A1",
 "group": "Wer, wen, wem? Akkusativ und Dativ",
 "title": "Der Dativ: Artikel und Nomen",
 "kicker": "mit dem Bus, mit der Bahn",
 "intro": "Der <b>Dativ</b> antwortet auf die Frage <b>Wem?</b> – und er kommt nach Präpositionen wie <b>mit, bei, zu, von</b>. Im Dativ ändert sich jeder Artikel: <b>dem, dem, der</b> und im Plural <b>den … -n</b>.",
 "hero": "Ich fahre {d:mit dem Rad} – und du {d:mit dem Bus}?",
 "lemmas": {
  "fahre": "fahren",
  "wohnen": "wohnen",
  "zum": "zu",
  "zur": "zu",
  "beim": "bei",
  "vom": "von",
  "Kindern": "Kind",
  "Eltern": "Eltern",
  "dem": "der",
  "einem": "ein",
  "einer": "ein",
  "keinem": "kein",
  "keiner": "kein",
  "meinem": "mein",
  "wem": "wer"
 },
 "understand": [
  {
   "type": "q3",
   "title": "Drei Fragen, drei Fälle",
   "items": [
    {
     "k": "n",
     "q": "Wer? Was?",
     "c": "Nominativ",
     "icon": "user-round",
     "t": "Das Subjekt: Wer macht etwas?",
     "ex": "{n:Die Tante} kocht."
    },
    {
     "k": "a",
     "q": "Wen? Was?",
     "c": "Akkusativ",
     "icon": "target",
     "t": "Das direkte Objekt (Kapitel 17).",
     "ex": "Sie kocht {a:eine Suppe}."
    },
    {
     "k": "d",
     "q": "Wem?",
     "c": "Dativ",
     "icon": "hand-heart",
     "t": "Meistens eine Person: Wem hilft, gibt, gratuliert man?",
     "ex": "Sie hilft {d:dem Onkel}."
    }
   ]
  },
  {
   "type": "table",
   "title": "Nominativ, Akkusativ, Dativ",
   "head": [
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "sets": {
    "der": [
     [
      "der Onkel",
      "das Baby",
      "die Tante",
      "die Gäste"
     ],
     [
      "den Onkel",
      "das Baby",
      "die Tante",
      "die Gäste"
     ],
     [
      "dem Onkel",
      "dem Baby",
      "der Tante",
      "den Gäste+n"
     ]
    ],
    "ein": [
     [
      "ein Onkel",
      "ein Baby",
      "eine Tante",
      "– Gäste"
     ],
     [
      "einen Onkel",
      "ein Baby",
      "eine Tante",
      "– Gäste"
     ],
     [
      "einem Onkel",
      "einem Baby",
      "einer Tante",
      "– Gäste+n"
     ]
    ],
    "kein": [
     [
      "kein Onkel",
      "kein Baby",
      "keine Tante",
      "keine Gäste"
     ],
     [
      "keinen Onkel",
      "kein Baby",
      "keine Tante",
      "keine Gäste"
     ],
     [
      "keinem Onkel",
      "keinem Baby",
      "keiner Tante",
      "keinen Gäste+n"
     ]
    ],
    "mein": [
     [
      "mein Onkel",
      "mein Baby",
      "meine Tante",
      "meine Gäste"
     ],
     [
      "meinen Onkel",
      "mein Baby",
      "meine Tante",
      "meine Gäste"
     ],
     [
      "meinem Onkel",
      "meinem Baby",
      "meiner Tante",
      "meinen Gäste+n"
     ]
    ]
   },
   "foot": "Im Dativ ändert sich <b>jeder</b> Artikel. Maskulin und neutral sehen gleich aus: <b>dem / einem / keinem / meinem</b>. Feminin: <b>der / einer / keiner / meiner</b>. Plural: <b>den / keinen / meinen</b> + Nomen mit <b>-n</b>."
  },
  {
   "type": "cards",
   "title": "Dativ Plural: das -n am Ende",
   "min": "13rem",
   "items": [
    {
     "t": "Plural + n",
     "k": "d",
     "icon": "plus",
     "p": "Das Nomen bekommt im Dativ Plural ein <b>-n</b>.",
     "ex": "die Freunde → mit den Freunde{e:n} · die Kinder → bei den Kinder{e:n}"
    },
    {
     "t": "schon ein n: nichts dazu",
     "k": "d",
     "icon": "check",
     "p": "Endet der Plural schon auf <b>-n</b>, bleibt er gleich.",
     "ex": "die Tanten → mit den Tanten · die Kolleginnen → mit den Kolleginnen"
    },
    {
     "t": "Plural auf -s: kein n",
     "k": "f",
     "icon": "ban",
     "p": "Nomen mit dem Plural <b>-s</b> bekommen <b>kein</b> -n.",
     "ex": "die Autos → mit zwei Autos · die Ponys → mit den Ponys"
    }
   ]
  },
  {
   "type": "cards",
   "title": "mein, dein, unser … wie kein",
   "min": "14rem",
   "items": [
    {
     "t": "maskulin und neutral: -em",
     "k": "d",
     "icon": "equal",
     "p": "Die Possessivartikel haben im Dativ dieselben Endungen wie <b>kein</b>.",
     "ex": "kein Hund → mit {e:keinem} Hund · mein Hund → mit {e:meinem} Hund · unser Haus → in {e:unserem} Haus"
    },
    {
     "t": "feminin: -er · Plural: -en",
     "k": "d",
     "icon": "users",
     "p": "Feminin endet auf <b>-er</b>, Plural auf <b>-en</b> (+ n am Nomen).",
     "ex": "eure Oma → mit {e:eurer} Oma · seine Eltern → bei {e:seinen} Eltern"
    }
   ],
   "foot": "Ich fahre mit <b>meinem</b> Auto. Alle Possessivartikel findest du in Kapitel 19."
  },
  {
   "type": "cards",
   "title": "Wann kommt der Dativ?",
   "min": "13rem",
   "items": [
    {
     "t": "nach Präpositionen",
     "k": "d",
     "icon": "move-right",
     "p": "<b>mit, bei, zu, von, aus, nach, seit</b> haben immer Dativ.",
     "ex": "Ich wohne {d:bei meiner Tante}. Er kommt {d:aus der Türkei}."
    },
    {
     "t": "nach manchen Verben",
     "k": "d",
     "icon": "hand-heart",
     "p": "helfen, danken, gratulieren, antworten, gehören … (Kapitel 23).",
     "ex": "Ich helfe {d:dem Kind}. Wir gratulieren {d:der Chefin}."
    },
    {
     "t": "Person bei geben, schenken …",
     "k": "d",
     "icon": "gift",
     "p": "Wer bekommt etwas? Diese Person steht im Dativ (Kapitel 22).",
     "ex": "Er schenkt {d:dem Opa} {a:ein Buch}."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Kurzformen",
   "head": [
    "",
    "Kurzform",
    "Beispiel"
   ],
   "rows": [
    [
     "zu + dem",
     "{d:zum}",
     "Ich gehe {d:zum} Bahnhof."
    ],
    [
     "zu + der",
     "{d:zur}",
     "Wir gehen {d:zur} Schule."
    ],
    [
     "bei + dem",
     "{d:beim}",
     "Er ist {d:beim} Arzt."
    ],
    [
     "von + dem",
     "{d:vom}",
     "Das ist {d:vom} Chef."
    ]
   ]
  },
  {
   "type": "merk",
   "text": "mit {d:dem} Bus, mit {d:dem} Auto, mit {d:der} Bahn, mit {d:den} Räder{e:n} – im Dativ ändert sich jeder Artikel."
  },
  {
   "type": "note",
   "title": "Maskulin und neutral – im Dativ Zwillinge",
   "text": "Im Nominativ und Akkusativ sind der und das verschieden. Im Dativ nicht: mit {d:dem} Zug (der Zug) – mit {d:dem} Schiff (das Schiff). Auch: {d:einem}, {d:keinem}, {d:meinem}."
  }
 ],
 "examples": [
  "Ich fahre {d:mit dem Bus} zur Arbeit.",
  "Wir wohnen {d:bei unseren Eltern}.",
  "Das Paket ist {d:von meiner Schwester}.",
  "{d:Nach dem Kurs} gehen wir essen.",
  "Sie lernt {d:seit einem Jahr} Deutsch.",
  "Er spielt gern {d:mit den Kindern}.",
  "Wir fahren {d:mit zwei Autos} ans Meer.",
  "Amara hilft {d:der Nachbarin}."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "fill",
   "title": "Wie kommst du hin?",
   "instr": "Ergänze den bestimmten Artikel im Dativ. Im Plural schreib auch das Nomen im Dativ.",
   "source": {
    "chapter": 18,
    "exercise": "1"
   },
   "items": [
    "(das Motorrad) Paula fährt mit [[dem]] Motorrad zur Arbeit.",
    "(der Roller) Tim fährt mit [[dem]] Roller zur Schule.",
    "(die Fähre) Wir fahren mit [[der]] Fähre auf die Insel.",
    "(das Boot) Mein Opa fährt mit [[dem]] Boot zum Angeln.",
    "(die Regionalbahn) Frau Kaya fährt mit [[der]] Regionalbahn nach Hause.",
    "(die Skier, Pl.) Im Winter fährt Jens mit [[den]] [[Skiern]] ins Dorf.",
    "(der Fernbus) Die Studenten fahren mit [[dem]] Fernbus nach Prag.",
    "(das Flugzeug) Familie Diallo fliegt mit [[dem]] Flugzeug nach Dakar.",
    "(die Seilbahn) Wir fahren mit [[der]] Seilbahn auf den Berg.",
    "(die Inlineskates, Pl.) Lea fährt mit [[den]] [[Inlineskates]] durch den Park."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Mit wem gehst du ins Konzert?",
   "instr": "Schreib ein/eine im Dativ und das Nomen. Plural: ohne Artikel, aber mit Dativ-Endung.",
   "source": {
    "chapter": 18,
    "exercise": "2"
   },
   "items": [
    "(die Nachbarin) Ich gehe mit [[einer Nachbarin]].",
    "(der Cousin) Ich gehe mit [[einem Cousin]].",
    "(die Freunde, Pl.) Ich gehe mit [[Freunden]].",
    "(das Mädchen) Ich gehe mit [[einem Mädchen]] aus meiner Klasse.",
    "(die Studentin) Ich gehe mit [[einer Studentin]] aus Kenia.",
    "(der Arzt) Ich gehe mit [[einem Arzt]] aus dem Krankenhaus.",
    "(die Kolleginnen, Pl.) Ich gehe mit [[Kolleginnen]].",
    "(der Sänger) Ich gehe mit [[einem Sänger]] aus meinem Chor.",
    "(die Gäste, Pl.) Ich gehe mit [[Gästen]] aus Spanien.",
    "(das Kind) Ich gehe mit [[einem Kind]] aus der Nachbarschaft."
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Einer oder viele?",
   "instr": "Mit wem möchtest du gern zusammenwohnen? Ergänze ein im Dativ und das Nomen im Dativ Plural.",
   "source": {
    "chapter": 18,
    "exercise": "3"
   },
   "items": [
    "(der Hund – die Hunde) Mit [[einem]] Hund oder mit drei [[Hunden]]?",
    "(die Katze – die Katzen) Mit [[einer]] Katze oder mit zwei [[Katzen]]?",
    "(das Pony – die Ponys) Mit [[einem]] Pony oder mit vier [[Ponys]]?",
    "(der Lehrer – die Lehrer) Mit [[einem]] Lehrer oder mit zwei [[Lehrern]]?",
    "(die Freundin – die Freundinnen) Mit [[einer]] Freundin oder mit fünf [[Freundinnen]]?",
    "(der Onkel – die Onkel) Mit [[einem]] Onkel oder mit drei [[Onkeln]]?",
    "(die Tante – die Tanten) Mit [[einer]] Tante oder mit zwei [[Tanten]]?",
    "(der Bruder – die Brüder) Mit [[einem]] Bruder oder mit vier [[Brüdern]]?",
    "(das Mädchen – die Mädchen) Mit [[einem]] Mädchen oder mit drei [[Mädchen]]?",
    "(der Papagei – die Papageien) Mit [[einem]] Papagei oder mit zehn [[Papageien]]?"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "cases",
   "title": "Welcher Fall?",
   "instr": "Tippe auf jeden markierten Satzteil, bis die richtige Farbe erscheint: Nominativ, Akkusativ oder Dativ.",
   "source": {
    "chapter": 18,
    "exercise": "4"
   },
   "items": [
    "{n:Ich} fahre mit {d:dem Bus}.",
    "{n:Lisa} wohnt bei {d:ihrer Tante}.",
    "Nach {d:dem Essen} trinkt {n:mein Vater} {a:einen Kaffee}.",
    "{n:Wir} spielen mit {d:den Kindern}.",
    "{n:Amara} hilft {d:der Nachbarin}.",
    "{n:Jonas} schenkt {d:seiner Mutter} {a:einen Schal}.",
    "{n:Das Geschenk} ist von {d:meiner Oma}."
   ]
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Jamal hilft allen",
   "instr": "Ergänze den Artikel im Dativ. Bei Nomen mit Klammer: Schreib das Nomen im Dativ Plural.",
   "source": {
    "chapter": 18,
    "exercise": "4"
   },
   "items": [
    "Jamal ist so hilfsbereit! Er hilft [[^einer]] Nachbarin, [[^einem]] Schüler und [[^den]] Großeltern.",
    "Zum Geburtstag gratuliert er [[^der]] Chefin, [[^den]] Kollegen und [[^den]] [[Freunden]] (die Freunde).",
    "Er bringt [[^der]] Oma Brötchen, [[^dem]] Opa die Zeitung und [[^dem]] Baby einen Teddy.",
    "Er zeigt [[^einer]] Touristin den Weg und erklärt [[^den]] [[Kindern]] (die Kinder) die Hausaufgaben.",
    "Er kocht [[^der]] Mitbewohnerin eine Suppe und gibt [[^dem]] Hund von nebenan einen Knochen.",
    "Und er schenkt [[^dem]] Hausmeister einen Kuchen, [[^der]] Lehrerin Blumen und [[^einem]] Pferd eine Karotte."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Malte hilft keinem",
   "instr": "Ergänze kein im Dativ: keinem, keiner oder keinen.",
   "source": {
    "chapter": 18,
    "exercise": "5"
   },
   "items": [
    "Malte ist gar nicht freundlich. Er gibt [[keiner]] Friseurin und [[keinem]] Taxifahrer Trinkgeld.",
    "Er antwortet [[keiner]] Kundin und hilft [[keiner]] Kollegin.",
    "Er schreibt [[keinem]] Onkel und [[keiner]] Tante eine Karte.",
    "Er leiht [[keinem]] Mitbewohner sein Fahrrad und erklärt [[keinem]] Kind die Hausaufgaben.",
    "Und auf Partys bringt er [[keinen]] Gästen etwas mit. Kein Wunder: Er hat nur wenige Freunde."
   ],
   "perGap": true
  },
  {
   "id": "u8",
   "type": "fill",
   "title": "Mein Sommerfest",
   "instr": "Ergänze den Possessivartikel im Dativ. Bei Nomen mit Klammer: Schreib das Nomen im Dativ Plural.",
   "source": {
    "chapter": 18,
    "exercise": "6"
   },
   "items": [
    "Das Fest war super! Ich habe zwanzig Gäste zu [[meinem]] Sommerfest eingeladen.",
    "Viele sind mit [[ihrem]] Partner oder [[ihrer]] Partnerin gekommen, manche auch mit [[ihren]] [[Hunden]] (die Hunde).",
    "Einige haben bei mir übernachtet, andere bei [[meinen]] Nachbarn.",
    "Mein Bruder ist mit [[seinem]] Auto gekommen, meine Schwester mit [[ihren]] [[Kindern]] (die Kinder).",
    "Und mein Onkel kam sogar mit [[seinen]] zwei [[Ponys]] (die Ponys)!"
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Kurzformen",
   "instr": "Schreib die Kurzform: zum, zur, beim oder vom.",
   "source": {
    "chapter": 18,
    "exercise": "7"
   },
   "items": [
    "(zu + dem) Ich gehe [[zum]] Arzt.",
    "(zu + der) Wir gehen [[zur]] Schule.",
    "(bei + dem) Ich bin [[beim]] Friseur.",
    "(von + dem) Das Geschenk ist [[vom]] Chef.",
    "(zu + dem) Komm bitte [[zum]] Essen!",
    "(zu + der) Wie komme ich [[zur]] Post?"
   ],
   "perGap": true
  },
  {
   "id": "u9",
   "type": "fill",
   "title": "Ein Zettel an der Tür",
   "instr": "Ergänze die Artikel und Possessivartikel im Dativ. Bei Nomen mit Klammer: Schreib das Nomen im Dativ Plural.",
   "source": {
    "chapter": 18,
    "exercise": "7"
   },
   "items": [
    "Liebe Ayla, wir sind bis Montag weg! Nach [[^dem]] Stress im Büro brauchen wir eine Pause.",
    "Wir fahren gleich mit [[^dem]] Bus nach Rostock, zu [[^einer]] Kollegin und [[^ihrem]] Mann.",
    "Wir wohnen vier Tage bei [[^den]] [[Großeltern]] (die Großeltern) von Kemal.",
    "Mit [[^dem]] Boot von [[^den]] [[Nachbarn]] (die Nachbarn) können wir aufs Meer fahren.",
    "Und wir möchten gern zu [[^einem]] Leuchtturm wandern und mit [[^einer]] Kutsche fahren.",
    "Vergiss bitte nicht: Morgen musst du die Pakete bei [[^der]] Post abholen. Und gib [[^der]] Katze jeden Tag Futter! Liebe Grüße, Nora und Kemal"
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Ja, ich fahre mit …",
   "instr": "Antworte mit Ja. Schreib mit + Artikel + Nomen.",
   "source": {
    "chapter": 18,
    "training": "Dativ"
   },
   "items": [
    {
     "q": "Nimmst du das Motorrad?",
     "pre": "Ja, ich fahre",
     "end": ".",
     "ok": [
      "mit dem Motorrad"
     ]
    },
    {
     "q": "Nimmst du die Fähre?",
     "pre": "Ja, ich fahre",
     "end": ".",
     "ok": [
      "mit der Fähre"
     ]
    },
    {
     "q": "Nimmst du den Roller?",
     "pre": "Ja, ich fahre",
     "end": ".",
     "ok": [
      "mit dem Roller"
     ]
    },
    {
     "q": "Nimmst du das Schiff?",
     "pre": "Ja, ich fahre",
     "end": ".",
     "ok": [
      "mit dem Schiff"
     ]
    },
    {
     "q": "Nimmst du den Fernbus?",
     "pre": "Ja, ich fahre",
     "end": ".",
     "ok": [
      "mit dem Fernbus"
     ]
    },
    {
     "q": "Nimmst du die Seilbahn?",
     "pre": "Ja, ich fahre",
     "end": ".",
     "ok": [
      "mit der Seilbahn"
     ]
    },
    {
     "q": "Nimmst du das Boot?",
     "pre": "Ja, ich fahre",
     "end": ".",
     "ok": [
      "mit dem Boot"
     ]
    },
    {
     "q": "Nimmst du die Regionalbahn?",
     "pre": "Ja, ich fahre",
     "end": ".",
     "ok": [
      "mit der Regionalbahn"
     ]
    },
    {
     "q": "Nimmst du den Lastwagen?",
     "pre": "Ja, ich fahre",
     "end": ".",
     "ok": [
      "mit dem Lastwagen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Womit fährst du?",
  "intro": "Jemand fragt nach deinem Verkehrsmittel. Antworte mit Ja und mit + Dativ.",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Nimmst du das Kanu?"
     ]
    ],
    "say": "Ja, ich fahre {d:mit dem Kanu}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Nimmst du die Rikscha?"
     ]
    ],
    "say": "Ja, ich fahre {d:mit der Rikscha}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Nimmst du den Traktor?"
     ]
    ],
    "say": "Ja, ich fahre {d:mit dem Traktor}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Nimmst du den Nachtzug?"
     ]
    ],
    "say": "Ja, ich fahre {d:mit dem Nachtzug}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Nimmst du das Elektroauto?"
     ]
    ],
    "say": "Ja, ich fahre {d:mit dem Elektroauto}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Nimmst du die Kutsche?"
     ]
    ],
    "say": "Ja, ich fahre {d:mit der Kutsche}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Nimmst du das Wohnmobil?"
     ]
    ],
    "say": "Ja, ich fahre {d:mit dem Wohnmobil}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Nimmst du den Linienbus?"
     ]
    ],
    "say": "Ja, ich fahre {d:mit dem Linienbus}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Nimmst du die Gondel?"
     ]
    ],
    "say": "Ja, ich fahre {d:mit der Gondel}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Nimmst du die Fahrräder von Oma?"
     ]
    ],
    "say": "Ja, ich fahre {d:mit den Fahrrädern} von Oma."
   }
  ]
 },
 "source": {
  "chapter": 18,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.street() + K.bus(380, 322) + `<circle cx="444" cy="254" r="12" fill="var(--skin4)"/><path d="M432 252q0-16 12-16t12 16q-6-8-12-7t-12 7z" fill="var(--hair3)"/>` +
    K.shadow(110) + K.person({ x: 110, shirt: 'var(--dat)', skin: 1, hair: 'curly', armR: 'out' }) + K.bike(200, 330) +
    K.bubble(130, 96, 'Ich fahre *mit dem* Rad!', { tail: 'l' }) + K.bubble(396, 150, 'Und ich *mit dem* Bus!', { tail: 'r' }),
    'Ein Mann mit Fahrrad sagt: Ich fahre mit dem Rad! Eine Frau im Bus ruft: Und ich mit dem Bus!') }));
