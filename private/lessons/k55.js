/* Kapitel 55 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 55,
 "level": "B1",
 "group": "Erzählen in der Vergangenheit",
 "title": "Plusquamperfekt: was noch früher war",
 "kicker": "Ich hatte den Schlüssel vergessen.",
 "intro": "Du erzählst von der Vergangenheit, und eine Sache war <b>noch früher</b>? Dafür gibt es das <b>Plusquamperfekt</b>: <b>hatte / war</b> + Partizip Perfekt. Du brauchst es nie allein: Es gibt immer noch ein zweites Ereignis in der Vergangenheit, das später kam.",
 "hero": "Als Kato endlich am Gleis {e:ankam}, {v:war} sein Zug schon {t:losgefahren}.",
 "lemmas": {
  "hatte": "haben",
  "war": "sein",
  "losgefahren": "losfahren",
  "ankam": "ankommen",
  "aufgegessen": "aufessen",
  "nachdem": "nachdem"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Zuerst – danach",
   "head": [
    "",
    "früher (zuerst)",
    "später (danach)"
   ],
   "rows": [
    [
     "Zeitform",
     "Plusquamperfekt",
     "Perfekt oder Präteritum"
    ],
    [
     "Beispiel",
     "Die Gäste {v:hatten} die Torte schon {t:aufgegessen}.",
     "Amara {v:ist} zur Party {t:gekommen}. / Amara {e:kam} zur Party."
    ],
    [
     "Beispiel",
     "Der Akku {v:war} leer {t:geworden}.",
     "Ich {v:habe} dich nicht {t:angerufen}. / Ich {e:rief} dich nicht an."
    ]
   ],
   "label": false,
   "foot": "Zwei Dinge passieren in der Vergangenheit. Für das, was <b>noch früher</b> war, nimmst du das Plusquamperfekt."
  },
  {
   "type": "grid",
   "title": "Perfekt und Plusquamperfekt",
   "head": [
    "",
    "mit haben",
    "mit sein"
   ],
   "rows": [
    [
     "Perfekt",
     "Das Konzert {e:hat} schon {e:angefangen}.",
     "Lena {e:ist} schon nach Hause {e:gegangen}."
    ],
    [
     "Plusquamperfekt",
     "Das Konzert {e:hatte} schon {e:angefangen}.",
     "Lena {e:war} schon nach Hause {e:gegangen}."
    ]
   ],
   "foot": "Nur das Hilfsverb ändert sich: <b>hat → hatte</b>, <b>ist → war</b>. Das Partizip Perfekt bleibt gleich."
  },
  {
   "type": "slots",
   "title": "So ist der Satz gebaut",
   "rows": [
    [
     [
      "Die Gäste",
      "n",
      "Position 1"
     ],
     [
      "hatten",
      "v",
      "Position 2: hatte / war"
     ],
     [
      "die Torte schon",
      "x",
      ""
     ],
     [
      "aufgegessen",
      "vt",
      "Ende: Partizip"
     ]
    ],
    [
     [
      "Lena",
      "n",
      "Position 1"
     ],
     [
      "war",
      "v",
      "Position 2: hatte / war"
     ],
     [
      "schon nach Hause",
      "x",
      ""
     ],
     [
      "gegangen",
      "vt",
      "Ende: Partizip"
     ]
    ],
    [
     [
      "Gestern",
      "x",
      "Position 1"
     ],
     [
      "hatte",
      "v",
      "Position 2"
     ],
     [
      "ich",
      "n",
      ""
     ],
     [
      "den Schlüssel vergessen",
      "vt",
      "Ende: Partizip"
     ]
    ]
   ],
   "note": "Das Plusquamperfekt bildest du mit <b>hatte- / war-</b> (Präteritum von haben und sein) + <b>Partizip Perfekt</b>."
  },
  {
   "type": "conj",
   "title": "Die Formen",
   "intro": "hatte- oder war- ändert sich mit der Person, das Partizip bleibt.",
   "verbs": {
    "kochen": {
     "f": [
      "{e:hatte} gekocht",
      "{e:hattest} gekocht",
      "{e:hatte} gekocht",
      "{e:hatten} gekocht",
      "{e:hattet} gekocht",
      "{e:hatten} gekocht"
     ],
     "n": "Perfekt mit haben → Plusquamperfekt mit <b>hatte-</b>."
    },
    "fliegen": {
     "f": [
      "{e:war} geflogen",
      "{e:warst} geflogen",
      "{e:war} geflogen",
      "{e:waren} geflogen",
      "{e:wart} geflogen",
      "{e:waren} geflogen"
     ],
     "n": "Perfekt mit sein → Plusquamperfekt mit <b>war-</b>."
    },
    "aufstehen": {
     "f": [
      "{e:war} aufgestanden",
      "{e:warst} aufgestanden",
      "{e:war} aufgestanden",
      "{e:waren} aufgestanden",
      "{e:wart} aufgestanden",
      "{e:waren} aufgestanden"
     ],
     "n": "Trennbare Verben: das Partizip mit -ge- in der Mitte (auf-ge-standen)."
    }
   }
  },
  {
   "type": "cards",
   "title": "Drei Regeln",
   "min": "15rem",
   "items": [
    {
     "t": "nie allein",
     "k": "d",
     "s": "Es braucht einen zweiten Satz in der Vergangenheit.",
     "ex": "Ich {e:hatte} gerade die Fenster {e:geputzt}, da {e:fing} es an zu regnen."
    },
    {
     "t": "haben oder sein?",
     "k": "a",
     "s": "wie im Perfekt (Kapitel 27)",
     "ex": "Ich bin gefahren → Ich {e:war} gefahren. · Ich habe gewartet → Ich {e:hatte} gewartet."
    },
    {
     "t": "oft mit nachdem",
     "k": "n",
     "s": "im Nebensatz mit nachdem (Kapitel 78)",
     "ex": "{e:Nachdem} ich gefrühstückt {e:hatte}, bin ich zur Arbeit gefahren."
    }
   ]
  },
  {
   "type": "note",
   "title": "Wann brauche ich „hatte geschlafen“?",
   "text": "Wenn du von zwei Momenten in der Vergangenheit erzählst und zeigen willst, was {e:vorher} war: Er war nicht müde, denn er {e:hatte} zehn Stunden {e:geschlafen}. Allein, ohne zweiten Moment, sagst du einfach: Er {e:hat} zehn Stunden {e:geschlafen}."
  },
  {
   "type": "merk",
   "text": "{e:hatte / war} + Partizip Perfekt = Plusquamperfekt: Das war {e:noch früher} als die andere Sache in der Vergangenheit."
  }
 ],
 "examples": [
  "Als ich nach Hause kam, {v:hatte} meine Mutter schon {t:gekocht}.",
  "Er war nervös, denn er {v:war} noch nie {t:geflogen}.",
  "Nachdem wir den Film {t:gesehen} {v:hatten}, sind wir essen gegangen.",
  "Die Party {v:hatte} schon {t:angefangen}, als wir ankamen.",
  "Sie konnte nicht bezahlen. Sie {v:hatte} ihre Karte zu Hause {t:vergessen}.",
  "Nachdem der Regen {t:aufgehört} {v:hatte}, gingen die Kinder raus."
 ],
 "exercises": [
  {
   "id": "u2",
   "type": "fill",
   "title": "Die Formen bilden",
   "instr": "Bilde das Plusquamperfekt: hatte- oder war- + Partizip Perfekt.",
   "source": {
    "chapter": 55,
    "exercise": "1"
   },
   "items": [
    "ich · kochen → ich [[hatte]] [[gekocht]]",
    "sie (Sg.) · fliegen → sie [[war]] [[geflogen]]",
    "wir · schreiben → wir [[hatten]] [[geschrieben]]",
    "du · aufstehen → du [[warst]] [[aufgestanden]]",
    "ihr · finden → ihr [[hattet]] [[gefunden]]",
    "Sie · ankommen → Sie [[waren]] [[angekommen]]",
    "er · lesen → er [[hatte]] [[gelesen]]",
    "sie (Pl.) · laufen → sie [[waren]] [[gelaufen]]",
    "es · passieren → es [[war]] [[passiert]]",
    "du · einkaufen → du [[hattest]] [[eingekauft]]",
    "ihr · einschlafen → ihr [[wart]] [[eingeschlafen]]",
    "ich · reparieren → ich [[hatte]] [[repariert]]"
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "match",
   "title": "Was war der Grund?",
   "instr": "Was war zuerst? Finde für jeden Satz den Grund im Plusquamperfekt.",
   "source": {
    "chapter": 55,
    "exercise": "2"
   },
   "items": [
    {
     "l": "Lena konnte nicht in ihre Wohnung.",
     "r": "Sie hatte ihren Schlüssel im Büro vergessen."
    },
    {
     "l": "Jonas hatte keinen Hunger mehr.",
     "r": "Er hatte schon drei Brötchen gegessen."
    },
    {
     "l": "Die Straße war nass.",
     "r": "Es hatte die ganze Nacht geregnet."
    },
    {
     "l": "Amara kannte den Film schon.",
     "r": "Sie war letzte Woche schon im Kino gewesen."
    },
    {
     "l": "Der Kühlschrank war leer.",
     "r": "Die Kinder hatten alles aufgegessen."
    },
    {
     "l": "Paul war sehr nervös.",
     "r": "Er war noch nie mit dem Flugzeug geflogen."
    }
   ]
  },
  {
   "id": "u4",
   "type": "choice",
   "title": "Was passierte zuerst?",
   "instr": "Lies den Satz. Was war zuerst? Und welche Verbform ist das Plusquamperfekt?",
   "source": {
    "chapter": 55,
    "exercise": "2"
   },
   "items": [
    "Als wir aufwachten, lag überall Schnee. Es hatte die ganze Nacht geschneit. → Zuerst: ((Es hat geschneit.|Wir sind aufgewacht.)) · Plusquamperfekt: ((hatte geschneit|lag|aufwachten))",
    "Ich hatte schon gegessen, als Mia mit der Pizza kam. → Zuerst: ((Ich habe gegessen.|Mia ist mit der Pizza gekommen.)) · Plusquamperfekt: ((hatte gegessen|kam))",
    "Der Film hatte schon angefangen, als Jonas endlich ins Kino kam. → Zuerst: ((Der Film hat angefangen.|Jonas ist ins Kino gekommen.)) · Plusquamperfekt: ((hatte angefangen|kam))",
    "Nachdem Lena die Prüfung bestanden hatte, feierte sie mit ihren Freunden. → Zuerst: ((Lena hat die Prüfung bestanden.|Lena hat gefeiert.)) · Plusquamperfekt: ((bestanden hatte|feierte))",
    "Kato lachte laut. Seine Schwester hatte ihm einen Witz erzählt. → Zuerst: ((Die Schwester hat einen Witz erzählt.|Kato hat gelacht.)) · Plusquamperfekt: ((hatte erzählt|lachte))",
    "Der Bus war schon losgefahren, als wir zur Haltestelle kamen. → Zuerst: ((Der Bus ist losgefahren.|Wir sind zur Haltestelle gekommen.)) · Plusquamperfekt: ((war losgefahren|kamen))"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Was war vorher?",
   "instr": "Warum war das so? Schreib den Grund im Plusquamperfekt. Beginne mit dem Subjekt in Klammern oder mit einem Pronomen.",
   "source": {
    "chapter": 55,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Lena hatte einen Sonnenbrand. (Lena · den ganzen Tag am Strand bleiben)",
     "pre": "",
     "end": ".",
     "ok": [
      "Lena war den ganzen Tag am Strand geblieben",
      "Sie war den ganzen Tag am Strand geblieben"
     ]
    },
    {
     "q": "Kato hatte kein Geld mehr. (Kato · alles für Kleidung ausgeben)",
     "pre": "",
     "end": ".",
     "ok": [
      "Kato hatte alles für Kleidung ausgegeben",
      "Er hatte alles für Kleidung ausgegeben"
     ]
    },
    {
     "q": "Die Gäste waren satt und zufrieden. (Wanjiru · ein tolles Essen kochen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wanjiru hatte ein tolles Essen gekocht",
      "Sie hatte ein tolles Essen gekocht"
     ]
    },
    {
     "q": "Jonas hat die Fahrprüfung bestanden. (Jonas · viele Fahrstunden nehmen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jonas hatte viele Fahrstunden genommen",
      "Er hatte viele Fahrstunden genommen"
     ]
    },
    {
     "q": "Wir waren total nass. (wir · ohne Schirm spazieren gehen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir waren ohne Schirm spazieren gegangen"
     ]
    },
    {
     "q": "Amara hat den Witz nicht verstanden. (Amara · nicht richtig zuhören)",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara hatte nicht richtig zugehört",
      "Sie hatte nicht richtig zugehört"
     ]
    },
    {
     "q": "Der Chef war sehr wütend. (Paul · die Präsentation vergessen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Paul hatte die Präsentation vergessen",
      "Er hatte die Präsentation vergessen"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Die Urlaubsreise",
   "instr": "Was war zuerst? Schreib zwei Sätze: zuerst im Plusquamperfekt, dann im Perfekt. Beginne beide Sätze mit Wir.",
   "source": {
    "chapter": 55,
    "exercise": "4a"
   },
   "items": [
    {
     "q": "ein Hotel buchen → die Flugtickets kaufen",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir hatten ein Hotel gebucht. Wir haben die Flugtickets gekauft"
     ]
    },
    {
     "q": "die Flugtickets kaufen → die Koffer packen",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir hatten die Flugtickets gekauft. Wir haben die Koffer gepackt"
     ]
    },
    {
     "q": "die Koffer packen → zum Flughafen fahren",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir hatten die Koffer gepackt. Wir sind zum Flughafen gefahren"
     ]
    },
    {
     "q": "zum Flughafen fahren → durch die Sicherheitskontrolle gehen",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir waren zum Flughafen gefahren. Wir sind durch die Sicherheitskontrolle gegangen"
     ]
    },
    {
     "q": "im Hotel ankommen → sofort an den Strand laufen",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir waren im Hotel angekommen. Wir sind sofort an den Strand gelaufen"
     ]
    },
    {
     "q": "den ganzen Tag schwimmen → müde ins Bett fallen",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir waren den ganzen Tag geschwommen. Wir sind müde ins Bett gefallen",
      "Wir hatten den ganzen Tag geschwommen. Wir sind müde ins Bett gefallen"
     ]
    }
   ]
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Die Urlaubsreise mit nachdem",
   "instr": "Verbinde die Sätze mit nachdem. Beginne mit Nachdem. Der Hauptsatz steht im Perfekt.",
   "source": {
    "chapter": 55,
    "exercise": "4b"
   },
   "items": [
    {
     "q": "ein Hotel buchen → die Flugtickets kaufen",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem wir ein Hotel gebucht hatten, haben wir die Flugtickets gekauft"
     ]
    },
    {
     "q": "die Flugtickets kaufen → die Koffer packen",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem wir die Flugtickets gekauft hatten, haben wir die Koffer gepackt"
     ]
    },
    {
     "q": "die Koffer packen → zum Flughafen fahren",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem wir die Koffer gepackt hatten, sind wir zum Flughafen gefahren"
     ]
    },
    {
     "q": "zum Flughafen fahren → durch die Sicherheitskontrolle gehen",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem wir zum Flughafen gefahren waren, sind wir durch die Sicherheitskontrolle gegangen"
     ]
    },
    {
     "q": "im Hotel ankommen → sofort an den Strand laufen",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem wir im Hotel angekommen waren, sind wir sofort an den Strand gelaufen"
     ]
    },
    {
     "q": "den ganzen Tag schwimmen → müde ins Bett fallen",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem wir den ganzen Tag geschwommen waren, sind wir müde ins Bett gefallen",
      "Nachdem wir den ganzen Tag geschwommen hatten, sind wir müde ins Bett gefallen"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Perfekt oder Plusquamperfekt?",
   "instr": "Wähle die richtige Form von haben oder sein. Was war früher?",
   "source": {
    "chapter": 55,
    "exercise": "5"
   },
   "items": [
    "Gestern ((bin|war|habe|hatte)) ich zu spät zum Kino gekommen. Der Film ((hatte|hat|war|ist)) schon angefangen. Ich ((habe|hatte|bin|war)) mich sehr geärgert, denn ich ((war|bin|hatte|habe)) extra schnell gelaufen.",
    "Nachdem Kofi die Schule beendet ((hatte|hat|war|ist)), ((ist|war|hat|hatte)) er nach Hamburg gezogen und ((hat|hatte|ist|war)) dort eine Lehre als Koch begonnen. Seine Schwester ((war|ist|hatte|hat)) schon zwei Jahre vorher nach Hamburg gekommen und ((hatte|hat|war|ist)) dort eine Wohnung gefunden.",
    "Wanjiru ((hatte|hat|war|ist)) gerade den Boden geputzt, als der Hund nass aus dem Garten gekommen ((ist|war|hat|hatte)). Nachdem sie den Boden noch einmal geputzt ((hatte|hat|war|ist)), ((hat|hatte|ist|war)) sie sich aufs Sofa gesetzt.",
    "Nachdem alle Gäste nach Hause gegangen ((waren|sind|hatten|haben)), ((haben|hatten|sind|waren)) wir die Küche aufgeräumt. Danach ((sind|waren|haben|hatten)) wir sofort ins Bett gegangen, denn wir ((hatten|haben|waren|sind)) den ganzen Tag gekocht."
   ],
   "perGap": true
  },
  {
   "id": "u8",
   "type": "match",
   "title": "Ein Kuchen für Lena",
   "instr": "Was passt zusammen? Was hat Kato zuerst gemacht – und was danach?",
   "source": {
    "chapter": 55,
    "exercise": "6a"
   },
   "items": [
    {
     "l": "in den Kalender sehen",
     "r": "merken: Lena hat heute Geburtstag"
    },
    {
     "l": "das Rezept finden",
     "r": "die Zutaten aufschreiben"
    },
    {
     "l": "im Supermarkt keine Eier bekommen",
     "r": "die Nachbarin um Eier bitten"
    },
    {
     "l": "den Teig in den Ofen schieben",
     "r": "eine Stunde warten"
    },
    {
     "l": "den Kuchen zu lange im Ofen lassen",
     "r": "einen schwarzen Kuchen herausholen"
    },
    {
     "l": "Lena anrufen",
     "r": "hören: Lena macht gerade eine Diät"
    }
   ]
  },
  {
   "id": "u9",
   "type": "type",
   "title": "Katos Kuchen mit nachdem",
   "instr": "Du bist Kato. Verbinde die Sätze aus der Übung davor mit nachdem. Beginne mit Nachdem, schreib in der Ich-Form, der Hauptsatz steht im Perfekt.",
   "source": {
    "chapter": 55,
    "exercise": "6b"
   },
   "items": [
    {
     "q": "in den Kalender sehen → merken: Lena hat heute Geburtstag",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem ich in den Kalender gesehen hatte, habe ich gemerkt, dass Lena heute Geburtstag hat",
      "Nachdem ich in den Kalender gesehen hatte, habe ich gemerkt, dass Lena heute Geburtstag hatte",
      "Nachdem ich in den Kalender gesehen hatte, habe ich gemerkt, dass sie heute Geburtstag hat",
      "Nachdem ich in den Kalender gesehen hatte, habe ich gemerkt, dass sie heute Geburtstag hatte",
      "Nachdem ich in den Kalender gesehen hatte, habe ich gemerkt: Lena hat heute Geburtstag"
     ]
    },
    {
     "q": "das Rezept finden → die Zutaten aufschreiben",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem ich das Rezept gefunden hatte, habe ich die Zutaten aufgeschrieben"
     ]
    },
    {
     "q": "im Supermarkt keine Eier bekommen → die Nachbarin um Eier bitten",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem ich im Supermarkt keine Eier bekommen hatte, habe ich die Nachbarin um Eier gebeten"
     ]
    },
    {
     "q": "den Teig in den Ofen schieben → eine Stunde warten",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem ich den Teig in den Ofen geschoben hatte, habe ich eine Stunde gewartet"
     ]
    },
    {
     "q": "den Kuchen zu lange im Ofen lassen → einen schwarzen Kuchen herausholen",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem ich den Kuchen zu lange im Ofen gelassen hatte, habe ich einen schwarzen Kuchen herausgeholt"
     ]
    },
    {
     "q": "Lena anrufen → hören: Lena macht gerade eine Diät",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem ich Lena angerufen hatte, habe ich gehört, dass Lena gerade eine Diät macht",
      "Nachdem ich Lena angerufen hatte, habe ich gehört, dass sie gerade eine Diät macht",
      "Nachdem ich Lena angerufen hatte, habe ich gehört, dass Lena gerade eine Diät machte",
      "Nachdem ich Lena angerufen hatte, habe ich gehört, dass sie gerade eine Diät machte",
      "Nachdem ich Lena angerufen hatte, habe ich gehört: Lena macht gerade eine Diät"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Warum war das so?",
  "intro": "Sag zuerst, wie es war. Dann sag den Grund im Plusquamperfekt.",
  "altLabel": "Mit nachdem",
  "items": [
   {
    "cue": [
     [
      "x",
      "bed",
      "müde sein · schlecht schlafen"
     ]
    ],
    "say": "Ich war müde, denn ich {v:hatte} schlecht {t:geschlafen}."
   },
   {
    "cue": [
     [
      "x",
      "utensils",
      "satt sein · schon essen"
     ]
    ],
    "say": "Ich war satt, denn ich {v:hatte} schon {t:gegessen}."
   },
   {
    "cue": [
     [
      "x",
      "train-front",
      "zu spät kommen · der Bus · schon abfahren"
     ]
    ],
    "say": "Ich kam zu spät zur Arbeit, denn der Bus {v:war} schon {t:abgefahren}."
   },
   {
    "cue": [
     [
      "x",
      "smile",
      "glücklich sein · die Prüfung bestehen"
     ]
    ],
    "say": "Sie war glücklich, denn sie {v:hatte} die Prüfung {t:bestanden}.",
    "alt": "Nachdem sie die Prüfung bestanden {v:hatte}, war sie glücklich."
   },
   {
    "cue": [
     [
      "x",
      "key-round",
      "nicht in die Wohnung können · den Schlüssel verlieren"
     ]
    ],
    "say": "Er konnte nicht in die Wohnung, denn er {v:hatte} den Schlüssel {t:verloren}."
   },
   {
    "cue": [
     [
      "x",
      "sun",
      "braun sein · in Urlaub fahren"
     ]
    ],
    "say": "Wir waren braun, denn wir {v:waren} in Urlaub {t:gefahren}."
   },
   {
    "cue": [
     [
      "x",
      "coffee",
      "frühstücken · zur Arbeit gehen"
     ]
    ],
    "say": "Nachdem ich {t:gefrühstückt} {v:hatte}, bin ich zur Arbeit gegangen."
   },
   {
    "cue": [
     [
      "x",
      "house",
      "ankommen · die Koffer auspacken"
     ]
    ],
    "say": "Nachdem wir {t:angekommen} {v:waren}, haben wir die Koffer ausgepackt."
   }
  ]
 },
 "source": {
  "chapter": 55,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.grad() + K.clouds() + `<rect y="250" width="520" height="110" fill="var(--metal)" opacity=".6"/><rect y="240" width="520" height="14" fill="var(--card)" opacity=".8"/>
<g transform="translate(330 0)"><rect x="0" y="150" width="150" height="90" rx="14" fill="var(--der)"/><rect x="150" y="150" width="150" height="90" rx="8" fill="var(--der)"/><g fill="var(--sky1)"><rect x="18" y="166" width="34" height="30" rx="5"/><rect x="62" y="166" width="34" height="30" rx="5"/><rect x="106" y="166" width="34" height="30" rx="5"/><rect x="168" y="166" width="34" height="30" rx="5"/></g>
<circle cx="30" cy="242" r="10" fill="var(--ink)"/><circle cx="120" cy="242" r="10" fill="var(--ink)"/></g><g stroke="var(--faint)" stroke-width="3" stroke-linecap="round"><path d="M296 170h24M286 190h30M300 210h20"/></g>` +
    K.shadow(140, 40, 252) + K.person({ x: 140, y: 252, shirt: 'var(--akk)', skin: 1, hair: 'curly', armL: 'out', armR: 'up', face: 'open',
      extra: '<rect x="-56" y="-60" width="34" height="42" rx="6" fill="var(--nom)"/>' }) +
    K.bubble(150, 66, 'Halt! Warte!', { tail: 'c' }) + K.tag(410, 120, 'schon abgefahren', 'der'),
    'Ein Mann rennt mit Koffer auf den Bahnsteig. Der Zug ist schon weg.') }));
