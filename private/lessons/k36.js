/* Kapitel 36 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 36,
 "level": "A2",
 "group": "Wo? Wohin? Woher?",
 "title": "Wo oder wohin? Neun Präpositionen mit zwei Fällen",
 "kicker": "im Garten – in den Garten",
 "intro": "Neun Präpositionen können mit <b>Dativ</b> oder mit <b>Akkusativ</b> stehen: an, auf, hinter, in, neben, über, unter, vor, zwischen. Die Frage entscheidet: <b>Wo?</b> (Ort) → Dativ, <b>Wohin?</b> (Richtung) → Akkusativ.",
 "hero": "Ich gehe {a:ins Kino}. – Jetzt bin ich {d:im Kino}.",
 "lemmas": {
  "ins": "in",
  "im": "in",
  "ans": "an",
  "am": "an",
  "aufs": "auf"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Zwei Fragen – zwei Fälle",
   "min": "14rem",
   "items": [
    {
     "t": "Wohin? → Akkusativ",
     "s": "Richtung (direktiv)",
     "k": "a",
     "icon": "move-right",
     "p": "Etwas oder jemand bewegt sich zu einem Ziel. Danach ist es an einem neuen Ort.",
     "ex": "Amara stellt die Lampe {a:auf den Schreibtisch}."
    },
    {
     "t": "Wo? → Dativ",
     "s": "Ort (situativ)",
     "k": "d",
     "icon": "map-pin",
     "p": "Etwas ist schon an einem Ort, oder man macht dort etwas. Es gibt kein neues Ziel.",
     "ex": "Die Lampe steht {d:auf dem Schreibtisch}."
    }
   ],
   "foot": "Die Präposition bleibt gleich. Erst der Artikel zeigt, ob du von einer Richtung oder von einem Ort sprichst."
  },
  {
   "type": "grid",
   "title": "Die neun Wechselpräpositionen",
   "head": [
    "",
    "Bild im Kopf",
    "Wohin? + Akkusativ",
    "Wo? + Dativ"
   ],
   "rows": [
    [
     "in",
     "hinein, nach innen",
     "Der Ball rollt {a:in den Karton}.",
     "Der Ball liegt {d:im Karton}."
    ],
    [
     "an",
     "seitlich dran, mit Kontakt (Wand, Fenster, Wasser)",
     "Wanjiru lehnt das Rad {a:an die Mauer}.",
     "Das Rad lehnt {d:an der Mauer}."
    ],
    [
     "auf",
     "von oben auf eine Fläche",
     "Die Katze springt {a:auf das Garagendach}.",
     "Die Katze sitzt {d:auf dem Garagendach}."
    ],
    [
     "über",
     "oben, ohne Kontakt",
     "Kato hängt die Lampe {a:über den Esstisch}.",
     "Die Lampe hängt {d:über dem Esstisch}."
    ],
    [
     "unter",
     "darunter",
     "Der Hund kriecht {a:unter den Tisch}.",
     "Der Hund liegt {d:unter dem Tisch}."
    ],
    [
     "vor",
     "auf der Vorderseite",
     "Lena stellt die Stiefel {a:vor die Tür}.",
     "Die Stiefel stehen {d:vor der Tür}."
    ],
    [
     "hinter",
     "auf der Rückseite",
     "Das Kind versteckt sich {a:hinter den Vorhang}.",
     "Das Kind steht {d:hinter dem Vorhang}."
    ],
    [
     "neben",
     "direkt daneben",
     "Jonas setzt sich {a:neben seine Oma}.",
     "Jonas sitzt {d:neben seiner Oma}."
    ],
    [
     "zwischen",
     "in der Mitte von zwei Dingen",
     "Ich lege das Foto {a:zwischen die Hefte}.",
     "Das Foto liegt {d:zwischen den Heften}."
    ]
   ],
   "foot": "Für alle neun gilt dieselbe Regel. Das Bild im Kopf bleibt gleich – nur der Fall wechselt."
  },
  {
   "type": "merk",
   "text": "{e:an, auf, hinter, in, neben, über, unter, vor, zwischen}: Wo? → {d:Dativ} · Wohin? → {a:Akkusativ}"
  },
  {
   "type": "grid",
   "title": "Die Artikel nach Wo? und Wohin?",
   "head": [
    "",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "Wohin? (Akk.)",
     "in {a:den} Garten",
     "in {a:das} Haus",
     "in {a:die} Küche",
     "in {a:die} Zimmer"
    ],
    [
     "Wo? (Dat.)",
     "in {d:dem} Garten",
     "in {d:dem} Haus",
     "in {d:der} Küche",
     "in {d:den} Zimmer{e:n}"
    ],
    [
     "Wohin? (Akk.)",
     "auf {a:einen} Hügel",
     "auf {a:ein} Boot",
     "auf {a:eine} Insel",
     "auf Hügel"
    ],
    [
     "Wo? (Dat.)",
     "auf {d:einem} Hügel",
     "auf {d:einem} Boot",
     "auf {d:einer} Insel",
     "auf Hügel{e:n}"
    ]
   ],
   "foot": "Im Dativ Plural bekommt das Nomen ein <b>-n</b>, wenn es nicht schon auf -n oder -s endet: in den Zimmer<b>n</b>, aber: in den Autos. Possessivartikel funktionieren wie ein: {a:in meinen} Rucksack – {d:in meinem} Rucksack."
  },
  {
   "type": "grid",
   "title": "Kurzformen",
   "head": [
    "",
    "Wohin? (Akkusativ)",
    "Wo? (Dativ)"
   ],
   "rows": [
    [
     "in",
     "in + das = {a:ins}",
     "in + dem = {d:im}"
    ],
    [
     "an",
     "an + das = {a:ans}",
     "an + dem = {d:am}"
    ]
   ],
   "foot": "Normalerweise sagt und schreibt man die Kurzform: {a:ins} Kino, {d:am} Fenster. Die lange Form (in das, an dem) betont den Artikel: in <b>das</b> Haus dort, nicht in dieses. In der gesprochenen Sprache hört man auch {a:aufs} (auf + das): aufs Dach."
  },
  {
   "type": "cards",
   "title": "Das Verb hilft bei der Frage",
   "min": "14rem",
   "items": [
    {
     "t": "Bewegung zu einem Ziel → Wohin?",
     "k": "a",
     "icon": "footprints",
     "p": "gehen, fahren, laufen, fliegen, steigen, bringen, schicken – und legen, stellen, setzen, hängen (etwas irgendwohin)",
     "ex": "Ayla steigt {a:in den Bus}. Sie legt die Tasche {a:auf den Sitz}."
    },
    {
     "t": "An einem Ort sein oder etwas tun → Wo?",
     "k": "d",
     "icon": "map-pin",
     "p": "sein, wohnen, bleiben, arbeiten, warten, sitzen, stehen, liegen, hängen – auch essen, spielen, lernen an einem Ort",
     "ex": "Ayla sitzt {d:im Bus}. Die Tasche liegt {d:auf dem Sitz}."
    }
   ],
   "foot": "Achtung: Auch Bewegung kann an einem Ort bleiben. Die Kinder rennen {d:im Hof} herum = Wo? (Sie bleiben im Hof.) Frag immer: Gibt es ein <b>neues Ziel</b>? Dann Wohin? und Akkusativ."
  },
  {
   "type": "note",
   "title": "zwischen braucht zwei",
   "text": "Nach zwischen steht ein Plural oder zwei Nomen mit und: Die Katze schläft {d:zwischen den Kissen}. Ich stelle den Stuhl {a:zwischen das Bett und den Schrank}."
  },
  {
   "type": "cards",
   "title": "Welcher Fall nach welcher Präposition?",
   "min": "12rem",
   "items": [
    {
     "t": "immer Dativ",
     "s": "Kapitel 33",
     "k": "d",
     "p": "mit, nach, aus, zu, von, bei, seit",
     "ex": "Ich komme {d:aus dem Büro}."
    },
    {
     "t": "immer Akkusativ",
     "s": "Kapitel 34",
     "k": "a",
     "p": "durch, für, gegen, ohne, um",
     "ex": "Wir laufen {a:durch den Wald}."
    },
    {
     "t": "Dativ oder Akkusativ",
     "s": "Kapitel 35 und 36",
     "k": "b",
     "p": "an, auf, hinter, in, neben, über, unter, vor, zwischen: Wo? → Dativ, Wohin? → Akkusativ",
     "ex": "Wir zelten {d:im Wald}. – Wir gehen {a:in den Wald}."
    }
   ],
   "foot": "Nur bei den neun Wechselpräpositionen fragst du Wo? oder Wohin?. Bei den anderen ist der Fall fest – auch bei Bewegung: Ich gehe {d:zum} Zahnarzt (immer Dativ)."
  },
  {
   "type": "note",
   "title": "Wie geht es weiter?",
   "text": "Kapitel 35 zeigt die neun Präpositionen nur mit Dativ. Für Städte, Länder, Personen und Geschäfte gibt es eigene Präpositionen: nach Wien, zum Bäcker, bei Oma (Kapitel 37–39). legen/liegen, stellen/stehen, setzen/sitzen und hängen erklärt Kapitel 67 genauer."
  },
  {
   "type": "note",
   "title": "Partnerspiel: Ein Zimmer einrichten",
   "text": "Im Partnerspiel richtet ihr zusammen Ayşes neues Zimmer ein. Wer die Anweisung gibt, fragt Wohin? und benutzt den {a:Akkusativ} mit stellen, legen, hängen: Stell den Koffer {a:auf den} Schrank. Wer kontrolliert, sagt, wo es jetzt ist – Wo? mit {d:Dativ} und stehen, liegen, hängen: Jetzt steht der Koffer {d:auf dem} Schrank."
  }
 ],
 "examples": [
  "Die Kinder laufen {a:in den Hof}.",
  "Die Kinder spielen {d:im Hof}.",
  "Leg den Schlüssel bitte {a:neben das Telefon}!",
  "Der Schlüssel liegt {d:neben dem Telefon}.",
  "Wir fahren im August {a:an die Ostsee}.",
  "Im August sind wir {d:an der Ostsee}.",
  "Kato hängt den Kalender {a:über den Schreibtisch}.",
  "Der Kalender hängt {d:über dem Schreibtisch}."
 ],
 "exercises": [
  {
   "id": "u3",
   "type": "type",
   "title": "Wohin springt Minka?",
   "instr": "Die Katze Minka ist überall. Schreib, wohin sie läuft oder springt. Benutze die Präposition und das Nomen in Klammern.",
   "source": {
    "chapter": 36,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Wohin springt Minka? (auf · der Schrank)",
     "pre": "Minka springt",
     "end": ".",
     "ok": [
      "auf den Schrank"
     ]
    },
    {
     "q": "Wohin läuft Minka? (unter · das Bett)",
     "pre": "Minka läuft",
     "end": ".",
     "ok": [
      "unter das Bett",
      "unters Bett"
     ]
    },
    {
     "q": "Wohin springt Minka? (über · die Mauer)",
     "pre": "Minka springt",
     "end": ".",
     "ok": [
      "über die Mauer"
     ]
    },
    {
     "q": "Wohin läuft Minka? (vor · der Kamin)",
     "pre": "Minka läuft",
     "end": ".",
     "ok": [
      "vor den Kamin"
     ]
    },
    {
     "q": "Wohin läuft Minka? (hinter · das Sofa)",
     "pre": "Minka läuft",
     "end": ".",
     "ok": [
      "hinter das Sofa",
      "hinters Sofa"
     ]
    },
    {
     "q": "Wohin springt Minka? (neben · die Vase)",
     "pre": "Minka springt",
     "end": ".",
     "ok": [
      "neben die Vase"
     ]
    },
    {
     "q": "Wohin springt Minka? (an · das Fenster)",
     "pre": "Minka springt",
     "end": ".",
     "ok": [
      "ans Fenster",
      "an das Fenster"
     ]
    },
    {
     "q": "Wohin springt Minka? (zwischen · die Kissen, Plural)",
     "pre": "Minka springt",
     "end": ".",
     "ok": [
      "zwischen die Kissen"
     ]
    },
    {
     "q": "Wohin springt Minka? (in · der Korb)",
     "pre": "Minka springt",
     "end": ".",
     "ok": [
      "in den Korb"
     ]
    }
   ]
  },
  {
   "id": "u5",
   "type": "choice",
   "title": "Welche Frage passt zum Verb?",
   "instr": "Fragt man bei diesem Verb normalerweise Wo? oder Wohin? Denk an einen typischen Satz mit dem Verb.",
   "source": {
    "chapter": 36,
    "exercise": "2"
   },
   "items": [
    "legen → ((Wohin?|Wo?))",
    "wohnen → ((Wo?|Wohin?))",
    "stellen → ((Wohin?|Wo?))",
    "arbeiten → ((Wo?|Wohin?))",
    "setzen → ((Wohin?|Wo?))",
    "liegen → ((Wo?|Wohin?))",
    "werfen → ((Wohin?|Wo?))",
    "bleiben → ((Wo?|Wohin?))",
    "schicken → ((Wohin?|Wo?))",
    "schlafen → ((Wo?|Wohin?))",
    "einziehen → ((Wohin?|Wo?))",
    "warten → ((Wo?|Wohin?))"
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "match",
   "title": "Frage und Antwort",
   "instr": "Welche Antwort passt zu welcher Frage? Achte auf Wo? und Wohin? – und auf den Artikel.",
   "source": {
    "chapter": 36,
    "exercise": "3"
   },
   "items": [
    {
     "l": "Wohin stellst du die Tomatenpflanzen?",
     "r": "Auf den Balkon."
    },
    {
     "l": "Wo wachsen deine Tomaten?",
     "r": "Auf dem Balkon."
    },
    {
     "l": "Wohin zieht deine Tante im Mai?",
     "r": "In die Schweiz."
    },
    {
     "l": "Wo lebt deine Tante jetzt?",
     "r": "In der Schweiz."
    },
    {
     "l": "Wohin bringst du die ausgeliehenen Bücher zurück?",
     "r": "In die Stadtbibliothek."
    },
    {
     "l": "Wo hast du die Bücher ausgeliehen?",
     "r": "In der Stadtbibliothek."
    },
    {
     "l": "Wohin hängst du den Spiegel?",
     "r": "An die Badezimmertür."
    },
    {
     "l": "Wo hängt der Spiegel?",
     "r": "An der Badezimmertür."
    }
   ]
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Wo? oder Wohin?",
   "instr": "Lies die Antwort. Welche Frage hat die Person gehört?",
   "source": {
    "chapter": 36,
    "exercise": "4"
   },
   "items": [
    "• ((Wohin?|Wo?)) • Ich laufe schnell in die Apotheke.",
    "• ((Wo?|Wohin?)) • Im zweiten Stock, Zimmer 214.",
    "• ((Wohin?|Wo?)) • Wir fahren morgen an die Nordsee. Kommst du mit?",
    "• ((Wo?|Wohin?)) • Meine Schwester arbeitet in einem Krankenhaus.",
    "• ((Wohin?|Wo?)) • In den Keller, ich hole Apfelsaft.",
    "• ((Wo?|Wohin?)) • Im Keller, ich suche mein Fahrrad.",
    "• ((Wo?|Wohin?)) • Die Katze schläft unter dem Sofa.",
    "• ((Wohin?|Wo?)) • Er setzt das Baby in den Kinderwagen.",
    "• ((Wo?|Wohin?)) • Auf dem Parkplatz neben der Post.",
    "• ((Wohin?|Wo?)) • Neben die Garage, da ist noch Platz für dein Auto."
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Pläne fürs Wochenende",
   "instr": "Ergänze den Artikel oder die Kurzform im Dativ oder Akkusativ. Der erste Buchstabe ist schon da.",
   "source": {
    "chapter": 36,
    "exercise": "5"
   },
   "items": [
    "Leon: Was machen wir am Samstag? Fahren wir an [[^den]] See?",
    "Ayla: Ach nein, [[^am|an dem]] See waren wir doch letzte Woche. Ich will lieber in [[^den]] Wald.",
    "Ayla: Dort können wir auf [[^einen]] Aussichtsturm steigen.",
    "Leon: Warst du schon mal in [[^den]] Weinbergen am Fluss?",
    "Ayla: Nein, noch nie. Aber ich möchte gern mal in [[^die]] Weinberge wandern.",
    "Leon: Und am Sonntag? Ich gehe [[^ins|in das]] Museum. Kommst du mit?",
    "Ayla: Hm, [[^im|in dem]] Museum war ich erst vor zwei Wochen. Wir können in [[^ein]] Café am Markt gehen.",
    "Leon: Gute Idee! Und danach sitzen wir noch ein bisschen [[^im|in dem]] Park."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Kofi räumt auf",
   "instr": "Wo liegt oder steht alles vorher? Wohin räumt Kofi es? Ergänze mit der Präposition und dem Nomen in Klammern.",
   "source": {
    "chapter": 36,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Vorher: (auf · der Boden)",
     "pre": "Die Jacke liegt",
     "end": ".",
     "ok": [
      "auf dem Boden"
     ]
    },
    {
     "q": "Kofi räumt auf: (an · die Garderobe)",
     "pre": "Kofi hängt die Jacke",
     "end": ".",
     "ok": [
      "an die Garderobe"
     ]
    },
    {
     "q": "Vorher: (in · die Spüle)",
     "pre": "Die Teller stehen",
     "end": ".",
     "ok": [
      "in der Spüle"
     ]
    },
    {
     "q": "Kofi räumt auf: (in · der Schrank)",
     "pre": "Kofi stellt die Teller",
     "end": ".",
     "ok": [
      "in den Schrank"
     ]
    },
    {
     "q": "Vorher: (unter · der Tisch)",
     "pre": "Die Turnschuhe liegen",
     "end": ".",
     "ok": [
      "unter dem Tisch",
      "unterm Tisch"
     ]
    },
    {
     "q": "Kofi räumt auf: (neben · die Tür)",
     "pre": "Kofi stellt die Turnschuhe",
     "end": ".",
     "ok": [
      "neben die Tür"
     ]
    },
    {
     "q": "Vorher: (auf · der Stuhl)",
     "pre": "Das Kissen liegt",
     "end": ".",
     "ok": [
      "auf dem Stuhl"
     ]
    },
    {
     "q": "Kofi räumt auf: (auf · das Sofa)",
     "pre": "Kofi legt das Kissen",
     "end": ".",
     "ok": [
      "auf das Sofa",
      "aufs Sofa"
     ]
    },
    {
     "q": "Vorher: (zwischen · die Zeitungen)",
     "pre": "Die Comics liegen",
     "end": ".",
     "ok": [
      "zwischen den Zeitungen"
     ]
    },
    {
     "q": "Kofi räumt auf: (in · das Regal)",
     "pre": "Kofi stellt die Comics",
     "end": ".",
     "ok": [
      "ins Regal",
      "in das Regal"
     ]
    },
    {
     "q": "Vorher: (hinter · der Fernseher)",
     "pre": "Die Brille liegt",
     "end": ".",
     "ok": [
      "hinter dem Fernseher"
     ]
    },
    {
     "q": "Kofi räumt auf: (auf · der Nachttisch)",
     "pre": "Kofi legt die Brille",
     "end": ".",
     "ok": [
      "auf den Nachttisch"
     ]
    }
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Da war ich schon!",
   "instr": "Jemand fragt: Kommst du mit? Du warst schon dort. Antworte mit Wo? und Dativ.",
   "source": {
    "chapter": 36,
    "training": "Wechselpräpositionen: Wohin? → Wo?"
   },
   "items": [
    {
     "q": "Kommst du mit in den Zoo?",
     "pre": "Nein danke, ich war gestern schon",
     "end": ".",
     "ok": [
      "im Zoo",
      "in dem Zoo"
     ]
    },
    {
     "q": "Kommst du mit ins Schwimmbad?",
     "pre": "Nein danke, ich war gestern schon",
     "end": ".",
     "ok": [
      "im Schwimmbad",
      "in dem Schwimmbad"
     ]
    },
    {
     "q": "Kommst du mit in die Bibliothek?",
     "pre": "Nein danke, ich war gestern schon",
     "end": ".",
     "ok": [
      "in der Bibliothek"
     ]
    },
    {
     "q": "Kommst du mit auf den Markt?",
     "pre": "Nein danke, ich war gestern schon",
     "end": ".",
     "ok": [
      "auf dem Markt"
     ]
    },
    {
     "q": "Kommst du mit ins Café?",
     "pre": "Nein danke, ich war gestern schon",
     "end": ".",
     "ok": [
      "im Café",
      "in dem Café"
     ]
    },
    {
     "q": "Kommst du mit an den See?",
     "pre": "Nein danke, ich war gestern schon",
     "end": ".",
     "ok": [
      "am See",
      "an dem See"
     ]
    },
    {
     "q": "Kommst du mit ins Stadion?",
     "pre": "Nein danke, ich war gestern schon",
     "end": ".",
     "ok": [
      "im Stadion",
      "in dem Stadion"
     ]
    },
    {
     "q": "Kommst du mit auf die Party?",
     "pre": "Nein danke, ich war gestern schon",
     "end": ".",
     "ok": [
      "auf der Party"
     ]
    },
    {
     "q": "Kommst du mit auf den Spielplatz?",
     "pre": "Nein danke, ich war gestern schon",
     "end": ".",
     "ok": [
      "auf dem Spielplatz"
     ]
    },
    {
     "q": "Kommst du mit in die Oper?",
     "pre": "Nein danke, ich war gestern schon",
     "end": ".",
     "ok": [
      "in der Oper"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Da gehe ich gleich hin!",
   "instr": "Jemand fragt: Warst du schon dort? Du gehst gleich hin. Antworte mit Wohin? und Akkusativ.",
   "source": {
    "chapter": 36,
    "training": "Wechselpräpositionen: Wo? → Wohin?"
   },
   "items": [
    {
     "q": "Warst du schon in der Bäckerei?",
     "pre": "Nein, ich gehe gleich",
     "end": ".",
     "ok": [
      "in die Bäckerei"
     ]
    },
    {
     "q": "Warst du schon in der Apotheke?",
     "pre": "Nein, ich gehe gleich",
     "end": ".",
     "ok": [
      "in die Apotheke"
     ]
    },
    {
     "q": "Warst du schon im Fitnessstudio?",
     "pre": "Nein, ich gehe gleich",
     "end": ".",
     "ok": [
      "ins Fitnessstudio",
      "in das Fitnessstudio"
     ]
    },
    {
     "q": "Warst du schon auf dem Flohmarkt?",
     "pre": "Nein, ich gehe gleich",
     "end": ".",
     "ok": [
      "auf den Flohmarkt"
     ]
    },
    {
     "q": "Warst du schon im Keller?",
     "pre": "Nein, ich gehe gleich",
     "end": ".",
     "ok": [
      "in den Keller"
     ]
    },
    {
     "q": "Warst du schon im Rathaus?",
     "pre": "Nein, ich gehe gleich",
     "end": ".",
     "ok": [
      "ins Rathaus",
      "in das Rathaus"
     ]
    },
    {
     "q": "Warst du schon auf dem Dachboden?",
     "pre": "Nein, ich gehe gleich",
     "end": ".",
     "ok": [
      "auf den Dachboden"
     ]
    },
    {
     "q": "Warst du schon auf der Wiese?",
     "pre": "Nein, ich gehe gleich",
     "end": ".",
     "ok": [
      "auf die Wiese"
     ]
    },
    {
     "q": "Warst du schon am Fluss?",
     "pre": "Nein, ich gehe gleich",
     "end": ".",
     "ok": [
      "an den Fluss"
     ]
    },
    {
     "q": "Warst du schon in der Kantine?",
     "pre": "Nein, ich gehe gleich",
     "end": ".",
     "ok": [
      "in die Kantine"
     ]
    }
   ]
  },
  {
   "id": "p5-1",
   "type": "type",
   "title": "Partnerspiel A: Ayşes Zimmer",
   "instr": "Du bist Partner A. Bei „Gib die Anweisung“ schreibst du einen Imperativsatz (du-Form, ohne bitte). Bei „Du malst und kontrollierst“ schreibst du, wo das Ding jetzt ist – beginne mit Jetzt. Der Plan sagt dir, wo das Ding hin soll.",
   "source": {
    "partner": "P5",
    "exercise": "A1–A11"
   },
   "items": [
    {
     "q": "Gib die Anweisung: der Koffer · der Kleiderschrank (stellen) – Plan: oben drauf",
     "pre": "",
     "end": ".",
     "ok": [
      "Stell den Koffer auf den Kleiderschrank",
      "Stelle den Koffer auf den Kleiderschrank"
     ]
    },
    {
     "q": "Dein Partner sagt: „Leg die Yogamatte unter das Bett.“ Du malst und kontrollierst: die Yogamatte · das Bett (liegen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jetzt liegt die Yogamatte unter dem Bett",
      "Die Yogamatte liegt jetzt unter dem Bett",
      "Jetzt liegt die Yogamatte unterm Bett",
      "Die Yogamatte liegt jetzt unterm Bett"
     ]
    },
    {
     "q": "Gib die Anweisung: der Spiegel · die Tür (hängen) – Plan: seitlich dran, mit Kontakt",
     "pre": "",
     "end": ".",
     "ok": [
      "Häng den Spiegel an die Tür",
      "Hänge den Spiegel an die Tür"
     ]
    },
    {
     "q": "Dein Partner sagt: „Stell die Pflanze vor das Fenster.“ Du malst und kontrollierst: die Pflanze · das Fenster (stehen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jetzt steht die Pflanze vor dem Fenster",
      "Die Pflanze steht jetzt vor dem Fenster",
      "Jetzt steht die Pflanze vorm Fenster",
      "Die Pflanze steht jetzt vorm Fenster"
     ]
    },
    {
     "q": "Gib die Anweisung: die Gitarre · die Kommode (stellen) – Plan: daneben",
     "pre": "",
     "end": ".",
     "ok": [
      "Stell die Gitarre neben die Kommode",
      "Stelle die Gitarre neben die Kommode"
     ]
    },
    {
     "q": "Dein Partner sagt: „Häng das Poster über die Kommode.“ Du malst und kontrollierst: das Poster · die Kommode (hängen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jetzt hängt das Poster über der Kommode",
      "Das Poster hängt jetzt über der Kommode"
     ]
    },
    {
     "q": "Gib die Anweisung: der Hocker · das Bett und der Kleiderschrank (stellen) – Plan: in der Mitte",
     "pre": "",
     "end": ".",
     "ok": [
      "Stell den Hocker zwischen das Bett und den Kleiderschrank",
      "Stelle den Hocker zwischen das Bett und den Kleiderschrank"
     ]
    },
    {
     "q": "Dein Partner sagt: „Stell die Schuhe hinter die Tür.“ Du malst und kontrollierst: die Schuhe · die Tür (stehen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jetzt stehen die Schuhe hinter der Tür",
      "Die Schuhe stehen jetzt hinter der Tür"
     ]
    },
    {
     "q": "Gib die Anweisung: die Kissen (Plural) · das Bett (legen) – Plan: oben drauf",
     "pre": "",
     "end": ".",
     "ok": [
      "Leg die Kissen auf das Bett",
      "Leg die Kissen aufs Bett",
      "Lege die Kissen auf das Bett",
      "Lege die Kissen aufs Bett"
     ]
    },
    {
     "q": "Dein Partner sagt: „Leg die Socken in die Kommode.“ Du malst und kontrollierst: die Socken · die Kommode (liegen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jetzt liegen die Socken in der Kommode",
      "Die Socken liegen jetzt in der Kommode"
     ]
    },
    {
     "q": "Gib die Anweisung: der Wäschekorb · die Ecke (stellen) – Plan: hinein, in die Ecke vom Zimmer",
     "pre": "",
     "end": ".",
     "ok": [
      "Stell den Wäschekorb in die Ecke",
      "Stelle den Wäschekorb in die Ecke"
     ]
    }
   ]
  },
  {
   "id": "p5-2",
   "type": "type",
   "title": "Partnerspiel B: Ayşes Zimmer",
   "instr": "Du bist Partner B. Jetzt sind die Rollen getauscht: Bei „Gib die Anweisung“ schreibst du einen Imperativsatz (du-Form, ohne bitte). Bei „Du malst und kontrollierst“ schreibst du, wo das Ding jetzt ist – beginne mit Jetzt.",
   "source": {
    "partner": "P5",
    "exercise": "B1–B11"
   },
   "items": [
    {
     "q": "Dein Partner sagt: „Stell den Koffer auf den Kleiderschrank.“ Du malst und kontrollierst: der Koffer · der Kleiderschrank (stehen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jetzt steht der Koffer auf dem Kleiderschrank",
      "Der Koffer steht jetzt auf dem Kleiderschrank"
     ]
    },
    {
     "q": "Gib die Anweisung: die Yogamatte · das Bett (legen) – Plan: darunter",
     "pre": "",
     "end": ".",
     "ok": [
      "Leg die Yogamatte unter das Bett",
      "Leg die Yogamatte unters Bett",
      "Lege die Yogamatte unter das Bett",
      "Lege die Yogamatte unters Bett"
     ]
    },
    {
     "q": "Dein Partner sagt: „Häng den Spiegel an die Tür.“ Du malst und kontrollierst: der Spiegel · die Tür (hängen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jetzt hängt der Spiegel an der Tür",
      "Der Spiegel hängt jetzt an der Tür"
     ]
    },
    {
     "q": "Gib die Anweisung: die Pflanze · das Fenster (stellen) – Plan: davor",
     "pre": "",
     "end": ".",
     "ok": [
      "Stell die Pflanze vor das Fenster",
      "Stell die Pflanze vors Fenster",
      "Stelle die Pflanze vor das Fenster",
      "Stelle die Pflanze vors Fenster"
     ]
    },
    {
     "q": "Dein Partner sagt: „Stell die Gitarre neben die Kommode.“ Du malst und kontrollierst: die Gitarre · die Kommode (stehen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jetzt steht die Gitarre neben der Kommode",
      "Die Gitarre steht jetzt neben der Kommode"
     ]
    },
    {
     "q": "Gib die Anweisung: das Poster · die Kommode (hängen) – Plan: darüber, ohne Kontakt",
     "pre": "",
     "end": ".",
     "ok": [
      "Häng das Poster über die Kommode",
      "Hänge das Poster über die Kommode"
     ]
    },
    {
     "q": "Dein Partner sagt: „Stell den Hocker zwischen das Bett und den Kleiderschrank.“ Du malst und kontrollierst: der Hocker · das Bett und der Kleiderschrank (stehen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jetzt steht der Hocker zwischen dem Bett und dem Kleiderschrank",
      "Der Hocker steht jetzt zwischen dem Bett und dem Kleiderschrank"
     ]
    },
    {
     "q": "Gib die Anweisung: die Schuhe (Plural) · die Tür (stellen) – Plan: dahinter",
     "pre": "",
     "end": ".",
     "ok": [
      "Stell die Schuhe hinter die Tür",
      "Stelle die Schuhe hinter die Tür"
     ]
    },
    {
     "q": "Dein Partner sagt: „Leg die Kissen auf das Bett.“ Du malst und kontrollierst: die Kissen · das Bett (liegen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jetzt liegen die Kissen auf dem Bett",
      "Die Kissen liegen jetzt auf dem Bett"
     ]
    },
    {
     "q": "Gib die Anweisung: die Socken (Plural) · die Kommode (legen) – Plan: hinein",
     "pre": "",
     "end": ".",
     "ok": [
      "Leg die Socken in die Kommode",
      "Lege die Socken in die Kommode"
     ]
    },
    {
     "q": "Dein Partner sagt: „Stell den Wäschekorb in die Ecke.“ Du malst und kontrollierst: der Wäschekorb · die Ecke (stehen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jetzt steht der Wäschekorb in der Ecke",
      "Der Wäschekorb steht jetzt in der Ecke"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Schon da gewesen – oder gleich dort?",
  "intro": "Lies die Frage auf der Karte und antworte laut. Bei Wohin-Fragen warst du schon dort (Wo? + Dativ). Bei Wo-Fragen gehst du gleich hin (Wohin? + Akkusativ).",
  "altLabel": "Andere Antwort",
  "items": [
   {
    "cue": [
     [
      "a",
      "trees",
      "Gehst du mit in den Garten?"
     ]
    ],
    "say": "Nein, ich war schon {d:im Garten}."
   },
   {
    "cue": [
     [
      "a",
      "dumbbell",
      "Gehst du mit in die Turnhalle?"
     ]
    ],
    "say": "Nein, ich war schon {d:in der Turnhalle}."
   },
   {
    "cue": [
     [
      "a",
      "waves",
      "Gehst du mit ins Hallenbad?"
     ]
    ],
    "say": "Nein, ich war schon {d:im Hallenbad}."
   },
   {
    "cue": [
     [
      "a",
      "castle",
      "Gehst du mit auf den Turm?"
     ]
    ],
    "say": "Nein, ich war schon {d:auf dem Turm}."
   },
   {
    "cue": [
     [
      "a",
      "sun",
      "Fährst du mit an die Ostsee?"
     ]
    ],
    "say": "Nein, ich war schon {d:an der Ostsee}."
   },
   {
    "cue": [
     [
      "a",
      "tree-pine",
      "Gehst du mit in den Wald?"
     ]
    ],
    "say": "Nein, ich war schon {d:im Wald}."
   },
   {
    "cue": [
     [
      "a",
      "party-popper",
      "Gehst du mit aufs Volksfest?"
     ]
    ],
    "say": "Nein, ich war schon {d:auf dem Volksfest}."
   },
   {
    "cue": [
     [
      "a",
      "beer",
      "Gehst du mit in die Kneipe?"
     ]
    ],
    "say": "Nein, ich war schon {d:in der Kneipe}."
   },
   {
    "cue": [
     [
      "a",
      "star",
      "Gehst du mit ins Planetarium?"
     ]
    ],
    "say": "Nein, ich war schon {d:im Planetarium}."
   },
   {
    "cue": [
     [
      "a",
      "newspaper",
      "Gehst du mit an den Kiosk?"
     ]
    ],
    "say": "Nein, ich war schon {d:am Kiosk}."
   },
   {
    "cue": [
     [
      "d",
      "hammer",
      "Warst du schon im Baumarkt?"
     ]
    ],
    "say": "Nein, aber ich gehe gleich {a:in den Baumarkt}."
   },
   {
    "cue": [
     [
      "d",
      "utensils",
      "Warst du schon in der Mensa?"
     ]
    ],
    "say": "Nein, aber ich gehe gleich {a:in die Mensa}."
   },
   {
    "cue": [
     [
      "d",
      "rabbit",
      "Warst du schon im Tierpark?"
     ]
    ],
    "say": "Nein, aber ich gehe gleich {a:in den Tierpark}."
   },
   {
    "cue": [
     [
      "d",
      "carrot",
      "Warst du schon auf dem Wochenmarkt?"
     ]
    ],
    "say": "Nein, aber ich gehe gleich {a:auf den Wochenmarkt}."
   },
   {
    "cue": [
     [
      "d",
      "sailboat",
      "Warst du schon am Bodensee?"
     ]
    ],
    "say": "Nein, aber ich fahre gleich {a:an den Bodensee}."
   },
   {
    "cue": [
     [
      "d",
      "snowflake",
      "Warst du schon auf der Eisbahn?"
     ]
    ],
    "say": "Nein, aber ich gehe gleich {a:auf die Eisbahn}."
   },
   {
    "cue": [
     [
      "d",
      "sun",
      "Warst du schon im Freibad?"
     ]
    ],
    "say": "Nein, aber ich gehe gleich {a:ins Freibad}."
   },
   {
    "cue": [
     [
      "d",
      "image",
      "Warst du schon in der Galerie?"
     ]
    ],
    "say": "Nein, aber ich gehe gleich {a:in die Galerie}."
   },
   {
    "cue": [
     [
      "d",
      "tent",
      "Warst du schon auf dem Campingplatz?"
     ]
    ],
    "say": "Nein, aber ich gehe gleich {a:auf den Campingplatz}."
   },
   {
    "cue": [
     [
      "d",
      "camera",
      "Warst du schon im Fotostudio?"
     ]
    ],
    "say": "Nein, aber ich gehe gleich {a:ins Fotostudio}."
   }
  ]
 },
 "source": {
  "chapter": 36,
  "partners": [
   "P5"
  ]
 },
 "exercisePaging": true
}, { art: K => K.svg(K.street() +
    `<rect x="250" y="96" width="240" height="192" fill="var(--die)"/><rect x="250" y="96" width="240" height="22" fill="var(--ink)" opacity=".2"/>
<rect x="280" y="128" width="180" height="40" rx="6" fill="var(--ink)"/><text x="370" y="157" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="26" fill="var(--sun)" letter-spacing="6">KINO</text>
${[290, 318, 346, 374, 402, 430].map(x => `<circle cx="${x + 6}" cy="178" r="4" fill="var(--sun)"/>`).join('')}
<rect x="330" y="200" width="80" height="88" rx="4" fill="var(--sky1)" opacity=".9"/><path d="M370 200V288" stroke="var(--ink)" stroke-width="2"/>` +
    K.shadow(140) + K.person({ x: 140, shirt: 'var(--akk)', skin: 4, hair: 'bun', hc: 'var(--hair3)', armR: 'out', face: 'open' }) +
    K.arrow('M190 250Q260 230 322 252', 'var(--akk)') +
    `<g transform="translate(352 288) scale(.55)"><circle cx="0" cy="-160" r="23" fill="var(--skin1)"/><path d="M-23 -162Q-24 -188 0 -188Q24 -188 23 -162Q15 -178 0 -175Q-15 -178-23 -162Z" fill="var(--hair2)"/><path d="M-27 0V-72Q-27 -134 0 -134Q27 -134 27 -72V0Z" fill="var(--dat)"/></g>` +
    K.bubble(140, 96, 'Ich gehe *ins* Kino!', { tail: 'c' }) + K.tag(388, 224, 'im Kino', 'dat') + K.tag(256, 218, 'ins Kino', 'akk'),
    'Eine Frau geht ins Kino. Im Kino sitzt schon ein Mann.') }));
