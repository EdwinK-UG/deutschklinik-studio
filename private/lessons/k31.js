/* Kapitel 31 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 31,
 "level": "A2",
 "group": "Dativ und Akkusativ im Satz",
 "title": "Reflexive Verben: mich, dich, sich …",
 "kicker": "Ich ziehe mich schnell um.",
 "intro": "Bei reflexiven Verben geht die Handlung <b>zurück zum Subjekt</b>: Ich setze <b>mich</b>. Das Reflexivpronomen sieht fast aus wie der Akkusativ – nur bei er, sie, es, man, sie und Sie heißt es <b>sich</b>. Manchmal bedeutet <b>sich</b> auch <b>einander</b>: Wir sehen uns morgen.",
 "hero": "Er {v:kämmt} {a:sich} vor dem Spiegel.",
 "lemmas": {
  "kämmt": "kämmen",
  "kämme": "kämmen",
  "sich": "sich",
  "mich": "sich",
  "dich": "sich",
  "uns": "sich",
  "euch": "sich",
  "ziehe": "umziehen",
  "setz": "setzen",
  "setze": "setzen",
  "interessieren": "interessieren",
  "kennen": "kennen",
  "erholen": "erholen",
  "verlaufen": "verlaufen",
  "erkältet": "erkälten",
  "waschen": "waschen",
  "freuen": "freuen",
  "treffen": "treffen"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Die Reflexivpronomen",
   "head": [
    "Person",
    "sich setzen",
    "Reflexivpronomen",
    "zum Vergleich: Akkusativ"
   ],
   "rows": [
    [
     "ich",
     "ich setze {a:mich}",
     "{a:mich}",
     "mich"
    ],
    [
     "du",
     "du setzt {a:dich}",
     "{a:dich}",
     "dich"
    ],
    [
     "er · sie · es · man",
     "er setzt {a:sich}",
     "{a:sich}",
     "ihn · sie · es · einen"
    ],
    [
     "wir",
     "wir setzen {a:uns}",
     "{a:uns}",
     "uns"
    ],
    [
     "ihr",
     "ihr setzt {a:euch}",
     "{a:euch}",
     "euch"
    ],
    [
     "sie · Sie",
     "sie setzen {a:sich}",
     "{a:sich}",
     "sie · Sie"
    ]
   ],
   "hl": [
    2,
    5
   ],
   "foot": "Nur die <b>3. Person</b> (Singular und Plural, auch <b>man</b> und die Höflichkeitsform <b>Sie</b>) hat eine eigene Form: <b>sich</b>. Es wird immer kleingeschrieben – auch bei Sie: <i>Setzen Sie sich!</i> Alle anderen Formen sind genau wie das Akkusativpronomen."
  },
  {
   "type": "cards",
   "title": "sich oder es? Wer bekommt die Handlung?",
   "min": "14rem",
   "items": [
    {
     "t": "zurück zum Subjekt",
     "k": "ac",
     "icon": "repeat",
     "p": "Die Person macht etwas <b>mit sich selbst</b>. Subjekt und Objekt sind <b>dieselbe Person</b> → Reflexivpronomen.",
     "ex": "Amara föhnt {a:sich}. (Amara föhnt Amara.)"
    },
    {
     "t": "zu einer anderen Person",
     "k": "d",
     "icon": "arrow-right",
     "p": "Die Person macht etwas mit <b>jemand anderem</b> oder mit einer Sache → normales Akkusativpronomen.",
     "ex": "Amara föhnt {a:es}. (es = das Kind)"
    }
   ],
   "foot": "Frage dich: Wen föhnt Amara? <b>Sich selbst</b> → sich. <b>Das Kind</b> → es. Genauso: Ich wasche <b>mich</b>. – Ich wasche <b>ihn</b> (den Hund)."
  },
  {
   "type": "cards",
   "title": "Drei Gruppen von reflexiven Verben",
   "min": "15rem",
   "items": [
    {
     "t": "mit oder ohne sich",
     "k": "ac",
     "icon": "toggle-left",
     "s": "das Pronomen hat eine Bedeutung",
     "p": "Diese Verben gehen auch mit einem anderen Objekt. Mit <b>sich</b> macht man es mit sich selbst.",
     "ex": "Er rasiert {a:sich}. – Er rasiert {a:seinen Opa}.",
     "ws": [
      "sich waschen",
      "sich anziehen",
      "sich umziehen",
      "sich kämmen",
      "sich rasieren",
      "sich schminken",
      "sich anmelden",
      "sich vorstellen",
      "(sich) duschen"
     ]
    },
    {
     "t": "einander (reziprok)",
     "k": "d",
     "icon": "users",
     "s": "zwei oder mehr Personen",
     "p": "Jeder macht etwas mit dem anderen: Er umarmt sie, sie umarmt ihn → <b>Sie umarmen sich.</b> Das Verb steht im Plural.",
     "ex": "Kato und Lena {v:treffen} {a:sich} im Café.",
     "ws": [
      "sich kennenlernen",
      "sich verlieben",
      "sich treffen",
      "sich sehen",
      "sich küssen",
      "sich streiten",
      "sich verabreden"
     ]
    },
    {
     "t": "immer mit sich",
     "k": "n",
     "icon": "lock",
     "s": "das Pronomen hat kaum eine Bedeutung",
     "p": "Hier kann man <b>sich</b> nicht weglassen, auch wenn es nichts Besonderes bedeutet.",
     "ex": "Ich {v:interessiere} {a:mich} für Musik.",
     "ws": [
      "sich freuen",
      "sich ärgern",
      "sich interessieren",
      "sich kümmern",
      "sich beeilen",
      "sich erholen",
      "sich erkälten",
      "sich bedanken",
      "sich beschweren",
      "sich verlaufen"
     ]
    }
   ]
  },
  {
   "type": "note",
   "title": "(sich) duschen",
   "text": "Bei duschen darf man sich weglassen. Beides ist richtig: Ich {v:dusche} {a:mich} jeden Morgen. = Ich {v:dusche} jeden Morgen. Im Wörterbuch steht das Pronomen dann in Klammern."
  },
  {
   "type": "slots",
   "title": "Wo steht das Reflexivpronomen?",
   "rows": [
    [
     [
      "Amara",
      "n",
      "Subjekt"
     ],
     [
      "zieht",
      "v",
      "Position 2"
     ],
     [
      "sich",
      "a",
      "Pronomen"
     ],
     [
      "heute",
      "x",
      ""
     ],
     [
      "um",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Heute",
      "q",
      "Position 1"
     ],
     [
      "zieht",
      "v",
      "Position 2"
     ],
     [
      "sie",
      "n",
      "Subjekt"
     ],
     [
      "sich",
      "a",
      "Pronomen"
     ],
     [
      "um",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "…, weil",
      "q",
      "Konnektor"
     ],
     [
      "sie",
      "n",
      "Subjekt"
     ],
     [
      "sich",
      "a",
      "Pronomen"
     ],
     [
      "heute",
      "x",
      ""
     ],
     [
      "umzieht",
      "vt",
      "Ende"
     ]
    ]
   ],
   "note": "Das Reflexivpronomen kommt <b>direkt nach Verb und Subjekt</b> – auch wenn etwas anderes auf Position 1 steht. Im <b>Nebensatz</b> bleibt es beim Subjekt: …, weil sie <b>sich</b> heute umzieht. Ist das Subjekt ein Nomen, darf <b>sich</b> auch davor stehen: Heute zieht <b>sich</b> meine Schwester um. / Heute zieht meine Schwester <b>sich</b> um."
  },
  {
   "type": "grid",
   "title": "Perfekt: immer mit haben",
   "head": [
    "Präsens",
    "Perfekt"
   ],
   "label": false,
   "rows": [
    [
     "Ich {v:erhole} {a:mich}.",
     "Ich {v:habe} {a:mich} {t:erholt}."
    ],
    [
     "Wir {v:verlaufen} {a:uns} im Wald.",
     "Wir {v:haben} {a:uns} im Wald {t:verlaufen}."
    ],
    [
     "Sie {v:lernen} {a:sich} im Kurs {t:kennen}.",
     "Sie {v:haben} {a:sich} im Kurs {t:kennengelernt}."
    ],
    [
     "…, weil er {a:sich} {v:ärgert}.",
     "…, weil er {a:sich} {t:geärgert} {v:hat}."
    ]
   ],
   "foot": "Reflexive Verben bilden das Perfekt <b>immer mit haben</b> – auch Verben der Bewegung: Wir <b>haben</b> uns verlaufen. Vorsicht: Er <b>ist</b> umgezogen (= neue Wohnung), aber er <b>hat sich</b> umgezogen (= neue Kleidung)."
  },
  {
   "type": "note",
   "title": "Imperativ",
   "text": "Auch im Imperativ steht das Pronomen nach dem Verb: {v:Beeil} {a:dich}! {v:Setzt} {a:euch}! {v:Setzen} Sie {a:sich}!"
  },
  {
   "type": "merk",
   "text": "er, sie, es, man, sie, Sie → {a:sich}. Alle anderen Personen → wie Akkusativ: {a:mich}, {a:dich}, {a:uns}, {a:euch}. Perfekt immer mit {v:haben}."
  }
 ],
 "examples": [
  "Ich {v:ziehe} {a:mich} schnell {t:um}.",
  "{v:Setz} {a:dich} doch zu uns!",
  "Wir {v:interessieren} {a:uns} für Fußball.",
  "Lena und Jonas {v:kennen} {a:sich} seit der Schule.",
  "Am Sonntag {v:erholen} wir {a:uns} im Garten.",
  "Ich {v:habe} {a:mich} gestern in der Altstadt {t:verlaufen}.",
  "Er bleibt zu Hause, weil er {a:sich} {t:erkältet} {v:hat}.",
  "Die Kinder {v:waschen} den Hund – danach {v:waschen} sie {a:sich}."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "fill",
   "title": "Drei Gespräche",
   "instr": "Ergänze die Reflexivpronomen.",
   "items": [
    "(Konzert) Jonas: Wo sehen wir [[uns]] vor dem Konzert?",
    "Lena: Am Eingang. Aber ich muss [[mich]] erst noch fertig machen, das dauert zwanzig Minuten.",
    "Jonas: Okay, aber beeil [[dich]] bitte! Ich will den Anfang nicht verpassen, ich freue [[mich]] seit Wochen auf die Band.",
    "(Fußball) Amara: Wo ist Kato? Das Training fängt gleich an. – Wanjiru: Er hat [[sich]] erkältet und muss [[sich]] ein paar Tage zu Hause erholen.",
    "Amara: Wie schade! Wir haben [[uns]] schon auf das Spiel mit ihm gefreut. – Wanjiru: Er hat [[sich]] am Telefon schon dreimal darüber beschwert.",
    "(Morgens) Papa: Hast du [[dich]] schon angezogen, Tumi? – Tumi: Nein, ich kämme [[mich]] gerade noch.",
    "Papa: Ich habe [[mich]] den ganzen Morgen über deine Brüder geärgert. Sie wollten [[sich]] einfach nicht beeilen. Und jetzt muss ich [[mich]] auch noch umziehen – Kaffee auf dem Hemd!"
   ],
   "source": {
    "chapter": 31,
    "exercise": "1"
   },
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Im Kurs und unter Freunden",
   "instr": "Ergänze die Reflexivpronomen.",
   "items": [
    "Herr Ali: Guten Abend! Meine Frau und ich möchten [[uns]] für den Salsakurs anmelden.",
    "Kursleiterin: Sehr gern. Haben Sie [[sich]] schon für einen Termin entschieden – Montag oder Donnerstag?",
    "Lena: Erinnert ihr [[euch]] noch an Herrn Okello, unseren alten Mathelehrer? – Jonas: Na klar! Wir sehen [[uns]] jedes Jahr beim Schulfest.",
    "Lena: Super! Wenn ihr [[euch]] das nächste Mal seht, grüßt ihn bitte von mir. – Jonas: Mache ich. Darüber freut er [[sich]] sicher sehr."
   ],
   "source": {
    "chapter": 31,
    "exercise": "2"
   },
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Akkusativ oder Reflexivpronomen?",
   "instr": "Ergänze zuerst das Akkusativpronomen (die andere Person oder Sache), dann das Reflexivpronomen.",
   "items": [
    "Ich föhne das Kind. Ich föhne [[es]]. Danach föhne ich [[mich]] selbst.",
    "Du wiegst deinen Hund. Du wiegst [[ihn]]. Dann wiegst du [[dich]] selbst.",
    "Amara schminkt ihre Schwester für die Party. Sie schminkt [[sie]]. Dann schminkt sie [[sich]] selbst.",
    "Der Trainer stellt die neue Spielerin vor. Er stellt [[sie]] vor. Dann stellt er [[sich]] selbst vor.",
    "Das Kind deckt seine Puppe zu. Es deckt [[sie]] zu. Dann deckt es [[sich]] selbst zu.",
    "Wir verstecken die Geschenke. Wir verstecken [[sie]]. Dann verstecken wir [[uns]] selbst.",
    "Die Pfleger waschen die Patienten. Sie waschen [[sie]]. Dann waschen sie [[sich]] selbst.",
    "Ihr kämmt eure Ponys. Ihr kämmt [[sie]]. Dann kämmt ihr [[euch]] selbst."
   ],
   "source": {
    "chapter": 31,
    "exercise": "3"
   },
   "perGap": true
  },
  {
   "id": "u6",
   "type": "choice",
   "title": "sich oder nichts?",
   "instr": "Braucht das Verb hier ein Reflexivpronomen? Wähle sich oder – (kein Pronomen).",
   "items": [
    "Lena ärgert ((sich|–)) oft über ihren Chef, aber sie will ((–|sich)) die Stelle nicht wechseln.",
    "Kato und Wanjiru haben ((–|sich)) drei Jahre in Kanada gelebt. – Ja, dort haben sie ((sich|–)) bei der Arbeit getroffen, schnell haben sie ((sich|–)) angefreundet, und jetzt wollen sie ((–|sich)) zusammen nach Nairobi zurückgehen.",
    "Wer füttert ((–|sich)) eure Katze, wenn ihr im Urlaub seid? – Unsere Nachbarin. Sie interessiert ((sich|–)) sehr für Tiere.",
    "Die Kinder langweilen ((sich|–)) im Auto, deshalb spielt ihr Vater ((–|sich)) mit ihnen ein Ratespiel."
   ],
   "source": {
    "chapter": 31,
    "exercise": "4"
   },
   "perGap": true
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Der Ausflug im Perfekt",
   "instr": "Schreib die Sätze im Perfekt.",
   "items": [
    {
     "q": "Kato freut sich auf den Ausflug.",
     "pre": "Kato",
     "end": ".",
     "ok": [
      "hat sich auf den Ausflug gefreut"
     ]
    },
    {
     "q": "Er erinnert sich an den Weg zum See.",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat sich an den Weg zum See erinnert"
     ]
    },
    {
     "q": "Er zieht sich schnell um.",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat sich schnell umgezogen"
     ]
    },
    {
     "q": "Kato und Lena unterhalten sich im Zug über Musik.",
     "pre": "Kato und Lena",
     "end": ".",
     "ok": [
      "haben sich im Zug über Musik unterhalten"
     ]
    },
    {
     "q": "Sie ärgern sich über den Regen.",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "haben sich über den Regen geärgert"
     ]
    },
    {
     "q": "Sie verlaufen sich im Wald.",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "haben sich im Wald verlaufen"
     ]
    },
    {
     "q": "Kato bedankt sich bei Lena und schenkt ihr eine Postkarte.",
     "pre": "Kato",
     "end": ".",
     "ok": [
      "hat sich bei Lena bedankt und ihr eine Postkarte geschenkt",
      "hat sich bei Lena bedankt und hat ihr eine Postkarte geschenkt"
     ]
    }
   ],
   "source": {
    "chapter": 31,
    "exercise": "5"
   }
  },
  {
   "id": "u4",
   "type": "order",
   "title": "Nebensätze bauen",
   "instr": "Tippe die Teile in der richtigen Reihenfolge an. Achte auf die Stelle von sich im Nebensatz.",
   "items": [
    {
     "tiles": [
      "Kato wartet noch, weil",
      "er",
      "sich",
      "duschen",
      "will"
     ],
     "end": ".",
     "ok": [
      "Kato wartet noch, weil er sich duschen will"
     ]
    },
    {
     "tiles": [
      "Amara liegt auf dem Sofa, weil",
      "sie",
      "sich",
      "nach der Arbeit",
      "ausruht"
     ],
     "end": ".",
     "ok": [
      "Amara liegt auf dem Sofa, weil sie sich nach der Arbeit ausruht"
     ]
    },
    {
     "tiles": [
      "Ich hoffe, dass",
      "die Gäste",
      "sich",
      "über das Essen",
      "gefreut",
      "haben"
     ],
     "end": ".",
     "ok": [
      "Ich hoffe, dass die Gäste sich über das Essen gefreut haben",
      "Ich hoffe, dass sich die Gäste über das Essen gefreut haben"
     ]
    },
    {
     "tiles": [
      "Wir können nicht mitkommen, weil",
      "wir",
      "uns",
      "auf die Prüfung",
      "vorbereiten",
      "müssen"
     ],
     "end": ".",
     "ok": [
      "Wir können nicht mitkommen, weil wir uns auf die Prüfung vorbereiten müssen"
     ]
    },
    {
     "tiles": [
      "Was machst du, wenn",
      "du",
      "dich",
      "im Urlaub",
      "verlaufen",
      "hast"
     ],
     "end": "?",
     "ok": [
      "Was machst du, wenn du dich im Urlaub verlaufen hast"
     ]
    },
    {
     "tiles": [
      "Wanjiru erzählt, dass",
      "sie",
      "sich",
      "im Sprachkurs",
      "kennengelernt",
      "haben"
     ],
     "end": ".",
     "ok": [
      "Wanjiru erzählt, dass sie sich im Sprachkurs kennengelernt haben"
     ]
    }
   ],
   "source": {
    "chapter": 31,
    "exercise": "6"
   }
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Ich auch!",
   "instr": "Antworte mit einem Pronomen (ich, er, sie, es, wir …) und „auch“. Achte auf die Person und das Reflexivpronomen. Beispiel: Kato lacht. Und du? → Ich lache auch.",
   "items": [
    {
     "q": "Kato erholt sich. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich erhole mich auch"
     ]
    },
    {
     "q": "Kato beeilt sich. Und Lena?",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie beeilt sich auch"
     ]
    },
    {
     "q": "Kato verabschiedet sich. Und ihr?",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir verabschieden uns auch"
     ]
    },
    {
     "q": "Kato fürchtet sich im Dunkeln. Und das Kind?",
     "pre": "",
     "end": ".",
     "ok": [
      "Es fürchtet sich auch",
      "Es fürchtet sich auch im Dunkeln",
      "Es fürchtet sich im Dunkeln auch"
     ]
    },
    {
     "q": "Kato rasiert sich. Und Herr Ali?",
     "pre": "",
     "end": ".",
     "ok": [
      "Er rasiert sich auch"
     ]
    },
    {
     "q": "Kato ruht sich aus. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich ruhe mich auch aus"
     ]
    },
    {
     "q": "Kato kämmt sich. Und ihr?",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir kämmen uns auch"
     ]
    },
    {
     "q": "Kato zieht sich um. Und Amara?",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie zieht sich auch um"
     ]
    },
    {
     "q": "Kato meldet sich ab. Und deine Eltern?",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie melden sich auch ab"
     ]
    },
    {
     "q": "Kato bedankt sich. Und Sie, Frau Lang? (Du bist Frau Lang.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bedanke mich auch"
     ]
    }
   ],
   "source": {
    "chapter": 31,
    "training": "Reflexive Verben"
   }
  }
 ],
 "speak": {
  "title": "Ich auch!",
  "intro": "Lena macht etwas – und die anderen auch. Antworte laut mit „auch“.",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Lena freut sich."
     ],
     [
      "n",
      "user-round",
      "Und du?"
     ]
    ],
    "say": "Ich {v:freue} {a:mich} auch."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Lena wäscht sich."
     ],
     [
      "n",
      "user-round",
      "Und Kato?"
     ]
    ],
    "say": "Er {v:wäscht} {a:sich} auch."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Lena setzt sich."
     ],
     [
      "n",
      "users",
      "Und ihr?"
     ]
    ],
    "say": "Wir {v:setzen} {a:uns} auch."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Lena wundert sich."
     ],
     [
      "n",
      "baby",
      "Und das Kind?"
     ]
    ],
    "say": "Es {v:wundert} {a:sich} auch."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Lena föhnt sich."
     ],
     [
      "n",
      "user-round",
      "Und Amara?"
     ]
    ],
    "say": "Sie {v:föhnt} {a:sich} auch."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Lena legt sich hin."
     ],
     [
      "n",
      "user-round",
      "Und du?"
     ]
    ],
    "say": "Ich {v:lege} {a:mich} auch {t:hin}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Lena entspannt sich."
     ],
     [
      "n",
      "users",
      "Und ihr?"
     ]
    ],
    "say": "Wir {v:entspannen} {a:uns} auch."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Lena regt sich auf."
     ],
     [
      "n",
      "user-round",
      "Und Herr Ali?"
     ]
    ],
    "say": "Er {v:regt} {a:sich} auch {t:auf}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Lena verspätet sich."
     ],
     [
      "n",
      "users",
      "Und die Kinder?"
     ]
    ],
    "say": "Sie {v:verspäten} {a:sich} auch."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Lena bewirbt sich."
     ],
     [
      "n",
      "user-round",
      "Und Sie, Herr Ali?"
     ]
    ],
    "say": "Ich {v:bewerbe} {a:mich} auch."
   }
  ]
 },
 "source": {
  "chapter": 31,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room(false) +
    `<rect x="300" y="70" width="150" height="180" rx="75" fill="var(--sky1)" stroke="var(--wood)" stroke-width="8"/><path d="M330 110q20 -24 42 -10" stroke="var(--card)" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/>` +
    `<g transform="translate(375 0)"><circle cx="0" cy="166" r="23" fill="var(--skin1)"/><path d="M-23 164Q-24 138 0 138Q24 138 23 164Q15 148 0 151Q-15 148-23 164Z" fill="var(--hair2)"/><circle cx="-8" cy="166" r="2.5" fill="var(--ink)"/><circle cx="8" cy="166" r="2.5" fill="var(--ink)"/><path d="M-7 176Q0 182 7 176" stroke="var(--ink)" stroke-width="2.2" fill="none"/><path d="M-27 254Q-27 192 0 192Q27 192 27 254" fill="var(--akk)"/></g>` +
    `<rect x="250" y="250" width="240" height="22" rx="8" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><rect x="290" y="272" width="160" height="24" fill="var(--metal)" opacity=".5"/>` +
    K.shadow(190) + K.person({ x: 190, shirt: 'var(--akk)', skin: 1, hair: 'short', armL: 'down', armR: 'up', face: 'smile',
      extra: '<rect x="28" y="-196" width="8" height="34" rx="2" fill="var(--die)" transform="rotate(20 32 -180)"/>' }) +
    K.bubble(160, 76, 'Ich *kämme* *mich*.', { tail: 'c' }),
    'Ein Mann kämmt sich vor dem Spiegel. Im Spiegel sieht man sein Gesicht.') }));
