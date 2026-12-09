/* Kapitel 53 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 453,
 "level": "C1",
 "group": "Nomen, Artikel und Pronomen",
 "title": "Den Bezug halten: man … man, jeder … er, alle … sie",
 "kicker": "Wer jemanden einlädt, sollte ihn auch begrüßen.",
 "intro": "Sprichst du nach man, jeder, jemand, niemand oder alle über dieselbe Person weiter, musst du die passenden Pronomen und Possessivartikel wählen. man bleibt man, jeder, jemand und niemand führen zu er und sein, alle zu sie und ihr.",
 "hero": "Wenn man umzieht, muss man seine neue Adresse überall angeben – und jeder, der das vergisst, wartet lange auf seine Post.",
 "scene": {
  "kind": "token-path",
  "bubble": "Wenn *man* umzieht, ändert *man seine* Adresse.",
  "label": "Der Bezug bleibt derselbe",
  "alt": "Wenn man umzieht, ändert man seine Adresse. Der Bezug bleibt derselbe.",
  "tokens": [
   "man",
   "umzieht",
   "man",
   "seine Adresse"
  ]
 },
 "understand": [
  {
   "type": "cards",
   "title": "Kurz wiederholt: wer ist gemeint?",
   "items": [
    {
     "t": "man",
     "s": "Singular",
     "p": "Menschen allgemein, unpersönlich.",
     "ex": "Hier wartet {n:man} lange auf den Bus."
    },
    {
     "t": "jeder / jede",
     "s": "Singular",
     "p": "jede einzelne Person.",
     "ex": "{n:Jede} hat eine Stimme."
    },
    {
     "t": "jemand / niemand",
     "s": "Singular",
     "p": "eine unbekannte Person / keine Person.",
     "ex": "{n:Niemand} hat angerufen."
    },
    {
     "t": "alle",
     "s": "Plural",
     "p": "alle Menschen zusammen.",
     "ex": "{n:Alle} sind gekommen."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Mit welchem Wort geht es weiter?",
   "head": [
    "am Anfang",
    "Pronomen",
    "Possessivartikel",
    "Beispiel"
   ],
   "rows": [
    [
     "man",
     "man (Akk. einen, Dat. einem)",
     "sein-",
     "Wenn {n:man} neu im Job ist, stellt {n:man} {e:seine} Fragen am besten früh."
    ],
    [
     "jeder / jede",
     "er / sie",
     "sein- / ihr-",
     "{n:Jede} Sängerin bringt {e:ihre} Noten mit, wenn {n:sie} zur Probe kommt."
    ],
    [
     "jemand",
     "er",
     "sein-",
     "Falls {n:jemand} {e:seinen} Ausweis vergessen hat, soll {n:er} sich am Eingang melden."
    ],
    [
     "niemand",
     "er",
     "sein-",
     "{n:Niemand} verlässt den Raum, bevor {n:er} {e:seinen} Test abgegeben hat."
    ],
    [
     "alle",
     "sie",
     "ihr-",
     "{n:Alle} waren erleichtert, als {n:sie} {e:ihre} Ergebnisse sahen."
    ]
   ],
   "foot": "Ein Pronomen am Satzanfang legt fest, wie der Text weitergeht. Bei jemand und niemand ist das grammatische Genus maskulin: Es folgen er und sein, auch wenn Frauen mitgemeint sind.",
   "scene": {
    "kind": "token-path",
    "bubble": "*Niemand* geht, bevor *er seinen* Test abgibt.",
    "label": "niemand → er → sein",
    "alt": "Niemand geht, bevor er seinen Test abgibt. niemand führt zu er und sein.",
    "tokens": [
     "Niemand",
     "geht",
     "er",
     "seinen Test"
    ]
   }
  },
  {
   "type": "note",
   "title": "man nicht mit er fortsetzen",
   "text": "Nach man folgt wieder man, nicht er: Wenn {n:man} müde ist, sollte {n:man} schlafen (nicht: sollte er schlafen). Im Akkusativ und Dativ heißt es einen und einem: Wenn {n:man} krank ist, ruft {d:einem} niemand zurück. Das Possessivwort ist sein-: Man vergisst leicht {e:seine} guten Vorsätze."
  },
  {
   "type": "cards",
   "title": "jeder oder alle: Singular und Plural nicht vermischen",
   "items": [
    {
     "t": "jed- = Singular",
     "s": "er / sie, sein / ihr",
     "p": "Nach jeder bleibt der Text im Singular.",
     "ex": "{n:Jeder} zahlt {e:seinen} Beitrag, bevor {n:er} das Fitnessstudio benutzt."
    },
    {
     "t": "alle = Plural",
     "s": "sie, ihr",
     "p": "Nach alle bleibt der Text im Plural.",
     "ex": "{n:Alle} zahlen {e:ihren} Beitrag, bevor {n:sie} das Studio benutzen."
    },
    {
     "t": "geschlechtergerecht",
     "s": "Stilfrage",
     "p": "Wer nicht nur er schreiben möchte, wechselt oft zu alle … sie oder schreibt jeder und jede … er oder sie. Grammatisch korrekt sind beide Lösungen, wenn der Bezug einheitlich bleibt.",
     "ex": "{n:Alle} Teilnehmenden geben {e:ihre} Unterlagen ab."
    }
   ],
   "scene": {
    "kind": "conversation",
    "bubble": "*Alle* zahlen *ihren* Beitrag.",
    "label": "alle: Plural · jed-: Singular",
    "alt": "Alle zahlen ihren Beitrag. alle steht im Plural, jed- im Singular."
   }
  },
  {
   "type": "merk",
   "text": "{n:man} → man / sein · {n:jeder} → er / sein · {n:jede} → sie / ihr · {n:jemand}, {n:niemand} → er / sein · {n:alle} → sie / ihr. alle: Plural, jed-: Singular."
  }
 ],
 "examples": [
  "Wenn {n:man} viel liest, erweitert {n:man} {e:seinen} Wortschatz.",
  "{n:Jeder} sollte wissen, wo {n:er} im Notfall {e:seinen} Arzt erreicht.",
  "Hat {n:jemand} {e:seine} Jacke hier liegen lassen? Dann soll {n:er} sie bitte abholen.",
  "{n:Alle} waren froh, als {n:sie} endlich {e:ihr} Ziel erreicht hatten."
 ],
 "exercises": [
  {
   "id": "ga53-u3",
   "type": "fill",
   "title": "Sprachen lernen: der Bezug bleibt",
   "instr": "Ergänze die Wörter aus dem Kasten.",
   "bank": [
    "jemand",
    "jemand",
    "jemand",
    "er",
    "er",
    "niemand",
    "jeder",
    "seinem",
    "einem",
    "man"
   ],
   "source": {
    "chapter": 53,
    "exercise": "3"
   },
   "items": [
    "Wenn [[jemand]] mit zwei Sprachen aufgewachsen ist, lernt [[er]] später oft leichter eine dritte.",
    "Studien deuten darauf hin, dass [[jemand]], der regelmäßig Romane liest, neue Wörter schneller behält …",
    "… als [[jemand]], der nur Vokabellisten auswendig lernt.",
    "Trotzdem sollte [[niemand]] den Mut verlieren, …",
    "… nur weil [[er]] erst mit fünfzig mit einer neuen Sprache anfängt.",
    "Wer dranbleibt, macht Fortschritte, und [[jeder]] darf in [[seinem]] eigenen Tempo lernen.",
    "Ein Tandempartner hilft [[einem]] vor allem dann, wenn [[man]] sich beim Sprechen noch unsicher fühlt."
   ],
   "perGap": true
  },
  {
   "id": "ga53-u4",
   "type": "fill",
   "title": "Stimmt das? Pronomen und Possessivartikel",
   "instr": "Ergänze das Pronomen oder den Possessivartikel, der den Bezug fortführt. Überlege dann, ob du der Aussage zustimmst.",
   "source": {
    "chapter": 53,
    "exercise": "4"
   },
   "items": [
    "Jeder lernt am besten, wenn [[er]] ausgeschlafen ist.",
    "Wenn man umzieht, verliert man leicht [[seine]] alten Freunde aus den Augen.",
    "Wenn man viel reist, versteht [[man]] andere Kulturen besser.",
    "Niemand arbeitet gern, wenn [[er]] sich nicht respektiert fühlt.",
    "Wenn man jemanden bewundert, wünscht man sich, dass [[er]] einen auch mag.",
    "Alle sind zufriedener, wenn [[sie]] genug Schlaf bekommen.",
    "Jede Mutter weiß, wie müde [[sie]] nach einer schlaflosen Nacht ist.",
    "Man sollte niemandem vertrauen, bevor man [[ihn]] richtig kennt.",
    "Jeder sollte [[sein]] Handy beim gemeinsamen Essen weglegen."
   ],
   "perGap": true
  },
  {
   "id": "ga53-u5",
   "type": "fill",
   "title": "Die Hausordnung im Wohnheim",
   "instr": "Ergänze die Wörter aus dem Kasten. Bei jemand und niemand ist die Endung in Klammern freiwillig.",
   "bank": [
    "niemand",
    "niemand",
    "niemand",
    "niemand(en)",
    "jeder",
    "jeder",
    "jemand",
    "jemand",
    "jemand(em)",
    "jedem",
    "er",
    "er",
    "er",
    "er",
    "er",
    "seinem",
    "seinen"
   ],
   "source": {
    "chapter": 53,
    "exercise": "5"
   },
   "items": [
    "Nach 22 Uhr darf [[niemand]] im Flur laute Musik abspielen.",
    "[[Jeder]] darf sein Zimmer nach [[seinem]] eigenen Geschmack einrichten.",
    "Allerdings muss [[er|jeder]] beim Auszug alle Löcher in der Wand wieder schließen.",
    "Wenn [[jemand]] Besuch über Nacht bekommt, muss [[er]] ihn an der Rezeption anmelden.",
    "Wenn [[jemandem|jemand]] der Lärm aus dem Nachbarzimmer auf die Nerven geht, sollte [[er]] zuerst freundlich anklopfen.",
    "[[Niemand]] darf die Küche verlassen, bevor [[er]] sein Geschirr gespült hat.",
    "Die Hausverwaltung hilft [[jedem]], der Fragen zum Mietvertrag hat.",
    "Letzte Woche hat [[jemand]] den Kellerschlüssel mitgenommen, aber [[er]] hat sich bis heute nicht gemeldet.",
    "Am Wochenende sitzt [[niemand]] an der Rezeption; im Notfall ruft man die Hausmeisterin an.",
    "Ich habe nachgefragt, aber [[niemanden|niemand]] getroffen, der den Schlüssel gesehen hat.",
    "Wenn [[jeder]] [[seinen]] Müll selbst trennt, bleibt die Küche für alle sauber."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Sprechen: den Bezug fortführen",
  "intro": "Ergänze den Satz laut mit dem passenden Pronomen oder Possessivartikel.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "book-open",
      "Jeder macht ___ Hausaufgaben selbst."
     ],
     [
      "e",
      "",
      "Possessiv"
     ]
    ],
    "say": "{n:Jeder} macht {e:seine} Hausaufgaben selbst."
   },
   {
    "cue": [
     [
      "x",
      "book-open",
      "Jede bringt ___ Laptop mit."
     ],
     [
      "e",
      "",
      "Possessiv"
     ]
    ],
    "say": "{n:Jede} bringt {e:ihren} Laptop mit."
   },
   {
    "cue": [
     [
      "x",
      "moon",
      "Wenn man müde ist, sollte ___ schlafen."
     ],
     [
      "n",
      "",
      "Pronomen"
     ]
    ],
    "say": "Wenn {n:man} müde ist, sollte {n:man} schlafen."
   },
   {
    "cue": [
     [
      "x",
      "key",
      "Wenn jemand den Schlüssel findet, soll ___ ihn abgeben."
     ],
     [
      "n",
      "",
      "Pronomen"
     ]
    ],
    "say": "Wenn {n:jemand} den Schlüssel findet, soll {n:er} ihn abgeben."
   },
   {
    "cue": [
     [
      "x",
      "door-open",
      "Niemand geht, bevor ___ ___ Platz aufgeräumt hat."
     ],
     [
      "e",
      "",
      "Pronomen + Possessiv"
     ]
    ],
    "say": "{n:Niemand} geht, bevor {n:er} {e:seinen} Platz aufgeräumt hat."
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Alle freuen sich, wenn ___ ___ Urlaub planen."
     ],
     [
      "e",
      "",
      "Pronomen + Possessiv"
     ]
    ],
    "say": "{n:Alle} freuen sich, wenn {n:sie} {e:ihren} Urlaub planen."
   },
   {
    "cue": [
     [
      "x",
      "heart-pulse",
      "Wenn man krank ist, hilft ___ ein Tee."
     ],
     [
      "d",
      "",
      "man im Dativ"
     ]
    ],
    "say": "Wenn {n:man} krank ist, hilft {d:einem} ein Tee."
   },
   {
    "cue": [
     [
      "x",
      "smile",
      "Wenn man Glück hat, besucht ___ ein alter Freund."
     ],
     [
      "a",
      "",
      "man im Akkusativ"
     ]
    ],
    "say": "Wenn {n:man} Glück hat, besucht {a:einen} ein alter Freund."
   }
  ]
 },
 "source": {
  "chapter": 53,
  "partners": []
 },
 "exercisePaging": true
});
