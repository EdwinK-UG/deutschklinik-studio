/* Kapitel 50 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 139,
 "level": "B2",
 "group": "Nomen, Artikel und Pronomen",
 "title": "Die n-Deklination: maskuline Nomen mit -(e)n",
 "kicker": "der Kollege – den Kollegen – des Kollegen",
 "intro": "Einige maskuline Nomen bekommen in allen Formen außer dem Nominativ Singular die Endung -n oder -en. Du lernst, welche Nomen dazugehören, welche Sonderfälle es gibt (Herr, Name, Herz) und warum auf Briefumschlägen Herrn steht.",
 "hero": "Ich habe den neuen Kollegen gestern dem Präsidenten vorgestellt.",
 "scene": {
  "kind": "valency",
  "bubble": "Ich frage *den Kollegen*.",
  "label": "Akkusativ mit -n",
  "alt": "Ich frage den Kollegen. Akkusativ mit -n",
  "verb": "fragen",
  "roles": [
   {
    "case": "A",
    "text": "den Kollegen"
   }
  ]
 },
 "understand": [
  {
   "type": "grid",
   "title": "Normale Deklination und n-Deklination",
   "head": [
    "Kasus",
    "normale Deklination",
    "n-Deklination"
   ],
   "rows": [
    [
     "Nominativ",
     "der Hund",
     "der Kollege"
    ],
    [
     "Akkusativ",
     "den Hund",
     "den Kollege{e:n}"
    ],
    [
     "Dativ",
     "dem Hund",
     "dem Kollege{e:n}"
    ],
    [
     "Genitiv",
     "des Hund{e:es}",
     "des Kollege{e:n}"
    ],
    [
     "Plural",
     "die Hund{e:e}",
     "die Kollege{e:n}"
    ]
   ],
   "foot": "Nomen der n-Deklination sind immer maskulin. Außer im Nominativ Singular enden alle Formen auf -n oder -en, auch der ganze Plural. Ein Genitiv-s gibt es nicht: des Kollegen, nicht des Kollegens.",
   "scene": {
    "kind": "valency",
    "bubble": "mit *dem Kollegen*",
    "label": "Dativ mit -n",
    "alt": "mit dem Kollegen – Dativ mit -n",
    "verb": "mit",
    "roles": [
     {
      "case": "D",
      "text": "dem Kollegen"
     }
    ]
   }
  },
  {
   "type": "cards",
   "title": "Welche Nomen gehören dazu?",
   "items": [
    {
     "t": "Männliche Personen auf -e",
     "k": "n",
     "s": "auch Nationalitäten",
     "ex": "der Kunde, der Neffe, der Kroate, der Grieche"
    },
    {
     "t": "Männliche Tiere auf -e",
     "k": "n",
     "ex": "der Hase, der Affe, der Rabe, der Bulle"
    },
    {
     "t": "Endungen -ist, -ent, -ant, -and, -at, -graf (auch -oge)",
     "k": "a",
     "s": "oft Fremdwörter, auch für Dinge",
     "ex": "der Polizist, der Patient, der Diamant, der Doktorand, der Kandidat, der Fotograf, der Biologe"
    },
    {
     "t": "Einzelne Nomen ohne Gruppe",
     "k": "d",
     "s": "Liste lernen",
     "ex": "der Architekt, der Astronaut, der Bär, der Bauer, der Fürst, der Graf, der Held, der Herr, der Mensch, der Nachbar, der Prinz, der Ungar"
    }
   ]
  },
  {
   "type": "grid",
   "title": "Abstrakte Nomen auf -e: im Genitiv -ns",
   "head": [
    "Nominativ",
    "Akkusativ / Dativ",
    "Genitiv"
   ],
   "rows": [
    [
     "der Name",
     "den / dem Name{e:n}",
     "des Name{e:ns}"
    ],
    [
     "der Gedanke",
     "den / dem Gedanke{e:n}",
     "des Gedanke{e:ns}"
    ],
    [
     "der Glaube",
     "den / dem Glaube{e:n}",
     "des Glaube{e:ns}"
    ],
    [
     "der Buchstabe",
     "den / dem Buchstabe{e:n}",
     "des Buchstabe{e:ns}"
    ],
    [
     "der Friede",
     "den / dem Friede{e:n}",
     "des Friede{e:ns}"
    ]
   ],
   "foot": "Achtung: Diese Nomen bekommen im Genitiv zusätzlich ein -s. Ebenso: der Wille – des Willens."
  },
  {
   "type": "note",
   "title": "Herr: im Singular -n, im Plural -en",
   "text": "den Herr{e:n}, dem Herr{e:n}, des Herr{e:n} – aber die Herr{e:en}. In der Anschrift eines Briefes steht der Akkusativ (gedacht: an Herrn): Herrn Daniel Adeyemi. In der Anrede steht der Nominativ: Sehr geehrter Herr Adeyemi. Vor einem Namen wird Herr immer mitdekliniert: Ich spreche mit Herrn Lee."
  },
  {
   "type": "note",
   "title": "Sonderfall: das Herz",
   "text": "Das Herz ist neutral und hat eigene Formen: Akkusativ das Herz, Dativ dem Herz{e:en}, Genitiv des Herz{e:ens}, Plural die Herz{e:en}. In der Medizin und in der Umgangssprache wird Herz oft normal dekliniert: die Funktion des Herzes, am Herz operieren."
  },
  {
   "type": "merk",
   "text": "Im Alltag hört und liest man immer öfter Formen ohne -(e)n: mit dem Präsident, den Kandidat. In geschriebenen Texten und in Prüfungen gelten die Formen mit -(e)n als richtig."
  }
 ],
 "examples": [
  "Kennst du den {e:Kunden} mit dem roten Hut?",
  "Die Ärztin spricht mit dem {e:Patienten}.",
  "Das Fahrrad meines {e:Nachbarn} steht im Hof.",
  "Wie war noch mal der Name des {e:Fotografen}?",
  "Sie hat den {e:Glauben} an das Projekt nie verloren.",
  "Brief an {e:Herrn} Lee: Sehr geehrter Herr Lee, …"
 ],
 "exercises": [
  {
   "id": "ga50-u1",
   "type": "select",
   "title": "Welches Nomen gehört zur n-Deklination?",
   "instr": "In jedem Paar gehört genau ein Nomen zur n-Deklination. Wähle es aus.",
   "source": {
    "chapter": 50,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Wortpaar 1",
     "options": [
      "der Däne",
      "der Holländer"
     ],
     "ok": [
      "der Däne"
     ]
    },
    {
     "q": "Wortpaar 2",
     "options": [
      "der Lehrer",
      "der Praktikant"
     ],
     "ok": [
      "der Praktikant"
     ]
    },
    {
     "q": "Wortpaar 3",
     "options": [
      "der Diamant",
      "der Rubin"
     ],
     "ok": [
      "der Diamant"
     ]
    },
    {
     "q": "Wortpaar 4",
     "options": [
      "das Kaninchen",
      "der Hase"
     ],
     "ok": [
      "der Hase"
     ]
    },
    {
     "q": "Wortpaar 5",
     "options": [
      "der Grieche",
      "der Österreicher"
     ],
     "ok": [
      "der Grieche"
     ]
    },
    {
     "q": "Wortpaar 6",
     "options": [
      "der Traum",
      "der Gedanke"
     ],
     "ok": [
      "der Gedanke"
     ]
    },
    {
     "q": "Wortpaar 7",
     "options": [
      "der Rabe",
      "der Adler"
     ],
     "ok": [
      "der Rabe"
     ]
    },
    {
     "q": "Wortpaar 8",
     "options": [
      "der Kaiser",
      "der Prinz"
     ],
     "ok": [
      "der Prinz"
     ]
    },
    {
     "q": "Wortpaar 9",
     "options": [
      "der Kunde",
      "der Käufer"
     ],
     "ok": [
      "der Kunde"
     ]
    },
    {
     "q": "Wortpaar 10",
     "options": [
      "der Hengst",
      "der Bulle"
     ],
     "ok": [
      "der Bulle"
     ]
    },
    {
     "q": "Wortpaar 11",
     "options": [
      "der Held",
      "der Sieger"
     ],
     "ok": [
      "der Held"
     ]
    },
    {
     "q": "Wortpaar 12",
     "options": [
      "der Reporter",
      "der Journalist"
     ],
     "ok": [
      "der Journalist"
     ]
    }
   ]
  },
  {
   "id": "ga50-u2",
   "type": "fill",
   "title": "Endungen ergänzen",
   "instr": "Ergänze die Endung -n oder -en.",
   "source": {
    "chapter": 50,
    "exercise": "2"
   },
   "items": [
    "Wir haben im Urlaub einen Kroate[[n]] kennengelernt. Ich habe mit dem Herr[[n]] lange über seinen Name[[n]] gesprochen.",
    "Im Wildpark beobachten wir einen Hase[[n]], einen Bär[[en]] und mehrere Rabe[[n]].",
    "In der Agentur spreche ich täglich mit einem Fotograf[[en]], einem Praktikant[[en]], einem Biologe[[n]], einem Polizist[[en]] und einem Kandidat[[en]]."
   ],
   "perGap": true
  },
  {
   "id": "ga50-u3",
   "type": "fill",
   "title": "Unser Chor",
   "instr": "Ergänze die Endung, wenn eine nötig ist. Wenn keine Endung fehlt, schreibe – (oder -).",
   "source": {
    "chapter": 50,
    "exercise": "3"
   },
   "items": [
    "In unserem Chor singen zwei Pole[[n]], ein Franzose[[–|-|0]], drei Grieche[[n]], ein Kanadier[[–|-|0]] und ich.",
    "Fast alle sind berufstätig: Es gibt einen Journalist[[en]], einen Chirurg[[en]], einen Bäcker[[–|-|0]], einen Soldat[[en]], zwei Elektriker[[–|-|0]], und zwei sind noch Praktikant[[en]].",
    "Unser Chorleiter[[–|-|0]] ist ein älterer Herr[[–|-|0]] mit dem Name[[n]] Brandt.",
    "Er ist eigentlich Komponist[[–|-|0]] und arbeitet seit Jahren mit einem bekannten Pianist[[en]] zusammen.",
    "Wir alle schätzen die Geduld von Herr[[n]] Brandt.",
    "Was den Gedanke[[n]] an den nächsten Auftritt angeht, sind alle außer dem Franzose[[n]] und den beiden Grieche[[n]] ziemlich nervös.",
    "Ich verstehe mich mit jedem Mensch[[en]] im Chor gut.",
    "Einer der Pole[[n]] ist sogar ein enger Freund[[–|-|0]] meines Nachbar[[n]] geworden.",
    "Am Ende jedes Konzerts singen wir ein Lied über den Friede[[n]], das allen zu Herz[[en]] geht.",
    "Nächste Woche bekommen wir einen neuen Kollege[[n]] – einen Student[[en]] aus Kenia."
   ],
   "perGap": true
  },
  {
   "id": "ga50-u4",
   "type": "fill",
   "title": "Gemischt: Genitiv bilden",
   "instr": "n-Deklination, abstrakte Nomen auf -e oder normale Deklination? Ergänze die Genitivendung. Wenn keine Endung fehlt, schreibe –.",
   "source": {
    "chapter": 50,
    "exercise": "4"
   },
   "items": [
    "die Leistung des Satellit[[en]], der Batterie[[–|-|0]], des Motor[[s]], des Herz[[ens|es]]",
    "das Honorar des Fotograf[[en]], des Tischler[[s]], des Pilot[[en]], des Biologe[[n]]",
    "die Bedeutung des Buchstabe[[ns]], des Wort[[es|s]], des Gedanke[[ns]], des Held[[en]]",
    "der Wert der Gesundheit[[–|-|0]], des Glaube[[ns]], des Vertrauen[[s]]",
    "die Rechte des Kunde[[n]], des Patient[[en]], des Konsument[[en]], des Gast[[es|s]]",
    "das Ergebnis der Prüfung[[–|-|0]], des Versuch[[s|es]], des Projekt[[s|es]]"
   ],
   "perGap": true
  },
  {
   "id": "ga50-u5",
   "type": "fill",
   "frame": "mail",
   "subject": "Willkommen im Institut",
   "title": "Ein Willkommensbrief",
   "instr": "Ergänze -n oder -en, wenn nötig. Wenn keine Endung fehlt, schreibe –.",
   "source": {
    "chapter": 50,
    "exercise": "5"
   },
   "items": [
    "Anschrift: Herr[[n]] Daniel Adeyemi, Gartenweg 8, 28195 Bremen",
    "Sehr geehrter Herr[[–|-|0]] Adeyemi,",
    "wir freuen uns, Sie ab dem ersten Juli[[–|-|0]] als neuen Mitarbeiter in unserem Labor[[–|-|0]] begrüßen zu dürfen.",
    "In der ersten Woche stellen wir Ihnen einen erfahrenen Kollege[[n]] als Ansprechpartner[[–|-|0]] zur Seite[[–|-|0]].",
    "Er begleitet Sie auch zum Hausfotograf[[en]], der das Bild für Ihren Ausweis[[–|-|0]] macht.",
    "Danach folgt ein Gespräch mit dem Präsident[[en]] des Institut[[s|es]] und mit unserem Doktorand[[en]] Herr[[n]] Lee.",
    "Sie arbeiten im Team von Professor[[–|-|0]] Ilić. Mit freundlichen Grüßen, im Name[[n]] des ganzen Team[[s]]"
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Sprechen: mit -n oder ohne?",
  "intro": "Bilde mit den Stichwörtern einen Satz und sprich ihn laut. Kontrolliere dann die Lösung.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "user",
      "der Kunde"
     ],
     [
      "a",
      "",
      "ich / beraten"
     ]
    ],
    "say": "Ich berate den {e:Kunden}."
   },
   {
    "cue": [
     [
      "x",
      "stethoscope",
      "der Patient"
     ],
     [
      "d",
      "",
      "die Ärztin / sprechen mit"
     ]
    ],
    "say": "Die Ärztin spricht mit dem {e:Patienten}."
   },
   {
    "cue": [
     [
      "x",
      "home",
      "der Nachbar"
     ],
     [
      "e",
      "",
      "das Auto / Genitiv"
     ]
    ],
    "say": "Das ist das Auto meines {e:Nachbarn}."
   },
   {
    "cue": [
     [
      "x",
      "pen-line",
      "der Name"
     ],
     [
      "e",
      "",
      "die Schreibweise / Genitiv"
     ]
    ],
    "say": "Wie ist die Schreibweise des {e:Namens}?"
   },
   {
    "cue": [
     [
      "x",
      "mail",
      "Herr Okafor"
     ],
     [
      "e",
      "",
      "Brief / schreiben an"
     ]
    ],
    "say": "Ich schreibe einen Brief an {e:Herrn} Okafor."
   },
   {
    "cue": [
     [
      "x",
      "camera",
      "der Fotograf"
     ],
     [
      "a",
      "",
      "wir / fragen / nach dem Preis"
     ]
    ],
    "say": "Wir fragen den {e:Fotografen} nach dem Preis."
   },
   {
    "cue": [
     [
      "x",
      "heart",
      "das Herz"
     ],
     [
      "d",
      "",
      "von ganzem … / danken"
     ]
    ],
    "say": "Ich danke dir von ganzem {e:Herzen}."
   }
  ]
 },
 "source": {
  "chapter": 50,
  "partners": []
 },
 "exercisePaging": true
});
