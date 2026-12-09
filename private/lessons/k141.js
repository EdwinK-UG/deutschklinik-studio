/* Kapitel 52 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 141,
 "level": "B2",
 "group": "Nomen, Artikel und Pronomen",
 "title": "Pronomen, die ein Nomen vertreten: einer, welche, keins, meins",
 "kicker": "Kekse? Im Schrank sind noch welche.",
 "intro": "Wenn klar ist, wovon die Rede ist, musst du das Nomen nicht wiederholen. Ein Pronomen wie einer, welche, keins oder meins vertritt es und zeigt mit seiner Endung Genus, Zahl und Kasus. Außerdem lernst du, wie man im Akkusativ und Dativ zu einen und einem wird.",
 "hero": "Brauchst du einen Schirm? Im Flur hängen noch zwei – nimm einfach einen.",
 "scene": {
  "kind": "shopping",
  "bubble": "Äpfel? Im Korb liegen noch *welche*.",
  "label": "Das Pronomen steht für ein bekanntes Nomen",
  "alt": "Äpfel? Im Korb liegen noch welche. Das Pronomen steht für ein bekanntes Nomen."
 },
 "understand": [
  {
   "type": "dialog",
   "title": "Am Marktstand: das Nomen bleibt weg",
   "lines": [
    [
     "Kato",
     "Schau mal, hier bekommt {n:man} frische Kräuter für einen Euro!"
    ],
    [
     "Wanjiru",
     "Petersilie habe ich zu Hause, ich brauche also {e:keine}. Aber nimmst du mir {e:welche} vom Basilikum mit?"
    ],
    [
     "Kato",
     "Klar. Und Töpfe? Hast du noch {e:einen} für das Basilikum?"
    ],
    [
     "Wanjiru",
     "Leider nicht. {e:Meiner} ist letzte Woche vom Balkon gefallen."
    ]
   ],
   "foot": "Keine, welche, einen und meiner stehen allein. Das Nomen (Petersilie, Basilikum, Topf) ist aus dem Gespräch bekannt und wird nicht wiederholt.",
   "scene": {
    "kind": "shopping",
    "bubble": "Hast du noch *einen* für das Basilikum?",
    "label": "einen = einen Topf",
    "alt": "Hast du noch einen für das Basilikum? einen bedeutet hier einen Topf."
   }
  },
  {
   "type": "cards",
   "title": "Artikel oder Pronomen?",
   "items": [
    {
     "t": "Artikel",
     "s": "vor einem Nomen",
     "p": "Im Nominativ maskulin und neutral und im Akkusativ neutral hat ein- keine Endung.",
     "ex": "Da steht {n:ein Stuhl}. Ich kaufe {a:ein Regal}."
    },
    {
     "t": "Pronomen",
     "s": "ohne Nomen",
     "p": "Weil das Nomen fehlt, muss das Pronomen selbst das Signal zeigen: -er für maskulin, -(e)s für neutral.",
     "ex": "Da steht {n:ein{e:er}}. Ich kaufe {a:ein{e:s}}."
    },
    {
     "t": "Endungen wie der-Wörter",
     "s": "dieser, dieses, diese",
     "p": "Die Pronomen haben dieselben Endungen wie der bestimmte Artikel: -er, -(e)s, -e, -en, -em.",
     "ex": "dies{e:er} – ein{e:er} · dies{e:es} – ein{e:es}"
    }
   ],
   "scene": {
    "kind": "ending-signal",
    "bubble": "ein Stuhl → *einer*",
    "label": "Ohne Nomen trägt das Pronomen die Endung",
    "alt": "ein Stuhl wird zu einer. Ohne Nomen trägt das Pronomen die Endung."
   }
  },
  {
   "type": "grid",
   "title": "einer, keiner und welche als Stellvertreter",
   "head": [
    "Kasus",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "Nominativ",
     "{e:einer} / {e:keiner}",
     "{e:ein(e)s} / {e:kein(e)s}",
     "{e:eine} / {e:keine}",
     "{e:welche} / {e:keine}"
    ],
    [
     "Akkusativ",
     "{e:einen} / {e:keinen}",
     "{e:ein(e)s} / {e:kein(e)s}",
     "{e:eine} / {e:keine}",
     "{e:welche} / {e:keine}"
    ],
    [
     "Dativ",
     "{e:einem} / {e:keinem}",
     "{e:einem} / {e:keinem}",
     "{e:einer} / {e:keiner}",
     "{e:welchen} / –"
    ]
   ],
   "foot": "ein- hat keinen Plural. Für eine unbestimmte Menge im Plural nimmt man welche: Briefmarken? Ich habe noch welche. Im Neutrum sind beide Formen richtig: eines oder eins, keines oder keins. Den Dativ Plural von keiner verwendet man als Pronomen nicht (siehe unten).",
   "scene": {
    "kind": "valency",
    "bubble": "Ein Stift? Ich habe *keinen*.",
    "label": "Genus und Kasus bestimmen die Endung",
    "alt": "Ein Stift? Ich habe keinen. Genus und Kasus bestimmen die Endung."
   }
  },
  {
   "type": "grid",
   "title": "welch- bei Nomen ohne Plural",
   "head": [
    "Kasus",
    "maskulin",
    "neutral",
    "feminin"
   ],
   "rows": [
    [
     "Nominativ",
     "{e:welcher}",
     "{e:welches}",
     "{e:welche}"
    ],
    [
     "Akkusativ",
     "{e:welchen}",
     "{e:welches}",
     "{e:welche}"
    ],
    [
     "Dativ",
     "{e:welchem}",
     "{e:welchem}",
     "{e:welcher}"
    ]
   ],
   "foot": "Bei Stoffen und Mengen, die man nicht zählt (Zucker, Mehl, Geld, Milch), gibt es kein einer. Man fragt nach einer unbestimmten Menge mit welch- im Singular: Ich mache Tee – willst du auch welchen? Ist noch Milch da? – Ja, im Kühlschrank ist noch welche.",
   "scene": {
    "kind": "coffee",
    "bubble": "Ich mache Tee – willst du auch *welchen*?",
    "label": "welch- für unzählbare Nomen",
    "alt": "Ich mache Tee – willst du auch welchen? welch- für unzählbare Nomen."
   }
  },
  {
   "type": "grid",
   "title": "Possessivpronomen: meiner, deins, unsere …",
   "head": [
    "Kasus",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "Nominativ",
     "{e:meiner}",
     "{e:mein(e)s}",
     "{e:meine}",
     "{e:meine}"
    ],
    [
     "Akkusativ",
     "{e:meinen}",
     "{e:mein(e)s}",
     "{e:meine}",
     "{e:meine}"
    ],
    [
     "Dativ",
     "{e:meinem}",
     "{e:meinem}",
     "{e:meiner}",
     "{e:meinen}"
    ]
   ],
   "foot": "Genauso funktionieren die anderen Possessivpronomen: deiner, seiner und ihrer (Singular), unserer, eurer und ihrer (Plural) sowie die Höflichkeitsform Ihrer. Das Pronomen richtet sich nach dem Besitz, nicht nach dem Besitzer: Ist das Amaras Fahrrad? – Ja, das ist ihr{e:s}. Bei unser- und euer- fällt oft ein e weg: unsrer, eure, eurem.",
   "scene": {
    "kind": "books",
    "bubble": "Ist das Amaras Fahrrad? – Ja, das ist *ihrs*.",
    "label": "Die Endung folgt dem Besitz",
    "alt": "Ist das Amaras Fahrrad? Ja, das ist ihrs. Die Endung folgt dem Besitz."
   }
  },
  {
   "type": "note",
   "title": "keiner im Dativ Plural",
   "text": "Für den Dativ Plural benutzt man das Pronomen keiner nicht. Man weicht auf den Singular aus: Hast du den Prognosen geglaubt? – Nein, ich habe {d:keiner} geglaubt. Oder: Ich habe {d:keinem} der Experten vertraut."
  },
  {
   "type": "cards",
   "title": "irgend- macht es noch unbestimmter",
   "items": [
    {
     "t": "irgendeiner",
     "s": "egal wer, egal welcher",
     "p": "Mit irgend- betonst du, dass es keine Rolle spielt, welche Person oder Sache gemeint ist.",
     "ex": "Ein Ladekabel? Frag mal rum, {n:irgendeiner} hat bestimmt eins."
    },
    {
     "t": "Formen",
     "s": "wie einer",
     "p": "irgendeiner, irgendeine, irgendein(e)s; im Plural irgendwelche. Die Endungen sind dieselben wie bei einer.",
     "ex": "Nimm {a:irgendeinen}, die Becher sind alle sauber."
    },
    {
     "t": "für Personen",
     "s": "auch irgendwer, irgendjemand",
     "p": "Wenn eine beliebige Person gemeint ist, sind auch irgendwer und irgendjemand möglich. Mehr zu den irgend-Wörtern findest du in der Lektion zu Kapitel 75.",
     "ex": "Kann mir {n:irgendjemand} beim Tragen helfen?"
    }
   ],
   "scene": {
    "kind": "prefix",
    "bubble": "*Irgendeiner* hat bestimmt ein Kabel.",
    "label": "irgend- verstärkt die Unbestimmtheit",
    "alt": "Irgendeiner hat bestimmt ein Kabel. irgend- verstärkt die Unbestimmtheit."
   }
  },
  {
   "type": "cards",
   "title": "einer + Genitiv Plural: einer aus einer Gruppe",
   "items": [
    {
     "t": "einer meiner …",
     "s": "maskulin",
     "p": "Das Pronomen wählt ein Element aus einer Gruppe aus. Danach steht die Gruppe im Genitiv Plural.",
     "ex": "{n:Einer} meiner Cousins lebt in Lagos."
    },
    {
     "t": "eine unserer …",
     "s": "feminin",
     "p": "Das Genus richtet sich nach dem Nomen der Gruppe, auch wenn es im Plural steht: die Nachbarin → eine der Nachbarinnen.",
     "ex": "{n:Eine} unserer Lehrerinnen spricht Japanisch."
    },
    {
     "t": "ein(e)s der …",
     "s": "neutral",
     "p": "Häufig mit einem Superlativ: eines der teuersten Hotels, eines der schönsten Lieder. Mehr zum Superlativ: Lektion zu Kapitel 57.",
     "ex": "Das war {n:eines} der spannendsten Spiele der Saison."
    },
    {
     "t": "auch im Dativ und Akkusativ",
     "s": "Kasus des Satzes",
     "p": "Der Kasus von einer hängt vom Satz ab, die Gruppe bleibt im Genitiv. Ebenso: einem wie ihm, einer wie ihr.",
     "ex": "Ich habe mit {d:einem} der Trainer gesprochen."
    }
   ],
   "scene": {
    "kind": "people",
    "bubble": "*Eine* unserer Lehrerinnen spricht Japanisch.",
    "label": "einer aus einer Gruppe",
    "alt": "Eine unserer Lehrerinnen spricht Japanisch. Einer aus einer Gruppe."
   }
  },
  {
   "type": "grid",
   "title": "man, einen, einem",
   "head": [
    "Kasus",
    "Form",
    "Beispiel"
   ],
   "rows": [
    [
     "Nominativ",
     "{e:man}",
     "Im Winter friert {n:man} hier schnell."
    ],
    [
     "Akkusativ",
     "{e:einen}",
     "Der kalte Wind weckt {a:einen} morgens auf."
    ],
    [
     "Dativ",
     "{e:einem}",
     "Eine warme Suppe tut {d:einem} dann gut."
    ]
   ],
   "foot": "man gibt es nur im Nominativ. Ist die allgemeine Person Objekt, nimmt man einen (Akkusativ) oder einem (Dativ). Das Possessivwort dazu ist sein, das Reflexivpronomen sich: Wenn man seine Ruhe will, zieht man sich zurück.",
   "scene": {
    "kind": "valency",
    "bubble": "Eine warme Suppe tut *einem* gut.",
    "label": "man → einen → einem",
    "alt": "Eine warme Suppe tut einem gut. man wird zu einen und einem."
   }
  },
  {
   "type": "merk",
   "text": "Ohne Nomen braucht das Pronomen die volle Endung: {e:einer}, {e:eins}, {e:keinen}, {e:meins}. Plural von einer = {e:welche}. man → {a:einen} → {d:einem}."
  }
 ],
 "examples": [
  "Ich suche einen Parkplatz, aber hier gibt es {a:keinen}.",
  "Die Brötchen sind alle? – Nein, in der Tüte sind noch {n:welche}.",
  "Hast du dein Ticket? – Ja, {n:meins} ist auf dem Handy.",
  "Wenn {n:man} neu in der Stadt ist, hilft {d:einem} ein guter Plan.",
  "{n:Eines} der Fenster klemmt schon seit Wochen."
 ],
 "exercises": [
  {
   "id": "ga52-u1a",
   "type": "fill",
   "title": "Im Alltag: ein-, welch- oder kein-",
   "instr": "Ergänze das passende Pronomen mit ein-, welch- oder kein- in der richtigen Form.",
   "source": {
    "chapter": 52,
    "exercise": "1a"
   },
   "items": [
    "Brauchst du noch einen Bleistift? – Nein danke, ich habe schon [[einen]].",
    "Gibt es hier in der Nähe Parkplätze? – Ja, hinter dem Kino sind [[welche]].",
    "Hast du ein Ladekabel für mein Handy? – Tut mir leid, ich habe [[keins|keines]] dabei.",
    "Wir haben vier Kopfhörer bestellt, aber [[einer]] war schon beim Auspacken kaputt.",
    "Ich habe zwei Regenschirme. Mit [[einem]] gehe ich zur Arbeit, der andere bleibt im Büro.",
    "Möchtest du Orangensaft? – Gern, wenn noch [[welcher]] da ist.",
    "Die Gäste kennen sich nicht. [[Keiner]] traut sich, das Gespräch anzufangen.",
    "Für die Suppe fehlen mir Zwiebeln. Haben wir noch [[welche]]?",
    "Hast du ein Pflaster für mich? – Moment, in der Handtasche habe ich bestimmt noch [[eins|eines|welche]].",
    "Ich wollte in Ruhe lernen und habe ein leeres Café gesucht, aber heute war [[keins|keines]] frei."
   ],
   "perGap": true
  },
  {
   "id": "ga52-u1b",
   "type": "fill",
   "title": "Im Alltag: Possessivpronomen",
   "instr": "Ergänze das Possessivpronomen (meiner, deins, ihre …) in der richtigen Form.",
   "source": {
    "chapter": 52,
    "exercise": "1b"
   },
   "items": [
    "Ist das dein Rucksack, Lukas? – Nein, [[meiner]] ist blau. Frag mal Selin, vielleicht ist es [[ihrer]].",
    "Meine Wohnung ist ziemlich laut. Wie ist [[deine]] denn? Du wohnst doch jetzt direkt am Park.",
    "Entschuldigung, gehört dieses Handy Ihnen? – Nein, [[meins|meines]] steckt in der Jackentasche. Vielleicht ist es [[seins|seines]], der Herr dort hat eben telefoniert.",
    "Sind das eure Fahrräder im Hof? – Ja, das sind [[unsere|unsre]].",
    "Ich habe meinen Schirm im Zug vergessen. Darf ich mit [[deinem]] zum Bus gehen? Du musst doch auch dorthin.",
    "Gehört die bunte Tasse Ihnen, Frau Okafor? – Ja, das ist eine von [[meinen]]."
   ],
   "perGap": true
  },
  {
   "id": "ga52-u2",
   "type": "fill",
   "title": "Egal welcher: Pronomen mit irgend-",
   "instr": "Ergänze ein Pronomen mit irgend- in der richtigen Form.",
   "source": {
    "chapter": 52,
    "exercise": "2"
   },
   "items": [
    "Wir brauchen morgen einen Laptop für die Präsentation. – Keine Sorge, [[irgendeiner|irgendwer|irgendjemand]] bringt bestimmt einen mit.",
    "Welchen Film wollen wir heute Abend sehen? – Mir egal, such einfach [[irgendeinen]] aus.",
    "Diese Hose ist zu kurz, die nächste zu weit … – Keine Panik, [[irgendeine]] wird schon passen.",
    "Die Kellertür klemmt. – Probier es mal mit [[irgendeinem]] von diesen Werkzeugen.",
    "Wir haben kein Brot mehr. – Dann kauf doch [[irgendeins|irgendeines|irgendwelches]] beim Bäcker an der Ecke.",
    "Für das Picknick fehlen noch Servietten. – Ich habe bestimmt noch [[irgendwelche]] im Schrank."
   ],
   "perGap": true
  },
  {
   "id": "ga52-u3",
   "type": "fill",
   "title": "Wenn man gute Nachbarn hat …",
   "instr": "Ergänze man, einen oder einem.",
   "source": {
    "chapter": 52,
    "exercise": "3"
   },
   "items": [
    "Wenn man gute Nachbarn hat, … grüßt [[einen]] jeder im Treppenhaus.",
    "… leiht [[einem]] jemand eine Bohrmaschine.",
    "… fühlt [[man]] sich im Haus sicher.",
    "… gießt [[einem]] jemand im Urlaub die Blumen.",
    "… lädt [[einen]] im Sommer jemand zum Grillen ein.",
    "… bringen die Leute [[einem]] auch mal ein Stück Kuchen vorbei.",
    "… holt [[einen]] jemand vom Bahnhof ab, wenn der Bus ausfällt.",
    "… vermisst [[einen]] jemand, wenn man lange weg war.",
    "… erzählt [[einem]] jemand den neuesten Klatsch aus der Straße.",
    "… klingelt [[man]] einfach nebenan, und jemand hilft [[einem]]."
   ],
   "perGap": true
  },
  {
   "id": "ga52-u4",
   "type": "fill",
   "title": "Schlaflos um zwei Uhr nachts",
   "instr": "Ergänze man, einen oder einem.",
   "source": {
    "chapter": 52,
    "exercise": "4"
   },
   "items": [
    "Kennst du das? Es ist zwei Uhr nachts, und [[man]] liegt hellwach im Bett.",
    "Tausend Gedanken gehen [[einem]] durch den Kopf.",
    "Wenn [[man]] dann auf die Uhr schaut, macht [[einen]] das noch nervöser.",
    "Ärztinnen raten, das Handy wegzulegen, denn sein helles Licht hält [[einen]] wach.",
    "Manchmal hilft es auch, wenn [[man]] kurz aufsteht und ein paar Seiten liest.",
    "Ein Glas warme Milch kann [[einem]] ebenfalls guttun.",
    "Und wenn die Sorgen [[einen]] nicht loslassen, schreibt [[man]] sie am besten auf einen Zettel.",
    "Dann muss [[man]] nicht mehr an alles denken, und der Kopf gibt [[einem]] endlich Ruhe.",
    "Passiert das öfter, sollte [[man]] mit der Hausärztin darüber sprechen.",
    "Am nächsten Tag können gute Freunde [[einem]] zuhören."
   ],
   "perGap": true
  },
  {
   "id": "ga52-u5",
   "type": "fill",
   "title": "Das passende Pronomen",
   "instr": "Ergänze ein Pronomen mit ein-, welch- oder kein- in der richtigen Form.",
   "source": {
    "chapter": 52,
    "exercise": "5"
   },
   "items": [
    "Sie lästert gern über Touristinnen, dabei ist sie gerade selbst [[eine]].",
    "Manche Eltern schimpfen über Handysüchtige und sind doch selbst [[welche]].",
    "In unserem Chor hilft [[einer]] dem anderen, und [[keiner]] wird allein gelassen.",
    "Tee oder Kaffee? – Danke, [[keins|keines]] von beidem, ich trinke nur Wasser.",
    "Nach der langen Wanderung hatte [[keiner]] von uns noch Lust zum Tanzen.",
    "Der Zucker ist alle. Holst du bitte [[welchen]] aus dem Keller?",
    "Hast du noch Fragen zum Vertrag? – Nein, ich habe [[keine]] mehr.",
    "Jedes Kind sollte ein Los bekommen. – Aber ich habe noch [[keins|keines]] bekommen!"
   ],
   "perGap": true
  },
  {
   "id": "ga52-u6",
   "type": "choice",
   "title": "Einer aus der Gruppe: die richtige Form",
   "instr": "Wähle die richtige Form. Achte auf das Genus des Nomens im Genitiv Plural und auf den Kasus.",
   "source": {
    "chapter": 52,
    "exercise": "6"
   },
   "items": [
    "Die Hochzeit meiner Schwester war ((eines|eine)) der lustigsten Feste der letzten Jahre.",
    "((Eine|Eines)) unserer Nachbarinnen arbeitet als Pilotin.",
    "((Einer|Ein)) meiner Kollegen feiert heute seinen sechzigsten Geburtstag.",
    "((Eines|Einer)) der größten Probleme in unserer Straße ist der Lärm.",
    "So etwas hätte ich von ((einer|einem)) wie ihr nie gedacht.",
    "Vor dem Finale hat der Verein ((einen|eines)) seiner besten Spieler verloren.",
    "Sie wohnt in ((einem|einer)) der ältesten Häuser der Stadt."
   ],
   "perGap": true
  },
  {
   "id": "ga52-uwritten22",
   "type": "type",
   "title": "Klar, ich habe eins: das Nomen ersetzen",
   "instr": "Antworte mit dem passenden Pronomen (einen, eine, eins, welche, welchen …).",
   "source": {
    "chapter": 52,
    "training": 21
   },
   "items": [
    {
     "q": "Hast du einen Korkenzieher?",
     "pre": "Moment, ich glaube, ich habe noch ",
     "end": ".",
     "ok": [
      "einen"
     ]
    },
    {
     "q": "Hast du eine Schere?",
     "pre": "Moment, ich glaube, ich habe noch ",
     "end": ".",
     "ok": [
      "eine"
     ]
    },
    {
     "q": "Hast du ein Feuerzeug?",
     "pre": "Moment, ich glaube, ich habe noch ",
     "end": ".",
     "ok": [
      "eins",
      "eines"
     ]
    },
    {
     "q": "Hast du Briefmarken?",
     "pre": "Moment, ich glaube, ich habe noch ",
     "end": ".",
     "ok": [
      "welche"
     ]
    },
    {
     "q": "Hast du Kleingeld?",
     "pre": "Moment, ich glaube, ich habe noch ",
     "end": ".",
     "ok": [
      "welches"
     ]
    },
    {
     "q": "Hast du einen Stadtplan?",
     "pre": "Moment, ich glaube, ich habe noch ",
     "end": ".",
     "ok": [
      "einen"
     ]
    },
    {
     "q": "Hast du Sonnencreme?",
     "pre": "Moment, ich glaube, ich habe noch ",
     "end": ".",
     "ok": [
      "welche"
     ]
    },
    {
     "q": "Hast du ein Ladekabel?",
     "pre": "Moment, ich glaube, ich habe noch ",
     "end": ".",
     "ok": [
      "eins",
      "eines"
     ]
    },
    {
     "q": "Hast du Kopfschmerztabletten?",
     "pre": "Moment, ich glaube, ich habe noch ",
     "end": ".",
     "ok": [
      "welche"
     ]
    },
    {
     "q": "Hast du Zucker?",
     "pre": "Moment, ich glaube, ich habe noch ",
     "end": ".",
     "ok": [
      "welchen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprechen: Ja, ich habe eins",
  "intro": "Lies die Frage und antworte laut mit dem passenden Pronomen. Kontrolliere dann die Lösung.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du ein Taschenmesser?"
     ],
     [
      "e",
      "",
      "ein-"
     ]
    ],
    "say": "Ja, ich habe {e:eins} dabei."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du einen Kamm?"
     ],
     [
      "e",
      "",
      "ein-"
     ]
    ],
    "say": "Ja, ich habe {e:einen} dabei."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du eine Taschenlampe?"
     ],
     [
      "e",
      "",
      "ein-"
     ]
    ],
    "say": "Ja, ich habe {e:eine} dabei."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du Kaugummis?"
     ],
     [
      "e",
      "",
      "welch-"
     ]
    ],
    "say": "Ja, ich habe {e:welche} dabei."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du Wasser?"
     ],
     [
      "e",
      "",
      "welch-"
     ]
    ],
    "say": "Ja, ich habe {e:welches} dabei."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du Kleber?"
     ],
     [
      "e",
      "",
      "welch-"
     ]
    ],
    "say": "Ja, ich habe {e:welchen} dabei."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du einen Ausweis?"
     ],
     [
      "e",
      "",
      "kein-"
     ]
    ],
    "say": "Nein, ich habe {e:keinen} dabei."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du ein Notizbuch?"
     ],
     [
      "e",
      "",
      "kein-"
     ]
    ],
    "say": "Nein, ich habe {e:keins} dabei."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist das dein Schlüssel?"
     ],
     [
      "e",
      "",
      "mein-"
     ]
    ],
    "say": "Ja, das ist {e:meiner}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist das Jonas' Handy?"
     ],
     [
      "e",
      "",
      "sein-"
     ]
    ],
    "say": "Ja, das ist {e:seins}."
   },
   {
    "cue": [
     [
      "x",
      "user",
      "man"
     ],
     [
      "d",
      "",
      "helfen"
     ],
     [
      "x",
      "",
      "die Nachbarn"
     ]
    ],
    "say": "Die Nachbarn helfen {d:einem}."
   },
   {
    "cue": [
     [
      "x",
      "user",
      "man"
     ],
     [
      "a",
      "",
      "einladen"
     ],
     [
      "x",
      "",
      "die Kollegen"
     ]
    ],
    "say": "Die Kollegen laden {a:einen} ein."
   }
  ]
 },
 "source": {
  "chapter": 52,
  "partners": []
 },
 "exercisePaging": true
});
