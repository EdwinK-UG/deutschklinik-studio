/* Kapitel 19 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 419,
 "level": "C1",
 "group": "Passiv",
 "title": "Grenzen des Passivs",
 "kicker": "Es hagelt – aber nie: Es wird gehagelt.",
 "intro": "Nicht jedes Verb lässt sich ins Passiv setzen. Entscheidend ist, ob das Subjekt im Aktivsatz wirklich etwas tut. Hier lernst du die Verben, die ein Passiv bilden, und die vielen Fälle, in denen ein Passiv falsch klingt.",
 "hero": "Draußen hagelt es, und trotzdem wird in der Halle fröhlich weitertrainiert.",
 "scene": {
  "kind": "negation",
  "bubble": "*Es hagelt.* Nicht: Es wird gehagelt.",
  "label": "Kein Passiv bei Wetterverben",
  "alt": "Es hagelt. Nicht: Es wird gehagelt. Kein Passiv bei Wetterverben"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Wann ist ein Passiv möglich?",
   "head": [
    "Verbtyp",
    "Aktiv",
    "Passiv"
   ],
   "rows": [
    [
     "mit Akkusativobjekt (transitiv)",
     "Die Firma renoviert {a:die Schule}.",
     "{n:Die Schule} {v:wird} (von der Firma) {t:renoviert}."
    ],
    [
     "mit Akkusativobjekt, 2. Person",
     "Wir holen {a:dich} morgen ab.",
     "{n:Du} {v:wirst} morgen {t:abgeholt}."
    ],
    [
     "ohne Objekt, aktives Subjekt",
     "Die Fans jubeln.",
     "Es {v:wird} (von den Fans) {t:gejubelt}."
    ],
    [
     "mit Dativobjekt",
     "Er dankt {d:der Lehrerin}.",
     "{d:Der Lehrerin} {v:wird} {t:gedankt}."
    ],
    [
     "mit Präpositionalobjekt",
     "Wir warten auf den Bus.",
     "Auf den Bus {v:wird} {t:gewartet}."
    ]
   ],
   "foot": "Ein Passiv in allen Personen (ich werde, du wirst …) gibt es nur bei Verben mit Akkusativobjekt: Das Akkusativobjekt wird Subjekt. Alle anderen Verben bilden höchstens das unpersönliche Passiv (siehe Kapitel über Passivsätze ohne Subjekt) – und auch das nur, wenn das Subjekt im Aktiv eine Handlung trägt oder verursacht (ein aktives Subjekt).",
   "scene": {
    "kind": "passive",
    "bubble": "*Du wirst* morgen *abgeholt*.",
    "label": "Akkusativ → Subjekt in allen Personen",
    "alt": "Du wirst morgen abgeholt. Akkusativ → Subjekt in allen Personen"
   }
  },
  {
   "type": "grid",
   "title": "Kein Passiv: das Subjekt handelt nicht",
   "head": [
    "Gruppe",
    "typische Verben",
    "Beispiel (kein Passiv)"
   ],
   "rows": [
    [
     "Haben und Bekommen",
     "haben, besitzen, bekommen, kriegen, erhalten, es gibt",
     "Meine Tante besitzt ein Boot. ✗ Ein Boot wird von ihr besessen."
    ],
    [
     "Akkusativ = wer etwas fühlt",
     "freuen, ärgern, frieren, jucken",
     "Die Nachricht freut mich. ✗ Ich werde von der Nachricht gefreut."
    ],
    [
     "Zustand ändert sich",
     "wachsen, sterben",
     "Die Tomaten wachsen schnell. ✗ Es wird schnell gewachsen."
    ],
    [
     "Zustand",
     "dauern, wohnen, sein",
     "Das Konzert dauert zwei Stunden. ✗ Zwei Stunden werden gedauert."
    ],
    [
     "Akkusativ = Menge, Preis, Zeit",
     "enthalten, umfassen",
     "Das Paket enthält zehn Dosen. ✗ Zehn Dosen werden enthalten."
    ]
   ],
   "foot": "Bei diesen Verben trägt das Subjekt keine Handlung: Es besitzt, empfindet, verändert sich oder befindet sich in einem Zustand. Deshalb fehlt die Grundlage für ein Passiv.",
   "scene": {
    "kind": "negation",
    "bubble": "Die Tomaten *wachsen*. ✗ Es wird gewachsen.",
    "label": "Kein aktives Subjekt",
    "alt": "Die Tomaten wachsen. Kein Passiv: Es wird gewachsen. Kein aktives Subjekt"
   }
  },
  {
   "type": "grid",
   "title": "Kein Passiv: sechs weitere Fälle",
   "head": [
    "Fall",
    "typische Verben",
    "Beispiel (kein Passiv)"
   ],
   "rows": [
    [
     "Verben des Wissens",
     "kennen, wissen, erfahren, kennenlernen",
     "Wir kennen den Weg. ✗ Der Weg wird von uns gekannt."
    ],
    [
     "eigener Körperteil",
     "die Hand heben, die Augen schließen …",
     "Er hebt die Hand. ✗ Die Hand wird von ihm gehoben."
    ],
    [
     "feste Wendungen mit übertragener Bedeutung",
     "die Nerven verlieren, Abschied nehmen …",
     "Sie verlor die Nerven. ✗ Die Nerven wurden von ihr verloren."
    ],
    [
     "Modalverben",
     "können, wollen, mögen …",
     "Sie kann Japanisch. ✗ Japanisch wird von ihr gekonnt."
    ],
    [
     "unpersönliche Verben des Geschehens",
     "regnen, schneien, hageln, donnern",
     "Es hagelt. ✗ Es wird gehagelt."
    ],
    [
     "reflexive Verben",
     "sich erholen, sich beeilen, sich vorstellen …",
     "Ich stelle mir die Reise vor. ✗ Die Reise wird sich von mir vorgestellt."
    ]
   ],
   "foot": "Bei festen Wendungen (Funktionsverbgefügen) hängt es von der Wendung ab: Wo das Verb seine eigene Bedeutung fast verliert (die Nerven verlieren), ist kein Passiv möglich; andere Wendungen erlauben es (Eine Entscheidung wird getroffen). Bei reflexiven Verben gibt es nur eine Ausnahme: die umgangssprachliche Aufforderung (Jetzt wird sich aber beeilt!).",
   "scene": {
    "kind": "rain",
    "bubble": "*Es hagelt.*",
    "label": "Wetterverben: kein Passiv",
    "alt": "Es hagelt. Wetterverben: kein Passiv"
   }
  },
  {
   "type": "cards",
   "title": "Zwei Stolperfallen",
   "items": [
    {
     "t": "Fremder oder eigener Körperteil?",
     "icon": "hand",
     "p": "Nur der eigene Körperteil blockiert das Passiv. Gehört er einer anderen Person, ist das Passiv normal.",
     "ex": "Der Arzt untersucht {a:mein Knie}. → {n:Mein Knie} {v:wird} {t:untersucht}."
    },
    {
     "t": "Zeitangabe im Akkusativ",
     "icon": "clock",
     "p": "Eine Zeit- oder Mengenangabe im Akkusativ ist kein Objekt und kann nie Subjekt werden. Ein unpersönliches Passiv kann trotzdem möglich sein.",
     "ex": "Sie arbeiten {a:zwei Wochen} durch. ✗ Zwei Wochen werden durchgearbeitet. ✓ Zwei Wochen {v:wird} {t:durchgearbeitet}. (unpersönlich, Verb im Singular)"
    }
   ],
   "scene": {
    "kind": "time-span",
    "bubble": "Zwei Wochen *wird* durchgearbeitet.",
    "label": "Zeitangabe ≠ Subjekt",
    "alt": "Zwei Wochen wird durchgearbeitet. Zeitangabe ist kein Subjekt"
   }
  },
  {
   "type": "merk",
   "text": "Frage: {v:Tut} das Subjekt im Aktiv etwas? Nein → kein Passiv. Ja, mit Akkusativobjekt → Passiv in allen Personen. Ja, ohne Akkusativobjekt → nur unpersönliches Passiv."
  }
 ],
 "examples": [
  "Im Stadion {v:wird} laut {t:gesungen}.",
  "{d:Den Nachbarn} {v:wurde} beim Umzug {t:geholfen}.",
  "Ich kenne die Stadt gut. (kein Passiv)",
  "Es donnert seit Stunden. (kein Passiv)",
  "{n:Ihr} {v:werdet} am Bahnhof {t:abgeholt}."
 ],
 "exercises": [
  {
   "id": "ga19-u1",
   "type": "select",
   "title": "Passiv möglich oder nicht?",
   "instr": "Tut das Subjekt dieses Verbs etwas? Entscheide, ob ein Passiv (persönlich oder unpersönlich) möglich ist.",
   "source": {
    "chapter": 19,
    "exercise": "1"
   },
   "items": [
    {
     "q": "reparieren",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "Passiv möglich"
     ]
    },
    {
     "q": "kennen",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "kein Passiv möglich"
     ]
    },
    {
     "q": "verhandeln",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "Passiv möglich"
     ]
    },
    {
     "q": "sterben",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "kein Passiv möglich"
     ]
    },
    {
     "q": "malen",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "Passiv möglich"
     ]
    },
    {
     "q": "kosten (Das Buch kostet 20 Euro.)",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "kein Passiv möglich"
     ]
    },
    {
     "q": "streiken",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "Passiv möglich"
     ]
    },
    {
     "q": "bleiben",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "kein Passiv möglich"
     ]
    },
    {
     "q": "verkaufen",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "Passiv möglich"
     ]
    },
    {
     "q": "schneien",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "kein Passiv möglich"
     ]
    },
    {
     "q": "gratulieren",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "Passiv möglich"
     ]
    },
    {
     "q": "dürfen",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "kein Passiv möglich"
     ]
    },
    {
     "q": "retten",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "Passiv möglich"
     ]
    },
    {
     "q": "erfahren (eine Neuigkeit)",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "kein Passiv möglich"
     ]
    },
    {
     "q": "abreißen (ein altes Haus)",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "Passiv möglich"
     ]
    },
    {
     "q": "existieren",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "kein Passiv möglich"
     ]
    },
    {
     "q": "schwimmen",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "Passiv möglich"
     ]
    },
    {
     "q": "ähneln (Sie ähnelt ihrem Vater.)",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "kein Passiv möglich"
     ]
    }
   ]
  },
  {
   "id": "ga19-u2a",
   "type": "select",
   "title": "Dativverben: Geht hier ein Passiv?",
   "instr": "Kann man aus diesem Satz ein Passiv bilden? Achte darauf, ob das Subjekt etwas tut.",
   "source": {
    "chapter": 19,
    "exercise": "2a"
   },
   "items": [
    {
     "q": "Der Mantel steht dir ausgezeichnet.",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Viele Fans gratulieren der Sängerin zum Preis.",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "Passiv möglich"
     ]
    },
    {
     "q": "Mir fehlt das Geld für die Reise.",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Die Kollegen danken dem Hausmeister für seine Hilfe.",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "Passiv möglich"
     ]
    },
    {
     "q": "Die Tochter ähnelt ihrer Mutter sehr.",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Die Zuschauer widersprechen dem Redner lautstark.",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "Passiv möglich"
     ]
    },
    {
     "q": "Die Lösung fällt mir einfach nicht ein.",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Der Arzt rät dem Patienten, mehr zu schlafen.",
     "options": [
      "Passiv möglich",
      "kein Passiv möglich"
     ],
     "ok": [
      "Passiv möglich"
     ]
    }
   ]
  },
  {
   "id": "ga19-u2b",
   "type": "type",
   "title": "Die möglichen Dativsätze im Passiv",
   "commas": true,
   "instr": "Schreibe die Sätze im Passiv. Beginne mit dem Dativobjekt und behalte den Handelnden mit von.",
   "source": {
    "chapter": 19,
    "exercise": "2b"
   },
   "items": [
    {
     "q": "Viele Fans gratulieren der Sängerin zum Preis.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Sängerin wird von vielen Fans zum Preis gratuliert",
      "Der Sängerin wird zum Preis von vielen Fans gratuliert"
     ]
    },
    {
     "q": "Die Kollegen danken dem Hausmeister für seine Hilfe.",
     "pre": "",
     "end": ".",
     "ok": [
      "Dem Hausmeister wird von den Kollegen für seine Hilfe gedankt",
      "Dem Hausmeister wird für seine Hilfe von den Kollegen gedankt"
     ]
    },
    {
     "q": "Die Zuschauer widersprechen dem Redner lautstark.",
     "pre": "",
     "end": ".",
     "ok": [
      "Dem Redner wird von den Zuschauern lautstark widersprochen",
      "Dem Redner wird lautstark von den Zuschauern widersprochen"
     ]
    },
    {
     "q": "Der Arzt rät dem Patienten, mehr zu schlafen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Dem Patienten wird vom Arzt geraten, mehr zu schlafen",
      "Dem Patienten wird von dem Arzt geraten, mehr zu schlafen",
      "Dem Patienten wird vom Arzt geraten mehr zu schlafen",
      "Dem Patienten wird von dem Arzt geraten mehr zu schlafen"
     ]
    }
   ]
  },
  {
   "id": "ga19-u3",
   "type": "type",
   "title": "Herbst im Weinberg: nur, was möglich ist",
   "commas": true,
   "instr": "Welche Sätze kann man ins Passiv setzen? Schreibe sie im Passiv (der Handelnde darf wegfallen). Wenn kein Passiv möglich ist, schreibe: kein Passiv.",
   "source": {
    "chapter": 19,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Im Herbst gibt es in der Region viele Weinfeste.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Passiv",
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Die Helfer schneiden die Trauben mit kleinen Scheren ab.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Trauben werden von den Helfern mit kleinen Scheren abgeschnitten",
      "Die Trauben werden mit kleinen Scheren abgeschnitten",
      "Die Trauben werden mit kleinen Scheren von den Helfern abgeschnitten",
      "Mit kleinen Scheren werden die Trauben abgeschnitten",
      "Mit kleinen Scheren werden die Trauben von den Helfern abgeschnitten",
      "Von den Helfern werden die Trauben mit kleinen Scheren abgeschnitten"
     ]
    },
    {
     "q": "Morgens frieren die Helfer oft.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Passiv",
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Man ärgert sich, wenn es plötzlich regnet.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Passiv",
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Mittags isst man gemeinsam an einem langen Tisch.",
     "pre": "",
     "end": ".",
     "ok": [
      "Mittags wird gemeinsam an einem langen Tisch gegessen",
      "Mittags wird an einem langen Tisch gemeinsam gegessen"
     ]
    },
    {
     "q": "Der Winzer bekommt für seinen Wein oft Preise.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Passiv",
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Er presst die Trauben sofort, weil sie schnell faulen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Trauben werden sofort gepresst, weil sie schnell faulen",
      "Die Trauben werden von ihm sofort gepresst, weil sie schnell faulen",
      "Sofort werden die Trauben gepresst, weil sie schnell faulen",
      "Sofort werden die Trauben von ihm gepresst, weil sie schnell faulen"
     ]
    },
    {
     "q": "Die Gärung dauert mehrere Wochen.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Passiv",
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Danach füllen die Mitarbeiter den Wein in Flaschen und fahren ihn zu den Kunden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Danach wird der Wein in Flaschen gefüllt und zu den Kunden gefahren",
      "Danach wird der Wein von den Mitarbeitern in Flaschen gefüllt und zu den Kunden gefahren",
      "Der Wein wird danach in Flaschen gefüllt und zu den Kunden gefahren",
      "Der Wein wird danach von den Mitarbeitern in Flaschen gefüllt und zu den Kunden gefahren"
     ]
    },
    {
     "q": "Der Wein enthält etwa zwölf Prozent Alkohol.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Passiv",
      "kein Passiv möglich"
     ]
    }
   ]
  },
  {
   "id": "ga19-u4a-acc",
   "type": "type",
   "title": "Den Akkusativ finden",
   "instr": "Schreibe den Satzteil im Akkusativ ab (genau so, wie er im Satz steht).",
   "source": {
    "chapter": 19,
    "exercise": "4a"
   },
   "items": [
    {
     "q": "Im Urlaub schlafe ich jeden Tag bis neun.",
     "pre": "",
     "end": "",
     "ok": [
      "jeden Tag"
     ]
    },
    {
     "q": "Wir haben den neuen Film im Kino gesehen.",
     "pre": "",
     "end": "",
     "ok": [
      "den neuen Film"
     ]
    },
    {
     "q": "Der Physiotherapeut massiert vorsichtig meinen Arm.",
     "pre": "",
     "end": "",
     "ok": [
      "meinen Arm"
     ]
    },
    {
     "q": "Nach dem Aufwachen streckt sie die Arme.",
     "pre": "",
     "end": "",
     "ok": [
      "die Arme"
     ]
    },
    {
     "q": "Die Studentin übersetzt den ganzen Artikel.",
     "pre": "",
     "end": "",
     "ok": [
      "den ganzen Artikel"
     ]
    },
    {
     "q": "Die Studentin übersetzt die ganze Nacht.",
     "pre": "",
     "end": "",
     "ok": [
      "die ganze Nacht"
     ]
    },
    {
     "q": "Das Paket wiegt nur ein Kilo.",
     "pre": "",
     "end": "",
     "ok": [
      "ein Kilo",
      "nur ein Kilo"
     ]
    }
   ]
  },
  {
   "id": "ga19-u4a",
   "type": "select",
   "title": "Kann dieser Akkusativ Subjekt werden?",
   "instr": "Kann der markierte Akkusativ Subjekt eines Passivsatzes werden?",
   "source": {
    "chapter": 19,
    "exercise": "4a"
   },
   "items": [
    {
     "q": "Im Urlaub schlafe ich jeden Tag bis neun. → jeden Tag",
     "options": [
      "kann Subjekt werden",
      "kann nicht Subjekt werden"
     ],
     "ok": [
      "kann nicht Subjekt werden"
     ]
    },
    {
     "q": "Wir haben den neuen Film im Kino gesehen. → den neuen Film",
     "options": [
      "kann Subjekt werden",
      "kann nicht Subjekt werden"
     ],
     "ok": [
      "kann Subjekt werden"
     ]
    },
    {
     "q": "Der Physiotherapeut massiert vorsichtig meinen Arm. → meinen Arm",
     "options": [
      "kann Subjekt werden",
      "kann nicht Subjekt werden"
     ],
     "ok": [
      "kann Subjekt werden"
     ]
    },
    {
     "q": "Nach dem Aufwachen streckt sie die Arme. → die Arme",
     "options": [
      "kann Subjekt werden",
      "kann nicht Subjekt werden"
     ],
     "ok": [
      "kann nicht Subjekt werden"
     ]
    },
    {
     "q": "Die Studentin übersetzt den ganzen Artikel. → den ganzen Artikel",
     "options": [
      "kann Subjekt werden",
      "kann nicht Subjekt werden"
     ],
     "ok": [
      "kann Subjekt werden"
     ]
    },
    {
     "q": "Die Studentin übersetzt die ganze Nacht. → die ganze Nacht",
     "options": [
      "kann Subjekt werden",
      "kann nicht Subjekt werden"
     ],
     "ok": [
      "kann nicht Subjekt werden"
     ]
    },
    {
     "q": "Das Paket wiegt nur ein Kilo. → ein Kilo",
     "options": [
      "kann Subjekt werden",
      "kann nicht Subjekt werden"
     ],
     "ok": [
      "kann nicht Subjekt werden"
     ]
    }
   ]
  },
  {
   "id": "ga19-u4b",
   "type": "type",
   "title": "Persönliches Passiv – wo es geht",
   "instr": "Bilde ein persönliches Passiv: Der Akkusativ wird Subjekt. Die handelnde Person darf wegfallen; Perfekt darf auch Präteritum werden. Wenn der Akkusativ nicht Subjekt werden kann, schreibe: kein Subjekt.",
   "source": {
    "chapter": 19,
    "exercise": "4b"
   },
   "items": [
    {
     "q": "Im Urlaub schlafe ich jeden Tag bis neun.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Subjekt"
     ]
    },
    {
     "q": "Wir haben den alten Schrank im Keller gefunden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der alte Schrank ist von uns im Keller gefunden worden",
      "Der alte Schrank ist im Keller von uns gefunden worden",
      "Der alte Schrank ist im Keller gefunden worden",
      "Der alte Schrank wurde von uns im Keller gefunden",
      "Der alte Schrank wurde im Keller von uns gefunden",
      "Der alte Schrank wurde im Keller gefunden"
     ]
    },
    {
     "q": "Der Physiotherapeut massiert vorsichtig meinen Arm.",
     "pre": "",
     "end": ".",
     "ok": [
      "Mein Arm wird vom Physiotherapeuten vorsichtig massiert",
      "Mein Arm wird von dem Physiotherapeuten vorsichtig massiert",
      "Mein Arm wird vorsichtig vom Physiotherapeuten massiert",
      "Mein Arm wird vorsichtig massiert"
     ]
    },
    {
     "q": "Nach dem Aufwachen streckt sie die Arme.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Subjekt"
     ]
    },
    {
     "q": "Die Studentin übersetzt den ganzen Artikel.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der ganze Artikel wird von der Studentin übersetzt",
      "Der ganze Artikel wird übersetzt"
     ]
    },
    {
     "q": "Die Studentin übersetzt die ganze Nacht.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Subjekt"
     ]
    },
    {
     "q": "Das Paket wiegt nur ein Kilo.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Subjekt"
     ]
    }
   ]
  },
  {
   "id": "ga19-u5",
   "type": "select",
   "title": "Warum klappt das Passiv hier nicht?",
   "instr": "Warum ist kein Passiv möglich? Wähle den Grund.",
   "source": {
    "chapter": 19,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Die Kinder freuen sich auf die Ferien.",
     "options": [
      "reflexives Verb",
      "eigener Körperteil",
      "Verb des Wissens",
      "Modalverb",
      "unpersönliches Verb des Geschehens",
      "feste Wendung",
      "kein aktives Subjekt"
     ],
     "ok": [
      "reflexives Verb"
     ]
    },
    {
     "q": "Er hob vorsichtig das verletzte Bein.",
     "options": [
      "reflexives Verb",
      "eigener Körperteil",
      "Verb des Wissens",
      "Modalverb",
      "unpersönliches Verb des Geschehens",
      "feste Wendung",
      "kein aktives Subjekt"
     ],
     "ok": [
      "eigener Körperteil"
     ]
    },
    {
     "q": "Er will unbedingt ein neues Fahrrad.",
     "options": [
      "reflexives Verb",
      "eigener Körperteil",
      "Verb des Wissens",
      "Modalverb",
      "unpersönliches Verb des Geschehens",
      "feste Wendung",
      "kein aktives Subjekt"
     ],
     "ok": [
      "Modalverb"
     ]
    },
    {
     "q": "Wir kennen die Gegend inzwischen sehr gut.",
     "options": [
      "reflexives Verb",
      "eigener Körperteil",
      "Verb des Wissens",
      "Modalverb",
      "unpersönliches Verb des Geschehens",
      "feste Wendung",
      "kein aktives Subjekt"
     ],
     "ok": [
      "Verb des Wissens"
     ]
    },
    {
     "q": "Gestern hat es stark gehagelt.",
     "options": [
      "reflexives Verb",
      "eigener Körperteil",
      "Verb des Wissens",
      "Modalverb",
      "unpersönliches Verb des Geschehens",
      "feste Wendung",
      "kein aktives Subjekt"
     ],
     "ok": [
      "unpersönliches Verb des Geschehens"
     ]
    },
    {
     "q": "Nach der Niederlage verlor die Mannschaft den Mut.",
     "options": [
      "reflexives Verb",
      "eigener Körperteil",
      "Verb des Wissens",
      "Modalverb",
      "unpersönliches Verb des Geschehens",
      "feste Wendung",
      "kein aktives Subjekt"
     ],
     "ok": [
      "feste Wendung"
     ]
    },
    {
     "q": "Erst gestern hat sie die Wahrheit erfahren.",
     "options": [
      "reflexives Verb",
      "eigener Körperteil",
      "Verb des Wissens",
      "Modalverb",
      "unpersönliches Verb des Geschehens",
      "feste Wendung",
      "kein aktives Subjekt"
     ],
     "ok": [
      "Verb des Wissens"
     ]
    },
    {
     "q": "Langsam nahm das Projekt Gestalt an.",
     "options": [
      "reflexives Verb",
      "eigener Körperteil",
      "Verb des Wissens",
      "Modalverb",
      "unpersönliches Verb des Geschehens",
      "feste Wendung",
      "kein aktives Subjekt"
     ],
     "ok": [
      "feste Wendung"
     ]
    },
    {
     "q": "Mein Bruder hat ein Ferienhaus in Schweden.",
     "options": [
      "reflexives Verb",
      "eigener Körperteil",
      "Verb des Wissens",
      "Modalverb",
      "unpersönliches Verb des Geschehens",
      "feste Wendung",
      "kein aktives Subjekt"
     ],
     "ok": [
      "kein aktives Subjekt"
     ]
    },
    {
     "q": "Die Reise dauerte drei Wochen.",
     "options": [
      "reflexives Verb",
      "eigener Körperteil",
      "Verb des Wissens",
      "Modalverb",
      "unpersönliches Verb des Geschehens",
      "feste Wendung",
      "kein aktives Subjekt"
     ],
     "ok": [
      "kein aktives Subjekt"
     ]
    }
   ]
  },
  {
   "id": "ga19-u6",
   "type": "type",
   "title": "Der Fund auf dem Dachboden",
   "commas": true,
   "before": {
    "type": "note",
    "title": "Die Geschichte",
    "text": "Kofi hilft seiner Großmutter, den Dachboden auszuräumen. Setze jeden Satz der Geschichte ins Passiv, wenn es geht."
   },
   "instr": "Setze den Satz ins Passiv, wenn es möglich ist. Beginne mit einem Objekt des Aktivsatzes und lass den Handelnden weg; die Zeitform bleibt. Wenn kein Passiv möglich ist, schreibe: kein Passiv.",
   "source": {
    "chapter": 19,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Kofi hatte auf dem Dachboden eine alte Holzkiste gefunden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Eine alte Holzkiste war auf dem Dachboden gefunden worden"
     ]
    },
    {
     "q": "Die Kiste gehörte seinem Urgroßvater.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Passiv",
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Kofi öffnete die Kiste vorsichtig.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kiste wurde vorsichtig geöffnet"
     ]
    },
    {
     "q": "Darin lagen alte Briefe und ein Tagebuch.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Passiv",
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Kofi kannte die Handschrift nicht.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Passiv",
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Er fragte seine Großmutter nach dem Schreiber.",
     "pre": "",
     "end": ".",
     "ok": [
      "Seine Großmutter wurde nach dem Schreiber gefragt",
      "Die Großmutter wurde nach dem Schreiber gefragt"
     ]
    },
    {
     "q": "Sie freute sich über den Fund.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Passiv",
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Sie erzählte ihm die Geschichte ihres Großvaters.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Geschichte ihres Großvaters wurde ihm erzählt",
      "Ihm wurde die Geschichte ihres Großvaters erzählt"
     ]
    },
    {
     "q": "Die Familie hatte seine Briefe sorgfältig aufbewahrt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Seine Briefe waren sorgfältig aufbewahrt worden"
     ]
    },
    {
     "q": "Kofi bekam Lust, mehr über ihn herauszufinden.",
     "pre": "",
     "end": ".",
     "ok": [
      "kein Passiv",
      "kein Passiv möglich"
     ]
    },
    {
     "q": "Er half seiner Großmutter beim Aufräumen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Seiner Großmutter wurde beim Aufräumen geholfen",
      "Der Großmutter wurde beim Aufräumen geholfen"
     ]
    },
    {
     "q": "Am Abend lasen sie gemeinsam das Tagebuch.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Tagebuch wurde am Abend gemeinsam gelesen"
     ]
    }
   ]
  },
  {
   "id": "gap3-u2",
   "type": "type",
   "title": "Wechselspiel: Der Umzug klappt",
   "instr": "Jemand fragt, ob beim Umzug alles erledigt ist. Antworte positiv im Passiv in derselben Form wie die Frage (Zeit, Modalverb, Konjunktiv). Beginne mit einem Demonstrativpronomen (der, die, das, denen) oder mit da. Schreibe kein Ja davor.",
   "source": {
    "partner": 3,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Trägt jemand die Kisten in den Keller?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die werden in den Keller getragen"
     ]
    },
    {
     "q": "Hat jemand den Umzugswagen gemietet?",
     "pre": "",
     "end": ".",
     "ok": [
      "Der ist gemietet worden"
     ]
    },
    {
     "q": "Muss man die Lampen abmontieren?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die müssen abmontiert werden"
     ]
    },
    {
     "q": "Sollte man die Gläser in Zeitungspapier wickeln?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die sollten in Zeitungspapier gewickelt werden"
     ]
    },
    {
     "q": "Baut jemand das Bett auseinander?",
     "pre": "",
     "end": ".",
     "ok": [
      "Das wird auseinandergebaut"
     ]
    },
    {
     "q": "Packt jemand die Bücher ein?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die werden eingepackt"
     ]
    },
    {
     "q": "Hat jemand die Pflanzen gegossen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die sind gegossen worden"
     ]
    },
    {
     "q": "Gab schon jemand die Schlüssel beim Vermieter ab?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die wurden schon beim Vermieter abgegeben",
      "Die wurden beim Vermieter abgegeben"
     ]
    },
    {
     "q": "Wird man das Klavier wohl rechtzeitig abholen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Das wird wohl rechtzeitig abgeholt werden"
     ]
    },
    {
     "q": "Müssten wir den Kühlschrank abtauen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Der müsste abgetaut werden"
     ]
    },
    {
     "q": "Streicht jemand die Wände?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die werden gestrichen"
     ]
    },
    {
     "q": "Meldete schon jemand den Strom an?",
     "pre": "",
     "end": ".",
     "ok": [
      "Der wurde schon angemeldet",
      "Der wurde angemeldet"
     ]
    },
    {
     "q": "Konnten wir das Halteverbot rechtzeitig beantragen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Das konnte rechtzeitig beantragt werden"
     ]
    },
    {
     "q": "Würde man die Pizza bei Regen auch liefern?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die würde bei Regen auch geliefert werden",
      "Die würde auch bei Regen geliefert werden"
     ]
    },
    {
     "q": "Würden alle ihre Schuhe im Flur ausziehen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die würden im Flur ausgezogen werden",
      "Die würden von allen im Flur ausgezogen werden"
     ]
    },
    {
     "q": "Hat jemand die Bohrmaschine leihen können?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die hat geliehen werden können"
     ]
    },
    {
     "q": "Hat da jemand gehupt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Da ist gehupt worden"
     ]
    },
    {
     "q": "Hat schon einer die Tür zum Treppenhaus abgeschlossen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die ist schon abgeschlossen worden",
      "Die ist abgeschlossen worden"
     ]
    },
    {
     "q": "Hat schon jemand den Nachbarn Bescheid gesagt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Denen ist schon Bescheid gesagt worden",
      "Denen ist Bescheid gesagt worden"
     ]
    },
    {
     "q": "Klebt jemand die Etiketten auf die Kisten?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die werden auf die Kisten geklebt"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprich: Passiv oder nicht?",
  "intro": "Bilde ein Passiv, wenn es geht. Sonst sag, warum nicht.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Stadt baut eine neue Brücke."
     ],
     [
      "e",
      "",
      "Passiv?"
     ]
    ],
    "say": "Eine neue Brücke {v:wird} {t:gebaut}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Es donnert."
     ],
     [
      "e",
      "",
      "Passiv?"
     ]
    ],
    "say": "Kein Passiv: donnern ist ein unpersönliches Verb."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Alle applaudieren der Band."
     ],
     [
      "e",
      "",
      "Passiv?"
     ]
    ],
    "say": "{d:Der Band} {v:wird} {t:applaudiert}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Sie kennt die Antwort."
     ],
     [
      "e",
      "",
      "Passiv?"
     ]
    ],
    "say": "Kein Passiv: kennen ist ein Verb des Wissens."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Er schließt die Augen."
     ],
     [
      "e",
      "",
      "Passiv?"
     ]
    ],
    "say": "Kein Passiv: die Augen sind ein eigener Körperteil."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Kinder spielen im Hof."
     ],
     [
      "e",
      "",
      "Passiv?"
     ]
    ],
    "say": "Im Hof {v:wird} {t:gespielt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir erholen uns am See."
     ],
     [
      "e",
      "",
      "Passiv?"
     ]
    ],
    "say": "Kein Passiv: sich erholen ist reflexiv."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Der Saal fasst 300 Personen."
     ],
     [
      "e",
      "",
      "Passiv?"
     ]
    ],
    "say": "Kein Passiv: 300 Personen ist eine Mengenangabe."
   }
  ]
 },
 "source": {
  "chapter": 19,
  "partners": [
   3
  ]
 },
 "exercisePaging": true
});
