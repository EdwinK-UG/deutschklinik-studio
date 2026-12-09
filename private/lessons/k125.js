/* Kapitel 36 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 125,
 "level": "B2",
 "group": "Zeiten",
 "title": "Perfekt, Plusquamperfekt und Präteritum bilden",
 "kicker": "Die Tasse ist zerbrochen – wer hat sie vom Tisch gestoßen?",
 "intro": "Für Vergangenes hat das Deutsche drei Formen: das Perfekt und das Plusquamperfekt mit einem Hilfsverb und das Präteritum als einfache Form. Hier lernst du, wie man sie bildet und wann sein oder haben das Hilfsverb ist.",
 "hero": "Die Tasse ist zerbrochen, aber wessen Ellbogen hat sie vom Tisch gestoßen?",
 "scene": {
  "kind": "broken-glass",
  "bubble": "Die Tasse *ist zerbrochen*. Wer *hat* sie vom Tisch *gestoßen*?",
  "label": "sein oder haben?",
  "alt": "Eine zerbrochene Tasse am Boden. Die Tasse ist zerbrochen. Wer hat sie vom Tisch gestoßen?"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Zwei Zeitformen mit Hilfsverb",
   "head": [
    "Zeitform",
    "So wird sie gebildet",
    "Beispiele"
   ],
   "rows": [
    [
     "Perfekt",
     "sein oder haben im Präsens + Partizip II",
     "sie {v:ist} {t:gelandet} · sie {v:hat} {t:geschlafen}"
    ],
    [
     "Plusquamperfekt",
     "sein oder haben im Präteritum + Partizip II",
     "sie {v:war} {t:gelandet} · sie {v:hatte} {t:geschlafen}"
    ]
   ],
   "foot": "Beide Zeitformen bestehen aus zwei Teilen. Nur das Hilfsverb ändert sich je nach Person (ich bin, du bist, wir waren …); das Partizip II bleibt immer gleich. Welches Hilfsverb ein Verb braucht, gilt für Perfekt und Plusquamperfekt gleichermaßen: ist gelandet → war gelandet.",
   "scene": {
    "kind": "token-path",
    "bubble": "Die Fähre *war* pünktlich *angekommen*.",
    "label": "Hilfsverb + Partizip II",
    "alt": "Die Fähre war pünktlich angekommen. Hilfsverb und Partizip II",
    "tokens": [
     "Die Fähre",
     "war",
     "pünktlich",
     "angekommen"
    ]
   }
  },
  {
   "type": "grid",
   "title": "Die Satzklammer im Hauptsatz",
   "head": [
    "Vorfeld",
    "Position 2: Hilfsverb",
    "Mittelfeld",
    "Satzende: Partizip II"
   ],
   "label": false,
   "rows": [
    [
     "Mira",
     "{v:ist}",
     "heute schon um fünf Uhr",
     "{t:losgefahren}."
    ],
    [
     "Sie",
     "{v:hatte}",
     "den Wecker am Vorabend extra früh",
     "{t:gestellt}."
    ],
    [
     "Gestern",
     "{v:haben}",
     "wir lange im Garten",
     "{t:gesessen}."
    ]
   ],
   "foot": "Das konjugierte Hilfsverb steht im Aussagesatz an zweiter Stelle, das Partizip II schließt den Satz ab. Alles andere steht dazwischen. Steht ein anderer Satzteil im Vorfeld (Gestern …), rückt das Subjekt hinter das Hilfsverb."
  },
  {
   "type": "cards",
   "title": "Perfekt mit sein: drei Gruppen und zwei Sonderfälle",
   "items": [
    {
     "t": "Grundbedingung",
     "k": "ac",
     "icon": "circle-slash",
     "p": "sein kommt nur bei Verben vor, die <b>kein Akkusativobjekt</b> haben. Zusätzlich muss eine der folgenden Bedeutungen passen.",
     "ex": "Das Kind {v:ist} {t:eingeschlafen}."
    },
    {
     "t": "1 · Bewegung von einem Ort zum anderen",
     "k": "n",
     "icon": "route",
     "p": "Jemand oder etwas verlässt einen Ort und kommt an einem anderen an.",
     "ws": [
      "fliegen",
      "rennen",
      "steigen",
      "reisen",
      "fallen",
      "kommen",
      "gehen",
      "segeln",
      "flattern",
      "springen"
     ]
    },
    {
     "t": "2 · Wechsel des Zustands",
     "k": "d",
     "icon": "refresh-cw",
     "p": "Am Ende ist die Lage anders als am Anfang: wach statt müde, groß statt klein, kaputt statt ganz.",
     "ws": [
      "einschlafen",
      "aufwachen",
      "wachsen",
      "schmelzen",
      "sterben",
      "werden",
      "zerbrechen",
      "erschrecken"
     ]
    },
    {
     "t": "3 · Etwas geschieht",
     "k": "a",
     "icon": "zap",
     "p": "Verben, die ein Ereignis ausdrücken, nehmen ebenfalls sein.",
     "ws": [
      "geschehen",
      "passieren",
      "gelingen",
      "misslingen",
      "scheitern",
      "zustoßen",
      "vorkommen"
     ]
    },
    {
     "t": "Achtung: sein und bleiben",
     "k": "e",
     "icon": "triangle-alert",
     "p": "Diese beiden Verben drücken keinen Wechsel aus und bilden das Perfekt trotzdem mit sein.",
     "ex": "Wir {v:sind} im Urlaub zu Hause {t:geblieben}. Es {v:ist} ein ruhiger Sommer {t:gewesen}."
    }
   ],
   "foot": "Die Gruppen beschreiben typische Bedeutungen. Entscheidend ist immer, wie das Verb im Satz verwendet wird, nicht nur der Infinitiv."
  },
  {
   "type": "cards",
   "title": "Perfekt mit haben",
   "items": [
    {
     "t": "Der Normalfall",
     "k": "ac",
     "icon": "check",
     "p": "Die große Mehrheit der Verben nimmt haben: alle Verben mit Akkusativobjekt und viele Verben ohne Bewegung oder Zustandswechsel.",
     "ex": "Tomasz {v:hat} den ganzen Abend {t:telefoniert}."
    },
    {
     "t": "Reflexive Verben: immer haben",
     "k": "d",
     "icon": "repeat",
     "p": "Sobald ein Reflexivpronomen dabeisteht, ist das Hilfsverb haben, auch wenn eine Bewegung gemeint ist.",
     "ex": "Ich {v:bin} nach Leipzig {t:gezogen}, aber: Ich {v:habe} {t:mich} im Bahnhof {t:verlaufen}."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Ein Verb, zwei Hilfsverben",
   "head": [
    "Verb",
    "ohne Akkusativobjekt → sein",
    "mit Akkusativobjekt → haben"
   ],
   "rows": [
    [
     "schmelzen",
     "Die Butter {v:ist} in der Sonne {t:geschmolzen}.",
     "Die Hitze {v:hat} {a:die Butter} {t:geschmolzen}."
    ],
    [
     "fliegen",
     "Kato {v:ist} nach Nairobi {t:geflogen}.",
     "Die Pilotin {v:hat} {a:den Airbus} sicher {t:geflogen}."
    ],
    [
     "zerbrechen",
     "Der Spiegel {v:ist} beim Umzug {t:zerbrochen}.",
     "Ich {v:habe} {a:den Spiegel} beim Umzug {t:zerbrochen}."
    ],
    [
     "ziehen",
     "Lena {v:ist} in eine kleinere Wohnung {t:gezogen}.",
     "Der Esel {v:hat} {a:den Karren} {t:gezogen}."
    ]
   ],
   "foot": "Wenn ein Verb sowohl mit als auch ohne Akkusativobjekt vorkommt, entscheidet der Satz: Sobald ein Akkusativobjekt da ist, nimmt man haben."
  },
  {
   "type": "note",
   "title": "Rad fahren, Ski laufen, Schlittschuh laufen",
   "text": "Hier sieht das Nomen wie ein Akkusativ aus, ist aber kein Objekt: Es gehört fest zum Verb (ein Verbgefährte, siehe Lektion zu den Verbgefährten, Kapitel 5). Darum bleibt es bei sein: Ich {v:bin} am Wochenende Rad {t:gefahren}. Vergleiche: Ich {v:habe} {a:das neue Rad} in den Keller {t:gefahren}."
  },
  {
   "type": "grid",
   "title": "Präteritum: drei Bildungsweisen",
   "head": [
    "Person",
    "regelmäßig: fragen",
    "unregelmäßig: fliegen",
    "gemischt: bringen"
   ],
   "rows": [
    [
     "Bildung",
     "Stamm + t + Endung",
     "Stamm mit neuem Vokal + Endung",
     "neuer Stamm + t + Endung"
    ],
    [
     "ich",
     "frag{e:te}",
     "flog",
     "brach{e:te}"
    ],
    [
     "du",
     "frag{e:test}",
     "flog{e:st}",
     "brach{e:test}"
    ],
    [
     "er / sie / es / man",
     "frag{e:te}",
     "flog",
     "brach{e:te}"
    ],
    [
     "wir",
     "frag{e:ten}",
     "flog{e:en}",
     "brach{e:ten}"
    ],
    [
     "ihr",
     "frag{e:tet}",
     "flog{e:t}",
     "brach{e:tet}"
    ],
    [
     "sie / Sie",
     "frag{e:ten}",
     "flog{e:en}",
     "brach{e:ten}"
    ]
   ],
   "hl": [
    2,
    4
   ],
   "foot": "Unregelmäßige Verben haben in der 1. und 3. Person Singular keine Endung: ich flog, sie flog. Bei regelmäßigen Verben mit Stamm auf -t oder -d wird ein e eingefügt: sie arbeitete, er redete."
  },
  {
   "type": "cards",
   "title": "Gemischte Verben: neuer Vokal, regelmäßige Endung",
   "items": [
    {
     "t": "kennen → kannte",
     "k": "n",
     "ex": "Niemand {v:kannte} den Weg."
    },
    {
     "t": "brennen → brannte",
     "k": "n",
     "ex": "Im Kamin {v:brannte} ein Feuer."
    },
    {
     "t": "denken → dachte",
     "k": "d",
     "ex": "Ich {v:dachte} an dich."
    },
    {
     "t": "bringen → brachte",
     "k": "d",
     "ex": "Selin {v:brachte} Kuchen mit."
    },
    {
     "t": "wissen → wusste",
     "k": "a",
     "ex": "Wir {v:wussten} es nicht."
    },
    {
     "t": "rennen, nennen, senden, wenden",
     "k": "a",
     "ex": "rannte, nannte, sandte, wandte"
    }
   ],
   "foot": "Diese kleine Gruppe ändert den Stammvokal wie ein unregelmäßiges Verb, hängt aber -te an wie ein regelmäßiges. Bei senden und wenden gibt es auch sendete und wendete."
  },
  {
   "type": "note",
   "title": "Drei kleine Stolpersteine",
   "text": "1. Manche Verben ändern in den Stammformen nicht nur den Vokal, sondern auch Konsonanten: ziehen – zog – gezogen, sitzen – saß – gesessen, gehen – ging – gegangen. 2. Endet der Präteritumstamm auf s oder ß, gibt es in der du-Form zwei Möglichkeiten: Man schiebt ein e ein, oder das s der Endung fällt weg: du aßest / du aßt, du lasest / du last. Alle unregelmäßigen Verben findest du in der Referenzlektion zu den unregelmäßigen Verben. 3. Bei sitzen, stehen und liegen sagt man in Süddeutschland, Österreich und der Schweiz auch ist gesessen, ist gestanden, ist gelegen. In den Übungen verwendest du die Form mit haben, die in Nord- und Mitteldeutschland gilt."
  },
  {
   "type": "merk",
   "text": "Steht ein Akkusativobjekt im Satz, ist das Hilfsverb im Perfekt und Plusquamperfekt immer {v:haben}."
  }
 ],
 "examples": [
  "Amara {v:ist} gestern nach Accra {t:geflogen}.",
  "Der Wind {v:hat} {a:die Tür} {t:zugeschlagen}.",
  "Die Tür {v:ist} mit einem Knall {t:zugefallen}.",
  "Jonas {v:hat} sich vor der Prüfung {t:beruhigt}.",
  "Nachdem es {v:hatte} {t:geschneit}, gingen wir rodeln.",
  "Wanjiru {v:wusste} sofort, wo der Schlüssel lag."
 ],
 "exercises": [
  {
   "id": "ga36-u1a",
   "type": "type",
   "title": "Formen bauen: Präteritum",
   "instr": "Schreibe die Präteritumform für sie (3. Person Singular). Trennbare Verben schreibst du mit Verbzusatz am Ende.",
   "source": {
    "chapter": 36,
    "exercise": "1a"
   },
   "items": [
    {
     "q": "haben",
     "pre": "sie",
     "end": "",
     "ok": [
      "hatte"
     ]
    },
    {
     "q": "sein",
     "pre": "sie",
     "end": "",
     "ok": [
      "war"
     ]
    },
    {
     "q": "warten",
     "pre": "sie",
     "end": "",
     "ok": [
      "wartete"
     ]
    },
    {
     "q": "fliegen",
     "pre": "sie",
     "end": "",
     "ok": [
      "flog"
     ]
    },
    {
     "q": "ankommen",
     "pre": "sie",
     "end": "",
     "ok": [
      "kam an"
     ]
    },
    {
     "q": "dürfen",
     "pre": "sie",
     "end": "",
     "ok": [
      "durfte"
     ]
    },
    {
     "q": "bringen",
     "pre": "sie",
     "end": "",
     "ok": [
      "brachte"
     ]
    },
    {
     "q": "werden",
     "pre": "sie",
     "end": "",
     "ok": [
      "wurde",
      "ward"
     ]
    }
   ]
  },
  {
   "id": "ga36-u1b",
   "type": "type",
   "title": "Formen bauen: Perfekt",
   "instr": "Schreibe die Perfektform für sie: Hilfsverb und Partizip II. Die Angabe in Klammern zeigt, wie das Verb gebraucht wird.",
   "source": {
    "chapter": 36,
    "exercise": "1b"
   },
   "items": [
    {
     "q": "haben",
     "pre": "sie",
     "end": "",
     "ok": [
      "hat gehabt"
     ]
    },
    {
     "q": "sein",
     "pre": "sie",
     "end": "",
     "ok": [
      "ist gewesen"
     ]
    },
    {
     "q": "warten",
     "pre": "sie",
     "end": "",
     "ok": [
      "hat gewartet"
     ]
    },
    {
     "q": "fliegen (nach Lissabon)",
     "pre": "sie",
     "end": "",
     "ok": [
      "ist geflogen"
     ]
    },
    {
     "q": "ankommen",
     "pre": "sie",
     "end": "",
     "ok": [
      "ist angekommen"
     ]
    },
    {
     "q": "dürfen (als Vollverb: Das hat sie nicht …)",
     "pre": "sie",
     "end": "",
     "ok": [
      "hat gedurft"
     ]
    },
    {
     "q": "bringen",
     "pre": "sie",
     "end": "",
     "ok": [
      "hat gebracht"
     ]
    },
    {
     "q": "werden (Ärztin)",
     "pre": "sie",
     "end": "",
     "ok": [
      "ist geworden"
     ]
    }
   ]
  },
  {
   "id": "ga36-u1c",
   "type": "type",
   "title": "Formen bauen: Plusquamperfekt",
   "instr": "Schreibe die Plusquamperfektform für sie: Hilfsverb im Präteritum und Partizip II.",
   "source": {
    "chapter": 36,
    "exercise": "1c"
   },
   "items": [
    {
     "q": "haben",
     "pre": "sie",
     "end": "",
     "ok": [
      "hatte gehabt"
     ]
    },
    {
     "q": "sein",
     "pre": "sie",
     "end": "",
     "ok": [
      "war gewesen"
     ]
    },
    {
     "q": "warten",
     "pre": "sie",
     "end": "",
     "ok": [
      "hatte gewartet"
     ]
    },
    {
     "q": "fliegen (nach Lissabon)",
     "pre": "sie",
     "end": "",
     "ok": [
      "war geflogen"
     ]
    },
    {
     "q": "ankommen",
     "pre": "sie",
     "end": "",
     "ok": [
      "war angekommen"
     ]
    },
    {
     "q": "dürfen (als Vollverb)",
     "pre": "sie",
     "end": "",
     "ok": [
      "hatte gedurft"
     ]
    },
    {
     "q": "bringen",
     "pre": "sie",
     "end": "",
     "ok": [
      "hatte gebracht"
     ]
    },
    {
     "q": "werden (Ärztin)",
     "pre": "sie",
     "end": "",
     "ok": [
      "war geworden"
     ]
    }
   ]
  },
  {
   "id": "ga36-u2a",
   "type": "type",
   "title": "sein oder haben? Verben 1–12",
   "instr": "Schreibe die Perfektform für er (Hilfsverb + Partizip II). Die Klammer zeigt, wie das Verb gebraucht wird.",
   "source": {
    "chapter": 36,
    "exercise": "2a"
   },
   "items": [
    {
     "q": "ziehen (den Schlitten)",
     "pre": "er",
     "end": "",
     "ok": [
      "hat gezogen"
     ]
    },
    {
     "q": "einziehen (in eine WG)",
     "pre": "er",
     "end": "",
     "ok": [
      "ist eingezogen"
     ]
    },
    {
     "q": "sich ausziehen",
     "pre": "er",
     "end": "",
     "ok": [
      "hat sich ausgezogen"
     ]
    },
    {
     "q": "ausziehen (die Stiefel)",
     "pre": "er",
     "end": "",
     "ok": [
      "hat ausgezogen"
     ]
    },
    {
     "q": "aufwachen",
     "pre": "er",
     "end": "",
     "ok": [
      "ist aufgewacht"
     ]
    },
    {
     "q": "wecken (die Kinder)",
     "pre": "er",
     "end": "",
     "ok": [
      "hat geweckt"
     ]
    },
    {
     "q": "fliegen (nach Rom)",
     "pre": "er",
     "end": "",
     "ok": [
      "ist geflogen"
     ]
    },
    {
     "q": "sich verirren",
     "pre": "er",
     "end": "",
     "ok": [
      "hat sich verirrt"
     ]
    },
    {
     "q": "folgen (dem Wegweiser)",
     "pre": "er",
     "end": "",
     "ok": [
      "ist gefolgt"
     ]
    },
    {
     "q": "verfolgen (einen Plan)",
     "pre": "er",
     "end": "",
     "ok": [
      "hat verfolgt"
     ]
    },
    {
     "q": "rennen",
     "pre": "er",
     "end": "",
     "ok": [
      "ist gerannt"
     ]
    },
    {
     "q": "sich beeilen",
     "pre": "er",
     "end": "",
     "ok": [
      "hat sich beeilt"
     ]
    }
   ]
  },
  {
   "id": "ga36-u2b",
   "type": "type",
   "title": "sein oder haben? Verben 13–24",
   "instr": "Schreibe die Perfektform für er (Hilfsverb + Partizip II). Bei sitzen verwendest du die Form mit haben, die in Nord- und Mitteldeutschland gilt.",
   "source": {
    "chapter": 36,
    "exercise": "2b"
   },
   "items": [
    {
     "q": "springen (über den Graben)",
     "pre": "er",
     "end": "",
     "ok": [
      "ist gesprungen"
     ]
    },
    {
     "q": "stoßen (auf ein altes Foto)",
     "pre": "er",
     "end": "",
     "ok": [
      "ist gestoßen"
     ]
    },
    {
     "q": "stoßen (den Nachbarn zur Seite)",
     "pre": "er",
     "end": "",
     "ok": [
      "hat gestoßen"
     ]
    },
    {
     "q": "verlassen (das Büro)",
     "pre": "er",
     "end": "",
     "ok": [
      "hat verlassen"
     ]
    },
    {
     "q": "weggehen",
     "pre": "er",
     "end": "",
     "ok": [
      "ist weggegangen"
     ]
    },
    {
     "q": "bleiben (zu Hause)",
     "pre": "er",
     "end": "",
     "ok": [
      "ist geblieben"
     ]
    },
    {
     "q": "sitzen (im Wartezimmer)",
     "pre": "er",
     "end": "",
     "ok": [
      "hat gesessen"
     ]
    },
    {
     "q": "aufbrechen (zu einer Wanderung)",
     "pre": "er",
     "end": "",
     "ok": [
      "ist aufgebrochen"
     ]
    },
    {
     "q": "aussteigen",
     "pre": "er",
     "end": "",
     "ok": [
      "ist ausgestiegen"
     ]
    },
    {
     "q": "abbiegen (nach links)",
     "pre": "er",
     "end": "",
     "ok": [
      "ist abgebogen"
     ]
    },
    {
     "q": "erreichen (den Gipfel)",
     "pre": "er",
     "end": "",
     "ok": [
      "hat erreicht"
     ]
    },
    {
     "q": "misslingen (der Plan)",
     "pre": "er",
     "end": "",
     "ok": [
      "ist misslungen"
     ]
    }
   ]
  },
  {
   "id": "ga36-u3",
   "type": "choice",
   "title": "Das Reparaturcafé: ist oder hat?",
   "instr": "Lies Selins Geschichte und wähle das passende Hilfsverb.",
   "source": {
    "chapter": 36,
    "exercise": 3
   },
   "items": [
    "Selin ((ist|hat)) zehn Jahre lang Elektrikerin in einer großen Firma gewesen.",
    "Sie ((hat|ist)) oft überlegt, etwas Eigenes aufzubauen.",
    "Aber die passende Gelegenheit ((ist|hat)) lange nicht gekommen.",
    "Also ((ist|hat)) sie in der Firma geblieben.",
    "Eines Tages ((ist|hat)) ihr alter Toaster kaputtgegangen.",
    "Dabei ((ist|hat)) ihr Ärger über die Wegwerfkultur noch größer geworden.",
    "Da ((hat|ist)) sie einen Plan entwickelt.",
    "Sie ((hat|ist)) Zettel in allen Hauseingängen aufgehängt.",
    "Zum ersten Treffen ((sind|haben)) dreißig Nachbarn gekommen.",
    "Viele ((haben|sind)) ihre kaputten Geräte mitgebracht.",
    "Ein Rentner ((ist|hat)) sogar aus dem Nachbardorf hergefahren.",
    "Am Anfang ((hat|ist)) allerdings kaum jemand Erfahrung mit einem Lötkolben gehabt.",
    "Dann ((ist|hat)) ein pensionierter Ingenieur zur Gruppe dazugestoßen.",
    "Er ((hat|ist)) eine Werkbank im Hof aufgebaut.",
    "Dort ((hat|ist)) er allen gezeigt, wie man ein Kabel prüft.",
    "Seitdem ((ist|hat)) aus dem Viertel kaum noch ein Gerät im Müll gelandet."
   ],
   "perGap": true
  },
  {
   "id": "ga36-u4a",
   "type": "type",
   "title": "Gleiches Verb, anderes Hilfsverb · 1–3",
   "instr": "Setze den Satz ins Perfekt. Achte darauf, ob ein Akkusativobjekt im Satz steht. Behalte die Wortstellung bei.",
   "source": {
    "chapter": 36,
    "exercise": "4a"
   },
   "items": [
    {
     "q": "Meine Tante fliegt im Sommer einen Rettungshubschrauber.",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Tante hat im Sommer einen Rettungshubschrauber geflogen"
     ]
    },
    {
     "q": "Der Hubschrauber fliegt tief über das Tal.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Hubschrauber ist tief über das Tal geflogen"
     ]
    },
    {
     "q": "Die Sonne schmilzt den letzten Schnee auf dem Dach.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Sonne hat den letzten Schnee auf dem Dach geschmolzen"
     ]
    },
    {
     "q": "Das Eis in meinem Glas schmilzt sehr schnell.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Eis in meinem Glas ist sehr schnell geschmolzen"
     ]
    },
    {
     "q": "Opa verbrennt die alten Briefe im Kamin.",
     "pre": "",
     "end": ".",
     "ok": [
      "Opa hat die alten Briefe im Kamin verbrannt"
     ]
    },
    {
     "q": "Der Kuchen verbrennt leider im Ofen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Kuchen ist leider im Ofen verbrannt"
     ]
    }
   ]
  },
  {
   "id": "ga36-u4b",
   "type": "type",
   "title": "Gleiches Verb, anderes Hilfsverb · 4–6",
   "instr": "Setze den Satz ins Perfekt. Achte darauf, ob ein Akkusativobjekt im Satz steht. Behalte die Wortstellung bei.",
   "source": {
    "chapter": 36,
    "exercise": "4b"
   },
   "items": [
    {
     "q": "Der Bagger reißt die alte Fabrikhalle ab.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Bagger hat die alte Fabrikhalle abgerissen"
     ]
    },
    {
     "q": "An meiner Jacke reißt ein Knopf ab.",
     "pre": "",
     "end": ".",
     "ok": [
      "An meiner Jacke ist ein Knopf abgerissen"
     ]
    },
    {
     "q": "Wir tauen das Brot über Nacht auf.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben das Brot über Nacht aufgetaut"
     ]
    },
    {
     "q": "Der zugefrorene See taut im März langsam auf.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der zugefrorene See ist im März langsam aufgetaut"
     ]
    },
    {
     "q": "Die Katze kippt die Blumenvase um.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Katze hat die Blumenvase umgekippt"
     ]
    },
    {
     "q": "Bei dem Sturm kippt der Sonnenschirm um.",
     "pre": "",
     "end": ".",
     "ok": [
      "Bei dem Sturm ist der Sonnenschirm umgekippt"
     ]
    }
   ]
  },
  {
   "id": "ga36-u5",
   "type": "fill",
   "title": "Der Rabe und die Schnecke",
   "instr": "Ergänze die Verben im Präteritum. Bei trennbaren Verben füllst du beide Lücken.",
   "source": {
    "chapter": 36,
    "exercise": 5
   },
   "items": [
    "Ein junger Rabe [[landete]] (landen) nach seinem ersten langen Flug erschöpft auf einem Gartenzaun.",
    "Unter ihm [[kroch]] (kriechen) eine Schnecke über die nassen Steine.",
    "Der Rabe [[bekam]] (bekommen) Hunger.",
    "Er [[überlegte]] (überlegen), wie er die Schnecke fangen könnte.",
    "Die Schnecke [[bemerkte]] (bemerken) seinen Blick.",
    "Blitzschnell [[zog]] sie sich in ihr Haus [[zurück]] (sich zurückziehen).",
    "„Komm doch heraus!“, [[rief]] (rufen) der Rabe.",
    "Aber die Schnecke [[dachte]] (denken) nicht daran.",
    "Sie [[blieb]] (bleiben) ganz still.",
    "Der Rabe [[hackte]] (hacken) mit dem Schnabel auf das Haus.",
    "Doch die Schale [[hielt]] (halten).",
    "Schließlich [[gab]] der Rabe [[auf]] (aufgeben).",
    "Er [[flog]] (fliegen) davon.",
    "Am Abend [[kam]] die Schnecke vorsichtig wieder [[heraus]] (herauskommen).",
    "Sie [[wusste]] (wissen) jetzt: Ihr Haus war stärker als jeder Schnabel.",
    "Nie wieder [[fürchtete]] sie sich vor einem Raben (sich fürchten)."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Erzähl es im Perfekt",
  "intro": "Lies den Satz im Präsens und erzähle laut, was gestern passiert ist. Entscheide dabei zwischen sein und haben.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "alarm-clock",
      "Ich wache um sechs auf."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {v:bin} ich um sechs {t:aufgewacht}."
   },
   {
    "cue": [
     [
      "x",
      "coffee",
      "Ich koche einen starken Kaffee."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {v:habe} ich einen starken Kaffee {t:gekocht}."
   },
   {
    "cue": [
     [
      "x",
      "bike",
      "Ich fahre Rad zur Arbeit."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {v:bin} ich Rad zur Arbeit {t:gefahren}."
   },
   {
    "cue": [
     [
      "x",
      "map",
      "Ich verlaufe mich in der Altstadt."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {v:habe} ich mich in der Altstadt {t:verlaufen}."
   },
   {
    "cue": [
     [
      "x",
      "car",
      "Mein Bruder fährt meinen Wagen in die Werkstatt."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {v:hat} mein Bruder meinen Wagen in die Werkstatt {t:gefahren}."
   },
   {
    "cue": [
     [
      "x",
      "home",
      "Wir bleiben den ganzen Abend zu Hause."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {v:sind} wir den ganzen Abend zu Hause {t:geblieben}."
   },
   {
    "cue": [
     [
      "x",
      "snowflake",
      "Der Schneemann schmilzt."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {v:ist} der Schneemann {t:geschmolzen}."
   },
   {
    "cue": [
     [
      "x",
      "party-popper",
      "Die Überraschung gelingt."
     ],
     [
      "e",
      "",
      "gestern"
     ]
    ],
    "say": "Gestern {v:ist} die Überraschung {t:gelungen}."
   }
  ]
 },
 "source": {
  "chapter": 36,
  "partners": []
 },
 "exercisePaging": true
});
