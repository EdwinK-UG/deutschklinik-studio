/* Kapitel 77 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 77,
 "level": "B1",
 "group": "Nebensätze und Infinitive",
 "title": "Zeitsätze mit wenn und als",
 "kicker": "als ich klein war … wenn ich Zeit habe …",
 "intro": "wenn und als leiten Nebensätze ein und sagen, wann etwas passiert. Die Frage ist immer: Gegenwart, Zukunft oder Vergangenheit? Und in der Vergangenheit: einmal oder immer wieder?",
 "hero": "{e:Als} ich ein Kind {v:war}, wohnte ich in Gulu.",
 "lemmas": {
  "als": "als",
  "wenn": "wenn",
  "war": "sein",
  "wohnte": "wohnen",
  "kam": "kommen",
  "hatte": "haben"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Wann nehme ich was?",
   "min": "15rem",
   "items": [
    {
     "t": "wenn",
     "k": "ac",
     "s": "Gegenwart und Zukunft",
     "icon": "calendar-clock",
     "p": "Für alles, was jetzt oder später passiert – egal ob einmal oder oft.",
     "ex": "{e:Wenn} ich mit dem Bus zur Uni {v:fahre}, höre ich Musik."
    },
    {
     "t": "als",
     "k": "n",
     "s": "einmal in der Vergangenheit",
     "icon": "history",
     "p": "Für ein Ereignis, das <b>ein einziges Mal</b> passiert ist.",
     "ex": "{e:Als} ich gestern nach Hause {v:gefahren bin}, hatte der Bus einen Platten."
    },
    {
     "t": "(immer) wenn",
     "k": "d",
     "s": "oft in der Vergangenheit",
     "icon": "repeat",
     "p": "In der Vergangenheit nur für <b>Gewohnheiten und Wiederholungen</b>.",
     "ex": "{e:Immer wenn} ich letztes Jahr mit dem Bus {v:gefahren bin}, habe ich Musik gehört."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Die Entscheidung in zwei Schritten",
   "head": [
    "",
    "einmal",
    "mehrmals / immer wieder"
   ],
   "rows": [
    [
     "Vergangenheit",
     "{e:als}: Als ich in Kairo {v:ankam}, war es heiß.",
     "{e:wenn}: Wenn wir Oma {v:besuchten}, gab es Kuchen."
    ],
    [
     "Gegenwart",
     "{e:wenn}: Wenn du jetzt {v:gehst}, bekommst du den Bus noch.",
     "{e:wenn}: Wenn es {v:regnet}, bleibe ich zu Hause."
    ],
    [
     "Zukunft",
     "{e:wenn}: Wenn ich nächstes Jahr in Rom {v:bin}, besuche ich dich.",
     "{e:wenn}: Wenn du ab Mai {v:arbeitest}, sehen wir uns seltener."
    ]
   ],
   "foot": "Nur ein Feld ist <b>als</b>: Vergangenheit + einmal. Alle anderen Felder sind <b>wenn</b>."
  },
  {
   "type": "dialog",
   "title": "Im Gespräch: einmal oder immer?",
   "lines": [
    [
     "Selin",
     "Was machst du eigentlich im Bus?"
    ],
    [
     "Kato",
     "{e:Wenn} ich mit dem Bus zur Uni {v:fahre}, höre ich meistens Musik."
    ],
    [
     "Selin",
     "Und warum warst du gestern so spät?"
    ],
    [
     "Kato",
     "{e:Als} ich gestern nach Hause {v:gefahren bin}, ist der Bus mitten auf der Brücke stehen geblieben."
    ],
    [
     "Selin",
     "Oh nein! Früher hattest du doch ein Fahrrad."
    ],
    [
     "Kato",
     "Ja, und {e:wenn} ich mit dem Rad {v:gefahren bin}, war ich nie zu spät!"
    ]
   ],
   "foot": "Erst eine Gewohnheit jetzt (wenn), dann ein einziges Mal gestern (als), dann eine Gewohnheit früher (wenn)."
  },
  {
   "type": "note",
   "title": "Auch ein Zeitraum zählt als „einmal“",
   "text": "Eine Lebensphase in der Vergangenheit ist auch nur einmal passiert: {e:Als} ich zehn Jahre alt {v:war}, … / {e:Als} wir in Mombasa {v:wohnten}, … / {e:Als} mein Bruder in die Schule {v:kam}, … – darum als, auch wenn die Zeit lang war."
  },
  {
   "type": "cards",
   "title": "Signalwörter helfen",
   "min": "15rem",
   "items": [
    {
     "t": "eher als",
     "k": "n",
     "p": "gestern, letzte Woche, damals, an meinem ersten Arbeitstag, mit 18, zum ersten Mal, 2019"
    },
    {
     "t": "eher wenn",
     "k": "ac",
     "p": "immer, jedes Mal, oft, normalerweise, früher (= Gewohnheit), morgen, nächstes Jahr, bald"
    }
   ],
   "foot": "Signalwörter sind nur eine Hilfe. Entscheidend ist die Frage: Vergangenheit und einmal? Dann <b>als</b>."
  },
  {
   "type": "slots",
   "title": "Satzbau: wo steht das Verb?",
   "rows": [
    [
     [
      "Wenn ich Zeit",
      "x",
      "Nebensatz"
     ],
     [
      "habe,",
      "v",
      "Verb am Ende"
     ],
     [
      "gehe",
      "v",
      "Verb vorne"
     ],
     [
      "ich schwimmen",
      "x",
      "Hauptsatz"
     ]
    ],
    [
     [
      "Ich gehe schwimmen,",
      "x",
      "Hauptsatz"
     ],
     [
      "wenn",
      "q",
      "Konnektor"
     ],
     [
      "ich Zeit",
      "x",
      ""
     ],
     [
      "habe",
      "v",
      "Verb am Ende"
     ]
    ],
    [
     [
      "Als wir",
      "x",
      "Nebensatz"
     ],
     [
      "angekommen sind,",
      "v",
      "Verb am Ende"
     ],
     [
      "hat",
      "v",
      "Verb vorne"
     ],
     [
      "der Film schon angefangen",
      "x",
      "Hauptsatz"
     ]
    ]
   ],
   "note": "Im Nebensatz steht das konjugierte Verb ganz am Ende. Steht der Nebensatz zuerst, beginnt der Hauptsatz direkt mit dem Verb: <b>Verb, Verb</b> in der Mitte. Zwischen den Sätzen steht immer ein Komma."
  },
  {
   "type": "note",
   "title": "Welche Zeitform nach als?",
   "text": "Nach als stehen Präteritum oder Perfekt. Beim Sprechen nimmt man oft das Perfekt: {e:Als} er {v:angerufen hat}, … Bei sein, haben und Modalverben meistens das Präteritum: {e:Als} wir Urlaub {v:hatten}, … / {e:Als} ich gehen {v:wollte}, …"
  },
  {
   "type": "note",
   "title": "Häufige Frage: „wenn ich gehe“ oder „als ich ging“?",
   "text": "Beide sagen „zu dieser Zeit“. {e:Wenn} ich {v:gehe} steht im Präsens – das passiert jetzt, später oder immer wieder. {e:Als} ich {v:ging} steht in der Vergangenheit und meint ein einziges Mal. Für „immer wieder früher“ brauchst du wieder wenn: {e:Wenn} ich früher {v:ging}, …"
  },
  {
   "type": "note",
   "title": "Noch mehr wenn und als",
   "text": "wenn kann auch eine Bedingung sein: {e:Wenn} es morgen {v:regnet}, fällt das Picknick aus (Kapitel 46). Und als kennst du schon vom Vergleich: Sie ist größer als ich (Kapitel 42). Das ist ein anderes als – danach kommt kein Nebensatz."
  },
  {
   "type": "merk",
   "text": "Vergangenheit + einmal = {e:als}. Alles andere = {e:wenn}."
  }
 ],
 "examples": [
  "{e:Als} ich zum ersten Mal Schnee {v:sah}, war ich sieben.",
  "{e:Wenn} der Wecker {v:klingelt}, stehe ich sofort auf.",
  "{e:Immer wenn} wir bei Opa {v:waren}, durften wir lange aufbleiben.",
  "{e:Als} Amara die Prüfung {v:bestanden hatte}, rief sie sofort ihre Mutter an.",
  "Schreib mir bitte, {e:wenn} du in Berlin {v:ankommst}.",
  "{e:Als} wir in Mombasa {v:wohnten}, gingen wir oft an den Strand.",
  "{e:Wenn} ich nächsten Monat Urlaub {v:habe}, fahre ich ans Meer."
 ],
 "exercises": [
  {
   "id": "u3",
   "type": "type",
   "commas": true,
   "title": "Sätze bauen",
   "instr": "Bilde Sätze. Beginne mit dem Nebensatz (wenn oder als) und konjugiere die Verben, wenn nötig. Vergiss das Komma nicht.",
   "items": [
    {
     "q": "Wenn: ihr · morgen früh · fertig sein / wir · können · sofort · losfahren",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn ihr morgen früh fertig seid, können wir sofort losfahren",
      "Wenn ihr morgen früh fertig seid, dann können wir sofort losfahren"
     ]
    },
    {
     "q": "Wenn: Sie · Fragen · haben / Sie · können · mich · jederzeit · anrufen",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn Sie Fragen haben, können Sie mich jederzeit anrufen",
      "Wenn Sie Fragen haben, dann können Sie mich jederzeit anrufen"
     ]
    },
    {
     "q": "Wenn: der Regen · aufhören / wir · gehen · in den Park",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn der Regen aufhört, gehen wir in den Park",
      "Wenn der Regen aufhört, dann gehen wir in den Park"
     ]
    },
    {
     "q": "Wenn: die Heizung · nicht funktionieren / du · musst · den Hausmeister · anrufen",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn die Heizung nicht funktioniert, musst du den Hausmeister anrufen",
      "Wenn die Heizung nicht funktioniert, dann musst du den Hausmeister anrufen"
     ]
    },
    {
     "q": "Als: wir · angekommen · sind / der Film · hat · schon · angefangen",
     "pre": "",
     "end": ".",
     "ok": [
      "Als wir angekommen sind, hat der Film schon angefangen"
     ]
    },
    {
     "q": "Als: Malik · den Führerschein · bestanden · hat / er · hat · eine große Party · gegeben",
     "pre": "",
     "end": ".",
     "ok": [
      "Als Malik den Führerschein bestanden hat, hat er eine große Party gegeben"
     ]
    },
    {
     "q": "Als: die Kinder · letzten Sommer · krank · waren / wir · mussten · den Urlaub · absagen",
     "pre": "",
     "end": ".",
     "ok": [
      "Als die Kinder letzten Sommer krank waren, mussten wir den Urlaub absagen"
     ]
    },
    {
     "q": "Als: ich · in Accra · lebte / ich · habe · meine Frau · kennengelernt",
     "pre": "",
     "end": ".",
     "ok": [
      "Als ich in Accra lebte, habe ich meine Frau kennengelernt"
     ]
    }
   ],
   "source": {
    "chapter": 77,
    "exercise": "1"
   }
  },
  {
   "id": "u1",
   "type": "fill",
   "title": "wenn oder als?",
   "instr": "Ergänze wenn oder als. Frag dich: Vergangenheit? Und wenn ja: einmal oder immer wieder?",
   "items": [
    "[[Wenn]] Oma am Sonntag Geburtstag hat, backen wir einen Kuchen.",
    "[[Als]] Jonas am Montag krank war, hat er den ganzen Tag geschlafen.",
    "[[Wenn]] ich im Sommer nach Nairobi fliege, bringe ich dir Tee mit.",
    "[[Als]] wir im Mai in Wien waren, haben wir ein Konzert besucht.",
    "[[Als]] sie vor drei Jahren die Firma gegründet hat, hatte sie nur zwei Mitarbeiter.",
    "[[Wenn]] Wanjiru morgens zur Arbeit radelt, hört sie Podcasts.",
    "[[Als]] ich heute Mittag in die Kantine kam, gab es keine Suppe mehr.",
    "[[Wenn]] du im Dezember wieder in Hamburg bist, gehen wir zusammen auf den Weihnachtsmarkt.",
    "Immer [[wenn]] wir als Kinder bei Opa waren, durften wir lange aufbleiben.",
    "[[Als]] gestern Abend der Strom ausfiel, saßen wir eine Stunde im Dunkeln."
   ],
   "source": {
    "chapter": 77,
    "exercise": "2"
   },
   "perGap": true
  },
  {
   "id": "u5",
   "type": "choice",
   "title": "Was passt zusammen?",
   "instr": "Gegenwart, Zukunft oder Vergangenheit? Wähle zuerst wenn oder als und dann den passenden Nebensatz.",
   "items": [
    "Wir zeigen euch gern unsere Stadt, ((wenn|als)) ((ihr uns im Herbst besucht|plötzlich das Licht ausging|du am Bahnhof ankommst|ich sechs Jahre alt war|der Postbote kommt)).",
    "Gestern saß ich gerade beim Abendessen, ((als|wenn)) ((plötzlich das Licht ausging|ihr uns im Herbst besucht|du am Bahnhof ankommst|ich sechs Jahre alt war|der Postbote kommt)).",
    "Warte bitte am Ausgang auf mich, ((wenn|als)) ((du am Bahnhof ankommst|ihr uns im Herbst besucht|plötzlich das Licht ausging|ich sechs Jahre alt war|der Postbote kommt)).",
    "Meine Familie ist nach Kanada gezogen, ((als|wenn)) ((ich sechs Jahre alt war|ihr uns im Herbst besucht|plötzlich das Licht ausging|du am Bahnhof ankommst|der Postbote kommt)).",
    "Unser Hund bellt jedes Mal, ((wenn|als)) ((der Postbote kommt|ihr uns im Herbst besucht|plötzlich das Licht ausging|du am Bahnhof ankommst|ich sechs Jahre alt war))."
   ],
   "source": {
    "chapter": 77,
    "exercise": "3"
   },
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Einmal oder immer wieder?",
   "instr": "Ergänze wenn oder als. In jedem Text gibt es ein einmaliges und ein wiederholtes Ereignis – oder eine Gewohnheit von heute.",
   "items": [
    "[[Wenn]] mein Bruder früher ein Fußballspiel hatte, war er danach jedes Mal total müde. Aber nach dem Finale im letzten Jahr war alles anders: [[Als]] er das Siegtor geschossen hat, ist er vor Freude über den ganzen Platz gerannt.",
    "[[Als]] ich heute Morgen zur Haltestelle kam, war der Bus schon weg. Normalerweise war der Bus noch gar nicht da, [[wenn]] ich um sieben Uhr ankam.",
    "[[Als]] mein Vater in Rente ging, wollte er sofort einen Garten haben. Heute ist er fast immer draußen: Jedes Mal, [[wenn]] die Sonne scheint, arbeitet er in seinen Beeten.",
    "[[Als]] ich zum ersten Mal vor vielen Leuten gesungen habe, hatte ich schreckliches Lampenfieber. Heute singe ich in einer Band, und [[wenn]] wir ein Konzert geben, bin ich nur noch ein bisschen aufgeregt.",
    "[[Wenn]] wir früher in den Bergen Urlaub gemacht haben, sind wir jeden Tag gewandert. Nur ein einziges Mal sind wir im Hotel geblieben: [[als]] es drei Tage lang geschneit hat."
   ],
   "source": {
    "chapter": 77,
    "exercise": "4"
   },
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Wasser in der Küche",
   "instr": "Ana schreibt ihrem Freund eine Nachricht. Ergänze wenn oder als.",
   "items": [
    "Hallo Leon, stell dir vor, was mir am Wochenende passiert ist! [[Als]] ich am Samstagmorgen in die Küche kam, stand das Wasser fünf Zentimeter hoch auf dem Boden.",
    "Ich habe sofort den Hausmeister angerufen. [[Wenn]] am Wochenende etwas kaputtgeht, ist er normalerweise nie erreichbar – aber diesmal hatte ich Glück.",
    "[[Als]] er zehn Minuten später vor der Tür stand, hat er gleich das Wasser abgedreht.",
    "Du kennst mich ja: Immer [[wenn]] etwas schiefgeht, werde ich total hektisch. Ich bin mit Handtüchern durch die Wohnung gerannt.",
    "[[Als]] der Hausmeister die Waschmaschine kontrolliert hat, hat er ein Loch im Schlauch gefunden.",
    "Bis der neue Schlauch kommt, muss ich jedes Mal, [[wenn]] ich wasche, neben der Maschine sitzen.",
    "[[Wenn]] du nächste Woche zu Besuch kommst, ist hoffentlich alles wieder trocken. Und lach bitte nicht wie letztes Mal, [[als]] ich dir von meinem Pech erzählt habe! Liebe Grüße, Ana"
   ],
   "source": {
    "chapter": 77,
    "exercise": "5"
   },
   "perGap": true
  }
 ],
 "speak": {
  "title": "Erzähl von früher und von heute",
  "intro": "Bilde einen Satz mit als oder wenn. Beginne mit dem Nebensatz.",
  "altLabel": "Andere Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "baby",
      "als Kind · in Gulu wohnen"
     ]
    ],
    "say": "{e:Als} ich ein Kind {v:war}, wohnte ich in Gulu.",
    "alt": "{e:Als} ich ein Kind {v:war}, habe ich in Gulu gewohnt."
   },
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "es regnet · zu Hause bleiben"
     ]
    ],
    "say": "{e:Wenn} es {v:regnet}, bleibe ich zu Hause."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "2020 · nach Deutschland kommen · kein Deutsch sprechen"
     ]
    ],
    "say": "{e:Als} ich 2020 nach Deutschland {v:kam}, sprach ich kein Deutsch.",
    "alt": "{e:Als} ich 2020 nach Deutschland {v:gekommen bin}, habe ich kein Deutsch gesprochen."
   },
   {
    "cue": [
     [
      "x",
      "cake",
      "immer · Oma besuchen · Kuchen essen (früher)"
     ]
    ],
    "say": "{e:Immer wenn} wir Oma {v:besuchten}, aßen wir Kuchen.",
    "alt": "{e:Immer wenn} wir Oma {v:besucht haben}, haben wir Kuchen gegessen."
   },
   {
    "cue": [
     [
      "x",
      "phone",
      "du · ankommen · mich anrufen (Bitte)"
     ]
    ],
    "say": "{e:Wenn} du {v:ankommst}, ruf mich bitte an."
   },
   {
    "cue": [
     [
      "x",
      "graduation-cap",
      "die Prüfung bestehen (gestern) · feiern"
     ]
    ],
    "say": "{e:Als} ich gestern die Prüfung {v:bestanden habe}, haben wir gefeiert."
   },
   {
    "cue": [
     [
      "x",
      "sun",
      "nächsten Sommer · Urlaub haben · ans Meer fahren"
     ]
    ],
    "say": "{e:Wenn} ich nächsten Sommer Urlaub {v:habe}, fahre ich ans Meer."
   }
  ]
 },
 "source": {
  "chapter": 77,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky() + `<path d="M40 330H480" stroke="var(--ink)" stroke-width="3"/><path d="M470 322l12 8l-12 8" fill="var(--ink)"/>` +
    K.shadow(130, 30, 330) + K.person({ x: 130, s: .6, shirt: 'var(--nom)', skin: 1, hair: 'curly', armR: 'wave', face: 'open' }) +
    K.shadow(360, 40, 330) + K.person({ x: 360, shirt: 'var(--nom)', skin: 1, hair: 'curly', beard: 'var(--hair2)', armL: 'hip' }) +
    K.arrow('M170 250Q260 200 320 220', 'var(--faint)') + K.tag(130, 160, 'als Kind', 'nom') + K.tag(360, 70, 'heute', 'akk'),
    'Eine Zeitlinie: links ein Junge, rechts derselbe Mann als Erwachsener.') }));
