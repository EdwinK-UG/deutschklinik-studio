/* Kapitel 70 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 159,
 "level": "B2",
 "group": "Nebensätze",
 "title": "Relativsätze mit der, den, dem und denen",
 "kicker": "Die Nachbarin, der ich die Blumen gieße",
 "intro": "Mit einem Relativsatz beschreibst du eine Person oder Sache genauer, ohne einen neuen Satz zu beginnen. Hier lernst du, wie du die richtige Form findest: mit und ohne Präposition.",
 "hero": "Das ist die Ärztin, der ich seit Jahren vertraue.",
 "scene": {
  "kind": "valency",
  "bubble": "Das ist die Ärztin, *der* ich vertraue.",
  "label": "Die Ärztin gibt Genus und Zahl, vertrauen verlangt den Dativ.",
  "alt": "Zwei Pfeile treffen sich beim Relativpronomen der: Von links kommt die Ärztin (feminin, Singular), von rechts das Verb vertrauen, das einen Dativ braucht.",
  "verb": "vertrauen",
  "roles": [
   {
    "case": "D",
    "text": "der"
   }
  ]
 },
 "understand": [
  {
   "type": "cards",
   "title": "Zwei Blickrichtungen",
   "items": [
    {
     "t": "Nach links schauen",
     "k": "n",
     "icon": "arrow-left",
     "s": "Genus und Numerus",
     "p": "Das Bezugswort, also das Nomen vor dem Komma, bestimmt, ob das Pronomen maskulin, neutral, feminin oder Plural ist.",
     "ex": "der Koch → der … / die Köche → die …"
    },
    {
     "t": "Nach rechts schauen",
     "k": "a",
     "icon": "arrow-right",
     "s": "Kasus ohne Präposition",
     "p": "Das Verb im Relativsatz entscheidet. Ist das Pronomen Subjekt, steht es im Nominativ; ist es Ergänzung von sehen, kaufen …, im Akkusativ; bei helfen, danken, gehören, gefallen … im Dativ.",
     "ex": "der Koch, {n:der} hier kocht / {a:den} ich kenne / {d:dem} ich helfe"
    },
    {
     "t": "Präposition vorn",
     "k": "d",
     "icon": "link",
     "s": "Kasus mit Präposition",
     "p": "Verlangt das Verb eine Präposition (warten auf, sprechen mit, sich freuen über), steht sie am Anfang des Relativsatzes vor dem Pronomen und bestimmt den Kasus.",
     "ex": "der Koch, auf {a:den} wir warten / mit {d:dem} wir sprechen"
    },
    {
     "t": "Der Hauptsatz zählt nicht",
     "k": "ac",
     "icon": "circle-off",
     "s": "Kein Kasus wird übernommen",
     "p": "Welche Rolle das Bezugswort im Hauptsatz spielt, ist für das Pronomen egal. Nur seine Aufgabe im Relativsatz zählt.",
     "ex": "Ich rufe {a:den Koch} an, {n:der} das Essen gebracht hat."
    }
   ],
   "scene": {
    "kind": "valency",
    "bubble": "Die Köche, *mit denen* wir sprechen.",
    "label": "Die Präposition mit legt den Dativ fest.",
    "alt": "Ein Pfeil von der Präposition mit zeigt auf denen: Dativ Plural.",
    "verb": "sprechen mit",
    "roles": [
     {
      "case": "P",
      "text": "mit"
     },
     {
      "case": "D",
      "text": "denen"
     }
    ]
   }
  },
  {
   "type": "grid",
   "title": "Alle Formen im Überblick",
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
     "der",
     "das",
     "die",
     "die"
    ],
    [
     "Akkusativ",
     "den",
     "das",
     "die",
     "die"
    ],
    [
     "Dativ",
     "dem",
     "dem",
     "der",
     "den{e:en}"
    ]
   ],
   "hl": [
    2
   ],
   "foot": "Elf der zwölf Formen sehen aus wie der bestimmte Artikel. Nur im Dativ Plural ist das Pronomen länger: den{e:en}. Achte auch auf der: Es ist Nominativ maskulin oder Dativ feminin."
  },
  {
   "type": "note",
   "title": "Das Verb steht am Ende, die Präposition nie",
   "text": "Weil ein Relativsatz zu den Nebensätzen gehört, wandert die finite Verbform ganz nach hinten (…, den ich gestern {v:getroffen habe}). Eine Präposition bleibt dagegen nie am Ende stehen, sondern steht direkt vor dem Pronomen: das Werkzeug, mit dem wir arbeiten – nicht: das Werkzeug, das wir mit arbeiten. Bei einem Nomen als Bezugswort nimmst du auch kein da-Wort (damit, darüber): die Schere, mit der ich schneide."
  },
  {
   "type": "note",
   "title": "Wo der Relativsatz steht und wo die Kommas stehen",
   "text": "Ein Relativsatz folgt seinem Bezugswort so dicht wie möglich. Deshalb steht er oft mitten im Hauptsatz und wird dann von zwei Kommas eingerahmt: Der Bus, der um acht fährt, ist meistens voll. Am Satzende genügt ein Komma davor. Höchstens ein kurzes Stück, meistens nur der letzte Verbteil, darf zwischen Bezugswort und Relativsatz stehen: Ich habe die Mail gelesen, die du geschickt hast. Steht mehr dazwischen, wird der Bezug unklar, und du schiebst den Relativsatz nach vorn.",
   "scene": {
    "kind": "token-path",
    "bubble": "Der Bus, der um acht fährt, ist voll.",
    "label": "Eingeschoben: Komma davor und danach.",
    "alt": "Vier Bausteine: Der Bus · , der um acht fährt, · ist · voll.",
    "tokens": [
     "Der Bus",
     ", der um acht fährt,",
     "ist",
     "voll"
    ]
   }
  },
  {
   "type": "note",
   "title": "welcher, welche, welches",
   "text": "In geschriebenen Texten steht manchmal welcher, welche, welches (Dativ Plural: welchen) statt der, die, das. Das ist korrekt und kann helfen, wenn sonst zwei gleiche Wörter nebeneinanderstehen: die Kassiererin, welche die Quittung druckt (statt die die). Die Formen klingen aber steif und amtlich; im Normalfall bleibst du bei der, die, das. Im Genitiv gibt es keine welch-Form (dazu Kapitel 71)."
  },
  {
   "type": "merk",
   "text": "Links das Bezugswort ansehen (Genus, Zahl), rechts das Verb oder die Präposition (Kasus) – dann das Pronomen aus der Tabelle nehmen."
  }
 ],
 "examples": [
  "Der Bäcker, {n:der} an der Ecke wohnt, backt das beste Brot im Viertel.",
  "Die Jacke, {a:die} du mir geliehen hast, ist mir viel zu warm.",
  "Die Gäste, {d:denen} wir den Tisch reserviert haben, kommen eine Stunde später.",
  "Das Fahrrad, mit {d:dem} Kato zur Arbeit fährt, ist dreißig Jahre alt.",
  "Wir suchen eine Wohnung, in {d:der} auch ein Klavier Platz hat."
 ],
 "exercises": [
  {
   "id": "ga70-u1a",
   "type": "fill",
   "title": "Im Gemeinschaftsgarten · Nominativ",
   "instr": "Ergänze das Relativpronomen im Nominativ.",
   "source": {
    "chapter": 70,
    "exercise": "1a"
   },
   "items": [
    "Die Frau, [[die|welche]] dort die Tomaten gießt, heißt Wanjiru.",
    "Kennst du den Mann, [[der|welcher]] gerade das Gartentor repariert?",
    "Das Beet, [[das|welches]] am meisten Sonne bekommt, gehört den Kindern aus der Grundschule.",
    "Die Bienen, [[die|welche]] hier überall herumfliegen, kommen von einem Imker aus dem Dorf.",
    "Wir brauchen einen Schlauch, [[der|welcher]] bis zum hinteren Beet reicht."
   ],
   "perGap": true
  },
  {
   "id": "ga70-u1b",
   "type": "fill",
   "title": "Im Gemeinschaftsgarten · Akkusativ",
   "instr": "Ergänze das Relativpronomen im Akkusativ.",
   "source": {
    "chapter": 70,
    "exercise": "1b"
   },
   "items": [
    "Die Kürbisse, [[die|welche]] Tomasz im Frühling gepflanzt hat, sind riesig geworden.",
    "Wo ist der Spaten, [[den|welchen]] ich gestern an die Wand gestellt habe?",
    "Das Gartenhaus, [[das|welches]] wir letzten Sommer gebaut haben, ist schon wieder undicht.",
    "Probier mal die Himbeermarmelade, [[die|welche]] Selin gekocht hat!",
    "Der Kompost, [[den|welchen]] alle hier sammeln, wird im Herbst auf die Beete verteilt."
   ],
   "perGap": true
  },
  {
   "id": "ga70-u1c",
   "type": "fill",
   "title": "Im Gemeinschaftsgarten · Dativ",
   "instr": "Ergänze das Relativpronomen im Dativ.",
   "source": {
    "chapter": 70,
    "exercise": "1c"
   },
   "items": [
    "Das ist Herr Kato, [[dem|welchem]] der Garten seit zwanzig Jahren am Herzen liegt.",
    "Die Nachbarin, [[der|welcher]] wir jede Woche Salat schenken, bringt uns dafür Kuchen.",
    "Die Kinder, [[denen|welchen]] wir das Säen zeigen, kommen jeden Mittwoch.",
    "Das Mädchen, [[dem|welchem]] die rote Gießkanne gehört, sucht sie schon überall.",
    "Mein Bruder, [[dem|welchem]] Gartenarbeit eigentlich keinen Spaß macht, hilft heute trotzdem mit."
   ],
   "perGap": true
  },
  {
   "id": "ga70-u1d",
   "type": "fill",
   "title": "Im Gemeinschaftsgarten · mit Präposition",
   "instr": "Ergänze die Präposition und das Relativpronomen. Das Verb in Klammern hilft dir.",
   "source": {
    "chapter": 70,
    "exercise": "1d"
   },
   "items": [
    "(sich kümmern um) Das ist die Wiese, [[um die|um welche]] sich niemand richtig kümmert.",
    "(sprechen mit) Die Gärtner, [[mit denen|mit welchen]] ich gesprochen habe, empfehlen Pferdemist.",
    "(sich freuen auf) Die Ernte, [[auf die|auf welche]] wir uns alle freuen, beginnt im August.",
    "(träumen von) Das Gewächshaus, [[von dem|von welchem]] Amara schon lange träumt, ist leider zu teuer.",
    "(arbeiten mit) Der Rasenmäher, [[mit dem|mit welchem]] wir arbeiten, ist schon fünfzehn Jahre alt."
   ],
   "perGap": true
  },
  {
   "id": "ga70-u2-1",
   "type": "fill",
   "title": "In der Stadtbibliothek · Hier ist der Bibliotheksausweis",
   "instr": "Ergänze das Relativpronomen und, wenn das Verb sie braucht, die Präposition davor.",
   "source": {
    "chapter": 70,
    "exercise": "2"
   },
   "before": {
    "type": "note",
    "title": "Diese Verben brauchen eine Präposition",
    "text": "etwas mit + Dativ ausleihen · finden in + Dativ · sich wenden an + Akkusativ · sich beschweren über + Akkusativ · eine Gruppe gründen mit. Alle anderen Lücken brauchen nur das Relativpronomen."
   },
   "items": [
    "Hier ist der Bibliotheksausweis, [[der|welcher]] ab heute gültig ist.",
    "Hier ist der Bibliotheksausweis, [[den|welchen]] du am Freitag verloren hast.",
    "Hier ist der Bibliotheksausweis, [[mit dem|mit welchem]] man auch E-Books ausleihen kann.",
    "Hier ist der Bibliotheksausweis, [[dem|welchem]] man sein Alter schon ansieht."
   ],
   "perGap": true
  },
  {
   "id": "ga70-u2-2",
   "type": "fill",
   "title": "In der Stadtbibliothek · Das ist das Wörterbuch",
   "instr": "Ergänze das Relativpronomen und, wenn das Verb sie braucht, die Präposition davor.",
   "source": {
    "chapter": 70,
    "exercise": "2"
   },
   "before": {
    "type": "note",
    "title": "Diese Verben brauchen eine Präposition",
    "text": "ausleihen mit (womit?) · finden in + Dativ · sich wenden an + Akkusativ · sich beschweren über + Akkusativ · eine Gruppe gründen mit. Alle anderen Lücken brauchen nur das Relativpronomen."
   },
   "items": [
    "Das ist das Wörterbuch, [[das|welches]] im obersten Regal steht.",
    "Das ist das Wörterbuch, [[in dem|in welchem]] ich das seltene Wort gefunden habe.",
    "Das ist das Wörterbuch, [[das|welches]] mir Herr Okafor empfohlen hat.",
    "Das ist das Wörterbuch, [[dem|welchem]] leider drei Seiten fehlen."
   ],
   "perGap": true
  },
  {
   "id": "ga70-u2-3",
   "type": "fill",
   "title": "In der Stadtbibliothek · Kennst du die Bibliothekarin",
   "instr": "Ergänze das Relativpronomen und, wenn das Verb sie braucht, die Präposition davor.",
   "source": {
    "chapter": 70,
    "exercise": "2"
   },
   "before": {
    "type": "note",
    "title": "Diese Verben brauchen eine Präposition",
    "text": "ausleihen mit (womit?) · finden in + Dativ · sich wenden an + Akkusativ · sich beschweren über + Akkusativ · eine Gruppe gründen mit. Alle anderen Lücken brauchen nur das Relativpronomen."
   },
   "items": [
    "Kennst du die Bibliothekarin, [[die|welche]] am Infoschalter sitzt?",
    "Kennst du die Bibliothekarin, [[der|welcher]] ich die Bücher zurückgegeben habe?",
    "Kennst du die Bibliothekarin, [[an die|an welche]] man sich bei Fragen wenden kann?",
    "Kennst du die Bibliothekarin, [[die|welche]] alle Kinder hier so mögen?"
   ],
   "perGap": true
  },
  {
   "id": "ga70-u2-4",
   "type": "fill",
   "title": "In der Stadtbibliothek · Dort sitzen die Studierenden",
   "instr": "Ergänze das Relativpronomen und, wenn das Verb sie braucht, die Präposition davor.",
   "source": {
    "chapter": 70,
    "exercise": "2"
   },
   "before": {
    "type": "note",
    "title": "Diese Verben brauchen eine Präposition",
    "text": "ausleihen mit (womit?) · finden in + Dativ · sich wenden an + Akkusativ · sich beschweren über + Akkusativ · eine Gruppe gründen mit. Alle anderen Lücken brauchen nur das Relativpronomen."
   },
   "items": [
    "Dort sitzen die Studierenden, [[die|welche]] jeden Tag für ihre Prüfung lernen.",
    "Dort sitzen die Studierenden, [[denen|welchen]] es im Lesesaal immer zu kalt ist.",
    "Dort sitzen die Studierenden, [[mit denen|mit welchen]] ich eine Lerngruppe gegründet habe.",
    "Dort sitzen die Studierenden, [[über die|über welche]] sich der Hausmeister so oft beschwert."
   ],
   "perGap": true
  },
  {
   "id": "ga70-u3",
   "type": "type",
   "title": "Neues aus dem Hallenbad",
   "instr": "Verbinde die beiden Sätze. Der zweite Satz wird zum Relativsatz: Stelle ihn direkt hinter sein Bezugswort und setze beide Kommas.",
   "commas": true,
   "source": {
    "chapter": 70,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Die Schwimmlehrerin hat den Kindern in einem kleinen Becken eine neue Übung gezeigt. In dem Becken ist das Wasser besonders warm.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Schwimmlehrerin hat den Kindern in einem kleinen Becken, in dem das Wasser besonders warm ist, eine neue Übung gezeigt.",
      "Die Schwimmlehrerin hat den Kindern in einem kleinen Becken, in welchem das Wasser besonders warm ist, eine neue Übung gezeigt."
     ]
    },
    {
     "q": "Die Jugendlichen dürfen jetzt auch abends trainieren. Der Trainer hat ihnen eine eigene Bahn reserviert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Jugendlichen, denen der Trainer eine eigene Bahn reserviert hat, dürfen jetzt auch abends trainieren.",
      "Die Jugendlichen, welchen der Trainer eine eigene Bahn reserviert hat, dürfen jetzt auch abends trainieren."
     ]
    },
    {
     "q": "Im Sommer dürfen die Kinder ohne Begleitung schwimmen. Sie besitzen ein Schwimmabzeichen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Sommer dürfen die Kinder, die ein Schwimmabzeichen besitzen, ohne Begleitung schwimmen.",
      "Im Sommer dürfen die Kinder, welche ein Schwimmabzeichen besitzen, ohne Begleitung schwimmen."
     ]
    },
    {
     "q": "Über den neuen Eintrittspreis wurde gestern im Stadtrat gestritten. Viele Familien hatten Unterschriften dagegen gesammelt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Über den neuen Eintrittspreis, gegen den viele Familien Unterschriften gesammelt hatten, wurde gestern im Stadtrat gestritten.",
      "Über den neuen Eintrittspreis, gegen welchen viele Familien Unterschriften gesammelt hatten, wurde gestern im Stadtrat gestritten."
     ]
    },
    {
     "q": "Den Bademeister grüßen alle Kinder. Er arbeitet seit dreißig Jahren hier.",
     "pre": "",
     "end": ".",
     "ok": [
      "Den Bademeister, der seit dreißig Jahren hier arbeitet, grüßen alle Kinder.",
      "Den Bademeister, welcher seit dreißig Jahren hier arbeitet, grüßen alle Kinder.",
      "Den Bademeister, der hier seit dreißig Jahren arbeitet, grüßen alle Kinder.",
      "Den Bademeister, welcher hier seit dreißig Jahren arbeitet, grüßen alle Kinder."
     ]
    }
   ]
  },
  {
   "id": "ga70-u4",
   "type": "type",
   "title": "Sätze reparieren",
   "instr": "In jedem Satz steckt genau ein Fehler im Relativsatz oder in seiner Stellung. Schreibe den Satz richtig. Steht der Relativsatz zu weit weg, setze ihn direkt hinter sein Bezugswort.",
   "commas": true,
   "source": {
    "chapter": 70,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Wo ist das Werkzeug, das wir gestern gearbeitet haben mit?",
     "pre": "",
     "end": "?",
     "ok": [
      "Wo ist das Werkzeug, mit dem wir gestern gearbeitet haben?",
      "Wo ist das Werkzeug, mit welchem wir gestern gearbeitet haben?"
     ]
    },
    {
     "q": "Die Nachbarin hat meinem Bruder ein Fahrrad geschenkt, die im dritten Stock wohnt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Nachbarin, die im dritten Stock wohnt, hat meinem Bruder ein Fahrrad geschenkt.",
      "Die Nachbarin, welche im dritten Stock wohnt, hat meinem Bruder ein Fahrrad geschenkt."
     ]
    },
    {
     "q": "Die Schere, damit ich das Paket geöffnet habe, liegt jetzt im Flur.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Schere, mit der ich das Paket geöffnet habe, liegt jetzt im Flur.",
      "Die Schere, mit welcher ich das Paket geöffnet habe, liegt jetzt im Flur."
     ]
    },
    {
     "q": "Hast du schon die Nachricht gelesen, das ich dir geschickt habe?",
     "pre": "",
     "end": "?",
     "ok": [
      "Hast du schon die Nachricht gelesen, die ich dir geschickt habe?",
      "Hast du schon die Nachricht gelesen, welche ich dir geschickt habe?",
      "Hast du die Nachricht, die ich dir geschickt habe, schon gelesen?",
      "Hast du die Nachricht, welche ich dir geschickt habe, schon gelesen?",
      "Hast du schon die Nachricht, die ich dir geschickt habe, gelesen?",
      "Hast du schon die Nachricht, welche ich dir geschickt habe, gelesen?"
     ]
    },
    {
     "q": "Das Sofa, auf das du gerade sitzt, hat meine Oma gekauft.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Sofa, auf dem du gerade sitzt, hat meine Oma gekauft.",
      "Das Sofa, auf welchem du gerade sitzt, hat meine Oma gekauft."
     ]
    },
    {
     "q": "Die Kinder, den ich Nachhilfe gebe, schreiben morgen eine Arbeit.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kinder, denen ich Nachhilfe gebe, schreiben morgen eine Arbeit.",
      "Die Kinder, welchen ich Nachhilfe gebe, schreiben morgen eine Arbeit."
     ]
    }
   ]
  },
  {
   "id": "ga70-utraining29",
   "type": "type",
   "title": "Ja, das ist der …, mit dem …",
   "instr": "Antworte mit Ja, das ist … / Ja, das sind … und einem Relativsatz. Achte auf Präposition, Kasus und die Person (du → ich).",
   "commas": true,
   "source": {
    "chapter": 70,
    "training": 28
   },
   "items": [
    {
     "q": "Schläfst du in diesem Zimmer?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist das Zimmer, in dem ich schlafe.",
      "Ja, das ist das Zimmer, in welchem ich schlafe.",
      "Das ist das Zimmer, in dem ich schlafe.",
      "Das ist das Zimmer, in welchem ich schlafe."
     ]
    },
    {
     "q": "Arbeitest du mit diesem Programm?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist das Programm, mit dem ich arbeite.",
      "Ja, das ist das Programm, mit welchem ich arbeite.",
      "Das ist das Programm, mit dem ich arbeite.",
      "Das ist das Programm, mit welchem ich arbeite."
     ]
    },
    {
     "q": "Gehört diesem Mädchen das Kaninchen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist das Mädchen, dem das Kaninchen gehört.",
      "Ja, das ist das Mädchen, welchem das Kaninchen gehört.",
      "Das ist das Mädchen, dem das Kaninchen gehört.",
      "Das ist das Mädchen, welchem das Kaninchen gehört."
     ]
    },
    {
     "q": "Hast du diesen Kuchen gebacken?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist der Kuchen, den ich gebacken habe.",
      "Ja, das ist der Kuchen, welchen ich gebacken habe.",
      "Das ist der Kuchen, den ich gebacken habe.",
      "Das ist der Kuchen, welchen ich gebacken habe."
     ]
    },
    {
     "q": "Hast du von diesem Film geträumt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist der Film, von dem ich geträumt habe.",
      "Ja, das ist der Film, von welchem ich geträumt habe.",
      "Das ist der Film, von dem ich geträumt habe.",
      "Das ist der Film, von welchem ich geträumt habe."
     ]
    },
    {
     "q": "Wartest du auf diesen Zug?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist der Zug, auf den ich warte.",
      "Ja, das ist der Zug, auf welchen ich warte.",
      "Das ist der Zug, auf den ich warte.",
      "Das ist der Zug, auf welchen ich warte."
     ]
    },
    {
     "q": "Hast du mit diesen Nachbarn gestritten?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das sind die Nachbarn, mit denen ich gestritten habe.",
      "Ja, das sind die Nachbarn, mit welchen ich gestritten habe.",
      "Das sind die Nachbarn, mit denen ich gestritten habe.",
      "Das sind die Nachbarn, mit welchen ich gestritten habe."
     ]
    },
    {
     "q": "Hast du diesen Kindern Nachhilfe gegeben?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das sind die Kinder, denen ich Nachhilfe gegeben habe.",
      "Ja, das sind die Kinder, welchen ich Nachhilfe gegeben habe.",
      "Das sind die Kinder, denen ich Nachhilfe gegeben habe.",
      "Das sind die Kinder, welchen ich Nachhilfe gegeben habe."
     ]
    },
    {
     "q": "Freust du dich auf dieses Konzert?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist das Konzert, auf das ich mich freue.",
      "Ja, das ist das Konzert, auf welches ich mich freue.",
      "Das ist das Konzert, auf das ich mich freue.",
      "Das ist das Konzert, auf welches ich mich freue."
     ]
    },
    {
     "q": "Hast du dich über diese Rechnung geärgert?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist die Rechnung, über die ich mich geärgert habe.",
      "Ja, das ist die Rechnung, über welche ich mich geärgert habe.",
      "Das ist die Rechnung, über die ich mich geärgert habe.",
      "Das ist die Rechnung, über welche ich mich geärgert habe."
     ]
    },
    {
     "q": "Bist du stolz auf dieses Foto?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist das Foto, auf das ich stolz bin.",
      "Ja, das ist das Foto, auf welches ich stolz bin.",
      "Das ist das Foto, auf das ich stolz bin.",
      "Das ist das Foto, auf welches ich stolz bin."
     ]
    },
    {
     "q": "Hat sie diese Pflanzen gegossen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das sind die Pflanzen, die sie gegossen hat.",
      "Ja, das sind die Pflanzen, welche sie gegossen hat.",
      "Das sind die Pflanzen, die sie gegossen hat.",
      "Das sind die Pflanzen, welche sie gegossen hat."
     ]
    },
    {
     "q": "Ist dir diese Vase heruntergefallen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist die Vase, die mir heruntergefallen ist.",
      "Ja, das ist die Vase, welche mir heruntergefallen ist.",
      "Das ist die Vase, die mir heruntergefallen ist.",
      "Das ist die Vase, welche mir heruntergefallen ist."
     ]
    },
    {
     "q": "Hast du an diesem Kurs teilgenommen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist der Kurs, an dem ich teilgenommen habe.",
      "Ja, das ist der Kurs, an welchem ich teilgenommen habe.",
      "Das ist der Kurs, an dem ich teilgenommen habe.",
      "Das ist der Kurs, an welchem ich teilgenommen habe."
     ]
    },
    {
     "q": "Hast du dich an diese Lehrerin erinnert?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist die Lehrerin, an die ich mich erinnert habe.",
      "Ja, das ist die Lehrerin, an welche ich mich erinnert habe.",
      "Das ist die Lehrerin, an die ich mich erinnert habe.",
      "Das ist die Lehrerin, an welche ich mich erinnert habe."
     ]
    },
    {
     "q": "Kann man in diesem Laden gut einkaufen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist der Laden, in dem man gut einkaufen kann.",
      "Ja, das ist der Laden, in welchem man gut einkaufen kann.",
      "Das ist der Laden, in dem man gut einkaufen kann.",
      "Das ist der Laden, in welchem man gut einkaufen kann."
     ]
    },
    {
     "q": "Hat er diesen Kunden angerufen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist der Kunde, den er angerufen hat.",
      "Ja, das ist der Kunde, welchen er angerufen hat.",
      "Das ist der Kunde, den er angerufen hat.",
      "Das ist der Kunde, welchen er angerufen hat."
     ]
    },
    {
     "q": "Hilfst du dieser Kollegin?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, das ist die Kollegin, der ich helfe.",
      "Ja, das ist die Kollegin, welcher ich helfe.",
      "Das ist die Kollegin, der ich helfe.",
      "Das ist die Kollegin, welcher ich helfe."
     ]
    }
   ]
  },
  {
   "id": "gap8-uFragen0",
   "type": "type",
   "title": "Der Fall in der Musikschule · Fragen 1–5",
   "instr": "Mach aus der Beobachtung eine Frage mit Relativsatz: Wer ist …, der/die …? oder Was für ein … ist das, der/das/die …?",
   "commas": true,
   "source": {
    "partner": 8,
    "exercise": "1"
   },
   "before": {
    "type": "note",
    "title": "Ein Fall in der Musikschule",
    "text": "In der Nacht ist aus dem Instrumentenraum der Musikschule eine wertvolle Geige verschwunden. Am Morgen sieht sich die Polizei vor dem Gebäude um. Zu zweit: Eine Person fragt, die andere antwortet. Hier übst du beide Rollen."
   },
   "items": [
    {
     "q": "Auf der Treppe liegt ein Generalschlüssel. Frag nach.",
     "pre": "",
     "end": "?",
     "ok": [
      "Was für ein Generalschlüssel ist das, der auf der Treppe liegt?",
      "Was für ein Generalschlüssel ist das, welcher auf der Treppe liegt?"
     ]
    },
    {
     "q": "Am Eingang steht eine aufgeregte Frau. Frag nach.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wer ist die aufgeregte Frau, die am Eingang steht?",
      "Wer ist die aufgeregte Frau, welche am Eingang steht?"
     ]
    },
    {
     "q": "Auf der Bank sitzt ein Junge mit Kopfhörern. Frag nach.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wer ist der Junge, der mit Kopfhörern auf der Bank sitzt?",
      "Wer ist der Junge, welcher mit Kopfhörern auf der Bank sitzt?",
      "Wer ist der Junge, der auf der Bank mit Kopfhörern sitzt?",
      "Wer ist der Junge, welcher auf der Bank mit Kopfhörern sitzt?",
      "Wer ist der Junge mit Kopfhörern, der auf der Bank sitzt?",
      "Wer ist der Junge mit Kopfhörern, welcher auf der Bank sitzt?"
     ]
    },
    {
     "q": "Vom Hintereingang führen Abdrücke zum Parkplatz. Frag nach.",
     "pre": "",
     "end": "?",
     "ok": [
      "Was für Abdrücke sind das, die vom Hintereingang zum Parkplatz führen?",
      "Was für Abdrücke sind das, welche vom Hintereingang zum Parkplatz führen?"
     ]
    },
    {
     "q": "Ein Mann trägt einen Karton zu einem Lieferwagen. Frag nach.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wer ist der Mann, der einen Karton zu einem Lieferwagen trägt?",
      "Wer ist der Mann, welcher einen Karton zu einem Lieferwagen trägt?",
      "Wer ist der Mann, der einen Karton zum Lieferwagen trägt?",
      "Wer ist der Mann, welcher einen Karton zum Lieferwagen trägt?"
     ]
    }
   ]
  },
  {
   "id": "gap8-uAntworten0",
   "type": "type",
   "title": "Der Fall in der Musikschule · Antworten 1–5",
   "instr": "Beantworte die Frage mit Das ist … / Das sind … und baue die ganze Information in Relativsätze ein. Zwei Informationen ergeben zwei Relativsätze, die du mit und verbindest. Für Antwort 2 brauchst du deren (Genitiv), das kommt erst in der nächsten Lektion. Schau sie dir zuerst kurz an.",
   "commas": true,
   "source": {
    "partner": 8,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Frage: Was für ein Generalschlüssel ist das, der auf der Treppe liegt? Information: Mit dem Generalschlüssel schließt der Hausmeister den Instrumentenraum auf.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist der Generalschlüssel, mit dem der Hausmeister den Instrumentenraum aufschließt.",
      "Das ist der Generalschlüssel, mit welchem der Hausmeister den Instrumentenraum aufschließt.",
      "Das ist ein Generalschlüssel, mit dem der Hausmeister den Instrumentenraum aufschließt.",
      "Das ist ein Generalschlüssel, mit welchem der Hausmeister den Instrumentenraum aufschließt."
     ]
    },
    {
     "q": "Frage: Wer ist die aufgeregte Frau, die am Eingang steht? Information: Das ist Frau Lindqvist. Ihre Geige ist verschwunden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist Frau Lindqvist, deren Geige verschwunden ist."
     ]
    },
    {
     "q": "Frage: Wer ist der Junge, der mit Kopfhörern auf der Bank sitzt? Information: Er nimmt hier Klavierunterricht. Ihm ist gestern Abend ein Mann mit einer großen Sporttasche aufgefallen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist der Junge, der hier Klavierunterricht nimmt und dem gestern Abend ein Mann mit einer großen Sporttasche aufgefallen ist.",
      "Das ist der Junge, welcher hier Klavierunterricht nimmt und welchem gestern Abend ein Mann mit einer großen Sporttasche aufgefallen ist.",
      "Das ist der Junge, der hier Klavierunterricht nimmt und dem ein Mann mit einer großen Sporttasche gestern Abend aufgefallen ist.",
      "Das ist der Junge, welcher hier Klavierunterricht nimmt und welchem ein Mann mit einer großen Sporttasche gestern Abend aufgefallen ist.",
      "Das ist ein Junge, der hier Klavierunterricht nimmt und dem gestern Abend ein Mann mit einer großen Sporttasche aufgefallen ist.",
      "Das ist ein Junge, welcher hier Klavierunterricht nimmt und welchem gestern Abend ein Mann mit einer großen Sporttasche aufgefallen ist.",
      "Das ist ein Junge, der hier Klavierunterricht nimmt und dem ein Mann mit einer großen Sporttasche gestern Abend aufgefallen ist.",
      "Das ist ein Junge, welcher hier Klavierunterricht nimmt und welchem ein Mann mit einer großen Sporttasche gestern Abend aufgefallen ist."
     ]
    },
    {
     "q": "Frage: Was für Abdrücke sind das, die vom Hintereingang zum Parkplatz führen? Information: Das sind Abdrücke von Gummistiefeln. Der Hausmeister arbeitet in diesen Stiefeln im Garten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das sind Abdrücke von den Gummistiefeln, in denen der Hausmeister im Garten arbeitet.",
      "Das sind Abdrücke von den Gummistiefeln, in welchen der Hausmeister im Garten arbeitet.",
      "Das sind Abdrücke von Gummistiefeln, in denen der Hausmeister im Garten arbeitet.",
      "Das sind Abdrücke von Gummistiefeln, in welchen der Hausmeister im Garten arbeitet.",
      "Das sind die Abdrücke von den Gummistiefeln, in denen der Hausmeister im Garten arbeitet.",
      "Das sind die Abdrücke von den Gummistiefeln, in welchen der Hausmeister im Garten arbeitet.",
      "Das sind die Abdrücke von Gummistiefeln, in denen der Hausmeister im Garten arbeitet.",
      "Das sind die Abdrücke von Gummistiefeln, in welchen der Hausmeister im Garten arbeitet."
     ]
    },
    {
     "q": "Frage: Wer ist der Mann, der einen Karton zu einem Lieferwagen trägt? Information: Das ist der Fahrer. Er liefert jeden Dienstag Notenpapier.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist der Fahrer, der jeden Dienstag Notenpapier liefert.",
      "Das ist der Fahrer, welcher jeden Dienstag Notenpapier liefert."
     ]
    }
   ],
   "see": [
    160
   ]
  },
  {
   "id": "gap8-uFragen5",
   "type": "type",
   "title": "Der Fall in der Musikschule · Fragen 6–10",
   "instr": "Mach aus der Beobachtung eine Frage mit Relativsatz: Wer ist …, der/die …? oder Was für ein … ist das, der/das/die …?",
   "commas": true,
   "source": {
    "partner": 8,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Im Café gegenüber sitzt eine ältere Dame am Fenster. Frag nach.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wer ist die ältere Dame, die im Café gegenüber am Fenster sitzt?",
      "Wer ist die ältere Dame, welche im Café gegenüber am Fenster sitzt?",
      "Wer ist die ältere Dame, die am Fenster im Café gegenüber sitzt?",
      "Wer ist die ältere Dame, welche am Fenster im Café gegenüber sitzt?",
      "Wer ist die ältere Dame am Fenster, die im Café gegenüber sitzt?",
      "Wer ist die ältere Dame am Fenster, welche im Café gegenüber sitzt?",
      "Wer ist die ältere Dame im Café gegenüber, die am Fenster sitzt?",
      "Wer ist die ältere Dame im Café gegenüber, welche am Fenster sitzt?"
     ]
    },
    {
     "q": "Eine Frau hält einen Besen in der Hand. Frag nach.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wer ist die Frau, die einen Besen in der Hand hält?",
      "Wer ist die Frau, welche einen Besen in der Hand hält?"
     ]
    },
    {
     "q": "Die Polizistin öffnet gerade einen Geigenkasten. Frag nach.",
     "pre": "",
     "end": "?",
     "ok": [
      "Was für ein Geigenkasten ist das, den die Polizistin gerade öffnet?",
      "Was für ein Geigenkasten ist das, welchen die Polizistin gerade öffnet?"
     ]
    },
    {
     "q": "Auf einem Zettel steht eine Telefonnummer. Frag nach.",
     "pre": "",
     "end": "?",
     "ok": [
      "Was für ein Zettel ist das, auf dem eine Telefonnummer steht?",
      "Was für ein Zettel ist das, auf welchem eine Telefonnummer steht?"
     ]
    },
    {
     "q": "Im Flur ist ein Eimer umgefallen. Frag nach.",
     "pre": "",
     "end": "?",
     "ok": [
      "Was für ein Eimer ist das, der im Flur umgefallen ist?",
      "Was für ein Eimer ist das, welcher im Flur umgefallen ist?"
     ]
    }
   ]
  },
  {
   "id": "gap8-uAntworten5",
   "type": "type",
   "title": "Der Fall in der Musikschule · Antworten 6–10",
   "instr": "Beantworte die Frage mit Das ist … / Das sind … und baue die ganze Information in Relativsätze ein. Zwei Informationen ergeben zwei Relativsätze, die du mit und verbindest. Für Antwort 2 brauchst du deren (Genitiv), das kommt erst in der nächsten Lektion. Schau sie dir zuerst kurz an.",
   "commas": true,
   "source": {
    "partner": 8,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Frage: Wer ist die ältere Dame, die im Café gegenüber am Fenster sitzt? Information: Man erzählt von ihr, dass sie die Geige schon lange kaufen wollte.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist die Dame, von der man erzählt, dass sie die Geige schon lange kaufen wollte.",
      "Das ist die Dame, von welcher man erzählt, dass sie die Geige schon lange kaufen wollte.",
      "Das ist die ältere Dame, von der man erzählt, dass sie die Geige schon lange kaufen wollte.",
      "Das ist eine Dame, von der man erzählt, dass sie die Geige schon lange kaufen wollte.",
      "Das ist eine ältere Dame, von der man erzählt, dass sie die Geige schon lange kaufen wollte.",
      "Das ist die ältere Dame, von welcher man erzählt, dass sie die Geige schon lange kaufen wollte.",
      "Das ist eine Dame, von welcher man erzählt, dass sie die Geige schon lange kaufen wollte.",
      "Das ist eine ältere Dame, von welcher man erzählt, dass sie die Geige schon lange kaufen wollte."
     ]
    },
    {
     "q": "Frage: Wer ist die Frau, die einen Besen in der Hand hält? Information: Das ist die Reinigungskraft. Ihr Putzwagen stand die ganze Nacht im Flur.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist die Reinigungskraft, deren Putzwagen die ganze Nacht im Flur stand."
     ]
    },
    {
     "q": "Frage: Was für ein Geigenkasten ist das, den die Polizistin gerade öffnet? Information: Man hat den Kasten im Müllcontainer gefunden. In dem Kasten lag nur ein Ziegelstein.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist der Kasten, den man im Müllcontainer gefunden hat und in dem nur ein Ziegelstein lag.",
      "Das ist der Kasten, welchen man im Müllcontainer gefunden hat und in welchem nur ein Ziegelstein lag.",
      "Das ist der Geigenkasten, den man im Müllcontainer gefunden hat und in dem nur ein Ziegelstein lag.",
      "Das ist ein Kasten, den man im Müllcontainer gefunden hat und in dem nur ein Ziegelstein lag.",
      "Das ist ein Geigenkasten, den man im Müllcontainer gefunden hat und in dem nur ein Ziegelstein lag.",
      "Das ist der Geigenkasten, welchen man im Müllcontainer gefunden hat und in welchem nur ein Ziegelstein lag.",
      "Das ist ein Kasten, welchen man im Müllcontainer gefunden hat und in welchem nur ein Ziegelstein lag.",
      "Das ist ein Geigenkasten, welchen man im Müllcontainer gefunden hat und in welchem nur ein Ziegelstein lag."
     ]
    },
    {
     "q": "Frage: Was für ein Zettel ist das, auf dem eine Telefonnummer steht? Information: Das ist eine Quittung. Ein Pfandhaus hat sie gestern ausgestellt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist eine Quittung, die ein Pfandhaus gestern ausgestellt hat.",
      "Das ist eine Quittung, welche ein Pfandhaus gestern ausgestellt hat.",
      "Das ist eine Quittung, die gestern ein Pfandhaus ausgestellt hat.",
      "Das ist eine Quittung, welche gestern ein Pfandhaus ausgestellt hat."
     ]
    },
    {
     "q": "Frage: Was für ein Eimer ist das, der im Flur umgefallen ist? Information: Mit dem Eimer hat die Reinigungskraft gestern Abend den Boden gewischt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist der Eimer, mit dem die Reinigungskraft gestern Abend den Boden gewischt hat.",
      "Das ist der Eimer, mit welchem die Reinigungskraft gestern Abend den Boden gewischt hat.",
      "Das ist ein Eimer, mit dem die Reinigungskraft gestern Abend den Boden gewischt hat.",
      "Das ist ein Eimer, mit welchem die Reinigungskraft gestern Abend den Boden gewischt hat."
     ]
    }
   ],
   "see": [
    160
   ]
  },
  {
   "id": "gap8-usolution",
   "type": "select",
   "title": "Der Fall in der Musikschule · Wer war es?",
   "instr": "Lies alle Antworten noch einmal. Welche Lösung passt zu allen Spuren?",
   "source": {
    "partner": 8,
    "exercise": "Auflösung",
    "resolution": true
   },
   "items": [
    {
     "q": "Wer hat die Geige wahrscheinlich aus dem Instrumentenraum geholt?",
     "options": [
      "Der Hausmeister: Er schloss mit seinem Schlüssel auf, trug die Geige in einer Sporttasche durch den Hintereingang hinaus und brachte sie ins Pfandhaus.",
      "Die Reinigungskraft: Sie versteckte die Geige in ihrem Putzwagen, der die ganze Nacht im Flur stand.",
      "Der Fahrer: Er packte die Geige in einen Karton mit Notenpapier und lud ihn in seinen Lieferwagen.",
      "Die Dame im Café: Sie wollte die Geige schon lange haben und holte sie sich in der Nacht."
     ],
     "ok": [
      "Der Hausmeister: Er schloss mit seinem Schlüssel auf, trug die Geige in einer Sporttasche durch den Hintereingang hinaus und brachte sie ins Pfandhaus."
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprechtraining: Ja, das ist …",
  "intro": "Lies die Frage, antworte laut mit Ja, das ist … / Ja, das sind … und einem Relativsatz und vergleiche dann.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Schreibst du mit diesem Füller?"
     ]
    ],
    "say": "Ja, das ist der Füller, mit {d:dem} ich schreibe."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wohnt deine Tante in diesem Haus?"
     ]
    ],
    "say": "Ja, das ist das Haus, in {d:dem} meine Tante wohnt."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du diesen Pullover gestrickt?"
     ]
    ],
    "say": "Ja, das ist der Pullover, {a:den} ich gestrickt habe."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Gehört diesem Fischer das Boot?"
     ]
    ],
    "say": "Ja, das ist der Fischer, {d:dem} das Boot gehört."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Spielst du mit diesen Kindern Fußball?"
     ]
    ],
    "say": "Ja, das sind die Kinder, mit {d:denen} ich Fußball spiele."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du diese Ärztin angerufen?"
     ]
    ],
    "say": "Ja, das ist die Ärztin, {a:die} ich angerufen habe."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ärgerst du dich über diesen Lärm?"
     ]
    ],
    "say": "Ja, das ist der Lärm, über {a:den} ich mich ärgere."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du diesen Gästen das Zimmer gezeigt?"
     ]
    ],
    "say": "Ja, das sind die Gäste, {d:denen} ich das Zimmer gezeigt habe."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wartest du auf diese Antwort?"
     ]
    ],
    "say": "Ja, das ist die Antwort, auf {a:die} ich warte."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Fährst du mit dieser Fähre?"
     ]
    ],
    "say": "Ja, das ist die Fähre, mit {d:der} ich fahre."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hat dir dieses Buch gefallen?"
     ]
    ],
    "say": "Ja, das ist das Buch, {n:das} mir gefallen hat."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Erzählst du von dieser Reise?"
     ]
    ],
    "say": "Ja, das ist die Reise, von {d:der} ich erzähle."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du dieser Touristin den Weg erklärt?"
     ]
    ],
    "say": "Ja, das ist die Touristin, {d:der} ich den Weg erklärt habe."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Bist du in diesen Sänger verliebt?"
     ]
    ],
    "say": "Ja, das ist der Sänger, in {a:den} ich verliebt bin."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kümmerst du dich um diese Katzen?"
     ]
    ],
    "say": "Ja, das sind die Katzen, um {a:die} ich mich kümmere."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist dieses Glas zerbrochen?"
     ]
    ],
    "say": "Ja, das ist das Glas, {n:das} zerbrochen ist."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Denkst du oft an dieses Lied?"
     ]
    ],
    "say": "Ja, das ist das Lied, an {a:das} ich oft denke."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Arbeitest du für diese Firma?"
     ]
    ],
    "say": "Ja, das ist die Firma, für {a:die} ich arbeite."
   }
  ]
 },
 "source": {
  "chapter": 70,
  "partners": [
   8
  ]
 },
 "exercisePaging": true
});
