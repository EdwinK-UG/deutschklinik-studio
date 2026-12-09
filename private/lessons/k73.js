/* Kapitel 73 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 73,
 "level": "B1",
 "group": "Nebensätze und Infinitive",
 "title": "Infinitiv mit zu",
 "kicker": "Ich habe keine Lust, heute zu kochen.",
 "intro": "Nach bestimmten Ausdrücken, Nomen und Verben steht ein <b>Infinitiv mit zu</b> am Satzende: Es ist schön, dich {t:zu sehen}. Bei trennbaren Verben steht zu in der Mitte: {t:einzukaufen}. Der Infinitiv mit zu hat <b>kein eigenes Subjekt</b> – bei zwei verschiedenen Subjekten brauchst du <b>dass</b>.",
 "hero": "Es macht Spaß, mit Freunden {t:zu feiern}!",
 "lemmas": {
  "feiern": "feiern",
  "einzukaufen": "einkaufen",
  "anzurufen": "anrufen",
  "aufzustehen": "aufstehen",
  "zu": "zu"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Wann kommt ein Infinitiv mit zu?",
   "min": "14rem",
   "items": [
    {
     "t": "1. es ist + Adjektiv",
     "k": "d",
     "icon": "thermometer",
     "p": "Auch: ich finde es + Adjektiv.",
     "ws": [
      "es ist schwer",
      "es ist toll",
      "es ist verboten",
      "es ist wichtig",
      "ich finde es lustig",
      "ich finde es anstrengend"
     ],
     "ex": "Es ist toll, am Meer {t:zu wohnen}."
    },
    {
     "t": "2. Nomen wie Lust, Zeit, Angst",
     "k": "n",
     "icon": "lightbulb",
     "p": "Meist abstrakte Nomen, oft mit haben, geben oder machen.",
     "ws": [
      "Lust haben",
      "Zeit haben",
      "Angst haben",
      "die Chance haben",
      "der Traum",
      "es gibt Probleme",
      "es macht Spaß"
     ],
     "ex": "Ich habe keine Zeit, den Rasen {t:zu mähen}."
    },
    {
     "t": "3. Verben mit zweitem Verb",
     "k": "ac",
     "icon": "repeat",
     "p": "Verben, nach denen noch eine Handlung kommen kann.",
     "ws": [
      "hoffen",
      "versuchen",
      "anfangen",
      "beginnen",
      "aufhören",
      "vergessen",
      "vorhaben",
      "raten",
      "empfehlen",
      "vorschlagen",
      "sich freuen"
     ],
     "ex": "Wir freuen uns, euch bald {t:zu besuchen}."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Wo steht zu?",
   "head": [
    "Verb",
    "Beispiel"
   ],
   "rows": [
    [
     "ein Verb",
     "Lea beginnt, Gitarre {e:zu} {t:üben}."
    ],
    [
     "trennbares Verb",
     "Vergiss nicht, das Licht aus{e:zu}{t:machen}!"
    ],
    [
     "nicht trennbar (be-, ver-, er- …)",
     "Ich versuche, den Text {e:zu} {t:verstehen}."
    ],
    [
     "zwei Verben",
     "Es ist schön, abends tanzen {e:zu} {t:gehen}."
    ],
    [
     "mit Modalverb",
     "Ich hoffe, morgen frei nehmen {e:zu} {t:können}."
    ]
   ],
   "foot": "Die Gruppe mit zu kommt ganz ans Ende. zu steht direkt vor dem <b>letzten</b> Infinitiv. Bei trennbaren Verben steht zu zwischen Präfix und Verb – alles in einem Wort: an<b>zu</b>rufen, mit<b>zu</b>nehmen."
  },
  {
   "type": "slots",
   "title": "Ein Subjekt oder zwei?",
   "rows": [
    [
     [
      "Ich",
      "n",
      "Subjekt"
     ],
     [
      "hoffe,",
      "v",
      ""
     ],
     [
      "morgen",
      "x",
      ""
     ],
     [
      "pünktlich",
      "x",
      ""
     ],
     [
      "zu sein",
      "vt",
      "zu + Infinitiv"
     ]
    ],
    [
     [
      "Ich",
      "n",
      "Subjekt 1"
     ],
     [
      "hoffe,",
      "v",
      ""
     ],
     [
      "dass",
      "q",
      "dass"
     ],
     [
      "du",
      "n",
      "Subjekt 2"
     ],
     [
      "pünktlich",
      "x",
      ""
     ],
     [
      "bist",
      "v",
      "Verb am Ende"
     ]
    ]
   ],
   "note": "Beim Infinitiv mit zu gibt es kein Subjekt. Wer etwas tut? Das Subjekt aus dem Hauptsatz! Ich hoffe, pünktlich zu sein = Ich hoffe: Ich bin pünktlich. Gibt es ein anderes Subjekt, brauchst du einen Nebensatz mit <b>dass</b>."
  },
  {
   "type": "merk",
   "text": "1 Subjekt → Infinitiv mit {t:zu}. 2 Subjekte → {e:dass} … Verb am Ende."
  },
  {
   "type": "note",
   "title": "zu nur vor einem Verb",
   "text": "Der gleiche Satzanfang kann auch ein Nomen haben – dann gibt es kein zu: Ich empfehle dir {a:den Film}. ↔ Ich empfehle dir, den Film {t:anzusehen}. · Ich habe Angst vor dem Zahnarzt. ↔ Ich habe Angst, zum Zahnarzt {t:zu gehen}."
  },
  {
   "type": "note",
   "title": "Andere Wörter, gleiche Idee",
   "text": "Mit diesen Ausdrücken kannst du gern, möchte oder kann nicht anders sagen: Ich schwimme gern. → Es macht mir Spaß, {t:zu schwimmen}. · Ich möchte jetzt schlafen. → Ich habe Lust, jetzt {t:zu schlafen}. · Er kann nicht gut kochen. → Er hat Probleme, {t:zu kochen}. · Unser Plan: … → Wir haben vor, … {t:zu} …"
  },
  {
   "type": "note",
   "title": "Kein zu",
   "text": "Nach Modalverben (können, müssen, wollen …), werden und lassen und oft nach sehen, hören, gehen, bleiben, lernen steht der Infinitiv ohne zu: Ich muss heute {t:arbeiten}. Mehr dazu in Kapitel 74."
  },
  {
   "type": "note",
   "title": "Komma",
   "text": "Vor dem Infinitiv mit zu steht meistens ein Komma, immer nach es, nach einem Nomen und wenn die Gruppe länger ist: Es ist schön, dich {t:zu sehen}. Nur bei zu + Verb direkt nach dem Verb ist das Komma frei: Ich fange an(,) {t:zu kochen}."
  }
 ],
 "examples": [
  "Ich habe keine Lust, heute {t:zu arbeiten}.",
  "Vergiss nicht, deine Mutter {t:anzurufen}!",
  "Es ist schwer, in Berlin eine Wohnung {t:zu finden}.",
  "Wir haben vor, im Sommer nach Ghana {t:zu fliegen}.",
  "Kato hat aufgehört {t:zu rauchen}.",
  "Ich hoffe, bald besser Deutsch sprechen {t:zu können}.",
  "Ich hoffe, {e:dass} du morgen Zeit {v:hast}."
 ],
 "exercises": [
  {
   "id": "u4",
   "type": "match",
   "title": "Was passt?",
   "instr": "Verbinde die Satzanfänge mit dem passenden Ende.",
   "source": {
    "chapter": 73,
    "exercise": "1"
   },
   "items": [
    {
     "l": "Mein Schlüssel liegt noch zu Hause. Ich vergesse immer, …",
     "r": "ihn mitzunehmen."
    },
    {
     "l": "Morgen ist die Prüfung. Ich habe Angst, …",
     "r": "durchzufallen."
    },
    {
     "l": "Das Wetter ist herrlich. Wir haben Lust, …",
     "r": "im See zu schwimmen."
    },
    {
     "l": "Oma wird 90. Es ist schön, …",
     "r": "mit der ganzen Familie zu feiern."
    },
    {
     "l": "Mein Arzt rät mir, …",
     "r": "weniger Zucker zu essen."
    }
   ]
  },
  {
   "id": "u2",
   "type": "type",
   "title": "Sätze mit zu",
   "instr": "Schreib das Ende des Satzes mit Infinitiv mit zu.",
   "source": {
    "chapter": 73,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Es ist anstrengend, … (jeden Tag Vokabeln lernen)",
     "pre": "Es ist anstrengend,",
     "end": ".",
     "ok": [
      "jeden Tag Vokabeln zu lernen"
     ]
    },
    {
     "q": "Es ist anstrengend, … (früh aufstehen)",
     "pre": "Es ist anstrengend,",
     "end": ".",
     "ok": [
      "früh aufzustehen"
     ]
    },
    {
     "q": "Es ist anstrengend, … (den ganzen Tag stehen müssen)",
     "pre": "Es ist anstrengend,",
     "end": ".",
     "ok": [
      "den ganzen Tag stehen zu müssen"
     ]
    },
    {
     "q": "Es ist anstrengend, … (mit drei Kindern einkaufen gehen)",
     "pre": "Es ist anstrengend,",
     "end": ".",
     "ok": [
      "mit drei Kindern einkaufen zu gehen"
     ]
    },
    {
     "q": "Ich habe keine Lust, … (heute Abend ausgehen)",
     "pre": "Ich habe keine Lust,",
     "end": ".",
     "ok": [
      "heute Abend auszugehen"
     ]
    },
    {
     "q": "Ich habe keine Lust, … (die Küche aufräumen)",
     "pre": "Ich habe keine Lust,",
     "end": ".",
     "ok": [
      "die Küche aufzuräumen"
     ]
    },
    {
     "q": "Ich habe keine Lust, … (schon wieder Nudeln essen)",
     "pre": "Ich habe keine Lust,",
     "end": ".",
     "ok": [
      "schon wieder Nudeln zu essen"
     ]
    },
    {
     "q": "Es ist toll, … (im Urlaub nicht kochen müssen)",
     "pre": "Es ist toll,",
     "end": ".",
     "ok": [
      "im Urlaub nicht kochen zu müssen"
     ]
    },
    {
     "q": "Es ist toll, … (den ganzen Tag am Strand liegen können)",
     "pre": "Es ist toll,",
     "end": ".",
     "ok": [
      "den ganzen Tag am Strand liegen zu können"
     ]
    },
    {
     "q": "Es ist toll, … (Freunde einladen)",
     "pre": "Es ist toll,",
     "end": ".",
     "ok": [
      "Freunde einzuladen"
     ]
    },
    {
     "q": "Ich versuche, … (mehr Wasser trinken)",
     "pre": "Ich versuche,",
     "end": ".",
     "ok": [
      "mehr Wasser zu trinken"
     ]
    },
    {
     "q": "Ich versuche, … (weniger fernsehen)",
     "pre": "Ich versuche,",
     "end": ".",
     "ok": [
      "weniger fernzusehen"
     ]
    },
    {
     "q": "Ich versuche, … (meine Oma öfter anrufen)",
     "pre": "Ich versuche,",
     "end": ".",
     "ok": [
      "meine Oma öfter anzurufen"
     ]
    },
    {
     "q": "Ich versuche, … (abends früher einschlafen)",
     "pre": "Ich versuche,",
     "end": ".",
     "ok": [
      "abends früher einzuschlafen"
     ]
    },
    {
     "q": "Ich versuche, … (pünktlich zur Arbeit kommen)",
     "pre": "Ich versuche,",
     "end": ".",
     "ok": [
      "pünktlich zur Arbeit zu kommen"
     ]
    },
    {
     "q": "Ich versuche, … (jeden Tag eine halbe Stunde lesen)",
     "pre": "Ich versuche,",
     "end": ".",
     "ok": [
      "jeden Tag eine halbe Stunde zu lesen"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Wörter ordnen",
   "instr": "Schreib das Satzende mit Infinitiv mit zu. Die Wörter stehen nicht in der richtigen Reihenfolge.",
   "source": {
    "chapter": 73,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Ich habe keine Lust, • werden • Lehrer",
     "pre": "Ich habe keine Lust,",
     "end": ".",
     "ok": [
      "Lehrer zu werden"
     ]
    },
    {
     "q": "Ich versuche, • geduldig • sein • mit meinen Schülern",
     "pre": "Ich versuche,",
     "end": ".",
     "ok": [
      "mit meinen Schülern geduldig zu sein",
      "geduldig mit meinen Schülern zu sein"
     ]
    },
    {
     "q": "Ich vergesse oft, • abschließen • die Haustür",
     "pre": "Ich vergesse oft,",
     "end": ".",
     "ok": [
      "die Haustür abzuschließen"
     ]
    },
    {
     "q": "Es ist verboten, • baden • gehen • im See",
     "pre": "Es ist verboten,",
     "end": ".",
     "ok": [
      "im See baden zu gehen"
     ]
    },
    {
     "q": "Meine Schwester hat keine Zeit, • mit mir • fahren • in die Stadt",
     "pre": "Meine Schwester hat keine Zeit,",
     "end": ".",
     "ok": [
      "mit mir in die Stadt zu fahren",
      "in die Stadt mit mir zu fahren"
     ]
    },
    {
     "q": "Es ist wichtig, • können • schwimmen • gut",
     "pre": "Es ist wichtig,",
     "end": ".",
     "ok": [
      "gut schwimmen zu können"
     ]
    }
   ]
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Anders gesagt",
   "instr": "Sag es anders: Benutze den Ausdruck in Klammern und einen Infinitiv mit zu. Schreib den ganzen Satz.",
   "source": {
    "chapter": 73,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Ich gehe nachts nicht allein nach Hause, das ist mir zu gefährlich. (Angst haben)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe Angst, nachts allein nach Hause zu gehen",
      "Ich habe Angst, allein nachts nach Hause zu gehen"
     ]
    },
    {
     "q": "Ich möchte jetzt gern ein Eis essen. (Lust haben)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe jetzt Lust, ein Eis zu essen",
      "Ich habe Lust, jetzt ein Eis zu essen",
      "Jetzt habe ich Lust, ein Eis zu essen"
     ]
    },
    {
     "q": "Ich koche sehr gern mit Freunden. (es macht Spaß)",
     "pre": "",
     "end": ".",
     "ok": [
      "Es macht mir Spaß, mit Freunden zu kochen",
      "Es macht Spaß, mit Freunden zu kochen",
      "Es macht mir viel Spaß, mit Freunden zu kochen",
      "Es macht mir großen Spaß, mit Freunden zu kochen"
     ]
    },
    {
     "q": "Mein Opa kann nicht mehr gut Treppen steigen. (Probleme haben)",
     "pre": "",
     "end": ".",
     "ok": [
      "Mein Opa hat Probleme, Treppen zu steigen",
      "Mein Opa hat Probleme damit, Treppen zu steigen"
     ]
    },
    {
     "q": "Unser Plan für Samstag: eine Radtour machen. (vorhaben)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben vor, am Samstag eine Radtour zu machen",
      "Am Samstag haben wir vor, eine Radtour zu machen",
      "Wir haben am Samstag vor, eine Radtour zu machen",
      "Wir haben für Samstag vor, eine Radtour zu machen",
      "Für Samstag haben wir vor, eine Radtour zu machen"
     ]
    },
    {
     "q": "Ich muss heute nicht arbeiten. Ich besuche meine Schwester. (Zeit haben)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe heute Zeit, meine Schwester zu besuchen",
      "Heute habe ich Zeit, meine Schwester zu besuchen",
      "Ich habe Zeit, heute meine Schwester zu besuchen"
     ]
    },
    {
     "q": "Im neuen Job kann Lena viel reisen. (die Möglichkeit haben)",
     "pre": "",
     "end": ".",
     "ok": [
      "Im neuen Job hat Lena die Möglichkeit, viel zu reisen",
      "Lena hat im neuen Job die Möglichkeit, viel zu reisen",
      "Lena hat die Möglichkeit, im neuen Job viel zu reisen"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Mit oder ohne zu?",
   "instr": "Nomen oder Verb? Wähle die richtige Form. zu steht nur vor einem Infinitiv.",
   "source": {
    "chapter": 73,
    "exercise": "5"
   },
   "items": [
    "Ich empfehle dir ((diesen Roman|zu diesen Roman)). – Ich empfehle dir, ((diesen Roman zu lesen|diesen Roman lesen|zu diesen Roman lesen)).",
    "Amara fängt heute ((mit dem Training|zu mit dem Training)) an. – Amara fängt heute an, ((zu trainieren|trainieren|trainieren zu)).",
    "Wir planen ((eine Party|zu eine Party)). – Wir planen, ((eine Party zu geben|eine Party geben|zu eine Party geben)).",
    "Ich habe Angst ((vor großen Hunden|zu vor großen Hunden)). – Ich habe Angst, ((einen großen Hund zu streicheln|einen großen Hund streicheln|zu einen großen Hund streicheln)).",
    "Leider habe ich keine Zeit ((für einen Ausflug|zu für einen Ausflug)). – Leider habe ich keine Zeit, ((einen Ausflug zu machen|einen Ausflug machen|zu einen Ausflug machen)).",
    "Paul hört ((mit dem Rauchen|zu mit dem Rauchen)) auf. – Paul hört auf, ((zu rauchen|rauchen|rauchen zu))."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Im Sportverein: zu oder dass?",
   "instr": "Schreib das Satzende. Gleiches Subjekt → Infinitiv mit zu. Anderes Subjekt → dass. Das Subjekt steht in Klammern.",
   "source": {
    "chapter": 73,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Ich habe das Glück, … (ich: in einem tollen Team spielen)",
     "pre": "Ich habe das Glück,",
     "end": ".",
     "ok": [
      "in einem tollen Team zu spielen"
     ]
    },
    {
     "q": "Ich habe das Glück, … (mein Trainer: sehr geduldig sein)",
     "pre": "Ich habe das Glück,",
     "end": ".",
     "ok": [
      "dass mein Trainer sehr geduldig ist"
     ]
    },
    {
     "q": "Wir haben die Chance, … (wir: dieses Jahr Meister werden)",
     "pre": "Wir haben die Chance,",
     "end": ".",
     "ok": [
      "dieses Jahr Meister zu werden"
     ]
    },
    {
     "q": "Wir haben den Wunsch, … (die Fans: zu jedem Spiel kommen)",
     "pre": "Wir haben den Wunsch,",
     "end": ".",
     "ok": [
      "dass die Fans zu jedem Spiel kommen"
     ]
    },
    {
     "q": "Unser Torwart hat keine Lust, … (er: sich jeden Morgen aufwärmen)",
     "pre": "Unser Torwart hat keine Lust,",
     "end": ".",
     "ok": [
      "sich jeden Morgen aufzuwärmen"
     ]
    },
    {
     "q": "Der Trainer schlägt ihm vor, … (sein Bruder: ihn morgens wecken)",
     "pre": "Der Trainer schlägt ihm vor,",
     "end": ".",
     "ok": [
      "dass sein Bruder ihn morgens weckt",
      "dass ihn sein Bruder morgens weckt"
     ]
    },
    {
     "q": "So hat er die Möglichkeit, … (er: pünktlich zum Training kommen)",
     "pre": "So hat er die Möglichkeit,",
     "end": ".",
     "ok": [
      "pünktlich zum Training zu kommen"
     ]
    },
    {
     "q": "Ich hoffe, … (ich: am Samstag ein Tor schießen können)",
     "pre": "Ich hoffe,",
     "end": ".",
     "ok": [
      "am Samstag ein Tor schießen zu können"
     ]
    },
    {
     "q": "Ich hoffe, … (unser Verein: bald einen neuen Platz bekommen)",
     "pre": "Ich hoffe,",
     "end": ".",
     "ok": [
      "dass unser Verein bald einen neuen Platz bekommt"
     ]
    },
    {
     "q": "Es ist wichtig, … (alle Spieler: pünktlich sein)",
     "pre": "Es ist wichtig,",
     "end": ".",
     "ok": [
      "dass alle Spieler pünktlich sind"
     ]
    },
    {
     "q": "Ich habe vergessen, … (ich: meine Sportschuhe einpacken)",
     "pre": "Ich habe vergessen,",
     "end": ".",
     "ok": [
      "meine Sportschuhe einzupacken"
     ]
    }
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Ja, das finde ich super!",
   "instr": "Ein Freund fragt dich, was du gern machst. Antworte mit Infinitiv mit zu.",
   "source": {
    "chapter": 73,
    "training": "Infinitiv mit zu"
   },
   "items": [
    {
     "q": "Kletterst du gern?",
     "pre": "Ja, ich finde es super,",
     "end": ".",
     "ok": [
      "zu klettern"
     ]
    },
    {
     "q": "Fährst du gern Ski?",
     "pre": "Ja, ich finde es super,",
     "end": ".",
     "ok": [
      "Ski zu fahren"
     ]
    },
    {
     "q": "Gehst du gern ins Theater?",
     "pre": "Ja, ich finde es super,",
     "end": ".",
     "ok": [
      "ins Theater zu gehen"
     ]
    },
    {
     "q": "Stehst du gern früh auf?",
     "pre": "Ja, ich finde es super,",
     "end": ".",
     "ok": [
      "früh aufzustehen"
     ]
    },
    {
     "q": "Probierst du gern neue Rezepte aus?",
     "pre": "Ja, ich finde es super,",
     "end": ".",
     "ok": [
      "neue Rezepte auszuprobieren"
     ]
    },
    {
     "q": "Gehst du gern mit dem Hund spazieren?",
     "pre": "Ja, ich finde es super,",
     "end": ".",
     "ok": [
      "mit dem Hund spazieren zu gehen"
     ]
    },
    {
     "q": "Singst du gern im Chor?",
     "pre": "Ja, ich finde es super,",
     "end": ".",
     "ok": [
      "im Chor zu singen"
     ]
    },
    {
     "q": "Lädst du gern Gäste ein?",
     "pre": "Ja, ich finde es super,",
     "end": ".",
     "ok": [
      "Gäste einzuladen"
     ]
    },
    {
     "q": "Malst du gern?",
     "pre": "Ja, ich finde es super,",
     "end": ".",
     "ok": [
      "zu malen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Was machst du gern?",
  "intro": "Antworte laut: Ja, ich finde es super, … zu …",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "x",
      "bike",
      "Fährst du gern Fahrrad?"
     ]
    ],
    "say": "Ja, ich finde es super, Fahrrad {t:zu fahren}."
   },
   {
    "cue": [
     [
      "x",
      "chef-hat",
      "Backst du gern Kuchen?"
     ]
    ],
    "say": "Ja, ich finde es super, Kuchen {t:zu backen}."
   },
   {
    "cue": [
     [
      "x",
      "sunrise",
      "Stehst du gern früh auf?"
     ]
    ],
    "say": "Ja, ich finde es super, früh {t:aufzustehen}."
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Lernst du gern neue Leute kennen?"
     ]
    ],
    "say": "Ja, ich finde es super, neue Leute {t:kennenzulernen}."
   },
   {
    "cue": [
     [
      "x",
      "tent",
      "Gehst du gern zelten?"
     ]
    ],
    "say": "Ja, ich finde es super, zelten {t:zu gehen}."
   },
   {
    "cue": [
     [
      "x",
      "flower",
      "Arbeitest du gern im Garten?"
     ]
    ],
    "say": "Ja, ich finde es super, im Garten {t:zu arbeiten}."
   },
   {
    "cue": [
     [
      "x",
      "shopping-bag",
      "Kaufst du gern auf dem Markt ein?"
     ]
    ],
    "say": "Ja, ich finde es super, auf dem Markt {t:einzukaufen}."
   },
   {
    "cue": [
     [
      "x",
      "camera",
      "Fotografierst du gern?"
     ]
    ],
    "say": "Ja, ich finde es super, {t:zu fotografieren}."
   },
   {
    "cue": [
     [
      "x",
      "languages",
      "Sprichst du gern Deutsch?"
     ]
    ],
    "say": "Ja, ich finde es super, Deutsch {t:zu sprechen}."
   }
  ]
 },
 "source": {
  "chapter": 73,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room() + `<g>${[[70, 70, 'die'], [110, 56, 'akk'], [430, 64, 'nom'], [470, 80, 'dat']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="22" fill="var(--${c})"/><path d="M${x} ${y + 22}q4 30 -4 60" stroke="var(--ink)" stroke-width="1.5" fill="none"/>`).join('')}</g>
<path d="M140 30q60 30 120 0t120 0" stroke="var(--line)" stroke-width="2" fill="none"/>${[160, 200, 240, 280, 320, 360].map((x, i) => `<path d="M${x} ${34 + (i % 2) * 6}l10 16l10 -16z" fill="var(--${['die', 'nom', 'akk', 'dat', 'die', 'nom'][i]})"/>`).join('')}` +
    K.shadow(160) + K.shadow(270) + K.shadow(380) +
    K.person({ x: 160, shirt: 'var(--die)', skin: 1, hair: 'long', hc: 'var(--hair2)', armL: 'up', armR: 'wave', face: 'open' }) +
    K.person({ x: 270, shirt: 'var(--akk)', skin: 4, hair: 'short', hc: 'var(--hair4)', armR: 'up', face: 'open', extra: K.cup(12, -186) }) +
    K.person({ x: 380, shirt: 'var(--nom)', skin: 3, hair: 'curly', hc: 'var(--hair2)', armL: 'wave', armR: 'up', face: 'open' }),
    'Eine Party mit Luftballons und Girlande: drei Freunde feiern zusammen.') }));
