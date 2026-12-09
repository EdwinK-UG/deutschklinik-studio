/* Kapitel 37 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 126,
 "level": "B2",
 "group": "Zeiten",
 "title": "Das Perfekt der Modalverben",
 "kicker": "Ich habe lange warten müssen.",
 "intro": "Modalverben bilden das Perfekt auf zwei Arten: mit zweitem Verb stehen am Ende zwei Infinitive, ohne zweites Verb steht ein normales Partizip II. Im Alltag nimmt man für Modalverben aber meist das Präteritum.",
 "hero": "Kato hat als Lehrling jeden Morgen um drei aufstehen müssen.",
 "scene": {
  "kind": "token-path",
  "bubble": "Ich *habe* lange *warten müssen*.",
  "label": "haben · Infinitiv · Modalverb im Infinitiv",
  "alt": "Ich habe lange warten müssen. Hilfsverb haben, dann zwei Infinitive",
  "tokens": [
   "Ich",
   "habe",
   "lange",
   "warten müssen"
  ]
 },
 "understand": [
  {
   "type": "grid",
   "title": "Modalverb mit zweitem Verb: am Ende zwei Infinitive",
   "head": [
    "Modalverb",
    "Präsens",
    "Präteritum",
    "Perfekt"
   ],
   "rows": [
    [
     "können",
     "Ich {v:kann} kraulen.",
     "Ich {v:konnte} kraulen.",
     "Ich {v:habe} kraulen {t:können}."
    ],
    [
     "müssen",
     "Du {v:musst} warten.",
     "Du {v:musstest} warten.",
     "Du {v:hast} warten {t:müssen}."
    ],
    [
     "dürfen",
     "Sie {v:darf} mitkommen.",
     "Sie {v:durfte} mitkommen.",
     "Sie {v:hat} mitkommen {t:dürfen}."
    ],
    [
     "wollen",
     "Wir {v:wollen} bleiben.",
     "Wir {v:wollten} bleiben.",
     "Wir {v:haben} bleiben {t:wollen}."
    ],
    [
     "sollen",
     "Ihr {v:sollt} anrufen.",
     "Ihr {v:solltet} anrufen.",
     "Ihr {v:habt} anrufen {t:sollen}."
    ],
    [
     "möchte",
     "Sie {v:möchten} tanzen.",
     "Sie {v:wollten} tanzen.",
     "Sie {v:haben} tanzen {t:wollen}."
    ]
   ],
   "hl": [
    5
   ],
   "foot": "Bauplan: haben (konjugiert) + Infinitiv des Vollverbs + Modalverb im Infinitiv. Das Modalverb steht nicht als Partizip (gekonnt), sondern im Infinitiv (können). Man nennt das auch Ersatzinfinitiv."
  },
  {
   "type": "merk",
   "text": "Das Hilfsverb ist hier immer {v:haben}, auch wenn das Vollverb sonst sein nimmt: Ich {v:bin} geblieben, aber: Ich {v:habe} bleiben {t:wollen}."
  },
  {
   "type": "note",
   "title": "möchte hat keine eigene Vergangenheit",
   "text": "möchte ist eigentlich eine Konjunktivform von mögen und hat weder Präteritum noch Perfekt. Für Vergangenes nimmt man wollen: Heute {v:möchte} Amara ins Kino. Gestern {v:wollte} sie auch schon ins Kino. / Gestern {v:hat} sie ins Kino {t:wollen}."
  },
  {
   "type": "grid",
   "title": "Modalverb ohne zweites Verb: normales Partizip II",
   "head": [
    "Modalverb",
    "Präteritum",
    "Perfekt"
   ],
   "rows": [
    [
     "können",
     "Sie {v:konnte} Portugiesisch.",
     "Sie {v:hat} Portugiesisch {t:gekonnt}."
    ],
    [
     "müssen",
     "Ich {v:musste} dringend.",
     "Ich {v:habe} dringend {t:gemusst}."
    ],
    [
     "dürfen",
     "Das {v:durften} wir nicht.",
     "Das {v:haben} wir nicht {t:gedurft}."
    ],
    [
     "wollen",
     "Er {v:wollte} das nie.",
     "Er {v:hat} das nie {t:gewollt}."
    ],
    [
     "sollen",
     "Das {v:solltest} du nicht.",
     "Das {v:hast} du nicht {t:gesollt}."
    ],
    [
     "mögen",
     "Wir {v:mochten} den Film.",
     "Wir {v:haben} den Film {t:gemocht}."
    ],
    [
     "möchte",
     "Ihr {v:wolltet} gern Eis.",
     "Ihr {v:habt} gern Eis {t:gewollt}."
    ]
   ],
   "foot": "Fehlt das zweite Verb (oft steht dann das, es oder ein Nomen), verhält sich das Modalverb wie ein Vollverb: ge- + Stamm + -t, ohne Umlaut (gedurft, gemusst)."
  },
  {
   "type": "grid",
   "title": "Auch sehen, hören, lassen: allein mit Partizip",
   "head": [
    "Verb",
    "Präteritum",
    "Perfekt"
   ],
   "rows": [
    [
     "sehen",
     "Ich {v:sah} das Konzert.",
     "Ich {v:habe} das Konzert {t:gesehen}."
    ],
    [
     "hören",
     "Ich {v:hörte} den Podcast.",
     "Ich {v:habe} den Podcast {t:gehört}."
    ],
    [
     "lassen",
     "Ich {v:ließ} den Schirm im Bus.",
     "Ich {v:habe} den Schirm im Bus {t:gelassen}."
    ]
   ],
   "foot": "Ohne zweites Verb bilden diese drei Verben ein ganz normales Partizip II. Mit einem zweiten Verb (Ich habe sie singen hören.) stehen wie bei den Modalverben zwei Infinitive; das übst du in der C1-Lektion zu diesem Thema."
  },
  {
   "type": "note",
   "title": "Was man wirklich sagt",
   "text": "Für die Vergangenheit von Modalverben verwendet man in Texten und auch im Gespräch meistens das Präteritum: Ich {v:musste} lange warten. klingt natürlicher als Ich {v:habe} lange warten {t:müssen}. Die Perfektform ist aber korrekt und kommt besonders im Süden des deutschen Sprachraums oft vor."
  }
 ],
 "examples": [
  "Selin {v:hat} gestern länger arbeiten {t:müssen}.",
  "Wir {v:haben} den Bus nicht mehr erreichen {t:können}.",
  "Mehdi {v:hat} als Kind nie Spinat essen {t:wollen}.",
  "Das {v:hat} er wirklich nicht {t:gewollt}.",
  "Die Kinder {v:haben} lange aufbleiben {t:dürfen}.",
  "Ich {v:habe} den Schlüssel im Auto {t:gelassen}."
 ],
 "exercises": [
  {
   "id": "ga37-u1",
   "type": "type",
   "title": "Katos Lehrjahre: ins Perfekt, wenn möglich",
   "instr": "Setze jeden Satz ins Perfekt. Ein Satz beschreibt die Gegenwart: Schreib ihn unverändert ab. Behalte die Wortstellung des Satzanfangs bei.",
   "source": {
    "chapter": 37,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Als Lehrling musste Kato jeden Morgen um drei Uhr aufstehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Als Lehrling hat Kato jeden Morgen um drei Uhr aufstehen müssen"
     ]
    },
    {
     "q": "Er durfte anfangs nur die Backbleche einfetten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er hat anfangs nur die Backbleche einfetten dürfen"
     ]
    },
    {
     "q": "Das Rezept für den Sauerteig wollte der Meister lange niemandem verraten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Rezept für den Sauerteig hat der Meister lange niemandem verraten wollen"
     ]
    },
    {
     "q": "Nach einem Jahr konnte Kato schon allein Brezeln formen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Nach einem Jahr hat Kato schon allein Brezeln formen können"
     ]
    },
    {
     "q": "Am Wochenende sollte er zusätzlich im Laden aushelfen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Wochenende hat er zusätzlich im Laden aushelfen sollen"
     ]
    },
    {
     "q": "Heute führt Kato eine eigene Bäckerei am Marktplatz.",
     "pre": "",
     "end": ".",
     "ok": [
      "Heute führt Kato eine eigene Bäckerei am Marktplatz"
     ]
    },
    {
     "q": "Seine Laugenbrötchen mochten die Nachbarn sofort.",
     "pre": "",
     "end": ".",
     "ok": [
      "Seine Laugenbrötchen haben die Nachbarn sofort gemocht"
     ]
    }
   ]
  },
  {
   "id": "ga37-u2",
   "type": "type",
   "title": "Mehdi beim Zahnarzt: zurück ins Präteritum",
   "instr": "Schreibe die Sätze im Präteritum. Im Nebensatz steht das Modalverb dann am Ende.",
   "commas": true,
   "source": {
    "chapter": 37,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Mehdi hat geschimpft, weil er beim Zahnarzt hat warten müssen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Mehdi schimpfte, weil er beim Zahnarzt warten musste"
     ]
    },
    {
     "q": "Er hat nicht stillsitzen wollen, denn er hat lieber Fußball spielen wollen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er wollte nicht stillsitzen, denn er wollte lieber Fußball spielen"
     ]
    },
    {
     "q": "Er hat so gezappelt, dass die Ärztin kaum hat bohren können.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er zappelte so, dass die Ärztin kaum bohren konnte"
     ]
    },
    {
     "q": "Er hat danach sofort nach Hause gehen dürfen, obwohl er eigentlich noch hat warten sollen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er durfte danach sofort nach Hause gehen, obwohl er eigentlich noch warten sollte"
     ]
    },
    {
     "q": "Zu Hause hat sein Vater gefragt, was die Ärztin hat machen müssen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Zu Hause fragte sein Vater, was die Ärztin machen musste"
     ]
    },
    {
     "q": "Mehdi hat stolz gelacht, als er seinen Freunden die Füllung hat zeigen können.",
     "pre": "",
     "end": ".",
     "ok": [
      "Mehdi lachte stolz, als er seinen Freunden die Füllung zeigen konnte"
     ]
    }
   ]
  },
  {
   "id": "ga37-u3",
   "type": "type",
   "title": "Mit oder ohne zweites Verb?",
   "instr": "Setze den Satz ins Perfekt. Achte darauf, ob ein zweites Verb da ist: zwei Infinitive oder Partizip II?",
   "source": {
    "chapter": 37,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Ich sollte den Gästen den Weg zum Hotel erklären.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe den Gästen den Weg zum Hotel erklären sollen"
     ]
    },
    {
     "q": "Ich konnte das aber nicht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe das aber nicht gekonnt"
     ]
    },
    {
     "q": "Am Montag sollte Wanjiru den Bericht allein schreiben.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Montag hat Wanjiru den Bericht allein schreiben sollen"
     ]
    },
    {
     "q": "(Am Dienstag schreibt der Chef den Bericht doch selbst.) Was sollte das denn?",
     "pre": "Wanjiru ärgert sich:",
     "end": "?",
     "ok": [
      "Was hat das denn gesollt",
      "Was hat denn das gesollt"
     ]
    },
    {
     "q": "Als Kind durfte ich abends lange fernsehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Als Kind habe ich abends lange fernsehen dürfen"
     ]
    },
    {
     "q": "Später durfte mein kleiner Bruder das nicht mehr.",
     "pre": "",
     "end": ".",
     "ok": [
      "Später hat mein kleiner Bruder das nicht mehr gedurft"
     ]
    },
    {
     "q": "Mit zwanzig konnte Jonas noch zehn Kilometer am Stück schwimmen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Mit zwanzig hat Jonas noch zehn Kilometer am Stück schwimmen können"
     ]
    },
    {
     "q": "Nach seinem Unfall konnte er das nicht mehr.",
     "pre": "",
     "end": ".",
     "ok": [
      "Nach seinem Unfall hat er das nicht mehr gekonnt"
     ]
    },
    {
     "q": "Als Jugendliche wollte Lena unbedingt Pilotin werden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Als Jugendliche hat Lena unbedingt Pilotin werden wollen"
     ]
    },
    {
     "q": "Nach dem ersten Flug im Simulator musste sie sich übergeben.",
     "pre": "",
     "end": ".",
     "ok": [
      "Nach dem ersten Flug im Simulator hat sie sich übergeben müssen"
     ]
    },
    {
     "q": "Danach wollte sie das gar nicht mehr.",
     "pre": "",
     "end": ".",
     "ok": [
      "Danach hat sie das gar nicht mehr gewollt"
     ]
    },
    {
     "q": "Anfangs wollten Tomasz und Selin ein riesiges Haus bauen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Anfangs haben Tomasz und Selin ein riesiges Haus bauen wollen"
     ]
    },
    {
     "q": "Nach einem Blick auf die Baupreise wollten sie das nicht mehr.",
     "pre": "",
     "end": ".",
     "ok": [
      "Nach einem Blick auf die Baupreise haben sie das nicht mehr gewollt"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Was war gestern los?",
  "intro": "Lies den Satz im Präteritum und sag ihn laut im Perfekt.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "clock",
      "Ich musste lange auf den Bus warten."
     ],
     [
      "e",
      "",
      "Perfekt"
     ]
    ],
    "say": "Ich {v:habe} lange auf den Bus warten {t:müssen}."
   },
   {
    "cue": [
     [
      "x",
      "waves",
      "Wir konnten im See baden."
     ],
     [
      "e",
      "",
      "Perfekt"
     ]
    ],
    "say": "Wir {v:haben} im See baden {t:können}."
   },
   {
    "cue": [
     [
      "x",
      "moon",
      "Die Kinder durften lange aufbleiben."
     ],
     [
      "e",
      "",
      "Perfekt"
     ]
    ],
    "say": "Die Kinder {v:haben} lange aufbleiben {t:dürfen}."
   },
   {
    "cue": [
     [
      "x",
      "phone",
      "Du solltest deine Oma anrufen."
     ],
     [
      "e",
      "",
      "Perfekt"
     ]
    ],
    "say": "Du {v:hast} deine Oma anrufen {t:sollen}."
   },
   {
    "cue": [
     [
      "x",
      "home",
      "Er wollte zu Hause bleiben."
     ],
     [
      "e",
      "",
      "Perfekt"
     ]
    ],
    "say": "Er {v:hat} zu Hause bleiben {t:wollen}."
   },
   {
    "cue": [
     [
      "x",
      "languages",
      "Sie konnte schon gut Polnisch."
     ],
     [
      "e",
      "",
      "Perfekt"
     ]
    ],
    "say": "Sie {v:hat} schon gut Polnisch {t:gekonnt}."
   },
   {
    "cue": [
     [
      "x",
      "ban",
      "Das durften wir nicht."
     ],
     [
      "e",
      "",
      "Perfekt"
     ]
    ],
    "say": "Das {v:haben} wir nicht {t:gedurft}."
   },
   {
    "cue": [
     [
      "x",
      "umbrella",
      "Ich ließ den Schirm im Zug."
     ],
     [
      "e",
      "",
      "Perfekt"
     ]
    ],
    "say": "Ich {v:habe} den Schirm im Zug {t:gelassen}."
   }
  ]
 },
 "source": {
  "chapter": 37,
  "partners": []
 },
 "exercisePaging": true
});
