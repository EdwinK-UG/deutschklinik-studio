/* Kapitel 22 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 111,
 "level": "B2",
 "group": "Präpositionen",
 "title": "Lage, Grenzen und Wege genau beschreiben",
 "kicker": "Jenseits der Brücke, den Kanal entlang.",
 "intro": "Mit diesen Präpositionen sagst du genau, wo etwas liegt: über oder unter einer Grenze, auf welcher Seite, mitten in etwas oder ganz in der Nähe. Andere zeigen einen Weg: hindurch, ringsherum, bis zu einem Ziel. Achte auf den Kasus und darauf, ob die Präposition vor oder hinter dem Nomen steht.",
 "hero": "Unweit des Hafens führt ein schmaler Weg den Kanal entlang bis zur alten Mühle.",
 "scene": {
  "kind": "village",
  "bubble": "Die Mühle liegt *unweit des Sees*.",
  "label": "Lage und Weg genau benennen",
  "alt": "Ein Dorf am See; die Mühle steht nicht weit vom Ufer. Lage und Weg genau benennen"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Wo genau? Nähe, Mitte, andere Seite",
   "head": [
    "Präposition + Kasus",
    "Beispiel",
    "Bedeutung"
   ],
   "rows": [
    [
     "entlang + Genitiv (steht vorn)",
     "{e:Entlang} {e:des} Kanal{e:s} stehen Lagerhäuser aus Backstein.",
     "Lage: parallel zu einer Linie"
    ],
    [
     "gegenüber + Dativ (vorn oder hinten)",
     "Der Kiosk ist {e:gegenüber} {d:dem Rathaus}. / Der Kiosk ist {d:dem Rathaus} {e:gegenüber}.",
     "auf der anderen Seite, vis-à-vis"
    ],
    [
     "inmitten + Genitiv",
     "Die Hütte steht {e:inmitten} {e:eines} dichten Wald{e:es}.",
     "mitten in etwas, ganz in der Mitte"
    ],
    [
     "unweit + Genitiv",
     "Wir zelten {e:unweit} {e:des} Leuchtturm{e:s}.",
     "nicht weit entfernt von"
    ]
   ],
   "foot": "Bei gegenüber kann die Präposition hinter dem Nomen stehen; bei einem Personalpronomen steht sie immer dahinter: {d:ihm} gegenüber. Statt eines Dativs hört man oft gegenüber von: gegenüber vom Rathaus. Nach vorangestelltem entlang ist neben dem Genitiv seltener auch der Dativ korrekt (entlang dem Kanal).",
   "scene": {
    "kind": "village",
    "bubble": "Der Kiosk ist *dem Rathaus gegenüber*.",
    "label": "Gegenüber, mitten drin, in der Nähe",
    "alt": "Ein Kiosk auf der anderen Straßenseite des Rathauses. Gegenüber, mitten drin, in der Nähe"
   }
  },
  {
   "type": "grid",
   "title": "Grenzen, Höhen und Seiten – alle mit Genitiv",
   "head": [
    "Präposition",
    "Beispiel",
    "Bedeutung"
   ],
   "rows": [
    [
     "oberhalb",
     "{e:Oberhalb} {e:der} Staumauer liegt ein ruhiger See.",
     "höher als eine Linie oder Grenze"
    ],
    [
     "unterhalb",
     "{e:Unterhalb} {e:des} Gipfel{e:s} gibt es eine Hütte.",
     "tiefer als eine Linie oder Grenze"
    ],
    [
     "diesseits",
     "{e:Diesseits} {e:des} Gebirge{e:s} regnet es oft.",
     "auf dieser Seite (wo der Sprecher ist)"
    ],
    [
     "jenseits",
     "{e:Jenseits} {e:des} Gebirge{e:s} ist es trocken.",
     "auf der anderen Seite"
    ],
    [
     "beiderseits",
     "{e:Beiderseits} {e:der} Brücke wehen Fahnen.",
     "auf beiden Seiten"
    ],
    [
     "innerhalb",
     "{e:Innerhalb} {e:der} Altstadt fahren keine Autos.",
     "in einem begrenzten Raum"
    ],
    [
     "außerhalb",
     "{e:Außerhalb} {e:der} Altstadt gibt es große Parkplätze.",
     "nicht in diesem Raum, draußen"
    ]
   ],
   "foot": "Diesseits und jenseits lassen sich verbinden: diesseits und jenseits des Gebirges. Dasselbe gilt für innerhalb und außerhalb oder oberhalb und unterhalb. Das Nomen steht dann nur einmal.",
   "scene": {
    "kind": "village",
    "bubble": "*Jenseits des Gebirges* ist es trocken.",
    "label": "Diesseits · jenseits · beiderseits",
    "alt": "Ein Gebirge teilt eine Landschaft; auf der einen Seite Regen, auf der anderen Sonne. Diesseits · jenseits · beiderseits"
   }
  },
  {
   "type": "note",
   "title": "Kein Artikel, kein Adjektiv? Dann von + Dativ",
   "text": "Ein Genitiv Plural ist nur erkennbar, wenn ein Artikel oder ein Adjektiv ihn zeigt. Fehlt beides, etwa bei Maßangaben, nimmst du {e:von + Dativ}: {e:oberhalb von} 2500 Metern, {e:unterhalb von} 900 Metern, {e:innerhalb von} Gebäuden. Mit Begleiter bleibt der Genitiv: oberhalb {e:der} ersten Hütten, unterhalb {e:hoher} Felswände.",
   "scene": {
    "kind": "village",
    "bubble": "*Oberhalb von 2500 Metern* liegt Schnee.",
    "label": "Maßangabe ohne Artikel",
    "alt": "Ein Berg mit Schneegrenze; darüber weiß. Maßangabe ohne Artikel"
   }
  },
  {
   "type": "cards",
   "title": "Wege und Bewegungen – mit Symbolen gedacht",
   "items": [
    {
     "t": "den Kanal entlang",
     "k": "Akkusativ + entlang (hinten)",
     "s": "Bewegung parallel zu einer Linie",
     "ex": "Wir paddeln {a:den Kanal} {e:entlang}.",
     "icon": "move-horizontal"
    },
    {
     "t": "durch",
     "k": "+ Akkusativ",
     "s": "auf der einen Seite hinein, auf der anderen hinaus",
     "ex": "Die Straßenbahn fährt {e:durch} {a:den Tunnel}.",
     "icon": "arrow-right-left"
    },
    {
     "t": "gegen",
     "k": "+ Akkusativ",
     "s": "Bewegung, die an ein Hindernis stößt",
     "ex": "Der Wind drückt den Regen {e:gegen} {a:die Scheibe}.",
     "icon": "brick-wall"
    },
    {
     "t": "um",
     "k": "+ Akkusativ",
     "s": "rings um etwas herum",
     "ex": "{e:Um} {a:den Teich} führt ein Rundweg.",
     "icon": "rotate-cw"
    },
    {
     "t": "ab",
     "k": "+ Dativ",
     "s": "Ausgangspunkt oder Grenze: von hier an",
     "ex": "{e:Ab} {d:der} nächsten Kreuzung ist die Straße gesperrt.",
     "icon": "arrow-up-from-line"
    },
    {
     "t": "von … aus",
     "k": "+ Dativ",
     "s": "Ausgangspunkt, Blickpunkt (Woher?)",
     "ex": "{e:Von} {d:der} Burg {e:aus} sieht man drei Länder.",
     "icon": "eye"
    },
    {
     "t": "bis / bis zu",
     "k": "Ende, Ziel",
     "s": "Ziel ohne Begleiter: nur bis; steht ein Artikel oder Adjektiv davor: bis zu + Dativ",
     "ex": "Wir fahren {e:bis} Salzburg, dann {e:bis zum} Bahnhof.",
     "icon": "arrow-right-to-line"
    }
   ],
   "scene": {
    "kind": "route",
    "bubble": "Wir paddeln *den Kanal entlang*.",
    "label": "Hindurch, herum, bis ans Ziel",
    "alt": "Ein Boot fährt auf einem Kanal; ein Pfeil zeigt die Richtung. Hindurch, herum, bis ans Ziel",
    "moving": true
   }
  },
  {
   "type": "grid",
   "title": "bis oder bis zu?",
   "head": [
    "Was folgt?",
    "Form",
    "Beispiel"
   ],
   "rows": [
    [
     "Ortsname ohne Artikel",
     "bis",
     "Der Bus fährt nur {e:bis} Bregenz."
    ],
    [
     "Adverb (dorthin, hierher, oben …)",
     "bis",
     "{e:Bis} oben sind es noch 300 Stufen."
    ],
    [
     "Nomen mit Artikel",
     "bis zu + Dativ (bis zum, bis zur)",
     "Lauf {e:bis zur} Laterne und zurück."
    ],
    [
     "Nomen mit Adjektiv",
     "bis zu + Dativ",
     "Das Wasser reicht {e:bis zu} hohen Felsen."
    ]
   ],
   "foot": "zu verschmilzt mit dem Artikel: bis zu dem → bis zum, bis zu der → bis zur. Bei Ortsnamen mit Artikel gilt ebenfalls bis zu: bis in die Schweiz, aber bis zur Schweizer Grenze.",
   "scene": {
    "kind": "route",
    "bubble": "Lauf *bis zur Laterne* und zurück.",
    "label": "Ein Weg mit Endpunkt",
    "alt": "Ein Weg endet an einer Laterne. Ein Weg mit Endpunkt",
    "place": "junction",
    "moving": true
   }
  },
  {
   "type": "merk",
   "text": "Die Stellung verändert die Bedeutung: {e:entlang} vor dem Nomen → Genitiv und Lage (Entlang des Ufers liegen Boote). {e:entlang} hinter dem Nomen → Akkusativ und Bewegung (Wir gehen das Ufer entlang). {e:von … aus} umschließt das Nomen: von der Brücke aus."
  }
 ],
 "examples": [
  "Die Jugendherberge liegt {e:unweit des} Bahnhofs.",
  "{e:Oberhalb von} 1800 Metern wachsen kaum noch Bäume.",
  "{e:Inmitten der} Felder steht eine einzelne Eiche.",
  "Wir sind den ganzen Nachmittag {a:den Strand} {e:entlang} gelaufen.",
  "{e:Von} unserem Balkon {e:aus} sieht man den Hafen.",
  "Die Straßenbahn fährt nur {e:bis zum} Stadion, nicht {e:bis} Neustadt."
 ],
 "exercises": [
  {
   "id": "ga22-u1",
   "type": "fill",
   "title": "Über, unter, diesseits, jenseits",
   "instr": "Ergänze die ganze Wortgruppe mit innerhalb, außerhalb, oberhalb, unterhalb, inmitten, diesseits, jenseits oder beiderseits. Das Nomen steht in Klammern. Achte auf den Genitiv und auf von + Dativ bei Maßangaben im Plural. Schreibe Maßeinheiten aus (Meter, nicht m).",
   "source": {
    "chapter": 22,
    "exercise": "1"
   },
   "items": [
    "Der Nebel hängt heute tief im Tal: [[unterhalb von 600 Metern]] (600 Meter, Pl.) sieht man kaum etwas.",
    "[[Oberhalb von 2500 Metern]] (2500 Meter, Pl.) liegt auf diesem Berg fast das ganze Jahr Schnee.",
    "Hundert Höhenmeter [[unterhalb der Hütte]] (Hütte, f) beginnt ein steiler Pfad ins Tal.",
    "Auf beiden Seiten des Kanals gibt es einen Markt: auf dieser Seite [[diesseits des Kanals]] (Kanal, m), auf der anderen Seite [[jenseits des Kanals]] (Kanal, m).",
    "Beim Stadtlauf stehen [[beiderseits der Strecke]] (Strecke, f) Zuschauer mit Fahnen.",
    "Wer [[innerhalb der Ringmauer]] (Ringmauer, f) wohnt, darf hineinfahren. Alle anderen parken [[außerhalb der Ringmauer]] (Ringmauer, f).",
    "Unser Zelt stand mitten auf dem Feld, [[inmitten einer Wiese]] (eine Wiese, f) voller Mohnblumen.",
    "Grillen ist hier verboten. Du darfst nur [[außerhalb des Waldes|außerhalb des Walds]] (Wald, m) ein Feuer machen.",
    "Die Ruine ist auf der anderen Seite der Berge, also [[jenseits des Gebirges]] (Gebirge, n).",
    "Hier, auf unserer Seite, gilt noch der Stadttarif: [[diesseits der Brücke]] (Brücke, f).",
    "Im Hafen liegen viele Boote, und [[inmitten der Boote]] (die Boote, Pl.) schwimmt ein Schwan."
   ],
   "perGap": true
  },
  {
   "id": "ga22-u2",
   "type": "fill",
   "title": "Die Fotografin am Bach",
   "instr": "Wanjiru fotografiert einen Eisvogel. Ergänze die Präposition aus dem Kasten und den Artikel in der richtigen Form. Das Genus steht in Klammern.",
   "bank": [
    "ab",
    "durch",
    "gegen",
    "um",
    "von … aus",
    "gegenüber",
    "unweit"
   ],
   "source": {
    "chapter": 22,
    "exercise": "2"
   },
   "items": [
    "Wanjiru baut ihr kleines Tarnzelt am anderen Ufer auf, genau [[gegenüber dem]] Nest (n) eines Eisvogels.",
    "Sie beobachtet den Vogel [[durch das|durchs]] Objektiv (n) ihrer Kamera.",
    "Sie steht im eiskalten Bach, und [[ab dem]] Knie (n) abwärts spürt sie ihre Beine kaum noch.",
    "Gegen die Mücken bindet sie sich ein Tuch [[um den]] Kopf (m).",
    "Ein Windstoß drückt einen Ast [[gegen die]] Zeltwand (f).",
    "[[Von]] ihrem Platz [[aus]] sieht sie, wie der Vogel einen Fisch fängt.",
    "Auf dem Rückweg führt der Pfad [[durch den]] Wald (m).",
    "Ihr Auto steht [[unweit der]] Brücke (f), nur ein paar Schritte entfernt."
   ],
   "perGap": true
  },
  {
   "id": "ga22-u3",
   "type": "fill",
   "title": "Wie weit? bis oder bis zu",
   "instr": "Ergänze bis oder bis zu mit dem Artikel, wenn einer nötig ist. Schreibe zu + Artikel zusammengezogen oder getrennt.",
   "source": {
    "chapter": 22,
    "exercise": "3"
   },
   "items": [
    "Der Zug fährt heute nur [[bis zum|bis zu dem]] Flughafen. – Schade, ich muss [[bis]] Leipzig.",
    "Wie weit ist es noch [[bis zur|bis zu der]] Hütte? – [[Bis]] oben brauchen wir noch zwei Stunden.",
    "Kannst du mich [[bis zum|bis zu dem]] Kino mitnehmen? – Klar, ich fahre sowieso [[bis]] Neustadt.",
    "Lauf [[bis]] hierher und dann wieder zurück! – Nur [[bis zum|bis zu dem]] roten Baum?",
    "Vom Hotel [[bis zum|bis zu dem]] Strand sind es 300 Meter, [[bis]] Málaga sind es 20 Kilometer."
   ],
   "perGap": true
  },
  {
   "id": "ga22-u4",
   "type": "fill",
   "title": "entlang: Lage oder Bewegung?",
   "instr": "Bewegung → Nomen im Akkusativ + entlang. Lage neben einer Linie → entlang + Genitiv. Schreibe die ganze Wortgruppe mit dem Nomen aus der Klammer.",
   "source": {
    "chapter": 22,
    "exercise": "4"
   },
   "items": [
    "Die Kinder radeln [[den Deich entlang]] (Deich, m) bis zum Leuchtturm.",
    "[[Entlang des Ufers|Entlang dem Ufer]] (Ufer, n) liegen bunte Ruderboote.",
    "Gehen Sie einfach [[die Gasse entlang]] (Gasse, f), dann sehen Sie die Bäckerei.",
    "[[Entlang der Mauer]] (Mauer, f) wachsen wilde Rosen.",
    "Die Stadt stellt [[entlang der Promenade]] (Promenade, f) neue Laternen auf.",
    "[[Entlang des Kanals|Entlang dem Kanal]] (Kanal, m) reihen sich alte Lagerhäuser.",
    "Der Wanderweg führt stundenlang [[den Bach entlang]] (Bach, m).",
    "Die Joggerin läuft jeden Morgen [[die Gleise entlang]] (Gleise, Pl.) zum Bahnhof.",
    "[[Entlang der Steilküste]] (Steilküste, f) stehen kleine Ferienhäuser."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Sag, wo es ist und wohin es geht",
  "intro": "Bilde aus den Stichwörtern einen Satz. Sprich ihn laut und vergleiche dann mit der Lösung.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "map-pin",
      "Wo liegt die Hütte?"
     ],
     [
      "e",
      "",
      "oberhalb · der Wald"
     ]
    ],
    "say": "Die Hütte liegt {e:oberhalb des Waldes}."
   },
   {
    "cue": [
     [
      "x",
      "store",
      "Wo ist der Kiosk?"
     ],
     [
      "e",
      "",
      "gegenüber · die Post"
     ]
    ],
    "say": "Der Kiosk ist {e:gegenüber der Post}."
   },
   {
    "cue": [
     [
      "x",
      "footprints",
      "Wo geht ihr spazieren?"
     ],
     [
      "e",
      "",
      "der Fluss · entlang"
     ]
    ],
    "say": "Wir gehen {a:den Fluss} {e:entlang}."
   },
   {
    "cue": [
     [
      "x",
      "trees",
      "Wo stehen Bäume?"
     ],
     [
      "e",
      "",
      "entlang · die Allee"
     ]
    ],
    "say": "{e:Entlang der Allee} stehen Bäume."
   },
   {
    "cue": [
     [
      "x",
      "mountain-snow",
      "Ab wo liegt Schnee?"
     ],
     [
      "e",
      "",
      "oberhalb · 2000 Meter"
     ]
    ],
    "say": "{e:Oberhalb von 2000 Metern} liegt Schnee."
   },
   {
    "cue": [
     [
      "x",
      "bus",
      "Wie weit fährt der Bus?"
     ],
     [
      "e",
      "",
      "bis zu · der Marktplatz"
     ]
    ],
    "say": "Der Bus fährt {e:bis zum} Marktplatz."
   },
   {
    "cue": [
     [
      "x",
      "binoculars",
      "Woher siehst du den See?"
     ],
     [
      "e",
      "",
      "von … aus · der Turm"
     ]
    ],
    "say": "{e:Vom} Turm {e:aus} sehe ich den See."
   },
   {
    "cue": [
     [
      "x",
      "tent",
      "Wo zeltet ihr?"
     ],
     [
      "e",
      "",
      "unweit · das Dorf"
     ]
    ],
    "say": "Wir zelten {e:unweit des Dorfes}."
   }
  ]
 },
 "source": {
  "chapter": 22,
  "partners": []
 },
 "exercisePaging": true
});
