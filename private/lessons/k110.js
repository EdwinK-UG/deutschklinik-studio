/* Kapitel 21 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 110,
 "level": "B2",
 "group": "Präpositionen",
 "title": "Ortsangaben: aus, bei, nach, von, zu und Co.",
 "kicker": "Ich komme gerade vom Training.",
 "intro": "Wohin gehst du, wo bist du, woher kommst du? Welche Präposition passt, hängt von der Art des Ortes ab: Raum, Stadt, Fläche, Ufer oder Person. Hier lernst du das System und die wichtigsten Ausnahmen.",
 "hero": "Kato kommt gerade vom Training, ist jetzt bei seiner Schwester und fährt später nach Hause.",
 "scene": {
  "kind": "location",
  "bubble": "Ich komme gerade *vom* Training.",
  "label": "Wohin · wo · woher",
  "alt": "Ich komme gerade vom Training. Wohin, wo, woher"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Welche Präposition für welchen Ort?",
   "head": [
    "Art des Ortes",
    "Wohin?",
    "Wo?",
    "Woher?"
   ],
   "rows": [
    [
     "Räume und Gebäude (hinein), Länder mit Artikel, Gebiete wie Wald, Gebirge, Berge (Pl.), Straßen mit Namen, Wetter",
     "{a:in die Küche}, {a:in den Irak}, {a:in den Wald}, {a:in die Lindenstraße}, {a:in den Regen}",
     "{d:in der Küche}, {d:im Irak}, {d:im Wald}, {d:in der Lindenstraße}, {d:im Regen}",
     "{d:aus der Küche}, {d:aus dem Irak}, {d:aus dem Wald}, {d:aus der Lindenstraße}, {d:aus dem Regen}"
    ],
    [
     "Städte, Länder ohne Artikel, Ortsadverbien",
     "nach Hamburg, nach Kenia, nach links, nach unten",
     "in Hamburg, in Kenia, links, unten",
     "aus Hamburg, aus Kenia, von links, von unten"
    ],
    [
     "an: senkrechter Kontakt, Rand, Gewässer",
     "{a:an die Tafel}, {a:an den Fluss}, {a:ans Ufer}",
     "{d:an der Tafel}, {d:am Fluss}, {d:am Ufer}",
     "{d:von der Tafel}, {d:vom Fluss}, {d:vom Ufer}"
    ],
    [
     "auf: waagerechter Kontakt, Plätze, Ämter, Inseln",
     "{a:auf den Balkon}, {a:auf den Marktplatz}, {a:auf die Post}",
     "{d:auf dem Balkon}, {d:auf dem Marktplatz}, {d:auf der Post}",
     "{d:vom Balkon}, {d:vom Marktplatz}, {d:von der Post}"
    ],
    [
     "Personen, Tätigkeiten, Situationen, Firmen",
     "{d:zu Amara}, {d:zum Training}, {d:zu Bosch}",
     "{d:bei Amara}, {d:beim Training}, {d:bei Bosch}",
     "{d:von Amara}, {d:vom Training}, {d:von Bosch}"
    ]
   ],
   "foot": "Wohin? verlangt bei in, an und auf den Akkusativ; zu und nach stehen immer mit Dativ (nach meist ohne Artikel). Wo? und Woher? stehen immer mit Dativ. Gebäude können auch ein Ziel als Punkt sein: zum Supermarkt (bis vor die Tür), in den Supermarkt (hinein). Feste Wendungen mit auf: auf der Welt, auf dieser Seite, auf der Straße (allgemein).",
   "scene": {
    "kind": "spatial",
    "relation": "an",
    "bubble": "Das Bild hängt *an der* Wand.",
    "label": "an: senkrechter Kontakt",
    "alt": "Das Bild hängt an der Wand. an: senkrechter Kontakt"
   }
  },
  {
   "type": "cards",
   "title": "Woher? aus oder von",
   "items": [
    {
     "t": "aus + Dativ",
     "icon": "log-out",
     "p": "Für alle Orte, die man mit in oder nach erreicht: Man kommt aus dem Inneren heraus.",
     "ex": "Sie kommt {d:aus der Küche}, {d:aus dem Wald}, {d:aus Kenia}."
    },
    {
     "t": "von + Dativ",
     "icon": "undo-2",
     "p": "Für Orte mit an, auf, zu und bei, für Personen und Tätigkeiten, aber auch für Richtungen und Ränge.",
     "ex": "Er kommt {d:vom Ufer}, {d:vom Marktplatz}, {d:von Amara}, {d:vom Training}. Er springt {d:von oben}. Sie rückt {d:vom dritten Platz} auf."
    }
   ],
   "scene": {
    "kind": "route",
    "bubble": "Sie kommt *aus der* Küche.",
    "label": "aus = heraus",
    "alt": "Sie kommt aus der Küche. aus = heraus"
   }
  },
  {
   "type": "note",
   "title": "Achtung: Haus ohne Artikel",
   "text": "Zu Hause ist kein gewöhnlicher Ort: Du bist {e:zu Hause} (Wo?), du gehst {e:nach Hause} (Wohin?) und du kommst {e:von zu Hause} (Woher?). Mit Artikel ist das Gebäude gemeint: Ich gehe ins Haus, ich bin im Haus, ich komme aus dem Haus."
  },
  {
   "type": "grid",
   "title": "Kurzformen",
   "head": [
    "Präposition + Artikel",
    "Kurzform",
    "Beispiel"
   ],
   "rows": [
    [
     "von + dem",
     "vom",
     "Sie kommt {d:vom} Bahnhof."
    ],
    [
     "bei + dem",
     "beim",
     "Er ist {d:beim} Friseur."
    ],
    [
     "zu + dem",
     "zum",
     "Wir gehen {d:zum} Hafen."
    ],
    [
     "zu + der",
     "zur",
     "Ich fahre {d:zur} Uni."
    ]
   ],
   "foot": "Dazu kommen im, am, ins und ans aus dem Kapitel über Wechselpräpositionen."
  },
  {
   "type": "cards",
   "title": "Himmelsrichtungen",
   "items": [
    {
     "t": "Richtung",
     "icon": "compass",
     "p": "nach + Himmelsrichtung ohne Artikel zeigt die Richtung, von die Herkunftsrichtung.",
     "ex": "Die Vögel fliegen nach Norden. Der Wind kommt von Osten."
    },
    {
     "t": "Region",
     "icon": "map",
     "p": "in + Artikel meint eine Region oder Länder, aus + Artikel die Herkunft aus dieser Region.",
     "ex": "Sie zieht {a:in den Norden}. Er stammt {d:aus dem Osten}."
    },
    {
     "t": "Wo?",
     "icon": "map-pin",
     "p": "im + Himmelsrichtung steht für Region und Richtung zugleich.",
     "ex": "Hamburg liegt {d:im Norden}."
    }
   ]
  },
  {
   "type": "merk",
   "text": "Raum → {a:in} / {d:in} / {d:aus}. Stadt → nach / in / aus. Fläche → {a:auf} / {d:auf} / {d:von}. Rand → {a:an} / {d:an} / {d:von}. Person → {d:zu} / {d:bei} / {d:von}."
  }
 ],
 "examples": [
  "Wir fahren am Wochenende {a:an die} Ostsee.",
  "Tomasz arbeitet seit Mai {d:bei} einer Bank.",
  "Die Kinder kommen gerade {d:vom} Spielplatz.",
  "Morgen fliege ich nach Lissabon.",
  "Ich bleibe heute zu Hause."
 ],
 "exercises": [
  {
   "id": "ga21-u1a",
   "type": "type",
   "title": "Wohin? Zwölf Ziele",
   "instr": "Wohin? Schreibe Präposition und Artikel mit dem Nomen (Kurzformen wie ins, zum). Bei Gebäuden in Klammern geht es um hinein.",
   "source": {
    "chapter": 21,
    "exercise": "1a"
   },
   "items": [
    {
     "q": "Theater (hinein / drinnen / heraus)",
     "pre": "",
     "end": "",
     "ok": [
      "ins Theater",
      "in das Theater"
     ]
    },
    {
     "q": "Terrasse",
     "pre": "",
     "end": "",
     "ok": [
      "auf die Terrasse"
     ]
    },
    {
     "q": "Polen",
     "pre": "",
     "end": "",
     "ok": [
      "nach Polen"
     ]
    },
    {
     "q": "mein Onkel",
     "pre": "",
     "end": "",
     "ok": [
      "zu meinem Onkel"
     ]
    },
    {
     "q": "Schnee",
     "pre": "",
     "end": "",
     "ok": [
      "in den Schnee"
     ]
    },
    {
     "q": "rechte Seite",
     "pre": "",
     "end": "",
     "ok": [
      "auf die rechte Seite",
      "zur rechten Seite"
     ]
    },
    {
     "q": "Tanzen",
     "pre": "",
     "end": "",
     "ok": [
      "zum Tanzen"
     ]
    },
    {
     "q": "Ampel",
     "pre": "",
     "end": "",
     "ok": [
      "an die Ampel",
      "zur Ampel"
     ]
    },
    {
     "q": "Niederlande (Pl.)",
     "pre": "",
     "end": "",
     "ok": [
      "in die Niederlande"
     ]
    },
    {
     "q": "Bosch (Firma)",
     "pre": "",
     "end": "",
     "ok": [
      "zu Bosch"
     ]
    },
    {
     "q": "See",
     "pre": "",
     "end": "",
     "ok": [
      "an den See",
      "zum See"
     ]
    },
    {
     "q": "Apotheke (hinein / drinnen / heraus)",
     "pre": "",
     "end": "",
     "ok": [
      "in die Apotheke"
     ]
    }
   ]
  },
  {
   "id": "ga21-u1b",
   "type": "type",
   "title": "Wo? Zwölf Orte",
   "instr": "Wo? Schreibe Präposition und Artikel mit dem Nomen (Kurzformen wie im, am, beim).",
   "source": {
    "chapter": 21,
    "exercise": "1b"
   },
   "items": [
    {
     "q": "Theater (hinein / drinnen / heraus)",
     "pre": "",
     "end": "",
     "ok": [
      "im Theater",
      "in dem Theater"
     ]
    },
    {
     "q": "Terrasse",
     "pre": "",
     "end": "",
     "ok": [
      "auf der Terrasse"
     ]
    },
    {
     "q": "Polen",
     "pre": "",
     "end": "",
     "ok": [
      "in Polen"
     ]
    },
    {
     "q": "mein Onkel",
     "pre": "",
     "end": "",
     "ok": [
      "bei meinem Onkel"
     ]
    },
    {
     "q": "Schnee",
     "pre": "",
     "end": "",
     "ok": [
      "im Schnee",
      "in dem Schnee"
     ]
    },
    {
     "q": "rechte Seite",
     "pre": "",
     "end": "",
     "ok": [
      "auf der rechten Seite"
     ]
    },
    {
     "q": "Tanzen",
     "pre": "",
     "end": "",
     "ok": [
      "beim Tanzen"
     ]
    },
    {
     "q": "Ampel",
     "pre": "",
     "end": "",
     "ok": [
      "an der Ampel"
     ]
    },
    {
     "q": "Niederlande (Pl.)",
     "pre": "",
     "end": "",
     "ok": [
      "in den Niederlanden"
     ]
    },
    {
     "q": "Bosch (Firma)",
     "pre": "",
     "end": "",
     "ok": [
      "bei Bosch"
     ]
    },
    {
     "q": "See",
     "pre": "",
     "end": "",
     "ok": [
      "am See",
      "an dem See"
     ]
    },
    {
     "q": "Apotheke (hinein / drinnen / heraus)",
     "pre": "",
     "end": "",
     "ok": [
      "in der Apotheke"
     ]
    }
   ]
  },
  {
   "id": "ga21-u1c",
   "type": "type",
   "title": "Woher? Zwölf Ausgangspunkte",
   "instr": "Woher? Schreibe Präposition und Artikel mit dem Nomen (Kurzformen wie vom). Bei Gebäuden in Klammern geht es um heraus.",
   "source": {
    "chapter": 21,
    "exercise": "1c"
   },
   "items": [
    {
     "q": "Theater (hinein / drinnen / heraus)",
     "pre": "",
     "end": "",
     "ok": [
      "aus dem Theater"
     ]
    },
    {
     "q": "Terrasse",
     "pre": "",
     "end": "",
     "ok": [
      "von der Terrasse"
     ]
    },
    {
     "q": "Polen",
     "pre": "",
     "end": "",
     "ok": [
      "aus Polen"
     ]
    },
    {
     "q": "mein Onkel",
     "pre": "",
     "end": "",
     "ok": [
      "von meinem Onkel"
     ]
    },
    {
     "q": "Schnee",
     "pre": "",
     "end": "",
     "ok": [
      "aus dem Schnee"
     ]
    },
    {
     "q": "rechte Seite",
     "pre": "",
     "end": "",
     "ok": [
      "von der rechten Seite"
     ]
    },
    {
     "q": "Tanzen",
     "pre": "",
     "end": "",
     "ok": [
      "vom Tanzen"
     ]
    },
    {
     "q": "Ampel",
     "pre": "",
     "end": "",
     "ok": [
      "von der Ampel"
     ]
    },
    {
     "q": "Niederlande (Pl.)",
     "pre": "",
     "end": "",
     "ok": [
      "aus den Niederlanden"
     ]
    },
    {
     "q": "Bosch (Firma)",
     "pre": "",
     "end": "",
     "ok": [
      "von Bosch"
     ]
    },
    {
     "q": "See",
     "pre": "",
     "end": "",
     "ok": [
      "vom See",
      "von dem See"
     ]
    },
    {
     "q": "Apotheke (hinein / drinnen / heraus)",
     "pre": "",
     "end": "",
     "ok": [
      "aus der Apotheke"
     ]
    }
   ]
  },
  {
   "id": "ga21-u2",
   "type": "type",
   "title": "Woher? aus oder von",
   "instr": "Woher kommt jemand oder etwas? Nimm aus, wenn es möglich ist, sonst von, und ergänze den Artikel (Kurzform vom ist erlaubt).",
   "source": {
    "chapter": 21,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Wiese",
     "pre": "",
     "end": "",
     "ok": [
      "von der Wiese"
     ]
    },
    {
     "q": "Arzt",
     "pre": "",
     "end": "",
     "ok": [
      "vom Arzt",
      "von dem Arzt"
     ]
    },
    {
     "q": "Garten",
     "pre": "",
     "end": "",
     "ok": [
      "aus dem Garten"
     ]
    },
    {
     "q": "Training",
     "pre": "",
     "end": "",
     "ok": [
      "vom Training",
      "von dem Training"
     ]
    },
    {
     "q": "Bäcker",
     "pre": "",
     "end": "",
     "ok": [
      "vom Bäcker",
      "von dem Bäcker"
     ]
    },
    {
     "q": "Bad",
     "pre": "",
     "end": "",
     "ok": [
      "aus dem Bad"
     ]
    },
    {
     "q": "Balkon",
     "pre": "",
     "end": "",
     "ok": [
      "vom Balkon",
      "von dem Balkon"
     ]
    },
    {
     "q": "Insel",
     "pre": "",
     "end": "",
     "ok": [
      "von der Insel"
     ]
    },
    {
     "q": "Wald",
     "pre": "",
     "end": "",
     "ok": [
      "aus dem Wald"
     ]
    },
    {
     "q": "Briefkasten",
     "pre": "",
     "end": "",
     "ok": [
      "aus dem Briefkasten"
     ]
    },
    {
     "q": "Brücke",
     "pre": "",
     "end": "",
     "ok": [
      "von der Brücke"
     ]
    },
    {
     "q": "Radio",
     "pre": "",
     "end": "",
     "ok": [
      "aus dem Radio"
     ]
    },
    {
     "q": "Ausland",
     "pre": "",
     "end": "",
     "ok": [
      "aus dem Ausland"
     ]
    },
    {
     "q": "Feier",
     "pre": "",
     "end": "",
     "ok": [
      "von der Feier"
     ]
    },
    {
     "q": "Kühlschrank",
     "pre": "",
     "end": "",
     "ok": [
      "aus dem Kühlschrank"
     ]
    },
    {
     "q": "Spielplatz",
     "pre": "",
     "end": "",
     "ok": [
      "vom Spielplatz",
      "von dem Spielplatz"
     ]
    },
    {
     "q": "Tisch",
     "pre": "",
     "end": "",
     "ok": [
      "vom Tisch",
      "von dem Tisch"
     ]
    },
    {
     "q": "Bahnsteig",
     "pre": "",
     "end": "",
     "ok": [
      "vom Bahnsteig",
      "von dem Bahnsteig"
     ]
    },
    {
     "q": "Dusche",
     "pre": "",
     "end": "",
     "ok": [
      "aus der Dusche"
     ]
    }
   ]
  },
  {
   "id": "ga21-u3",
   "type": "choice",
   "title": "Mehdis erste Woche in Leipzig",
   "instr": "Wähle die richtige Präposition.",
   "source": {
    "chapter": 21,
    "exercise": "3"
   },
   "items": [
    "Mehdi ist letzte Woche ((aus|von)) Marokko weggezogen.",
    "Jetzt wohnt er ((in|nach)) Leipzig.",
    "Die Möbel hat er ((von|aus)) seiner Tante bekommen.",
    "Die Lampe stammt ((vom|aus dem)) Flohmarkt.",
    "Am ersten Morgen fährt er mit der Straßenbahn ((zur|nach der)) Arbeit.",
    "Sein Büro liegt ((im|am)) dritten Stock.",
    "Sein Schreibtisch steht direkt ((am|im)) Fenster.",
    "Mittags essen alle Kolleginnen und Kollegen ((in der|auf der)) Kantine.",
    "Nach der Arbeit geht er noch schnell ((zum|nach)) Friseur.",
    "Abends ist er ((bei|zu)) seiner Nachbarin eingeladen.",
    "Sie wohnt ((auf|an)) der anderen Seite des Flurs.",
    "Sie kommt ursprünglich ((aus|von)) der Türkei.",
    "Später sitzen beide ((auf dem|im)) Balkon.",
    "Um zehn geht Mehdi ((nach|zu)) Hause.",
    "Dort sucht er ((im|aus dem)) Internet nach einem Sportverein.",
    "Am Wochenende möchte er ((an die|in die)) Ostsee fahren.",
    "Oder fährt er lieber ((in die|nach die)) Berge, um ((in der|an der)) Sonne zu wandern?"
   ],
   "perGap": true
  },
  {
   "id": "ga21-u4",
   "type": "fill",
   "title": "Wo ist er? Wohin geht er?",
   "instr": "Ergänze Präposition und Artikel (wenn nötig). Manchmal sind zwei Lösungen richtig.",
   "source": {
    "chapter": 21,
    "exercise": "4"
   },
   "items": [
    "Er ist [[bei]] seiner Oma, danach fährt er [[an einen|zu einem|an den|zum]] ruhigen See.",
    "Er ist [[im|in dem]] Fitnessstudio, danach geht er [[nach]] Hause.",
    "Er lebt [[im]] Osten, jetzt zieht er [[auf eine|auf die]] Insel.",
    "Er ist [[auf dem|im]] Rathaus, danach geht er [[zur|in die]] Bank.",
    "Er liegt [[am|an dem]] Strand, dann rennt er [[ins|in das|zum]] Meer.",
    "Er sitzt [[am|an dem]] Schreibtisch, dann geht er [[zu]] seinem Chef.",
    "Er war [[beim|bei dem]] Zahnarzt, jetzt fährt er [[ins|zum|in das]] Büro.",
    "Er steht [[auf der]] Bühne, dann springt er [[ins|in das]] Publikum.",
    "Er wohnt [[in der]] Bergstraße, morgen fährt er [[in die]] Schweiz."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Sprich: wohin, wo, woher?",
  "intro": "Antworte mit der passenden Präposition.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wo ist Lena gerade?"
     ],
     [
      "d",
      "",
      "der Zahnarzt"
     ]
    ],
    "say": "Lena ist gerade {d:beim} Zahnarzt."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wohin fährt Jonas im Sommer?"
     ],
     [
      "e",
      "",
      "Portugal"
     ]
    ],
    "say": "Jonas fährt im Sommer nach Portugal."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Woher kommt Selin gerade?"
     ],
     [
      "d",
      "",
      "das Schwimmen"
     ]
    ],
    "say": "Selin kommt gerade {d:vom} Schwimmen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wohin gehst du jetzt?"
     ],
     [
      "d",
      "",
      "meine Schwester"
     ]
    ],
    "say": "Ich gehe jetzt {d:zu meiner} Schwester."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wo wohnt Kato?"
     ],
     [
      "d",
      "",
      "die Schillerstraße"
     ]
    ],
    "say": "Kato wohnt {d:in der} Schillerstraße."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Woher kommt der Lärm?"
     ],
     [
      "d",
      "",
      "die Baustelle"
     ]
    ],
    "say": "Der Lärm kommt {d:von der} Baustelle."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wohin legst du dich?"
     ],
     [
      "a",
      "",
      "die Wiese"
     ]
    ],
    "say": "Ich lege mich {a:auf die} Wiese."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wo bist du heute Abend?"
     ],
     [
      "e",
      "",
      "Haus"
     ]
    ],
    "say": "Heute Abend bin ich zu Hause."
   }
  ]
 },
 "source": {
  "chapter": 21,
  "partners": []
 },
 "exercisePaging": true
});
