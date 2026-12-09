/* Kapitel 17 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 17,
 "level": "A1",
 "group": "Wer, wen, wem? Akkusativ und Dativ",
 "title": "Der Akkusativ: das direkte Objekt",
 "kicker": "Die Katze sieht den Vogel.",
 "intro": "Viele Verben brauchen ein <b>Objekt</b>: Wen oder was sieht die Katze? Dieses Objekt steht im <b>Akkusativ</b>. Die gute Nachricht: Nur bei <b>maskulinen</b> Nomen ändert sich der Artikel – der wird zu <b>den</b>, ein zu <b>einen</b>.",
 "hero": "{n:Die Katze} sieht {a:den Vogel}.",
 "lemmas": {
  "sieht": "sehen",
  "Vogel": "Vogel",
  "brauche": "brauchen",
  "besuchen": "besuchen",
  "kauft": "kaufen",
  "sucht": "suchen",
  "kenne": "kennen",
  "einen": "ein",
  "keinen": "kein",
  "meinen": "mein",
  "wen": "wer"
 },
 "understand": [
  {
   "type": "slots",
   "title": "Subjekt, Verb, Objekt",
   "rows": [
    [
     [
      "Die Köchin",
      "n",
      "Wer? · Subjekt"
     ],
     [
      "schneidet",
      "v",
      "Verb"
     ],
     [
      "einen Kürbis",
      "a",
      "Was? · Objekt"
     ]
    ],
    [
     [
      "Ich",
      "n",
      "Wer? · Subjekt"
     ],
     [
      "besuche",
      "v",
      "Verb"
     ],
     [
      "meinen Opa",
      "a",
      "Wen? · Objekt"
     ]
    ],
    [
     [
      "Den Kürbis",
      "a",
      "Objekt auf Position 1"
     ],
     [
      "schneidet",
      "v",
      "Position 2"
     ],
     [
      "die Köchin",
      "n",
      "Subjekt"
     ]
    ]
   ],
   "note": "Viele Verben haben außer dem Subjekt noch ein <b>Objekt</b>. Das Subjekt steht im <b>Nominativ</b>, das Objekt im <b>Akkusativ</b>. Das Objekt kann eine <b>Sache</b> sein (einen Kürbis) oder eine <b>Person</b> (meinen Opa)."
  },
  {
   "type": "grid",
   "title": "Fragen nach Subjekt und Objekt",
   "head": [
    "",
    "Person",
    "Sache"
   ],
   "rows": [
    [
     "Nominativ",
     "{e:Wer} kocht? – {n:Die Köchin}.",
     "{e:Was} ist kaputt? – {n:Der Ofen}."
    ],
    [
     "Akkusativ",
     "{e:Wen} besuchst du? – {a:Meinen Opa}.",
     "{e:Was} kocht sie? – {a:Eine Suppe}."
    ]
   ],
   "foot": "Bei Personen hörst du den Unterschied: <b>wer</b> (Subjekt) → <b>wen</b> (Objekt). Bei Sachen fragst du in beiden Fällen <b>was</b>."
  },
  {
   "type": "table",
   "title": "Nominativ und Akkusativ",
   "head": [
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "sets": {
    "der": [
     [
      "der Koch",
      "das Baby",
      "die Ärztin",
      "die Gäste"
     ],
     [
      "den Koch",
      "das Baby",
      "die Ärztin",
      "die Gäste"
     ]
    ],
    "ein": [
     [
      "ein Koch",
      "ein Baby",
      "eine Ärztin",
      "– Gäste"
     ],
     [
      "einen Koch",
      "ein Baby",
      "eine Ärztin",
      "– Gäste"
     ]
    ],
    "kein": [
     [
      "kein Koch",
      "kein Baby",
      "keine Ärztin",
      "keine Gäste"
     ],
     [
      "keinen Koch",
      "kein Baby",
      "keine Ärztin",
      "keine Gäste"
     ]
    ],
    "mein": [
     [
      "mein Koch",
      "mein Baby",
      "meine Ärztin",
      "meine Gäste"
     ],
     [
      "meinen Koch",
      "mein Baby",
      "meine Ärztin",
      "meine Gäste"
     ]
    ]
   },
   "foot": "Eine eigene Akkusativ-Form gibt es nur bei <b>maskulinen</b> Nomen: der → <b>den</b>, ein → <b>einen</b>, kein → <b>keinen</b>. Neutral, feminin und Plural sehen im Akkusativ genauso aus wie im Nominativ. Im Plural hat ein keine Form: Wir erwarten – Gäste."
  },
  {
   "type": "cards",
   "title": "mein, dein, sein … wie kein",
   "min": "14rem",
   "items": [
    {
     "t": "maskulin: -en",
     "k": "a",
     "icon": "user-round",
     "p": "Die Possessivartikel haben im Akkusativ dieselben Endungen wie <b>kein</b>.",
     "ex": "Ich rufe {a:meinen} Bruder an. Sie sucht {a:ihren} Schlüssel."
    },
    {
     "t": "neutral, feminin, Plural: wie Nominativ",
     "k": "a",
     "icon": "equal",
     "p": "Hier ändert sich nichts.",
     "ex": "Wir lieben {a:unsere} Katze. Ich verkaufe {a:mein} Fahrrad. Er besucht {a:seine} Eltern."
    }
   ],
   "foot": "Alle Possessivartikel findest du in Kapitel 19."
  },
  {
   "type": "verbs",
   "title": "Verben mit Akkusativ",
   "pattern": "Subjekt + Verb + jemanden / etwas (Akkusativ)",
   "items": [
    [
     "haben",
     "Ich habe {a:einen Bruder}."
    ],
    [
     "brauchen",
     "Wir brauchen {a:einen Tisch}."
    ],
    [
     "kaufen",
     "Sie kauft {a:den Rock}."
    ],
    [
     "sehen",
     "Siehst du {a:den Bus}?"
    ],
    [
     "suchen",
     "Ich suche {a:meinen Schlüssel}."
    ],
    [
     "finden",
     "Er findet {a:den Film} spannend."
    ],
    [
     "essen",
     "Ich esse {a:einen Apfel}."
    ],
    [
     "trinken",
     "Trinkst du {a:einen Tee}?"
    ],
    [
     "besuchen",
     "Wir besuchen {a:unseren Opa}."
    ],
    [
     "kennen",
     "Kennst du {a:den Mann}?"
    ],
    [
     "nehmen",
     "Ich nehme {a:den Salat}."
    ],
    [
     "lieben",
     "Er liebt {a:seine Tochter}."
    ],
    [
     "fragen",
     "Frag doch {a:die Lehrerin}!"
    ],
    [
     "bestellen",
     "Wir bestellen {a:eine Pizza}."
    ],
    [
     "möchten",
     "Ich möchte {a:einen Kaffee}."
    ],
    [
     "es gibt",
     "Hier gibt es {a:einen Park}."
    ]
   ]
  },
  {
   "type": "merk",
   "text": "Akkusativ? Schau nur auf maskulin: der → {a:den}, ein → {a:einen}, kein → {a:keinen}, mein → {a:meinen}. Alles andere bleibt gleich."
  },
  {
   "type": "note",
   "title": "Das Objekt auf Position 1",
   "text": "Das Objekt kann auch vorne stehen. Bei maskulinen Nomen zeigt der Artikel, wer was macht: {a:Den Kuchen} isst {n:der Hund}. (Der Hund isst den Kuchen.) Bei feminin, neutral und Plural hilft nur der Sinn: {a:Die Suppe} kocht {n:mein Vater}."
  },
  {
   "type": "note",
   "title": "der, das, die ohne Nomen",
   "text": "In Gesprächen stehen der, das, die oft allein, ohne Nomen. Auch dann ändert sich nur maskulin: Wie findest du den Hut? – {n:Der} ist schön. {a:Den} nehme ich. Und das Kleid? – {a:Das} nehme ich auch."
  },
  {
   "type": "note",
   "title": "Akkusativ, Dativ – wie passt das zusammen?",
   "text": "Der Fall zeigt die Rolle im Satz. Wer handelt? → Nominativ. Wen oder was betrifft die Handlung direkt? → Akkusativ. Wem gibt, zeigt oder schenkt man etwas? → Dativ (Kapitel 18 und 22). Das Verb bestimmt, welcher Fall kommt: sehen + Akkusativ, helfen + Dativ, geben + Dativ und Akkusativ."
  }
 ],
 "examples": [
  "{n:Ich} brauche {a:einen Stift}.",
  "{n:Wir} besuchen {a:den Zoo}.",
  "Hast {n:du} {a:einen Bruder}?",
  "{n:Paul} kauft {a:eine Jacke}.",
  "{n:Sie} sucht {a:ihren Schlüssel}.",
  "{a:Den Film} kenne {n:ich} schon.",
  "Im Park gibt {n:es} {a:einen Spielplatz}.",
  "{e:Wen} fragst {n:du}? – {a:Den Busfahrer}."
 ],
 "exercises": [
  {
   "id": "u2",
   "type": "fill",
   "title": "Malik packt für das Zeltlager",
   "instr": "Ergänze den bestimmten Artikel im Akkusativ: den, das oder die.",
   "source": {
    "chapter": 17,
    "exercise": "1"
   },
   "items": [
    "Malik fährt eine Woche zum Zelten. Er packt [[den]] Schlafsack (der), [[das]] Zelt (das) und [[die]] Taschenlampe (die) ein.",
    "Er nimmt auch [[die]] Wanderschuhe (Pl.), [[den]] Kocher (der) und [[das]] Feuerzeug (das) mit.",
    "Dann sucht er [[den]] Kompass (der), [[die]] Sonnencreme (die) und [[die]] Socken (Pl.).",
    "Zum Schluss braucht er noch [[den]] Hut (der), [[das]] Taschenmesser (das), [[die]] Landkarte (die) und [[den]] Regenmantel (der)."
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Rosa kauft fürs Frühstück ein",
   "instr": "Ergänze den unbestimmten Artikel im Akkusativ: einen, ein oder eine. Plural ohne Artikel: Schreib einen Strich (-).",
   "source": {
    "chapter": 17,
    "exercise": "2"
   },
   "items": [
    "Rosa kauft [[einen]] Liter Orangensaft (der), [[eine]] Melone (die) und [[ein]] Kilo Äpfel (das).",
    "Sie braucht auch [[-|–]] Eier (Pl.), [[einen]] Camembert (der) und [[eine]] Packung Butter (die).",
    "Für die Kinder nimmt sie [[eine]] Tafel Schokolade (die), [[-|–]] Croissants (Pl.) und [[ein]] Brot (das).",
    "Zum Schluss kauft sie noch [[einen]] Blumenstrauß (der) für den Tisch."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Was hat Karim, was hat er nicht?",
   "instr": "✓ = Karim hat das. ✗ = Karim hat das nicht. Schreib Artikel und Nomen im Akkusativ: ein/einen/eine oder kein/keinen/keine.",
   "source": {
    "chapter": 17,
    "exercise": "3"
   },
   "items": [
    "(✓ der Kühlschrank · ✗ die Spülmaschine) Karim hat [[einen Kühlschrank]], aber [[keine Spülmaschine]].",
    "(✓ das Sofa · ✓ der Teppich · ✗ der Sessel) Er hat [[ein Sofa]] und [[einen Teppich]], aber [[keinen Sessel]].",
    "(✗ das Regal · ✓ die Lampe) Er hat [[kein Regal]]. Er hat nur [[eine Lampe]].",
    "(✗ der Fernseher · ✓ das Radio) Karim hat [[keinen Fernseher]], aber [[ein Radio]].",
    "(✓ die Kaffeemaschine · ✗ der Wasserkocher · ✗ das Bügeleisen) Er hat [[eine Kaffeemaschine]], aber [[keinen Wasserkocher]] und [[kein Bügeleisen]].",
    "(✗ die Pflanzen, Pl. · ✓ der Spiegel) Karim hat [[keine Pflanzen]], aber [[einen Spiegel]]."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Ein Morgen bei Familie Okafor",
   "instr": "Wer macht was? Ergänze den Artikel im Nominativ oder Akkusativ.",
   "source": {
    "chapter": 17,
    "exercise": "4"
   },
   "items": [
    "(der Vater, der Kaffee, die Tochter, der Tisch) [[^Der]] Vater kocht [[^den]] Kaffee. [[^Die]] Tochter deckt [[^den]] Tisch.",
    "(das Baby, die Milch, die Oma, die Zeitung) [[^Das]] Baby trinkt [[^die]] Milch. [[^Die]] Oma liest [[^die]] Zeitung.",
    "(der Sohn, das Handy, die Eltern, der Autoschlüssel) [[^Der]] Sohn sucht [[^das]] Handy. [[^Die]] Eltern suchen [[^den]] Autoschlüssel.",
    "(die Kinder, der Hund, der Hund, das Futter) [[^Die]] Kinder füttern [[^den]] Hund. [[^Der]] Hund frisst [[^das]] Futter."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Wer, wen oder was?",
   "instr": "Ergänze das Fragewort. Achte auf die Antwort: Person oder Sache? Subjekt oder Objekt?",
   "source": {
    "chapter": 17,
    "exercise": "5"
   },
   "items": [
    "[[^Was]] isst du zum Frühstück? – Müsli mit Joghurt.",
    "[[^Wen]] rufst du heute Abend an? – Meinen Bruder.",
    "[[^Wen]] fragst du? – Die Lehrerin.",
    "[[^Was]] suchst du? – Meinen Schlüssel.",
    "[[^Wen]] besucht ihr am Sonntag? – Unsere Großeltern.",
    "[[^Was]] hörst du gern? – Jazz und Reggae.",
    "[[^Wen]] lädst du zur Party ein? – Alle Nachbarn.",
    "[[^Was]] brauchst du für den Kuchen? – Mehl, Eier und Zucker.",
    "[[^Wer]] kommt heute Abend? – Meine Tante aus Mombasa.",
    "[[^Wer]] hat meinen Kuli? – Der Junge da hinten."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Sätze bauen",
   "instr": "Schreib einen Satz mit dem bestimmten Artikel. Beginne mit der Person und konjugiere das Verb.",
   "source": {
    "chapter": 17,
    "exercise": "6"
   },
   "items": [
    {
     "q": "ich · bestellen · Suppe (die)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bestelle die Suppe"
     ]
    },
    {
     "q": "ich · suchen · Schlüssel (der)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich suche den Schlüssel"
     ]
    },
    {
     "q": "ich · öffnen · Fenster (das)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich öffne das Fenster"
     ]
    },
    {
     "q": "ich · putzen · Bad (das)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich putze das Bad"
     ]
    },
    {
     "q": "ich · besuchen · Zoo (der)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich besuche den Zoo"
     ]
    },
    {
     "q": "ich · nehmen · Taxi (das)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich nehme das Taxi"
     ]
    },
    {
     "q": "wir · bestellen · Taxi (das)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir bestellen das Taxi"
     ]
    },
    {
     "q": "wir · suchen · Fotos (Pl.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir suchen die Fotos"
     ]
    },
    {
     "q": "wir · öffnen · Kühlschrank (der)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir öffnen den Kühlschrank"
     ]
    },
    {
     "q": "wir · putzen · Fenster (das)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir putzen das Fenster"
     ]
    },
    {
     "q": "wir · besuchen · Zoo (der)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir besuchen den Zoo"
     ]
    },
    {
     "q": "wir · nehmen · Schlüssel (der)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir nehmen den Schlüssel"
     ]
    },
    {
     "q": "meine Eltern · bestellen · Suppe (die)",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Eltern bestellen die Suppe"
     ]
    },
    {
     "q": "meine Eltern · suchen · Zoo (der)",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Eltern suchen den Zoo"
     ]
    },
    {
     "q": "meine Eltern · öffnen · Fenster (das)",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Eltern öffnen das Fenster"
     ]
    },
    {
     "q": "meine Eltern · putzen · Kühlschrank (der)",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Eltern putzen den Kühlschrank"
     ]
    },
    {
     "q": "meine Eltern · besuchen · Zoo (der)",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Eltern besuchen den Zoo"
     ]
    },
    {
     "q": "meine Eltern · nehmen · Fotos (Pl.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Eltern nehmen die Fotos"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "cases",
   "title": "Subjekt oder Objekt?",
   "instr": "Tippe auf jeden markierten Satzteil, bis die richtige Farbe erscheint: Nominativ (Subjekt) oder Akkusativ (Objekt).",
   "source": {
    "chapter": 17,
    "exercise": "7"
   },
   "items": [
    "{n:Wir} kaufen {a:Teller}. {a:Die Teller} findet {n:mein Mann} sehr schön.",
    "{n:Wir} haben {a:einen Hund} und {a:eine Katze}. {n:Die Kinder} lieben {a:die Tiere}.",
    "{n:Der Trainer} lobt {a:die Spielerin}.",
    "{a:Den Kuchen} isst {n:Oma} nicht. Möchtest {n:du} {a:das Eis}?",
    "{n:Ich} bezahle {a:das Taxi}, {a:die Pizza} bezahlst {n:du}.",
    "{n:Der Hund} sieht {a:den Briefträger}.",
    "{n:Meine Schwester} besucht {a:ihre Freundin}.",
    "{a:Den Schlüssel} findet {n:Papa} nicht.",
    "{n:Die Kinder} essen {a:die Bananen}, {a:den Apfel} frisst {n:das Pony}.",
    "Kennst {n:du} {a:meinen Bruder}?",
    "Hier gibt {n:es} {a:einen Park} und {a:ein Schwimmbad}."
   ]
  },
  {
   "id": "u8",
   "type": "fill",
   "title": "Mein Zimmer im Wohnheim",
   "instr": "Ergänze die Artikel im Nominativ oder Akkusativ (der/den, ein/einen, kein/keinen …). Plural ohne Artikel: Schreib einen Strich (-). Hilfe: das Zimmer, der Schreibtisch, das Bett, die Regale (Pl.), der Schrank, die Küche, der Balkon, der Kaffee, der Drucker, das Fahrrad, die Stadt, die Flasche.",
   "source": {
    "chapter": 17,
    "exercise": "8"
   },
   "items": [
    "Lieber Kato, jetzt habe ich endlich [[ein]] Zimmer im Studentenwohnheim! [[Das]] Zimmer ist klein, aber hell.",
    "Ich habe [[einen]] Schreibtisch, [[ein]] Bett und [[-|–]] Regale. Aber ich habe [[keinen]] Schrank – das ist ein Problem!",
    "[[Den]] Schreibtisch finde ich super, aber [[das]] Bett ist ein bisschen hart.",
    "Auf meiner Etage gibt es [[eine]] Küche und [[einen]] Balkon. [[Die]] Küche teilen wir zu acht.",
    "[[Der]] Balkon ist mein Lieblingsplatz. Dort trinke ich morgens [[einen]] Kaffee.",
    "Meine Nachbarin Wanjiru hat [[einen]] Drucker und [[ein]] Fahrrad. [[Den]] Drucker darf ich benutzen, [[das]] Fahrrad leider nicht.",
    "Besuchst du mich bald? Dann zeige ich dir [[das]] Zimmer und [[die]] Stadt. Bring bitte [[eine]] Flasche Apfelsaft mit! Liebe Grüße, Lena"
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining 1: Doch, ich habe …",
   "instr": "Jemand glaubt, du hast etwas nicht. Antworte mit Doch. Schreib nur Artikel und Nomen.",
   "source": {
    "chapter": 17,
    "training": "Akkusativ 1"
   },
   "items": [
    {
     "q": "Hast du keinen Kalender?",
     "pre": "Doch, ich habe",
     "end": ".",
     "ok": [
      "einen Kalender"
     ]
    },
    {
     "q": "Hast du keinen Ausweis?",
     "pre": "Doch, ich habe",
     "end": ".",
     "ok": [
      "einen Ausweis"
     ]
    },
    {
     "q": "Hast du keine Brille?",
     "pre": "Doch, ich habe",
     "end": ".",
     "ok": [
      "eine Brille"
     ]
    },
    {
     "q": "Hast du kein Ladekabel?",
     "pre": "Doch, ich habe",
     "end": ".",
     "ok": [
      "ein Ladekabel"
     ]
    },
    {
     "q": "Hast du keinen Rucksack?",
     "pre": "Doch, ich habe",
     "end": ".",
     "ok": [
      "einen Rucksack"
     ]
    },
    {
     "q": "Hast du keine Uhr?",
     "pre": "Doch, ich habe",
     "end": ".",
     "ok": [
      "eine Uhr"
     ]
    },
    {
     "q": "Hast du kein Wörterbuch?",
     "pre": "Doch, ich habe",
     "end": ".",
     "ok": [
      "ein Wörterbuch"
     ]
    },
    {
     "q": "Hast du keinen Fahrschein?",
     "pre": "Doch, ich habe",
     "end": ".",
     "ok": [
      "einen Fahrschein"
     ]
    },
    {
     "q": "Hast du keine Taschenlampe?",
     "pre": "Doch, ich habe",
     "end": ".",
     "ok": [
      "eine Taschenlampe"
     ]
    },
    {
     "q": "Hast du keine Kopfhörer?",
     "pre": "Doch, ich habe",
     "end": ".",
     "ok": [
      "Kopfhörer"
     ]
    },
    {
     "q": "Hast du keine Briefmarken?",
     "pre": "Doch, ich habe",
     "end": ".",
     "ok": [
      "Briefmarken"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Sprechtraining 2: Der ist toll. Den nehme ich.",
   "instr": "Antworte ohne Nomen: Der/Das/Die ist toll (Plural: sind toll). Den/Das/Die nehme ich.",
   "source": {
    "chapter": 17,
    "training": "Akkusativ 2"
   },
   "items": [
    {
     "q": "Wie findest du den Pullover?",
     "pre": "",
     "end": ".",
     "ok": [
      "Der ist toll. Den nehme ich."
     ]
    },
    {
     "q": "Wie findest du das Kleid?",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist toll. Das nehme ich."
     ]
    },
    {
     "q": "Wie findest du die Mütze?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die ist toll. Die nehme ich."
     ]
    },
    {
     "q": "Wie findest du den Gürtel?",
     "pre": "",
     "end": ".",
     "ok": [
      "Der ist toll. Den nehme ich."
     ]
    },
    {
     "q": "Wie findest du das Sofa?",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist toll. Das nehme ich."
     ]
    },
    {
     "q": "Wie findest du die Lampe?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die ist toll. Die nehme ich."
     ]
    },
    {
     "q": "Wie findest du die Stiefel?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die sind toll. Die nehme ich."
     ]
    },
    {
     "q": "Wie findest du den Rucksack?",
     "pre": "",
     "end": ".",
     "ok": [
      "Der ist toll. Den nehme ich."
     ]
    },
    {
     "q": "Wie findest du die Brille?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die ist toll. Die nehme ich."
     ]
    },
    {
     "q": "Wie findest du das Kissen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist toll. Das nehme ich."
     ]
    },
    {
     "q": "Wie findest du die Socken?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die sind toll. Die nehme ich."
     ]
    },
    {
     "q": "Wie findest du den Teppich?",
     "pre": "",
     "end": ".",
     "ok": [
      "Der ist toll. Den nehme ich."
     ]
    }
   ]
  },
  {
   "id": "t3",
   "type": "type",
   "title": "Sprechtraining 3: Das möchte ich!",
   "instr": "Im Möbelhaus gefällt dir genau dieses Stück. Sag: Ich möchte … Schreib den bestimmten Artikel im Akkusativ und das Nomen.",
   "source": {
    "chapter": 17,
    "training": "Akkusativ 3"
   },
   "items": [
    {
     "q": "Der Tisch ist praktisch.",
     "pre": "Ich möchte",
     "end": ".",
     "ok": [
      "den Tisch"
     ]
    },
    {
     "q": "Der Sessel ist bequem.",
     "pre": "Ich möchte",
     "end": ".",
     "ok": [
      "den Sessel"
     ]
    },
    {
     "q": "Das Regal ist stabil.",
     "pre": "Ich möchte",
     "end": ".",
     "ok": [
      "das Regal"
     ]
    },
    {
     "q": "Die Lampe ist hübsch.",
     "pre": "Ich möchte",
     "end": ".",
     "ok": [
      "die Lampe"
     ]
    },
    {
     "q": "Der Spiegel ist groß.",
     "pre": "Ich möchte",
     "end": ".",
     "ok": [
      "den Spiegel"
     ]
    },
    {
     "q": "Die Kissen sind weich.",
     "pre": "Ich möchte",
     "end": ".",
     "ok": [
      "die Kissen"
     ]
    },
    {
     "q": "Die Uhr ist originell.",
     "pre": "Ich möchte",
     "end": ".",
     "ok": [
      "die Uhr"
     ]
    },
    {
     "q": "Das Bild ist bunt.",
     "pre": "Ich möchte",
     "end": ".",
     "ok": [
      "das Bild"
     ]
    },
    {
     "q": "Die Vorhänge sind elegant.",
     "pre": "Ich möchte",
     "end": ".",
     "ok": [
      "die Vorhänge"
     ]
    },
    {
     "q": "Der Schrank ist günstig.",
     "pre": "Ich möchte",
     "end": ".",
     "ok": [
      "den Schrank"
     ]
    },
    {
     "q": "Das Bett ist breit.",
     "pre": "Ich möchte",
     "end": ".",
     "ok": [
      "das Bett"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sag es mit Akkusativ",
  "intro": "Drei Runden: Antworte mit Doch, sag deine Meinung ohne Nomen, und sag, was du nimmst. Achte auf maskuline Nomen!",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du keinen Schal?"
     ]
    ],
    "say": "Doch, ich habe {a:einen Schal}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du keine Regenjacke?"
     ]
    ],
    "say": "Doch, ich habe {a:eine Regenjacke}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du kein Fahrrad?"
     ]
    ],
    "say": "Doch, ich habe {a:ein Fahrrad}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du keinen Führerschein?"
     ]
    ],
    "say": "Doch, ich habe {a:einen Führerschein}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du keine Kamera?"
     ]
    ],
    "say": "Doch, ich habe {a:eine Kamera}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du kein Zelt?"
     ]
    ],
    "say": "Doch, ich habe {a:ein Zelt}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du keinen Drucker?"
     ]
    ],
    "say": "Doch, ich habe {a:einen Drucker}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du keine Sonnenbrille?"
     ]
    ],
    "say": "Doch, ich habe {a:eine Sonnenbrille}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du keinen Wecker?"
     ]
    ],
    "say": "Doch, ich habe {a:einen Wecker}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du keine Gummistiefel?"
     ]
    ],
    "say": "Doch, ich habe {a:Gummistiefel}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du keine Batterien?"
     ]
    ],
    "say": "Doch, ich habe {a:Batterien}."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "Wie findest du den Hut?"
     ]
    ],
    "say": "{n:Der} ist toll. {a:Den} nehme ich."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "Wie findest du die Bluse?"
     ]
    ],
    "say": "{n:Die} ist toll. {a:Die} nehme ich."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "Wie findest du das Hemd?"
     ]
    ],
    "say": "{n:Das} ist toll. {a:Das} nehme ich."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "Wie findest du den Koffer?"
     ]
    ],
    "say": "{n:Der} ist toll. {a:Den} nehme ich."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "Wie findest du die Kette?"
     ]
    ],
    "say": "{n:Die} ist toll. {a:Die} nehme ich."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "Wie findest du den Sonnenschirm?"
     ]
    ],
    "say": "{n:Der} ist toll. {a:Den} nehme ich."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "Wie findest du das Spiel?"
     ]
    ],
    "say": "{n:Das} ist toll. {a:Das} nehme ich."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "Wie findest du die Sandalen?"
     ]
    ],
    "say": "{n:Die} sind toll. {a:Die} nehme ich."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "Wie findest du den Rock?"
     ]
    ],
    "say": "{n:Der} ist toll. {a:Den} nehme ich."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "Wie findest du die Tasse?"
     ]
    ],
    "say": "{n:Die} ist toll. {a:Die} nehme ich."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "Wie findest du die Ohrringe?"
     ]
    ],
    "say": "{n:Die} sind toll. {a:Die} nehme ich."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "Wie findest du den Wecker?"
     ]
    ],
    "say": "{n:Der} ist toll. {a:Den} nehme ich."
   },
   {
    "cue": [
     [
      "x",
      "armchair",
      "Der Stuhl ist bequem."
     ]
    ],
    "say": "Ich nehme {a:den Stuhl}."
   },
   {
    "cue": [
     [
      "x",
      "armchair",
      "Die Kommode ist schön."
     ]
    ],
    "say": "Ich nehme {a:die Kommode}."
   },
   {
    "cue": [
     [
      "x",
      "armchair",
      "Das Sofa ist gemütlich."
     ]
    ],
    "say": "Ich nehme {a:das Sofa}."
   },
   {
    "cue": [
     [
      "x",
      "armchair",
      "Der Teppich ist weich."
     ]
    ],
    "say": "Ich nehme {a:den Teppich}."
   },
   {
    "cue": [
     [
      "x",
      "armchair",
      "Die Vase ist elegant."
     ]
    ],
    "say": "Ich nehme {a:die Vase}."
   },
   {
    "cue": [
     [
      "x",
      "armchair",
      "Das Poster ist lustig."
     ]
    ],
    "say": "Ich nehme {a:das Poster}."
   },
   {
    "cue": [
     [
      "x",
      "armchair",
      "Die Gläser sind billig."
     ]
    ],
    "say": "Ich nehme {a:die Gläser}."
   },
   {
    "cue": [
     [
      "x",
      "armchair",
      "Der Hocker ist praktisch."
     ]
    ],
    "say": "Ich nehme {a:den Hocker}."
   },
   {
    "cue": [
     [
      "x",
      "armchair",
      "Die Decke ist warm."
     ]
    ],
    "say": "Ich nehme {a:die Decke}."
   },
   {
    "cue": [
     [
      "x",
      "armchair",
      "Die Handtücher sind flauschig."
     ]
    ],
    "say": "Ich nehme {a:die Handtücher}."
   },
   {
    "cue": [
     [
      "x",
      "armchair",
      "Der Kaffeebecher ist witzig."
     ]
    ],
    "say": "Ich nehme {a:den Kaffeebecher}."
   }
  ]
 },
 "source": {
  "chapter": 17,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky() + K.tree(420, 300, 1.05) +
    `<path d="M400 168q-60 -6 -110 4" stroke="var(--wood)" stroke-width="8" stroke-linecap="round"/>` + K.bird(318, 156, 'var(--akk)') +
    K.shadow(170, 40) + K.cat(170, 326, { s: 1.35 }) +
    K.arrow('M190 226Q250 170 296 162', 'var(--faint)') +
    K.tag(170, 168, 'Wer? die Katze', 'nom') + K.tag(318, 112, 'Wen? den Vogel', 'akk'),
    'Eine Katze sitzt unter einem Baum und sieht einen Vogel auf dem Ast.') }));
