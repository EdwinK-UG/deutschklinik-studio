/* Kapitel 14 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 99,
 "level": "B2",
 "group": "Passiv",
 "title": "Passiv: Formen, Gebrauch und der Handelnde",
 "kicker": "Die Halle wird abgeschlossen.",
 "intro": "Mit dem Passiv stellst du die Handlung in den Mittelpunkt. Du lernst die wichtigsten Passivformen, den Konjunktiv im Passiv und wie du mit *von*, *durch* und *mit* sagst, wer oder was etwas bewirkt.",
 "hero": "Die Turnhalle wird jeden Abend um zehn abgeschlossen.",
 "scene": {
  "kind": "passive",
  "bubble": "Die Turnhalle *wird abgeschlossen*.",
  "label": "Die Handlung zählt, nicht die Person",
  "alt": "Die Turnhalle wird abgeschlossen. Die Handlung zählt, nicht die Person"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Wer handelt – und was geschieht?",
   "head": [
    "Perspektive",
    "Satz"
   ],
   "rows": [
    [
     "Aktiv",
     "{n:Die Hausmeisterin} {v:schließt} {a:die Turnhalle} um 22 Uhr {t:ab}."
    ],
    [
     "Passiv",
     "{n:Die Turnhalle} {v:wird} um 22 Uhr (von der Hausmeisterin) {t:abgeschlossen}."
    ]
   ],
   "foot": "Im Aktiv ist das Subjekt die Person, die etwas tut. Im Passiv wird das Akkusativobjekt zum Subjekt; die handelnde Person (der „Täter“) ist nicht mehr Subjekt. Sie kann mit *von* genannt werden – oder sie fällt einfach weg.",
   "scene": {
    "kind": "passive",
    "bubble": "Die Turnhalle *wird abgeschlossen*.",
    "label": "Die Handlung steht im Mittelpunkt",
    "alt": "Die Turnhalle wird abgeschlossen. Die Handlung steht im Mittelpunkt"
   }
  },
  {
   "type": "cards",
   "title": "Wann wählt man das Passiv?",
   "items": [
    {
     "t": "Die Handlung zählt",
     "p": "Wichtig ist, *was* passiert, nicht wer es tut.",
     "ex": "Hier {v:wird} nicht {t:geraucht}."
    },
    {
     "t": "Täter unbekannt",
     "p": "Man weiß nicht, wer gehandelt hat.",
     "ex": "Mein Fahrrad {v:wurde} {t:gestohlen}."
    },
    {
     "t": "Täter selbstverständlich",
     "p": "Jeder weiß, wer es macht.",
     "ex": "Die Post {v:wird} um zehn {t:gebracht}."
    },
    {
     "t": "Lieber Aktiv",
     "p": "Wenn die Person wichtig ist – vor allem bei *ich* und *wir* – klingt das Passiv steif.",
     "ex": "Ich {v:habe} den Brief {t:geschrieben}. (nicht: … von mir geschrieben)"
    }
   ]
  },
  {
   "type": "slots",
   "title": "Das Passiv bildet eine Satzklammer",
   "rows": [
    [
     [
      "Das Dach",
      "n",
      "Position 1"
     ],
     [
      "wird",
      "v",
      "Position 2"
     ],
     [
      "morgen",
      "x",
      "Mittelfeld"
     ],
     [
      "repariert",
      "v",
      "Ende"
     ]
    ],
    [
     [
      "Das Dach",
      "n",
      "Position 1"
     ],
     [
      "ist",
      "v",
      "Position 2"
     ],
     [
      "letzte Woche",
      "x",
      "Mittelfeld"
     ],
     [
      "repariert worden",
      "v",
      "Ende"
     ]
    ]
   ],
   "note": "Die konjugierte Form von *werden* oder *sein* steht auf Position 2, das Partizip II (und in manchen Zeiten *worden* oder *werden*) am Satzende."
  },
  {
   "type": "grid",
   "title": "Die Passivformen auf B2-Niveau",
   "head": [
    "Form",
    "Position 2",
    "Mittelfeld",
    "Satzende"
   ],
   "rows": [
    [
     "Präsens",
     "Das Dach {v:wird}",
     "heute",
     "{t:repariert}."
    ],
    [
     "Präteritum",
     "Das Dach {v:wurde}",
     "im Mai",
     "{t:repariert}."
    ],
    [
     "Perfekt",
     "Das Dach {v:ist}",
     "im Mai",
     "{t:repariert worden}."
    ],
    [
     "Futur I (auch Vermutung)",
     "Das Dach {v:wird}",
     "sicher bald",
     "{t:repariert werden}."
    ],
    [
     "Konjunktiv II Gegenwart",
     "Das Dach {v:würde}",
     "sofort",
     "{t:repariert}."
    ],
    [
     "Konjunktiv I Gegenwart",
     "Man sagt, das Dach {v:werde}",
     "morgen",
     "{t:repariert}."
    ]
   ],
   "foot": "Hilfsverb ist immer *werden*; nur im Perfekt (und Plusquamperfekt) kommt *sein* dazu. Die weiteren Zeiten – Plusquamperfekt, Futur II und die Vergangenheitsformen der Konjunktive – übst du in der C1-Lektion.",
   "scene": {
    "kind": "passive",
    "bubble": "Das Dach *ist* im Mai *repariert worden*.",
    "label": "Perfekt: sein + Partizip II + worden",
    "alt": "Das Dach ist im Mai repariert worden. Perfekt: sein + Partizip II + worden"
   }
  },
  {
   "type": "note",
   "title": "worden – nicht geworden",
   "text": "Im Passiv Perfekt steht {e:worden}: Der Vertrag ist unterschrieben {e:worden}. Die Form {e:geworden} gehört nur zum Vollverb *werden*: Sie ist Ärztin {e:geworden}. Das Hilfsverb im Perfekt ist immer {v:sein}, nie *haben*."
  },
  {
   "type": "grid",
   "title": "Konjunktiv im Passiv",
   "head": [
    "Verwendung",
    "Form",
    "Beispiel"
   ],
   "rows": [
    [
     "Irreales, Wünsche (Konjunktiv II)",
     "würde + Partizip II",
     "In einer besseren Stadt {v:würde} der Müll öfter {t:abgeholt}."
    ],
    [
     "Variante, vor allem gesprochen",
     "würde + Partizip II + werden",
     "… {v:würde} der Müll öfter {t:abgeholt werden}."
    ],
    [
     "Indirekte Rede (Konjunktiv I)",
     "werde + Partizip II",
     "Lukas sagt, er {v:werde} gut {t:betreut}."
    ],
    [
     "Ersatzform, wenn Konjunktiv I = Indikativ",
     "würden + Partizip II",
     "Sie sagen, die Kinder {v:würden} gut {t:betreut}."
    ]
   ],
   "foot": "Konjunktiv I von *werden*: ich werde, du werdest, er/sie/es werde, wir werden, ihr werdet, sie werden. Nur *du werdest* und *er/sie/es werde* unterscheiden sich vom Indikativ. Bei *ich*, *wir*, *ihr* und *sie* (Plural) nimmt man deshalb die Konjunktiv-II-Form *würde(n)*, *würdet*.",
   "scene": {
    "kind": "presentation",
    "bubble": "Lukas sagt, er *werde* gut *betreut*.",
    "label": "Indirekte Rede im Passiv",
    "alt": "Lukas sagt, er werde gut betreut. Indirekte Rede im Passiv"
   }
  },
  {
   "type": "grid",
   "title": "Wer oder was bewirkt die Handlung?",
   "head": [
    "Präposition",
    "Kasus",
    "Wofür?",
    "Beispiel"
   ],
   "rows": [
    [
     "von",
     "Dativ",
     "Personen, Institutionen (der eigentliche Täter)",
     "{d:von unserer Nachbarin}, {d:vom Stadtrat}"
    ],
    [
     "durch",
     "Akkusativ",
     "Ursachen, Vorgänge, Vermittler",
     "{a:durch einen Kurzschluss}, {a:durch einen Kurier}"
    ],
    [
     "mit",
     "Dativ",
     "Werkzeuge, Hilfsmittel",
     "{d:mit einem Bohrer}, {d:mit einer App}"
    ]
   ],
   "foot": "Die Präpositionen lassen sich kombinieren: Die Mieter {v:wurden} {d:von der Verwaltung} {a:durch einen Aushang} über die Bauarbeiten {t:informiert}.",
   "scene": {
    "kind": "passive",
    "bubble": "Das Licht ging *durch einen Kurzschluss* aus.",
    "label": "von · durch · mit",
    "alt": "Das Licht ging durch einen Kurzschluss aus. von · durch · mit"
   }
  },
  {
   "type": "merk",
   "text": "Passiv = {v:werden} + Partizip II. Perfekt: {v:sein} … Partizip II + {t:worden}. Der Täter steht mit {d:von + Dativ}, die Ursache mit {a:durch + Akkusativ}, das Werkzeug mit {d:mit + Dativ}."
  }
 ],
 "examples": [
  "Der Saal {v:wird} gerade {t:geputzt}.",
  "Gestern {v:wurden} alle Fenster {t:erneuert}.",
  "Die Rechnung {v:ist} noch nicht {t:bezahlt worden}.",
  "Der Zug {v:wird} wahrscheinlich bald {t:freigegeben werden}.",
  "Die Brücke {v:wurde} {a:durch das Hochwasser} {t:beschädigt}.",
  "Tarek erzählt, er {v:werde} {d:von seinem Team} {t:unterstützt}."
 ],
 "exercises": [
  {
   "id": "ga14-u1",
   "type": "select",
   "title": "Welche Fassung klingt natürlicher?",
   "instr": "Wähle in jedem Paar den Satz, der besser passt. Frage dich: Ist die handelnde Person wichtig – oder nur die Handlung?",
   "source": {
    "chapter": 14,
    "exercise": 1
   },
   "items": [
    {
     "q": "Nach dem Konzert",
     "options": [
      "Nach dem Konzert wurden von der Sängerin noch lange Autogramme geschrieben.",
      "Nach dem Konzert hat die Sängerin noch lange Autogramme geschrieben."
     ],
     "ok": [
      "Nach dem Konzert hat die Sängerin noch lange Autogramme geschrieben."
     ]
    },
    {
     "q": "Eine Nachricht vom Lieferdienst",
     "options": [
      "Ihr Paket wird morgen zwischen 9 und 12 Uhr zugestellt.",
      "Ein Zusteller stellt Ihr Paket morgen zwischen 9 und 12 Uhr zu."
     ],
     "ok": [
      "Ihr Paket wird morgen zwischen 9 und 12 Uhr zugestellt."
     ]
    },
    {
     "q": "Beim Kaffeetrinken",
     "options": [
      "Der Kuchen wurde von mir selbst gebacken.",
      "Ich habe den Kuchen selbst gebacken."
     ],
     "ok": [
      "Ich habe den Kuchen selbst gebacken."
     ]
    },
    {
     "q": "In der Bäckerei",
     "options": [
      "Bei uns wird das Brot jeden Morgen frisch gebacken.",
      "Bei uns backen Bäcker das Brot jeden Morgen frisch."
     ],
     "ok": [
      "Bei uns wird das Brot jeden Morgen frisch gebacken."
     ]
    },
    {
     "q": "Ein Schild am Eingang",
     "options": [
      "Die Bibliothek wird heute schon um 18 Uhr geschlossen.",
      "Jemand schließt die Bibliothek heute schon um 18 Uhr."
     ],
     "ok": [
      "Die Bibliothek wird heute schon um 18 Uhr geschlossen."
     ]
    },
    {
     "q": "Aus dem Urlaub",
     "options": [
      "Im Urlaub wurden von uns jeden Tag lange Wanderungen gemacht.",
      "Im Urlaub haben wir jeden Tag lange Wanderungen gemacht."
     ],
     "ok": [
      "Im Urlaub haben wir jeden Tag lange Wanderungen gemacht."
     ]
    }
   ]
  },
  {
   "id": "ga14-u2",
   "type": "type",
   "title": "In der Fahrradwerkstatt: Passiv Präsens",
   "instr": "Bilde Sätze im Passiv Präsens. Beginne mit dem Subjekt und behalte die Reihenfolge der Angaben bei.",
   "source": {
    "chapter": 14,
    "exercise": 2
   },
   "items": [
    {
     "q": "die Bremsen · prüfen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Bremsen werden geprüft"
     ]
    },
    {
     "q": "du · nach der Reparatur anrufen",
     "pre": "",
     "end": ".",
     "ok": [
      "Du wirst nach der Reparatur angerufen"
     ]
    },
    {
     "q": "der Hinterreifen · aufpumpen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Hinterreifen wird aufgepumpt"
     ]
    },
    {
     "q": "ihr · per SMS benachrichtigen",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihr werdet per SMS benachrichtigt"
     ]
    },
    {
     "q": "wir · beim Aufbau unterstützen",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir werden beim Aufbau unterstützt"
     ]
    },
    {
     "q": "ich · ausführlich beraten",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich werde ausführlich beraten"
     ]
    },
    {
     "q": "die Kette · ölen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kette wird geölt"
     ]
    },
    {
     "q": "die Rechnungen · per E-Mail verschicken",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Rechnungen werden per E-Mail verschickt"
     ]
    }
   ]
  },
  {
   "id": "ga14-u3",
   "type": "type",
   "title": "Vorher – nachher: Was wurde gemacht?",
   "instr": "Was ist passiert? Schreibe einen Satz im Passiv Präteritum ohne Täter. Verwende die Verben aus dem Kasten.",
   "bank": [
    "mähen",
    "gießen",
    "streichen",
    "flicken",
    "entkalken",
    "abwaschen",
    "aufladen",
    "stimmen"
   ],
   "source": {
    "chapter": 14,
    "exercise": 3
   },
   "items": [
    {
     "q": "Der Rasen war kniehoch. Jetzt ist er kurz.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Rasen wurde gemäht"
     ]
    },
    {
     "q": "Die Blumen ließen die Köpfe hängen. Jetzt stehen sie wieder aufrecht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Blumen wurden gegossen"
     ]
    },
    {
     "q": "Der Gartenzaun war grau. Jetzt ist er grün.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Gartenzaun wurde grün gestrichen",
      "Der Gartenzaun wurde gestrichen",
      "Der Zaun wurde grün gestrichen",
      "Der Zaun wurde gestrichen"
     ]
    },
    {
     "q": "Der Fahrradschlauch hatte ein Loch. Jetzt hält er die Luft.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Fahrradschlauch wurde geflickt",
      "Der Schlauch wurde geflickt"
     ]
    },
    {
     "q": "Im Wasserkocher war viel Kalk. Jetzt glänzt er innen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Wasserkocher wurde entkalkt"
     ]
    },
    {
     "q": "In der Spüle stand schmutziges Geschirr. Jetzt steht es sauber im Schrank.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Geschirr wurde abgewaschen",
      "Das Geschirr wurde gespült",
      "Das schmutzige Geschirr wurde abgewaschen"
     ]
    },
    {
     "q": "Der Akku des Handys war leer. Jetzt zeigt er 100 Prozent.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Akku des Handys wurde aufgeladen",
      "Der Akku des Handys wurde geladen",
      "Der Akku wurde aufgeladen",
      "Der Akku wurde geladen",
      "Das Handy wurde aufgeladen"
     ]
    },
    {
     "q": "Die Gitarre klang schief. Jetzt klingt sie sauber.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Gitarre wurde gestimmt"
     ]
    }
   ]
  },
  {
   "id": "ga14-u4",
   "type": "type",
   "title": "Kommunikation früher und heute",
   "instr": "Forme ins Passiv um und behalte die Zeitform. Beginne mit der Zeitangabe. Ein konkreter Täter (nicht *man*) bleibt mit *von* im Satz.",
   "source": {
    "chapter": 14,
    "exercise": 4
   },
   "items": [
    {
     "q": "Früher schrieb man viele Briefe mit der Hand.",
     "pre": "",
     "end": ".",
     "ok": [
      "Früher wurden viele Briefe mit der Hand geschrieben"
     ]
    },
    {
     "q": "Heute verschickt man die meisten Nachrichten digital.",
     "pre": "",
     "end": ".",
     "ok": [
      "Heute werden die meisten Nachrichten digital verschickt"
     ]
    },
    {
     "q": "Früher bezahlte man Ferngespräche nach Minuten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Früher wurden Ferngespräche nach Minuten bezahlt"
     ]
    },
    {
     "q": "Heute speichert man Fotos meistens in einer Cloud.",
     "pre": "",
     "end": ".",
     "ok": [
      "Heute werden Fotos meistens in einer Cloud gespeichert"
     ]
    },
    {
     "q": "Früher haben die meisten Familien eine Tageszeitung abonniert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Früher ist von den meisten Familien eine Tageszeitung abonniert worden",
      "Früher ist eine Tageszeitung von den meisten Familien abonniert worden"
     ]
    },
    {
     "q": "Heute liest man Nachrichten oft auf dem Handy.",
     "pre": "",
     "end": ".",
     "ok": [
      "Heute werden Nachrichten oft auf dem Handy gelesen"
     ]
    },
    {
     "q": "Früher hat man Adressen in dicke Notizbücher eingetragen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Früher sind Adressen in dicke Notizbücher eingetragen worden"
     ]
    },
    {
     "q": "Heute gestalten Agenturen die Werbung am Computer und verbreiten sie im Netz.",
     "pre": "",
     "end": ".",
     "ok": [
      "Heute wird die Werbung von Agenturen am Computer gestaltet und im Netz verbreitet",
      "Heute wird die Werbung von Agenturen am Computer gestaltet und sie wird im Netz verbreitet",
      "Heute wird von Agenturen die Werbung am Computer gestaltet und im Netz verbreitet",
      "Heute wird von Agenturen die Werbung am Computer gestaltet und sie wird im Netz verbreitet"
     ]
    },
    {
     "q": "Früher haben die Verlage Bücher nur auf Papier gedruckt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Früher sind von den Verlagen Bücher nur auf Papier gedruckt worden",
      "Früher sind Bücher von den Verlagen nur auf Papier gedruckt worden"
     ]
    },
    {
     "q": "Seit 2010 hat man viele Archive digitalisiert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Seit 2010 sind viele Archive digitalisiert worden"
     ]
    }
   ]
  },
  {
   "id": "ga14-u5",
   "type": "type",
   "title": "Schlagzeilen weitererzählen",
   "instr": "Du erzählst einer Freundin, was du in der Zeitung gelesen hast. Schreibe ganze Sätze im Passiv Perfekt und ergänze die fehlenden Artikel.",
   "source": {
    "chapter": 14,
    "exercise": 5
   },
   "items": [
    {
     "q": "+++ Seltener Vogel im Stadtpark beobachtet +++",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein seltener Vogel ist im Stadtpark beobachtet worden",
      "Im Stadtpark ist ein seltener Vogel beobachtet worden"
     ]
    },
    {
     "q": "+++ Neue Brücke für Radfahrer freigegeben +++",
     "pre": "",
     "end": ".",
     "ok": [
      "Eine neue Brücke für Radfahrer ist freigegeben worden",
      "Die neue Brücke für Radfahrer ist freigegeben worden"
     ]
    },
    {
     "q": "+++ Bürgermeisterin wiedergewählt +++",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Bürgermeisterin ist wiedergewählt worden"
     ]
    },
    {
     "q": "+++ Gestohlene Geige zurückgegeben +++",
     "pre": "",
     "end": ".",
     "ok": [
      "Eine gestohlene Geige ist zurückgegeben worden",
      "Die gestohlene Geige ist zurückgegeben worden"
     ]
    },
    {
     "q": "+++ Stromausfall durch Bauarbeiten verursacht +++",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein Stromausfall ist durch Bauarbeiten verursacht worden",
      "Der Stromausfall ist durch Bauarbeiten verursacht worden",
      "Ein Stromausfall ist durch die Bauarbeiten verursacht worden",
      "Der Stromausfall ist durch die Bauarbeiten verursacht worden"
     ]
    },
    {
     "q": "+++ Stadtbibliothek nach Umbau wiedereröffnet +++",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Stadtbibliothek ist nach dem Umbau wiedereröffnet worden",
      "Die Stadtbibliothek ist nach einem Umbau wiedereröffnet worden",
      "Nach dem Umbau ist die Stadtbibliothek wiedereröffnet worden",
      "Nach einem Umbau ist die Stadtbibliothek wiedereröffnet worden"
     ]
    }
   ]
  },
  {
   "id": "ga14-u7",
   "type": "type",
   "title": "Wie wäre es in einer besseren Welt?",
   "instr": "Stell dir eine ideale Welt vor: Was wäre dort anders? Schreibe den Satz im Konjunktiv II Gegenwart Passiv. Die Angabe in Klammern sagt dir, wie du die Aussage umdrehst.",
   "source": {
    "chapter": 14,
    "exercise": 7
   },
   "items": [
    {
     "q": "Die Radwege werden von Autos zugeparkt. (nicht)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Radwege würden nicht von Autos zugeparkt",
      "Die Radwege würden nicht von Autos zugeparkt werden",
      "Die Radwege würden nicht zugeparkt",
      "Die Radwege würden nicht zugeparkt werden",
      "Die Radwege würden von Autos nicht zugeparkt",
      "Die Radwege würden von Autos nicht zugeparkt werden"
     ]
    },
    {
     "q": "Die Mieter werden nicht nach ihrer Meinung gefragt. (ohne nicht)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Mieter würden nach ihrer Meinung gefragt",
      "Die Mieter würden nach ihrer Meinung gefragt werden"
     ]
    },
    {
     "q": "Reste aus der Kantine werden weggeworfen. (nicht)",
     "pre": "",
     "end": ".",
     "ok": [
      "Reste aus der Kantine würden nicht weggeworfen",
      "Reste aus der Kantine würden nicht weggeworfen werden"
     ]
    },
    {
     "q": "Pflegekräfte werden schlecht bezahlt. (gut)",
     "pre": "",
     "end": ".",
     "ok": [
      "Pflegekräfte würden gut bezahlt",
      "Pflegekräfte würden gut bezahlt werden"
     ]
    },
    {
     "q": "Alte Gebäude werden einfach abgerissen. (nicht)",
     "pre": "",
     "end": ".",
     "ok": [
      "Alte Gebäude würden nicht einfach abgerissen",
      "Alte Gebäude würden nicht einfach abgerissen werden"
     ]
    },
    {
     "q": "Unsere Briefe werden ständig falsch zugestellt. (richtig)",
     "pre": "",
     "end": ".",
     "ok": [
      "Unsere Briefe würden richtig zugestellt",
      "Unsere Briefe würden richtig zugestellt werden",
      "Unsere Briefe würden immer richtig zugestellt",
      "Unsere Briefe würden immer richtig zugestellt werden"
     ]
    }
   ]
  },
  {
   "id": "ga14-u9",
   "type": "fill",
   "title": "Im Chor erzählt man sich …",
   "instr": "Ergänze das Passiv im Konjunktiv I Gegenwart. Wenn der Konjunktiv I wie der Indikativ aussieht, nimm die Ersatzform mit *würde*.",
   "source": {
    "chapter": 14,
    "exercise": 9
   },
   "items": [
    "Malik berichtet, er [[werde]] vom Chorleiter oft [[gelobt]]. (loben)",
    "Die Sopranistinnen meinen, in den Proben [[würden]] zu wenige Pausen [[gemacht]]. (machen)",
    "Jana schreibt, ihre Stimme [[werde]] im Einzelunterricht gezielt [[trainiert]]. (trainieren)",
    "Der Kassenwart berichtet, die neuen Notenhefte [[würden]] bis Freitag [[geliefert]]. (liefern)",
    "Das Orga-Team teilt mit, der Saal [[werde]] am Vormittag von Freiwilligen [[geschmückt]]. (schmücken)",
    "Elif vermutet, dem neuen Tenor [[werde]] bald ein Solo [[angeboten]]. (anbieten)",
    "Die Neuen erzählen, sie [[würden]] von allen herzlich [[begrüßt]]. (begrüßen)"
   ],
   "perGap": true
  },
  {
   "id": "ga14-u12a",
   "type": "type",
   "title": "Vermutungen mit Futur I Passiv",
   "instr": "Antworte mit einer Vermutung im Futur I Passiv. Beginne mit *Ja,* und setze *wahrscheinlich* oder *bestimmt* direkt hinter die konjugierte Form von *werden*. Achte auf die Person.",
   "source": {
    "chapter": 14,
    "exercise": "12a"
   },
   "items": [
    {
     "q": "Wird die Heizung bis zum Wochenende repariert?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, die Heizung wird wahrscheinlich bis zum Wochenende repariert werden",
      "Ja, die Heizung wird bestimmt bis zum Wochenende repariert werden",
      "Ja, sie wird wahrscheinlich bis zum Wochenende repariert werden",
      "Ja, sie wird bestimmt bis zum Wochenende repariert werden"
     ]
    },
    {
     "q": "Werden die Gäste vom Bahnhof abgeholt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, die Gäste werden wahrscheinlich vom Bahnhof abgeholt werden",
      "Ja, die Gäste werden bestimmt vom Bahnhof abgeholt werden",
      "Ja, sie werden wahrscheinlich vom Bahnhof abgeholt werden",
      "Ja, sie werden bestimmt vom Bahnhof abgeholt werden"
     ]
    },
    {
     "q": "Werde ich für das Team ausgewählt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, du wirst wahrscheinlich für das Team ausgewählt werden",
      "Ja, du wirst bestimmt für das Team ausgewählt werden"
     ]
    },
    {
     "q": "Werdet ihr nach dem Spiel interviewt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, wir werden wahrscheinlich nach dem Spiel interviewt werden",
      "Ja, wir werden bestimmt nach dem Spiel interviewt werden"
     ]
    },
    {
     "q": "Wird der Brief morgen zugestellt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, der Brief wird wahrscheinlich morgen zugestellt werden",
      "Ja, der Brief wird bestimmt morgen zugestellt werden",
      "Ja, er wird wahrscheinlich morgen zugestellt werden",
      "Ja, er wird bestimmt morgen zugestellt werden"
     ]
    }
   ]
  },
  {
   "id": "ga14-u13",
   "type": "fill",
   "title": "Täter oder Ursache: von oder durch?",
   "instr": "Ergänze die Angabe in Klammern mit *von* oder *durch* und achte auf den Kasus.",
   "source": {
    "chapter": 14,
    "exercise": 13
   },
   "items": [
    "Das Küchenfenster ist [[durch einen Fußball]] zerbrochen worden. (ein Fußball)",
    "Der Roman wurde [[von einer bekannten Übersetzerin]] ins Englische übertragen. (eine bekannte Übersetzerin)",
    "Der Lärm im Dorf ist [[durch den neuen Tunnel]] deutlich verringert worden. (der neue Tunnel)",
    "Das weinende Kind wurde [[von seiner großen Schwester]] getröstet. (seine große Schwester)",
    "Der Streit konnte [[durch ein offenes Gespräch]] beigelegt werden. (ein offenes Gespräch)",
    "Das Forschungsprojekt ist [[von der Europäischen Union|durch die Europäische Union]] gefördert worden. (die Europäische Union)",
    "Der Rechenfehler ist [[von niemandem|von niemand]] bemerkt worden. (niemand)",
    "Das Geburtstagslied wurde [[von allen]] laut mitgesungen. (alle)"
   ],
   "perGap": true
  },
  {
   "id": "ga14-uwritten12",
   "type": "type",
   "title": "Lass nur – das ist schon erledigt",
   "instr": "Jemand bietet Hilfe an. Antworte, dass das schon gemacht ist: Passiv Perfekt mit *schon*.",
   "source": {
    "chapter": 14,
    "training": 11
   },
   "items": [
    {
     "q": "Soll ich die Gäste anrufen?",
     "pre": "Lass nur, ",
     "end": ".",
     "ok": [
      "die Gäste sind schon angerufen worden"
     ]
    },
    {
     "q": "Soll ich den Tisch decken?",
     "pre": "Lass nur, ",
     "end": ".",
     "ok": [
      "der Tisch ist schon gedeckt worden"
     ]
    },
    {
     "q": "Soll ich die Getränke kalt stellen?",
     "pre": "Lass nur, ",
     "end": ".",
     "ok": [
      "die Getränke sind schon kalt gestellt worden",
      "die Getränke sind schon kaltgestellt worden"
     ]
    },
    {
     "q": "Soll ich das Gemüse schneiden?",
     "pre": "Lass nur, ",
     "end": ".",
     "ok": [
      "das Gemüse ist schon geschnitten worden"
     ]
    },
    {
     "q": "Soll ich die Servietten falten?",
     "pre": "Lass nur, ",
     "end": ".",
     "ok": [
      "die Servietten sind schon gefaltet worden"
     ]
    },
    {
     "q": "Soll ich den Wein öffnen?",
     "pre": "Lass nur, ",
     "end": ".",
     "ok": [
      "der Wein ist schon geöffnet worden"
     ]
    },
    {
     "q": "Soll ich die Kerzen anzünden?",
     "pre": "Lass nur, ",
     "end": ".",
     "ok": [
      "die Kerzen sind schon angezündet worden"
     ]
    },
    {
     "q": "Soll ich den Nachtisch vorbereiten?",
     "pre": "Lass nur, ",
     "end": ".",
     "ok": [
      "der Nachtisch ist schon vorbereitet worden"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Umzugstag: Das ist schon passiert",
  "intro": "Jemand will beim Umzug helfen. Sag laut, dass es schon erledigt ist – im Passiv Perfekt.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Soll ich die Kisten packen?"
     ],
     [
      "e",
      "",
      "schon · Passiv Perfekt"
     ]
    ],
    "say": "Lass nur, die Kisten {v:sind} schon {t:gepackt worden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Soll ich das Bett abbauen?"
     ],
     [
      "e",
      "",
      "schon · Passiv Perfekt"
     ]
    ],
    "say": "Lass nur, das Bett {v:ist} schon {t:abgebaut worden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Soll ich den Kühlschrank abtauen?"
     ],
     [
      "e",
      "",
      "schon · Passiv Perfekt"
     ]
    ],
    "say": "Lass nur, der Kühlschrank {v:ist} schon {t:abgetaut worden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Soll ich die Lampen abschrauben?"
     ],
     [
      "e",
      "",
      "schon · Passiv Perfekt"
     ]
    ],
    "say": "Lass nur, die Lampen {v:sind} schon {t:abgeschraubt worden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Soll ich den Umzugswagen bestellen?"
     ],
     [
      "e",
      "",
      "schon · Passiv Perfekt"
     ]
    ],
    "say": "Lass nur, der Umzugswagen {v:ist} schon {t:bestellt worden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Soll ich die Teller einwickeln?"
     ],
     [
      "e",
      "",
      "schon · Passiv Perfekt"
     ]
    ],
    "say": "Lass nur, die Teller {v:sind} schon {t:eingewickelt worden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Soll ich den Strom abmelden?"
     ],
     [
      "e",
      "",
      "schon · Passiv Perfekt"
     ]
    ],
    "say": "Lass nur, der Strom {v:ist} schon {t:abgemeldet worden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Soll ich die Schlüssel abgeben?"
     ],
     [
      "e",
      "",
      "schon · Passiv Perfekt"
     ]
    ],
    "say": "Lass nur, die Schlüssel {v:sind} schon {t:abgegeben worden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Soll ich den Flur streichen?"
     ],
     [
      "e",
      "",
      "schon · Passiv Perfekt"
     ]
    ],
    "say": "Lass nur, der Flur {v:ist} schon {t:gestrichen worden}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Soll ich die Pflanzen einpacken?"
     ],
     [
      "e",
      "",
      "schon · Passiv Perfekt"
     ]
    ],
    "say": "Lass nur, die Pflanzen {v:sind} schon {t:eingepackt worden}."
   }
  ]
 },
 "source": {
  "chapter": 14,
  "partners": []
 },
 "exercisePaging": true
});
