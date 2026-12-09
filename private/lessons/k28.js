/* Kapitel 28 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 28,
 "level": "A2",
 "group": "Perfekt und Präteritum",
 "title": "Das Partizip: Formen für das Perfekt",
 "kicker": "gekocht, abgeholt, verkauft, studiert",
 "intro": "Für das Perfekt brauchst du das <b>Partizip</b> (auch Partizip Perfekt oder Partizip II). Es hat vorne meistens <b>ge-</b> und hinten <b>-t</b> oder <b>-en</b>. Trennbare Verben haben ge in der Mitte, untrennbare Verben und Verben auf -ieren haben gar kein ge.",
 "hero": "Ich {v:habe} {t:eingekauft} und schon {t:bezahlt}.",
 "lemmas": {
  "eingekauft": "einkaufen",
  "bezahlt": "bezahlen",
  "verstanden": "verstehen",
  "telefoniert": "telefonieren",
  "angerufen": "anrufen",
  "studiert": "studieren",
  "aufgestanden": "aufstehen",
  "gekocht": "kochen",
  "gewartet": "warten",
  "gelacht": "lachen",
  "abgeholt": "abholen",
  "zugemacht": "zumachen",
  "repariert": "reparieren",
  "verkauft": "verkaufen",
  "gelesen": "lesen",
  "getrunken": "trinken",
  "geschrieben": "schreiben",
  "eingeschlafen": "einschlafen",
  "mitgenommen": "mitnehmen",
  "bekommen": "bekommen",
  "empfohlen": "empfehlen",
  "gemacht": "machen",
  "aufgemacht": "aufmachen",
  "gebracht": "bringen",
  "mitgebracht": "mitbringen",
  "verbracht": "verbringen",
  "gesprochen": "sprechen",
  "versprochen": "versprechen",
  "besprochen": "besprechen",
  "gegeben": "geben",
  "ausgegeben": "ausgeben",
  "zurückgegeben": "zurückgeben",
  "gerufen": "rufen",
  "gezogen": "ziehen",
  "umgezogen": "umziehen",
  "angezogen": "anziehen",
  "gehört": "hören",
  "aufgehört": "aufhören",
  "aufgeschrieben": "aufschreiben",
  "unterschrieben": "unterschreiben",
  "geladen": "laden",
  "eingeladen": "einladen",
  "gefangen": "fangen",
  "angefangen": "anfangen",
  "aufgeräumt": "aufräumen",
  "abgefahren": "abfahren",
  "eingestiegen": "einsteigen",
  "vergessen": "vergessen",
  "gefunden": "finden",
  "gegangen": "gehen",
  "gesprungen": "springen",
  "begonnen": "beginnen",
  "gewusst": "wissen",
  "gerannt": "rennen",
  "geholfen": "helfen",
  "aufgewacht": "aufwachen",
  "gewachsen": "wachsen",
  "gesungen": "singen",
  "erklärt": "erklären",
  "gedacht": "denken",
  "gekannt": "kennen",
  "gefeiert": "feiern",
  "geschmückt": "schmücken",
  "organisiert": "organisieren",
  "gehalten": "halten",
  "gedankt": "danken",
  "gezeigt": "zeigen",
  "erzählt": "erzählen",
  "zerbrochen": "zerbrechen",
  "entschuldigt": "entschuldigen",
  "gewonnen": "gewinnen",
  "entschieden": "entscheiden",
  "angereist": "anreisen",
  "zurückgefahren": "zurückfahren",
  "installiert": "installieren",
  "informiert": "informieren",
  "probiert": "probieren",
  "fotografiert": "fotografieren",
  "gratuliert": "gratulieren",
  "diskutiert": "diskutieren",
  "passiert": "passieren",
  "gestorben": "sterben",
  "gelegen": "liegen",
  "gebacken": "backen",
  "gegessen": "essen",
  "getroffen": "treffen",
  "gewaschen": "waschen",
  "ferngesehen": "fernsehen",
  "besucht": "besuchen"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Die Partizip-Maschine: sieben Muster",
   "head": [
    "Verbtyp",
    "Muster",
    "Beispiele"
   ],
   "rows": [
    [
     "regelmäßig · normal",
     "{e:ge}…{e:t}",
     "kochen → {e:ge}koch{e:t} · lachen → {e:ge}lach{e:t} · warten → {e:ge}wart{e:et}"
    ],
    [
     "regelmäßig · trennbar",
     "…{e:ge}…{e:t}",
     "abholen → ab{e:ge}hol{e:t} · zumachen → zu{e:ge}mach{e:t}"
    ],
    [
     "regelmäßig · untrennbar",
     "…{e:t} (kein ge-)",
     "bezahlen → bezahl{e:t} · erklären → erklär{e:t}"
    ],
    [
     "regelmäßig · auf -ieren",
     "…{e:t} (kein ge-)",
     "reparieren → reparier{e:t} · studieren → studier{e:t}"
    ],
    [
     "unregelmäßig · normal",
     "{e:ge}…{e:en} (oft neuer Vokal)",
     "finden → {e:ge}fund{e:en} · lesen → {e:ge}les{e:en}"
    ],
    [
     "unregelmäßig · trennbar",
     "…{e:ge}…{e:en}",
     "anrufen → an{e:ge}ruf{e:en} · mitnehmen → mit{e:ge}nomm{e:en}"
    ],
    [
     "unregelmäßig · untrennbar",
     "…{e:en} (kein ge-)",
     "bekommen → bekomm{e:en} · vergessen → vergess{e:en}"
    ]
   ],
   "hl": [
    0,
    4
   ],
   "foot": "Regelmäßige Verben enden im Partizip auf <b>-t</b> (nach -t/-d im Stamm auf -et: gewartet, geredet). Unregelmäßige Verben enden auf <b>-en</b> und ändern oft den Vokal."
  },
  {
   "type": "cards",
   "title": "ge vorne, ge in der Mitte oder gar kein ge?",
   "min": "14rem",
   "items": [
    {
     "t": "trennbar → ge in der Mitte",
     "k": "ac",
     "icon": "scissors",
     "p": "Die Vorsilbe ist betont und steht im Präsens am Satzende: <i>ich rufe … an</i>. Das ge kommt zwischen Vorsilbe und Verb.",
     "ex": "an-, auf-, aus-, ein-, mit-, zu-, zurück-, fern- … → {e:ange}rufen, {e:aufge}räumt, {e:fernge}sehen"
    },
    {
     "t": "untrennbar → kein ge",
     "k": "d",
     "icon": "lock",
     "p": "Diese Vorsilben trennt man nie ab. Merke dir alle sieben:",
     "ex": "{e:ver}- {e:be}- {e:er}- {e:ent}- {e:zer}- {e:emp}- {e:ge}- → verloren, bestellt, erzählt, entschuldigt, zerbrochen, empfohlen, gehört"
    },
    {
     "t": "-ieren → kein ge",
     "k": "b",
     "icon": "ban",
     "p": "Verben auf -ieren sind regelmäßig und haben nie ge-.",
     "ex": "telefonieren → telefonier{e:t} · fotografieren → fotografier{e:t}"
    }
   ]
  },
  {
   "type": "grid",
   "title": "Unregelmäßig: oft ein neuer Vokal",
   "head": [
    "Infinitiv",
    "Partizip",
    "Vokal"
   ],
   "rows": [
    [
     "sprechen",
     "gespr{e:o}chen",
     "e → o"
    ],
    [
     "finden",
     "gef{e:u}nden",
     "i → u"
    ],
    [
     "trinken",
     "getr{e:u}nken",
     "i → u"
    ],
    [
     "bleiben",
     "gebl{e:ie}ben",
     "ei → ie"
    ],
    [
     "ziehen",
     "gez{e:o}gen",
     "ie → o"
    ],
    [
     "helfen",
     "geh{e:o}lfen",
     "e → o"
    ],
    [
     "sitzen",
     "ges{e:e}ssen",
     "i → e"
    ],
    [
     "fahren",
     "gef{e:a}hren",
     "bleibt a"
    ]
   ],
   "foot": "Manche unregelmäßige Verben behalten ihren Vokal (fahren – gefahren, schlafen – geschlafen, lesen – gelesen). Lerne das Partizip deshalb immer zusammen mit dem Infinitiv."
  },
  {
   "type": "note",
   "title": "Mischverben: -t und trotzdem ein neuer Vokal",
   "text": "Einige Verben haben die Endung -t wie regelmäßige Verben, aber ändern den Vokal wie unregelmäßige: denken → ged{e:a}cht, bringen → gebr{e:a}cht, kennen → gek{e:a}nnt, wissen → gew{e:u}sst, rennen → ger{e:a}nnt, nennen → gen{e:a}nnt. Achtung: bei bringen und denken ändert sich auch der Konsonant (-ach-)."
  },
  {
   "type": "merk",
   "text": "Trennbar → {e:ge} in der Mitte. Untrennbare Vorsilben (ver-, be-, er-, ent-, zer-, emp-, ge-) und -ieren → kein {e:ge}. Regelmäßig → {e:-t}, unregelmäßig → {e:-en}."
  },
  {
   "type": "cards",
   "title": "Häufige Frage: Partizip Perfekt oder Partizip 2?",
   "min": "15rem",
   "items": [
    {
     "t": "Drei Namen – eine Form",
     "k": "ok",
     "icon": "equal",
     "p": "<b>Partizip Perfekt</b>, <b>Partizip 2</b> und <b>Partizip II</b> bedeuten genau dasselbe: die Form gemacht, gegangen, verstanden. Bücher und Lehrkräfte benutzen einfach verschiedene Namen.",
     "ex": "Ich {v:habe} das Fenster {t:aufgemacht}."
    },
    {
     "t": "Und das Partizip 1?",
     "k": "n",
     "icon": "info",
     "p": "Das ist eine andere Form: Infinitiv + -d (lachend, schlafend). Du lernst sie später (B1).",
     "ex": "das {e:schlafende} Kind"
    }
   ]
  },
  {
   "type": "note",
   "title": "Unregelmäßige Verben üben",
   "text": "Unregelmäßige Partizipien muss man lernen. Am leichtesten geht es in Gruppen mit gleichem Vokalwechsel, laut und im Rhythmus: finden – gefunden, trinken – getrunken, singen – gesungen. Alle Formen findest du in der Liste „Unregelmäßige Verben“."
  },
  {
   "type": "note",
   "title": "Partnerseite: Würfelspiel Perfekt",
   "text": "Auf der Partnerseite würfelt man und sagt jedes Verb im Perfekt (er/sie). Hier spielst du allein: Schreib zu jedem Feld die Perfektform. Denk an zwei Fragen: haben oder sein? Und wie heißt das Partizip?"
  }
 ],
 "examples": [
  "Ich {v:habe} meine Schwester vom Bahnhof {t:abgeholt}.",
  "Wir {v:haben} das Essen schon {t:bezahlt}.",
  "{v:Hast} du die Aufgabe {t:verstanden}?",
  "Kato {v:hat} gestern lange {t:telefoniert}.",
  "Der Zug {v:ist} pünktlich {t:angekommen}.",
  "Ich {v:habe} nicht {t:gewusst}, dass du heute Geburtstag hast.",
  "Sie {v:hat} uns ein Restaurant {t:empfohlen}."
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "fill",
   "title": "Wie heißt der Infinitiv?",
   "instr": "Schreib den Infinitiv zum Partizip. Achtung: Manchmal gibt es zwei richtige Antworten.",
   "source": {
    "chapter": 28,
    "exercise": "1"
   },
   "cols": true,
   "items": [
    "eingeladen → [[einladen]]",
    "verstanden → [[verstehen]]",
    "gebracht → [[bringen]]",
    "gewusst → [[wissen]]",
    "geholfen → [[helfen]]",
    "vergessen → [[vergessen]]",
    "gesungen → [[singen]]",
    "gefallen → [[fallen|gefallen]]",
    "gegangen → [[gehen]]",
    "getroffen → [[treffen]]",
    "mitgenommen → [[mitnehmen]]",
    "geschrieben → [[schreiben]]",
    "gelegen → [[liegen]]",
    "gestorben → [[sterben]]",
    "begonnen → [[beginnen]]",
    "gewaschen → [[waschen]]",
    "zurückgegeben → [[zurückgeben]]",
    "gebacken → [[backen]]",
    "ausgegeben → [[ausgeben]]",
    "bekommen → [[bekommen]]"
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Wie beginnt das Partizip?",
   "instr": "Einfach, trennbar oder untrennbar? Ergänze den Anfang des Partizips (ge, ein Präfix + ge oder nur das Präfix).",
   "source": {
    "chapter": 28,
    "exercise": "2"
   },
   "cols": true,
   "items": [
    "abholen → [[abge]]holt",
    "einladen → [[einge]]laden",
    "besuchen → [[be]]sucht",
    "erklären → [[er]]klärt",
    "zerbrechen → [[zer]]brochen",
    "empfehlen → [[emp]]fohlen",
    "mitbringen → [[mitge]]bracht",
    "denken → [[ge]]dacht",
    "vergessen → [[ver]]gessen",
    "fernsehen → [[fernge]]sehen",
    "arbeiten → [[ge]]arbeitet",
    "aufräumen → [[aufge]]räumt",
    "entscheiden → [[ent]]schieden",
    "zumachen → [[zuge]]macht"
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Die Ausstellung",
   "instr": "Ergänze das Partizip der Verben auf -ieren.",
   "source": {
    "chapter": 28,
    "exercise": "3"
   },
   "flow": true,
   "items": [
    "(organisieren) Letzten Monat hat meine Schwester in Wien eine Ausstellung [[organisiert]].",
    "(passieren) Am ersten Abend ist etwas Dummes [[passiert]]: Der Beamer war kaputt!",
    "(informieren) Wir haben sofort den Techniker [[informiert]].",
    "(telefonieren, installieren) Er hat kurz [[telefoniert]] und dann ein neues Kabel [[installiert]].",
    "(probieren) Die Gäste haben in der Zwischenzeit Wein [[probiert]].",
    "(fotografieren) Ein Fotograf hat die Bilder [[fotografiert]].",
    "(gratulieren) Am Ende haben alle meiner Schwester [[gratuliert]].",
    "(diskutieren) Wir haben noch lange über die Bilder [[diskutiert]]."
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Welches Muster?",
   "instr": "Welches Muster hat das Partizip? Wähle die richtige Spalte.",
   "source": {
    "chapter": 28,
    "exercise": "4"
   },
   "items": [
    "trinken: ((ge…en|ge…t|…ge…t|…t|…ge…en|…en))",
    "abholen: ((…ge…t|ge…t|…t|ge…en|…ge…en|…en))",
    "verstehen: ((…en|ge…t|…ge…t|…t|ge…en|…ge…en))",
    "kochen: ((ge…t|…ge…t|…t|ge…en|…ge…en|…en))",
    "reparieren: ((…t|ge…t|…ge…t|ge…en|…ge…en|…en))",
    "einschlafen: ((…ge…en|ge…t|…ge…t|…t|ge…en|…en))",
    "zumachen: ((…ge…t|ge…t|…t|ge…en|…ge…en|…en))",
    "schreiben: ((ge…en|ge…t|…ge…t|…t|…ge…en|…en))",
    "warten: ((ge…t|…ge…t|…t|ge…en|…ge…en|…en))",
    "empfehlen: ((…en|ge…t|…ge…t|…t|ge…en|…ge…en))",
    "verkaufen: ((…t|ge…t|…ge…t|ge…en|…ge…en|…en))",
    "mitnehmen: ((…ge…en|ge…t|…ge…t|…t|ge…en|…en))",
    "lachen: ((ge…t|…ge…t|…t|ge…en|…ge…en|…en))",
    "bezahlen: ((…t|ge…t|…ge…t|ge…en|…ge…en|…en))",
    "bekommen: ((…en|ge…t|…ge…t|…t|ge…en|…ge…en))",
    "lesen: ((ge…en|ge…t|…ge…t|…t|…ge…en|…en))",
    "anrufen: ((…ge…en|ge…t|…ge…t|…t|ge…en|…en))",
    "einkaufen: ((…ge…t|ge…t|…t|ge…en|…ge…en|…en))"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Schreib das Partizip",
   "instr": "Schreib das Partizip.",
   "source": {
    "chapter": 28,
    "exercise": "4"
   },
   "items": [
    {
     "q": "trinken",
     "pre": "",
     "end": "",
     "ok": [
      "getrunken"
     ]
    },
    {
     "q": "abholen",
     "pre": "",
     "end": "",
     "ok": [
      "abgeholt"
     ]
    },
    {
     "q": "verstehen",
     "pre": "",
     "end": "",
     "ok": [
      "verstanden"
     ]
    },
    {
     "q": "kochen",
     "pre": "",
     "end": "",
     "ok": [
      "gekocht"
     ]
    },
    {
     "q": "reparieren",
     "pre": "",
     "end": "",
     "ok": [
      "repariert"
     ]
    },
    {
     "q": "einschlafen",
     "pre": "",
     "end": "",
     "ok": [
      "eingeschlafen"
     ]
    },
    {
     "q": "zumachen",
     "pre": "",
     "end": "",
     "ok": [
      "zugemacht"
     ]
    },
    {
     "q": "schreiben",
     "pre": "",
     "end": "",
     "ok": [
      "geschrieben"
     ]
    },
    {
     "q": "warten",
     "pre": "",
     "end": "",
     "ok": [
      "gewartet"
     ]
    },
    {
     "q": "empfehlen",
     "pre": "",
     "end": "",
     "ok": [
      "empfohlen"
     ]
    },
    {
     "q": "verkaufen",
     "pre": "",
     "end": "",
     "ok": [
      "verkauft"
     ]
    },
    {
     "q": "mitnehmen",
     "pre": "",
     "end": "",
     "ok": [
      "mitgenommen"
     ]
    },
    {
     "q": "lachen",
     "pre": "",
     "end": "",
     "ok": [
      "gelacht"
     ]
    },
    {
     "q": "bezahlen",
     "pre": "",
     "end": "",
     "ok": [
      "bezahlt"
     ]
    },
    {
     "q": "bekommen",
     "pre": "",
     "end": "",
     "ok": [
      "bekommen"
     ]
    },
    {
     "q": "lesen",
     "pre": "",
     "end": "",
     "ok": [
      "gelesen"
     ]
    },
    {
     "q": "anrufen",
     "pre": "",
     "end": "",
     "ok": [
      "angerufen"
     ]
    },
    {
     "q": "einkaufen",
     "pre": "",
     "end": "",
     "ok": [
      "eingekauft"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Omas 80. Geburtstag",
   "instr": "Ergänze das Partizip.",
   "source": {
    "chapter": 28,
    "exercise": "5"
   },
   "flow": true,
   "items": [
    "(feiern) Am Samstag hat meine Oma ihren 80. Geburtstag [[gefeiert]].",
    "(einladen) Meine Eltern haben alle Verwandten [[eingeladen]].",
    "(anreisen) Ich bin schon am Freitag mit dem Zug [[angereist]].",
    "(vergessen) Leider habe ich mein Geschenk im Zug [[vergessen]]!",
    "(finden) Zum Glück hat der Schaffner es [[gefunden]]",
    "(zurückgeben) und mir [[zurückgegeben]].",
    "(backen) Am Samstagmorgen haben wir zusammen Kuchen [[gebacken]]",
    "(schmücken) und den Garten [[geschmückt]].",
    "(organisieren) Mein Vater hat alles [[organisiert]].",
    "(ankommen) Um drei sind die ersten Gäste [[angekommen]].",
    "(halten) Mein Onkel hat eine lustige Rede [[gehalten]],",
    "(lachen) und alle haben laut [[gelacht]].",
    "(essen) Dann haben wir [[gegessen]]",
    "(trinken) und [[getrunken]].",
    "(rennen) Die Kinder sind durch den ganzen Garten [[gerannt]].",
    "(spielen) Am Abend hat meine Cousine Gitarre [[gespielt]],",
    "(singen) und wir haben alte Lieder [[gesungen]].",
    "(zeigen) Oma hat uns Fotos von früher [[gezeigt]]",
    "(erzählen) und viele Geschichten [[erzählt]].",
    "(einschlafen) Um Mitternacht ist mein kleiner Bruder auf dem Sofa [[eingeschlafen]].",
    "(helfen) Ich habe noch beim Aufräumen [[geholfen]]",
    "(gehen) und bin erst um zwei ins Bett [[gegangen]].",
    "(zurückfahren) Am Sonntag bin ich müde, aber glücklich nach Hause [[zurückgefahren]].",
    "(anrufen) Am Abend hat Oma [[angerufen]]:",
    "(wissen) „Ich habe nicht [[gewusst]], dass so viele Leute kommen!“"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "order",
   "title": "Sätze bauen",
   "instr": "Bau Sätze im Perfekt: Hilfsverb auf Position 2, Partizip ans Ende.",
   "source": {
    "chapter": 28,
    "exercise": "5"
   },
   "items": [
    {
     "tiles": [
      "Ich",
      "eingekauft",
      "habe",
      "im Supermarkt"
     ],
     "end": ".",
     "ok": [
      "Ich habe im Supermarkt eingekauft"
     ]
    },
    {
     "tiles": [
      "bezahlt",
      "Wer",
      "die Rechnung",
      "hat"
     ],
     "end": "?",
     "ok": [
      "Wer hat die Rechnung bezahlt"
     ]
    },
    {
     "tiles": [
      "Wir",
      "repariert",
      "das Fahrrad",
      "haben",
      "zusammen"
     ],
     "end": ".",
     "ok": [
      "Wir haben das Fahrrad zusammen repariert",
      "Wir haben zusammen das Fahrrad repariert"
     ]
    },
    {
     "tiles": [
      "Hast",
      "den Film",
      "du",
      "verstanden"
     ],
     "end": "?",
     "ok": [
      "Hast du den Film verstanden"
     ]
    },
    {
     "tiles": [
      "ist",
      "um Mitternacht",
      "Lena",
      "eingeschlafen"
     ],
     "end": ".",
     "ok": [
      "Lena ist um Mitternacht eingeschlafen",
      "um Mitternacht ist Lena eingeschlafen"
     ]
    },
    {
     "tiles": [
      "Kuchen",
      "mitgebracht",
      "Mein Bruder",
      "hat"
     ],
     "end": ".",
     "ok": [
      "Mein Bruder hat Kuchen mitgebracht"
     ]
    },
    {
     "tiles": [
      "habe",
      "an dich",
      "Ich",
      "gedacht",
      "oft"
     ],
     "end": ".",
     "ok": [
      "Ich habe oft an dich gedacht"
     ]
    },
    {
     "tiles": [
      "Wann",
      "angerufen",
      "Jonas",
      "hat"
     ],
     "end": "?",
     "ok": [
      "Wann hat Jonas angerufen"
     ]
    }
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Verbfamilien",
   "instr": "Schreib das Partizip. Achte auf die Vorsilbe: trennbar oder untrennbar?",
   "source": {
    "chapter": 28,
    "training": "Partizip Perfekt 1"
   },
   "items": [
    {
     "q": "machen",
     "pre": "",
     "end": "",
     "ok": [
      "gemacht"
     ]
    },
    {
     "q": "aufmachen",
     "pre": "",
     "end": "",
     "ok": [
      "aufgemacht"
     ]
    },
    {
     "q": "zumachen",
     "pre": "",
     "end": "",
     "ok": [
      "zugemacht"
     ]
    },
    {
     "q": "bringen",
     "pre": "",
     "end": "",
     "ok": [
      "gebracht"
     ]
    },
    {
     "q": "mitbringen",
     "pre": "",
     "end": "",
     "ok": [
      "mitgebracht"
     ]
    },
    {
     "q": "verbringen",
     "pre": "",
     "end": "",
     "ok": [
      "verbracht"
     ]
    },
    {
     "q": "sprechen",
     "pre": "",
     "end": "",
     "ok": [
      "gesprochen"
     ]
    },
    {
     "q": "versprechen",
     "pre": "",
     "end": "",
     "ok": [
      "versprochen"
     ]
    },
    {
     "q": "besprechen",
     "pre": "",
     "end": "",
     "ok": [
      "besprochen"
     ]
    },
    {
     "q": "geben",
     "pre": "",
     "end": "",
     "ok": [
      "gegeben"
     ]
    },
    {
     "q": "ausgeben",
     "pre": "",
     "end": "",
     "ok": [
      "ausgegeben"
     ]
    },
    {
     "q": "zurückgeben",
     "pre": "",
     "end": "",
     "ok": [
      "zurückgegeben"
     ]
    },
    {
     "q": "rufen",
     "pre": "",
     "end": "",
     "ok": [
      "gerufen"
     ]
    },
    {
     "q": "anrufen",
     "pre": "",
     "end": "",
     "ok": [
      "angerufen"
     ]
    },
    {
     "q": "ziehen",
     "pre": "",
     "end": "",
     "ok": [
      "gezogen"
     ]
    },
    {
     "q": "umziehen",
     "pre": "",
     "end": "",
     "ok": [
      "umgezogen"
     ]
    },
    {
     "q": "anziehen",
     "pre": "",
     "end": "",
     "ok": [
      "angezogen"
     ]
    },
    {
     "q": "hören",
     "pre": "",
     "end": "",
     "ok": [
      "gehört"
     ]
    },
    {
     "q": "aufhören",
     "pre": "",
     "end": "",
     "ok": [
      "aufgehört"
     ]
    },
    {
     "q": "gehören",
     "pre": "",
     "end": "",
     "ok": [
      "gehört"
     ]
    },
    {
     "q": "schreiben",
     "pre": "",
     "end": "",
     "ok": [
      "geschrieben"
     ]
    },
    {
     "q": "aufschreiben",
     "pre": "",
     "end": "",
     "ok": [
      "aufgeschrieben"
     ]
    },
    {
     "q": "unterschreiben",
     "pre": "",
     "end": "",
     "ok": [
      "unterschrieben"
     ]
    },
    {
     "q": "laden",
     "pre": "",
     "end": "",
     "ok": [
      "geladen"
     ]
    },
    {
     "q": "einladen",
     "pre": "",
     "end": "",
     "ok": [
      "eingeladen"
     ]
    },
    {
     "q": "fangen",
     "pre": "",
     "end": "",
     "ok": [
      "gefangen"
     ]
    },
    {
     "q": "anfangen",
     "pre": "",
     "end": "",
     "ok": [
      "angefangen"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "ich habe … oder ich bin …?",
   "instr": "Schreib „ich habe“ oder „ich bin“ + Partizip.",
   "source": {
    "chapter": 28,
    "training": "Partizip Perfekt 2"
   },
   "items": [
    {
     "q": "aufräumen",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe aufgeräumt"
     ]
    },
    {
     "q": "abfahren",
     "pre": "",
     "end": "",
     "ok": [
      "ich bin abgefahren"
     ]
    },
    {
     "q": "aufhören",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe aufgehört"
     ]
    },
    {
     "q": "einsteigen",
     "pre": "",
     "end": "",
     "ok": [
      "ich bin eingestiegen"
     ]
    },
    {
     "q": "bezahlen",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe bezahlt"
     ]
    },
    {
     "q": "bringen",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe gebracht"
     ]
    },
    {
     "q": "anrufen",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe angerufen"
     ]
    },
    {
     "q": "vergessen",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe vergessen"
     ]
    },
    {
     "q": "finden",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe gefunden"
     ]
    },
    {
     "q": "gehen",
     "pre": "",
     "end": "",
     "ok": [
      "ich bin gegangen"
     ]
    },
    {
     "q": "springen",
     "pre": "",
     "end": "",
     "ok": [
      "ich bin gesprungen"
     ]
    },
    {
     "q": "beginnen",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe begonnen"
     ]
    },
    {
     "q": "wissen",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe gewusst"
     ]
    },
    {
     "q": "rennen",
     "pre": "",
     "end": "",
     "ok": [
      "ich bin gerannt"
     ]
    },
    {
     "q": "zurückgeben",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe zurückgegeben"
     ]
    },
    {
     "q": "helfen",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe geholfen"
     ]
    },
    {
     "q": "aufwachen",
     "pre": "",
     "end": "",
     "ok": [
      "ich bin aufgewacht"
     ]
    },
    {
     "q": "wachsen",
     "pre": "",
     "end": "",
     "ok": [
      "ich bin gewachsen"
     ]
    },
    {
     "q": "singen",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe gesungen"
     ]
    },
    {
     "q": "lesen",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe gelesen"
     ]
    },
    {
     "q": "erklären",
     "pre": "",
     "end": "",
     "ok": [
      "ich habe erklärt"
     ]
    },
    {
     "q": "umziehen (in eine neue Wohnung)",
     "pre": "",
     "end": "",
     "ok": [
      "ich bin umgezogen"
     ]
    }
   ]
  },
  {
   "id": "p80-1",
   "type": "type",
   "title": "Würfelspiel Perfekt: Felder A1–A31",
   "instr": "Schreib das Verb im Perfekt: Hilfsverb (hat oder ist) + Partizip. Beispiel: kommen – Er ist gekommen.",
   "items": [
    {
     "q": "kochen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat gekocht"
     ]
    },
    {
     "q": "lesen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat gelesen"
     ]
    },
    {
     "q": "rennen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "ist gerannt"
     ]
    },
    {
     "q": "schreiben",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat geschrieben"
     ]
    },
    {
     "q": "sagen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat gesagt"
     ]
    },
    {
     "q": "anrufen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat angerufen"
     ]
    },
    {
     "q": "bezahlen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat bezahlt"
     ]
    },
    {
     "q": "springen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "ist gesprungen"
     ]
    },
    {
     "q": "umsteigen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "ist umgestiegen"
     ]
    },
    {
     "q": "wachsen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "ist gewachsen"
     ]
    },
    {
     "q": "antworten",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat geantwortet"
     ]
    },
    {
     "q": "zurückkommen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "ist zurückgekommen"
     ]
    },
    {
     "q": "vorbeikommen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "ist vorbeigekommen"
     ]
    },
    {
     "q": "abbiegen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "ist abgebogen"
     ]
    },
    {
     "q": "steigen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "ist gestiegen"
     ]
    },
    {
     "q": "verstehen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat verstanden"
     ]
    },
    {
     "q": "beschreiben",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat beschrieben"
     ]
    },
    {
     "q": "tragen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat getragen"
     ]
    },
    {
     "q": "spielen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat gespielt"
     ]
    },
    {
     "q": "werden",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "ist geworden"
     ]
    },
    {
     "q": "abreisen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "ist abgereist"
     ]
    },
    {
     "q": "verbieten",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat verboten"
     ]
    },
    {
     "q": "erzählen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat erzählt"
     ]
    },
    {
     "q": "finden",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat gefunden"
     ]
    },
    {
     "q": "entdecken",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat entdeckt"
     ]
    },
    {
     "q": "reparieren",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat repariert"
     ]
    },
    {
     "q": "reisen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "ist gereist"
     ]
    },
    {
     "q": "aufräumen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat aufgeräumt"
     ]
    },
    {
     "q": "beantworten",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat beantwortet"
     ]
    },
    {
     "q": "bringen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat gebracht"
     ]
    },
    {
     "q": "nachdenken",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat nachgedacht"
     ]
    }
   ],
   "source": {
    "partner": "P4",
    "exercise": "A1–A31"
   }
  },
  {
   "id": "p81-1",
   "type": "type",
   "title": "Würfelspiel Perfekt: Felder B1–B31",
   "instr": "Schreib das Verb im Perfekt: Hilfsverb (hat oder ist) + Partizip. Steht nach dem Verb „+ …“, gehören diese Wörter mit in den Satz. Achte bei umziehen auf die Bedeutung.",
   "items": [
    {
     "q": "malen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat gemalt"
     ]
    },
    {
     "q": "lernen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat gelernt"
     ]
    },
    {
     "q": "fahren",
     "pre": "Er",
     "end": ".",
     "ok": [
      "ist gefahren"
     ]
    },
    {
     "q": "werfen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat geworfen"
     ]
    },
    {
     "q": "warten",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat gewartet"
     ]
    },
    {
     "q": "losgehen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "ist losgegangen"
     ]
    },
    {
     "q": "benutzen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat benutzt"
     ]
    },
    {
     "q": "landen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "ist gelandet"
     ]
    },
    {
     "q": "mitkommen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "ist mitgekommen"
     ]
    },
    {
     "q": "explodieren",
     "pre": "Die Flasche",
     "end": ".",
     "ok": [
      "ist explodiert"
     ]
    },
    {
     "q": "rechnen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat gerechnet"
     ]
    },
    {
     "q": "anbieten",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat angeboten"
     ]
    },
    {
     "q": "weggehen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "ist weggegangen"
     ]
    },
    {
     "q": "umziehen (in eine neue Wohnung)",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "ist umgezogen"
     ]
    },
    {
     "q": "stolpern",
     "pre": "Er",
     "end": ".",
     "ok": [
      "ist gestolpert"
     ]
    },
    {
     "q": "verlassen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat verlassen"
     ]
    },
    {
     "q": "besprechen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat besprochen"
     ]
    },
    {
     "q": "backen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat gebacken"
     ]
    },
    {
     "q": "baden",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat gebadet"
     ]
    },
    {
     "q": "begegnen + einem alten Freund",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "ist einem alten Freund begegnet"
     ]
    },
    {
     "q": "vorlesen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat vorgelesen"
     ]
    },
    {
     "q": "abnehmen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat abgenommen"
     ]
    },
    {
     "q": "erleben",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat erlebt"
     ]
    },
    {
     "q": "singen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat gesungen"
     ]
    },
    {
     "q": "versprechen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat versprochen"
     ]
    },
    {
     "q": "stehlen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat gestohlen"
     ]
    },
    {
     "q": "schneiden",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat geschnitten"
     ]
    },
    {
     "q": "abholen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat abgeholt"
     ]
    },
    {
     "q": "mögen",
     "pre": "Er",
     "end": ".",
     "ok": [
      "hat gemocht"
     ]
    },
    {
     "q": "nennen",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat genannt"
     ]
    },
    {
     "q": "brennen",
     "pre": "Das Feuer",
     "end": ".",
     "ok": [
      "hat gebrannt"
     ]
    },
    {
     "q": "umziehen + das Baby (neue Kleidung)",
     "pre": "Sie",
     "end": ".",
     "ok": [
      "hat das Baby umgezogen"
     ]
    }
   ],
   "source": {
    "partner": "P4",
    "exercise": "B1–B31"
   }
  }
 ],
 "speak": {
  "title": "Partizip-Training",
  "intro": "Sag zuerst das Partizip der Verbfamilie, dann „ich habe …“ oder „ich bin …“. Erst laut sagen – dann aufdecken.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "puzzle",
      "machen"
     ]
    ],
    "say": "{t:gemacht}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "aufmachen"
     ]
    ],
    "say": "{t:aufgemacht}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "zumachen"
     ]
    ],
    "say": "{t:zugemacht}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "bringen"
     ]
    ],
    "say": "{t:gebracht}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "mitbringen"
     ]
    ],
    "say": "{t:mitgebracht}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "verbringen"
     ]
    ],
    "say": "{t:verbracht}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "sprechen"
     ]
    ],
    "say": "{t:gesprochen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "versprechen"
     ]
    ],
    "say": "{t:versprochen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "besprechen"
     ]
    ],
    "say": "{t:besprochen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "geben"
     ]
    ],
    "say": "{t:gegeben}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "ausgeben"
     ]
    ],
    "say": "{t:ausgegeben}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "zurückgeben"
     ]
    ],
    "say": "{t:zurückgegeben}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "rufen"
     ]
    ],
    "say": "{t:gerufen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "anrufen"
     ]
    ],
    "say": "{t:angerufen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "ziehen"
     ]
    ],
    "say": "{t:gezogen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "umziehen"
     ]
    ],
    "say": "{t:umgezogen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "anziehen"
     ]
    ],
    "say": "{t:angezogen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "hören"
     ]
    ],
    "say": "{t:gehört}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "aufhören"
     ]
    ],
    "say": "{t:aufgehört}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "gehören"
     ]
    ],
    "say": "{t:gehört}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "schreiben"
     ]
    ],
    "say": "{t:geschrieben}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "aufschreiben"
     ]
    ],
    "say": "{t:aufgeschrieben}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "unterschreiben"
     ]
    ],
    "say": "{t:unterschrieben}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "laden"
     ]
    ],
    "say": "{t:geladen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "einladen"
     ]
    ],
    "say": "{t:eingeladen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "fangen"
     ]
    ],
    "say": "{t:gefangen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "anfangen"
     ]
    ],
    "say": "{t:angefangen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "aufräumen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:aufgeräumt}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "abfahren"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:bin} {t:abgefahren}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "aufhören"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:aufgehört}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "einsteigen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:bin} {t:eingestiegen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "bezahlen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:bezahlt}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "bringen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:gebracht}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "anrufen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:angerufen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "vergessen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:vergessen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "finden"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:gefunden}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "gehen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:bin} {t:gegangen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "springen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:bin} {t:gesprungen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "beginnen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:begonnen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "wissen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:gewusst}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "rennen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:bin} {t:gerannt}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "zurückgeben"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:zurückgegeben}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "helfen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:geholfen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "aufwachen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:bin} {t:aufgewacht}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "wachsen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:bin} {t:gewachsen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "singen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:gesungen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "lesen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:gelesen}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "erklären"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:habe} {t:erklärt}"
   },
   {
    "cue": [
     [
      "x",
      "puzzle",
      "umziehen"
     ],
     [
      "n",
      "user-round",
      "ich"
     ]
    ],
    "say": "ich {v:bin} {t:umgezogen}"
   }
  ]
 },
 "source": {
  "chapter": 28,
  "partners": [
   "P4"
  ]
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room(false) +
    `<rect x="300" y="198" width="190" height="98" rx="8" fill="var(--wood)"/><rect x="300" y="190" width="190" height="12" rx="4" fill="var(--metal)"/>
<rect x="400" y="150" width="62" height="40" rx="6" fill="var(--ink)"/><rect x="408" y="157" width="46" height="20" rx="3" fill="var(--das)" opacity=".8"/><text x="431" y="172" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="var(--card)">24,90 €</text>
<path d="M340 190v-26h22v26" fill="var(--card)" stroke="var(--line)"/><path d="M344 172h14M344 178h14M344 184h10" stroke="var(--mut)" stroke-width="1.5"/>` +
    K.shadow(130) + K.shadow(240, 60) + K.cart(240, 330) +
    K.person({ x: 120, shirt: 'var(--dat)', skin: 3, hair: 'long', hc: 'var(--hair3)', armR: 'out', face: 'open' }) +
    K.bubble(150, 90, 'Ich *habe* *eingekauft* …', { tail: 'c' }) + K.bubble(370, 110, '… und schon *bezahlt*!', { tail: 'l' }),
    'Im Supermarkt an der Kasse: Eine Frau mit Einkaufswagen hat eingekauft und schon bezahlt.') }));
