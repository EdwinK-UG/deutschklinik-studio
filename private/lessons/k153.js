/* Kapitel 64 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 153,
 "level": "B2",
 "group": "Nebensätze",
 "title": "Folgen ausdrücken: sodass und so …, dass",
 "kicker": "Es regnete so stark, dass wir umkehrten.",
 "intro": "Ein konsekutiver Nebensatz sagt, was aus einer Situation folgt. Mit sodass hängst du die Folge einfach an. Mit so …, dass, dermaßen …, dass oder derart …, dass betonst du zusätzlich, wie stark etwas ist.",
 "hero": "Der Koffer war so schwer, dass der Griff abriss.",
 "scene": {
  "kind": "rain",
  "bubble": "Es regnete *so* stark, *dass* wir klatschnass *wurden*.",
  "label": "Situation → Folge",
  "alt": "Eine Person steht mit Regenschirm im starken Regen."
 },
 "understand": [
  {
   "type": "cards",
   "title": "Erst die Situation, dann die Folge",
   "items": [
    {
     "t": "Situation",
     "k": "ac",
     "icon": "circle-dot",
     "ex": "Der Kühlschrank war leer."
    },
    {
     "t": "Folge",
     "k": "d",
     "icon": "arrow-right",
     "ex": "Wir haben Pizza bestellt."
    },
    {
     "t": "zusammen",
     "k": "a",
     "icon": "link",
     "ex": "Der Kühlschrank war leer, {e:sodass} wir Pizza bestellt {v:haben}."
    }
   ],
   "foot": "Der Hauptsatz beschreibt die Situation, der konsekutive Nebensatz ihre Konsequenz."
  },
  {
   "type": "grid",
   "title": "Konnektoren für die Folge",
   "head": [
    "Konnektor",
    "Wo steht das Signalwort?",
    "Beispiel"
   ],
   "rows": [
    [
     "sodass (auch: so dass)",
     "am Anfang des Nebensatzes",
     "Die Brücke war gesperrt, {e:sodass} wir einen Umweg fahren {v:mussten}."
    ],
    [
     "so …, dass",
     "so steht vor dem Adjektiv und wird betont",
     "Es regnete {e:so} stark, {e:dass} wir klatschnass {v:wurden}."
    ],
    [
     "dermaßen / derart …, dass",
     "stärker, eher schriftlich; ebenfalls vor dem Adjektiv",
     "Der Koffer war {e:dermaßen} schwer, {e:dass} der Griff {v:abriss}."
    ],
    [
     "so viel / so viele + Nomen …, dass",
     "vor einer Menge",
     "Es kamen {e:so viele} Leute, {e:dass} die Stühle nicht {v:reichten}."
    ],
    [
     "derartig + Nomen …, dass",
     "derartig wird wie ein Adjektiv dekliniert",
     "Es gab einen {e:derartigen} Stau, {e:dass} wir das Konzert {v:verpassten}."
    ],
    [
     "so / dermaßen / derart + Verb …, dass",
     "ohne Adjektiv: das Signalwort steht beim Verb; gemeint ist so sehr",
     "Wir haben {e:so} gelacht, {e:dass} uns der Bauch {v:wehtat}."
    ]
   ],
   "foot": "Beim letzten Typ ergänzt man das fehlende Adjektiv in Gedanken: so (sehr / laut / lange) gelacht. Das betonte so macht den Grad hörbar: Es regnete SO stark …",
   "scene": {
    "kind": "rain",
    "bubble": "Es regnete *so* stark, …",
    "label": "so wird betont",
    "alt": "Starker Regen über einer Person mit Schirm."
   }
  },
  {
   "type": "note",
   "title": "Die Folge steht immer hinten",
   "text": "Ein konsekutiver Nebensatz kann nie auf Position 1 stehen, er folgt immer dem Hauptsatz. Vor sodass bzw. dass steht ein Komma: Die Brücke war gesperrt{e:,} sodass wir einen Umweg fahren {v:mussten}."
  },
  {
   "type": "note",
   "title": "Nicht jedes so … dass ist eine Folge",
   "text": "Prüfe, ob der dass-Satz wirklich eine Konsequenz nennt. In „Ich hoffe, dass du kommst.“ oder „Sie freut sich so, dass du kommst.“ ist der dass-Satz der Inhalt des Verbs, keine Folge. Auch so gut wie möglich ist ein Vergleich, kein Signal für eine Folge."
  },
  {
   "type": "merk",
   "text": "Situation{e:,} {e:sodass} + Folge. Grad betonen: {e:so} / {e:dermaßen} / {e:derart} + Adjektiv{e:,} {e:dass} + Folge. Der Folgesatz steht immer hinten."
  }
 ],
 "examples": [
  "Der Wecker klingelte nicht, {e:sodass} Jonas zu spät {v:kam}.",
  "Die Suppe war {e:so} heiß, {e:dass} ich mir die Zunge {v:verbrannte}.",
  "Es war {e:dermaßen} still, {e:dass} man die Uhr ticken {v:hörte}."
 ],
 "exercises": [
  {
   "id": "ga64-u1",
   "type": "type",
   "title": "Pech im Zug: Folgen mit sodass",
   "instr": "Verbinde Situation und Folge zu einem Satz mit sodass.",
   "commas": true,
   "source": {
    "chapter": 64,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Der Zug hat eine Stunde Verspätung. Die Folge: Ich verpasse meinen Anschluss in Köln.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Zug hat eine Stunde Verspätung, sodass ich meinen Anschluss in Köln verpasse",
      "Der Zug hat eine Stunde Verspätung, so dass ich meinen Anschluss in Köln verpasse"
     ]
    },
    {
     "q": "Ich habe um zwei Uhr einen wichtigen Termin. Die Folge: Ich werde immer nervöser.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe um zwei Uhr einen wichtigen Termin, sodass ich immer nervöser werde",
      "Ich habe um zwei Uhr einen wichtigen Termin, so dass ich immer nervöser werde"
     ]
    },
    {
     "q": "Im Großraumwagen ist kein Platz mehr frei. Die Folge: Ich muss im Gang stehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Großraumwagen ist kein Platz mehr frei, sodass ich im Gang stehen muss",
      "Im Großraumwagen ist kein Platz mehr frei, so dass ich im Gang stehen muss"
     ]
    },
    {
     "q": "Ich habe die Nummer meiner Kundin nicht gespeichert. Die Folge: Ich kann ihr auch nicht Bescheid sagen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe die Nummer meiner Kundin nicht gespeichert, sodass ich ihr auch nicht Bescheid sagen kann",
      "Ich habe die Nummer meiner Kundin nicht gespeichert, so dass ich ihr auch nicht Bescheid sagen kann"
     ]
    },
    {
     "q": "Die Kundin wartet vergeblich auf mich. Die Folge: Sie wird den Auftrag vielleicht zurückziehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kundin wartet vergeblich auf mich, sodass sie den Auftrag vielleicht zurückziehen wird",
      "Die Kundin wartet vergeblich auf mich, so dass sie den Auftrag vielleicht zurückziehen wird"
     ]
    }
   ]
  },
  {
   "id": "ga64-u2",
   "type": "type",
   "title": "In der Restaurantküche: den Grad betonen",
   "instr": "Hebe das Adjektiv oder Adverb hervor und schreibe einen Satz mit so …, dass oder dermaßen …, dass. Ändere sonst nichts an der Reihenfolge.",
   "commas": true,
   "source": {
    "chapter": 64,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Wir haben heute viele Gäste. Wir haben keine Zeit für eine Pause.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben heute so viele Gäste, dass wir keine Zeit für eine Pause haben",
      "Wir haben heute dermaßen viele Gäste, dass wir keine Zeit für eine Pause haben",
      "Wir haben heute derart viele Gäste, dass wir keine Zeit für eine Pause haben"
     ]
    },
    {
     "q": "Die Soße ist scharf. Die Gäste bestellen ständig Wasser nach.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Soße ist so scharf, dass die Gäste ständig Wasser nachbestellen",
      "Die Soße ist dermaßen scharf, dass die Gäste ständig Wasser nachbestellen",
      "Die Soße ist derart scharf, dass die Gäste ständig Wasser nachbestellen"
     ]
    },
    {
     "q": "Der Koch schneidet schnell. Man kann seinen Händen kaum folgen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Koch schneidet so schnell, dass man seinen Händen kaum folgen kann",
      "Der Koch schneidet dermaßen schnell, dass man seinen Händen kaum folgen kann",
      "Der Koch schneidet derart schnell, dass man seinen Händen kaum folgen kann"
     ]
    },
    {
     "q": "Wir haben das Menü gut vorbereitet. Der Chef lobt uns und spendiert eine Runde Eis.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben das Menü so gut vorbereitet, dass der Chef uns lobt und eine Runde Eis spendiert",
      "Wir haben das Menü so gut vorbereitet, dass uns der Chef lobt und eine Runde Eis spendiert",
      "Wir haben das Menü dermaßen gut vorbereitet, dass der Chef uns lobt und eine Runde Eis spendiert",
      "Wir haben das Menü dermaßen gut vorbereitet, dass uns der Chef lobt und eine Runde Eis spendiert",
      "Wir haben das Menü derart gut vorbereitet, dass der Chef uns lobt und eine Runde Eis spendiert",
      "Wir haben das Menü derart gut vorbereitet, dass uns der Chef lobt und eine Runde Eis spendiert"
     ]
    },
    {
     "q": "Das Personalessen ist meistens langweilig. Ich bringe mir lieber etwas von zu Hause mit.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Personalessen ist meistens so langweilig, dass ich mir lieber etwas von zu Hause mitbringe",
      "Das Personalessen ist meistens dermaßen langweilig, dass ich mir lieber etwas von zu Hause mitbringe",
      "Das Personalessen ist meistens derart langweilig, dass ich mir lieber etwas von zu Hause mitbringe"
     ]
    }
   ]
  },
  {
   "id": "ga64-u3",
   "type": "select",
   "title": "Folge oder nicht?",
   "instr": "Nennt der dass-Satz eine Folge? Lies die Sätze mit konsekutiver Bedeutung danach laut und betone das so.",
   "source": {
    "chapter": 64,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Selin übt so konsequent, dass sie die Prüfung ein Semester früher ablegen kann.",
     "options": [
      "konsekutiv",
      "nicht konsekutiv"
     ],
     "ok": [
      "konsekutiv"
     ]
    },
    {
     "q": "Der Artikel ist so klar geschrieben, dass ihn sogar Anfänger verstehen.",
     "options": [
      "konsekutiv",
      "nicht konsekutiv"
     ],
     "ok": [
      "konsekutiv"
     ]
    },
    {
     "q": "Mehdi lernt so viel wie möglich und hofft, dass er eine gute Note bekommt.",
     "options": [
      "konsekutiv",
      "nicht konsekutiv"
     ],
     "ok": [
      "nicht konsekutiv"
     ]
    },
    {
     "q": "Lena begeistert sich so für Chemie, dass sie in den Ferien freiwillig im Labor hilft.",
     "options": [
      "konsekutiv",
      "nicht konsekutiv"
     ],
     "ok": [
      "konsekutiv"
     ]
    },
    {
     "q": "Amara freut sich so, dass ihre Schwester sie am Wochenende besucht.",
     "options": [
      "konsekutiv",
      "nicht konsekutiv"
     ],
     "ok": [
      "nicht konsekutiv"
     ]
    },
    {
     "q": "Kato arbeitet so konzentriert und will nicht, dass man ihn stört.",
     "options": [
      "konsekutiv",
      "nicht konsekutiv"
     ],
     "ok": [
      "nicht konsekutiv"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Folgen nennen",
  "intro": "Verbinde Situation und Folge. Betone das so.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "thermometer-sun",
      "Es ist heiß."
     ],
     [
      "x",
      "droplets",
      "Wir schwitzen."
     ],
     [
      "e",
      "",
      "so …, dass"
     ]
    ],
    "say": "Es ist {e:so} heiß, {e:dass} wir {v:schwitzen}."
   },
   {
    "cue": [
     [
      "x",
      "construction",
      "Die Straße ist gesperrt."
     ],
     [
      "x",
      "route",
      "Wir fahren einen Umweg."
     ],
     [
      "e",
      "",
      "sodass"
     ]
    ],
    "say": "Die Straße ist gesperrt, {e:sodass} wir einen Umweg {v:fahren}."
   },
   {
    "cue": [
     [
      "x",
      "volume-2",
      "Die Musik ist laut."
     ],
     [
      "x",
      "ear-off",
      "Ich verstehe dich nicht."
     ],
     [
      "e",
      "",
      "so …, dass"
     ]
    ],
    "say": "Die Musik ist {e:so} laut, {e:dass} ich dich nicht {v:verstehe}."
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Viele Leute kommen."
     ],
     [
      "x",
      "armchair",
      "Die Stühle reichen nicht."
     ],
     [
      "e",
      "",
      "so viele …, dass"
     ]
    ],
    "say": "Es kommen {e:so viele} Leute, {e:dass} die Stühle nicht {v:reichen}."
   },
   {
    "cue": [
     [
      "x",
      "laugh",
      "Wir lachen."
     ],
     [
      "x",
      "frown",
      "Uns tut der Bauch weh."
     ],
     [
      "e",
      "",
      "dermaßen …, dass"
     ]
    ],
    "say": "Wir lachen {e:dermaßen}, {e:dass} uns der Bauch {v:wehtut}."
   },
   {
    "cue": [
     [
      "x",
      "alarm-clock-off",
      "Mein Wecker klingelt nicht."
     ],
     [
      "x",
      "clock",
      "Ich komme zu spät."
     ],
     [
      "e",
      "",
      "sodass"
     ]
    ],
    "say": "Mein Wecker klingelt nicht, {e:sodass} ich zu spät {v:komme}."
   }
  ]
 },
 "source": {
  "chapter": 64,
  "partners": []
 },
 "exercisePaging": true
});
