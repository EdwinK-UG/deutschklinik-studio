/* Kapitel 59 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 148,
 "level": "B2",
 "group": "Indirekte Rede",
 "title": "Indirekte Rede in der Gegenwart: Konjunktiv I und Ersatzformen",
 "kicker": "Sie sagt, sie habe keine Zeit.",
 "intro": "Wenn du wiedergibst, was jemand gesagt hat, kannst du den Indikativ benutzen oder den Konjunktiv I. Der Konjunktiv zeigt: Das sind nicht meine Worte. Du lernst die Formen, die Ersatzformen mit Konjunktiv II und die indirekte Frage.",
 "hero": "Die Trainerin meint, das Team sei gut vorbereitet.",
 "scene": {
  "kind": "reported-speech",
  "bubble": "Sie sagt: „Ich habe keine Zeit.“",
  "label": "Zitat und Bericht",
  "alt": "Eine Frau sagt: „Ich habe keine Zeit.“ Ein Kollege berichtet: Sie sagt, sie habe keine Zeit.",
  "direct": "Ich habe keine Zeit.",
  "reported": "Sie habe keine Zeit."
 },
 "understand": [
  {
   "type": "cards",
   "title": "Indikativ oder Konjunktiv?",
   "items": [
    {
     "t": "Indikativ",
     "k": "alltäglich, neutral",
     "s": "Im Gespräch gibt man fremde Aussagen oft im Indikativ wieder, mit oder ohne dass.",
     "ex": "Jonas sagt, dass der Zug Verspätung hat. / Jonas sagt, der Zug hat Verspätung.",
     "icon": "message-circle"
    },
    {
     "t": "Konjunktiv",
     "k": "Abstand, Neutralität",
     "s": "Der Konjunktiv zeigt deutlich: Ich gebe nur weiter, was jemand anderes sagt – ich übernehme keine Verantwortung dafür. Darum steht er vor allem in Zeitungen, Nachrichten, Protokollen und Berichten.",
     "ex": "Der Bahnsprecher erklärte, der Zug habe Verspätung.",
     "icon": "newspaper"
    }
   ],
   "scene": {
    "kind": "reported-speech",
    "bubble": "Der Sprecher erklärt, der Zug *habe* Verspätung.",
    "label": "Konjunktiv I = Distanz",
    "alt": "Ein Bahnsprecher am Mikrofon, daneben ein Reporter, der mitschreibt.",
    "direct": "Der Zug hat Verspätung.",
    "reported": "Der Zug habe Verspätung."
   }
  },
  {
   "type": "grid",
   "title": "Konjunktiv I: Stamm + Endung",
   "head": [
    "Person",
    "Konjunktiv I (fragen)",
    "eindeutig?",
    "Ersatz: Konjunktiv II"
   ],
   "rows": [
    [
     "ich",
     "frag{e:e}",
     "nein (= Indikativ)",
     "würde fragen"
    ],
    [
     "du",
     "frag{e:est}",
     "veraltet",
     "würdest fragen"
    ],
    [
     "er / sie / es",
     "frag{e:e}",
     "ja",
     "–"
    ],
    [
     "wir",
     "frag{e:en}",
     "nein",
     "würden fragen"
    ],
    [
     "ihr",
     "frag{e:et}",
     "veraltet",
     "würdet fragen"
    ],
    [
     "sie / Sie",
     "frag{e:en}",
     "nein",
     "würden fragen"
    ]
   ],
   "foot": "Der Konjunktiv I entsteht aus dem Infinitivstamm und den Endungen -e, -est, -e, -en, -et, -en. Wo er wie der Indikativ aussieht, nimmt man den Konjunktiv II: bei starken und häufigen Verben die einfache Form (ich ginge, wir kämen), sonst würde + Infinitiv. Merke: Nur in der 3. Person Singular ist der Konjunktiv I immer möglich."
  },
  {
   "type": "grid",
   "title": "Modalverben und sein",
   "head": [
    "Person",
    "können",
    "sein"
   ],
   "rows": [
    [
     "ich",
     "könn{e:e}",
     "sei"
    ],
    [
     "du",
     "könntest (Ersatz)",
     "wär(e)st (Ersatz; seist ist selten)"
    ],
    [
     "er / sie / es",
     "könn{e:e}",
     "sei"
    ],
    [
     "wir",
     "könnten (Ersatz)",
     "sei{e:en}"
    ],
    [
     "ihr",
     "könntet (Ersatz)",
     "wär(e)t (Ersatz)"
    ],
    [
     "sie / Sie",
     "könnten (Ersatz)",
     "sei{e:en}"
    ]
   ],
   "foot": "Modalverben bilden den Konjunktiv I ohne Umlaut: er dürfe, sie müsse, man solle, sie wolle, er möge. Bei ich unterscheidet er sich vom Indikativ (ich könne – ich kann). sein hat eigene Formen, die fast überall eindeutig sind – im Singular sei, im Plural seien."
  },
  {
   "type": "grid",
   "title": "Futur und Passiv: werden wechselt",
   "head": [
    "direkt",
    "indirekt (3. Person Singular)",
    "indirekt (Plural)"
   ],
   "rows": [
    [
     "„Die Ware wird morgen geliefert.“ (Passiv)",
     "Sie sagt, die Ware {v:werde} morgen {t:geliefert}.",
     "…, die Waren {v:würden} morgen {t:geliefert}."
    ],
    [
     "„Kato wird morgen operiert.“ (Passiv)",
     "Man sagt, Kato {v:werde} morgen {t:operiert}.",
     "…, die Patienten {v:würden} morgen {t:operiert}."
    ],
    [
     "„Ich werde später anrufen.“ (Futur)",
     "Er sagt, er {v:werde} später {t:anrufen}.",
     "Sie sagen, sie {v:würden} später {t:anrufen}."
    ]
   ],
   "foot": "Nur das Hilfsverb werden kommt in den Konjunktiv: werde, im Plural würden. Partizip und Infinitiv bleiben unverändert."
  },
  {
   "type": "grid",
   "title": "Fragen indirekt wiedergeben",
   "head": [
    "Frage",
    "direkt",
    "indirekt"
   ],
   "rows": [
    [
     "W-Frage",
     "Mehdi fragt: „Wo wohnst du?“",
     "Mehdi fragt, {e:wo} ich {v:wohne}."
    ],
    [
     "Ja/Nein-Frage",
     "Mehdi fragt: „Hast du Zeit?“",
     "Mehdi fragt, {e:ob} ich Zeit {v:habe}."
    ]
   ],
   "foot": "Das Fragewort bleibt; bei Ja/Nein-Fragen kommt ob. Wie in jedem Nebensatz rückt das finite Verb ans Satzende."
  },
  {
   "type": "note",
   "title": "Perspektive wechseln",
   "text": "Wer zitiert, muss Pronomen und Possessivartikel an die neue Sprechsituation anpassen. Wanjiru sagt: „Ich leihe dir mein Fahrrad.“ → Wanjiru sagt, sie leihe mir ihr Fahrrad. Achte auch auf Orts- und Zeitangaben, wenn der Bericht später oder anderswo stattfindet."
  },
  {
   "type": "merk",
   "text": "Faustregel: er, sie, es → immer Konjunktiv I (er habe, sie komme, es sei). Plural und ich → meistens Konjunktiv II (sie hätten, wir würden kommen), weil der Konjunktiv I dort wie der Indikativ aussieht. Ausnahme: sein (wir seien, sie seien)."
  }
 ],
 "examples": [
  "Der Wetterdienst meldet, es {v:gebe} morgen Gewitter.",
  "Die Ärztin sagt, ich {v:müsse} mich schonen.",
  "Die Nachbarn behaupten, sie {v:hätten} nichts gehört.",
  "Laut Polizei {v:sei} die Straße wieder frei.",
  "Er fragt, ob wir morgen Zeit {v:hätten}.",
  "Sie erklärt, der Kurs {v:werde} verschoben."
 ],
 "exercises": [
  {
   "id": "ga59-u1",
   "type": "type",
   "title": "Konjunktiv I oder Ersatzform?",
   "instr": "Bilde die Form für die indirekte Rede: Konjunktiv I; wenn er gleich wie der Indikativ aussieht, Konjunktiv II. Bei du und ihr ist der Konjunktiv II üblich, weil der Konjunktiv I dort veraltet wirkt; die seltene Konjunktiv-I-Form gilt aber auch als richtig. Schreibe Pronomen und Verb.",
   "source": {
    "chapter": 59,
    "exercise": "1"
   },
   "items": [
    {
     "q": "laufen → ich",
     "pre": "",
     "end": "",
     "ok": [
      "ich würde laufen",
      "ich liefe"
     ]
    },
    {
     "q": "laufen → er",
     "pre": "",
     "end": "",
     "ok": [
      "er laufe"
     ]
    },
    {
     "q": "bleiben → er",
     "pre": "",
     "end": "",
     "ok": [
      "er bleibe"
     ]
    },
    {
     "q": "bleiben → wir",
     "pre": "",
     "end": "",
     "ok": [
      "wir würden bleiben",
      "wir blieben"
     ]
    },
    {
     "q": "geschehen → es",
     "pre": "",
     "end": "",
     "ok": [
      "es geschehe"
     ]
    },
    {
     "q": "nehmen → ich",
     "pre": "",
     "end": "",
     "ok": [
      "ich würde nehmen",
      "ich nähme"
     ]
    },
    {
     "q": "nehmen → wir",
     "pre": "",
     "end": "",
     "ok": [
      "wir würden nehmen",
      "wir nähmen"
     ]
    },
    {
     "q": "sollen → ich",
     "pre": "",
     "end": "",
     "ok": [
      "ich solle"
     ]
    },
    {
     "q": "sollen → Sie",
     "pre": "",
     "end": "",
     "ok": [
      "Sie sollten"
     ]
    },
    {
     "q": "wollen → er",
     "pre": "",
     "end": "",
     "ok": [
      "er wolle"
     ]
    },
    {
     "q": "wollen → wir",
     "pre": "",
     "end": "",
     "ok": [
      "wir wollten"
     ]
    },
    {
     "q": "mögen → ich",
     "pre": "",
     "end": "",
     "ok": [
      "ich möge"
     ]
    },
    {
     "q": "mögen → er",
     "pre": "",
     "end": "",
     "ok": [
      "er möge"
     ]
    },
    {
     "q": "denken → er",
     "pre": "",
     "end": "",
     "ok": [
      "er denke"
     ]
    },
    {
     "q": "denken → sie (Plural)",
     "pre": "",
     "end": "",
     "ok": [
      "sie würden denken",
      "sie dächten"
     ]
    },
    {
     "q": "haben → du",
     "pre": "",
     "end": "",
     "ok": [
      "du hättest",
      "du habest"
     ]
    },
    {
     "q": "haben → er",
     "pre": "",
     "end": "",
     "ok": [
      "er habe"
     ]
    },
    {
     "q": "haben → ihr",
     "pre": "",
     "end": "",
     "ok": [
      "ihr hättet",
      "ihr habet"
     ]
    },
    {
     "q": "sein → du",
     "pre": "",
     "end": "",
     "ok": [
      "du wärst",
      "du wärest",
      "du seist",
      "du seiest"
     ]
    },
    {
     "q": "sein → er",
     "pre": "",
     "end": "",
     "ok": [
      "er sei"
     ]
    },
    {
     "q": "sein → wir",
     "pre": "",
     "end": "",
     "ok": [
      "wir seien"
     ]
    },
    {
     "q": "sein → ihr",
     "pre": "",
     "end": "",
     "ok": [
      "ihr wärt",
      "ihr wäret",
      "ihr seiet"
     ]
    },
    {
     "q": "gefragt werden → ich",
     "pre": "",
     "end": "",
     "ok": [
      "ich würde gefragt",
      "ich würde gefragt werden"
     ]
    },
    {
     "q": "gefragt werden → er",
     "pre": "",
     "end": "",
     "ok": [
      "er werde gefragt"
     ]
    },
    {
     "q": "eingeladen werden → er",
     "pre": "",
     "end": "",
     "ok": [
      "er werde eingeladen"
     ]
    },
    {
     "q": "eingeladen werden → sie (Plural)",
     "pre": "",
     "end": "",
     "ok": [
      "sie würden eingeladen",
      "sie würden eingeladen werden"
     ]
    }
   ]
  },
  {
   "id": "ga59-u2",
   "type": "type",
   "title": "Aussagen wiedergeben",
   "instr": "Schreibe den Satz in indirekter Rede ohne dass. Nimm den Konjunktiv I, falls man ihn klar erkennt; andernfalls nimm den Konjunktiv II. Achte auf die Pronomen.",
   "commas": true,
   "source": {
    "chapter": 59,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Die Kinder riefen: „Wir sind müde.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kinder riefen, sie seien müde"
     ]
    },
    {
     "q": "Du hast erzählt: „Sie kocht jeden Abend frisch.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Du hast erzählt, sie koche jeden Abend frisch"
     ]
    },
    {
     "q": "Wir dachten: „Der Film ist zu lang.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir dachten, der Film sei zu lang"
     ]
    },
    {
     "q": "Ich habe erklärt: „Die Salbe wirkt sofort.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe erklärt, die Salbe wirke sofort"
     ]
    },
    {
     "q": "Er hat behauptet: „Mich stört der Lärm nicht.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Er hat behauptet, ihn störe der Lärm nicht",
      "Er hat behauptet, der Lärm störe ihn nicht"
     ]
    },
    {
     "q": "Sie schrieb: „Meine Tochter besucht ihren Opa jeden Sonntag.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie schrieb, ihre Tochter besuche ihren Opa jeden Sonntag",
      "Sie schrieb, ihre Tochter besuche jeden Sonntag ihren Opa"
     ]
    },
    {
     "q": "Lena fand: „Viele Prüfungen sind unfair.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Lena fand, viele Prüfungen seien unfair"
     ]
    },
    {
     "q": "Kato hat erzählt: „Ich darf in meiner Wohnung keine Katze halten.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Kato hat erzählt, er dürfe in seiner Wohnung keine Katze halten"
     ]
    },
    {
     "q": "Der Trainer sagt zu uns: „Ihr trainiert zu wenig.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Trainer sagt zu uns, wir würden zu wenig trainieren",
      "Der Trainer sagt zu uns, wir trainierten zu wenig"
     ]
    },
    {
     "q": "Selin sagte: „Ich werde ständig von meinem Nachbarn gestört.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Selin sagte, sie werde ständig von ihrem Nachbarn gestört"
     ]
    }
   ]
  },
  {
   "id": "ga59-u3",
   "type": "fill",
   "title": "Eine Sängerin dementiert",
   "instr": "Ergänze die Verben aus der Klammer im Konjunktiv I.",
   "source": {
    "chapter": 59,
    "exercise": "3"
   },
   "items": [
    "Auf die Gerüchte über ihren Abschied angesprochen, erklärte die Sängerin Mira K., sie [[sei]] (sein) überrascht.",
    "Ein solches Gerücht [[verbreite]] (verbreiten) sich heute in wenigen Stunden.",
    "Ein Satz aus einem Interview [[werde]] (werden) einfach falsch wiedergegeben.",
    "Natürlich [[könne]] (können) man ihre Worte auch anders verstehen.",
    "Man [[müsse]] (müssen) aber das ganze Gespräch lesen.",
    "Sie [[habe]] (haben) nie gesagt, dass sie aufhören wolle.",
    "Im Gegenteil: Sie [[plane]] (planen) schon das nächste Album.",
    "Außerdem [[freue]] (sich freuen) sie sich sehr auf die Tournee im Herbst.",
    "Ihre Band [[sei]] (sein) schon mitten in den Proben.",
    "Ihr Management [[bestätige]] (bestätigen) das gern.",
    "Sie [[hoffe]] (hoffen), dass das Thema damit erledigt sei.",
    "Man [[werde]] (werden) sie hoffentlich nie wieder so falsch zitieren.",
    "Und wer ihr nicht glaube, [[solle]] (sollen) einfach zum Konzert kommen."
   ],
   "perGap": true
  },
  {
   "id": "ga59-u4",
   "type": "type",
   "title": "Ein Gespräch unter Mitbewohnern",
   "instr": "Schreibe die Frage in indirekter Rede. Nimm den Konjunktiv I, wenn es möglich ist, sonst den Konjunktiv II.",
   "commas": true,
   "source": {
    "chapter": 59,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Amara fragt Jonas: „Wann kommst du heute nach Hause?“",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara fragt Jonas, wann er heute nach Hause komme"
     ]
    },
    {
     "q": "Jonas fragt sie: „Wozu brauchst du die Information?“",
     "pre": "",
     "end": ".",
     "ok": [
      "Jonas fragt sie, wozu sie die Information brauche"
     ]
    },
    {
     "q": "Amara fragt ihn: „Hast du deinen Schlüssel dabei?“",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara fragt ihn, ob er seinen Schlüssel dabei habe",
      "Amara fragt ihn, ob er seinen Schlüssel dabeihabe"
     ]
    },
    {
     "q": "Jonas fragt: „Was ist mit deinem Schlüssel passiert?“",
     "pre": "",
     "end": ".",
     "ok": [
      "Jonas fragt, was mit ihrem Schlüssel passiert sei"
     ]
    },
    {
     "q": "Amara fragt ihn: „Kannst du mir deinen leihen?“",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara fragt ihn, ob er ihr seinen leihen könne"
     ]
    },
    {
     "q": "Jonas fragt sie: „Wie lange brauchst du ihn?“",
     "pre": "",
     "end": ".",
     "ok": [
      "Jonas fragt sie, wie lange sie ihn brauche"
     ]
    },
    {
     "q": "Amara fragt ihn: „Warum stellen Mitbewohner immer so viele Gegenfragen?“",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara fragt ihn, warum Mitbewohner immer so viele Gegenfragen stellen würden",
      "Amara fragt ihn, warum Mitbewohner immer so viele Gegenfragen stellten"
     ]
    },
    {
     "q": "Jonas fragt sie: „Wieso sind Schlüssel immer so schnell weg?“",
     "pre": "",
     "end": ".",
     "ok": [
      "Jonas fragt sie, wieso Schlüssel immer so schnell weg seien"
     ]
    }
   ]
  },
  {
   "id": "ga59-u5",
   "type": "type",
   "title": "Eine Zeitungsmeldung weitergeben",
   "instr": "Die Lokalzeitung meldet eine neue Buslinie. Schreibe jeden Satz in indirekter Rede, ohne Einleitung und in derselben Wortstellung. Nimm den Konjunktiv I, wenn möglich.",
   "before": {
    "type": "note",
    "title": "Neue Buslinie zum Flughafen",
    "text": "Ab März wird eine neue Buslinie zum Flughafen eingerichtet. Die Busse fahren alle zwanzig Minuten. Für die Strecke braucht man nur 35 Minuten. Die Fahrkarten sollen auch online erhältlich sein. Während der Bauarbeiten am Busbahnhof werden die Haltestellen verlegt. Die Stadt hat dafür zwei Millionen Euro eingeplant. Bis zum Sommer werden alle neuen Haltestellen fertig sein. Der Verkehrsverbund ist mit dem Plan zufrieden."
   },
   "source": {
    "chapter": 59,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Ab März wird eine neue Buslinie zum Flughafen eingerichtet.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ab März werde eine neue Buslinie zum Flughafen eingerichtet"
     ]
    },
    {
     "q": "Die Busse fahren alle zwanzig Minuten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Busse würden alle zwanzig Minuten fahren",
      "Die Busse führen alle zwanzig Minuten"
     ]
    },
    {
     "q": "Für die Strecke braucht man nur 35 Minuten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Für die Strecke brauche man nur 35 Minuten"
     ]
    },
    {
     "q": "Die Fahrkarten sollen auch online erhältlich sein.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Fahrkarten sollten auch online erhältlich sein"
     ]
    },
    {
     "q": "Während der Bauarbeiten am Busbahnhof werden die Haltestellen verlegt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Während der Bauarbeiten am Busbahnhof würden die Haltestellen verlegt",
      "Während der Bauarbeiten am Busbahnhof würden die Haltestellen verlegt werden"
     ]
    },
    {
     "q": "Die Stadt hat dafür zwei Millionen Euro eingeplant.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Stadt habe dafür zwei Millionen Euro eingeplant"
     ]
    },
    {
     "q": "Bis zum Sommer werden alle neuen Haltestellen fertig sein.",
     "pre": "",
     "end": ".",
     "ok": [
      "Bis zum Sommer würden alle neuen Haltestellen fertig sein"
     ]
    },
    {
     "q": "Der Verkehrsverbund ist mit dem Plan zufrieden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Verkehrsverbund sei mit dem Plan zufrieden"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprechen: Was hat sie gesagt?",
  "intro": "Gib die Aussage in indirekter Rede wieder. Beginne mit der Einleitung auf der Karte.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wanjiru: „Ich bin krank.“"
     ],
     [
      "e",
      "",
      "Wanjiru sagt, …"
     ]
    ],
    "say": "Wanjiru sagt, sie {v:sei} krank."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Der Hausmeister: „Die Heizung funktioniert wieder.“"
     ],
     [
      "e",
      "",
      "Der Hausmeister meint, …"
     ]
    ],
    "say": "Der Hausmeister meint, die Heizung {v:funktioniere} wieder."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Tomasz: „Ich muss früher gehen.“"
     ],
     [
      "e",
      "",
      "Tomasz sagt, …"
     ]
    ],
    "say": "Tomasz sagt, er {v:müsse} früher gehen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Nachbarn: „Wir haben keinen Schlüssel.“"
     ],
     [
      "e",
      "",
      "Die Nachbarn sagen, …"
     ]
    ],
    "say": "Die Nachbarn sagen, sie {v:hätten} keinen Schlüssel."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Firma: „Das Paket wird morgen geliefert.“"
     ],
     [
      "e",
      "",
      "Die Firma teilt mit, …"
     ]
    ],
    "say": "Die Firma teilt mit, das Paket {v:werde} morgen {t:geliefert}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Selin: „Kommst du mit ins Kino?“"
     ],
     [
      "e",
      "",
      "Selin fragt, …"
     ]
    ],
    "say": "Selin fragt, ob ich mit ins Kino {v:komme}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Mehdi: „Wo liegt der Bahnhof?“"
     ],
     [
      "e",
      "",
      "Mehdi fragt, …"
     ]
    ],
    "say": "Mehdi fragt, wo der Bahnhof {v:liege}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Kinder: „Wir kommen gleich.“"
     ],
     [
      "e",
      "",
      "Die Kinder rufen, …"
     ]
    ],
    "say": "Die Kinder rufen, sie {v:würden} gleich {t:kommen}."
   }
  ]
 },
 "source": {
  "chapter": 59,
  "partners": []
 },
 "exercisePaging": true
});
