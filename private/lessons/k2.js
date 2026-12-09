/* Kapitel 2 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 2,
 "level": "A1",
 "group": "Erste Schritte: Personen und Verben",
 "title": "Präsens: regelmäßige Verben konjugieren",
 "kicker": "Wir kochen, ihr tanzt.",
 "intro": "Im Präsens hat jede Person eine eigene Endung: ich koch-e, du koch-st, sie koch-t … Du nimmst den Stamm vom Verb und hängst die passende Endung an. Bei manchen Stämmen brauchst du ein extra -e- oder ein -s- fällt weg.",
 "hero": "– Woher komm{e:st} du? – Ich komm{e:e} aus Uganda.",
 "lemmas": {
  "komm": "kommen",
  "wohn": "wohnen",
  "lern": "lernen",
  "spiel": "spielen",
  "mach": "machen",
  "arbeit": "arbeiten",
  "heiß": "heißen",
  "tanz": "tanzen",
  "red": "reden",
  "öffn": "öffnen"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Stamm + Endung",
   "head": [
    "Person",
    "Endung",
    "wohnen → wohn-"
   ],
   "rows": [
    [
     "ich",
     "-{e:e}",
     "ich wohn{e:e}"
    ],
    [
     "du",
     "-{e:st}",
     "du wohn{e:st}"
    ],
    [
     "er · sie · es",
     "-{e:t}",
     "sie wohn{e:t}"
    ],
    [
     "wir",
     "-{e:en}",
     "wir wohn{e:en}"
    ],
    [
     "ihr",
     "-{e:t}",
     "ihr wohn{e:t}"
    ],
    [
     "sie · Sie",
     "-{e:en}",
     "Sie wohn{e:en}"
    ]
   ],
   "foot": "Den <b>Stamm</b> findest du so: Nimm den Infinitiv und streich <b>-en</b> weg: koch<s>en</s> → koch-, spiel<s>en</s> → spiel-. Dann kommt die Endung dazu."
  },
  {
   "type": "cards",
   "title": "Fragen und Antworten",
   "min": "12rem",
   "items": [
    {
     "t": "eine Person, informell",
     "k": "ac",
     "icon": "smile",
     "p": "Mit Freunden, Familie, Kindern: Endung <b>-st</b>.",
     "ex": "Koch{e:st} du heute? – Ja, ich koch{e:e}."
    },
    {
     "t": "mehrere Personen, informell",
     "k": "n",
     "icon": "users",
     "p": "Mit mehreren Freunden: Endung <b>-t</b>.",
     "ex": "Koch{e:t} ihr heute? – Ja, wir koch{e:en}."
    },
    {
     "t": "formell: eine oder mehrere Personen",
     "k": "f",
     "icon": "briefcase",
     "p": "Höflich mit <b>Sie</b>: Endung <b>-en</b>, wie im Plural.",
     "ex": "Koch{e:en} Sie heute? – Ja, ich koch{e:e}."
    }
   ],
   "foot": "In der Ja/Nein-Frage steht das Verb vorne: <b>Kochst</b> du? In der W-Frage steht es nach dem Fragewort: Was <b>kochst</b> du?"
  },
  {
   "type": "conj",
   "title": "Verben zum Ausprobieren",
   "intro": "Wähle ein Verb. Achte auf die markierten Formen.",
   "verbs": {
    "spielen": [
     "spiele",
     "spielst",
     "spielt",
     "spielen",
     "spielt",
     "spielen"
    ],
    "trinken": [
     "trinke",
     "trinkst",
     "trinkt",
     "trinken",
     "trinkt",
     "trinken"
    ],
    "arbeiten": {
     "f": [
      "arbeite",
      "arbeit{e:e}st",
      "arbeit{e:e}t",
      "arbeiten",
      "arbeit{e:e}t",
      "arbeiten"
     ],
     "n": "Stamm auf <b>-t</b>: Vor <b>-st</b> und <b>-t</b> kommt ein <b>-e-</b>. Sonst kann man die Form kaum sprechen: arbeit-t?"
    },
    "reden": {
     "f": [
      "rede",
      "red{e:e}st",
      "red{e:e}t",
      "reden",
      "red{e:e}t",
      "reden"
     ],
     "n": "Stamm auf <b>-d</b>: genauso wie arbeiten. Auch: finden, baden, senden."
    },
    "warten": {
     "f": [
      "warte",
      "wart{e:e}st",
      "wart{e:e}t",
      "warten",
      "wart{e:e}t",
      "warten"
     ],
     "n": "Auch: antworten, beantworten, testen, kosten (es kostet)."
    },
    "öffnen": {
     "f": [
      "öffne",
      "öffn{e:e}st",
      "öffn{e:e}t",
      "öffnen",
      "öffn{e:e}t",
      "öffnen"
     ],
     "n": "Stamm auf Konsonant + <b>n</b> oder <b>m</b>: auch hier kommt ein <b>-e-</b>. Auch: rechnen (du rechnest), atmen (sie atmet)."
    },
    "heißen": {
     "f": [
      "heiße",
      "heiß{e:t}",
      "heißt",
      "heißen",
      "heißt",
      "heißen"
     ],
     "n": "Stamm auf <b>-ß</b>: Bei du kommt nur <b>-t</b>, nicht -st: du heißt (nicht: heißst)."
    },
    "tanzen": {
     "f": [
      "tanze",
      "tanz{e:t}",
      "tanzt",
      "tanzen",
      "tanzt",
      "tanzen"
     ],
     "n": "Stamm auf <b>-z</b>, <b>-s</b>, <b>-ss</b>: auch nur <b>-t</b>: du tanzt, du reist, du küsst."
    },
    "telefonieren": {
     "f": [
      "telefoniere",
      "telefonierst",
      "telefoniert",
      "telefonieren",
      "telefoniert",
      "telefonieren"
     ],
     "n": "Verben auf <b>-ieren</b> sind ganz regelmäßig: studieren, reparieren, fotografieren."
    }
   }
  },
  {
   "type": "grid",
   "title": "Drei Gruppen im Vergleich",
   "head": [
    "",
    "normal: kochen",
    "-t/-d am Ende: finden",
    "-s/-ß/-z am Ende: reisen"
   ],
   "rows": [
    [
     "ich",
     "koche",
     "finde",
     "reise"
    ],
    [
     "du",
     "kochst",
     "find{e:est}",
     "reis{e:t}"
    ],
    [
     "er · sie · es",
     "kocht",
     "find{e:et}",
     "reist"
    ],
    [
     "wir",
     "kochen",
     "finden",
     "reisen"
    ],
    [
     "ihr",
     "kocht",
     "find{e:et}",
     "reist"
    ],
    [
     "sie · Sie",
     "kochen",
     "finden",
     "reisen"
    ]
   ],
   "foot": "Genauso wie <b>finden</b>: arbeiten, antworten, reden, warten. Genauso wie <b>reisen</b>: heißen, tanzen, sitzen."
  },
  {
   "type": "merk",
   "text": "-t oder -d am Ende vom Stamm: ein -{e:e}- dazwischen (du arbeit{e:est}). -s, -ß oder -z am Ende: bei du nur -{e:t} (du heiß{e:t})."
  },
  {
   "type": "note",
   "title": "Gleiche Form – andere Person",
   "text": "Manche Formen sind gleich: er koch{e:t} = ihr koch{e:t}. Wir koch{e:en} = sie koch{e:en} = Sie koch{e:en} = Infinitiv. Und bei heißen ist sogar du heiß{e:t} = er heiß{e:t} = ihr heiß{e:t}. Darum braucht man im Deutschen immer das Pronomen oder ein Nomen vor dem Verb."
  },
  {
   "type": "note",
   "title": "Verben auf -eln und -ern",
   "text": "Bei wandern und lächeln ist der Infinitiv nur -n: wir wander{e:n}, sie lächel{e:n}. Bei ich heißt es: ich wandere, ich lächle."
  },
  {
   "type": "dialog",
   "title": "Wechselspiel: Ich … Und du?",
   "lines": [
    [
     "A",
     "Ich {v:spiele} gern Tischtennis. Und du? {v:Spielst} du auch gern Tischtennis?"
    ],
    [
     "B",
     "Das ist richtig! – Ja, ich {v:spiele} auch gern Tischtennis."
    ],
    [
     "B",
     "Ich {v:stehe} sonntags spät {t:auf}. Und du? {v:Stehst} du sonntags auch spät {t:auf}?"
    ],
    [
     "A",
     "Richtig! – Nein, ich {v:stehe} sonntags früh {t:auf}."
    ]
   ],
   "foot": "So spielt ihr zu zweit: A liest die Stichwörter mit ungeraden Nummern, B die mit geraden. Wer spricht, sagt einen Satz mit ich und fragt dann mit du zurück. Die andere Person kontrolliert. Allein übst du hier: Schreib beide Sätze. Achte auf die du-Form: Vokalwechsel (du schläfst, du isst, du wirst), trennbare Verben (Steigst du … um?), Modalverben (Kannst du …?) und die Sonderformen bin/bist, habe/hast, weiß/weißt, mag/magst."
  }
 ],
 "examples": [
  "Ich wohn{e:e} in Mbarara.",
  "Woher komm{e:st} du?",
  "Tim arbeit{e:et} im Supermarkt.",
  "Wir trink{e:en} Tee mit Milch.",
  "Was mach{e:t} ihr am Wochenende?",
  "Wie heiß{e:en} Sie?",
  "Du heiß{e:t} Wanjiru, oder?",
  "Er öffn{e:et} das Fenster."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "fill",
   "title": "Zwei kurze Gespräche",
   "instr": "Ergänze die Endungen.",
   "source": {
    "chapter": 2,
    "exercise": "1"
   },
   "items": [
    "Kato: Hallo! Woher komm[[st]] du?",
    "Ines: Ich komm[[e]] aus Portugal. Rui hier komm[[t]] aus Angola.",
    "Kato: Wohn[[t]] ihr hier in Leipzig?",
    "Ines und Rui: Ja, wir wohn[[en]] im Zentrum. Und du? Arbeit[[est]] du hier?",
    "Kato: Ja, ich arbeit[[e]] in einem Hotel. Ich red[[e]] den ganzen Tag mit Gästen.",
    "Herr Mbeki: Guten Morgen! Ich heiß[[e]] Mbeki. Ich such[[e]] den Kurs A1.",
    "Frau Berger: Gern. Woher komm[[en]] Sie, Herr Mbeki?",
    "Herr Mbeki: Ich komm[[e]] aus Südafrika. Meine Frau und ich wohn[[en]] jetzt in Köln.",
    "Frau Berger: Und Ihre Frau? Lern[[t]] sie auch Deutsch?",
    "Herr Mbeki: Ja, sie lern[[t]] schon im Kurs A2. Sie heiß[[t]] Thandi."
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "select",
   "title": "Wer passt zur Verbform?",
   "instr": "Welche Pronomen passen zum Satz? Wähle alle passenden Pronomen. Achtung: Oft passen mehrere!",
   "source": {
    "chapter": 2,
    "exercise": "2"
   },
   "items": [
    {
     "q": "… wohnst in Bern.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "du"
     ]
    },
    {
     "q": "… koche heute.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "ich"
     ]
    },
    {
     "q": "… spielt Klavier.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "er / sie / es",
      "ihr"
     ]
    },
    {
     "q": "… lernen Spanisch.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "wir",
      "sie / Sie"
     ]
    },
    {
     "q": "… arbeitest am Wochenende.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "du"
     ]
    },
    {
     "q": "… arbeitet in einer Bäckerei.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "er / sie / es",
      "ihr"
     ]
    },
    {
     "q": "… heißt Weber.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "du",
      "er / sie / es",
      "ihr"
     ]
    },
    {
     "q": "… tanzt sehr gut.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "du",
      "er / sie / es",
      "ihr"
     ]
    },
    {
     "q": "… finde den Film langweilig.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "ich"
     ]
    },
    {
     "q": "… reden zu laut.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "wir",
      "sie / Sie"
     ]
    },
    {
     "q": "… findet den Weg nicht.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "er / sie / es",
      "ihr"
     ]
    },
    {
     "q": "… sitzt im Bus.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "du",
      "er / sie / es",
      "ihr"
     ]
    },
    {
     "q": "… kommen aus Kenia.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "wir",
      "sie / Sie"
     ]
    },
    {
     "q": "… wartest schon lange.",
     "options": [
      "ich",
      "du",
      "er / sie / es",
      "wir",
      "ihr",
      "sie / Sie"
     ],
     "ok": [
      "du"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Fragen und Antworten",
   "instr": "Ergänze die Endungen in den Fragen und in den Antworten.",
   "source": {
    "chapter": 2,
    "exercise": "3"
   },
   "items": [
    "Frage: Wie heiß[[t]] deine Schwester?",
    "Frage: Arbeit[[et]] ihr heute im Garten?",
    "Frage: Herr Ruiz komm[[t]] am Montag. Wart[[en]] Sie am Bahnhof auf ihn?",
    "Frage: Warum red[[est]] du so leise?",
    "Frage: Tanz[[t]] du gern Salsa?",
    "Frage: Was mach[[t]] ihr am Samstag?",
    "Antwort: Sie heiß[[t]] Leila.",
    "Antwort: Nein, wir arbeit[[en]] erst morgen. Heute besuch[[en]] wir Oma.",
    "Antwort: Ja, sein Zug komm[[t]] um zehn, dann wart[[e]] ich am Gleis.",
    "Antwort: Mein Hals tut weh. Ich red[[e]] heute nicht viel.",
    "Antwort: Nein, aber meine Freundin tanz[[t]] sehr gern.",
    "Antwort: Wir spiel[[en]] Fußball im Park."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "match",
   "title": "Welche Antwort passt?",
   "instr": "Welche Antwort passt zu welcher Frage? Kombiniere.",
   "source": {
    "chapter": 2,
    "exercise": "3"
   },
   "items": [
    {
     "l": "Wie heißt deine Schwester?",
     "r": "Sie heißt Leila."
    },
    {
     "l": "Arbeitet ihr heute im Garten?",
     "r": "Nein, wir arbeiten erst morgen."
    },
    {
     "l": "Warten Sie am Bahnhof auf Herrn Ruiz?",
     "r": "Ja, sein Zug kommt um zehn."
    },
    {
     "l": "Warum redest du so leise?",
     "r": "Mein Hals tut weh."
    },
    {
     "l": "Tanzt du gern Salsa?",
     "r": "Nein, aber meine Freundin tanzt sehr gern."
    },
    {
     "l": "Was macht ihr am Samstag?",
     "r": "Wir spielen Fußball im Park."
    }
   ]
  },
  {
   "id": "u3",
   "type": "order",
   "title": "Fragen und Sätze bauen",
   "instr": "Tippe die Teile in der richtigen Reihenfolge an. Der große Anfangsbuchstabe zeigt den Satzanfang.",
   "source": {
    "chapter": 2,
    "exercise": "3"
   },
   "items": [
    {
     "tiles": [
      "Woher",
      "kommt",
      "ihr"
     ],
     "ok": [
      "Woher kommt ihr"
     ],
     "end": "?"
    },
    {
     "tiles": [
      "Arbeitest",
      "du",
      "heute"
     ],
     "ok": [
      "Arbeitest du heute"
     ],
     "end": "?"
    },
    {
     "tiles": [
      "Wir",
      "wohnen",
      "in Graz"
     ],
     "ok": [
      "Wir wohnen in Graz"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Wie",
      "heißen",
      "Sie"
     ],
     "ok": [
      "Wie heißen Sie"
     ],
     "end": "?"
    },
    {
     "tiles": [
      "Meine Schwester",
      "tanzt",
      "sehr gern"
     ],
     "ok": [
      "Meine Schwester tanzt sehr gern"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Was",
      "macht",
      "ihr",
      "am Sonntag"
     ],
     "ok": [
      "Was macht ihr am Sonntag"
     ],
     "end": "?"
    },
    {
     "tiles": [
      "Heute",
      "arbeite",
      "ich",
      "nicht"
     ],
     "ok": [
      "Heute arbeite ich nicht"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "u8",
   "type": "fill",
   "title": "Im Sportverein",
   "instr": "Ergänze die Endungen.",
   "source": {
    "chapter": 2,
    "exercise": "4"
   },
   "items": [
    "Yusuf komm[[t]] aus Ägypten. Lina und Paula komm[[en]] aus Dänemark.",
    "Yusuf, Lina und Paula trainier[[en]] zusammen im Basketballverein.",
    "Lina spiel[[t]] sehr schnell. Paula wart[[et]] gern unter dem Korb.",
    "Yusuf erklär[[t]] den Neuen die Regeln und der Trainer lach[[t]] viel.",
    "Nach dem Training geh[[en]] die drei in ein Café.",
    "Paula bestell[[t]] einen Tee, Lina und Yusuf trink[[en]] eine Limo.",
    "Sie red[[en]] über das Spiel am Sonntag. Yusuf find[[et]] das Café super.",
    "Am Abend tanz[[t]] Lina noch in einem Club, aber Paula und Yusuf tanz[[en]] nicht gern."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Eine Nachricht aus Graz",
   "instr": "Wanjiru schreibt ihrer Cousine Nuru. Ergänze die Endungen.",
   "source": {
    "chapter": 2,
    "exercise": "5"
   },
   "items": [
    "Liebe Nuru, vielen Dank für deine Nachricht! Ich antwort[[e]] erst heute, denn ich arbeit[[e]] zurzeit sehr viel.",
    "Du frag[[st]], wie es mir in Graz geht. Gut! Ich wohn[[e]] jetzt mit zwei Studentinnen zusammen.",
    "Sie heiß[[en]] Ilse und Yara. Ilse studier[[t]] Medizin und Yara lern[[t]] Deutsch wie ich.",
    "Am Abend koch[[en]] wir oft zusammen und manchmal tanz[[en]] wir in der Küche.",
    "Kenn[[st]] du Yara noch? Sie komm[[t]] auch aus Mombasa!",
    "Und ihr? Was mach[[t]] ihr im Sommer? Besuch[[t]] ihr uns in Österreich?",
    "Ich freu[[e]] mich auf deine Antwort! Liebe Grüße, Wanjiru"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "fill",
   "title": "Ein Tag in der Apotheke",
   "instr": "Schreib das Verb in der richtigen Form.",
   "source": {
    "chapter": 2,
    "exercise": "6"
   },
   "items": [
    "(kommen / öffnen) Ich [[komme]] jeden Tag um halb acht in die Apotheke und [[öffne]] zuerst die Fenster.",
    "(schalten) Dann [[schalte]] ich die Kasse und den Computer an.",
    "(kommen / bringen) Meine Kollegin Frau Demir [[kommt]] um acht. Sie [[bringt]] meistens Brötchen mit.",
    "(öffnen) Um halb neun [[öffnen]] wir die Tür für die Kunden.",
    "(fragen / beantworten / erklären) Viele Kunden [[fragen]] nach Tabletten gegen Husten. Ich [[beantworte]] ihre Fragen und [[erkläre]] die Medikamente.",
    "(telefonieren / bestellen) Frau Demir [[telefoniert]] mit Ärzten und [[bestellt]] Medikamente.",
    "(machen / reden) Mittags [[machen]] wir eine Pause und [[reden]] über unsere Familien.",
    "(erzählen / zeigen) Frau Demir [[erzählt]] gern von ihren Enkeln und ich [[zeige]] Fotos von meinem Hund.",
    "(machen / warten) Um sechs [[macht]] Frau Demir die Kasse zu und ich [[warte]] auf den Bus."
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Ich auch!",
   "instr": "Antworte mit ich und auch. Beispiel: Sie kocht gern. Und du? → Ich koche auch gern.",
   "source": {
    "chapter": 2,
    "training": "Konjugation Präsens 1"
   },
   "items": [
    {
     "q": "Meine Nachbarn wohnen in Linz. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich wohne auch in Linz",
      "Auch ich wohne in Linz"
     ]
    },
    {
     "q": "Er spielt Schach. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich spiele auch Schach",
      "Auch ich spiele Schach"
     ]
    },
    {
     "q": "Wir arbeiten im Krankenhaus. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich arbeite auch im Krankenhaus",
      "Auch ich arbeite im Krankenhaus"
     ]
    },
    {
     "q": "Lena lernt Spanisch. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich lerne auch Spanisch",
      "Auch ich lerne Spanisch"
     ]
    },
    {
     "q": "Die Kinder tanzen gern. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich tanze auch gern",
      "Auch ich tanze gern"
     ]
    },
    {
     "q": "Mein Vater trinkt viel Wasser. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich trinke auch viel Wasser",
      "Auch ich trinke viel Wasser"
     ]
    },
    {
     "q": "Wir reden viel. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich rede auch viel",
      "Auch ich rede viel"
     ]
    },
    {
     "q": "Amara wartet auf den Bus. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich warte auch auf den Bus",
      "Auch ich warte auf den Bus"
     ]
    },
    {
     "q": "Meine Freunde reisen oft. Und du?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich reise auch oft",
      "Auch ich reise oft"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Er nicht!",
   "instr": "Sag: Er macht das nicht. Beginne mit Er. Beispiel: Wir singen im Chor. → Er singt nicht im Chor.",
   "source": {
    "chapter": 2,
    "training": "Konjugation Präsens 2"
   },
   "items": [
    {
     "q": "Wir wohnen in Bremen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er wohnt nicht in Bremen"
     ]
    },
    {
     "q": "Ich arbeite im Büro.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er arbeitet nicht im Büro"
     ]
    },
    {
     "q": "Du kochst jeden Tag.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er kocht nicht jeden Tag"
     ]
    },
    {
     "q": "Ihr redet zu schnell.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er redet nicht zu schnell"
     ]
    },
    {
     "q": "Ich verstehe alles.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er versteht nicht alles"
     ]
    },
    {
     "q": "Die Kinder tanzen gern.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er tanzt nicht gern",
      "Er tanzt nicht gerne"
     ]
    },
    {
     "q": "Du heißt Kemal.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er heißt nicht Kemal"
     ]
    },
    {
     "q": "Wir gehen ins Kino.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er geht nicht ins Kino"
     ]
    },
    {
     "q": "Sie wartet am Bahnhof.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er wartet nicht am Bahnhof"
     ]
    }
   ]
  },
  {
   "id": "p28-1",
   "type": "type",
   "title": "Wechselspiel – Seite A",
   "instr": "Sag zuerst den Satz über dich (ich). Dann frag zurück mit „Und du? … du auch …?“ – so wie im Beispiel: Ich koche gern. Und du? Kochst du auch gern?",
   "source": {
    "partner": "P1",
    "exercise": "A1–A17"
   },
   "items": [
    {
     "q": "1 · (jeden Morgen joggen) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "jogge jeden Morgen"
     ]
    },
    {
     "q": "1 · (jeden Morgen joggen) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Joggst du auch jeden Morgen"
     ]
    },
    {
     "q": "3 · (Gitarre spielen können) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "kann Gitarre spielen"
     ]
    },
    {
     "q": "3 · (Gitarre spielen können) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Kannst du auch Gitarre spielen"
     ]
    },
    {
     "q": "5 · (im Chor mitsingen) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "singe im Chor mit"
     ]
    },
    {
     "q": "5 · (im Chor mitsingen) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Singst du auch im Chor mit"
     ]
    },
    {
     "q": "7 · (Rad fahren) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "fahre Rad"
     ]
    },
    {
     "q": "7 · (Rad fahren) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Fährst du auch Rad"
     ]
    },
    {
     "q": "9 · (früh einschlafen) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "schlafe früh ein"
     ]
    },
    {
     "q": "9 · (früh einschlafen) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Schläfst du auch früh ein"
     ]
    },
    {
     "q": "11 · (einen Hund haben) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "habe einen Hund"
     ]
    },
    {
     "q": "11 · (einen Hund haben) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Hast du auch einen Hund"
     ]
    },
    {
     "q": "13 · (ein Eis essen wollen) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "will ein Eis essen"
     ]
    },
    {
     "q": "13 · (ein Eis essen wollen) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Willst du auch ein Eis essen"
     ]
    },
    {
     "q": "15 · (Katzen mögen) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "mag Katzen"
     ]
    },
    {
     "q": "15 · (Katzen mögen) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Magst du auch Katzen"
     ]
    },
    {
     "q": "17 · (in Köln umsteigen) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "steige in Köln um"
     ]
    },
    {
     "q": "17 · (in Köln umsteigen) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Steigst du auch in Köln um"
     ]
    }
   ]
  },
  {
   "id": "p29-1",
   "type": "type",
   "title": "Wechselspiel – Seite B",
   "instr": "Sag zuerst den Satz über dich (ich). Dann frag zurück mit „Und du? … du auch …?“ – so wie im Beispiel: Ich koche gern. Und du? Kochst du auch gern?",
   "source": {
    "partner": "P1",
    "exercise": "B2–B18"
   },
   "items": [
    {
     "q": "2 · (gern kochen) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "koche gern",
      "koche gerne"
     ]
    },
    {
     "q": "2 · (gern kochen) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Kochst du auch gern",
      "Kochst du auch gerne"
     ]
    },
    {
     "q": "4 · (Pilze essen) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "esse Pilze"
     ]
    },
    {
     "q": "4 · (Pilze essen) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Isst du auch Pilze"
     ]
    },
    {
     "q": "6 · (gern Zeitung lesen) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "lese gern Zeitung",
      "lese gerne Zeitung"
     ]
    },
    {
     "q": "6 · (gern Zeitung lesen) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Liest du auch gern Zeitung",
      "Liest du auch gerne Zeitung"
     ]
    },
    {
     "q": "8 · (meine Oma besuchen) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "besuche meine Oma"
     ]
    },
    {
     "q": "8 · (meine Oma besuchen) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Besuchst du auch deine Oma",
      "Besuchst du deine Oma auch"
     ]
    },
    {
     "q": "10 · (oft nervös sein) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "bin oft nervös"
     ]
    },
    {
     "q": "10 · (oft nervös sein) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Bist du auch oft nervös"
     ]
    },
    {
     "q": "12 · (die Antwort wissen) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "weiß die Antwort"
     ]
    },
    {
     "q": "12 · (die Antwort wissen) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Weißt du auch die Antwort",
      "Weißt du die Antwort auch"
     ]
    },
    {
     "q": "14 · (viel Sport machen) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "mache viel Sport"
     ]
    },
    {
     "q": "14 · (viel Sport machen) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Machst du auch viel Sport"
     ]
    },
    {
     "q": "16 · (im Sommer verreisen) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "verreise im Sommer"
     ]
    },
    {
     "q": "16 · (im Sommer verreisen) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Verreist du auch im Sommer"
     ]
    },
    {
     "q": "18 · (bald dreißig werden) Sag es über dich.",
     "pre": "Ich",
     "end": ".",
     "ok": [
      "werde bald dreißig"
     ]
    },
    {
     "q": "18 · (bald dreißig werden) Frag zurück.",
     "pre": "Und du?",
     "end": "?",
     "ok": [
      "Wirst du auch bald dreißig"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Ich auch – er nicht",
  "intro": "Hör dir den Satz an und antworte schnell. Zuerst: Ich mache das auch. Dann: Er macht das nicht. Sag die Antwort laut, dann prüf dich.",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Meine Nachbarn wohnen in Linz. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich wohne auch in Linz."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Er spielt Schach. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich spiele auch Schach."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir arbeiten im Krankenhaus. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich arbeite auch im Krankenhaus."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Lena lernt Spanisch. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich lerne auch Spanisch."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Kinder tanzen gern. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich tanze auch gern."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Mein Vater trinkt viel Wasser. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich trinke auch viel Wasser."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir reden viel. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich rede auch viel."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Amara wartet auf den Bus. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich warte auch auf den Bus."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Meine Freunde reisen oft. Und du?"
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "ich … auch"
     ]
    ],
    "say": "Ich reise auch oft."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir wohnen in Bremen."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … nicht"
     ]
    ],
    "say": "Er wohnt nicht in Bremen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich arbeite im Büro."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … nicht"
     ]
    ],
    "say": "Er arbeitet nicht im Büro."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Du kochst jeden Tag."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … nicht"
     ]
    ],
    "say": "Er kocht nicht jeden Tag."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ihr redet zu schnell."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … nicht"
     ]
    ],
    "say": "Er redet nicht zu schnell."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich verstehe alles."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … nicht"
     ]
    ],
    "say": "Er versteht nicht alles."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Kinder tanzen gern."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … nicht"
     ]
    ],
    "say": "Er tanzt nicht gern."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Du heißt Kemal."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … nicht"
     ]
    ],
    "say": "Er heißt nicht Kemal."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wir gehen ins Kino."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … nicht"
     ]
    ],
    "say": "Er geht nicht ins Kino."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Sie wartet am Bahnhof."
     ],
     [
      "arr"
     ],
     [
      "n",
      "user-round",
      "er … nicht"
     ]
    ],
    "say": "Er wartet nicht am Bahnhof."
   }
  ]
 },
 "source": {
  "chapter": 2,
  "partners": [
   "P1"
  ]
 },
 "exercisePaging": true
}, { art: K => K.svg(K.street() + K.shadow(170) + K.shadow(356) +
    K.person({ x: 170, shirt: 'var(--dat)', skin: 4, hair: 'long', hc: 'var(--hair4)', armR: 'front' }) +
    K.person({ x: 356, shirt: 'var(--nom)', skin: 1, hair: 'short', armL: 'wave', face: 'open' }) +
    `<rect x="392" y="280" width="36" height="46" rx="6" fill="var(--akk)"/><path d="M402 280v-9h16v9" stroke="var(--ink)" fill="none" stroke-width="3"/><path d="M398 296h24" stroke="var(--card)" stroke-width="2" opacity=".6"/>` +
    K.bubble(160, 98, 'Woher *kommst* du?', { tail: 'l' }) + K.bubble(372, 126, 'Ich *komme* aus Uganda!', { tail: 'c' }),
    'Zwei Menschen treffen sich. Sie fragt: Woher kommst du? Er antwortet: Ich komme aus Uganda.') }));
