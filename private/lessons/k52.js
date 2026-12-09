/* Kapitel 52 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 52,
 "level": "B1",
 "group": "Genau sagen: Verneinung und Ortsadverbien",
 "title": "Verneinung: nie, nichts, noch nicht, nicht mehr",
 "kicker": "Bist du schon fertig? – Noch nicht.",
 "intro": "Zu vielen positiven Wörtern gibt es ein negatives Partnerwort: <b>immer → nie</b>, <b>jemand / alle → niemand</b>, <b>etwas / alles → nichts</b>, <b>mit → ohne</b>. Und für die Zeit: <b>schon → noch nicht</b>, <b>noch → nicht mehr</b>.",
 "hero": "Bist du {e:schon} fertig? – Nein, {e:noch nicht}.",
 "lemmas": {
  "nichts": "nichts",
  "niemand": "niemand",
  "niemanden": "niemand",
  "niemandem": "niemand",
  "nie": "nie",
  "noch": "noch",
  "mehr": "mehr",
  "schon": "schon",
  "ohne": "ohne"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Positiv und negativ",
   "head": [
    "positiv",
    "negativ",
    "Beispiel positiv",
    "Beispiel negativ"
   ],
   "rows": [
    [
     "immer",
     "nie",
     "Lena kommt {e:immer} pünktlich.",
     "Jonas kommt {e:nie} pünktlich."
    ],
    [
     "jemand · alle",
     "niemand",
     "Kennst du {e:jemanden} hier? Ich kenne {e:alle}.",
     "Ich kenne {e:niemand(en)} hier."
    ],
    [
     "etwas · alles",
     "nichts",
     "Hast du {e:etwas} gekauft? – Ja, {e:alles}.",
     "Nein, ich habe {e:nichts} gekauft."
    ],
    [
     "mit",
     "ohne",
     "Ich trinke Tee {e:mit} Zucker.",
     "Ich trinke Tee {e:ohne} Zucker."
    ]
   ],
   "foot": "Im Satz steht nur <b>ein</b> Negationswort: Ich habe {e:nichts} gesehen. (Nicht: Ich habe nicht nichts gesehen.)"
  },
  {
   "type": "grid",
   "title": "Die Zeit: schon und noch",
   "head": [
    "Frage",
    "Antwort negativ",
    "Regel"
   ],
   "rows": [
    [
     "Warst du {e:schon (mal)} in Wien?",
     "Nein, in Wien war ich {e:noch nicht}. / Dort war ich {e:noch nie}.",
     "schon → noch nicht / noch nie"
    ],
    [
     "Hast du {e:schon etwas} eingepackt?",
     "Nein, ich habe {e:noch nichts} eingepackt.",
     "schon etwas → noch nichts"
    ],
    [
     "Hast du {e:schon einen} Plan?",
     "Nein, ich habe {e:noch keinen} Plan.",
     "schon ein- → noch kein-"
    ],
    [
     "Arbeitest du heute {e:noch}?",
     "Nein, ich arbeite heute {e:nicht mehr}.",
     "noch → nicht mehr"
    ],
    [
     "Willst du {e:noch etwas} trinken?",
     "Nein, ich will {e:nichts mehr} trinken.",
     "noch etwas → nichts mehr"
    ],
    [
     "Hast du {e:noch} Durst?",
     "Nein, ich habe {e:keinen} Durst {e:mehr}.",
     "noch + Nomen → kein- + Nomen + mehr"
    ]
   ],
   "label": false,
   "foot": "Bei <b>kein- … mehr</b> steht <b>mehr</b> hinter dem Nomen: keine Zeit <b>mehr</b>, kein Geld <b>mehr</b>."
  },
  {
   "type": "cards",
   "title": "Wann sage ich was?",
   "min": "14rem",
   "items": [
    {
     "t": "schon ↔ noch nicht",
     "k": "a",
     "s": "Ist es schon passiert?",
     "p": "<b>noch nicht</b> = bis jetzt nicht, aber es kommt wahrscheinlich noch.",
     "ex": "Ist das Paket {e:schon} da? – Nein, {e:noch nicht}. Es kommt morgen."
    },
    {
     "t": "noch nie",
     "k": "a",
     "s": "Ist es überhaupt schon einmal passiert?",
     "p": "<b>noch nie</b> = kein einziges Mal im ganzen Leben bis jetzt.",
     "ex": "Hast du {e:schon mal} Ski gefahren? – Nein, {e:noch nie}."
    },
    {
     "t": "noch ↔ nicht mehr",
     "k": "d",
     "s": "Geht es immer noch weiter?",
     "p": "<b>nicht mehr</b> = früher ja, jetzt nicht.",
     "ex": "Wohnst du {e:noch} in Mombasa? – Nein, {e:nicht mehr}. Jetzt wohne ich in Nairobi."
    }
   ]
  },
  {
   "type": "dialog",
   "title": "Ein kurzes Gespräch",
   "lines": [
    [
     "Amara",
     "Warst du {e:schon mal} in der neuen Kletterhalle?"
    ],
    [
     "Kato",
     "Nein, da war ich {e:noch nie}. Klettern ist {e:nichts} für mich."
    ],
    [
     "Amara",
     "Und spielst du {e:noch} Basketball?"
    ],
    [
     "Kato",
     "Nein, {e:nicht mehr}. Ich habe {e:keine} Zeit {e:mehr}."
    ]
   ],
   "foot": "Fragen mit <b>schon</b> beantwortest du negativ mit <b>noch</b> + Negationswort: <b>noch nicht</b>, <b>noch nie</b>, <b>noch nichts</b> oder <b>noch kein-</b>. Fragen mit <b>noch</b> beantwortest du mit <b>nicht mehr / kein- … mehr / nichts mehr</b>."
  },
  {
   "type": "cards",
   "title": "Pronomen: alle, niemand, etwas, alles, nichts",
   "min": "14rem",
   "items": [
    {
     "t": "allein im Satz",
     "k": "n",
     "s": "Diese Wörter sind Pronomen. Sie stehen für Personen oder Dinge.",
     "ex": "{e:Alle} sind da. {e:Niemand} fehlt. Ich verstehe {e:alles}."
    },
    {
     "t": "niemand mit Endung",
     "k": "n",
     "s": "Akkusativ niemanden, Dativ niemandem – du kannst die Endung auch weglassen.",
     "ex": "Ich sehe {e:niemand} / {e:niemanden}. Er hilft {e:niemand} / {e:niemandem}."
    },
    {
     "t": "nichts und etwas",
     "k": "n",
     "s": "Sie haben nie eine Endung.",
     "ex": "Ich habe {e:etwas} gehört. – Ich habe {e:nichts} gehört."
    }
   ]
  },
  {
   "type": "cards",
   "title": "nicht oder nichts?",
   "min": "15rem",
   "items": [
    {
     "t": "nicht",
     "k": "b",
     "s": "verneint ein Verb, ein Adjektiv oder eine Aussage",
     "ex": "Das Wasser ist {e:nicht} kalt. Ich komme heute {e:nicht}."
    },
    {
     "t": "nichts",
     "k": "b",
     "s": "= kein Ding, keine Sache (Gegenteil von etwas)",
     "ex": "Ich habe {e:nichts} gegessen. Das kostet {e:nichts}."
    }
   ],
   "foot": "Test: Kannst du „etwas“ einsetzen? Dann heißt das Negationswort <b>nichts</b>."
  },
  {
   "type": "merk",
   "text": "{e:schon} ↔ {e:noch nicht} · {e:noch} ↔ {e:nicht mehr}"
  }
 ],
 "examples": [
  "Ich habe heute {e:noch nichts} gegessen.",
  "Ist {e:jemand} zu Hause? – Nein, {e:niemand}.",
  "Wir waren {e:noch nie} in Kanada.",
  "Mein Vater raucht {e:nicht mehr}.",
  "Ich habe {e:kein} Kleingeld {e:mehr}.",
  "Sie trinkt ihren Kaffee immer {e:ohne} Milch.",
  "Hast du {e:schon} einen Termin? – Nein, {e:noch keinen}."
 ],
 "exercises": [
  {
   "id": "u2",
   "type": "fill",
   "title": "Ein Wochenende allein",
   "instr": "Ergänze: nie · niemand · nichts · ohne. Manche Wörter brauchst du zweimal.",
   "source": {
    "chapter": 52,
    "exercise": "1"
   },
   "items": [
    "Kato wollte ein ganzes Wochenende [[ohne]] Handy und Laptop verbringen.",
    "Er ist allein zu einer Hütte im Wald gewandert und hat unterwegs [[niemand|niemanden]] getroffen.",
    "In der Hütte war es ganz still. Er hat [[nichts]] gehört, nur ein paar Vögel.",
    "Dann der Schreck: Sein Proviant lag noch im Auto. Er hatte [[nichts]] zu essen dabei.",
    "„So etwas passiert mir [[nie]] wieder“, dachte er und suchte Pilze.",
    "Er war vorher noch [[nie]] so lange allein gewesen.",
    "Am Sonntagabend kam er hungrig nach Hause. [[Niemand]] hatte ihn vermisst – auch sein Handy nicht."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Noch nicht!",
   "instr": "Deine Freundin fragt vor deiner Party. Antworte negativ mit noch nicht, noch nie, noch nichts oder noch kein-. Schreib den ganzen Satz nach „Nein,“.",
   "source": {
    "chapter": 52,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Hast du schon Getränke gekauft?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe noch keine Getränke gekauft"
     ]
    },
    {
     "q": "Hast du die Nachbarn schon eingeladen?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe die Nachbarn noch nicht eingeladen",
      "ich habe noch nicht die Nachbarn eingeladen"
     ]
    },
    {
     "q": "Hast du schon einen Kuchen gebacken?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe noch keinen Kuchen gebacken"
     ]
    },
    {
     "q": "Hast du die Wohnung schon aufgeräumt?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe die Wohnung noch nicht aufgeräumt",
      "ich habe noch nicht die Wohnung aufgeräumt"
     ]
    },
    {
     "q": "Hast du für Mira schon ein Geschenk gekauft?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe für Mira noch kein Geschenk gekauft",
      "ich habe noch kein Geschenk für Mira gekauft"
     ]
    },
    {
     "q": "Warst du schon mal in dem neuen Getränkemarkt?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich war noch nie in dem neuen Getränkemarkt",
      "ich war noch nicht in dem neuen Getränkemarkt",
      "ich war noch nie im neuen Getränkemarkt",
      "ich war noch nicht im neuen Getränkemarkt"
     ]
    },
    {
     "q": "Hast du schon etwas gegessen?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe noch nichts gegessen"
     ]
    },
    {
     "q": "Hast du schon Servietten besorgt?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe noch keine Servietten besorgt"
     ]
    },
    {
     "q": "Hast du schon etwas von Jonas gehört?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe noch nichts von Jonas gehört"
     ]
    }
   ]
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Nicht mehr!",
   "instr": "Es ist spät am Abend. Antworte negativ mit nicht mehr, nichts mehr oder kein- … mehr. Schreib den ganzen Satz nach „Nein,“ und beginne mit dem Subjekt.",
   "source": {
    "chapter": 52,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Wohnst du noch in Graz?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich wohne nicht mehr in Graz"
     ]
    },
    {
     "q": "Hast du noch Durst?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe keinen Durst mehr"
     ]
    },
    {
     "q": "Spielst du noch Gitarre?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich spiele nicht mehr Gitarre",
      "ich spiele keine Gitarre mehr"
     ]
    },
    {
     "q": "Möchtest du noch etwas trinken?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich möchte nichts mehr trinken"
     ]
    },
    {
     "q": "Hast du heute noch Termine?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe heute keine Termine mehr"
     ]
    },
    {
     "q": "Arbeitet Sami noch in der Bäckerei?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "Sami arbeitet nicht mehr in der Bäckerei",
      "er arbeitet nicht mehr in der Bäckerei"
     ]
    },
    {
     "q": "Kannst du mir noch etwas erklären?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich kann dir nichts mehr erklären"
     ]
    },
    {
     "q": "Willst du heute noch fernsehen?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich will heute nicht mehr fernsehen"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Zwei Wörter fehlen",
   "instr": "Ergänze die Antwort mit zwei Wörtern. Achte auf die Frage: schon → noch + nicht / nie / kein-; noch → nicht mehr oder kein- … mehr.",
   "source": {
    "chapter": 52,
    "exercise": "4"
   },
   "items": [
    "Hast du die Rechnung schon bezahlt? – Nein, [[noch]] [[nicht]], aber ich mache es morgen.",
    "Hast du schon mal Kimchi probiert? – Nein, das habe ich [[noch]] [[nie|nicht]] probiert.",
    "Kannst du heute noch einkaufen gehen? – Tut mir leid, heute kann ich [[nicht]] [[mehr]]. Der Laden schließt gleich.",
    "Hast du die neue App schon installiert? – Nein, [[noch]] [[nicht]]. Ich habe keinen Speicherplatz.",
    "Hast du schon einen Termin beim Zahnarzt? – Nein, bis jetzt habe ich [[noch]] [[keinen]] Termin.",
    "Hast du noch Fieber? – Nein, ich habe [[kein]] Fieber [[mehr]].",
    "Gibt es noch Brot? – Nein, es gibt [[kein]] Brot [[mehr]]. Ich gehe schnell zum Bäcker."
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "nicht oder nichts?",
   "instr": "Wähle nicht oder nichts.",
   "source": {
    "chapter": 52,
    "exercise": "5"
   },
   "items": [
    "Lina trinkt ((nicht|nichts)) gern Kaffee. Im Café bestellt sie meistens ((nichts|nicht)) – nur ein Glas Wasser.",
    "Warum sagst du ((nichts|nicht))? – Ich bin ((nicht|nichts)) böse, ich bin nur müde.",
    "Der Eintritt ins Museum kostet heute ((nichts|nicht)). – Super, aber leider habe ich heute ((nicht|nichts)) viel Zeit.",
    "Ich habe dich angerufen, aber du bist ((nicht|nichts)) ans Telefon gegangen. – Sorry, ich war einkaufen. Im Kühlschrank war ((nichts|nicht)) mehr."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Frau Sonnig und Herr Grau",
   "instr": "Frau Sonnig sieht alles positiv. Herr Grau sagt immer das Gegenteil. Schreib seinen Satz mit einem Negationswort.",
   "source": {
    "chapter": 52,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Frau Sonnig: Ich bin noch fit.",
     "pre": "Herr Grau:",
     "end": ".",
     "ok": [
      "Ich bin nicht mehr fit"
     ]
    },
    {
     "q": "Frau Sonnig: Ich habe noch Geduld.",
     "pre": "Herr Grau:",
     "end": ".",
     "ok": [
      "Ich habe keine Geduld mehr"
     ]
    },
    {
     "q": "Frau Sonnig: Ich bin immer pünktlich.",
     "pre": "Herr Grau:",
     "end": ".",
     "ok": [
      "Ich bin nie pünktlich",
      "Ich bin niemals pünktlich"
     ]
    },
    {
     "q": "Frau Sonnig: Ich verstehe alles.",
     "pre": "Herr Grau:",
     "end": ".",
     "ok": [
      "Ich verstehe nichts"
     ]
    },
    {
     "q": "Frau Sonnig: Ich vertraue allen.",
     "pre": "Herr Grau:",
     "end": ".",
     "ok": [
      "Ich vertraue niemandem",
      "Ich vertraue niemand",
      "Ich vertraue keinem"
     ]
    },
    {
     "q": "Frau Sonnig: Ich war schon oft in Italien.",
     "pre": "Herr Grau:",
     "end": ".",
     "ok": [
      "Ich war noch nie in Italien",
      "Ich war nie in Italien"
     ]
    },
    {
     "q": "Frau Sonnig: Ich mache alles gern.",
     "pre": "Herr Grau:",
     "end": ".",
     "ok": [
      "Ich mache nichts gern"
     ]
    },
    {
     "q": "Frau Sonnig: Ich kenne jemanden in der Stadt.",
     "pre": "Herr Grau:",
     "end": ".",
     "ok": [
      "Ich kenne niemanden in der Stadt",
      "Ich kenne niemand in der Stadt"
     ]
    }
   ]
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Ein Gespräch über das Wandern",
   "instr": "Ergänze: noch nie · nie · niemand · nichts · keinen · mehr · ohne",
   "source": {
    "chapter": 52,
    "exercise": "7"
   },
   "items": [
    "Frau Petrović: Waren Sie schon einmal auf der Zugspitze? – Herr Okoth: Nein, ich war [[noch nie|noch nicht]] in den Alpen.",
    "Frau Petrović: Ich wandere jedes Wochenende. – Herr Okoth: Ich wandere [[nie]]. Ich liege lieber auf dem Sofa.",
    "Frau Petrović: Aber jeder wandert doch gern! – Herr Okoth: Jeder? In meiner Familie wandert [[niemand]] gern.",
    "Frau Petrović: Und was machen Sie am Wochenende? – Herr Okoth: Ich mache [[nichts]]. Ich lese und schlafe.",
    "Später in der Berghütte. Frau Petrović: Haben Sie noch Apfelstrudel? – Wirt: Nein, wir haben leider [[keinen]] Apfelstrudel [[mehr]].",
    "Wirt: Aber es gibt noch Pfannkuchen – mit Marmelade oder [[ohne]] Marmelade."
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: schon? – noch nicht!",
   "instr": "Was sagst du? Antworte negativ. Steht schon in der Frage, nimm noch nicht, noch nie, noch nichts oder noch kein-; ohne schon nimmst du nur nicht oder kein-. Schreib den ganzen Satz nach „Nein,“.",
   "source": {
    "chapter": 52,
    "training": "Negationswörter 1 (schon → noch nicht)"
   },
   "items": [
    {
     "q": "Hast du schon gefrühstückt?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe noch nicht gefrühstückt"
     ]
    },
    {
     "q": "Hast du schon Durst?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe noch keinen Durst"
     ]
    },
    {
     "q": "Warst du schon mal im Schlossmuseum?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich war noch nicht im Schlossmuseum",
      "ich war noch nie im Schlossmuseum"
     ]
    },
    {
     "q": "Hast du Malik schon getroffen?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe Malik noch nicht getroffen",
      "ich habe noch nicht Malik getroffen"
     ]
    },
    {
     "q": "Hast du schon etwas gekauft?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe noch nichts gekauft"
     ]
    },
    {
     "q": "Hast du schon etwas gehört?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe noch nichts gehört"
     ]
    },
    {
     "q": "Willst du schon ein Taxi rufen?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich will noch kein Taxi rufen",
      "ich will noch kein Taxi"
     ]
    },
    {
     "q": "Hast du schon einen Plan?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe noch keinen Plan"
     ]
    },
    {
     "q": "Möchtest du in ein anderes Café gehen?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich möchte nicht in ein anderes Café gehen",
      "ich möchte in kein anderes Café gehen"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Sprechtraining: noch? – nicht mehr!",
   "instr": "Was sagst du? Antworte negativ mit nicht mehr, nichts mehr oder kein- … mehr. Schreib den Satz nach „Nein,“ und beginne mit dem Subjekt.",
   "source": {
    "chapter": 52,
    "training": "Negationswörter 2 (noch → nicht mehr)"
   },
   "items": [
    {
     "q": "Schläfst du noch?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich schlafe nicht mehr"
     ]
    },
    {
     "q": "Hast du noch Hunger?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe keinen Hunger mehr"
     ]
    },
    {
     "q": "Kommt Wanjiru noch?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "Wanjiru kommt nicht mehr",
      "sie kommt nicht mehr"
     ]
    },
    {
     "q": "Willst du ihm noch schreiben?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich will ihm nicht mehr schreiben"
     ]
    },
    {
     "q": "Suchst du noch etwas?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich suche nichts mehr"
     ]
    },
    {
     "q": "Hast du noch Lust, Karten zu spielen?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe keine Lust mehr, Karten zu spielen",
      "ich habe keine Lust mehr"
     ]
    },
    {
     "q": "Dauert es noch lange?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "es dauert nicht mehr lange"
     ]
    },
    {
     "q": "Machst du heute noch etwas?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich mache heute nichts mehr"
     ]
    },
    {
     "q": "Hast du noch Kleingeld?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe kein Kleingeld mehr"
     ]
    },
    {
     "q": "Fährst du heute noch in die Stadt?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich fahre heute nicht mehr in die Stadt"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Nein – genau gesagt",
  "intro": "Antworte negativ. Auf schon antwortest du mit noch + Negationswort (noch nichts, noch kein-, noch nie …), auf noch mit einer Form mit mehr – zum Beispiel keine Zeit mehr.",
  "altLabel": "Auch möglich",
  "items": [
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du schon geduscht?"
     ]
    ],
    "say": "Nein, ich habe {e:noch nicht} geduscht."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du schon Fieber gemessen?"
     ]
    ],
    "say": "Nein, ich habe {e:noch nicht} Fieber gemessen.",
    "alt": "Nein, {e:noch nicht}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Warst du schon mal in Sansibar?"
     ]
    ],
    "say": "Nein, ich war {e:noch nie} in Sansibar.",
    "alt": "Nein, in Sansibar war ich {e:noch nicht}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du Emma schon angerufen?"
     ]
    ],
    "say": "Nein, ich habe Emma {e:noch nicht} angerufen."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du schon etwas geplant?"
     ]
    ],
    "say": "Nein, ich habe {e:noch nichts} geplant."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du schon etwas gespart?"
     ]
    ],
    "say": "Nein, ich habe {e:noch nichts} gespart."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du schon ein Ticket?"
     ]
    ],
    "say": "Nein, ich habe {e:noch kein} Ticket."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du schon eine Antwort?"
     ]
    ],
    "say": "Nein, ich habe {e:noch keine} Antwort."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Willst du schon einen Nachtisch?"
     ]
    ],
    "say": "Nein, ich will {e:noch keinen} Nachtisch."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Lernst du noch Spanisch?"
     ]
    ],
    "say": "Nein, ich lerne {e:nicht mehr} Spanisch.",
    "alt": "Nein, ich lerne {e:kein} Spanisch {e:mehr}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du noch Kopfschmerzen?"
     ]
    ],
    "say": "Nein, ich habe {e:keine} Kopfschmerzen {e:mehr}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Ist Lena noch im Büro?"
     ]
    ],
    "say": "Nein, Lena ist {e:nicht mehr} im Büro.",
    "alt": "Nein, sie ist {e:nicht mehr} im Büro."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Musst du heute noch arbeiten?"
     ]
    ],
    "say": "Nein, ich muss heute {e:nicht mehr} arbeiten."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Isst du noch etwas?"
     ]
    ],
    "say": "Nein, ich esse {e:nichts mehr}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du noch Fragen?"
     ]
    ],
    "say": "Nein, ich habe {e:keine} Fragen {e:mehr}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Hast du noch Akku?"
     ]
    ],
    "say": "Nein, ich habe {e:keinen} Akku {e:mehr}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Brauchst du das Auto noch?"
     ]
    ],
    "say": "Nein, ich brauche das Auto {e:nicht mehr}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Siehst du noch etwas?"
     ]
    ],
    "say": "Nein, ich sehe {e:nichts mehr}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Gehst du heute noch tanzen?"
     ]
    ],
    "say": "Nein, ich gehe heute {e:nicht mehr} tanzen."
   }
  ]
 },
 "source": {
  "chapter": 52,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => {
    const pt = (x, t, c, sub) => `<circle cx="${x}" cy="180" r="12" fill="var(--${c})"/><text x="${x}" y="226" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="22" fill="var(--${c})">${t}</text><text x="${x}" y="250" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" fill="var(--mut)">${sub}</text>`;
    return K.svg(`<rect width="520" height="360" fill="var(--sky1)"/><path d="M40 180H480" stroke="var(--ink)" stroke-width="4"/><path d="M470 170l14 10l-14 10" fill="var(--ink)"/>` +
      `<rect x="200" y="160" width="120" height="40" rx="20" fill="var(--sun)" opacity=".35"/><text x="260" y="284" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="800" fill="var(--ink)">JETZT</text>` +
      pt(100, 'noch nicht', 'die', 'Es kommt später.') + pt(260, 'schon / noch', 'akk', 'Es ist jetzt so.') + pt(420, 'nicht mehr', 'der', 'Es ist vorbei.') +
      `<path d="M100 130V100" stroke="var(--hill1)" stroke-width="5" stroke-linecap="round"/><ellipse cx="88" cy="98" rx="12" ry="6" fill="var(--hill1)" transform="rotate(-30 88 98)"/><ellipse cx="112" cy="94" rx="12" ry="6" fill="var(--hill1)" transform="rotate(30 112 94)"/>` + K.tree(260, 140, .45) + `<ellipse cx="420" cy="104" rx="20" ry="10" fill="var(--nom)" transform="rotate(-35 420 104)"/><path d="M404 116L436 92" stroke="var(--wood)" stroke-width="2"/>`,
      'Eine Zeitlinie: noch nicht (später), schon und noch (jetzt), nicht mehr (vorbei).');
  } }));
