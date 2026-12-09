/* Kapitel 10 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 10,
 "level": "A1",
 "group": "Fragen stellen, Sätze bauen",
 "title": "W-Fragen: Fragen mit Fragewort",
 "kicker": "Woher kommst du? Was machst du?",
 "intro": "W-Fragen beginnen mit einem <b>Fragewort</b>: wer, was, wo, wann, wie … Danach kommt das <b>Verb</b> auf Position 2 und dann meistens das <b>Subjekt</b>. Die Antwort ist eine Information – nicht nur ja oder nein.",
 "hero": "{e:Wie} {v:heißen} Sie? – Ich heiße Sara Mensah.",
 "lemmas": {
  "heißen": "heißen",
  "heißt": "heißen",
  "wohnst": "wohnen",
  "machst": "machen",
  "sprichst": "sprechen",
  "lernst": "lernen",
  "kommst": "kommen",
  "fährst": "fahren"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Die Fragewörter",
   "min": "11.5rem",
   "items": [
    {
     "t": "wer?",
     "k": "n",
     "s": "Person (Subjekt)",
     "ex": "{e:Wer} ist die Frau da? – Meine Chefin."
    },
    {
     "t": "wen?",
     "k": "a",
     "s": "Person (Akkusativ)",
     "ex": "{e:Wen} besuchst du? – Meinen Opa."
    },
    {
     "t": "was?",
     "k": "a",
     "s": "Sache · Aktion",
     "ex": "{e:Was} kochst du? – Linsensuppe."
    },
    {
     "t": "wo?",
     "k": "d",
     "s": "Ort",
     "ex": "{e:Wo} arbeitest du? – In einer Apotheke."
    },
    {
     "t": "woher?",
     "k": "d",
     "s": "Herkunft",
     "ex": "{e:Woher} kommt Kato? – Aus Uganda."
    },
    {
     "t": "wohin?",
     "k": "d",
     "s": "Richtung · Ziel",
     "ex": "{e:Wohin} fliegt ihr? – Nach Lissabon."
    },
    {
     "t": "wann?",
     "k": "f",
     "s": "Zeit",
     "ex": "{e:Wann} hast du frei? – Am Freitag."
    },
    {
     "t": "um wie viel Uhr?",
     "k": "f",
     "s": "genaue Uhrzeit",
     "ex": "{e:Um wie viel Uhr} fährt der Zug? – Um 9.12 Uhr."
    },
    {
     "t": "wie?",
     "k": "ac",
     "s": "Art · Name · Zustand",
     "ex": "{e:Wie} heißt dein Hund? – Bruno."
    },
    {
     "t": "wie alt?",
     "k": "ac",
     "s": "Alter",
     "ex": "{e:Wie alt} ist deine Tochter? – Sieben."
    },
    {
     "t": "wie viel? · wie viele?",
     "k": "ac",
     "s": "Menge · Preis · Anzahl",
     "ex": "{e:Wie viel} kostet das Brot? – 3 Euro. · {e:Wie viele} Brüder hast du? – Zwei."
    },
    {
     "t": "warum?",
     "k": "b",
     "s": "Grund",
     "ex": "{e:Warum} lernst du Deutsch? – Für meinen Job."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Die Positionen in der W-Frage",
   "head": [
    "Position 1: Fragewort",
    "Position 2: Verb",
    "Position 3: Subjekt",
    "Ende"
   ],
   "label": false,
   "rows": [
    [
     "{e:Wie}",
     "{v:heißt}",
     "deine Schwester?",
     ""
    ],
    [
     "{e:Wer}",
     "{v:ist}",
     "der Mann mit dem Hund?",
     ""
    ],
    [
     "{e:Woher}",
     "{v:kommen}",
     "Sie?",
     ""
    ],
    [
     "{e:Wohin}",
     "{v:möchtet}",
     "ihr",
     "{t:fahren}?"
    ],
    [
     "{e:Um wie viel Uhr}",
     "{v:beginnt}",
     "das Spiel?",
     ""
    ],
    [
     "{e:Wie viele} Brötchen",
     "{v:brauchst}",
     "du?",
     ""
    ],
    [
     "{e:Was}",
     "{v:hast}",
     "du",
     "{t:gekauft}?"
    ],
    [
     "{e:Warum}",
     "{v:trägt}",
     "Jonas",
     "eine Sonnenbrille?"
    ]
   ],
   "foot": "Das <b>Fragewort</b> steht immer auf Position 1, das konjugierte <b>Verb</b> auf Position 2. Dann kommt meistens das Subjekt. Ein Infinitiv (nach Modalverb), ein Partizip (Perfekt) oder ein Präfix steht am <b>Ende</b>."
  },
  {
   "type": "merk",
   "text": "Fragewort auf Position 1 – und es beginnt immer mit w: {e:Wo} {v:wohnst} du?"
  },
  {
   "type": "note",
   "title": "Position 1 kann auch eine Gruppe sein",
   "text": "Manche Fragewörter haben Begleiter. Die ganze Gruppe steht auf Position 1, das Verb kommt danach: {e:Um wie viel Uhr} {v:kommt} der Bus? · {e:Wie viele Geschwister} {v:hast} du? · {e:Wie lange} {v:bleibst} du?"
  },
  {
   "type": "grid",
   "title": "wo, woher oder wohin?",
   "head": [
    "Fragewort",
    "Frage",
    "Antwort"
   ],
   "rows": [
    [
     "wo? · Ort",
     "{e:Wo} {v:ist} Wanjiru?",
     "Im Büro. · Zu Hause. · In Nairobi."
    ],
    [
     "woher? · von dort",
     "{e:Woher} {v:kommt} Wanjiru?",
     "Aus dem Büro. · Von zu Hause. · Aus Kenia."
    ],
    [
     "wohin? · dorthin",
     "{e:Wohin} {v:geht} Wanjiru?",
     "Ins Büro. · Nach Hause. · Nach Nairobi."
    ]
   ],
   "foot": "Bewegung zu einem Ziel → <b>wohin</b>. Bewegung von einem Ort weg, Herkunft → <b>woher</b>. Keine Bewegung → <b>wo</b>."
  },
  {
   "type": "note",
   "title": "wie viel oder wie viele?",
   "text": "{e:Wie viel} + Singular oder ohne Nomen – Dinge, die man nicht zählt, und Preise: Wie viel Zeit hast du? Wie viel kostet das? · {e:Wie viele} + Plural – Dinge, die man zählt: Wie viele Kinder haben Sie? · Die Uhrzeit: {e:Wie viel} Uhr ist es? {e:Um wie viel} Uhr …?"
  },
  {
   "type": "note",
   "title": "wer oder wen?",
   "text": "{e:Wer} fragt nach dem Subjekt: Wer ruft an? – Lena ruft an. {e:Wen} fragt nach der Person im Akkusativ: Wen rufst du an? – Ich rufe Lena an. Mehr zum Akkusativ in Kapitel 17."
  },
  {
   "type": "note",
   "title": "Nicht verstanden? Frag nach!",
   "text": "Hast du ein Wort nicht verstanden, frag mit dem passenden Fragewort nach: Er wohnt in … – {e:Entschuldigung}, {e:wo} {v:wohnt} er? · Sie heißt … – Entschuldigung, {e:wie} {v:heißt} sie?"
  }
 ],
 "examples": [
  "{e:Wer} {v:ist} die Frau dort?",
  "{e:Was} {v:machst} du am Wochenende?",
  "{e:Wo} {v:ist} die Toilette, bitte?",
  "{e:Woher} {v:kommt} euer Lehrer?",
  "{e:Wohin} {v:fahrt} ihr im Sommer?",
  "{e:Um wie viel Uhr} {v:beginnt} der Deutschkurs?",
  "{e:Wie viele} Sprachen {v:sprichst} du?",
  "{e:Warum} {v:lernst} du Deutsch?"
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "match",
   "title": "Frage und Antwort",
   "instr": "Welche Antwort passt zu welcher Frage?",
   "source": {
    "chapter": 10,
    "exercise": "1"
   },
   "items": [
    {
     "l": "Woher kommt ihr?",
     "r": "Aus Mombasa, aus Kenia."
    },
    {
     "l": "Wie heißt du?",
     "r": "Ich bin Jonas."
    },
    {
     "l": "Wo arbeiten Sie?",
     "r": "In einem Krankenhaus."
    },
    {
     "l": "Wie spät ist es?",
     "r": "Viertel nach drei."
    },
    {
     "l": "Wie ist Ihr Familienname?",
     "r": "Okafor – O, K, A, F, O, R."
    },
    {
     "l": "Was machst du beruflich?",
     "r": "Ich bin Busfahrer."
    },
    {
     "l": "Wer ist das auf dem Foto?",
     "r": "Das ist meine Schwester."
    },
    {
     "l": "Warum lernst du Deutsch?",
     "r": "Ich will in Wien studieren."
    }
   ]
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Fragewort ergänzen",
   "instr": "Schreib das passende Fragewort in die Lücke. Manchmal passen zwei.",
   "source": {
    "chapter": 10,
    "exercise": "2"
   },
   "items": [
    "[[Was]] trinkst du? – Einen Kakao, bitte.",
    "[[Was|Wie viel]] kostet die Jacke? – 45 Euro.",
    "[[Wie viele]] Geschwister hast du? – Drei.",
    "[[Wer]] hat heute Geburtstag? – Amara.",
    "Um [[wie viel]] Uhr beginnt das Konzert? – Um neun.",
    "[[Wann|Um wie viel Uhr]] fährt der Bus ab? – Um 7.15 Uhr."
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "order",
   "title": "Fragen bauen",
   "instr": "Tippe die Teile in der richtigen Reihenfolge an. Das Fragewort steht auf Position 1.",
   "source": {
    "chapter": 10,
    "exercise": "3"
   },
   "items": [
    {
     "tiles": [
      "alt",
      "du",
      "Wie",
      "bist"
     ],
     "end": "?",
     "ok": [
      "Wie alt bist du"
     ]
    },
    {
     "tiles": [
      "deine",
      "Telefonnummer",
      "Wie",
      "ist"
     ],
     "end": "?",
     "ok": [
      "Wie ist deine Telefonnummer"
     ]
    },
    {
     "tiles": [
      "ihr",
      "Wohin",
      "fahrt"
     ],
     "end": "?",
     "ok": [
      "Wohin fahrt ihr"
     ]
    },
    {
     "tiles": [
      "arbeitet",
      "Wo",
      "dein Bruder"
     ],
     "end": "?",
     "ok": [
      "Wo arbeitet dein Bruder"
     ]
    },
    {
     "tiles": [
      "Sprachen",
      "Wie viele",
      "sprichst",
      "du"
     ],
     "end": "?",
     "ok": [
      "Wie viele Sprachen sprichst du"
     ]
    },
    {
     "tiles": [
      "dir",
      "geht",
      "Wie",
      "es"
     ],
     "end": "?",
     "ok": [
      "Wie geht es dir"
     ]
    },
    {
     "tiles": [
      "Was",
      "macht",
      "ihr",
      "am Samstag"
     ],
     "end": "?",
     "ok": [
      "Was macht ihr am Samstag"
     ]
    },
    {
     "tiles": [
      "Warum",
      "kommst",
      "du",
      "so spät"
     ],
     "end": "?",
     "ok": [
      "Warum kommst du so spät"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Erstes Treffen im Sprachcafé",
   "instr": "Ergänze die Fragewörter.",
   "source": {
    "chapter": 10,
    "exercise": "4"
   },
   "items": [
    "Kato: Hallo, ich bin Kato. Und [[wie]] heißt du?",
    "Lina: Ich heiße Lina. Ich komme aus Graz. Und [[woher]] kommst du?",
    "Kato: Aus Uganda. Aber jetzt lebe ich in Linz. Und du? [[Wo]] wohnst du?",
    "Lina: Auch in Linz! [[Was]] studierst du?",
    "Kato: Informatik. Und [[wo]] arbeitest du? – Lina: In einem Hotel am Hauptplatz."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Die passende Frage",
   "instr": "Hier ist die Antwort. Schreib die Frage dazu. Frag mit du.",
   "source": {
    "chapter": 10,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Ich heiße Wanjiru.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wie heißt du",
      "Wie ist dein Name"
     ]
    },
    {
     "q": "Ich komme aus Nairobi.",
     "pre": "",
     "end": "?",
     "ok": [
      "Woher kommst du"
     ]
    },
    {
     "q": "Ich wohne in der Gartenstraße 5.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wo wohnst du"
     ]
    },
    {
     "q": "Ich bin Krankenschwester.",
     "pre": "",
     "end": "?",
     "ok": [
      "Was bist du von Beruf",
      "Was machst du beruflich"
     ]
    },
    {
     "q": "Ich fahre zum Flughafen.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wohin fährst du",
      "Wo fährst du hin"
     ]
    },
    {
     "q": "Ich habe Zahnschmerzen.",
     "pre": "",
     "end": "?",
     "ok": [
      "Was hast du",
      "Was fehlt dir"
     ]
    },
    {
     "q": "Mein Zug fährt um 6.45 Uhr.",
     "pre": "",
     "end": "?",
     "ok": [
      "Wann fährt dein Zug",
      "Um wie viel Uhr fährt dein Zug",
      "Wann fährt dein Zug ab",
      "Um wie viel Uhr fährt dein Zug ab"
     ]
    },
    {
     "q": "Das Ticket kostet 12 Euro.",
     "pre": "",
     "end": "?",
     "ok": [
      "Was kostet das Ticket",
      "Wie viel kostet das Ticket"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "fill",
   "title": "wo, wohin oder woher?",
   "instr": "Lies die Antwort. Ergänze wo, wohin oder woher.",
   "source": {
    "chapter": 10,
    "exercise": "6"
   },
   "items": [
    "[[Woher]] kommt deine Kollegin? – Aus Portugal.",
    "[[Wo]] liegt Mombasa? – In Kenia, am Meer.",
    "[[Wohin]] fliegt ihr im Urlaub? – Nach Sansibar.",
    "[[Wo]] treffen wir uns? – Vor dem Kino.",
    "[[Wohin]] bringst du die Pakete? – Zur Post.",
    "[[Woher]] kennst du Jonas? – Aus dem Deutschkurs."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Ein Fragewort für viele Fragen",
   "instr": "Welches Fragewort passt zu allen Fragen in der Zeile? Die Antworten helfen dir.",
   "source": {
    "chapter": 10,
    "exercise": "7"
   },
   "items": [
    "[[Wohin]] … ? → … ziehst du? – Nach Bremen. · … geht ihr heute Abend? – Ins Theater. · … möchte sie reisen? – Nach Peru. · … rennt der Hund? – In den Park.",
    "[[Was]] … ? → … liest du gerade? – Einen Krimi. · … wünschst du dir? – Ein Fahrrad. · … kochen wir heute? – Reis mit Gemüse. · … darf es sein? – Ein Kilo Äpfel. · … ist euer Lieblingsspiel? – Uno.",
    "[[Wann]] … ? → … hast du Geburtstag? – Im Mai. · … fängt die Schule an? – Am Montag. · … machst du Feierabend? – Um fünf. · … kommt das Paket? – Morgen. · … ist das Museum geöffnet? – Von 10 bis 18 Uhr.",
    "[[Wo]] … ? → … wart ihr am Wochenende? – An der Ostsee. · … wohnt deine Oma? – In Dresden. · … parkst du? – In der Garage. · … kauft ihr Gemüse? – Auf dem Markt. · … liegt mein Schlüssel? – Auf dem Tisch."
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Wie bitte?",
   "instr": "Du hast das Wort in Klammern nicht verstanden. Frag höflich nach: Entschuldigung, + W-Frage.",
   "source": {
    "chapter": 10,
    "training": "Fragen mit Fragewort 11"
   },
   "items": [
    {
     "q": "Er heißt (Brandauer).",
     "pre": "Entschuldigung,",
     "end": "?",
     "ok": [
      "wie heißt er"
     ]
    },
    {
     "q": "Er ist (34) Jahre alt.",
     "pre": "Entschuldigung,",
     "end": "?",
     "ok": [
      "wie alt ist er"
     ]
    },
    {
     "q": "Er arbeitet in (Linz).",
     "pre": "Entschuldigung,",
     "end": "?",
     "ok": [
      "wo arbeitet er"
     ]
    },
    {
     "q": "Er fährt morgen nach (Salzburg).",
     "pre": "Entschuldigung,",
     "end": "?",
     "ok": [
      "wohin fährt er morgen",
      "wohin fährt er",
      "wo fährt er morgen hin",
      "wo fährt er hin"
     ]
    },
    {
     "q": "Er spielt (Saxofon).",
     "pre": "Entschuldigung,",
     "end": "?",
     "ok": [
      "was spielt er"
     ]
    },
    {
     "q": "Sie kommt aus (Mwanza).",
     "pre": "Entschuldigung,",
     "end": "?",
     "ok": [
      "woher kommt sie"
     ]
    },
    {
     "q": "Sie hat (drei) Kinder.",
     "pre": "Entschuldigung,",
     "end": "?",
     "ok": [
      "wie viele Kinder hat sie"
     ]
    },
    {
     "q": "Ihr Kurs beginnt um (sieben) Uhr.",
     "pre": "Entschuldigung,",
     "end": "?",
     "ok": [
      "um wie viel Uhr beginnt ihr Kurs",
      "wann beginnt ihr Kurs"
     ]
    },
    {
     "q": "Sie trinkt gern (Rooibos-Tee).",
     "pre": "Entschuldigung,",
     "end": "?",
     "ok": [
      "was trinkt sie gern",
      "was trinkt sie gerne",
      "was trinkt sie"
     ]
    },
    {
     "q": "Sie besucht am Wochenende (ihre Tante).",
     "pre": "Entschuldigung,",
     "end": "?",
     "ok": [
      "wen besucht sie am Wochenende",
      "wen besucht sie"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Wie bitte?",
  "intro": "Du hast das Wort in Klammern nicht verstanden. Frag höflich nach. Dann prüf dich mit der Lösung.",
  "items": [
   {
    "cue": [
     [
      "n",
      "user-round",
      "Er heißt (…)."
     ],
     [
      "e",
      "id-card",
      "Name"
     ]
    ],
    "say": "Entschuldigung, {e:wie} {v:heißt} er?"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Er ist (…) Jahre alt."
     ],
     [
      "e",
      "cake",
      "Alter"
     ]
    ],
    "say": "Entschuldigung, {e:wie alt} {v:ist} er?"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Er arbeitet in (…)."
     ],
     [
      "e",
      "building-2",
      "Ort"
     ]
    ],
    "say": "Entschuldigung, {e:wo} {v:arbeitet} er?"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Er fährt morgen nach (…)."
     ],
     [
      "e",
      "train-front",
      "Ziel"
     ]
    ],
    "say": "Entschuldigung, {e:wohin} {v:fährt} er morgen?"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Er spielt (…)."
     ],
     [
      "e",
      "music",
      "Instrument"
     ]
    ],
    "say": "Entschuldigung, {e:was} {v:spielt} er?"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie kommt aus (…)."
     ],
     [
      "e",
      "globe",
      "Herkunft"
     ]
    ],
    "say": "Entschuldigung, {e:woher} {v:kommt} sie?"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie hat (…) Kinder."
     ],
     [
      "e",
      "baby",
      "Anzahl"
     ]
    ],
    "say": "Entschuldigung, {e:wie viele} Kinder {v:hat} sie?"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Ihr Kurs beginnt um (…) Uhr."
     ],
     [
      "e",
      "clock",
      "Uhrzeit"
     ]
    ],
    "say": "Entschuldigung, {e:um wie viel Uhr} {v:beginnt} ihr Kurs?"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie trinkt gern (…)."
     ],
     [
      "e",
      "coffee",
      "Getränk"
     ]
    ],
    "say": "Entschuldigung, {e:was} {v:trinkt} sie gern?"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie besucht am Wochenende (…)."
     ],
     [
      "e",
      "users-round",
      "Person"
     ]
    ],
    "say": "Entschuldigung, {e:wen} {v:besucht} sie am Wochenende?"
   }
  ]
 },
 "source": {
  "chapter": 10,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky(false) + K.shadow(170) + K.shadow(366) +
    K.person({ x: 170, shirt: 'var(--der)', skin: 4, hair: 'short', hc: 'var(--hair3)', glasses: true, armR: 'front',
      extra: '<path d="M51 -96L55 -112" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/><circle cx="56" cy="-118" r="8" fill="var(--metal)" stroke="var(--ink)" stroke-width="2"/>' }) +
    K.person({ x: 366, shirt: 'var(--das)', dress: 'var(--das)', skin: 1, hair: 'bun', armL: 'chest', face: 'open' }) +
    K.tag(58, 150, 'Wer?', 'nom') + K.tag(250, 44, 'Wann?', 'dat') + K.tag(462, 44, 'Woher?', 'akk') + K.tag(470, 196, 'Was?', 'die') + K.tag(52, 214, 'Wo?', 'der') +
    K.bubble(152, 88, '*Wie* heißen Sie?', { tail: 'c' }) + K.bubble(372, 112, 'Ich heiße Sara Mensah.', { tail: 'c' }),
    'Ein Reporter mit Mikrofon fragt eine Frau: Wie heißen Sie? Um sie herum Fragewörter.') }));
