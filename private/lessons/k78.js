/* Kapitel 78 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 78,
 "level": "B1",
 "group": "Nebensätze und Infinitive",
 "title": "Zeitsätze: bevor, nachdem, während, seit(dem)",
 "kicker": "Was passiert vorher, nachher, gleichzeitig?",
 "intro": "Mit den Konnektoren bevor, nachdem, während oder seit(dem) sagst du, wie zwei Handlungen zeitlich zusammenhängen: vorher, nachher, gleichzeitig oder seit einem Zeitpunkt bis heute. Alle vier leiten einen Nebensatz ein – das Verb steht am Ende.",
 "hero": "{e:Bevor} ich {v:frühstücke}, gehe ich joggen.",
 "lemmas": {
  "während": "während",
  "bevor": "bevor",
  "nachdem": "nachdem",
  "seit": "seit",
  "seitdem": "seitdem",
  "frühstücke": "frühstücken",
  "hatte": "haben",
  "war": "sein"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Vier Konnektoren – vier Zeitverhältnisse",
   "head": [
    "Konnektor",
    "Was steht im Nebensatz?",
    "Beispiel"
   ],
   "rows": [
    [
     "bevor",
     "die <b>spätere</b> Handlung (②). Im Hauptsatz steht, was zuerst passiert (①).",
     "① Ich mache Yoga, {e:bevor} ich {v:dusche} ②."
    ],
    [
     "nachdem",
     "die <b>frühere</b> Handlung (①). Im Hauptsatz steht, was danach passiert (②).",
     "{e:Nachdem} ich Yoga {v:gemacht habe} ①, dusche ich ②."
    ],
    [
     "während",
     "eine Handlung, die <b>gleichzeitig</b> mit der Handlung im Hauptsatz läuft.",
     "{e:Während} ich {v:dusche}, singe ich laut."
    ],
    [
     "seit / seitdem",
     "den <b>Beginn</b> in der Vergangenheit. Die Situation dauert bis heute.",
     "{e:Seitdem} ich Yoga {v:mache}, habe ich keine Rückenschmerzen mehr."
    ]
   ],
   "foot": "Tipp: Mal dir einen Zeitstrahl. Bei bevor zeigt der Nebensatz nach rechts (später), bei nachdem nach links (früher)."
  },
  {
   "type": "cards",
   "title": "Auf dem Zeitstrahl",
   "min": "12rem",
   "items": [
    {
     "t": "bevor",
     "k": "n",
     "icon": "skip-forward",
     "s": "① Hauptsatz → ② bevor …",
     "ex": "Ich trinke Wasser, {e:bevor} ich {v:laufe}."
    },
    {
     "t": "nachdem",
     "k": "d",
     "icon": "skip-back",
     "s": "① nachdem … → ② Hauptsatz",
     "ex": "{e:Nachdem} ich {v:gelaufen bin}, trinke ich Wasser."
    },
    {
     "t": "während",
     "k": "ac",
     "icon": "equal",
     "s": "① und ② zur selben Zeit",
     "ex": "{e:Während} ich {v:laufe}, höre ich Musik."
    },
    {
     "t": "seit(dem)",
     "k": "ok",
     "icon": "arrow-right-to-line",
     "s": "damals ● ———→ heute",
     "ex": "{e:Seit} ich {v:laufe}, bin ich fitter."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Das Verb steht am Ende",
   "head": [
    "Hauptsatz",
    "Konnektor",
    "Subjekt",
    "Mitte",
    "Verb (Ende)"
   ],
   "label": false,
   "rows": [
    [
     "Ich mache Yoga,",
     "{e:bevor}",
     "ich",
     "",
     "{v:dusche}."
    ],
    [
     "Ich dusche,",
     "{e:nachdem}",
     "ich",
     "Yoga",
     "{v:gemacht habe}."
    ],
    [
     "Ich singe laut,",
     "{e:während}",
     "ich",
     "",
     "{v:dusche}."
    ],
    [
     "Mein Rücken tut nicht mehr weh,",
     "{e:seit(dem)}",
     "ich",
     "jeden Tag Yoga",
     "{v:mache}."
    ]
   ],
   "foot": "Bei Perfekt und Plusquamperfekt stehen beide Verbteile am Ende, das konjugierte Verb ganz zuletzt: …, nachdem ich Yoga {v:gemacht habe}. Trennbare Verben bleiben zusammen: …, bevor ich {v:aufstehe}."
  },
  {
   "type": "slots",
   "title": "Nebensatz zuerst: Verb, Verb",
   "rows": [
    [
     [
      "Bevor ich",
      "q",
      "Nebensatz"
     ],
     [
      "dusche,",
      "v",
      "Verb am Ende"
     ],
     [
      "mache",
      "v",
      "Position 2"
     ],
     [
      "ich Yoga",
      "x",
      "Hauptsatz"
     ]
    ],
    [
     [
      "Während er",
      "q",
      "Nebensatz"
     ],
     [
      "kocht,",
      "v",
      "Verb am Ende"
     ],
     [
      "räumt",
      "v",
      "Position 2"
     ],
     [
      "er die Küche",
      "x",
      ""
     ],
     [
      "auf",
      "vt",
      "Verbteil am Ende"
     ]
    ]
   ],
   "note": "Der Nebensatz kann vor oder nach dem Hauptsatz stehen. Steht er vorne, ist er Position 1 – der Hauptsatz beginnt direkt mit dem konjugierten Verb. Ein Komma trennt immer die beiden Sätze."
  },
  {
   "type": "grid",
   "title": "nachdem: eine Zeitstufe früher",
   "head": [
    "nachdem-Satz",
    "Hauptsatz"
   ],
   "label": false,
   "rows": [
    [
     "Perfekt: {e:Nachdem} der Film {v:angefangen hat},",
     "Präsens: {v:schalte} ich das Handy aus."
    ],
    [
     "Plusquamperfekt: {e:Nachdem} der Film {v:angefangen hatte},",
     "Perfekt: {v:habe} ich das Handy {t:ausgeschaltet}."
    ],
    [
     "Plusquamperfekt: {e:Nachdem} der Film {v:angefangen hatte},",
     "Präteritum: {v:schaltete} ich das Handy aus."
    ]
   ],
   "foot": "Die Treppe der Zeiten: <b>Plusquamperfekt</b> → <b>Perfekt / Präteritum</b> → <b>Präsens</b>. Der nachdem-Satz steht immer eine Stufe <b>unter</b> dem Hauptsatz. Wie man das Plusquamperfekt bildet (hatte/war + Partizip), steht in Kapitel 55."
  },
  {
   "type": "note",
   "title": "seit oder seitdem?",
   "text": "Beide Formen sind richtig und bedeuten dasselbe: {e:Seit} ich in Wien {v:wohne} … = {e:Seitdem} ich in Wien {v:wohne} … Dauern beide Situationen bis heute, stehen beide Sätze im Präsens (nicht im Perfekt!). War der Anfang ein einzelnes Ereignis, steht der seit-Satz oft im Perfekt: {e:Seit} ich {v:umgezogen bin}, fahre ich Rad."
  },
  {
   "type": "note",
   "title": "bevor und während: keine Zeitstufe",
   "text": "Bei bevor und während stehen Nebensatz und Hauptsatz normalerweise in derselben Zeit: {e:Bevor} wir {v:losfuhren}, tankten wir. / {e:Während} sie {v:telefonierte}, kochte das Wasser über. Die Zeitverschiebung gibt es nur bei nachdem."
  },
  {
   "type": "cards",
   "title": "Nebensatz oder Präposition?",
   "min": "14rem",
   "items": [
    {
     "t": "vor + Dativ",
     "k": "ac",
     "ex": "vor dem Essen = {e:bevor} ich {v:esse}"
    },
    {
     "t": "nach + Dativ",
     "k": "ac",
     "ex": "nach dem Essen = {e:nachdem} ich {v:gegessen habe}"
    },
    {
     "t": "während + Genitiv",
     "k": "ac",
     "ex": "während des Essens = {e:während} ich {v:esse}"
    },
    {
     "t": "seit + Dativ",
     "k": "ac",
     "ex": "seit dem Umzug = {e:seit(dem)} ich {v:umgezogen bin}"
    }
   ],
   "foot": "Mit einem Nomen nimmst du die Präposition (Kapitel 32 und 82), mit Subjekt und Verb den Konnektor. Achtung: <b>vor</b> und <b>nach</b> sind keine Konnektoren – also nicht „vor ich esse“."
  },
  {
   "type": "merk",
   "text": "vorher: {e:bevor} · danach: {e:nachdem} (eine Zeitstufe früher!) · gleichzeitig: {e:während} · von damals bis heute: {e:seit(dem)}"
  }
 ],
 "examples": [
  "{e:Bevor} du {v:gehst}, mach bitte das Licht aus.",
  "{e:Nachdem} Kato die Prüfung {v:bestanden hatte}, feierte er mit seinen Freunden.",
  "{e:Während} die Kinder {v:schlafen}, räumen wir die Wohnung auf.",
  "{e:Seitdem} Lena in Leipzig {v:studiert}, sehen wir uns selten.",
  "Ich lese jeden Abend, {e:bevor} ich {v:einschlafe}.",
  "{e:Nachdem} wir {v:gegessen haben}, spielen wir Karten.",
  "{e:Seit} ich {v:umgezogen bin}, fahre ich mit dem Rad zur Arbeit."
 ],
 "exercises": [
  {
   "id": "u3",
   "type": "type",
   "commas": true,
   "title": "Erst ①, dann ②: bevor",
   "instr": "Schreib einen Satz mit ich und bevor. ① passiert zuerst, ② danach. Der Nebensatz darf vorne oder hinten stehen.",
   "items": [
    {
     "q": "die Schuhe ausziehen · die Wohnung betreten  (① · ②)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich ziehe die Schuhe aus, bevor ich die Wohnung betrete",
      "Bevor ich die Wohnung betrete, ziehe ich die Schuhe aus"
     ]
    },
    {
     "q": "das Licht ausmachen · das Büro verlassen  (① · ②)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich mache das Licht aus, bevor ich das Büro verlasse",
      "Bevor ich das Büro verlasse, mache ich das Licht aus"
     ]
    },
    {
     "q": "den Wecker stellen · schlafen gehen  (① · ②)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich stelle den Wecker, bevor ich schlafen gehe",
      "Bevor ich schlafen gehe, stelle ich den Wecker"
     ]
    },
    {
     "q": "Wasser kochen müssen · Tee machen können  (① · ②)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich muss Wasser kochen, bevor ich Tee machen kann",
      "Bevor ich Tee machen kann, muss ich Wasser kochen"
     ]
    },
    {
     "q": "sich die Hände waschen · essen  (① · ②)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich wasche mir die Hände, bevor ich esse",
      "Bevor ich esse, wasche ich mir die Hände"
     ]
    },
    {
     "q": "meine Mutter anrufen · in das Flugzeug steigen  (① · ②)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich rufe meine Mutter an, bevor ich in das Flugzeug steige",
      "Bevor ich in das Flugzeug steige, rufe ich meine Mutter an",
      "Ich rufe meine Mutter an, bevor ich ins Flugzeug steige",
      "Bevor ich ins Flugzeug steige, rufe ich meine Mutter an"
     ]
    }
   ],
   "source": {
    "chapter": 78,
    "exercise": "1"
   }
  },
  {
   "id": "u2",
   "type": "type",
   "commas": true,
   "title": "Gleichzeitig: während",
   "instr": "Was passiert gleichzeitig? Schreib einen Satz. Beginne mit während und dem ersten Teil.",
   "items": [
    {
     "q": "(während) der Opa · Zeitung lesen  /  die Enkelin · ein Bild malen",
     "pre": "",
     "end": ".",
     "ok": [
      "Während der Opa Zeitung liest, malt die Enkelin ein Bild"
     ]
    },
    {
     "q": "(während) die Kinder · im Pool schwimmen  /  die Eltern · Karten spielen",
     "pre": "",
     "end": ".",
     "ok": [
      "Während die Kinder im Pool schwimmen, spielen die Eltern Karten"
     ]
    },
    {
     "q": "(während) der Vater · das Auto waschen  /  der Hund · im Gras schlafen",
     "pre": "",
     "end": ".",
     "ok": [
      "Während der Vater das Auto wäscht, schläft der Hund im Gras"
     ]
    },
    {
     "q": "(während) er · kochen  /  er · die Küche aufräumen",
     "pre": "",
     "end": ".",
     "ok": [
      "Während er kocht, räumt er die Küche auf"
     ]
    },
    {
     "q": "(während) die Kundin · eine Zeitschrift lesen  /  der Friseur · ihr die Haare schneiden",
     "pre": "",
     "end": ".",
     "ok": [
      "Während die Kundin eine Zeitschrift liest, schneidet ihr der Friseur die Haare",
      "Während die Kundin eine Zeitschrift liest, schneidet der Friseur ihr die Haare"
     ]
    }
   ],
   "source": {
    "chapter": 78,
    "exercise": "2"
   }
  },
  {
   "id": "u5",
   "type": "type",
   "commas": true,
   "title": "Was passt? Sätze mit nachdem",
   "instr": "Welches Ergebnis passt? A nicht schlafen können · B nur noch 50 Euro haben · C eine Woche Urlaub machen · D Rückenschmerzen haben · E auf dem Gipfel ankommen. Schreib einen Satz mit nachdem im Präsens (nachdem-Satz im Perfekt).",
   "items": [
    {
     "q": "ich · die Prüfung bestehen  →  ?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem ich die Prüfung bestanden habe, mache ich eine Woche Urlaub",
      "Ich mache eine Woche Urlaub, nachdem ich die Prüfung bestanden habe"
     ]
    },
    {
     "q": "er · den ganzen Tag im Garten arbeiten  →  ?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem er den ganzen Tag im Garten gearbeitet hat, hat er Rückenschmerzen",
      "Er hat Rückenschmerzen, nachdem er den ganzen Tag im Garten gearbeitet hat"
     ]
    },
    {
     "q": "wir · drei Stunden wandern  →  ?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem wir drei Stunden gewandert sind, kommen wir auf dem Gipfel an",
      "Wir kommen auf dem Gipfel an, nachdem wir drei Stunden gewandert sind"
     ]
    },
    {
     "q": "du · zwei Liter Cola trinken  →  ?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem du zwei Liter Cola getrunken hast, kannst du nicht schlafen",
      "Du kannst nicht schlafen, nachdem du zwei Liter Cola getrunken hast"
     ]
    },
    {
     "q": "sie · die Miete bezahlen  →  ?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem sie die Miete bezahlt hat, hat sie nur noch 50 Euro",
      "Sie hat nur noch 50 Euro, nachdem sie die Miete bezahlt hat"
     ]
    }
   ],
   "source": {
    "chapter": 78,
    "exercise": "3a"
   }
  },
  {
   "id": "u6",
   "type": "type",
   "commas": true,
   "title": "Dieselben Sätze in der Vergangenheit",
   "instr": "Schreib den Satz in der Vergangenheit: der nachdem-Satz im Plusquamperfekt, der Hauptsatz im Perfekt oder Präteritum.",
   "items": [
    {
     "q": "ich · die Prüfung bestehen  →  eine Woche Urlaub machen  (Vergangenheit)",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem ich die Prüfung bestanden hatte, habe ich eine Woche Urlaub gemacht",
      "Nachdem ich die Prüfung bestanden hatte, machte ich eine Woche Urlaub",
      "Ich habe eine Woche Urlaub gemacht, nachdem ich die Prüfung bestanden hatte",
      "Ich machte eine Woche Urlaub, nachdem ich die Prüfung bestanden hatte"
     ]
    },
    {
     "q": "er · den ganzen Tag im Garten arbeiten  →  Rückenschmerzen haben  (Vergangenheit)",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem er den ganzen Tag im Garten gearbeitet hatte, hatte er Rückenschmerzen",
      "Nachdem er den ganzen Tag im Garten gearbeitet hatte, hat er Rückenschmerzen gehabt",
      "Er hatte Rückenschmerzen, nachdem er den ganzen Tag im Garten gearbeitet hatte",
      "Er hat Rückenschmerzen gehabt, nachdem er den ganzen Tag im Garten gearbeitet hatte"
     ]
    },
    {
     "q": "wir · drei Stunden wandern  →  auf dem Gipfel ankommen  (Vergangenheit)",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem wir drei Stunden gewandert waren, sind wir auf dem Gipfel angekommen",
      "Nachdem wir drei Stunden gewandert waren, kamen wir auf dem Gipfel an",
      "Wir sind auf dem Gipfel angekommen, nachdem wir drei Stunden gewandert waren",
      "Wir kamen auf dem Gipfel an, nachdem wir drei Stunden gewandert waren"
     ]
    },
    {
     "q": "du · zwei Liter Cola trinken  →  nicht schlafen können  (Vergangenheit)",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem du zwei Liter Cola getrunken hattest, konntest du nicht schlafen",
      "Nachdem du zwei Liter Cola getrunken hattest, hast du nicht schlafen können",
      "Du konntest nicht schlafen, nachdem du zwei Liter Cola getrunken hattest",
      "Du hast nicht schlafen können, nachdem du zwei Liter Cola getrunken hattest"
     ]
    },
    {
     "q": "sie · die Miete bezahlen  →  nur noch 50 Euro haben  (Vergangenheit)",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem sie die Miete bezahlt hatte, hatte sie nur noch 50 Euro",
      "Nachdem sie die Miete bezahlt hatte, hat sie nur noch 50 Euro gehabt",
      "Sie hatte nur noch 50 Euro, nachdem sie die Miete bezahlt hatte",
      "Sie hat nur noch 50 Euro gehabt, nachdem sie die Miete bezahlt hatte"
     ]
    }
   ],
   "source": {
    "chapter": 78,
    "exercise": "3b"
   }
  },
  {
   "id": "u7",
   "type": "type",
   "commas": true,
   "title": "Was hat sich bei Nia verändert?",
   "instr": "Verbinde mit seit oder seitdem. Der zweite Teil kommt in den seit-Satz. Der Nebensatz darf vorne oder hinten stehen.",
   "items": [
    {
     "q": "Nia schläft viel besser · sie trinkt abends keinen Kaffee mehr",
     "pre": "",
     "end": ".",
     "ok": [
      "Nia schläft viel besser, seitdem sie abends keinen Kaffee mehr trinkt",
      "Nia schläft viel besser, seit sie abends keinen Kaffee mehr trinkt",
      "Seitdem sie abends keinen Kaffee mehr trinkt, schläft Nia viel besser",
      "Seit sie abends keinen Kaffee mehr trinkt, schläft Nia viel besser"
     ]
    },
    {
     "q": "Nia ist morgens fit · sie schläft besser",
     "pre": "",
     "end": ".",
     "ok": [
      "Nia ist morgens fit, seitdem sie besser schläft",
      "Nia ist morgens fit, seit sie besser schläft",
      "Seitdem sie besser schläft, ist Nia morgens fit",
      "Seit sie besser schläft, ist Nia morgens fit"
     ]
    },
    {
     "q": "Nia fährt mit dem Rad zur Arbeit · sie ist morgens fit",
     "pre": "",
     "end": ".",
     "ok": [
      "Nia fährt mit dem Rad zur Arbeit, seitdem sie morgens fit ist",
      "Nia fährt mit dem Rad zur Arbeit, seit sie morgens fit ist",
      "Seitdem sie morgens fit ist, fährt Nia mit dem Rad zur Arbeit",
      "Seit sie morgens fit ist, fährt Nia mit dem Rad zur Arbeit"
     ]
    },
    {
     "q": "Nia hat zwei Kolleginnen kennengelernt · sie fährt mit dem Rad zur Arbeit",
     "pre": "",
     "end": ".",
     "ok": [
      "Nia hat zwei Kolleginnen kennengelernt, seitdem sie mit dem Rad zur Arbeit fährt",
      "Nia hat zwei Kolleginnen kennengelernt, seit sie mit dem Rad zur Arbeit fährt",
      "Seitdem sie mit dem Rad zur Arbeit fährt, hat Nia zwei Kolleginnen kennengelernt",
      "Seit sie mit dem Rad zur Arbeit fährt, hat Nia zwei Kolleginnen kennengelernt"
     ]
    },
    {
     "q": "Nia ist in der Mittagspause nie mehr allein · sie kennt die beiden Kolleginnen",
     "pre": "",
     "end": ".",
     "ok": [
      "Nia ist in der Mittagspause nie mehr allein, seitdem sie die beiden Kolleginnen kennt",
      "Nia ist in der Mittagspause nie mehr allein, seit sie die beiden Kolleginnen kennt",
      "Seitdem sie die beiden Kolleginnen kennt, ist Nia in der Mittagspause nie mehr allein",
      "Seit sie die beiden Kolleginnen kennt, ist Nia in der Mittagspause nie mehr allein"
     ]
    },
    {
     "q": "Nia macht jeden Samstag einen Ausflug · sie ist mit den Kolleginnen befreundet",
     "pre": "",
     "end": ".",
     "ok": [
      "Nia macht jeden Samstag einen Ausflug, seitdem sie mit den Kolleginnen befreundet ist",
      "Nia macht jeden Samstag einen Ausflug, seit sie mit den Kolleginnen befreundet ist",
      "Seitdem sie mit den Kolleginnen befreundet ist, macht Nia jeden Samstag einen Ausflug",
      "Seit sie mit den Kolleginnen befreundet ist, macht Nia jeden Samstag einen Ausflug"
     ]
    }
   ],
   "source": {
    "chapter": 78,
    "exercise": "4"
   }
  },
  {
   "id": "u1",
   "type": "fill",
   "title": "Studium mit Baby",
   "instr": "Ergänze mit den Wörtern aus dem Kasten. Jedes Wort passt einmal: nachdem · bevor · während · seit(dem) · nachdem · während.",
   "items": [
    "[[Seitdem|Seit]] mein Sohn auf der Welt ist, plane ich jeden Tag ganz genau.",
    "[[Bevor]] ich abends ins Bett gehe, packe ich schon die Taschen für den nächsten Morgen.",
    "[[Während]] der Kleine morgens seine Flasche trinkt, lese ich meine E-Mails, und [[während]] ich im Bus zur Uni sitze, wiederhole ich meine Notizen.",
    "[[Nachdem]] ich ihn um vier Uhr von der Kita abgeholt habe, gehen wir zusammen auf den Spielplatz.",
    "[[Nachdem]] er abends endlich eingeschlafen ist, falle ich selbst sofort ins Bett."
   ],
   "source": {
    "chapter": 78,
    "exercise": "5"
   },
   "perGap": true
  },
  {
   "id": "u8",
   "type": "fill",
   "title": "Maltes Samstag: die richtige Zeitform",
   "instr": "Ergänze das Verb in der richtigen Zeitform. Schau zuerst auf den Hauptsatz: Der nachdem-Satz steht eine Zeitstufe früher.",
   "items": [
    "Nachdem Malte am Samstag [[aufgewacht war]] (aufwachen), ist er sofort zum Bäcker gegangen.",
    "Er liest immer die Zeitung, nachdem er [[gefrühstückt hat]] (frühstücken).",
    "Heute hat seine Freundin erst angerufen, nachdem er schon [[losgefahren war]] (losfahren).",
    "Nachdem er im Fitnessstudio angekommen ist, [[zieht]] (ziehen) er sich normalerweise zuerst um.",
    "Am Nachmittag hat er erst gegessen, nachdem er die ganze Wohnung [[geputzt hatte]] (putzen).",
    "Sonntags ist er erst zufrieden, nachdem er seine Oma [[angerufen hat]] (anrufen).",
    "Nachdem er am Abend noch eine Serie [[gesehen hatte]] (sehen), schlief er auf dem Sofa ein."
   ],
   "source": {
    "chapter": 78,
    "exercise": "6"
   },
   "perGap": true
  }
 ],
 "speak": {
  "title": "Mein Tag in Etappen",
  "intro": "Bilde einen Satz mit dem Konnektor. Beginne mit dem Nebensatz.",
  "altLabel": "Andere Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "footprints",
      "① joggen"
     ],
     [
      "e",
      "",
      "bevor"
     ],
     [
      "x",
      "coffee",
      "② frühstücken"
     ]
    ],
    "say": "{e:Bevor} ich {v:frühstücke}, gehe ich joggen."
   },
   {
    "cue": [
     [
      "x",
      "chef-hat",
      "kochen"
     ],
     [
      "e",
      "",
      "während"
     ],
     [
      "x",
      "music",
      "Musik hören"
     ]
    ],
    "say": "{e:Während} ich {v:koche}, höre ich Musik."
   },
   {
    "cue": [
     [
      "x",
      "utensils",
      "① essen"
     ],
     [
      "e",
      "",
      "nachdem"
     ],
     [
      "x",
      "trees",
      "② spazieren gehen"
     ]
    ],
    "say": "{e:Nachdem} ich {v:gegessen habe}, gehe ich spazieren."
   },
   {
    "cue": [
     [
      "x",
      "map-pin",
      "in Berlin wohnen"
     ],
     [
      "e",
      "",
      "seit"
     ],
     [
      "x",
      "bike",
      "Fahrrad fahren"
     ]
    ],
    "say": "{e:Seit} ich in Berlin {v:wohne}, fahre ich Fahrrad.",
    "alt": "{e:Seitdem} ich in Berlin {v:wohne}, fahre ich Fahrrad."
   },
   {
    "cue": [
     [
      "x",
      "briefcase",
      "① die Arbeit beenden (gestern)"
     ],
     [
      "e",
      "",
      "nachdem"
     ],
     [
      "x",
      "shopping-cart",
      "② einkaufen"
     ]
    ],
    "say": "{e:Nachdem} ich die Arbeit {v:beendet hatte}, habe ich eingekauft.",
    "alt": "{e:Nachdem} ich die Arbeit {v:beendet hatte}, kaufte ich ein."
   },
   {
    "cue": [
     [
      "x",
      "bus",
      "im Bus sitzen"
     ],
     [
      "e",
      "",
      "während"
     ],
     [
      "x",
      "book-open",
      "Vokabeln lernen"
     ]
    ],
    "say": "{e:Während} ich im Bus {v:sitze}, lerne ich Vokabeln."
   },
   {
    "cue": [
     [
      "x",
      "lock",
      "① die Balkontür abschließen"
     ],
     [
      "e",
      "",
      "bevor"
     ],
     [
      "x",
      "door-open",
      "② die Wohnung verlassen"
     ]
    ],
    "say": "{e:Bevor} ich die Wohnung {v:verlasse}, schließe ich die Balkontür ab."
   }
  ]
 },
 "source": {
  "chapter": 78,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky() + `<path d="M40 300H480" stroke="var(--ink)" stroke-width="3"/><path d="M470 292l12 8l-12 8" fill="var(--ink)"/>` +
    K.shadow(130, 34, 300) + K.person({ x: 130, y: 300, s: .8, shirt: 'var(--akk)', skin: 1, hair: 'short', armL: 'up', armR: 'out', face: 'open' }) +
    K.table(380, 230, 140) + K.cup(356, 230) + K.plate(408, 230) +
    K.tag(130, 90, '1. joggen', 'akk') + K.tag(380, 170, '2. frühstücken', 'nom') + K.arrow('M190 200Q260 150 320 190', 'var(--faint)'),
    'Zuerst joggt ein Mann, danach frühstückt er.') }));
