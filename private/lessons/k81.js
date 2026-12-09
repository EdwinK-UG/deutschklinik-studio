/* Kapitel 81 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 81,
 "level": "B1",
 "group": "Konnektoren und Vergleiche",
 "title": "je … desto / je … umso",
 "kicker": "Je öfter, desto leichter.",
 "intro": "Mit <b>je … desto</b> oder <b>je … umso</b> zeigst du, dass sich zwei Dinge gemeinsam verändern. In beiden Teilen steht ein <b>Komparativ</b>. Der je-Teil ist ein Nebensatz mit dem Verb am Ende; im desto-Teil folgt das Verb direkt nach dem Komparativ.",
 "hero": "{e:Je} mehr ich {v:übe}, {e:desto} besser {v:spreche} ich.",
 "lemmas": {
  "je": "je",
  "desto": "desto",
  "umso": "umso",
  "übe": "üben",
  "spreche": "sprechen",
  "mehr": "viel",
  "besser": "gut",
  "länger": "lang",
  "älter": "alt",
  "weniger": "wenig",
  "lieber": "gern",
  "öfter": "oft",
  "höher": "hoch",
  "härter": "hart",
  "wacher": "wach",
  "gesünder": "gesund"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Zwei Dinge verändern sich gemeinsam",
   "min": "13rem",
   "items": [
    {
     "t": "mehr … → mehr …",
     "k": "ok",
     "icon": "trending-up",
     "p": "Wächst das eine, wächst auch das andere.",
     "ex": "{e:Je} weiter wir {v:laufen}, {e:desto} hungriger {v:sind} wir."
    },
    {
     "t": "mehr … → weniger …",
     "k": "f",
     "icon": "trending-down",
     "p": "Wächst das eine, wird das andere kleiner.",
     "ex": "{e:Je} länger ich {v:warte}, {e:desto} weniger Lust {v:habe} ich."
    },
    {
     "t": "desto = umso",
     "k": "ac",
     "icon": "equal",
     "p": "Beide Wörter bedeuten genau dasselbe, und die Wortstellung ist gleich. Du darfst frei wählen.",
     "ex": "… {e:desto} ruhiger {v:wird} er. = … {e:umso} ruhiger {v:wird} er."
    }
   ]
  },
  {
   "type": "slots",
   "title": "Der Satzbau auf einen Blick",
   "rows": [
    [
     [
      "Je weiter",
      "q",
      "je + Komparativ"
     ],
     [
      "wir",
      "n",
      "Subjekt"
     ],
     [
      "laufen,",
      "v",
      "Verb am Ende"
     ],
     [
      "umso hungriger",
      "q",
      "umso + Komparativ"
     ],
     [
      "sind",
      "v",
      "Position 2"
     ],
     [
      "wir",
      "n",
      "Subjekt"
     ]
    ]
   ],
   "note": "Links ein Nebensatz, rechts ein Hauptsatz. Der Block „desto/umso + Komparativ“ steht auf Position 1, deshalb kommt das Verb sofort danach und das Subjekt erst hinter dem Verb."
  },
  {
   "type": "grid",
   "title": "Der Bauplan mit Beispielen",
   "label": false,
   "head": [
    "je + Komparativ (+ Nomen)",
    "Subjekt …",
    "Verb am Ende",
    "desto/umso + Komparativ (+ Nomen)",
    "Verb auf Position 2",
    "Subjekt …"
   ],
   "rows": [
    [
     "{e:Je} älter",
     "mein Opa",
     "{v:wird},",
     "{e:desto} ruhiger",
     "{v:wird}",
     "er."
    ],
    [
     "{e:Je} länger",
     "ich",
     "{v:warte},",
     "{e:umso} ungeduldiger",
     "{v:werde}",
     "ich."
    ],
    [
     "{e:Je} mehr Fotos",
     "du",
     "{v:machst},",
     "{e:desto} mehr Speicher",
     "{v:brauchst}",
     "du."
    ],
    [
     "{e:Je} mehr Gäste",
     "(mehr Gäste = Subjekt)",
     "{v:kommen},",
     "{e:umso} mehr Kuchen",
     "{v:brauchen}",
     "wir."
    ]
   ],
   "foot": "Der je-Teil ist ein Nebensatz und steht immer am Anfang. Danach kommt ein Komma. Im zweiten Teil steht zuerst desto oder umso mit dem Komparativ, dann das Verb, dann das Subjekt."
  },
  {
   "type": "cards",
   "title": "Ein Nomen bleibt beim Komparativ",
   "min": "14rem",
   "items": [
    {
     "t": "mehr / weniger + Nomen",
     "k": "n",
     "p": "Das Nomen steht direkt hinter mehr oder weniger. Erst danach kommt das Verb. mehr und weniger haben nie eine Endung.",
     "ex": "{e:Je} mehr Sport du {v:machst}, {e:desto} weniger Stress {v:hast} du."
    },
    {
     "t": "Komparativ mit Endung + Nomen",
     "k": "d",
     "p": "Andere Komparative vor einem Nomen bekommen eine Adjektivendung.",
     "ex": "{e:Je} älter das Kind {v:ist}, {e:umso} länger{e:e} Bücher {v:liest} es."
    }
   ]
  },
  {
   "type": "cards",
   "title": "Verben aus zwei Teilen",
   "min": "14rem",
   "items": [
    {
     "t": "im je-Teil",
     "k": "ac",
     "p": "Alle Verbteile stehen am Ende, das konjugierte Verb ganz zum Schluss. Trennbare Verben bleiben zusammen.",
     "ex": "{e:Je} länger es {t:geregnet} {v:hat}, … · {e:Je} besser das Fest {t:geplant} {v:wird}, … · {e:Je} früher wir {v:losfahren}, …"
    },
    {
     "t": "im desto-Teil",
     "k": "ok",
     "p": "Das konjugierte Verb (auch das Modalverb) steht auf Position 2. Infinitiv, Partizip oder Vorsilbe gehen ans Ende.",
     "ex": "… {e:desto} besser {v:kann} man {t:schlafen}. · … {e:umso} später {v:kommen} wir {t:an}."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Komparative, die du hier oft brauchst",
   "label": false,
   "head": [
    "Grundform",
    "Komparativ",
    "Grundform",
    "Komparativ"
   ],
   "rows": [
    [
     "viel",
     "{e:mehr}",
     "wenig",
     "{e:weniger}"
    ],
    [
     "gut",
     "{e:besser}",
     "gern",
     "{e:lieber}"
    ],
    [
     "hoch",
     "{e:höher}",
     "nah",
     "{e:näher}"
    ],
    [
     "oft",
     "{e:öfter}",
     "lang",
     "{e:länger}"
    ],
    [
     "alt",
     "{e:älter}",
     "groß",
     "{e:größer}"
    ],
    [
     "teuer",
     "{e:teurer}",
     "dunkel",
     "{e:dunkler}"
    ]
   ],
   "foot": "Wie man den Komparativ bildet, lernst du in Kapitel 42."
  },
  {
   "type": "cards",
   "title": "Aus „wenn“ wird „je … desto“",
   "min": "14rem",
   "items": [
    {
     "t": "mit wenn",
     "k": "ac",
     "ex": "{e:Wenn} man viel {v:übt}, {v:spricht} man flüssig."
    },
    {
     "t": "mit je … desto",
     "k": "ok",
     "ex": "{e:Je} mehr man {v:übt}, {e:desto} flüssiger {v:spricht} man."
    }
   ],
   "foot": "Das Adjektiv oder Adverb wird zum Komparativ und rückt nach vorn: viel → je mehr, flüssig → desto flüssiger. So sagst du deutlicher, dass beide Dinge zusammen wachsen."
  },
  {
   "type": "merk",
   "text": "Nach {e:je} wandert das Verb ans Ende. Nach {e:desto} oder {e:umso} + Komparativ folgt sofort das Verb."
  },
  {
   "type": "note",
   "title": "Typischer Fehler",
   "text": "Falsch: … desto müder man wird. / … desto man wird müder. Richtig: … {e:desto} müder {v:wird} man."
  },
  {
   "type": "note",
   "title": "Kurz gesagt",
   "text": "In festen Ausdrücken fehlen die Verben ganz: {e:Je} eher, {e:desto} besser! {e:Je} öfter, {e:umso} lieber."
  }
 ],
 "examples": [
  "{e:Je} länger ich in Hamburg {v:wohne}, {e:desto} besser {v:gefällt} mir die Stadt.",
  "{e:Je} mehr Wasser du {v:trinkst}, {e:umso} wacher {v:bist} du.",
  "{e:Je} älter das Brot {v:ist}, {e:desto} härter {v:wird} es.",
  "{e:Je} weniger Zucker im Kuchen {v:ist}, {e:umso} gesünder {v:ist} er.",
  "{e:Je} früher wir {v:losfahren}, {e:desto} weniger Stau {v:gibt} es.",
  "{e:Je} eher, {e:desto} besser!"
 ],
 "exercises": [
  {
   "id": "u4",
   "type": "match",
   "title": "Was gehört zusammen?",
   "instr": "Welcher desto/umso-Teil passt zu welchem je-Teil? Wähle.",
   "source": {
    "chapter": 81,
    "exercise": "1"
   },
   "items": [
    {
     "l": "Je höher wir auf den Berg steigen,",
     "r": "desto kälter wird der Wind."
    },
    {
     "l": "Je mehr Kinder in der Wohnung spielen,",
     "r": "umso lauter ist es."
    },
    {
     "l": "Je später der Bus kommt,",
     "r": "desto ungeduldiger werden die Fahrgäste."
    },
    {
     "l": "Je mehr Zucker im Tee ist,",
     "r": "umso süßer schmeckt er."
    },
    {
     "l": "Je älter mein Laptop wird,",
     "r": "desto langsamer startet er."
    },
    {
     "l": "Je weniger Geld Amara ausgibt,",
     "r": "umso mehr kann sie sparen."
    },
    {
     "l": "Je dunkler es draußen wird,",
     "r": "desto mehr Lampen schalten wir ein."
    }
   ]
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Im Garten: Komparative",
   "instr": "Ergänze die Komparative. Die Grundform steht in Klammern.",
   "source": {
    "chapter": 81,
    "exercise": "2"
   },
   "items": [
    "Je [[öfter]] (oft) Kato die Tomaten gießt, desto [[größer]] (groß) werden sie.",
    "Je [[wärmer]] (warm) der Frühling ist, desto [[früher]] (früh) blühen die Kirschbäume.",
    "Je [[mehr]] (viel) Sonne der Salat bekommt, umso [[schneller]] (schnell) wächst er.",
    "Je [[besser]] (gut) die Erde ist, desto [[süßer]] (süß) schmecken die Erdbeeren.",
    "Je [[länger]] (lang) es nicht regnet, umso [[trockener]] (trocken) wird der Rasen.",
    "Je [[höher]] (hoch) die Hecke ist, desto [[weniger]] (wenig) sehen die Nachbarn.",
    "Je [[lieber]] (gern) Wanjiru im Garten arbeitet, desto [[seltener]] (selten) sitzt sie vor dem Fernseher.",
    "Je [[dunkler]] (dunkel) die Abende werden, umso [[kürzer]] (kurz) sitzen wir draußen."
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "order",
   "title": "Im Sportverein: Wortstellung",
   "instr": "Bring die Wörter in die richtige Reihenfolge. Der je-Teil steht am Anfang.",
   "source": {
    "chapter": 81,
    "exercise": "3"
   },
   "items": [
    {
     "tiles": [
      "Je",
      "länger",
      "Lena",
      "trainiert,",
      "desto",
      "stärker",
      "wird",
      "sie"
     ],
     "ok": [
      "Je länger Lena trainiert, desto stärker wird sie"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Je",
      "besser",
      "der Trainer",
      "sie",
      "kennt,",
      "umso",
      "mehr",
      "lobt",
      "er",
      "sie"
     ],
     "ok": [
      "Je besser der Trainer sie kennt, umso mehr lobt er sie",
      "Je besser sie der Trainer kennt, umso mehr lobt er sie",
      "Je besser er sie kennt, umso mehr lobt der Trainer sie",
      "Je besser er sie kennt, umso mehr lobt sie der Trainer"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Je",
      "öfter",
      "wir",
      "gewinnen,",
      "desto",
      "größer",
      "ist",
      "die Freude"
     ],
     "ok": [
      "Je öfter wir gewinnen, desto größer ist die Freude"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Je",
      "früher",
      "das Spiel",
      "beginnt,",
      "umso",
      "länger",
      "können",
      "wir",
      "danach",
      "feiern"
     ],
     "ok": [
      "Je früher das Spiel beginnt, umso länger können wir danach feiern"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Je",
      "mehr",
      "sich",
      "die Spieler",
      "anstrengen,",
      "desto",
      "besser",
      "fühlen",
      "sie",
      "sich"
     ],
     "ok": [
      "Je mehr sich die Spieler anstrengen, desto besser fühlen sie sich",
      "Je mehr die Spieler sich anstrengen, desto besser fühlen sie sich"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Je",
      "mehr",
      "Zuschauer",
      "kommen,",
      "desto",
      "mehr",
      "Geld",
      "verdient",
      "der Verein"
     ],
     "ok": [
      "Je mehr Zuschauer kommen, desto mehr Geld verdient der Verein"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Je",
      "sorgfältiger",
      "die Halle",
      "geputzt wird,",
      "umso",
      "seltener",
      "rutscht",
      "jemand",
      "aus"
     ],
     "ok": [
      "Je sorgfältiger die Halle geputzt wird, umso seltener rutscht jemand aus"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Je",
      "später",
      "der Bus",
      "abfährt,",
      "desto",
      "weniger",
      "Zeit",
      "haben",
      "wir",
      "zum Aufwärmen"
     ],
     "ok": [
      "Je später der Bus abfährt, desto weniger Zeit haben wir zum Aufwärmen"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "u5",
   "type": "type",
   "commas": true,
   "title": "Bilder beschreiben",
   "instr": "Schreib einen Satz mit je … desto oder je … umso. Benutze die Wörter.",
   "source": {
    "chapter": 81,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Jonas · laut Musik hören → die Nachbarn · wütend sein",
     "pre": "",
     "end": ".",
     "ok": [
      "Je lauter Jonas Musik hört, desto wütender sind die Nachbarn",
      "Je lauter Jonas Musik hört, umso wütender sind die Nachbarn"
     ]
    },
    {
     "q": "Amara · viel Gemüse essen → gesund sein",
     "pre": "",
     "end": ".",
     "ok": [
      "Je mehr Gemüse Amara isst, desto gesünder ist sie",
      "Je mehr Gemüse Amara isst, umso gesünder ist sie",
      "Je mehr Amara Gemüse isst, desto gesünder ist sie",
      "Je mehr Amara Gemüse isst, umso gesünder ist sie"
     ]
    },
    {
     "q": "Lena · schnell Fahrrad fahren → der Wind · stark sein",
     "pre": "",
     "end": ".",
     "ok": [
      "Je schneller Lena Fahrrad fährt, desto stärker ist der Wind",
      "Je schneller Lena Fahrrad fährt, umso stärker ist der Wind"
     ]
    },
    {
     "q": "das Baby · lange schlafen → die Eltern · entspannt sein",
     "pre": "",
     "end": ".",
     "ok": [
      "Je länger das Baby schläft, desto entspannter sind die Eltern",
      "Je länger das Baby schläft, umso entspannter sind die Eltern"
     ]
    },
    {
     "q": "es · heiß sein → das Eis · schnell schmelzen",
     "pre": "",
     "end": ".",
     "ok": [
      "Je heißer es ist, desto schneller schmilzt das Eis",
      "Je heißer es ist, umso schneller schmilzt das Eis"
     ]
    },
    {
     "q": "der Koffer · schwer sein → Tomasz · ihn schlecht tragen können",
     "pre": "",
     "end": ".",
     "ok": [
      "Je schwerer der Koffer ist, desto schlechter kann Tomasz ihn tragen",
      "Je schwerer der Koffer ist, umso schlechter kann Tomasz ihn tragen",
      "Je schwerer der Koffer ist, desto schlechter kann ihn Tomasz tragen",
      "Je schwerer der Koffer ist, umso schlechter kann ihn Tomasz tragen"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "commas": true,
   "title": "Stimmt das? Allgemeine Sätze",
   "instr": "Schreib Sätze mit je … desto/umso und man (oder dem Nomen aus der Aufgabe).",
   "source": {
    "chapter": 81,
    "exercise": "5a"
   },
   "items": [
    {
     "q": "viel reisen · tolerant sein",
     "pre": "",
     "end": ".",
     "ok": [
      "Je mehr man reist, desto toleranter ist man",
      "Je mehr man reist, umso toleranter ist man"
     ]
    },
    {
     "q": "früh aufstehen · viel schaffen",
     "pre": "",
     "end": ".",
     "ok": [
      "Je früher man aufsteht, desto mehr schafft man",
      "Je früher man aufsteht, umso mehr schafft man"
     ]
    },
    {
     "q": "ein Handy · teuer sein · lange halten",
     "pre": "",
     "end": ".",
     "ok": [
      "Je teurer ein Handy ist, desto länger hält es",
      "Je teurer ein Handy ist, umso länger hält es"
     ]
    },
    {
     "q": "viel lesen · gut schreiben",
     "pre": "",
     "end": ".",
     "ok": [
      "Je mehr man liest, desto besser schreibt man",
      "Je mehr man liest, umso besser schreibt man"
     ]
    },
    {
     "q": "wenig fernsehen · kreativ sein",
     "pre": "",
     "end": ".",
     "ok": [
      "Je weniger man fernsieht, desto kreativer ist man",
      "Je weniger man fernsieht, umso kreativer ist man"
     ]
    },
    {
     "q": "eine Stadt · groß sein · die Mieten · hoch sein",
     "pre": "",
     "end": ".",
     "ok": [
      "Je größer eine Stadt ist, desto höher sind die Mieten",
      "Je größer eine Stadt ist, umso höher sind die Mieten"
     ]
    },
    {
     "q": "alt werden · gelassen werden",
     "pre": "",
     "end": ".",
     "ok": [
      "Je älter man wird, desto gelassener wird man",
      "Je älter man wird, umso gelassener wird man"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "type",
   "commas": true,
   "title": "Ja und nein: eine Meinung",
   "instr": "Lies die Meinung. Schreib den wenn-Satz neu mit je … desto/umso.",
   "source": {
    "chapter": 81,
    "exercise": "5b"
   },
   "items": [
    {
     "q": "Ja und nein. Für neugierige Menschen stimmt es: Wenn sie mehr reisen, werden sie toleranter.",
     "pre": "Für neugierige Menschen gilt:",
     "end": ".",
     "ok": [
      "Je mehr sie reisen, desto toleranter werden sie",
      "Je mehr sie reisen, umso toleranter werden sie"
     ]
    },
    {
     "q": "Ja und nein. Bei Frühaufstehern stimmt es: Wenn sie früher aufstehen, schaffen sie mehr.",
     "pre": "Bei Frühaufstehern gilt:",
     "end": ".",
     "ok": [
      "Je früher sie aufstehen, desto mehr schaffen sie",
      "Je früher sie aufstehen, umso mehr schaffen sie"
     ]
    },
    {
     "q": "Nein, nicht immer. Nur bei guten Marken stimmt es: Wenn das Handy teurer ist, hält es länger.",
     "pre": "Bei guten Marken gilt:",
     "end": ".",
     "ok": [
      "Je teurer das Handy ist, desto länger hält es",
      "Je teurer das Handy ist, umso länger hält es"
     ]
    }
   ]
  },
  {
   "id": "u7",
   "type": "type",
   "commas": true,
   "title": "Was passt zusammen?",
   "instr": "Finde den passenden zweiten Teil im Kasten und schreib einen Satz mit je … desto/umso und man. Kasten: sicher sein · billig fliegen · wenig Stress haben · die anderen verstehen einen gut · leicht Arbeit finden · ungeduldig werden",
   "source": {
    "chapter": 81,
    "exercise": "6"
   },
   "items": [
    {
     "q": "viel üben + …",
     "pre": "",
     "end": ".",
     "ok": [
      "Je mehr man übt, desto sicherer ist man",
      "Je mehr man übt, umso sicherer ist man"
     ]
    },
    {
     "q": "früh buchen + …",
     "pre": "",
     "end": ".",
     "ok": [
      "Je früher man bucht, desto billiger fliegt man",
      "Je früher man bucht, umso billiger fliegt man"
     ]
    },
    {
     "q": "gut planen + …",
     "pre": "",
     "end": ".",
     "ok": [
      "Je besser man plant, desto weniger Stress hat man",
      "Je besser man plant, umso weniger Stress hat man"
     ]
    },
    {
     "q": "deutlich sprechen + …",
     "pre": "",
     "end": ".",
     "ok": [
      "Je deutlicher man spricht, desto besser verstehen einen die anderen",
      "Je deutlicher man spricht, umso besser verstehen einen die anderen",
      "Je deutlicher man spricht, desto besser verstehen die anderen einen",
      "Je deutlicher man spricht, umso besser verstehen die anderen einen"
     ]
    },
    {
     "q": "viele Sprachen sprechen + …",
     "pre": "",
     "end": ".",
     "ok": [
      "Je mehr Sprachen man spricht, desto leichter findet man Arbeit",
      "Je mehr Sprachen man spricht, umso leichter findet man Arbeit"
     ]
    },
    {
     "q": "lange warten + …",
     "pre": "",
     "end": ".",
     "ok": [
      "Je länger man wartet, desto ungeduldiger wird man",
      "Je länger man wartet, umso ungeduldiger wird man"
     ]
    }
   ]
  },
  {
   "id": "u8",
   "type": "type",
   "commas": true,
   "title": "Unterwegs: aus wenn wird je",
   "instr": "Forme jeden wenn-Satz in einen Satz mit je … desto oder je … umso um.",
   "source": {
    "chapter": 81,
    "exercise": "7"
   },
   "items": [
    {
     "q": "Wenn viele Autos unterwegs sind, kommt der Bus spät an.",
     "pre": "",
     "end": ".",
     "ok": [
      "Je mehr Autos unterwegs sind, desto später kommt der Bus an",
      "Je mehr Autos unterwegs sind, umso später kommt der Bus an"
     ]
    },
    {
     "q": "Wenn die Straße glatt ist, muss man langsam fahren.",
     "pre": "",
     "end": ".",
     "ok": [
      "Je glatter die Straße ist, desto langsamer muss man fahren",
      "Je glatter die Straße ist, umso langsamer muss man fahren"
     ]
    },
    {
     "q": "Wenn der Zug voll ist, ist die Fahrt anstrengend.",
     "pre": "",
     "end": ".",
     "ok": [
      "Je voller der Zug ist, desto anstrengender ist die Fahrt",
      "Je voller der Zug ist, umso anstrengender ist die Fahrt"
     ]
    },
    {
     "q": "Wenn ich früh losfahre, finde ich leicht einen Parkplatz.",
     "pre": "",
     "end": ".",
     "ok": [
      "Je früher ich losfahre, desto leichter finde ich einen Parkplatz",
      "Je früher ich losfahre, umso leichter finde ich einen Parkplatz"
     ]
    },
    {
     "q": "Wenn die Fahrkarte billig ist, fahren viele Leute mit dem Zug.",
     "pre": "",
     "end": ".",
     "ok": [
      "Je billiger die Fahrkarte ist, desto mehr Leute fahren mit dem Zug",
      "Je billiger die Fahrkarte ist, umso mehr Leute fahren mit dem Zug"
     ]
    },
    {
     "q": "Wenn wir lange gefahren sind, sind die Kinder unruhig.",
     "pre": "",
     "end": ".",
     "ok": [
      "Je länger wir gefahren sind, desto unruhiger sind die Kinder",
      "Je länger wir gefahren sind, umso unruhiger sind die Kinder"
     ]
    },
    {
     "q": "Wenn es stark schneit, gibt es viele Unfälle.",
     "pre": "",
     "end": ".",
     "ok": [
      "Je stärker es schneit, desto mehr Unfälle gibt es",
      "Je stärker es schneit, umso mehr Unfälle gibt es"
     ]
    },
    {
     "q": "Wenn der Fahrer gut gelaunt ist, ist die Fahrt angenehm.",
     "pre": "",
     "end": ".",
     "ok": [
      "Je besser der Fahrer gelaunt ist, desto angenehmer ist die Fahrt",
      "Je besser der Fahrer gelaunt ist, umso angenehmer ist die Fahrt",
      "Je besser gelaunt der Fahrer ist, desto angenehmer ist die Fahrt",
      "Je besser gelaunt der Fahrer ist, umso angenehmer ist die Fahrt"
     ]
    },
    {
     "q": "Wenn das Navi oft piept, wird mein Vater nervös.",
     "pre": "",
     "end": ".",
     "ok": [
      "Je öfter das Navi piept, desto nervöser wird mein Vater",
      "Je öfter das Navi piept, umso nervöser wird mein Vater"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Je mehr, desto …",
  "intro": "Sag einen Satz mit je … desto. Danach die Variante mit umso.",
  "altLabel": "Mit umso",
  "items": [
   {
    "cue": [
     [
      "x",
      "dumbbell",
      "oft trainieren"
     ],
     [
      "x",
      "zap",
      "stark werden"
     ]
    ],
    "say": "{e:Je} öfter ich {v:trainiere}, {e:desto} stärker {v:werde} ich.",
    "alt": "{e:Je} öfter ich {v:trainiere}, {e:umso} stärker {v:werde} ich."
   },
   {
    "cue": [
     [
      "x",
      "book-open",
      "viel lesen"
     ],
     [
      "x",
      "message-circle",
      "viele Wörter kennen"
     ]
    ],
    "say": "{e:Je} mehr ich {v:lese}, {e:desto} mehr Wörter {v:kenne} ich.",
    "alt": "{e:Je} mehr ich {v:lese}, {e:umso} mehr Wörter {v:kenne} ich."
   },
   {
    "cue": [
     [
      "x",
      "sun",
      "heiß sein"
     ],
     [
      "x",
      "glass-water",
      "viel trinken"
     ]
    ],
    "say": "{e:Je} heißer es {v:ist}, {e:desto} mehr {v:trinke} ich.",
    "alt": "{e:Je} heißer es {v:ist}, {e:umso} mehr {v:trinke} ich."
   },
   {
    "cue": [
     [
      "x",
      "clock",
      "spät sein"
     ],
     [
      "x",
      "bed",
      "müde werden"
     ]
    ],
    "say": "{e:Je} später es {v:ist}, {e:desto} müder {v:werde} ich.",
    "alt": "{e:Je} später es {v:ist}, {e:umso} müder {v:werde} ich."
   },
   {
    "cue": [
     [
      "x",
      "users",
      "viele Gäste kommen"
     ],
     [
      "x",
      "music",
      "die Party · laut sein"
     ]
    ],
    "say": "{e:Je} mehr Gäste {v:kommen}, {e:desto} lauter {v:ist} die Party.",
    "alt": "{e:Je} mehr Gäste {v:kommen}, {e:umso} lauter {v:ist} die Party."
   },
   {
    "cue": [
     [
      "x",
      "map",
      "weit wandern"
     ],
     [
      "x",
      "utensils",
      "hungrig sein"
     ]
    ],
    "say": "{e:Je} weiter wir {v:wandern}, {e:desto} hungriger {v:sind} wir.",
    "alt": "{e:Je} weiter wir {v:wandern}, {e:umso} hungriger {v:sind} wir."
   },
   {
    "cue": [
     [
      "x",
      "headphones",
      "oft Podcasts hören"
     ],
     [
      "x",
      "ear",
      "gut verstehen"
     ]
    ],
    "say": "{e:Je} öfter ich Podcasts {v:höre}, {e:desto} besser {v:verstehe} ich.",
    "alt": "{e:Je} öfter ich Podcasts {v:höre}, {e:umso} besser {v:verstehe} ich."
   },
   {
    "cue": [
     [
      "x",
      "umbrella",
      "stark regnen"
     ],
     [
      "x",
      "home",
      "gern zu Hause bleiben"
     ]
    ],
    "say": "{e:Je} stärker es {v:regnet}, {e:desto} lieber {v:bleibe} ich zu Hause.",
    "alt": "{e:Je} stärker es {v:regnet}, {e:umso} lieber {v:bleibe} ich zu Hause."
   }
  ]
 },
 "source": {
  "chapter": 81,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => {
    let st = ''; for (let i = 0; i < 5; i++) st += `<rect x="${80 + i * 72}" y="${300 - (i + 1) * 40}" width="72" height="${(i + 1) * 40}" fill="var(--${['der', 'akk', 'nom', 'dat', 'die'][i]})" opacity=".85"/>`;
    return K.svg(K.sky(false) + st + K.person({ x: 368, y: 140, s: .7, shirt: 'var(--das)', skin: 1, hair: 'curly', armL: 'up', armR: 'up', face: 'open' }) +
      K.arrow('M90 240Q260 200 420 70', 'var(--ok)') + K.tag(150, 60, 'je mehr …', 'der') + K.tag(424, 40, '… desto besser!', 'die'),
      'Eine Treppe aus Blöcken, die immer höher wird. Oben jubelt ein Mann: je mehr, desto besser.');
  } }));
