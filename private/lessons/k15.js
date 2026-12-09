/* Kapitel 15 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 15,
 "level": "A1",
 "group": "Nomen und Artikel",
 "title": "Bestimmter und unbestimmter Artikel – oder gar keiner",
 "kicker": "Ein Hund? Der Hund!",
 "intro": "Etwas ist <b>neu</b> oder unbekannt? Dann sagst du <b>ein / eine</b>. Ist es schon <b>bekannt</b> oder klar, welches gemeint ist? Dann sagst du <b>der / das / die</b>. Manche Nomen stehen <b>ohne Artikel</b>: Dinge, die man nicht zählen kann, Berufe nach ich bin und der Plural von ein.",
 "hero": "Schau, da ist {e:ein} Hund! – {e:Der} Hund heißt Bello.",
 "lemmas": {
  "Hund": "Hund",
  "heißt": "heißen",
  "Möchtest": "mögen",
  "schmeckt": "schmecken",
  "habe": "haben",
  "bin": "sein",
  "kaufe": "kaufen",
  "Koffer": "Koffer",
  "Ticket": "Ticket",
  "Tasche": "Tasche",
  "Schlüssel": "Schlüssel",
  "liegt": "liegen",
  "suche": "suchen"
 },
 "understand": [
  {
   "type": "dialog",
   "title": "Neu oder schon bekannt?",
   "lines": [
    [
     "Kofi",
     "Möchtest du {e:einen} Keks? Ich habe heute gebacken."
    ],
    [
     "Lena",
     "Gern! … Mmh, {e:der} Keks schmeckt super!"
    ],
    [
     "Kofi",
     "Ich habe auch noch {e:eine} Torte im Kühlschrank."
    ],
    [
     "Lena",
     "Echt? Dann zeig mir mal {e:die} Torte!"
    ]
   ],
   "foot": "Zuerst ist der Keks neu: <b>einen</b> Keks. Danach wissen beide, welcher Keks gemeint ist: <b>der</b> Keks."
  },
  {
   "type": "cards",
   "title": "Welcher Artikel passt?",
   "min": "13rem",
   "items": [
    {
     "t": "ein / eine",
     "k": "n",
     "s": "unbestimmt (indefinit)",
     "p": "Etwas ist neu im Gespräch, unbekannt oder irgendeins von vielen.",
     "ex": "Da drüben ist {e:ein} Café."
    },
    {
     "t": "der / das / die",
     "k": "d",
     "s": "bestimmt (definit)",
     "p": "Etwas ist schon bekannt, schon genannt oder es gibt nur eins davon.",
     "ex": "{e:Das} Café hat heute zu. · {e:Die} Sonne scheint."
    },
    {
     "t": "kein Artikel",
     "k": "a",
     "s": "ohne Artikel",
     "p": "Dinge, die man nicht zählen kann · Beruf nach ich bin · Plural von ein / eine.",
     "ex": "Ich habe {e:Zeit}. · Ich bin {e:Koch}. · Ich kaufe {e:Äpfel}."
    }
   ]
  },
  {
   "type": "table",
   "title": "Die Formen im Überblick",
   "head": [
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "sets": {
    "der": [
     [
      "der Koffer",
      "das Ticket",
      "die Tasche",
      "die Schlüssel"
     ],
     [
      "den Koffer",
      "das Ticket",
      "die Tasche",
      "die Schlüssel"
     ],
     [
      "dem Koffer",
      "dem Ticket",
      "der Tasche",
      "den Schlüssel+n"
     ]
    ],
    "ein": [
     [
      "ein Koffer",
      "ein Ticket",
      "eine Tasche",
      "– Schlüssel"
     ],
     [
      "einen Koffer",
      "ein Ticket",
      "eine Tasche",
      "– Schlüssel"
     ],
     [
      "einem Koffer",
      "einem Ticket",
      "einer Tasche",
      "– Schlüssel+n"
     ]
    ]
   },
   "foot": "Wähle oben <b>der</b> oder <b>ein</b>. Im Akkusativ ändert sich nur maskulin: <b>der → den, ein → einen</b>. Im Dativ ändern sich alle Formen; im Plural bekommt das Nomen ein <b>-n</b>. Der Plural von ein hat <b>keinen Artikel</b> (–)."
  },
  {
   "type": "merk",
   "text": "Erst neu, dann bekannt: Da steht {e:ein} Fahrrad. {e:Das} Fahrrad ist ganz neu."
  },
  {
   "type": "cards",
   "title": "Ohne Artikel",
   "min": "13rem",
   "items": [
    {
     "t": "Nicht zählbar",
     "k": "a",
     "icon": "hourglass",
     "p": "Man kann nicht sagen: eine Zeit, zwei Zeiten. Darum kein Artikel.",
     "ex": "Ich habe {e:Zeit}. · Hast du {e:Hunger}? · Wir haben {e:Glück}.",
     "ws": [
      "Zeit",
      "Geld",
      "Durst",
      "Angst",
      "Lust",
      "Glück",
      "Milch",
      "Wasser"
     ]
    },
    {
     "t": "ich bin + Beruf",
     "k": "d",
     "icon": "briefcase",
     "p": "Nach ich bin, du bist, er ist … steht der Beruf ohne Artikel.",
     "ex": "Ich bin {e:Ingenieurin}. · Er ist {e:Busfahrer} von Beruf."
    },
    {
     "t": "Plural von ein",
     "k": "n",
     "icon": "layers",
     "p": "ein Apfel – zwei Äpfel: Im Plural gibt es keinen unbestimmten Artikel.",
     "ex": "Ich kaufe {e:Äpfel} und {e:Bananen}."
    }
   ]
  },
  {
   "type": "note",
   "title": "Aber mit Adjektiv",
   "text": "Kommt ein Adjektiv zum Beruf dazu, steht der Artikel wieder da: Sie ist Köchin. – Sie ist {e:eine} sehr gute Köchin."
  },
  {
   "type": "note",
   "title": "Konkret gemeint",
   "text": "Ein Nomen wie Geld oder Wasser bekommt den bestimmten Artikel, wenn eine bestimmte Menge gemeint ist: Ich habe kein Geld. – {e:Das} Geld liegt auf dem Tisch."
  }
 ],
 "examples": [
  "Schau, da ist {e:ein} Hund! – {e:Der} Hund heißt Bello.",
  "Ich suche {e:eine} Wohnung. {e:Die} Wohnung soll hell sein.",
  "Wir haben heute leider keine Zeit.",
  "Mein Bruder ist Krankenpfleger.",
  "Im Supermarkt kaufe ich Brot, Käse und Tomaten.",
  "Hast du {e:einen} Regenschirm? – Ja, {e:der} Schirm liegt im Auto.",
  "Möchtest du Tee oder Kaffee?",
  "{e:Die} Sonne scheint, und ich habe Lust auf ein Eis."
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "fill",
   "title": "Was ist das?",
   "instr": "Ergänze die zwei Sätze: Zuerst ist die Sache neu, dann ist sie bekannt. Im Plural ergänzt du das Verb.",
   "source": {
    "chapter": 15,
    "exercise": "1"
   },
   "items": [
    "(die Lampe · hell) Das ist [[eine]] Lampe. [[Die]] Lampe ist hell.",
    "(der Teppich · weich) Das ist [[ein]] Teppich. [[Der]] Teppich ist weich.",
    "(das Regal · praktisch) Das ist [[ein]] Regal. [[Das]] Regal ist praktisch.",
    "(der Spiegel · rund) Das ist [[ein]] Spiegel. [[Der]] Spiegel ist rund.",
    "(die Kissen, Plural · bunt) Das [[sind]] Kissen. [[Die]] Kissen sind bunt.",
    "(die Kerzen, Plural · rot) Das [[sind]] Kerzen. [[Die]] Kerzen sind rot.",
    "(das Sofa · bequem) Das ist [[ein]] Sofa. [[Das]] Sofa ist bequem.",
    "(die Uhr · alt) Das ist [[eine]] Uhr. [[Die]] Uhr ist alt."
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Brauchst du …?",
   "instr": "Ihr deckt den Tisch. Ergänze den unbestimmten Artikel im Akkusativ. Kein Artikel? Dann schreib –.",
   "source": {
    "chapter": 15,
    "exercise": "2"
   },
   "items": [
    "Brauchst du [[einen]] Löffel (der)?",
    "Brauchst du [[ein]] Messer (das)?",
    "Brauchst du [[eine]] Tasse (die)?",
    "Brauchst du [[–|-]] Servietten (Plural)?",
    "Brauchst du [[einen]] Teller (der)?",
    "Brauchst du [[einen]] Topf (der)?",
    "Brauchst du [[eine]] Schüssel (die)?",
    "Brauchst du [[ein]] Glas (das)?"
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "fill",
   "title": "Kennst du …?",
   "instr": "Ergänze den bestimmten Artikel im Akkusativ.",
   "source": {
    "chapter": 15,
    "exercise": "3"
   },
   "items": [
    "Kennst du [[den]] Film (der)?",
    "Kennst du [[die]] Serie (die)?",
    "Kennst du [[das]] Lied (das)?",
    "Kennst du [[die]] Bücher (Plural)?",
    "Kennst du [[den]] Roman (der)?",
    "Kennst du [[die]] Band (die)?"
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Bei Lea ist alles anders",
   "instr": "Tim hat nichts – Lea hat alles. Schreib den positiven Satz über Lea. Mit unbestimmtem Artikel oder ohne Artikel?",
   "source": {
    "chapter": 15,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Tim hat keinen Durst.",
     "pre": "",
     "end": ".",
     "ok": [
      "Lea hat Durst"
     ]
    },
    {
     "q": "Tim hat keine Lust.",
     "pre": "",
     "end": ".",
     "ok": [
      "Lea hat Lust"
     ]
    },
    {
     "q": "Tim hat keinen Hund.",
     "pre": "",
     "end": ".",
     "ok": [
      "Lea hat einen Hund"
     ]
    },
    {
     "q": "Tim mag keinen Käse.",
     "pre": "",
     "end": ".",
     "ok": [
      "Lea mag Käse"
     ]
    },
    {
     "q": "Tim hat keine Wohnung.",
     "pre": "",
     "end": ".",
     "ok": [
      "Lea hat eine Wohnung"
     ]
    },
    {
     "q": "Tim hat keine Angst.",
     "pre": "",
     "end": ".",
     "ok": [
      "Lea hat Angst"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Eine Hafenrundfahrt in Hamburg",
   "instr": "Die Stadtführerin zeigt Hamburg. Ergänze ein / einen / eine (neu) oder der / die / das (bekannt, mit Namen). Die Wörter im Kasten helfen dir beim Genus.",
   "source": {
    "chapter": 15,
    "exercise": "5"
   },
   "bank": [
    "der Hafen",
    "die Brücke",
    "das Konzerthaus",
    "das Viertel",
    "der Kirchturm"
   ],
   "items": [
    "Herzlich willkommen in Hamburg! Rechts sehen Sie [[einen]] Hafen – das ist [[der]] Hamburger Hafen.",
    "Dort hinten ist [[eine]] Brücke, das ist [[die]] Köhlbrandbrücke.",
    "Hier vorne steht [[ein]] Konzerthaus, das ist [[die]] Elbphilharmonie.",
    "Links sehen Sie [[ein]] Viertel mit alten Lagerhäusern, das ist [[die]] Speicherstadt.",
    "Und da oben ist [[ein]] Kirchturm, das ist [[der]] Turm von St. Michaelis."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "fill",
   "title": "Ein Märchen",
   "instr": "Ergänze den passenden Artikel: neu → ein / eine / einen / einem, bekannt → der / die / das.",
   "source": {
    "chapter": 15,
    "exercise": "6"
   },
   "items": [
    "Es war einmal [[ein]] Fischer. [[Der]] Fischer war sehr arm.",
    "Er hatte [[eine]] Frau und [[eine]] kleine Hütte am Meer.",
    "Eines Tages fing er [[einen]] goldenen Fisch. [[Der]] Fisch konnte sprechen!",
    "„Lass mich frei, dann hast du [[einen]] Wunsch frei.“",
    "Zu Hause erzählte er alles. [[Die]] Frau wünschte sich [[ein]] neues Haus.",
    "Am nächsten Morgen stand [[das]] Haus da – mit [[einem]] Garten.",
    "Aber [[die]] Frau war nicht zufrieden …"
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Im Kleidergeschäft",
   "instr": "Die Verkäuferin zeigt dir etwas. Jetzt ist es bekannt – sag: Der/Das/Die … ist schön! (Plural: sind)",
   "source": {
    "chapter": 15,
    "training": "Artikel: definit, indefinit, kein Artikel"
   },
   "items": [
    {
     "q": "Hier ist eine Mütze.",
     "pre": "Oh,",
     "end": "!",
     "ok": [
      "die Mütze ist schön"
     ]
    },
    {
     "q": "Hier ist ein Pullover.",
     "pre": "Oh,",
     "end": "!",
     "ok": [
      "der Pullover ist schön"
     ]
    },
    {
     "q": "Hier ist ein Hemd.",
     "pre": "Oh,",
     "end": "!",
     "ok": [
      "das Hemd ist schön"
     ]
    },
    {
     "q": "Hier ist ein Schal.",
     "pre": "Oh,",
     "end": "!",
     "ok": [
      "der Schal ist schön"
     ]
    },
    {
     "q": "Hier ist ein Kleid.",
     "pre": "Oh,",
     "end": "!",
     "ok": [
      "das Kleid ist schön"
     ]
    },
    {
     "q": "Hier ist eine Jacke.",
     "pre": "Oh,",
     "end": "!",
     "ok": [
      "die Jacke ist schön"
     ]
    },
    {
     "q": "Hier ist ein Gürtel.",
     "pre": "Oh,",
     "end": "!",
     "ok": [
      "der Gürtel ist schön"
     ]
    },
    {
     "q": "Hier sind Schuhe.",
     "pre": "Oh,",
     "end": "!",
     "ok": [
      "die Schuhe sind schön"
     ]
    },
    {
     "q": "Hier sind Handschuhe.",
     "pre": "Oh,",
     "end": "!",
     "ok": [
      "die Handschuhe sind schön"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Im Kleidergeschäft",
  "intro": "Die Verkäuferin zeigt dir etwas Neues (ein / eine). Jetzt ist es bekannt – antworte mit der / das / die.",
  "altLabel": "Verkäuferin",
  "items": [
   {
    "cue": [
     [
      "x",
      "shirt",
      "eine Mütze"
     ]
    ],
    "say": "Oh, {e:die} Mütze ist schön!",
    "alt": "Hier ist {e:eine} Mütze."
   },
   {
    "cue": [
     [
      "x",
      "shirt",
      "ein Pullover"
     ]
    ],
    "say": "Oh, {e:der} Pullover ist schön!",
    "alt": "Hier ist {e:ein} Pullover."
   },
   {
    "cue": [
     [
      "x",
      "shirt",
      "ein Hemd"
     ]
    ],
    "say": "Oh, {e:das} Hemd ist schön!",
    "alt": "Hier ist {e:ein} Hemd."
   },
   {
    "cue": [
     [
      "x",
      "shirt",
      "ein Schal"
     ]
    ],
    "say": "Oh, {e:der} Schal ist schön!",
    "alt": "Hier ist {e:ein} Schal."
   },
   {
    "cue": [
     [
      "x",
      "shirt",
      "ein Kleid"
     ]
    ],
    "say": "Oh, {e:das} Kleid ist schön!",
    "alt": "Hier ist {e:ein} Kleid."
   },
   {
    "cue": [
     [
      "x",
      "shirt",
      "eine Jacke"
     ]
    ],
    "say": "Oh, {e:die} Jacke ist schön!",
    "alt": "Hier ist {e:eine} Jacke."
   },
   {
    "cue": [
     [
      "x",
      "shirt",
      "ein Gürtel"
     ]
    ],
    "say": "Oh, {e:der} Gürtel ist schön!",
    "alt": "Hier ist {e:ein} Gürtel."
   },
   {
    "cue": [
     [
      "x",
      "footprints",
      "Schuhe (Plural)"
     ]
    ],
    "say": "Oh, {e:die} Schuhe sind schön!",
    "alt": "Hier sind Schuhe."
   },
   {
    "cue": [
     [
      "x",
      "hand",
      "Handschuhe (Plural)"
     ]
    ],
    "say": "Oh, {e:die} Handschuhe sind schön!",
    "alt": "Hier sind Handschuhe."
   }
  ]
 },
 "source": {
  "chapter": 15,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky() + K.shadow(140) + K.shadow(320, 46) + K.shadow(440) +
    K.person({ x: 140, shirt: 'var(--nom)', skin: 4, hair: 'curly', hc: 'var(--hair3)', armR: 'out', face: 'open' }) +
    K.dog(310, 328) +
    K.person({ x: 440, shirt: 'var(--das)', skin: 1, hair: 'bun', armL: 'chest' }) +
    K.bubble(140, 100, 'Schau, *ein* Hund!', { tail: 'c' }) + K.bubble(420, 120, '*Der* Hund heißt Bello.', { tail: 'r' }),
    'Ein Kind zeigt auf einen Hund: Schau, ein Hund! Die Besitzerin sagt: Der Hund heißt Bello.') }));
