/* Kapitel 27 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 27,
 "level": "A2",
 "group": "Perfekt und Präteritum",
 "title": "Perfekt mit sein: wenn sich etwas ändert",
 "kicker": "Ich bin nach Deutschland geflogen.",
 "intro": "Fast alle Verben bilden das Perfekt mit <b>haben</b>. Eine kleine Gruppe nimmt <b>sein</b>: Verben, bei denen sich der <b>Ort</b> oder der <b>Zustand</b> ändert – und dazu sein und bleiben.",
 "hero": "Letztes Jahr {v:bin} ich nach Deutschland {t:geflogen}.",
 "lemmas": {
  "geflogen": "fliegen",
  "aufgestanden": "aufstehen",
  "gekommen": "kommen",
  "gefahren": "fahren",
  "passiert": "passieren",
  "eingeschlafen": "einschlafen",
  "geblieben": "bleiben",
  "geworden": "werden",
  "bin": "sein",
  "bist": "sein",
  "ist": "sein",
  "sind": "sein",
  "seid": "sein",
  "gewesen": "sein",
  "gegangen": "gehen",
  "angekommen": "ankommen",
  "abgefahren": "abfahren",
  "gelaufen": "laufen",
  "ausgezogen": "ausziehen",
  "mitgekommen": "mitkommen",
  "eingestiegen": "einsteigen",
  "geschwommen": "schwimmen",
  "ausgestiegen": "aussteigen",
  "umgestiegen": "umsteigen",
  "eingezogen": "einziehen",
  "gewandert": "wandern",
  "umgezogen": "umziehen",
  "gefallen": "fallen",
  "explodiert": "explodieren",
  "aufgewacht": "aufwachen",
  "gestorben": "sterben",
  "gewachsen": "wachsen",
  "gesprungen": "springen",
  "gelandet": "landen",
  "gestartet": "starten",
  "zurückgekommen": "zurückkommen",
  "losgefahren": "losfahren",
  "geradelt": "radeln",
  "geschlafen": "schlafen",
  "gekocht": "kochen",
  "gegessen": "essen",
  "gewohnt": "wohnen",
  "geklingelt": "klingeln",
  "gesucht": "suchen",
  "gefunden": "finden",
  "gespielt": "spielen",
  "erzählt": "erzählen",
  "gelacht": "lachen",
  "begonnen": "beginnen",
  "gewartet": "warten",
  "angerufen": "anrufen"
 },
 "understand": [
  {
   "type": "grid",
   "title": "haben ist die Regel – sein die Ausnahme",
   "head": [
    "",
    "Perfekt",
    "Was passiert?"
   ],
   "rows": [
    [
     "haben",
     "Ich {v:habe} Reis {t:gekocht}. · Wir {v:haben} Karten {t:gespielt}. · Sie {v:hat} lange {t:telefoniert}.",
     "Ort und Zustand bleiben gleich."
    ],
    [
     "sein",
     "Ich {v:bin} ins Büro {t:gefahren}. · Das Glas {v:ist} vom Tisch {t:gefallen}. · Das Baby {v:ist} {t:aufgewacht}.",
     "Etwas wechselt: der Ort oder der Zustand."
    ]
   ],
   "foot": "Ungefähr neun von zehn Verben nehmen haben. Lerne deshalb vor allem die kleine sein-Gruppe."
  },
  {
   "type": "cards",
   "title": "Zwei Arten von Wechsel",
   "min": "15rem",
   "items": [
    {
     "t": "1. Der Ort wechselt",
     "k": "ac",
     "icon": "move-right",
     "p": "Jemand oder etwas bewegt sich von <b>A</b> nach <b>B</b>.",
     "ex": "Amara {v:ist} von zu Hause zum Markt {t:gelaufen}."
    },
    {
     "t": "2. Der Zustand wechselt",
     "k": "d",
     "icon": "refresh-cw",
     "p": "Vorher war es <b>A</b>, jetzt ist es <b>B</b>: wach → schlafend, klein → groß, lebendig → tot.",
     "ex": "Nach dem Rennen {v:ist} Jonas ganz blass {t:geworden}."
    },
    {
     "t": "Ausnahmen: kein Wechsel",
     "k": "b",
     "icon": "triangle-alert",
     "p": "Hier wechselt nichts – trotzdem sein!",
     "ex": "sein → Ich {v:bin} krank {t:gewesen}. · bleiben → Wir {v:sind} zu Hause {t:geblieben}."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Wechsel 1: Verben mit Ortswechsel",
   "head": [
    "Infinitiv",
    "Perfekt (er/sie/es)"
   ],
   "rows": [
    [
     "kommen · ankommen · mitkommen",
     "{v:ist} {t:gekommen} · {v:ist} {t:angekommen} · {v:ist} {t:mitgekommen}"
    ],
    [
     "fahren · abfahren",
     "{v:ist} {t:gefahren} · {v:ist} {t:abgefahren}"
    ],
    [
     "gehen · laufen · wandern",
     "{v:ist} {t:gegangen} · {v:ist} {t:gelaufen} · {v:ist} {t:gewandert}"
    ],
    [
     "fliegen · schwimmen",
     "{v:ist} {t:geflogen} · {v:ist} {t:geschwommen}"
    ],
    [
     "einsteigen · aussteigen · umsteigen",
     "{v:ist} {t:eingestiegen} · {v:ist} {t:ausgestiegen} · {v:ist} {t:umgestiegen}"
    ],
    [
     "einziehen · ausziehen · umziehen",
     "{v:ist} {t:eingezogen} · {v:ist} {t:ausgezogen} · {v:ist} {t:umgezogen}"
    ],
    [
     "aufstehen",
     "{v:ist} {t:aufgestanden} (vom Bett in die Höhe)"
    ],
    [
     "fallen",
     "{v:ist} {t:gefallen} (von oben nach unten)"
    ]
   ],
   "foot": "Auch ohne Ziel bleibt es sein: Ich {v:bin} eine Stunde {t:geschwommen}. Wir {v:sind} den ganzen Tag {t:gewandert}."
  },
  {
   "type": "grid",
   "title": "Wechsel 2: Verben mit Zustandswechsel",
   "head": [
    "Infinitiv",
    "Perfekt (er/sie/es)",
    "vorher → nachher"
   ],
   "rows": [
    [
     "einschlafen",
     "{v:ist} {t:eingeschlafen}",
     "wach → schläft"
    ],
    [
     "aufwachen",
     "{v:ist} {t:aufgewacht}",
     "schläft → wach"
    ],
    [
     "werden",
     "{v:ist} {t:geworden}",
     "z. B. gesund → krank, Schülerin → Ärztin"
    ],
    [
     "wachsen",
     "{v:ist} {t:gewachsen}",
     "klein → groß"
    ],
    [
     "sterben",
     "{v:ist} {t:gestorben}",
     "lebt → tot"
    ],
    [
     "explodieren",
     "{v:ist} {t:explodiert}",
     "ganz → kaputt"
    ],
    [
     "passieren",
     "{v:ist} {t:passiert}",
     "normal → etwas ist anders"
    ]
   ]
  },
  {
   "type": "conj",
   "title": "sein + Partizip",
   "intro": "sein steht auf Position 2, das Partizip am Ende – wie bei haben.",
   "verbs": {
    "fahren": {
     "f": [
      "bin … {e:gefahren}",
      "bist … {e:gefahren}",
      "ist … {e:gefahren}",
      "sind … {e:gefahren}",
      "seid … {e:gefahren}",
      "sind … {e:gefahren}"
     ],
     "n": "Ich bin mit dem Rad zur Schule gefahren."
    },
    "bleiben": {
     "f": [
      "bin … {e:geblieben}",
      "bist … {e:geblieben}",
      "ist … {e:geblieben}",
      "sind … {e:geblieben}",
      "seid … {e:geblieben}",
      "sind … {e:geblieben}"
     ],
     "n": "Ausnahme: kein Wechsel, aber sein."
    }
   }
  },
  {
   "type": "merk",
   "text": "Ort oder Zustand wechselt → {v:sein}. Nichts wechselt → {v:haben}. Ausnahmen: {v:bin} {t:gewesen}, {v:bin} {t:geblieben}."
  },
  {
   "type": "cards",
   "title": "Häufige Frage: einschlafen mit sein, schlafen mit haben – warum?",
   "min": "15rem",
   "items": [
    {
     "t": "einschlafen → sein",
     "k": "d",
     "icon": "moon",
     "p": "Du bist wach – dann schläfst du. Der Zustand <b>wechselt</b>.",
     "ex": "Um elf {v:bin} ich {t:eingeschlafen}."
    },
    {
     "t": "schlafen → haben",
     "k": "n",
     "icon": "bed",
     "p": "Du schläfst und schläfst. Der Zustand <b>bleibt</b>.",
     "ex": "Ich {v:habe} acht Stunden {t:geschlafen}."
    },
    {
     "t": "aufwachen → sein",
     "k": "d",
     "icon": "sunrise",
     "p": "Du schläfst – dann bist du wach. Wieder ein Wechsel.",
     "ex": "Um sieben {v:bin} ich {t:aufgewacht}."
    }
   ]
  },
  {
   "type": "note",
   "title": "Gleiches Verb – anderes Hilfsverb",
   "text": "fahren mit Akkusativ-Objekt nimmt haben: Lena {v:hat} das Auto in die Garage {t:gefahren}. Aber: Lena {v:ist} nach Bonn {t:gefahren}. Und sich umziehen (andere Kleidung anziehen) nimmt haben: Ich {v:habe} mich {t:umgezogen}. Aber: Wir {v:sind} nach Graz {t:umgezogen}."
  }
 ],
 "examples": [
  "Ich {v:bin} heute um sechs {t:aufgestanden}.",
  "Wann {v:bist} du in Hamburg {t:angekommen}?",
  "Wir {v:sind} mit der Fähre über den See {t:gefahren}.",
  "Was {v:ist} denn {t:passiert}?",
  "Das Baby {v:ist} im Auto {t:eingeschlafen}.",
  "{v:Seid} ihr am Wochenende zu Hause {t:geblieben}?",
  "Mein Bruder {v:ist} Koch {t:geworden}."
 ],
 "exercises": [
  {
   "id": "u2",
   "type": "fill",
   "title": "Der Umzug",
   "instr": "Ergänze sein in der richtigen Form: bin, bist, ist, sind.",
   "source": {
    "chapter": 27,
    "exercise": "1"
   },
   "flow": true,
   "items": [
    "Letzten Samstag [[sind]] wir in eine neue Wohnung umgezogen.",
    "Mein Bruder Kato [[ist]] schon um sieben mit dem Transporter gekommen.",
    "Ich [[bin]] früh aufgestanden,",
    "aber meine Frau [[ist]] erst um acht aufgewacht.",
    "Zuerst [[sind]] wir mit allen Kisten quer durch die Stadt gefahren.",
    "Dann [[ist]] etwas Lustiges passiert:",
    "Unsere Katze [[ist]] in eine leere Kiste gesprungen und dort eingeschlafen.",
    "Die Nachbarn [[sind]] neugierig auf die Straße gekommen.",
    "Am Abend [[bin]] ich todmüde ins Bett gefallen.",
    "Kato [[ist]] noch bis Sonntag bei uns geblieben.",
    "Und du? [[Bist]] du am Wochenende auch weggefahren?"
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Urlaub in Lissabon: bin oder habe?",
   "instr": "Wähle das richtige Hilfsverb.",
   "source": {
    "chapter": 27,
    "exercise": "2"
   },
   "items": [
    "Ich ((bin|habe)) mit dem Nachtzug nach Lissabon gefahren.",
    "Ich ((habe|bin)) in einer kleinen Pension gewohnt.",
    "Ich ((habe|bin)) jeden Abend frische Sardinen gegessen.",
    "Ich ((bin|habe)) mit der alten Straßenbahn durch die Altstadt gefahren.",
    "Ich ((bin|habe)) jeden Tag erst um zehn aufgestanden.",
    "Ich ((habe|bin)) viele Fotos vom Meer gemacht.",
    "Ich ((bin|habe)) zehn Tage geblieben.",
    "Ich ((bin|habe)) einmal im kalten Atlantik geschwommen.",
    "Ich ((habe|bin)) eine nette Familie aus Porto kennengelernt.",
    "Ich ((bin|habe)) zweimal in einem Fado-Lokal gewesen.",
    "Ich ((habe|bin)) leider zu viel Geld ausgegeben.",
    "Ich ((habe|bin)) Postkarten an meine Freunde geschrieben.",
    "Ich ((bin|habe)) am Abend oft am Fluss spazieren gegangen.",
    "Ich ((bin|habe)) mit dem Flugzeug zurückgeflogen."
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Ein Montag in der Werkstatt",
   "instr": "bin oder habe? Ergänze.",
   "source": {
    "chapter": 27,
    "exercise": "3"
   },
   "flow": true,
   "items": [
    "Am Montag [[bin]] ich schon um sieben in die Werkstatt gefahren",
    "und ich [[habe]] gleich mit der Arbeit begonnen.",
    "Um zwölf [[bin]] ich mit einem Kollegen in die Kantine gegangen",
    "und [[habe]] eine Linsensuppe gegessen.",
    "Danach [[bin]] ich mit dem Lieferwagen ins Ersatzteillager gefahren.",
    "Dort [[habe]] ich lange auf die Teile gewartet.",
    "Ich [[bin]] erst um sechs nach Hause gekommen.",
    "Abends [[bin]] ich vor dem Fernseher eingeschlafen."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Ein chaotischer Morgen",
   "instr": "sein oder haben? Ergänze die richtige Form.",
   "source": {
    "chapter": 27,
    "exercise": "4"
   },
   "flow": true,
   "items": [
    "Am Dienstag [[bin]] ich wie immer um halb sieben aufgewacht.",
    "Ich [[habe]] schnell einen Kaffee getrunken",
    "und [[bin]] mit dem Fahrrad losgefahren.",
    "An der Ampel [[hat]] mein Handy geklingelt.",
    "Meine Nachbarin war dran: „Dein Hund [[ist]] über den Zaun gesprungen!“",
    "Also [[bin]] ich sofort zurückgefahren.",
    "Meine Nachbarin und ihr Sohn [[haben]] schon überall gesucht.",
    "Zum Schluss [[haben]] wir den Hund im Park gefunden –",
    "er [[hat]] dort fröhlich mit zwei anderen Hunden gespielt.",
    "Danach [[bin]] ich so schnell wie möglich ins Büro geradelt.",
    "Mein Chef [[hat]] mich angesehen und gefragt:",
    "„Was [[ist]] denn passiert?“",
    "Ich [[habe]] ihm alles erzählt,",
    "und wir [[haben]] beide sehr gelacht."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Ausflug in die Berge",
   "instr": "Schreib Sätze im Perfekt. Der Anfang ist vorgegeben – haben oder sein?",
   "source": {
    "chapter": 27,
    "exercise": "5"
   },
   "items": [
    {
     "q": "aufstehen: wir • um fünf Uhr",
     "pre": "Am Samstag",
     "end": ".",
     "ok": [
      "sind wir um fünf Uhr aufgestanden",
      "Am Samstag sind wir um fünf Uhr aufgestanden"
     ]
    },
    {
     "q": "abfahren: der Bus • um sechs • am Bahnhof",
     "pre": "Der Bus",
     "end": ".",
     "ok": [
      "ist um sechs am Bahnhof abgefahren",
      "ist am Bahnhof um sechs abgefahren",
      "Der Bus ist um sechs am Bahnhof abgefahren",
      "Der Bus ist am Bahnhof um sechs abgefahren"
     ]
    },
    {
     "q": "ankommen: wir • nach drei Stunden • in den Bergen",
     "pre": "Wir",
     "end": ".",
     "ok": [
      "sind nach drei Stunden in den Bergen angekommen",
      "sind in den Bergen nach drei Stunden angekommen",
      "Wir sind nach drei Stunden in den Bergen angekommen",
      "Wir sind in den Bergen nach drei Stunden angekommen"
     ]
    },
    {
     "q": "wandern: wir • zu einem kleinen See",
     "pre": "Zuerst",
     "end": ".",
     "ok": [
      "sind wir zu einem kleinen See gewandert",
      "Zuerst sind wir zu einem kleinen See gewandert"
     ]
    },
    {
     "q": "fotografieren: Kato • viele Kühe",
     "pre": "Kato",
     "end": ".",
     "ok": [
      "hat viele Kühe fotografiert",
      "Kato hat viele Kühe fotografiert"
     ]
    },
    {
     "q": "essen: wir • unsere Brote",
     "pre": "Am See",
     "end": ".",
     "ok": [
      "haben wir unsere Brote gegessen",
      "Am See haben wir unsere Brote gegessen"
     ]
    },
    {
     "q": "schwimmen: ich • schnell • ans andere Ufer",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "bin schnell ans andere Ufer geschwommen",
      "Ich bin schnell ans andere Ufer geschwommen"
     ]
    },
    {
     "q": "werden: das Wetter • schlecht",
     "pre": "Plötzlich",
     "end": ".",
     "ok": [
      "ist das Wetter schlecht geworden",
      "Plötzlich ist das Wetter schlecht geworden"
     ]
    },
    {
     "q": "laufen: wir • schnell • zurück zum Bus",
     "pre": "Wir",
     "end": ".",
     "ok": [
      "sind schnell zurück zum Bus gelaufen",
      "sind schnell zum Bus zurückgelaufen",
      "Wir sind schnell zurück zum Bus gelaufen",
      "Wir sind schnell zum Bus zurückgelaufen"
     ]
    },
    {
     "q": "einschlafen: alle • sofort",
     "pre": "Im Bus",
     "end": ".",
     "ok": [
      "sind alle sofort eingeschlafen",
      "Im Bus sind alle sofort eingeschlafen"
     ]
    },
    {
     "q": "zurückkommen: wir • müde, aber glücklich",
     "pre": "Um zehn Uhr abends",
     "end": ".",
     "ok": [
      "sind wir müde, aber glücklich zurückgekommen",
      "Um zehn Uhr abends sind wir müde, aber glücklich zurückgekommen"
     ]
    }
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Schon passiert!",
   "instr": "Antworte ohne Ja oder Nein mit „schon“ im Perfekt. Beginne mit dem Subjekt aus der Frage – aus du wird ich.",
   "source": {
    "chapter": 27,
    "training": "Perfekt mit sein 1"
   },
   "items": [
    {
     "q": "Steigt Oma bald aus?",
     "pre": "",
     "end": ".",
     "ok": [
      "Oma ist schon ausgestiegen"
     ]
    },
    {
     "q": "Wacht der Opa bald auf?",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Opa ist schon aufgewacht"
     ]
    },
    {
     "q": "Fährt der Bus bald ab?",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Bus ist schon abgefahren"
     ]
    },
    {
     "q": "Kommen die Kinder bald zurück?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kinder sind schon zurückgekommen"
     ]
    },
    {
     "q": "Zieht Lena bald um?",
     "pre": "",
     "end": ".",
     "ok": [
      "Lena ist schon umgezogen"
     ]
    },
    {
     "q": "Startet das Flugzeug bald?",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Flugzeug ist schon gestartet"
     ]
    },
    {
     "q": "Schläft der Hund bald ein?",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Hund ist schon eingeschlafen"
     ]
    },
    {
     "q": "Landet der Hubschrauber bald?",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Hubschrauber ist schon gelandet"
     ]
    },
    {
     "q": "Steigen die Gäste bald ein?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Gäste sind schon eingestiegen"
     ]
    },
    {
     "q": "Fährst du bald los?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin schon losgefahren"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Das habe ich schon gemacht!",
   "instr": "Antworte im Perfekt mit „schon gestern“: haben oder sein? Beginne mit „Ich“, ohne Ja.",
   "source": {
    "chapter": 27,
    "training": "Perfekt mit sein 2"
   },
   "items": [
    {
     "q": "Rufen Sie bitte den Kunden an!",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe schon gestern den Kunden angerufen",
      "Ich habe gestern schon den Kunden angerufen",
      "Ich habe den Kunden schon gestern angerufen",
      "Ich habe den Kunden gestern schon angerufen"
     ]
    },
    {
     "q": "Gehen Sie bitte zur Post!",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin schon gestern zur Post gegangen",
      "Ich bin gestern schon zur Post gegangen"
     ]
    },
    {
     "q": "Fahren Sie bitte nach Leipzig!",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin schon gestern nach Leipzig gefahren",
      "Ich bin gestern schon nach Leipzig gefahren"
     ]
    },
    {
     "q": "Schicken Sie bitte das Paket!",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe schon gestern das Paket geschickt",
      "Ich habe gestern schon das Paket geschickt",
      "Ich habe das Paket schon gestern geschickt",
      "Ich habe das Paket gestern schon geschickt"
     ]
    },
    {
     "q": "Kommen Sie bitte ins Büro!",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin schon gestern ins Büro gekommen",
      "Ich bin gestern schon ins Büro gekommen"
     ]
    },
    {
     "q": "Reparieren Sie bitte die Heizung!",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe schon gestern die Heizung repariert",
      "Ich habe gestern schon die Heizung repariert",
      "Ich habe die Heizung schon gestern repariert",
      "Ich habe die Heizung gestern schon repariert"
     ]
    },
    {
     "q": "Steigen Sie bitte in Köln um!",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin schon gestern in Köln umgestiegen",
      "Ich bin gestern schon in Köln umgestiegen"
     ]
    },
    {
     "q": "Fliegen Sie bitte nach Wien!",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin schon gestern nach Wien geflogen",
      "Ich bin gestern schon nach Wien geflogen"
     ]
    },
    {
     "q": "Unterschreiben Sie bitte den Vertrag!",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe schon gestern den Vertrag unterschrieben",
      "Ich habe gestern schon den Vertrag unterschrieben",
      "Ich habe den Vertrag schon gestern unterschrieben",
      "Ich habe den Vertrag gestern schon unterschrieben"
     ]
    },
    {
     "q": "Laufen Sie bitte zum Bahnhof!",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin schon gestern zum Bahnhof gelaufen",
      "Ich bin gestern schon zum Bahnhof gelaufen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Schon passiert!",
  "intro": "Lies die Frage oder Bitte, antworte laut im Perfekt und deck dann die Lösung auf.",
  "altLabel": "Antwort",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Steigt Oma bald aus?"
     ],
     [
      "e",
      "",
      "schon"
     ]
    ],
    "say": "Oma {v:ist} schon {t:ausgestiegen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Wacht der Opa bald auf?"
     ],
     [
      "e",
      "",
      "schon"
     ]
    ],
    "say": "Der Opa {v:ist} schon {t:aufgewacht}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Fährt der Bus bald ab?"
     ],
     [
      "e",
      "",
      "schon"
     ]
    ],
    "say": "Der Bus {v:ist} schon {t:abgefahren}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Kommen die Kinder bald zurück?"
     ],
     [
      "e",
      "",
      "schon"
     ]
    ],
    "say": "Die Kinder {v:sind} schon {t:zurückgekommen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Zieht Lena bald um?"
     ],
     [
      "e",
      "",
      "schon"
     ]
    ],
    "say": "Lena {v:ist} schon {t:umgezogen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Startet das Flugzeug bald?"
     ],
     [
      "e",
      "",
      "schon"
     ]
    ],
    "say": "Das Flugzeug {v:ist} schon {t:gestartet}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Schläft der Hund bald ein?"
     ],
     [
      "e",
      "",
      "schon"
     ]
    ],
    "say": "Der Hund {v:ist} schon {t:eingeschlafen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Landet der Hubschrauber bald?"
     ],
     [
      "e",
      "",
      "schon"
     ]
    ],
    "say": "Der Hubschrauber {v:ist} schon {t:gelandet}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Steigen die Gäste bald ein?"
     ],
     [
      "e",
      "",
      "schon"
     ]
    ],
    "say": "Die Gäste {v:sind} schon {t:eingestiegen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle-question",
      "Fährst du bald los?"
     ],
     [
      "e",
      "",
      "schon"
     ]
    ],
    "say": "Ich {v:bin} schon {t:losgefahren}."
   },
   {
    "cue": [
     [
      "x",
      "megaphone",
      "Rufen Sie bitte den Kunden an!"
     ],
     [
      "e",
      "",
      "schon gestern"
     ]
    ],
    "say": "Ich {v:habe} schon gestern den Kunden {t:angerufen}."
   },
   {
    "cue": [
     [
      "x",
      "megaphone",
      "Gehen Sie bitte zur Post!"
     ],
     [
      "e",
      "",
      "schon gestern"
     ]
    ],
    "say": "Ich {v:bin} schon gestern zur Post {t:gegangen}."
   },
   {
    "cue": [
     [
      "x",
      "megaphone",
      "Fahren Sie bitte nach Leipzig!"
     ],
     [
      "e",
      "",
      "schon gestern"
     ]
    ],
    "say": "Ich {v:bin} schon gestern nach Leipzig {t:gefahren}."
   },
   {
    "cue": [
     [
      "x",
      "megaphone",
      "Schicken Sie bitte das Paket!"
     ],
     [
      "e",
      "",
      "schon gestern"
     ]
    ],
    "say": "Ich {v:habe} schon gestern das Paket {t:geschickt}."
   },
   {
    "cue": [
     [
      "x",
      "megaphone",
      "Kommen Sie bitte ins Büro!"
     ],
     [
      "e",
      "",
      "schon gestern"
     ]
    ],
    "say": "Ich {v:bin} schon gestern ins Büro {t:gekommen}."
   },
   {
    "cue": [
     [
      "x",
      "megaphone",
      "Reparieren Sie bitte die Heizung!"
     ],
     [
      "e",
      "",
      "schon gestern"
     ]
    ],
    "say": "Ich {v:habe} schon gestern die Heizung {t:repariert}."
   },
   {
    "cue": [
     [
      "x",
      "megaphone",
      "Steigen Sie bitte in Köln um!"
     ],
     [
      "e",
      "",
      "schon gestern"
     ]
    ],
    "say": "Ich {v:bin} schon gestern in Köln {t:umgestiegen}."
   },
   {
    "cue": [
     [
      "x",
      "megaphone",
      "Fliegen Sie bitte nach Wien!"
     ],
     [
      "e",
      "",
      "schon gestern"
     ]
    ],
    "say": "Ich {v:bin} schon gestern nach Wien {t:geflogen}."
   },
   {
    "cue": [
     [
      "x",
      "megaphone",
      "Unterschreiben Sie bitte den Vertrag!"
     ],
     [
      "e",
      "",
      "schon gestern"
     ]
    ],
    "say": "Ich {v:habe} schon gestern den Vertrag {t:unterschrieben}."
   },
   {
    "cue": [
     [
      "x",
      "megaphone",
      "Laufen Sie bitte zum Bahnhof!"
     ],
     [
      "e",
      "",
      "schon gestern"
     ]
    ],
    "say": "Ich {v:bin} schon gestern zum Bahnhof {t:gelaufen}."
   }
  ]
 },
 "source": {
  "chapter": 27,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky(false) +
    `<path d="M70 150q90 -20 170 -64" stroke="var(--card)" stroke-width="5" stroke-dasharray="14 10" fill="none" opacity=".9"/>
<g transform="translate(320 76) rotate(-14)"><path d="M-74 0q0-13 15-13h104q24 0 32 13q-8 13-32 13h-104q-15 0-15-13z" fill="var(--card)" stroke="var(--line)" stroke-width="2"/>
<path d="M-6 -9l-28 -42h17l42 42zM-6 9l-28 42h17l42-42z" fill="var(--der)"/><path d="M-64 -9l-13 -24h11l17 24z" fill="var(--der)"/>
<g fill="var(--sky2)">${[-40, -24, -8, 8, 24].map(x => `<circle cx="${x}" cy="-2" r="4"/>`).join('')}</g><path d="M48 -6h10" stroke="var(--sky2)" stroke-width="5" stroke-linecap="round"/></g>` +
    K.shadow(170) + K.person({ x: 170, shirt: 'var(--nom)', skin: 1, hair: 'curly', armL: 'wave', armR: 'down', face: 'open' }) +
    `<rect x="208" y="276" width="40" height="50" rx="6" fill="var(--akk)"/><path d="M218 276v-10h20v10" stroke="var(--ink)" fill="none" stroke-width="3"/><path d="M214 292h28" stroke="var(--card)" stroke-width="2" opacity=".6"/>` +
    K.bubble(196, 110, 'Ich *bin* nach Deutschland *geflogen*!', { tail: 'l' }),
    'Ein Flugzeug am Himmel. Ein Mann mit Koffer winkt: Ich bin nach Deutschland geflogen!') }));
