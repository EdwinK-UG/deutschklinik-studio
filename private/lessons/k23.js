/* Kapitel 23 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 23,
 "level": "A2",
 "group": "Dativ und Akkusativ im Satz",
 "title": "Verben mit Dativ",
 "kicker": "Ich helfe dir, und das gefällt mir.",
 "intro": "Bei einigen Verben steht die zweite Person nicht im Akkusativ, sondern im Dativ: helfen, danken, antworten … Bei anderen ist die Sache das Subjekt und die Person steht im Dativ: Das Lied gefällt mir. Diese Verben lernst du am besten mit ihrem Fall zusammen.",
 "hero": "{n:Lukas} hilft {d:der Nachbarin}. {n:Sie} dankt {d:ihm}.",
 "lemmas": {
  "hilft": "helfen",
  "helfe": "helfen",
  "dankt": "danken",
  "danke": "danken",
  "gefällt": "gefallen",
  "gefallen": "gefallen",
  "gehört": "gehören",
  "schmeckt": "schmecken",
  "passt": "passen",
  "steht": "stehen",
  "tut": "tun",
  "Nachbarin": "Nachbarin",
  "hören": "zuhören",
  "antwortet": "antworten",
  "gratulieren": "gratulieren"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Zwei Gruppen von Verben mit Dativ",
   "min": "15rem",
   "items": [
    {
     "t": "Person + Person",
     "k": "d",
     "icon": "hand-helping",
     "s": "Subjekt (Nominativ) + Person (Dativ)",
     "p": "Eine Person macht etwas für oder mit einer anderen Person. Für diese andere Person brauchst du den Dativ. Ein Akkusativ-Objekt gibt es nicht.",
     "ex": "{n:Die Kinder} gratulieren {d:der Lehrerin}. {n:Ich} glaube {d:dir}."
    },
    {
     "t": "Sache + Person",
     "k": "b",
     "icon": "heart",
     "s": "Sache (Nominativ) + Person (Dativ)",
     "p": "Hier ist oft eine Sache das Subjekt. Die Person, die etwas schön, lecker oder passend findet, steht im Dativ.",
     "ex": "{n:Der Kuchen} schmeckt {d:dem Opa}. {n:Die Schuhe} passen {d:mir}."
    }
   ]
  },
  {
   "type": "slots",
   "title": "So sind die Sätze gebaut",
   "rows": [
    [
     [
      "Malik",
      "n",
      "Nominativ"
     ],
     [
      "hilft",
      "v",
      "Position 2"
     ],
     [
      "der Nachbarin",
      "d",
      "Dativ"
     ]
    ],
    [
     [
      "Die Torte",
      "n",
      "Nominativ"
     ],
     [
      "schmeckt",
      "v",
      "Position 2"
     ],
     [
      "den Gästen",
      "d",
      "Dativ"
     ]
    ],
    [
     [
      "Den Gästen",
      "d",
      "Position 1"
     ],
     [
      "schmeckt",
      "v",
      "Position 2"
     ],
     [
      "die Torte",
      "n",
      "Nominativ"
     ]
    ]
   ],
   "note": "Das Verb steht auf Position 2. Der Dativ kann auch auf Position 1 stehen, dann folgt das Subjekt nach dem Verb. Das Verb passt immer zum Subjekt: Die Torte schmeck<b>t</b> – die Kekse schmeck<b>en</b>."
  },
  {
   "type": "verbs",
   "title": "Gruppe 1: Person (Nominativ) + Person (Dativ)",
   "pattern": "jemandem (Dativ) …",
   "items": [
    [
     "antworten",
     "Der Schüler antwortet {d:der Lehrerin}."
    ],
    [
     "danken",
     "Wir danken {d:Ihnen} für die Hilfe."
    ],
    [
     "glauben",
     "Ich glaube {d:dir} kein Wort!"
    ],
    [
     "gratulieren",
     "Alle gratulieren {d:dem Brautpaar}."
    ],
    [
     "helfen",
     "Hilfst du {d:mir} beim Umzug?"
    ],
    [
     "zuhören",
     "Die Kinder hören {d:dem Clown} zu."
    ],
    [
     "folgen",
     "Folgen Sie {d:dem Wegweiser}!"
    ],
    [
     "vertrauen",
     "Ich vertraue {d:meiner Schwester}."
    ]
   ]
  },
  {
   "type": "verbs",
   "title": "Gruppe 2: Sache (Nominativ) + Person (Dativ)",
   "pattern": "etwas … jemandem (Dativ)",
   "items": [
    [
     "gefallen",
     "Die Musik gefällt {d:meinem Vater}."
    ],
    [
     "gehören",
     "Das Handy gehört {d:der Lehrerin}."
    ],
    [
     "passen",
     "Die Hose passt {d:dir} nicht mehr."
    ],
    [
     "passen (Termin)",
     "Passt {d:dir} Montag um zehn?"
    ],
    [
     "schmecken",
     "Schmeckt {d:euch} die Pizza?"
    ],
    [
     "stehen",
     "Das Grün steht {d:dir} super."
    ],
    [
     "wehtun",
     "Der Rücken tut {d:meinem Opa} weh."
    ]
   ]
  },
  {
   "type": "note",
   "title": "Lernen statt raten",
   "text": "Die Bedeutung zeigt nicht, welchen Fall ein Verb braucht: Ich frage {a:dich} (Akkusativ), aber ich antworte {d:dir} (Dativ). Ich besuche {a:dich}, aber ich helfe {d:dir}. Lerne deshalb immer: helfen + Dativ, danken + Dativ …"
  },
  {
   "type": "note",
   "title": "stehen und passen",
   "text": "Bei Kleidung heißt stehen: Stil oder Farbe sehen an einer Person gut aus. Die Jacke steht {d:dir} = Sie sieht an dir gut aus. Passen heißt: Die Größe ist richtig. Die Jacke passt {d:dir} = Sie ist nicht zu groß und nicht zu klein."
  },
  {
   "type": "grid",
   "title": "Feste Ausdrücke mit Dativ",
   "head": [
    "Ausdruck",
    "Beispiel"
   ],
   "rows": [
    [
     "es tut jemandem leid",
     "Es tut {d:mir} leid, ich komme zu spät."
    ],
    [
     "es geht jemandem gut/schlecht",
     "Wie geht es {d:Ihnen}? – Es geht {d:mir} gut."
    ],
    [
     "etwas tut jemandem weh",
     "Mein Knie tut {d:mir} weh."
    ],
    [
     "es passt jemandem",
     "Um acht? Das passt {d:uns} gut."
    ]
   ],
   "foot": "Bei diesen Ausdrücken ist das Subjekt oft einfach <b>es</b> oder eine Sache. Die Person steht im Dativ."
  },
  {
   "type": "merk",
   "text": "Warum „Ich helfe {d:dir}“? Weil helfen ein Dativ-Verb ist: {n:Wer} hilft? – {n:ich}. {d:Wem} helfe ich? – {d:dir}."
  },
  {
   "type": "note",
   "title": "antworten oder beantworten?",
   "text": "antworten + Dativ (Person): Ich antworte {d:dem Lehrer}. beantworten + Akkusativ (Sache): Ich beantworte {a:die Frage}."
  },
  {
   "type": "note",
   "title": "Partnerseite: zusammen eine Geschichte erzählen",
   "text": "Ihr erzählt zu zweit die Geschichte vom neuen Musiker im Haus. Partner A baut die Sätze mit ungerader Nummer (1, 3, 5 …), Partner B die Sätze mit gerader Nummer (2, 4, 6 …). Die andere Person kontrolliert. Hier kannst du beide Teile allein schreiben. Achte auf Nominativ, Akkusativ und Dativ – bei zwei Objekten kommt die Person (Dativ) vor der Sache (Akkusativ)."
  }
 ],
 "examples": [
  "{n:Ich} helfe {d:dir} gern.",
  "{n:Der Film} hat {d:uns} gut gefallen.",
  "Wem gehört {n:der Schlüssel}? – {n:Er} gehört {d:mir}.",
  "{n:Alle} hören {d:dem Erzähler} zu.",
  "{n:Das Kleid} steht {d:dir} super!",
  "Es tut {d:mir} leid.",
  "Wir gratulieren {d:euch} zur Hochzeit!"
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "type",
   "title": "Wer hilft wem?",
   "instr": "Schreib Sätze im Präsens. Die Person im Dativ steht nach dem Verb.",
   "source": {
    "chapter": 23,
    "exercise": "1"
   },
   "items": [
    {
     "q": "die Schülerin • antworten • der Lehrer",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Schülerin antwortet dem Lehrer"
     ]
    },
    {
     "q": "die Freunde (Pl.) • gratulieren • die Braut",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Freunde gratulieren der Braut"
     ]
    },
    {
     "q": "der Enkel • helfen • die Oma",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Enkel hilft der Oma"
     ]
    },
    {
     "q": "die Studenten (Pl.) • zuhören • die Professorin",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Studenten hören der Professorin zu"
     ]
    },
    {
     "q": "das Mädchen • danken • der Busfahrer",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Mädchen dankt dem Busfahrer"
     ]
    },
    {
     "q": "der Polizist • glauben • das Kind",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Polizist glaubt dem Kind"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Mit gefallen, schmecken, passen …",
   "instr": "Schreib Sätze im Präsens. Beginne mit der Sache (Nominativ). Achte auf die Verbform: Singular oder Plural?",
   "source": {
    "chapter": 23,
    "exercise": "2"
   },
   "items": [
    {
     "q": "das Kleid • gefallen • die Braut",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Kleid gefällt der Braut"
     ]
    },
    {
     "q": "der Kaffee • schmecken • der Opa • nicht",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Kaffee schmeckt dem Opa nicht"
     ]
    },
    {
     "q": "die Stiefel (Pl.) • passen • das Kind • gut",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Stiefel passen dem Kind gut"
     ]
    },
    {
     "q": "das Fahrrad • gehören • die Nachbarin",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Fahrrad gehört der Nachbarin"
     ]
    },
    {
     "q": "der Hut • stehen • der Großvater • sehr gut",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Hut steht dem Großvater sehr gut"
     ]
    },
    {
     "q": "die Bilder (Pl.) • gefallen • die Besucher (Pl.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Bilder gefallen den Besuchern"
     ]
    },
    {
     "q": "der Rücken • wehtun • die Lehrerin",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Rücken tut der Lehrerin weh"
     ]
    },
    {
     "q": "die Pizza • schmecken • die Kinder (Pl.) • sehr",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Pizza schmeckt den Kindern sehr"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Was machst du?",
   "instr": "Reagiere mit antworten, danken, glauben, gratulieren, helfen oder zuhören. Schreib nur das Verb und das Pronomen im Dativ (bei zuhören auch zu).",
   "source": {
    "chapter": 23,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Die Lehrerin stellt mir eine Frage.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "antworte ihr"
     ]
    },
    {
     "q": "Mein Nachbar hat mein Paket angenommen.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "danke ihm"
     ]
    },
    {
     "q": "Meine Schwester sagt nie etwas Falsches.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "glaube ihr"
     ]
    },
    {
     "q": "Jonas und Lena heiraten heute.",
     "pre": "Wir",
     "end": ".",
     "ok": [
      "gratulieren ihnen"
     ]
    },
    {
     "q": "Dein Koffer ist zu schwer.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "helfe dir"
     ]
    },
    {
     "q": "Die Oma liest eine Geschichte vor.",
     "pre": "Die Enkel",
     "end": ".",
     "ok": [
      "hören ihr zu"
     ]
    },
    {
     "q": "Ihr habt die Prüfung bestanden!",
     "pre": "Wir",
     "end": ".",
     "ok": [
      "gratulieren euch"
     ]
    }
   ]
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Es tut … leid",
   "instr": "Wem tut es leid? Schreib einen Satz mit „Es tut … leid“ und einem Pronomen im Dativ (mir, dir, ihm …).",
   "source": {
    "chapter": 23,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Ich komme leider zu spät.",
     "pre": "",
     "end": ".",
     "ok": [
      "Es tut mir leid",
      "Mir tut es leid"
     ]
    },
    {
     "q": "Mein Bruder hat dein Glas kaputt gemacht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Es tut ihm leid",
      "Ihm tut es leid"
     ]
    },
    {
     "q": "Meine Kollegen haben den Termin vergessen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Es tut ihnen leid",
      "Ihnen tut es leid"
     ]
    },
    {
     "q": "Meine Nachbarin war gestern sehr laut.",
     "pre": "",
     "end": ".",
     "ok": [
      "Es tut ihr leid",
      "Ihr tut es leid"
     ]
    },
    {
     "q": "Du hast die Tür nicht abgeschlossen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Es tut dir leid",
      "Dir tut es leid"
     ]
    },
    {
     "q": "Wir haben deine Nachricht nicht gelesen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Es tut uns leid",
      "Uns tut es leid"
     ]
    },
    {
     "q": "Das Kind hat deinen Ball verloren.",
     "pre": "",
     "end": ".",
     "ok": [
      "Es tut ihm leid",
      "Ihm tut es leid"
     ]
    },
    {
     "q": "Ihr habt das Fenster offen gelassen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Es tut euch leid",
      "Euch tut es leid"
     ]
    }
   ]
  },
  {
   "id": "u8",
   "type": "type",
   "title": "Sag es mit einem Dativ-Verb",
   "instr": "Sag es anders mit einem Dativ-Verb: passen, gefallen, stehen, gehören, wehtun, schmecken oder schlecht gehen. Der Satzanfang ist schon da. Behalte Wörter wie super oder leider.",
   "source": {
    "chapter": 23,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Am Samstag habe ich leider keine Zeit.",
     "pre": "Der Samstag",
     "end": ".",
     "ok": [
      "passt mir leider nicht",
      "passt mir nicht"
     ]
    },
    {
     "q": "Wir finden Leipzig toll.",
     "pre": "Leipzig",
     "end": ".",
     "ok": [
      "gefällt uns",
      "gefällt uns gut",
      "gefällt uns sehr",
      "gefällt uns sehr gut",
      "gefällt uns toll"
     ]
    },
    {
     "q": "Malik ist krank.",
     "pre": "Malik",
     "end": ".",
     "ok": [
      "geht es schlecht",
      "geht es sehr schlecht"
     ]
    },
    {
     "q": "Der Kuchen ist super!",
     "pre": "Der Kuchen",
     "end": "!",
     "ok": [
      "schmeckt super",
      "schmeckt mir super",
      "schmeckt uns super"
     ]
    },
    {
     "q": "Das ist nicht mein Schlüssel.",
     "pre": "Der Schlüssel",
     "end": ".",
     "ok": [
      "gehört mir nicht"
     ]
    },
    {
     "q": "Die Schuhe sind mir zu groß.",
     "pre": "Die Schuhe",
     "end": ".",
     "ok": [
      "passen mir nicht",
      "passen mir leider nicht"
     ]
    },
    {
     "q": "Ich habe Zahnschmerzen.",
     "pre": "Der Zahn",
     "end": ".",
     "ok": [
      "tut mir weh"
     ]
    },
    {
     "q": "Deine Brille sieht toll aus.",
     "pre": "Deine Brille",
     "end": ".",
     "ok": [
      "steht dir",
      "steht dir toll",
      "steht dir gut",
      "steht dir sehr gut",
      "steht dir super"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "fill",
   "title": "Mein Mitbewohner Femi",
   "instr": "Nominativ, Akkusativ oder Dativ? Ergänze die Personalpronomen.",
   "source": {
    "chapter": 23,
    "exercise": "6"
   },
   "items": [
    "Das ist Femi. [[Er]] ist mein Mitbewohner, und ich mag [[ihn]] sehr.",
    "Ich höre seine Musik gern – sie gefällt [[mir]] gut. Und sein Essen? Das schmeckt [[mir]] auch super.",
    "[[Er]] kocht jeden Sonntag für uns beide. Die Küche gehört [[uns]] beiden, aber meistens räumt [[er]] sie auf.",
    "Wenn ich Probleme habe, hilft er [[mir]], und ich danke [[ihm]] dann mit einem Kuchen.",
    "Femi hat eine Freundin, Ama. Ich kenne [[sie]] schon lange. Am Wochenende besucht er [[sie]] in Hamburg.",
    "Ama hat morgen Geburtstag. Ich gratuliere [[ihr]] per Video. Ein grüner Pullover steht [[ihr]] bestimmt gut – ich schicke [[ihn]] ihr heute."
   ],
   "perGap": true
  },
  {
   "id": "u9",
   "type": "type",
   "title": "Nominativ, Akkusativ oder Dativ?",
   "instr": "Schreib Sätze im Präsens. Das erste Nomen ist das Subjekt. Bei zwei Objekten steht die Person (Dativ) vor der Sache (Akkusativ).",
   "source": {
    "chapter": 23,
    "exercise": "7"
   },
   "items": [
    {
     "q": "der Trainer • die Spielerin • ein Ball • zuwerfen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Trainer wirft der Spielerin einen Ball zu"
     ]
    },
    {
     "q": "die Spielerin • der Trainer • zuhören",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Spielerin hört dem Trainer zu"
     ]
    },
    {
     "q": "der Bäcker • die Kundin • das Brot • einpacken",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Bäcker packt der Kundin das Brot ein"
     ]
    },
    {
     "q": "das Brot • die Kundin • schmecken",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Brot schmeckt der Kundin"
     ]
    },
    {
     "q": "der Gast • die Rezeptionistin • fragen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Gast fragt die Rezeptionistin"
     ]
    },
    {
     "q": "die Rezeptionistin • der Gast • antworten",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Rezeptionistin antwortet dem Gast"
     ]
    },
    {
     "q": "die Tante • das Baby • ein Lied • vorsingen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Tante singt dem Baby ein Lied vor"
     ]
    },
    {
     "q": "das Lied • das Baby • gefallen",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Lied gefällt dem Baby"
     ]
    },
    {
     "q": "die Verkäuferin • der Mann • eine Krawatte • zeigen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Verkäuferin zeigt dem Mann eine Krawatte"
     ]
    },
    {
     "q": "die Krawatte • der Mann • stehen • gut",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Krawatte steht dem Mann gut"
     ]
    },
    {
     "q": "die Studentin • der Professor • eine Frage • stellen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Studentin stellt dem Professor eine Frage"
     ]
    },
    {
     "q": "der Professor • die Frage • beantworten",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Professor beantwortet die Frage"
     ]
    },
    {
     "q": "der Bauch • das Kind • wehtun",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Bauch tut dem Kind weh"
     ]
    },
    {
     "q": "der Vater • das Kind • ein Tee • kochen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Vater kocht dem Kind einen Tee"
     ]
    },
    {
     "q": "die Firma • die Mitarbeiterin • ein Laptop (der) • geben",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Firma gibt der Mitarbeiterin einen Laptop"
     ]
    },
    {
     "q": "der Laptop • die Firma • gehören",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Laptop gehört der Firma"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Dativ oder Akkusativ?",
   "instr": "Das Verb entscheidet. Wähle die richtige Form.",
   "source": {
    "chapter": 23,
    "exercise": "7"
   },
   "items": [
    "Ich besuche ((meinen|meinem)) Opa und helfe ((ihm|ihn)) im Garten.",
    "Kannst du ((mir|mich)) bitte zuhören?",
    "Wir fragen ((die|der)) Lehrerin, und sie antwortet ((uns|wir)) sofort.",
    "Das Auto gehört ((meiner|meine)) Schwester.",
    "Die neue Brille steht ((dir|dich)) gut.",
    "Ich glaube ((dem|den)) Zeugen nicht. Er lügt!",
    "Hast du ((deinen|deinem)) Bruder schon angerufen?",
    "Wir danken ((Ihnen|Sie)) für die Einladung.",
    "Die Pommes schmecken ((den|die)) Kindern super.",
    "Ich liebe ((dich|dir)), und du gefällst ((mir|mich)) sehr."
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "cases",
   "title": "Wer? Wem? Was?",
   "instr": "Tippe auf jeden markierten Teil, bis der richtige Fall erscheint. Achtung: Oft ist die Sache das Subjekt!",
   "source": {
    "chapter": 23,
    "exercise": "7"
   },
   "items": [
    "{n:Die Suppe} schmeckt {d:dem Gast}.",
    "{n:Der Gast} isst {a:die Suppe}.",
    "{d:Mir} tut {n:der Kopf} weh.",
    "{n:Wir} gratulieren {d:dem Chef}.",
    "Gehört {n:die Tasche} {d:dir}?",
    "{n:Ich} rufe {a:die Ärztin} an.",
    "{n:Die Kinder} hören {d:dem Vater} zu.",
    "{n:Das Kleid} steht {d:meiner Tante} gut."
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Wie findest du …?",
   "instr": "Antworte mit gefallen: „… gefällt mir gut“ oder „… gefallen mir gut“.",
   "source": {
    "chapter": 23,
    "training": "Verben mit Dativ"
   },
   "items": [
    {
     "q": "Wie findest du den Rucksack?",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Rucksack gefällt mir gut",
      "Er gefällt mir gut"
     ]
    },
    {
     "q": "Wie findest du die Sonnenbrille?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Sonnenbrille gefällt mir gut",
      "Sie gefällt mir gut"
     ]
    },
    {
     "q": "Wie findest du das Sofa?",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Sofa gefällt mir gut",
      "Es gefällt mir gut"
     ]
    },
    {
     "q": "Wie findest du die Vorhänge?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Vorhänge gefallen mir gut",
      "Sie gefallen mir gut"
     ]
    },
    {
     "q": "Wie findest du den Teppich?",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Teppich gefällt mir gut",
      "Er gefällt mir gut"
     ]
    },
    {
     "q": "Wie findest du die Lampe?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Lampe gefällt mir gut",
      "Sie gefällt mir gut"
     ]
    },
    {
     "q": "Wie findest du die Stühle?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Stühle gefallen mir gut",
      "Sie gefallen mir gut"
     ]
    },
    {
     "q": "Wie findest du das Bild?",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Bild gefällt mir gut",
      "Es gefällt mir gut"
     ]
    }
   ]
  },
  {
   "id": "p3-1",
   "type": "type",
   "title": "Partner A: Der neue Musiker (Sätze 1, 3, 5 …)",
   "instr": "Bau die Sätze im Präsens. Das erste Nomen ist das Subjekt (bei „am Abend“ und „am Sonntag“: Beginne mit der Zeit).",
   "source": {
    "partner": "P3",
    "exercise": "A1–A11"
   },
   "items": [
    {
     "q": "1 · der Hausmeister • begrüßen • der Musiker",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Hausmeister begrüßt den Musiker"
     ]
    },
    {
     "q": "3 · die Studentin • sehen • der Papagei",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Studentin sieht den Papagei"
     ]
    },
    {
     "q": "5 · der Musiker • zeigen • die Studentin • der Papagei",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Musiker zeigt der Studentin den Papagei"
     ]
    },
    {
     "q": "7 · der Papagei • fressen • die Pflanze",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Papagei frisst die Pflanze"
     ]
    },
    {
     "q": "9 · die Studentin • danken • der Musiker",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Studentin dankt dem Musiker"
     ]
    },
    {
     "q": "11 · das Lied • gefallen • die Nachbarn (Pl.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Lied gefällt den Nachbarn"
     ]
    },
    {
     "q": "13 · die Ohren (Pl.) • wehtun • die Oma im ersten Stock",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Ohren tun der Oma im ersten Stock weh"
     ]
    },
    {
     "q": "15 · der Musiker • lesen • der Brief",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Musiker liest den Brief"
     ]
    },
    {
     "q": "17 · am Sonntag • besuchen • der Musiker • die Oma",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Sonntag besucht der Musiker die Oma"
     ]
    },
    {
     "q": "19 · die Oma • servieren • der Musiker • ein Kuchen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Oma serviert dem Musiker einen Kuchen"
     ]
    },
    {
     "q": "21 · die Oma • geben • der Papagei • ein Stück Kuchen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Oma gibt dem Papagei ein Stück Kuchen"
     ]
    }
   ]
  },
  {
   "id": "p3-2",
   "type": "type",
   "title": "Partner B: Der neue Musiker (Sätze 2, 4, 6 …)",
   "instr": "Bau die Sätze im Präsens. Das erste Nomen ist das Subjekt. Die Person im Dativ steht vor der Sache im Akkusativ.",
   "source": {
    "partner": "P3",
    "exercise": "B1–B10"
   },
   "items": [
    {
     "q": "2 · der Musiker • geben • der Hausmeister • die Hand",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Musiker gibt dem Hausmeister die Hand"
     ]
    },
    {
     "q": "4 · der Papagei • gefallen • die Studentin • sehr",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Papagei gefällt der Studentin sehr"
     ]
    },
    {
     "q": "6 · die Studentin • bringen • der Musiker • eine Pflanze",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Studentin bringt dem Musiker eine Pflanze"
     ]
    },
    {
     "q": "8 · der Musiker • kaufen • die Studentin • eine neue Pflanze",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Musiker kauft der Studentin eine neue Pflanze"
     ]
    },
    {
     "q": "10 · am Abend • spielen • der Musiker • ein Lied",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Abend spielt der Musiker ein Lied"
     ]
    },
    {
     "q": "12 · die Nachbarn (Pl.) • applaudieren • der Musiker",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Nachbarn applaudieren dem Musiker"
     ]
    },
    {
     "q": "14 · die Oma • schreiben • der Musiker • ein Brief",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Oma schreibt dem Musiker einen Brief"
     ]
    },
    {
     "q": "16 · der Musiker • antworten • die Oma",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Musiker antwortet der Oma"
     ]
    },
    {
     "q": "18 · der Musiker • schenken • die Oma • eine CD",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Musiker schenkt der Oma eine CD"
     ]
    },
    {
     "q": "20 · der Kuchen • schmecken • der Musiker • super",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Kuchen schmeckt dem Musiker super"
     ]
    },
    {
     "q": "22 · die Oma • einladen • der Musiker • jeden Sonntag",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Oma lädt den Musiker jeden Sonntag ein"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Wie findest du …?",
  "intro": "Antworte laut mit gefallen. Achte auf Singular (gefällt) und Plural (gefallen).",
  "altLabel": "Mit Pronomen",
  "items": [
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Wie findest du …?"
     ],
     [
      "n",
      "backpack",
      "den Rucksack"
     ]
    ],
    "say": "{n:Der Rucksack} gefällt {d:mir} gut.",
    "alt": "{n:Er} gefällt {d:mir} gut."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Wie findest du …?"
     ],
     [
      "n",
      "glasses",
      "die Sonnenbrille"
     ]
    ],
    "say": "{n:Die Sonnenbrille} gefällt {d:mir} gut.",
    "alt": "{n:Sie} gefällt {d:mir} gut."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Wie findest du …?"
     ],
     [
      "n",
      "sofa",
      "das Sofa"
     ]
    ],
    "say": "{n:Das Sofa} gefällt {d:mir} gut.",
    "alt": "{n:Es} gefällt {d:mir} gut."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Wie findest du …?"
     ],
     [
      "n",
      "blinds",
      "die Vorhänge"
     ]
    ],
    "say": "{n:Die Vorhänge} gefallen {d:mir} gut.",
    "alt": "{n:Sie} gefallen {d:mir} gut."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Wie findest du …?"
     ],
     [
      "n",
      "square",
      "den Teppich"
     ]
    ],
    "say": "{n:Der Teppich} gefällt {d:mir} gut.",
    "alt": "{n:Er} gefällt {d:mir} gut."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Wie findest du …?"
     ],
     [
      "n",
      "lamp",
      "die Lampe"
     ]
    ],
    "say": "{n:Die Lampe} gefällt {d:mir} gut.",
    "alt": "{n:Sie} gefällt {d:mir} gut."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Wie findest du …?"
     ],
     [
      "n",
      "armchair",
      "die Stühle"
     ]
    ],
    "say": "{n:Die Stühle} gefallen {d:mir} gut.",
    "alt": "{n:Sie} gefallen {d:mir} gut."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Wie findest du …?"
     ],
     [
      "n",
      "image",
      "das Bild"
     ]
    ],
    "say": "{n:Das Bild} gefällt {d:mir} gut.",
    "alt": "{n:Es} gefällt {d:mir} gut."
   }
  ]
 },
 "source": {
  "chapter": 23,
  "partners": [
   "P3"
  ]
 },
 "exercisePaging": true
}, { art: K => K.svg(K.street() + K.shadow(160) + K.shadow(360) +
    K.person({ x: 160, shirt: 'var(--dat)', dress: 'var(--dat)', skin: 3, hair: 'bun', hc: 'var(--hair1)', glasses: true, armR: 'chest', face: 'open' }) +
    K.person({ x: 360, shirt: 'var(--nom)', skin: 1, hair: 'short', armL: 'down', armR: 'down',
      extra: '<path d="M-38 -76h22l3 36h-28z" fill="var(--card)" stroke="var(--line)" stroke-width="1.5"/><path d="M-33 -76q6 -12 12 0" stroke="var(--ink)" stroke-width="2" fill="none"/><circle cx="-27" cy="-82" r="6" fill="var(--das)"/>' +
        '<path d="M16 -76h22l3 36h-28z" fill="var(--sun)" stroke="var(--line)" stroke-width="1.5"/><path d="M21 -76q6 -12 12 0" stroke="var(--ink)" stroke-width="2" fill="none"/><rect x="22" y="-90" width="6" height="16" fill="var(--die)"/>' }) +
    K.bubble(140, 98, 'Ich *danke* Ihnen!', { tail: 'c' }) + K.bubble(370, 112, 'Ich *helfe* Ihnen gern!', { tail: 'c' }),
    'Ein junger Mann trägt Einkaufstaschen für eine ältere Nachbarin. Sie sagt: Ich danke Ihnen!') }));
