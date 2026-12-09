/* Kapitel 71 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 471,
 "level": "C1",
 "group": "Nebensätze",
 "title": "Genitiv-Relativsätze ohne folgendes Nomen",
 "kicker": "die Geduld, deren es bedarf",
 "intro": "Im gehobenen Deutsch steht dessen oder deren auch ohne Nomen danach: nach Verben mit Genitivobjekt und nach Präpositionen mit Genitiv. Die Form derer hört man dort oft, als Relativpronomen ist im Standarddeutschen aber nur deren richtig.",
 "hero": "Die Sorgfalt, deren diese Arbeit bedarf, kann man nicht in einem Kurs lernen.",
 "scene": {
  "kind": "valency",
  "bubble": "die Sorgfalt, *deren* es bedarf",
  "label": "bedürfen verlangt ein Genitivobjekt.",
  "alt": "Das Verb bedürfen zeigt auf das Relativpronomen deren im Genitiv.",
  "verb": "bedürfen",
  "roles": [
   {
    "case": "G",
    "text": "deren"
   }
  ]
 },
 "understand": [
  {
   "type": "grid",
   "title": "Mit Nomen und ohne Nomen",
   "head": [
    "",
    "vor einem Nomen",
    "ohne Nomen danach"
   ],
   "rows": [
    [
     "maskulin",
     "dessen",
     "dessen"
    ],
    [
     "neutral",
     "dessen",
     "dessen"
    ],
    [
     "feminin",
     "deren",
     "deren (nicht: derer)"
    ],
    [
     "Plural",
     "deren",
     "deren (nicht: derer)"
    ]
   ],
   "hl": [
    2,
    3
   ],
   "foot": "Auch ohne Nomen danach heißt das Pronomen im Femininum und Plural deren. Die Form derer begegnet dir in dieser Position oft, im Standarddeutschen ist sie als Relativpronomen aber nicht korrekt. Vor einem Nomen ist derer in jedem Fall falsch: die Mieter, deren Verträge … Im Maskulinum und Neutrum bleibt es bei dessen."
  },
  {
   "type": "cards",
   "title": "Woher der Genitiv kommt",
   "items": [
    {
     "t": "Ein Verb mit Genitivobjekt",
     "k": "a",
     "icon": "gavel",
     "s": "bedürfen, gedenken, sich erinnern (gehoben), sich annehmen, sich bedienen, sich schämen, sich rühmen, entbehren",
     "p": "Dazu juristische Verben mit Akkusativ der Person und Genitiv der Sache: jemanden beschuldigen, bezichtigen, verdächtigen, anklagen, überführen.",
     "ex": "der Betrug, {e:dessen} man den Händler verdächtigt"
    },
    {
     "t": "Eine Präposition mit Genitiv",
     "k": "d",
     "icon": "link",
     "s": "innerhalb, außerhalb, anlässlich, aufgrund, infolge, während, wegen, trotz, statt, mithilfe, angesichts",
     "p": "Die Präposition steht vorn, das Pronomen direkt danach – ohne Nomen.",
     "ex": "die Frist, innerhalb {e:deren} du dich melden musst"
    }
   ]
  },
  {
   "type": "note",
   "title": "deren oder derer?",
   "text": "Ohne Nomen danach liest und hört man oft derer (die Hilfe, derer es bedarf). Als Relativpronomen ist im Standarddeutschen aber nur deren richtig – schreib deshalb immer deren. Richtig ist derer nur als Demonstrativpronomen vor einem Relativsatz: das Andenken derer, die geholfen haben. Und vergiss nicht: Auch ohne Nomen kommt der Relativsatz mit Kommas und Verb am Ende."
  },
  {
   "type": "note",
   "title": "Kurz wiederholt: dessen und deren vor einem Nomen",
   "text": "Vor einem Nomen gelten die Regeln aus der B2-Lektion: dessen für maskuline und neutrale Bezugswörter, deren für feminine und Plural; das Nomen folgt ohne Artikel, und ein Adjektiv trägt die Endung selbst (der Verlag, in dessen neu{e:em} Programm …)."
  },
  {
   "type": "merk",
   "text": "Ohne Nomen danach: Genitiv durch Verb oder Präposition – dessen (maskulin, neutral), deren (feminin, Plural). derer ist das Demonstrativpronomen, kein Relativpronomen."
  }
 ],
 "examples": [
  "Die Sorgfalt, {e:deren} diese Arbeit bedarf, lernt man nicht in einem Kurs.",
  "Der Diebstahl, {e:dessen} man den Kurier verdächtigte, war nie passiert.",
  "Die Feiertage, während {e:deren} die Bibliothek geschlossen bleibt, stehen auf der Website.",
  "Das Jubiläum, anlässlich {e:dessen} der Bürgermeister sprach, fiel auf einen Sonntag.",
  "Die Verstorbenen, {e:deren} wir heute gedenken, haben die Stadt nach dem Krieg wieder aufgebaut."
 ],
 "exercises": [
  {
   "id": "ga71-u5",
   "type": "fill",
   "title": "Präposition + Genitivpronomen",
   "instr": "Ergänze eine passende Präposition aus dem Kasten und das Relativpronomen im Genitiv.",
   "source": {
    "chapter": 71,
    "exercise": "5"
   },
   "bank": [
    "innerhalb",
    "außerhalb",
    "anlässlich",
    "aufgrund",
    "infolge",
    "während"
   ],
   "items": [
    "Die Probezeit, [[innerhalb|während]] [[deren]] man ohne lange Frist kündigen kann, dauert sechs Monate.",
    "Der Sturm, [[infolge|aufgrund]] [[dessen]] der Flughafen gesperrt wurde, zog in der Nacht weiter.",
    "Das Stadtfest, [[anlässlich]] [[dessen]] die Altstadt geschmückt wurde, lockte Tausende Besucher an.",
    "Die Sprechzeiten, [[außerhalb]] [[deren]] niemand ans Telefon geht, hängen an der Tür.",
    "Die neuen Zeugenaussagen, [[aufgrund|infolge]] [[deren]] der Fall neu aufgerollt wurde, kamen von zwei Nachbarn.",
    "Die Sitzung, [[während|innerhalb]] [[deren]] alle Handys ausgeschaltet bleiben mussten, dauerte vier Stunden."
   ],
   "perGap": true
  },
  {
   "id": "ga71-u6",
   "type": "type",
   "title": "Verben mit Genitiv",
   "instr": "Verbinde die Sätze. Der zweite Satz wird zum Relativsatz mit einem Genitivpronomen ohne Nomen. Setze ihn direkt hinter das Bezugswort und achte auf die Kommas.",
   "commas": true,
   "source": {
    "chapter": 71,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Die Unterschlagung hatte nie stattgefunden. Man beschuldigte die Kassiererin der Unterschlagung.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Unterschlagung, deren man die Kassiererin beschuldigte, hatte nie stattgefunden."
     ]
    },
    {
     "q": "Der Einbruch blieb ungeklärt. Man verdächtigte den Hausmeister des Einbruchs.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Einbruch, dessen man den Hausmeister verdächtigte, blieb ungeklärt."
     ]
    },
    {
     "q": "Die Geduld fehlte dem neuen Chef völlig. In diesem Beruf bedarf es der Geduld.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Geduld, deren es in diesem Beruf bedarf, fehlte dem neuen Chef völlig."
     ]
    },
    {
     "q": "Die Fälschung war sehr geschickt gemacht. Erst Jahre später überführte man den Kunsthändler der Fälschung.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Fälschung, deren man den Kunsthändler erst Jahre später überführte, war sehr geschickt gemacht.",
      "Die Fälschung, deren man erst Jahre später den Kunsthändler überführte, war sehr geschickt gemacht."
     ]
    },
    {
     "q": "Die Opfer des Hochwassers sind nicht vergessen. Jedes Jahr gedenkt man der Opfer mit einer Feier.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Opfer des Hochwassers, deren man jedes Jahr mit einer Feier gedenkt, sind nicht vergessen."
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprechtraining: Genitiv ohne Nomen",
  "intro": "Bilde aus Nomen und Verb einen Relativsatz mit dessen oder deren. Sprich laut und vergleiche dann.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "n",
      "box",
      "der Betrug"
     ],
     [
      "arr"
     ],
     [
      "e",
      "link",
      "man beschuldigt ihn"
     ]
    ],
    "say": "der Betrug, {e:dessen} man ihn beschuldigt"
   },
   {
    "cue": [
     [
      "n",
      "box",
      "die Hilfe"
     ],
     [
      "arr"
     ],
     [
      "e",
      "link",
      "es bedarf"
     ]
    ],
    "say": "die Hilfe, {e:deren} es bedarf"
   },
   {
    "cue": [
     [
      "n",
      "box",
      "die Toten"
     ],
     [
      "arr"
     ],
     [
      "e",
      "link",
      "man gedenkt"
     ]
    ],
    "say": "die Toten, {e:deren} man gedenkt"
   },
   {
    "cue": [
     [
      "n",
      "box",
      "das Verbrechen"
     ],
     [
      "arr"
     ],
     [
      "e",
      "link",
      "man überführt sie"
     ]
    ],
    "say": "das Verbrechen, {e:dessen} man sie überführt"
   },
   {
    "cue": [
     [
      "n",
      "box",
      "die Frist"
     ],
     [
      "arr"
     ],
     [
      "e",
      "link",
      "innerhalb"
     ]
    ],
    "say": "die Frist, innerhalb {e:deren} …"
   },
   {
    "cue": [
     [
      "n",
      "box",
      "der Anlass"
     ],
     [
      "arr"
     ],
     [
      "e",
      "link",
      "anlässlich"
     ]
    ],
    "say": "der Anlass, anlässlich {e:dessen} …"
   },
   {
    "cue": [
     [
      "n",
      "box",
      "die Umstände"
     ],
     [
      "arr"
     ],
     [
      "e",
      "link",
      "aufgrund"
     ]
    ],
    "say": "die Umstände, aufgrund {e:deren} …"
   }
  ]
 },
 "source": {
  "chapter": 71,
  "partners": []
 },
 "exercisePaging": true
});
