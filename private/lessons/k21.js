/* Kapitel 21 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 21,
 "level": "A1",
 "group": "Wer, wen, wem? Akkusativ und Dativ",
 "title": "Personalpronomen im Akkusativ und Dativ",
 "kicker": "Ich rufe dich an – du hilfst mir.",
 "intro": "Auch Pronomen haben Fälle. Statt „den Nachbarn“ sagst du „ihn“, statt „dem Nachbarn“ sagst du „ihm“. Welchen Fall du brauchst, sagen dir das Verb oder die Präposition.",
 "hero": "Siehst du {a:mich}? – Ja, ich sehe {a:dich}!",
 "lemmas": {
  "mich": "ich",
  "mir": "ich",
  "dich": "du",
  "dir": "du",
  "ihn": "er",
  "ihm": "er",
  "uns": "wir",
  "euch": "ihr",
  "ihnen": "sie",
  "Ihnen": "Sie",
  "Siehst": "sehen",
  "sehe": "sehen",
  "hilfst": "helfen",
  "rufe": "anrufen",
  "gefällt": "gefallen",
  "geht": "gehen"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Alle Formen auf einen Blick",
   "head": [
    "Nominativ",
    "Akkusativ (wen? was?)",
    "Dativ (wem?)"
   ],
   "rows": [
    [
     "ich",
     "{a:mich}",
     "{d:mir}"
    ],
    [
     "du",
     "{a:dich}",
     "{d:dir}"
    ],
    [
     "er",
     "{a:ihn}",
     "{d:ihm}"
    ],
    [
     "sie",
     "{a:sie}",
     "{d:ihr}"
    ],
    [
     "es",
     "{a:es}",
     "{d:ihm}"
    ],
    [
     "wir",
     "{a:uns}",
     "{d:uns}"
    ],
    [
     "ihr",
     "{a:euch}",
     "{d:euch}"
    ],
    [
     "sie (Plural)",
     "{a:sie}",
     "{d:ihnen}"
    ],
    [
     "Sie (formell)",
     "{a:Sie}",
     "{d:Ihnen}"
    ]
   ],
   "hl": [
    5,
    6
   ],
   "foot": "Bei <b>wir</b> und <b>ihr</b> sind Akkusativ und Dativ gleich: uns, euch. Bei <b>es</b> ist der Dativ wie bei er: ihm. Das formelle <b>Sie</b> schreibst du in jedem Fall groß: Sie, Ihnen."
  },
  {
   "type": "cards",
   "title": "Das Pronomen ersetzt das Nomen",
   "min": "14rem",
   "items": [
    {
     "t": "Akkusativ",
     "k": "ac",
     "icon": "target",
     "s": "wen? was?",
     "p": "Ist das Nomen ein Akkusativ-Objekt, steht auch das Pronomen im Akkusativ.",
     "ex": "Malik besucht {a:den Opa}. → Er besucht {a:ihn}. Der Opa erwartet {a:die Enkelin}. → Er erwartet {a:sie}."
    },
    {
     "t": "Dativ",
     "k": "d",
     "icon": "hand-heart",
     "s": "wem?",
     "p": "Ist das Nomen im Dativ, zum Beispiel nach <b>mit</b>, steht auch das Pronomen im Dativ.",
     "ex": "Lena spielt mit {d:dem Hund}. → Sie spielt mit {d:ihm}. Jonas tanzt mit {d:der Lehrerin}. → Er tanzt mit {d:ihr}."
    }
   ],
   "foot": "Das Pronomen hängt vom Artikel ab: der Löffel → er/ihn/ihm, die Gabel → sie/sie/ihr, das Messer → es/es/ihm – auch bei Dingen."
  },
  {
   "type": "grid",
   "title": "Artikel und Pronomen haben die gleiche Endung",
   "head": [
    "",
    "Nominativ",
    "Akkusativ",
    "Dativ"
   ],
   "rows": [
    [
     "maskulin",
     "de{e:r} Ball → e{e:r}",
     "de{e:n} Ball → ih{e:n}",
     "de{e:m} Ball → ih{e:m}"
    ],
    [
     "neutral",
     "da{e:s} Buch → e{e:s}",
     "da{e:s} Buch → e{e:s}",
     "de{e:m} Buch → ih{e:m}"
    ],
    [
     "feminin",
     "di{e:e} Uhr → si{e:e}",
     "di{e:e} Uhr → si{e:e}",
     "de{e:r} Uhr → ih{e:r}"
    ],
    [
     "Plural",
     "di{e:e} Schuhe → si{e:e}",
     "di{e:e} Schuhe → si{e:e}",
     "de{e:n} Schuhen → ihne{e:n}"
    ]
   ],
   "foot": "Schau auf den letzten Buchstaben vom Artikel: Er kommt auch ans Ende vom Pronomen."
  },
  {
   "type": "merk",
   "text": "de{e:r} → e{e:r} · de{e:n} → ih{e:n} · de{e:m} → ih{e:m}"
  },
  {
   "type": "cards",
   "title": "Wann Akkusativ, wann Dativ?",
   "min": "14rem",
   "items": [
    {
     "t": "Akkusativ",
     "k": "ac",
     "s": "nach den meisten Verben",
     "p": "sehen, mögen, lieben, brauchen, kennen, fragen, besuchen, anrufen, abholen … und nach <b>für, ohne, durch, gegen, um</b>.",
     "ex": "Ich hole {a:dich} ab. Der Kuchen ist für {a:euch}."
    },
    {
     "t": "Dativ",
     "k": "d",
     "s": "nach einigen Verben",
     "p": "helfen, antworten, danken, gefallen, gehören, passen, schmecken, gratulieren … und nach <b>mit, bei, von, zu, aus, nach, seit</b>.",
     "ex": "Hilfst du {d:mir}? Ich wohne bei {d:ihr}."
    }
   ],
   "foot": "Mehr dazu: Verben mit Dativ und Akkusativ in Kapitel 22, Verben mit Dativ in Kapitel 23, Präpositionen in Kapitel 33 bis 36."
  },
  {
   "type": "grid",
   "title": "mit + Dativ, ohne + Akkusativ",
   "head": [
    "Person",
    "mit … (Dativ)",
    "ohne … (Akkusativ)"
   ],
   "rows": [
    [
     "ich",
     "mit {d:mir}",
     "ohne {a:mich}"
    ],
    [
     "du",
     "mit {d:dir}",
     "ohne {a:dich}"
    ],
    [
     "er / es",
     "mit {d:ihm}",
     "ohne {a:ihn} / ohne {a:es}"
    ],
    [
     "sie",
     "mit {d:ihr}",
     "ohne {a:sie}"
    ],
    [
     "wir",
     "mit {d:uns}",
     "ohne {a:uns}"
    ],
    [
     "ihr",
     "mit {d:euch}",
     "ohne {a:euch}"
    ],
    [
     "sie / Sie",
     "mit {d:ihnen} / {d:Ihnen}",
     "ohne {a:sie} / {a:Sie}"
    ]
   ],
   "foot": "Zwei Präpositionen, zwei Fälle: Kommst du mit {d:mir}? Ohne {a:dich} macht es keinen Spaß!"
  },
  {
   "type": "merk",
   "text": "Das Verb entscheidet: Ich rufe {a:dich} an – du antwortest {d:mir}. Du besuchst {a:mich} – ich danke {d:dir}. Wir brauchen {a:euch} – ihr helft {d:uns}. Der Montag? Der passt {d:mir} gut."
  },
  {
   "type": "note",
   "title": "Wie geht es dir?",
   "text": "In dieser Frage steht die Person im Dativ: Wie geht es {d:dir}? – Danke, es geht {d:mir} gut. Wie geht es {d:Ihrer Mutter}? – Es geht {d:ihr} gut."
  },
  {
   "type": "note",
   "title": "Klein oder groß?",
   "text": "{d:ihnen} = die Leute, die Kinder (Plural). {d:Ihnen} = Sie, die formelle Anrede. Ich helfe {d:ihnen} (den Kindern). – Frau Diallo, ich helfe {d:Ihnen}."
  }
 ],
 "examples": [
  "Ich rufe {a:dich} heute Abend an.",
  "Kannst du {d:mir} kurz helfen?",
  "Wir besuchen {a:euch} am Sonntag.",
  "Das Fahrrad ist neu. Ich mag {a:es} sehr.",
  "Wie geht es {d:Ihnen}, Herr Okoro?",
  "Kommst du mit {d:uns}? Ohne {a:dich} ist es langweilig.",
  "Die Jacke gefällt {d:ihr}, aber sie kauft {a:sie} nicht."
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "match",
   "title": "Frage und Antwort",
   "instr": "Welche Antwort passt? Achte auf das Pronomen.",
   "source": {
    "chapter": 21,
    "exercise": "1"
   },
   "items": [
    {
     "l": "Siehst du mich?",
     "r": "Ja, ich sehe dich."
    },
    {
     "l": "Seht ihr uns?",
     "r": "Ja, wir sehen euch."
    },
    {
     "l": "Sehen Sie mich, Frau Okafor?",
     "r": "Ja, ich sehe Sie."
    },
    {
     "l": "Nimmst du den Schirm mit?",
     "r": "Ja, ich nehme ihn mit."
    },
    {
     "l": "Nimmst du das Ladekabel mit?",
     "r": "Nein, ich nehme es nicht mit."
    },
    {
     "l": "Nimmst du die Fotos mit?",
     "r": "Ja, ich nehme sie mit."
    },
    {
     "l": "Magst du die neue Trainerin?",
     "r": "Ja, ich mag sie sehr."
    },
    {
     "l": "Magst du den Hausmeister?",
     "r": "Nein, ich mag ihn nicht so."
    }
   ]
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Unser Hund Bruno",
   "instr": "Ersetze das Nomen in Klammern durch ein Pronomen im Akkusativ.",
   "source": {
    "chapter": 21,
    "exercise": "2"
   },
   "items": [
    "Seit Montag haben wir einen Hund. Er heißt Bruno, und die Kinder lieben [[ihn]] (den Hund) schon jetzt.",
    "Bruno hat ein rotes Halsband. Lena findet [[es]] (das Halsband) sehr schön.",
    "Unser Garten ist leider sehr klein, aber Bruno mag [[ihn]] (den Garten) trotzdem.",
    "Wir brauchen noch eine Decke für Bruno. Papa möchte [[sie]] (die Decke) morgen kaufen.",
    "Und die Nachbarn? Bruno kennt [[sie]] (die Nachbarn) noch nicht.",
    "Unsere Katze Mimi versteckt sich. Bruno sucht [[sie]] (die Katze) im ganzen Haus."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "strictCase": true,
   "title": "Er macht das auch für …",
   "instr": "Ergänze das Pronomen im Dativ. Achte auf ihnen und Ihnen.",
   "source": {
    "chapter": 21,
    "exercise": "3"
   },
   "items": [
    "Die Oma backt den Enkeln einen Kuchen. Sie backt [[ihnen]] auch Kekse.",
    "Die Ärztin gibt dem Patienten ein Rezept. Sie gibt [[ihm]] auch einen neuen Termin.",
    "Ich koche dir und mir eine Suppe. Und ich mache [[uns]] beiden auch einen Tee.",
    "Jonas schreibt seiner Schwester eine Karte. Er schickt [[ihr]] auch ein Foto.",
    "Wir kaufen dir und deinem Bruder Konzertkarten. Wir schenken [[euch]] auch ein T-Shirt.",
    "Die Trainerin zeigt den Spielerinnen das Stadion. Sie zeigt [[ihnen]] auch die Kabine.",
    "Kato leiht seinem Kind das Tablet. Er leiht [[ihm]] auch die Kopfhörer.",
    "Herr und Frau Ito, der Kellner bringt Ihnen gleich die Karte. Er bringt [[Ihnen]] auch Wasser."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Wie geht es …?",
   "instr": "Antworte positiv mit „es geht … gut“. Schreib den ganzen Satz nach „Danke,“ – mit dem Pronomen im Dativ.",
   "source": {
    "chapter": 21,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Wie geht es deiner Schwester?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht ihr gut",
      "ihr geht es gut"
     ]
    },
    {
     "q": "Wie geht es euch?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht uns gut",
      "uns geht es gut"
     ]
    },
    {
     "q": "Wie geht es Ihnen, Herr Mwangi?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht mir gut",
      "mir geht es gut"
     ]
    },
    {
     "q": "Wie geht es eurem Baby?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht ihm gut",
      "ihm geht es gut"
     ]
    },
    {
     "q": "Wie geht es deinen Großeltern?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht ihnen gut",
      "ihnen geht es gut"
     ]
    },
    {
     "q": "Wie geht es dir und Amara?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht uns gut",
      "uns geht es gut"
     ]
    },
    {
     "q": "Wie geht es Ihrem Hund?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht ihm gut",
      "ihm geht es gut"
     ]
    },
    {
     "q": "Wie geht es Ihrer Chefin?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht ihr gut",
      "ihr geht es gut"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "fill",
   "strictCase": true,
   "title": "In der Arztpraxis",
   "instr": "Ergänze die Pronomen im Dativ. Achte auf Ihnen (formell).",
   "source": {
    "chapter": 21,
    "exercise": "5"
   },
   "items": [
    "(Dr. Osei) Tim, ist Frau Lange schon da? Ich möchte gleich mit [[ihr]] sprechen. Und danach: Können Sie [[mir]] beim Verband helfen?",
    "(Pfleger Tim) Frau Lange, die Ärztin kommt gleich zu [[Ihnen]]. Ich bringe [[Ihnen]] schon mal ein Glas Wasser.",
    "(Frau Lange) Danke! Mein Mann wartet draußen im Auto. Können Sie [[ihm]] bitte sagen, es dauert noch zehn Minuten?",
    "(Pfleger Tim) Natürlich, ich sage es [[ihm]] sofort. Und wo sind Ihre Kinder heute?",
    "(Frau Lange) Bei meiner Mutter. Sie spielt gern mit [[ihnen]].",
    "(Pfleger Tim) Schön. Und wenn Sie später noch Fragen haben, kommen Sie einfach zu [[uns|mir]] an die Anmeldung."
   ],
   "perGap": true
  },
  {
   "id": "u8",
   "type": "type",
   "title": "Mit dir – ohne dich nicht!",
   "instr": "Antworte im Muster: Ja, mit ihm – ohne ihn nicht! Nach mit kommt der Dativ, nach ohne der Akkusativ.",
   "source": {
    "chapter": 21,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Fährst du mit mir zum See?",
     "pre": "Ja,",
     "end": "!",
     "ok": [
      "mit dir ohne dich nicht",
      "mit dir – ohne dich nicht",
      "mit dir - ohne dich nicht",
      "mit dir aber ohne dich nicht",
      "mit dir nicht ohne dich"
     ]
    },
    {
     "q": "Kochst du mit deinem Mitbewohner?",
     "pre": "Ja,",
     "end": "!",
     "ok": [
      "mit ihm ohne ihn nicht",
      "mit ihm – ohne ihn nicht",
      "mit ihm - ohne ihn nicht",
      "mit ihm aber ohne ihn nicht",
      "mit ihm nicht ohne ihn"
     ]
    },
    {
     "q": "Gehst du mit deiner Oma zum Markt?",
     "pre": "Ja,",
     "end": "!",
     "ok": [
      "mit ihr ohne sie nicht",
      "mit ihr – ohne sie nicht",
      "mit ihr - ohne sie nicht",
      "mit ihr aber ohne sie nicht",
      "mit ihr nicht ohne sie"
     ]
    },
    {
     "q": "Spielt ihr mit euren Cousins Fußball?",
     "pre": "Ja,",
     "end": "!",
     "ok": [
      "mit ihnen ohne sie nicht",
      "mit ihnen – ohne sie nicht",
      "mit ihnen - ohne sie nicht",
      "mit ihnen aber ohne sie nicht",
      "mit ihnen nicht ohne sie"
     ]
    },
    {
     "q": "Machst du die Reise mit uns?",
     "pre": "Ja,",
     "end": "!",
     "ok": [
      "mit euch ohne euch nicht",
      "mit euch – ohne euch nicht",
      "mit euch - ohne euch nicht",
      "mit euch aber ohne euch nicht",
      "mit euch nicht ohne euch"
     ]
    },
    {
     "q": "Arbeitest du mit dem neuen Programm?",
     "pre": "Ja,",
     "end": "!",
     "ok": [
      "mit ihm ohne es nicht",
      "mit ihm – ohne es nicht",
      "mit ihm - ohne es nicht",
      "mit ihm aber ohne es nicht",
      "mit ihm nicht ohne es"
     ]
    },
    {
     "q": "Feiern deine Eltern mit dir und deiner Frau?",
     "pre": "Ja,",
     "end": "!",
     "ok": [
      "mit uns ohne uns nicht",
      "mit uns – ohne uns nicht",
      "mit uns - ohne uns nicht",
      "mit uns aber ohne uns nicht",
      "mit uns nicht ohne uns"
     ]
    },
    {
     "q": "Joggst du mit der Musik-App?",
     "pre": "Ja,",
     "end": "!",
     "ok": [
      "mit ihr ohne sie nicht",
      "mit ihr – ohne sie nicht",
      "mit ihr - ohne sie nicht",
      "mit ihr aber ohne sie nicht",
      "mit ihr nicht ohne sie"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Akkusativ oder Dativ?",
   "instr": "Das Verb entscheidet. Wähle das richtige Pronomen.",
   "source": {
    "chapter": 21,
    "exercise": "7"
   },
   "items": [
    "Der Lehrer fragt ((mich|mir)), und ich antworte ((ihm|ihn)).",
    "Wir mögen ((euch|ihr)), und ihr gefallt ((uns|wir)) auch.",
    "Der Koffer ist schwer. Hilfst du ((mir|mich))?",
    "Wir besuchen ((euch|ihr)) am Wochenende.",
    "Danke für das Geschenk! Ich danke ((Ihnen|Sie)) sehr, Frau Weber.",
    "Am Freitag? Das passt ((uns|wir)) gut.",
    "Lisa hat heute Geburtstag. Wir gratulieren ((ihr|sie)).",
    "Kennst du Herrn Okoro? – Ja, ich kenne ((ihn|ihm)) gut.",
    "Die Suppe ist super. Sie schmeckt ((ihm|ihn)) sehr.",
    "Wo ist dein Bruder? Ich brauche ((ihn|ihm)) heute."
   ],
   "perGap": true
  },
  {
   "id": "u9",
   "type": "fill",
   "title": "Eine Mail an Emma",
   "instr": "Ergänze die Personalpronomen im Nominativ, Akkusativ oder Dativ.",
   "source": {
    "chapter": 21,
    "exercise": "7"
   },
   "items": [
    "Liebe Emma, ich habe eine neue Mitbewohnerin! [[Sie]] heißt Wanjiru und kommt aus Kenia.",
    "Ich habe [[sie]] im Deutschkurs kennengelernt. Sie ist sehr lustig.",
    "Letzte Woche hatte ich Fieber. Da hat sie [[mich]] jeden Tag gefragt: „Wie geht es [[dir]]?“",
    "Und ihre Hühnersuppe hat [[mir]] wirklich geholfen!",
    "Wanjiru hat einen Bruder, Kamau. [[Er]] studiert in Leipzig, und sie vermisst [[ihn]] sehr.",
    "Am Samstag besucht er [[sie|uns]], und ich lerne [[ihn]] endlich kennen.",
    "Wir zeigen [[ihm]] die Altstadt und gehen mit [[ihm]] ins Museum.",
    "Hast du am Samstag Zeit? Dann komm doch mit [[uns|mir]]!",
    "Wanjiru möchte [[dich]] gern kennenlernen, denn ich habe [[ihr]] schon viel von [[dir]] erzählt.",
    "Ruf [[mich|uns]] bald an! Liebe Grüße, Nadia"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "cases",
   "title": "Welcher Fall?",
   "instr": "Tippe auf jeden markierten Teil, bis der richtige Fall erscheint.",
   "source": {
    "chapter": 21,
    "exercise": "7"
   },
   "items": [
    "{n:Ich} helfe {d:dir}.",
    "{n:Du} besuchst {a:mich}.",
    "{n:Wir} rufen {a:ihn} morgen an.",
    "Gefällt {d:dir} {n:die Musik}?",
    "{n:Er} schenkt {d:ihr} {a:einen Kalender}.",
    "{n:Sie} wartet auf {a:uns}.",
    "Wie geht es {d:euch}?",
    "{n:Die Kinder} spielen mit {d:ihm}."
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Nein, ich … nicht.",
   "instr": "Antworte mit Nein und ersetze das Nomen durch ein Pronomen im Akkusativ.",
   "source": {
    "chapter": 21,
    "training": "Personalpronomen 1"
   },
   "items": [
    {
     "q": "Findest du den Schlüssel?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich finde ihn nicht"
     ]
    },
    {
     "q": "Hörst du das Radio?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich höre es nicht"
     ]
    },
    {
     "q": "Kennst du die Sängerin?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich kenne sie nicht"
     ]
    },
    {
     "q": "Brauchst du den Regenschirm?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich brauche ihn nicht"
     ]
    },
    {
     "q": "Isst du die Tomaten?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich esse sie nicht"
     ]
    },
    {
     "q": "Liest du das Buch?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich lese es nicht"
     ]
    },
    {
     "q": "Fragst du den Trainer?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich frage ihn nicht"
     ]
    },
    {
     "q": "Besuchst du die Großeltern?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich besuche sie nicht"
     ]
    },
    {
     "q": "Nimmst du die Gitarre?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich nehme sie nicht"
     ]
    },
    {
     "q": "Bestellst du den Salat?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich bestelle ihn nicht"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Sprechtraining: Wie geht es …?",
   "instr": "Antworte mit „Danke, es geht … gut.“ Schreib den ganzen Satz nach „Danke,“ – mit dem Pronomen im Dativ.",
   "source": {
    "chapter": 21,
    "training": "Personalpronomen 2"
   },
   "items": [
    {
     "q": "Wie geht es Ihnen, Frau Diallo?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht mir gut",
      "mir geht es gut"
     ]
    },
    {
     "q": "Wie geht es deinem Opa?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht ihm gut",
      "ihm geht es gut"
     ]
    },
    {
     "q": "Wie geht es Ihrer Tochter?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht ihr gut",
      "ihr geht es gut"
     ]
    },
    {
     "q": "Wie geht es euren Kindern?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht ihnen gut",
      "ihnen geht es gut"
     ]
    },
    {
     "q": "Wie geht es Ihnen und Ihrem Mann?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht uns gut",
      "uns geht es gut"
     ]
    },
    {
     "q": "Wie geht es dir?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht mir gut",
      "mir geht es gut"
     ]
    },
    {
     "q": "Wie geht es deiner Katze?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht ihr gut",
      "ihr geht es gut"
     ]
    },
    {
     "q": "Wie geht es eurem Lehrer?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht ihm gut",
      "ihm geht es gut"
     ]
    },
    {
     "q": "Wie geht es dir und deiner Freundin?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht uns gut",
      "uns geht es gut"
     ]
    },
    {
     "q": "Wie geht es Ihren Eltern?",
     "pre": "Danke,",
     "end": ".",
     "ok": [
      "es geht ihnen gut",
      "ihnen geht es gut"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sag es mit Pronomen",
  "intro": "Antworte laut. Erst Nein mit Akkusativ, dann „Wie geht es …?“ mit Dativ.",
  "altLabel": "Auch richtig",
  "items": [
   {
    "cue": [
     [
      "v",
      "search",
      "finden"
     ],
     [
      "a",
      "key-round",
      "der Schlüssel"
     ]
    ],
    "say": "Nein, ich finde {a:ihn} nicht."
   },
   {
    "cue": [
     [
      "v",
      "ear",
      "hören"
     ],
     [
      "a",
      "radio",
      "das Radio"
     ]
    ],
    "say": "Nein, ich höre {a:es} nicht."
   },
   {
    "cue": [
     [
      "v",
      "user-check",
      "kennen"
     ],
     [
      "a",
      "mic",
      "die Sängerin"
     ]
    ],
    "say": "Nein, ich kenne {a:sie} nicht."
   },
   {
    "cue": [
     [
      "v",
      "hand",
      "brauchen"
     ],
     [
      "a",
      "umbrella",
      "der Regenschirm"
     ]
    ],
    "say": "Nein, ich brauche {a:ihn} nicht."
   },
   {
    "cue": [
     [
      "v",
      "utensils",
      "essen"
     ],
     [
      "a",
      "apple",
      "die Tomaten"
     ]
    ],
    "say": "Nein, ich esse {a:sie} nicht."
   },
   {
    "cue": [
     [
      "v",
      "book-open",
      "lesen"
     ],
     [
      "a",
      "book",
      "das Buch"
     ]
    ],
    "say": "Nein, ich lese {a:es} nicht."
   },
   {
    "cue": [
     [
      "v",
      "circle-help",
      "fragen"
     ],
     [
      "a",
      "user-round",
      "der Trainer"
     ]
    ],
    "say": "Nein, ich frage {a:ihn} nicht."
   },
   {
    "cue": [
     [
      "v",
      "house",
      "besuchen"
     ],
     [
      "a",
      "users",
      "die Großeltern"
     ]
    ],
    "say": "Nein, ich besuche {a:sie} nicht."
   },
   {
    "cue": [
     [
      "v",
      "hand",
      "nehmen"
     ],
     [
      "a",
      "guitar",
      "die Gitarre"
     ]
    ],
    "say": "Nein, ich nehme {a:sie} nicht."
   },
   {
    "cue": [
     [
      "v",
      "receipt",
      "bestellen"
     ],
     [
      "a",
      "salad",
      "der Salat"
     ]
    ],
    "say": "Nein, ich bestelle {a:ihn} nicht."
   },
   {
    "cue": [
     [
      "x",
      "smile",
      "Wie geht es …?"
     ],
     [
      "d",
      "user-round",
      "Ihnen"
     ]
    ],
    "say": "Danke, es geht {d:mir} gut."
   },
   {
    "cue": [
     [
      "x",
      "smile",
      "Wie geht es …?"
     ],
     [
      "d",
      "user-round",
      "deinem Opa"
     ]
    ],
    "say": "Danke, es geht {d:ihm} gut."
   },
   {
    "cue": [
     [
      "x",
      "smile",
      "Wie geht es …?"
     ],
     [
      "d",
      "user-round",
      "Ihrer Tochter"
     ]
    ],
    "say": "Danke, es geht {d:ihr} gut."
   },
   {
    "cue": [
     [
      "x",
      "smile",
      "Wie geht es …?"
     ],
     [
      "d",
      "users",
      "euren Kindern"
     ]
    ],
    "say": "Danke, es geht {d:ihnen} gut."
   },
   {
    "cue": [
     [
      "x",
      "smile",
      "Wie geht es …?"
     ],
     [
      "d",
      "users",
      "Ihnen und Ihrem Mann"
     ]
    ],
    "say": "Danke, es geht {d:uns} gut."
   },
   {
    "cue": [
     [
      "x",
      "smile",
      "Wie geht es …?"
     ],
     [
      "d",
      "user-round",
      "dir"
     ]
    ],
    "say": "Danke, es geht {d:mir} gut.",
    "alt": "Danke, {d:mir} geht es gut."
   },
   {
    "cue": [
     [
      "x",
      "smile",
      "Wie geht es …?"
     ],
     [
      "d",
      "cat",
      "deiner Katze"
     ]
    ],
    "say": "Danke, es geht {d:ihr} gut."
   },
   {
    "cue": [
     [
      "x",
      "smile",
      "Wie geht es …?"
     ],
     [
      "d",
      "user-round",
      "eurem Lehrer"
     ]
    ],
    "say": "Danke, es geht {d:ihm} gut."
   },
   {
    "cue": [
     [
      "x",
      "smile",
      "Wie geht es …?"
     ],
     [
      "d",
      "users",
      "dir und deiner Freundin"
     ]
    ],
    "say": "Danke, es geht {d:uns} gut."
   },
   {
    "cue": [
     [
      "x",
      "smile",
      "Wie geht es …?"
     ],
     [
      "d",
      "users",
      "Ihren Eltern"
     ]
    ],
    "say": "Danke, es geht {d:ihnen} gut."
   }
  ]
 },
 "source": {
  "chapter": 21,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky() + K.tree(262, 316, .95) + K.shadow(110) + K.shadow(420) +
    K.person({ x: 110, shirt: 'var(--akk)', skin: 4, hair: 'long', hc: 'var(--hair4)', armR: 'wave', face: 'open' }) +
    K.person({ x: 420, shirt: 'var(--nom)', skin: 1, hair: 'curly', armL: 'wave', armR: 'up', face: 'open' }) +
    K.bubble(122, 92, 'Siehst du *mich*?', { tail: 'c' }) + K.bubble(410, 120, 'Ja, ich sehe *dich*!', { tail: 'c' }),
    'Zwei Freunde auf beiden Seiten eines Baums winken sich zu: Siehst du mich? – Ja, ich sehe dich!') }));
