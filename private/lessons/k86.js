/* Kapitel 1 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 86,
 "level": "B2",
 "group": "Wortstellung im Satz",
 "title": "Die Satzklammer im Hauptsatz",
 "kicker": "Nachher rufe ich dich zurück.",
 "intro": "Ein deutscher Hauptsatz hat zwei feste Stellen für das Verb: Position 2 und das Satzende. Dazwischen liegt alles andere. Hier lernst du, was auf Position 1 stehen darf, wann ein Satz mit dem Verb beginnt und was hinter dem Satzende noch Platz hat.",
 "hero": "Nach dem Training {v:will} Kato noch kurz in die Bibliothek {t:gehen}.",
 "scene": {
  "kind": "bridge",
  "bubble": "Nach dem Training *will* Kato in die Bibliothek *gehen*.",
  "label": "Zwei Pfeiler tragen den Satz.",
  "alt": "Nach dem Training will Kato noch kurz in die Bibliothek gehen."
 },
 "lemmas": {
  "möchte": [
   "möchten",
   "mögen"
  ],
  "würde": "werden",
  "wird": "werden",
  "hatte": "haben",
  "wäre": "sein"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Zwölf Satztypen, eine Klammer",
   "head": [
    "Satztyp",
    "Position 1",
    "Position 2: konjugiertes Verb",
    "Mitte",
    "Ende: Verbteil 2"
   ],
   "rows": [
    [
     "Aussagesatz",
     "Selin",
     "{v:gießt}",
     "morgens die Tomaten.",
     ""
    ],
    [
     "W-Frage",
     "Wann",
     "{v:erntest}",
     "du die Kartoffeln?",
     ""
    ],
    [
     "trennbares Verb",
     "Wir",
     "{v:pflanzen}",
     "im April die Erdbeeren",
     "{t:ein}."
    ],
    [
     "Modalverb",
     "Jonas",
     "{v:will}",
     "endlich einen Apfelbaum",
     "{t:pflanzen}."
    ],
    [
     "Verb + Verb",
     "Amara",
     "{v:geht}",
     "samstags im Gartencenter",
     "{t:einkaufen}."
    ],
    [
     "Nomen + Verb",
     "Die Kinder",
     "{v:spielen}",
     "hinter der Hecke",
     "{t:Fußball}."
    ],
    [
     "Adjektiv + Verb",
     "Ich",
     "{v:bin}",
     "nach einem Tag im Beet",
     "{t:zufrieden}."
    ],
    [
     "Perfekt",
     "Der Sturm",
     "{v:hat}",
     "zwei Zäune",
     "{t:umgeworfen}."
    ],
    [
     "Plusquamperfekt",
     "Die Schnecken",
     "{v:hatten}",
     "den Salat schon",
     "{t:gefressen}."
    ],
    [
     "Futur I",
     "Der Kürbis",
     "{v:wird}",
     "bis Oktober noch kräftig",
     "{t:wachsen}."
    ],
    [
     "Passiv",
     "Die Hecke",
     "{v:wird}",
     "jedes Frühjahr",
     "{t:geschnitten}."
    ],
    [
     "Konjunktiv II",
     "Ich",
     "{v:würde}",
     "gern ein Gewächshaus",
     "{t:bauen}."
    ]
   ],
   "foot": "In Aussagen und W-Fragen gehört Position 2 immer dem <b>konjugierten Verb</b> – auch wenn es nur ein Hilfsverb ist. Gibt es einen zweiten Verbteil, wartet er am <b>Satzende</b>. Diese Klammer (Satzbrücke) entsteht bei trennbaren Verben, Modalverben, Perfekt und Plusquamperfekt, Futur, Passiv, Konjunktiv II und bei festen Verbindungen aus Verb + Verb, Nomen + Verb oder Adjektiv + Verb.",
   "scene": {
    "kind": "bridge",
    "bubble": "Wir *pflanzen* im April die Erdbeeren *ein*.",
    "label": "Position 2 und Ende halten den Satz zusammen.",
    "alt": "Wir pflanzen im April die Erdbeeren ein."
   }
  },
  {
   "type": "cards",
   "title": "Was wandert ans Satzende?",
   "items": [
    {
     "t": "das abgetrennte Präfix",
     "icon": "scissors",
     "p": "Bei trennbaren Verben bleibt der Stamm auf Position 2, die Vorsilbe geht ans Ende.",
     "ex": "Der Zug {v:fährt} pünktlich um sechs {t:ab}."
    },
    {
     "t": "der Infinitiv",
     "icon": "arrow-right-to-line",
     "p": "Nach Modalverben, nach werden (Futur), würde und nach Verben wie gehen, lernen, bleiben.",
     "ex": "Mehdi {v:lernt} gerade Fahrrad {t:fahren}."
    },
    {
     "t": "das Partizip II",
     "icon": "history",
     "p": "Im Perfekt, im Plusquamperfekt und im Passiv.",
     "ex": "Das Paket {v:ist} gestern {t:angekommen}."
    },
    {
     "t": "Nomen oder Adjektiv einer festen Verbindung",
     "icon": "link",
     "p": "Bei Verbindungen wie Klavier spielen, Rad fahren, müde sein, krank werden.",
     "ex": "Lena {v:wird} im Winter oft {t:krank}."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Wer steht auf Position 1?",
   "head": [
    "vor Position 1",
    "Position 1",
    "Position 2",
    "Subjekt",
    "Mitte",
    "Ende"
   ],
   "rows": [
    [
     "",
     "{n:Tomasz}",
     "{v:repariert}",
     "",
     "heute das Fahrrad.",
     ""
    ],
    [
     "",
     "Heute",
     "{v:repariert}",
     "{n:Tomasz}",
     "das Fahrrad.",
     ""
    ],
    [
     "",
     "Wie fast jeden Sonntag",
     "{v:will}",
     "{n:Tomasz}",
     "das Fahrrad",
     "{t:reparieren}."
    ],
    [
     "",
     "Weil die Kette quietscht,",
     "{v:repariert}",
     "{n:Tomasz}",
     "heute das Fahrrad.",
     ""
    ],
    [
     "Nein,",
     "{n:Tomasz}",
     "{v:hat}",
     "",
     "das Fahrrad noch nicht",
     "{t:repariert}."
    ]
   ],
   "foot": "Position 1 kann ein Wort sein, eine lange Wortgruppe oder sogar ein ganzer Nebensatz – sie zählt trotzdem nur als <b>eine</b> Position. Das Verb hält Position 2; das Subjekt folgt unmittelbar. Wörter wie <b>ja, nein, also, na</b> mit Komma stehen außerhalb des Satzes: Danach beginnt die Zählung wieder bei Position 1.",
   "scene": {
    "kind": "walk",
    "bubble": "Heute *repariert Tomasz* das Fahrrad.",
    "label": "Wer nach vorn kommt, schiebt das Subjekt hinter das Verb.",
    "alt": "Heute repariert Tomasz das Fahrrad."
   }
  },
  {
   "type": "cards",
   "title": "Regeln für den Satzanfang",
   "items": [
    {
     "t": "Subjekt am Verb",
     "k": "n",
     "icon": "magnet",
     "p": "Im neutralen Satz steht das Subjekt direkt links oder direkt rechts neben dem konjugierten Verb.",
     "ex": "{n:Wir} {v:fahren} morgen los. – Morgen {v:fahren} {n:wir} los."
    },
    {
     "t": "fast alles darf nach vorn",
     "icon": "move-left",
     "p": "Zeit, Ort, Grund, ein Objekt, ein Adverb, ein Nebensatz. Was vorn steht, bekommt Gewicht. Mehr dazu in der C1-Lektion zur Informationsverteilung im Satz (Kapitel 8).",
     "ex": "Diesen Film {v:habe} ich schon dreimal {t:gesehen}."
    },
    {
     "t": "Nebensatz vorn",
     "icon": "corner-down-right",
     "p": "Steht ein Nebensatz auf Position 1, beginnt der Hauptsatz direkt mit dem konjugierten Verb.",
     "ex": "Als der Regen aufhörte, {v:gingen} wir los."
    },
    {
     "t": "ja, nein, also",
     "icon": "message-circle",
     "p": "Nach diesen Wörtern mit Komma zählt der Satz neu: Danach folgt erst Position 1, dann das Verb.",
     "ex": "Ja, {n:ich} {v:komme} mit. – Nein, heute {v:habe} ich keine Zeit."
    }
   ]
  },
  {
   "type": "note",
   "title": "Kein Komma nach Position 1",
   "text": "Eine Zeit- oder Ortsangabe auf Position 1 bekommt {e:kein} Komma: Nach dem Konzert {v:fahren} wir mit der Straßenbahn heim. Ein Komma folgt nur auf einen {e:Nebensatz} am Satzanfang: Wenn das Konzert lange dauert, {v:nehmen} wir ein Taxi.",
   "scene": {
    "kind": "comma",
    "bubble": "Nach dem Konzert *fahren* wir heim.",
    "label": "Hier gehört kein Komma hin.",
    "alt": "Nach dem Konzert fahren wir mit der Straßenbahn heim."
   }
  },
  {
   "type": "cards",
   "title": "sich vor dem Subjekt?",
   "items": [
    {
     "t": "Subjekt ist ein Nomen",
     "k": "n",
     "p": "sich darf vor das Subjekt rücken.",
     "ex": "Gestern {v:hat} {e:sich} {n:der Bus} um zehn Minuten {t:verspätet}."
    },
    {
     "t": "Subjekt ist ein Pronomen",
     "k": "a",
     "p": "Das Pronomen kommt zuerst, sich folgt.",
     "ex": "Gestern {v:hat} {n:er} {e:sich} um zehn Minuten {t:verspätet}."
    }
   ],
   "scene": {
    "kind": "reflexive",
    "bubble": "Gestern hat *sich der Bus* verspätet.",
    "label": "Bei einem Nomen-Subjekt darf sich vorgehen.",
    "alt": "Gestern hat sich der Bus verspätet."
   }
  },
  {
   "type": "grid",
   "title": "Platz hinter dem Satzende: Vergleiche mit als und wie",
   "head": [
    "",
    "Position 1",
    "Position 2",
    "Mitte",
    "Ende",
    "nach dem Ende"
   ],
   "rows": [
    [
     "möglich",
     "Lena",
     "{v:hat}",
     "mehr Kuchen als ihr Bruder",
     "{t:gegessen}.",
     ""
    ],
    [
     "oft besser",
     "Lena",
     "{v:hat}",
     "mehr Kuchen",
     "{t:gegessen}",
     "{e:als ihr Bruder}."
    ],
    [
     "möglich",
     "Mehdi",
     "{v:hat}",
     "genauso schnell wie ein Profi",
     "{t:geantwortet}.",
     ""
    ],
    [
     "viel besser",
     "Mehdi",
     "{v:hat}",
     "genauso schnell",
     "{t:geantwortet}",
     "{e:wie ein Profi beim Radioquiz am Samstag}."
    ]
   ],
   "foot": "Ein Vergleich mit <b>als</b> oder <b>wie</b> darf hinter den zweiten Verbteil rücken. Das ist besonders dann üblich und gut lesbar, wenn der Vergleich lang ist: Die Klammer wird kürzer, und der Leser findet das Verb schneller.",
   "scene": {
    "kind": "comparison",
    "bubble": "Lena hat mehr Kuchen *gegessen als ihr Bruder*.",
    "label": "Der Vergleich darf hinten anhängen.",
    "alt": "Lena hat mehr Kuchen gegessen als ihr Bruder."
   }
  },
  {
   "type": "note",
   "title": "Im Gespräch noch mehr hinter dem Ende",
   "text": "Wer spricht, hängt manchmal auch andere Satzteile hinter den zweiten Verbteil: Ich {v:habe} so lange {t:gewartet} {e:auf deinen Anruf}. In geschriebenen Texten ist das selten. Mehr dazu in der C1-Lektion über Besonderheiten der gesprochenen Sprache (Kapitel 88).",
   "scene": {
    "kind": "conversation",
    "bubble": "Ich habe so lange gewartet *auf deinen Anruf*.",
    "label": "Mündlich: ein Nachtrag am Ende.",
    "alt": "Ich habe so lange gewartet auf deinen Anruf."
   }
  },
  {
   "type": "grid",
   "title": "Wenn das Verb den Satz eröffnet",
   "head": [
    "Satzart",
    "Satzanfang = Verb",
    "Mitte",
    "Ende"
   ],
   "rows": [
    [
     "Ja/Nein-Frage",
     "{v:Kommst}",
     "du morgen zum Training?",
     ""
    ],
    [
     "Ja/Nein-Frage mit Klammer",
     "{v:Hast}",
     "du den Schlüssel schon",
     "{t:abgegeben}?"
    ],
    [
     "Imperativ",
     "{v:Mach}",
     "bitte das Licht",
     "{t:aus}!"
    ],
    [
     "Imperativ (Sie)",
     "{v:Rufen}",
     "Sie uns bitte morgen",
     "{t:an}."
    ]
   ],
   "foot": "Bei Ja/Nein-Fragen und Aufforderungen steht das konjugierte Verb ganz vorn; der zweite Verbteil bleibt am Ende. Auch Wunschsätze und Bedingungen ohne <b>wenn</b> können mit dem Verb beginnen – das übst du in der C1-Lektion zu diesem Kapitel.",
   "scene": {
    "kind": "command",
    "bubble": "*Mach* bitte das Licht *aus*!",
    "label": "Aufforderung: das Verb zuerst.",
    "alt": "Mach bitte das Licht aus!"
   }
  },
  {
   "type": "note",
   "title": "Typisch Deutsch: erst die Klammer suchen",
   "text": "Die Satzklammer ist ein Markenzeichen des Deutschen. Wenn du einen eigenen Text korrigierst, suche in jedem Satz zuerst die zwei Verbteile: Ist {v:Position 2} mit dem konjugierten Verb besetzt? Wartet der Rest am {t:Ende}? Erst danach lohnt sich der Blick auf die Mitte."
  },
  {
   "type": "merk",
   "text": "Das konjugierte Verb besetzt {v:Position 2}, der Rest des Verbs schließt am {t:Ende} die Klammer. Das Subjekt hält sich direkt ans Verb. Ein Komma hinter Position 1 gibt es nur bei einem Nebensatz. Lange Vergleiche dürfen hinter das Ende."
  }
 ],
 "examples": [
  "Am Wochenende {v:streicht} Wanjiru ihr Arbeitszimmer.",
  "Den alten Schrank {v:haben} wir schon {t:verkauft}.",
  "Weil der Aufzug kaputt ist, {v:tragen} wir alles zu Fuß nach oben.",
  "Nein, morgen {v:kann} ich leider nicht {t:helfen}.",
  "Heute {v:hat} {e:sich} der Nachbar {t:vorgestellt}.",
  "Der neue Flur {v:ist} heller {t:geworden} {e:als der alte}."
 ],
 "exercises": [
  {
   "id": "ga1-u1",
   "type": "order",
   "title": "Ein Umzug mit Hindernissen",
   "instr": "Bilde aus allen Teilen einen Satz. Ein großer Anfangsbuchstabe zeigt, welcher Teil vorn steht.",
   "source": {
    "chapter": 1,
    "exercise": "1"
   },
   "items": [
    {
     "tiles": [
      "hat",
      "Im letzten Monat",
      "gefunden",
      "Wanjiru",
      "endlich eine größere Wohnung"
     ],
     "ok": [
      "Im letzten Monat hat Wanjiru endlich eine größere Wohnung gefunden"
     ],
     "end": "."
    },
    {
     "tiles": [
      "leider nicht früher",
      "ausziehen",
      "Sie",
      "durfte"
     ],
     "ok": [
      "Sie durfte leider nicht früher ausziehen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Denn",
      "gekündigt",
      "sie",
      "hatte",
      "zu spät bei ihrem Vermieter"
     ],
     "ok": [
      "Denn sie hatte zu spät bei ihrem Vermieter gekündigt"
     ],
     "end": "."
    },
    {
     "tiles": [
      "würde",
      "Am liebsten",
      "sie",
      "streichen",
      "alle Wände in einem hellen Gelb"
     ],
     "ok": [
      "Am liebsten würde sie alle Wände in einem hellen Gelb streichen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "geht",
      "am Samstag mit ihrer Schwester",
      "Lampen",
      "kaufen",
      "Sie"
     ],
     "ok": [
      "Sie geht am Samstag mit ihrer Schwester Lampen kaufen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "ihr Bruder",
      "Leider",
      "beim Tragen der Kisten nicht",
      "mit",
      "hilft"
     ],
     "ok": [
      "Leider hilft ihr Bruder beim Tragen der Kisten nicht mit"
     ],
     "end": "."
    },
    {
     "tiles": [
      "den alten Kühlschrank",
      "Wie",
      "könnten",
      "sie",
      "transportieren"
     ],
     "ok": [
      "Wie könnten sie den alten Kühlschrank transportieren"
     ],
     "end": "?"
    },
    {
     "tiles": [
      "Ihr Nachbar",
      "die Treppe",
      "findet",
      "zu eng für so ein großes Gerät"
     ],
     "ok": [
      "Ihr Nachbar findet die Treppe zu eng für so ein großes Gerät"
     ],
     "end": "."
    },
    {
     "tiles": [
      "wird",
      "Im Haus",
      "eingebaut",
      "gerade ein neuer Aufzug"
     ],
     "ok": [
      "Im Haus wird gerade ein neuer Aufzug eingebaut"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Der Hausmeister sagt:",
      "wird",
      "Er",
      "fertig",
      "sein",
      "nächste Woche"
     ],
     "ok": [
      "Der Hausmeister sagt: Er wird nächste Woche fertig sein"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "ga1-uwritten",
   "type": "type",
   "title": "Ja – und die Zeit nach vorn",
   "instr": "Beginne deine Antwort mit „Ja,“ und schreibe einen ganzen Satz. Die Zeitangabe steht direkt nach „Ja,“ auf Position 1. Achte auf das Komma nach Ja.",
   "commas": true,
   "source": {
    "chapter": 1,
    "training": 1
   },
   "items": [
    {
     "q": "Fährst du am Freitag zu deinen Eltern?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, am Freitag fahre ich zu meinen Eltern"
     ]
    },
    {
     "q": "Kannst du heute Nachmittag den Hund ausführen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, heute Nachmittag kann ich den Hund ausführen"
     ]
    },
    {
     "q": "Haben Sie gestern Abend ferngesehen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, gestern Abend habe ich ferngesehen"
     ]
    },
    {
     "q": "Kochst du am Sonntag für alle?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, am Sonntag koche ich für alle"
     ]
    },
    {
     "q": "Müssen Sie nach dem Kurs noch einkaufen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, nach dem Kurs muss ich noch einkaufen"
     ]
    },
    {
     "q": "Stehst du im Sommer früher auf?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, im Sommer stehe ich früher auf"
     ]
    },
    {
     "q": "Lesen Sie abends gern Krimis?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, abends lese ich gern Krimis"
     ]
    },
    {
     "q": "Rufst du mich morgen früh an?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, morgen früh rufe ich dich an"
     ]
    }
   ]
  },
  {
   "id": "ga1-u2",
   "type": "type",
   "title": "Carsharing auf dem Land",
   "instr": "Schreibe den Satz neu: Der markierte Teil kommt auf Position 1. Alle anderen Wörter bleiben, nur ihre Reihenfolge ändert sich.",
   "commas": true,
   "source": {
    "chapter": 1,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Fast alle Familien in unserem Dorf hatten [damals] zwei Autos.",
     "pre": "",
     "end": ".",
     "ok": [
      "Damals hatten fast alle Familien in unserem Dorf zwei Autos"
     ]
    },
    {
     "q": "Ein eigenes Auto war [für viele Rentnerinnen und Rentner] zu teuer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Für viele Rentnerinnen und Rentner war ein eigenes Auto zu teuer"
     ]
    },
    {
     "q": "Die Leute mussten [zudem] lange auf den einzigen Bus warten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Zudem mussten die Leute lange auf den einzigen Bus warten"
     ]
    },
    {
     "q": "Das Leben auf dem Land ist heute [durch ein Carsharing-Angebot am Rathaus] viel leichter geworden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Durch ein Carsharing-Angebot am Rathaus ist das Leben auf dem Land heute viel leichter geworden",
      "Durch ein Carsharing-Angebot am Rathaus ist heute das Leben auf dem Land viel leichter geworden"
     ]
    },
    {
     "q": "Man kann ein Auto per App reservieren, [wenn man sich vorher im Rathaus angemeldet hat].",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn man sich vorher im Rathaus angemeldet hat, kann man ein Auto per App reservieren"
     ]
    },
    {
     "q": "Viele Familien sparen jedes Jahr viel Geld, [dadurch dass sie ihr Zweitauto verkauft haben].",
     "pre": "",
     "end": ".",
     "ok": [
      "Dadurch dass sie ihr Zweitauto verkauft haben, sparen viele Familien jedes Jahr viel Geld",
      "Dadurch, dass sie ihr Zweitauto verkauft haben, sparen viele Familien jedes Jahr viel Geld"
     ]
    }
   ]
  },
  {
   "id": "ga1-u3",
   "type": "type",
   "title": "Ein Vortrag über Schlaf: Fehler finden",
   "instr": "In jedem Satz steht ein Fehler bei der Wortstellung oder beim Komma. Schreibe den Satz richtig. Der erste Satzteil bleibt vorn.",
   "commas": true,
   "source": {
    "chapter": 1,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Heute ich spreche über das Thema Schlaf.",
     "pre": "",
     "end": ".",
     "ok": [
      "Heute spreche ich über das Thema Schlaf"
     ]
    },
    {
     "q": "Erwachsene meistens zwischen sieben und neun Stunden brauchen Schlaf.",
     "pre": "",
     "end": ".",
     "ok": [
      "Erwachsene brauchen meistens zwischen sieben und neun Stunden Schlaf"
     ]
    },
    {
     "q": "Schichtarbeiter genauso wie junge Eltern oder Studierende, schlafen oft zu wenig.",
     "pre": "",
     "end": ".",
     "ok": [
      "Schichtarbeiter genauso wie junge Eltern oder Studierende schlafen oft zu wenig",
      "Schichtarbeiter schlafen genauso wie junge Eltern oder Studierende oft zu wenig",
      "Schichtarbeiter, genauso wie junge Eltern oder Studierende, schlafen oft zu wenig"
     ]
    },
    {
     "q": "Vor dem Einschlafen sollte ausschalten man alle Bildschirme.",
     "pre": "",
     "end": ".",
     "ok": [
      "Vor dem Einschlafen sollte man alle Bildschirme ausschalten"
     ]
    },
    {
     "q": "Wie kann einen festen Rhythmus man finden?",
     "pre": "",
     "end": "?",
     "ok": [
      "Wie kann man einen festen Rhythmus finden"
     ]
    },
    {
     "q": "Seit meiner Kindheit ich beschäftige mich mit Träumen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Seit meiner Kindheit beschäftige ich mich mit Träumen"
     ]
    },
    {
     "q": "Viele Schlafstörungen werden behandelt leider zu spät.",
     "pre": "",
     "end": ".",
     "ok": [
      "Viele Schlafstörungen werden leider zu spät behandelt"
     ]
    },
    {
     "q": "Wenn es im Zimmer zu warm ist, man wacht nachts häufiger auf.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn es im Zimmer zu warm ist, wacht man nachts häufiger auf"
     ]
    },
    {
     "q": "Meine Uhr jede Nacht zeichnet meine Schlafphasen auf.",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Uhr zeichnet jede Nacht meine Schlafphasen auf"
     ]
    },
    {
     "q": "Ich deshalb empfehle Ihnen ein festes Abendritual.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich empfehle Ihnen deshalb ein festes Abendritual",
      "Ich empfehle deshalb Ihnen ein festes Abendritual"
     ]
    }
   ]
  },
  {
   "id": "ga1-u4",
   "type": "type",
   "title": "Antwort der Sprachschule: fünf Fehler",
   "instr": "Diese E-Mail enthält fünf Sätze mit falscher Wortstellung. Schreibe jeden Satz richtig.",
   "commas": true,
   "frame": "mail",
   "subject": "Ihre Anfrage zum Abendkurs",
   "source": {
    "chapter": 1,
    "exercise": "4"
   },
   "before": {
    "type": "note",
    "title": "Die E-Mail",
    "text": "Liebe Frau Okafor, vielen Dank für Ihre Anfrage. Hier unsere Antwort – leider mit fünf Fehlern in der Wortstellung (Sätze 1–5)."
   },
   "items": [
    {
     "q": "Wie Sie in Ihrer Nachricht erwähnt haben, Sie möchten im März mit einem Kurs beginnen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wie Sie in Ihrer Nachricht erwähnt haben, möchten Sie im März mit einem Kurs beginnen"
     ]
    },
    {
     "q": "Unser nächster Abendkurs am 4. März beginnt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Unser nächster Abendkurs beginnt am 4. März"
     ]
    },
    {
     "q": "Sie schon kennen Ihr Niveau?",
     "pre": "",
     "end": "?",
     "ok": [
      "Kennen Sie Ihr Niveau schon",
      "Kennen Sie schon Ihr Niveau",
      "Sie kennen Ihr Niveau schon",
      "Sie kennen schon Ihr Niveau"
     ]
    },
    {
     "q": "Dann einen kurzen Einstufungstest Sie können online machen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Dann können Sie online einen kurzen Einstufungstest machen",
      "Dann können Sie einen kurzen Einstufungstest online machen"
     ]
    },
    {
     "q": "Bei Fragen Sie rufen bitte unser Sekretariat an.",
     "pre": "",
     "end": ".",
     "ok": [
      "Bei Fragen rufen Sie bitte unser Sekretariat an",
      "Bei Fragen rufen Sie unser Sekretariat bitte an"
     ]
    }
   ]
  },
  {
   "id": "ga1-u11",
   "type": "type",
   "title": "Nachricht an die Hausverwaltung: fünf Fehler",
   "instr": "Auch diese E-Mail hat fünf Sätze mit falscher Wortstellung. Schreibe jeden Satz richtig.",
   "commas": true,
   "frame": "mail",
   "subject": "Heizung in Wohnung 3 links",
   "source": {
    "chapter": 1,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Guten Tag, da die Heizung in meiner Wohnung seit Montag nicht funktioniert, ich wende mich heute an Sie.",
     "pre": "Guten Tag,",
     "end": ".",
     "ok": [
      "da die Heizung in meiner Wohnung seit Montag nicht funktioniert, wende ich mich heute an Sie"
     ]
    },
    {
     "q": "Ich habe angerufen schon zweimal beim Notdienst.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe schon zweimal beim Notdienst angerufen",
      "Ich habe beim Notdienst schon zweimal angerufen"
     ]
    },
    {
     "q": "Sie schicken bitte so schnell wie möglich einen Techniker vorbei.",
     "pre": "",
     "end": ".",
     "ok": [
      "Schicken Sie bitte so schnell wie möglich einen Techniker vorbei",
      "Schicken Sie bitte einen Techniker so schnell wie möglich vorbei",
      "Bitte schicken Sie so schnell wie möglich einen Techniker vorbei",
      "Bitte schicken Sie einen Techniker so schnell wie möglich vorbei"
     ]
    },
    {
     "q": "Es wäre gut, wenn der Techniker vormittags würde kommen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Es wäre gut, wenn der Techniker vormittags kommen würde",
      "Es wäre gut, wenn der Techniker vormittags käme"
     ]
    },
    {
     "q": "Unter dieser Nummer Sie erreichen mich jederzeit.",
     "pre": "",
     "end": ".",
     "ok": [
      "Unter dieser Nummer erreichen Sie mich jederzeit"
     ]
    }
   ]
  },
  {
   "id": "ga1-u5",
   "type": "order",
   "title": "Lärm in der Stadt: Sätze bauen",
   "instr": "Bilde aus allen Teilen einen Satz. Denk an die Satzklammer – und im Nebensatz an das Verb am Ende.",
   "source": {
    "chapter": 1,
    "exercise": "5"
   },
   "items": [
    {
     "tiles": [
      "Viele Innenstädte",
      "sind",
      "belastet",
      "stark",
      "durch Verkehrslärm",
      "seit Jahrzehnten"
     ],
     "ok": [
      "Viele Innenstädte sind seit Jahrzehnten stark durch Verkehrslärm belastet",
      "Viele Innenstädte sind seit Jahrzehnten durch Verkehrslärm stark belastet"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Die meisten Menschen",
      "nachts ungestört",
      "möchten",
      "schlafen",
      "können",
      "bei offenem Fenster"
     ],
     "ok": [
      "Die meisten Menschen möchten nachts ungestört bei offenem Fenster schlafen können",
      "Die meisten Menschen möchten bei offenem Fenster nachts ungestört schlafen können"
     ],
     "end": "."
    },
    {
     "tiles": [
      "An großen Kreuzungen",
      "messen",
      "Sensoren",
      "rund um die Uhr",
      "die Lautstärke"
     ],
     "ok": [
      "An großen Kreuzungen messen Sensoren rund um die Uhr die Lautstärke",
      "An großen Kreuzungen messen Sensoren die Lautstärke rund um die Uhr"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Forscher vermuten,",
      "dass",
      "erhöht",
      "auf Dauer",
      "das Risiko für Herzkrankheiten",
      "nächtlicher Lärm"
     ],
     "ok": [
      "Forscher vermuten, dass nächtlicher Lärm auf Dauer das Risiko für Herzkrankheiten erhöht",
      "Forscher vermuten, dass nächtlicher Lärm das Risiko für Herzkrankheiten auf Dauer erhöht"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "ga1-u6",
   "type": "type",
   "title": "Früher und heute: Vergleiche nach hinten",
   "instr": "Stelle den Vergleich mit als oder wie ganz ans Ende: hinter den zweiten Verbteil oder, im Nebensatz, hinter das konjugierte Verb am Schluss. Alles andere bleibt, wie es ist.",
   "commas": true,
   "source": {
    "chapter": 1,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Die Statistik zeigt, dass Jugendliche heute weniger Briefe als ihre Großeltern schreiben.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Statistik zeigt, dass Jugendliche heute weniger Briefe schreiben als ihre Großeltern"
     ]
    },
    {
     "q": "Ein Smartphone nimmt heute bessere Fotos als viele teure Kameras von 2005 auf.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein Smartphone nimmt heute bessere Fotos auf als viele teure Kameras von 2005"
     ]
    },
    {
     "q": "Das Wetter wird heute viel genauer als vor dreißig Jahren vorhergesagt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Wetter wird heute viel genauer vorhergesagt als vor dreißig Jahren"
     ]
    },
    {
     "q": "Mit einer Übersetzungs-App kann man sich im Ausland fast so leicht wie zu Hause verständigen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Mit einer Übersetzungs-App kann man sich im Ausland fast so leicht verständigen wie zu Hause"
     ]
    },
    {
     "q": "Forscher prüfen, ob Kinder heute genauso viel wie vor fünfzig Jahren draußen spielen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Forscher prüfen, ob Kinder heute genauso viel draußen spielen wie vor fünfzig Jahren"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Ja – und die Zeit nach vorn",
  "intro": "Lies die Frage und antworte laut mit „Ja“. Die Zeitangabe kommt direkt nach „Ja,“ auf Position 1, dann das Verb.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "calendar",
      "am Dienstag"
     ],
     [
      "x",
      "message-circle",
      "Gehst du am Dienstag zum Zahnarzt?"
     ]
    ],
    "say": "Ja, am Dienstag {v:gehe} ich zum Zahnarzt."
   },
   {
    "cue": [
     [
      "x",
      "sunrise",
      "morgen früh"
     ],
     [
      "x",
      "message-circle",
      "Holst du morgen früh die Brötchen?"
     ]
    ],
    "say": "Ja, morgen früh {v:hole} ich die Brötchen."
   },
   {
    "cue": [
     [
      "x",
      "clock",
      "nach der Arbeit"
     ],
     [
      "x",
      "message-circle",
      "Kannst du nach der Arbeit das Paket abholen?"
     ]
    ],
    "say": "Ja, nach der Arbeit {v:kann} ich das Paket {t:abholen}."
   },
   {
    "cue": [
     [
      "x",
      "snowflake",
      "im Winter"
     ],
     [
      "x",
      "message-circle",
      "Fahren Sie im Winter oft Ski?"
     ]
    ],
    "say": "Ja, im Winter {v:fahre} ich oft Ski."
   },
   {
    "cue": [
     [
      "x",
      "moon",
      "gestern Nacht"
     ],
     [
      "x",
      "message-circle",
      "Hast du gestern Nacht schlecht geschlafen?"
     ]
    ],
    "say": "Ja, gestern Nacht {v:habe} ich schlecht {t:geschlafen}."
   },
   {
    "cue": [
     [
      "x",
      "utensils",
      "in der Mittagspause"
     ],
     [
      "x",
      "message-circle",
      "Rufen Sie in der Mittagspause Ihre Mutter an?"
     ]
    ],
    "say": "Ja, in der Mittagspause {v:rufe} ich meine Mutter {t:an}."
   },
   {
    "cue": [
     [
      "x",
      "calendar-days",
      "jedes Wochenende"
     ],
     [
      "x",
      "message-circle",
      "Putzt du jedes Wochenende das Bad?"
     ]
    ],
    "say": "Ja, jedes Wochenende {v:putze} ich das Bad."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "im Mai"
     ],
     [
      "x",
      "message-circle",
      "Willst du im Mai nach Lissabon fliegen?"
     ]
    ],
    "say": "Ja, im Mai {v:will} ich nach Lissabon {t:fliegen}."
   },
   {
    "cue": [
     [
      "x",
      "hourglass",
      "seit dem Frühling"
     ],
     [
      "x",
      "message-circle",
      "Lernen Sie seit dem Frühling Koreanisch?"
     ]
    ],
    "say": "Ja, seit dem Frühling {v:lerne} ich Koreanisch."
   }
  ]
 },
 "source": {
  "chapter": 1,
  "partners": []
 },
 "exercisePaging": true
});
