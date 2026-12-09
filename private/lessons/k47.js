/* Kapitel 47 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 47,
 "level": "A1",
 "group": "Nomen und Artikel",
 "title": "Zusammengesetzte Nomen: Wort + Wort = neues Wort",
 "kicker": "das Haus + die Tür = die Haustür",
 "intro": "Im Deutschen kannst du zwei oder mehr Nomen zu <b>einem</b> neuen Wort zusammensetzen. Das <b>letzte</b> Wort ist die Basis: Es sagt, was das Ding ist, und es bestimmt den <b>Artikel</b>.",
 "hero": "{e:der} Regen{e:schirm} und {e:der} Sonnen{e:schirm}: Das letzte Wort bestimmt den Artikel.",
 "lemmas": {
  "Sonnenschirm": "Sonnenschirm",
  "Regenschirm": "Regenschirm",
  "Haustür": "Haustür"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Wort 1 + Wort 2 = ein neues Wort",
   "head": [
    "Wort 1 (Information)",
    "Wort 2 (Basis)",
    "zusammen"
   ],
   "label": false,
   "rows": [
    [
     "der Schuh",
     "{e:der} Laden",
     "{e:der} Schuhladen"
    ],
    [
     "die Nacht",
     "{e:der} Zug",
     "{e:der} Nachtzug"
    ],
    [
     "das Holz",
     "{e:die} Tür",
     "{e:die} Holztür"
    ],
    [
     "der Abend",
     "{e:das} Essen",
     "{e:das} Abendessen"
    ]
   ],
   "foot": "Das neue Wort schreibst du <b>zusammen</b> und nur mit <b>einem</b> großen Buchstaben am Anfang: Schuhladen, nicht <s>Schuh Laden</s> oder <s>SchuhLaden</s>."
  },
  {
   "type": "cards",
   "title": "Wer macht was im Wort?",
   "min": "13rem",
   "items": [
    {
     "t": "Wort 2 = Basis",
     "k": "ac",
     "icon": "box",
     "s": "Was ist es?",
     "p": "Ein Nachtzug ist ein <b>Zug</b>. Eine Holztür ist eine <b>Tür</b>. Das letzte Wort sagt dir die Sache.",
     "ex": "der Nacht{e:zug} → ein Zug"
    },
    {
     "t": "Wort 1 = Information",
     "k": "n",
     "icon": "info",
     "s": "Was für ein …? Für wen?",
     "p": "Das erste Wort beschreibt die Basis genauer: Wann fährt der Zug? Aus was ist die Tür?",
     "ex": "der {e:Nacht}zug → ein Zug in der Nacht"
    },
    {
     "t": "Artikel = vom letzten Wort",
     "k": "d",
     "icon": "tag",
     "s": "immer!",
     "p": "Der Artikel von Wort 1 ist egal. Nur das letzte Wort zählt.",
     "ex": "das Holz + {e:die} Tür = {e:die} Holztür"
    }
   ]
  },
  {
   "type": "note",
   "title": "Lange Wörter verstehen",
   "text": "Ein langes Wort sieht schwer aus? Teile es in seine Stücke und lies es {e:von hinten}: Abendessen → Essen (am Abend). Fahrradhelm → Helm (für das Fahrrad). So findest du auch den Artikel: das Essen → {e:das} Abendessen."
  },
  {
   "type": "grid",
   "title": "Andere Reihenfolge – andere Bedeutung",
   "head": [
    "Wort",
    "Basis",
    "Bedeutung"
   ],
   "rows": [
    [
     "das Taschengeld",
     "das Geld",
     "Geld, das Kinder jede Woche von den Eltern bekommen"
    ],
    [
     "die Geldtasche",
     "die Tasche",
     "eine kleine Tasche für Geld und Karten"
    ]
   ],
   "foot": "Gleiche Stücke, andere Reihenfolge: ein ganz anderes Ding – und oft auch ein anderer Artikel."
  },
  {
   "type": "note",
   "title": "Wo ist die Betonung?",
   "text": "Du betonst fast immer {e:Wort 1}: der {e:SCHUH}laden, das {e:A}bendessen, der {e:NACHT}zug."
  },
  {
   "type": "grid",
   "title": "Achtung: ein Buchstabe dazwischen",
   "head": [
    "",
    "Wort 1 + Wort 2",
    "zusammen"
   ],
   "rows": [
    [
     "ohne",
     "der Schuh + der Laden",
     "der Schuhladen"
    ],
    [
     "mit -n-",
     "die Woche + das Ende",
     "das Woche{e:n}ende"
    ],
    [
     "mit -s-",
     "die Arbeit + der Tag",
     "der Arbeit{e:s}tag"
    ],
    [
     "mit -en-",
     "der Student + das Leben",
     "das Student{e:en}leben"
    ]
   ],
   "foot": "Manchmal kommt zwischen Wort 1 und Wort 2 ein <b>-n-</b> (oft bei Wörtern auf -e: Sonne → Sonnenbrille) oder ein <b>-s-</b> (oft nach -ung, -heit, -keit, -ion, -tät: Wohnung → Wohnungstür). Eine feste Regel für alle Wörter gibt es nicht – lern das Wort am besten ganz."
  },
  {
   "type": "cards",
   "title": "Auch drei Wörter gehen",
   "min": "13rem",
   "items": [
    {
     "t": "der Fußballschuh",
     "k": "ac",
     "p": "der Fuß + der Ball + {e:der} Schuh",
     "ex": "Basis: der Schuh"
    },
    {
     "t": "die Haustürklingel",
     "k": "d",
     "p": "das Haus + die Tür + {e:die} Klingel",
     "ex": "Basis: die Klingel"
    },
    {
     "t": "das Kinderzimmerfenster",
     "k": "n",
     "p": "die Kinder + das Zimmer + {e:das} Fenster",
     "ex": "Basis: das Fenster"
    }
   ],
   "foot": "Auch bei drei oder mehr Stücken gilt: Das <b>letzte</b> Wort ist die Basis und gibt den Artikel."
  },
  {
   "type": "cards",
   "title": "Was kann vorne stehen?",
   "min": "12rem",
   "items": [
    {
     "t": "ein Nomen",
     "k": "ac",
     "ex": "das Glas + die Flasche = die Glasflasche"
    },
    {
     "t": "ein Verbstamm",
     "k": "n",
     "ex": "schreiben + der Tisch = der Schreibtisch"
    },
    {
     "t": "ein Adjektiv",
     "k": "d",
     "ex": "groß + die Stadt = die Großstadt"
    }
   ],
   "foot": "Auch der Plural kommt vom letzten Wort: der Schuhladen → die Schuh<b>läden</b>."
  },
  {
   "type": "merk",
   "text": "Lies lange Wörter {e:von hinten}: Das letzte Wort sagt, was es ist – und welchen Artikel es hat."
  }
 ],
 "examples": [
  "Ich kaufe neue Schuhe im {e:Schuhladen}.",
  "Der {e:Nachtzug} nach Wien fährt um 22 Uhr.",
  "Was gibt es heute zum {e:Abendessen}?",
  "Am {e:Wochenende} schlafe ich lange.",
  "Mein {e:Arbeitstag} beginnt um acht.",
  "Wo ist der {e:Haustürschlüssel}?"
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "choice",
   "title": "Welcher Artikel?",
   "instr": "Das letzte Wort entscheidet. Wähle den Artikel.",
   "source": {
    "chapter": 47,
    "exercise": "1"
   },
   "items": [
    "((der|die|das)) Kleiderschrank",
    "((die|der|das)) Haustür",
    "((das|der|die)) Badezimmer",
    "((die|der|das)) Bushaltestelle",
    "((der|die|das)) Fahrradhelm",
    "((das|der|die)) Butterbrot",
    "((die|der|das)) Handynummer",
    "((der|die|das)) Wintermantel",
    "((das|der|die)) Stadtzentrum",
    "((die|der|das)) Teekanne"
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Bilde das Wort",
   "instr": "Schreib das neue Wort mit Artikel. Achte auf den Artikel und schreib das Nomen groß und zusammen.",
   "strictCase": true,
   "source": {
    "chapter": 47,
    "exercise": "1"
   },
   "items": [
    "der Zahn + die Bürste = [[die]] [[Zahnbürste]]",
    "die Milch + der Kaffee = [[der]] [[Milchkaffee]]",
    "das Auto + die Bahn = [[die]] [[Autobahn]]",
    "der Kopf + das Kissen = [[das]] [[Kopfkissen]]",
    "das Hotel + das Zimmer = [[das]] [[Hotelzimmer]]",
    "der Brief + der Kasten = [[der]] [[Briefkasten]]",
    "der Winter + die Jacke = [[die]] [[Winterjacke]]",
    "der Apfel + der Kuchen + das Rezept = [[das]] [[Apfelkuchenrezept]]",
    "die Kinder + das Zimmer + die Tür = [[die]] [[Kinderzimmertür]]"
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Mit -n- dazwischen",
   "instr": "Bilde das neue Wort mit Artikel. Zwischen Wort 1 und Wort 2 kommt ein -n-.",
   "strictCase": true,
   "source": {
    "chapter": 47,
    "exercise": "2"
   },
   "items": [
    "die Straße + die Bahn = [[die]] [[Straßenbahn]]",
    "die Tomate + die Soße = [[die]] [[Tomatensoße]]",
    "die Woche + das Ende = [[das]] [[Wochenende]]",
    "die Flasche + der Öffner = [[der]] [[Flaschenöffner]]",
    "die Kasse + der Zettel = [[der]] [[Kassenzettel]]"
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Mit -s- dazwischen",
   "instr": "Bilde das neue Wort mit Artikel. Zwischen Wort 1 und Wort 2 kommt ein -s-.",
   "strictCase": true,
   "source": {
    "chapter": 47,
    "exercise": "3"
   },
   "items": [
    "die Wohnung + der Schlüssel = [[der]] [[Wohnungsschlüssel]]",
    "die Arbeit + der Platz = [[der]] [[Arbeitsplatz]]",
    "die Liebe + der Brief = [[der]] [[Liebesbrief]]",
    "die Hochzeit + das Kleid = [[das]] [[Hochzeitskleid]]",
    "die Universität + die Bibliothek = [[die]] [[Universitätsbibliothek]]"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "fill",
   "title": "Im Satz: mit -n-, mit -s- oder ohne?",
   "instr": "Bilde das Wort aus den Teilen in Klammern. Manchmal brauchst du -n- oder -s-.",
   "strictCase": true,
   "source": {
    "chapter": 47,
    "exercise": "3"
   },
   "items": [
    "(der Geburtstag + die Party) Kommst du zu meiner [[Geburtstagsparty]]?",
    "(die Katze + das Futter) Wir haben kein [[Katzenfutter]] mehr.",
    "(der Kaffee + die Maschine) Die [[Kaffeemaschine]] ist kaputt.",
    "(die Sonne + die Creme) Hast du [[Sonnencreme]] dabei?",
    "(die Zeitung + der Artikel) Ich lese einen langen [[Zeitungsartikel]].",
    "(der Fisch + das Restaurant) Heute essen wir im [[Fischrestaurant]]."
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "choice",
   "title": "Was ist das?",
   "instr": "Lies das Wort von hinten. Was bedeutet es?",
   "source": {
    "chapter": 47,
    "exercise": "4"
   },
   "items": [
    "Ein Blumentopf ist ((ein Topf für Blumen|eine Blume in einem Topf)).",
    "Eine Topfblume ist ((eine Blume in einem Topf|ein Topf für Blumen)).",
    "Ein Hundekorb ist ((ein Korb für einen Hund|ein Hund in einem Korb)).",
    "Eine Teetasse ist ((eine Tasse für Tee|Tee mit Milch)).",
    "Ein Schlafzimmer ist ((ein Zimmer zum Schlafen|ein Schlaf im Zimmer)).",
    "Ein Kinderbuch ist ((ein Buch für Kinder|ein Kind mit einem Buch))."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "choice",
   "title": "Kann man das essen?",
   "instr": "Lies jedes Wort von hinten. Kann man das essen? Wähle ja oder nein – ohne Wörterbuch!",
   "source": {
    "chapter": 47,
    "exercise": "4"
   },
   "items": [
    "der Apfelkuchen: ((ja|nein))",
    "die Kuchengabel: ((nein|ja))",
    "das Käsebrot: ((ja|nein))",
    "die Brotdose: ((nein|ja))",
    "der Gurkensalat: ((ja|nein))",
    "die Salatschüssel: ((nein|ja))",
    "die Gemüsesuppe: ((ja|nein))",
    "der Suppenlöffel: ((nein|ja))",
    "das Schokoladeneis: ((ja|nein))",
    "der Eisladen: ((nein|ja))",
    "die Erdbeermarmelade: ((ja|nein))",
    "das Marmeladenglas: ((nein|ja))",
    "das Hühnerei: ((ja|nein))",
    "der Hühnerstall: ((nein|ja))",
    "der Zwiebelkuchen: ((ja|nein))",
    "das Kartoffelfeld: ((nein|ja))",
    "die Obsttorte: ((ja|nein))",
    "der Obstkorb: ((nein|ja))"
   ],
   "perGap": true
  },
  {
   "id": "u8",
   "type": "select",
   "title": "Welche Wörter passen?",
   "instr": "Diese Wörter hast du: das Wasser, der Wein, das Glas, die Flasche, die Küche, der Tisch, die Decke, das Bett, der Garten, die Bank, das Fenster. Welche Wörter können vor der Basis stehen? Wähle alle, die ein richtiges Wort ergeben.",
   "source": {
    "chapter": 47,
    "exercise": "5"
   },
   "items": [
    {
     "q": "… + die Flasche",
     "options": [
      "Wasser",
      "Wein",
      "Glas",
      "Bank",
      "Garten"
     ],
     "ok": [
      "Wasser",
      "Wein",
      "Glas"
     ]
    },
    {
     "q": "… + das Glas",
     "options": [
      "Wasser",
      "Wein",
      "Fenster",
      "Decke",
      "Küche"
     ],
     "ok": [
      "Wasser",
      "Wein",
      "Fenster"
     ]
    },
    {
     "q": "… + der Tisch",
     "options": [
      "Küche",
      "Garten",
      "Decke",
      "Wein",
      "Flasche"
     ],
     "ok": [
      "Küche",
      "Garten"
     ]
    },
    {
     "q": "… + die Decke",
     "options": [
      "Tisch",
      "Bett",
      "Wein",
      "Bank",
      "Wasser"
     ],
     "ok": [
      "Tisch",
      "Bett"
     ]
    },
    {
     "q": "… + die Bank",
     "options": [
      "Garten",
      "Fenster",
      "Wein",
      "Flasche",
      "Glas"
     ],
     "ok": [
      "Garten",
      "Fenster"
     ]
    },
    {
     "q": "… + das Fenster",
     "options": [
      "Küche",
      "Wasser",
      "Flasche",
      "Bank",
      "Wein"
     ],
     "ok": [
      "Küche"
     ]
    }
   ]
  },
  {
   "id": "u9",
   "type": "fill",
   "title": "Schreib die neuen Wörter",
   "instr": "Schreib jetzt die Wörter aus der Übung davor mit Artikel. (+n) heißt: Hier kommt ein -n- dazwischen.",
   "strictCase": true,
   "source": {
    "chapter": 47,
    "exercise": "5"
   },
   "items": [
    "das Wasser + die Flasche = [[die]] [[Wasserflasche]]",
    "der Wein + die Flasche = [[die]] [[Weinflasche]]",
    "das Glas + die Flasche = [[die]] [[Glasflasche]]",
    "das Wasser + das Glas = [[das]] [[Wasserglas]]",
    "der Wein + das Glas = [[das]] [[Weinglas]]",
    "das Fenster + das Glas = [[das]] [[Fensterglas]]",
    "die Küche (+n) + der Tisch = [[der]] [[Küchentisch]]",
    "der Garten + der Tisch = [[der]] [[Gartentisch]]",
    "der Tisch + die Decke = [[die]] [[Tischdecke]]",
    "das Bett + die Decke = [[die]] [[Bettdecke]]",
    "der Garten + die Bank = [[die]] [[Gartenbank]]",
    "das Fenster + die Bank = [[die]] [[Fensterbank]]",
    "die Küche (+n) + das Fenster = [[das]] [[Küchenfenster]]"
   ],
   "perGap": true
  },
  {
   "id": "u10",
   "type": "match",
   "title": "Welche Tasche ist das?",
   "instr": "Lies die Beschreibung und wähle das passende Wort mit -tasche.",
   "source": {
    "chapter": 47,
    "exercise": "6"
   },
   "items": [
    {
     "l": "Hier sind die Hefte und Bücher für den Unterricht drin.",
     "r": "die Schultasche"
    },
    {
     "l": "Damit gehst du in den Supermarkt.",
     "r": "die Einkaufstasche"
    },
    {
     "l": "Hier sind deine Sachen fürs Training drin.",
     "r": "die Sporttasche"
    },
    {
     "l": "Sie ist ein Teil von deiner Hose.",
     "r": "die Hosentasche"
    },
    {
     "l": "Hier sind dein Geld und deine Karten drin.",
     "r": "die Brieftasche"
    },
    {
     "l": "Sie hält Getränke beim Picknick kalt.",
     "r": "die Kühltasche"
    },
    {
     "l": "Viele Frauen tragen sie am Arm oder an der Schulter.",
     "r": "die Handtasche"
    },
    {
     "l": "Du packst sie für ein Wochenende in einer anderen Stadt.",
     "r": "die Reisetasche"
    }
   ]
  }
 ],
 "speak": {
  "title": "Wort-Baukasten",
  "intro": "Setz die zwei Wörter zusammen und sag das neue Wort mit Artikel. Dann sag es in einem Satz.",
  "altLabel": "Im Satz",
  "items": [
   {
    "cue": [
     [
      "x",
      "bus",
      "der Bus"
     ],
     [
      "x",
      "user-round",
      "der Fahrer"
     ]
    ],
    "say": "{e:der} Busfahrer",
    "alt": "Der Busfahrer ist sehr freundlich."
   },
   {
    "cue": [
     [
      "x",
      "app-window",
      "das Fenster"
     ],
     [
      "x",
      "armchair",
      "der Platz"
     ]
    ],
    "say": "{e:der} Fensterplatz",
    "alt": "Ich möchte einen Fensterplatz, bitte."
   },
   {
    "cue": [
     [
      "x",
      "moon",
      "der Abend"
     ],
     [
      "x",
      "shirt",
      "das Kleid"
     ]
    ],
    "say": "{e:das} Abendkleid",
    "alt": "Das Abendkleid ist sehr elegant."
   },
   {
    "cue": [
     [
      "x",
      "snowflake",
      "der Schnee"
     ],
     [
      "x",
      "user-round",
      "der Mann"
     ]
    ],
    "say": "{e:der} Schneemann",
    "alt": "Die Kinder bauen einen Schneemann."
   },
   {
    "cue": [
     [
      "x",
      "baby",
      "die Kinder"
     ],
     [
      "x",
      "car",
      "der Wagen"
     ]
    ],
    "say": "{e:der} Kinderwagen",
    "alt": "Der Kinderwagen steht im Flur."
   },
   {
    "cue": [
     [
      "x",
      "pizza",
      "der Käse"
     ],
     [
      "x",
      "sandwich",
      "das Brötchen"
     ]
    ],
    "say": "{e:das} Käsebrötchen",
    "alt": "Ich esse ein Käsebrötchen."
   },
   {
    "cue": [
     [
      "x",
      "bike",
      "das Rad"
     ],
     [
      "x",
      "route",
      "der Weg"
     ]
    ],
    "say": "{e:der} Radweg",
    "alt": "Hier gibt es einen Radweg."
   },
   {
    "cue": [
     [
      "x",
      "church",
      "die Kirche"
     ],
     [
      "x",
      "tower-control",
      "der Turm"
     ]
    ],
    "say": "{e:der} Kirchturm (ohne -e)",
    "alt": "Der Kirchturm ist sehr hoch."
   }
  ]
 },
 "source": {
  "chapter": 47,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => {
    const umb = (x, c) => `<path d="M${x} 210V292" stroke="var(--ink)" stroke-width="4"/><path d="M${x} 292q0 12 -12 10" stroke="var(--ink)" stroke-width="4" fill="none"/><path d="M${x - 62} 214Q${x} 140 ${x + 62} 214Q${x + 42} 202 ${x + 20} 214Q${x} 202 ${x - 20} 214Q${x - 42} 202 ${x - 62} 214Z" fill="${c}"/>`;
    return K.svg(`<rect width="520" height="360" fill="var(--sky1)"/>` +
      `<g fill="var(--cloud)"><ellipse cx="130" cy="74" rx="60" ry="22"/><ellipse cx="160" cy="60" rx="34" ry="22"/></g><g stroke="var(--der)" stroke-width="3" stroke-linecap="round">${[100, 124, 148, 172].map(x => `<path d="M${x} 104l-5 14"/>`).join('')}</g>` +
      `<circle cx="390" cy="76" r="30" fill="var(--sun)"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${390 + Math.cos(a) * 40} ${76 + Math.sin(a) * 40}L${390 + Math.cos(a) * 52} ${76 + Math.sin(a) * 52}" stroke="var(--sun)" stroke-width="4" stroke-linecap="round"/>`; }).join('')}` +
      umb(140, 'var(--der)') + umb(390, 'var(--die)') + `<rect y="300" width="520" height="60" fill="var(--floor)"/>` +
      K.tag(140, 330, 'der Regenschirm', 'der') + K.tag(390, 330, 'der Sonnenschirm', 'die'),
      'Zwei Schirme: ein Regenschirm unter einer Regenwolke und ein Sonnenschirm unter der Sonne.');
  } }));
