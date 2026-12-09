/* Kapitel 57 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 57,
 "level": "B1",
 "group": "Verben genauer",
 "title": "Verben mit Präfix: trennbar oder untrennbar?",
 "kicker": "Ich mache auf – ich verkaufe.",
 "intro": "Viele Verben haben ein Präfix vor dem Verb. Manche Präfixe trennen sich vom Verb und gehen ans Satzende: Ich <b>mache</b> das Fenster <b>auf</b>. Andere bleiben immer fest am Verb: Ich <b>verkaufe</b> mein Fahrrad. Das Präfix entscheidet – und auch die Formen im Perfekt und mit zu.",
 "hero": "Ich {v:kaufe} heute {t:ein} – du {v:bestellst} Pizza!",
 "lemmas": {
  "kaufe": "einkaufen",
  "bestellst": "bestellen",
  "mache": "aufmachen",
  "verkaufe": "verkaufen",
  "aufgemacht": "aufmachen",
  "verkauft": "verkaufen",
  "aufzumachen": "aufmachen",
  "eingestiegen": "einsteigen",
  "verstanden": "verstehen",
  "steige": "einsteigen"
 },
 "understand": [
  {
   "type": "slots",
   "title": "Die Schere: Das Präfix wandert ans Ende",
   "rows": [
    [
     [
      "Ich",
      "n",
      "Subjekt"
     ],
     [
      "mache",
      "v",
      "Position 2"
     ],
     [
      "auf",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Ich",
      "n",
      "Subjekt"
     ],
     [
      "mache",
      "v",
      "Position 2"
     ],
     [
      "jetzt",
      "x",
      ""
     ],
     [
      "auf",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Ich",
      "n",
      "Subjekt"
     ],
     [
      "mache",
      "v",
      "Position 2"
     ],
     [
      "jetzt",
      "x",
      ""
     ],
     [
      "das Fenster",
      "a",
      "Akkusativ"
     ],
     [
      "auf",
      "vt",
      "Ende"
     ]
    ]
   ],
   "note": "Bei einem trennbaren Verb steht der Teil mit der Endung auf <b>Position 2</b>, das Präfix ganz am <b>Ende</b>. Alles andere kommt dazwischen. Der Satz wird länger, aber das Präfix bleibt am Ende – wie die zwei Hälften einer offenen Schere."
  },
  {
   "type": "cards",
   "title": "Das Präfix entscheidet",
   "min": "14rem",
   "items": [
    {
     "t": "trennbar",
     "s": "Präfix betont: AUFmachen",
     "k": "ac",
     "icon": "scissors",
     "p": "Häufige Präfixe: ab-, an-, auf-, aus-, bei-, ein-, fern-, fest-, her-, hin-, los-, mit-, nach-, vor-, weg-, zu-, zurück-, zusammen- … Viele sehen aus wie eine Präposition oder ein Adverb.",
     "ex": "Der Zug {v:fährt} um acht Uhr {t:ab}."
    },
    {
     "t": "untrennbar",
     "s": "Präfix unbetont: verKAUfen",
     "k": "f",
     "icon": "link",
     "p": "Diese Präfixe bleiben immer fest am Verb: ver-, be-, ent-, er-, zer-, ge-, emp- (und auch miss-). Sie sind nie betont und stehen nie allein.",
     "ex": "Leider {v:verspätet} sich der Zug heute."
    }
   ],
   "foot": "Hör auf die Betonung: {e:AN}rufen, {e:AUS}schlafen, {e:MIT}nehmen – aber be{e:ZAH}len, ver{e:STE}hen, emp{e:FEH}len."
  },
  {
   "type": "merk",
   "text": "Die sieben untrennbaren Präfixe: ver-, be-, ent-, er-, zer-, ge-, emp-. Mit ihnen bleibt das Verb in jeder Form ein Wort."
  },
  {
   "type": "grid",
   "title": "Ein trennbares und ein untrennbares Verb in allen Formen",
   "head": [
    "",
    "trennbar: aufmachen",
    "untrennbar: verkaufen"
   ],
   "rows": [
    [
     "Präsens",
     "Ich {v:mache} das Fenster {t:auf}.",
     "Ich {v:verkaufe} mein Fahrrad."
    ],
    [
     "Präteritum",
     "Ich {v:machte} das Fenster {t:auf}.",
     "Ich {v:verkaufte} mein Fahrrad."
    ],
    [
     "Perfekt",
     "Ich habe das Fenster {t:aufgemacht}.",
     "Ich habe mein Fahrrad {t:verkauft}."
    ],
    [
     "mit Modalverb",
     "Ich will das Fenster {t:aufmachen}.",
     "Ich will mein Fahrrad {t:verkaufen}."
    ],
    [
     "im Nebensatz",
     "Es wird kalt, weil ich das Fenster {t:aufmache}.",
     "Ich bin traurig, weil ich mein Fahrrad {t:verkaufe}."
    ],
    [
     "zu + Infinitiv",
     "Vergiss nicht, das Fenster {t:aufzumachen}.",
     "Es ist schwer, mein Fahrrad {t:zu verkaufen}."
    ],
    [
     "Imperativ",
     "{v:Mach} bitte das Fenster {t:auf}!",
     "{v:Verkauf} doch dein Fahrrad!"
    ]
   ],
   "foot": "Getrennt wird nur, wenn das Verb auf Position 2 (oder in der Frage und im Imperativ auf Position 1) steht: im Präsens, im Präteritum und im Imperativ. Steht das Verb am Satzende – mit Modalverb, im Nebensatz, mit zu – schreibt man es zusammen."
  },
  {
   "type": "cards",
   "title": "Wohin kommen ge- und zu?",
   "min": "13rem",
   "items": [
    {
     "t": "Perfekt trennbar",
     "k": "ac",
     "p": "ge- steht <b>zwischen</b> Präfix und Verb.",
     "ex": "auf{e:ge}macht, ein{e:ge}stiegen, an{e:ge}kommen"
    },
    {
     "t": "Perfekt untrennbar",
     "k": "f",
     "p": "<b>Kein ge-</b>: Das Präfix steht schon vorne.",
     "ex": "verkauft, bezahlt, verstanden, entschieden"
    },
    {
     "t": "zu + Infinitiv trennbar",
     "k": "ac",
     "p": "zu steht in der Mitte – alles ist <b>ein</b> Wort.",
     "ex": "auf{e:zu}machen, ab{e:zu}holen, ein{e:zu}kaufen"
    },
    {
     "t": "zu + Infinitiv untrennbar",
     "k": "f",
     "p": "zu steht <b>vor</b> dem Verb – zwei Wörter.",
     "ex": "{e:zu} verkaufen, {e:zu} bezahlen, {e:zu} erklären"
    }
   ]
  },
  {
   "type": "grid",
   "title": "Unregelmäßige Verben: Das Präfix ändert die Form nicht",
   "head": [
    "Grundverb",
    "Partizip",
    "trennbar",
    "untrennbar"
   ],
   "rows": [
    [
     "steigen",
     "gestiegen",
     "eingestiegen",
     "bestiegen"
    ],
    [
     "springen",
     "gesprungen",
     "angesprungen",
     "zersprungen"
    ],
    [
     "scheiden",
     "geschieden",
     "ausgeschieden",
     "entschieden"
    ],
    [
     "fahren",
     "gefahren",
     "abgefahren",
     "erfahren"
    ],
    [
     "halten",
     "gehalten",
     "angehalten",
     "erhalten"
    ],
    [
     "kommen",
     "gekommen",
     "angekommen",
     "bekommen"
    ],
    [
     "stehen",
     "gestanden",
     "aufgestanden",
     "verstanden"
    ],
    [
     "sprechen",
     "gesprochen",
     "angesprochen",
     "versprochen"
    ],
    [
     "schlafen",
     "geschlafen",
     "eingeschlafen",
     "verschlafen"
    ]
   ],
   "foot": "Das Grundverb bestimmt die Form: Ist <b>stehen</b> unregelmäßig, sind auch aufstehen und verstehen unregelmäßig. Trennbar: Präfix + ge + Partizip. Untrennbar: Präfix + Partizip ohne ge."
  },
  {
   "type": "note",
   "title": "Häufige Frage: Warum nicht „Ich kaufe mein Fahrrad ver“?",
   "text": "Man sagt: Ich {v:kaufe} am Samstag Brot {t:ein}. Aber man sagt nie: Ich kaufe mein Fahrrad ver. ein- ist ein trennbares Präfix, ver- ist untrennbar. Richtig ist also: Ich {v:verkaufe} mein Fahrrad. Ob ein Verb sich trennt, hängt nur vom Präfix ab – nicht vom Grundverb."
  },
  {
   "type": "cards",
   "title": "Extra: Präfixe, die beides sein können",
   "min": "14rem",
   "items": [
    {
     "t": "trennbar (betont)",
     "k": "ac",
     "p": "Oft die wörtliche, konkrete Bedeutung.",
     "ex": "Die Fähre {v:setzt} uns ans andere Ufer {t:über}. ({e:ÜBER}setzen)"
    },
    {
     "t": "untrennbar (unbetont)",
     "k": "f",
     "p": "Oft eine übertragene Bedeutung.",
     "ex": "Kato {v:übersetzt} den Brief ins Englische. (über{e:SET}zen)"
    }
   ],
   "foot": "So funktionieren auch über-, unter-, um-, durch- und wieder-. Achtung: <b>unterschreiben</b> und <b>wiederholen</b> (noch einmal sagen) sind untrennbar: Ich {v:unterschreibe} den Vertrag. Wir {v:wiederholen} die Wörter."
  }
 ],
 "examples": [
  "Der Film {v:fängt} um acht Uhr {t:an}.",
  "Ich {v:bezahle} heute das Essen.",
  "Wir haben gestern lange {t:ferngesehen}.",
  "Hast du die Aufgabe {t:verstanden}?",
  "Kannst du mich morgen {t:abholen}?",
  "Ich hoffe, dass der Bus pünktlich {t:ankommt}.",
  "Es ist nicht leicht, früh {t:aufzustehen}.",
  "{v:Nimm} doch einen Schirm {t:mit}!"
 ],
 "exercises": [
  {
   "id": "u2",
   "type": "choice",
   "title": "Trennen oder nicht?",
   "instr": "Ist das Verb trennbar oder untrennbar? Achte auf das Präfix.",
   "source": {
    "chapter": 57,
    "exercise": "1a"
   },
   "items": [
    "verkaufen: ((untrennbar|trennbar))",
    "zumachen: ((trennbar|untrennbar))",
    "beginnen: ((untrennbar|trennbar))",
    "mitnehmen: ((trennbar|untrennbar))",
    "entdecken: ((untrennbar|trennbar))",
    "fernsehen: ((trennbar|untrennbar))",
    "gehören: ((untrennbar|trennbar))",
    "zerbrechen: ((untrennbar|trennbar))",
    "ausschlafen: ((trennbar|untrennbar))",
    "empfangen: ((untrennbar|trennbar))",
    "vorlesen: ((trennbar|untrennbar))",
    "erklären: ((untrennbar|trennbar))"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Sätze im Präsens",
   "instr": "Schreib Sätze im Präsens mit „ich“. Trennt sich das Verb?",
   "source": {
    "chapter": 57,
    "exercise": "1b"
   },
   "items": [
    {
     "q": "zumachen • die Tür",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "mache die Tür zu"
     ]
    },
    {
     "q": "verkaufen • mein altes Handy",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "verkaufe mein altes Handy"
     ]
    },
    {
     "q": "mitnehmen • einen Regenschirm",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "nehme einen Regenschirm mit"
     ]
    },
    {
     "q": "beginnen • den Kurs",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "beginne den Kurs"
     ]
    },
    {
     "q": "vorlesen • den Kindern eine Geschichte",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "lese den Kindern eine Geschichte vor"
     ]
    },
    {
     "q": "entdecken • einen Fehler",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "entdecke einen Fehler"
     ]
    },
    {
     "q": "abholen • meine Schwester am Bahnhof",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "hole meine Schwester am Bahnhof ab",
      "hole am Bahnhof meine Schwester ab"
     ]
    },
    {
     "q": "ausschalten • den Fernseher",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "schalte den Fernseher aus"
     ]
    },
    {
     "q": "empfehlen • meiner Freundin ein Café",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "empfehle meiner Freundin ein Café"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "fill",
   "title": "Der Umzugstag",
   "instr": "Kato erzählt von seinem Umzug. Ergänze das Partizip Perfekt. Trennbar mit ge in der Mitte – oder untrennbar ohne ge?",
   "source": {
    "chapter": 57,
    "exercise": "2"
   },
   "items": [
    "Am Samstag bin ich schon um fünf Uhr [[aufgewacht]] (aufwachen) und habe die letzten Kisten [[eingepackt]] (einpacken).",
    "Um sieben ist mein Bruder mit dem Transporter [[vorgefahren]] (vorfahren).",
    "Leider hat er den Schlüssel für die neue Wohnung [[vergessen]] (vergessen), also ist er noch einmal [[umgekehrt]] (umkehren).",
    "Inzwischen habe ich das Bett [[abgebaut]] (abbauen) und die Lampen [[abgenommen]] (abnehmen).",
    "Meine Nachbarin hat uns Kaffee [[vorbeigebracht]] (vorbeibringen).",
    "Um zehn haben wir den Transporter [[beladen]] (beladen).",
    "Unterwegs ist plötzlich der Motor [[ausgegangen]] (ausgehen), und wir haben den Pannendienst [[benachrichtigt]] (benachrichtigen).",
    "Der Mechaniker hat das Problem sofort [[erkannt]] (erkennen) und ein neues Kabel [[eingebaut]] (einbauen).",
    "Am Nachmittag sind wir endlich in die neue Wohnung [[eingezogen]] (einziehen).",
    "Am Abend habe ich für alle Helfer Pizza [[bestellt]] (bestellen), und danach bin ich sofort [[eingeschlafen]] (einschlafen)."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Nebensätze mit wenn",
   "instr": "Verbinde die Sätze mit „wenn“. Der Hauptsatz steht schon da. Wohin kommt das Verb im Nebensatz?",
   "source": {
    "chapter": 57,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Meine Katze freut sich. Ich komme nach Hause zurück.",
     "pre": "Meine Katze freut sich,",
     "end": ".",
     "ok": [
      "wenn ich nach Hause zurückkomme",
      "wenn ich zurück nach Hause komme"
     ]
    },
    {
     "q": "Es ist nett. Du meldest dich vorher an.",
     "pre": "Es ist nett,",
     "end": ".",
     "ok": [
      "wenn du dich vorher anmeldest"
     ]
    },
    {
     "q": "Wir freuen uns. Ihr besucht uns bald.",
     "pre": "Wir freuen uns,",
     "end": ".",
     "ok": [
      "wenn ihr uns bald besucht"
     ]
    },
    {
     "q": "Ich bin nervös. Der Zug fährt gleich ab.",
     "pre": "Ich bin nervös,",
     "end": ".",
     "ok": [
      "wenn der Zug gleich abfährt"
     ]
    },
    {
     "q": "Man spart Strom. Man schaltet das Licht aus.",
     "pre": "Man spart Strom,",
     "end": ".",
     "ok": [
      "wenn man das Licht ausschaltet"
     ]
    },
    {
     "q": "Ich werde sauer. Mein Bruder isst meine Schokolade auf.",
     "pre": "Ich werde sauer,",
     "end": ".",
     "ok": [
      "wenn mein Bruder meine Schokolade aufisst"
     ]
    },
    {
     "q": "Die Lehrerin ist zufrieden. Wir verstehen die Regel.",
     "pre": "Die Lehrerin ist zufrieden,",
     "end": ".",
     "ok": [
      "wenn wir die Regel verstehen"
     ]
    },
    {
     "q": "Lena ist glücklich. Sie bekommt eine Postkarte.",
     "pre": "Lena ist glücklich,",
     "end": ".",
     "ok": [
      "wenn sie eine Postkarte bekommt"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Keine Zeit!",
   "instr": "Jonas hat heute zu viel zu tun. Ergänze den Satz mit zu + Infinitiv. Wohin kommt „zu“?",
   "source": {
    "chapter": 57,
    "exercise": "4"
   },
   "items": [
    {
     "q": "abwaschen",
     "pre": "Ich habe heute keine Zeit,",
     "end": ".",
     "ok": [
      "abzuwaschen"
     ]
    },
    {
     "q": "den Müll rausbringen",
     "pre": "Ich habe heute keine Zeit,",
     "end": ".",
     "ok": [
      "den Müll rauszubringen",
      "den Müll herauszubringen",
      "den Müll hinauszubringen"
     ]
    },
    {
     "q": "die Rechnungen bezahlen",
     "pre": "Ich habe heute keine Zeit,",
     "end": ".",
     "ok": [
      "die Rechnungen zu bezahlen"
     ]
    },
    {
     "q": "meine Oma besuchen",
     "pre": "Ich habe heute keine Zeit,",
     "end": ".",
     "ok": [
      "meine Oma zu besuchen"
     ]
    },
    {
     "q": "die Blumen gießen",
     "pre": "Ich habe heute keine Zeit,",
     "end": ".",
     "ok": [
      "die Blumen zu gießen"
     ]
    },
    {
     "q": "den Hund ausführen",
     "pre": "Ich habe heute keine Zeit,",
     "end": ".",
     "ok": [
      "den Hund auszuführen"
     ]
    },
    {
     "q": "das Formular ausfüllen",
     "pre": "Ich habe heute keine Zeit,",
     "end": ".",
     "ok": [
      "das Formular auszufüllen"
     ]
    },
    {
     "q": "die Kinder vom Sport abholen",
     "pre": "Ich habe heute keine Zeit,",
     "end": ".",
     "ok": [
      "die Kinder vom Sport abzuholen"
     ]
    },
    {
     "q": "die E-Mails beantworten",
     "pre": "Ich habe heute keine Zeit,",
     "end": ".",
     "ok": [
      "die E-Mails zu beantworten"
     ]
    },
    {
     "q": "meinen Koffer auspacken",
     "pre": "Ich habe heute keine Zeit,",
     "end": ".",
     "ok": [
      "meinen Koffer auszupacken"
     ]
    },
    {
     "q": "mich umziehen",
     "pre": "Ich habe heute keine Zeit,",
     "end": ".",
     "ok": [
      "mich umzuziehen"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "fill",
   "title": "Das Konzert",
   "instr": "Wanjiru erzählt. Welche Form passt: Präsens, Partizip Perfekt oder zu + Infinitiv? Ergänze. Im Präsens brauchen trennbare Verben zwei Lücken.",
   "source": {
    "chapter": 57,
    "exercise": "5"
   },
   "items": [
    "Amara hat mich gefragt, ob ich Lust habe, mit ihr zu einem Konzert nach Hamburg [[mitzufahren]] (mitfahren). Natürlich habe ich sofort [[zugesagt]] (zusagen).",
    "Sie hat die Tickets im Internet [[bestellt]] (bestellen) und mir den Plan [[erklärt]] (erklären):",
    "„Am Samstag [[hole]] ich dich um sieben [[ab]] (abholen). In Köln [[steigen]] wir in den ICE [[um]] (umsteigen). Nach dem Konzert [[übernachten]] (übernachten) wir bei meinem Onkel.“",
    "Am Samstagmorgen habe ich [[verschlafen]] (verschlafen)! Ich hatte vergessen, den Wecker [[einzuschalten]] (einschalten).",
    "Amara hat mich mit dem Handy [[aufgeweckt]] (aufwecken). Ich habe mich in fünf Minuten [[angezogen]] (anziehen) und bin zu ihrem Auto [[hinuntergerannt]] (hinunterrennen).",
    "Am Bahnhof hat uns eine Durchsage [[erschreckt]] (erschrecken): Der Zug fällt aus! Wir haben beschlossen, mit dem Bus [[weiterzufahren]] (weiterfahren).",
    "Der Bus ist erst nach einer Stunde [[eingetroffen]] (eintreffen), und wir sind zehn Minuten vor dem Konzert [[angekommen]] (ankommen).",
    "Zum Glück hat die Band erst um neun [[angefangen]] (anfangen), und wir haben jede Minute [[genossen]] (genießen).",
    "Nächstes Mal [[stelle]] ich zwei Wecker [[ein]] (einstellen). Und wenn Amara mich wieder [[einlädt]] (einladen), [[sage]] ich natürlich sofort [[zu]] (zusagen)!"
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Nein!",
   "instr": "Antworte mit „Nein“ – ohne Modalverb, im Präsens. Wohin kommt „nicht“?",
   "source": {
    "chapter": 57,
    "training": "Trennbare und untrennbare Verben"
   },
   "items": [
    {
     "q": "Musst du abwaschen?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "wasche nicht ab"
     ]
    },
    {
     "q": "Willst du das verkaufen?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "verkaufe das nicht",
      "verkaufe es nicht"
     ]
    },
    {
     "q": "Kannst du mitkommen?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "komme nicht mit"
     ]
    },
    {
     "q": "Musst du das unterschreiben?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "unterschreibe das nicht",
      "unterschreibe es nicht"
     ]
    },
    {
     "q": "Willst du heute ausgehen?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "gehe heute nicht aus"
     ]
    },
    {
     "q": "Kannst du das übersetzen?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "übersetze das nicht",
      "übersetze es nicht"
     ]
    },
    {
     "q": "Musst du zurückrufen?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "rufe nicht zurück"
     ]
    },
    {
     "q": "Willst du das besprechen?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "bespreche das nicht",
      "bespreche es nicht"
     ]
    },
    {
     "q": "Musst du in Köln umsteigen?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "steige in Köln nicht um",
      "steige nicht in Köln um"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Nein, mache ich nicht!",
  "intro": "Jemand fragt mit einem Modalverb. Antworte mit Nein – ohne Modalverb.",
  "items": [
   {
    "cue": [
     [
      "x",
      "alarm-clock",
      "Musst du morgen früh aufstehen?"
     ]
    ],
    "say": "Nein, ich {v:stehe} morgen nicht früh {t:auf}."
   },
   {
    "cue": [
     [
      "x",
      "car",
      "Willst du dein Auto verkaufen?"
     ]
    ],
    "say": "Nein, ich {v:verkaufe} mein Auto nicht."
   },
   {
    "cue": [
     [
      "x",
      "door-closed",
      "Kannst du die Tür zumachen?"
     ]
    ],
    "say": "Nein, ich {v:mache} die Tür nicht {t:zu}."
   },
   {
    "cue": [
     [
      "x",
      "receipt",
      "Musst du die Rechnung bezahlen?"
     ]
    ],
    "say": "Nein, ich {v:bezahle} die Rechnung nicht."
   },
   {
    "cue": [
     [
      "x",
      "tv",
      "Willst du fernsehen?"
     ]
    ],
    "say": "Nein, ich {v:sehe} nicht {t:fern}."
   },
   {
    "cue": [
     [
      "x",
      "book-open",
      "Kannst du das Wort erklären?"
     ]
    ],
    "say": "Nein, ich {v:erkläre} das Wort nicht."
   },
   {
    "cue": [
     [
      "x",
      "trash-2",
      "Musst du den Müll rausbringen?"
     ]
    ],
    "say": "Nein, ich {v:bringe} den Müll nicht {t:raus}."
   },
   {
    "cue": [
     [
      "x",
      "file-x",
      "Willst du den Brief zerreißen?"
     ]
    ],
    "say": "Nein, ich {v:zerreiße} den Brief nicht."
   },
   {
    "cue": [
     [
      "x",
      "school",
      "Kannst du die Kinder abholen?"
     ]
    ],
    "say": "Nein, ich {v:hole} die Kinder nicht {t:ab}."
   }
  ]
 },
 "source": {
  "chapter": 57,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room() +
    `<g transform="translate(380 240)"><rect x="-70" y="-14" width="140" height="22" rx="4" fill="var(--wood)"/><rect x="-70" y="-24" width="140" height="14" rx="4" fill="var(--floor)"/><text x="0" y="2" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="var(--card)">PIZZA</text></g>` +
    K.shadow(140) + K.person({ x: 140, shirt: 'var(--das)', skin: 3, hair: 'short', hc: 'var(--hair2)', armL: 'down', armR: 'down',
      extra: '<path d="M-40 -76h26l3 38h-32z" fill="var(--sun)" stroke="var(--line)"/><circle cx="-27" cy="-84" r="7" fill="var(--die)"/><path d="M14 -76h26l3 38h-32z" fill="var(--card)" stroke="var(--line)"/><rect x="22" y="-96" width="7" height="22" fill="var(--das)"/>' }) +
    K.shadow(380) + K.person({ x: 380, y: 326, shirt: 'var(--die)', skin: 1, hair: 'bun', armL: 'front', armR: 'front', face: 'open' }) +
    K.bubble(130, 88, 'Ich *kaufe* *ein*!', { tail: 'c' }) + K.bubble(392, 110, 'Ich *bestelle* Pizza!', { tail: 'c' }),
    'Ein Mann kommt mit Einkaufstaschen nach Hause. Eine Frau hält eine Pizzaschachtel: Ich bestelle Pizza!') }));
