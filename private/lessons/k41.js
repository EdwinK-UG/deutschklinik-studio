/* Kapitel 41 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 41,
 "level": "A2",
 "group": "Adjektive und Vergleiche",
 "title": "Adjektivendungen in allen drei Fällen",
 "kicker": "mit einem kleinen Hund · am ersten Mai",
 "intro": "Vor einem Nomen braucht das Adjektiv eine Endung – im Nominativ, im Akkusativ und im Dativ. Das Gute: Im Dativ ist es fast immer <b>-en</b>. Und ein Datum mit <b>am</b> ist auch Dativ: am erst<b>en</b> Mai.",
 "hero": "Mein Geburtstag ist {e:am dritten} März.",
 "lemmas": {
  "dritten": "dritte",
  "ersten": "erste",
  "kleinen": "klein",
  "kleine": "klein",
  "kleiner": "klein",
  "kleines": "klein",
  "nächsten": "nächste",
  "letzten": "letzte",
  "jungen": "jung",
  "alten": "alt"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Das Signal: ein typischer Buchstabe",
   "min": "14rem",
   "items": [
    {
     "t": "Signal am Artikel",
     "k": "d",
     "icon": "flag",
     "p": "Hat der Artikel schon sein Signal (de<b>r</b>, de<b>m</b>, eine<b>m</b> …), braucht das Adjektiv nur <b>-e</b> oder <b>-en</b>.",
     "ex": "de{e:m} klein{e:en} Hund · di{e:e} klein{e:e} Katze"
    },
    {
     "t": "Signal am Adjektiv",
     "k": "ac",
     "icon": "flag-triangle-right",
     "p": "Hat der Artikel kein Signal (ein, kein, mein ohne Endung) oder gibt es keinen Artikel, trägt das Adjektiv das Signal.",
     "ex": "ein klein{e:er} Hund · ein klein{e:es} Pferd · klein{e:e} Tiere"
    },
    {
     "t": "Nie doppelt",
     "k": "ok",
     "icon": "check",
     "p": "Das Signal steht <b>einmal</b>: am Artikel <b>oder</b> am Adjektiv. Nie an beiden.",
     "ex": "de{e:r} klein{e:e} Hund – ein klein{e:er} Hund"
    }
   ],
   "foot": "Die Signale kennst du von den Artikeln: <b>r</b> = maskulin Nominativ, <b>n</b> = maskulin Akkusativ, <b>s</b> = neutral, <b>e</b> = feminin und Plural, <b>m</b> = maskulin/neutral Dativ, <b>r</b> = feminin Dativ, <b>n</b> = Plural Dativ."
  },
  {
   "type": "grid",
   "title": "Nur der Artikel: das Signal",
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
     "de{e:r} Hund",
     "da{e:s} Pferd",
     "di{e:e} Katze",
     "di{e:e} Tiere"
    ],
    [
     "Akkusativ",
     "de{e:n} Hund",
     "da{e:s} Pferd",
     "di{e:e} Katze",
     "di{e:e} Tiere"
    ],
    [
     "Dativ",
     "de{e:m} Hund",
     "de{e:m} Pferd",
     "de{e:r} Katze",
     "de{e:n} Tiere{e:n}"
    ]
   ],
   "foot": "Im Dativ Plural bekommt auch das Nomen ein <b>-n</b>: den Tiere<b>n</b>, den Hunde<b>n</b>. Kein -n bei Nomen auf -n oder -s: mit den Katzen, mit den Autos."
  },
  {
   "type": "grid",
   "title": "Nach der, das, die",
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
     "der klein{e:e} Hund",
     "das klein{e:e} Pferd",
     "die klein{e:e} Katze",
     "die klein{e:en} Tiere"
    ],
    [
     "Akkusativ",
     "den klein{e:en} Hund",
     "das klein{e:e} Pferd",
     "die klein{e:e} Katze",
     "die klein{e:en} Tiere"
    ],
    [
     "Dativ",
     "dem klein{e:en} Hund",
     "dem klein{e:en} Pferd",
     "der klein{e:en} Katze",
     "den klein{e:en} Tieren"
    ]
   ],
   "foot": "Der Artikel trägt immer das Signal. Darum hat das Adjektiv nur <b>-e</b> (Nominativ Singular, Akkusativ neutral und feminin) oder <b>-en</b> (alles andere)."
  },
  {
   "type": "grid",
   "title": "Nach ein, eine – und ohne Artikel im Plural",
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
     "ein klein{e:er} Hund",
     "ein klein{e:es} Pferd",
     "eine klein{e:e} Katze",
     "– klein{e:e} Tiere"
    ],
    [
     "Akkusativ",
     "einen klein{e:en} Hund",
     "ein klein{e:es} Pferd",
     "eine klein{e:e} Katze",
     "– klein{e:e} Tiere"
    ],
    [
     "Dativ",
     "einem klein{e:en} Hund",
     "einem klein{e:en} Pferd",
     "einer klein{e:en} Katze",
     "– klein{e:en} Tieren"
    ]
   ],
   "foot": "<b>ein</b> hat im Nominativ maskulin und im Nominativ/Akkusativ neutral kein Signal – dann holt sich das Adjektiv das Signal: -<b>er</b> (wie de<b>r</b>), -<b>es</b> (wie da<b>s</b>). Im Plural gibt es keinen Artikel ein: Das Adjektiv bekommt das Signal -<b>e</b>, im Dativ -<b>en</b>."
  },
  {
   "type": "grid",
   "title": "Nach kein, mein, dein, Ihr …",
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
     "kein klein{e:er} Hund",
     "mein klein{e:es} Pferd",
     "keine klein{e:e} Katze",
     "keine klein{e:en} Tiere"
    ],
    [
     "Akkusativ",
     "keinen klein{e:en} Hund",
     "mein klein{e:es} Pferd",
     "keine klein{e:e} Katze",
     "meine klein{e:en} Tiere"
    ],
    [
     "Dativ",
     "keinem klein{e:en} Hund",
     "meinem klein{e:en} Pferd",
     "keiner klein{e:en} Katze",
     "keinen klein{e:en} Tieren"
    ]
   ],
   "foot": "Im Singular wie bei <b>ein</b>. Im Plural hat <b>keine/meine</b> das Signal -e, deshalb hat das Adjektiv -en."
  },
  {
   "type": "cards",
   "title": "Drei Regeln für die Endung",
   "min": "14rem",
   "items": [
    {
     "t": "1 · Ein Signal pro Nomen",
     "k": "n",
     "icon": "flag",
     "p": "Ein typischer Buchstabe zeigt Genus und Fall. Er steht am Artikel oder am Adjektiv.",
     "ex": "ein frisch{e:er} Kaffee – de{e:r} frisch{e:e} Kaffee"
    },
    {
     "t": "2 · Das extra -n",
     "k": "d",
     "icon": "plus",
     "p": "Im <b>Akkusativ maskulin</b> und <b>immer im Dativ</b> bekommt das Adjektiv ein extra -n: Die Endung ist <b>-en</b>.",
     "ex": "Ich trinke ein{e:en} frisch{e:en} Kaffee. · mit ein{e:er} warm{e:en} Suppe"
    },
    {
     "t": "3 · Plural: -en oder -e",
     "k": "ac",
     "icon": "users",
     "p": "Steht vor dem Adjektiv ein Artikel (die, keine, meine …), endet es auf <b>-en</b>. Ohne Artikel trägt das Adjektiv selbst das Signal <b>-e</b> (Dativ: -en).",
     "ex": "die neu{e:en} Schuhe · neu{e:e} Schuhe · mit neu{e:en} Schuhen"
    }
   ]
  },
  {
   "type": "merk",
   "text": "Tipp zum Sprechen: Hörst du am Artikel ein {e:-n} oder ein {e:-m} (den, dem, einen, einem, keinen, meinem …), dann bekommt das Adjektiv automatisch ein {e:-n}."
  },
  {
   "type": "note",
   "title": "Possessivartikel wie kein",
   "text": "mein, dein, sein, ihr, unser, euer, Ihr haben dieselben Endungen wie kein: bei kein{e:er} alt{e:en} Freundin – bei mein{e:er} alt{e:en} Freundin – bei Ihr{e:er} alt{e:en} Freundin."
  },
  {
   "type": "cards",
   "title": "Mehrere Adjektive hintereinander",
   "min": "14rem",
   "items": [
    {
     "t": "Alle gleich",
     "k": "d",
     "icon": "copy",
     "p": "Stehen zwei oder drei Adjektive vor dem Nomen, haben alle dieselbe Endung. Im Dativ regnet es also -n!",
     "ex": "Ich fahre mit meinem alt{e:en} rot{e:en} schnell{e:en} Rad."
    },
    {
     "t": "Auch mit Signal",
     "k": "ac",
     "icon": "list",
     "p": "Trägt das Adjektiv das Signal, tragen es alle Adjektive.",
     "ex": "Das ist ein groß{e:er}, stark{e:er}, freundlich{e:er} Hund."
    }
   ]
  },
  {
   "type": "cards",
   "title": "Wann gibt es keine Endung?",
   "min": "14rem",
   "items": [
    {
     "t": "Nach dem Verb",
     "k": "f",
     "icon": "circle-slash",
     "p": "Steht das Adjektiv nach <b>sein, werden, bleiben</b> oder <b>finden</b>, hat es keine Endung.",
     "ex": "Der Hund ist klein. · Ich finde die Suppe lecker."
    },
    {
     "t": "sehr, ganz, so",
     "k": "f",
     "icon": "circle-slash",
     "p": "Wörter wie <b>sehr, ganz, so, zu</b> vor dem Adjektiv haben nie eine Endung. Nur das Adjektiv ändert sich.",
     "ex": "mit einem sehr klein{e:en} Hund · ein ganz neu{e:es} Rad"
    }
   ]
  },
  {
   "type": "grid",
   "title": "Datum und Zeit mit am: Dativ",
   "head": [
    "",
    "Beispiel",
    "Fall"
   ],
   "rows": [
    [
     "Welcher Tag ist heute?",
     "Heute ist der erst{e:e} Mai.",
     "Nominativ"
    ],
    [
     "Wann?",
     "{d:Am erst{e:en} Mai} habe ich frei.",
     "Dativ (am = an dem)"
    ],
    [
     "Wann?",
     "Wir treffen uns {d:am nächst{e:en} Montag}.",
     "Dativ"
    ],
    [
     "Wann?",
     "{d:Am letzt{e:en} Wochenende} war ich in Köln.",
     "Dativ"
    ],
    [
     "Wann?",
     "{d:Am übernächst{e:en} Freitag} hat Kato Geburtstag.",
     "Dativ"
    ],
    [
     "Wann?",
     "{d:Am vorletzt{e:en} Sonntag} hat es geregnet.",
     "Dativ"
    ]
   ],
   "foot": "Nach <b>am</b> (= an dem) steht immer <b>-en</b>: am zweit<b>en</b> Juli, am nächst<b>en</b> Dienstag. Ordinalzahlen: bis 19 mit <b>-t-</b> (zweite, vierte, zehnte), ab 20 mit <b>-st-</b> (zwanzigste, einunddreißigste). Besonders: erste, dritte, siebte, achte. Die ganze Liste findest du im Anhang „Ordinalzahlen“."
  },
  {
   "type": "note",
   "title": "Häufige Frage: Warum gibt es so viele Endungen?",
   "text": "Das Adjektiv hilft dem Artikel. Zeigt der Artikel schon Genus und Fall (der, dem, den …), reicht -e oder -en. Zeigt er es nicht (ein, kein, mein oder gar kein Artikel), übernimmt das Adjektiv das Signal: -er, -es, -e. So gibt es viele Formen, aber nur eine Idee. Die Grundlagen stehen in Kapitel 40, Adjektive ohne Artikel in Kapitel 84."
  }
 ],
 "examples": [
  "Ich wohne {d:mit einem kleinen Hund} zusammen.",
  "{d:Am ersten Mai} haben wir frei.",
  "Sie spricht {d:mit der neuen Kollegin}.",
  "{n:Ein großer, alter Baum} steht im Garten.",
  "Wir helfen {d:unseren netten Nachbarn}.",
  "Er kauft {a:einen warmen Mantel}.",
  "{d:Mit kleinen Kindern} ist das Restaurant laut.",
  "{d:Am nächsten Samstag} fahren wir {d:mit meinem alten Auto} ans Meer."
 ],
 "exercises": [
  {
   "id": "u2",
   "type": "choice",
   "title": "Das Signal finden",
   "instr": "Nominativ, Akkusativ oder Dativ? Wähle die richtige Form.",
   "source": {
    "chapter": 41,
    "exercise": "extra"
   },
   "items": [
    "Der ((neue|neuen|neuer)) Kollege kommt aus Ghana.",
    "Im Keller steht ein ((neuer|neue|neuen)) Kühlschrank.",
    "Wir haben einen ((neuen|neuer|neue)) Kühlschrank gekauft.",
    "Mein ((kleines|kleine|kleiner)) Zimmer ist leider dunkel.",
    "Wir suchen ein ((ruhiges|ruhige|ruhigen)) Hotel.",
    "Sie fährt mit einem ((alten|altem|alte)) Bus zur Arbeit.",
    "Er spricht mit der ((freundlichen|freundliche|freundlicher)) Ärztin.",
    "Ich wohne bei meiner ((großen|große|großer)) Schwester.",
    "Hier gibt es keine ((billigen|billige|billiger)) Wohnungen.",
    "Im Hof spielen ((kleine|kleinen|kleiner)) Kinder.",
    "Ich spreche gern mit ((fremden|fremde|fremdem)) Leuten.",
    "Mit unseren ((lauten|laute|lautem)) Nachbarn haben wir oft Streit."
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Wann ist das?",
   "instr": "Antworte mit am + Dativ. Schreib die Zahl als Wort.",
   "source": {
    "chapter": 41,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Wann beginnt dein Deutschkurs? (21. März)",
     "pre": "Er beginnt",
     "end": ".",
     "ok": [
      "am einundzwanzigsten März"
     ]
    },
    {
     "q": "Wann ist das Konzert? (7. Oktober)",
     "pre": "Es ist",
     "end": ".",
     "ok": [
      "am siebten Oktober",
      "am siebenten Oktober"
     ]
    },
    {
     "q": "Wann fliegst du nach Nairobi? (1. Februar)",
     "pre": "Ich fliege",
     "end": ".",
     "ok": [
      "am ersten Februar"
     ]
    },
    {
     "q": "Wann ziehst du um? (30. Juni)",
     "pre": "Ich ziehe",
     "end": " um.",
     "ok": [
      "am dreißigsten Juni"
     ]
    },
    {
     "q": "Wann hat Lena Geburtstag? (3. Dezember)",
     "pre": "Sie hat",
     "end": " Geburtstag.",
     "ok": [
      "am dritten Dezember"
     ]
    },
    {
     "q": "Wann spielen wir Fußball? (nächster Mittwoch)",
     "pre": "Wir spielen",
     "end": " Fußball.",
     "ok": [
      "am nächsten Mittwoch"
     ]
    },
    {
     "q": "Wann gehst du zum Zahnarzt? (übernächster Montag)",
     "pre": "Ich gehe",
     "end": " zum Zahnarzt.",
     "ok": [
      "am übernächsten Montag"
     ]
    },
    {
     "q": "Wann hast du Kato getroffen? (letzter Freitag)",
     "pre": "Ich habe Kato",
     "end": " getroffen.",
     "ok": [
      "am letzten Freitag"
     ]
    },
    {
     "q": "Wann wart ihr in Hamburg? (letztes Wochenende)",
     "pre": "Wir waren",
     "end": " in Hamburg.",
     "ok": [
      "am letzten Wochenende"
     ]
    },
    {
     "q": "Wann hast du die Fenster geputzt? (vorletzter Samstag)",
     "pre": "Ich habe die Fenster",
     "end": " geputzt.",
     "ok": [
      "am vorletzten Samstag"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "fill",
   "title": "Das Datum in drei Fällen",
   "instr": "Schreib die Ordinalzahl als Wort mit der richtigen Endung.",
   "source": {
    "chapter": 41,
    "exercise": "1"
   },
   "items": [
    "(1.) Heute ist der [[erste]] April.",
    "(1.) Am [[ersten]] April erzählt mein Bruder immer Witze.",
    "(15.) Ich brauche den [[fünfzehnten]] Mai frei.",
    "(3.) Der [[dritte]] Oktober ist in Deutschland ein Feiertag.",
    "(8.) Wir treffen uns am [[achten]] Juli.",
    "(2.) Unsere Wohnung ist im [[zweiten]] Stock.",
    "(20.) Für den [[zwanzigsten]] August habe ich schon Pläne.",
    "(31.) Bis zum [[einunddreißigsten]] Januar musst du die Miete zahlen.",
    "(7.) Das ist schon mein [[siebter|siebenter]] Umzug!",
    "(4.) Sie haben ein [[viertes]] Kind bekommen."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "fill",
   "title": "Opas Tiere",
   "instr": "Ergänze die Endungen im Dativ. Schreib nur die Endung.",
   "source": {
    "chapter": 41,
    "exercise": "2"
   },
   "items": [
    "Mein Opa lebt auf dem Land mit einem alt[[en]] Esel, einer laut[[en]] Gans, einem frech[[en]] Lamm und viel[[en]] bunt[[en]] Hühnern.",
    "Morgens geht er mit dem alt[[en]] Esel zum Bach. Mit der laut[[en]] Gans, dem frech[[en]] Lamm und den bunt[[en]] Hühnern bleibt er lieber im Hof."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Wer hilft beim Umzug?",
   "instr": "Ergänze die Endungen im Dativ. Schreib nur die Endung.",
   "source": {
    "chapter": 41,
    "exercise": "3"
   },
   "items": [
    "– Ich helfe mit einem stark[[en]] Freund. – Mit deinem groß[[en]] Freund aus dem Fitnessstudio?",
    "– Amara kommt mit einer jung[[en]] Kollegin. – Mit der lustig[[en]] Kollegin aus Kenia?",
    "– Jonas kommt mit neu[[en]] Mitbewohnern. – Mit den ruhig[[en]] Mitbewohnern aus dem dritten Stock?",
    "– Wir kommen mit einem klein[[en]] Baby. – Mit eurem süß[[en]] Baby? Wie schön!",
    "– Lena kommt mit einem ruhig[[en]] Mann. – Mit dem ruhig[[en]] Mann aus der Bäckerei?",
    "– Ich komme mit drei groß[[en]] Hunden. – Oh nein, mit den groß[[en]] Hunden passt du nicht in den Aufzug!"
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Einladung zur Gartenparty",
   "instr": "Nominativ, Akkusativ oder Dativ? Ergänze das Adjektiv mit passender Endung – oder ohne Endung, wenn keine nötig ist.",
   "source": {
    "chapter": 41,
    "exercise": "4"
   },
   "items": [
    "Liebe Amara, am (nächst) [[nächsten]] Freitag gebe ich eine (klein) [[kleine]] Gartenparty.",
    "Ich wohne jetzt in einer Wohnung mit einem (riesig) [[riesigen]] Garten! Ich lade alle meine (alt) [[alten]] Kolleginnen ein.",
    "Bring doch auch deinen (lustig) [[lustigen]] Cousin mit! Es gibt ein (vegetarisch) [[vegetarisches]] Buffet und einen (frisch) [[frischen]] Obstsalat.",
    "Ich feiere auch, denn ab dem (erst) [[ersten]] August habe ich eine (neu) [[neue]] Stelle bei einem sehr (bekannt) [[bekannten]] Verlag in Graz.",
    "Mein (neu) [[neuer]] Teamleiter ist sehr (freundlich) [[freundlich]], ich bekomme ein (eigen) [[eigenes]] Büro und ich habe eine (spannend) [[spannende]] Aufgabe. Bis Freitag um 18 Uhr in der Lindenstraße 5! Liebe Grüße, Wanjiru"
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Ein Märchen vom Meer",
   "instr": "Nominativ, Akkusativ oder Dativ? Ergänze das Adjektiv mit passender Endung – oder ohne Endung, wenn keine nötig ist.",
   "source": {
    "chapter": 41,
    "exercise": "5"
   },
   "items": [
    "Es war einmal ein sehr (alt) [[altes]] Ehepaar. Es wohnte in einem (klein) [[kleinen]] Haus am Meer, zusammen mit seiner (weiß) [[weißen]] Katze und seinem (treu) [[treuen]] Hund.",
    "Die zwei hatten nicht viel Geld, aber sie waren (zufrieden) [[zufrieden]].",
    "Eines Morgens fuhr der (alt) [[alte]] Mann mit dem Boot aufs Meer und fing einen sehr (groß) [[großen]], (bunt) [[bunten]] Fisch.",
    "Er brachte den (nass) [[nassen]] Fisch nach Hause. Draußen war es kalt und (windig) [[windig]].",
    "Da sprach der Fisch plötzlich mit der (müde) [[müden]] (alt) [[alten]] Frau: „Ich bin kein (normal) [[normaler]] Fisch! Ich bin ein (verzaubert) [[verzauberter]] Koch.“",
    "Die Frau fand den (frech) [[frechen]] Fisch sehr (lustig) [[lustig]].",
    "Am (erst) [[ersten]] Abend kochte er Suppe, am (zweit) [[zweiten]] Abend Reis und am (dritt) [[dritten]] Abend Gemüse.",
    "Am (viert) [[vierten]] Abend wollte die Frau das (warm) [[warme]] Essen nicht mehr. Sie wollte jetzt ein (groß) [[großes]], (hell) [[helles]], (modern) [[modernes]] Haus!",
    "Da war der Fisch plötzlich weg – und das Ehepaar war wieder (allein) [[allein]] in seinem (klein) [[kleinen]] Haus."
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Wer kommt mit wem?",
   "instr": "Antworte mit Ja und mit + Dativ.",
   "source": {
    "chapter": 41,
    "training": "Nominativ, Akkusativ und Dativ"
   },
   "items": [
    {
     "q": "Bringt Amara einen jungen Hund mit?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie kommt mit einem jungen Hund",
      "mit einem jungen Hund"
     ]
    },
    {
     "q": "Bringt Jonas eine gute Freundin mit?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "er kommt mit einer guten Freundin",
      "mit einer guten Freundin"
     ]
    },
    {
     "q": "Bringt Wanjiru ein neugieriges Kind mit?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie kommt mit einem neugierigen Kind",
      "mit einem neugierigen Kind"
     ]
    },
    {
     "q": "Bringt Kato lustige Cousins mit?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "er kommt mit lustigen Cousins",
      "mit lustigen Cousins"
     ]
    },
    {
     "q": "Bringt Lena ihre kleine Schwester mit?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie kommt mit ihrer kleinen Schwester",
      "mit ihrer kleinen Schwester"
     ]
    },
    {
     "q": "Bringt Ali neue Kollegen mit?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "er kommt mit neuen Kollegen",
      "mit neuen Kollegen"
     ]
    },
    {
     "q": "Bringt Sofia ihr neues Fahrrad mit?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie kommt mit ihrem neuen Fahrrad",
      "mit ihrem neuen Fahrrad"
     ]
    },
    {
     "q": "Bringt Tomás einen alten Freund mit?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "er kommt mit einem alten Freund",
      "mit einem alten Freund"
     ]
    },
    {
     "q": "Bringt Mira ihre zwei kleinen Brüder mit?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie kommt mit ihren zwei kleinen Brüdern",
      "mit ihren zwei kleinen Brüdern"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Mit wem kommst du?",
  "intro": "Sag, mit wem oder womit du kommst. Achte auf das -n im Dativ.",
  "altLabel": "Akkusativ",
  "items": [
   {
    "cue": [
     [
      "x",
      "dog",
      "ein junger Hund"
     ]
    ],
    "say": "Ich komme {d:mit einem jungen Hund}.",
    "alt": "Ich bringe {a:einen jungen Hund} mit."
   },
   {
    "cue": [
     [
      "x",
      "user-round",
      "eine gute Freundin"
     ]
    ],
    "say": "Ich komme {d:mit einer guten Freundin}.",
    "alt": "Ich bringe {a:eine gute Freundin} mit."
   },
   {
    "cue": [
     [
      "x",
      "baby",
      "ein kleines Kind"
     ]
    ],
    "say": "Ich komme {d:mit einem kleinen Kind}.",
    "alt": "Ich bringe {a:ein kleines Kind} mit."
   },
   {
    "cue": [
     [
      "x",
      "users",
      "neue Kollegen"
     ]
    ],
    "say": "Ich komme {d:mit neuen Kollegen}.",
    "alt": "Ich bringe {a:neue Kollegen} mit."
   },
   {
    "cue": [
     [
      "x",
      "bike",
      "mein altes Fahrrad"
     ]
    ],
    "say": "Ich komme {d:mit meinem alten Fahrrad}.",
    "alt": "Ich bringe {a:mein altes Fahrrad} mit."
   },
   {
    "cue": [
     [
      "x",
      "user-round",
      "meine große Schwester"
     ]
    ],
    "say": "Ich komme {d:mit meiner großen Schwester}.",
    "alt": "Ich bringe {a:meine große Schwester} mit."
   },
   {
    "cue": [
     [
      "x",
      "car",
      "ein schnelles Auto"
     ]
    ],
    "say": "Ich komme {d:mit einem schnellen Auto}.",
    "alt": "Ich bringe {a:ein schnelles Auto} mit."
   },
   {
    "cue": [
     [
      "x",
      "users",
      "meine zwei kleinen Brüder"
     ]
    ],
    "say": "Ich komme {d:mit meinen zwei kleinen Brüdern}.",
    "alt": "Ich bringe {a:meine zwei kleinen Brüder} mit."
   },
   {
    "cue": [
     [
      "x",
      "guitar",
      "eine alte Gitarre"
     ]
    ],
    "say": "Ich komme {d:mit einer alten Gitarre}.",
    "alt": "Ich bringe {a:eine alte Gitarre} mit."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "1. Mai"
     ]
    ],
    "say": "Ich komme {d:am ersten Mai}.",
    "alt": "Heute ist {n:der erste Mai}."
   }
  ]
 },
 "source": {
  "chapter": 41,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room() + K.table(240, 250, 240) +
    `<rect x="170" y="196" width="140" height="54" rx="8" fill="var(--die)"/><rect x="180" y="166" width="120" height="34" rx="8" fill="var(--card)"/><path d="M180 186q15 10 30 0t30 0t30 0t30 0" stroke="var(--die)" stroke-width="5" fill="none"/>
${[210, 240, 270].map(x => `<rect x="${x - 3}" y="140" width="6" height="28" rx="2" fill="var(--akk)"/><path d="M${x} 126q8 8 0 14q-8 -6 0 -14z" fill="var(--sun)"/>`).join('')}
<g transform="translate(406 154) rotate(6)"><rect x="-50" y="-58" width="100" height="116" rx="10" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><rect x="-50" y="-58" width="100" height="30" rx="10" fill="var(--der)"/><rect x="-50" y="-38" width="100" height="10" fill="var(--der)"/>
<text y="-36" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="800" fill="var(--card)">MÄRZ</text><text y="34" text-anchor="middle" font-family="Fraunces,serif" font-size="56" font-weight="700" fill="var(--ink)">3.</text></g>` +
    K.tag(240, 92, 'am dritten März', 'die'),
    'Ein Geburtstagskuchen mit drei Kerzen und ein Kalenderblatt: 3. März.') }));
