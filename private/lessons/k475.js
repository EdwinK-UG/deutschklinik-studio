/* Kapitel 75 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 475,
 "level": "C1",
 "group": "Wörter und Wortverbindungen",
 "title": "irgend- fehlerfrei: Richtung, Artikel und Pronomen",
 "kicker": "irgendwohin oder irgendwo?",
 "intro": "Bei irgend- passieren auch fortgeschrittenen Lernenden typische Fehler: Ort und Richtung, Artikel und Pronomen, Singular und Plural. Hier lernst du, sie sicher zu unterscheiden – und wann du irgend- im formellen Text lieber ersetzt.",
 "hero": "Wir wollen irgendwohin, wo uns niemand kennt, und dort irgendwo am See frühstücken.",
 "scene": {
  "kind": "question",
  "bubble": "Wir fahren *irgendwohin* und essen *irgendwo*.",
  "label": "Wohin? und Wo? brauchen verschiedene Formen.",
  "alt": "Zwei Personen, eine fragt mit einem großen Fragezeichen."
 },
 "understand": [
  {
   "type": "cards",
   "title": "Drei typische Fehlerquellen",
   "items": [
    {
     "t": "Ort oder Richtung",
     "k": "n",
     "icon": "map-pin",
     "s": "irgendwo · irgendwohin · irgendwoher",
     "p": "Frag wie bei wo/wohin/woher: fahren, gehen, legen → irgendwohin; sein, essen, wohnen, liegen → irgendwo.",
     "ex": "Wir fahren {e:irgendwohin} und essen {e:irgendwo}."
    },
    {
     "t": "Artikel oder Pronomen",
     "k": "a",
     "icon": "type",
     "s": "irgendein Ziel · irgendeinen, der …",
     "p": "Vor einem Nomen steht irgendein- wie ein Artikel (irgendein Ziel). Ohne Nomen braucht das Pronomen die volle Endung: Es gibt immer irgendeinen, der meckert. irgendetwas steht nie direkt vor einem Nomen.",
     "ex": "nicht: irgendetwas Ziel – sondern: {e:irgendein} Ziel"
    },
    {
     "t": "Singular oder Plural",
     "k": "d",
     "icon": "layers",
     "s": "irgendein → irgendwelche",
     "p": "Im Plural gibt es kein irgendein-, sondern irgendwelche, dekliniert wie welche: mit irgendwelchen Leuten.",
     "ex": "eine Liste mit {e:irgendwelchen} Orten"
    }
   ]
  },
  {
   "type": "grid",
   "title": "Pronomen ohne Nomen",
   "head": [
    "",
    "maskulin",
    "neutral",
    "feminin",
    "Plural",
    "Person allgemein"
   ],
   "rows": [
    [
     "Nominativ",
     "irgendeiner",
     "irgendeins",
     "irgendeine",
     "irgendwelche",
     "irgendwer / irgendjemand"
    ],
    [
     "Akkusativ",
     "irgendeinen",
     "irgendeins",
     "irgendeine",
     "irgendwelche",
     "irgendwen / irgendjemand(en)"
    ],
    [
     "Dativ",
     "irgendeinem",
     "irgendeinem",
     "irgendeiner",
     "irgendwelchen",
     "irgendwem / irgendjemand(em)"
    ]
   ],
   "foot": "Bei irgendjemand ist die Endung freiwillig, bei irgendwer und irgendeiner nicht."
  },
  {
   "type": "note",
   "title": "irgend- im formellen Text",
   "text": "irgend- klingt umgangssprachlich und kann abwertend wirken (irgendwelche Leute). In Berichten und Briefen ersetzt du es oft: jemand, ein beliebiger Termin, an einem unbekannten Ort, aus unbekannten Gründen. Gehoben ist dagegen das allein stehende irgend in festen Wendungen: wenn irgend möglich, so bald wie irgend möglich. Getrennt schreibt man auch irgend so ein: irgend so ein Typ."
  },
  {
   "type": "merk",
   "text": "Richtung → irgendwohin, Ort → irgendwo. Vor Nomen → irgendein-, ohne Nomen → irgendeiner/-einen/-wer, Plural → irgendwelche."
  }
 ],
 "examples": [
  "Wir fahren am Feiertag {e:irgendwohin}, wo uns niemand kennt.",
  "Es findet sich immer {e:irgendeiner}, der den Abwasch übernimmt.",
  "Sie hat mit {e:irgendwelchen} Ausreden abgesagt.",
  "Bitte antworten Sie, wenn {e:irgend} möglich, bis Freitag.",
  "Das Paket wurde an einen unbekannten Ort geschickt – nicht: irgendwohin."
 ],
 "exercises": [
  {
   "id": "ga75-u5",
   "type": "type",
   "title": "Die Klassenfahrt planen",
   "instr": "In jedem Satz ist genau ein irgend-Wort falsch. Schreibe den Satz richtig.",
   "source": {
    "chapter": 75,
    "exercise": "5"
   },
   "items": [
    {
     "q": "In den Ferien wollen wir irgendwo fahren, wo es warm ist.",
     "pre": "",
     "end": ".",
     "ok": [
      "In den Ferien wollen wir irgendwohin fahren, wo es warm ist."
     ]
    },
    {
     "q": "Es ist schwierig, irgendetwas Hotel zu finden, das bezahlbar ist.",
     "pre": "",
     "end": ".",
     "ok": [
      "Es ist schwierig, irgendein Hotel zu finden, das bezahlbar ist."
     ]
    },
    {
     "q": "Es gibt immer irgendein, der keine Lust hat.",
     "pre": "",
     "end": ".",
     "ok": [
      "Es gibt immer irgendeinen, der keine Lust hat.",
      "Es gibt immer irgendjemanden, der keine Lust hat.",
      "Es gibt immer irgendjemand, der keine Lust hat.",
      "Es gibt immer irgendwen, der keine Lust hat."
     ]
    },
    {
     "q": "Wir haben eine Liste mit irgendeine Unterkünften gemacht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben eine Liste mit irgendwelchen Unterkünften gemacht."
     ]
    },
    {
     "q": "Hoffentlich finden wir irgendwo, was allen gefällt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Hoffentlich finden wir irgendetwas, was allen gefällt.",
      "Hoffentlich finden wir irgendwas, was allen gefällt."
     ]
    },
    {
     "q": "Abends möchte ich irgendwohin draußen grillen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Abends möchte ich irgendwo draußen grillen."
     ]
    },
    {
     "q": "Zum Bahnhof fahren wir mit irgendwelche Bus, der billig ist.",
     "pre": "",
     "end": ".",
     "ok": [
      "Zum Bahnhof fahren wir mit irgendeinem Bus, der billig ist."
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprechtraining: Was ist hier falsch?",
  "intro": "Sag den Satz richtig. Der Hinweis hilft dir. Vergleiche dann.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir fahren irgendwo."
     ],
     [
      "e",
      "lightbulb",
      "Richtung"
     ]
    ],
    "say": "Wir fahren {e:irgendwohin}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Er wohnt irgendwohin in Polen."
     ],
     [
      "e",
      "lightbulb",
      "Ort"
     ]
    ],
    "say": "Er wohnt {e:irgendwo} in Polen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du irgendetwas Idee?"
     ],
     [
      "e",
      "lightbulb",
      "vor einem Nomen"
     ]
    ],
    "say": "Hast du {e:irgendeine} Idee?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich habe mit irgendein gesprochen."
     ],
     [
      "e",
      "lightbulb",
      "Dativ ohne Nomen"
     ]
    ],
    "say": "Ich habe mit {e:irgendeinem} / {e:irgendwem} gesprochen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Sie hat irgendeine Freunde eingeladen."
     ],
     [
      "e",
      "lightbulb",
      "Plural"
     ]
    ],
    "say": "Sie hat {e:irgendwelche} Freunde eingeladen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Komm so schnell wie irgendwie möglich."
     ],
     [
      "e",
      "lightbulb",
      "gehobene Wendung"
     ]
    ],
    "say": "Komm so schnell wie {e:irgend} möglich."
   }
  ]
 },
 "source": {
  "chapter": 75,
  "partners": []
 }
});
