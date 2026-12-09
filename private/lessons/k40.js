/* Kapitel 40 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 40,
 "level": "A2",
 "group": "Adjektive und Vergleiche",
 "title": "Adjektivendungen im Nominativ und Akkusativ",
 "kicker": "ein warmer Mantel, den warmen Mantel",
 "intro": "Steht ein Adjektiv <b>vor</b> dem Nomen, bekommt es eine Endung – mindestens <b>-e</b>. Welche Endung? Das zeigt das <b>Signal</b>: Steht es schon am Artikel (der, das, den), reicht -e oder -en. Fehlt es am Artikel (ein), trägt das Adjektiv das Signal: ein warm<b>er</b> Mantel.",
 "hero": "Das ist ein rot{e:es} Auto – und das Auto ist rot.",
 "lemmas": {
  "rotes": "rot",
  "warmer": "warm",
  "warmen": "warm",
  "neues": "neu",
  "neue": "neu",
  "bunten": "bunt",
  "bunte": "bunt"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Mit oder ohne Endung?",
   "min": "14rem",
   "items": [
    {
     "t": "rechts vom Nomen: keine Endung",
     "k": "f",
     "icon": "minus",
     "p": "Das Adjektiv steht nach sein, werden, finden … – also hinter dem Nomen.",
     "ex": "Der Mantel ist warm. Die Socken sind bunt. Ich finde das Hemd schön."
    },
    {
     "t": "links vom Nomen: immer eine Endung",
     "k": "ac",
     "icon": "plus",
     "p": "Das Adjektiv steht zwischen Artikel und Nomen. Es hat immer mindestens ein -e.",
     "ex": "der warm{e:e} Mantel · ein warm{e:er} Mantel · bunt{e:e} Socken"
    }
   ]
  },
  {
   "type": "cards",
   "title": "Das Signal steht einmal",
   "min": "14rem",
   "items": [
    {
     "t": "Signal am Artikel",
     "k": "n",
     "icon": "flag",
     "p": "der, das, die, den zeigen schon Genus und Kasus (r, s, e, n). Das Adjektiv bekommt nur -e oder -en.",
     "ex": "de{e:r} warme Mantel · da{e:s} neue Hemd · de{e:n} warmen Mantel"
    },
    {
     "t": "Signal am Adjektiv",
     "k": "a",
     "icon": "flag",
     "p": "ein (maskulin Nominativ, neutral) und kein Artikel im Plural zeigen nichts. Dann trägt das Adjektiv das Signal.",
     "ex": "ein warm{e:er} Mantel · ein neu{e:es} Hemd · bunt{e:e} Socken"
    }
   ],
   "foot": "Vergleiche: de<b>r</b> warme Mantel – ein warme<b>r</b> Mantel. Das r steht nur einmal: entweder am Artikel oder am Adjektiv."
  },
  {
   "type": "grid",
   "title": "Die Endungen im Überblick",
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
     "der warm{e:e} Mantel",
     "das neu{e:e} Hemd",
     "die rot{e:e} Mütze",
     "die bunt{e:en} Socken"
    ],
    [
     "",
     "ein warm{e:er} Mantel",
     "ein neu{e:es} Hemd",
     "eine rot{e:e} Mütze",
     "– bunt{e:e} Socken"
    ],
    [
     "",
     "kein warm{e:er} Mantel",
     "kein neu{e:es} Hemd",
     "keine rot{e:e} Mütze",
     "keine bunt{e:en} Socken"
    ],
    [
     "Akkusativ",
     "den warm{e:en} Mantel",
     "das neu{e:e} Hemd",
     "die rot{e:e} Mütze",
     "die bunt{e:en} Socken"
    ],
    [
     "",
     "einen warm{e:en} Mantel",
     "ein neu{e:es} Hemd",
     "eine rot{e:e} Mütze",
     "– bunt{e:e} Socken"
    ],
    [
     "",
     "keinen warm{e:en} Mantel",
     "kein neu{e:es} Hemd",
     "keine rot{e:e} Mütze",
     "keine bunt{e:en} Socken"
    ]
   ],
   "hl": [
    3,
    4,
    5
   ],
   "foot": "Neutral, feminin und Plural: Nominativ und Akkusativ sind gleich. Nur maskulin ändert sich im Akkusativ."
  },
  {
   "type": "cards",
   "title": "Drei Regeln, die immer helfen",
   "min": "13rem",
   "items": [
    {
     "t": "Akkusativ maskulin: -en",
     "k": "a",
     "icon": "circle-check",
     "p": "Nach den, einen, keinen, meinen … hat das Adjektiv immer -en.",
     "ex": "Ich suche {a:einen} warm{e:en} Mantel. Ich nehme {a:den} warm{e:en} Mantel."
    },
    {
     "t": "Plural: -en oder -e",
     "k": "d",
     "icon": "circle-check",
     "p": "Mit Artikel (die, keine, meine …) -en. Ohne Artikel trägt das Adjektiv das Signal -e.",
     "ex": "die bunt{e:en} Socken · keine bunt{e:en} Socken · bunt{e:e} Socken"
    },
    {
     "t": "mein, dein, sein, ihr, unser … wie kein",
     "k": "n",
     "icon": "circle-check",
     "p": "Possessivartikel haben dieselben Endungen wie kein.",
     "ex": "mein warm{e:er} Mantel · unser neu{e:es} Hemd · ihre bunt{e:en} Socken"
    }
   ]
  },
  {
   "type": "merk",
   "text": "Links vom Nomen: mindestens {e:-e}. Das Signal (r, s, e, n) steht {e:einmal} – am Artikel oder am Adjektiv."
  },
  {
   "type": "note",
   "title": "Zwei Adjektive hintereinander",
   "text": "Beide bekommen dieselbe Endung: ein klein{e:es} grün{e:es} Auto · den lang{e:en} schwarz{e:en} Schal."
  },
  {
   "type": "note",
   "title": "Besondere Adjektive",
   "text": "Manche verlieren ein e: teuer → ein {e:teures} Handy, dunkel → eine {e:dunkle} Jacke. hoch → ein {e:hoher} Turm (ohne c). Ohne Endung bleiben lila, rosa, prima: ein lila Kleid."
  },
  {
   "type": "cards",
   "title": "Häufige Frage: Warum so viele Endungen?",
   "min": "16rem",
   "items": [
    {
     "t": "Die Endung zeigt, was der Artikel nicht zeigt",
     "k": "b",
     "icon": "circle-help",
     "p": "Im Deutschen muss man Genus (der/das/die), Kasus und Singular/Plural sehen. Zeigt der Artikel das schon, bleibt das Adjektiv bei -e/-en. Zeigt der Artikel es nicht, übernimmt das Adjektiv die Aufgabe. So gibt es nur wenige echte Signal-Endungen: -er, -es, -e, -en.",
     "ex": "der → ein warm{e:er} · das → ein neu{e:es} · die (Plural) → bunt{e:e}"
    }
   ],
   "foot": "Die Endungen im Dativ kommen in Kapitel 41. Wie der, ein und kein selbst in beiden Fällen aussehen, zeigt Kapitel 17."
  }
 ],
 "examples": [
  "Das ist ein warm{e:er} Mantel.",
  "Ich kaufe den warm{e:en} Mantel.",
  "Die rot{e:e} Mütze gehört Amara.",
  "Kato hat ein neu{e:es} Hemd.",
  "Hast du keine bunt{e:en} Socken?",
  "Wir suchen einen ruhig{e:en} Platz.",
  "Unser Hotel ist ruhig."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "fill",
   "title": "Ist das der …? – Ja, das ist ein …",
   "instr": "Nominativ: Ergänze die Endung – zuerst nach der/das/die, dann nach ein/eine oder ohne Artikel.",
   "source": {
    "chapter": 40,
    "exercise": "1"
   },
   "items": [
    "• Ist das der freundlich[[e]] Trainer? • Ja, das ist ein freundlich[[er]] Trainer.",
    "• Ist das die neu[[e]] Brille? • Ja, das ist eine neu[[e]] Brille.",
    "• Ist das das schnell[[e]] Fahrrad? • Ja, das ist ein schnell[[es]] Fahrrad.",
    "• Sind das die billig[[en]] Teller? • Ja, das sind billig[[e]] Teller.",
    "• Ist das der lecker[[e]] Kuchen? • Ja, das ist ein lecker[[er]] Kuchen.",
    "• Ist das das hell[[e]] Zimmer? • Ja, das ist ein hell[[es]] Zimmer.",
    "• Sind das die laut[[en]] Nachbarn? • Ja, das sind laut[[e]] Nachbarn.",
    "• Ist das die modern[[e]] Lampe? • Ja, das ist eine modern[[e]] Lampe.",
    "• Ist das das ruhig[[e]] Hotel? • Ja, das ist ein ruhig[[es]] Hotel.",
    "• Ist das der alt[[e]] Koffer? • Ja, das ist ein alt[[er]] Koffer."
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Wir brauchen … – Nimmst du …?",
   "instr": "Akkusativ: Ergänze die Endung – zuerst nach ein/eine oder ohne Artikel, dann nach den/das/die.",
   "source": {
    "chapter": 40,
    "exercise": "2"
   },
   "items": [
    "• Wir brauchen einen weich[[en]] Teppich. • Nimmst du den weich[[en]] Teppich?",
    "• Wir brauchen eine leicht[[e]] Pfanne. • Nimmst du die leicht[[e]] Pfanne?",
    "• Wir brauchen ein breit[[es]] Bett. • Nimmst du das breit[[e]] Bett?",
    "• Wir brauchen elegant[[e]] Gläser. • Nimmst du die elegant[[en]] Gläser?",
    "• Wir brauchen einen billig[[en]] Toaster. • Nimmst du den billig[[en]] Toaster?",
    "• Wir brauchen ein praktisch[[es]] Regal. • Nimmst du das praktisch[[e]] Regal?"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Unsere Haustiere",
   "instr": "Ergänze die Endung. Hat das Adjektiv keine Endung (rechts vom Nomen), schreib einen Strich (-) oder lass die Lücke leer.",
   "source": {
    "chapter": 40,
    "exercise": "3"
   },
   "items": [
    "Maskulin, Nominativ: Unser Hamster ist gar nicht schüchtern[[-|–|]]. Er ist ein neugierig[[er]] Hamster. Der neugierig[[e]] Hamster heißt Krümel. Jeden Abend läuft unser neugierig[[er]] Hamster durch die Küche.",
    "Neutral, Nominativ: Das Pferd ist stark[[-|–|]]. Es ist ein braun[[es]] Pferd mit einem weißen Fleck. Das braun[[e]] Pferd frisst gern Karotten. Mein braun[[es]] Pferd heißt Fuchs.",
    "Feminin, Nominativ: Die Schildkröte ist langsam[[-|–|]]. Eine langsam[[e]] Schildkröte kommt nie pünktlich. Die langsam[[e]] Schildkröte wohnt im Garten. Unsere langsam[[e]] Schildkröte ist schon 40 Jahre alt.",
    "Plural, Nominativ: Die Fische sind bunt[[-|–|]]. Die bunt[[en]] Fische schwimmen im Aquarium. Bunt[[e]] Fische sind keine langweilig[[en]] Haustiere.",
    "Akkusativ: Wir füttern den neugierig[[en]] Hamster, das braun[[e]] Pferd, die langsam[[e]] Schildkröte und die bunt[[en]] Fische. Viele Kinder wünschen sich einen neugierig[[en]] Hamster, ein braun[[es]] Pferd, eine langsam[[e]] Schildkröte oder bunt[[e]] Fische. Ich liebe meinen neugierig[[en]] Hamster, mein braun[[es]] Pferd, meine langsam[[e]] Schildkröte und meine bunt[[en]] Fische."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "fill",
   "title": "Im Sportgeschäft",
   "instr": "Nominativ oder Akkusativ? Ergänze die Endung. Keine Endung? Schreib einen Strich (-) oder lass die Lücke leer.",
   "source": {
    "chapter": 40,
    "exercise": "4"
   },
   "items": [
    "Kunde: Guten Tag, ich brauche einen warm[[en]] Pullover.",
    "Verkäufer: Einen warm[[en]] Pullover? Wie gefällt Ihnen der dick[[e]] grau[[e]] Pullover hier?",
    "Kunde: Hm, den dick[[en]] Pullover finde ich zu schwer. Haben Sie auch eine leicht[[e]] Jacke?",
    "Verkäufer: Ja, die grün[[e]] Jacke hier ist sehr leicht[[-|–|]].",
    "Kunde: Super, ich nehme die grün[[e]] Jacke. Und ich brauche noch ein bequem[[es]] T-Shirt.",
    "Verkäufer: Wie finden Sie das schwarz[[e]] T-Shirt? – Kunde: Gut, aber ein weiß[[es]] T-Shirt wäre mir lieber.",
    "Verkäufer: Brauchen Sie vielleicht auch neu[[e]] Laufschuhe? – Kunde: Ja! Ich probiere die blau[[en]] Laufschuhe an."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Der neue Job",
   "instr": "Nominativ oder Akkusativ? Ergänze die Endung, wenn nötig. Keine Endung? Schreib einen Strich (-) oder lass die Lücke leer.",
   "source": {
    "chapter": 40,
    "exercise": "5"
   },
   "items": [
    "Liebe Ronja, ich habe einen neu[[en]] Job!",
    "Mein Büro ist hell[[-|–|]] und gar nicht laut.",
    "Wir haben einen groß[[en]] Besprechungsraum, eine klein[[e]] Kantine und eine schön[[e]] Dachterrasse.",
    "Mein Chef ist ein freundlich[[er]] Mann, und meine Kolleginnen sind nett[[-|–|]].",
    "Nur der Kaffee ist ein echt[[es]] Problem: Die alt[[e]] Kaffeemaschine ist immer kaputt.",
    "Wir wollen jetzt eine neu[[e]] Maschine kaufen. Viele Grüße, Samira"
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Ja, das ist ein …",
   "instr": "Antworte mit ein/eine – oder ohne Artikel im Plural. Achte auf die Endung.",
   "source": {
    "chapter": 40,
    "training": "Nominativ: der → ein"
   },
   "items": [
    {
     "q": "Ist das der freundliche Busfahrer?",
     "pre": "Ja, das ist",
     "end": ".",
     "ok": [
      "ein freundlicher Busfahrer"
     ]
    },
    {
     "q": "Ist das die neue Bäckerei?",
     "pre": "Ja, das ist",
     "end": ".",
     "ok": [
      "eine neue Bäckerei"
     ]
    },
    {
     "q": "Ist das das gemütliche Café?",
     "pre": "Ja, das ist",
     "end": ".",
     "ok": [
      "ein gemütliches Café"
     ]
    },
    {
     "q": "Sind das die bequemen Turnschuhe?",
     "pre": "Ja, das sind",
     "end": ".",
     "ok": [
      "bequeme Turnschuhe"
     ]
    },
    {
     "q": "Ist das der schnelle Zug?",
     "pre": "Ja, das ist",
     "end": ".",
     "ok": [
      "ein schneller Zug"
     ]
    },
    {
     "q": "Ist das das kleine Restaurant?",
     "pre": "Ja, das ist",
     "end": ".",
     "ok": [
      "ein kleines Restaurant"
     ]
    },
    {
     "q": "Sind das die netten Nachbarn?",
     "pre": "Ja, das sind",
     "end": ".",
     "ok": [
      "nette Nachbarn"
     ]
    },
    {
     "q": "Ist das die berühmte Sängerin?",
     "pre": "Ja, das ist",
     "end": ".",
     "ok": [
      "eine berühmte Sängerin"
     ]
    },
    {
     "q": "Ist das der junge Arzt?",
     "pre": "Ja, das ist",
     "end": ".",
     "ok": [
      "ein junger Arzt"
     ]
    },
    {
     "q": "Sind das die hilfsbereiten Kolleginnen?",
     "pre": "Ja, das sind",
     "end": ".",
     "ok": [
      "hilfsbereite Kolleginnen"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Nimmst du den …?",
   "instr": "Frag mit dem bestimmten Artikel im Akkusativ nach. Achte auf die Endung.",
   "source": {
    "chapter": 40,
    "training": "Akkusativ: ein → den"
   },
   "items": [
    {
     "q": "Das ist ein warmer Pullover.",
     "pre": "Nimmst du",
     "end": "?",
     "ok": [
      "den warmen Pullover"
     ]
    },
    {
     "q": "Das ist eine günstige Waschmaschine.",
     "pre": "Nimmst du",
     "end": "?",
     "ok": [
      "die günstige Waschmaschine"
     ]
    },
    {
     "q": "Das ist ein scharfes Messer.",
     "pre": "Nimmst du",
     "end": "?",
     "ok": [
      "das scharfe Messer"
     ]
    },
    {
     "q": "Das sind bunte Handtücher.",
     "pre": "Nimmst du",
     "end": "?",
     "ok": [
      "die bunten Handtücher"
     ]
    },
    {
     "q": "Das ist ein leiser Staubsauger.",
     "pre": "Nimmst du",
     "end": "?",
     "ok": [
      "den leisen Staubsauger"
     ]
    },
    {
     "q": "Das ist eine kleine Kamera.",
     "pre": "Nimmst du",
     "end": "?",
     "ok": [
      "die kleine Kamera"
     ]
    },
    {
     "q": "Das ist ein modernes Handy.",
     "pre": "Nimmst du",
     "end": "?",
     "ok": [
      "das moderne Handy"
     ]
    },
    {
     "q": "Das sind gute Kopfhörer.",
     "pre": "Nimmst du",
     "end": "?",
     "ok": [
      "die guten Kopfhörer"
     ]
    },
    {
     "q": "Das ist ein starker Mixer.",
     "pre": "Nimmst du",
     "end": "?",
     "ok": [
      "den starken Mixer"
     ]
    },
    {
     "q": "Das ist eine dicke Decke.",
     "pre": "Nimmst du",
     "end": "?",
     "ok": [
      "die dicke Decke"
     ]
    }
   ]
  },
  {
   "id": "p6-1",
   "type": "fill",
   "title": "Würfelspiel A, Runde 1: Was ist im Schaufenster?",
   "instr": "Nominativ: Schreib das Adjektiv mit der richtigen Endung – zuerst nach ein/eine (oder ohne Artikel), dann nach der/die/das.",
   "source": {
    "partner": "P6",
    "exercise": "A1–A17 (Runde 1)"
   },
   "items": [
    "(grün) Im Schaufenster ist ein [[grüner]] Mantel. Der [[grüne]] Mantel ist im Angebot.",
    "(gelb) Im Schaufenster ist eine [[gelbe]] Bluse. Die [[gelbe]] Bluse ist im Angebot.",
    "(braun) Im Schaufenster sind [[braune]] Stiefel. Die [[braunen]] Stiefel sind im Angebot.",
    "(blau) Im Schaufenster ist ein [[blaues]] Hemd. Das [[blaue]] Hemd ist im Angebot.",
    "(grau) Im Schaufenster ist eine [[graue]] Weste. Die [[graue]] Weste ist im Angebot.",
    "(rot) Im Schaufenster ist ein [[roter]] Rock. Der [[rote]] Rock ist im Angebot.",
    "(weiß) Im Schaufenster sind [[weiße]] Sandalen. Die [[weißen]] Sandalen sind im Angebot.",
    "(bunt) Im Schaufenster ist ein [[buntes]] Halstuch. Das [[bunte]] Halstuch ist im Angebot.",
    "(schwarz) Im Schaufenster ist ein [[schwarzer]] Gürtel. Der [[schwarze]] Gürtel ist im Angebot.",
    "(rot) Im Schaufenster ist eine [[rote]] Tasche. Die [[rote]] Tasche ist im Angebot.",
    "(grün) Im Schaufenster ist ein [[grünes]] Kleid. Das [[grüne]] Kleid ist im Angebot.",
    "(grau) Im Schaufenster sind [[graue]] Handschuhe. Die [[grauen]] Handschuhe sind im Angebot.",
    "(braun) Im Schaufenster ist ein [[brauner]] Hut. Der [[braune]] Hut ist im Angebot.",
    "(blau) Im Schaufenster ist eine [[blaue]] Jacke. Die [[blaue]] Jacke ist im Angebot.",
    "(weiß) Im Schaufenster ist ein [[weißes]] Top. Das [[weiße]] Top ist im Angebot.",
    "(gestreift) Im Schaufenster ist ein [[gestreifter]] Schlafanzug. Der [[gestreifte]] Schlafanzug ist im Angebot.",
    "(dunkelblau) Im Schaufenster sind [[dunkelblaue]] Socken. Die [[dunkelblauen]] Socken sind im Angebot."
   ],
   "perGap": true
  },
  {
   "id": "p6-2",
   "type": "fill",
   "title": "Würfelspiel B, Runde 1: Was ist im Schaufenster?",
   "instr": "Nominativ: Schreib das Adjektiv mit der richtigen Endung – zuerst nach ein/eine (oder ohne Artikel), dann nach der/die/das.",
   "source": {
    "partner": "P6",
    "exercise": "B1–B17 (Runde 1)"
   },
   "items": [
    "(gelb) Im Schaufenster ist ein [[gelber]] Schal. Der [[gelbe]] Schal ist im Angebot.",
    "(rot) Im Schaufenster ist eine [[rote]] Mütze. Die [[rote]] Mütze ist im Angebot.",
    "(weiß) Im Schaufenster sind [[weiße]] Turnschuhe. Die [[weißen]] Turnschuhe sind im Angebot.",
    "(grün) Im Schaufenster ist ein [[grünes]] T-Shirt. Das [[grüne]] T-Shirt ist im Angebot.",
    "(grau) Im Schaufenster ist eine [[graue]] Krawatte. Die [[graue]] Krawatte ist im Angebot.",
    "(blau) Im Schaufenster ist ein [[blauer]] Anzug. Der [[blaue]] Anzug ist im Angebot.",
    "(schwarz) Im Schaufenster sind [[schwarze]] Strümpfe. Die [[schwarzen]] Strümpfe sind im Angebot.",
    "(braun) Im Schaufenster ist ein [[braunes]] Kostüm. Das [[braune]] Kostüm ist im Angebot.",
    "(gelb) Im Schaufenster ist ein [[gelber]] Regenmantel. Der [[gelbe]] Regenmantel ist im Angebot.",
    "(grün) Im Schaufenster ist eine [[grüne]] Hose. Die [[grüne]] Hose ist im Angebot.",
    "(weiß) Im Schaufenster ist ein [[weißes]] Nachthemd. Das [[weiße]] Nachthemd ist im Angebot.",
    "(rot) Im Schaufenster sind [[rote]] Shorts. Die [[roten]] Shorts sind im Angebot.",
    "(bunt) Im Schaufenster ist ein [[bunter]] Pullover. Der [[bunte]] Pullover ist im Angebot.",
    "(schwarz) Im Schaufenster ist eine [[schwarze]] Brille. Die [[schwarze]] Brille ist im Angebot.",
    "(silbern) Im Schaufenster ist ein [[silbernes]] Armband. Das [[silberne]] Armband ist im Angebot.",
    "(grau) Im Schaufenster ist ein [[grauer]] Rucksack. Der [[graue]] Rucksack ist im Angebot.",
    "(braun) Im Schaufenster sind [[braune]] Hausschuhe. Die [[braunen]] Hausschuhe sind im Angebot."
   ],
   "perGap": true
  },
  {
   "id": "p6-3",
   "type": "fill",
   "title": "Würfelspiel A, Runde 2: Was suchst du?",
   "instr": "Akkusativ: Schreib das Adjektiv mit der richtigen Endung – zuerst nach einen/ein/eine (oder ohne Artikel), dann nach den/das/die.",
   "source": {
    "partner": "P6",
    "exercise": "A1–A17 (Runde 2)"
   },
   "items": [
    "(grün) Ich suche einen [[grünen]] Mantel. Ich probiere den [[grünen]] Mantel an.",
    "(gelb) Ich suche eine [[gelbe]] Bluse. Ich probiere die [[gelbe]] Bluse an.",
    "(braun) Ich suche [[braune]] Stiefel. Ich probiere die [[braunen]] Stiefel an.",
    "(blau) Ich suche ein [[blaues]] Hemd. Ich probiere das [[blaue]] Hemd an.",
    "(grau) Ich suche eine [[graue]] Weste. Ich probiere die [[graue]] Weste an.",
    "(rot) Ich suche einen [[roten]] Rock. Ich probiere den [[roten]] Rock an.",
    "(weiß) Ich suche [[weiße]] Sandalen. Ich probiere die [[weißen]] Sandalen an.",
    "(bunt) Ich suche ein [[buntes]] Halstuch. Ich probiere das [[bunte]] Halstuch an.",
    "(schwarz) Ich suche einen [[schwarzen]] Gürtel. Ich probiere den [[schwarzen]] Gürtel an.",
    "(rot) Ich suche eine [[rote]] Tasche. Ich probiere die [[rote]] Tasche an.",
    "(grün) Ich suche ein [[grünes]] Kleid. Ich probiere das [[grüne]] Kleid an.",
    "(grau) Ich suche [[graue]] Handschuhe. Ich probiere die [[grauen]] Handschuhe an.",
    "(braun) Ich suche einen [[braunen]] Hut. Ich probiere den [[braunen]] Hut an.",
    "(blau) Ich suche eine [[blaue]] Jacke. Ich probiere die [[blaue]] Jacke an.",
    "(weiß) Ich suche ein [[weißes]] Top. Ich probiere das [[weiße]] Top an.",
    "(gestreift) Ich suche einen [[gestreiften]] Schlafanzug. Ich probiere den [[gestreiften]] Schlafanzug an.",
    "(dunkelblau) Ich suche [[dunkelblaue]] Socken. Ich probiere die [[dunkelblauen]] Socken an."
   ],
   "perGap": true
  },
  {
   "id": "p6-4",
   "type": "fill",
   "title": "Würfelspiel B, Runde 2: Was suchst du?",
   "instr": "Akkusativ: Schreib das Adjektiv mit der richtigen Endung – zuerst nach einen/ein/eine (oder ohne Artikel), dann nach den/das/die.",
   "source": {
    "partner": "P6",
    "exercise": "B1–B17 (Runde 2)"
   },
   "items": [
    "(gelb) Ich suche einen [[gelben]] Schal. Ich probiere den [[gelben]] Schal an.",
    "(rot) Ich suche eine [[rote]] Mütze. Ich probiere die [[rote]] Mütze an.",
    "(weiß) Ich suche [[weiße]] Turnschuhe. Ich probiere die [[weißen]] Turnschuhe an.",
    "(grün) Ich suche ein [[grünes]] T-Shirt. Ich probiere das [[grüne]] T-Shirt an.",
    "(grau) Ich suche eine [[graue]] Krawatte. Ich probiere die [[graue]] Krawatte an.",
    "(blau) Ich suche einen [[blauen]] Anzug. Ich probiere den [[blauen]] Anzug an.",
    "(schwarz) Ich suche [[schwarze]] Strümpfe. Ich probiere die [[schwarzen]] Strümpfe an.",
    "(braun) Ich suche ein [[braunes]] Kostüm. Ich probiere das [[braune]] Kostüm an.",
    "(gelb) Ich suche einen [[gelben]] Regenmantel. Ich probiere den [[gelben]] Regenmantel an.",
    "(grün) Ich suche eine [[grüne]] Hose. Ich probiere die [[grüne]] Hose an.",
    "(weiß) Ich suche ein [[weißes]] Nachthemd. Ich probiere das [[weiße]] Nachthemd an.",
    "(rot) Ich suche [[rote]] Shorts. Ich probiere die [[roten]] Shorts an.",
    "(bunt) Ich suche einen [[bunten]] Pullover. Ich probiere den [[bunten]] Pullover an.",
    "(schwarz) Ich suche eine [[schwarze]] Brille. Ich probiere die [[schwarze]] Brille an.",
    "(silbern) Ich suche ein [[silbernes]] Armband. Ich probiere das [[silberne]] Armband an.",
    "(grau) Ich suche einen [[grauen]] Rucksack. Ich probiere den [[grauen]] Rucksack an.",
    "(braun) Ich suche [[braune]] Hausschuhe. Ich probiere die [[braunen]] Hausschuhe an."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Im Laden",
  "intro": "Karten 1–10: Antworte mit ein/eine. Karten 11–20: Frag mit dem Artikel im Akkusativ nach.",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist das der neue Kellner?"
     ]
    ],
    "say": "Ja, das ist ein neu{e:er} Kellner."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist das die alte Kirche?"
     ]
    ],
    "say": "Ja, das ist eine alt{e:e} Kirche."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist das das teure Auto?"
     ]
    ],
    "say": "Ja, das ist ein teur{e:es} Auto."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Sind das die frischen Brötchen?"
     ]
    ],
    "say": "Ja, das sind frisch{e:e} Brötchen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist das der lustige Clown?"
     ]
    ],
    "say": "Ja, das ist ein lustig{e:er} Clown."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist das das große Stadion?"
     ]
    ],
    "say": "Ja, das ist ein groß{e:es} Stadion."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist das die schwere Kiste?"
     ]
    ],
    "say": "Ja, das ist eine schwer{e:e} Kiste."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Sind das die süßen Katzen?"
     ]
    ],
    "say": "Ja, das sind süß{e:e} Katzen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist das der kalte Saft?"
     ]
    ],
    "say": "Ja, das ist ein kalt{e:er} Saft."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist das das leere Glas?"
     ]
    ],
    "say": "Ja, das ist ein leer{e:es} Glas."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist ein runder Tisch."
     ]
    ],
    "say": "Nimmst du {a:den} rund{e:en} Tisch?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist eine weiche Decke."
     ]
    ],
    "say": "Nimmst du {a:die} weich{e:e} Decke?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist ein buntes Kissen."
     ]
    ],
    "say": "Nimmst du {a:das} bunt{e:e} Kissen?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das sind billige Gläser."
     ]
    ],
    "say": "Nimmst du {a:die} billig{e:en} Gläser?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist ein blauer Rucksack."
     ]
    ],
    "say": "Nimmst du {a:den} blau{e:en} Rucksack?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist eine schicke Uhr."
     ]
    ],
    "say": "Nimmst du {a:die} schick{e:e} Uhr?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist ein kleines Radio."
     ]
    ],
    "say": "Nimmst du {a:das} klein{e:e} Radio?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das sind warme Handschuhe."
     ]
    ],
    "say": "Nimmst du {a:die} warm{e:en} Handschuhe?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist ein grüner Schal."
     ]
    ],
    "say": "Nimmst du {a:den} grün{e:en} Schal?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist eine helle Lampe."
     ]
    ],
    "say": "Nimmst du {a:die} hell{e:e} Lampe?"
   }
  ]
 },
 "source": {
  "chapter": 40,
  "partners": [
   "P6"
  ]
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky() + K.tree(440, 300, 1.15) + K.shadow(200, 90) + K.car(200, 330, 'var(--die)') + K.cat(370, 326, { s: .75, c: 'var(--nom)' }) +
    K.tag(200, 210, 'ein rotes Auto', 'die') + K.tag(370, 240, 'eine kleine Katze', 'nom') + K.tag(440, 60, 'der große Baum', 'akk'),
    'Ein rotes Auto, eine kleine Katze und ein großer Baum.') }));
