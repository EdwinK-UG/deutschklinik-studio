/* Kapitel 74 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 74,
 "level": "B1",
 "group": "Nebensätze und Infinitive",
 "title": "Infinitiv ohne zu: Modalverben, lassen, gehen, sehen, hören, bleiben",
 "kicker": "Wir gehen heute Abend tanzen.",
 "intro": "In den meisten Fällen braucht ein zweiter Infinitiv zu. Aber nach den <b>Modalverben</b> und nach <b>lassen, gehen, sehen, hören</b> und <b>bleiben</b> steht der Infinitiv <b>ohne zu</b>: Ich {v:höre} das Baby {t:weinen}. Nach <b>lernen</b> geht beides.",
 "hero": "Ich {v:höre} die Vögel {t:singen}.",
 "lemmas": {
  "höre": "hören",
  "singen": "singen",
  "sehe": "sehen",
  "lasse": "lassen",
  "bleibt": "bleiben",
  "gehen": "gehen"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Nach diesen Verben: kein zu",
   "min": "13rem",
   "items": [
    {
     "t": "Modalverben",
     "k": "ac",
     "icon": "key-round",
     "ws": [
      "können",
      "müssen",
      "dürfen",
      "sollen",
      "wollen",
      "möchten"
     ],
     "ex": "Ich {v:möchte} heute früh {t:schlafen}. · Hier {v:darf} man nicht {t:parken}."
    },
    {
     "t": "lassen",
     "k": "n",
     "icon": "hand",
     "p": "1. erlauben: Lass mich bitte {t:ausschlafen}! 2. nicht mitnehmen, nicht bewegen:",
     "ex": "Ich {v:lasse} den Schirm zu Hause {t:liegen}."
    },
    {
     "t": "gehen",
     "k": "ok",
     "icon": "footprints",
     "p": "Man geht irgendwohin, um etwas zu tun.",
     "ex": "Wir {v:gehen} am Samstag {t:schwimmen}. · Gehst du mit {t:einkaufen}?"
    },
    {
     "t": "sehen, hören",
     "k": "d",
     "icon": "eye",
     "p": "Man nimmt eine Handlung wahr. Die Person ist Akkusativ.",
     "ex": "Ich {v:sehe} {a:den Bus} {t:kommen}. · {v:Hörst} du {a:das Baby} {t:weinen}?"
    },
    {
     "t": "bleiben",
     "k": "b",
     "icon": "armchair",
     "p": "Oft mit sitzen, stehen, liegen.",
     "ex": "{v:Bleib} bitte {t:sitzen}! · Das Auto {v:bleibt} {t:stehen}."
    },
    {
     "t": "lernen: beides geht",
     "k": "f",
     "icon": "graduation-cap",
     "p": "Nach lernen ist zu möglich, aber nicht nötig.",
     "ex": "Lukas {v:lernt} {t:schwimmen}. = Lukas lernt, {t:zu schwimmen}."
    }
   ],
   "foot": "Alle anderen Verben und Ausdrücke brauchen meistens zu (Kapitel 73). Auch nach werden (Futur) steht kein zu: Ich {v:werde} dich {t:anrufen}."
  },
  {
   "type": "slots",
   "title": "So ist der Satz gebaut",
   "rows": [
    [
     [
      "Ich",
      "n",
      "Subjekt"
     ],
     [
      "sehe",
      "v",
      "sehen"
     ],
     [
      "die Kinder",
      "a",
      "Akkusativ"
     ],
     [
      "im Hof",
      "x",
      ""
     ],
     [
      "spielen",
      "vt",
      "Infinitiv am Ende"
     ]
    ],
    [
     [
      "Wir",
      "n",
      "Subjekt"
     ],
     [
      "gehen",
      "v",
      "gehen"
     ],
     [
      "heute Abend",
      "x",
      ""
     ],
     [
      "tanzen",
      "vt",
      "Infinitiv am Ende"
     ]
    ],
    [
     [
      "Sie",
      "n",
      "Subjekt"
     ],
     [
      "lässt",
      "v",
      "lassen"
     ],
     [
      "ihren Sohn",
      "a",
      "Akkusativ"
     ],
     [
      "lange",
      "x",
      ""
     ],
     [
      "fernsehen",
      "vt",
      "Infinitiv am Ende"
     ]
    ]
   ],
   "note": "Das Verb in Position 2 wird konjugiert, der zweite Infinitiv steht am Ende – ohne zu und ohne Komma. Nach sehen, hören und lassen steht die Person oder Sache, die etwas tut, im Akkusativ."
  },
  {
   "type": "grid",
   "title": "Gleiche Idee – mit oder ohne zu",
   "head": [
    "",
    "ohne zu",
    "mit zu"
   ],
   "rows": [
    [
     "nicht dürfen / verboten",
     "Man darf hier nicht {t:rauchen}.",
     "Es ist verboten, hier {t:zu rauchen}."
    ],
    [
     "wollen / Lust haben",
     "Ich will heute {t:kochen}.",
     "Ich habe Lust, heute {t:zu kochen}."
    ],
    [
     "lassen / erlauben",
     "Sie lässt ihren Sohn {t:fernsehen}.",
     "Sie erlaubt ihrem Sohn, {t:fernzusehen}."
    ],
    [
     "gehen / vorhaben",
     "Wir gehen {t:schwimmen}.",
     "Wir haben vor, schwimmen {t:zu gehen}."
    ],
    [
     "hören / lieben",
     "Ich höre sie {t:singen}.",
     "Ich liebe es, sie singen {t:zu hören}."
    ]
   ],
   "foot": "Steht gehen, hören oder lassen selbst in einer Gruppe mit zu, kommt zu vor dieses letzte Verb: schwimmen <b>zu</b> gehen, singen <b>zu</b> hören."
  },
  {
   "type": "note",
   "title": "Perfekt mit lassen, sehen, hören",
   "text": "Mit einem zweiten Infinitiv steht bei lassen im Perfekt meist der Infinitiv statt des Partizips: Ich habe den Schirm im Bus liegen {e:lassen}. (liegen gelassen ist auch korrekt.) Bei sehen und hören gehen beide Formen: Ich habe ihn kommen {e:sehen} / kommen {e:gesehen}."
  },
  {
   "type": "note",
   "title": "Komma",
   "text": "Vor einem Infinitiv ohne zu steht nie ein Komma: Ich möchte heute {t:schlafen}. Vor dem Infinitiv mit zu steht meistens eines: Es ist schön, lange {t:zu schlafen}."
  },
  {
   "type": "merk",
   "text": "Kein zu nach können, müssen & Co. · lassen · gehen · bleiben · sehen · hören. Nach lernen: mit oder ohne zu."
  }
 ],
 "examples": [
  "Ich {v:sehe} die Kinder im Garten {t:spielen}.",
  "{v:Hörst} du den Hund {t:bellen}?",
  "Er {v:lässt} mich nie {t:ausreden}.",
  "Wir {v:gehen} heute Abend {t:essen}.",
  "{v:Bleiben} Sie bitte {t:sitzen}.",
  "Meine Tochter {v:lernt} gerade {t:lesen}.",
  "Ich habe mein Handy zu Hause {t:liegen lassen}."
 ],
 "exercises": [
  {
   "id": "u4",
   "type": "fill",
   "title": "Was machen die Leute?",
   "instr": "Ergänze die zwei Verben. Benutze: wandern gehen · landen sehen · bellen hören · sitzen bleiben · stehen lassen · einkaufen gehen · tanzen gehen · schwimmen lernen · stehen bleiben.",
   "source": {
    "chapter": 74,
    "exercise": "1"
   },
   "items": [
    "(mit Rucksack in den Bergen) Herr Weber [[geht]] [[wandern]].",
    "(am Flughafen, alle schauen nach oben) Die Kinder [[sehen]] das Flugzeug [[landen]].",
    "(im Garten, hinter dem Zaun ist es laut) Frau Diallo [[hört]] den Hund [[bellen]].",
    "(alle steigen aus, nur er nicht) Jonas [[bleibt]] im Zug [[sitzen]].",
    "(sie nimmt heute das Fahrrad) Wanjiru [[lässt]] das Auto in der Garage [[stehen]].",
    "(mit Einkaufstaschen im Supermarkt) Die Freundinnen [[gehen]] [[einkaufen]].",
    "(Musik, Disco, Samstagabend) Das Paar [[geht]] [[tanzen]].",
    "(im Pool mit der Trainerin) Das Mädchen [[lernt]] [[schwimmen]].",
    "(der Bus kommt nicht) Die Leute [[bleiben]] an der Haltestelle [[stehen]]."
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "zu oder nicht?",
   "instr": "Braucht der Infinitiv zu? Wähle zu oder – (kein zu).",
   "source": {
    "chapter": 74,
    "exercise": "2"
   },
   "items": [
    "Im Museum ist es verboten, Fotos ((zu|–)) machen. – Im Museum darf man keine Fotos ((–|zu)) machen.",
    "Ich will heute nicht ((–|zu)) arbeiten. – Ich habe keine Lust, heute ((zu|–)) arbeiten.",
    "Die Mutter erlaubt ihrem Sohn, mit dem Auto ((zu|–)) fahren. – Die Mutter lässt ihren Sohn mit dem Auto ((–|zu)) fahren.",
    "Wir gehen am Samstag ((–|zu)) wandern. – Wir planen, am Samstag wandern ((zu|–)) gehen.",
    "Es ist schön, die Kinder wieder ((zu|–)) sehen. – Ich sehe die Kinder im Hof ((–|zu)) spielen.",
    "Ich höre die Vögel ((–|zu)) singen. – Ich liebe es, die Vögel singen ((zu|–)) hören.",
    "Mein Opa bleibt nach dem Essen gern ((–|zu)) sitzen. – Mein Opa hat keine Lust, nach dem Essen spazieren ((zu|–)) gehen."
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Das Verb liegen",
   "instr": "Ergänze liegen oder zu liegen.",
   "source": {
    "chapter": 74,
    "exercise": "3"
   },
   "items": [
    "Du bist krank. Bleib heute im Bett [[liegen]]!",
    "Ich lasse die Zeitung für dich auf dem Tisch [[liegen]].",
    "Im Urlaub ist es viel schöner, in der Sonne [[zu liegen]], als im Büro zu sitzen.",
    "Der Arzt hat mir empfohlen, nach der Operation viel [[zu liegen]].",
    "Musst du noch [[liegen]], oder darfst du schon aufstehen?",
    "Mit meinem Rücken kann ich nicht lange [[liegen]].",
    "Im Zelt ist kein Platz mehr. Ich habe keine Möglichkeit, bequem [[zu liegen]].",
    "Jeden Morgen sehe ich den alten Hund auf der Wiese [[liegen]].",
    "Ich freue mich darauf, im Urlaub am Pool [[zu liegen]].",
    "Hast du Lust, mit mir in der Hängematte [[zu liegen]]?"
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "type",
   "title": "Sag es mit zwei Verben",
   "instr": "Schreib den Satz anders. Benutze die zwei Verben in Klammern und alle Informationen aus dem Satz.",
   "source": {
    "chapter": 74,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Kato kommt spät nach Hause. Ich höre das. (hören + kommen)",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "höre Kato spät nach Hause kommen"
     ]
    },
    {
     "q": "Heute fahre ich nicht mit dem Auto. (lassen + stehen)",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "lasse das Auto heute stehen",
      "lasse heute das Auto stehen"
     ]
    },
    {
     "q": "Wir schwimmen heute im See. (gehen + schwimmen)",
     "pre": "Wir",
     "end": ".",
     "ok": [
      "gehen heute im See schwimmen"
     ]
    },
    {
     "q": "Kinder spielen im Park Fußball. Ich sehe das. (sehen + spielen)",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "sehe Kinder im Park Fußball spielen",
      "sehe im Park Kinder Fußball spielen",
      "sehe die Kinder im Park Fußball spielen"
     ]
    },
    {
     "q": "Lena geht heute Abend in die Disco. (gehen + tanzen)",
     "pre": "Lena",
     "end": ".",
     "ok": [
      "geht heute Abend tanzen",
      "geht heute Abend in die Disco tanzen"
     ]
    },
    {
     "q": "Ich habe meinen Schirm im Bus vergessen. (lassen + liegen)",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "habe meinen Schirm im Bus liegen lassen",
      "habe meinen Schirm im Bus liegen gelassen",
      "habe meinen Schirm im Bus liegenlassen",
      "habe meinen Schirm im Bus liegengelassen"
     ]
    },
    {
     "q": "Mein Sohn spielt Gitarre. Ich höre das. (hören + spielen)",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "höre meinen Sohn Gitarre spielen"
     ]
    },
    {
     "q": "Ich stehe im Zug nicht auf, ich sitze weiter. (bleiben + sitzen)",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "bleibe im Zug sitzen"
     ]
    },
    {
     "q": "Da drüben läuft meine Nachbarin. Ich sehe sie. (sehen + laufen)",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "sehe meine Nachbarin da drüben laufen",
      "sehe da drüben meine Nachbarin laufen"
     ]
    },
    {
     "q": "Mein Bruder darf mein Auto fahren. Ich erlaube es. (lassen + fahren)",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "lasse meinen Bruder mein Auto fahren"
     ]
    }
   ]
  },
  {
   "id": "u5",
   "type": "type",
   "commas": true,
   "title": "Mit oder ohne zu – und das Komma",
   "instr": "Ergänze den Satz mit oder ohne zu. Beim Infinitiv mit zu schreibst du zuerst das Komma: , viel Obst zu essen.",
   "source": {
    "chapter": 74,
    "exercise": "5"
   },
   "items": [
    {
     "q": "(joggen gehen)",
     "pre": "Ich will morgen früh",
     "end": ".",
     "ok": [
      "joggen gehen"
     ]
    },
    {
     "q": "(viel Obst essen)",
     "pre": "Es ist gesund",
     "end": ".",
     "ok": [
      ", viel Obst zu essen"
     ]
    },
    {
     "q": "(mein Zimmer aufräumen)",
     "pre": "Ich versuche gerade",
     "end": ".",
     "ok": [
      ", mein Zimmer aufzuräumen"
     ]
    },
    {
     "q": "(den Rasen mähen)",
     "pre": "Wir haben heute keine Zeit",
     "end": ".",
     "ok": [
      ", den Rasen zu mähen"
     ]
    },
    {
     "q": "(kommen)",
     "pre": "Ich höre den Zug",
     "end": ".",
     "ok": [
      "kommen"
     ]
    },
    {
     "q": "(immer bis Mittag im Bett liegen)",
     "pre": "Mein Sohn bleibt",
     "end": ".",
     "ok": [
      "immer bis Mittag im Bett liegen"
     ]
    },
    {
     "q": "(nicht so laut Musik hören)",
     "pre": "Du sollst",
     "end": ".",
     "ok": [
      "nicht so laut Musik hören"
     ]
    },
    {
     "q": "(bald eine Wohnung finden können)",
     "pre": "Ich hoffe sehr",
     "end": ".",
     "ok": [
      ", bald eine Wohnung finden zu können"
     ]
    },
    {
     "q": "(mir beim Umzug helfen)",
     "pre": "Kannst du",
     "end": "?",
     "ok": [
      "mir beim Umzug helfen"
     ]
    },
    {
     "q": "(im Dunkeln allein nach Hause gehen)",
     "pre": "Sie hat Angst",
     "end": ".",
     "ok": [
      ", im Dunkeln allein nach Hause zu gehen"
     ]
    },
    {
     "q": "(am Wochenende bei ihrer Freundin übernachten)",
     "pre": "Ich lasse meine Tochter",
     "end": ".",
     "ok": [
      "am Wochenende bei ihrer Freundin übernachten"
     ]
    },
    {
     "q": "(laufen)",
     "pre": "Das Baby lernt gerade",
     "end": ".",
     "ok": [
      "laufen",
      "zu laufen",
      ", zu laufen"
     ]
    }
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Warum denn nicht?",
   "instr": "Jemand sagt dir etwas. Frag mit warum nach. Achte darauf: mit oder ohne zu?",
   "source": {
    "chapter": 74,
    "training": "Infinitiv ohne zu"
   },
   "items": [
    {
     "q": "Grillen? Das ist hier nicht gestattet!",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum ist es nicht gestattet, hier zu grillen",
      "Warum ist es hier nicht gestattet zu grillen"
     ]
    },
    {
     "q": "Grillen? Das kann ich heute nicht.",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum kannst du heute nicht grillen"
     ]
    },
    {
     "q": "Parken? Das ist hier untersagt!",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum ist es untersagt, hier zu parken",
      "Warum ist es hier untersagt zu parken"
     ]
    },
    {
     "q": "Parken? Das darf man hier nicht.",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum darf man hier nicht parken"
     ]
    },
    {
     "q": "Aufräumen? Dazu habe ich keine Lust!",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum hast du keine Lust aufzuräumen",
      "Warum hast du keine Lust, aufzuräumen"
     ]
    },
    {
     "q": "Aufräumen? Das möchte ich heute nicht.",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum möchtest du heute nicht aufräumen"
     ]
    },
    {
     "q": "Ein Auto mieten? Das ist zu teuer!",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum ist es zu teuer, ein Auto zu mieten"
     ]
    },
    {
     "q": "Ein Auto mieten? Das will ich nicht.",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum willst du kein Auto mieten",
      "Warum willst du nicht ein Auto mieten"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Warum denn nicht?",
  "intro": "Frag laut nach – mit zu oder ohne zu.",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "x",
      "camera",
      "Fotografieren? Das ist im Museum verboten!"
     ]
    ],
    "say": "Warum ist es verboten, im Museum {t:zu fotografieren}?"
   },
   {
    "cue": [
     [
      "x",
      "camera",
      "Fotografieren? Das will ich nicht."
     ]
    ],
    "say": "Warum willst du nicht {t:fotografieren}?"
   },
   {
    "cue": [
     [
      "x",
      "tent",
      "Zelten? Das ist am Strand nicht erlaubt!"
     ]
    ],
    "say": "Warum ist es nicht erlaubt, am Strand {t:zu zelten}?"
   },
   {
    "cue": [
     [
      "x",
      "tent",
      "Zelten? Das darf man am Strand nicht."
     ]
    ],
    "say": "Warum darf man am Strand nicht {t:zelten}?"
   },
   {
    "cue": [
     [
      "x",
      "utensils",
      "Kochen? Dazu habe ich keine Zeit!"
     ]
    ],
    "say": "Warum hast du keine Zeit {t:zu kochen}?"
   },
   {
    "cue": [
     [
      "x",
      "utensils",
      "Kochen? Das kann ich nicht."
     ]
    ],
    "say": "Warum kannst du nicht {t:kochen}?"
   },
   {
    "cue": [
     [
      "x",
      "dog",
      "Den Hund mitnehmen? Das ist im Laden verboten!"
     ]
    ],
    "say": "Warum ist es verboten, den Hund in den Laden {t:mitzunehmen}?"
   },
   {
    "cue": [
     [
      "x",
      "dog",
      "Den Hund mitnehmen? Das soll ich nicht."
     ]
    ],
    "say": "Warum sollst du den Hund nicht {t:mitnehmen}?"
   }
  ]
 },
 "source": {
  "chapter": 74,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky() + K.tree(400, 300, 1.15) + `<path d="M396 168q-50 -4 -96 6" stroke="var(--wood)" stroke-width="8" stroke-linecap="round"/>` + K.bird(318, 158, 'var(--akk)') + K.bird(372, 120, 'var(--nom)') + K.notes(280, 120) + K.notes(340, 80) +
    K.shadow(150) + K.person({ x: 150, shirt: 'var(--dat)', skin: 1, hair: 'bun', armL: 'down', armR: 'chest', face: 'sleep' }) +
    K.bubble(150, 96, 'Ich *höre* die Vögel *singen*.', { tail: 'c' }),
    'Eine Frau steht mit geschlossenen Augen unter einem Baum und hört zwei Vögel singen.') }));
