/* Kapitel 45 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 45,
 "level": "A2",
 "group": "Satzbau und Nebensätze",
 "title": "Position 1: Folge, Warnung und Reihenfolge",
 "kicker": "deshalb nehme ich … · sonst kommst du …",
 "intro": "<b>deshalb, sonst, dann</b> und <b>danach</b> verbinden zwei Hauptsätze, aber sie stehen auf <b>Position 1</b>. Darum kommt sofort das Verb – und das Subjekt steht dahinter.",
 "hero": "Es regnet, {e:deshalb} {v:nehme} ich den Schirm.",
 "lemmas": {
  "deshalb": "deshalb",
  "sonst": "sonst",
  "dann": "dann",
  "danach": "danach",
  "trotzdem": "trotzdem",
  "nehme": "nehmen"
 },
 "understand": [
  {
   "type": "slots",
   "title": "Position 1 – Verb – Subjekt",
   "rows": [
    [
     [
      "Ich habe heute frei.",
      "x",
      "Hauptsatz"
     ],
     [
      "Deshalb",
      "q",
      "Position 1"
     ],
     [
      "koche",
      "v",
      "Position 2: Verb"
     ],
     [
      "ich",
      "n",
      "Position 3: Subjekt"
     ],
     [
      "für alle.",
      "x",
      ""
     ]
    ],
    [
     [
      "Nimm einen Pullover mit,",
      "x",
      "Hauptsatz"
     ],
     [
      "sonst",
      "q",
      "Position 1"
     ],
     [
      "frierst",
      "v",
      "Position 2: Verb"
     ],
     [
      "du",
      "n",
      "Position 3: Subjekt"
     ],
     [
      "am Abend.",
      "x",
      ""
     ]
    ],
    [
     [
      "Wir räumen auf.",
      "x",
      "Hauptsatz"
     ],
     [
      "Dann",
      "q",
      "Position 1"
     ],
     [
      "schauen",
      "v",
      "Position 2: Verb"
     ],
     [
      "wir",
      "n",
      "Position 3: Subjekt"
     ],
     [
      "einen Film.",
      "x",
      ""
     ]
    ],
    [
     [
      "Ich dusche,",
      "x",
      "Hauptsatz"
     ],
     [
      "danach",
      "q",
      "Position 1"
     ],
     [
      "frühstücke",
      "v",
      "Position 2: Verb"
     ],
     [
      "ich.",
      "n",
      "Position 3: Subjekt"
     ]
    ]
   ],
   "note": "Diese Wörter zählen als Satzglied: Sie besetzen Position 1. Das Verb bleibt auf Position 2, also rutscht das Subjekt hinter das Verb."
  },
  {
   "type": "cards",
   "title": "Was bedeuten sie?",
   "min": "13rem",
   "items": [
    {
     "t": "deshalb",
     "k": "n",
     "s": "Folge (konsekutiv)",
     "p": "Satz 1 ist der Grund, Satz 2 die Folge. Auch: darum, deswegen.",
     "ex": "Der Zug fällt aus, {e:deshalb} {v:nehme} ich ein Taxi."
    },
    {
     "t": "sonst",
     "k": "f",
     "s": "wenn nicht …, dann …",
     "p": "Satz 2 sagt, was passiert, wenn Satz 1 nicht passiert. Oft nach einer Bitte oder einem Rat.",
     "ex": "Iss etwas, {e:sonst} {v:bekommst} du Kopfschmerzen."
    },
    {
     "t": "dann · danach",
     "k": "ac",
     "s": "Reihenfolge (temporal)",
     "p": "Erst das eine, dann das andere.",
     "ex": "Zuerst gieße ich die Blumen, {e:dann} {v:lese} ich die Zeitung. {e:Danach} {v:gehe} ich einkaufen."
    }
   ]
  },
  {
   "type": "note",
   "title": "Meistens Position 1",
   "text": "Diese Wörter stehen meistens vorn auf Position 1. Sie können aber auch nach dem Verb stehen: Ich habe heute frei. Ich koche {e:deshalb} für alle. – Wichtig: Stehen sie vorn, kommt {v:sofort das Verb}."
  },
  {
   "type": "note",
   "title": "Punkt oder Komma?",
   "text": "Du kannst zwei Sätze machen (Ich bin krank. {e:Deshalb} bleibe ich zu Hause.) oder ein Komma setzen (Ich bin krank, {e:deshalb} bleibe ich zu Hause.). Der erste Satz kann auch eine Bitte oder eine Frage sein: Hilf mir bitte, {e:sonst} werde ich nicht fertig. · Leihst du mir dein Rad? {e:Sonst} komme ich zu spät."
  },
  {
   "type": "grid",
   "title": "Position 0 oder Position 1?",
   "head": [
    "",
    "Position 0",
    "Position 1",
    "Position 2",
    "…"
   ],
   "rows": [
    [
     "Ich bin müde,",
     "{e:aber}",
     "ich",
     "{v:gehe}",
     "noch zum Sport."
    ],
    [
     "Ich bin müde,",
     "{e:denn}",
     "ich",
     "{v:habe}",
     "schlecht geschlafen."
    ],
    [
     "Ich bin müde,",
     "–",
     "{e:deshalb}",
     "{v:gehe}",
     "ich früh ins Bett."
    ],
    [
     "Ich bin müde,",
     "–",
     "{e:dann}",
     "{v:trinke}",
     "ich einen Kaffee."
    ]
   ],
   "foot": "und, aber, oder, denn zählen nicht (Kapitel 44). deshalb, sonst, dann, danach zählen – darum steht das Subjekt <b>nach</b> dem Verb."
  },
  {
   "type": "merk",
   "text": "{e:deshalb · sonst · dann · danach} + {v:Verb} + Subjekt: Deshalb {v:bleibe} ich zu Hause."
  },
  {
   "type": "note",
   "title": "Extra: trotzdem",
   "text": "Auch {e:trotzdem} steht auf Position 1. Es zeigt eine Folge, die man nicht erwartet: Es regnet, {e:trotzdem} {v:gehen} wir spazieren."
  }
 ],
 "examples": [
  "Ich habe keine Zeit, {e:deshalb} {v:rufe} ich dich morgen an.",
  "Zieh dich warm an, {e:sonst} {v:wirst} du krank.",
  "Wir essen zuerst. {e:Dann} {v:spielen} wir Karten.",
  "Ich mache meine Hausaufgaben, {e:danach} {v:treffe} ich Freunde.",
  "Der Laden ist zu. {e:Deshalb} {v:müssen} wir morgen wiederkommen.",
  "Schreib dir die Nummer auf, {e:sonst} {v:vergisst} du sie."
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "match",
   "title": "deshalb – was passt?",
   "instr": "Was ist die Folge? Verbinde.",
   "source": {
    "chapter": 45,
    "exercise": "1"
   },
   "items": [
    {
     "l": "Es schneit sehr stark.",
     "r": "Deshalb bleibt die Schule heute geschlossen."
    },
    {
     "l": "Mein Akku ist leer.",
     "r": "Deshalb kann ich dich nicht anrufen."
    },
    {
     "l": "Der Bus hatte eine Panne.",
     "r": "Deshalb bin ich mit dem Taxi gekommen."
    },
    {
     "l": "Wir haben keine Milch mehr.",
     "r": "Deshalb trinke ich den Kaffee schwarz."
    },
    {
     "l": "Meine Brille ist kaputt.",
     "r": "Deshalb kann ich die Zeitung nicht lesen."
    },
    {
     "l": "Lena hat heute Geburtstag.",
     "r": "Deshalb backen wir einen Kuchen."
    }
   ]
  },
  {
   "id": "u6",
   "type": "match",
   "title": "sonst – was passt?",
   "instr": "Was passiert, wenn nicht? Verbinde.",
   "source": {
    "chapter": 45,
    "exercise": "2"
   },
   "items": [
    {
     "l": "Zieh eine Mütze an,",
     "r": "sonst frierst du an den Ohren."
    },
    {
     "l": "Wir müssen jetzt losgehen,",
     "r": "sonst fährt der Zug ohne uns ab."
    },
    {
     "l": "Gieß bitte die Blumen,",
     "r": "sonst vertrocknen sie."
    },
    {
     "l": "Sprich bitte lauter,",
     "r": "sonst versteht dich Oma nicht."
    },
    {
     "l": "Ich muss den Wecker stellen,",
     "r": "sonst verschlafe ich morgen."
    },
    {
     "l": "Leg das Fleisch in den Kühlschrank,",
     "r": "sonst wird es schlecht."
    }
   ]
  },
  {
   "id": "u7",
   "type": "match",
   "title": "dann oder danach – was passt?",
   "instr": "Was kommt danach? Verbinde.",
   "source": {
    "chapter": 45,
    "exercise": "3"
   },
   "items": [
    {
     "l": "Um sechs Uhr klingelt Aminas Wecker.",
     "r": "Dann steht sie sofort auf."
    },
    {
     "l": "Zuerst fährt sie mit dem Rad zum Bahnhof.",
     "r": "Dann nimmt sie die S-Bahn zur Klinik."
    },
    {
     "l": "Mittags isst sie schnell eine Suppe.",
     "r": "Danach arbeitet sie bis drei Uhr weiter."
    },
    {
     "l": "Um halb vier holt sie ihren Sohn vom Kindergarten ab.",
     "r": "Dann gehen die beiden auf den Spielplatz."
    },
    {
     "l": "Abends liest sie ihm eine Geschichte vor.",
     "r": "Danach schläft der Kleine schnell ein."
    }
   ]
  },
  {
   "id": "u4",
   "type": "order",
   "title": "Unser Umzug",
   "instr": "Bau die Sätze. Der zweite Teil beginnt mit deshalb, dann oder sonst.",
   "source": {
    "chapter": 45,
    "exercise": "4"
   },
   "items": [
    {
     "tiles": [
      "Wir haben eine neue Wohnung,",
      "deshalb",
      "haben",
      "wir",
      "einen Umzugswagen",
      "gemietet"
     ],
     "ok": [
      "Wir haben eine neue Wohnung, deshalb haben wir einen Umzugswagen gemietet"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Zuerst packen wir alle Kisten,",
      "dann",
      "wollen",
      "wir",
      "die Möbel",
      "tragen"
     ],
     "ok": [
      "Zuerst packen wir alle Kisten, dann wollen wir die Möbel tragen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Ich brauche meine Arbeitshandschuhe,",
      "sonst",
      "ich",
      "kann",
      "die schweren Kisten",
      "nicht tragen"
     ],
     "ok": [
      "Ich brauche meine Arbeitshandschuhe, sonst kann ich die schweren Kisten nicht tragen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Hoffentlich hilft uns Jonas,",
      "dann",
      "wir",
      "sind",
      "fertig",
      "schneller"
     ],
     "ok": [
      "Hoffentlich hilft uns Jonas, dann sind wir schneller fertig"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Am Abend sind wir bestimmt sehr müde,",
      "deshalb",
      "bestellen",
      "wir",
      "nur",
      "Pizza"
     ],
     "ok": [
      "Am Abend sind wir bestimmt sehr müde, deshalb bestellen wir nur Pizza"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Die Waschmaschine ist sehr schwer,",
      "deshalb",
      "wir",
      "tragen",
      "sie",
      "zu dritt"
     ],
     "ok": [
      "Die Waschmaschine ist sehr schwer, deshalb tragen wir sie zu dritt"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Verbinde die Sätze",
   "instr": "Verbinde mit deshalb, sonst oder dann. Beginne den zweiten Teil mit diesem Wort.",
   "source": {
    "chapter": 45,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Die Bäckerei hat heute zu. Ich kaufe Brot im Supermarkt.",
     "pre": "Die Bäckerei hat heute zu,",
     "end": ".",
     "ok": [
      "deshalb kaufe ich Brot im Supermarkt",
      "deshalb kaufe ich im Supermarkt Brot"
     ]
    },
    {
     "q": "Du musst früher aufstehen. Du verpasst den Bus.",
     "pre": "Du musst früher aufstehen,",
     "end": ".",
     "ok": [
      "sonst verpasst du den Bus"
     ]
    },
    {
     "q": "Kannst du mir deinen Schlüssel geben? Ich komme nicht in die Wohnung.",
     "pre": "Kannst du mir deinen Schlüssel geben,",
     "end": ".",
     "ok": [
      "sonst komme ich nicht in die Wohnung"
     ]
    },
    {
     "q": "Amira hat heute Fieber. Sie kann nicht zum Training gehen.",
     "pre": "Amira hat heute Fieber,",
     "end": ".",
     "ok": [
      "deshalb kann sie nicht zum Training gehen"
     ]
    },
    {
     "q": "Wir machen zuerst einen Spaziergang. Wir trinken Tee.",
     "pre": "Wir machen zuerst einen Spaziergang,",
     "end": ".",
     "ok": [
      "dann trinken wir Tee"
     ]
    },
    {
     "q": "Ich lese den Vertrag genau. Ich unterschreibe den Vertrag.",
     "pre": "Ich lese den Vertrag genau,",
     "end": ".",
     "ok": [
      "dann unterschreibe ich den Vertrag",
      "dann unterschreibe ich ihn"
     ]
    },
    {
     "q": "Wir müssen tanken. Wir bleiben auf der Autobahn stehen.",
     "pre": "Wir müssen tanken,",
     "end": ".",
     "ok": [
      "sonst bleiben wir auf der Autobahn stehen"
     ]
    },
    {
     "q": "Mein Sohn hat sich das Bein gebrochen, er kann leider nicht auf die Klassenfahrt fahren.",
     "pre": "Mein Sohn hat sich das Bein gebrochen,",
     "end": ".",
     "ok": [
      "deshalb kann er leider nicht auf die Klassenfahrt fahren"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "Hilfe, mein Laptop!",
   "instr": "Wähle sonst, deshalb oder danach.",
   "source": {
    "chapter": 45,
    "exercise": "6"
   },
   "items": [
    "Liebe Lina, bei mir ist gerade alles stressig. Mein Laptop ist kaputt, ((deshalb|sonst|danach)) kann ich meine Hausarbeit nicht schreiben.",
    "Ich muss sie bis Freitag abgeben, ((sonst|deshalb|danach)) bekomme ich keine Note.",
    "Kannst du morgen kommen? Wir reparieren zusammen den Laptop und ((danach|deshalb|sonst)) koche ich für dich.",
    "Du kennst dich mit Computern super aus, ((deshalb|sonst|danach)) frage ich dich.",
    "Bitte antworte schnell, ((sonst|deshalb|danach)) frage ich meinen Bruder – und der hat keine Ahnung! Liebe Grüße, Kofi"
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "choice",
   "title": "Wo steht das Verb?",
   "instr": "Position 0 oder Position 1? Wähle die richtige Wortstellung.",
   "source": {
    "chapter": 45,
    "exercise": "extra"
   },
   "items": [
    "Ich bin erkältet, deshalb ((bleibe ich|ich bleibe)) im Bett.",
    "Ich bin erkältet, aber ((ich gehe|gehe ich)) zur Arbeit.",
    "Wir kaufen zuerst ein, dann ((kochen wir|wir kochen)) zusammen.",
    "Lies die Aufgabe genau, sonst ((machst du|du machst)) Fehler.",
    "Ich trinke Wasser, denn ((ich habe|habe ich)) Durst.",
    "Er hat Urlaub, trotzdem ((arbeitet er|er arbeitet)) jeden Tag.",
    "Wir essen zu Mittag und danach ((gehen wir|wir gehen)) schwimmen.",
    "Sie ist neu hier, deshalb ((kennt sie|sie kennt)) noch niemanden."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Was folgt?",
  "intro": "Verbinde die Teile. Nach deshalb, sonst, dann kommt sofort das Verb.",
  "altLabel": "Mit Punkt",
  "items": [
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "es regnet"
     ],
     [
      "e",
      "",
      "deshalb"
     ],
     [
      "x",
      "bus",
      "den Bus nehmen"
     ]
    ],
    "say": "Es regnet, {e:deshalb} {v:nehme} ich den Bus.",
    "alt": "Es regnet. {e:Deshalb} {v:nehme} ich den Bus."
   },
   {
    "cue": [
     [
      "x",
      "alarm-clock",
      "beeil dich"
     ],
     [
      "e",
      "",
      "sonst"
     ],
     [
      "x",
      "train-front",
      "den Zug verpassen"
     ]
    ],
    "say": "Beeil dich, {e:sonst} {v:verpasst} du den Zug."
   },
   {
    "cue": [
     [
      "x",
      "shopping-cart",
      "zuerst einkaufen"
     ],
     [
      "e",
      "",
      "dann"
     ],
     [
      "x",
      "chef-hat",
      "kochen"
     ]
    ],
    "say": "Zuerst kaufe ich ein, {e:dann} {v:koche} ich."
   },
   {
    "cue": [
     [
      "x",
      "shower-head",
      "duschen"
     ],
     [
      "e",
      "",
      "danach"
     ],
     [
      "x",
      "coffee",
      "frühstücken"
     ]
    ],
    "say": "Ich dusche, {e:danach} {v:frühstücke} ich.",
    "alt": "Ich dusche. {e:Danach} {v:frühstücke} ich."
   },
   {
    "cue": [
     [
      "x",
      "thermometer",
      "Fieber haben"
     ],
     [
      "e",
      "",
      "deshalb"
     ],
     [
      "x",
      "house",
      "zu Hause bleiben"
     ]
    ],
    "say": "Ich habe Fieber, {e:deshalb} {v:bleibe} ich zu Hause."
   },
   {
    "cue": [
     [
      "x",
      "shirt",
      "eine Jacke mitnehmen"
     ],
     [
      "e",
      "",
      "sonst"
     ],
     [
      "x",
      "snowflake",
      "frieren"
     ]
    ],
    "say": "Nimm eine Jacke mit, {e:sonst} {v:frierst} du."
   },
   {
    "cue": [
     [
      "x",
      "wallet",
      "kein Geld haben"
     ],
     [
      "e",
      "",
      "deshalb"
     ],
     [
      "x",
      "house",
      "heute nicht ausgehen"
     ]
    ],
    "say": "Ich habe kein Geld, {e:deshalb} {v:gehe} ich heute nicht aus."
   },
   {
    "cue": [
     [
      "x",
      "book-open",
      "die Hausaufgaben machen"
     ],
     [
      "e",
      "",
      "danach"
     ],
     [
      "x",
      "gamepad-2",
      "spielen"
     ]
    ],
    "say": "Ich mache die Hausaufgaben, {e:danach} {v:spiele} ich."
   }
  ]
 },
 "source": {
  "chapter": 45,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(`<defs><linearGradient id="grsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--metal)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient></defs><rect width="520" height="360" fill="url(#grsky)"/>
<g fill="var(--cloud)"><ellipse cx="140" cy="60" rx="70" ry="24"/><ellipse cx="190" cy="44" rx="44" ry="26"/><ellipse cx="380" cy="70" rx="80" ry="26"/><ellipse cx="420" cy="52" rx="44" ry="24"/></g>
<g stroke="var(--der)" stroke-width="2.5" stroke-linecap="round" opacity=".7">${Array.from({ length: 26 }, (_, i) => { const x = 20 + (i * 47) % 500, y = 100 + (i * 73) % 200; return `<path d="M${x} ${y}l-6 16"/>`; }).join('')}</g>
<path d="M0 296H520V360H0Z" fill="var(--metal)" opacity=".7"/>` +
    K.shadow(250) + K.person({ x: 250, shirt: 'var(--nom)', skin: 1, hair: 'curly', armR: 'up', face: 'smile',
      extra: '<path d="M33 -176V-60" stroke="var(--ink)" stroke-width="3"/><path d="M-50 -176Q33 -260 116 -176Q95 -188 75 -176Q54 -188 33 -176Q12 -188-8 -176Q-29 -188-50 -176Z" fill="var(--die)"/>' }) +
    K.bubble(400, 210, 'Es regnet, *deshalb* …', { tail: 'l' }),
    'Es regnet stark. Ein Mann steht mit einem roten Regenschirm im Regen.') }));
