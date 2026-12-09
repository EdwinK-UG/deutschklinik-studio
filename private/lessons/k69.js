/* Kapitel 69 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 69,
 "level": "B1",
 "group": "Nomen und Adjektive",
 "title": "Die n-Deklination",
 "kicker": "den Polizisten, dem Kunden",
 "intro": "Einige <b>maskuline</b> Nomen bekommen in allen Fällen außer im Nominativ ein <b>-n</b> oder <b>-en</b>: der Kollege – <b>den</b> Kollege<b>n</b>, der Student – <b>dem</b> Student<b>en</b>. Das ist die <b>n-Deklination</b>.",
 "hero": "Ich frage {a:den Polizisten} nach dem Weg.",
 "lemmas": {
  "Polizisten": "Polizist",
  "Herrn": "Herr",
  "Kunden": "Kunde",
  "Studenten": "Student",
  "Kollegen": "Kollege",
  "Jungen": "Junge",
  "Menschen": "Mensch",
  "Nachbarn": "Nachbar",
  "Namens": "Name",
  "Herzen": "Herz"
 },
 "understand": [
  {
   "type": "dialog",
   "title": "Im Café",
   "lines": [
    [
     "Wanjiru",
     "Siehst du {a:den Herrn} mit dem grünen Hut?"
    ],
    [
     "Lena",
     "Ja. {n:Der Herr} wohnt neben mir. Er ist mein neuer Nachbar."
    ],
    [
     "Wanjiru",
     "Ach, {a:deinen Nachbarn} kenne ich! Ich habe ihn im Park mit seinem Hund gesehen."
    ],
    [
     "Lena",
     "Genau. Gestern hat er {d:dem Briefträger} geholfen. Er ist wirklich ein netter {n:Mensch}."
    ]
   ],
   "foot": "Im Nominativ heißt es <b>der Herr, der Nachbar</b>. In allen anderen Fällen kommt ein <b>-n</b> dazu: <b>den Herrn, deinen Nachbarn</b>."
  },
  {
   "type": "grid",
   "title": "Normal oder n-Deklination?",
   "head": [
    "",
    "normal",
    "n-Deklination",
    "n-Deklination"
   ],
   "rows": [
    [
     "Nominativ",
     "der Onkel",
     "der Kollege",
     "der Student"
    ],
    [
     "Akkusativ",
     "den Onkel",
     "den Kolleg{e:en}",
     "den Student{e:en}"
    ],
    [
     "Dativ",
     "dem Onkel",
     "dem Kolleg{e:en}",
     "dem Student{e:en}"
    ],
    [
     "Genitiv",
     "des Onkel{e:s}",
     "des Kolleg{e:en}",
     "des Student{e:en}"
    ],
    [
     "Plural",
     "die Onkel",
     "die Kolleg{e:en}",
     "die Student{e:en}"
    ]
   ],
   "hl": [
    1,
    2,
    3
   ],
   "foot": "Nur der <b>Nominativ Singular</b> hat kein -n. Alle Pluralformen enden auf <b>-(e)n</b>. Im Genitiv gibt es bei der n-Deklination <b>kein -s</b>: des Kollegen (nicht: des Kollegens)."
  },
  {
   "type": "note",
   "title": "Nur maskuline Nomen",
   "text": "Die n-Deklination gibt es nur bei maskulinen Nomen (der). Feminine Nomen auf -e bekommen im Singular nie ein -n: die Tante – mit der Tante. Neutrale Nomen auch nicht – mit einer Ausnahme (siehe unten: das Herz)."
  },
  {
   "type": "cards",
   "title": "Welche Nomen gehören dazu?",
   "min": "15rem",
   "items": [
    {
     "t": "Männer und männliche Tiere auf -e",
     "k": "n",
     "icon": "user-round",
     "ex": "der Kunde, der Neffe, der Junge, der Pole, der Franzose · der Hase, der Affe, der Falke"
    },
    {
     "t": "Nomen auf -and, -ant, -ent, -at, -ist",
     "k": "ac",
     "icon": "graduation-cap",
     "ex": "der Doktorand · der Praktikant, der Elefant · der Patient, der Präsident · der Soldat, der Kandidat · der Polizist, der Tourist"
    },
    {
     "t": "Einzelne Nomen ohne Gruppe",
     "k": "d",
     "icon": "list",
     "p": "Diese musst du einfach lernen.",
     "ex": "der Mensch, der Nachbar, der Herr, der Bauer, der Held, der Prinz, der Bär, der Fotograf, der Architekt"
    },
    {
     "t": "Einige abstrakte Nomen",
     "k": "b",
     "icon": "brain",
     "p": "Achtung: Im Genitiv kommt noch ein <b>-s</b> dazu.",
     "ex": "der Name – des Name{e:ns} · der Gedanke – des Gedanke{e:ns} · der Buchstabe – des Buchstabe{e:ns}"
    }
   ],
   "foot": "Nicht alle Nomen auf -e sind n-Deklination: der Käse – den Käse. Und nicht alle Menschen-Wörter: der Lehrer, der Kenianer, der Freund – ohne -n."
  },
  {
   "type": "grid",
   "title": "Herr und Herz: zwei Sonderfälle",
   "head": [
    "",
    "der Herr",
    "das Herz"
   ],
   "rows": [
    [
     "Nominativ",
     "der Herr",
     "das Herz"
    ],
    [
     "Akkusativ",
     "den Herr{e:n}",
     "das Herz"
    ],
    [
     "Dativ",
     "dem Herr{e:n}",
     "dem Herz{e:en}"
    ],
    [
     "Genitiv",
     "des Herr{e:n}",
     "des Herz{e:ens}"
    ],
    [
     "Plural",
     "die Herr{e:en}",
     "die Herz{e:en}"
    ]
   ],
   "foot": "<b>Herr</b>: Singular mit <b>-n</b>, Plural mit <b>-en</b>. <b>Herz</b> ist das <b>einzige neutrale</b> Nomen mit n-Deklination – und der Akkusativ bleibt gleich wie der Nominativ."
  },
  {
   "type": "note",
   "title": "Häufige Frage: Warum „an Herrn Maier“?",
   "text": "Auf einem Brief steht An Herrn Maier: an + Akkusativ, und Herr ist n-Deklination. In der Anrede steht aber der Nominativ ohne -n: Sehr geehrter Herr Maier! Viele Grüße an Herrn Maier (Akkusativ) – Ich spreche mit Herrn Maier (Dativ)."
  },
  {
   "type": "note",
   "title": "Beim Sprechen",
   "text": "Im Alltag hört man das -n oft nicht: Ich frag mal den Polizist. Beim Schreiben und in Prüfungen musst du das -n aber immer schreiben: Ich frage den Polizisten."
  },
  {
   "type": "merk",
   "text": "n-Deklination: Nur im Nominativ Singular ohne -n. Sonst immer -(e)n: {a:den Kunden}, {d:dem Kunden}, {e:des Kunden}, die Kunden."
  }
 ],
 "examples": [
  "Kennst du {a:den Studenten} aus Kamerun?",
  "Ich gebe {d:dem Praktikanten} den Schlüssel.",
  "Das ist das Büro {e:des Präsidenten}.",
  "Wir haben {a:einen neuen Nachbarn}.",
  "Der Tierarzt untersucht {a:den Hasen}.",
  "Hast du {d:dem Kunden} schon geantwortet?",
  "Wie ist der Name {e:des Jungen}?",
  "Sie spricht mit {d:Herrn} Okafor."
 ],
 "exercises": [
  {
   "id": "u3",
   "type": "type",
   "title": "Nationalitäten im Akkusativ",
   "instr": "Schreib den Akkusativ. Achtung: Nicht alle Nomen haben die n-Deklination.",
   "source": {
    "chapter": 69,
    "exercise": "1"
   },
   "items": [
    {
     "q": "der Pole",
     "pre": "Ich treffe",
     "end": ".",
     "ok": [
      "den Polen"
     ]
    },
    {
     "q": "der Brasilianer",
     "pre": "Ich treffe",
     "end": ".",
     "ok": [
      "den Brasilianer"
     ]
    },
    {
     "q": "der Franzose",
     "pre": "Ich treffe",
     "end": ".",
     "ok": [
      "den Franzosen"
     ]
    },
    {
     "q": "der Russe",
     "pre": "Ich treffe",
     "end": ".",
     "ok": [
      "den Russen"
     ]
    },
    {
     "q": "der Kenianer",
     "pre": "Ich treffe",
     "end": ".",
     "ok": [
      "den Kenianer"
     ]
    },
    {
     "q": "der Schotte",
     "pre": "Ich treffe",
     "end": ".",
     "ok": [
      "den Schotten"
     ]
    },
    {
     "q": "der Amerikaner",
     "pre": "Ich treffe",
     "end": ".",
     "ok": [
      "den Amerikaner"
     ]
    },
    {
     "q": "der Kroate",
     "pre": "Ich treffe",
     "end": ".",
     "ok": [
      "den Kroaten"
     ]
    },
    {
     "q": "der Däne",
     "pre": "Ich treffe",
     "end": ".",
     "ok": [
      "den Dänen"
     ]
    },
    {
     "q": "der Bulgare",
     "pre": "Ich treffe",
     "end": ".",
     "ok": [
      "den Bulgaren"
     ]
    }
   ]
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Tiere im Akkusativ",
   "instr": "Im Zoo: Was fotografierst du? Schreib den Akkusativ mit Artikel.",
   "source": {
    "chapter": 69,
    "exercise": "2"
   },
   "items": [
    {
     "q": "der Leopard",
     "pre": "Ich fotografiere",
     "end": ".",
     "ok": [
      "den Leoparden"
     ]
    },
    {
     "q": "der Wolf",
     "pre": "Ich fotografiere",
     "end": ".",
     "ok": [
      "den Wolf"
     ]
    },
    {
     "q": "die Giraffe",
     "pre": "Ich fotografiere",
     "end": ".",
     "ok": [
      "die Giraffe"
     ]
    },
    {
     "q": "der Falke",
     "pre": "Ich fotografiere",
     "end": ".",
     "ok": [
      "den Falken"
     ]
    },
    {
     "q": "der Fuchs",
     "pre": "Ich fotografiere",
     "end": ".",
     "ok": [
      "den Fuchs"
     ]
    },
    {
     "q": "der Schimpanse",
     "pre": "Ich fotografiere",
     "end": ".",
     "ok": [
      "den Schimpansen"
     ]
    },
    {
     "q": "der Pinguin",
     "pre": "Ich fotografiere",
     "end": ".",
     "ok": [
      "den Pinguin"
     ]
    },
    {
     "q": "der Drache (im Märchen)",
     "pre": "Ich fotografiere",
     "end": ".",
     "ok": [
      "den Drachen"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Mit oder ohne -n?",
   "instr": "Welches Nomen gehört zur n-Deklination? Wähle es.",
   "source": {
    "chapter": 69,
    "exercise": "3"
   },
   "items": [
    "der Lehrer oder der Pilot? → ((der Pilot|der Lehrer))",
    "der Feuerwehrmann oder der Polizist? → ((der Polizist|der Feuerwehrmann))",
    "der Maler oder der Fotograf? → ((der Fotograf|der Maler))",
    "der Vater oder der Junge? → ((der Junge|der Vater))",
    "der Gast oder der Kunde? → ((der Kunde|der Gast))",
    "der Stern oder der Planet? → ((der Planet|der Stern))",
    "der Offizier oder der Soldat? → ((der Soldat|der Offizier))",
    "der Onkel oder der Neffe? → ((der Neffe|der Onkel))",
    "der Sieger oder der Kandidat? → ((der Kandidat|der Sieger))"
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "choice",
   "title": "Singular oder Plural?",
   "instr": "Bei der n-Deklination sehen Singular und Plural oft gleich aus. Schau auf den Artikel und das Verb: Singular oder Plural?",
   "source": {
    "chapter": 69,
    "exercise": "4"
   },
   "items": [
    "Kennst du die Studenten ((Plural|Singular)) aus Ghana? – Nur den Studenten ((Singular|Plural)) mit der roten Mütze. Er ist ein Freund meines Kollegen ((Singular|Plural)).",
    "Hast du den Kunden ((Singular|Plural)) schon angerufen? – Ja, und den anderen Kunden ((Plural|Singular)) habe ich eine Mail geschrieben.",
    "Der Praktikant ((Singular|Plural)) ist neu, oder? – Ja, ich habe gestern mit dem Praktikanten ((Singular|Plural)) Mittag gegessen.",
    "Siehst du die Polizisten ((Plural|Singular)) da vorne? – Ja, ich frage mal einen Polizisten ((Singular|Plural)) nach dem Weg.",
    "Das Auto des Nachbarn ((Singular|Plural)) steht schon wieder vor unserer Garage. – Ich rede heute Abend mit allen Nachbarn ((Plural|Singular)) im Haus."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Sätze bauen",
   "instr": "Schreib Sätze im Präsens. Achtung: Nicht alle Nomen haben die n-Deklination – und denk an Akkusativ und Dativ.",
   "source": {
    "chapter": 69,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Der Junge · fragen · der Polizist",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Junge fragt den Polizisten"
     ]
    },
    {
     "q": "Der Polizist · antworten · der Junge",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Polizist antwortet dem Jungen"
     ]
    },
    {
     "q": "Die Ärztin · untersuchen · der Patient",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Ärztin untersucht den Patienten"
     ]
    },
    {
     "q": "Der Student · helfen · die Nachbarin",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Student hilft der Nachbarin"
     ]
    },
    {
     "q": "Die Nachbarin · danken · der Student",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Nachbarin dankt dem Studenten"
     ]
    },
    {
     "q": "Der Präsident · begrüßen · der Gast",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Präsident begrüßt den Gast"
     ]
    },
    {
     "q": "Die Lehrerin · loben · der Schüler",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Lehrerin lobt den Schüler"
     ]
    },
    {
     "q": "Der Fotograf · zeigen · der Kollege · ein Foto",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Fotograf zeigt dem Kollegen ein Foto"
     ]
    },
    {
     "q": "Der Architekt · schicken · der Kunde · ein Plan",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Architekt schickt dem Kunden einen Plan"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Ein Brief an die Hausverwaltung",
   "instr": "Braucht das Nomen ein -(e)n oder nicht? Schreib es. Die Grundform steht in Klammern.",
   "source": {
    "chapter": 69,
    "exercise": "6"
   },
   "items": [
    "An [[Herrn]] (Herr) Daniel Brandt, Hausverwaltung Sonnenhof",
    "Sehr geehrter [[Herr]] (Herr) Brandt,",
    "vielen [[Dank]] (Dank) für Ihre schnelle Antwort.",
    "Leider habe ich wieder Ärger mit meinem [[Nachbarn]] (Nachbar) aus dem dritten Stock.",
    "Er hat für seinen [[Neffen]] (Neffe) ein [[Schlagzeug]] (Schlagzeug) gekauft.",
    "Jeden Abend übt der [[Junge]] (Junge) zwei Stunden lang.",
    "Ich habe schon mit dem [[Hausmeister]] (Hausmeister) und mit einem [[Juristen]] (Jurist) gesprochen.",
    "Können Sie bitte einen [[Brief]] (Brief) an alle [[Mieter]] (Mieter) im Haus schreiben?",
    "Vielleicht hilft auch ein Gespräch mit dem [[Präsidenten]] (Präsident) des Mietervereins."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Mit -n sprechen",
  "intro": "Bilde den Satz laut. Achte auf das -n. Dann deck die Lösung auf.",
  "altLabel": "Dativ",
  "items": [
   {
    "cue": [
     [
      "x",
      "phone",
      "anrufen · der Kollege"
     ]
    ],
    "say": "Ich rufe {a:den Kollegen} an.",
    "alt": "Ich helfe {d:dem Kollegen}."
   },
   {
    "cue": [
     [
      "x",
      "map",
      "fragen · der Polizist"
     ]
    ],
    "say": "Ich frage {a:den Polizisten}.",
    "alt": "Ich danke {d:dem Polizisten}."
   },
   {
    "cue": [
     [
      "x",
      "house",
      "besuchen · der Nachbar"
     ]
    ],
    "say": "Ich besuche {a:den Nachbarn}.",
    "alt": "Ich gratuliere {d:dem Nachbarn}."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "beraten · der Kunde"
     ]
    ],
    "say": "Ich berate {a:den Kunden}.",
    "alt": "Ich antworte {d:dem Kunden}."
   },
   {
    "cue": [
     [
      "x",
      "graduation-cap",
      "kennen · der Student"
     ]
    ],
    "say": "Ich kenne {a:den Studenten}.",
    "alt": "Ich schreibe {d:dem Studenten}."
   },
   {
    "cue": [
     [
      "x",
      "baby",
      "sehen · der Junge"
     ]
    ],
    "say": "Ich sehe {a:den Jungen}.",
    "alt": "Ich gebe {d:dem Jungen} einen Ball."
   },
   {
    "cue": [
     [
      "x",
      "stethoscope",
      "untersuchen · der Patient"
     ]
    ],
    "say": "Die Ärztin untersucht {a:den Patienten}.",
    "alt": "Die Ärztin hilft {d:dem Patienten}."
   },
   {
    "cue": [
     [
      "x",
      "user-round",
      "begrüßen · der Herr"
     ]
    ],
    "say": "Ich begrüße {a:den Herrn}.",
    "alt": "Ich gebe {d:dem Herrn} die Hand."
   }
  ]
 },
 "source": {
  "chapter": 69,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.street() + K.shadow(170) + K.shadow(360) +
    K.person({ x: 170, shirt: 'var(--nom)', skin: 4, hair: 'short', hc: 'var(--hair4)', armL: 'down', armR: 'front', face: 'open',
      extra: '<rect x="42" y="-118" width="40" height="30" rx="3" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><path d="M48 -110h28M48 -102h20" stroke="var(--der)" stroke-width="2"/><rect x="-46" y="-80" width="30" height="36" rx="6" fill="var(--akk)"/>' }) +
    K.person({ x: 360, shirt: 'var(--der)', skin: 1, hair: 'short', armL: 'out', face: 'smile',
      extra: '<path d="M-25 -184h50l-6-14h-38z" fill="var(--ink)"/><rect x="-27" y="-188" width="54" height="7" rx="3" fill="var(--ink)"/><circle cx="0" cy="-192" r="4" fill="var(--sun)"/>' }) +
    K.bubble(170, 92, 'Ich frage *den Polizisten*.', { tail: 'c' }) + K.tag(370, 120, 'der Polizist', 'der'),
    'Ein Tourist mit Stadtplan fragt einen Polizisten nach dem Weg.') }));
