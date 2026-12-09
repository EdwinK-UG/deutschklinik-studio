/* Kapitel 55 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 144,
 "level": "B2",
 "group": "Adjektive",
 "title": "Adjektivendungen: Wer zeigt das Signal – Artikel oder Adjektiv?",
 "kicker": "der alte Tisch – ein alter Tisch",
 "intro": "Ein Adjektiv vor dem Nomen braucht eine Endung. Welche, hängt davon ab, ob der Artikel schon Genus, Zahl und Kasus zeigt. Hier findest du das ganze System, die Ausnahmen und viele Übungen.",
 "hero": "Auf einem alten Tisch steht eine helle Lampe neben bunten Kissen.",
 "scene": {
  "kind": "ending-signal",
  "bubble": "de*r* alte Tisch → ein alte*r* Tisch",
  "label": "Artikel und Adjektiv teilen sich das Signal",
  "alt": "der alte Tisch wird zu ein alter Tisch. Nur eines der beiden Wörter trägt das Signal."
 },
 "understand": [
  {
   "type": "cards",
   "title": "Ein Signal pro Nomengruppe",
   "items": [
    {
     "t": "Signal am Artikel",
     "s": "der, das, die, den, dem, des",
     "p": "Der bestimmte Artikel zeigt Genus, Zahl und Kasus deutlich. Das Adjektiv braucht dann nur eine kurze Endung: -e oder -en.",
     "ex": "{n:de{e:r} alt{e:e} Tisch} · {d:de{e:m} alt{e:en} Tisch}"
    },
    {
     "t": "Signal am Adjektiv",
     "s": "ein, kein, mein ohne Endung",
     "p": "Hat der Artikel kein Signal (ein Tisch, ein Fahrrad) oder fehlt er ganz, übernimmt das Adjektiv die Endung des bestimmten Artikels.",
     "ex": "{n:ein alt{e:er} Tisch} · {n:ein neu{e:es} Fahrrad} · {n:heiß{e:er} Tee}"
    },
    {
     "t": "Nie doppelt, nie leer",
     "s": "entweder – oder",
     "p": "Artikel und Adjektiv teilen sich die Arbeit: Nur einer von beiden zeigt das Signal. Zweimal dasselbe Signal oder gar keines ist falsch.",
     "ex": "falsch: ein alte Tisch · der alter Tisch"
    }
   ],
   "scene": {
    "kind": "ending-signal",
    "bubble": "de*r* alte Tisch → ein alte*r* Tisch",
    "label": "Das Signal wandert zum Adjektiv",
    "alt": "der alte Tisch wird zu ein alter Tisch. Das Signal wandert vom Artikel zum Adjektiv."
   }
  },
  {
   "type": "note",
   "title": "Das zusätzliche -n",
   "text": "Im Akkusativ maskulin, im ganzen Dativ, im ganzen Genitiv und im Plural nach einem Artikel endet das Adjektiv auf -en: {a:den alt{e:en} Tisch}, {d:mit dem neu{e:en} Fahrrad}, {d:unter einer hell{e:en} Lampe}, {n:die bunt{e:en} Kissen}, {n:keine bunt{e:en} Kissen}. Nur im Nominativ Singular und im Akkusativ neutral und feminin bleibt es bei -e, -er oder -es."
  },
  {
   "type": "grid",
   "title": "Nominativ",
   "head": [
    "Begleiter",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "der, das, die",
     "der alt{e:e} Tisch",
     "das neu{e:e} Fahrrad",
     "die hell{e:e} Lampe",
     "die bunt{e:en} Kissen"
    ],
    [
     "ein, eine",
     "ein alt{e:er} Tisch",
     "ein neu{e:es} Fahrrad",
     "eine hell{e:e} Lampe",
     "bunt{e:e} Kissen"
    ],
    [
     "kein, mein …",
     "kein alt{e:er} Tisch",
     "kein neu{e:es} Fahrrad",
     "keine hell{e:e} Lampe",
     "keine bunt{e:en} Kissen"
    ],
    [
     "ohne Artikel",
     "alt{e:er} Tisch",
     "neu{e:es} Fahrrad",
     "hell{e:e} Lampe",
     "bunt{e:e} Kissen"
    ]
   ],
   "scene": {
    "kind": "ending-signal",
    "bubble": "ein neu*es* Fahrrad",
    "label": "Nominativ",
    "alt": "ein neues Fahrrad. Nominativ."
   }
  },
  {
   "type": "grid",
   "title": "Akkusativ",
   "head": [
    "Begleiter",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "den, das, die",
     "den alt{e:en} Tisch",
     "das neu{e:e} Fahrrad",
     "die hell{e:e} Lampe",
     "die bunt{e:en} Kissen"
    ],
    [
     "einen, ein, eine",
     "einen alt{e:en} Tisch",
     "ein neu{e:es} Fahrrad",
     "eine hell{e:e} Lampe",
     "bunt{e:e} Kissen"
    ],
    [
     "keinen, kein, keine …",
     "keinen alt{e:en} Tisch",
     "kein neu{e:es} Fahrrad",
     "keine hell{e:e} Lampe",
     "keine bunt{e:en} Kissen"
    ],
    [
     "ohne Artikel",
     "alt{e:en} Tisch",
     "neu{e:es} Fahrrad",
     "hell{e:e} Lampe",
     "bunt{e:e} Kissen"
    ]
   ],
   "scene": {
    "kind": "ending-signal",
    "bubble": "Ich kaufe eine*n* alte*n* Tisch.",
    "label": "Akkusativ maskulin: -en",
    "alt": "Ich kaufe einen alten Tisch. Im Akkusativ maskulin endet das Adjektiv auf -en."
   }
  },
  {
   "type": "grid",
   "title": "Dativ",
   "head": [
    "Begleiter",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "dem, dem, der, den",
     "dem alt{e:en} Tisch",
     "dem neu{e:en} Fahrrad",
     "der hell{e:en} Lampe",
     "den bunt{e:en} Kissen"
    ],
    [
     "einem, einem, einer",
     "einem alt{e:en} Tisch",
     "einem neu{e:en} Fahrrad",
     "einer hell{e:en} Lampe",
     "bunt{e:en} Kissen"
    ],
    [
     "keinem, keiner, keinen …",
     "keinem alt{e:en} Tisch",
     "keinem neu{e:en} Fahrrad",
     "keiner hell{e:en} Lampe",
     "keinen bunt{e:en} Kissen"
    ],
    [
     "ohne Artikel",
     "alt{e:em} Tisch",
     "neu{e:em} Fahrrad",
     "hell{e:er} Lampe",
     "bunt{e:en} Kissen"
    ]
   ],
   "scene": {
    "kind": "ending-signal",
    "bubble": "auf de*m* neue*n* Fahrrad",
    "label": "Dativ: fast immer -en",
    "alt": "auf dem neuen Fahrrad. Im Dativ endet das Adjektiv nach einem Artikel immer auf -en."
   }
  },
  {
   "type": "grid",
   "title": "Genitiv",
   "head": [
    "Begleiter",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "des, des, der, der",
     "des alt{e:en} Tisches",
     "des neu{e:en} Fahrrads",
     "der hell{e:en} Lampe",
     "der bunt{e:en} Kissen"
    ],
    [
     "eines, eines, einer",
     "eines alt{e:en} Tisches",
     "eines neu{e:en} Fahrrads",
     "einer hell{e:en} Lampe",
     "bunt{e:er} Kissen"
    ],
    [
     "keines, keiner …",
     "keines alt{e:en} Tisches",
     "keines neu{e:en} Fahrrads",
     "keiner hell{e:en} Lampe",
     "keiner bunt{e:en} Kissen"
    ],
    [
     "ohne Artikel",
     "alt{e:en} Tisches ⚠",
     "neu{e:en} Fahrrads ⚠",
     "hell{e:er} Farbe",
     "bunt{e:er} Kissen"
    ]
   ],
   "foot": "⚠ Ausnahme: Steht vor einem maskulinen oder neutralen Nomen im Genitiv kein Artikel, bekommt das Adjektiv kein -es, sondern nur -en. Das Genitiv-s steht allein am Nomen: wegen starken Regens, trotz schlechten Wetters.",
   "scene": {
    "kind": "ending-signal",
    "bubble": "trotz schlecht*en* Wetter*s*",
    "label": "Genitiv ohne Artikel: -en",
    "alt": "trotz schlechten Wetters. Ohne Artikel im Genitiv bei maskulinen und neutralen Nomen endet das Adjektiv auf -en, das -s steht am Nomen."
   }
  },
  {
   "type": "cards",
   "title": "Weitere Regeln",
   "items": [
    {
     "t": "mein, dein, unser …",
     "s": "wie kein",
     "p": "Possessivartikel verhalten sich genau wie kein: gleiche Formen, gleiche Adjektivendungen.",
     "ex": "{n:mein alt{e:er} Tisch} · {d:mit unser{e:em} neu{e:en} Fahrrad}"
    },
    {
     "t": "mehrere Adjektive",
     "s": "gleiche Endung",
     "p": "Stehen zwei oder mehr Adjektive vor dem Nomen, haben alle dieselbe Endung.",
     "ex": "{n:ein klein{e:er}, rund{e:er} Tisch} · {d:bei kalt{e:em}, nass{e:em} Wetter}"
    },
    {
     "t": "Adjektiv nach dem Verb",
     "s": "keine Endung",
     "p": "Steht das Adjektiv hinter dem Nomen beim Verb (sein, werden, bleiben, wirken …) oder als Adverb, bekommt es keine Endung.",
     "ex": "Der Tisch ist {e:alt}. Die Lampen leuchten {e:hell}."
    },
    {
     "t": "viel und wenig",
     "s": "ohne Endung vor Unzählbarem",
     "p": "Vor Nomen ohne Plural bleiben viel und wenig meist ohne Endung. Vor zählbaren Nomen im Plural werden sie dekliniert.",
     "ex": "viel Mehl, wenig Geduld – aber: {n:viel{e:e} Gäste}, mit {d:wenig{e:en} Ausnahmen}"
    },
    {
     "t": "mehr",
     "s": "nie dekliniert",
     "p": "Der Komparativ mehr hat nie eine Endung.",
     "ex": "Sie hat viele Pflanzen, er hat noch {e:mehr} Pflanzen."
    },
    {
     "t": "Adjektive auf -el und -er",
     "s": "e fällt weg",
     "p": "Bei -el fällt das e vor der Endung weg, ebenso meist nach au und eu vor -er. hoch wird zu hoh-.",
     "ex": "dunkel → ein {e:dunkles} Zimmer · teuer → eine {e:teure} Uhr · hoch → ein {e:hoher} Turm"
    }
   ]
  },
  {
   "type": "note",
   "title": "Tipp zum Sprechen",
   "text": "Hörst du am Artikel ein -n oder -m (den, dem, einen, einem, keinen, meinem), dann endet das Adjektiv fast immer auf -n: mit eine{e:m} klein{e:en} Hund, für meine{e:n} alt{e:en} Onkel. Ausnahme: das Adjektiv ohne Artikel im Dativ (mit klein{e:em} Gepäck)."
  },
  {
   "type": "merk",
   "text": "Ein Signal pro Gruppe: {n:de{e:r} alt{e:e} Tisch} – {n:ein alt{e:er} Tisch}. Akkusativ maskulin, Dativ, Genitiv und Plural nach Artikel: {e:-en}."
  }
 ],
 "examples": [
  "Aus dem klein{e:en} Laden kommt ein freundlich{e:er} Verkäufer.",
  "Wir wohnen in einer ruhig{e:en} Straße mit alt{e:en} Bäumen.",
  "Bei schön{e:em} Wetter frühstücken wir auf dem Balkon.",
  "Trotz des stark{e:en} Windes fuhr die Fähre pünktlich.",
  "Mein neu{e:es} Handy ist {e:schnell}."
 ],
 "exercises": [
  {
   "id": "ga55-u1a",
   "type": "fill",
   "title": "Systematisch üben · Nominativ",
   "instr": "Ergänze die Endung des Adjektivs. Versuche es zuerst ohne die Tabelle.",
   "source": {
    "chapter": 55,
    "exercise": "1a"
   },
   "items": [
    "(m.) warm[[er]] Tee · ein warm[[er]] Tee · der warm[[e]] Pfefferminztee",
    "(n.) frisch[[es]] Brot · ein frisch[[es]] Brot · das frisch[[e]] Vollkornbrot",
    "(f.) kalt[[e]] Milch · eine kalt[[e]] Milch · die kalt[[e]] Hafermilch",
    "(Pl.) reif[[e]] Äpfel · die reif[[en]] Äpfel aus dem Garten",
    "(n. / m. / Pl.) kein frisch[[es]] Obst · unser alt[[er]] Kühlschrank · keine sauber[[en]] Tassen"
   ],
   "perGap": true
  },
  {
   "id": "ga55-u1b",
   "type": "fill",
   "title": "Systematisch üben · Akkusativ",
   "instr": "Ergänze die Endung des Adjektivs. Versuche es zuerst ohne die Tabelle.",
   "source": {
    "chapter": 55,
    "exercise": "1b"
   },
   "items": [
    "(m.) ohne stark[[en]] Kaffee · für einen stark[[en]] Kaffee · für den stark[[en]] Espresso",
    "(n.) für gesund[[es]] Essen · für ein gesund[[es]] Frühstück · für das gesund[[e]] Mittagessen",
    "(f.) ohne frisch[[e]] Luft · für eine frisch[[e]] Brise · ohne die frisch[[e]] Bergluft",
    "(Pl.) für bunt[[e]] Blumen · für die bunt[[en]] Tulpen",
    "(m. / f. / Pl.) ohne meinen neu[[en]] Schirm · für keine teur[[e]] Reise · für unsere klein[[en]] Kinder"
   ],
   "perGap": true
  },
  {
   "id": "ga55-u1c",
   "type": "fill",
   "title": "Systematisch üben · Dativ",
   "instr": "Ergänze die Endung des Adjektivs. Versuche es zuerst ohne die Tabelle.",
   "source": {
    "chapter": 55,
    "exercise": "1c"
   },
   "items": [
    "(m.) mit heiß[[em]] Tee · mit meinem alt[[en]] Lehrer · mit dem alt[[en]] Lehrer meines Bruders",
    "(n.) bei schön[[em]] Licht · zu keinem teur[[en]] Restaurant · in dem klein[[en]] Restaurant",
    "(f.) bei laut[[er]] Musik · mit meiner jung[[en]] Nachbarin · zu der jung[[en]] Ärztin",
    "(Pl.) von freundlich[[en]] Nachbarn · von den freundlich[[en]] Nachbarn",
    "(m. / m. / Pl.) aus frisch[[em]] Teig · nach einem lang[[en]] Tag · mit vielen klein[[en]] Fehlern"
   ],
   "perGap": true
  },
  {
   "id": "ga55-u1d",
   "type": "fill",
   "title": "Systematisch üben · Genitiv",
   "instr": "Ergänze die Endung des Adjektivs. Versuche es zuerst ohne die Tabelle.",
   "source": {
    "chapter": 55,
    "exercise": "1d"
   },
   "items": [
    "(m.) wegen stark[[en]] Regens · wegen eines stark[[en]] Sturms · wegen des stark[[en]] Sturms an der Küste",
    "(n.) trotz schlecht[[en]] Wetters · trotz eines schlecht[[en]] Ergebnisses · trotz des schlecht[[en]] Ergebnisses",
    "(f.) wegen hoh[[er]] Nachfrage · wegen einer hoh[[en]] Nachfrage · wegen der hoh[[en]] Nachfrage",
    "(Pl.) trotz zahlreich[[er]] Warnungen · trotz der zahlreich[[en]] Warnungen",
    "(m. / f. / Pl.) während meines kurz[[en]] Urlaubs · innerhalb kurz[[er]] Zeit · statt teur[[er]] Geschenke"
   ],
   "perGap": true
  },
  {
   "id": "ga55-u2",
   "type": "fill",
   "title": "Die neue Stadtbibliothek",
   "instr": "Setze das Adjektiv aus der Klammer in der richtigen Form ein. Manchmal bekommt es keine Endung.",
   "source": {
    "chapter": 55,
    "exercise": "2"
   },
   "items": [
    "(regnerisch) Trotz des [[regnerischen]] Wetters kamen am Samstag Hunderte Besucherinnen und Besucher.",
    "(neu) Alle wollten die [[neue]] Stadtbibliothek sehen.",
    "(hell, modern) Das Gebäude ist [[hell]] und [[modern]].",
    "(groß) Im Erdgeschoss liegt ein [[großer]] Lesesaal.",
    "(bequem) Dort stehen [[bequeme]] Sessel am Fenster.",
    "(gemütlich) In einer [[gemütlichen]] Ecke gibt es Kaffee und Tee.",
    "(jung) Für [[junge]] Leserinnen und Leser gibt es eine eigene Etage.",
    "(bunt) An den Wänden der Kinderetage hängen Bilder in [[bunten]] Farben.",
    "(bekannt) Die Eröffnungsrede hielt die [[bekannte]] Autorin Wanjiru Kamau.",
    "(lang) Sie erinnerte an den [[langen]] Weg bis zur Eröffnung.",
    "(erst, alt) Die [[ersten]] Pläne für den Neubau sind nämlich schon zehn Jahre [[alt]].",
    "(knapp) Wegen [[knappen]] Geldes wurde der Bau mehrmals verschoben.",
    "(städtisch) Am Ende half eine [[städtische]] Stiftung bei der Finanzierung.",
    "(digital) Besonders beliebt ist das [[digitale]] Angebot.",
    "(kostenlos) Mitglieder haben Zugang zu [[kostenlosen]] E-Books.",
    "(viel) Trotz der [[vielen]] Bildschirme bleibt das gedruckte Buch im Mittelpunkt.",
    "(wenig) Wer nur [[wenig]] Zeit hat, gibt Bücher einfach am Automaten zurück.",
    "(spannend) Am Abend las Kamau aus ihrem [[spannenden]] Roman.",
    "(begeistert) Das Publikum war [[begeistert]].",
    "(nächst) Die [[nächste]] Lesung findet im Mai statt.",
    "(neuest) Auf der Website stehen Informationen zu den [[neuesten]] Veranstaltungen.",
    "(gut, ruhig) Bei [[gutem]] Wetter kann man auch auf der [[ruhigen]] Dachterrasse lesen.",
    "(mehr, öffentlich) Die Stadt plant für das nächste Jahr [[mehr]] [[öffentliche]] Lesungen.",
    "(komfortabel) Wer lange bleiben möchte, findet einen [[komfortablen]] Arbeitsplatz mit Blick auf den Fluss."
   ],
   "perGap": true
  },
  {
   "id": "ga55-u3",
   "type": "fill",
   "title": "Die Schwammstadt",
   "instr": "Setze das Adjektiv aus der Klammer in der richtigen Form ein. Manchmal bekommt es keine Endung.",
   "source": {
    "chapter": 55,
    "exercise": "3"
   },
   "items": [
    "(alt) Das [[alte]] Leitbild der Stadtplanung hieß: Regenwasser muss möglichst schnell weg.",
    "(unterirdisch) Man leitete es durch [[unterirdische]] Kanäle in die Flüsse.",
    "(heftig) Doch bei [[heftigem]] Starkregen laufen die Kanäle heute oft über.",
    "(viel) In [[vielen]] Städten stehen dann Keller und Straßen unter Wasser.",
    "(neu) Ein [[neues]] Leitbild soll das ändern: die Schwammstadt.",
    "(durchlässig) Eine Schwammstadt hat [[durchlässige]] Böden, die Wasser aufnehmen.",
    "(wenig) In ihr findet man [[wenig]] Beton und Asphalt, dafür viel Grün.",
    "(trocken) In [[trockenen]] Sommerwochen gibt sie das gespeicherte Wasser wieder ab.",
    "(heiß) Das kühlt die Luft auch an [[heißen]] Tagen.",
    "(angenehm) Selbst im Hochsommer bleibt es in den Straßen [[angenehm]].",
    "(begrünt) Ein wichtiges Element sind [[begrünte]] Dächer.",
    "(dicht, grün) Auf einem [[dichten]], [[grünen]] Dach versickert ein großer Teil des Regens.",
    "(eigen) Viele Hausbesitzer legen auf dem [[eigenen]] Grundstück kleine Teiche an.",
    "(gelegen) Das Wasser fließt dann nicht sofort in den nahe [[gelegenen]] Bach, sondern versickert langsam.",
    "(reich) Nicht nur Städte in [[reichen]] Ländern setzen auf diese Idee.",
    "(grundlegend) Auch Metropolen in Asien haben [[grundlegende]] Veränderungen geplant.",
    "(chinesisch) Die [[chinesische]] Regierung förderte schon vor Jahren Pilotprojekte in rund dreißig Städten.",
    "(überschwemmt) Dort hatten [[überschwemmte]] Straßen immer wieder große Schäden angerichtet.",
    "(öffentlich) Auf [[öffentlichen]] Plätzen entstanden Mulden, in denen sich der Regen sammeln kann.",
    "(klug, städtisch) Ein [[kluges]] [[städtisches]] Wassersystem braucht allerdings Zeit.",
    "(kurz) In [[kurzer]] Zeit lässt sich eine ganze Stadt nicht umbauen.",
    "(dringendst) Zu den [[dringendsten]] Aufgaben gehört es, alte Parkplätze zu entsiegeln.",
    "(hoch) Das verursacht zunächst [[hohe]] Kosten.",
    "(teuer) Aber ein [[teurer]] Umbau ist günstiger als die Schäden nach einer Flut.",
    "(nachhaltig) Ziel ist eine [[nachhaltige]] Stadt, die sich an das Klima anpasst.",
    "(attraktiv) Wenn eine Stadt [[attraktive]] Grünflächen bietet, …",
    "(versiegelt) … wenn der Anteil [[versiegelter]] Flächen sinkt …",
    "(sauber) … und wenn die Flüsse [[sauber]] bleiben, …",
    "(sicher, gesund) … dann wohnt man dort nicht nur [[sicher]], sondern auch [[gesund]].",
    "(mehr) Und vielleicht sieht man in Zukunft [[mehr]] Frösche als Autos auf den Straßen."
   ],
   "perGap": true
  },
  {
   "id": "ga55-utraining23",
   "type": "type",
   "title": "Gar nicht! Das Gegenteil mit Adjektiv",
   "instr": "Widersprich mit dem Adjektiv in Klammern. Schreibe Adjektiv und Nomen.",
   "source": {
    "chapter": 55,
    "training": 22
   },
   "items": [
    {
     "q": "Die Jacke ist aber eng. (weit)",
     "pre": "Eng? Das ist doch eine ",
     "end": ".",
     "ok": [
      "weite Jacke"
     ]
    },
    {
     "q": "Der Koffer ist aber schwer. (leicht)",
     "pre": "Schwer? Das ist doch ein ",
     "end": ".",
     "ok": [
      "leichter Koffer"
     ]
    },
    {
     "q": "Das Zimmer ist aber laut. (ruhig)",
     "pre": "Laut? Das ist doch ein ",
     "end": ".",
     "ok": [
      "ruhiges Zimmer"
     ]
    },
    {
     "q": "Die Stühle sind aber unbequem. (bequem)",
     "pre": "Unbequem? Das sind doch ",
     "end": ".",
     "ok": [
      "bequeme Stühle"
     ]
    },
    {
     "q": "Der Kaffee ist aber kalt. (heiß)",
     "pre": "Kalt? Das ist doch ein ",
     "end": ".",
     "ok": [
      "heißer Kaffee"
     ]
    },
    {
     "q": "Das Messer ist aber stumpf. (scharf)",
     "pre": "Stumpf? Das ist doch ein ",
     "end": ".",
     "ok": [
      "scharfes Messer"
     ]
    },
    {
     "q": "Die Straße ist aber schmal. (breit)",
     "pre": "Schmal? Das ist doch eine ",
     "end": ".",
     "ok": [
      "breite Straße"
     ]
    },
    {
     "q": "Die Schuhe sind aber teuer. (billig)",
     "pre": "Teuer? Das sind doch ",
     "end": ".",
     "ok": [
      "billige Schuhe"
     ]
    },
    {
     "q": "Der Weg ist aber kurz. (lang)",
     "pre": "Kurz? Das ist doch ein ",
     "end": ".",
     "ok": [
      "langer Weg"
     ]
    },
    {
     "q": "Das ist aber wenig Wasser. (viel)",
     "pre": "Wenig? Das ist doch ",
     "end": ".",
     "ok": [
      "viel Wasser"
     ]
    },
    {
     "q": "Der Pullover ist aber hell. (dunkel)",
     "pre": "Hell? Das ist doch ein ",
     "end": ".",
     "ok": [
      "dunkler Pullover"
     ]
    }
   ]
  },
  {
   "id": "ga55-utraining24",
   "type": "type",
   "title": "Am wievielten? Ordinalzahlen als Adjektive",
   "instr": "Antworte mit der Ordinalzahl in Buchstaben und dem Nomen.",
   "source": {
    "chapter": 55,
    "training": 23
   },
   "items": [
    {
     "q": "Der zwölfte Mai ist ein Freitag. Hast du da Zeit?",
     "pre": "Ja, am ",
     "end": " habe ich Zeit.",
     "ok": [
      "zwölften Mai"
     ]
    },
    {
     "q": "Der erste Juni ist ein Brückentag. Hat da die Post geöffnet?",
     "pre": "Ja, am ",
     "end": " hat die Post geöffnet.",
     "ok": [
      "ersten Juni"
     ]
    },
    {
     "q": "Der dritte Oktober ist ein Montag. Hast du da frei?",
     "pre": "Ja, am ",
     "end": " habe ich frei.",
     "ok": [
      "dritten Oktober"
     ]
    },
    {
     "q": "In der zehnten Kalenderwoche sind Ferien. Fahrt ihr da weg?",
     "pre": "Ja, in der ",
     "end": " fahren wir weg.",
     "ok": [
      "zehnten Kalenderwoche"
     ]
    },
    {
     "q": "Der zwanzigste Juli ist ein Sonntag. Kommst du da zum Grillen?",
     "pre": "Ja, am ",
     "end": " komme ich zum Grillen.",
     "ok": [
      "zwanzigsten Juli"
     ]
    },
    {
     "q": "Der siebte März ist dein Geburtstag, oder?",
     "pre": "Ja, am ",
     "end": " habe ich Geburtstag.",
     "ok": [
      "siebten März",
      "siebenten März"
     ]
    },
    {
     "q": "Das zweite Konzert ist am Samstag. Gehst du hin?",
     "pre": "Ja, zum ",
     "end": " gehe ich hin.",
     "ok": [
      "zweiten Konzert"
     ]
    },
    {
     "q": "Der letzte Bus fährt um Mitternacht. Nimmst du den?",
     "pre": "Ja, mit dem ",
     "end": " fahre ich nach Hause.",
     "ok": [
      "letzten Bus"
     ]
    },
    {
     "q": "Die dritte Etage ist renoviert. Wohnst du dort?",
     "pre": "Ja, in der ",
     "end": " wohne ich.",
     "ok": [
      "dritten Etage"
     ]
    },
    {
     "q": "Der einunddreißigste Dezember ist Silvester. Feierst du?",
     "pre": "Ja, am ",
     "end": " feiere ich mit Freunden.",
     "ok": [
      "einunddreißigsten Dezember"
     ]
    }
   ]
  },
  {
   "id": "ga55-utraining25",
   "type": "type",
   "title": "Mit einem neuen Rad: Dativ nach Präpositionen",
   "instr": "Antworte mit ein- oder ohne Artikel und dem Adjektiv aus der Frage.",
   "source": {
    "chapter": 55,
    "training": 24
   },
   "items": [
    {
     "q": "Bist du mit dem Rad unterwegs? Ist es neu?",
     "pre": "Ja, ich bin mit einem ",
     "end": " unterwegs.",
     "ok": [
      "neuen Rad"
     ]
    },
    {
     "q": "Wohnst du bei der Tante? Ist sie nett?",
     "pre": "Ja, ich wohne bei einer ",
     "end": ".",
     "ok": [
      "netten Tante"
     ]
    },
    {
     "q": "Arbeitest du mit Studenten? Sind sie motiviert?",
     "pre": "Ja, ich arbeite mit ",
     "end": ".",
     "ok": [
      "motivierten Studenten"
     ]
    },
    {
     "q": "Gehst du zu dem Zahnarzt? Ist er gut?",
     "pre": "Ja, ich gehe zu einem ",
     "end": ".",
     "ok": [
      "guten Zahnarzt"
     ]
    },
    {
     "q": "Kommst du aus dem Kurs? War er anstrengend?",
     "pre": "Ja, ich komme aus einem ",
     "end": ".",
     "ok": [
      "anstrengenden Kurs"
     ]
    },
    {
     "q": "Lernst du seit einem Jahr Deutsch? Ist es ein ganzes Jahr?",
     "pre": "Ja, ich lerne seit einem ",
     "end": " Deutsch.",
     "ok": [
      "ganzen Jahr"
     ]
    },
    {
     "q": "Spielst du mit dem Ball? Ist er rot?",
     "pre": "Ja, ich spiele mit einem ",
     "end": ".",
     "ok": [
      "roten Ball"
     ]
    },
    {
     "q": "Schläfst du in dem Zelt? Ist es groß?",
     "pre": "Ja, ich schlafe in einem ",
     "end": ".",
     "ok": [
      "großen Zelt"
     ]
    },
    {
     "q": "Telefonierst du mit der Kundin? Ist sie wichtig?",
     "pre": "Ja, ich telefoniere mit einer ",
     "end": ".",
     "ok": [
      "wichtigen Kundin"
     ]
    },
    {
     "q": "Reist du mit dem Koffer? Ist er teuer?",
     "pre": "Ja, ich reise mit einem ",
     "end": ".",
     "ok": [
      "teuren Koffer",
      "teueren Koffer"
     ]
    }
   ]
  },
  {
   "id": "ga55-utraining26",
   "type": "type",
   "title": "Wegen des dichten Nebels: Genitiv mit Adjektiv",
   "instr": "Antworte mit wegen und dem Genitiv: Artikelwort, Adjektiv und Nomen.",
   "source": {
    "chapter": 55,
    "training": 25
   },
   "items": [
    {
     "q": "Der Zug war verspätet. Bist du deshalb zu spät gekommen?",
     "pre": "Ja, wegen ",
     "end": " bin ich zu spät gekommen.",
     "ok": [
      "des verspäteten Zuges",
      "des verspäteten Zugs"
     ]
    },
    {
     "q": "Die Hitze war extrem. Habt ihr deshalb nicht trainiert?",
     "pre": "Ja, wegen ",
     "end": " haben wir nicht trainiert.",
     "ok": [
      "der extremen Hitze"
     ]
    },
    {
     "q": "Der Lärm war ständig da. Bist du deshalb umgezogen?",
     "pre": "Ja, wegen ",
     "end": " bin ich umgezogen.",
     "ok": [
      "des ständigen Lärms",
      "des ständigen Lärmes"
     ]
    },
    {
     "q": "Das Fieber war hoch. Bist du deshalb zu Hause geblieben?",
     "pre": "Ja, wegen ",
     "end": " bin ich zu Hause geblieben.",
     "ok": [
      "des hohen Fiebers"
     ]
    },
    {
     "q": "Die Prüfung war schwierig. Hast du deshalb so viel gelernt?",
     "pre": "Ja, wegen ",
     "end": " habe ich so viel gelernt.",
     "ok": [
      "der schwierigen Prüfung"
     ]
    },
    {
     "q": "Die Kosten waren hoch. Habt ihr deshalb auf die Reise verzichtet?",
     "pre": "Ja, wegen ",
     "end": " haben wir auf die Reise verzichtet.",
     "ok": [
      "der hohen Kosten"
     ]
    },
    {
     "q": "Der Nebel war dicht. Ist der Flug deshalb ausgefallen?",
     "pre": "Ja, wegen ",
     "end": " ist der Flug ausgefallen.",
     "ok": [
      "des dichten Nebels"
     ]
    },
    {
     "q": "Das Angebot war günstig. Hast du deshalb sofort gebucht?",
     "pre": "Ja, wegen ",
     "end": " habe ich sofort gebucht.",
     "ok": [
      "des günstigen Angebots",
      "des günstigen Angebotes"
     ]
    },
    {
     "q": "Viele Mitarbeiter waren krank. Wurde das Treffen deshalb verschoben?",
     "pre": "Ja, wegen ",
     "end": " wurde das Treffen verschoben.",
     "ok": [
      "der vielen kranken Mitarbeiter",
      "vieler kranker Mitarbeiter"
     ]
    },
    {
     "q": "Die Straße war glatt. Seid ihr deshalb langsam gefahren?",
     "pre": "Ja, wegen ",
     "end": " sind wir langsam gefahren.",
     "ok": [
      "der glatten Straße"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprechen: Adjektivendungen im Dialog",
  "intro": "Lies die Frage, antworte laut und achte auf die Endung. Kontrolliere dann die Lösung.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Tasche ist aber klein."
     ],
     [
      "e",
      "",
      "groß"
     ]
    ],
    "say": "Klein? Das ist doch eine {e:große} Tasche."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Der Tee ist aber bitter."
     ],
     [
      "e",
      "",
      "süß"
     ]
    ],
    "say": "Bitter? Das ist doch ein {e:süßer} Tee."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das Bett ist aber hart."
     ],
     [
      "e",
      "",
      "weich"
     ]
    ],
    "say": "Hart? Das ist doch ein {e:weiches} Bett."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Nachbarn sind aber laut."
     ],
     [
      "e",
      "",
      "leise"
     ]
    ],
    "say": "Laut? Das sind doch {e:leise} Nachbarn."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Der Film ist aber traurig."
     ],
     [
      "e",
      "",
      "lustig"
     ]
    ],
    "say": "Traurig? Das ist doch ein {e:lustiger} Film."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das Auto ist aber alt."
     ],
     [
      "e",
      "",
      "neu"
     ]
    ],
    "say": "Alt? Das ist doch ein {e:neues} Auto."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Antwort ist aber falsch."
     ],
     [
      "e",
      "",
      "richtig"
     ]
    ],
    "say": "Falsch? Das ist doch eine {e:richtige} Antwort."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist aber viel Arbeit."
     ],
     [
      "e",
      "",
      "wenig"
     ]
    ],
    "say": "Viel? Das ist doch {e:wenig} Arbeit."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Hose ist aber dunkel."
     ],
     [
      "e",
      "",
      "hell"
     ]
    ],
    "say": "Dunkel? Das ist doch eine {e:helle} Hose."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Der vierte April ist ein Montag. Hast du da Zeit?"
     ],
     [
      "d",
      "",
      "am …"
     ]
    ],
    "say": "Ja, am {e:vierten} April habe ich Zeit."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Der zweite Mai ist ein Brückentag. Hast du da frei?"
     ],
     [
      "d",
      "",
      "am …"
     ]
    ],
    "say": "Ja, am {e:zweiten} Mai habe ich frei."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Der neunte Juni ist ein Samstag. Kommst du?"
     ],
     [
      "d",
      "",
      "am …"
     ]
    ],
    "say": "Ja, am {e:neunten} Juni komme ich."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "In der fünften Woche sind Ferien. Fahrt ihr weg?"
     ],
     [
      "d",
      "",
      "am …"
     ]
    ],
    "say": "Ja, in der {e:fünften} Woche fahren wir weg."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Der achte August ist dein Hochzeitstag, oder?"
     ],
     [
      "d",
      "",
      "am …"
     ]
    ],
    "say": "Ja, am {e:achten} August ist mein Hochzeitstag."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Der fünfzehnte September ist ein Sonntag. Gehst du wandern?"
     ],
     [
      "d",
      "",
      "am …"
     ]
    ],
    "say": "Ja, am {e:fünfzehnten} September gehe ich wandern."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Der erste Advent ist ein Sonntag. Backst du da Plätzchen?"
     ],
     [
      "d",
      "",
      "am …"
     ]
    ],
    "say": "Ja, am {e:ersten} Advent backe ich Plätzchen."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Der dreißigste November ist der letzte Tag. Gibst du dann ab?"
     ],
     [
      "d",
      "",
      "am …"
     ]
    ],
    "say": "Ja, am {e:dreißigsten} November gebe ich ab."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Sitzt du im Bus? Ist er voll?"
     ],
     [
      "d",
      "",
      "Präposition + Dativ"
     ]
    ],
    "say": "Ja, ich sitze in einem {d:vollen} Bus."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wohnst du in der Wohnung? Ist sie klein?"
     ],
     [
      "d",
      "",
      "Präposition + Dativ"
     ]
    ],
    "say": "Ja, ich wohne in einer {d:kleinen} Wohnung."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Arbeitest du mit Kolleginnen? Sind sie freundlich?"
     ],
     [
      "d",
      "",
      "Präposition + Dativ"
     ]
    ],
    "say": "Ja, ich arbeite mit {d:freundlichen} Kolleginnen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Gehst du zu dem Arzt? Ist er erfahren?"
     ],
     [
      "d",
      "",
      "Präposition + Dativ"
     ]
    ],
    "say": "Ja, ich gehe zu einem {d:erfahrenen} Arzt."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kommst du aus dem Meeting? War es lang?"
     ],
     [
      "d",
      "",
      "Präposition + Dativ"
     ]
    ],
    "say": "Ja, ich komme aus einem {d:langen} Meeting."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Schreibst du mit dem Stift? Ist er grün?"
     ],
     [
      "d",
      "",
      "Präposition + Dativ"
     ]
    ],
    "say": "Ja, ich schreibe mit einem {d:grünen} Stift."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Sitzt du auf dem Stuhl? Ist er wackelig?"
     ],
     [
      "d",
      "",
      "Präposition + Dativ"
     ]
    ],
    "say": "Ja, ich sitze auf einem {d:wackeligen} Stuhl."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kochst du mit dem Topf? Ist er schwer?"
     ],
     [
      "d",
      "",
      "Präposition + Dativ"
     ]
    ],
    "say": "Ja, ich koche mit einem {d:schweren} Topf."
   },
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "Das Gewitter war stark. Seid ihr deshalb drinnen geblieben?"
     ],
     [
      "e",
      "",
      "wegen + Genitiv"
     ]
    ],
    "say": "Ja, wegen des {e:starken} Gewitters sind wir drinnen geblieben."
   },
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "Der Verkehr war dicht. Kommst du deshalb später?"
     ],
     [
      "e",
      "",
      "wegen + Genitiv"
     ]
    ],
    "say": "Ja, wegen des {e:dichten} Verkehrs komme ich später."
   },
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "Die Miete war hoch. Seid ihr deshalb ausgezogen?"
     ],
     [
      "e",
      "",
      "wegen + Genitiv"
     ]
    ],
    "say": "Ja, wegen der {e:hohen} Miete sind wir ausgezogen."
   },
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "Der Termin war wichtig. Hast du deshalb abgesagt?"
     ],
     [
      "e",
      "",
      "wegen + Genitiv"
     ]
    ],
    "say": "Ja, wegen des {e:wichtigen} Termins habe ich abgesagt."
   },
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "Die Schmerzen waren stark. Bist du deshalb zum Arzt gegangen?"
     ],
     [
      "e",
      "",
      "wegen + Genitiv"
     ]
    ],
    "say": "Ja, wegen der {e:starken} Schmerzen bin ich zum Arzt gegangen."
   },
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "Das Wetter war kalt. Habt ihr deshalb Suppe gekocht?"
     ],
     [
      "e",
      "",
      "wegen + Genitiv"
     ]
    ],
    "say": "Ja, wegen des {e:kalten} Wetters haben wir Suppe gekocht."
   },
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "Die Nachricht war traurig. Hast du deshalb geweint?"
     ],
     [
      "e",
      "",
      "wegen + Genitiv"
     ]
    ],
    "say": "Ja, wegen der {e:traurigen} Nachricht habe ich geweint."
   },
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "Die Preise waren niedrig. Hast du deshalb so viel gekauft?"
     ],
     [
      "e",
      "",
      "wegen + Genitiv"
     ]
    ],
    "say": "Ja, wegen der {e:niedrigen} Preise habe ich so viel gekauft."
   }
  ]
 },
 "source": {
  "chapter": 55,
  "partners": []
 },
 "exercisePaging": true
});
