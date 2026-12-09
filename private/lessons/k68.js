/* Kapitel 68 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 68,
 "level": "B1",
 "group": "Nomen und Adjektive",
 "title": "Der Genitiv: Wessen …?",
 "kicker": "die Jacke meiner Schwester",
 "intro": "Mit dem <b>Genitiv</b> sagst du, zu wem oder was etwas gehört: <b>Selins</b> Rad, das Dach <b>des Hauses</b>. Die Frage heißt <b>Wessen?</b> Im Alltag sagt man oft <b>von + Dativ</b>, in Texten und in formeller Sprache brauchst du den Genitiv.",
 "hero": "Das ist der Wagen {e:meines Vaters}.",
 "lemmas": {
  "meines": "mein",
  "meiner": "mein",
  "deines": "dein",
  "deiner": "dein",
  "des": "der",
  "eines": "ein",
  "einer": "ein",
  "unseres": "unser",
  "unserer": "unser",
  "wessen": "wer",
  "Wessen": "wer",
  "Vaters": "Vater",
  "Hauses": "Haus",
  "Platzes": "Platz"
 },
 "understand": [
  {
   "type": "dialog",
   "title": "Wem gehört das Rad?",
   "lines": [
    [
     "Kato",
     "Schau mal, da ist Selin. Ist das ihr neues Rad?"
    ],
    [
     "Amara",
     "Nein, das ist nicht {e:Selins} Rad. Das ist das Rad {e:ihres Bruders}."
    ],
    [
     "Kato",
     "Und der Helm? Ist das der Helm {e:ihres Bruders}?"
    ],
    [
     "Amara",
     "Nein, der Helm gehört {e:Selin}. Das ist {e:Selins} Helm."
    ]
   ],
   "foot": "Zwei Arten: Bei einem <b>Namen</b> kommt -s an den Namen (Selin<b>s</b> Rad). Bei einem <b>Nomen</b> steht der Genitiv <b>hinter</b> dem Nomen, mit Artikel (das Rad <b>ihres Bruders</b>)."
  },
  {
   "type": "grid",
   "title": "Die Formen im Genitiv",
   "head": [
    "",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "bestimmter Artikel",
     "de{e:s} Opa{e:s}",
     "de{e:s} Kind{e:es}",
     "de{e:r} Oma",
     "de{e:r} Großeltern"
    ],
    [
     "unbestimmter Artikel",
     "eine{e:s} Opa{e:s}",
     "eine{e:s} Kind{e:es}",
     "eine{e:r} Oma",
     "– (von Großeltern)"
    ],
    [
     "Possessivartikel",
     "meine{e:s} Opa{e:s}",
     "unsere{e:s} Kind{e:es}",
     "ihre{e:r} Oma",
     "deine{e:r} Großeltern"
    ],
    [
     "mit Adjektiv",
     "des nett{e:en} Opas",
     "des klein{e:en} Kindes",
     "der nett{e:en} Oma",
     "der nett{e:en} Großeltern"
    ]
   ],
   "foot": "Maskulin und neutral: Artikel auf <b>-es</b>, Nomen auf <b>-(e)s</b>. Feminin und Plural: Artikel auf <b>-er</b>, das Nomen bleibt gleich. Adjektive enden im Genitiv immer auf <b>-en</b>."
  },
  {
   "type": "merk",
   "text": "Hat der Artikel ein s (de{e:s}, eine{e:s}, meine{e:s}), dann bekommt auch das Nomen ein s: des Bruder{e:s}, meines Onkel{e:s}."
  },
  {
   "type": "cards",
   "title": "-s oder -es?",
   "min": "13rem",
   "items": [
    {
     "t": "-s",
     "k": "n",
     "icon": "type",
     "p": "Bei den meisten Nomen mit zwei oder mehr Silben.",
     "ex": "des Lehrer{e:s}, des Computer{e:s}, des Restaurant{e:s}"
    },
    {
     "t": "-es (Pflicht)",
     "k": "ac",
     "icon": "triangle-alert",
     "p": "Nach <b>s, ß, sch, x, z</b> braucht man ein zusätzliches <b>e</b>.",
     "ex": "des Haus{e:es}, des Fuß{e:es}, des Tisch{e:es}, des Reflex{e:es}, des Platz{e:es}"
    },
    {
     "t": "-es (meistens)",
     "k": "d",
     "icon": "ruler",
     "p": "Bei vielen kurzen Nomen mit nur einer Silbe. Oft geht auch -s.",
     "ex": "des Mann{e:es}, des Kind{e:es}, des Hund{e:es} (auch: des Hunds)"
    },
    {
     "t": "-(e)n: n-Deklination",
     "k": "b",
     "icon": "link",
     "p": "Einige maskuline Nomen bekommen -n oder -en, kein -s. Mehr dazu in Kapitel 69.",
     "ex": "des Kolleg{e:en}, des Nachbar{e:n}, des Herr{e:n}"
    }
   ],
   "foot": "Bus und Kurs enden auf s, also kommt -es dazu. Bei Bus wird das s dabei verdoppelt: des Bus<b>ses</b>. Bei Kurs nicht: des Kurs<b>es</b>."
  },
  {
   "type": "cards",
   "title": "Wo steht der Genitiv?",
   "min": "15rem",
   "items": [
    {
     "t": "Nomen + Genitiv",
     "k": "a",
     "icon": "arrow-right",
     "s": "mit Artikel, danach",
     "p": "Der Genitiv steht <b>hinter</b> dem Nomen. Er hat einen Artikel.",
     "ex": "die Tür {e:des Hauses}, der Name {e:meiner Lehrerin}"
    },
    {
     "t": "Name + s + Nomen",
     "k": "n",
     "icon": "user-round",
     "s": "ohne Artikel, davor",
     "p": "Der Name mit <b>-s</b> steht <b>vor</b> dem Nomen. Das Nomen hat <b>keinen</b> Artikel.",
     "ex": "{e:Kofis} Gitarre, {e:Lenas} Eltern, {e:Deutschlands} Hauptstadt"
    }
   ],
   "foot": "Normalerweise kein Apostroph vor dem -s: Lenas Eltern (besser nicht: Lena’s Eltern)."
  },
  {
   "type": "note",
   "title": "Namen auf -s, -ß, -x, -z",
   "text": "Hier kommt kein zweites s, sondern nur ein Apostroph: Jonas' Wohnung, Felix' Hund, Agnes' Freund, Fritz' Garten."
  },
  {
   "type": "note",
   "title": "Achtung: Plural ohne Artikel",
   "text": "Ohne Artikel sieht man den Genitiv im Plural nicht. Dann nimmst du von + Dativ: die Sorgen {e:von Eltern}, die Meinung {e:von Experten}. Mit Artikel geht der Genitiv: die Sorgen {e:der Eltern}."
  },
  {
   "type": "grid",
   "title": "Genitiv oder von + Dativ?",
   "head": [
    "",
    "Genitiv",
    "von + Dativ"
   ],
   "rows": [
    [
     "Name",
     "Selins Rad",
     "das Rad von Selin"
    ],
    [
     "Nomen",
     "das Rad {e:ihres Bruders}",
     "das Rad {e:von ihrem Bruder}"
    ],
    [
     "Plural",
     "die Zimmer {e:der Kinder}",
     "die Zimmer {e:von den Kindern}"
    ]
   ],
   "foot": "Den Genitiv kann man <b>immer</b> durch <b>von + Dativ</b> ersetzen. Beim Sprechen ist von + Dativ viel häufiger. Den Genitiv bei Nomen hörst du im Alltag selten – du liest ihn aber in Zeitungen, Briefen und Formularen."
  },
  {
   "type": "cards",
   "title": "Die Frage: Wessen?",
   "min": "14rem",
   "items": [
    {
     "t": "Wessen …?",
     "k": "f",
     "icon": "circle-help",
     "p": "Nach dem Genitiv fragst du mit <b>wessen</b>. Danach kommt das Nomen ohne Artikel.",
     "ex": "{e:Wessen} Schlüssel ist das? – Das ist der Schlüssel {e:des Hausmeisters}."
    },
    {
     "t": "Im Alltag",
     "k": "ok",
     "icon": "message-circle",
     "p": "Gesprochen fragt man meistens anders.",
     "ex": "Wem gehört der Schlüssel? – Dem Hausmeister."
    }
   ]
  }
 ],
 "examples": [
  "Das ist das Büro {e:meiner Chefin}.",
  "Der Name {e:des Hotels} ist ziemlich lang.",
  "{e:Kofis} Schwester wohnt in Accra.",
  "Kennst du die Telefonnummer {e:des Arztes}?",
  "Am Ende {e:des Kurses} machen wir eine Party.",
  "Die Hälfte {e:der Gäste} kommt aus Kenia.",
  "{e:Jonas'} Fahrrad steht im Hof.",
  "{e:Wessen} Tasche ist das?"
 ],
 "exercises": [
  {
   "id": "u2",
   "type": "fill",
   "title": "Ergänze den Genitiv",
   "instr": "Ergänze die Endung des Artikels und schreib das Nomen – mit oder ohne -s/-es.",
   "source": {
    "chapter": 68,
    "exercise": "1"
   },
   "items": [
    "(meine Kollegin) Dort hängt die Jacke mein[[er]] [[Kollegin]].",
    "(die Praktikantin) Das ist der Schreibtisch d[[er]] [[Praktikantin]].",
    "(der alte Hausmeister) Wir sitzen in der Werkstatt d[[es]] alten [[Hausmeisters]].",
    "(mein Bruder) Frau Ito ist die Chefin mein[[es]] [[Bruders]].",
    "(das Haus) Das Dach d[[es]] [[Hauses]] ist kaputt.",
    "(die Hotels, Plural) Die Zimmer d[[er]] Hotels sind hier alle klein.",
    "(die Stadt) Der Bürgermeister d[[er]] [[Stadt]] heißt Herr Kühn."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Wem gehört das?",
   "instr": "In der Familie Bauer liegen viele Sachen herum: von Opa Hans, Mama Lucia, Jonas (16) und Emma (4). Schreib, wem es gehört. Benutze den Namen mit Genitiv. Schreib einen ganzen Satz mit Das ist … oder Das sind ….",
   "source": {
    "chapter": 68,
    "exercise": "2"
   },
   "items": [
    {
     "q": "die Lesebrille → Hans",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist Hans' Lesebrille",
      "Das ist Hans’ Lesebrille"
     ]
    },
    {
     "q": "die Handtasche → Lucia",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist Lucias Handtasche"
     ]
    },
    {
     "q": "das Skateboard → Jonas",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist Jonas' Skateboard",
      "Das ist Jonas’ Skateboard"
     ]
    },
    {
     "q": "der Teddybär → Emma",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist Emmas Teddybär"
     ]
    },
    {
     "q": "die Kopfhörer (Plural) → Jonas",
     "pre": "",
     "end": ".",
     "ok": [
      "Das sind Jonas' Kopfhörer",
      "Das sind Jonas’ Kopfhörer"
     ]
    },
    {
     "q": "der Hut → Hans",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist Hans' Hut",
      "Das ist Hans’ Hut"
     ]
    },
    {
     "q": "die Gummistiefel (Plural) → Emma",
     "pre": "",
     "end": ".",
     "ok": [
      "Das sind Emmas Gummistiefel"
     ]
    }
   ],
   "apostrophe": true
  },
  {
   "id": "u1",
   "type": "type",
   "title": "Bilde den Genitiv",
   "instr": "Verbinde die beiden Nomen mit dem Genitiv.",
   "source": {
    "chapter": 68,
    "exercise": "3"
   },
   "items": [
    {
     "q": "der Deckel / die Dose",
     "pre": "",
     "end": "",
     "ok": [
      "der Deckel der Dose"
     ]
    },
    {
     "q": "das Dach / das Haus",
     "pre": "",
     "end": "",
     "ok": [
      "das Dach des Hauses"
     ]
    },
    {
     "q": "die Trainerin / die Spieler (Plural)",
     "pre": "",
     "end": "",
     "ok": [
      "die Trainerin der Spieler"
     ]
    },
    {
     "q": "die Meinung / Leute (Plural, mit Artikel)",
     "pre": "",
     "end": "",
     "ok": [
      "die Meinung der Leute"
     ]
    },
    {
     "q": "der Hund / eine Nachbarin",
     "pre": "",
     "end": "",
     "ok": [
      "der Hund einer Nachbarin"
     ]
    },
    {
     "q": "die Krone / der König",
     "pre": "",
     "end": "",
     "ok": [
      "die Krone des Königs"
     ]
    },
    {
     "q": "eine Kollegin / der Direktor",
     "pre": "",
     "end": "",
     "ok": [
      "eine Kollegin des Direktors"
     ]
    },
    {
     "q": "der Anfang / die Ferien (Plural)",
     "pre": "",
     "end": "",
     "ok": [
      "der Anfang der Ferien"
     ]
    },
    {
     "q": "die Farbe / der Stuhl",
     "pre": "",
     "end": "",
     "ok": [
      "die Farbe des Stuhls",
      "die Farbe des Stuhles"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Genitiv statt von",
   "instr": "Schreib die Sätze neu. Benutze den Genitiv statt von + Dativ. Bei Namen steht der Name mit -s vorne.",
   "source": {
    "chapter": 68,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Die Schwester von meinem Freund hat tolle Locken.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Schwester meines Freundes hat tolle Locken",
      "Die Schwester meines Freunds hat tolle Locken"
     ]
    },
    {
     "q": "Das Fahrrad von Selin ist neuer als meins.",
     "pre": "",
     "end": ".",
     "ok": [
      "Selins Fahrrad ist neuer als meins"
     ]
    },
    {
     "q": "Die Wohnung von Jonas ist größer als mein Zimmer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Jonas' Wohnung ist größer als mein Zimmer",
      "Jonas’ Wohnung ist größer als mein Zimmer"
     ]
    },
    {
     "q": "Die Eltern von meinen Kollegen sind jünger als meine.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Eltern meiner Kollegen sind jünger als meine"
     ]
    },
    {
     "q": "Der Garten von meiner Tante war schöner als unserer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Garten meiner Tante war schöner als unserer"
     ]
    },
    {
     "q": "Das Fenster von seinem Büro ist größer als das Fenster von unserem Büro.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Fenster seines Büros ist größer als das Fenster unseres Büros",
      "Das Fenster seines Büros ist größer als das unseres Büros"
     ]
    },
    {
     "q": "Die Rente von meinem Opa ist höher als die von meiner Oma.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Rente meines Opas ist höher als die meiner Oma",
      "Die Rente meines Opas ist höher als die Rente meiner Oma"
     ]
    },
    {
     "q": "Die Kirschen von unseren Nachbarn sind süßer als unsere.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kirschen unserer Nachbarn sind süßer als unsere"
     ]
    },
    {
     "q": "Aber der Hund von unseren Nachbarn ist lauter als unserer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Aber der Hund unserer Nachbarn ist lauter als unserer"
     ]
    }
   ],
   "apostrophe": true
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Wer ist das?",
   "instr": "Antworte mit dem Genitiv. Benutze die Wörter in Klammern. Bei Namen steht der Name mit -s (oder mit Apostroph) vor dem Nomen.",
   "source": {
    "chapter": 68,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Lio? Wer ist das? (der Sohn / meine Nachbarin)",
     "pre": "Das ist",
     "end": ".",
     "ok": [
      "der Sohn meiner Nachbarin"
     ]
    },
    {
     "q": "Wer ist dieser Herr? (der Besitzer / das Restaurant)",
     "pre": "Das ist",
     "end": ".",
     "ok": [
      "der Besitzer des Restaurants"
     ]
    },
    {
     "q": "Paula? Wer ist das? (die Tochter / Tarik)",
     "pre": "Das ist",
     "end": ".",
     "ok": [
      "Tariks Tochter"
     ]
    },
    {
     "q": "Wer ist diese Frau? (die Trainerin / die Mannschaft)",
     "pre": "Das ist",
     "end": ".",
     "ok": [
      "die Trainerin der Mannschaft"
     ]
    },
    {
     "q": "Wer ist Herr Okafor? (der Vermieter / meine Eltern)",
     "pre": "Das ist",
     "end": ".",
     "ok": [
      "der Vermieter meiner Eltern"
     ]
    },
    {
     "q": "Mo? Wer ist das? (der Freund / Agnes)",
     "pre": "Das ist",
     "end": ".",
     "ok": [
      "Agnes' Freund",
      "Agnes’ Freund"
     ]
    },
    {
     "q": "Wer ist Frau Lind? (die Chefin / mein Bruder)",
     "pre": "Das ist",
     "end": ".",
     "ok": [
      "die Chefin meines Bruders"
     ]
    },
    {
     "q": "Wer ist der Junge da? (der Enkel / unser Hausmeister)",
     "pre": "Das ist",
     "end": ".",
     "ok": [
      "der Enkel unseres Hausmeisters"
     ]
    }
   ],
   "apostrophe": true
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Wörter erklären",
   "instr": "Was bedeutet das zusammengesetzte Wort? Erklär es mit dem Genitiv: der Bahnhofseingang → der Eingang des Bahnhofs.",
   "source": {
    "chapter": 68,
    "exercise": "6"
   },
   "items": [
    {
     "q": "die Zimmertür (das Zimmer)",
     "pre": "",
     "end": "",
     "ok": [
      "die Tür des Zimmers"
     ]
    },
    {
     "q": "der Firmenchef (die Firma)",
     "pre": "",
     "end": "",
     "ok": [
      "der Chef der Firma"
     ]
    },
    {
     "q": "die Stuhllehne (der Stuhl)",
     "pre": "",
     "end": "",
     "ok": [
      "die Lehne des Stuhls",
      "die Lehne des Stuhles"
     ]
    },
    {
     "q": "das Schulfest (die Schule)",
     "pre": "",
     "end": "",
     "ok": [
      "das Fest der Schule"
     ]
    },
    {
     "q": "der Busfahrer (der Bus)",
     "pre": "",
     "end": "",
     "ok": [
      "der Fahrer des Busses"
     ]
    },
    {
     "q": "der Hundename (der Hund)",
     "pre": "",
     "end": "",
     "ok": [
      "der Name des Hundes",
      "der Name des Hunds"
     ]
    },
    {
     "q": "die Augenfarbe (die Augen, Plural)",
     "pre": "",
     "end": "",
     "ok": [
      "die Farbe der Augen"
     ]
    },
    {
     "q": "die Bergspitze (der Berg)",
     "pre": "",
     "end": "",
     "ok": [
      "die Spitze des Berges",
      "die Spitze des Bergs"
     ]
    },
    {
     "q": "der Hoteleingang (das Hotel)",
     "pre": "",
     "end": "",
     "ok": [
      "der Eingang des Hotels"
     ]
    },
    {
     "q": "das Kursende (der Kurs)",
     "pre": "",
     "end": "",
     "ok": [
      "das Ende des Kurses"
     ]
    }
   ]
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Alles vergessen!",
   "instr": "Antworte mit dem Nomen in Klammern und dem Genitiv. Achte auch auf den Akkusativ (vergessen + Akkusativ).",
   "source": {
    "chapter": 68,
    "exercise": "7"
   },
   "items": [
    {
     "q": "Weißt du, wann das Konzert anfängt? (der Beginn)",
     "pre": "Nein, ich habe",
     "end": "vergessen.",
     "ok": [
      "den Beginn des Konzerts",
      "den Beginn des Konzertes"
     ]
    },
    {
     "q": "Wisst ihr, wie viel die Tickets kosten? (der Preis)",
     "pre": "Nein, ich habe",
     "end": "vergessen.",
     "ok": [
      "den Preis der Tickets"
     ]
    },
    {
     "q": "Wissen Sie, wie hoch der Turm ist? (die Höhe)",
     "pre": "Nein, ich habe",
     "end": "vergessen.",
     "ok": [
      "die Höhe des Turms",
      "die Höhe des Turmes"
     ]
    },
    {
     "q": "Weißt du, wie das Restaurant heißt? (der Name)",
     "pre": "Nein, ich habe",
     "end": "vergessen.",
     "ok": [
      "den Namen des Restaurants"
     ]
    },
    {
     "q": "Wisst ihr, wo unsere Trainerin wohnt? (die Adresse)",
     "pre": "Nein, ich habe",
     "end": "vergessen.",
     "ok": [
      "die Adresse unserer Trainerin"
     ]
    },
    {
     "q": "Wissen Sie, wie breit das Sofa ist? (die Breite)",
     "pre": "Nein, ich habe",
     "end": "vergessen.",
     "ok": [
      "die Breite des Sofas"
     ]
    }
   ]
  },
  {
   "id": "u9",
   "type": "match",
   "title": "Was passt zusammen?",
   "instr": "Welcher Satzanfang passt zu welchem Satzende?",
   "source": {
    "chapter": 68,
    "exercise": "8"
   },
   "items": [
    {
     "l": "Am Anfang (der Film) …",
     "r": "… war die Musik sehr laut."
    },
    {
     "l": "Gegen Ende (die Woche) …",
     "r": "… bin ich immer total müde."
    },
    {
     "l": "Auf der Rückseite (das Formular) …",
     "r": "… musst du unterschreiben."
    },
    {
     "l": "Die Hälfte (die Schüler, Plural) …",
     "r": "… fährt mit dem Bus zur Schule."
    },
    {
     "l": "Am Rand (der Wald) …",
     "r": "… steht eine kleine Hütte."
    },
    {
     "l": "Der schönste Tag (der Urlaub) …",
     "r": "… war der Ausflug zum See."
    }
   ]
  },
  {
   "id": "u8",
   "type": "type",
   "title": "Sätze mit Genitiv",
   "instr": "Schreib den ganzen Satz. Setz das Nomen in Klammern in den Genitiv.",
   "source": {
    "chapter": 68,
    "exercise": "8"
   },
   "items": [
    {
     "q": "Am Anfang (der Film) – war die Musik sehr laut.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Anfang des Films war die Musik sehr laut",
      "Am Anfang des Filmes war die Musik sehr laut"
     ]
    },
    {
     "q": "Gegen Ende (die Woche) – bin ich immer total müde.",
     "pre": "",
     "end": ".",
     "ok": [
      "Gegen Ende der Woche bin ich immer total müde"
     ]
    },
    {
     "q": "Auf der Rückseite (das Formular) – musst du unterschreiben.",
     "pre": "",
     "end": ".",
     "ok": [
      "Auf der Rückseite des Formulars musst du unterschreiben"
     ]
    },
    {
     "q": "Die Hälfte (die Schüler, Plural) – fährt mit dem Bus zur Schule.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Hälfte der Schüler fährt mit dem Bus zur Schule"
     ]
    },
    {
     "q": "Am Rand (der Wald) – steht eine kleine Hütte.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Rand des Waldes steht eine kleine Hütte",
      "Am Rand des Walds steht eine kleine Hütte"
     ]
    },
    {
     "q": "Der schönste Tag (der Urlaub) – war der Ausflug zum See.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der schönste Tag des Urlaubs war der Ausflug zum See",
      "Der schönste Tag des Urlaubes war der Ausflug zum See"
     ]
    }
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Wow, … deines …!",
   "instr": "Dein Freund zeigt dir Sachen. Reagiere mit dem Genitiv. Achtung: mein → dein.",
   "source": {
    "chapter": 68,
    "training": "Genitiv (Oh, … deines …)"
   },
   "items": [
    {
     "q": "Das ist ein Gedicht von meiner Schwester.",
     "pre": "Wow,",
     "end": "!",
     "ok": [
      "ein Gedicht deiner Schwester",
      "das ist ein Gedicht deiner Schwester"
     ]
    },
    {
     "q": "Das ist ein Kuchen von meinem Opa.",
     "pre": "Wow,",
     "end": "!",
     "ok": [
      "ein Kuchen deines Opas",
      "das ist ein Kuchen deines Opas"
     ]
    },
    {
     "q": "Das ist eine Zeichnung von meinem Sohn.",
     "pre": "Wow,",
     "end": "!",
     "ok": [
      "eine Zeichnung deines Sohnes",
      "eine Zeichnung deines Sohns",
      "das ist eine Zeichnung deines Sohnes",
      "das ist eine Zeichnung deines Sohns"
     ]
    },
    {
     "q": "Das ist ein Foto von meinen Großeltern.",
     "pre": "Wow,",
     "end": "!",
     "ok": [
      "ein Foto deiner Großeltern",
      "das ist ein Foto deiner Großeltern"
     ]
    },
    {
     "q": "Das ist das Fahrrad von meinem Nachbarn.",
     "pre": "Wow,",
     "end": "!",
     "ok": [
      "das Fahrrad deines Nachbarn",
      "das ist das Fahrrad deines Nachbarn"
     ]
    },
    {
     "q": "Das ist das Boot von meinem Onkel.",
     "pre": "Wow,",
     "end": "!",
     "ok": [
      "das Boot deines Onkels",
      "das ist das Boot deines Onkels"
     ]
    },
    {
     "q": "Das ist die Gitarre von meinem Cousin.",
     "pre": "Wow,",
     "end": "!",
     "ok": [
      "die Gitarre deines Cousins",
      "das ist die Gitarre deines Cousins"
     ]
    },
    {
     "q": "Das ist der Garten meiner Eltern.",
     "pre": "Wow,",
     "end": "!",
     "ok": [
      "der Garten deiner Eltern",
      "das ist der Garten deiner Eltern"
     ]
    }
   ]
  },
  {
   "id": "p9-1",
   "type": "fill",
   "title": "Spielfeld A: Felder 1–19",
   "instr": "Im Spiel würfelst du ein Nomen aus der Liste (das Lieblingslied, der Traum, die Jacke, die Fotos, der Spitzname, das Geheimnis) und kombinierst es mit deinem Feld im Genitiv. Hier sind beide Nomen schon gewürfelt: Schreib das Feld-Nomen im Genitiv – mit Artikel. Namen stehen ohne Artikel vorne: Amaras Traum.",
   "source": {
    "partner": "P9",
    "exercise": "A1–A19"
   },
   "items": [
    "(die Großmutter + das Lieblingslied) das Lieblingslied [[der Großmutter]]",
    "(Max + das Geheimnis) [[Max'|Max’]] Geheimnis",
    "(die Ärztin + der Spitzname) der Spitzname [[der Ärztin]]",
    "(das Team + die Fotos) die Fotos [[des Teams]]",
    "(die Cousine + die Jacke) die Jacke [[der Cousine]]",
    "(Amara + der Traum) [[Amaras]] Traum",
    "(die Großeltern – Plural + das Lieblingslied) das Lieblingslied [[der Großeltern]]",
    "(die Trainerin + das Geheimnis) das Geheimnis [[der Trainerin]]",
    "(Ingrid + der Spitzname) [[Ingrids]] Spitzname",
    "(der Italiener + die Fotos) die Fotos [[des Italieners]]",
    "(Kato + die Jacke) [[Katos]] Jacke",
    "(die Mitbewohner – Plural + der Traum) der Traum [[der Mitbewohner]]",
    "(der Sohn + das Lieblingslied) das Lieblingslied [[des Sohnes|des Sohns]]",
    "(das Dorf + das Geheimnis) das Geheimnis [[des Dorfes|des Dorfs]]",
    "(der Nachbar + der Spitzname) der Spitzname [[des Nachbarn]]",
    "(der Opa + die Fotos) die Fotos [[des Opas]]",
    "(die Gäste – Plural + die Jacke) die Jacke [[der Gäste]]",
    "(Wanjiru + der Traum) [[Wanjirus]] Traum",
    "(Emil + das Lieblingslied) [[Emils]] Lieblingslied"
   ],
   "perGap": true
  },
  {
   "id": "p9-2",
   "type": "fill",
   "title": "Spielfeld B: Felder 1–19",
   "instr": "Jetzt spielst du das Feld von Partner B. Schreib das Feld-Nomen im Genitiv – mit Artikel. Namen stehen ohne Artikel vorne: Claras Jacke.",
   "source": {
    "partner": "P9",
    "exercise": "B1–B19"
   },
   "items": [
    "(Henrik + die Fotos) [[Henriks]] Fotos",
    "(Niklas + die Jacke) [[Niklas'|Niklas’]] Jacke",
    "(die Schüler – Plural + der Traum) der Traum [[der Schüler]]",
    "(die Maus + das Lieblingslied) das Lieblingslied [[der Maus]]",
    "(die Chefin + das Geheimnis) das Geheimnis [[der Chefin]]",
    "(das Pferd + der Spitzname) der Spitzname [[des Pferdes|des Pferds]]",
    "(die Mutter + die Fotos) die Fotos [[der Mutter]]",
    "(die Polizisten – Plural + die Jacke) die Jacke [[der Polizisten]]",
    "(Mehmet + der Traum) [[Mehmets]] Traum",
    "(der Bäcker + das Lieblingslied) das Lieblingslied [[des Bäckers]]",
    "(Clara + das Geheimnis) [[Claras]] Geheimnis",
    "(die Lehrerin + der Spitzname) der Spitzname [[der Lehrerin]]",
    "(die Babys – Plural + die Fotos) die Fotos [[der Babys]]",
    "(Yuki + die Jacke) [[Yukis]] Jacke",
    "(der Kollege + der Traum) der Traum [[des Kollegen]]",
    "(der Großvater + das Lieblingslied) das Lieblingslied [[des Großvaters]]",
    "(Felix + das Geheimnis) [[Felix'|Felix’]] Geheimnis",
    "(das Restaurant + der Spitzname) der Spitzname [[des Restaurants]]",
    "(der Junge + die Fotos) die Fotos [[des Jungen]]"
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Wow, deines …!",
  "intro": "Dein Freund zeigt dir Sachen. Reagiere laut mit dem Genitiv. Dann deck die Lösung auf.",
  "altLabel": "Mit von",
  "items": [
   {
    "cue": [
     [
      "x",
      "feather",
      "ein Gedicht von meiner Schwester"
     ]
    ],
    "say": "Wow, ein Gedicht {e:deiner Schwester}!",
    "alt": "Wow, ein Gedicht von deiner Schwester!"
   },
   {
    "cue": [
     [
      "x",
      "cake",
      "ein Kuchen von meinem Opa"
     ]
    ],
    "say": "Wow, ein Kuchen {e:deines Opas}!",
    "alt": "Wow, ein Kuchen von deinem Opa!"
   },
   {
    "cue": [
     [
      "x",
      "pencil",
      "eine Zeichnung von meinem Sohn"
     ]
    ],
    "say": "Wow, eine Zeichnung {e:deines Sohnes}!",
    "alt": "Wow, eine Zeichnung von deinem Sohn!"
   },
   {
    "cue": [
     [
      "x",
      "image",
      "ein Foto von meinen Großeltern"
     ]
    ],
    "say": "Wow, ein Foto {e:deiner Großeltern}!",
    "alt": "Wow, ein Foto von deinen Großeltern!"
   },
   {
    "cue": [
     [
      "x",
      "bike",
      "das Fahrrad von meinem Nachbarn"
     ]
    ],
    "say": "Wow, das Fahrrad {e:deines Nachbarn}!",
    "alt": "Wow, das Fahrrad von deinem Nachbarn!"
   },
   {
    "cue": [
     [
      "x",
      "sailboat",
      "das Boot von meinem Onkel"
     ]
    ],
    "say": "Wow, das Boot {e:deines Onkels}!",
    "alt": "Wow, das Boot von deinem Onkel!"
   },
   {
    "cue": [
     [
      "x",
      "guitar",
      "die Gitarre von meinem Cousin"
     ]
    ],
    "say": "Wow, die Gitarre {e:deines Cousins}!",
    "alt": "Wow, die Gitarre von deinem Cousin!"
   },
   {
    "cue": [
     [
      "x",
      "trees",
      "der Garten meiner Eltern"
     ]
    ],
    "say": "Wow, der Garten {e:deiner Eltern}!",
    "alt": "Wow, der Garten von deinen Eltern!"
   }
  ]
 },
 "source": {
  "chapter": 68,
  "partners": [
   "P9"
  ]
 },
 "exercisePaging": true
}, { art: K => K.svg(K.street() + K.car(270, 330, 'var(--der)') + K.shadow(420) +
    K.person({ x: 420, shirt: 'var(--nom)', skin: 1, hair: 'white', beard: 'var(--hair1)', glasses: true, armL: 'front', face: 'smile',
      extra: '<g transform="translate(-52 -98)"><circle r="8" fill="none" stroke="var(--sun)" stroke-width="4"/><rect x="6" y="-2" width="16" height="4" fill="var(--sun)"/></g>' }) +
    K.shadow(110) + K.person({ x: 110, s: .8, shirt: 'var(--akk)', skin: 1, hair: 'curly', armR: 'out', face: 'open' }) +
    K.tag(270, 200, 'der Wagen meines Vaters', 'der'),
    'Ein Vater mit Autoschlüssel steht neben seinem Auto. Sein Kind zeigt darauf: der Wagen meines Vaters.') }));
