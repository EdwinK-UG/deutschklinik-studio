/* Kapitel 22 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 22,
 "level": "A2",
 "group": "Dativ und Akkusativ im Satz",
 "title": "Verben mit Dativ und Akkusativ",
 "kicker": "Ich leihe meiner Schwester mein Rad.",
 "intro": "Manche Verben brauchen nur ein Subjekt, viele brauchen ein Objekt im Akkusativ – und einige auch noch eine Person im Dativ. Hier lernst du, welcher Fall wohin gehört und in welcher Reihenfolge die Teile stehen.",
 "hero": "{n:Der Opa} schenkt {d:dem Enkel} {a:einen Drachen}.",
 "lemmas": {
  "schenkt": "schenken",
  "Enkel": "Enkel",
  "Drachen": "Drachen",
  "gibt": "geben",
  "gibst": "geben",
  "gebe": "geben",
  "empfiehlt": "empfehlen",
  "leihe": "leihen",
  "Leihst": "leihen",
  "Kindern": "Kind",
  "Gästen": "Gast",
  "Enkeln": "Enkel",
  "Großeltern": "Großeltern",
  "erklärt": "erklären",
  "zeigt": "zeigen",
  "bringt": "bringen",
  "schickt": "schicken"
 },
 "understand": [
  {
   "type": "q3",
   "title": "Wer? Wem? Was? – Drei Fragen, drei Fälle",
   "items": [
    {
     "k": "n",
     "q": "Wer?",
     "c": "Nominativ",
     "icon": "user-round",
     "t": "Wer macht etwas? Das ist das Subjekt. Es passt zur Verbform.",
     "ex": "{n:Die Kellnerin} bringt …"
    },
    {
     "k": "d",
     "q": "Wem?",
     "c": "Dativ",
     "icon": "hand-heart",
     "t": "Wer bekommt etwas? Das ist die Person im Dativ.",
     "ex": "… {d:dem Gast} …"
    },
    {
     "k": "a",
     "q": "Was?",
     "c": "Akkusativ",
     "icon": "gift",
     "t": "Was bekommt die Person? Das ist das Objekt im Akkusativ.",
     "ex": "… {a:die Rechnung}."
    }
   ]
  },
  {
   "type": "cards",
   "title": "Was braucht das Verb?",
   "min": "14rem",
   "items": [
    {
     "t": "nur Nominativ",
     "k": "n",
     "icon": "user-round",
     "s": "intransitiv – im Wörterbuch: V itr.",
     "p": "Das Verb braucht nur ein Subjekt, kein Objekt. Wer oder was im Subjekt steht, ist egal: ein Mensch, ein Tier oder ein Ding.",
     "ex": "{n:Das Baby} schläft. {n:Der Bus} kommt."
    },
    {
     "t": "Nominativ + Akkusativ",
     "k": "ac",
     "icon": "target",
     "s": "transitiv – im Wörterbuch: V tr.",
     "p": "Das Verb braucht ein Subjekt und ein Objekt im Akkusativ. Auch dieses Objekt kann ein Mensch oder ein Ding sein.",
     "ex": "{n:Lena} trinkt {a:einen Tee}. {n:Ich} besuche {a:meine Tante}."
    },
    {
     "t": "Nominativ + Dativ + Akkusativ",
     "k": "d",
     "icon": "gift",
     "s": "jemandem etwas geben",
     "p": "Dazu kommt eine zweite Person: Sie bekommt etwas. Diese Person steht im Dativ, die Sache im Akkusativ.",
     "ex": "{n:Die Kellnerin} bringt {d:dem Gast} {a:die Rechnung}."
    },
    {
     "t": "Nominativ + Dativ",
     "k": "b",
     "icon": "hand-helping",
     "s": "→ Kapitel 23",
     "p": "Bei ein paar Verben steht das Objekt im Dativ, zum Beispiel bei helfen, danken, gefallen. Sie kommen im nächsten Kapitel.",
     "ex": "{n:Ich} helfe {d:dir}."
    }
   ]
  },
  {
   "type": "note",
   "title": "So steht es im Wörterbuch",
   "text": "V tr. (transitiv) = Verb mit Akkusativ-Objekt. V itr. (intransitiv) = Verb ohne Akkusativ-Objekt. Oft steht auch ein Muster dabei: jemandem etwas geben = jemandem (Dativ) + etwas (Akkusativ)."
  },
  {
   "type": "slots",
   "title": "Wortposition bei zwei Nomen",
   "rows": [
    [
     [
      "Der Koch",
      "n",
      "Nominativ"
     ],
     [
      "empfiehlt",
      "v",
      "Position 2"
     ],
     [
      "den Gästen",
      "d",
      "Dativ"
     ],
     [
      "die Suppe",
      "a",
      "Akkusativ"
     ]
    ],
    [
     [
      "Am Sonntag",
      "x",
      "Position 1"
     ],
     [
      "backt",
      "v",
      "Position 2"
     ],
     [
      "der Opa",
      "n",
      "Nominativ"
     ],
     [
      "den Enkeln",
      "d",
      "Dativ"
     ],
     [
      "Pfannkuchen",
      "a",
      "Akkusativ"
     ]
    ]
   ],
   "note": "Das Verb steht auf <b>Position 2</b>. Steht etwas anderes auf Position 1, kommt das Subjekt direkt nach dem Verb. Bei zwei Nomen gilt: erst der <b>Dativ</b> (Person), dann der <b>Akkusativ</b> (Sache)."
  },
  {
   "type": "merk",
   "text": "Ein Dativ ohne Präposition ist bei diesen Verben eine Person oder ein Lebewesen: Ich gebe {d:der Katze} {a:Futter}. Die Sache steht im Akkusativ."
  },
  {
   "type": "verbs",
   "title": "Verben mit Dativ und Akkusativ",
   "pattern": "jemandem (Dativ) etwas (Akkusativ) …",
   "items": [
    [
     "geben",
     "Gib {d:mir} bitte {a:den Zucker}."
    ],
    [
     "schenken",
     "Was schenkst du {d:deiner Mutter}?"
    ],
    [
     "bringen",
     "Ich bringe {d:dir} {a:einen Tee}."
    ],
    [
     "zeigen",
     "Zeig {d:mir} {a:deine Fotos}!"
    ],
    [
     "schicken",
     "Er schickt {d:seiner Freundin} {a:eine Nachricht}."
    ],
    [
     "kaufen",
     "Wir kaufen {d:dem Baby} {a:einen Teddy}."
    ],
    [
     "verkaufen",
     "Sie verkauft {d:dem Nachbarn} {a:ihr altes Rad}."
    ],
    [
     "erklären",
     "Kannst du {d:mir} {a:die Aufgabe} erklären?"
    ],
    [
     "erzählen",
     "Opa erzählt {d:den Kindern} {a:eine Geschichte}."
    ],
    [
     "empfehlen",
     "Ich empfehle {d:Ihnen} {a:die Suppe}."
    ],
    [
     "leihen",
     "Leihst du {d:mir} {a:deinen Stift}?"
    ],
    [
     "servieren",
     "Der Kellner serviert {d:den Gästen} {a:den Nachtisch}."
    ]
   ]
  },
  {
   "type": "table",
   "title": "Die Artikel im Überblick",
   "head": [
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "sets": {
    "der": [
     [
      "der Opa",
      "das Kind",
      "die Oma",
      "die Kinder"
     ],
     [
      "den Opa",
      "das Kind",
      "die Oma",
      "die Kinder"
     ],
     [
      "dem Opa",
      "dem Kind",
      "der Oma",
      "den Kinder+n"
     ]
    ],
    "ein": [
     [
      "ein Opa",
      "ein Kind",
      "eine Oma",
      "– Kinder"
     ],
     [
      "einen Opa",
      "ein Kind",
      "eine Oma",
      "– Kinder"
     ],
     [
      "einem Opa",
      "einem Kind",
      "einer Oma",
      "– Kinder+n"
     ]
    ],
    "mein": [
     [
      "mein Opa",
      "mein Kind",
      "meine Oma",
      "meine Kinder"
     ],
     [
      "meinen Opa",
      "mein Kind",
      "meine Oma",
      "meine Kinder"
     ],
     [
      "meinem Opa",
      "meinem Kind",
      "meiner Oma",
      "meinen Kinder+n"
     ]
    ]
   },
   "foot": "Im Dativ Plural bekommt das Nomen ein <b>-n</b>: den Kinder<b>n</b>, den Gäste<b>n</b>. Kein extra -n bei Nomen auf -n oder -s: den Großeltern, den Autos. Wie <i>mein</i> gehen auch dein, sein, ihr, unser, euer."
  },
  {
   "type": "grid",
   "title": "Und mit Pronomen?",
   "head": [
    "",
    "Beispiel",
    "Regel"
   ],
   "rows": [
    [
     "zwei Nomen",
     "Ich gebe {d:dem Kind} {a:den Ball}.",
     "Dativ vor Akkusativ"
    ],
    [
     "Pronomen + Nomen",
     "Ich gebe {d:ihm} {a:den Ball}.",
     "Pronomen vor Nomen"
    ],
    [
     "Nomen → Pronomen",
     "Ich gebe {a:ihn} {d:dem Kind}.",
     "Pronomen vor Nomen"
    ],
    [
     "zwei Pronomen",
     "Ich gebe {a:ihn} {d:ihm}.",
     "Akkusativ vor Dativ"
    ]
   ],
   "foot": "Ein Pronomen steht immer vor einem Nomen. Sind beide Objekte Pronomen, kommt der Akkusativ zuerst: Gib {a:es} {d:mir}!"
  }
 ],
 "examples": [
  "{n:Ich} schreibe {d:meiner Schwester} {a:eine Nachricht}.",
  "Kannst {n:du} {d:mir} {a:das Salz} geben?",
  "{n:Die Ärztin} erklärt {d:der Patientin} {a:die Therapie}.",
  "{n:Wir} zeigen {d:unseren Freunden} {a:die Altstadt}.",
  "Zum Geburtstag kauft {n:Jonas} {d:seiner Mutter} {a:einen Blumenstrauß}.",
  "{n:Die Sonne} scheint, und {n:die Kinder} lachen.",
  "– Leihst {n:du} {d:mir} {a:dein Fahrrad}? – Klar, {n:ich} leihe {a:es} {d:dir}."
 ],
 "exercises": [
  {
   "id": "u3",
   "type": "type",
   "title": "Sätze schreiben",
   "instr": "Schreib Sätze im Präsens. Die Person (Dativ) steht vor der Sache (Akkusativ).",
   "source": {
    "chapter": 22,
    "exercise": "1"
   },
   "items": [
    {
     "q": "die Lehrerin • erklären • die Schüler (Pl.) • die Aufgabe",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Lehrerin erklärt den Schülern die Aufgabe"
     ]
    },
    {
     "q": "der Großvater • erzählen • das Kind • eine Geschichte",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Großvater erzählt dem Kind eine Geschichte"
     ]
    },
    {
     "q": "ich • leihen • die Nachbarin • eine Leiter",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich leihe der Nachbarin eine Leiter"
     ]
    },
    {
     "q": "wir • schicken • die Großeltern (Pl.) • ein Paket",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir schicken den Großeltern ein Paket"
     ]
    },
    {
     "q": "die Kellnerin • bringen • der Gast • eine Suppe",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kellnerin bringt dem Gast eine Suppe"
     ]
    },
    {
     "q": "du • zeigen • der Freund • die Wohnung",
     "pre": "",
     "end": ".",
     "ok": [
      "Du zeigst dem Freund die Wohnung"
     ]
    },
    {
     "q": "die Kinder • malen • die Mutter • ein Bild",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kinder malen der Mutter ein Bild"
     ]
    },
    {
     "q": "der Kellner • empfehlen • die Gäste (Pl.) • der Fisch",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Kellner empfiehlt den Gästen den Fisch"
     ]
    },
    {
     "q": "Amara • kaufen • der Bruder • ein Fußball",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara kauft dem Bruder einen Fußball"
     ]
    },
    {
     "q": "Jonas • schreiben • die Kollegen (Pl.) • eine E-Mail",
     "pre": "",
     "end": ".",
     "ok": [
      "Jonas schreibt den Kollegen eine E-Mail",
      "Jonas schreibt den Kollegen eine Email",
      "Jonas schreibt den Kollegen eine Mail"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "cases",
   "title": "Wer? Wem? Was? – Ein Samstag",
   "instr": "Tippe auf jeden markierten Teil, bis der richtige Fall erscheint: Nominativ (Subjekt), Akkusativ (Objekt) oder Dativ (Person).",
   "source": {
    "chapter": 22,
    "exercise": "2"
   },
   "items": [
    "Am Samstag geht {n:Wanjiru} auf den Markt.",
    "Dort kauft {n:sie} {d:ihrer Tochter} {a:einen Hut}.",
    "{d:Ihrem Mann} bringt {n:sie} {a:frische Erdbeeren} mit.",
    "{n:Der Händler} gibt {d:dem kleinen Sohn} {a:einen Apfel}.",
    "{n:Der Junge} lacht.",
    "{n:Wanjiru} zeigt {d:der Nachbarin} {a:die Blumen}.",
    "{n:Die Blumen} sind für die Oma.",
    "{d:Den Großeltern} schickt {n:sie} später {a:ein Foto}.",
    "{n:Sie} liebt {a:ihre Familie}.",
    "Am Mittag kocht {n:Wanjiru} {d:den Kindern} {a:eine Gemüsesuppe}.",
    "{n:Die Suppe} ist heiß.",
    "{n:Die Kinder} essen {a:die Suppe} trotzdem sofort.",
    "Danach erzählt {n:Wanjiru} {d:ihrem Sohn} {a:eine Geschichte}.",
    "{n:Der Sohn} schläft schnell ein.",
    "{n:Ihre Tochter} schreibt {d:einer Freundin} {a:eine Nachricht}.",
    "{n:Die Freundin} antwortet sofort.",
    "Am Abend leiht {n:Wanjiru} {d:dem Nachbarn} {a:ihr Fahrrad}.",
    "{n:Der Nachbar} bringt {d:ihr} {a:einen Kuchen}.",
    "{n:Wanjiru} mag {a:Kuchen} sehr.",
    "Am Ende des Tages ist {n:Wanjiru} müde."
   ]
  },
  {
   "id": "u6",
   "type": "choice",
   "title": "Welches Satzmuster?",
   "instr": "Was kann das Verb höchstens haben? A = nur ein Subjekt (kein Objekt). B = Subjekt + Akkusativ (aber keine Person im Dativ). C = Subjekt + Person im Dativ + Akkusativ.",
   "source": {
    "chapter": 22,
    "exercise": "3"
   },
   "items": [
    "kommen: ((A|B|C))",
    "lachen: ((A|B|C))",
    "schlafen: ((A|B|C))",
    "wohnen: ((A|B|C))",
    "gehen: ((A|B|C))",
    "aufstehen: ((A|B|C))",
    "weinen: ((A|B|C))",
    "reisen: ((A|B|C))",
    "essen: ((B|A|C))",
    "trinken: ((B|A|C))",
    "brauchen: ((B|A|C))",
    "kennen: ((B|A|C))",
    "besuchen: ((B|A|C))",
    "lieben: ((B|A|C))",
    "haben: ((B|A|C))",
    "mögen: ((B|A|C))",
    "schenken: ((C|A|B))",
    "geben: ((C|A|B))",
    "zeigen: ((C|A|B))",
    "schicken: ((C|A|B))",
    "erklären: ((C|A|B))",
    "leihen: ((C|A|B))",
    "kaufen: ((C|A|B))",
    "bringen: ((C|A|B))"
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Der erste Schultag",
   "instr": "Ergänze die Artikel. Der erste Buchstabe ist schon da. Bei Kinder/Enkel: Braucht das Nomen ein -n?",
   "source": {
    "chapter": 22,
    "exercise": "4"
   },
   "items": [
    "In Deutschland ist [[^der]] erste Schultag ein großes Fest.",
    "[[^Die]] Eltern schenken [[^dem]] Kind eine Schultüte.",
    "Oft basteln sie [[^die]] Tüte selbst.",
    "Die Großeltern kaufen [[^den]] [[^Enkeln]] Stifte und Hefte.",
    "In [[^die]] Tüte kommen auch Süßigkeiten und [[^ein]] kleines Spielzeug.",
    "Am Morgen bringt [[^der]] Vater [[^die]] Tochter zur Schule.",
    "Dort begrüßt [[^die]] Lehrerin [[^die]] [[^Kinder]] und ihre Familien.",
    "Sie zeigt [[^den]] [[^Kindern]] [[^das]] Klassenzimmer.",
    "Jedes Kind bekommt [[^einen]] Platz und [[^ein]] Namensschild.",
    "Nach der ersten Stunde öffnen [[^die]] Kinder [[^die]] Schultüten.",
    "Die Oma macht [[^ein]] Foto, und der Opa erzählt [[^der]] Enkelin [[^eine]] Geschichte von früher."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Omas 80. Geburtstag",
   "instr": "Ergänze die Artikel und Possessivartikel. Der erste Buchstabe ist schon da.",
   "source": {
    "chapter": 22,
    "exercise": "5"
   },
   "items": [
    "[[^Meine]] Oma wird heute 80 Jahre alt.",
    "Ich schenke [[^meiner]] Oma [[^einen]] Kalender mit Familienfotos.",
    "[[^Meine]] Oma freut sich sehr. Sie findet [[^den]] Kalender wunderschön.",
    "[[^Mein]] Bruder gibt [[^unserer]] Oma [[^seine]] beste Zeichnung.",
    "[[^Mein]] Vater schenkt [[^seiner]] Mutter [[^eine]] Reise nach Wien.",
    "Am Nachmittag kommen [[^die]] Gäste.",
    "[[^Die]] Gäste gratulieren [[^meiner]] Oma.",
    "Ich bringe [[^den]] Gästen [[^den]] Kuchen, und [[^meine]] Mutter kocht [[^einen]] Tee.",
    "[[^Die]] Gäste essen [[^den]] ganzen Kuchen.",
    "[[^Der]] Kuchen schmeckt super. Oma hat heute [[^ihr]] neues Kleid an.",
    "Am Abend gehen [[^die]] Gäste nach Hause.",
    "Dann spielt [[^mein]] Bruder mit [[^unserer]] Oma Karten.",
    "[[^Meine]] Oma gewinnt [[^das]] erste Spiel und [[^das]] zweite auch!",
    "[[^Meine]] Mutter und ich spülen [[^das]] Geschirr.",
    "Zum Schluss schenkt [[^mein]] Opa [[^seiner]] Frau [[^einen]] Kuss.",
    "Oma lacht: „Das war [[^mein]] schönster Geburtstag!“"
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "strictCase": true,
   "title": "Ein Schal für Zola",
   "instr": "Ergänze die Personalpronomen im Akkusativ oder Dativ.",
   "source": {
    "chapter": 22,
    "exercise": "6"
   },
   "items": [
    "Meine Schwester Zola hat am Freitag Geburtstag. Ich finde [[sie]] super, deshalb möchte ich [[ihr]] etwas Schönes schenken.",
    "Im Laden sehe ich einen Verkäufer und frage [[ihn]]: „Haben Sie warme Schals?“",
    "Der Verkäufer antwortet: „Natürlich, ich zeige [[Ihnen]] gern unsere Schals.“",
    "Ein grüner Schal gefällt mir sehr. Ich kaufe [[ihn]] sofort.",
    "Am Freitag besuche ich Zola und gebe [[ihr]] den Schal. Sie umarmt [[mich]] und lacht."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Nomen → Pronomen",
   "instr": "Ersetze die markierten Teile durch Pronomen und schreib den Satz zu Ende. Achte auf die Reihenfolge!",
   "source": {
    "chapter": 22,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Ich leihe [meiner Kollegin] das Auto.",
     "pre": "Ich leihe",
     "end": ".",
     "ok": [
      "ihr das Auto"
     ]
    },
    {
     "q": "Ich leihe meiner Kollegin [das Auto].",
     "pre": "Ich leihe",
     "end": ".",
     "ok": [
      "es meiner Kollegin"
     ]
    },
    {
     "q": "Ich leihe [meiner Kollegin] [das Auto].",
     "pre": "Ich leihe",
     "end": ".",
     "ok": [
      "es ihr"
     ]
    },
    {
     "q": "Der Opa erzählt [den Kindern] [die Geschichte].",
     "pre": "Der Opa erzählt",
     "end": ".",
     "ok": [
      "sie ihnen"
     ]
    },
    {
     "q": "Wir schicken [dem Onkel] [den Brief].",
     "pre": "Wir schicken",
     "end": ".",
     "ok": [
      "ihn ihm"
     ]
    },
    {
     "q": "Zeigst du [mir] [die Fotos]?",
     "pre": "Zeigst du",
     "end": "?",
     "ok": [
      "sie mir"
     ]
    },
    {
     "q": "Sie erklärt [dem Azubi] die Maschine.",
     "pre": "Sie erklärt",
     "end": ".",
     "ok": [
      "ihm die Maschine"
     ]
    },
    {
     "q": "Gibst du [der Katze] [das Futter]?",
     "pre": "Gibst du",
     "end": "?",
     "ok": [
      "es ihr"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Wer schenkt wem was?",
  "intro": "Sag den Satz laut: erst die Person im Dativ, dann die Sache im Akkusativ. Danach versuch es mit zwei Pronomen.",
  "altLabel": "Mit Pronomen",
  "items": [
   {
    "cue": [
     [
      "n",
      "user-round",
      "Anna"
     ],
     [
      "arr"
     ],
     [
      "d",
      "user-round",
      "ihr Bruder"
     ],
     [
      "a",
      "book-open",
      "ein Buch"
     ]
    ],
    "say": "{n:Anna} schenkt {d:ihrem Bruder} {a:ein Buch}.",
    "alt": "{n:Anna} schenkt {a:es} {d:ihm}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Kato"
     ],
     [
      "arr"
     ],
     [
      "d",
      "user-round",
      "seine Freundin"
     ],
     [
      "a",
      "flower-2",
      "Blumen"
     ]
    ],
    "say": "{n:Kato} schenkt {d:seiner Freundin} {a:Blumen}.",
    "alt": "{n:Kato} schenkt {a:sie} {d:ihr}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "ich"
     ],
     [
      "arr"
     ],
     [
      "d",
      "user-round",
      "mein Vater"
     ],
     [
      "a",
      "watch",
      "eine Uhr"
     ]
    ],
    "say": "{n:Ich} schenke {d:meinem Vater} {a:eine Uhr}.",
    "alt": "{n:Ich} schenke {a:sie} {d:ihm}."
   },
   {
    "cue": [
     [
      "n",
      "users",
      "wir"
     ],
     [
      "arr"
     ],
     [
      "d",
      "users",
      "die Kinder"
     ],
     [
      "a",
      "bike",
      "ein Fahrrad"
     ]
    ],
    "say": "{n:Wir} schenken {d:den Kindern} {a:ein Fahrrad}.",
    "alt": "{n:Wir} schenken {a:es} {d:ihnen}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "du"
     ],
     [
      "arr"
     ],
     [
      "d",
      "user-round",
      "deine Oma"
     ],
     [
      "a",
      "umbrella",
      "ein Regenschirm"
     ]
    ],
    "say": "{n:Du} schenkst {d:deiner Oma} {a:einen Regenschirm}.",
    "alt": "{n:Du} schenkst {a:ihn} {d:ihr}."
   },
   {
    "cue": [
     [
      "n",
      "users",
      "Lea und Max"
     ],
     [
      "arr"
     ],
     [
      "d",
      "user-round",
      "ihre Lehrerin"
     ],
     [
      "a",
      "mail",
      "eine Karte"
     ]
    ],
    "say": "{n:Lea und Max} schenken {d:ihrer Lehrerin} {a:eine Karte}.",
    "alt": "{n:Sie} schenken {a:sie} {d:ihr}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "die Ärztin"
     ],
     [
      "arr"
     ],
     [
      "d",
      "user-round",
      "der Patient"
     ],
     [
      "a",
      "pill",
      "ein Rezept"
     ]
    ],
    "say": "{n:Die Ärztin} gibt {d:dem Patienten} {a:ein Rezept}.",
    "alt": "{n:Sie} gibt {a:es} {d:ihm}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "der Kellner"
     ],
     [
      "arr"
     ],
     [
      "d",
      "users",
      "die Gäste"
     ],
     [
      "a",
      "coffee",
      "der Kaffee"
     ]
    ],
    "say": "{n:Der Kellner} bringt {d:den Gästen} {a:den Kaffee}.",
    "alt": "{n:Er} bringt {a:ihn} {d:ihnen}."
   }
  ]
 },
 "source": {
  "chapter": 22,
  "partners": []
 },
 "exercisePaging": true
}, { art: 'kite' }));
