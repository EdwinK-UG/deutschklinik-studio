/* Kapitel 3 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 88,
 "level": "B2",
 "group": "Wortpositionen im Satz",
 "title": "Dativ und Akkusativ in der Satzmitte: Nomen und Pronomen",
 "kicker": "Sie leiht es ihm.",
 "intro": "Wenn ein Verb zwei Objekte hat, entscheidet ihre Form über die Reihenfolge: Zwei Nomen stehen anders als zwei Pronomen. Hier lernst du die drei Regeln und übst sie, bis sie automatisch kommen.",
 "hero": "Die Bibliothekarin leiht {d:dem Studenten} {a:das Buch} – sie leiht {a:es} {d:ihm}.",
 "scene": {
  "kind": "coffee",
  "bubble": "Sie leiht *es ihm*.",
  "label": "Zwei Pronomen: erst Akkusativ, dann Dativ.",
  "alt": "Die Bibliothekarin leiht dem Studenten das Buch. Sie leiht es ihm."
 },
 "understand": [
  {
   "type": "slots",
   "title": "Vier Varianten eines Satzes",
   "rows": [
    [
     [
      "Die Bibliothekarin",
      "n",
      "Nominativ"
     ],
     [
      "leiht",
      "v",
      "Verb"
     ],
     [
      "dem Studenten",
      "d",
      "Dativ: Nomen"
     ],
     [
      "das Buch",
      "a",
      "Akkusativ: Nomen"
     ]
    ],
    [
     [
      "Die Bibliothekarin",
      "n",
      "Nominativ"
     ],
     [
      "leiht",
      "v",
      "Verb"
     ],
     [
      "ihm",
      "d",
      "Dativ: Pronomen"
     ],
     [
      "das Buch",
      "a",
      "Akkusativ: Nomen"
     ]
    ],
    [
     [
      "Die Bibliothekarin",
      "n",
      "Nominativ"
     ],
     [
      "leiht",
      "v",
      "Verb"
     ],
     [
      "es",
      "a",
      "Akkusativ: Pronomen"
     ],
     [
      "dem Studenten",
      "d",
      "Dativ: Nomen"
     ]
    ],
    [
     [
      "Sie",
      "n",
      "Nominativ"
     ],
     [
      "leiht",
      "v",
      "Verb"
     ],
     [
      "es",
      "a",
      "Akkusativ: Pronomen"
     ],
     [
      "ihm",
      "d",
      "Dativ: Pronomen"
     ]
    ]
   ],
   "note": "Bei zwei Nomen steht der <b>Dativ zuerst</b>. Treffen ein Pronomen und ein Nomen aufeinander, gewinnt das <b>Pronomen</b>, egal welcher Kasus. Bei zwei Pronomen steht der <b>Akkusativ zuerst</b>.",
   "scene": {
    "kind": "coffee",
    "bubble": "Sie leiht *ihm das Buch*.",
    "label": "Das Pronomen geht vor.",
    "alt": "Die Bibliothekarin leiht ihm das Buch."
   }
  },
  {
   "type": "cards",
   "title": "Die drei Regeln",
   "items": [
    {
     "t": "Nomen + Nomen",
     "k": "d",
     "icon": "users",
     "p": "Wer etwas bekommt (Dativ), steht vor dem, was er bekommt (Akkusativ).",
     "ex": "Tomasz schickt {d:seiner Schwester} {a:ein Paket}."
    },
    {
     "t": "Pronomen + Nomen",
     "k": "n",
     "icon": "arrow-left",
     "p": "Pronomen sind kurz und bekannt – sie stehen vor jedem Nomen.",
     "ex": "Tomasz schickt {d:ihr} {a:ein Paket}. – Tomasz schickt {a:es} {d:seiner Schwester}."
    },
    {
     "t": "Pronomen + Pronomen",
     "k": "a",
     "icon": "repeat",
     "p": "Bei zwei Pronomen gilt: Nominativ – Akkusativ – Dativ.",
     "ex": "{n:Er} schickt {a:es} {d:ihr}."
    }
   ],
   "scene": {
    "kind": "parcel",
    "bubble": "Er schickt *es ihr*.",
    "label": "Akkusativ vor Dativ bei zwei Pronomen.",
    "alt": "Er schickt es ihr."
   }
  },
  {
   "type": "grid",
   "title": "Pronomen stehen direkt hinter Subjekt und Verb",
   "head": [
    "Position 1",
    "Verb(teil) 1",
    "Subjekt",
    "Pronomen",
    "Rest",
    "Ende"
   ],
   "rows": [
    [
     "{n:Ich}",
     "{v:habe}",
     "",
     "{a:sie} {d:ihm}",
     "am Montag",
     "{t:geschickt}."
    ],
    [
     "Am Montag",
     "{v:habe}",
     "{n:ich}",
     "{a:sie} {d:ihm}",
     "",
     "{t:geschickt}."
    ],
    [
     "Am Montag",
     "{v:hat}",
     "{n:die Chefin}",
     "{a:sie} {d:ihm}",
     "",
     "{t:geschickt}."
    ],
    [
     "{n:Ich}",
     "{v:wasche}",
     "",
     "{d:mir}",
     "jeden Abend die Hände.",
     ""
    ],
    [
     "Gestern",
     "{v:hat}",
     "{n:Lena}",
     "{d:sich}",
     "das Knie",
     "{t:verletzt}."
    ]
   ],
   "foot": "Unbetonte Pronomen rücken so weit nach links wie möglich: direkt hinter das konjugierte Verb und das Subjekt, vor Zeitangaben und vor alle Nomen. Das gilt auch für <b>Reflexivpronomen</b> im Dativ oder Akkusativ (<i>mir, dir, sich …</i>). Ist das Subjekt ein Nomen, dürfen die Pronomen sogar davor stehen: <i>Am Montag hat sie ihm die Chefin geschickt</i> ist ebenfalls korrekt.",
   "scene": {
    "kind": "reflexive",
    "bubble": "Gestern hat Lena *sich* das Knie verletzt.",
    "label": "Auch sich steht weit links.",
    "alt": "Gestern hat Lena sich das Knie verletzt."
   }
  },
  {
   "type": "note",
   "title": "Mehr Satzteile – dieselbe Reihenfolge",
   "text": "Kommen Zeit, Ort oder andere Angaben dazu, ändert sich die Folge der Objekte nicht: In der Pause erklärt {n:die Trainerin} heute {d:den Kindern} {a:die neue Übung}. Die Angaben verteilen sich drumherum, Dativ bleibt vor Akkusativ.",
   "scene": {
    "kind": "coffee",
    "bubble": "Die Trainerin erklärt heute *den Kindern die neue Übung*.",
    "label": "Dativ bleibt vor Akkusativ.",
    "alt": "In der Pause erklärt die Trainerin heute den Kindern die neue Übung."
   }
  },
  {
   "type": "note",
   "title": "Achtung bei unbestimmten Objekten",
   "text": "Ein Pronomen wie {a:es} oder {a:sie} ersetzt ein {e:bestimmtes} Nomen (das Buch, die Blumen). Für ein unbestimmtes Nomen nimmt man eins/einen/welche: Hast du einen Stift? – Ja, ich gebe dir {e:einen}. Diese Wörter verhalten sich wie Nomen und stehen hinter dem Dativpronomen."
  },
  {
   "type": "merk",
   "text": "Pronomen nach links. Bei zwei Nomen kommt der {d:Dativ} zuerst, dann der {a:Akkusativ}. Bei zwei Pronomen ist es umgekehrt: erst {a:Akkusativ}, dann {d:Dativ}."
  }
 ],
 "examples": [
  "Kato zeigt {d:seiner Oma} {a:die Urlaubsfotos}.",
  "Kato zeigt {d:ihr} {a:die Urlaubsfotos}.",
  "Kato zeigt {a:sie} {d:seiner Oma}.",
  "{n:Er} zeigt {a:sie} {d:ihr}.",
  "Morgen bringt {n:Kato} {a:sie} {d:ihr} noch einmal {t:vorbei}."
 ],
 "exercises": [
  {
   "id": "ga3-uwritten",
   "type": "type",
   "title": "Gefälligkeiten: kurz mit zwei Pronomen",
   "instr": "Antworte mit „Ja,“ und ersetze beide Objekte durch Pronomen. Achte auf die Reihenfolge: Akkusativ vor Dativ.",
   "commas": true,
   "source": {
    "chapter": 3,
    "training": 3
   },
   "items": [
    {
     "q": "Bringst du deinem Vater bitte die Zeitung?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich bringe sie ihm"
     ]
    },
    {
     "q": "Schickst du der Lehrerin die Hausaufgaben?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich schicke sie ihr"
     ]
    },
    {
     "q": "Kaufst du den Kindern das Eis?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich kaufe es ihnen"
     ]
    },
    {
     "q": "Leihst du deinem Bruder den Laptop?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich leihe ihn ihm"
     ]
    },
    {
     "q": "Erklärst du mir die Aufgabe?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich erkläre sie dir"
     ]
    },
    {
     "q": "Zeigst du uns die Fotos?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich zeige sie euch"
     ]
    },
    {
     "q": "Gibst du der Nachbarin den Schlüssel?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich gebe ihn ihr"
     ]
    },
    {
     "q": "Empfiehlst du Herrn Weber das Restaurant?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich empfehle es ihm"
     ]
    }
   ]
  },
  {
   "id": "ga3-u1",
   "type": "type",
   "title": "Ein Fahrrad für Opa: Nomen werden Pronomen",
   "instr": "Tausche die markierten Nomen gegen passende Pronomen und schreibe den ganzen Satz.",
   "source": {
    "chapter": 3,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Wir haben [das alte Fahrrad] auf dem Flohmarkt gefunden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben es auf dem Flohmarkt gefunden"
     ]
    },
    {
     "q": "Wir wollen [unserem Opa] [das Fahrrad] zu Weihnachten schenken.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir wollen es ihm zu Weihnachten schenken"
     ]
    },
    {
     "q": "An Heiligabend geben wir [der Oma] [die Klingel].",
     "pre": "",
     "end": ".",
     "ok": [
      "An Heiligabend geben wir sie ihr"
     ]
    },
    {
     "q": "Opa möchte [das Fahrrad] sofort ausprobieren.",
     "pre": "",
     "end": ".",
     "ok": [
      "Opa möchte es sofort ausprobieren"
     ]
    },
    {
     "q": "Wir erklären [unserem Opa] [die Gangschaltung].",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir erklären sie ihm"
     ]
    },
    {
     "q": "Er schenkt [dem Nachbarn] gleich [seinen alten Roller].",
     "pre": "",
     "end": ".",
     "ok": [
      "Er schenkt ihn ihm gleich"
     ]
    },
    {
     "q": "[Die Oma] repariert [dem Opa] [den Sattel].",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie repariert ihn ihm"
     ]
    }
   ]
  },
  {
   "id": "ga3-u2",
   "type": "type",
   "title": "Die neue Nachbarin: Pronomen werden Nomen",
   "instr": "Ersetze die Pronomen durch die Nomen in Klammern (in dieser Reihenfolge der Pronomen). Achte auf den Kasus und die neue Reihenfolge.",
   "source": {
    "chapter": 3,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Sie hat ihn im Treppenhaus angesprochen. (die Nachbarin · der Hausmeister)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Nachbarin hat den Hausmeister im Treppenhaus angesprochen"
     ]
    },
    {
     "q": "Er hat ihn ihr erklärt. (der Hausmeister · der Putzplan · die Nachbarin)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Hausmeister hat der Nachbarin den Putzplan erklärt"
     ]
    },
    {
     "q": "Sie fand ihn sehr hilfreich. (die Nachbarin · der Plan)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Nachbarin fand den Plan sehr hilfreich"
     ]
    },
    {
     "q": "Sie hat sie ihm gezeigt. (die Nachbarin · ihre Wohnung · der Hausmeister)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Nachbarin hat dem Hausmeister ihre Wohnung gezeigt"
     ]
    },
    {
     "q": "Er hat es ihr repariert. (der Hausmeister · das Waschbecken · die Nachbarin)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Hausmeister hat der Nachbarin das Waschbecken repariert"
     ]
    },
    {
     "q": "Sie hat ihn am Freitag zum Kaffee eingeladen. (die Nachbarin · der Hausmeister)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Nachbarin hat den Hausmeister am Freitag zum Kaffee eingeladen"
     ]
    },
    {
     "q": "Sie hat ihn ihm geschenkt. (die Nachbarin · ihr Kuchen · der Hausmeister)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Nachbarin hat dem Hausmeister ihren Kuchen geschenkt"
     ]
    }
   ]
  },
  {
   "id": "ga3-u3",
   "type": "order",
   "title": "Abschied vom Trainer: Sätze bauen",
   "instr": "Bilde Sätze aus allen Teilen. Beginne mit dem Subjekt (großer Anfangsbuchstabe).",
   "source": {
    "chapter": 3,
    "exercise": "3"
   },
   "items": [
    {
     "tiles": [
      "unserem Trainer",
      "ein Trikot",
      "kaufen",
      "Wir"
     ],
     "ok": [
      "Wir kaufen unserem Trainer ein Trikot"
     ],
     "end": "."
    },
    {
     "tiles": [
      "zum Abschied",
      "Wir",
      "es",
      "überreichen",
      "ihm"
     ],
     "ok": [
      "Wir überreichen es ihm zum Abschied"
     ],
     "end": "."
    },
    {
     "tiles": [
      "ihm",
      "Wir",
      "auch ein Fotoalbum",
      "basteln"
     ],
     "ok": [
      "Wir basteln ihm auch ein Fotoalbum"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Alle",
      "es",
      "nach dem Training",
      "ihm",
      "zeigen"
     ],
     "ok": [
      "Alle zeigen es ihm nach dem Training"
     ],
     "end": "."
    },
    {
     "tiles": [
      "das Trikot",
      "Der Kapitän",
      "überreicht",
      "auf dem Platz",
      "ihm"
     ],
     "ok": [
      "Der Kapitän überreicht ihm das Trikot auf dem Platz",
      "Der Kapitän überreicht ihm auf dem Platz das Trikot"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Er",
      "allen",
      "die Hand",
      "schüttelt"
     ],
     "ok": [
      "Er schüttelt allen die Hand"
     ],
     "end": "."
    },
    {
     "tiles": [
      "sehr",
      "ihm",
      "Das Album",
      "gefällt"
     ],
     "ok": [
      "Das Album gefällt ihm sehr"
     ],
     "end": "."
    },
    {
     "tiles": [
      "es",
      "Er",
      "später",
      "will",
      "uns",
      "zeigen"
     ],
     "ok": [
      "Er will es uns später zeigen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Pizza",
      "dann",
      "Er",
      "im Vereinsheim",
      "bestellt",
      "uns"
     ],
     "ok": [
      "Er bestellt uns dann Pizza im Vereinsheim",
      "Er bestellt uns dann im Vereinsheim Pizza"
     ],
     "end": "."
    },
    {
     "tiles": [
      "mit ihm",
      "Wir",
      "sie",
      "essen"
     ],
     "ok": [
      "Wir essen sie mit ihm"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "ga3-u4",
   "type": "type",
   "title": "Ein Pullover für Mira: Fehler korrigieren",
   "instr": "In jedem Satz steht ein Objekt an der falschen Stelle. Schreibe den Satz richtig.",
   "source": {
    "chapter": 3,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Die Mutter hat einen Pullover ihrer Tochter gestrickt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Mutter hat ihrer Tochter einen Pullover gestrickt"
     ]
    },
    {
     "q": "Ich will am Sonntag ihr den Pullover zeigen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich will ihr am Sonntag den Pullover zeigen",
      "Ich will ihr den Pullover am Sonntag zeigen"
     ]
    },
    {
     "q": "Ach, die Mutter hat schon der Oma ihn gezeigt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ach, die Mutter hat ihn schon der Oma gezeigt",
      "Ach, die Mutter hat ihn der Oma schon gezeigt"
     ]
    },
    {
     "q": "Die Oma will ihr ihn morgen bringen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Oma will ihn ihr morgen bringen"
     ]
    },
    {
     "q": "Ich backe einen Kuchen der Tochter.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich backe der Tochter einen Kuchen"
     ]
    },
    {
     "q": "Ich serviere ihr ihn im Garten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich serviere ihn ihr im Garten"
     ]
    }
   ]
  },
  {
   "id": "ga3-u5",
   "type": "type",
   "title": "Im Mietshaus: mit Pronomen antworten",
   "instr": "Antworte mit „Ja,“ und nimm statt der markierten Nomen Pronomen. Achte auf ich/Sie und mir/Ihnen.",
   "commas": true,
   "source": {
    "chapter": 3,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Leiht [Ihre Nachbarin] Ihnen [ihren Rasenmäher]?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie leiht ihn mir"
     ]
    },
    {
     "q": "Bringt [der Briefträger] [der alten Dame] [die Pakete] in den dritten Stock?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, er bringt sie ihr in den dritten Stock"
     ]
    },
    {
     "q": "Gießt [Herr Kowalski] [den beiden Nachbarinnen] im Urlaub [die Blumen]?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, er gießt sie ihnen im Urlaub"
     ]
    },
    {
     "q": "Erzählen Sie [Ihren Nachbarn] [Ihre Pläne]?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich erzähle sie ihnen"
     ]
    },
    {
     "q": "Gibt [Familie Novak] [dem Hausmeister] [den Ersatzschlüssel]?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie gibt ihn ihm"
     ]
    },
    {
     "q": "Müssen Sie [der Vermieterin] [den Schaden] melden?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich muss ihn ihr melden"
     ]
    },
    {
     "q": "Stellt [die Hausverwaltung] Ihnen heute [die neue Hausmeisterin] vor?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie stellt sie mir heute vor"
     ]
    },
    {
     "q": "Zeigt [die Hausmeisterin] [den neuen Mietern] [den Keller]?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie zeigt ihn ihnen"
     ]
    }
   ]
  },
  {
   "id": "ga3-u6",
   "type": "fill",
   "title": "Im Reparaturcafé: Pronomen einsetzen",
   "instr": "Setze die Pronomen ein (Nominativ, Akkusativ, Dativ) – in der richtigen Reihenfolge.",
   "source": {
    "chapter": 3,
    "exercise": "6"
   },
   "items": [
    "Die Helferin hat uns die Werkstatt gezeigt. Eine halbe Stunde lang hat [[sie]] [[uns]] alle Werkzeuge erklärt.",
    "Sie hatte uns eine Lötstation versprochen und wollte [[sie]] [[uns]] gleich aufbauen.",
    "Ich habe sie um einen Schraubenzieher gebeten, und nach ein paar Minuten gab [[sie]] [[ihn]] [[mir]] endlich.",
    "Wir warteten lange auf das Ersatzteil, und endlich brachte [[sie]] [[es]] [[uns]].",
    "Das Café war voll und laut. Trotzdem gefiel [[es]] [[uns]] dort sehr.",
    "Wir hören gerne ihre Tipps, und sie gibt [[sie]] [[uns]] auch gerne.",
    "Wenn sie etwas vorführt, hören [[wir]] [[ihr]] aufmerksam zu.",
    "Am Ende bat ich sie um eine Quittung, und sie stellte [[sie]] [[mir]] sofort aus."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Ja – mit zwei Pronomen",
  "intro": "Antworte laut mit „Ja“ und zwei Pronomen. Zuerst der Akkusativ, dann der Dativ.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Schenkst du deiner Schwester den Schal?"
     ],
     [
      "a",
      "",
      "den Schal"
     ],
     [
      "d",
      "",
      "deiner Schwester"
     ]
    ],
    "say": "Ja, ich schenke {a:ihn} {d:ihr}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Reparierst du dem Kind das Spielzeug?"
     ],
     [
      "a",
      "",
      "das Spielzeug"
     ],
     [
      "d",
      "",
      "dem Kind"
     ]
    ],
    "say": "Ja, ich repariere {a:es} {d:ihm}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Malst du den Großeltern das Bild?"
     ],
     [
      "a",
      "",
      "das Bild"
     ],
     [
      "d",
      "",
      "den Großeltern"
     ]
    ],
    "say": "Ja, ich male {a:es} {d:ihnen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Erzählst du mir den Witz?"
     ],
     [
      "a",
      "",
      "den Witz"
     ],
     [
      "d",
      "",
      "mir"
     ]
    ],
    "say": "Ja, ich erzähle {a:ihn} {d:dir}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wäschst du deinem Sohn die Trikots?"
     ],
     [
      "a",
      "",
      "die Trikots"
     ],
     [
      "d",
      "",
      "deinem Sohn"
     ]
    ],
    "say": "Ja, ich wasche {a:sie} {d:ihm}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Bestellst du uns die Tickets?"
     ],
     [
      "a",
      "",
      "die Tickets"
     ],
     [
      "d",
      "",
      "uns"
     ]
    ],
    "say": "Ja, ich bestelle {a:sie} {d:euch}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Gibst du der Kollegin den Ordner zurück?"
     ],
     [
      "a",
      "",
      "den Ordner"
     ],
     [
      "d",
      "",
      "der Kollegin"
     ]
    ],
    "say": "Ja, ich gebe {a:ihn} {d:ihr} {t:zurück}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Übersetzt du Herrn Ali den Brief?"
     ],
     [
      "a",
      "",
      "den Brief"
     ],
     [
      "d",
      "",
      "Herrn Ali"
     ]
    ],
    "say": "Ja, ich übersetze {a:ihn} {d:ihm}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kannst du dem Gast das Zimmer zeigen?"
     ],
     [
      "a",
      "",
      "das Zimmer"
     ],
     [
      "d",
      "",
      "dem Gast"
     ]
    ],
    "say": "Ja, ich kann {a:es} {d:ihm} {t:zeigen}."
   }
  ]
 },
 "source": {
  "chapter": 3,
  "partners": []
 },
 "exercisePaging": true
});
