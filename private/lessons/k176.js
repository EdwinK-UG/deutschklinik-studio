/* Kapitel 87 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 176,
 "level": "B2",
 "group": "Schreiben und Sprechen",
 "title": "Wo ein Komma steht und wo nicht",
 "kicker": "Der Lehrer, sagt der Schüler, ist faul.",
 "intro": "Kommas zeigen, wo ein Satz endet und der nächste beginnt, und sie grenzen Aufzählungen und Einschübe ab. Ein falsches Komma kann den Sinn verändern. Du lernst die wichtigsten Regeln und setzt Kommas in Sätzen und Texten.",
 "hero": "Wer gern Rad fährt, kennt das: Nach drei Tagen im Sattel tun die Beine weh.",
 "scene": {
  "kind": "comma",
  "bubble": "Der Lehrer*,* sagt der Schüler*,* ist faul.",
  "label": "Zwei Kommas – und plötzlich ist jemand anderes faul.",
  "alt": "Zwei Varianten eines Satzes: Der Lehrer sagt, der Schüler ist faul. Der Lehrer, sagt der Schüler, ist faul."
 },
 "understand": [
  {
   "type": "note",
   "title": "Ein Komma verändert den Sinn",
   "text": "„Der Lehrer sagt, der Schüler ist faul.“ – Hier ist der Schüler faul. „Der Lehrer, sagt der Schüler, ist faul.“ – Hier ist der Lehrer faul. Kommas trennen {e:Sätze} voneinander und {e:Satzteile} voneinander. Wer sie richtig setzt, macht den Text eindeutig.",
   "scene": {
    "kind": "comma",
    "bubble": "Der Lehrer sagt*,* der Schüler ist faul.",
    "label": "Wer ist hier faul?",
    "alt": "Ein Lehrer und ein Schüler, darüber ein großes Komma."
   }
  },
  {
   "type": "grid",
   "title": "Kommas zwischen Sätzen",
   "head": [
    "Regel",
    "Beispiel"
   ],
   "rows": [
    [
     "Hauptsatz und Nebensatz: Komma an der Grenze",
     "Ich fahre gern Rad{e:,} weil ich dabei abschalten kann. / {e:Wenn} es regnet{e:,} nehme ich den Bus."
    ],
    [
     "Eingeschobener Nebensatz: Komma davor und danach",
     "Am Samstag fahre ich{e:,} wenn es nicht regnet{e:,} an den See."
    ],
    [
     "Relativsätze sind Nebensätze",
     "Der Radweg{e:,} den ich meistens nehme{e:,} führt am Fluss entlang."
    ],
    [
     "Infinitiv mit zu: Komma Pflicht nach um, ohne, (an)statt, außer, als, bei einem Hinweiswort (darauf, es …) und wenn er von einem Nomen abhängt; sonst freigestellt – setz es am besten immer",
     "Ich spare{e:,} um mir ein E-Bike zu kaufen. / Ich freue mich darauf{e:,} im Herbst die Alpen zu überqueren. / Ich habe vor{e:(,)} im Herbst loszufahren."
    ],
    [
     "Kein Komma zwischen zwei Nebensätzen, die mit und / oder verbunden sind",
     "Ich hoffe{e:,} dass die Sonne scheint und dass der Wind nicht zu stark ist."
    ],
    [
     "Hauptsatz + Hauptsatz ohne Konnektor oder mit verbindendem Adverb: Komma (oder Punkt)",
     "Ich fahre{e:,} meine Schwester läuft. / Sie trainiert für einen Marathon{e:,} deshalb läuft sie jeden Morgen."
    ],
    [
     "Vor aber, sondern, jedoch, doch, denn steht immer ein Komma – auch bei verkürzten Sätzen",
     "Ich würde gern mitlaufen{e:,} aber nicht so früh. / Wir fahren nicht mit dem Zug{e:,} sondern mit dem Rad."
    ],
    [
     "Hauptsätze mit und / oder: Komma möglich",
     "Wir fahren am Fluss entlang{e:(,)} und abends zelten wir am Ufer."
    ]
   ],
   "scene": {
    "kind": "comma",
    "bubble": "Ich fahre*,* meine Schwester läuft.",
    "label": "Satzgrenzen markieren",
    "alt": "Zwei Hauptsätze, getrennt durch ein Komma."
   }
  },
  {
   "type": "grid",
   "title": "Kommas zwischen Satzteilen",
   "head": [
    "Regel",
    "Beispiel"
   ],
   "rows": [
    [
     "Aufzählung: Komma zwischen den Teilen, aber nicht vor und, oder, sowie",
     "Ich packe Zelt{e:,} Schlafsack{e:,} Kocher und eine Lampe ein. / Nimmst du Tee{e:,} Kakao oder Wasser mit?"
    ],
    [
     "Apposition (Beisatz): zwischen zwei Kommas, am Satzende nur davor",
     "Unser Guide{e:,} eine erfahrene Radfahrerin{e:,} kennt jede Abkürzung."
    ],
    [
     "Nach Position 1 kein Komma – außer, auf Position 1 steht ein Nebensatz",
     "Nach drei Tagen im Sattel taten mir die Beine weh. / Als wir ankamen{e:,} taten mir die Beine weh."
    ]
   ]
  },
  {
   "type": "merk",
   "text": "Komma an jeder {v:Satzgrenze}, vor {v:aber, sondern, denn, doch, jedoch} immer, in {v:Aufzählungen} (nicht vor und / oder), um {v:Appositionen} herum. {v:Kein} Komma nach Position 1 und zwischen Nebensätzen mit und / oder."
  }
 ],
 "examples": [
  "Kato fragt{e:,} ob wir am Sonntag Zeit haben.",
  "Die Wohnung{e:,} die Amara besichtigt hat{e:,} liegt im vierten Stock.",
  "Wir brauchen Mehl{e:,} Eier{e:,} Zucker und etwas Salz.",
  "Frau Weber{e:,} unsere Klassenlehrerin{e:,} geht im Sommer in Rente.",
  "Ich wollte anrufen{e:,} aber mein Akku war leer.",
  "Am Ende des langen Abends waren alle zufrieden."
 ],
 "exercises": [
  {
   "id": "ga87-u1",
   "type": "type",
   "title": "Das Stadtfest: Kommas bei Nebensätzen",
   "commas": true,
   "instr": "Schreib den Satz mit allen Kommas ab, die zu den Nebensätzen und Infinitivsätzen gehören.",
   "source": {
    "chapter": 87,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Weil das Stadtfest jedes Jahr Tausende anzieht sind die Hotels früh ausgebucht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Weil das Stadtfest jedes Jahr Tausende anzieht, sind die Hotels früh ausgebucht"
     ]
    },
    {
     "q": "Man sollte früh buchen um ein Zimmer in der Altstadt zu bekommen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Man sollte früh buchen, um ein Zimmer in der Altstadt zu bekommen"
     ]
    },
    {
     "q": "Wer beim Umzug mitlaufen will der muss sich bis Mai anmelden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wer beim Umzug mitlaufen will, der muss sich bis Mai anmelden"
     ]
    },
    {
     "q": "Nachdem die Bürgermeisterin das Fest eröffnet hat und die Blaskapelle gespielt hat beginnt der Umzug.",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem die Bürgermeisterin das Fest eröffnet hat und die Blaskapelle gespielt hat, beginnt der Umzug"
     ]
    },
    {
     "q": "Das Feuerwerk das um Mitternacht beginnt ist bis in die Nachbardörfer zu sehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Feuerwerk, das um Mitternacht beginnt, ist bis in die Nachbardörfer zu sehen"
     ]
    },
    {
     "q": "Viele Gäste bleiben bis zum Morgen weil die Stimmung so gut ist.",
     "pre": "",
     "end": ".",
     "ok": [
      "Viele Gäste bleiben bis zum Morgen, weil die Stimmung so gut ist"
     ]
    }
   ]
  },
  {
   "id": "ga87-u2",
   "type": "type",
   "title": "Nach dem Fest: Aufzählungen",
   "commas": true,
   "instr": "Bilde aus den Teilen einen Satz. Der Teil mit und / oder kommt ans Ende der Aufzählung. Setze die Kommas.",
   "source": {
    "chapter": 87,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Die Gäste / kamen / mit der Straßenbahn / und einige mit dem Taxi / zu Fuß",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Gäste kamen zu Fuß, mit der Straßenbahn und einige mit dem Taxi",
      "Die Gäste kamen mit der Straßenbahn, zu Fuß und einige mit dem Taxi"
     ]
    },
    {
     "q": "Wir wollten / oder Karten spielen / quatschen / grillen / Musik hören",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir wollten grillen, quatschen, Musik hören oder Karten spielen",
      "Wir wollten grillen, Musik hören, quatschen oder Karten spielen",
      "Wir wollten quatschen, grillen, Musik hören oder Karten spielen",
      "Wir wollten quatschen, Musik hören, grillen oder Karten spielen",
      "Wir wollten Musik hören, grillen, quatschen oder Karten spielen",
      "Wir wollten Musik hören, quatschen, grillen oder Karten spielen"
     ]
    },
    {
     "q": "Es gab / Hummus / Falafel / und als Nachspeise Baklava / einen Linsensalat",
     "pre": "",
     "end": ".",
     "ok": [
      "Es gab Hummus, Falafel, einen Linsensalat und als Nachspeise Baklava",
      "Es gab Hummus, einen Linsensalat, Falafel und als Nachspeise Baklava",
      "Es gab Falafel, Hummus, einen Linsensalat und als Nachspeise Baklava",
      "Es gab Falafel, einen Linsensalat, Hummus und als Nachspeise Baklava",
      "Es gab einen Linsensalat, Hummus, Falafel und als Nachspeise Baklava",
      "Es gab einen Linsensalat, Falafel, Hummus und als Nachspeise Baklava"
     ]
    },
    {
     "q": "Nach dem Essen / tanzten viele noch / und gingen erst um drei nach Hause / sangen Karaoke",
     "pre": "",
     "end": ".",
     "ok": [
      "Nach dem Essen tanzten viele noch, sangen Karaoke und gingen erst um drei nach Hause"
     ]
    },
    {
     "q": "Am nächsten Morgen / waren alle müde / zufrieden / und ein bisschen heiser",
     "pre": "",
     "end": ".",
     "ok": [
      "Am nächsten Morgen waren alle müde, zufrieden und ein bisschen heiser"
     ]
    }
   ]
  },
  {
   "id": "ga87-u3",
   "type": "type",
   "title": "Die Nachbarschaft: Appositionen",
   "commas": true,
   "instr": "Füge den Ausdruck in Klammern als Apposition direkt hinter das passende Nomen ein und setze die Kommas.",
   "source": {
    "chapter": 87,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Unsere Nachbarin gibt Gitarrenunterricht. (eine pensionierte Musiklehrerin)",
     "pre": "",
     "end": ".",
     "ok": [
      "Unsere Nachbarin, eine pensionierte Musiklehrerin, gibt Gitarrenunterricht"
     ]
    },
    {
     "q": "Ihre Zwillinge spielen im Hof Fußball. (neun Jahre alt)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihre Zwillinge, neun Jahre alt, spielen im Hof Fußball"
     ]
    },
    {
     "q": "Herr Okafor repariert für alle die Fahrräder. (ein gelernter Mechaniker)",
     "pre": "",
     "end": ".",
     "ok": [
      "Herr Okafor, ein gelernter Mechaniker, repariert für alle die Fahrräder"
     ]
    },
    {
     "q": "Wir treffen uns oft im Café Linde. (das kleine Lokal an der Ecke – im passenden Kasus)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir treffen uns oft im Café Linde, dem kleinen Lokal an der Ecke"
     ]
    },
    {
     "q": "Am Samstag feiern wir ein Hoffest. (dem 14. Juni)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Samstag, dem 14. Juni, feiern wir ein Hoffest",
      "Am Samstag, dem 14. Juni feiern wir ein Hoffest",
      "Am Samstag, den 14. Juni, feiern wir ein Hoffest",
      "Am Samstag, den 14. Juni feiern wir ein Hoffest"
     ]
    },
    {
     "q": "Die Hausverwaltung hat das Fest erlaubt. (eine eher strenge Firma)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Hausverwaltung, eine eher strenge Firma, hat das Fest erlaubt"
     ]
    }
   ]
  },
  {
   "id": "ga87-u4",
   "type": "type",
   "title": "Ein Wochenende am Bodensee",
   "commas": true,
   "instr": "Schreib jeden Satz des Reiseberichts mit allen nötigen Kommas ab. Achtung: Nicht jeder Satz braucht ein Komma.",
   "source": {
    "chapter": 87,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Konstanz die größte Stadt am Bodensee liegt direkt an der Grenze zur Schweiz.",
     "pre": "",
     "end": ".",
     "ok": [
      "Konstanz, die größte Stadt am Bodensee, liegt direkt an der Grenze zur Schweiz"
     ]
    },
    {
     "q": "Im Sommer kommen viele Gäste die am Ufer baden oder Rad fahren wollen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Sommer kommen viele Gäste, die am Ufer baden oder Rad fahren wollen"
     ]
    },
    {
     "q": "Die Fähren sind bequem aber an Wochenenden oft sehr voll.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Fähren sind bequem, aber an Wochenenden oft sehr voll"
     ]
    },
    {
     "q": "Wenn man früh aufsteht sieht man die Alpen im Morgenlicht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn man früh aufsteht, sieht man die Alpen im Morgenlicht"
     ]
    },
    {
     "q": "Auf der Insel Mainau gibt es Rosen Orchideen Palmen und ein Schmetterlingshaus.",
     "pre": "",
     "end": ".",
     "ok": [
      "Auf der Insel Mainau gibt es Rosen, Orchideen, Palmen und ein Schmetterlingshaus"
     ]
    },
    {
     "q": "Nach einem langen Spaziergang am Hafen hatten wir großen Hunger.",
     "pre": "",
     "end": ".",
     "ok": [
      "Nach einem langen Spaziergang am Hafen hatten wir großen Hunger"
     ]
    },
    {
     "q": "Wir aßen Felchen eine Fischart aus dem See und tranken dazu Wein aus Meersburg.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir aßen Felchen, eine Fischart aus dem See, und tranken dazu Wein aus Meersburg"
     ]
    },
    {
     "q": "Man kann den See nicht nur mit dem Schiff erkunden sondern auch mit dem Rad umrunden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Man kann den See nicht nur mit dem Schiff erkunden, sondern auch mit dem Rad umrunden"
     ]
    },
    {
     "q": "Abends ist die Altstadt voller Menschen die in den Gassen etwas trinken.",
     "pre": "",
     "end": ".",
     "ok": [
      "Abends ist die Altstadt voller Menschen, die in den Gassen etwas trinken"
     ]
    },
    {
     "q": "Während die Sonne über dem Wasser unterging saßen wir am Steg und schauten zu.",
     "pre": "",
     "end": ".",
     "ok": [
      "Während die Sonne über dem Wasser unterging, saßen wir am Steg und schauten zu"
     ]
    }
   ]
  },
  {
   "id": "ga87-u5",
   "type": "type",
   "title": "Ein Podcast über Forschung: Kommafehler",
   "commas": true,
   "instr": "Jeder Satz enthält genau einen Kommafehler: ein falsches oder ein fehlendes Komma. Schreib den Satz korrekt.",
   "source": {
    "chapter": 87,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Die Moderatorin die den Podcast seit 2020 macht, hat schon zwei Preise gewonnen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Moderatorin, die den Podcast seit 2020 macht, hat schon zwei Preise gewonnen"
     ]
    },
    {
     "q": "Ihr Interesse an Physik, ist etwas, das sie schon als Kind hatte.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihr Interesse an Physik ist etwas, das sie schon als Kind hatte"
     ]
    },
    {
     "q": "Biologen, Chemikerinnen, und Astronomen kommen als Gäste in die Sendung.",
     "pre": "",
     "end": ".",
     "ok": [
      "Biologen, Chemikerinnen und Astronomen kommen als Gäste in die Sendung"
     ]
    },
    {
     "q": "Die Hörer wollen wissen wie Forschung wirklich funktioniert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Hörer wollen wissen, wie Forschung wirklich funktioniert"
     ]
    },
    {
     "q": "Viele fragen sich, warum Experimente scheitern, und wie man daraus lernt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Viele fragen sich, warum Experimente scheitern und wie man daraus lernt"
     ]
    },
    {
     "q": "Nach der ersten Staffel, wurde der Podcast plötzlich bekannt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Nach der ersten Staffel wurde der Podcast plötzlich bekannt"
     ]
    },
    {
     "q": "Die Folgen die zuerst kaum jemand hörte, haben jetzt Millionen Abrufe.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Folgen, die zuerst kaum jemand hörte, haben jetzt Millionen Abrufe"
     ]
    },
    {
     "q": "Sie spricht nicht nur Deutsch sondern auch Swahili und Englisch.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie spricht nicht nur Deutsch, sondern auch Swahili und Englisch"
     ]
    },
    {
     "q": "Sie hat beschlossen, ab Herbst auch Videos zu drehen, und Live-Shows zu machen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie hat beschlossen, ab Herbst auch Videos zu drehen und Live-Shows zu machen",
      "Sie hat beschlossen ab Herbst auch Videos zu drehen und Live-Shows zu machen"
     ]
    },
    {
     "q": "Ihr Kollege ein früherer Astronaut, erzählt in jeder Folge eine Anekdote.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihr Kollege, ein früherer Astronaut, erzählt in jeder Folge eine Anekdote"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Mit Pause sprechen",
  "intro": "Verbinde die Aussagen. Mach an der Kommastelle eine kurze Pause.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "es regnet"
     ],
     [
      "x",
      "bus",
      "ich nehme den Bus"
     ],
     [
      "e",
      "",
      "wenn"
     ]
    ],
    "say": "Wenn es regnet, {v:nehme} ich den Bus."
   },
   {
    "cue": [
     [
      "x",
      "user",
      "meine Tante"
     ],
     [
      "e",
      "",
      "eine Ärztin"
     ],
     [
      "x",
      "plane",
      "sie arbeitet in Daressalam"
     ]
    ],
    "say": "Meine Tante, eine Ärztin, {v:arbeitet} in Daressalam."
   },
   {
    "cue": [
     [
      "x",
      "shopping-basket",
      "Brot · Käse · Tomaten"
     ],
     [
      "e",
      "",
      "und Oliven"
     ]
    ],
    "say": "Ich kaufe Brot, Käse, Tomaten und Oliven."
   },
   {
    "cue": [
     [
      "x",
      "car",
      "wir fahren nicht mit dem Auto"
     ],
     [
      "e",
      "",
      "sondern"
     ],
     [
      "x",
      "train-front",
      "mit dem Zug"
     ]
    ],
    "say": "Wir fahren nicht mit dem Auto, {e:sondern} mit dem Zug."
   },
   {
    "cue": [
     [
      "x",
      "book",
      "das Buch"
     ],
     [
      "e",
      "",
      "du hast es mir geliehen"
     ],
     [
      "x",
      "smile",
      "es ist spannend"
     ]
    ],
    "say": "Das Buch, das du mir geliehen {t:hast}, {v:ist} spannend."
   },
   {
    "cue": [
     [
      "x",
      "coffee",
      "ich gehe ins Café"
     ],
     [
      "e",
      "",
      "um … zu"
     ],
     [
      "x",
      "laptop",
      "ich arbeite dort"
     ]
    ],
    "say": "Ich gehe ins Café, {e:um} dort {e:zu} arbeiten."
   }
  ]
 },
 "source": {
  "chapter": 87,
  "partners": []
 },
 "exercisePaging": true
});
