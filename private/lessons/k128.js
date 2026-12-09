/* Kapitel 39 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 128,
 "level": "B2",
 "group": "Zeiten",
 "title": "Futur I: vermuten, versprechen, vorhersagen",
 "kicker": "Sie wird wohl im Stau stehen.",
 "intro": "Mit werden und einem Infinitiv bildest du das Futur I. Im Alltag drückt es meistens eine Vermutung aus; für Zukünftiges nimmt man es vor allem in offiziellen Texten, bei Versprechen und bei Vorhersagen.",
 "hero": "Wo bleibt Amara? Sie wird wohl noch im Stau stehen.",
 "scene": {
  "kind": "calendar",
  "bubble": "Sie *wird* wohl noch im Stau *stehen*.",
  "label": "Vermutung oder Zukunft?",
  "alt": "Ein Kalender und eine Uhr. Sie wird wohl noch im Stau stehen."
 },
 "understand": [
  {
   "type": "grid",
   "title": "So baust du das Futur I",
   "head": [
    "Vorfeld",
    "Position 2: werden",
    "Mittelfeld",
    "Ende: Infinitiv"
   ],
   "label": false,
   "rows": [
    [
     "Amara",
     "{v:wird}",
     "wohl noch im Stau",
     "{t:stehen}."
    ],
    [
     "Morgen",
     "{v:werden}",
     "wir die Ergebnisse",
     "{t:bekommen}."
    ],
    [
     "Du",
     "{v:wirst}",
     "das neue Café",
     "{t:mögen}."
    ]
   ],
   "foot": "werden ist hier ein Hilfsverb und wird konjugiert; das Vollverb steht als Infinitiv am Satzende. Mit Modalverb stehen zwei Infinitive am Ende: Wir {v:werden} länger {t:warten müssen}.",
   "scene": {
    "kind": "token-path",
    "bubble": "Amara *wird* wohl im Stau *stehen*.",
    "label": "werden … Infinitiv",
    "alt": "Amara wird wohl im Stau stehen.",
    "tokens": [
     "Amara",
     "wird",
     "wohl im Stau",
     "stehen"
    ]
   }
  },
  {
   "type": "conj",
   "title": "werden im Präsens",
   "verbs": {
    "werden": [
     "werde",
     "wirst",
     "wird",
     "werden",
     "werdet",
     "werden"
    ]
   }
  },
  {
   "type": "cards",
   "title": "Was das Futur I bedeuten kann",
   "items": [
    {
     "t": "Vermutung über jetzt",
     "k": "n",
     "icon": "help-circle",
     "p": "Im Gespräch am häufigsten. wohl, vielleicht, sicher oder bestimmt machen deutlich, dass man nur vermutet.",
     "ex": "Das Licht ist an. Kato {v:wird} {e:wohl} zu Hause {t:sein}."
    },
    {
     "t": "Vermutung über später",
     "k": "n",
     "icon": "cloud-sun",
     "p": "Auch über die Zukunft kann man so vermuten.",
     "ex": "Morgen {v:wird} es {e:vielleicht} {t:schneien}."
    },
    {
     "t": "Zukunft im offiziellen Text",
     "k": "d",
     "icon": "newspaper",
     "p": "In Nachrichten, Ansagen und Programmen kündigt das Futur feste Termine an.",
     "ex": "Der Minister {v:wird} die Messe am Montag {t:eröffnen}."
    },
    {
     "t": "Versprechen",
     "k": "a",
     "icon": "handshake",
     "p": "Im Alltag macht werden ein Versprechen verbindlicher.",
     "ex": "Ich {v:werde} dich vom Bahnhof {t:abholen}, versprochen!"
    },
    {
     "t": "Vorhersage",
     "k": "a",
     "icon": "sparkles",
     "p": "Auch Prognosen und Prophezeiungen stehen oft im Futur.",
     "ex": "Diese Pflanze {v:wirst} du nie zum Blühen {t:bringen}."
    }
   ]
  },
  {
   "type": "note",
   "title": "Zukunft im Alltag: meistens Präsens",
   "text": "Wenn eine Zeitangabe klarmacht, dass es um die Zukunft geht, reicht im Gespräch das Präsens: Nächste Woche {v:fliege} ich nach Rom. Was bis dahin fertig ist, steht im Perfekt: Wenn ich im Juli das Examen {t:bestanden} {v:habe}, mache ich ein Jahr Pause. Das Futur I wirkt bei reinen Plänen oft förmlich."
  },
  {
   "type": "merk",
   "text": "{v:werden} + Infinitiv: im Gespräch meist eine Vermutung (oft mit {e:wohl}), sonst Versprechen, Vorhersage oder offizielle Ankündigung."
  }
 ],
 "examples": [
  "Jonas {v:wird} {e:wohl} schon {t:schlafen}.",
  "Es {v:wird} morgen Gewitter {t:geben}.",
  "Ich {v:werde} dir beim Umzug {t:helfen}.",
  "Der Zug {v:wird} in wenigen Minuten auf Gleis 4 {t:einfahren}.",
  "Ihr {v:werdet} das Ergebnis {t:lieben}.",
  "Nächsten Sommer {v:besuchen} wir Wanjiru in Kenia."
 ],
 "exercises": [
  {
   "id": "ga39-u1a",
   "type": "type",
   "title": "Vermutungen über jetzt und später",
   "instr": "Formuliere die Vermutung mit werden. Lass die Einleitung (Ich vermute …) weg, beginne mit dem Subjekt des dass-Satzes und füge nichts hinzu.",
   "source": {
    "chapter": 39,
    "exercise": "1a"
   },
   "items": [
    {
     "q": "Ich vermute, dass Lena heute im Homeoffice arbeitet.",
     "pre": "",
     "end": ".",
     "ok": [
      "Lena wird heute im Homeoffice arbeiten"
     ]
    },
    {
     "q": "Ich nehme an, dass es morgen wieder Stau auf der Brücke gibt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Es wird morgen wieder Stau auf der Brücke geben"
     ]
    },
    {
     "q": "Ich kann mir vorstellen, dass der Verein einen neuen Trainer sucht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Verein wird einen neuen Trainer suchen"
     ]
    },
    {
     "q": "Ich vermute, dass wir am Wochenende den Umzug allein schaffen müssen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir werden am Wochenende den Umzug allein schaffen müssen"
     ]
    },
    {
     "q": "Ich glaube, dass die Kinder schon schlafen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kinder werden schon schlafen"
     ]
    }
   ]
  },
  {
   "id": "ga39-u2",
   "type": "type",
   "title": "Versprochen ist versprochen",
   "instr": "Formuliere das Versprechen mit werden. Lass Ich verspreche (dir / Amara …) weg und beginne mit dem Subjekt des dass-Satzes.",
   "commas": true,
   "source": {
    "chapter": 39,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Ich verspreche, dass ich ab jetzt jeden Abend den Müll rausbringe.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich werde ab jetzt jeden Abend den Müll rausbringen"
     ]
    },
    {
     "q": "Ich verspreche dir, dass ich deine Pflanzen regelmäßig gieße.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich werde deine Pflanzen regelmäßig gießen"
     ]
    },
    {
     "q": "Ich verspreche Amara, dass sie nie wieder auf mich warten muss.",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara wird nie wieder auf mich warten müssen",
      "Sie wird nie wieder auf mich warten müssen"
     ]
    },
    {
     "q": "Ich verspreche, dass ich euch eine Nachricht schicke, sobald ich gelandet bin.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich werde euch eine Nachricht schicken, sobald ich gelandet bin"
     ]
    },
    {
     "q": "Ich verspreche dem Vermieter, dass wir die Miete pünktlich überweisen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir werden die Miete pünktlich überweisen"
     ]
    }
   ]
  },
  {
   "id": "ga39-u3",
   "type": "type",
   "title": "Wie wir im Jahr 2080 leben",
   "instr": "Schreibe die Vorhersagen mit werden. Behalte die Reihenfolge der Angaben bei. Steht vor den Angaben ein ganzer Satz, ist er nur Kontext: Schreib ihn nicht ab.",
   "source": {
    "chapter": 39,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Im Jahr 2080 · die meisten Menschen · in Städten · wohnen",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Jahr 2080 werden die meisten Menschen in Städten wohnen"
     ]
    },
    {
     "q": "Autos · ohne Fahrer · durch die Straßen · rollen",
     "pre": "",
     "end": ".",
     "ok": [
      "Autos werden ohne Fahrer durch die Straßen rollen"
     ]
    },
    {
     "q": "Kaum jemand kauft noch im Laden ein. Drohnen · die Einkäufe · bis an die Haustür · bringen",
     "pre": "",
     "end": ".",
     "ok": [
      "Drohnen werden die Einkäufe bis an die Haustür bringen",
      "Kaum jemand kauft noch im Laden ein. Drohnen werden die Einkäufe bis an die Haustür bringen"
     ]
    },
    {
     "q": "Viele heutige Berufe verschwinden. Sie · durch neue Tätigkeiten · ersetzt werden",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie werden durch neue Tätigkeiten ersetzt werden",
      "Viele heutige Berufe verschwinden. Sie werden durch neue Tätigkeiten ersetzt werden"
     ]
    },
    {
     "q": "Schüler · ihre Lehrkräfte · als Hologramm · sehen können",
     "pre": "",
     "end": ".",
     "ok": [
      "Schüler werden ihre Lehrkräfte als Hologramm sehen können"
     ]
    }
   ]
  },
  {
   "id": "ga39-uwritten21-present",
   "type": "type",
   "title": "Ja, wahrscheinlich: Vermutungen über Lena",
   "instr": "Beantworte die Frage als Vermutung: Beginne mit Ja, sie wird wohl … . Setze wohl direkt hinter wird und behalte alle anderen Angaben bei.",
   "commas": true,
   "source": {
    "chapter": 39,
    "training": 20
   },
   "items": [
    {
     "q": "Arbeitet Lena heute länger?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie wird wohl heute länger arbeiten"
     ]
    },
    {
     "q": "Ist Lena im Fitnessstudio?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie wird wohl im Fitnessstudio sein"
     ]
    },
    {
     "q": "Nimmt Lena den Nachtzug?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie wird wohl den Nachtzug nehmen"
     ]
    },
    {
     "q": "Ruft Lena später zurück?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie wird wohl später zurückrufen"
     ]
    },
    {
     "q": "Hat Lena heute keine Zeit?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie wird wohl heute keine Zeit haben"
     ]
    },
    {
     "q": "Kennt Lena den neuen Kollegen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, sie wird wohl den neuen Kollegen kennen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Ja, wohl schon",
  "intro": "Antworte mit einer Vermutung im Futur I. Die letzten Karten sind Versprechen und Vorhersagen.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist Kato noch im Büro?"
     ]
    ],
    "say": "Ja, er {v:wird} wohl noch im Büro {t:sein}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kocht Selin heute?"
     ]
    ],
    "say": "Ja, sie {v:wird} wohl heute {t:kochen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Fährt Mehdi mit der U-Bahn?"
     ]
    ],
    "say": "Ja, er {v:wird} wohl mit der U-Bahn {t:fahren}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Bringt Amara ihren Hund mit?"
     ]
    ],
    "say": "Ja, sie {v:wird} wohl ihren Hund {t:mitbringen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Haben die Nachbarn Besuch?"
     ]
    ],
    "say": "Ja, sie {v:werden} wohl Besuch {t:haben}."
   },
   {
    "cue": [
     [
      "x",
      "handshake",
      "Versprich: pünktlich sein"
     ],
     [
      "e",
      "",
      "ich"
     ]
    ],
    "say": "Ich {v:werde} pünktlich {t:sein}."
   },
   {
    "cue": [
     [
      "x",
      "handshake",
      "Versprich: dir beim Lernen helfen"
     ],
     [
      "e",
      "",
      "ich"
     ]
    ],
    "say": "Ich {v:werde} dir beim Lernen {t:helfen}."
   },
   {
    "cue": [
     [
      "x",
      "sparkles",
      "Vorhersage: den Job bekommen"
     ],
     [
      "e",
      "",
      "du"
     ]
    ],
    "say": "Du {v:wirst} den Job {t:bekommen}."
   }
  ]
 },
 "source": {
  "chapter": 39,
  "partners": []
 },
 "exercisePaging": true
});
