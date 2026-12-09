/* Kapitel 49 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 138,
 "level": "B2",
 "group": "Nomen, Artikel und Pronomen",
 "title": "Der Genitiv: Formen, Namen und Relativsätze",
 "kicker": "Lenas Rucksack – der Rucksack meiner Schwester",
 "intro": "Mit dem Genitiv zeigst du, wem etwas gehört oder wozu etwas gehört. Du lernst alle Formen mit Artikel, Adjektiv und Nomen, den Genitiv bei Personen- und Ortsnamen, dessen und deren im Relativsatz und wann man lieber von sagt.",
 "hero": "Das ist nicht Lenas Rucksack, das ist der Rucksack ihres kleinen Bruders.",
 "scene": {
  "kind": "valency",
  "bubble": "Das ist *Lenas Rucksack*.",
  "label": "Wessen Rucksack? – Genitiv",
  "alt": "Das ist Lenas Rucksack. Wessen Rucksack? – Genitiv",
  "verb": "Rucksack",
  "roles": [
   {
    "case": "G",
    "text": "Lenas"
   }
  ]
 },
 "understand": [
  {
   "type": "merk",
   "text": "Der Genitiv antwortet auf die Frage {e:Wessen?}. Er steht meistens rechts vom Nomen, das er näher bestimmt: der Rucksack {e:meines Bruders}. Personennamen stehen dagegen links: {e:Lenas} Rucksack."
  },
  {
   "type": "grid",
   "title": "Genitivformen im Überblick",
   "head": [
    "",
    "Artikelwort",
    "normale Nomen",
    "n-Deklination",
    "Adjektiv als Nomen"
   ],
   "rows": [
    [
     "maskulin",
     "de{e:s}, eine{e:s}, meine{e:s}, keine{e:s}",
     "des (alten) Hund{e:es} / heißen Tee{e:s}",
     "des Kollege{e:n}",
     "des Bekannte{e:n}"
    ],
    [
     "neutral",
     "de{e:s}, eine{e:s}, meine{e:s}, keine{e:s}",
     "des (kleinen) Boot{e:es} / frischen Brot{e:es}",
     "–",
     "des Bekannte{e:n}"
    ],
    [
     "feminin",
     "de{e:r}, eine{e:r}, meine{e:r}, keine{e:r}",
     "der (alten) Stadt / alte{e:r} Freundschaft",
     "–",
     "der Bekannte{e:n}"
    ],
    [
     "Plural",
     "de{e:r}, meine{e:r}, keine{e:r}",
     "der (alten) Häuser / alte{e:r} Häuser",
     "der Kollege{e:n}",
     "der Bekannte{e:n} / ohne Artikel: Bekannte{e:r}"
    ]
   ],
   "foot": "Maskuline und neutrale Nomen bekommen -s oder -es, feminine Nomen und Pluralnomen bleiben ohne Endung. Ohne Artikel trägt das Adjektiv die Endung: heißen Tees, alter Freundschaft, alter Häuser.",
   "scene": {
    "kind": "valency",
    "bubble": "der Rucksack *meines Bruders*",
    "label": "Endung am Artikel und am Nomen",
    "alt": "der Rucksack meines Bruders – Endung am Artikel und am Nomen",
    "verb": "Rucksack",
    "roles": [
     {
      "case": "G",
      "text": "meines Bruders"
     }
    ]
   }
  },
  {
   "type": "note",
   "title": "-s oder -es?",
   "text": "Einsilbige deutsche Nomen haben oft -es, -s ist aber meist auch möglich: des Hundes / des Hunds, des Bootes / des Boots. Fremdwörter bekommen nur -s: des Teams, des Clubs, des Hotels. Endet das Nomen auf einen Zischlaut (s, ß, x, z, tz), ist -es Pflicht, weil man sonst die Endung nicht hört: des Glases, des Fußes, des Satzes, des Platzes. Nomen auf -nis verdoppeln das s: des Ergebnisses."
  },
  {
   "type": "note",
   "title": "Wenn man den Genitiv nicht erkennt: von",
   "text": "Ein Pluralnomen ohne Artikel und ohne Adjektiv zeigt keinen Genitiv. Dann nimmt man von + Dativ: der Bau von Brücken, der Duft von frischem Kaffee (aber mit Adjektiv: der Duft frischen Kaffees). Auch trotz und wegen stehen bei Nomen ohne Artikel mit dem Dativ: trotz Schmerzen, wegen Nebel. Die Artikelwörter dieser, jener, jeder, mancher und alle enden im Genitiv wie der bestimmte Artikel: die Hälfte {e:aller} Bewerbungen, die Meinung {e:jedes} Einzelnen."
  },
  {
   "type": "grid",
   "title": "Genitiv bei Namen",
   "head": [
    "Regel",
    "Beispiel"
   ],
   "rows": [
    [
     "Personennamen stehen vor dem Nomen und bekommen -s, der Artikel fällt weg.",
     "Lena{e:s} Rucksack, Frau Novak{e:s} Garten"
    ],
    [
     "Bei Herr steht auch Herr im Genitiv (n-Deklination, Lektion 139).",
     "Herr{e:n} Okafor{e:s} Laden"
    ],
    [
     "Name auf s, ß, x, z: Apostroph statt -s",
     "Jonas{e:’} Rucksack, Felix{e:’} Fahrrad, Moritz{e:’} Zimmer"
    ],
    [
     "Orts- und Ländernamen ohne Artikel: vor oder nach dem Nomen",
     "Kenia{e:s} Küste = die Küste Kenia{e:s}"
    ],
    [
     "Länder mit Artikel: nur nach dem Nomen",
     "die Mongolei → die Steppen {e:der} Mongolei"
    ],
    [
     "Herkunft auf -er: groß geschrieben, ohne Endung, direkt vor dem Nomen",
     "Wien{e:er} Kaffee, Hamburg{e:er} Hafen, die Leipzig{e:er} Messe"
    ]
   ],
   "foot": "Steht der Ortsname vorn, entfällt der Artikel des Bezugsnomens und ein Adjektiv bekommt die starke Endung: Afrikas längster Fluss = der längste Fluss Afrikas.",
   "scene": {
    "kind": "village",
    "bubble": "*Kenias* Küste = die Küste *Kenias*",
    "label": "Ortsnamen: zwei Stellungen",
    "alt": "Kenias Küste ist die Küste Kenias. Ortsnamen: zwei Stellungen"
   }
  },
  {
   "type": "grid",
   "title": "Relativpronomen im Genitiv: dessen und deren",
   "head": [
    "Bezugswort",
    "Pronomen",
    "Beispiel"
   ],
   "rows": [
    [
     "maskulin",
     "dessen",
     "Mein Onkel, {e:dessen} Bäckerei am Markt liegt, steht um vier Uhr auf."
    ],
    [
     "neutral",
     "dessen",
     "Wir übernachten in einem Dorf, {e:dessen} Kirche 800 Jahre alt ist."
    ],
    [
     "feminin",
     "deren",
     "Die Trainerin, {e:deren} Team gewonnen hat, gibt ein Interview."
    ],
    [
     "Plural",
     "deren",
     "Die Studierenden, {e:deren} Arbeiten noch fehlen, bekommen eine Mail."
    ]
   ],
   "foot": "dessen und deren richten sich nach dem Bezugswort, nicht nach dem folgenden Nomen. Ein Adjektiv danach hat die starke Endung wie nach ein: die Nachbarin, deren klein{e:er} Sohn Geige spielt; der Autor, dessen neu{e:es} Buch alle lesen.",
   "scene": {
    "kind": "village",
    "bubble": "ein Dorf, *dessen Kirche* 800 Jahre alt ist",
    "label": "dessen bezieht sich auf das Dorf",
    "alt": "ein Dorf, dessen Kirche 800 Jahre alt ist – dessen bezieht sich auf das Dorf"
   }
  },
  {
   "type": "grid",
   "title": "Pronomen im Genitiv Plural",
   "head": [
    "Formen",
    "Beispiel"
   ],
   "rows": [
    [
     "aller, mancher, einiger, dieser, jener",
     "Die Meinung {e:mancher} Fachleute ist umstritten."
    ],
    [
     "auch allein, ohne Nomen",
     "Die Wünsche {e:aller} lassen sich nicht erfüllen."
    ]
   ]
  },
  {
   "type": "grid",
   "title": "Wofür braucht man den Genitiv?",
   "head": [
    "Funktion",
    "Beispiel"
   ],
   "rows": [
    [
     "Zugehörigkeit, Teil, Beziehung – auch mit von",
     "das Fahrrad meiner Schwester = das Fahrrad von meiner Schwester; ein Stück des Kuchens = ein Stück vom Kuchen"
    ],
    [
     "nach Präpositionen (Lektionen 111, 114, 426, 428)",
     "wegen des Streiks, innerhalb einer Woche, aufgrund eines Fehlers"
    ],
    [
     "nach einigen Verben und Adjektiven (C1, Lektion 432)",
     "Sie erinnert sich {e:des Tages} gern. Er ist sich {e:seines Fehlers} bewusst."
    ],
    [
     "in festen Wendungen (C1, Lektion 449)",
     "meines Erachtens, eines Tages, guter Laune sein"
    ]
   ],
   "foot": "Im Gesprochenen hört man oft von + Dativ, in geschriebenen Texten wirkt der Genitiv besser."
  },
  {
   "type": "note",
   "title": "Keine Genitivketten",
   "text": "Zwei oder drei Genitive hintereinander sind schwer zu lesen: die Tür des Autos meines Vaters. Besser: die Tür vom Auto meines Vaters – ein von löst die Kette auf."
  }
 ],
 "examples": [
  "Das ist der Garten {e:meiner Großeltern}.",
  "{e:Frau Novaks} Katze sitzt schon wieder auf unserem Balkon.",
  "{e:Österreichs} höchster Berg ist der Großglockner.",
  "Wir essen heute {e:Wiener} Schnitzel.",
  "Der Autor, {e:dessen} Roman verfilmt wurde, gibt morgen eine Lesung.",
  "Die Hälfte {e:aller} Befragten fährt täglich mit dem Rad."
 ],
 "exercises": [
  {
   "id": "ga49-u1-1",
   "type": "type",
   "title": "Von wem? – Genitiv statt von (1)",
   "instr": "Ersetze von + Dativ durch den Genitiv. Schreibe die ganze Wortgruppe.",
   "source": {
    "chapter": 49,
    "exercise": "1"
   },
   "items": [
    {
     "q": "die Fahrräder von meinen Söhnen",
     "pre": "",
     "end": ".",
     "ok": [
      "die Fahrräder meiner Söhne"
     ]
    },
    {
     "q": "die Freundinnen von meiner Nichte",
     "pre": "",
     "end": ".",
     "ok": [
      "die Freundinnen meiner Nichte"
     ]
    },
    {
     "q": "der Hausmeister von dem Museum",
     "pre": "",
     "end": ".",
     "ok": [
      "der Hausmeister des Museums"
     ]
    },
    {
     "q": "die Geschwister von meinem Vater",
     "pre": "",
     "end": ".",
     "ok": [
      "die Geschwister meines Vaters"
     ]
    },
    {
     "q": "die Übersetzung von dem Satz",
     "pre": "",
     "end": ".",
     "ok": [
      "die Übersetzung des Satzes"
     ]
    },
    {
     "q": "die Namen von den Gästen",
     "pre": "",
     "end": ".",
     "ok": [
      "die Namen der Gäste"
     ]
    },
    {
     "q": "ein Drittel von der Klasse",
     "pre": "",
     "end": ".",
     "ok": [
      "ein Drittel der Klasse"
     ]
    },
    {
     "q": "die Veröffentlichung von dem Verzeichnis",
     "pre": "",
     "end": ".",
     "ok": [
      "die Veröffentlichung des Verzeichnisses"
     ]
    }
   ]
  },
  {
   "id": "ga49-u1-2",
   "type": "type",
   "title": "Von wem? – Genitiv statt von (2)",
   "instr": "Ersetze von + Dativ durch den Genitiv. Achte auf die Adjektivendungen.",
   "source": {
    "chapter": 49,
    "exercise": "1"
   },
   "items": [
    {
     "q": "die Sorgen von den Großeltern",
     "pre": "",
     "end": ".",
     "ok": [
      "die Sorgen der Großeltern"
     ]
    },
    {
     "q": "die Farbe von dem Boot",
     "pre": "",
     "end": ".",
     "ok": [
      "die Farbe des Bootes",
      "die Farbe des Boots"
     ]
    },
    {
     "q": "die Meinung von der Ärztin",
     "pre": "",
     "end": ".",
     "ok": [
      "die Meinung der Ärztin"
     ]
    },
    {
     "q": "der Führerschein von dem Busfahrer",
     "pre": "",
     "end": ".",
     "ok": [
      "der Führerschein des Busfahrers"
     ]
    },
    {
     "q": "das Fahrrad von meinem jungen Nachbarn",
     "pre": "",
     "end": ".",
     "ok": [
      "das Fahrrad meines jungen Nachbarn"
     ]
    },
    {
     "q": "die Mitglieder von meinem alten Club",
     "pre": "",
     "end": ".",
     "ok": [
      "die Mitglieder meines alten Clubs"
     ]
    },
    {
     "q": "die Ideen von dem jungen Publikum",
     "pre": "",
     "end": ".",
     "ok": [
      "die Ideen des jungen Publikums"
     ]
    },
    {
     "q": "die Rede von der neuen Bürgermeisterin",
     "pre": "",
     "end": ".",
     "ok": [
      "die Rede der neuen Bürgermeisterin"
     ]
    }
   ]
  },
  {
   "id": "ga49-u2",
   "type": "type",
   "title": "Wem gehört der Koffer, wem das Fahrrad?",
   "instr": "Bilde eine Genitivgruppe. Bei Personennamen stellst du den Namen voran.",
   "source": {
    "chapter": 49,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Koffer • meine Tante",
     "pre": "",
     "end": ".",
     "ok": [
      "der Koffer meiner Tante"
     ]
    },
    {
     "q": "Koffer • der Trainer",
     "pre": "",
     "end": ".",
     "ok": [
      "der Koffer des Trainers"
     ]
    },
    {
     "q": "Koffer • Amara (Name voranstellen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Amaras Koffer"
     ]
    },
    {
     "q": "Koffer • das Mädchen",
     "pre": "",
     "end": ".",
     "ok": [
      "der Koffer des Mädchens"
     ]
    },
    {
     "q": "Fahrrad • mein Bruder",
     "pre": "",
     "end": ".",
     "ok": [
      "das Fahrrad meines Bruders"
     ]
    },
    {
     "q": "Fahrrad • Kato (Name voranstellen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Katos Fahrrad"
     ]
    },
    {
     "q": "Fahrrad • die Nachbarin",
     "pre": "",
     "end": ".",
     "ok": [
      "das Fahrrad der Nachbarin"
     ]
    },
    {
     "q": "Fahrrad • Herr Novak (Name voranstellen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Herrn Novaks Fahrrad"
     ]
    }
   ]
  },
  {
   "id": "ga49-u3",
   "type": "fill",
   "title": "Den Ausdruck in den Genitiv setzen",
   "instr": "Setze den Ausdruck aus der Klammer in den Genitiv.",
   "source": {
    "chapter": 49,
    "exercise": "3"
   },
   "items": [
    "Das ist das Lieblingslied [[meiner Jugend]]. (meine Jugend)",
    "Dort hinten liegt der Garten [[meiner Großeltern]]. (meine Großeltern)",
    "Hier war früher die Werkstatt [[eines alten Uhrmachers]]. (ein alter Uhrmacher)",
    "Der Treffpunkt [[aller Jugendlichen]] war die Brücke am See. (alle Jugendlichen)",
    "Die Bilder [[dieses Malers]] hängen jetzt im Museum. (dieser Maler)"
   ],
   "perGap": true
  },
  {
   "id": "ga49-u4",
   "type": "type",
   "title": "Ein Spaziergang durch die Straße",
   "instr": "Forme nur den Teil in eckigen Klammern in den Genitiv um. Personennamen stellst du voran.",
   "source": {
    "chapter": 49,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Wir warten [vor der Praxis von meiner Schwester].",
     "pre": "Wir warten ",
     "end": ".",
     "ok": [
      "vor der Praxis meiner Schwester"
     ]
    },
    {
     "q": "Gleich daneben ist [der Kiosk von Selin].",
     "pre": "Gleich daneben ist ",
     "end": ".",
     "ok": [
      "Selins Kiosk"
     ]
    },
    {
     "q": "Gegenüber liegt [das Atelier von einem jungen polnischen Maler].",
     "pre": "Gegenüber liegt ",
     "end": ".",
     "ok": [
      "das Atelier eines jungen polnischen Malers"
     ]
    },
    {
     "q": "[Die Bäckerei von Herrn Okafor] hat schon geöffnet.",
     "pre": "",
     "end": " hat schon geöffnet.",
     "ok": [
      "Herrn Okafors Bäckerei"
     ]
    },
    {
     "q": "Danach trinken wir Kaffee [im Wohnzimmer von Max].",
     "pre": "Danach trinken wir Kaffee ",
     "end": ".",
     "ok": [
      "in Max' Wohnzimmer",
      "in Max’ Wohnzimmer"
     ]
    }
   ],
   "apostrophe": true
  },
  {
   "id": "ga49-u5a",
   "type": "type",
   "title": "Wessen Vorschlag?",
   "instr": "Bilde eine Genitivgruppe mit Vorschlag. Personennamen stellst du voran.",
   "source": {
    "chapter": 49,
    "exercise": "5a"
   },
   "items": [
    {
     "q": "Vorschlag • die Ministerin",
     "pre": "",
     "end": ".",
     "ok": [
      "der Vorschlag der Ministerin"
     ]
    },
    {
     "q": "Vorschlag • Lena (Name voranstellen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Lenas Vorschlag"
     ]
    },
    {
     "q": "Vorschlag • ein kleines Komitee",
     "pre": "",
     "end": ".",
     "ok": [
      "der Vorschlag eines kleinen Komitees"
     ]
    },
    {
     "q": "Vorschlag • ein Angestellter",
     "pre": "",
     "end": ".",
     "ok": [
      "der Vorschlag eines Angestellten"
     ]
    },
    {
     "q": "Vorschlag • Herr Brandt (Name voranstellen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Herrn Brandts Vorschlag"
     ]
    },
    {
     "q": "Vorschlag • einige jüngere Kollegen",
     "pre": "",
     "end": ".",
     "ok": [
      "der Vorschlag einiger jüngerer Kollegen"
     ]
    }
   ]
  },
  {
   "id": "ga49-u5b",
   "type": "type",
   "title": "Ein Drittel wovon?",
   "instr": "Bilde eine Genitivgruppe mit ein Drittel.",
   "source": {
    "chapter": 49,
    "exercise": "5b"
   },
   "items": [
    {
     "q": "ein Drittel • alle Studierenden",
     "pre": "",
     "end": ".",
     "ok": [
      "ein Drittel aller Studierenden"
     ]
    },
    {
     "q": "ein Drittel • die gut ausgebildeten Fachkräfte",
     "pre": "",
     "end": ".",
     "ok": [
      "ein Drittel der gut ausgebildeten Fachkräfte"
     ]
    },
    {
     "q": "ein Drittel • das monatliche Budget",
     "pre": "",
     "end": ".",
     "ok": [
      "ein Drittel des monatlichen Budgets"
     ]
    },
    {
     "q": "ein Drittel • dieser Gewinn",
     "pre": "",
     "end": ".",
     "ok": [
      "ein Drittel dieses Gewinns",
      "ein Drittel dieses Gewinnes"
     ]
    },
    {
     "q": "ein Drittel • die letztjährige Ernte",
     "pre": "",
     "end": ".",
     "ok": [
      "ein Drittel der letztjährigen Ernte"
     ]
    },
    {
     "q": "ein Drittel • das starke Bevölkerungswachstum",
     "pre": "",
     "end": ".",
     "ok": [
      "ein Drittel des starken Bevölkerungswachstums"
     ]
    }
   ]
  },
  {
   "id": "ga49-u6a",
   "type": "type",
   "title": "Rekorde: Ortsnamen im Genitiv",
   "instr": "Bilde einen Satz mit Genitiv und ist. Wo es zwei Stellungen gibt, ist jede richtig.",
   "source": {
    "chapter": 49,
    "exercise": "6a"
   },
   "items": [
    {
     "q": "der höchste Berg • Österreich • der Großglockner",
     "pre": "",
     "end": ".",
     "ok": [
      "Der höchste Berg Österreichs ist der Großglockner",
      "Der Großglockner ist der höchste Berg Österreichs",
      "Österreichs höchster Berg ist der Großglockner",
      "Der Großglockner ist Österreichs höchster Berg"
     ]
    },
    {
     "q": "die größte Insel • Deutschland • Rügen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die größte Insel Deutschlands ist Rügen",
      "Rügen ist die größte Insel Deutschlands",
      "Deutschlands größte Insel ist Rügen",
      "Rügen ist Deutschlands größte Insel"
     ]
    },
    {
     "q": "die Hauptstadt • Kenia • Nairobi",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Hauptstadt Kenias ist Nairobi",
      "Nairobi ist die Hauptstadt Kenias",
      "Kenias Hauptstadt ist Nairobi",
      "Nairobi ist Kenias Hauptstadt"
     ]
    },
    {
     "q": "die Hauptstadt • die Slowakei • Bratislava",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Hauptstadt der Slowakei ist Bratislava",
      "Bratislava ist die Hauptstadt der Slowakei"
     ]
    },
    {
     "q": "der längste Fluss • Afrika • der Nil",
     "pre": "",
     "end": ".",
     "ok": [
      "Der längste Fluss Afrikas ist der Nil",
      "Der Nil ist der längste Fluss Afrikas",
      "Afrikas längster Fluss ist der Nil",
      "Der Nil ist Afrikas längster Fluss"
     ]
    }
   ]
  },
  {
   "id": "ga49-u6b",
   "type": "type",
   "title": "Von Finnland bis Westafrika",
   "instr": "Forme den Satz mit Genitiv um. Du kannst den Ortsnamen vor- oder nachstellen.",
   "source": {
    "chapter": 49,
    "exercise": "6b"
   },
   "items": [
    {
     "q": "Die Seen von Finnland sind im Winter oft zugefroren.",
     "pre": "",
     "end": ".",
     "ok": [
      "Finnlands Seen sind im Winter oft zugefroren",
      "Die Seen Finnlands sind im Winter oft zugefroren"
     ]
    },
    {
     "q": "Die Museen von Madrid ziehen jedes Jahr Millionen Menschen an.",
     "pre": "",
     "end": ".",
     "ok": [
      "Madrids Museen ziehen jedes Jahr Millionen Menschen an",
      "Die Museen Madrids ziehen jedes Jahr Millionen Menschen an"
     ]
    },
    {
     "q": "Die Züge in Japan sind berühmt für ihre Pünktlichkeit.",
     "pre": "",
     "end": ".",
     "ok": [
      "Japans Züge sind berühmt für ihre Pünktlichkeit",
      "Die Züge Japans sind berühmt für ihre Pünktlichkeit"
     ]
    },
    {
     "q": "Die Gletscher von Island schmelzen immer schneller.",
     "pre": "",
     "end": ".",
     "ok": [
      "Islands Gletscher schmelzen immer schneller",
      "Die Gletscher Islands schmelzen immer schneller"
     ]
    },
    {
     "q": "Die Musikerinnen von Westafrika sind international erfolgreich.",
     "pre": "",
     "end": ".",
     "ok": [
      "Westafrikas Musikerinnen sind international erfolgreich",
      "Die Musikerinnen Westafrikas sind international erfolgreich"
     ]
    }
   ]
  },
  {
   "id": "ga49-u7",
   "type": "type",
   "title": "Wiener, Aachener, Bremer: Herkunft auf -er",
   "instr": "Forme den Satz um: Die Herkunftsform auf -er steht direkt vor dem Nomen. Wo ein Satzanfang vorgegeben ist, ergänze nur den Rest. Alle Informationen bleiben erhalten.",
   "source": {
    "chapter": 49,
    "exercise": "7"
   },
   "items": [
    {
     "q": "Diese Würstchen kommen aus Wien.",
     "pre": "Das sind ",
     "end": ".",
     "ok": [
      "Wiener Würstchen"
     ]
    },
    {
     "q": "Das ist ein Gebäck, das typisch für Aachen ist.",
     "pre": "Das ist ",
     "end": ".",
     "ok": [
      "ein typisches Aachener Gebäck",
      "typisches Aachener Gebäck"
     ]
    },
    {
     "q": "Der Hafen in Hamburg ist der größte Hafen Deutschlands.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Hamburger Hafen ist der größte Hafen Deutschlands",
      "Der Hamburger Hafen ist Deutschlands größter Hafen"
     ]
    },
    {
     "q": "Das Orchester aus Leipzig ist weltberühmt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Leipziger Orchester ist weltberühmt"
     ]
    },
    {
     "q": "Die lebendige Kunstszene in Bremen lockt viele Besucher an.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die lebendige Bremer Kunstszene lockt viele Besucher an"
     ]
    }
   ]
  },
  {
   "id": "ga49-u8",
   "type": "fill",
   "title": "Die Kieler Woche",
   "instr": "Setze die Wörter aus der Klammer in den Genitiv. Wo man keinen Genitiv erkennen würde, nimm von oder lass die Form ohne Artikel.",
   "source": {
    "chapter": 49,
    "exercise": "8"
   },
   "items": [
    "Die Segelregatten an [[Deutschlands]] (Deutschland) Küsten sind im Sommer sehr beliebt.",
    "Eine [[der größten Segelveranstaltungen]] (die größten Segelveranstaltungen, Pl.) findet jedes Jahr im Juni in Kiel statt: die [[Kieler]] (Kiel) Woche.",
    "Innerhalb [[von neun Tagen]] (neun Tage) treten am Ufer [[der Förde]] (die Förde) Tausende Seglerinnen und Segler gegeneinander an.",
    "In der Mitte [[des Festplatzes]] (der Festplatz) steht eine Bühne, und im Hafen liegt eines [[der ältesten Segelschiffe]] (die ältesten Segelschiffe, Pl.) [[der Welt]] (die Welt).",
    "Der Geruch [[von Fischbrötchen|der Fischbrötchen]] (Fischbrötchen, Pl.) liegt über der ganzen Hafenpromenade, der Duft [[von Kaffee|des Kaffees]] (Kaffee) zieht bis zu den Liegeplätzen, und beides lockt die Hungrigen [[aller Altersgruppen]] (alle Altersgruppen) an.",
    "Die Stimmung [[der Besucherinnen und Besucher]] (die Besucherinnen und Besucher, Pl.), die trotz [[Hitze und Enge]] (Hitze und Enge) jedes Jahr wiederkommen, ist fröhlich.",
    "Am Stand [[jedes Vereins|jedes Vereines]] (jeder Verein) kann man kostenlos eine kurze Bootsfahrt machen.",
    "Ein Höhepunkt [[der Woche]] (die Woche) ist das Feuerwerk über dem Dach [[des Leuchtturms|des Leuchtturmes]] (der Leuchtturm).",
    "Natürlich ist die Kieler Woche das bekannteste [[der Sommerfeste]] (die Sommerfeste, Pl.) [[Schleswig-Holsteins]] (Schleswig-Holstein). Aber sie ist nicht das einzige.",
    "Östlich [[der Stadt]] (die Stadt) gibt es weitere Feste, und auch westlich [[des Kanals]] (der Kanal) wird gefeiert.",
    "Ein kleines Fest findet direkt unterhalb [[eines bekannten Bauwerks|eines bekannten Bauwerkes]] (ein bekanntes Bauwerk), [[des Marine-Ehrenmals|des Marine-Ehrenmales]] (das Marine-Ehrenmal) in Laboe, statt."
   ],
   "perGap": true
  },
  {
   "id": "ga49-u9a",
   "type": "select",
   "title": "Welcher Relativsatz passt?",
   "instr": "Welche Fortsetzung passt zum Satzanfang? Achte auf den Inhalt und auf die Verbform.",
   "source": {
    "chapter": 49,
    "exercise": "9a"
   },
   "items": [
    {
     "q": "1 · Der Fahrlehrer, …",
     "options": [
      "Wagen heute in der Werkstatt steht, hat keine Zeit für Fahrstunden.",
      "Hund ständig bellt, finden keine Wohnung.",
      "Enkel jedes Wochenende zu Besuch kommen.",
      "Besitzer fast jedes Jahr wechseln."
     ],
     "ok": [
      "Wagen heute in der Werkstatt steht, hat keine Zeit für Fahrstunden."
     ]
    },
    {
     "q": "2 · Meine Cousinen, …",
     "options": [
      "Wagen heute in der Werkstatt steht, hat keine Zeit für Fahrstunden.",
      "Hund ständig bellt, finden keine Wohnung.",
      "Enkel jedes Wochenende zu Besuch kommen.",
      "Besitzer fast jedes Jahr wechseln."
     ],
     "ok": [
      "Hund ständig bellt, finden keine Wohnung."
     ]
    },
    {
     "q": "3 · Wir besuchen die Großeltern, …",
     "options": [
      "Wagen heute in der Werkstatt steht, hat keine Zeit für Fahrstunden.",
      "Hund ständig bellt, finden keine Wohnung.",
      "Enkel jedes Wochenende zu Besuch kommen.",
      "Besitzer fast jedes Jahr wechseln."
     ],
     "ok": [
      "Enkel jedes Wochenende zu Besuch kommen."
     ]
    },
    {
     "q": "4 · Sie arbeitet in einem Café, …",
     "options": [
      "Wagen heute in der Werkstatt steht, hat keine Zeit für Fahrstunden.",
      "Hund ständig bellt, finden keine Wohnung.",
      "Enkel jedes Wochenende zu Besuch kommen.",
      "Besitzer fast jedes Jahr wechseln."
     ],
     "ok": [
      "Besitzer fast jedes Jahr wechseln."
     ]
    }
   ]
  },
  {
   "id": "ga49-u9b",
   "type": "fill",
   "title": "dessen oder deren?",
   "instr": "Ergänze dessen oder deren.",
   "source": {
    "chapter": 49,
    "exercise": "9b"
   },
   "items": [
    "Der Fahrlehrer, [[dessen]] Wagen heute in der Werkstatt steht, hat keine Zeit für Fahrstunden.",
    "Meine Cousinen, [[deren]] Hund ständig bellt, finden keine Wohnung.",
    "Wir besuchen die Großeltern, [[deren]] Enkel jedes Wochenende zu Besuch kommen.",
    "Sie arbeitet in einem Café, [[dessen]] Besitzer fast jedes Jahr wechseln."
   ],
   "perGap": true
  },
  {
   "id": "ga49-u10",
   "type": "fill",
   "title": "Ein Diagramm beschreiben",
   "instr": "Ergänze den Artikel im Genitiv oder die fehlende Endung.",
   "source": {
    "chapter": 49,
    "exercise": "10"
   },
   "items": [
    "Der Titel [[des]] Schaubild[[s|es]] lautet: Die Nutzung städtisch[[er]] Leihfahrräder seit 2015.",
    "Die Daten stammen aus einer Befragung [[des]] regional[[en]] Verkehrsverbund[[s|es]].",
    "Ausgewertet wurden die Antworten [[der]] Teilnehmenden aus 2000 Haushalten Lindenau[[s]].",
    "Das Diagramm zeigt die Fahrten all[[er]] Nutzerinnen und Nutzer pro Monat.",
    "Die Zahl [[der]] Fahrten ist in Tausend angegeben.",
    "Unter der Grafik wird die Bedeutung [[der]] verwendet[[en]] Farben erklärt.",
    "Die Linien [[des]] Diagramm[[s|es]] zeigen die Entwicklung seit 2015.",
    "2018 nutzte noch ein Drittel [[der]] Befragt[[en]] nie ein Leihfahrrad.",
    "Vermutlich fährt eine Person, [[deren]] Arbeitsplatz in der Innenstadt liegt, häufiger mit dem Leihrad.",
    "Während [[des]] gesamt[[en]] Zeitraum[[s|es]] ist die Zahl der Fahrten stetig gestiegen."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Sprechen: Wessen ist das?",
  "intro": "Bilde aus den Stichwörtern einen Satz mit Genitiv und sprich ihn laut. Kontrolliere dann die Lösung.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "key",
      "Schlüssel"
     ],
     [
      "e",
      "",
      "mein Nachbar"
     ]
    ],
    "say": "Das ist der Schlüssel {e:meines Nachbarn}."
   },
   {
    "cue": [
     [
      "x",
      "backpack",
      "Rucksack"
     ],
     [
      "e",
      "",
      "Jonas"
     ]
    ],
    "say": "Das ist {e:Jonas’} Rucksack."
   },
   {
    "cue": [
     [
      "x",
      "mountain",
      "der höchste Berg"
     ],
     [
      "e",
      "",
      "Deutschland / die Zugspitze"
     ]
    ],
    "say": "{e:Deutschlands} höchster Berg ist die Zugspitze."
   },
   {
    "cue": [
     [
      "x",
      "map",
      "die Hauptstadt"
     ],
     [
      "e",
      "",
      "die Mongolei / Ulan-Bator"
     ]
    ],
    "say": "Die Hauptstadt {e:der Mongolei} ist Ulan-Bator."
   },
   {
    "cue": [
     [
      "x",
      "cake-slice",
      "Kuchen aus Frankfurt"
     ],
     [
      "e",
      "",
      "Kranz"
     ]
    ],
    "say": "Das ist ein {e:Frankfurter} Kranz."
   },
   {
    "cue": [
     [
      "x",
      "users",
      "die Hälfte"
     ],
     [
      "e",
      "",
      "alle Gäste / schon da sein"
     ]
    ],
    "say": "Die Hälfte {e:aller Gäste} ist schon da."
   },
   {
    "cue": [
     [
      "x",
      "house",
      "das Haus"
     ],
     [
      "e",
      "",
      "Herr Weber"
     ]
    ],
    "say": "Das ist {e:Herrn Webers} Haus."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "die Sängerin"
     ],
     [
      "e",
      "",
      "ihr Album / erfolgreich sein"
     ]
    ],
    "say": "Das ist die Sängerin, {e:deren} Album so erfolgreich ist."
   }
  ]
 },
 "source": {
  "chapter": 49,
  "partners": []
 },
 "exercisePaging": true
});
