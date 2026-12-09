/* Kapitel 1 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 401,
 "level": "C1",
 "group": "Wortstellung im Satz",
 "title": "Verb-Erst-Sätze: Wunsch und Bedingung ohne wenn",
 "kicker": "Wäre heute doch schon Freitag!",
 "intro": "Manche Sätze starten mit dem konjugierten Verb, ohne eine Frage zu sein: der irreale Wunschsatz und die Bedingung ohne Konnektor. Hier lernst du, wie man sie baut, wie man sie liest und wo das Komma steht.",
 "hero": "{v:Wäre} heute doch schon Freitag!",
 "scene": {
  "kind": "wish",
  "bubble": "*Wäre* heute doch schon Freitag!",
  "label": "Ein Wunsch ohne wenn – das Verb steht vorn.",
  "alt": "Wäre heute doch schon Freitag!"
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
   "title": "Vier Satzarten mit dem Verb vorn",
   "head": [
    "Satzart",
    "Satzanfang = Verb",
    "Mitte",
    "Ende",
    "Fortsetzung"
   ],
   "rows": [
    [
     "Ja/Nein-Frage",
     "{v:Kennst}",
     "du den Weg?",
     "",
     ""
    ],
    [
     "Imperativ",
     "{v:Leg}",
     "die Schlüssel bitte auf den Tisch",
     "{t:zurück}!",
     ""
    ],
    [
     "irrealer Wunschsatz",
     "{v:Hätten}",
     "wir doch einen Regenschirm",
     "{t:mitgenommen}!",
     ""
    ],
    [
     "Bedingung ohne wenn",
     "{v:Fällt}",
     "der Zug",
     "{t:aus},",
     "(dann) {v:nehmen} wir den Bus."
    ]
   ],
   "foot": "Ja/Nein-Frage und Imperativ kennst du schon. Neu auf C1-Niveau: Auch der <b>irreale Wunschsatz</b> und die <b>Bedingung ohne wenn</b> beginnen mit dem konjugierten Verb. Mehr zu Wünschen findest du in Kapitel 12 (Wünsche, irreale Wünsche und irreale Bedingungen), mehr zu Bedingungen in Kapitel 65 (konditionale Nebensätze).",
   "scene": {
    "kind": "bridge",
    "bubble": "*Fällt* der Zug aus, *nehmen* wir den Bus.",
    "label": "Das Verb eröffnet den Satz.",
    "alt": "Fällt der Zug aus, nehmen wir den Bus."
   }
  },
  {
   "type": "cards",
   "title": "Der irreale Wunschsatz",
   "items": [
    {
     "t": "Form",
     "icon": "sparkles",
     "p": "Konjunktiv II auf Position 1, danach das Subjekt, dazu fast immer doch, bloß oder nur. Am Ende steht ein Ausrufezeichen.",
     "ex": "{v:Hätte} ich doch mehr Geduld!"
    },
    {
     "t": "Gegenwart",
     "icon": "clock",
     "p": "Wunsch über die Gegenwart oder Zukunft: wäre, hätte, Modalverb im Konjunktiv II oder würde + Infinitiv.",
     "ex": "{v:Würde} der Regen bloß {t:aufhören}! – {v:Könnte} ich nur {t:schlafen}!"
    },
    {
     "t": "Vergangenheit",
     "icon": "history",
     "p": "Wunsch über etwas, das schon passiert ist: hätte/wäre + Partizip II.",
     "ex": "{v:Wäre} ich doch früher {t:losgegangen}!"
    },
    {
     "t": "Mit wenn",
     "icon": "arrow-left-right",
     "p": "Dieselbe Bedeutung mit wenn: Dann steht das Verb am Ende.",
     "ex": "Wenn ich doch mehr Geduld {v:hätte}!"
    }
   ],
   "scene": {
    "kind": "wish",
    "bubble": "*Hätte* ich doch mehr Geduld!",
    "label": "Konjunktiv II zuerst, dann doch.",
    "alt": "Hätte ich doch mehr Geduld!"
   }
  },
  {
   "type": "slots",
   "title": "Eine Bedingung ohne Konnektor",
   "rows": [
    [
     [
      "Klingelt",
      "v",
      "Verb zuerst"
     ],
     [
      "das Telefon,",
      "x",
      "Bedingung"
     ],
     [
      "(dann)",
      "x",
      "optional"
     ],
     [
      "geht",
      "v",
      "Verb"
     ],
     [
      "Ali ran.",
      "n",
      "Folge"
     ]
    ],
    [
     [
      "Sollte",
      "v",
      "Verb zuerst"
     ],
     [
      "es Probleme geben,",
      "x",
      "Bedingung"
     ],
     [
      "melden",
      "v",
      "Verb"
     ],
     [
      "Sie sich bitte.",
      "n",
      "Folge"
     ]
    ]
   ],
   "note": "Der Bedingungssatz ohne <b>wenn</b> beginnt mit dem konjugierten Verb und steht <b>vor</b> dem Hauptsatz; ein Komma trennt beide. Der Hauptsatz beginnt dann wieder mit seinem Verb, oder mit <b>dann</b> (seltener <b>so</b>) und dem Verb. Mit <b>sollte</b> klingt die Bedingung vorsichtiger und weniger wahrscheinlich.",
   "scene": {
    "kind": "conditional",
    "bubble": "*Klingelt* das Telefon, geht Ali ran.",
    "label": "Bedingung zuerst, Folge danach.",
    "alt": "Klingelt das Telefon, geht Ali ran."
   }
  },
  {
   "type": "cards",
   "title": "Frage oder Bedingung?",
   "items": [
    {
     "t": "Fragezeichen",
     "k": "a",
     "p": "Ein Verb-Erst-Satz mit Fragezeichen ist eine Ja/Nein-Frage.",
     "ex": "{v:Hast} du Hunger?"
    },
    {
     "t": "Komma + Hauptsatz",
     "k": "n",
     "p": "Folgt nach dem Komma ein zweiter Satz mit dem Verb vorn, ist der erste Satz eine Bedingung.",
     "ex": "{v:Hast} du Hunger, {v:mache} ich dir ein Brot."
    },
    {
     "t": "Ausrufezeichen + doch",
     "k": "d",
     "p": "Konjunktiv II, doch/bloß/nur und ein Ausrufezeichen zeigen einen irrealen Wunsch.",
     "ex": "{v:Hättest} du doch Hunger!"
    }
   ],
   "scene": {
    "kind": "question",
    "bubble": "*Hast* du Hunger, mache ich dir ein Brot.",
    "label": "Erst das Satzzeichen verrät, was gemeint ist.",
    "alt": "Hast du Hunger, mache ich dir ein Brot."
   }
  },
  {
   "type": "note",
   "title": "Sprichwörter lieben das Verb vorn",
   "text": "Viele Sprichwörter und Wetterregeln benutzen die Bedingung ohne wenn – oft ohne dann und sehr kurz: {v:Streiten} sich zwei, {v:freut} sich der Dritte. Mit wenn klingen sie ungewohnt.",
   "scene": {
    "kind": "conversation",
    "bubble": "*Streiten* sich zwei, freut sich der Dritte.",
    "label": "So kennt man das Sprichwort.",
    "alt": "Streiten sich zwei, freut sich der Dritte."
   }
  },
  {
   "type": "note",
   "title": "Weiter gilt: kein Komma nach Position 1",
   "text": "Auch auf C1-Niveau passieren hier Fehler. Eine lange Präpositionalgruppe vorn ist trotzdem kein Nebensatz: Laut dem neuen Bericht der Stiftung {v:steigen} die Mieten weiter. Ein Komma steht erst nach einem echten Nebensatz oder nach einem Verb-Erst-Bedingungssatz.",
   "scene": {
    "kind": "comma",
    "bubble": "Laut dem Bericht *steigen* die Mieten weiter.",
    "label": "Kein Komma nach der Angabe.",
    "alt": "Laut dem neuen Bericht der Stiftung steigen die Mieten weiter."
   }
  },
  {
   "type": "merk",
   "text": "Wunsch: {v:Konjunktiv II} + Subjekt + doch/bloß/nur … ! – Bedingung: {v:Verb} …, (dann) {v:Verb} … . Der Verb-Erst-Bedingungssatz steht immer vor dem Hauptsatz."
  }
 ],
 "examples": [
  "{v:Hätte} ich bloß das Fenster {t:zugemacht}!",
  "{v:Wäre} der Weg doch nicht so steil!",
  "{v:Bleibt} das Wetter schön, (dann) {v:grillen} wir am Abend.",
  "{v:Sollten} Sie sich verspäten, {v:geben} Sie uns bitte Bescheid.",
  "{v:Ist} die Not am größten, {v:ist} die Hilfe am nächsten."
 ],
 "exercises": [
  {
   "id": "ga1-u7",
   "type": "type",
   "title": "Wenn es doch anders wäre: Wunschsätze",
   "instr": "Formuliere einen irrealen Wunschsatz mit dem Verb auf Position 1 und mit doch (ohne bloß oder nur).",
   "source": {
    "chapter": 1,
    "exercise": "7"
   },
   "items": [
    {
     "q": "Leider habe ich keinen Balkon.",
     "pre": "",
     "end": "!",
     "ok": [
      "Hätte ich doch einen Balkon"
     ]
    },
    {
     "q": "Es wäre schön, wenn mein Bruder öfter anrufen würde.",
     "pre": "",
     "end": "!",
     "ok": [
      "Würde mein Bruder doch öfter anrufen",
      "Würde doch mein Bruder öfter anrufen",
      "Riefe mein Bruder doch öfter an"
     ]
    },
    {
     "q": "Leider muss ich am Samstag arbeiten.",
     "pre": "",
     "end": "!",
     "ok": [
      "Müsste ich doch am Samstag nicht arbeiten",
      "Müsste ich am Samstag doch nicht arbeiten"
     ]
    },
    {
     "q": "Ich bereue, dass ich den Zug verpasst habe.",
     "pre": "",
     "end": "!",
     "ok": [
      "Hätte ich den Zug doch nicht verpasst",
      "Hätte ich doch den Zug nicht verpasst"
     ]
    },
    {
     "q": "Ich wünsche mir, dass mich jemand vom Bahnhof abholen würde.",
     "pre": "",
     "end": "!",
     "ok": [
      "Würde mich doch jemand vom Bahnhof abholen",
      "Holte mich doch jemand vom Bahnhof ab"
     ]
    },
    {
     "q": "Schade, dass es in unserer Stadt so wenige Radwege gibt.",
     "pre": "",
     "end": "!",
     "ok": [
      "Gäbe es doch in unserer Stadt mehr Radwege",
      "Gäbe es in unserer Stadt doch mehr Radwege",
      "Würde es doch in unserer Stadt mehr Radwege geben",
      "Würde es in unserer Stadt doch mehr Radwege geben",
      "Gäbe es doch mehr Radwege in unserer Stadt",
      "Würde es doch mehr Radwege in unserer Stadt geben",
      "Gäbe es doch in unserer Stadt nicht so wenige Radwege",
      "Gäbe es in unserer Stadt doch nicht so wenige Radwege"
     ]
    }
   ]
  },
  {
   "id": "ga1-u8",
   "type": "type",
   "title": "Bedingungen ohne wenn",
   "instr": "Schreibe den Satz ohne wenn. Der Bedingungssatz kommt nach vorn und beginnt mit dem Verb.",
   "commas": true,
   "source": {
    "chapter": 1,
    "exercise": "8"
   },
   "items": [
    {
     "q": "Wenn du heute Abend Lust hast, gehen wir ins Konzert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Hast du heute Abend Lust, gehen wir ins Konzert",
      "Hast du heute Abend Lust, dann gehen wir ins Konzert"
     ]
    },
    {
     "q": "Wenn der Zug Verspätung hat, nehmen wir ein Taxi.",
     "pre": "",
     "end": ".",
     "ok": [
      "Hat der Zug Verspätung, nehmen wir ein Taxi",
      "Hat der Zug Verspätung, dann nehmen wir ein Taxi"
     ]
    },
    {
     "q": "Wenn das Gerät plötzlich ausgeht, ziehen Sie bitte den Stecker.",
     "pre": "",
     "end": ".",
     "ok": [
      "Geht das Gerät plötzlich aus, ziehen Sie bitte den Stecker",
      "Geht das Gerät plötzlich aus, dann ziehen Sie bitte den Stecker"
     ]
    },
    {
     "q": "Wenn der Akku leer sein sollte, laden Sie ihn bitte sofort auf.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sollte der Akku leer sein, laden Sie ihn bitte sofort auf",
      "Sollte der Akku leer sein, dann laden Sie ihn bitte sofort auf"
     ]
    },
    {
     "q": "Melden Sie sich bitte an der Rezeption, wenn Sie früher abreisen wollen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wollen Sie früher abreisen, melden Sie sich bitte an der Rezeption",
      "Wollen Sie früher abreisen, dann melden Sie sich bitte an der Rezeption"
     ]
    },
    {
     "q": "Schreiben Sie uns bitte eine E-Mail, wenn Sie Ihre Adresse ändern möchten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Möchten Sie Ihre Adresse ändern, schreiben Sie uns bitte eine E-Mail",
      "Möchten Sie Ihre Adresse ändern, dann schreiben Sie uns bitte eine E-Mail"
     ]
    }
   ]
  },
  {
   "id": "ga1-u9",
   "type": "type",
   "title": "Bildschirmzeit: Fehler finden",
   "instr": "In jedem Satz stimmt eine Sache nicht: entweder ein Komma oder die Stellung eines Wortes. Schreibe ihn richtig.",
   "commas": true,
   "source": {
    "chapter": 1,
    "exercise": "9"
   },
   "items": [
    {
     "q": "Nach einer Studie der Universität, verbringen Jugendliche täglich rund drei Stunden am Handy.",
     "pre": "",
     "end": ".",
     "ok": [
      "Nach einer Studie der Universität verbringen Jugendliche täglich rund drei Stunden am Handy"
     ]
    },
    {
     "q": "Unklar ist, wie stark wirkt sich die Bildschirmzeit auf den Schlaf aus.",
     "pre": "",
     "end": ".",
     "ok": [
      "Unklar ist, wie stark sich die Bildschirmzeit auf den Schlaf auswirkt",
      "Unklar ist, wie stark die Bildschirmzeit sich auf den Schlaf auswirkt"
     ]
    },
    {
     "q": "Man schaut abends lange auf den Bildschirm, dann schläft man oft schlecht ein. (als Bedingung gemeint)",
     "pre": "",
     "end": ".",
     "ok": [
      "Schaut man abends lange auf den Bildschirm, dann schläft man oft schlecht ein",
      "Schaut man abends lange auf den Bildschirm, schläft man oft schlecht ein"
     ]
    },
    {
     "q": "Aber ein Verbot wirklich hilft?",
     "pre": "",
     "end": "?",
     "ok": [
      "Aber hilft ein Verbot wirklich"
     ]
    },
    {
     "q": "Legt man das Handy eine Stunde vor dem Schlafen weg, man schläft schneller ein.",
     "pre": "",
     "end": ".",
     "ok": [
      "Legt man das Handy eine Stunde vor dem Schlafen weg, schläft man schneller ein",
      "Legt man das Handy eine Stunde vor dem Schlafen weg, dann schläft man schneller ein"
     ]
    },
    {
     "q": "Mehr Ruhe hätten wir doch abends! (als Wunsch gemeint)",
     "pre": "",
     "end": "!",
     "ok": [
      "Hätten wir doch abends mehr Ruhe",
      "Hätten wir abends doch mehr Ruhe"
     ]
    }
   ]
  },
  {
   "id": "ga1-u10",
   "type": "type",
   "title": "Sprichwörter in ihrer üblichen Form",
   "instr": "So sagt man diese Sprichwörter selten. Schreibe sie ohne wenn – das Verb kommt nach vorn, ohne dann.",
   "commas": true,
   "source": {
    "chapter": 1,
    "exercise": "10"
   },
   "items": [
    {
     "q": "Wenn zwei sich streiten, freut sich der Dritte.",
     "pre": "",
     "end": ".",
     "ok": [
      "Streiten sich zwei, freut sich der Dritte"
     ]
    },
    {
     "q": "Wenn die Not am größten ist, ist die Hilfe am nächsten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ist die Not am größten, ist die Hilfe am nächsten"
     ]
    },
    {
     "q": "Wenn der Januar hell und weiß ist, wird der Sommer sicher heiß.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ist der Januar hell und weiß, wird der Sommer sicher heiß"
     ]
    },
    {
     "q": "Wenn die Maus satt ist, schmeckt das Mehl bitter.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ist die Maus satt, schmeckt das Mehl bitter"
     ]
    },
    {
     "q": "Wenn der Berg nicht zum Propheten kommt, muss der Prophet zum Berg gehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Kommt der Berg nicht zum Propheten, muss der Prophet zum Berg gehen"
     ]
    },
    {
     "q": "Wenn du A sagst, musst du auch B sagen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sagst du A, musst du auch B sagen"
     ]
    },
    {
     "q": "Wenn man ihm den kleinen Finger gibt, nimmt er gleich die ganze Hand.",
     "pre": "",
     "end": ".",
     "ok": [
      "Gibt man ihm den kleinen Finger, nimmt er gleich die ganze Hand"
     ]
    },
    {
     "q": "Wenn es am Siebenschläfertag regnet, regnet es sieben Wochen lang.",
     "pre": "",
     "end": ".",
     "ok": [
      "Regnet es am Siebenschläfertag, regnet es sieben Wochen lang"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Wünschen und bedingen ohne wenn",
  "intro": "Sprich zuerst selbst: einen Wunsch mit doch oder eine Bedingung mit dem Verb vorn. Dann vergleiche mit der Lösung.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "umbrella",
      "kein Schirm dabei"
     ],
     [
      "e",
      "sparkles",
      "Wunsch"
     ]
    ],
    "say": "{v:Hätte} ich doch einen Schirm dabei!"
   },
   {
    "cue": [
     [
      "x",
      "bus",
      "der Bus kommt nicht"
     ],
     [
      "e",
      "sparkles",
      "Wunsch"
     ]
    ],
    "say": "{v:Würde} der Bus doch endlich {t:kommen}!"
   },
   {
    "cue": [
     [
      "x",
      "key-round",
      "den Schlüssel vergessen (Vergangenheit)"
     ],
     [
      "e",
      "sparkles",
      "Wunsch"
     ]
    ],
    "say": "{v:Hätte} ich den Schlüssel doch nicht {t:vergessen}!"
   },
   {
    "cue": [
     [
      "x",
      "sun",
      "die Sonne scheint"
     ],
     [
      "x",
      "bike",
      "wir fahren an den See"
     ],
     [
      "e",
      "git-branch",
      "Bedingung"
     ]
    ],
    "say": "{v:Scheint} die Sonne, {v:fahren} wir an den See."
   },
   {
    "cue": [
     [
      "x",
      "wifi-off",
      "das Netz fällt aus"
     ],
     [
      "x",
      "phone",
      "rufen Sie die Hotline an"
     ],
     [
      "e",
      "git-branch",
      "Bedingung"
     ]
    ],
    "say": "{v:Fällt} das Netz {t:aus}, {v:rufen} Sie die Hotline {t:an}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Sie haben noch Fragen (sollte)"
     ],
     [
      "x",
      "mail",
      "schreiben Sie uns"
     ],
     [
      "e",
      "git-branch",
      "Bedingung"
     ]
    ],
    "say": "{v:Sollten} Sie noch Fragen haben, {v:schreiben} Sie uns."
   },
   {
    "cue": [
     [
      "x",
      "moon",
      "zu spät ins Bett"
     ],
     [
      "x",
      "coffee",
      "morgen müde"
     ],
     [
      "e",
      "git-branch",
      "Bedingung"
     ]
    ],
    "say": "{v:Gehst} du zu spät ins Bett, {v:bist} du morgen müde."
   },
   {
    "cue": [
     [
      "x",
      "piggy-bank",
      "mehr Geld haben"
     ],
     [
      "e",
      "sparkles",
      "Wunsch"
     ]
    ],
    "say": "{v:Hätten} wir doch mehr Geld!"
   }
  ]
 },
 "source": {
  "chapter": 1,
  "partners": []
 },
 "exercisePaging": true
});
