/* Kapitel 65 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 154,
 "level": "B2",
 "group": "Nebensätze",
 "title": "Bedingung oder Gegensatz: falls, nur wenn, außer wenn, während",
 "kicker": "Nur wenn es trocken ist.",
 "intro": "Konditionale Nebensätze nennen eine Bedingung: Unter welchen Umständen passiert etwas? Mit nur wenn, außer wenn oder selbst wenn machst du die Bedingung genauer. Adversative Nebensätze mit während oder wohingegen stellen zwei Dinge einander gegenüber.",
 "hero": "Falls morgen die Sonne scheint, grillen wir – außer wenn es zu windig ist.",
 "scene": {
  "kind": "conditional",
  "bubble": "*Falls* die Brücke offen *ist*, fahren wir drüber.",
  "label": "Bedingung: falls, wenn",
  "alt": "Eine Person steht vor einem Weg, der sich teilt."
 },
 "understand": [
  {
   "type": "grid",
   "title": "Bedingungen formulieren",
   "head": [
    "Konnektor",
    "Bedeutung",
    "Beispiel"
   ],
   "rows": [
    [
     "wenn",
     "unter der Bedingung, dass …; kann auch zeitlich gemeint sein",
     "{e:Wenn} der Bus {v:kommt}, (dann) fahre ich mit."
    ],
    [
     "falls",
     "nur Bedingung, nie zeitlich",
     "{e:Falls} der Bus {v:ausfällt}, nehme ich ein Taxi."
    ],
    [
     "nur wenn",
     "ausschließlich unter dieser Bedingung",
     "{e:Nur wenn} du {v:mitkommst}, gehe ich auf die Party."
    ],
    [
     "außer wenn",
     "immer – mit dieser einen Ausnahme",
     "Ich jogge jeden Tag, {e:außer wenn} es {v:gewittert}."
    ],
    [
     "sogar wenn / selbst wenn",
     "die Bedingung ist etwas Besonderes, sie verhindert nichts",
     "Ich gehe hin, {e:sogar wenn} ich nur zehn Minuten Zeit {v:habe}."
    ],
    [
     "auch wenn",
     "ähnlich: die Bedingung ändert nichts",
     "{e:Auch wenn} es {v:regnet}, findet das Fest statt."
    ]
   ],
   "foot": "Der wenn-Satz steht oft auf Position 1; der Hauptsatz kann dann mit dann beginnen. Ob wenn zeitlich oder konditional gemeint ist, zeigt der Zusammenhang (siehe die Lektion zu den Nebensätzen der Zeit). Mit falls ist es immer eine Bedingung.",
   "scene": {
    "kind": "conditional",
    "bubble": "*Nur wenn* du *mitkommst*, …",
    "label": "Die Bedingung entscheidet.",
    "alt": "Ein Weg mit einer Abzweigung."
   }
  },
  {
   "type": "cards",
   "title": "Bedingung ohne Konnektor",
   "items": [
    {
     "t": "Verb auf Position 1",
     "k": "ac",
     "p": "Der Nebensatz beginnt direkt mit dem konjugierten Verb und steht immer vor dem Hauptsatz.",
     "ex": "{v:Kommt} der Bus nicht, nehme ich ein Taxi."
    },
    {
     "t": "mit sollte",
     "k": "d",
     "p": "Besonders häufig mit sollte; klingt schriftlich und wird im Gespräch selten benutzt.",
     "ex": "{v:Sollte} der Bus nicht {t:kommen}, nehme ich ein Taxi."
    }
   ],
   "foot": "Mehr zu dieser Form findest du in der Lektion über irreale Bedingungen und den uneingeleiteten Konditionalsatz."
  },
  {
   "type": "grid",
   "title": "Gegensätze: während und wohingegen",
   "head": [
    "Konnektor",
    "Gebrauch",
    "Beispiel"
   ],
   "rows": [
    [
     "während",
     "stellt zwei Sachverhalte gegenüber; kann vor oder nach dem Hauptsatz stehen",
     "{e:Während} meine Schwester Tee {v:liebt}, trinke ich nur Kaffee."
    ],
    [
     "wohingegen",
     "macht den vorigen Satz zum Gegenstück; steht nur nach dem Hauptsatz (weiterführender Nebensatz); = Hauptsatz mit dagegen",
     "Meine Schwester liebt Tee, {e:wohingegen} ich nur Kaffee {v:trinke}. (= Ich {e:dagegen} trinke nur Kaffee.)"
    ]
   ],
   "foot": "Vorsicht: während kann auch zeitlich sein (gleichzeitig). Manchmal passen beide Lesarten: Während ich koche, spielt mein Sohn Gitarre. Zwischen Haupt- und Nebensatz steht immer ein Komma.",
   "scene": {
    "kind": "comparison",
    "bubble": "Sie liebt Tee, *wohingegen* ich Kaffee *trinke*.",
    "label": "Gegensatz",
    "alt": "Zwei Personen auf unterschiedlich hohen Podesten."
   }
  },
  {
   "type": "merk",
   "text": "{e:falls} = nur Bedingung. {e:nur wenn} = ausschließlich dann. {e:außer wenn} = die Ausnahme. {e:während} / {e:wohingegen} = Gegensatz – während kann auch zeitlich sein."
  }
 ],
 "examples": [
  "{e:Falls} du Hunger {v:hast}, {v:mach} dir die Suppe warm.",
  "Wir fahren ans Meer, {e:außer wenn} es {v:stürmt}.",
  "{e:Während} Kato früh {v:aufsteht}, schläft seine Mitbewohnerin bis mittags."
 ],
 "exercises": [
  {
   "id": "ga65-u1",
   "type": "type",
   "title": "Laufen lernen",
   "instr": "Mach aus beiden Sätzen einen, mit dem Konnektor in Klammern. Der erste Satz wird zum Nebensatz und steht vorn.",
   "commas": true,
   "source": {
    "chapter": 65,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Man möchte einen Marathon laufen. Man braucht einen guten Trainingsplan und viel Geduld. (wenn)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn man einen Marathon laufen möchte, dann braucht man einen guten Trainingsplan und viel Geduld",
      "Wenn man einen Marathon laufen möchte, braucht man einen guten Trainingsplan und viel Geduld"
     ]
    },
    {
     "q": "Man trainiert regelmäßig. Man wird schnell ausdauernder. (falls)",
     "pre": "",
     "end": ".",
     "ok": [
      "Falls man regelmäßig trainiert, dann wird man schnell ausdauernder",
      "Falls man regelmäßig trainiert, wird man schnell ausdauernder"
     ]
    },
    {
     "q": "Manchmal glaubt man, dass man keine Kraft mehr hat. Es lohnt sich, weiterzulaufen. (auch wenn)",
     "pre": "",
     "end": ".",
     "ok": [
      "Auch wenn man manchmal glaubt, dass man keine Kraft mehr hat, lohnt es sich, weiterzulaufen"
     ]
    },
    {
     "q": "Man hat einen Hund. Man sollte versuchen, ihn auf die Trainingsrunde mitzunehmen. (falls)",
     "pre": "",
     "end": ".",
     "ok": [
      "Falls man einen Hund hat, dann sollte man versuchen, ihn auf die Trainingsrunde mitzunehmen",
      "Falls man einen Hund hat, sollte man versuchen, ihn auf die Trainingsrunde mitzunehmen"
     ]
    },
    {
     "q": "Man läuft nicht besonders schnell. Man kann viel Freude am Laufen haben. (selbst wenn)",
     "pre": "",
     "end": ".",
     "ok": [
      "Selbst wenn man nicht besonders schnell läuft, kann man viel Freude am Laufen haben"
     ]
    }
   ]
  },
  {
   "id": "ga65-u2",
   "type": "type",
   "title": "Im Garten: Welche Bedingung passt?",
   "instr": "Wähle nur wenn, außer wenn oder auch wenn. Der Satz in Klammern hilft dir. Beginne mit dem Nebensatz.",
   "commas": true,
   "bank": [
    "auch wenn",
    "außer wenn",
    "nur wenn",
    "nur wenn"
   ],
   "source": {
    "chapter": 65,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Es friert. Ich gieße jeden Morgen die Tomaten. (Bei Frost gieße ich nicht.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Außer wenn es friert, gieße ich jeden Morgen die Tomaten"
     ]
    },
    {
     "q": "Die Erdbeeren sind ganz rot. Ich pflücke sie. (Sonst schmecken sie sauer.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Nur wenn die Erdbeeren ganz rot sind, pflücke ich sie"
     ]
    },
    {
     "q": "Mein Garten ist nicht besonders groß. Ich verbringe jeden Abend gern dort. (Die Größe ist mir egal.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Auch wenn mein Garten nicht besonders groß ist, verbringe ich jeden Abend gern dort",
      "Selbst wenn mein Garten nicht besonders groß ist, verbringe ich jeden Abend gern dort",
      "Sogar wenn mein Garten nicht besonders groß ist, verbringe ich jeden Abend gern dort"
     ]
    },
    {
     "q": "Der Boden ist trocken. Man sollte den Rasen mähen. (Sonst verklebt der Mäher.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Nur wenn der Boden trocken ist, sollte man den Rasen mähen"
     ]
    }
   ]
  },
  {
   "id": "ga65-u3",
   "type": "select",
   "title": "Welche Bedeutung hat während hier?",
   "instr": "Ist während adversativ, temporal oder sind beide Lesarten möglich?",
   "source": {
    "chapter": 65,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Während der Zug heute pünktlich war, rechnet die Bahn für morgen mit Verspätungen.",
     "options": [
      "adversativ",
      "temporal",
      "nicht eindeutig"
     ],
     "ok": [
      "adversativ"
     ]
    },
    {
     "q": "Während es gestern stürmte, habe ich im Bett gelegen und gelesen.",
     "options": [
      "adversativ",
      "temporal",
      "nicht eindeutig"
     ],
     "ok": [
      "temporal"
     ]
    },
    {
     "q": "Während er für das Examen lernte, musste er nachts in einer Bäckerei arbeiten.",
     "options": [
      "adversativ",
      "temporal",
      "nicht eindeutig"
     ],
     "ok": [
      "temporal"
     ]
    },
    {
     "q": "Während sie jeden Abend Vokabeln wiederholte, sah ihr Bruder stundenlang fern.",
     "options": [
      "adversativ",
      "temporal",
      "nicht eindeutig"
     ],
     "ok": [
      "nicht eindeutig"
     ]
    },
    {
     "q": "Während ich jeden Morgen zwei Kilometer schwimme, liegt mein Bruder faul am Beckenrand.",
     "options": [
      "adversativ",
      "temporal",
      "nicht eindeutig"
     ],
     "ok": [
      "nicht eindeutig"
     ]
    },
    {
     "q": "Während mein Vater wunderbar singen kann, trifft meine Mutter keinen einzigen Ton.",
     "options": [
      "adversativ",
      "temporal",
      "nicht eindeutig"
     ],
     "ok": [
      "adversativ"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Bedingungen und Gegensätze",
  "intro": "Bilde einen Satz mit dem Konnektor. Beginne mit dem Nebensatz, wenn es möglich ist.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "Es regnet."
     ],
     [
      "x",
      "film",
      "Wir gehen ins Kino."
     ],
     [
      "e",
      "",
      "falls"
     ]
    ],
    "say": "{e:Falls} es {v:regnet}, {v:gehen} wir ins Kino."
   },
   {
    "cue": [
     [
      "x",
      "wallet",
      "Ich habe genug Geld."
     ],
     [
      "x",
      "plane",
      "Ich fliege nach Accra."
     ],
     [
      "e",
      "",
      "nur wenn"
     ]
    ],
    "say": "{e:Nur wenn} ich genug Geld {v:habe}, {v:fliege} ich nach Accra."
   },
   {
    "cue": [
     [
      "x",
      "bike",
      "Ich fahre jeden Tag Rad."
     ],
     [
      "x",
      "snowflake",
      "Ausnahme: Glatteis"
     ],
     [
      "e",
      "",
      "außer wenn"
     ]
    ],
    "say": "Ich fahre jeden Tag Rad, {e:außer wenn} es Glatteis {v:gibt}."
   },
   {
    "cue": [
     [
      "x",
      "moon",
      "Ich bin müde."
     ],
     [
      "x",
      "party-popper",
      "Ich komme zu deiner Feier."
     ],
     [
      "e",
      "",
      "selbst wenn"
     ]
    ],
    "say": "{e:Selbst wenn} ich müde {v:bin}, {v:komme} ich zu deiner Feier."
   },
   {
    "cue": [
     [
      "x",
      "coffee",
      "Ich trinke Kaffee."
     ],
     [
      "x",
      "cup-soda",
      "Mein Bruder trinkt Limo."
     ],
     [
      "e",
      "",
      "wohingegen"
     ]
    ],
    "say": "Ich trinke Kaffee, {e:wohingegen} mein Bruder Limo {v:trinkt}."
   },
   {
    "cue": [
     [
      "x",
      "sun",
      "Im Süden ist es warm."
     ],
     [
      "x",
      "snowflake",
      "Im Norden schneit es."
     ],
     [
      "e",
      "",
      "während"
     ]
    ],
    "say": "{e:Während} es im Süden warm {v:ist}, {v:schneit} es im Norden."
   },
   {
    "cue": [
     [
      "x",
      "bus",
      "Der Bus kommt nicht."
     ],
     [
      "x",
      "car-taxi-front",
      "Ich nehme ein Taxi."
     ],
     [
      "e",
      "",
      "ohne Konnektor"
     ]
    ],
    "say": "{v:Kommt} der Bus nicht, {v:nehme} ich ein Taxi."
   }
  ]
 },
 "source": {
  "chapter": 65,
  "partners": []
 },
 "exercisePaging": true
});
