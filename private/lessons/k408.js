/* Kapitel 8 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 408,
 "level": "C1",
 "group": "Wortpositionen im Satz",
 "title": "Bekannt und neu: Informationen im Satz anordnen",
 "kicker": "Die Torte bringt sie einer Nachbarin.",
 "intro": "Im deutschen Satz steht Bekanntes eher links und Neues eher rechts. Wer etwas betonen oder einen Text ordnen will, nutzt dazu die Position 1 vor dem Verb.",
 "hero": "Die alte Torte bringt Selin einer Nachbarin, eine neue backt sie für die Gäste.",
 "scene": {
  "kind": "information",
  "bubble": "Die Torte bringt sie *einer Nachbarin*.",
  "label": "Bekanntes vorn, Neues am Ende",
  "alt": "Eine Frau trägt eine Torte zur Nachbarwohnung."
 },
 "understand": [
  {
   "type": "grid",
   "title": "Bekanntes links, Neues rechts",
   "head": [
    "",
    "Position 1",
    "Verb 1",
    "bekannt",
    "te-ka-mo-lo",
    "neu",
    "Verb 2"
   ],
   "rows": [
    [
     "ein Objekt, schon bekannt",
     "Wir",
     "{v:wollen}",
     "die Torte / unsere Torte",
     "heute Abend im Garten",
     "",
     "{t:essen}."
    ],
    [
     "ein Objekt, neu",
     "Wir",
     "{v:wollen}",
     "",
     "heute Abend im Garten",
     "eine Torte",
     "{t:essen}."
    ],
    [
     "zwei Objekte: Dativ bekannt, Akkusativ neu",
     "Die Ärztin",
     "{v:gibt}",
     "dem Patienten",
     "gleich",
     "ein Rezept.",
     ""
    ],
    [
     "zwei Objekte: beide bestimmt, Akkusativ im Fokus",
     "Die Ärztin",
     "{v:gibt}",
     "dem Patienten",
     "gleich",
     "das Rezept.",
     ""
    ],
    [
     "zwei Objekte: Akkusativ bekannt, Dativ neu",
     "Die Ärztin",
     "{v:gibt}",
     "das Rezept",
     "gleich",
     "einer Kollegin.",
     ""
    ]
   ],
   "hl": [
    1,
    2,
    4
   ],
   "foot": "Die Spalte neu liegt direkt vor dem zweiten Verbteil – dort, wo der Satz seinen Schwerpunkt hat. In Zeile 4 sind beide Objekte bestimmt; das Akkusativobjekt steht trotzdem rechts, weil es hier die wichtige Information ist (das Rezept, nicht die Überweisung)."
  },
  {
   "type": "cards",
   "title": "Zwei Faustregeln",
   "items": [
    {
     "t": "Neu und wichtig: rechts",
     "icon": "arrow-right",
     "p": "Die wichtigste Information eines deutschen Satzes steht meistens weit rechts, kurz vor dem zweiten Verbteil. In der Regel ist das die neue Information. Neues wird mit dem unbestimmten Artikel (ein, eine, kein) oder ohne Artikel eingeführt – mehr zu den Artikeln in Kapitel 48.",
     "ex": "Gestern {v:hat} mir der Hausmeister {e:einen Ersatzschlüssel} {t:gegeben}."
    },
    {
     "t": "Bekannt: links von te-ka-mo-lo",
     "icon": "arrow-left",
     "p": "Was schon erwähnt wurde oder allen klar ist, trägt meist den bestimmten Artikel oder einen Possessivartikel. Es steht im Mittelfeld links von den Angaben zu Zeit, Grund, Art und Ort – zu diesen Angaben siehe Kapitel 4.",
     "ex": "Ich {v:habe} {e:den Ersatzschlüssel} sofort am Bund {t:befestigt}."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Was auf Position 1 steht, gibt die Richtung vor",
   "head": [
    "Auf Position 1",
    "Beispiel",
    "Wirkung"
   ],
   "rows": [
    [
     "Zeitangabe",
     "{e:Am Montag} {v:bin} ich zum Zahnarzt {t:gegangen}.",
     "sehr häufig; der Text bekommt einen zeitlichen Ablauf (am Montag … danach … am Abend …)"
    ],
    [
     "Ortsangabe",
     "{e:Im Wartezimmer} {v:habe} ich eine alte Schulfreundin {t:getroffen}.",
     "der Text wird räumlich gegliedert (im Wartezimmer … draußen … an der Haltestelle …)"
    ],
    [
     "Objekt",
     "{e:Eine alte Schulfreundin} {v:habe} ich im Wartezimmer {t:getroffen}.",
     "das Objekt wird stark betont"
    ],
    [
     "Partizip mit Ergänzung",
     "{e:Lange geredet} {v:haben} wir allerdings nicht.",
     "starke Betonung, eher selten"
    ],
    [
     "Adjektiv",
     "{e:Nervös} {v:war} ich danach nicht mehr.",
     "starke Betonung, eher selten"
    ],
    [
     "Nebensatz",
     "{e:Weil sie es eilig hatte,} {v:hat} sie mir ihre Nummer {t:gegeben}.",
     "der Nebensatz zählt als ein Satzglied; das Verb des Hauptsatzes folgt direkt"
    ],
    [
     "Nebensatz + Verweiswort",
     "{e:Dass sie mich sofort erkannt hat,} das {v:hat} mich {t:gefreut}.",
     "ein Pronomen (das, dann, so) nimmt den Nebensatz noch einmal auf"
    ]
   ],
   "foot": "Fast jedes Satzglied kann auf Position 1 rücken und wird dadurch hervorgehoben."
  },
  {
   "type": "note",
   "title": "Vorsicht bei ungewöhnlichen Anfängen",
   "text": "Ein Partizip, ein Adjektiv oder ein Objekt auf Position 1 wirkt oft sehr markiert und passt nur in einen klaren Zusammenhang, etwa einen Widerspruch oder eine Gegenüberstellung. Wenn du unsicher bist, beginne lieber mit dem Subjekt, einer Zeit- oder einer Ortsangabe."
  },
  {
   "type": "cards",
   "title": "Das kann nicht auf Position 1",
   "items": [
    {
     "t": "Negation",
     "icon": "ban",
     "p": "nicht, gar nicht, überhaupt nicht",
     "ex": "Falsch: Nicht habe ich ihn gesehen."
    },
    {
     "t": "Reflexivpronomen",
     "icon": "repeat",
     "p": "mich, dich, sich, uns, euch",
     "ex": "Falsch: Sich hat er beeilt."
    },
    {
     "t": "es als Akkusativobjekt",
     "icon": "circle-slash",
     "p": "Das unbetonte es im Akkusativ bleibt im Mittelfeld (mehr dazu in Kapitel 77).",
     "ex": "Falsch: Es habe ich gestern gekauft."
    },
    {
     "t": "Partikeln allein",
     "icon": "sparkles",
     "p": "Fokus- und Modalpartikeln ohne Bezugswort, z. B. sogar, besonders, auch, mal, ja, doch.",
     "ex": "Falsch: Sogar hat er gelacht. Richtig: Sogar der Chef hat gelacht."
    },
    {
     "t": "trennbare Präfixe",
     "icon": "scissors",
     "p": "Fast alle abgetrennten Präfixe bleiben am Satzende.",
     "ex": "Falsch: An rufe ich dich morgen."
    }
   ]
  },
  {
   "type": "merk",
   "text": "Bekannt nach links, neu nach rechts – und auf Position 1, was den Text ordnet oder was betont werden soll.",
   "scene": {
    "kind": "focus",
    "bubble": "*Im Wartezimmer* habe ich eine alte Schulfreundin getroffen.",
    "label": "Ortsangabe auf Position 1",
    "alt": "Zwei Frauen erkennen sich im Wartezimmer einer Praxis."
   }
  }
 ],
 "examples": [
  "Ich {v:habe} meinem Vermieter gestern {e:eine Nachricht} {t:geschrieben}.",
  "Ich {v:habe} die Nachricht gestern {e:einer Freundin} {t:gezeigt}.",
  "{e:Am Abend} {v:sind} wir noch ins Kino {t:gegangen}.",
  "{e:Den Film} {v:kannte} ich allerdings schon.",
  "{e:Gelacht} {v:haben} wir trotzdem viel.",
  "{e:Ob der Zug pünktlich kommt,} {v:weiß} niemand."
 ],
 "exercises": [
  {
   "id": "ga8-u1",
   "type": "choice",
   "title": "Katos Fahrrad: bestimmt oder unbestimmt?",
   "instr": "Wähle den passenden Artikel. Neues wird mit dem unbestimmten Artikel eingeführt, schon Bekanntes bekommt den bestimmten.",
   "source": {
    "chapter": 8,
    "exercise": "1"
   },
   "items": [
    "Kato hat sich letzten Monat ((ein|das)) Fahrrad gekauft.",
    "Am Wochenende hat er ((das|ein)) Fahrrad ((einem|dem)) Nachbarn geliehen.",
    "((Der|Ein)) Nachbar hatte damit leider ((einen|den)) Unfall.",
    "Jetzt hat ((das|ein)) Fahrrad ((eine|die)) Delle im Rahmen.",
    "Kato hat ((das|ein)) Fahrrad zur Reparatur gebracht.",
    "Nach einer Woche hat er ((das|ein)) Fahrrad zurückbekommen – aber mit ((einem|dem)) knallroten Sattel.",
    "Kato hat ((den|einen)) Sattel noch am selben Abend abmontiert.",
    "Jetzt sucht er im Internet ((einen|den)) schlichten schwarzen Sattel."
   ],
   "perGap": true
  },
  {
   "id": "ga8-u2",
   "type": "order",
   "title": "Neues kommt nach rechts",
   "instr": "Bilde Sätze aus allen Bausteinen. Der großgeschriebene Baustein steht am Anfang. Das Objekt mit unbestimmtem Artikel ist neu.",
   "source": {
    "chapter": 8,
    "exercise": "2"
   },
   "items": [
    {
     "tiles": [
      "kaufen",
      "ein Geschenk",
      "für Oma",
      "morgen",
      "Wir"
     ],
     "ok": [
      "Wir kaufen morgen für Oma ein Geschenk",
      "Wir kaufen morgen ein Geschenk für Oma"
     ],
     "end": "."
    },
    {
     "tiles": [
      "am liebsten",
      "Ich",
      "sofort",
      "ein Nickerchen",
      "würde",
      "machen"
     ],
     "ok": [
      "Ich würde am liebsten sofort ein Nickerchen machen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Kannst",
      "ein Brot",
      "du",
      "vom Bäcker",
      "holen",
      "morgen früh"
     ],
     "ok": [
      "Kannst du morgen früh vom Bäcker ein Brot holen",
      "Kannst du morgen früh ein Brot vom Bäcker holen"
     ],
     "end": "?"
    },
    {
     "tiles": [
      "habe",
      "einer Nachbarin",
      "Ich",
      "geholfen",
      "am Vormittag"
     ],
     "ok": [
      "Ich habe am Vormittag einer Nachbarin geholfen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "nächsten Monat",
      "wird",
      "Die Schule",
      "neue Tablets für alle Klassen",
      "kaufen"
     ],
     "ok": [
      "Die Schule wird nächsten Monat neue Tablets für alle Klassen kaufen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "wegen der Bauarbeiten",
      "gibt",
      "heute",
      "Es",
      "kein warmes Wasser"
     ],
     "ok": [
      "Es gibt heute wegen der Bauarbeiten kein warmes Wasser",
      "Es gibt wegen der Bauarbeiten heute kein warmes Wasser"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "ga8-u3",
   "type": "order",
   "title": "Zwei Objekte: bekannt vor neu",
   "instr": "Bilde Sätze aus allen Bausteinen. Der großgeschriebene Baustein vor dem Verb steht am Anfang. Bekanntes (bestimmter Artikel, Possessivartikel) kommt nach links, Neues (unbestimmter Artikel) nach rechts.",
   "source": {
    "chapter": 8,
    "exercise": "3"
   },
   "items": [
    {
     "tiles": [
      "letzten Sonntag",
      "eine Uhr",
      "Sie",
      "ihrem Bruder",
      "hat",
      "geschenkt"
     ],
     "ok": [
      "Sie hat ihrem Bruder letzten Sonntag eine Uhr geschenkt",
      "Sie hat letzten Sonntag ihrem Bruder eine Uhr geschenkt"
     ],
     "end": "."
    },
    {
     "tiles": [
      "eine Umarmung",
      "Er",
      "der Schwester",
      "hat",
      "gegeben"
     ],
     "ok": [
      "Er hat der Schwester eine Umarmung gegeben"
     ],
     "end": "."
    },
    {
     "tiles": [
      "zum Abschied",
      "haben",
      "geschenkt",
      "dem Nachbarn",
      "Wir",
      "einen Korb Äpfel"
     ],
     "ok": [
      "Wir haben dem Nachbarn zum Abschied einen Korb Äpfel geschenkt",
      "Wir haben dem Nachbarn einen Korb Äpfel zum Abschied geschenkt",
      "Wir haben zum Abschied dem Nachbarn einen Korb Äpfel geschenkt"
     ],
     "end": "."
    },
    {
     "tiles": [
      "einem Kollegen",
      "Der Nachbar",
      "die Äpfel",
      "verkauft",
      "hat"
     ],
     "ok": [
      "Der Nachbar hat die Äpfel einem Kollegen verkauft"
     ],
     "end": "."
    },
    {
     "tiles": [
      "ein neues Lied",
      "spielte",
      "Der Straßenmusiker",
      "den Leuten am Marktplatz",
      "jeden Samstag"
     ],
     "ok": [
      "Der Straßenmusiker spielte den Leuten am Marktplatz jeden Samstag ein neues Lied",
      "Der Straßenmusiker spielte jeden Samstag den Leuten am Marktplatz ein neues Lied"
     ],
     "end": "."
    },
    {
     "tiles": [
      "vielen Touristen",
      "Er",
      "die Lieder",
      "spielte",
      "im letzten Sommer"
     ],
     "ok": [
      "Er spielte die Lieder im letzten Sommer vielen Touristen",
      "Er spielte im letzten Sommer die Lieder vielen Touristen"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "ga8-u4",
   "type": "type",
   "title": "Wie bitte? Überrascht widersprechen",
   "instr": "Du bist überrascht und wiederholst den betonten Satzteil. Stelle ihn in deiner Antwort auf Position 1 und verneine.",
   "source": {
    "chapter": 8,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Hast du die Nachbarin heute getroffen?",
     "pre": "Die Nachbarin? Nein,",
     "end": ". Ich klingle später bei ihr.",
     "ok": [
      "die Nachbarin habe ich heute nicht getroffen",
      "die Nachbarin habe ich heute noch nicht getroffen",
      "die Nachbarin habe ich nicht getroffen",
      "die Nachbarin habe ich noch nicht getroffen"
     ]
    },
    {
     "q": "Fährt Amara nach Leipzig?",
     "pre": "Nach Leipzig? Nein,",
     "end": ". Sie fliegt nach Wien.",
     "ok": [
      "nach Leipzig fährt Amara nicht",
      "nach Leipzig fährt sie nicht"
     ]
    },
    {
     "q": "Gehört das Handy dem Trainer?",
     "pre": "Dem Trainer? Nein,",
     "end": ". Er hat ein ganz anderes Modell.",
     "ok": [
      "dem Trainer gehört das Handy nicht",
      "dem Trainer gehört es nicht",
      "dem Trainer gehört das nicht"
     ]
    },
    {
     "q": "Hast du die Rechnung bezahlt?",
     "pre": "Bezahlt? Nein,",
     "end": ". Ich habe sie nur geprüft.",
     "ok": [
      "bezahlt habe ich die Rechnung nicht",
      "bezahlt habe ich die Rechnung noch nicht",
      "bezahlt habe ich sie nicht",
      "bezahlt habe ich sie noch nicht"
     ]
    },
    {
     "q": "Machst du im Mai Urlaub?",
     "pre": "Im Mai? Nein,",
     "end": ". Da haben wir die meisten Aufträge.",
     "ok": [
      "im Mai mache ich keinen Urlaub"
     ]
    },
    {
     "q": "Ist der Film spannend?",
     "pre": "Spannend? Nein,",
     "end": ". Ich bin fast eingeschlafen.",
     "ok": [
      "spannend ist der Film nicht",
      "spannend ist er nicht"
     ]
    }
   ]
  },
  {
   "id": "ga8-u5a",
   "type": "select",
   "title": "Was darf auf Position 1?",
   "instr": "Welche Satzglieder dürfen vor dem konjugierten Verb stehen? Wähle alle, die an der ersten Stelle möglich sind.",
   "source": {
    "chapter": 8,
    "exercise": "5a"
   },
   "items": [
    {
     "q": "Ich habe mich gestern im Kino gelangweilt.",
     "options": [
      "mich",
      "gestern",
      "im Kino",
      "gelangweilt"
     ],
     "ok": [
      "gestern",
      "im Kino",
      "gelangweilt"
     ]
    },
    {
     "q": "Ich kann es dir leider nicht erklären.",
     "options": [
      "es",
      "dir",
      "leider",
      "nicht",
      "erklären"
     ],
     "ok": [
      "dir",
      "leider",
      "erklären"
     ]
    },
    {
     "q": "Wir rufen dich mal nach dem Essen an.",
     "options": [
      "dich",
      "mal",
      "nach dem Essen",
      "an"
     ],
     "ok": [
      "dich",
      "nach dem Essen"
     ]
    },
    {
     "q": "Sie hat gestern sogar die Fenster geputzt.",
     "options": [
      "gestern",
      "sogar",
      "sogar die Fenster",
      "die Fenster",
      "geputzt"
     ],
     "ok": [
      "gestern",
      "sogar die Fenster",
      "die Fenster",
      "geputzt"
     ]
    },
    {
     "q": "Er hat nur mit den Schultern gezuckt.",
     "options": [
      "nur",
      "nur mit den Schultern",
      "mit den Schultern",
      "gezuckt"
     ],
     "ok": [
      "nur mit den Schultern",
      "mit den Schultern",
      "gezuckt"
     ]
    },
    {
     "q": "Ihr habt euch überhaupt nicht über den Lärm beschwert.",
     "options": [
      "euch",
      "überhaupt nicht",
      "über den Lärm"
     ],
     "ok": [
      "über den Lärm"
     ]
    },
    {
     "q": "Wir sehen uns den Film morgen gemeinsam an.",
     "options": [
      "uns",
      "den Film",
      "morgen",
      "gemeinsam",
      "an"
     ],
     "ok": [
      "den Film",
      "morgen",
      "gemeinsam"
     ]
    },
    {
     "q": "Ich lese es dir sogar gern vor.",
     "options": [
      "es",
      "dir",
      "sogar",
      "gern",
      "vor"
     ],
     "ok": [
      "dir",
      "gern"
     ]
    }
   ]
  },
  {
   "id": "ga8-u5b",
   "type": "type",
   "title": "Den Fokus wechseln",
   "instr": "Stelle den angegebenen Satzteil auf Position 1. Das Subjekt rückt hinter das konjugierte Verb, alle anderen Satzteile behalten ihre Reihenfolge. Lies den Satz danach laut und betone das erste Satzglied.",
   "source": {
    "chapter": 8,
    "exercise": "5b"
   },
   "items": [
    {
     "q": "Ich habe mich gestern im Kino gelangweilt. → Position 1: gestern",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern habe ich mich im Kino gelangweilt"
     ]
    },
    {
     "q": "Ich habe mich gestern im Kino gelangweilt. → Position 1: im Kino",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Kino habe ich mich gestern gelangweilt"
     ]
    },
    {
     "q": "Ich habe mich gestern im Kino gelangweilt. → Position 1: gelangweilt",
     "pre": "",
     "end": ".",
     "ok": [
      "Gelangweilt habe ich mich gestern im Kino"
     ]
    },
    {
     "q": "Ich kann es dir leider nicht erklären. → Position 1: dir",
     "pre": "",
     "end": ".",
     "ok": [
      "Dir kann ich es leider nicht erklären"
     ]
    },
    {
     "q": "Ich kann es dir leider nicht erklären. → Position 1: leider",
     "pre": "",
     "end": ".",
     "ok": [
      "Leider kann ich es dir nicht erklären"
     ]
    },
    {
     "q": "Ich kann es dir leider nicht erklären. → Position 1: erklären",
     "pre": "",
     "end": ".",
     "ok": [
      "Erklären kann ich es dir leider nicht"
     ]
    },
    {
     "q": "Wir rufen dich mal nach dem Essen an. → Position 1: dich",
     "pre": "",
     "end": ".",
     "ok": [
      "Dich rufen wir mal nach dem Essen an"
     ]
    },
    {
     "q": "Wir rufen dich mal nach dem Essen an. → Position 1: nach dem Essen",
     "pre": "",
     "end": ".",
     "ok": [
      "Nach dem Essen rufen wir dich mal an"
     ]
    },
    {
     "q": "Sie hat gestern sogar die Fenster geputzt. → Position 1: gestern",
     "pre": "",
     "end": ".",
     "ok": [
      "Gestern hat sie sogar die Fenster geputzt"
     ]
    },
    {
     "q": "Sie hat gestern sogar die Fenster geputzt. → Position 1: sogar die Fenster",
     "pre": "",
     "end": ".",
     "ok": [
      "Sogar die Fenster hat sie gestern geputzt"
     ]
    },
    {
     "q": "Sie hat gestern sogar die Fenster geputzt. → Position 1: die Fenster",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Fenster hat sie gestern sogar geputzt"
     ]
    },
    {
     "q": "Sie hat gestern sogar die Fenster geputzt. → Position 1: geputzt",
     "pre": "",
     "end": ".",
     "ok": [
      "Geputzt hat sie gestern sogar die Fenster"
     ]
    },
    {
     "q": "Er hat nur mit den Schultern gezuckt. → Position 1: nur mit den Schultern",
     "pre": "",
     "end": ".",
     "ok": [
      "Nur mit den Schultern hat er gezuckt"
     ]
    },
    {
     "q": "Er hat nur mit den Schultern gezuckt. → Position 1: mit den Schultern",
     "pre": "",
     "end": ".",
     "ok": [
      "Mit den Schultern hat er nur gezuckt"
     ]
    },
    {
     "q": "Er hat nur mit den Schultern gezuckt. → Position 1: gezuckt",
     "pre": "",
     "end": ".",
     "ok": [
      "Gezuckt hat er nur mit den Schultern"
     ]
    },
    {
     "q": "Ihr habt euch überhaupt nicht über den Lärm beschwert. → Position 1: über den Lärm",
     "pre": "",
     "end": ".",
     "ok": [
      "Über den Lärm habt ihr euch überhaupt nicht beschwert"
     ]
    },
    {
     "q": "Wir sehen uns den Film morgen gemeinsam an. → Position 1: den Film",
     "pre": "",
     "end": ".",
     "ok": [
      "Den Film sehen wir uns morgen gemeinsam an"
     ]
    },
    {
     "q": "Wir sehen uns den Film morgen gemeinsam an. → Position 1: morgen",
     "pre": "",
     "end": ".",
     "ok": [
      "Morgen sehen wir uns den Film gemeinsam an"
     ]
    },
    {
     "q": "Wir sehen uns den Film morgen gemeinsam an. → Position 1: gemeinsam",
     "pre": "",
     "end": ".",
     "ok": [
      "Gemeinsam sehen wir uns den Film morgen an"
     ]
    },
    {
     "q": "Ich lese es dir auch gern vor. → Position 1: dir",
     "pre": "",
     "end": ".",
     "ok": [
      "Dir lese ich es auch gern vor"
     ]
    },
    {
     "q": "Ich lese es dir auch gern vor. → Position 1: gern",
     "pre": "",
     "end": ".",
     "ok": [
      "Gern lese ich es dir auch vor"
     ]
    }
   ]
  },
  {
   "id": "ga8-u6",
   "type": "type",
   "title": "Der Nebensatz kommt zuerst",
   "instr": "Stelle den Nebensatz (oder die Infinitivgruppe) auf Position 1. Achte auf das Komma und auf die Stellung des Verbs im Hauptsatz.",
   "commas": true,
   "source": {
    "chapter": 8,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Niemand hat mir erzählt, dass der Kurs heute ausfällt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Dass der Kurs heute ausfällt, hat mir niemand erzählt",
      "Dass der Kurs heute ausfällt, das hat mir niemand erzählt"
     ]
    },
    {
     "q": "Ich rufe dich an, sobald ich am Bahnhof bin.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sobald ich am Bahnhof bin, rufe ich dich an"
     ]
    },
    {
     "q": "Er geht jeden Morgen joggen, um wach zu werden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Um wach zu werden, geht er jeden Morgen joggen"
     ]
    },
    {
     "q": "Wir wissen noch nicht, ob das Wetter hält.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ob das Wetter hält, wissen wir noch nicht",
      "Ob das Wetter hält, das wissen wir noch nicht"
     ]
    },
    {
     "q": "Wir feiern im Garten, wenn die Prüfungen vorbei sind.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn die Prüfungen vorbei sind, feiern wir im Garten",
      "Wenn die Prüfungen vorbei sind, dann feiern wir im Garten"
     ]
    },
    {
     "q": "Sie hat mir geholfen, obwohl sie selbst viel zu tun hatte.",
     "pre": "",
     "end": ".",
     "ok": [
      "Obwohl sie selbst viel zu tun hatte, hat sie mir geholfen"
     ]
    }
   ]
  },
  {
   "id": "gap1-u1",
   "type": "type",
   "title": "Zu zweit: Eine Rede zur Gartenöffnung",
   "instr": "Die Rede ist in zwei Rollen aufgeteilt (A und B). Bilde aus den Bausteinen den Rest des Satzes. Der Satzanfang steht schon vor dem Feld. Verwende alle Bausteine und setze die Kommas.",
   "commas": true,
   "source": {
    "partner": 1,
    "exercise": "1"
   },
   "before": {
    "type": "note",
    "title": "Die Situation",
    "text": "Die Wohnungsgenossenschaft hat im Hinterhof einen Gemeinschaftsgarten angelegt. Die Vorsitzende hält zur Eröffnung eine kurze Rede. Zwei Personen bereiten sie gemeinsam vor: A übernimmt die Sätze 1, 3, 5 … und B die Sätze 2, 4, 6 …"
   },
   "items": [
    {
     "q": "pflegt · einen Garten · auch die Nachbarschaft · pflegt",
     "pre": "A: Wer",
     "end": ".",
     "ok": [
      "einen Garten pflegt, pflegt auch die Nachbarschaft"
     ]
    },
    {
     "q": "von ihrer Großmutter · hat · gelernt · unsere Gärtnerin Wanjiru",
     "pre": "B: Diesen Satz",
     "end": ".",
     "ok": [
      "hat unsere Gärtnerin Wanjiru von ihrer Großmutter gelernt"
     ]
    },
    {
     "q": "bin · ich · sehr froh · einweihen zu können · heute · unseren Gemeinschaftsgarten",
     "pre": "A: Darum",
     "end": ".",
     "ok": [
      "bin ich sehr froh, heute unseren Gemeinschaftsgarten einweihen zu können",
      "bin ich sehr froh, unseren Gemeinschaftsgarten heute einweihen zu können",
      "bin ich heute sehr froh, unseren Gemeinschaftsgarten einweihen zu können",
      "bin ich sehr froh heute unseren Gemeinschaftsgarten einweihen zu können",
      "bin ich sehr froh unseren Gemeinschaftsgarten heute einweihen zu können",
      "bin ich heute sehr froh unseren Gemeinschaftsgarten einweihen zu können"
     ]
    },
    {
     "q": "können · hier · alle Mieterinnen und Mieter · ihr eigenes Gemüse · anbauen",
     "pre": "B: Ab heute",
     "end": ".",
     "ok": [
      "können alle Mieterinnen und Mieter hier ihr eigenes Gemüse anbauen",
      "können hier alle Mieterinnen und Mieter ihr eigenes Gemüse anbauen"
     ]
    },
    {
     "q": "dass · zusammenbringt · der Garten · Alt und Jung",
     "pre": "A: Und ich hoffe,",
     "end": ".",
     "ok": [
      "dass der Garten Alt und Jung zusammenbringt"
     ]
    },
    {
     "q": "wir · haben · nicht nur die Beete · sondern auch einen kleinen Teich · angelegt",
     "pre": "B: Aber",
     "end": ".",
     "ok": [
      "wir haben nicht nur die Beete, sondern auch einen kleinen Teich angelegt",
      "wir haben nicht nur die Beete angelegt, sondern auch einen kleinen Teich"
     ]
    },
    {
     "q": "haben · selbst · mitgeholfen · beim Bau des Gartenhauses",
     "pre": "A: Viele von Ihnen",
     "end": ".",
     "ok": [
      "haben beim Bau des Gartenhauses selbst mitgeholfen",
      "haben selbst beim Bau des Gartenhauses mitgeholfen"
     ]
    },
    {
     "q": "Sie · haben · sich · einstimmig · einen Kräutergarten · gewünscht",
     "pre": "B: Bei der Versammlung",
     "end": ".",
     "ok": [
      "haben Sie sich einstimmig einen Kräutergarten gewünscht"
     ]
    },
    {
     "q": "ist · gut für die Bienen · und · macht · wenig Arbeit",
     "pre": "A: Ein Kräutergarten",
     "end": ".",
     "ok": [
      "ist gut für die Bienen und macht wenig Arbeit",
      "macht wenig Arbeit und ist gut für die Bienen"
     ]
    },
    {
     "q": "alte Gemüsesorten · pflanzt · aus der Region · am liebsten",
     "pre": "B: Unsere Gärtnerin",
     "end": ".",
     "ok": [
      "pflanzt am liebsten alte Gemüsesorten aus der Region"
     ]
    },
    {
     "q": "hat · von einem Hof in der Nähe · sie · bekommen",
     "pre": "A: Die Samen",
     "end": ".",
     "ok": [
      "hat sie von einem Hof in der Nähe bekommen"
     ]
    },
    {
     "q": "die Tomaten · im August · reif sind · wir · feiern · ein Erntefest",
     "pre": "B: Wenn",
     "end": ".",
     "ok": [
      "die Tomaten im August reif sind, feiern wir ein Erntefest",
      "im August die Tomaten reif sind, feiern wir ein Erntefest"
     ]
    },
    {
     "q": "sind · herzlich · eingeladen · alle Nachbarinnen und Nachbarn",
     "pre": "A: Dazu",
     "end": ".",
     "ok": [
      "sind alle Nachbarinnen und Nachbarn herzlich eingeladen"
     ]
    },
    {
     "q": "wurde · von der Stadt · gefördert · mit einem kleinen Zuschuss",
     "pre": "B: Der Garten",
     "end": ".",
     "ok": [
      "wurde von der Stadt mit einem kleinen Zuschuss gefördert",
      "wurde mit einem kleinen Zuschuss von der Stadt gefördert"
     ]
    },
    {
     "q": "lade · ich · Sie · ein · zu einem Rundgang durch die Beete",
     "pre": "A: Jetzt",
     "end": ".",
     "ok": [
      "lade ich Sie zu einem Rundgang durch die Beete ein"
     ]
    },
    {
     "q": "viel Freude · ich · wünsche · Ihnen · beim Gärtnern",
     "pre": "B: Und nun",
     "end": ".",
     "ok": [
      "wünsche ich Ihnen viel Freude beim Gärtnern",
      "wünsche ich Ihnen beim Gärtnern viel Freude"
     ]
    }
   ]
  },
  {
   "id": "gap1-u3",
   "type": "type",
   "title": "Zu zweit: Garten und Fotos verneinen",
   "instr": "Die 24 Sätze gehören abwechselnd zu Rolle A und Rolle B; die Rolle steht vor dem Feld. Verneine jeden Satz als Ganzes mit nicht und schreibe nur den Satz (ohne A: oder B:). Ändere sonst nichts: Wörter, Reihenfolge und Frageform bleiben.",
   "source": {
    "partner": 1,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Ich gieße.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich gieße nicht"
     ]
    },
    {
     "q": "Ich gieße heute.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich gieße heute nicht"
     ]
    },
    {
     "q": "Ich gieße heute für meine Nachbarin.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich gieße heute nicht für meine Nachbarin",
      "Ich gieße heute für meine Nachbarin nicht"
     ]
    },
    {
     "q": "Ich gieße heute im Hof.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich gieße heute nicht im Hof"
     ]
    },
    {
     "q": "Ich habe auch gestern gegossen.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich habe auch gestern nicht gegossen"
     ]
    },
    {
     "q": "Ich räume jetzt auf.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich räume jetzt nicht auf"
     ]
    },
    {
     "q": "Ich gieße gern.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich gieße nicht gern"
     ]
    },
    {
     "q": "Ich gieße den Kaktus.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich gieße den Kaktus nicht"
     ]
    },
    {
     "q": "Ich schenke meiner Nachbarin den Kaktus.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich schenke meiner Nachbarin den Kaktus nicht"
     ]
    },
    {
     "q": "Ich freue mich auf die Ernte.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich freue mich nicht auf die Ernte"
     ]
    },
    {
     "q": "Ich gieße heute trotz des Regens.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich gieße heute trotz des Regens nicht"
     ]
    },
    {
     "q": "Ich habe den Gärtner angerufen.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich habe den Gärtner nicht angerufen"
     ]
    },
    {
     "q": "Mein Nachbar will Rasen mähen.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Mein Nachbar will nicht Rasen mähen"
     ]
    },
    {
     "q": "Ich habe ihr das erzählt.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich habe ihr das nicht erzählt"
     ]
    },
    {
     "q": "Ich kann auch gut fotografieren.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich kann auch nicht gut fotografieren"
     ]
    },
    {
     "q": "Ich freue mich auf die Ausstellung am Samstag.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich freue mich nicht auf die Ausstellung am Samstag"
     ]
    },
    {
     "q": "Unsere Fotografin kann morgen kommen.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Unsere Fotografin kann morgen nicht kommen"
     ]
    },
    {
     "q": "Ich habe dem Verein wegen der Ferien Bescheid gegeben.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich habe dem Verein wegen der Ferien nicht Bescheid gegeben"
     ]
    },
    {
     "q": "Interessieren Sie sich für Landschaftsfotografie?",
     "pre": "A:",
     "end": "?",
     "ok": [
      "Interessieren Sie sich nicht für Landschaftsfotografie"
     ]
    },
    {
     "q": "Kennen Sie diesen Fotografen?",
     "pre": "B:",
     "end": "?",
     "ok": [
      "Kennen Sie diesen Fotografen nicht"
     ]
    },
    {
     "q": "Ich erinnere mich an seine Ausstellung vor fünf Jahren.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich erinnere mich nicht an seine Ausstellung vor fünf Jahren"
     ]
    },
    {
     "q": "Ich kann Ihnen den Bildband leihen.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich kann Ihnen den Bildband nicht leihen"
     ]
    },
    {
     "q": "Ich habe meinem Bruder den Bildband geschenkt.",
     "pre": "A:",
     "end": ".",
     "ok": [
      "Ich habe meinem Bruder den Bildband nicht geschenkt"
     ]
    },
    {
     "q": "Ich gehe gern in Fotoausstellungen.",
     "pre": "B:",
     "end": ".",
     "ok": [
      "Ich gehe nicht gern in Fotoausstellungen",
      "Ich gehe nicht gerne in Fotoausstellungen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Laut üben: Wie bitte?",
  "intro": "Jemand fragt dich etwas. Du bist überrascht, wiederholst den betonten Teil und stellst ihn in deiner Antwort nach vorn.",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du den Schlüssel gefunden?"
     ],
     [
      "e",
      "arrow-left",
      "den Schlüssel → vorn"
     ]
    ],
    "say": "Den Schlüssel? Nein, {e:den Schlüssel} {v:habe} ich nicht {t:gefunden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Fliegt Jonas nach Lissabon?"
     ],
     [
      "e",
      "arrow-left",
      "nach Lissabon → vorn"
     ]
    ],
    "say": "Nach Lissabon? Nein, {e:nach Lissabon} {v:fliegt} er nicht."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Gehört der Hund der Nachbarin?"
     ],
     [
      "e",
      "arrow-left",
      "der Nachbarin → vorn"
     ]
    ],
    "say": "Der Nachbarin? Nein, {e:der Nachbarin} {v:gehört} der Hund nicht."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du den Brief schon abgeschickt?"
     ],
     [
      "e",
      "arrow-left",
      "abgeschickt → vorn"
     ]
    ],
    "say": "Abgeschickt? Nein, {e:abgeschickt} {v:habe} ich ihn noch nicht."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du am Freitag Zeit?"
     ],
     [
      "e",
      "arrow-left",
      "am Freitag → vorn"
     ]
    ],
    "say": "Am Freitag? Nein, {e:am Freitag} {v:habe} ich keine Zeit."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist die Suppe scharf?"
     ],
     [
      "e",
      "arrow-left",
      "scharf → vorn"
     ]
    ],
    "say": "Scharf? Nein, {e:scharf} {v:ist} die Suppe nicht."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du mit Selin gesprochen?"
     ],
     [
      "e",
      "arrow-left",
      "mit Selin → vorn"
     ]
    ],
    "say": "Mit Selin? Nein, {e:mit Selin} {v:habe} ich noch nicht {t:gesprochen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kommt deine Schwester zum Essen?"
     ],
     [
      "e",
      "arrow-left",
      "deine Schwester → vorn"
     ]
    ],
    "say": "Meine Schwester? Nein, {e:meine Schwester} {v:kommt} nicht."
   }
  ]
 },
 "source": {
  "chapter": 8,
  "partners": [
   1
  ]
 },
 "exercisePaging": true
});
